import Header from '@/components/layout/Header';
import { StatCard } from '@/components/shared';
import { Chip } from '@/components/ui';
import { useReports } from '@/hooks/useReports';

const reports = [
  { id: 'RPT-001', name: 'Q2 Revenue Summary',     type: 'Financial', size: '1.2 MB', date: 'Jun 10, 2026', status: 'ready'    },
  { id: 'RPT-002', name: 'Monthly User Growth',     type: 'Analytics', size: '840 KB', date: 'Jun 08, 2026', status: 'ready'    },
  { id: 'RPT-003', name: 'Infrastructure Audit',    type: 'Technical', size: '3.4 MB', date: 'Jun 05, 2026', status: 'ready'    },
  { id: 'RPT-004', name: 'Marketing Campaign ROI',  type: 'Marketing', size: '600 KB', date: 'Jun 03, 2026', status: 'ready'    },
  { id: 'RPT-005', name: 'Q3 Forecast Draft',       type: 'Financial', size: '—',      date: 'Generating…',  status: 'pending'  },
  { id: 'RPT-006', name: 'Security Compliance',     type: 'Technical', size: '2.1 MB', date: 'May 28, 2026', status: 'ready'    },
  { id: 'RPT-007', name: 'Customer Churn Analysis', type: 'Analytics', size: '980 KB', date: 'May 22, 2026', status: 'archived' },
];

const typeChip: Record<string, string> = {
  Financial: 'dark',
  Analytics: 'default',
  Technical: 'default',
  Marketing: 'warning',
};

const statusChip: Record<string, string> = {
  ready:    'success',
  pending:  'warning',
  archived: 'default',
};

export default function ReportsFeature() {
  const {} = useReports();

  return (
    <>
      <Header
        title="Reports"
        subtitle="Generate, schedule, and download your reports."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Reports' }]}
        actions={
          <>
            <button className="btn btn-outline btn-sm">Schedule</button>
            <button className="btn btn-primary btn-sm">+ Generate Report</button>
          </>
        }
      />

      {/* Summary row */}
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: 'Total Reports',    value: '147' },
          { label: 'Generated Today',  value: '6'   },
          { label: 'Scheduled',        value: '12'  },
          { label: 'Storage Used',     value: '4.2 GB' },
        ].map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} />
        ))}
      </div>

      {/* Alerts */}
      <div className="alert alert-info" style={{ marginBottom: 20 }}>
        <span>ℹ</span>
        <span>Report RPT-005 is currently being generated. This may take a few minutes.</span>
      </div>

      {/* Reports table */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">All Reports</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-ghost btn-sm">Filter</button>
            <button className="btn btn-outline btn-sm">Sort</button>
          </div>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Report Name</th>
                <th>Type</th>
                <th>Size</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>{r.id}</td>
                  <td style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>{r.name}</td>
                  <td><Chip variant={typeChip[r.type] ?? 'default'}>{r.type}</Chip></td>
                  <td>{r.size}</td>
                  <td>{r.date}</td>
                  <td><Chip variant={statusChip[r.status]}>{r.status}</Chip></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm" disabled={r.status !== 'ready'}>↓ Download</button>
                      <button className="btn btn-ghost btn-sm">⋯</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
