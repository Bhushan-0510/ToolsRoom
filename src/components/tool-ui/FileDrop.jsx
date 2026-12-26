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
      className={`rounded-[12px] border border-dashed p-6 text-center transition-colors ${
        dragging
          ? "border-primary bg-accent-soft"
          : "border-line bg-surface-muted"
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
      <Upload className={`mx-auto h-5 w-5 ${dragging ? "text-primary" : "text-muted"}`} aria-hidden="true" />
      <p className="mt-2 text-sm font-medium text-ink">{label}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
      <label
        htmlFor={inputId}
        className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-[10px] border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-ink/30"
      >
        Choose file
      </label>
    </div>
  );
}
