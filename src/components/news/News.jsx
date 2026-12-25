import PageMeta from '../PageMeta.jsx';
import Intro from '../home/Intro.jsx';
import { Items } from './Articles.jsx';

export default function News() {
  return (
    <main>
      <PageMeta
        title="News and Events - mollyrose.ie"
        description="News and events regarding Childhood Cancer"
      />
      <Intro />
      <section className="container narrow">
        <h2 className="page-title">News &amp; Events</h2>
        <Items />
      </section>
    </main>
  );
}
