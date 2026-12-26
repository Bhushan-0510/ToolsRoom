import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";
import { useNavigationHistory } from "../../hooks/useNavigationHistory.js";

export function BackButton({ fallbackTo = "/", fallbackLabel = "Back" }) {
  const navigate = useNavigate();
  const { getHasInAppHistory } = useNavigationHistory();

  const handleBack = () => {
    if (getHasInAppHistory()) {
      navigate(-1);
    } else {
      navigate(fallbackTo);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-surface px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      <span>{fallbackLabel}</span>
    </button>
  );
}
