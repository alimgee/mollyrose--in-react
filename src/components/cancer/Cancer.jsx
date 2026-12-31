import PageMeta from '../PageMeta.jsx';
import Intro from '../home/Intro.jsx';
import Signs from './Signs.jsx';
import Types from './Types.jsx';

export default function Cancer() {
  return (
    <main>
      <PageMeta
        title="Childhood Cancer Signs and Symptoms | Molly Rose"
        description="Childhood cancer signs and symptoms, including neuroblastoma."
      />
      <Intro />
      <Signs />
      <Types />
    </main>
  );
}
