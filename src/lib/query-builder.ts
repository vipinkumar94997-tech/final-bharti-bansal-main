import type { DataQuery, TableName } from "@/lib/data-shape";

type Executor = (query: DataQuery) => Promise<any>;
class QueryBuilder implements PromiseLike<{ data: any; error: any; count?: number }> {
  private query: DataQuery;
  constructor(table: TableName, private execute: Executor) { this.query = { table, action: "read", filters: [], orders: [] }; }
  select(columns = "*", options?: { count?: string; head?: boolean }) { this.query.columns = columns; this.query.count = !!options?.count; this.query.head = !!options?.head; return this; }
  insert(payload: any) { this.query.action = "insert"; this.query.payload = payload; return this; }
  update(payload: any) { this.query.action = "update"; this.query.payload = payload; return this; }
  upsert(payload: any, options?: { onConflict?: string }) { this.query.action = "upsert"; this.query.payload = payload; this.query.conflict = options?.onConflict; return this; }
  delete() { this.query.action = "delete"; return this; }
  eq(field: string, value: any) { this.query.filters.push({ op: "eq", field, value }); return this; }
  neq(field: string, value: any) { this.query.filters.push({ op: "neq", field, value }); return this; }
  gte(field: string, value: any) { this.query.filters.push({ op: "gte", field, value }); return this; }
  in(field: string, value: any[]) { this.query.filters.push({ op: "in", field, value }); return this; }
  order(field: string, options?: { ascending?: boolean }) { this.query.orders.push({ field, ascending: options?.ascending !== false }); return this; }
  limit(value: number) { this.query.limit = value; return this; }
  single() { this.query.one = true; return this; }
  maybeSingle() { this.query.maybe = true; return this; }
  then<TResult1 = { data: any; error: any; count?: number }, TResult2 = never>(resolve?: ((value: any) => TResult1 | PromiseLike<TResult1>) | null, reject?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null) { return this.execute(this.query).then((value) => value?.count !== undefined ? { data: null, error: null, count: value.count } : { data: value, error: null }, (error) => ({ data: null, error })).then(resolve, reject); }
}
export function createQueryClient(execute: Executor) { return { from(table: TableName) { return new QueryBuilder(table, execute); } }; }
