import { useId, useState } from "react";
import { Upload } from "lucide-react";

export function FileDrop({
  accept,
  label = "Drop a file here or choose from your device",
  hint,
  onFiles,
  className = "",
}) {
  const inputId = useId();
  const [dragging, setDragging] = useState(false);

  const handleFiles = (fileList) => {
    if (fileList && fileList.length > 0) {
      onFiles(Array.from(fileList));
    }
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      className={`rounded-[20px] border-[1.5px] border-dashed p-6 text-center transition-all duration-150 ${
        dragging
          ? "scale-[1.01] border-cobalt bg-cobalt/10"
          : "border-line bg-bg"
      } ${className}`}
    >
      <input
        id={inputId}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = "";
        }}
      />
      <Upload className={`mx-auto h-6 w-6 ${dragging ? "text-cobalt" : "text-muted"}`} aria-hidden="true" />
      <p className="mt-2 text-sm font-semibold text-ink">{label}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
      <label
        htmlFor={inputId}
        className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-[12px] border-[1.5px] border-ink bg-surface px-4 py-2 text-sm font-semibold text-ink hover:bg-marigold hover:text-[#14123A]"
      >
        Choose file
      </label>
    </div>
  );
}
