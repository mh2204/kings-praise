import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { fetchContent } from '../apiConfig';
import './SermonsSection.css';

function formatDate(date) {
  if (!date) return '';
  const d = new Date(date + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?/]+)/);
  if (match) return `https://www.youtube.com/embed/${match[1]}`;
  return null;
}

const SermonsSection = () => {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchContent('sermons')
      .then(data => setSermons(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selected]);

  const embedUrl = selected ? getYouTubeEmbedUrl(selected.youtubeId ? `https://youtube.com/watch?v=${selected.youtubeId}` : selected.videoUrl) : null;

  return (
    <section id="sermons" className="sermons-section section section--alt">
      <div className="container">
        <div className="text-center">
          <span className="section-eyebrow">Messages</span>
          <h2 className="section-title">Recent Sermons</h2>
        </div>

        <div className="sermons-list">
          {!loading && sermons.length > 0 ? (
            sermons.slice(0, 3).map(sermon => (
              <div key={sermon.id} className="sermon-row">
                <div className="sermon-row-info">
                  <h3 className="sermon-row-title">{sermon.title}</h3>
                  <p className="sermon-row-meta">
                    {sermon.preacher || sermon.pastor} | {formatDate(sermon.date || sermon.sermonDate)}
                  </p>
                  <p className="sermon-row-desc">{sermon.description}</p>
                </div>
                <button onClick={() => setSelected(sermon)} className="sermon-row-btn">
                  Watch Now &rarr;
                </button>
              </div>
            ))
          ) : !loading ? (
            <p className="sermons-empty">Sermons will be posted here soon.</p>
          ) : null}
        </div>

        <div className="text-center">
          <Link to="/sermons" className="sermons-view-all">
            View All Sermons &rarr;
          </Link>
        </div>
      </div>

      {/* Modal player */}
      {selected && createPortal(
        <div className="sermon-modal-overlay" onClick={() => setSelected(null)}>
          <div className="sermon-modal" onClick={e => e.stopPropagation()}>
            <div className="sermon-modal-video">
              {embedUrl ? (
                <iframe
                  src={`${embedUrl}?autoplay=1&rel=0`}
                  title={selected.title}
                  className="sermon-modal-iframe"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="sermon-modal-placeholder">
                  <p className="sermon-modal-placeholder-title">{selected.title}</p>
                  <p className="sermon-modal-placeholder-desc">
                    This sermon's video isn't available online yet — check back soon.
                  </p>
                </div>
              )}
            </div>
            <div className="sermon-modal-footer">
              <div>
                <h3 className="sermon-modal-title">{selected.title}</h3>
                <p className="sermon-modal-meta">
                  {selected.preacher || selected.pastor} | {formatDate(selected.date || selected.sermonDate)}
                  {selected.duration ? ` | ${selected.duration}` : ''}
                </p>
              </div>
              <button onClick={() => setSelected(null)} className="sermon-modal-close" aria-label="Close player">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};

export default SermonsSection;
