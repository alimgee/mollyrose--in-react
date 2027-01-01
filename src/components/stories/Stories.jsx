import { useEffect, useState } from 'react';
import { STORIES_JSON_URL } from '../../config.js';
import { Link } from 'react-router-dom';
import PageMeta from '../PageMeta.jsx';

function useStories() {
  const [stories, setStories] = useState([]);
  useEffect(() => {
    let cancelled = false;
    fetch(`${STORIES_JSON_URL}?t=${Date.now()}`, { cache: 'no-cache' })
      .then((r) => {
        if (!r.ok) throw new Error(`Stories fetch failed: ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (!cancelled && data && Array.isArray(data.stories)) {
          setStories(
            data.stories.filter(
              (s) => s && s.status === 'approved' && typeof s.story === 'string',
            ),
          );
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return stories;
}

export default function Stories() {
  const stories = useStories();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      });
      if (!response.ok) throw new Error('Submission failed');
      setSent(true);
      form.reset();
    } catch {
      setError(true);
    }
  }

  return (
    <main>
      <PageMeta
        title="Stories | Families Touched by Childhood Cancer | Molly Rose"
        description="Stories from families in Ireland touched by childhood cancer."
      />
      <section className="container">
        <h1>Stories</h1>
        <p className="lead">
          Every family touched by childhood cancer has a story. This is a
          place to share yours — in your own words, at your own pace.
        </p>
        <p>
          Stories sent through the form below are read before anything
          appears here. Nothing is published automatically, your email
          address is never shown, and you can ask for your story to be
          taken down at any time.
        </p>

        {stories.length > 0 ? (
          <div className="news-list">
            {stories.map((s, i) => (
              <article className="card news-card" key={`${s.headline}-${i}`}>
                <h3 className="news-header">{s.headline}</h3>
                <p className="news-content">{s.story}</p>
                <p className="news-meta">
                  <span>{s.name}</span>
                  <span>{s.date}</span>
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p>
            <em>
              The first stories will appear here soon. Yours could be one of
              them.
            </em>
          </p>
        )}

        <h2>Share your story</h2>
        {sent ? (
          <p role="status">
            Thank you — your story has been sent and will be read before
            anything is published. We will only use your email address to
            reply about your story.
          </p>
        ) : (
          <form
            name="story-submission"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="story-form"
          >
            <input type="hidden" name="form-name" value="story-submission" />
            <p hidden>
              <label>
                Do not fill this in: <input name="bot-field" />
              </label>
            </p>
            <label>
              Your name (as you would like it shown)
              <input name="name" type="text" required maxLength="80" />
            </label>
            <label>
              Your email (never published)
              <input name="email" type="email" required maxLength="120" />
            </label>
            <label>
              Headline
              <input name="headline" type="text" required maxLength="140" />
            </label>
            <label>
              Your story
              <textarea name="story" required rows="8" maxLength="5000" />
            </label>
            <label className="story-consent">
              <input name="consent" type="checkbox" required value="yes" /> I
              am happy for my story to be published on this site after it has
              been read and approved.
            </label>
            {error && (
              <p role="alert">
                Sorry, that did not send. Please try again in a moment.
              </p>
            )}
            <button type="submit" className="btn">
              Send my story
            </button>
            <p>
              How your information is handled is explained in our{' '}
              <Link to="/privacy/">Privacy Notice</Link>.
            </p>
          </form>
        )}

        <h2>Need support now?</h2>
        <p>
          This page is for sharing stories, not for urgent support. If your
          family needs help today,{' '}
          <a href="https://www.barretstown.org/" target="_blank" rel="noopener noreferrer">
            Barretstown
          </a>{' '}
          and{' '}
          <a href="https://www.childhoodcancer.ie/" target="_blank" rel="noopener noreferrer">
            Childhood Cancer Ireland
          </a>{' '}
          run family support services with trained staff.
        </p>
      </section>
    </main>
  );
}
