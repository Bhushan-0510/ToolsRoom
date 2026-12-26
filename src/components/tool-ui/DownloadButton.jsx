import { Download } from "lucide-react";

export function DownloadButton({
  data,
  filename,
  mimeType = "text/plain;charset=utf-8",
  label = "Download",
  disabled = false,
  onClick,
  className = "",
}) {
  const handleDownload = () => {
    if (onClick) {
      onClick();
      return;
    }
    if (data == null) return;
    const blob = data instanceof Blob ? data : new Blob([data], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleDownload}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
