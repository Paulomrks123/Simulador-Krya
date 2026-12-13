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
          <h1 className="intro-card-title intro-hero-title-motion">
            <span className="intro-card-title-opening">Veja sua loja</span>{" "}
            <span className="intro-card-title-color">pronto</span>
          </h1>
          <p className="intro-subtitle-motion mx-auto mt-3 max-w-2xl text-center text-lg font-semibold leading-snug text-orange-400 sm:text-xl md:text-2xl">
            Chega de pagar mensalidade, tenha seu próprio aplicativo.
          </p>
          <style>{`
            @keyframes introSubtitleEntrance {
              from {
                opacity: 0;
                transform: translateY(18px);
                filter: blur(6px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
                filter: blur(0);
              }
            }
            .intro-subtitle-motion {
              animation: introSubtitleEntrance 850ms cubic-bezier(0.22, 1, 0.36, 1) 220ms both;
            }
            @media (prefers-reduced-motion: reduce) {
              .intro-subtitle-motion {
                animation: none;
              }
            }
          `}</style>
          <section className="intro-config intro-config-motion" aria-label="Dados da loja">
            <div className="intro-config-shine" aria-hidden="true" />
            <div className="intro-config-kicker">
              <span>COMECE POR AQUI</span>
              <span>01 / 03</span>
            </div>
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
                <span>Grátis para experimentar · Sem cadastro</span>
              </p>
              <div className="intro-form-divider">
                <span>Prefere uma mãozinha?</span>
              </div>
              <a
                href="https://wa.me/5561993086986"
                target="_blank"
                rel="noopener noreferrer"
                className="intro-secondary intro-whatsapp-secondary"
                aria-label="Falar no WhatsApp"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Falar no WhatsApp</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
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
