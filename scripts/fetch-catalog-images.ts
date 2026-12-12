import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { NICHE_CATALOGS } from "../src/data/menuCatalog";

const outputDir = path.resolve("public/menu-products");
await mkdir(outputDir, { recursive: true });
const used = new Set<string>();
const usedUrls = new Set<string>();
const usedHashes = new Set<string>();
const usedFingerprints: number[][] = [];
const manifest: Record<string, string> = {};
const credits: Array<Record<string, string>> = [];
const products = Object.values(NICHE_CATALOGS).flatMap((catalog) => catalog.items.map((item) => ({ ...item, niche: catalog.niche })));
// Prioritize the pizza catalog so its repeated product photos are replaced first.
products.sort((a, b) => Number(b.niche === "Pizzaria") - Number(a.niche === "Pizzaria"));
const stopWords = new Set(["com","sem","da","de","do","das","dos","ao","aos","na","no","nas","nos","e","ou","para","por","um","uma","the","and","with","food","fresh","classico","tradicional","especial","casa","artesanal","gelado","gelada","grande","pequeno","media","medio","fatia","porcao","combo","delicioso"]);
function normalize(value: string) { return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
function tokens(value: string) { return normalize(value).split(/[^a-z0-9]+/).filter((word) => word.length > 2 && !stopWords.has(word)); }
function candidateText(item: Record<string, any>) {
  const tags = Array.isArray(item.tags) ? item.tags.map((tag: any) => typeof tag === "string" ? tag : tag.name ?? "").join(" ") : "";
  return normalize([item.title ?? "", item.description ?? "", tags].join(" "));
}
function relevanceScore(product: any, candidate: Record<string, any>) {
  const text = candidateText(candidate);
  const keyTokens = [...new Set(tokens(`${product.niche} ${product.name} ${product.category} ${product.description}`))];
  const matches = keyTokens.filter((word) => text.includes(word));
  const nameTokens = tokens(product.name);
  const nameMatches = nameTokens.filter((word) => text.includes(word));
  return { score: matches.length + nameMatches.length * 2, matches, nameMatches };
}
async function fingerprint(bytes: Buffer) {
  const pixels = await sharp(bytes).resize(9, 8, { fit: "fill" }).greyscale().raw().toBuffer();
  const bits: number[] = [];
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) bits.push(pixels[y * 9 + x] > pixels[y * 9 + x + 1] ? 1 : 0);
  }
  return bits;
}
function hamming(a: number[], b: number[]) {
  return a.reduce((sum, bit, index) => sum + (bit !== b[index] ? 1 : 0), 0);
}
async function wait(ms: number) { return new Promise((resolve) => setTimeout(resolve, ms)); }
async function searchImage(query: string) {
  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: `filetype:bitmap ${query}`,
    gsrnamespace: "6",
    gsrlimit: "50",
    prop: "imageinfo",
    iiprop: "url|size|extmetadata",
    iiurlwidth: "1600",
    format: "json",
    origin: "*",
  });
  for (let attempt = 0; attempt < 4; attempt++) {
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
      headers: { "User-Agent": "KRYA-CatalogImageBot/1.0 (catalog photography; contact: repository owner)" },
      signal: AbortSignal.timeout(15000),
    });
    if (response.status === 429 || response.status >= 500) {
      await wait(1200 * (attempt + 1));
      continue;
    }
    if (!response.ok) throw new Error(`Wikimedia Commons HTTP ${response.status}`);
    const data = await response.json() as { query?: { pages?: Record<string, any> } };
    return Object.values(data.query?.pages ?? {}).flatMap((page: any) => {
      const info = page.imageinfo?.[0];
      if (!info?.url) return [];
      const meta = info.extmetadata ?? {};
      const rawLicense = String(meta.LicenseShortName?.value ?? "").toLowerCase();
      const license = rawLicense.includes("by-sa") ? "by-sa"
        : rawLicense.includes("cc0") ? "cc0"
        : rawLicense.includes("public domain") || rawLicense.includes("pdm") ? "pdm"
        : rawLicense.includes("cc by") ? "by" : "";
      const plain = (value: any) => String(value?.value ?? value ?? "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").trim();
      return [{
        id: String(page.pageid),
        url: info.url,
        title: String(page.title ?? "").replace(/^File:/, ""),
        description: plain(meta.ImageDescription),
        creator: plain(meta.Artist),
        license,
        license_url: plain(meta.LicenseUrl),
        foreign_landing_url: String(page.fullurl ?? `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title ?? "")}`),
        attribution: plain(meta.Attribution),
        width: Number(info.width ?? 0),
        height: Number(info.height ?? 0),
      }];
    });
  }
  return [];
}
let completed = 0;
const missing: Array<{ id: string; name: string; niche: string; reason: string }> = [];
for (const product of products) {
  const query = `${product.name} ${product.category} ${product.niche} ${product.description} food photograph`;
  try {
    const results = await searchImage(query);
    const ranked = results.filter((item) => item.url && item.id && !used.has(item.id) && !usedUrls.has(String(item.url).split("?")[0]) && ["cc0","pdm","by","by-sa"].includes(String(item.license).toLowerCase()) && Number(item.width ?? 0) >= 700 && Number(item.height ?? 0) >= 500)
      .map((item) => ({ item, relevance: relevanceScore(product, item) }))
      .filter(({ relevance }) => relevance.nameMatches.length >= 1 && relevance.matches.length >= 2)
      .sort((a, b) => b.relevance.score - a.relevance.score);
    let selected: (typeof ranked)[number] | undefined;
    let candidate: Record<string, any> | undefined;
    let bytes: Buffer | undefined;
    let imageFingerprint: number[] | undefined;
    for (const option of ranked.slice(0, 10)) {
      let response: Response;
      try {
        response = await fetch(option.item.url, { redirect: "follow", signal: AbortSignal.timeout(8000) });
      } catch {
        continue;
      }
      if (!response.ok) continue;
      const data = Buffer.from(await response.arrayBuffer());
      if (data.length < 10_000 || data.length > 20_000_000) continue;
      const hash = createHash("sha256").update(data).digest("hex");
      if (usedHashes.has(hash)) continue;
      let fp: number[];
      try {
        fp = await fingerprint(data);
      } catch {
        continue;
      }
      if (usedFingerprints.some((old) => hamming(old, fp) <= 5)) continue;
      selected = option;
      candidate = option.item;
      bytes = data;
      imageFingerprint = fp;
      break;
    }
    if (!selected || !candidate || !bytes || !imageFingerprint) {
      missing.push({ id: product.id, name: product.name, niche: product.niche, reason: "Nenhuma imagem com metadados suficientemente relacionados" });
      console.warn(`Sem imagem coerente: ${product.id} | ${product.name}`);
      await wait(500);
      continue;
    }
    
    const filename = `${product.id}.webp`;
    await sharp(bytes).rotate().resize(1200, 1200, { fit: "inside", withoutEnlargement: true }).webp({ quality: 84, effort: 5 }).toFile(path.join(outputDir, filename));
    used.add(candidate.id);
    usedUrls.add(String(candidate.url).split("?")[0]);
    usedHashes.add(createHash("sha256").update(bytes).digest("hex"));
    usedFingerprints.push(imageFingerprint);
    manifest[product.id] = `/menu-products/${filename}`;
    credits.push({ productId: product.id, productName: product.name, category: product.category, niche: product.niche, matchedTerms: selected.relevance.matches, sourceTitle: String(candidate.title ?? ""), creator: String(candidate.creator ?? ""), license: String(candidate.license ?? ""), licenseUrl: String(candidate.license_url ?? ""), sourceUrl: String(candidate.foreign_landing_url ?? ""), imageId: String(candidate.id), attribution: String(candidate.attribution ?? "") });
    completed++;
  } catch (error) {
    missing.push({ id: product.id, name: product.name, niche: product.niche, reason: String(error) });
    console.warn(`Falha em ${product.id}: ${String(error)}`);
  }
  const processed = completed + missing.length;
  if (processed > 0 && processed % 10 === 0) {
    await writeFile("src/data/catalog-image-manifest.json", JSON.stringify(manifest, null, 2) + "\n");
    await writeFile("public/menu-products/ATTRIBUTION.json", JSON.stringify(credits, null, 2) + "\n");
    await writeFile("public/menu-products/MISSING-IMAGES.json", JSON.stringify(missing, null, 2) + "\n");
    console.log(`Processados: ${processed}/${products.length} | imagens válidas: ${completed} | pendentes: ${missing.length}`);
  }
  await wait(200);
}
await writeFile("src/data/catalog-image-manifest.json", JSON.stringify(manifest, null, 2) + "\n");
await writeFile("public/menu-products/ATTRIBUTION.json", JSON.stringify(credits, null, 2) + "\n");
await writeFile("public/menu-products/MISSING-IMAGES.json", JSON.stringify(missing, null, 2) + "\n");
console.log(`Concluído: ${completed} imagens únicas e aprovadas de ${products.length} produtos.`);
console.log(`Pendentes: ${missing.length}. Não foi usada a mesma foto em dois produtos.`);\nif (completed === 0) throw new Error("Nenhuma imagem foi coletada. Verifique a fonte de imagens e os filtros; não marcar esta execução como sucesso.");
