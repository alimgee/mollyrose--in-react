import { Link } from 'react-router-dom';
import crumlin from '../../assets/img/crumlin2.png';
import events from '../../assets/img/events.png';
import balloons from '../../assets/img/cancer-module.png';
import { FirstArticle } from '../news/FirstArticle.jsx';

export default function CardSection() {
  return (
    <section className="container">
      <div className="card-grid">
        <article className="card">
          <h2>Tell me more</h2>
          <img alt="balloons floating into the sky" src={balloons} className="card-img" />
          <h3 className="news-header">Childhood Cancer causes, signs and symptoms</h3>
          <p className="card-text">
            There are many types of diseases that are classed Childhood Cancer. The
            causes are manifold and in some cases largley unknown. However be assured
            that Childhood Cancer is very rare.
          </p>
          <Link
            title="Find out more information about Childhood Cancer"
            className="btn"
            to="/childhoodcancer/"
          >
            Childhood Cancer
          </Link>
        </article>

        <article className="card">
          <h2>How Can I Help?</h2>
          <img alt="Crumlin Childrens Hospital" src={crumlin} className="card-img" />
          <h3 className="news-header">Donating blood and helping out charitys</h3>
          <p className="card-text">
            There are many organisations and charitys that provide much needed support.
            From assisting the children themselves to supporting families affected by a
            childhood cancer diagnosis
          </p>
          <Link title="Find out the many ways to help" className="btn" to="/helpout/">
            Helping Out
          </Link>
        </article>

      </div>

      <article className="card home-news">
        <h2>News &amp; Events</h2>
          <img alt="Colourful chalk pieces" src={events} className="card-img" />
          <FirstArticle />
          <Link
            title="Find out the latest news on Childhood Cancer"
            className="btn"
            to="/news/"
          >
            Browse News
        </Link>
      </article>
    </section>
  );
}
