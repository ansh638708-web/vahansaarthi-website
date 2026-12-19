// Browser-side helpers that shrink phone photos before upload,
// so any gallery photo (up to 50 MB) can be uploaded easily.
export const MAX_PDF = 10 * 1024 * 1024;
const MAX_RAW_IMAGE = 50 * 1024 * 1024;
const MAX_UPLOAD = 4.5 * 1024 * 1024;

export const mb = (n: number) => (n / 1024 / 1024).toFixed(n < 1024 * 1024 ? 2 : 1) + ' MB';
export const isPdf = (f: File) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
export const isImage = (f: File) => /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif|gif|bmp)$/i.test(f.name);

export const UNREADABLE =
  'This photo could not be opened on this device (often iPhone HEIC photos on a computer). Please upload a screenshot of it or a JPG/PNG photo instead.';

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(UNREADABLE)); };
    img.src = url;
  });
}

function toJpeg(img: HTMLImageElement, maxDim: number, quality: number): Promise<Blob> {
  const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
  const k = Math.min(1, maxDim / Math.max(w, h));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w * k));
  c.height = Math.max(1, Math.round(h * k));
  const g = c.getContext('2d');
  if (!g) return Promise.reject(new Error(UNREADABLE));
  g.fillStyle = '#fff';
  g.fillRect(0, 0, c.width, c.height);
  g.drawImage(img, 0, 0, c.width, c.height);
  return new Promise((resolve, reject) => c.toBlob(b => (b ? resolve(b) : reject(new Error(UNREADABLE))), 'image/jpeg', quality));
}

/** Profile photo: small square-ish JPEG. */
export async function preparePhoto(file: File): Promise<Blob> {
  if (!isImage(file)) throw new Error('Please choose a photo.');
  if (file.size > MAX_RAW_IMAGE) throw new Error(`This photo is ${mb(file.size)}. Please choose one under 50 MB.`);
  return toJpeg(await loadImage(file), 700, 0.86);
}

/** Document: PDF as-is (≤10 MB) or a readable compressed JPEG. */
export async function prepareDoc(file: File): Promise<{ blob: Blob; ext: string; type: string }> {
  if (isPdf(file)) {
    if (file.size > MAX_PDF) throw new Error(`This PDF is ${mb(file.size)}. Please upload a PDF under 10 MB, or a photo of the document.`);
    return { blob: file, ext: 'pdf', type: 'application/pdf' };
  }
  if (!isImage(file)) throw new Error('Please upload a photo or a PDF file.');
  if (file.size > MAX_RAW_IMAGE) throw new Error(`This photo is ${mb(file.size)}. Please choose one under 50 MB.`);
  const img = await loadImage(file);
  for (const [dim, q] of [[2200, 0.85], [1800, 0.78], [1500, 0.7], [1200, 0.65]] as const) {
    const blob = await toJpeg(img, dim, q);
    if (blob.size <= MAX_UPLOAD) return { blob, ext: 'jpg', type: 'image/jpeg' };
  }
  throw new Error('This photo is too large to upload. Please crop it or take a fresh photo.');
}
