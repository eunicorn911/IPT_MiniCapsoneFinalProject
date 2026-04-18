import AdminLayout from '../../../Layouts/AdminLayout';

export default function AdminReportsTest() {
    return (
        <AdminLayout title="Reports Test">
            <div style={{ padding: 20, background: 'rgba(255,255,255,0.05)', borderRadius: 8 }}>
                <h2 style={{ color: '#f5f0e8', marginBottom: 16 }}>Reports Debug Test</h2>
                <p style={{ color: '#9aaa90' }}>If you can see this, the basic layout works.</p>
                <div style={{ marginTop: 20, padding: 16, background: 'rgba(74,124,74,0.2)', borderRadius: 8 }}>
                    <p style={{ color: '#8fbc8f' }}>Test data loaded successfully!</p>
                </div>
            </div>
        </AdminLayout>
    );
}
