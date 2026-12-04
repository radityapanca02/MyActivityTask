import api from '../api/axios';
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';

export default function DashboardPage() {
    const [learning, setLearning] = useState([]);
    const [edit, setEdit] = useState({ id: '', content: '', learned_at: '' });
    const [content, setContent] = useState('');

    useEffect(() => {
        document.title = 'Dashboard Page';
        fetchLearning();
    }, []);

    const fetchLearning = async () => {
        try {
            const response = await api.get('/api/logs');
            const list = Array.isArray(response.data.data) ? response.data.data : (response.data.data || []);

            setLearning(list);
            // console.log(list)
        } catch (e) {
            console.error('failed fetch: ', e);
        }
    }

    function formatDate(dateString) {
        if (!dateString) return "";

        const [year, month, day] = dateString.split("-").map(Number);
        const date = new Date(year, month - 1, day);

        const dayName = new Intl.DateTimeFormat("id-ID", { weekday: "long" }).format(date);
        const dateMY = new Intl.DateTimeFormat("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(date);

        return `${dayName} - ${dateMY}`;
    }

    const openModal = (item) => {
        setEdit({
            id: item.id,
            content: item.content,
            learned_at: item.learned_at
        });
    };

    const handleEdit = async (e) => {
        e.preventDefault();

        try {
            await api.put(`/api/logs/${edit.id}`, {
                content: edit.content,
                learned_at: edit.learned_at
            });

            fetchLearning();
            document.getElementById('closeEditModal').click();
        } catch (e) {
            console.error('failed update: ', e);
        }
    }

    const handleDelete = async (id) => {
        try {
            await api.delete(`/api/logs/${id}`);

            fetchLearning();
        } catch (e) {
            console.error('failed fetch: ', e);
        }
    }

    const groupLearn = learning.reduce((acc, item) => {
        const dateKey = item.learned_at;
        if (!acc[dateKey]) acc[dateKey] = [];
        acc[dateKey].push(item);
        return acc;
    }, {});

    const handleCreate = async (e) => {
        e.preventDefault();

        try {
            await api.post('/api/logs', {
                content: content,
                learned_at: learned
            });

            fetchLearning();
        } catch (e) {
            console.error('failed create: ', e);
        }
    }

    const dateNow = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "");
        const day = String(now.getDay() + 1).padStart(2, "0");

        return `${year}-${month}-${day}`
    }

    const [learned, setLearned] = useState(dateNow);

    return (
        <>
            <div className="bg-light">
                <Navbar />
                <main className="container py-4" style={{ maxWidth: '760px' }}>
                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-3">Catat Progress Hari Ini</h5>
                            <form onSubmit={handleCreate}>
                                <div className="row g-2">
                                    <div className="col-md-8">
                                        <input value={content} onChange={(e) => setContent(e.target.value)} type="text" className="form-control" placeholder="Apa yang kamu pelajari hari ini?" required />
                                    </div>
                                    <div className="col-md-4">
                                        <input value={learned} onChange={(e) => setLearned(e.target.value)} type="date" className="form-control" />
                                    </div>
                                </div>
                                <div className="mt-3 text-end">
                                    <button type="submit" className="btn btn-primary px-4">Simpan Progress</button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {Object.entries(groupLearn).map(([date, items]) => (
                        <div className="mb-4" key={date}>
                            <h6 className="text-uppercase text-muted fw-bold small mb-2">{formatDate(date)}</h6>
                            <div className="list-group shadow-sm">
                                {items.map((learnings) => (
                                    <div className="list-group-item d-flex justify-content-between align-items-center py-3" key={learnings.id}>
                                        <span>&gt; {learnings.content}</span>
                                        <div className="btn-group btn-group-sm">
                                            <button onClick={() => openModal(learnings)} type="button" className="btn btn-outline-secondary" data-bs-toggle="modal" data-bs-target="#editModal">Edit</button>
                                            <button onClick={() => handleDelete(learnings.id)} type="button" className="btn btn-outline-danger">Delete</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </main>

                <div className="modal fade" id="editModal" tabIndex="-1" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title fw-bold">Edit Progress</h5>
                                <button type="button" id='closeEditModal' className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <form onSubmit={handleEdit}>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">Materi yang dipelajari</label>
                                        <input value={edit.content} onChange={(e) => setEdit({ ...edit, content: e.target.value })} type="text" className="form-control" required />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Tanggal</label>
                                        <input value={edit.learned_at} onChange={() => setEdit({ ...edit, learned_at: e.target.value })} type="date" className="form-control" required />
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-light" data-bs-dismiss="modal">Batal</button>
                                    <button type="submit" className="btn btn-primary">Simpan Perubahan</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}