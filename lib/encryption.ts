import CryptoJS from 'crypto-js';

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'default_encryption_key_change_in_production';

export const encryptField = (plaintext: string): string => {
  return CryptoJS.AES.encrypt(plaintext, ENCRYPTION_KEY).toString();
};

export const decryptField = (ciphertext: string): string => {
  const bytes = CryptoJS.AES.decrypt(ciphertext, ENCRYPTION_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};
