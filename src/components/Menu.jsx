import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home', title: 'Go to landing page of site', end: true },
  { to: '/story/', label: 'Mollys Story', title: 'Find out more about Molly Rose' },
  { to: '/childhoodcancer/', label: 'Cancer', title: 'Find out more information about Childhood Cancer' },
  { to: '/helpout/', label: 'Helping Out', title: 'Ways you can help out' },
  { to: '/news/', label: 'News', title: 'Find out current news or events relating to childhood cancer' },
  { to: '/stories/', label: 'Stories', title: 'Family stories, shared with permission' },
  { to: '/about/', label: 'About', title: 'Some more information about us' },
];

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main">
        <Link className="navbar-brand" to="/" onClick={() => setIsOpen(false)}>
          MollyRose.ie
        </Link>
        <span className="navbar-text">Lets talk about Childhood Cancer</span>
        <button
          type="button"
          className="navbar-toggler"
          aria-expanded={isOpen}
          aria-controls="main-nav"
          aria-label="Toggle navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span aria-hidden="true">☰</span>
        </button>
        <ul id="main-nav" className={`nav-list${isOpen ? ' open' : ''}`}>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                title={link.title}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
