'use client';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface HeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
}

export default function Header({ title, subtitle, breadcrumbs, actions }: HeaderProps) {
  return (
    <div className="page-header">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav className="breadcrumb" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {idx > 0 && <span className="breadcrumb-sep">/</span>}
              {crumb.href ? (
                <a href={crumb.href} style={{ color: 'var(--color-text-muted)' }}>
                  {crumb.label}
                </a>
              ) : (
                <span className="breadcrumb-active">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}
      <div className="page-header-row">
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>
            {title}
          </h1>
          {subtitle && (
            <p style={{ marginTop: 4, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
              {subtitle}
            </p>
          )}
        </div>
        {actions && <div className="page-header-actions">{actions}</div>}
      </div>
    </div>
  );
}
