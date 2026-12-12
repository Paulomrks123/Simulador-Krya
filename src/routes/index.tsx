import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { category?: string; offers?: boolean; q?: string } => ({
    ...(typeof search["category"] === "string" ? { category: search["category"] } : {}),
    ...(search["offers"] === true ? { offers: true } : {}),
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Simulador de Cardápio" },
      {
        name: "description",
        content: "Personalize sua demonstração e crie o cardápio digital da sua loja em segundos.",
      },
      { property: "og:title", content: "Simulador de Cardápio" },
      {
        property: "og:description",
        content:
          "Experimente 17 nichos, três estilos de cardápio e pedidos demonstrativos sem cadastro.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

import { useState } from "react";
import BuilderModal from "../components/BuilderModal";
import LandingConfigurator from "../components/LandingConfigurator";
import MenuSimulatorView from "../components/MenuSimulatorView";
import { LayoutThemeId, NICHE_CATALOGS, StoreConfig, StoreNiche } from "../data/menuCatalog";

function Index() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const [storeName, setStoreName] = useState("");
  const [storeAddress, setStoreAddress] = useState("");
  const [niche, setNiche] = useState<StoreNiche>("Hamburgueria");
  const [layoutTheme, setLayoutTheme] = useState<LayoutThemeId>("padrao");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const [view, setView] = useState<"landing" | "simulator">("landing");
  const [builderOpen, setBuilderOpen] = useState(false);

  const [activeConfig, setActiveConfig] = useState<StoreConfig>({
    ownerName: "",
    name: "Casa do Sabor",
    address: "Rua das Flores, 123",
    niche: "Hamburgueria",
    whatsapp: "(61) 99308-6986",
    openingHours: NICHE_CATALOGS["Hamburgueria"].defaultHours,
    deliveryFee: 7.9,
    freeDeliveryMin: 95,
    estimatedMinutes: "35–50 min",
  });

  const handleCreateStore = () => {
    setActiveConfig((prev) => ({
      ...prev,
      ownerName: contactName.trim() || prev.ownerName || "",
      name: storeName.trim() || "Casa do Sabor",
      address: storeAddress.trim() || "Rua das Flores, 123",
      niche,
      whatsapp: contactPhone.trim() || prev.whatsapp,
      openingHours: NICHE_CATALOGS[niche].defaultHours,
    }));
    setView("simulator");
  };

  const handleContactChange = (nextName: string, nextPhone: string) => {
    setContactName(nextName);
    setContactPhone(nextPhone);
    setActiveConfig((prev) => ({
      ...prev,
      ownerName: nextName.trim(),
      whatsapp: nextPhone.trim() || "(61) 99308-6986",
    }));
  };

  return (
    <>
      {view === "landing" ? (
        <LandingConfigurator
          storeName={storeName}
          storeAddress={storeAddress}
          niche={niche}
          onChangeStoreName={setStoreName}
          onChangeStoreAddress={setStoreAddress}
          onChangeNiche={setNiche}
          onCreateStore={handleCreateStore}
          onOpenBuilderCard={() => setBuilderOpen(true)}
        />
      ) : (
        <MenuSimulatorView
          config={activeConfig}
          filters={filters}
          onChangeFilters={(next) => {
            void navigate({
              to: ".",
              search: (prev) => ({ ...prev, ...next }),
              replace: true,
              resetScroll: false,
            });
          }}
          layoutTheme={layoutTheme}
          onChangeLayoutTheme={setLayoutTheme}
          onBack={() => setView("landing")}
          onOpenEditor={() => setBuilderOpen(true)}
        />
      )}

      <BuilderModal
        isOpen={builderOpen}
        layoutTheme={layoutTheme}
        selectedNiche={view === "simulator" ? activeConfig.niche : niche}
        storeName={view === "simulator" ? activeConfig.name : storeName}
        initialName={contactName}
        initialPhone={contactPhone}
        onContactChange={handleContactChange}
        onClose={() => setBuilderOpen(false)}
      />
    </>
  );
}
