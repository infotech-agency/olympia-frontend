export type MoveType = 'domestic' | 'international';
export type Media = { url: string; alt?: string; width?: number; height?: number };
type Entry = { id: string };
type Article = Entry & { slug: string; body?: string; bodyHtml?: string; seoTitle?: string; seoDescription?: string };
export type Service = Article & {
  name: string; headline?: string; shortDescription: string; moveTypes: MoveType[];
  image?: Media; bannerImage?: Media; photos?: Media[]; ctaLabel?: string;
};
export type Blog = Article & { title: string; excerpt: string; coverImage?: Media; publishDate?: string };
export type Faq = Entry & { question: string; answer: string };
export type Testimonial = Entry & { customerName: string; feedback: string; rating?: number };
export type Area = Entry & { name: string; type: MoveType; description?: string; services?: Pick<Service, 'name' | 'slug'>[] };
export type Move = Entry & { title: string; moveType: MoveType; originCity: string; destinationCity: string; description: string; photos?: Media[] };
export type Settings = { phone: string; whatsapp: string; email?: string; address?: string; mapUrl?: string };
export type Tracking = {
  trackingId: string; serviceName: string; moveType: MoveType; shipmentStatus: string;
  history: { status: string; publicNote?: string; location?: string; at: string }[];
};

const configured = process.env.NEXT_PUBLIC_OLYMPIA_API_BASE?.trim().replace(/\/+$/, '');
export const moveLabel: Record<MoveType, string> = { domestic: 'Domestic', international: 'International' };
export const detailUrl = (kind: 'service' | 'article', slug: string) => '/' + kind + '?slug=' + encodeURIComponent(slug);
export const enquiryUrl = (slug: string, type?: MoveType) => '/quote?' + new URLSearchParams({ service: slug, ...(type ? { type } : {}) });

export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (!configured) throw new Error('The website API is not configured.');
  let response: Response;
  try {
    response = await fetch(configured + '/public/' + path, { cache: 'no-store', ...init });
  } catch (error) {
    if (init?.signal?.aborted) throw error;
    throw new Error('Could not reach Olympia. Please try again.');
  }
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const details = Array.isArray(body?.details)
      ? body.details.map((issue: { field: string; message: string }) => issue.field ? issue.field + ': ' + issue.message : issue.message).join(' ')
      : '';
    throw new ApiError(response.status, details || body?.error || (response.status === 429 ? 'Too many requests. Please wait and try again.' : 'The request could not be completed.'));
  }
  if (!body || !Object.hasOwn(body, 'data')) throw new Error('The website API returned an unexpected response.');
  return body;
}

export async function get<T>(path: string, signal?: AbortSignal) {
  return (await request<{ data: T }>(path, { signal })).data;
}

export async function list<T>(path: string, signal?: AbortSignal, take?: number): Promise<T[]> {
  const rows: T[] = [];
  const limit = take ? Math.min(100, take) : 100;
  const separator = path.includes('?') ? '&' : '?';
  for (let page = 1; ; page++) {
    const result = await request<{ data: T[]; total: number }>(path + separator + 'limit=' + limit + '&page=' + page, { signal });
    rows.push(...result.data);
    if (take || !result.data.length || rows.length >= result.total) return rows;
  }
}

export async function post<T>(path: 'enquiries' | 'tracking', body: Record<string, string>) {
  const result = await request<{ data: T }>(path, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  return result.data;
}
