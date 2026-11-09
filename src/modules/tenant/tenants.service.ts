import { ConflictException, Injectable } from '@nestjs/common';
import { CreateTenantData, TenantRepository } from './tenants.repository.js';
import { CreateTenantDto } from './dtos/create-tenant.dto.js';
import { PrismaClientKnownRequestError } from '../../generated/prisma/internal/prismaNamespace.js';

@Injectable()
export class TenantsService {
    constructor(private readonly repo: TenantRepository) { }

    async createTenant(CreateTenantDto: CreateTenantDto) {
        const data: CreateTenantData = {
            type: CreateTenantDto.type,
            legalName: CreateTenantDto.legalName,
            tradeName: CreateTenantDto.tradeName,
            cnpj: CreateTenantDto.cnpj,
            contactEmail: CreateTenantDto.contactEmail,
            contactPhone: CreateTenantDto.contactPhone
        }

        try {
            return await this.repo.create(data);
        }
        catch (error) {
            if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
                
                throw new ConflictException('Já existe um tenant com esse CNPJ ou e-mail cadastrado.')
            }

            throw error;
        }
    }
}
