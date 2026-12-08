import React, { useState, useEffect } from 'react';
import PublicPage from '../components/PublicPage';
import { fetchContent } from '../apiConfig';
import './Sermons.css';

function formatDate(date) {
  if (!date) return '';
  const d = new Date(date + 'T00:00:00');
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function getYouTubeEmbedUrl(youtubeId) {
  if (!youtubeId) return null;
  return `https://www.youtube.com/embed/${youtubeId}`;
}

const Sermons = () => {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchContent('sermons')
      .then(data => setSermons(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const playerRef = selected ? getYouTubeEmbedUrl(selected.youtubeId) : null;

  return (
    <PublicPage
      label="Sermons"
      eyebrow="Messages"
      title="Sermon Archive"
      description="Watch and listen to recent messages from our pulpit."
    >
      {/* Featured player */}
      <div className="sermons-page-player">
        {selected ? (
          <div className="sermons-page-player-inner">
            {playerRef ? (
              <div className="sermons-page-player-video">
                <iframe
                  src={`${playerRef}?autoplay=1&rel=0`}
                  title={selected.title}
                  className="sermons-page-player-iframe"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="sermons-page-player-placeholder">
                <p className="sermons-page-player-placeholder-title">{selected.title}</p>
                <p className="sermons-page-player-placeholder-desc">
                  Video not available online yet — check back soon.
                </p>
              </div>
            )}
            <div className="sermons-page-player-info">
              <h2 className="sermons-page-player-title">{selected.title}</h2>
              <p className="sermons-page-player-meta">
                {selected.preacher || selected.pastor} | {formatDate(selected.date || selected.sermonDate)}
                {selected.duration ? ` | ${selected.duration}` : ''}
              </p>
              {selected.description && (
                <p className="sermons-page-player-desc">{selected.description}</p>
              )}
            </div>
          </div>
        ) : (
          <div className="sermons-page-player-empty">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none"
              stroke="rgba(50,205,50,0.6)" strokeWidth="2">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            <p className="sermons-page-player-empty-text">
              Select a sermon below to start watching
            </p>
          </div>
        )}
      </div>

      {/* Sermon list */}
      {loading ? (
        <div className="sermons-page-loading">
          <div className="sermons-page-spinner" />
        </div>
      ) : (
        <div className="sermons-page-list">
          {sermons.map(sermon => (
            <div
              key={sermon.id}
              className={`sermons-page-row ${selected?.id === sermon.id ? 'sermons-page-row--active' : ''}`}
              onClick={() => setSelected(sermon)}
            >
              <div className="sermons-page-row-info">
                <h3 className="sermons-page-row-title">{sermon.title}</h3>
                <p className="sermons-page-row-meta">
                  <span className="sermons-page-row-pastor">
                    {sermon.preacher || sermon.pastor}
                  </span>
                  <span className="sermons-page-row-date">
                    {formatDate(sermon.date || sermon.sermonDate)}
                  </span>
                  {sermon.duration && <span>{sermon.duration}</span>}
                </p>
                {sermon.description && (
                  <p className="sermons-page-row-desc">{sermon.description}</p>
                )}
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); setSelected(sermon); }}
                className={`sermons-page-row-btn ${selected?.id === sermon.id ? 'sermons-page-row-btn--active' : ''}`}
              >
                {selected?.id === sermon.id ? 'Now Playing' : 'Watch Now'}
              </button>
            </div>
          ))}
          {sermons.length === 0 && (
            <p className="sermons-page-empty">No sermons published yet. Check back soon!</p>
          )}
        </div>
      )}
    </PublicPage>
  );
};

export default Sermons;
