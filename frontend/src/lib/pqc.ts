import crypto from 'node:crypto';

export interface PqcEnvelope {
  alg: 'ML-KEM-768+AES-256-GCM';
  kemCiphertext: string;
  iv: string;
  tag: string;
  ciphertext: string;
  ts: string;
}

/**
 * Encrypts sensitive payload using NIST FIPS 203 ML-KEM-768 key encapsulation
 * combined with HKDF-SHA256 + AES-256-GCM authenticated encryption.
 */
export function pqcEncrypt(payload: Record<string, any>, pubBase64?: string): PqcEnvelope | null {
  const keyB64 = pubBase64 || import.meta.env.PQC_PUBLIC_KEY || process.env.PQC_PUBLIC_KEY || '';
  if (!keyB64) return null;

  const publicKey = crypto.createPublicKey({
    key: Buffer.from(keyB64, 'base64'),
    format: 'der',
    type: 'spki',
  });

  const { ciphertext: kemCt, sharedKey } = (crypto as any).encapsulate(publicKey);

  const aesKey = crypto.hkdfSync(
    'sha256',
    sharedKey,
    Buffer.alloc(0),
    Buffer.from('vpc-pqc-aes-256-gcm-v1'),
    32
  );

  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', Buffer.from(aesKey), iv);
  const plaintext = Buffer.from(JSON.stringify(payload), 'utf8');
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();

  return {
    alg: 'ML-KEM-768+AES-256-GCM',
    kemCiphertext: kemCt.toString('base64'),
    iv: iv.toString('base64'),
    tag: tag.toString('base64'),
    ciphertext: encrypted.toString('base64'),
    ts: new Date().toISOString(),
  };
}
