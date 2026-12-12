import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, MessageCircle, Pause, Play, Sparkles } from "lucide-react";
import { NICHE_CATALOGS, STORE_NICHES, type StoreNiche } from "../data/menuCatalog";
import { useCinematicScene } from "../hooks/use-cinematic-scene";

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

export default function LandingConfigurator({ storeName, storeAddress, niche, onChangeStoreName, onChangeStoreAddress, onChangeNiche, onCreateStore, onOpenBuilderCard }: LandingConfiguratorProps) {
  const { ref, paused, toggleMotion } = useCinematicScene();
  const catalog = NICHE_CATALOGS[niche];
  const scrollToForm = () => document.getElementById("configure-store")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "center" });
  return (
    <div ref={ref} className="premium-landing">
      <header className="studio-nav">
        <button type="button" className="studio-wordmark" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Simulador<span> / </span>cardápio.</button>
        <nav aria-label="Navegação do simulador">
          <a href="#possibilities">Explore os nichos</a>
          <button type="button" onClick={scrollToForm}>Sua demonstração <ArrowUpRight size={15} /></button>
        </nav>
        <button type="button" className="motion-control" aria-label={paused ? "Ativar efeitos visuais" : "Pausar efeitos visuais"} aria-pressed={paused} onClick={toggleMotion}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
      </header>
      <main>
        <section className="studio-hero" data-scene aria-label="Simulador de cardápio">
          <div className="hero-editorial">
            <div className="editorial-photo cinematic-image" key={niche}>
              <img src={catalog.heroImage} alt={`Inspiração para ${niche}`} width={768} height={768} fetchPriority="high" />
            </div>
            <div className="editorial-shade" />
            <div className="cinematic-light" aria-hidden="true" />
            <span className="hero-orbit" aria-hidden="true" />
            <div className="editorial-copy cinematic-copy">
              <p className="eyebrow"><span className="status-dot" /> UMA NOVA FORMA DE APRESENTAR SABOR</p>
              <h1>Simulador de<br /><em>cardápio.</em></h1>
              <p className="hero-description">O sabor é seu.<br />A experiência começa aqui.</p>
              <div className="hero-caption"><span>{niche}</span><span>Vitrine interativa <ArrowUpRight size={16} /></span></div>
            </div>
            <div className="floating-note cinematic-float"><Sparkles size={18} /><span>Feito para despertar<br /><strong>o próximo pedido.</strong></span></div>
          </div>
          <div className="configuration-panel" id="configure-store">
            <div className="panel-topline"><span>SEU CARDÁPIO, SUA IDENTIDADE</span><span>01 / 03</span></div>
            <div className="panel-heading"><span className="studio-icon"><Sparkles size={22} /></span><h2>Personalize sua<br /><em>demonstração.</em></h2></div>
            <p className="panel-description">Dê o primeiro passo. Experimente o cardápio com a cara do seu negócio.</p>
            <form onSubmit={(event) => { event.preventDefault(); onCreateStore(); }} className="configuration-form">
              <div className="studio-field"><label htmlFor="store-name"><span>01</span>Nome da loja</label><input id="store-name" autoComplete="organization" value={storeName} onChange={(e) => onChangeStoreName(e.target.value)} placeholder="Ex.: Casa do Sabor" /></div>
              <div className="studio-field"><label htmlFor="store-address"><span>02</span>Endereço da loja</label><input id="store-address" autoComplete="street-address" value={storeAddress} onChange={(e) => onChangeStoreAddress(e.target.value)} placeholder="Ex.: Rua das Flores, 123" /></div>
              <div className="studio-field"><label htmlFor="store-niche"><span>03</span>Nicho do estabelecimento</label><div className="studio-select"><select id="store-niche" value={niche} onChange={(e) => onChangeNiche(e.target.value as StoreNiche)}>{STORE_NICHES.map((item) => <option key={item} value={item}>{item}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></div></div>
              <button className="studio-primary" type="submit"><span>Criar minha loja</span><ArrowRight size={19} /></button>
              <button className="studio-secondary" type="button" onClick={onOpenBuilderCard}><MessageCircle size={18} /><span>Construa minha loja</span><ArrowUpRight size={18} /></button>
            </form>
            <div className="panel-footnote"><span><Check size={13} /> Grátis para experimentar</span><span><Check size={13} /> Sem cadastro</span></div>
            <p className="panel-help">Prefere ajuda? Preencha seus dados no cartão que será aberto.</p>
          </div>
        </section>
        <div className="studio-summary"><span>DA SUA IDEIA À PRIMEIRA EXPERIÊNCIA</span><div><span>17 nichos</span><i /><span>3 estilos</span><i /><span>Infinitas possibilidades</span></div><a href="#possibilities" aria-label="Explorar possibilidades"><ArrowDown size={18} /></a></div>
        <section className="possibilities studio-section" id="possibilities" data-reveal>
          <div className="section-editorial"><div><p className="eyebrow">CADA NEGÓCIO TEM UM SABOR</p><h2>Um universo de opções.<br /><em>Uma identidade sua.</em></h2></div><p>Da primeira mordida ao último detalhe.<br />Escolha um universo e veja seu cardápio ganhar vida.</p></div>
          <div className="niche-showcase">{(["Hamburgueria", "Pizzaria", "Sushi & Japonesa", "Padaria & Cafeteria"] as StoreNiche[]).map((item, index) => <button type="button" key={item} className="niche-tile" aria-label={`Explorar ${item}`} onClick={() => { onChangeNiche(item); scrollToForm(); }}><img src={NICHE_CATALOGS[item].heroImage} alt={item} width={768} height={768} loading="lazy" /><div className="niche-shade" /><span className="niche-index">0{index + 1}</span><div><h3>{item}</h3><span>Explorar o cardápio <ArrowUpRight size={17} /></span></div></button>)}</div>
          <div className="all-niches" aria-label="Todos os nichos disponíveis">{STORE_NICHES.map((item) => <button type="button" key={item} aria-pressed={niche === item} onClick={() => { onChangeNiche(item); scrollToForm(); }}>{item}<ArrowUpRight size={12} /></button>)}</div>
        </section>
        <section className="experience-section studio-section" data-reveal>
          <div><p className="eyebrow">ALÉM DE UM CARDÁPIO</p><h2>Uma experiência<br /><em>em cada detalhe.</em></h2><button className="studio-text-button" type="button" onClick={scrollToForm}>Experimentar meu cardápio <ArrowUpRight size={18} /></button></div>
          <div className="experience-list">{[{ number: "01", title: "Sua identidade, em três estilos", text: "Padrão, Luxo ou Minimalista. Troque a apresentação e encontre a que combina com seu negócio." }, { number: "02", title: "Do desejo à sacola", text: "Explore produtos, escolha adicionais e personalize cada item com suas observações." }, { number: "03", title: "Experimente, sem compromisso", text: "Simule entrega ou retirada e prepare seu pedido para o WhatsApp. Sem cobrança na demonstração." }].map((item) => <article key={item.number}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><ArrowUpRight size={19} /></article>)}</div>
        </section>
      </main>
      <footer className="studio-footer"><span>Simulador de cardápio.</span><p>Seu próximo capítulo começa com uma boa apresentação.</p><button type="button" onClick={onOpenBuilderCard}>Vamos criar? <ArrowUpRight size={16} /></button></footer>
    </div>
  );
}
