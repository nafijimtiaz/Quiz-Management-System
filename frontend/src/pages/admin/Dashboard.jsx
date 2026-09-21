import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Overview from './Overview';
import Users from './Users';
import AdminQuizzes from './Quizzes';

const tabs = [
    { key: 'overview', label: '📊 Overview' },
    { key: 'users',    label: '👥 Users' },
    { key: 'quizzes',  label: '📚 Quiz Bank' },
];

export default function Dashboard() {
    const { user, logout } = useAuth();
    const [tab, setTab] = useState('overview');

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
            {/* Sidebar */}
            <div style={{ width: 220, background: 'var(--bg2)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', padding: '24px 0', position: 'sticky', top: 0, height: '100vh' }}>
                <div style={{ padding: '0 20px 24px', fontFamily: 'var(--font-head)', fontSize: 20, fontWeight: 800 }}>
                    Quiz<span style={{ color: 'var(--accent)' }}>.</span>io
                </div>
                <nav style={{ flex: 1 }}>
                    {tabs.map(t => (
                        <button key={t.key} onClick={() => setTab(t.key)}
                            style={{
                                width: '100%', textAlign: 'left', padding: '10px 20px',
                                background: tab === t.key ? 'rgba(245,166,35,0.1)' : 'transparent',
                                color: tab === t.key ? 'var(--accent)' : 'var(--muted)',
                                border: 'none', fontSize: 14, cursor: 'pointer',
                                borderLeft: tab === t.key ? '3px solid var(--accent)' : '3px solid transparent'
                            }}>
                            {t.label}
                        </button>
                    ))}
                </nav>
                <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{user.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--accent)', fontFamily: 'var(--font-mono)', marginBottom: 12, textTransform: 'uppercase' }}>{user.role}</div>
                    <button className="btn btn-ghost btn-sm" style={{ width: '100%', justifyContent: 'center' }}
                        onClick={() => { if (window.confirm('Logout?')) logout(); }}>
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, padding: '32px 28px', overflowY: 'auto' }}>
                {tab === 'overview' && <Overview />}
                {tab === 'users'    && <Users />}
                {tab === 'quizzes'  && <AdminQuizzes />}
            </div>
        </div>
    );
}