import { Body, Controller, Post, UnauthorizedException } from "@nestjs/common";
import { SupabaseService } from "../common/supabase.service";

@Controller("api/auth")
export class AuthController {
  constructor(private readonly supabase: SupabaseService) {}

  @Post("login")
  async login(@Body() body: { email: string; password: string }) {
    const { data, error } = await this.supabase.client.auth.signInWithPassword({
      email: body.email,
      password: body.password,
    });

    if (error || !data.session) {
      throw new UnauthorizedException(error?.message ?? "Login failed");
    }

    return {
      access_token: data.session.access_token,
      user: { id: data.user?.id, email: data.user?.email },
    };
  }

  // Day 1: org owner signup. Creates the org + auth user + users row.
  @Post("signup")
  async signup(
    @Body() body: { email: string; password: string; organizationName: string },
  ) {
    const { data: authData, error: authError } =
      await this.supabase.client.auth.admin.createUser({
        email: body.email,
        password: body.password,
        email_confirm: true,
      });

    if (authError || !authData.user) {
      throw new UnauthorizedException(authError?.message ?? "Signup failed");
    }

    const { data: org, error: orgError } = await this.supabase.client
      .from("organizations")
      .insert({ name: body.organizationName })
      .select()
      .single();

    if (orgError) {
      throw new UnauthorizedException(orgError.message);
    }

    const { error: userError } = await this.supabase.client.from("users").insert({
      id: authData.user.id,
      organization_id: org.id,
      email: body.email,
      role: "owner",
    });

    if (userError) {
      throw new UnauthorizedException(userError.message);
    }

    return { organization: org, userId: authData.user.id };
  }
}
