import { Module } from "@nestjs/common";
import { TenantRepository } from "./tenants.repository.js";
import { TenantController } from "./tenants.controller.js";
import { PrismaModule } from "../../prisma/prisma.module.js";
import { TenantsService } from "./tenants.service.js";

@Module({
    imports: [PrismaModule],
    controllers: [TenantController],
    providers: [TenantsService, TenantRepository],
    exports: [TenantsService]
})
export class TenantModule {}