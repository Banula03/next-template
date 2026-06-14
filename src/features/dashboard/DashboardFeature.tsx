import Header from '@/components/layout/Header';
import { StatCard } from '@/components/shared';
import { Chip } from '@/components/ui';
import { useDashboard } from '@/hooks/useDashboard';

const stats = [
  { label: 'Total Revenue',  value: '$84,320', change: '+12.4%', trend: 'positive', icon: '◈', dark: true  },
  { label: 'Active Users',   value: '12,840',  change: '+8.1%',  trend: 'positive', icon: '◎', dark: false },
  { label: 'New Orders',     value: '3,291',   change: '+3.7%',  trend: 'positive', icon: '◇', dark: false },
  { label: 'Bounce Rate',    value: '24.6%',   change: '-1.2%',  trend: 'positive', icon: '↗', dark: false },
];

const recentActivity = [
  { user: 'Sarah K.',    action: 'Submitted report Q2',    time: '2 min ago',  status: 'success' },
  { user: 'Mark T.',     action: 'Updated user profile',   time: '14 min ago', status: 'default' },
  { user: 'Anna L.',     action: 'Created new project',    time: '1 hr ago',   status: 'default' },
  { user: 'James R.',    action: 'Flagged an issue',       time: '3 hr ago',   status: 'warning' },
  { user: 'Priya M.',    action: 'Closed support ticket',  time: '5 hr ago',   status: 'success' },
];

const projects = [
  { name: 'Design System v2',  progress: 78, status: 'active',    members: 4, due: 'Jun 28' },
  { name: 'API Gateway',       progress: 45, status: 'active',    members: 3, due: 'Jul 15' },
  { name: 'Mobile App Lite',   progress: 92, status: 'active',    members: 6, due: 'Jun 20' },
  { name: 'Data Pipeline',     progress: 20, status: 'paused',    members: 2, due: 'Aug 01' },
];

const barHeights = [60, 90, 50, 120, 80, 140, 100, 130, 70, 110, 95, 160];

export default function DashboardFeature() {
  const {} = useDashboard();

  return (
    <>
      <Header
        title="Dashboard"
        subtitle="Welcome back — here's what's happening today."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Dashboard' }]}
        actions={
          <>
            <button className="btn btn-outline btn-sm">Export</button>
            <button className="btn btn-primary btn-sm">+ New Report</button>
          </>
        }
      />

      {/* Stat cards */}
      <div className="stats-grid">
        {stats.map((s) => (
          <StatCard
            key={s.label}
            label={s.label}
            value={s.value}
            change={`${s.change} vs last month`}
            trend={s.trend as any}
            icon={s.icon}
            darkIcon={s.dark}
          />
        ))}
      </div>

      {/* Charts + Activity */}
      <div className="content-grid" style={{ marginBottom: 20 }}>
        {/* Bar chart */}
        <div className="card col-8">
          <div className="card-header">
            <div>
              <div className="card-title">Revenue Overview</div>
              <div className="card-subtitle">Monthly revenue for the past year</div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn btn-ghost btn-sm">Weekly</button>
              <button className="btn btn-outline btn-sm">Monthly</button>
            </div>
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 160, padding: '0 8px' }}>
              {barHeights.map((h, i) => (
                <div
                  key={i}
                  className="chart-bar"
                  style={{ height: h, flex: 1 }}
                />
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
              {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(m => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Traffic sources */}
        <div className="card col-4">
          <div className="card-header">
            <div className="card-title">Traffic Sources</div>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: 'Organic Search', pct: 48 },
              { label: 'Direct',         pct: 27 },
              { label: 'Referral',       pct: 15 },
              { label: 'Social Media',   pct: 10 },
            ].map(({ label, pct }) => (
              <div key={label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 4 }}>
                  <span style={{ color: 'var(--color-text-secondary)' }}>{label}</span>
                  <span style={{ fontWeight: 600 }}>{pct}%</span>
                </div>
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projects + Activity */}
      <div className="content-grid">
        {/* Projects */}
        <div className="card col-8">
          <div className="card-header">
            <div className="card-title">Active Projects</div>
            <button className="btn btn-ghost btn-sm">View all →</button>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Progress</th>
                  <th>Members</th>
                  <th>Due</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.name}>
                    <td style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>{p.name}</td>
                    <td style={{ minWidth: 120 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className="progress-bar-track" style={{ flex: 1 }}>
                          <div className="progress-bar-fill" style={{ width: `${p.progress}%` }} />
                        </div>
                        <span style={{ fontSize: '0.75rem', width: 32, textAlign: 'right' }}>{p.progress}%</span>
                      </div>
                    </td>
                    <td>{p.members}</td>
                    <td>{p.due}</td>
                    <td>
                      <Chip variant={p.status === 'active' ? 'dark' : p.status === 'paused' ? 'warning' : 'success'}>
                        {p.status}
                      </Chip>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card col-4">
          <div className="card-header">
            <div className="card-title">Recent Activity</div>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {recentActivity.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: 34, height: 34, borderRadius: '50%',
                    background: 'var(--color-bg-secondary)',
                    border: '1px solid var(--color-border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.7rem', fontWeight: 700, flexShrink: 0,
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {a.user.slice(0, 2)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>{a.user}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>{a.action}</div>
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
