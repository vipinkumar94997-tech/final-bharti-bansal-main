import "server-only";
import { db } from "@/lib/db";
import { fromDb, tableModels, toDb, type DataQuery } from "@/lib/data-shape";

const dateFields = new Set(["createdAt", "updatedAt", "publishedAt", "preferredDate"]);
function normalizePayload(value: unknown): any {
  const data = toDb(value);
  if (!data || typeof data !== "object" || Array.isArray(data)) return data;
  return Object.fromEntries(Object.entries(data).map(([key, item]) => {
    if (dateFields.has(key) && typeof item === "string") {
      const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(item) ? `${item}T00:00:00.000Z` : item);
      if (!Number.isNaN(date.getTime())) return [key, date];
    }
    return [key, item];
  }));
}

export async function executeDataQuery(query: DataQuery) {
  const delegate = (db as any)[tableModels[query.table]];
  if (!delegate) throw new Error("Unknown table");
  const clauses = query.filters.map(({ op, field, value }) => ({ [toDb({ [field]: 0 }) && Object.keys(toDb({ [field]: 0 }))[0]]: op === "eq" ? value : op === "neq" ? { not: value } : op === "gte" ? { gte: value } : { in: value } }));
  const where = clauses.length ? { AND: clauses } : {};
  if (query.action === "delete") return fromDb(await delegate.deleteMany({ where }));
  if (query.action === "update") return fromDb(await delegate.updateMany({ where, data: normalizePayload(query.payload) }));
  if (query.action === "insert") {
    const payload = Array.isArray(query.payload) ? query.payload : [query.payload];
    const created = await Promise.all(payload.map((item) => delegate.create({ data: normalizePayload(item) })));
    return fromDb(query.one ? created[0] : created);
  }
  if (query.action === "upsert") {
    const payload = Array.isArray(query.payload) ? query.payload : [query.payload];
    return fromDb(await Promise.all(payload.map((item) => { const data = normalizePayload(item); const key = query.conflict ? Object.keys(toDb({ [query.conflict]: 0 }))[0] : "id"; return delegate.upsert({ where: { [key]: data[key] }, update: data, create: data }); })));
  }
  if (query.count && query.head) return { count: await delegate.count({ where }) };
  const args: any = { where, orderBy: query.orders.map(({ field, ascending }) => ({ [Object.keys(toDb({ [field]: 0 }))[0]]: ascending ? "asc" : "desc" })) };
  if (query.limit) args.take = query.limit;
  if (query.columns?.includes("seo_cities!inner")) args.include = { city: { select: { slug: true } } };
  else if (query.columns && query.columns !== "*") args.select = Object.fromEntries(query.columns.split(",").map((field) => [Object.keys(toDb({ [field.trim()]: 0 }))[0], true]));
  let result = query.one || query.maybe ? await delegate.findFirst(args) : await delegate.findMany(args);
  if (query.columns?.includes("seo_cities!inner")) { const alias = (item: any) => ({ ...item, seoCities: item.city }); result = Array.isArray(result) ? result.map(alias) : result ? alias(result) : result; }
  return fromDb(result);
}
