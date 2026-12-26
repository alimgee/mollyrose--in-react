import { Link } from 'react-router-dom';
import mollyIntro from '../../assets/img/molly-intro.jpg';

export default function Intro() {
  return (
    <section className="hero">
      <div className="hero-photo">
        <div className="container">
        <img className="hero-img" src={mollyIntro} alt="Molly Rose" />
        </div>
      </div>
      <div className="container hero-inner">
        <div className="hero-text">
          <h1>
            Molly <span className="hero-rose">Rose</span>
          </h1>
          <p className="lead">Driving Awareness of Childhood Cancer</p>
          <p className="hero-sub">
            Lets talk about Childhood Cancer — Molly's story, clear information
            about signs and types, and the many ways you can help.
          </p>
          <div className="hero-actions">
            <Link title="Read about Mollys Story" className="btn btn-hero" to="/story/">
              Read Molly's Story
            </Link>
            <Link title="Latest News and Events" className="btn btn-hero-outline" to="/news/">
              Latest News &amp; Events
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
