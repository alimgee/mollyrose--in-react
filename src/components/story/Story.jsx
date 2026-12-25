import PageMeta from '../PageMeta.jsx';
import Intro from '../home/Intro.jsx';
import Detail from './StoryDetail.jsx';

export default function Story() {
  return (
    <main>
      <PageMeta
        title="Mollys Story - mollyrose.ie"
        description="Molly Roses story of her battle with Childhood Cancer"
      />
      <Intro />
      <div className="container">
        <h2 className="page-title">Mollys Story</h2>
      </div>
      <Detail />
    </main>
  );
}
