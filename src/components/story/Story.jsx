import PageMeta from '../PageMeta.jsx';
import Intro from '../home/Intro.jsx';
import Detail from './StoryDetail.jsx';

export default function Story() {
  return (
    <main>
      <PageMeta
        title="Molly's Story | Molly Rose"
        description="Molly Rose's story of her battle with childhood cancer."
      />
      <Intro />
      <div className="container">
        <h2 className="page-title">Mollys Story</h2>
      </div>
      <Detail />
    </main>
  );
}
