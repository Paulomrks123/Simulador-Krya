import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import { STORE_NICHES, StoreNiche } from "../data/menuCatalog";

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

function SparkleMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#DFC286]"
    >
      <path
        d="M9.5 3.5L11.05 8.15L15.7 9.7L11.05 11.25L9.5 15.9L7.95 11.25L3.3 9.7L7.95 8.15L9.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 13.5L18.3 15.7L20.5 16.5L18.3 17.3L17.5 19.5L16.7 17.3L14.5 16.5L16.7 15.7L17.5 13.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="5.5" r="1.1" fill="currentColor" />
    </svg>
  );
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
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateStore();
  };

  return (
    <main className="relative min-h-screen w-full bg-[#090907] flex flex-col items-center justify-center px-5 py-8 sm:py-12 overflow-x-hidden">
      {/* Subtle warm radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 44% at 50% 24%, rgba(212, 182, 118, 0.085) 0%, rgba(124, 152, 128, 0.03) 45%, rgba(9, 9, 7, 0) 78%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[390px] sm:max-w-[412px] flex flex-col items-center">
        {/* Hero Title */}
        <header className="w-full flex flex-col items-center mb-6">
          <h1
            className="hero-gradient-title font-bold text-center text-[42px] sm:text-[46px] leading-[1.06] tracking-[-0.02em] select-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Simulador de
            <br />
            cardápio.
          </h1>
          <div className="mt-3.5 w-[236px] flex justify-start">
            <span
              aria-hidden="true"
              className="gold-accent-bar block w-[124px] h-[3.5px] rounded-full"
            />
          </div>
        </header>

        {/* Main Card Wrapper with subtle top border shimmer */}
        <div className="relative w-full">
          <div
            aria-hidden="true"
            className="card-top-shimmer pointer-events-none absolute -top-[0.5px] left-1/2 -translate-x-1/2 w-[156px] h-[1.5px] rounded-full z-20"
          />

          <section
            aria-label="Personalize sua demonstração"
            className="card-surface relative w-full rounded-[24px] border border-[#C6B386]/22 px-6 py-6 sm:px-7 sm:py-7 shadow-[0_24px_64px_rgba(0,0,0,0.72)]"
          >
            {/* Card Header */}
            <div className="flex items-center gap-3.5">
              <SparkleMark />
              <p className="text-[15.5px] font-medium leading-[1.28] text-[#E6CB92]">
                Personalize sua
                <br />
                demonstração
              </p>
            </div>

            <div className="my-5 h-px w-full bg-white/[0.08]" />

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="store-name"
                  className="block text-[13.5px] font-semibold text-[#F4F2ED] mb-2"
                >
                  Nome da loja
                </label>
                <input
                  id="store-name"
                  type="text"
                  value={storeName}
                  onChange={(e) => onChangeStoreName(e.target.value)}
                  placeholder="Ex.: Casa do Sabor"
                  className="w-full h-[52px] px-4 rounded-[14px] bg-[#0B0B09] border border-[#C6B386]/20 text-[15px] text-[#F4F2ED] placeholder:text-[#8E8C84] focus:outline-none focus:border-[#DFC286]/65 focus:ring-2 focus:ring-[#DFC286]/15 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="store-address"
                  className="block text-[13.5px] font-semibold text-[#F4F2ED] mb-2"
                >
                  Endereço da loja
                </label>
                <input
                  id="store-address"
                  type="text"
                  value={storeAddress}
                  onChange={(e) => onChangeStoreAddress(e.target.value)}
                  placeholder="Ex.: Rua das Flores, 123"
                  className="w-full h-[52px] px-4 rounded-[14px] bg-[#0B0B09] border border-[#C6B386]/20 text-[15px] text-[#F4F2ED] placeholder:text-[#8E8C84] focus:outline-none focus:border-[#DFC286]/65 focus:ring-2 focus:ring-[#DFC286]/15 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="store-niche"
                  className="block text-[13.5px] font-semibold text-[#F4F2ED] mb-2"
                >
                  Nicho do estabelecimento
                </label>
                <div className="relative">
                  <select
                    id="store-niche"
                    value={niche}
                    onChange={(e) => onChangeNiche(e.target.value as StoreNiche)}
                    className="w-full h-[52px] pl-4 pr-11 rounded-[14px] bg-[#0B0B09] border border-[#C6B386]/20 text-[15px] text-[#F4F2ED] appearance-none cursor-pointer focus:outline-none focus:border-[#DFC286]/65 focus:ring-2 focus:ring-[#DFC286]/15 transition-colors"
                  >
                    {STORE_NICHES.map((item) => (
                      <option key={item} value={item} className="bg-[#12120F] text-[#F4F2ED]">
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D6D3CB]"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 space-y-3.5">
                <button
                  type="submit"
                  className="cta-gold w-full h-[54px] px-5 rounded-[16px] text-[#17130B] font-semibold text-[16px] flex items-center justify-center gap-2.5 cursor-pointer transition-all duration-150 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DDAD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12120E]"
                >
                  <span className="whitespace-nowrap">Criar minha loja</span>
                  <ArrowRight aria-hidden="true" className="w-[18px] h-[18px] stroke-[2.2]" />
                </button>

                <button
                  type="button"
                  onClick={onOpenBuilderCard}
                  className="cta-blue w-full min-h-[56px] px-5 py-2.5 rounded-[16px] border border-[#60A5FA]/30 text-white font-semibold text-[15.5px] flex items-center justify-between gap-3 cursor-pointer transition-all duration-150 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12120E]"
                >
                  <MessageCircle aria-hidden="true" className="w-5 h-5 shrink-0 opacity-90" />
                  <span className="text-center leading-snug whitespace-nowrap">
                    Construa minha loja
                  </span>
                  <ArrowRight aria-hidden="true" className="w-5 h-5 shrink-0 stroke-[2.2]" />
                </button>
              </div>
            </form>

            {/* Helper Footer */}
            <div className="mt-4 pt-0.5 text-center">
              <p className="text-[13px] leading-[1.45] text-[#A29F97] max-w-[260px] mx-auto">
                Preencha seus dados no cartão que será aberto.
              </p>
              <p className="mt-3 text-[13px] leading-[1.45] text-[#8E8B83] max-w-[260px] mx-auto">
                Grátis para experimentar · Sem cadastro
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
