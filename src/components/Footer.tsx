export function Footer() {
  return (
    <footer className="footer-dark">
      <div className="footer-inner">
        <div>
          <p className="footer-name">Mathilde Fages</p>
          <p className="footer-location">Studio — Marseille, France</p>
        </div>
        <div className="footer-links">
          <p className="footer-eyebrow">Elsewhere</p>
          <p>
            <a
              href="https://www.instagram.com/mathilde.fages/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Instagram
            </a>
          </p>
          <p>
            <a href="mailto:studio@mathildefages.fr" className="footer-link">
              studio@mathildefages.fr
            </a>
          </p>
        </div>
        <div className="footer-right">
          <p>© {new Date().getFullYear()} — All works and reproductions</p>
          <p className="footer-motto">Tout est habité.</p>
        </div>
      </div>
    </footer>
  );
}
