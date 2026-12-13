import { ArrowRight, MessageCircle, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { LAYOUT_THEMES, LayoutThemeId, StoreNiche } from "../data/menuCatalog";

interface BuilderModalProps {
  isOpen: boolean;
  layoutTheme: LayoutThemeId;
  selectedNiche: StoreNiche;
  storeName: string;
  initialName?: string;
  onContactChange?: (name: string) => void;
  onClose: () => void;
}

export default function BuilderModal({
  isOpen,
  layoutTheme,
  selectedNiche,
  storeName,
  initialName = "",
  onContactChange,
  onClose,
}: BuilderModalProps) {
  const [personName, setPersonName] = useState(initialName);
  const [error, setError] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialName) setPersonName(initialName);
      setError("");
      setSentNotice(false);
    }
  }, [isOpen, initialName]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const activeLayoutSpec = LAYOUT_THEMES.find((l) => l.id === layoutTheme) ?? {
    id: "padrao",
    number: 1,
    label: "Padrão",
    subtitle: "Clássico acolhedor",
  };

  const isWhatsAppReady = personName.trim().length >= 2;

  const whatsappHref = useMemo(() => {
    const lines = [
      `O Layout escolhido: ${activeLayoutSpec.number}. ${activeLayoutSpec.label}`,
      "",
      `Nicho: ${selectedNiche}`,
      `Loja: ${storeName.trim()}`,
      "",
      `Nome: ${personName.trim()}`,
      "",
      "Gostei desse catálogo",
      "vamos personalizar para ficar a cara da minha empresa",
    ];
    return `https://wa.me/5561993086986?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [activeLayoutSpec, selectedNiche, storeName, personName]);

  if (!isOpen) return null;

  const handleValidate = () => {
    if (personName.trim().length < 2) {
      setError("Informe seu nome.");
      nameInputRef.current?.focus();
      return;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="builder-modal-title"
    >
      <div
        className="card-surface relative w-full sm:max-w-[420px] rounded-t-[28px] sm:rounded-[24px] border border-[#C6B386]/25 p-6 sm:p-7 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="builder-modal-title"
              className="text-[22px] font-bold text-[#F4F2ED] leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Construa sua loja
            </h2>
            <p className="mt-2 text-lg sm:text-xl font-extrabold leading-tight tracking-wide text-orange-400">
              Quero personalizar meu cardápio
            </p>
            <p className="mt-1 text-sm sm:text-base font-semibold leading-snug text-[#F4F2ED]">
              Chega de pagar mensalidade, tenha seu próprio aplicativo.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="min-h-[40px] min-w-[40px] -mr-1.5 -mt-1.5 rounded-xl flex items-center justify-center text-[#A29F97] hover:text-[#F4F2ED] hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="my-5 h-px w-full bg-white/[0.08]" />

        <div className="space-y-4">
          <div>
            <label
              htmlFor="modal-person-name"
              className="block text-[13.5px] font-semibold text-[#F4F2ED] mb-1.5"
            >
              Nome
            </label>
            <input
              ref={nameInputRef}
              id="modal-person-name"
              type="text"
              value={personName}
              onChange={(e) => {
                const next = e.target.value;
                setPersonName(next);
                onContactChange?.(next);
                if (error) setError("");
                if (sentNotice) setSentNotice(false);
              }}
              placeholder="Seu nome completo"
              className="w-full h-[50px] px-4 rounded-[14px] bg-[#0B0B09] border border-[#C6B386]/20 text-[15px] text-[#F4F2ED] placeholder:text-[#8E8C84] focus:outline-none focus:border-[#DFC286]/65 focus:ring-2 focus:ring-[#DFC286]/15"
            />
          </div>

          {error && (
            <p role="alert" className="text-[13px] font-medium text-[#FCA5A5]">
              {error}
            </p>
          )}

          {sentNotice && (
            <p className="text-[13px] font-medium text-emerald-300">
              Abrindo WhatsApp para (61) 99308-6986.
            </p>
          )}

          <div className="pt-2">
            {isWhatsAppReady ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSentNotice(true)}
                className="cta-blue w-full h-[54px] px-5 rounded-[16px] border border-[#60A5FA]/30 text-[15.5px] font-semibold text-white flex items-center justify-between gap-2 cursor-pointer transition-all active:scale-[0.985]"
              >
                <MessageCircle aria-hidden="true" className="w-5 h-5 shrink-0" />
                <span className="whitespace-nowrap">Enviar no WhatsApp</span>
                <ArrowRight aria-hidden="true" className="w-[18px] h-[18px] shrink-0" />
              </a>
            ) : (
              <button
                type="button"
                onClick={handleValidate}
                className="cta-blue w-full h-[54px] px-5 rounded-[16px] border border-[#60A5FA]/30 text-[15.5px] font-semibold text-white flex items-center justify-between gap-2 cursor-pointer transition-all active:scale-[0.985]"
              >
                <MessageCircle aria-hidden="true" className="w-5 h-5 shrink-0" />
                <span className="whitespace-nowrap">Enviar no WhatsApp</span>
                <ArrowRight aria-hidden="true" className="w-[18px] h-[18px] shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
