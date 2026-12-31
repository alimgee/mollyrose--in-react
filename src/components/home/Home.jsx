import PageMeta from '../PageMeta.jsx';
import Intro from './Intro.jsx';
import Quote from './Quote.jsx';
import NoticeSection from './Notice.jsx';
import CardSection from './Cards.jsx';

export default function Home() {
  return (
    <main>
      <PageMeta
        title="Molly Rose | Childhood Cancer Awareness in Ireland"
        description="Driving awareness of childhood cancer in Ireland and telling Molly Rose's story."
      />
      <Intro />
      <Quote />
      <NoticeSection />
      <CardSection />
    </main>
  );
}
