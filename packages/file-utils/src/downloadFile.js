// Make the browser download `data` (a string, Blob or File) as `filename`.
// Replaces the downloadjs and file-saver packages.
export function downloadFile(data, filename = "download", mimeType) {
  const blob =
    data instanceof Blob
      ? data
      : new Blob([data], { type: mimeType || "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Give the browser time to start the download before freeing the blob
  setTimeout(() => URL.revokeObjectURL(url), 40000);
}
