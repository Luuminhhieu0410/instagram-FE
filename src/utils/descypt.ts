// utils/decrypt.ts (client-side)

function hexToBytes(hex: string) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.slice(i, 2 + i), 16);
  }
  return bytes;
}

function base64ToBytes(b64: string) {
  return Uint8Array.from(atob(b64), c => c.charCodeAt(0));
}

function concatUint8Array(a: Uint8Array, b: Uint8Array) {
  const c = new Uint8Array(a.length + b.length);
  c.set(a, 0);
  c.set(b, a.length);
  return c;
}

export async function decryptResponse(obj: {
  data: string;
  iv: string;
  tag: string;
}) {
  const keyHex =
    "9d8b84896bbcfa2ea0a0bf36fadbe0b19a6e2659d236a7afb55ab8b96cf49e1b";

  const keyBytes = hexToBytes(keyHex);

  const key = await crypto.subtle.importKey(
    "raw",
    keyBytes,
    { name: "AES-GCM" },
    false,
    ["decrypt"]
  );

  const iv = base64ToBytes(obj.iv);
  const data = base64ToBytes(obj.data);
  const tag = base64ToBytes(obj.tag);

  // AES-GCM yêu cầu data + tag
  const encrypted = concatUint8Array(data, tag);

  const decrypted = await crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv,
      tagLength: 128
    },
    key,
    encrypted
  );

  return JSON.parse(new TextDecoder().decode(decrypted));
}
