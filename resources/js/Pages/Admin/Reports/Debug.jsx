export default function AdminReportsDebug() {
    return (
        <div style={{ padding: '20px', color: 'black', background: 'white', minHeight: '100vh' }}>
            <h1>DEBUG TEST PAGE</h1>
            <p>If you can see this, the route is working.</p>
            <div style={{ marginTop: '20px', padding: '16px', background: 'lightgray', borderRadius: '8px' }}>
                <p>Reports page loaded!</p>
                <p>Time: {new Date().toLocaleString()}</p>
            </div>
        </div>
    );
}
