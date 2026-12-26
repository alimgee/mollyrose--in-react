import { Organisations } from './data.js';
import {
  aoibheannsPinkTie,
  barretstown,
  childhoodCancerFoundation,
  irishBloodTransfusionService,
  cmrfCrumlin,
} from './logos.js';

const logos = {
  'Aoibheanns Pink Tie': aoibheannsPinkTie,
  'Barretstown Children’s Charity': barretstown,
  'Childhood Cancer Foundation': childhoodCancerFoundation,
  'Irish Blood Transfusion Service': irishBloodTransfusionService,
  'CMRF Crumlin': cmrfCrumlin,
};

export function Items() {
  return (
    <div className="org-list">
      {Organisations.map((data) => (
        <article className="card org-card" key={data.name}>
          <a href={data.link} target="_blank" rel="noopener noreferrer">
            <h3 className="news-header">{data.name}</h3>
            <div className="org-body">
              <span className="org-logo-tile">
                <img
                  className="org-logo"
                  src={logos[data.name]}
                  alt={`${data.name} logo`}
                  loading="lazy"
                />
              </span>
              <p className="card-text">{data.content}</p>
            </div>
          </a>
        </article>
      ))}
    </div>
  );
}
