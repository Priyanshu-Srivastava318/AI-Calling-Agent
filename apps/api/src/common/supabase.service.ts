import { Injectable } from "@nestjs/common";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

@Injectable()
export class SupabaseService {
  public readonly client: SupabaseClient;

  constructor() {
    const url = process.env.SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!url || !serviceRoleKey) {
      throw new Error(
        "SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY missing. Copy .env.example to .env and fill them in.",
      );
    }

    // Service-role client: bypasses RLS. Every query MUST manually filter
    // by organization_id (see AuthGuard + request.organizationId).
    this.client = createClient(url, serviceRoleKey, {
      auth: { persistSession: false },
    });
  }
}
