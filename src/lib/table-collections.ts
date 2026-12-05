import type { PagedCollection } from "@/interface/Itable";
export type { PagedCollection } from "@/interface/Itable";

/** Read complete matching collections so tab counts/filtering do not describe just one page. */
export async function collectTablePages<R extends PagedCollection<{ id: string }>>(
  fetchPage: (skip: number, limit: number) => Promise<R>,
  signal?: AbortSignal,
): Promise<{ items: R["items"]; first: R }> {
  const first = await fetchPage(0, 100);
  const items = [...first.items];
  const seen = new Set(items.map(item => item.id));
  let offset = first.items.length;
  while (offset < first.total) {
    if (signal?.aborted) throw new DOMException("Request aborted", "AbortError");
    const next = await fetchPage(offset, 100);
    const fresh = next.items.filter(item => !seen.has(item.id));
    if (!next.items.length || !fresh.length) throw new Error("Không thể tải đầy đủ danh sách để lọc. Vui lòng thử lại.");
    for (const item of fresh) { seen.add(item.id); items.push(item); }
    offset += next.items.length;
  }
  return { items, first };
}
