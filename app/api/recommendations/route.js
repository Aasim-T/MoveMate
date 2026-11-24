import { validateProfile } from '../../../lib/movemate/profile.mjs';
import { createGuide } from '../../../lib/movemate/recommendations.mjs';

export const runtime = 'nodejs';
export const maxDuration = 15;

const maxRequestBytes = 4096;

function json(data, status = 200) {
  return Response.json(data, { status, headers: { 'cache-control': 'no-store' } });
}

async function readProfile(request) {
  if (Number(request.headers.get('content-length')) > maxRequestBytes) return { tooLarge: true };
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError('Missing body');
  const bytes = new Uint8Array(maxRequestBytes);
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (size + value.byteLength > maxRequestBytes) {
        await reader.cancel().catch(() => {});
        return { tooLarge: true };
      }
      bytes.set(value, size);
      size += value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }
  return { value: JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, size))) };
}

export async function POST(request) {
  const contentType = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') return json({ error: 'Send an application/json request.' }, 415);

  let body;
  try {
    body = await readProfile(request);
  } catch {
    return json({ error: 'Send a valid JSON profile.' }, 400);
  }
  if (body.tooLarge) return json({ error: 'Profile exceeds the request size limit.' }, 413);

  const { profile, errors } = validateProfile(body.value);
  if (errors) return json({ error: 'Check the highlighted preferences.', fields: errors }, 422);

  return json(await createGuide(profile));
}
