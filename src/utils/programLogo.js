export const PROGRAM_LOGO_SIZE = 128;

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read that image"));
    };
    image.src = url;
  });
}

export async function resizeProgramLogo(file) {
  if (!file?.type?.startsWith("image/")) {
    throw new Error("Upload a PNG, JPG, or WEBP logo");
  }

  const image = await loadImageFromFile(file);
  const canvas = document.createElement("canvas");
  canvas.width = PROGRAM_LOGO_SIZE;
  canvas.height = PROGRAM_LOGO_SIZE;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not prepare the logo");

  const scale = Math.min(
    PROGRAM_LOGO_SIZE / image.width,
    PROGRAM_LOGO_SIZE / image.height
  );
  const width = image.width * scale;
  const height = image.height * scale;
  const x = (PROGRAM_LOGO_SIZE - width) / 2;
  const y = (PROGRAM_LOGO_SIZE - height) / 2;
  context.clearRect(0, 0, PROGRAM_LOGO_SIZE, PROGRAM_LOGO_SIZE);
  context.drawImage(image, x, y, width, height);

  return canvas.toDataURL("image/png");
}
