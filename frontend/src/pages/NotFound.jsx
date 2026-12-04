import { Link } from "react-router-dom"

export default function NotFound() {
    return (
        <>
            <div className="bg-light d-flex align-items-center min-vh-100">
                <div class="container text-center">
                    <h1 class="display-1 fw-bold text-muted">404</h1>
                    <h4 class="fw-bold mb-2">Page Not Found</h4>
                    <p class="text-muted mb-4">Halaman yang kamu cari tidak ditemukan.</p>
                    <Link to='/login' class="btn btn-primary">Back to Home</Link>
                </div>
            </div>
        </>
    )
}