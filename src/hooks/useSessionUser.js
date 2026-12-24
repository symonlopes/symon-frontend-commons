import { useEffect, useState } from 'react'
import { apiGet, apiPost } from '../api/client.js'

/**
 * Carrega o usuário autenticado da sessão e expõe ação de logout.
 * @param {{
 *   mePath?: string,
 *   logoutPath?: string,
 *   loginPath?: string,
 * }} [options]
 */
export function useSessionUser({
    mePath = '/api/auth/me',
    logoutPath = '/api/auth/logout',
    loginPath = '/login',
} = {}) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let active = true

        apiGet(mePath)
            .then((data) => {
                if (active) {
                    setUser(data.user || null)
                }
            })
            .catch(() => {
                if (active) {
                    window.location.assign(loginPath)
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false)
                }
            })

        return () => {
            active = false
        }
    }, [mePath, loginPath])

    async function logout() {
        try {
            await apiPost(logoutPath)
        } finally {
            window.location.assign(loginPath)
        }
    }

    return { user, loading, logout }
}
