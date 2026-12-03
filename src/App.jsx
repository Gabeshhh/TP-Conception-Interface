import './App.css'
import {JOURS, SCENES, CONCERTS} from './data/programme'
import {useState} from 'react'

function App() {
  const [jourActif, setJourActif] = useState('samedi')
  const [selection, setSelection] = useState([])

  function toggleSelection(id) {
    if (selection.includes(id)) {
      setSelection(selection.filter((s) => s !== id))
    } else {
      setSelection([...selection, id])
    }
  }

  const concertsAffiches = jourActif === 'selection'
    ? CONCERTS.filter((concert) => selection.includes(concert.id))
    : CONCERTS.filter((concert) => concert.jour === jourActif)

  const total = CONCERTS
    .filter((concert) => selection.includes(concert.id))
    .reduce((somme, concert) => somme + concert.prix, 0)

  return (
    <div className="app">
      <header className="entete">
        <h1 className="titre">FestYval</h1>
        <p className="sous-titre">2 jours · 3 scènes · 12 artistes</p>
      </header>

      <nav className="jours">
        {JOURS.map((jour) => (
          <button
            key={jour.id}
            className={jourActif === jour.id ? 'jour actif' : 'jour'}
            onClick={() => setJourActif(jour.id)}
          >
            {jour.label}
          </button>
        ))}
        <button
          className={jourActif === 'selection' ? 'jour actif' : 'jour'}
          onClick={() => setJourActif('selection')}
        >
          ★ ({selection.length})
        </button>
      </nav>

      <main>
        {jourActif === 'selection' && (
          <p className="total">
            {selection.length === 0
              ? 'Aucun concert sélectionné pour le moment.'
              : `Total : ${total} €`}
          </p>
        )}

        <ul className="liste-concerts">
          {concertsAffiches.map((concert) => {
            const scene = SCENES.find((scene) => scene.id === concert.scene)
            const estSelectionne = selection.includes(concert.id)

            return (
              <li key={concert.id} className={`carte scene-${concert.scene} ${estSelectionne ? 'selectionne' : ''}`}>
                <p className="horaire">
                  {jourActif === 'selection' && `${concert.jour} · `}
                  {concert.debut} – {concert.fin} · {concert.prix} €
                </p>
                <h2 className="artiste">{concert.artiste}</h2>
                <div className="infos">
                  <span className="badge-scene">{scene.nom}</span>
                  <span className="style-musical">{concert.style}</span>
                  <button className="info-grp" onClick={() => toggleSelection(concert.id)}>
                    {estSelectionne ? '✓ Retirer' : '★ Ajouter'}
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      </main>
    </div>
  )
}

export default App
