import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { NICHE_CATALOGS } from "../src/data/menuCatalog";

const outputDir = path.resolve("public/menu-products");
await mkdir(outputDir, { recursive: true });

const used = new Set<string>();
const manifest: Record<string, string> = {};
const credits: Array<Record<string, string>> = [];
const products = Object.values(NICHE_CATALOGS).flatMap((catalog) =>
  catalog.items.map((item) => ({ ...item, niche: catalog.niche })),
);

async function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function searchImage(query: string) {
  const params = new URLSearchParams({
    q: query,
    license_type: "commercial",
    category: "photograph",
    size: "large",
    filter_dead: "true",
    page_size: "20",
  });
  for (let attempt = 0; attempt < 4; attempt++) {
    const response = await fetch(`https://api.openverse.org/v1/images/?${params}`, {
      headers: { "User-Agent": "KRYA-CatalogImageBot/1.0 (catalog asset curation)" },
    });
    if (response.status === 429 || response.status >= 500) {
      await wait(1500 * (attempt + 1));
      continue;
    }
    if (!response.ok) throw new Error(`Openverse HTTP ${response.status}`);
    const data = await response.json() as { results?: Array<Record<string, any>> };
    return data.results ?? [];
  }
  return [];
}

let completed = 0;
for (const product of products) {
  const query = `${product.name} ${product.niche} food photography`;
  try {
    const results = await searchImage(query);
    const candidate = results.find((item) =>
      item.url && item.id && !used.has(item.id) &&
      ["cc0", "pdm", "by", "by-sa"].includes(String(item.license).toLowerCase()) &&
      Number(item.width ?? 0) >= 700 && Number(item.height ?? 0) >= 500
    );
    if (!candidate) {
      console.warn(`Sem imagem aprovada: ${product.id} (${product.name})`);
      continue;
    }

    const imageResponse = await fetch(candidate.url, { redirect: "follow" });
    if (!imageResponse.ok) throw new Error(`Download HTTP ${imageResponse.status}`);
    const bytes = Buffer.from(await imageResponse.arrayBuffer());
    if (bytes.length < 10_000 || bytes.length > 20_000_000) throw new Error("Tamanho de imagem inválido");

    const filename = `${product.id}.webp`;
    await sharp(bytes)
      .rotate()
      .resize(1200, 1200, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(path.join(outputDir, filename));

    used.add(candidate.id);
    manifest[product.id] = `/menu-products/${filename}`;
    credits.push({
      productId: product.id,
      productName: product.name,
      niche: product.niche,
      title: String(candidate.title ?? ""),
      creator: String(candidate.creator ?? ""),
      license: String(candidate.license ?? ""),
      licenseUrl: String(candidate.license_url ?? ""),
      sourceUrl: String(candidate.foreign_landing_url ?? ""),
      imageId: String(candidate.id),
      attribution: String(candidate.attribution ?? ""),
    });
    completed++;
  } catch (error) {
    console.warn(`Falha em ${product.id}: ${String(error)}`);
  }
  if (completed % 10 === 0) console.log(`Imagens salvas: ${completed}/${products.length}`);
  await wait(350);
}

await writeFile("src/data/catalog-image-manifest.json", JSON.stringify(manifest, null, 2) + "\n");
await writeFile("public/menu-products/ATTRIBUTION.json", JSON.stringify(credits, null, 2) + "\n");
console.log(`Concluído: ${completed} imagens únicas de ${products.length} produtos.`);
console.log(`Sem imagem: ${products.length - completed}. Consulte ATTRIBUTION.json.`);
