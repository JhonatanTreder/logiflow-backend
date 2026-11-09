
import { Transform } from 'class-transformer';
import {
    IsEmail,
    IsEnum,
    IsOptional,
    IsString,
    MaxLength,
    MinLength
} from 'class-validator';

import {
    ApiProperty,
    ApiPropertyOptional
} from '@nestjs/swagger';

import { TenantType } from '../../../generated/prisma/client.js';

export class CreateTenantDto {

    @ApiProperty({
        description: 'Tipo de Tenant.',
        enum: TenantType,
        example: TenantType.LOGISTICS_OPERATOR
    })
    @IsEnum(TenantType)
    type: TenantType;

    @ApiProperty({
        description: 'Razão social do Tenant.',
        example: 'LogiFlow Transportes LTDA',
        minLength: 2,
        maxLength: 200
    })
    @IsString()
    @MinLength(2)
    @MaxLength(200)
    legalName: string;

    @ApiPropertyOptional({
        description: 'Nome fantasia do Tenant.',
        example: 'LogiFlow',
        maxLength: 200
    })
    @IsOptional()
    @IsString()
    @MaxLength(200)
    tradeName?: string;

    @ApiProperty({
        description: 'CNPJ do Tenant. Deve conter 14 dígitos.',
        example: '12345678000199',
        minLength: 14,
        maxLength: 14
    })
    @Transform(({ value }) =>
        typeof value === 'string' ? value.replace(/\D/g, '') : value
    )
    @IsString()
    @MinLength(14)
    @MaxLength(14)
    cnpj: string;

    @ApiProperty({
        description: 'E-mail de contato do Tenant.',
        example: 'contato@logiflow.com.br'
    })
    @IsEmail()
    contactEmail: string;

    @ApiProperty({
        description: 'Telefone de contato do Tenant.',
        example: '11999999999'
    })
    @IsString()
    contactPhone: string;
}
