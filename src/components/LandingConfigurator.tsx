import { ArrowRight, Check, ChevronDown, MessageCircle } from "lucide-react";
import { STORE_NICHES, type StoreNiche } from "../data/menuCatalog";

interface LandingConfiguratorProps {
  storeName: string;
  storeAddress: string;
  niche: StoreNiche;
  onChangeStoreName: (value: string) => void;
  onChangeStoreAddress: (value: string) => void;
  onChangeNiche: (value: StoreNiche) => void;
  onCreateStore: () => void;
  onOpenBuilderCard: () => void;
}

export default function LandingConfigurator({
  storeName,
  storeAddress,
  niche,
  onChangeStoreName,
  onChangeStoreAddress,
  onChangeNiche,
  onCreateStore,
  onOpenBuilderCard,
}: LandingConfiguratorProps) {
  return (
    <main className="intro-page intro-page-compact">
      <div className="intro-atmosphere" aria-hidden="true">
        <div className="intro-light intro-light-gold" />
        <div className="intro-light intro-light-sage" />
        <div className="intro-orbit" />
      </div>

      <div className="intro-shell">
        <div className="intro-main">
          <section className="intro-config" aria-labelledby="intro-config-title">
            <div className="intro-config-shine" aria-hidden="true" />
            <div className="intro-config-kicker">
              <span>COMECE POR AQUI</span>
              <span>01 / 03</span>
            </div>
            <h2 id="intro-config-title">
              Sua loja, em uma
              <br />
              <em>nova apresentação.</em>
            </h2>
            <p className="intro-config-description">
              Conte um pouco sobre seu negócio.
              <br />O próximo passo é experimentar.
            </p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                onCreateStore();
              }}
              className="intro-form"
            >
              <div>
                <label htmlFor="store-name">Nome da loja</label>
                <input
                  id="store-name"
                  type="text"
                  autoComplete="organization"
                  value={storeName}
                  onChange={(event) => onChangeStoreName(event.target.value)}
                  placeholder="Ex.: Casa do Sabor"
                />
              </div>
              <div>
                <label htmlFor="store-address">Endereço da loja</label>
                <input
                  id="store-address"
                  type="text"
                  autoComplete="street-address"
                  value={storeAddress}
                  onChange={(event) => onChangeStoreAddress(event.target.value)}
                  placeholder="Ex.: Rua das Flores, 123"
                />
              </div>
              <div>
                <label htmlFor="store-niche">Nicho do estabelecimento</label>
                <div className="intro-select">
                  <select
                    id="store-niche"
                    value={niche}
                    onChange={(event) => onChangeNiche(event.target.value as StoreNiche)}
                  >
                    {STORE_NICHES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} aria-hidden="true" />
                </div>
              </div>
              <button type="submit" className="intro-primary">
                <span>Criar minha loja</span>
                <ArrowRight size={19} aria-hidden="true" />
              </button>
              <p className="intro-form-assurance">
                <Check size={12} aria-hidden="true" />
                Grátis para experimentar · Sem cadastro
              </p>
              <div className="intro-form-divider">
                <span>Prefere uma mãozinha?</span>
              </div>
              <button type="button" onClick={onOpenBuilderCard} className="intro-secondary">
                <MessageCircle size={18} aria-hidden="true" />
                <span>Construa minha loja</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <p className="intro-contact-note">
                Deixe seus dados e envie sua ideia pelo WhatsApp.
              </p>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
