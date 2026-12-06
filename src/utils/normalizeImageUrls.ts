const legacyImageOrigin = /^https?:\/\/image\.10mm\.site(?=\/)/i;
const imageOrigin = 'https://image.tenmm.app';

export function normalizeImageUrls<T>(data: T): T {
  if (typeof data === 'string') {
    return data.replace(legacyImageOrigin, imageOrigin) as T;
  }

  if (Array.isArray(data)) {
    return data.map(normalizeImageUrls) as T;
  }

  if (data && typeof data === 'object' && Object.getPrototypeOf(data) === Object.prototype) {
    return Object.fromEntries(Object.entries(data).map(([key, value]) => [key, normalizeImageUrls(value)])) as T;
  }

  return data;
}
