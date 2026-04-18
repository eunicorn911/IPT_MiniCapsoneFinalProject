export default function AdminTest() {
    return (
        <div style={{ padding: '20px', color: 'black', background: 'white' }}>
            <h1>ADMIN TEST PAGE</h1>
            <p>This is a simple test page without AdminLayout.</p>
            <p>If you can see this, the routing works.</p>
            <p>Time: {new Date().toLocaleString()}</p>
        </div>
    );
}
