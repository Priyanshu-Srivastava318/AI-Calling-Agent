import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { SupabaseService } from "../common/supabase.service";

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly supabase: SupabaseService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req: any = context.switchToHttp().getRequest();
    const authHeader: string | undefined = req.headers["authorization"];

    if (!authHeader?.startsWith("Bearer ")) {
      throw new UnauthorizedException("Missing bearer token");
    }

    const token = authHeader.slice("Bearer ".length);
    const { data, error } = await this.supabase.client.auth.getUser(token);

    if (error || !data.user) {
      throw new UnauthorizedException("Invalid or expired token");
    }

    const { data: userRow, error: userErr } = await this.supabase.client
      .from("users")
      .select("id, organization_id, role, email")
      .eq("id", data.user.id)
      .single();

    if (userErr || !userRow) {
      throw new UnauthorizedException("User has no organization assigned");
    }

    req.user = userRow;
    req.organizationId = userRow.organization_id;
    return true;
  }
}
