import { ArrowRight, Check, ChevronDown, MessageCircle, Pause, Play, Sparkles } from "lucide-react";
import { useState } from "react";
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
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <main className="intro-page" data-motion={motionPaused ? "paused" : "playing"}>
      <div className="intro-atmosphere" aria-hidden="true">
        <div className="intro-light intro-light-gold" />
        <div className="intro-light intro-light-sage" />
        <div className="intro-orbit" />
      </div>

      <div className="intro-shell">
        <div className="intro-topbar">
          <div className="intro-wordmark">
            <Sparkles size={19} aria-hidden="true" />
            <span>
              Simulador de cardápio<span className="intro-wordmark-dot">.</span>
            </span>
          </div>
          <span className="intro-topnote">Seu sabor. Sua identidade.</span>
        </div>

        <div className="intro-main">
          <header className="intro-story">
            <p className="intro-eyebrow">
              <span aria-hidden="true" />
              UMA NOVA FORMA DE APRESENTAR SEU SABOR
            </p>
            <h1 className="intro-title" aria-label="Simulador de cardápio.">
              <span className="intro-title-mask" aria-hidden="true">
                <span className="intro-title-line">Simulador</span>
              </span>
              <span className="intro-title-mask" aria-hidden="true">
                <span className="intro-title-line intro-title-line-gold">
                  de cardápio<span className="intro-title-period">.</span>
                </span>
              </span>
            </h1>
            <div className="intro-title-rule" aria-hidden="true">
              <span />
            </div>
            <h2 className="intro-promise">
              O primeiro ingrediente
              <br />é uma boa impressão.
            </h2>
            <p className="intro-description">
              Dê vida ao cardápio da sua loja. Explore estilos, descubra combinações e veja seu
              negócio em uma vitrine feita para abrir o apetite.
            </p>
            <div className="intro-facts" aria-label="Recursos do simulador">
              <div>
                <strong>17</strong>
                <span>nichos gastronômicos</span>
              </div>
              <div>
                <strong>3</strong>
                <span>estilos para explorar</span>
              </div>
              <div>
                <strong>Você</strong>
                <span>no centro da experiência</span>
              </div>
            </div>
            <button
              type="button"
              className="intro-motion-control"
              onClick={() => setMotionPaused((paused) => !paused)}
            >
              {motionPaused ? (
                <Play size={13} aria-hidden="true" />
              ) : (
                <Pause size={13} aria-hidden="true" />
              )}
              {motionPaused ? "Retomar animação" : "Pausar animação"}
            </button>
          </header>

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

        <section className="intro-steps" aria-label="Como funciona">
          <div className="intro-step">
            <span className="intro-step-number">01</span>
            <div>
              <h3>Imagine sua loja</h3>
              <p>Seu nome, seu endereço, seu segmento.</p>
            </div>
          </div>
          <div className="intro-step">
            <span className="intro-step-number">02</span>
            <div>
              <h3>Encontre seu estilo</h3>
              <p>Padrão, Luxo ou Minimalista. Explore os três.</p>
            </div>
          </div>
          <div className="intro-step">
            <span className="intro-step-number">03</span>
            <div>
              <h3>Experimente de verdade</h3>
              <p>Monte a sacola e simule um pedido, sem cobrança.</p>
            </div>
          </div>
        </section>
        <footer className="intro-footer">
          <span>Feito para dar destaque ao que você faz de melhor.</span>
          <span>Uma demonstração. Muitas possibilidades.</span>
        </footer>
      </div>
    </main>
  );
}
