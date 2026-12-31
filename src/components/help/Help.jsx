import PageMeta from '../PageMeta.jsx';
import Intro from '../home/Intro.jsx';
import { Items } from './Organisations.jsx';

export default function Help() {
  return (
    <main>
      <PageMeta
        title="Helping Out | Childhood Cancer Support in Ireland | Molly Rose"
        description="Helping families affected by childhood cancer in Ireland: blood donation, funding and support organisations."
      />
      <Intro />
      <section className="container">
        <h2 className="page-title">How you Can Help</h2>
        <p>
          <span className="first-character">T</span>here are many charities and
          organistions that we have encountered during our time in treatment and the
          subsequent aftermath of loss. Some are very close to our hearts.
        </p>
        <Items />
      </section>
    </main>
  );
}
