import { createElement } from "react";
import {
  Braces,
  Calculator,
  CalendarDays,
  CaseSensitive,
  FileText,
  Fingerprint,
  ImageDown,
  Percent,
  QrCode,
  ReceiptIndianRupee,
  Sparkles,
  Terminal,
  Timer,
  Type,
} from "lucide-react";

export const iconMap = {
  Calculator,
  ReceiptIndianRupee,
  Percent,
  CalendarDays,
  Type,
  FileText,
  CaseSensitive,
  Terminal,
  Braces,
  Fingerprint,
  Sparkles,
  QrCode,
  ImageDown,
  Timer,
};

export function ToolIcon({ name, className = "h-5 w-5" }) {
  return createElement(iconMap[name] || Sparkles, {
    className,
    "aria-hidden": "true",
  });
}
