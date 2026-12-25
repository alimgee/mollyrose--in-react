import { Link } from 'react-router-dom';
import mollyIntro from '../../assets/img/molly-intro.jpg';

export default function Intro() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1>Molly Rose</h1>
          <p className="lead">Driving Awareness of Childhood Cancer</p>
          <Link title="Read about Mollys Story" className="btn btn-light" to="/story/">
            Mollys Story
          </Link>
        </div>
        <img className="hero-img" src={mollyIntro} alt="Molly Rose" />
      </div>
    </section>
  );
}
