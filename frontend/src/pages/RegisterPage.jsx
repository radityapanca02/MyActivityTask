import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from '../api/axios';

export default function RegisterPage() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [password_confirm, setPasswordConfirm] = useState('');

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            await api.post('/api/register', {
                name: name,
                email: email,
                password: password,
                password_confirmation: password_confirm
            });

            navigate('/login');

        } catch (e) {
            console.error('failed register: ', e);
        }
    }

    return (
        <>
            <div className="bg-light d-flex align-items-center min-vh-100">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-5 col-lg-4">
                            <div className="card shadow-sm border-0">
                                <div className="card-body p-4">
                                    <div className="text-center mb-4">
                                        <h4 className="fw-bold mb-1">Buat Akun Baru</h4>
                                        <p className="text-muted small mb-0">Mulai catat apa yang kamu pelajari setiap hari</p>
                                    </div>

                                    <form onClick={handleRegister}>
                                        <div className="mb-3">
                                            <label htmlFor="name" className="form-label">Nama Lengkap</label>
                                            <input value={name} onChange={(e) => setName(e.target.value)} type="text" className="form-control" id="name" placeholder="Budi Santoso" required />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="email" className="form-label">Email</label>
                                            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="form-control" id="email" placeholder="budi@example.com" required />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="password" className="form-label">Password</label>
                                            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="form-control" id="password" placeholder="Minimal 8 karakter" required />
                                        </div>
                                        <div className="mb-4">
                                            <label htmlFor="password_confirmation" className="form-label">Konfirmasi Password</label>
                                            <input value={password_confirm} onChange={(e) => setPasswordConfirm(e.target.value)} type="password" className="form-control" id="password_confirmation" placeholder="Ulangi password" required />
                                        </div>
                                        <button type="submit" className="btn btn-primary w-100">Register</button>
                                    </form>

                                    <div className="text-center mt-3">
                                        <span className="text-muted small">Sudah punya akun? </span>
                                        <Link to='/login' className="small text-decoration-none fw-semibold">Login</Link>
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