import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { AuthGuard } from "./auth.guard";
import { SupabaseService } from "../common/supabase.service";

@Module({
  controllers: [AuthController],
  providers: [SupabaseService, AuthGuard],
  exports: [AuthGuard, SupabaseService],
})
export class AuthModule {}
