import PageMeta from './PageMeta.jsx';
import Intro from './home/Intro.jsx';

export default function Notfound() {
  return (
    <main>
      <PageMeta title="Page not found - mollyrose.ie" />
      <Intro />
      <section className="container">
        <h1 className="page-title">404 - Page not found</h1>
        <p>Opps!! Sorry. The page you are looking for no longer exists</p>
      </section>
    </main>
  );
}
