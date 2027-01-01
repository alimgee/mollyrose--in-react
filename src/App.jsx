import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Menu from './components/Menu.jsx';
import Footer from './components/Footer.jsx';
import BackToTop from './components/BackToTop.jsx';
import Home from './components/home/Home.jsx';
import Story from './components/story/Story.jsx';
import News from './components/news/News.jsx';
import Cancer from './components/cancer/Cancer.jsx';
import Help from './components/help/Help.jsx';
import About from './components/about/About.jsx';
import Stories from './components/stories/Stories.jsx';
import Privacy from './components/privacy/Privacy.jsx';
import Notfound from './components/Notfound.jsx';
import { trackPageView } from './analytics.js';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    trackPageView(pathname);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/story/" element={<Story />} />
        <Route path="/news/" element={<News />} />
        <Route path="/childhoodcancer/" element={<Cancer />} />
        <Route path="/helpout/" element={<Help />} />
        <Route path="/stories/" element={<Stories />} />
        <Route path="/privacy/" element={<Privacy />} />
        <Route path="/about/" element={<About />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
      <Footer />
      <BackToTop />
    </>
  );
}
