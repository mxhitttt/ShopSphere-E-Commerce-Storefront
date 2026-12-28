
import { CheckCircle2, PartyPopper, X } from "lucide-react";

interface AuthSuccessModalProps {
  open: boolean;
  title: string;
  description: string;
  buttonText?: string;
  onClose: () => void;
}

const confettiPieces = [
  "left-[8%] top-[12%] bg-orange-400 rotate-12",
  "left-[22%] top-[5%] bg-yellow-400 -rotate-12",
  "left-[42%] top-[10%] bg-pink-400 rotate-45",
  "left-[62%] top-[4%] bg-blue-400 -rotate-45",
  "left-[82%] top-[13%] bg-green-400 rotate-12",
  "left-[92%] top-[35%] bg-purple-400 -rotate-12",
  "left-[5%] top-[42%] bg-pink-400 rotate-45",
  "left-[15%] top-[78%] bg-yellow-400 -rotate-12",
  "left-[38%] top-[88%] bg-green-400 rotate-12",
  "left-[70%] top-[85%] bg-orange-400 -rotate-45",
  "left-[88%] top-[72%] bg-blue-400 rotate-12",
  "left-[52%] top-[75%] bg-purple-400 -rotate-12",
];

function AuthSuccessModal({
  open,
  title,
  description,
  buttonText = "Continue",
  onClose,
}: AuthSuccessModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#16264C]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-success-title"
    >
      <div className="relative w-full max-w-md animate-[authPopupIn_0.35s_ease-out] overflow-hidden rounded-3xl border border-[#E9D6B1]/50 bg-white px-7 py-10 text-center shadow-2xl sm:px-10">
        {/* Confetti */}
        {confettiPieces.map((position, index) => (
          <span
            key={index}
            aria-hidden="true"
            className={`pointer-events-none absolute h-2.5 w-2.5 animate-bounce rounded-sm ${position}`}
            style={{ animationDelay: `${index * 90}ms` }}
          />
        ))}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
        >
          <X size={20} />
        </button>

        <div className="relative mx-auto flex size-20 items-center justify-center rounded-full bg-[#E9D6B1]/50 text-[#16264C]">
          <PartyPopper size={38} strokeWidth={1.8} />
          <span className="absolute -bottom-1 -right-1 rounded-full bg-green-500 p-1 text-white">
            <CheckCircle2 size={18} />
          </span>
        </div>

        <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#16264C]">
          ShopSphere
        </p>

        <h2
          id="auth-success-title"
          className="mt-3 font-serif text-3xl font-bold text-[#16264C]"
        >
          {title}
        </h2>

        <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-gray-500">
          {description}
        </p>

        <button
          type="button"
          onClick={onClose}
          className="mt-8 w-full rounded-xl bg-[#16264C] px-6 py-3.5 font-semibold text-white transition hover:bg-[#F58A1F]"
        >
          {buttonText}
        </button>
      </div>

      <style>
        {`
          @keyframes authPopupIn {
            from {
              opacity: 0;
              transform: translateY(18px) scale(0.94);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
        `}
      </style>
    </div>
  );
}

export default AuthSuccessModal;
