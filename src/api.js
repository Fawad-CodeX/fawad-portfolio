// Small wrapper for the site's own API.
export async function call(path, body, headers) {
  const r = await fetch(`/api/${path}`, body
    ? { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) }
    : undefined)
  const data = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(data.error || 'The server could not be reached.')
  return data
}
export const field = 'w-full rounded-xl border border-line bg-card px-4 py-3 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent'
