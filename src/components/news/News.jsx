import PageMeta from '../PageMeta.jsx';
import Intro from '../home/Intro.jsx';
import { Items } from './Articles.jsx';

export default function News() {
  return (
    <main>
      <PageMeta
        title="Childhood Cancer News and Events in Ireland | Molly Rose"
        description="News and events about childhood cancer in Ireland."
      />
      <Intro />
      <section className="container">
        <h2 className="page-title">News &amp; Events</h2>
        <Items />
      </section>
    </main>
  );
}
