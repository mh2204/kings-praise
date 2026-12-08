import React, { useState, useEffect } from 'react';
import { apiGet, apiPost, apiDelete, apiUpload, getImageUrl } from '../../apiConfig';

const GalleryManager = () => {
    const [photos, setPhotos] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [file, setFile] = useState(null);

    const fetchPhotos = async () => {
        const data = await apiGet('gallery');
        setPhotos(data);
    };

    useEffect(() => { fetchPhotos(); }, []);

    const handleUpload = async (e) => {
        e.preventDefault();
        try {
            const { filePath } = await apiUpload(file);
            await apiPost('gallery', {
                title,
                description,
                imageUrl: filePath,
                date: new Date().toISOString()
            });
            setTitle('');
            setDescription('');
            setFile(null);
            fetchPhotos();
        } catch (err) {
            console.error('Upload failed:', err);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this photo?')) return;
        await apiDelete(`gallery/${id}`);
        fetchPhotos();
    };

    return (
        <div className="manager-container">
            <h3>Gallery Manager</h3>

            <div className="add-form">
                <h4>Add New Photo</h4>
                <form onSubmit={handleUpload}>
                    <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
                    <input type="text" placeholder="Caption" value={description} onChange={e => setDescription(e.target.value)} />
                    <input type="file" onChange={e => setFile(e.target.files[0])} required />
                    <button type="submit" className="btn btn-primary">Upload Photo</button>
                </form>
            </div>

            <div className="manager-list">
                {photos.map(p => (
                    <div key={p.id} className="manager-item">
                        <img src={getImageUrl(p.imageUrl)} alt={p.title} className="thumb" />
                        <span>{p.title}</span>
                        <button onClick={() => handleDelete(p.id)} className="btn btn-danger btn-sm">Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default GalleryManager;
