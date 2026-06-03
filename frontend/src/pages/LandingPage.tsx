import {

  HeroSection,

} from '../components/landing'
import logo from '../assets/logo.png'
import immagine1 from '../assets/immagine1.png'
import immagine2 from '../assets/immagine2.png'
import immagine3 from '../assets/immagine3.png'
import { Footer } from '../components/recipe-card/Footer'




type LandingPageProps = {
  onGoToAuth: () => void
}
const technologyImageLinks = [
  {
    src: immagine2,
    alt: 'festa della donna!'
  },
  {
    src: immagine1,
    alt: 'Una giornata alle maldive!',
  },
  {
    src: immagine3,
    alt: 'Sosteniamo le scuole!',

  },
]



export function LandingPage({ onGoToAuth }: LandingPageProps) {


  const scrollToRegistration = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="landing-page">
      <HeroSection
        kicker="Eventi organizzazione Comune "
        title="Benvenuto al portale degli eventi del Comune"
        description="Un portale dedicato agli eventi organizzato dal comunue e alla sua raccolta di proposte"
        primaryActionLabel="Suggerisci un evento!"
        onPrimaryAction={scrollToRegistration}
        imageUrl={logo}

      />

      <section className="landing-section">
        <h2>II nostri eventi</h2>
        <div className="cards-grid">

          <article className="info-card">
            <h3>Festa della donna!</h3>
            <p>Categoria: Cibo</p>
            <p>Descrizione: Un evento per celebrare la donna e le sue contribuzioni alla società.</p>
            <p>Autore: Marco Polo</p>
            <p>Email: marco.polo@gmail.com</p>
          </article>

          <article className="info-card">
            <h3>Una giornata alle maldive!</h3>
            <p>Categoria : Viaggio/cultura</p>
            <p>Descrizione: Una giornata dedicata alla scoperta delle maldive e della sua cultura.</p>
            <p>Autore: Galileo Galilei</p>
            <p>Email: galileo.galilei@gmail.com</p>
          </article>

          <article className="info-card">
            <h3>Sosteniamo le scuole!</h3>
            <p>Categoria: Educazione/cultura</p>
            <p>Descrizione: Iniziative per supportare le scuole nella promozione di attività educative e culturali.</p>
            <p>Autore: Giacomo Pierino</p>
            <p>Email: giacomo.pierino@gmal.com</p>
          </article>

        </div>

        <div className="section-gallery">
          {technologyImageLinks.map((image) => (
            <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />
          ))}
        </div>

      </section>


      <section id="registration" className="landing-section">
        <h2>Prima di proporci la tua idea , Accedi o registrati.</h2>
        <p className="subtitle">

        </p>
        <button type="button" onClick={onGoToAuth}>
          Vai alla registrazione utente
        </button>
      </section>

      <Footer />
    </main>

  )
}
