// Saves project screenshots into public/shots at build time. A failed download is skipped.
import { mkdir, writeFile, access } from 'node:fs/promises'
const shots = {
  autorepair: 'https://screenshot2.lovable.dev/e7eeb26f-df87-42c1-8289-1d59ea1fd198/id-preview-a653e7d6--aa1856c7-3b3d-494b-9911-8bcf32280ef6.lovable.app-1779099919248.png?exp=1798502400&kid=2026-12&sig=LWXkR6CVFqZJ-ISdvEs9EJ2DqoU4Gx3Yl-RLUJmahHU',
  fawry: 'https://screenshot2.lovable.dev/967a8648176ad51f57a5f23702c0659b/id-preview-bc9c6b51--57fe85b2-695b-482f-8a80-39e4d11e5704.lovable.app-1786546511108.png?exp=1798502400&kid=2026-12&sig=KuKv5WosVw82dGvnk916IIhgk7IyoFzkx6FkOVSsGH0',
  webqa: 'https://screenshot2.lovable.dev/180a1fff-91b2-4724-bc17-eaab3556be54/id-preview-97948a4f--93d91e89-f577-4972-a5bf-10b863a9bae1.lovable.app-1772479779820.png?exp=1798502400&kid=2026-12&sig=ZHlHDRARrjRySWxvGuwCMcRy19wYLzHu4fDnFRuxRrg',
  scs: 'https://screenshot2.lovable.dev/49b0185c-162b-42e7-bc39-901cb7ad7687/id-preview-724815ff--2f47db6e-9bb8-46b9-ac68-632d0be8b677.lovable.app-1785181479593.png?exp=1798502400&kid=2026-12&sig=dH-e-HaqtIoJUeDxZtiPFzEO8m52DeIvSdYIMMYS-Es',
}
await mkdir('public/shots', { recursive: true })
for (const [id, url] of Object.entries(shots)) {
  const file = `public/shots/${id}.png`
  try { await access(file); continue } catch {}
  // The screenshot links expire, so fall back to the copy on the live site.
  for (const source of [url, `https://fawad-portfolio-bice.vercel.app/shots/${id}.png`]) {
    try {
      const r = await fetch(source)
      if (!r.ok || !r.headers.get('content-type')?.startsWith('image/')) throw new Error(r.status)
      await writeFile(file, Buffer.from(await r.arrayBuffer()))
      console.log('saved', id)
      break
    } catch (e) { console.log('failed', id, e.message) }
  }
}
