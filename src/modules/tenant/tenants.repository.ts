import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { EnvHandler } from '../../utils/env-handler.js';
import { TenantType } from '../../generated/prisma/enums.js';

export interface CreateTenantData {
    type: TenantType;
    legalName: string;
    tradeName?: string;
    cnpj: string;
    contactEmail: string;
    contactPhone: string;
}

@Injectable()
export class TenantRepository {
    constructor(
        private readonly prisma: PrismaService,
    ) { }

    async create(data: CreateTenantData) {
        return this.prisma.tenant.create({ data })
    }
}