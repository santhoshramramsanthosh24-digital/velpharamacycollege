import fs from 'node:fs';
import path from 'node:path';
import type { Core } from '@strapi/strapi';

const MIME_MAP: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full));
    else results.push(full);
  }
  return results;
}

export async function syncAssetsToMediaLibrary(strapi: Core.Strapi): Promise<Map<string, number>> {
  const map = new Map<string, number>();
  const assetsRoot = path.resolve(process.cwd(), '..', 'assets');
  if (!fs.existsSync(assetsRoot)) return map;

  const existingFiles = await strapi.db.query('plugin::upload.file').findMany({ limit: 500 });
  const existingByName = new Map<string, number>();
  for (const f of existingFiles) {
    if (f?.name && f?.id) existingByName.set(String(f.name).toLowerCase(), Number(f.id));
  }

  const uploadService = strapi.plugin('upload').service('upload');
  const folders = ['images', 'docs', 'videos'];
  let uploadedCount = 0;

  for (const sub of folders) {
    const dir = path.join(assetsRoot, sub);
    for (const filePath of walkFiles(dir)) {
      const ext = path.extname(filePath).toLowerCase();
      const mime = MIME_MAP[ext];
      if (!mime) continue;

      const relFromRoot = path.relative(path.resolve(process.cwd(), '..'), filePath).replace(/\\/g, '/');
      const fileName = path.basename(filePath);
      const keyLower = fileName.toLowerCase();

      if (existingByName.has(keyLower)) {
        map.set(relFromRoot.toLowerCase(), existingByName.get(keyLower)!);
        map.set(keyLower, existingByName.get(keyLower)!);
        continue;
      }

      try {
        const stat = fs.statSync(filePath);
        const uploaded = await uploadService.upload({
          data: {
            fileInfo: {
              name: fileName,
              alternativeText: fileName.replace(/\.[^.]+$/, ''),
              caption: relFromRoot,
            },
          },
          files: {
            filepath: filePath,
            originalFilename: fileName,
            mimetype: mime,
            size: stat.size,
          },
        });
        const rec = Array.isArray(uploaded) ? uploaded[0] : uploaded;
        if (rec?.id) {
          existingByName.set(keyLower, Number(rec.id));
          map.set(relFromRoot.toLowerCase(), Number(rec.id));
          map.set(keyLower, Number(rec.id));
          uploadedCount++;
        }
      } catch (err: any) {
        strapi.log.warn(`Skipped media upload for ${fileName}: ${err?.message || err}`);
      }
    }
  }

  if (uploadedCount > 0) {
    strapi.log.info(`Uploaded ${uploadedCount} assets (images/PDFs/videos) into Strapi Media Library`);
  }
  return map;
}

export function resolveMediaId(mediaMap: Map<string, number>, rawPath?: string | null): number | undefined {
  if (!rawPath) return undefined;
  let normalized = String(rawPath).replace(/\\/g, '/').replace(/^\/+/, '');
  if (normalized.includes('VMCH VIDEO - SUBBHIKRISHNAN.mp4')) {
    normalized = 'assets/videos/vmch-campus-hero.mp4';
  }
  const byRel = mediaMap.get(normalized.toLowerCase());
  if (byRel) return byRel;
  const base = path.basename(normalized).toLowerCase();
  return mediaMap.get(base);
}
