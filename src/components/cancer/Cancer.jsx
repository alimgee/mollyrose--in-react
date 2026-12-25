import PageMeta from '../PageMeta.jsx';
import Intro from '../home/Intro.jsx';
import Signs from './Signs.jsx';
import Types from './Types.jsx';

export default function Cancer() {
  return (
    <main>
      <PageMeta
        title="Childhood Cancer -mollyrose.ie"
        description="Childhood Cancer signs and symptoms and Neuroblastoma"
      />
      <Intro />
      <Signs />
      <Types />
    </main>
  );
}
