export default function NoticeSection() {
  return (
    <section className="container">
      <div className="card notice-card">
        <h2>Give blood, save a childs life</h2>
        <p>
          Blood Donations are essential during the treatment of childhood cancer. During
          lockdown the Irish Blood transfusion board continue to need your help.
        </p>
        <p>
          <span aria-hidden="true">🩸</span>{' '}
          <a
            href="https://www.giveblood.ie/Find-a-Clinic/Clinic-Finder/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Find a Clinic
          </a>
        </p>
      </div>
    </section>
  );
}
