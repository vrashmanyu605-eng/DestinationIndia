import { Link } from 'react-router-dom'
import { blogs } from '../data/blogs'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="di-footer">
      <div className="di-container">
        <div className="di-footer__grid">
          {/* Brand column */}
          <div className="di-footer__brand">
            <div className="di-footer__logo">
              Destination <span>India</span>
            </div>
            <p className="di-footer__tagline">
              An engaging way of bringing the unfamiliar world to life. Bespoke private journeys curated
              personally by Laxman Jhala — forty years of friendships,
              opened to guests from the United Kingdom and around the world.
            </p>
            <div className="di-footer__social">
              <a href="#" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" aria-label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="di-footer__col">
            <h4 className="di-footer__heading">Navigate</h4>
            <ul className="di-footer__links">
              <li><Link to="/#story">Laxman's Story</Link></li>
              <li><Link to="/#chapters">The Chapters</Link></li>
              <li><Link to="/#hidden">Hidden India</Link></li>
              <li><Link to="/blogs">Stories &amp; Field Notes</Link></li>
              <li><Link to="/#enquire">Begin Your Journey</Link></li>
            </ul>
          </div>

          {/* Stories */}
          <div className="di-footer__col">
            <h4 className="di-footer__heading">From the Journal</h4>
            <ul className="di-footer__links">
              {blogs.slice(0, 5).map((post) => (
                <li key={post.slug}>
                  <Link to={`/blogs/${post.slug}`}>{post.category}: {post.title.split(':')[0]}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="di-footer__col">
            <h4 className="di-footer__heading">Speak With Us</h4>
            <ul className="di-footer__links di-footer__links--contact">
              <li>India · Hosting guests from the UK and worldwide</li>
              <li><Link to="/#enquire">Write to Laxman →</Link></li>
            </ul>
          </div>
        </div>

        <div className="di-footer__bottom">
          <span>© {year} Destination India. All rights reserved.</span>
          <div className="di-footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
