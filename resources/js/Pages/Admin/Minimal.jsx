export default function AdminMinimal() {
    return (
        <div style={{ padding: '20px', color: 'black', background: 'white', minHeight: '100vh' }}>
            <h1>MINIMAL ADMIN PAGE</h1>
            <p>This page bypasses AdminLayout completely.</p>
            <p>If you can see this, the issue is with AdminLayout.</p>
            <p>If you still see white screen, the issue is deeper.</p>
            <p>Time: {new Date().toLocaleString()}</p>
            <div style={{ marginTop: '20px' }}>
                <a href="/admin/dashboard" style={{ color: 'blue' }}>Back to Dashboard</a>
            </div>
        </div>
    );
}
