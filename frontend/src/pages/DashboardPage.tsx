import { useState } from 'react'
import { buildApiBase } from '../utils/api'

type DashboardPageProps = {
  email: string
  onBackToLanding: () => void
}

const apiBase = buildApiBase(import.meta.env.VITE_API_URL)

export function DashboardPage({ email, onBackToLanding }: DashboardPageProps) {
  const [titolo, setTitolo] = useState('')
  const [categoria, setCategoria] = useState('')
  const [descrizione, setDescrizione] = useState('')
  const [autore, setAutore] = useState('')
  const [emailEvento, setEmailEvento] = useState(email)
  const [loading, setLoading] = useState(false)
  const [messaggio, setMessaggio] = useState('')
  const [errore, setErrore] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessaggio('')
    setErrore('')

    try {
      const response = await fetch(`${apiBase}/eventi`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          titolo,
          categoria,
          descrizione,
          autore,
          email: emailEvento,
        }),
      })

      if (!response.ok) {
        const body = await response.json()
        throw new Error(body.message ?? 'Errore durante l\'invio')
      }

      const body = await response.json()
      setMessaggio(body.message)
      setTitolo('')
      setCategoria('')
      setDescrizione('')
      setAutore('')
      setEmailEvento(email)
    } catch (err) {
      setErrore(err instanceof Error ? err.message : 'Errore di rete')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page">
      <section className="card home-card">
        <header className="home-header">
          <div>
            <h1>MODULO COMPILAZIONE</h1>
            <p className="subtitle">
              Login effettuato con <strong>{email}</strong>
            </p>
          </div>
          <button type="button" onClick={onBackToLanding}>
            Esci
          </button>
        </header>

        <p className="placeholder-text">
          Di seguito compila il modulo per suggerire un evento che vorresti vedere organizzato dal Comune!
        </p>

        {messaggio && <p className="success-message">{messaggio}</p>}
        {errore && <p className="error-message">{errore}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Titolo dell'evento"
            value={titolo}
            onChange={(e) => setTitolo(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Descrizione dell'evento"
            value={descrizione}
            onChange={(e) => setDescrizione(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Autore"
            value={autore}
            onChange={(e) => setAutore(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={emailEvento}
            onChange={(e) => setEmailEvento(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Invio in corso...' : 'Invia form'}
          </button>
        </form>
      </section>
    </main>
  )
}
