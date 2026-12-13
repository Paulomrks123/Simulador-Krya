import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  formatBRL,
  LAYOUT_THEMES,
  LayoutThemeId,
  MenuAddon,
  MenuItem,
  NICHE_CATALOGS,
  StoreConfig,
} from "../data/menuCatalog";

interface MenuSimulatorViewProps {
  config: StoreConfig;
  filters: { category?: string; offers?: boolean; q?: string };
  onChangeFilters: (next: { category?: string; offers?: boolean; q?: string }) => void;
  layoutTheme: LayoutThemeId;
  onChangeLayoutTheme: (theme: LayoutThemeId) => void;
  onBack: () => void;
  onOpenEditor: () => void;
}

interface CartEntry {
  uid: string;
  item: MenuItem;
  addons: MenuAddon[];
  notes: string;
  quantity: number;
}

interface ThemeTokens {
  pageBg: string;
  pageText: string;
  headerBg: string;
  headerBorder: string;
  navText: string;
  navHover: string;
  switcherBarBg: string;
  switcherBarBorder: string;
  switcherPillBg: string;
  switcherActive: string;
  switcherInactive: string;
  infoStripBg: string;
  infoStripBorder: string;
  infoIcon: string;
  sectionSubtext: string;
  headingText: string;
  cardSurface: string;
  cardRadius: string;
  cardHover: string;
  imageBg: string;
  divider: string;
  mutedText: string;
  priceText: string;
  strikeText: string;
  primaryBtnStyle: string;
  accentBtnStyle: string;
  promoBanner: string;
  inputBg: string;
  tabInactive: string;
  tabActive: string;
  footerBg: string;
  modalBg: string;
  modalSubBg: string;
}

const THEME_TOKENS: Record<LayoutThemeId, ThemeTokens> = {
  padrao: {
    pageBg: "bg-[#FAF7F2]",
    pageText: "text-[#1C1917]",
    headerBg: "bg-[#FAF7F2]/92",
    headerBorder: "border-stone-200/80",
    navText: "text-stone-600",
    navHover: "hover:text-stone-950",
    switcherBarBg: "bg-white",
    switcherBarBorder: "border-stone-200",
    switcherPillBg: "bg-stone-100 border border-stone-200",
    switcherActive: "bg-[#1C1917] text-white shadow-xs",
    switcherInactive: "text-stone-600 hover:text-stone-950",
    infoStripBg: "bg-white",
    infoStripBorder: "border-stone-200",
    infoIcon: "text-stone-400",
    sectionSubtext: "text-stone-500",
    headingText: "text-stone-950",
    cardSurface: "bg-white border border-stone-200/90",
    cardRadius: "rounded-2xl",
    cardHover: "hover:-translate-y-0.5 hover:shadow-md",
    imageBg: "bg-stone-100",
    divider: "border-stone-100",
    mutedText: "text-stone-600",
    priceText: "text-stone-950",
    strikeText: "text-stone-400",
    primaryBtnStyle: "bg-[#1C1917] text-white hover:bg-[#292524]",
    accentBtnStyle: "bg-[#C85A17] text-white hover:bg-[#B24E12]",
    promoBanner: "bg-linear-to-r from-[#1C1917] to-[#2E2520] text-white border border-stone-800",
    inputBg: "bg-white border-stone-300 text-stone-900 placeholder:text-stone-400",
    tabInactive: "bg-white text-stone-700 border border-stone-200 hover:bg-stone-50",
    tabActive: "bg-[#1C1917] text-white shadow-sm",
    footerBg: "bg-white border-stone-200 text-stone-500",
    modalBg: "bg-white text-stone-950 border border-stone-200",
    modalSubBg: "bg-stone-50 border-stone-200",
  },
  luxo: {
    pageBg: "bg-[#090907]",
    pageText: "text-[#F4F2ED]",
    headerBg: "bg-[#090907]/90",
    headerBorder: "border-[#C6B386]/20",
    navText: "text-[#B8B5AD]",
    navHover: "hover:text-[#F4F2ED]",
    switcherBarBg: "bg-[#11110D]",
    switcherBarBorder: "border-[#C6B386]/18",
    switcherPillBg: "bg-[#090907] border border-[#C6B386]/22",
    switcherActive: "bg-[#DFBC78] text-[#17130B] font-semibold shadow-xs",
    switcherInactive: "text-[#B8B5AD] hover:text-[#F4F2ED]",
    infoStripBg: "bg-[#12120E]",
    infoStripBorder: "border-[#C6B386]/18",
    infoIcon: "text-[#DFC286]",
    sectionSubtext: "text-[#A29F97]",
    headingText: "text-[#F4F2ED]",
    cardSurface: "bg-[#141410] border border-[#C6B386]/22",
    cardRadius: "rounded-2xl",
    cardHover: "hover:-translate-y-0.5 hover:border-[#DFC286]/50",
    imageBg: "bg-[#1C1B15]",
    divider: "border-white/[0.08]",
    mutedText: "text-[#A8A49B]",
    priceText: "text-[#E6CB92]",
    strikeText: "text-[#77736A]",
    primaryBtnStyle:
      "bg-linear-to-r from-[#F0D9A8] via-[#DFBC78] to-[#C89F54] text-[#17130B] font-semibold hover:brightness-105",
    accentBtnStyle:
      "bg-linear-to-r from-[#F0D9A8] via-[#DFBC78] to-[#C89F54] text-[#17130B] font-semibold hover:brightness-105",
    promoBanner:
      "bg-linear-to-r from-[#1A1812] via-[#221E14] to-[#161510] text-[#F4F2ED] border border-[#C6B386]/30",
    inputBg: "bg-[#0B0B09] border-[#C6B386]/25 text-[#F4F2ED] placeholder:text-[#7F7C74]",
    tabInactive: "bg-[#141410] text-[#B8B5AD] border border-[#C6B386]/20 hover:text-[#F4F2ED]",
    tabActive: "bg-[#DFBC78] text-[#17130B] font-semibold",
    footerBg: "bg-[#0D0D0A] border-[#C6B386]/18 text-[#9E9B93]",
    modalBg: "bg-[#141410] text-[#F4F2ED] border border-[#C6B386]/25",
    modalSubBg: "bg-[#0B0B09] border-[#C6B386]/18",
  },
  minimalista: {
    pageBg: "bg-[#EFF3F0]",
    pageText: "text-[#0F172A]",
    headerBg: "bg-white/95",
    headerBorder: "border-[#D6DFD9]",
    navText: "text-[#526058]",
    navHover: "hover:text-[#0F172A]",
    switcherBarBg: "bg-[#F5F8F6]",
    switcherBarBorder: "border-[#D6DFD9]",
    switcherPillBg: "bg-white border border-[#D6DFD9]",
    switcherActive: "bg-[#0F5132] text-white",
    switcherInactive: "text-[#526058] hover:text-[#0F172A]",
    infoStripBg: "bg-white",
    infoStripBorder: "border-[#D6DFD9]",
    infoIcon: "text-[#0F5132]",
    sectionSubtext: "text-[#526058]",
    headingText: "text-[#0F172A]",
    cardSurface: "bg-white border border-[#D6DFD9]",
    cardRadius: "rounded-lg",
    cardHover: "hover:border-[#0F5132]",
    imageBg: "bg-[#E5ECE7]",
    divider: "border-[#D6DFD9]",
    mutedText: "text-[#475569]",
    priceText: "text-[#0F5132]",
    strikeText: "text-slate-400",
    primaryBtnStyle: "bg-[#0F5132] text-white hover:bg-[#0B3D26]",
    accentBtnStyle: "bg-[#0F5132] text-white hover:bg-[#0B3D26]",
    promoBanner: "bg-white text-[#0F172A] border border-[#D6DFD9] border-l-4 border-l-[#0F5132]",
    inputBg: "bg-white border-[#C5D1C9] text-[#0F172A] placeholder:text-[#64748B]",
    tabInactive:
      "bg-white text-[#475569] border border-[#D6DFD9] hover:border-[#0F5132] hover:text-[#0F172A]",
    tabActive: "bg-[#0F5132] text-white border border-[#0F5132]",
    footerBg: "bg-white border-[#D6DFD9] text-[#526058]",
    modalBg: "bg-white text-[#0F172A] border border-[#D6DFD9]",
    modalSubBg: "bg-[#F5F8F6] border-[#D6DFD9]",
  },
};

export default function MenuSimulatorView({
  config,
  filters,
  onChangeFilters,
  layoutTheme,
  onChangeLayoutTheme,
  onBack,
  onOpenEditor,
}: MenuSimulatorViewProps) {
  const t = THEME_TOKENS[layoutTheme];

  const catalog = NICHE_CATALOGS[config.niche];
  const selectedCategory = catalog.categories.includes(filters.category ?? "")
    ? filters.category!
    : "all";
  const onlyOffers = filters.offers ?? false;
  const searchQuery = filters.q ?? "";
  const setSelectedCategory = (category: string) => onChangeFilters({ category });
  const setSearchQuery = (q: string) => onChangeFilters({ q });
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Item customization modal
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<MenuAddon[]>([]);
  const [itemNotes, setItemNotes] = useState("");
  const [itemQty, setItemQty] = useState(1);

  // Cart drawer & checkout modal
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [deliveryMode, setDeliveryMode] = useState<"entrega" | "retirada">("entrega");

  // Checkout fields
  const [customerName, setCustomerName] = useState(config.ownerName || "");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "cartao" | "dinheiro">("pix");
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const formatCustomerPhone = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const activeLayoutSpec = LAYOUT_THEMES.find((l) => l.id === layoutTheme) ?? {
    id: "padrao",
    number: 1,
    label: "Padrão",
    subtitle: "Clássico acolhedor",
  };

  const featuredItems = useMemo(
    () => catalog.items.filter((item) => item.featured && item.available).slice(0, 8),
    [catalog.items],
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalog.items.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
      if (
        onlyOffers &&
        !(
          typeof item.promoPrice === "number" &&
          item.promoPrice > 0 &&
          item.promoPrice < item.price
        )
      ) {
        return false;
      }
      if (q && !`${item.name} ${item.description} ${item.category}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [catalog.items, selectedCategory, onlyOffers, searchQuery]);

  const totalCount = useMemo(() => cart.reduce((acc, entry) => acc + entry.quantity, 0), [cart]);

  const subtotal = useMemo(
    () =>
      cart.reduce((acc, entry) => {
        const basePrice =
          typeof entry.item.promoPrice === "number" &&
          entry.item.promoPrice > 0 &&
          entry.item.promoPrice < entry.item.price
            ? entry.item.promoPrice
            : entry.item.price;
        const addonsTotal = entry.addons.reduce((sum, a) => sum + a.price, 0);
        return acc + (basePrice + addonsTotal) * entry.quantity;
      }, 0),
    [cart],
  );

  const isFreeDelivery = deliveryMode === "retirada" || subtotal >= config.freeDeliveryMin;
  const deliveryCost = isFreeDelivery ? 0 : config.deliveryFee;
  const grandTotal = subtotal + deliveryCost;

  const orderWhatsappHref = useMemo(() => {
    const itemLines = cart.map((entry) => {
      const basePrice =
        typeof entry.item.promoPrice === "number" &&
        entry.item.promoPrice > 0 &&
        entry.item.promoPrice < entry.item.price
          ? entry.item.promoPrice
          : entry.item.price;
      const unitPrice = basePrice + entry.addons.reduce((sum, a) => sum + a.price, 0);
      const parts = [
        `• ${entry.quantity}x ${entry.item.name} — ${formatBRL(unitPrice * entry.quantity)}`,
      ];
      if (entry.addons.length > 0) {
        parts.push(`  Adicionais: ${entry.addons.map((a) => a.name).join(", ")}`);
      }
      if (entry.notes) {
        parts.push(`  Obs.: ${entry.notes}`);
      }
      return parts.join("\n");
    });

    const paymentLabel =
      paymentMethod === "pix"
        ? "Pix"
        : paymentMethod === "cartao"
          ? "Cartão na entrega"
          : "Dinheiro";

    const deliveryLabel =
      deliveryMode === "entrega"
        ? `Entrega em ${customerAddress.trim() || "Endereço informado"}`
        : `Retirar em ${config.address}`;

    const text = [
      `*Novo Pedido · ${config.name}*`,
      "",
      "*Itens do pedido:*",
      ...itemLines,
      "",
      `*Subtotal:* ${formatBRL(subtotal)}`,
      `*${deliveryMode === "retirada" ? "Retirada" : "Taxa de entrega"}:* ${
        deliveryCost === 0 ? "Grátis" : formatBRL(deliveryCost)
      }`,
      `*Total:* ${formatBRL(grandTotal)}`,
      "",
      `*Cliente:* ${customerName.trim() || "Visitante"}`,
      ...(customerPhone.trim() ? [`*WhatsApp:* ${customerPhone.trim()}`] : []),
      `*Recebimento:* ${deliveryLabel}`,
      `*Pagamento:* ${paymentLabel}`,
    ].join("\n");

    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }, [
    cart,
    config.address,
    config.name,
    config.whatsapp,
    customerAddress,
    customerName,
    customerPhone,
    deliveryCost,
    deliveryMode,
    grandTotal,
    paymentMethod,
    subtotal,
  ]);

  const initials = useMemo(
    () =>
      config.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() || "")
        .join("") || "LJ",
    [config.name],
  );

  const openItemSheet = (item: MenuItem) => {
    setActiveItem(item);
    setSelectedAddons([]);
    setItemNotes("");
    setItemQty(1);
  };

  const toggleAddon = (addon: MenuAddon) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon],
    );
  };

  const addConfiguredToCart = () => {
    if (!activeItem) return;
    const addonKey = selectedAddons
      .map((a) => a.id)
      .sort()
      .join(",");
    const uid = `${activeItem.id}__${addonKey}__${itemNotes.trim()}`;

    setCart((prev) => {
      const existing = prev.find((e) => e.uid === uid);
      if (existing) {
        return prev.map((e) => (e.uid === uid ? { ...e, quantity: e.quantity + itemQty } : e));
      }
      return [
        ...prev,
        {
          uid,
          item: activeItem,
          addons: selectedAddons,
          notes: itemNotes.trim(),
          quantity: itemQty,
        },
      ];
    });
    setActiveItem(null);
    setOrderSubmitted(false);
  };

  const quickAdd = (item: MenuItem) => {
    const uid = `${item.id}____`;
    setCart((prev) => {
      const existing = prev.find((e) => e.uid === uid);
      if (existing) {
        return prev.map((e) => (e.uid === uid ? { ...e, quantity: e.quantity + 1 } : e));
      }
      return [...prev, { uid, item, addons: [], notes: "", quantity: 1 }];
    });
    setOrderSubmitted(false);
  };

  const updateCartQty = (uid: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) => (e.uid === uid ? { ...e, quantity: e.quantity + delta } : e))
        .filter((e) => e.quantity > 0),
    );
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setOrderSubmitted(true);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const isMinimal = layoutTheme === "minimalista";

  const renderProductCard = (item: MenuItem) => {
    const hasPromo =
      typeof item.promoPrice === "number" && item.promoPrice > 0 && item.promoPrice < item.price;
    const effectivePrice = hasPromo ? (item.promoPrice as number) : item.price;
    const hasAddons = Boolean(item.addons && item.addons.length > 0);

    if (isMinimal) {
      return (
        <article
          key={item.id}
          className={`group flex items-stretch gap-3 sm:gap-4 p-3 sm:p-3.5 transition-colors duration-150 ${t.cardSurface} ${t.cardRadius} ${t.cardHover}`}
        >
          <button
            type="button"
            onClick={() => openItemSheet(item)}
            className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-md overflow-hidden shrink-0 cursor-pointer ${t.imageBg}`}
          >
            {item.image ? (
              <img
                src={item.image}
                loading="lazy"
                width={1792}
                height={1008}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <UtensilsCrossed className="w-6 h-6 opacity-40" />
              </div>
            )}
          </button>

          <div className="flex-1 min-w-0 flex flex-col justify-between">
            <div>
              <div className={`flex items-center gap-1.5 text-[11px] truncate ${t.sectionSubtext}`}>
                <span className="truncate">{item.category}</span>
                <span aria-hidden="true">·</span>
                <span className="shrink-0 tabular-nums">{item.prepTime}</span>
              </div>

              <button
                type="button"
                onClick={() => openItemSheet(item)}
                className={`mt-0.5 text-left text-sm sm:text-base font-semibold leading-snug line-clamp-1 hover:underline underline-offset-2 cursor-pointer ${t.headingText}`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                {item.name}
              </button>

              <p className={`mt-1 text-xs line-clamp-2 leading-relaxed ${t.mutedText}`}>
                {item.description}
              </p>
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div className="flex items-baseline gap-2 min-w-0">
                <span className={`text-sm sm:text-base font-bold tabular-nums ${t.priceText}`}>
                  {formatBRL(effectivePrice)}
                </span>
                {hasPromo && (
                  <span className={`text-[11px] tabular-nums line-through ${t.strikeText}`}>
                    {formatBRL(item.price)}
                  </span>
                )}
              </div>

              <button
                type="button"
                disabled={!item.available}
                onClick={() => (hasAddons ? openItemSheet(item) : quickAdd(item))}
                aria-label={`Adicionar ${item.name}`}
                className={`inline-flex items-center justify-center gap-1 rounded-md px-3 py-1.5 min-h-[36px] text-xs font-semibold transition-colors shrink-0 cursor-pointer disabled:opacity-40 ${t.primaryBtnStyle}`}
              >
                <Plus aria-hidden="true" className="w-3.5 h-3.5" />
                <span className="whitespace-nowrap">{hasAddons ? "Escolher" : "Adicionar"}</span>
              </button>
            </div>
          </div>
        </article>
      );
    }

    return (
      <article
        key={item.id}
        className={`group flex flex-col overflow-hidden transition-all duration-200 ${t.cardSurface} ${t.cardRadius} ${t.cardHover}`}
      >
        <button
          type="button"
          onClick={() => openItemSheet(item)}
          className={`relative w-full aspect-[4/3] overflow-hidden text-left cursor-pointer ${t.imageBg}`}
        >
          {item.image ? (
            <img
              src={item.image}
              loading="lazy"
              width={768}
              height={768}
              alt={item.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <UtensilsCrossed className="w-8 h-8 opacity-40" />
            </div>
          )}
        </button>

        <div className="flex-1 flex flex-col p-3 sm:p-4">
          <div
            className={`flex items-center gap-1 text-[10px] sm:text-xs truncate ${t.sectionSubtext}`}
          >
            <span className="truncate">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0">{item.available ? "Disponível" : "Indisponível"}</span>
          </div>

          <button
            type="button"
            onClick={() => openItemSheet(item)}
            className={`mt-1 text-left text-[13.5px] sm:text-base font-semibold leading-snug line-clamp-2 hover:underline underline-offset-2 cursor-pointer ${t.headingText}`}
            style={{ fontFamily: "var(--font-display)" }}
          >
            {item.name}
          </button>

          <p
            className={`mt-1 text-[11.5px] sm:text-sm line-clamp-2 leading-relaxed flex-1 ${t.mutedText}`}
          >
            {item.description}
          </p>

          <div className={`mt-3 pt-2.5 border-t flex items-end justify-between gap-2 ${t.divider}`}>
            <div className="min-w-0">
              {hasPromo && (
                <div className={`text-[10px] sm:text-xs tabular-nums line-through ${t.strikeText}`}>
                  {formatBRL(item.price)}
                </div>
              )}
              <div className={`text-sm sm:text-base font-semibold tabular-nums ${t.priceText}`}>
                {formatBRL(effectivePrice)}
              </div>
            </div>

            <button
              type="button"
              disabled={!item.available}
              onClick={() => (hasAddons ? openItemSheet(item) : quickAdd(item))}
              aria-label={`Adicionar ${item.name}`}
              className={`inline-flex items-center justify-center gap-1 rounded-xl w-10 h-10 sm:w-auto sm:h-auto sm:px-3 sm:py-2 text-xs font-medium transition-opacity shrink-0 cursor-pointer disabled:opacity-40 ${t.primaryBtnStyle}`}
            >
              <Plus aria-hidden="true" className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline whitespace-nowrap">
                {hasAddons ? "Escolher" : "Adicionar"}
              </span>
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div
      className={`menu-spotlight-scope min-h-screen flex flex-col overflow-x-clip transition-colors duration-200 ${t.pageBg} ${t.pageText}`}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const button = (event.target as HTMLElement).closest("button");
        if (!button || !event.currentTarget.contains(button) || button.disabled) return;
        const rect = button.getBoundingClientRect();
        button.style.setProperty("--spotlight-x", `${event.clientX - rect.left}px`);
        button.style.setProperty("--spotlight-y", `${event.clientY - rect.top}px`);
        button.dataset.spotlightActive = "true";
      }}
      onPointerLeave={(event) => {
        event.currentTarget.querySelectorAll<HTMLButtonElement>('button[data-spotlight-active="true"]').forEach((button) => {
          delete button.dataset.spotlightActive;
        });
      }}
      onPointerDown={(event) => {
        const button = (event.target as HTMLElement).closest("button");
        if (!button || !event.currentTarget.contains(button) || button.disabled) return;
        const rect = button.getBoundingClientRect();
        button.style.setProperty("--spotlight-x", `${event.clientX - rect.left}px`);
        button.style.setProperty("--spotlight-y", `${event.clientY - rect.top}px`);
        button.dataset.spotlightActive = "true";
      }}
      onPointerUp={(event) => {
        const button = (event.target as HTMLElement).closest("button");
        if (button) delete button.dataset.spotlightActive;
      }}
    >
      {/* Sticky Top Navigation Bar (Dark Navy Blue above Hero) */}
      <header className="sticky top-0 z-40 border-b border-blue-400/25 bg-[#08152E] text-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 min-h-12 sm:min-h-14 py-1.5 flex flex-wrap items-center justify-between gap-1.5 sm:gap-5">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Voltar para página principal"
              className="inline-flex items-center justify-center w-8 h-9 sm:w-9 rounded-xl text-blue-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("hero")}
              className="text-sm sm:text-xl font-semibold tracking-tight whitespace-nowrap truncate max-w-[110px] sm:max-w-none text-left text-white cursor-pointer"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {config.name}
            </button>
          </div>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-blue-100/80"
          >
            <button
              type="button"
              onClick={() => scrollToSection("destaques")}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
            >
              Destaques
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("catalogo")}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
            >
              Catálogo
            </button>
            <button
              type="button"
              onClick={onBack}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
            >
              Ajustar dados
            </button>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Estilos de layout"
              className="inline-flex items-center p-0.5 sm:p-1 rounded-xl gap-0.5 sm:gap-1 bg-[#050D1E] border border-blue-300/25"
            >
              {LAYOUT_THEMES.map((item) => {
                const isActive = layoutTheme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeLayoutTheme(item.id)}
                    aria-pressed={isActive}
                    aria-label={`${item.number}. ${item.label}`}
                    title={`${item.number}. ${item.label}`}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-xs sm:text-sm tabular-nums transition-all cursor-pointer flex items-center justify-center ${
                      isActive
                        ? "bg-white text-[#08152E] font-bold shadow-xs"
                        : "text-blue-200 hover:text-white hover:bg-white/10 font-medium"
                    }`}
                  >
                    {item.number}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Abrir sacola com ${totalCount} itens`}
              className="cta-blue inline-flex items-center gap-1 sm:gap-2 rounded-xl border border-blue-400/35 px-2.5 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-opacity whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer"
            >
              <ShoppingBag aria-hidden="true" className="w-4 h-4" />
              <span className="hidden min-[360px]:inline">Sacola</span>
              <span className="tabular-nums">({totalCount})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Storefront Hero Section */}
      {isMinimal ? (
        <section id="hero" className="bg-white border-b border-[#D6DFD9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#0F5132]">
                <span>{config.niche}</span>
                <span aria-hidden="true">·</span>
                <span>Layout Minimalista</span>
              </div>

              <h1
                className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#0F172A]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {config.name}
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl">
                {catalog.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection("catalogo")}
                  className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold bg-[#0F5132] text-white hover:bg-[#0B3D26] transition-colors min-h-[44px] cursor-pointer"
                >
                  <span>Explorar Catálogo</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("endereco-contato")}
                  className="inline-flex items-center justify-center rounded-lg px-4 py-3 text-sm font-medium border border-[#D6DFD9] text-[#0F172A] hover:border-[#0F5132] transition-colors min-h-[44px] cursor-pointer"
                >
                  Endereço e contato
                </button>
              </div>

              <div className="pt-4 border-t border-[#D6DFD9] grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#475569]">
                <div className="flex items-center gap-2">
                  <MapPin aria-hidden="true" className="w-4 h-4 shrink-0 text-[#0F5132]" />
                  <span className="truncate">{config.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock aria-hidden="true" className="w-4 h-4 shrink-0 text-[#0F5132]" />
                  <span className="truncate">{config.openingHours}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-[#D6DFD9] bg-[#E5ECE7]">
                <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] w-full overflow-hidden">
                  {!heroImgFailed ? (
                    <img
                      src={catalog.heroImage}
                      fetchPriority="high"
                      width={1792}
                      height={1008}
                      alt={`Vitrine de ${config.name}`}
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#D6DFD9]" />
                  )}
                </div>
                <div className="px-4 py-3 bg-[#F5F8F6] border-t border-[#D6DFD9] flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] tabular-nums">
                  <span className="font-semibold text-[#0F172A]">
                    {initials} · Entrega {config.estimatedMinutes}
                  </span>
                  <span>Frete grátis acima de {formatBRL(config.freeDeliveryMin)}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section id="hero" className="relative overflow-hidden">
          <div className="relative min-h-[400px] sm:min-h-[520px] lg:min-h-[580px] flex items-end overflow-hidden bg-[#1C1917]">
            {!heroImgFailed ? (
              <img
                src={catalog.heroImage}
                fetchPriority="high"
                width={1792}
                height={1008}
                alt={`Vitrine de ${config.name}`}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-linear-to-br from-[#2C241E] to-[#11100E]" />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/25"
            />

            {/* Top-right monogram badge */}
            <div
              aria-hidden="true"
              className="hidden sm:flex items-center justify-center absolute right-8 top-8 lg:right-12 lg:top-12 w-20 h-20 lg:w-24 lg:h-24 rounded-2xl border border-white/25 bg-black/35 backdrop-blur-md text-white/95 text-2xl lg:text-3xl font-semibold tracking-tight shadow-2xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {initials}
            </div>

            {/* Bottom-right floating showcase card */}
            <div className="hidden lg:block absolute right-12 bottom-14 z-10 w-72 rounded-2xl border border-white/20 bg-black/45 backdrop-blur-md p-5 text-white shadow-2xl">
              <p className="text-[11px] font-medium text-stone-300">
                Vitrine Interativa · {config.niche}
              </p>
              <p
                className="mt-1.5 text-lg font-semibold leading-snug"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Personalize variações e monte seu pedido em segundos
              </p>
              <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between text-xs text-stone-200 tabular-nums">
                <span>Entrega {config.estimatedMinutes}</span>
                <button
                  type="button"
                  onClick={() => scrollToSection("catalogo")}
                  className="underline underline-offset-4 hover:text-white font-medium cursor-pointer"
                >
                  Ver itens
                </button>
              </div>
            </div>

            {/* Bottom-left hero text */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-16">
              <div className="max-w-2xl text-white">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-stone-200/90 font-medium">
                  <span>{config.niche}</span>
                  <span aria-hidden="true">·</span>
                  <span>Modo Demonstração</span>
                </div>
                <h1
                  className="mt-2 sm:mt-3 text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {config.name}
                </h1>
                <p className="mt-2.5 sm:mt-4 text-sm sm:text-lg text-stone-200 leading-relaxed max-w-xl">
                  {catalog.tagline}
                </p>
                <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection("catalogo")}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm sm:text-base font-semibold shadow-md transition-opacity min-h-[44px] cursor-pointer ${t.accentBtnStyle}`}
                  >
                    <span>Explorar Catálogo</span>
                    <ArrowRight aria-hidden="true" className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Store Info Strip */}
          <div
            className={`relative z-20 border-b transition-colors ${t.infoStripBg} ${t.infoStripBorder}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div
                className={`grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-6 text-xs sm:text-sm ${t.mutedText}`}
              >
                <div className="flex items-center gap-2">
                  <MapPin aria-hidden="true" className={`w-4 h-4 shrink-0 ${t.infoIcon}`} />
                  <span className="truncate">{config.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock aria-hidden="true" className={`w-4 h-4 shrink-0 ${t.infoIcon}`} />
                  <span className="truncate">{config.openingHours}</span>
                </div>
                <div className={`tabular-nums font-medium ${t.headingText}`}>
                  Entrega {config.estimatedMinutes} · Frete grátis acima de{" "}
                  {formatBRL(config.freeDeliveryMin)}
                </div>
              </div>

              <button
                type="button"
                onClick={onBack}
                className={`sm:hidden self-start text-xs font-medium underline underline-offset-4 cursor-pointer ${t.headingText}`}
              >
                Ajustar dados da loja
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Categories Bar Immediately Below Hero (All Menus & All 3 Layouts) */}
      <section
        aria-label="Categorias do cardápio"
        className={`border-b transition-colors ${t.switcherBarBg} ${t.switcherBarBorder}`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-3.5 flex flex-wrap items-center gap-2 sm:gap-2.5">
          <span
            className={`text-xs font-semibold shrink-0 pr-1 ${t.sectionSubtext}`}
          >
            Categorias:
          </span>

          <button
            type="button"
            onClick={() => {
              onChangeFilters({ category: "all", offers: false });
              scrollToSection("catalogo");
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium ${
              isMinimal ? "rounded-md" : "rounded-xl"
            } transition-colors whitespace-normal text-center min-h-[38px] cursor-pointer ${
              selectedCategory === "all" && !onlyOffers ? t.tabActive : t.tabInactive
            }`}
          >
            Todos ({catalog.items.length})
          </button>

          {catalog.categories.map((cat) => {
            const count = catalog.items.filter((i) => i.category === cat).length;
            if (count === 0) return null;
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={`hero-cat-${cat}`}
                type="button"
                onClick={() => {
                  onChangeFilters({ category: cat, offers: false });
                  scrollToSection("catalogo");
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium ${
                  isMinimal ? "rounded-md" : "rounded-xl"
                } transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer ${
                  isSelected ? t.tabActive : t.tabInactive
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Catalog Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pb-8 sm:pb-12">
        {/* Destaques do Cardápio */}
        {featuredItems.length > 0 && (
          <section id="destaques" className="pt-8 sm:pt-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5 sm:mb-6">
              <div>
                <p className={`text-xs font-medium ${t.sectionSubtext}`}>
                  Seleção principal da casa
                </p>
                <h2
                  className={`mt-1 text-xl sm:text-3xl font-semibold ${t.headingText}`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Destaques do Cardápio
                </h2>
              </div>
              <p className={`text-xs sm:text-sm ${t.sectionSubtext}`}>
                Toque em qualquer item para personalizar variações e adicionais.
              </p>
            </div>

            <div
              className={
                isMinimal
                  ? "grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4"
                  : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-5"
              }
            >
              {featuredItems.map((item) => renderProductCard(item))}
            </div>
          </section>
        )}

        {/* Promotional Banner */}
        <section className="my-8 sm:my-12">
          <div
            className={`${isMinimal ? "rounded-lg" : "rounded-2xl"} p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${t.promoBanner}`}
          >
            <div>
              <p className={`text-xs font-medium ${isMinimal ? "text-[#0F5132]" : "opacity-75"}`}>
                Promoção ativa nesta demonstração
              </p>
              <h3
                className="mt-1 text-xl sm:text-2xl font-semibold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {catalog.promoTitle}
              </h3>
              <p
                className={`mt-1 text-xs sm:text-sm max-w-xl ${isMinimal ? "text-[#475569]" : "opacity-85"}`}
              >
                {catalog.promoSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onChangeFilters({ offers: true, category: "all" });
                scrollToSection("catalogo");
              }}
              className={`inline-flex items-center justify-center gap-2 ${
                isMinimal ? "rounded-lg" : "rounded-xl"
              } px-5 py-3 text-sm font-semibold shrink-0 cursor-pointer whitespace-nowrap ${t.accentBtnStyle}`}
            >
              <span>Ver ofertas</span>
              <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Catálogo Completo */}
        <section id="catalogo" className="pt-2 sm:pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
            <div>
              <p className={`text-xs font-medium ${t.sectionSubtext}`}>
                Catálogo demonstrativo · Produtos e valores de exemplo
              </p>
              <h2
                className={`mt-1 text-xl sm:text-3xl font-semibold ${t.headingText}`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                Catálogo Completo
              </h2>
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 opacity-50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar produto..."
                  aria-label="Buscar produto no catálogo"
                  className={`w-full pl-9 pr-3 py-2 text-sm rounded-xl border focus:outline-none min-h-[42px] ${t.inputBg}`}
                />
              </div>

              <button
                type="button"
                onClick={() => onChangeFilters({ offers: !onlyOffers })}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer ${
                  onlyOffers ? t.tabActive : t.tabInactive
                }`}
              >
                Ofertas
              </button>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar por categoria"
            className={`flex flex-wrap items-center gap-2 pb-4 mb-6 border-b ${t.divider}`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors whitespace-normal text-center min-h-[40px] cursor-pointer ${
                selectedCategory === "all" ? t.tabActive : t.tabInactive
              }`}
            >
              Todos ({catalog.items.length})
            </button>
            {catalog.categories.map((cat) => {
              const count = catalog.items.filter((i) => i.category === cat).length;
              if (count === 0) return null;
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                    isSelected ? t.tabActive : t.tabInactive
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {filteredItems.length === 0 ? (
            <div className={`p-10 text-center ${t.cardSurface} ${t.cardRadius}`}>
              <p
                className={`text-lg font-medium ${t.headingText}`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                Nenhum item encontrado com este filtro
              </p>
              <p className={`mt-1 text-sm ${t.sectionSubtext}`}>
                Limpe a busca ou selecione outra categoria para visualizar o catálogo completo.
              </p>
              <button
                type="button"
                onClick={() => {
                  onChangeFilters({ category: "all", offers: false, q: "" });
                }}
                className={`mt-4 px-4 py-2 rounded-xl text-sm font-medium cursor-pointer ${t.primaryBtnStyle}`}
              >
                Mostrar todos os produtos
              </button>
            </div>
          ) : (
            <div
              className={
                isMinimal
                  ? "grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4"
                  : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-5"
              }
            >
              {filteredItems.map((item) => renderProductCard(item))}
            </div>
          )}
        </section>

        {/* End of Catalog: Store Address, Location & Phone */}
        <section
          id="endereco-contato"
          aria-label="Endereço, localização e telefone da loja"
          className="mt-10 sm:mt-14"
        >
          {isMinimal ? (
            <div className="bg-white border border-[#D6DFD9] rounded-lg overflow-hidden">
              <div className="px-5 py-4 sm:px-7 sm:py-5 bg-[#F5F8F6] border-b border-[#D6DFD9] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2
                  className="text-lg sm:text-2xl font-semibold text-[#0F172A]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {config.name} · Endereço e Contato
                </h2>
                <p className="text-xs sm:text-sm text-[#526058]">{config.openingHours}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D6DFD9]">
                <div className="p-5 sm:p-6 flex items-start gap-3">
                  <MapPin aria-hidden="true" className="w-5 h-5 mt-0.5 shrink-0 text-[#0F5132]" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#526058]">Endereço</p>
                    <p className="mt-1 text-sm sm:text-base font-medium text-[#0F172A]">
                      {config.address}
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex items-start gap-3">
                  <ExternalLink
                    aria-hidden="true"
                    className="w-5 h-5 mt-0.5 shrink-0 text-[#0F5132]"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#526058]">Localização</p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        config.address,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#0F5132] underline underline-offset-4 hover:opacity-80"
                    >
                      <span>Ver localização no mapa</span>
                    </a>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex items-start gap-3">
                  <Phone aria-hidden="true" className="w-5 h-5 mt-0.5 shrink-0 text-[#0F5132]" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#526058]">Telefone</p>
                    <a
                      href={`tel:+55${config.whatsapp.replace(/\D/g, "")}`}
                      className="mt-1 inline-block text-sm sm:text-base font-semibold tabular-nums text-[#0F172A] hover:underline underline-offset-4"
                    >
                      {config.whatsapp}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className={`p-5 sm:p-8 ${t.cardSurface} ${t.cardRadius}`}>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b border-current/10">
                <div>
                  <p className={`text-xs font-medium ${t.sectionSubtext}`}>
                    Dados do estabelecimento
                  </p>
                  <h2
                    className={`mt-1 text-xl sm:text-2xl font-semibold ${t.headingText}`}
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {config.name} · Endereço e Contato
                  </h2>
                </div>
                <p className={`text-xs sm:text-sm ${t.sectionSubtext}`}>{config.openingHours}</p>
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                <div className="flex items-start gap-3">
                  <MapPin aria-hidden="true" className={`w-5 h-5 mt-0.5 shrink-0 ${t.infoIcon}`} />
                  <div className="min-w-0">
                    <p className={`text-xs font-medium ${t.sectionSubtext}`}>Endereço</p>
                    <p className={`mt-0.5 text-sm sm:text-base font-medium ${t.headingText}`}>
                      {config.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ExternalLink
                    aria-hidden="true"
                    className={`w-5 h-5 mt-0.5 shrink-0 ${t.infoIcon}`}
                  />
                  <div className="min-w-0">
                    <p className={`text-xs font-medium ${t.sectionSubtext}`}>Localização</p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        config.address,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-0.5 inline-flex items-center gap-1.5 text-sm sm:text-base font-medium underline underline-offset-4 hover:opacity-80 ${t.headingText}`}
                    >
                      <span>Ver localização no mapa</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone aria-hidden="true" className={`w-5 h-5 mt-0.5 shrink-0 ${t.infoIcon}`} />
                  <div className="min-w-0">
                    <p className={`text-xs font-medium ${t.sectionSubtext}`}>Telefone</p>
                    <a
                      href={`tel:+55${config.whatsapp.replace(/\D/g, "")}`}
                      className={`mt-0.5 inline-block text-sm sm:text-base font-semibold tabular-nums hover:underline underline-offset-4 ${t.headingText}`}
                    >
                      {config.whatsapp}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* End-of-Page Animated Wave & Blue CTA (nothing below the button) */}
      <section aria-label="Criar minha página" className="relative w-full overflow-hidden">
        <div className="relative w-full h-20 sm:h-28 overflow-hidden pointer-events-none select-none">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute bottom-0 left-0 w-full h-full text-[#154DA8]/35"
          >
            <path
              d="M0,56 C150,104 150,8 300,56 C450,104 450,8 600,56 C750,104 750,8 900,56 C1050,104 1050,8 1200,56 L1200,120 L0,120 Z"
              fill="currentColor"
            />
          </svg>
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute bottom-0 left-0 w-full h-[88%] text-[#0A162B]"
          >
            <path
              d="M0,62 C150,14 150,110 300,62 C450,14 450,110 600,62 C750,14 750,110 900,62 C1050,14 1050,110 1200,62 L1200,120 L0,120 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <div className="bg-linear-to-b from-[#0A162B] to-[#070E1C] text-white px-4 sm:px-6 pt-3 pb-10">
          <div className="max-w-md mx-auto text-center">
            <p className="text-xs font-medium text-blue-200/80">
              Layout selecionado: {activeLayoutSpec.number}. {activeLayoutSpec.label}
            </p>
            <h2
              className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Gostou desse catálogo?
            </h2>

            <div className="mt-6">
              <button
                type="button"
                onClick={onOpenEditor}
                className="cta-blue w-full min-h-[56px] px-6 py-3 rounded-[16px] border border-[#60A5FA]/30 text-white font-semibold text-[15.5px] flex items-center justify-between gap-3 cursor-pointer transition-all duration-150 active:scale-[0.985]"
              >
                <MessageCircle aria-hidden="true" className="w-5 h-5 shrink-0 opacity-90" />
                <span className="text-center leading-snug whitespace-nowrap">
                  Quero criar minha página
                </span>
                <ArrowRight aria-hidden="true" className="w-5 h-5 shrink-0 stroke-[2.2]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Floating Cart Button */}
      {cart.length > 0 && !cartOpen && !checkoutOpen && (
        <div className="fixed bottom-4 inset-x-4 z-30 sm:hidden">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className={`w-full h-13 px-5 rounded-2xl font-semibold text-[15px] flex items-center justify-between shadow-2xl cursor-pointer ${t.primaryBtnStyle}`}
          >
            <span className="tabular-nums">Ver sacola ({totalCount})</span>
            <span className="tabular-nums">{formatBRL(grandTotal)}</span>
          </button>
        </div>
      )}

      {/* Item Customization Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-xs p-0 sm:p-4"
          onClick={() => setActiveItem(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="item-modal-title"
        >
          <div
            className={`w-full sm:max-w-[460px] rounded-t-3xl sm:rounded-2xl p-6 max-h-[90vh] overflow-y-auto shadow-2xl ${t.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className={`text-xs ${t.sectionSubtext}`}>
                  {activeItem.category} · {activeItem.prepTime}
                </p>
                <h3
                  id="item-modal-title"
                  className="mt-1 text-xl font-semibold"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {activeItem.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Fechar item"
                className="min-h-[40px] min-w-[40px] -mr-1.5 -mt-1.5 rounded-xl flex items-center justify-center opacity-70 hover:opacity-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className={`mt-2.5 text-sm leading-relaxed ${t.mutedText}`}>
              {activeItem.description}
            </p>

            {activeItem.addons && activeItem.addons.length > 0 && (
              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wide opacity-75 mb-2.5">
                  Adicionais opcionais
                </h4>
                <div className="space-y-2">
                  {activeItem.addons.map((addon) => {
                    const checked = selectedAddons.some((a) => a.id === addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon)}
                        className={`w-full min-h-[48px] px-4 rounded-xl border flex items-center justify-between text-left transition-colors cursor-pointer ${
                          checked ? t.tabActive : t.modalSubBg
                        }`}
                      >
                        <span className="text-sm font-medium">{addon.name}</span>
                        <span className="text-xs font-semibold tabular-nums">
                          + {formatBRL(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-5">
              <label htmlFor="item-notes" className="block text-sm font-semibold mb-1.5">
                Alguma observação?
              </label>
              <textarea
                id="item-notes"
                rows={2}
                value={itemNotes}
                onChange={(e) => setItemNotes(e.target.value)}
                placeholder="Ex.: Sem cebola, maionese à parte..."
                className={`w-full p-3.5 rounded-xl border text-sm focus:outline-none resize-none ${t.inputBg}`}
              />
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div
                className={`inline-flex items-center h-[48px] rounded-xl border ${t.modalSubBg}`}
              >
                <button
                  type="button"
                  onClick={() => setItemQty((q) => Math.max(1, q - 1))}
                  aria-label="Diminuir quantidade"
                  className="w-11 h-full flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums">
                  {itemQty}
                </span>
                <button
                  type="button"
                  onClick={() => setItemQty((q) => q + 1)}
                  aria-label="Aumentar quantidade"
                  className="w-11 h-full flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={addConfiguredToCart}
                className={`flex-1 h-[48px] px-4 rounded-xl font-semibold text-sm flex items-center justify-between cursor-pointer ${t.accentBtnStyle}`}
              >
                <span>Adicionar</span>
                <span className="tabular-nums">
                  {formatBRL(
                    ((typeof activeItem.promoPrice === "number" &&
                    activeItem.promoPrice > 0 &&
                    activeItem.promoPrice < activeItem.price
                      ? activeItem.promoPrice
                      : activeItem.price) +
                      selectedAddons.reduce((s, a) => s + a.price, 0)) *
                      itemQty,
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer (Sua sacola) */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
          onClick={() => setCartOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Sacola de pedidos"
        >
          <aside
            className={`w-full max-w-md h-full border-l flex flex-col shadow-2xl ${t.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`px-6 py-5 border-b flex items-center justify-between ${t.divider}`}>
              <div>
                <h2 className="text-xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                  Sua sacola
                </h2>
                <p className={`text-xs ${t.sectionSubtext}`}>{config.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Fechar sacola"
                className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center opacity-70 hover:opacity-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {cart.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <ShoppingBag aria-hidden="true" className="w-10 h-10 mx-auto opacity-40" />
                  <p className="text-base font-medium">Sua sacola está vazia</p>
                  <p className={`text-sm ${t.sectionSubtext}`}>
                    Escolha itens do cardápio para simular um pedido completo.
                  </p>
                </div>
              ) : (
                <>
                  <div className={`grid grid-cols-2 gap-1 p-1 rounded-xl border ${t.modalSubBg}`}>
                    <button
                      type="button"
                      onClick={() => setDeliveryMode("entrega")}
                      className={`py-2 text-xs font-medium rounded-lg transition-colors min-h-[40px] cursor-pointer ${
                        deliveryMode === "entrega" ? t.tabActive : t.sectionSubtext
                      }`}
                    >
                      Entrega
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMode("retirada")}
                      className={`py-2 text-xs font-medium rounded-lg transition-colors min-h-[40px] cursor-pointer ${
                        deliveryMode === "retirada" ? t.tabActive : t.sectionSubtext
                      }`}
                    >
                      Retirar no local
                    </button>
                  </div>

                  {deliveryMode === "entrega" && subtotal < config.freeDeliveryMin && (
                    <p className={`text-xs tabular-nums ${t.sectionSubtext}`}>
                      Faltam {formatBRL(config.freeDeliveryMin - subtotal)} para frete grátis.
                    </p>
                  )}

                  <div className="space-y-3">
                    {cart.map((entry) => {
                      const basePrice =
                        typeof entry.item.promoPrice === "number" &&
                        entry.item.promoPrice > 0 &&
                        entry.item.promoPrice < entry.item.price
                          ? entry.item.promoPrice
                          : entry.item.price;
                      const unitPrice =
                        basePrice + entry.addons.reduce((sum, a) => sum + a.price, 0);

                      return (
                        <div
                          key={entry.uid}
                          className={`rounded-2xl border p-4 space-y-2.5 ${t.modalSubBg}`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h4 className="font-medium text-sm truncate">{entry.item.name}</h4>
                              {entry.addons.length > 0 && (
                                <p className={`mt-0.5 text-xs ${t.sectionSubtext}`}>
                                  {entry.addons.map((a) => a.name).join(" · ")}
                                </p>
                              )}
                              {entry.notes && (
                                <p className={`mt-1 text-xs italic ${t.mutedText}`}>
                                  Obs.: {entry.notes}
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => updateCartQty(entry.uid, -entry.quantity)}
                              aria-label={`Remover ${entry.item.name}`}
                              className="opacity-60 hover:opacity-100 w-9 h-9 flex items-center justify-center rounded-lg shrink-0 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between pt-1">
                            <div
                              className={`inline-flex items-center rounded-lg border ${t.modalBg}`}
                            >
                              <button
                                type="button"
                                aria-label="Diminuir"
                                onClick={() => updateCartQty(entry.uid, -1)}
                                className="w-9 h-9 flex items-center justify-center cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold tabular-nums">
                                {entry.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="Aumentar"
                                onClick={() => updateCartQty(entry.uid, 1)}
                                className="w-9 h-9 flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold tabular-nums">
                              {formatBRL(unitPrice * entry.quantity)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className={`p-6 border-t space-y-3 ${t.divider}`}>
                <div className="space-y-1.5 text-sm">
                  <div className={`flex justify-between ${t.mutedText}`}>
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatBRL(subtotal)}</span>
                  </div>
                  <div className={`flex justify-between ${t.mutedText}`}>
                    <span>
                      {deliveryMode === "retirada" ? "Retirada no balcão" : "Taxa de entrega"}
                    </span>
                    <span className="tabular-nums">
                      {deliveryCost === 0 ? "Grátis" : formatBRL(deliveryCost)}
                    </span>
                  </div>
                  <div
                    className={`flex justify-between pt-2 border-t text-base font-semibold ${t.divider}`}
                  >
                    <span>Total</span>
                    <span className="tabular-nums">{formatBRL(grandTotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    setOrderSubmitted(false);
                    setCheckoutOpen(true);
                  }}
                  className={`w-full rounded-xl py-3.5 px-5 text-sm font-semibold min-h-[46px] cursor-pointer ${t.accentBtnStyle}`}
                >
                  Finalizar Pedido de Demonstração
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Checkout Modal */}
      {checkoutOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-xs p-0 sm:p-4"
          onClick={() => {
            if (orderSubmitted) {
              setCart([]);
              setOrderSubmitted(false);
            }
            setCheckoutOpen(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Checkout demonstrativo"
        >
          <div
            className={`relative w-full max-w-xl max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-2xl shadow-2xl p-6 sm:p-8 ${t.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                if (orderSubmitted) {
                  setCart([]);
                  setOrderSubmitted(false);
                }
                setCheckoutOpen(false);
              }}
              aria-label="Fechar checkout"
              className={`absolute right-4 top-4 w-10 h-10 rounded-xl border flex items-center justify-center cursor-pointer ${t.modalSubBg}`}
            >
              <X className="w-4 h-4" />
            </button>

            {orderSubmitted ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3 pr-10">
                  <div className="w-9 h-9 rounded-full bg-emerald-600/15 text-emerald-600 flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <p className={`text-xs font-medium ${t.sectionSubtext}`}>
                      Pedido de Teste (Demonstração) · Nenhuma cobrança realizada
                    </p>
                    <h2
                      className="text-2xl font-semibold mt-0.5"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Pedido confirmado na simulação
                    </h2>
                  </div>
                </div>

                <div className={`rounded-2xl border p-4 space-y-2 text-sm ${t.modalSubBg}`}>
                  <p>
                    <strong>Loja:</strong> {config.name}
                  </p>
                  <p>
                    <strong>Cliente:</strong> {customerName.trim() || "Visitante"}
                  </p>
                  <p className="inline-flex items-center gap-1.5 tabular-nums">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{customerPhone.trim() || config.whatsapp}</span>
                  </p>
                  <p>
                    <strong>Recebimento:</strong>{" "}
                    {deliveryMode === "entrega"
                      ? `Entrega em ${customerAddress.trim() || "Endereço informado"}`
                      : `Retirar em ${config.address}`}
                  </p>
                  <p>
                    <strong>Pagamento:</strong>{" "}
                    {paymentMethod === "pix"
                      ? "Pix"
                      : paymentMethod === "cartao"
                        ? "Cartão na entrega"
                        : "Dinheiro"}
                  </p>
                  <p className="pt-2 border-t border-current/10 font-semibold tabular-nums">
                    Total do pedido: {formatBRL(grandTotal)}
                  </p>
                </div>

                <a
                  href={orderWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    window.setTimeout(() => {
                      setCart([]);
                      setOrderSubmitted(false);
                      setCheckoutOpen(false);
                      scrollToSection("catalogo");
                    }, 300);
                  }}
                  className="cta-blue w-full h-12 px-5 rounded-xl border border-blue-400/30 text-sm font-semibold text-white flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <MessageCircle aria-hidden="true" className="w-4 h-4 shrink-0" />
                  <span>Enviar pedido para o WhatsApp</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setCart([]);
                    setOrderSubmitted(false);
                    setCheckoutOpen(false);
                    scrollToSection("catalogo");
                  }}
                  className={`w-full py-2 text-xs font-medium underline underline-offset-4 cursor-pointer ${t.sectionSubtext}`}
                >
                  Voltar ao cardápio sem abrir WhatsApp
                </button>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div className="pr-10">
                  <p className={`text-xs font-medium ${t.sectionSubtext}`}>
                    Checkout demonstrativo · {config.name}
                  </p>
                  <h2
                    className="mt-1 text-2xl font-semibold"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Dados para entrega e pagamento
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="chk-name" className="block text-xs font-semibold mb-1.5">
                      Nome completo
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex.: Maria Oliveira"
                      className={`w-full h-11 px-3.5 rounded-xl border text-sm focus:outline-none ${t.inputBg}`}
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-phone" className="block text-xs font-semibold mb-1.5">
                      WhatsApp com DDD
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(formatCustomerPhone(e.target.value))}
                      placeholder="(61) 99999-9999 (opcional)"
                      className={`w-full h-11 px-3.5 rounded-xl border text-sm tabular-nums focus:outline-none ${t.inputBg}`}
                    />
                  </div>
                </div>

                {deliveryMode === "entrega" && (
                  <div>
                    <label htmlFor="chk-address" className="block text-xs font-semibold mb-1.5">
                      Endereço completo
                    </label>
                    <input
                      id="chk-address"
                      type="text"
                      required
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Rua, número, bairro e complemento"
                      className={`w-full h-11 px-3.5 rounded-xl border text-sm focus:outline-none ${t.inputBg}`}
                    />
                  </div>
                )}

                <div>
                  <span className="block text-xs font-semibold mb-1.5">Forma de pagamento</span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "pix", label: "Pix" },
                      { id: "cartao", label: "Cartão" },
                      { id: "dinheiro", label: "Dinheiro" },
                    ].map((pm) => (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id as "pix" | "cartao" | "dinheiro")}
                        className={`h-11 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                          paymentMethod === pm.id ? t.tabActive : t.tabInactive
                        }`}
                      >
                        {pm.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  className={`rounded-xl border p-4 flex items-center justify-between text-sm ${t.modalSubBg}`}
                >
                  <span className="font-medium">Total a pagar ({totalCount} itens)</span>
                  <span className="text-base font-bold tabular-nums">{formatBRL(grandTotal)}</span>
                </div>

                <button
                  type="submit"
                  className={`w-full h-12 rounded-xl text-sm font-semibold cursor-pointer ${t.accentBtnStyle}`}
                >
                  Confirmar pedido de demonstração
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
