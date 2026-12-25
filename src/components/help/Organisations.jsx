import { Organisations } from './data.js';

export function Items() {
  return (
    <div className="org-list">
      {Organisations.map((data) => (
        <article className="card org-card" key={data.name}>
          <a href={data.link} target="_blank" rel="noopener noreferrer">
            <h3 className="news-header">{data.name}</h3>
            <div className="org-body">
              <img className="org-logo" src={data.logo} alt="" loading="lazy" />
              <p className="card-text">{data.content}</p>
            </div>
          </a>
        </article>
      ))}
    </div>
  );
}
