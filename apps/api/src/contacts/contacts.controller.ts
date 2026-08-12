import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  Req,
  BadRequestException,
} from "@nestjs/common";
import { AuthGuard } from "../auth/auth.guard";
import { SupabaseService } from "../common/supabase.service";
import { CreateContactSchema } from "@ai-voice-agent/schemas";

@UseGuards(AuthGuard)
@Controller("api/contacts")
export class ContactsController {
  constructor(private readonly supabase: SupabaseService) {}

  @Post()
  async create(@Req() req: any, @Body() body: unknown) {
    const parsed = CreateContactSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.flatten());
    }

    const { data, error } = await this.supabase.client
      .from("contacts")
      .insert({ ...parsed.data, organization_id: req.organizationId })
      .select()
      .single();

    if (error) throw new BadRequestException(error.message);
    return data;
  }

  @Get()
  async list(@Req() req: any) {
    const { data, error } = await this.supabase.client
      .from("contacts")
      .select("*")
      .eq("organization_id", req.organizationId)
      .order("created_at", { ascending: false });

    if (error) throw new BadRequestException(error.message);
    return data;
  }
}
