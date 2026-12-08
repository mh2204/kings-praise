import React, { useState, useEffect } from 'react';
import PublicPage from '../components/PublicPage';
import { fetchContent, getImageUrl } from '../apiConfig';
import './Gallery.css';

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContent('gallery')
      .then(data => setPhotos(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const categories = [...new Set(photos.map(p => p.category).filter(Boolean))];
  const filteredPhotos = activeCategory
    ? photos.filter(p => p.category === activeCategory)
    : photos;

  return (
    <PublicPage
      label="Gallery"
      eyebrow="Our Moments"
      title="Church Gallery"
      description="Capturing precious moments of worship, fellowship, and growth in our community."
    >
      {categories.length > 0 && (
        <div className="gallery-filters">
          <button
            onClick={() => setActiveCategory(null)}
            className={`gallery-filter-btn ${activeCategory === null ? 'gallery-filter-btn--active' : ''}`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`gallery-filter-btn ${activeCategory === cat ? 'gallery-filter-btn--active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="gallery-loading">
          <div className="gallery-spinner" />
        </div>
      ) : (
        <div className="gallery-grid">
          {filteredPhotos.map(photo => (
            <div
              key={photo.id}
              className="gallery-card"
              onClick={() => setSelectedPhoto(photo)}
            >
              <img
                src={getImageUrl(photo.imageUrl)}
                alt={photo.title}
                className="gallery-card-img"
              />
              <div className="gallery-card-overlay">
                <h3 className="gallery-card-title">{photo.title}</h3>
                {photo.description && (
                  <p className="gallery-card-desc">{photo.description}</p>
                )}
                {photo.category && (
                  <span className="gallery-card-category">{photo.category}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {selectedPhoto && (
        <div className="gallery-lightbox" onClick={() => setSelectedPhoto(null)}>
          <img
            src={getImageUrl(selectedPhoto.imageUrl)}
            alt="Full size"
            className="gallery-lightbox-img"
            onClick={e => e.stopPropagation()}
          />
          <button
            className="gallery-lightbox-close"
            onClick={() => setSelectedPhoto(null)}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </PublicPage>
  );
};

export default Gallery;
