import { fireEvent, render, screen, within, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import MenuSimulatorView from "../components/MenuSimulatorView";
import BuilderModal from "../components/BuilderModal";
import { NICHE_CATALOGS, STORE_NICHES, type StoreConfig } from "../data/menuCatalog";

const config: StoreConfig = {
  name: "Loja Teste",
  address: "Rua Teste, 10",
  niche: "Hamburgueria",
  whatsapp: "(61) 99308-6986",
  openingHours: "18h às 23h",
  deliveryFee: 7.9,
  freeDeliveryMin: 95,
  estimatedMinutes: "35–50 min",
};
const noop = () => {};
afterEach(cleanup);
function simulator() {
  render(
    <MenuSimulatorView
      config={config}
      filters={{}}
      onChangeFilters={noop}
      layoutTheme="padrao"
      onChangeLayoutTheme={noop}
      onBack={noop}
      onOpenEditor={noop}
    />,
  );
}

describe("Imported menu simulator", () => {
  it("keeps a complete sample menu for every supplied niche", () => {
    expect(STORE_NICHES).toHaveLength(17);
    for (const niche of STORE_NICHES) {
      const catalog = NICHE_CATALOGS[niche];
      expect(catalog.items.length).toBeGreaterThanOrEqual(16);
      expect(catalog.categories).toHaveLength(4);
      expect(new Set(catalog.items.map((i) => i.id)).size).toBe(catalog.items.length);
    }
  });
  it("uses promotional price plus extras and quantity, then waives delivery for pickup", () => {
    simulator();
    const item = NICHE_CATALOGS.Hamburgueria.items.find(
      (i) => i.addons?.length && i.promoPrice && i.promoPrice < i.price,
    )!;
    const addon = item.addons![0]!;
    fireEvent.click(screen.getAllByRole("button", { name: `Adicionar ${item.name}` })[0]!);
    const dialog = screen.getByRole("dialog", { name: item.name });
    fireEvent.click(within(dialog).getByRole("button", { name: new RegExp(addon.name) }));
    fireEvent.click(within(dialog).getByRole("button", { name: "Aumentar quantidade" }));
    fireEvent.click(within(dialog).getByRole("button", { name: /^Adicionar / }));
    fireEvent.click(screen.getByRole("button", { name: "Abrir sacola com 2 itens" }));
    const bag = screen.getByRole("dialog", { name: "Sacola de pedidos" });
    const subtotal = 2 * (item.promoPrice! + addon.price);
    const expected = subtotal
      .toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
      .replace(/\s/g, " ");
    expect(within(bag).getAllByText(expected)).not.toHaveLength(0);
    fireEvent.click(within(bag).getByRole("button", { name: "Retirar no local" }));
    expect(within(bag).getByText("Grátis")).toBeInTheDocument();
    fireEvent.click(within(bag).getByRole("button", { name: "Finalizar Pedido de Demonstração" }));
    fireEvent.change(screen.getByLabelText("Nome completo"), { target: { value: "Maria Teste" } });
    fireEvent.click(screen.getByRole("button", { name: "Confirmar pedido de demonstração" }));
    expect(screen.getByText("Pedido confirmado na simulação")).toBeInTheDocument();
    expect(screen.getByText(/Nenhuma cobrança realizada/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Enviar pedido para o WhatsApp" })).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/"),
    );
  });
  it("prepares store creation requests for the confirmed WhatsApp number", () => {
    render(
      <BuilderModal
        isOpen
        layoutTheme="luxo"
        selectedNiche="Pizzaria"
        storeName="Pizza Teste"
        onClose={noop}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Enviar no WhatsApp" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Informe seu nome.");
    fireEvent.change(screen.getByLabelText("Nome", { exact: true }), {
      target: { value: "Maria Teste" },
    });
    fireEvent.change(screen.getByLabelText("Telefone", { exact: true }), {
      target: { value: "61999998888" },
    });
    const href = screen.getByRole("link", { name: "Enviar no WhatsApp" }).getAttribute("href")!;
    expect(href).toContain("https://wa.me/5561993086986?text=");
    expect(decodeURIComponent(href)).toContain("Layout escolhido: 2. Luxo");
    expect(decodeURIComponent(href)).toContain("Loja: Pizza Teste");
  });
});
