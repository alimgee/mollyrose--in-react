import { useState } from 'react';
import { useNews } from '../../hooks/useNews.js';

function ArticleCard({ data }) {
  return (
    <article className="card news-card">
      <h3 className="news-header">
        <a
          href={data.link}
          target="_blank"
          rel="noopener noreferrer"
          title="Go to news article"
        >
          {data.name}
        </a>
      </h3>
      <p className="news-content">{data.content}</p>
      <p className="news-meta">
        <span>(source: {data.provider})</span>
        <span>{data.date}</span>
      </p>
    </article>
  );
}

export function Items() {
  const { articles, archived } = useNews();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <div className="news-list">
        {articles.map((data, index) => (
          <ArticleCard key={`${data.link}-${index}`} data={data} />
        ))}
      </div>

      {archived.length > 0 && (
        <>
          <button
            type="button"
            className="btn archive-toggle"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            View Archived Articles <span aria-hidden="true">{isOpen ? '↑' : '→'}</span>
          </button>
          {isOpen && (
            <div className="news-list">
              {archived.map((data, index) => (
                <ArticleCard key={`${data.link}-${index}`} data={data} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
