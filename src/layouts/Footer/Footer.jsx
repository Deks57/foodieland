import Logo from '@/components/Logo'
import Socials from '@/components/Socials'
import './Footer.scss'

export default () => {
  const menuItems = [
    { label: 'Recipes', href: '/recipes' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
    { label: 'About us', href: '/about' },
  ]

  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__body">
          <div className="footer_info">
            <Logo className="footer__logo" />
            <div className="footer__description">
              <p>Lorem ipsum dolor sit amet, consectetuipisicing elit, </p>
            </div>
          </div>
          <nav className="footer__menu">
            <ul className="footer__menu-list">
              {menuItems.map(({ label, href }) => (
                <li key={label} className="footer__menu-item">
                  <a className="footer__menu-link" href={href}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer__extra">
          <div className="footer__copyright">
            © <time dateTime={currentYear}>{currentYear}</time> Flowbase.
            Powered by&nbsp;
            <a href="/" target="_blank">
              Webflow
            </a>
          </div>
          <Socials className="footer__soc1als" />
        </div>
      </div>
    </footer>
  )
}
