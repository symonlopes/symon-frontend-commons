/**
 * Consulta um CEP na API pública do ViaCEP e retorna os campos de endereço normalizados.
 * @param {string} cep
 * @returns {Promise<{
 *   cep: string,
 *   logradouro: string,
 *   bairro: string,
 *   cidade: string,
 *   estado: string,
 *   complemento?: string,
 * }>}
 */
export async function lookupCepViaCep(cep) {
    const digits = typeof cep === 'string' ? cep.replace(/\D/g, '') : ''
    if (digits.length !== 8) {
        throw new Error('Informe um CEP com 8 dígitos para buscar.')
    }

    const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`)
    if (!response.ok) {
        throw new Error('Não foi possível consultar o CEP no momento.')
    }

    const data = await response.json()
    if (data?.erro) {
        throw new Error('CEP não encontrado.')
    }

    const result = {
        cep: data?.cep || `${digits.slice(0, 5)}-${digits.slice(5)}`,
        logradouro: data?.logradouro || '',
        bairro: data?.bairro || '',
        cidade: data?.localidade || '',
        estado: data?.uf || '',
    }

    if (typeof data?.complemento === 'string' && data.complemento.trim()) {
        result.complemento = data.complemento.trim()
    }

    return result
}
