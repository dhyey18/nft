export const STORAGE_KEYS = {
  SKEPTIC_TOKEN: "SKEPTIC_TOKEN",
  ACCEPTED_GDPR: "ACCEPTED_GDPR",
  WALLET_ADDRESS: "WALLET_ADDRESS",
};

const validateKey = (key) => {
  if (!(key in STORAGE_KEYS)) {
    throw new Error("Undefined storage key");
  }
};

export const storage = {
  set: (key, value) => {
    validateKey(key);

    window.sessionStorage.setItem(STORAGE_KEYS[key], value);
  },
  get: (key) => {
    validateKey(key);

    return window.sessionStorage.getItem(STORAGE_KEYS[key]);
  },
  remove: (key) => {
    validateKey(key);

    window.sessionStorage.removeItem(STORAGE_KEYS[key]);
  },
};
