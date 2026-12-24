/**
 * Erro padronizado retornado pela API REST ({ code, title, detail, requestId }).
 */
export class ApiError extends Error {
    /**
     * @param {{ status: number, code?: string, title?: string, detail?: string, requestId?: string }} payload
     */
    constructor({ status, code = 'API_ERROR', title = 'Erro na requisição', detail = '', requestId = '' }) {
        super(detail || title)
        this.name = 'ApiError'
        this.status = status
        this.code = code
        this.title = title
        this.detail = detail
        this.requestId = requestId
    }
}

/**
 * Cliente HTTP compartilhado entre portais.
 * @param {string} path
 * @param {RequestInit & { body?: unknown }} [options]
 */
export async function apiRequest(path, options = {}) {
    const { body, headers, ...rest } = options

    const requestHeaders = {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
    }

    const response = await fetch(path, {
        credentials: 'include',
        ...rest,
        headers: requestHeaders,
        body: body !== undefined ? JSON.stringify(body) : undefined,
    })

    const contentType = response.headers.get('content-type') || ''
    const isJson = contentType.includes('application/json')
    const data = isJson ? await response.json() : null

    if (!response.ok) {
        throw new ApiError({
            status: response.status,
            code: data?.code,
            title: data?.title,
            detail: data?.detail || response.statusText,
            requestId: data?.requestId,
        })
    }

    return data
}

/**
 * @param {string} path
 */
export function apiGet(path) {
    return apiRequest(path, { method: 'GET' })
}

/**
 * @param {string} path
 * @param {unknown} body
 */
export function apiPost(path, body) {
    return apiRequest(path, { method: 'POST', body })
}

/**
 * @param {string} path
 * @param {unknown} body
 */
export function apiPut(path, body) {
    return apiRequest(path, { method: 'PUT', body })
}

/**
 * @param {string} path
 */
export function apiDelete(path) {
    return apiRequest(path, { method: 'DELETE' })
}
