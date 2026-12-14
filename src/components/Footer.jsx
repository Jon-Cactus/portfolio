import site from '../data/site.json'

export default function Footer({ t }) {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container d-flex flex-column flex-sm-row justify-content-between gap-2">
        <p className="mb-0">
          © {year} {t(site.person.name)}. {t(site.ui.footerNote)}
        </p>
        <a href="#top">{t(site.ui.backToTop)}</a>
      </div>
    </footer>
  )
}
