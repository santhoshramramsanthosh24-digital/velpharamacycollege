import crypto from 'node:crypto';

export interface PqcEnvelope {
  alg: 'ML-KEM-768+AES-256-GCM';
  kemCiphertext: string;
  iv: string;
  tag: string;
  ciphertext: string;
  ts: string;
}

export function pqcDecrypt<T = Record<string, any>>(envelope: PqcEnvelope, privBase64?: string): T {
  const keyB64 = privBase64 || process.env.PQC_PRIVATE_KEY || '';
  if (!keyB64) throw new Error('PQC_PRIVATE_KEY is not configured');

  const privateKey = crypto.createPrivateKey({
    key: Buffer.from(keyB64, 'base64'),
    format: 'der',
    type: 'pkcs8',
  });

  const sharedSecret = (crypto as any).decapsulate(
    privateKey,
    Buffer.from(envelope.kemCiphertext, 'base64')
  );

  const aesKey = crypto.hkdfSync(
    'sha256',
    sharedSecret,
    Buffer.alloc(0),
    Buffer.from('vpc-pqc-aes-256-gcm-v1'),
    32
  );

  const decipher = crypto.createDecipheriv(
    'aes-256-gcm',
    Buffer.from(aesKey),
    Buffer.from(envelope.iv, 'base64')
  );
  decipher.setAuthTag(Buffer.from(envelope.tag, 'base64'));

  const plaintext = Buffer.concat([
    decipher.update(Buffer.from(envelope.ciphertext, 'base64')),
    decipher.final(),
  ]);

  return JSON.parse(plaintext.toString('utf8')) as T;
}
