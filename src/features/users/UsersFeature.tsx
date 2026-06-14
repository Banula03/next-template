import Header from '@/components/layout/Header';
import { StatCard } from '@/components/shared';
import { Chip } from '@/components/ui';
import { useUsers } from '@/hooks/useUsers';

const users = [
  { id: 'USR-001', name: 'Sarah Kim',     email: 'sarah.k@company.com',  role: 'Admin',   status: 'active',   joined: 'Jan 12, 2025' },
  { id: 'USR-002', name: 'Mark Torres',   email: 'mark.t@company.com',   role: 'Editor',  status: 'active',   joined: 'Feb 04, 2025' },
  { id: 'USR-003', name: 'Anna Lee',      email: 'anna.l@company.com',   role: 'Viewer',  status: 'active',   joined: 'Mar 19, 2025' },
  { id: 'USR-004', name: 'James Rivera',  email: 'james.r@company.com',  role: 'Editor',  status: 'inactive', joined: 'Apr 08, 2025' },
  { id: 'USR-005', name: 'Priya Mehta',   email: 'priya.m@company.com',  role: 'Admin',   status: 'active',   joined: 'Apr 22, 2025' },
  { id: 'USR-006', name: 'Lucas Gomes',   email: 'lucas.g@company.com',  role: 'Viewer',  status: 'pending',  joined: 'May 11, 2025' },
  { id: 'USR-007', name: 'Yuki Tanaka',   email: 'yuki.t@company.com',   role: 'Editor',  status: 'active',   joined: 'May 30, 2025' },
  { id: 'USR-008', name: 'Nina Patel',    email: 'nina.p@company.com',   role: 'Viewer',  status: 'inactive', joined: 'Jun 01, 2026' },
];

const roleChip: Record<string, string> = {
  Admin:  'dark',
  Editor: 'default',
  Viewer: 'default',
};

const statusChip: Record<string, string> = {
  active:   'success',
  inactive: 'danger',
  pending:  'warning',
};

export default function UsersFeature() {
  const {} = useUsers();

  return (
    <>
      <Header
        title="Users"
        subtitle="Manage team members, roles, and access."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Users' }]}
        actions={
          <>
            <button className="btn btn-outline btn-sm">Import</button>
            <button className="btn btn-primary btn-sm">+ Invite User</button>
          </>
        }
      />

      {/* Summary cards */}
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: 'Total Users',   value: '1,284', change: '+24 this month' },
          { label: 'Active',        value: '1,178', change: '91.7%' },
          { label: 'Inactive',      value: '82',    change: '6.4%' },
          { label: 'Pending',       value: '24',    change: '1.9%' },
        ].map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} change={s.change} trend="neutral" />
        ))}
      </div>

      {/* User table */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">All Users</div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="Search users…"
                style={{
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '5px 10px',
                  fontSize: '0.82rem',
                  background: 'var(--color-bg-secondary)',
                  color: 'var(--color-text-primary)',
                  outline: 'none',
                }}
              />
            </div>
            <button className="btn btn-outline btn-sm">Filter</button>
          </div>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>
                  <input type="checkbox" style={{ cursor: 'pointer' }} />
                </th>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td><input type="checkbox" style={{ cursor: 'pointer' }} /></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: '50%',
                        background: 'var(--color-bg-tertiary)',
                        border: '1px solid var(--color-border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-secondary)',
                        flexShrink: 0,
                      }}>
                        {u.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>{u.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><Chip variant={roleChip[u.role]}>{u.role}</Chip></td>
                  <td><Chip variant={statusChip[u.status]}>{u.status}</Chip></td>
                  <td style={{ fontSize: '0.82rem' }}>{u.joined}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm">Edit</button>
                      <button className="btn btn-ghost btn-sm" style={{ color: 'var(--color-text-muted)' }}>⋯</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '12px 20px', borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
          <span>Showing 8 of 1,284 users</span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="btn btn-outline btn-sm">← Prev</button>
            <button className="btn btn-outline btn-sm">Next →</button>
          </div>
        </div>
      </div>
    </>
  );
}
