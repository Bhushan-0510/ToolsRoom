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

export function getIconComponent(name) {
  return iconMap[name] || Sparkles;
}
