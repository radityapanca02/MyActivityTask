import { useEffect, useState } from "react";
import api from '../api/axios';
import { useNavigate, Link } from "react-router-dom";

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post('/api/login', {
                email: email,
                password: password
            });

            const data = response.data.data || [];

            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data));

            navigate('/dashboard');
        } catch (e) {
            console.error('failed login: ', e);
        }
    }

    function checkToken() {
        const token = localStorage.getItem('token');
        if (token) navigate('/dashboard');
    }

    useEffect(() => {
        document.title = 'Login Page';
        checkToken();
    }, []);

    return (
        <>
            <div className="bg-light d-flex align-items-center min-vh-100">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-5 col-lg-4">
                            <div className="card shadow-sm border-0">
                                <div className="card-body p-4">
                                    <div className="text-center mb-4">
                                        <h4 className="fw-bold mb-1">Selamat Datang</h4>
                                        <p className="text-muted small mb-0">Masuk untuk mencatat progres belajarmu</p>
                                    </div>

                                    <form onSubmit={handleLogin}>
                                        <div className="mb-3">
                                            <label htmlFor="email" className="form-label">Email</label>
                                            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="form-control" id="email" placeholder="budi@example.com" required />
                                        </div>
                                        <div className="mb-4">
                                            <label htmlFor="password" className="form-label">Password</label>
                                            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="form-control" id="password" placeholder="••••••••" required />
                                        </div>
                                        <button type="submit" className="btn btn-primary w-100">Login</button>
                                    </form>

                                    <div className="text-center mt-3">
                                        <span className="text-muted small">Belum punya akun? </span>
                                        <Link to='/register' className="small text-decoration-none fw-semibold">Register</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}