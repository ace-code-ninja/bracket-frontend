export const addCacheBuster = (
  url: string | null | undefined,
  timestamp?: string | number
): string | null => {
  if (!url) return null;

  try {
    const version = timestamp || Date.now();
    const versionParam =
      typeof version === 'string' ? new Date(version).getTime() : version;
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}v=${versionParam}`;
  } catch (error) {
    console.error('Error adding cache buster to URL:', error);
    return url;
  }
};
