export const MAX_PRODUCT_IMAGE_BYTES = 8 * 1024 * 1024;

export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/webp",
  "image/jpeg",
  "image/png",
  "image/avif",
]);

export function detectImageMimeFromBytes(buffer: Uint8Array): string | null {
  if (buffer.length < 12) {
    return null;
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return "image/png";
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "image/jpeg";
  }

  // WEBP: RIFF....WEBP
  if (
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return "image/webp";
  }

  // AVIF: ....ftypavif / ....ftypavis
  if (
    buffer[4] === 0x66 &&
    buffer[5] === 0x74 &&
    buffer[6] === 0x79 &&
    buffer[7] === 0x70
  ) {
    const brand = String.fromCharCode(
      buffer[8],
      buffer[9],
      buffer[10],
      buffer[11]
    );
    if (brand === "avif" || brand === "avis" || brand === "mif1") {
      return "image/avif";
    }
  }

  return null;
}

export function safeImageFileName(name: string, detectedMime: string): string {
  const extByMime: Record<string, string> = {
    "image/webp": "webp",
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/avif": "avif",
  };

  const base = name
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 80);

  const ext = extByMime[detectedMime] ?? "webp";
  return `${base || "product"}.${ext}`;
}

export function validateProductImageBuffer(params: {
  buffer: Uint8Array;
  declaredType: string;
  fileName: string;
}):
  | { ok: true; contentType: string; safeName: string }
  | { ok: false; error: string } {
  const { buffer, declaredType, fileName } = params;

  if (buffer.byteLength <= 0) {
    return { ok: false, error: "Empty file" };
  }

  if (buffer.byteLength > MAX_PRODUCT_IMAGE_BYTES) {
    return { ok: false, error: "File too large (max 8MB)" };
  }

  if (declaredType && !ALLOWED_IMAGE_MIME_TYPES.has(declaredType.toLowerCase())) {
    return {
      ok: false,
      error: "Unsupported file type. Only WEBP, JPEG, PNG and AVIF images are allowed.",
    };
  }

  const detectedMime = detectImageMimeFromBytes(buffer);
  if (!detectedMime || !ALLOWED_IMAGE_MIME_TYPES.has(detectedMime)) {
    return {
      ok: false,
      error: "Invalid image file signature. Upload a valid WEBP, JPEG, PNG or AVIF image.",
    };
  }

  return {
    ok: true,
    contentType: detectedMime,
    safeName: safeImageFileName(fileName, detectedMime),
  };
}
