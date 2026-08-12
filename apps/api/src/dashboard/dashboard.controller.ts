import { Controller, Get, Req, UseGuards } from "@nestjs/common";
import { AuthGuard } from "../auth/auth.guard";
import { SupabaseService } from "../common/supabase.service";

@UseGuards(AuthGuard)
@Controller("api/dashboard")
export class DashboardController {
  constructor(private readonly supabase: SupabaseService) {}

  @Get()
  async summary(@Req() req: any) {
    const orgId = req.organizationId;

    const [{ count: agentCount }, { count: contactCount }] = await Promise.all([
      this.supabase.client
        .from("agents")
        .select("*", { count: "exact", head: true })
        .eq("organization_id", orgId),
      this.supabase.client
        .from("contacts")
        .select("*", { count: "exact", head: true })
        .eq("organization_id", orgId),
    ]);

    // calls / bookings will populate once Day 2-4 tables exist
    return {
      agents: agentCount ?? 0,
      contacts: contactCount ?? 0,
      calls: 0,
      appointmentsBooked: 0,
    };
  }
}
