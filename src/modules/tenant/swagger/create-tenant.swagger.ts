import { ApiBodyOptions } from '@nestjs/swagger';

export const createTenantSwagger: ApiBodyOptions = {
    description: 'Dados necessários para cadastrar um Tenant.',
    examples: {
        logisticsOperator: {
            summary: 'Operador logístico',
            value: {
                type: 'LOGISTICS_OPERATOR',
                legalName: 'LogiFlow Transportes LTDA',
                tradeName: 'LogiFlow',
                cnpj: '12345678000199',
                contactEmail: 'contato@logiflow.com.br',
                contactPhone: '11999999999'
            }
        },

        merchant: {
            summary: 'Lojista',
            value: {
                type: 'MERCHANT',
                legalName: 'Comércio Exemplo LTDA',
                tradeName: 'Loja Exemplo',
                cnpj: '98765432000199',
                contactEmail: 'contato@lojaexemplo.com.br',
                contactPhone: '21999999999'
            }
        }
    }
};