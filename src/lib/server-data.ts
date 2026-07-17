import "server-only";
import { executeDataQuery } from "@/lib/data-engine";
import { createQueryClient } from "@/lib/query-builder";
export async function createDataServerClient() { return createQueryClient(executeDataQuery); }
