/**
 * Shell headless compartilhado para dashboards autenticados.
 * Não inclui CSS; o projeto consumidor fornece as classes via `classNames`.
 *
 * @param {{
 *   title: string,
 *   subtitle?: string,
 *   badgeLabel?: string,
 *   brandName?: string,
 *   brandIcon?: import('react').ReactNode,
 *   user?: { nome?: string, name?: string } | null,
 *   loading?: boolean,
 *   loadingText?: string,
 *   logoutLabel?: string,
 *   onLogout: () => void,
 *   classNames?: {
 *     root?: string,
 *     header?: string,
 *     container?: string,
 *     headerInner?: string,
 *     brand?: string,
 *     brandIcon?: string,
 *     badge?: string,
 *     userArea?: string,
 *     userName?: string,
 *     logoutButton?: string,
 *     main?: string,
 *     head?: string,
 *     title?: string,
 *     subtitle?: string,
 *     loading?: string,
 *   },
 *   children?: import('react').ReactNode,
 * }} props
 */
export default function DashboardShell({
    title,
    subtitle,
    badgeLabel,
    brandName = '',
    brandIcon = null,
    user,
    loading = false,
    loadingText = 'Carregando...',
    logoutLabel = 'Sair',
    onLogout,
    classNames = {},
    children,
}) {
    const displayName = user?.nome || user?.name

    return (
        <div className={classNames.root}>
            <header className={classNames.header}>
                <div className={[classNames.container, classNames.headerInner].filter(Boolean).join(' ') || undefined}>
                    <div className={classNames.brand}>
                        {brandIcon && (
                            <span className={classNames.brandIcon} aria-hidden="true">
                                {brandIcon}
                            </span>
                        )}
                        {brandName && <span>{brandName}</span>}
                        {badgeLabel && <span className={classNames.badge}>{badgeLabel}</span>}
                    </div>

                    <div className={classNames.userArea}>
                        {!loading && displayName && (
                            <span className={classNames.userName}>{displayName}</span>
                        )}
                        <button type="button" className={classNames.logoutButton} onClick={onLogout}>
                            {logoutLabel}
                        </button>
                    </div>
                </div>
            </header>

            <main className={classNames.main}>
                <div className={classNames.container}>
                    <div className={classNames.head}>
                        <h1 className={classNames.title}>{title}</h1>
                        {subtitle && <p className={classNames.subtitle}>{subtitle}</p>}
                    </div>

                    {loading ? (
                        <div className={classNames.loading}>{loadingText}</div>
                    ) : (
                        children
                    )}
                </div>
            </main>
        </div>
    )
}
