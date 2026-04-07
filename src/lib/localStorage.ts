export const formatStorageValue = <T>(val: T) => {
  try {
    // eslint-disable-next-line
    return JSON.parse(val as any);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (_) {
    return val;
  }
};

export const getStorageItem = <T>(key: string) =>
  formatStorageValue<T>(localStorage.getItem(key) as T);

export const setStorageItem = <T>(key: string, value: T) =>
  localStorage.setItem(key, JSON.stringify(value));

export const removeStorageItem = (key: string) => localStorage.removeItem(key);
