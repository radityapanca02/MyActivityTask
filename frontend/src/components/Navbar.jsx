import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useEffect, useState } from 'react';

export default function Navbar() {
    const [name, setName] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchUser();
    }, []);

    const fetchUser = async () => {
        try {
            const response = await api.get('/api/user');
            const data = response.data.data || null;

            setName(data.name);
            // console.log(data)
        } catch (e) {
            console.error('failed fetch: ', e);
        }
    }

    const handleLogout = async () => {   
        try {
            await api.post('/api/logout');

            localStorage.clear();
            navigate('/login');
        } catch (e) {
            console.error('failed logout: ', e);
        }
    }

    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-white bg-white border-bottom sticky-top">
                <div className="container">
                    <a className="navbar-brand fw-bold" href="dashboard.html">Learning Progress</a>
                    <div className="d-flex align-items-center gap-3">
                        <span className="text-muted small">Halo, <strong>{name}</strong></span>
                        <button onClick={handleLogout} className="btn btn-outline-danger btn-sm">Logout</button>
                    </div>
                </div>
            </nav>
        </>
    )
}