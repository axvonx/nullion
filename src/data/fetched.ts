/** The site answered, but not with the file. (Offline there is no answer: fetch itself throws a TypeError.) */
export class NotServed extends Error {
  constructor(what: string, readonly status: number) {
    super(`${what}: ${status}`);
    this.name = 'NotServed';
  }
}

/** fetch() that takes only a good answer: it resolves on a 404 or a 503, and forgetting to look has the error page read as the file. */
export async function fetched(url: string | URL, what: string, init?: RequestInit): Promise<Response> {
  const r = await fetch(url, init);
  if (!r.ok) throw new NotServed(what, r.status);
  return r;
}
