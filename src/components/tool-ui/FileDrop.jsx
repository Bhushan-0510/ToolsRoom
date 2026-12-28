import { useId, useState } from "react";
import { Upload } from "lucide-react";
import { m } from "motion/react";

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
    <m.div
      animate={dragging ? { scale: 1.015, y: -2 } : { scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 24 }}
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
      className={`rounded-[12px] border border-dashed p-6 text-center transition-colors duration-150 ${
        dragging
          ? "border-primary bg-accent-soft"
          : "border-line-strong bg-surface-muted/70"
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
      <m.div
        animate={dragging ? { y: -3, scale: 1.08 } : { y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 22 }}
        className="inline-flex"
      >
        <Upload
          className={`mx-auto h-5 w-5 ${dragging ? "text-primary" : "text-muted"}`}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </m.div>
      <p className="mt-2 text-sm font-medium text-ink">{label}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
      <label
        htmlFor={inputId}
        className="th-btn mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-[8px] border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-line-strong"
      >
        Choose file
      </label>
    </m.div>
  );
}
