export type CryptoTechnique = {
  slug: string;
  name: string;
  category: "Encryption" | "Encoding" | "Hashing";
  definition: string;
  useCase: string;
  caution: string;
  placeholder: string;
  inputLabel: string;
  outputLabel: string;
  modeLabel: string;
  modes: Array<{ value: string; label: string }>;
};

export const techniques: CryptoTechnique[] = [
  {
    slug: "caesar-cipher",
    name: "Caesar Cipher",
    category: "Encryption",
    definition:
      "A substitution cipher that shifts each alphabet letter by a fixed number of positions.",
    useCase:
      "Great for teaching the concept of keys and reversible encryption in beginner cryptography classes.",
    caution:
      "Very weak security. This is educational only and should never protect real secrets.",
    placeholder: "HELLO WORLD",
    inputLabel: "Plaintext or ciphertext",
    outputLabel: "Converted output",
    modeLabel: "Action",
    modes: [
      { value: "encrypt", label: "Encrypt (+3 shift)" },
      { value: "decrypt", label: "Decrypt (-3 shift)" }
    ]
  },
  {
    slug: "vigenere-cipher",
    name: "Vigenere Cipher",
    category: "Encryption",
    definition:
      "A polyalphabetic cipher where each letter is shifted based on a repeating keyword.",
    useCase:
      "Useful for teaching key-driven encryption and why longer, less predictable keys matter.",
    caution:
      "Not secure against modern attacks. Use modern ciphers for real-world systems.",
    placeholder: "DEFEND THE EAST WALL",
    inputLabel: "Plaintext or ciphertext",
    outputLabel: "Converted output",
    modeLabel: "Action",
    modes: [
      { value: "encrypt", label: "Encrypt (KEYWORD)" },
      { value: "decrypt", label: "Decrypt (KEYWORD)" }
    ]
  },
  {
    slug: "rot13",
    name: "ROT13",
    category: "Encryption",
    definition:
      "A letter substitution method where each alphabet letter is shifted by 13 positions.",
    useCase:
      "Useful for teaching reversible transformations and character substitution logic in code.",
    caution:
      "ROT13 is not secure encryption. It is a simple educational transformation only.",
    placeholder: "Attack at dawn",
    inputLabel: "Plaintext or ROT13 text",
    outputLabel: "Converted output",
    modeLabel: "Action",
    modes: [
      { value: "encode", label: "Apply ROT13" },
      { value: "decode", label: "Reverse ROT13" }
    ]
  },
  {
    slug: "xor-cipher",
    name: "XOR Cipher (Demo Key)",
    category: "Encryption",
    definition:
      "XOR cipher combines each text byte with a key byte using XOR and can be reversed with the same key.",
    useCase:
      "Good for understanding symmetric operations and why key management matters in cryptography.",
    caution:
      "This uses a fixed demo key and is not production-safe encryption.",
    placeholder: "Top secret note",
    inputLabel: "Text or Base64 ciphertext",
    outputLabel: "Converted output",
    modeLabel: "Action",
    modes: [
      { value: "encrypt", label: "Encrypt (Base64 output)" },
      { value: "decrypt", label: "Decrypt (Base64 input)" }
    ]
  },
  {
    slug: "base64-tool",
    name: "Base64 Encode/Decode",
    category: "Encoding",
    definition:
      "Base64 converts binary data into readable ASCII text using a 64-character alphabet.",
    useCase:
      "Common for transporting data in JSON, URLs, email attachments, and API payloads.",
    caution:
      "Base64 is not encryption. It is reversible encoding and provides no secrecy.",
    placeholder: "student@example.com",
    inputLabel: "Text or Base64 string",
    outputLabel: "Converted output",
    modeLabel: "Action",
    modes: [
      { value: "encode", label: "Encode to Base64" },
      { value: "decode", label: "Decode from Base64" }
    ]
  },
  {
    slug: "sha256-hash",
    name: "SHA-256 Hash",
    category: "Hashing",
    definition:
      "A one-way cryptographic hash function that produces a fixed 256-bit fingerprint.",
    useCase:
      "Used in integrity checks, password storage workflows (with salting), and blockchain systems.",
    caution:
      "Hashing is one-way. You cannot decrypt a hash back to original text.",
    placeholder: "This message should be hashed",
    inputLabel: "Message",
    outputLabel: "SHA-256 digest",
    modeLabel: "Action",
    modes: [{ value: "hash", label: "Generate SHA-256" }]
  }
];

const A = "A".charCodeAt(0);
const Z = "Z".charCodeAt(0);

type ProcessResult = { output: string; error?: string };

function caesarShift(text: string, shift: number): string {
  return text
    .split("")
    .map((char) => {
      const code = char.toUpperCase().charCodeAt(0);
      if (code < A || code > Z) return char;
      const shifted = ((code - A + shift + 26) % 26) + A;
      const out = String.fromCharCode(shifted);
      return char === char.toLowerCase() ? out.toLowerCase() : out;
    })
    .join("");
}

function vigenere(text: string, keyword: string, decrypt = false): string {
  const key = keyword.toUpperCase().replace(/[^A-Z]/g, "");
  if (!key) return text;

  let ki = 0;
  return text
    .split("")
    .map((char) => {
      const code = char.toUpperCase().charCodeAt(0);
      if (code < A || code > Z) return char;
      const keyShift = key.charCodeAt(ki % key.length) - A;
      ki += 1;
      const shift = decrypt ? -keyShift : keyShift;
      const next = ((code - A + shift + 26) % 26) + A;
      const out = String.fromCharCode(next);
      return char === char.toLowerCase() ? out.toLowerCase() : out;
    })
    .join("");
}

function unicodeToBase64(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function base64ToUnicode(input: string): string {
  const binary = atob(input);
  const bytes = Uint8Array.from(binary, (m) => m.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function xorBytes(input: Uint8Array, key: Uint8Array): Uint8Array {
  return Uint8Array.from(input, (byte, index) => byte ^ key[index % key.length]);
}

export async function processTechnique(
  slug: string,
  input: string,
  mode: string
): Promise<ProcessResult> {
  try {
    if (!input.trim()) {
      return { output: "" };
    }

    switch (slug) {
      case "caesar-cipher": {
        const shift = mode === "decrypt" ? -3 : 3;
        return { output: caesarShift(input, shift) };
      }
      case "vigenere-cipher": {
        const decrypt = mode === "decrypt";
        return { output: vigenere(input, "KEYWORD", decrypt) };
      }
      case "rot13": {
        return { output: caesarShift(input, 13) };
      }
      case "xor-cipher": {
        const key = new TextEncoder().encode("CYBER");
        if (mode === "decrypt") {
          const encrypted = Uint8Array.from(atob(input), (m) => m.charCodeAt(0));
          const decrypted = xorBytes(encrypted, key);
          return { output: new TextDecoder().decode(decrypted) };
        }

        const bytes = new TextEncoder().encode(input);
        const encrypted = xorBytes(bytes, key);
        const binary = String.fromCharCode(...encrypted);
        return { output: btoa(binary) };
      }
      case "base64-tool": {
        if (mode === "decode") {
          return { output: base64ToUnicode(input) };
        }
        return { output: unicodeToBase64(input) };
      }
      case "sha256-hash": {
        const data = new TextEncoder().encode(input);
        const hashBuffer = await crypto.subtle.digest("SHA-256", data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray
          .map((byte) => byte.toString(16).padStart(2, "0"))
          .join("");
        return { output: hashHex };
      }
      default:
        return { output: "", error: "Unknown technique." };
    }
  } catch {
    return {
      output: "",
      error:
        slug === "base64-tool" || slug === "xor-cipher"
          ? "Invalid Base64 input. Please provide a valid encoded string."
          : "Unable to process this input."
    };
  }
}

export function getTechniqueBySlug(slug: string): CryptoTechnique | undefined {
  return techniques.find((item) => item.slug === slug);
}
