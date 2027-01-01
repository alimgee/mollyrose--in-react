import { Link } from 'react-router-dom';
import PageMeta from '../PageMeta.jsx';

export default function Privacy() {
  return (
    <main>
      <PageMeta
        title="Privacy Notice | Molly Rose"
        description="Privacy notice for mollyrose.ie, a childhood cancer awareness website in Ireland."
      />
      <section className="container">
        <h1>Privacy Notice</h1>
        <p>
          Molly Rose (mollyrose.ie) is a small childhood cancer awareness
          website run by Alan McGee in Ireland. This notice explains, in
          plain language, what personal information the site collects and
          what happens to it. If anything here is unclear, email{' '}
          <a href="mailto:mollyrosefoundation@gmail.com">
            mollyrosefoundation@gmail.com
          </a>
          .
        </p>

        <h2>What we collect</h2>
        <p>
          The only personal information this site collects is what you choose
          to send through the <Link to="/stories/">Stories form</Link>: your
          name, your email address, a headline, and your story.
        </p>

        <h2>Visitor numbers</h2>
        <p>
          This site uses Google Analytics 4 to count visits and see which
          pages people read, so we know whether the site is reaching
          families. It is set up in its privacy-preserving mode: no
          advertising features are used, and no analytics cookies are
          stored unless you allow them. The information is aggregate
          statistics — it does not tell us who you are.
        </p>

        <h2>Why we collect it</h2>
        <p>
          Your story is collected so it can be read, and — only with your
          consent, given by ticking the box on the form — published on the
          Stories page. Your email address is used only to reply to you about
          your story. It is never published, never added to a mailing list,
          and never shared for marketing.
        </p>

        <h2>Who handles it</h2>
        <p>
          Form submissions are handled by Netlify, which hosts this website.
          Approved stories are stored in a file on GitHub, which is how they
          reach the Stories page. Visitor statistics are handled by Google
          (Google Analytics 4). These companies process the information on
          our behalf under their own data protection terms. Nobody else
          receives your information.
        </p>

        <h2>How long we keep it</h2>
        <p>
          Submissions are deleted once they have been dealt with, and in any
          case within 12 months. A published story stays on the site until
          you ask for it to be removed — email us and it will be taken down,
          no questions asked.
        </p>

        <h2>Your rights</h2>
        <p>
          Under GDPR you can ask to see the information we hold about you,
          have it corrected, have it deleted, or withdraw your consent to
          publication at any time. Email{' '}
          <a href="mailto:mollyrosefoundation@gmail.com">
            mollyrosefoundation@gmail.com
          </a>{' '}
          and we will sort it out. If you are unhappy with how your
          information has been handled, you can complain to the Data
          Protection Commission (dataprotection.ie), Ireland's data
          protection regulator.
        </p>

        <h2>Children's information</h2>
        <p>
          Stories on this site are shared by families, in their own words,
          and are read before publication. Please only share what you are
          comfortable having published, and avoid details that could identify
          a child beyond what you intend.
        </p>

        <p>
          <em>Last updated: 1 January 2027.</em>
        </p>
      </section>
    </main>
  );
}
