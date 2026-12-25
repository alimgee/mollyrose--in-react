import { useNews } from '../../hooks/useNews.js';

export function FirstArticle() {
  const { articles } = useNews();
  const first = articles[0];
  if (!first) return null;

  return (
    <>
      <h3 className="news-header">{first.name}</h3>
      <p className="card-text">{first.content}</p>
    </>
  );
}
