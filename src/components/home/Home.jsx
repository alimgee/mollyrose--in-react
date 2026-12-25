import PageMeta from '../PageMeta.jsx';
import Intro from './Intro.jsx';
import Quote from './Quote.jsx';
import NoticeSection from './Notice.jsx';
import CardSection from './Cards.jsx';

export default function Home() {
  return (
    <main>
      <PageMeta
        title="Home - mollyrose.ie"
        description="Driving awareness of Childhood Cancer and Telling Molly Roses story"
      />
      <Intro />
      <Quote />
      <NoticeSection />
      <CardSection />
    </main>
  );
}
