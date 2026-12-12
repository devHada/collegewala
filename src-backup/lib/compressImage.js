// src/lib/compressImage.js
// Resizes an image to max 1000px and returns a compressed JPEG data URL (demo storage).
export function compressDemoImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read this image."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () =>
        reject(new Error("This image could not be opened."));
      image.onload = () => {
        const scale = Math.min(1, 1000 / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas
          .getContext("2d")
          .drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve({ name: file.name, src: canvas.toDataURL("image/jpeg", 0.72) });
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
