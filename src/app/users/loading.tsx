export default function LoadingUsers() {
    return (
        <div style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 9999
        }}>
            <div className="loader"></div>
            <p style={{ textAlign: 'center', marginTop: '10px' }}>
                Carregando usuários...
            </p>
        </div>
    )
}
