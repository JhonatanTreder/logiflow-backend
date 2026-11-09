import { Body, Controller, Post } from "@nestjs/common";
import { ApiBody, ApiTags } from "@nestjs/swagger";
import { TenantsService } from "./tenants.service.js";
import { CreateTenantDto } from "./dtos/create-tenant.dto.js";
import { createTenantSwagger } from "./swagger/create-tenant.swagger.js";

@ApiTags('Tenants')
@Controller('tenant')
export class TenantController {
    constructor(
        private readonly tenantService: TenantsService
    ) { }

    @Post()
    @ApiBody({
        type: CreateTenantDto,
        ...createTenantSwagger
    })
    async createTenant(@Body() dto: CreateTenantDto) {
        return await this.tenantService.createTenant(dto);
    }
}