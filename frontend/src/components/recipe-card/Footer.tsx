export function Footer() {
  return (
    <footer className="app-footer">
      <p className="app-footer__line app-footer__line--strong">
        Contatti: <span>Marco Polo</span>
      </p>

      <p className="app-footer__line">
        telefono • +39 123 456 7890 | email • marco.polo@gmail.com
      </p>

      <p className="app-footer__copyright">
        © {new Date().getFullYear()} Comune - All rights reserved.
      </p>
    </footer>
  )
}
