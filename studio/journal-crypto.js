const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true });
const context = encoder.encode('Upfront Art Studio password journal v1');
export const maxBackupBytes = 4_000_000;

function base64(value) {
 const bytes = new Uint8Array(value);
 let text = '';
 for (let index = 0; index < bytes.length; index += 16384) {
  text += String.fromCharCode(...bytes.subarray(index, index + 16384));
 }
 return btoa(text);
}

function decode(value) {
 return Uint8Array.from(atob(value), character => character.charCodeAt(0));
}

export function readVault(raw) {
 if (typeof raw !== 'string' || raw.length > maxBackupBytes) throw new Error('Invalid journal backup');
 const vault = JSON.parse(raw);
 if (vault?.version !== 1 ||
     !/^[A-Za-z0-9+/]{22}==$/.test(vault.salt) ||
     !/^[A-Za-z0-9+/]{16}$/.test(vault.iv) ||
     typeof vault.data !== 'string' || vault.data.length < 24 ||
     !/^[A-Za-z0-9+/]+={0,2}$/.test(vault.data)) throw new Error('Invalid journal backup');
 return vault;
}

export function newSalt() { return base64(crypto.getRandomValues(new Uint8Array(16))); }

export async function deriveKey(passphrase, salt) {
 const material = await crypto.subtle.importKey('raw', encoder.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
 return crypto.subtle.deriveKey(
  { name: 'PBKDF2', hash: 'SHA-256', salt: decode(salt), iterations: 600_000 },
  material, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
 );
}

export async function seal(key, salt, contents) {
 const iv = crypto.getRandomValues(new Uint8Array(12));
 const encrypted = await crypto.subtle.encrypt(
  { name: 'AES-GCM', iv, additionalData: context }, key, encoder.encode(JSON.stringify(contents))
 );
 const result = JSON.stringify({ version: 1, salt, iv: base64(iv), data: base64(encrypted) });
 if (result.length > maxBackupBytes) throw new Error('Journal storage limit reached');
 return result;
}

export async function unseal(key, vault) {
 const clear = await crypto.subtle.decrypt(
  { name: 'AES-GCM', iv: decode(vault.iv), additionalData: context }, key, decode(vault.data)
 );
 return JSON.parse(decoder.decode(clear));
}
