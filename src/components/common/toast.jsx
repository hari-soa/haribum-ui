import { Check } from "lucide-react";
import { TOAST_ICON, TOAST_MESSAGE } from "../../styles/toast_styles";

export const Toast = ({ message }) => {
  if (!message) return null;
  return (
    <div className={TOAST_MESSAGE} role="status" aria-live="polite">
      <Check size={16} className={TOAST_ICON} />
      {message}
    </div>
  );
};
