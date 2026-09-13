import { useEffect, useState } from 'react'
import { getObjectives } from '../api/objectives'
import './ObjectiveList.css'

const dateFormatter = new Intl.DateTimeFormat('tr-TR', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

function ObjectiveList() {
  const [state, setState] = useState({ status: 'loading', items: [], error: null })

  useEffect(() => {
    const controller = new AbortController()

    getObjectives(controller.signal)
      .then((items) => setState({ status: 'success', items, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setState({ status: 'error', items: [], error: error.message })
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <section id="objectives">
      <h2>Hedefler</h2>

      {state.status === 'loading' && <p className="objectives-info">Yükleniyor…</p>}

      {state.status === 'error' && (
        <p className="objectives-info objectives-error" role="alert">
          {state.error}
        </p>
      )}

      {state.status === 'success' && state.items.length === 0 && (
        <p className="objectives-info">Henüz hedef eklenmemiş.</p>
      )}

      {state.status === 'success' && state.items.length > 0 && (
        <ul className="objectives-list">
          {state.items.map((objective) => (
            <li key={objective.id}>
              <strong>{objective.title}</strong>
              {objective.description && <p>{objective.description}</p>}
              <time dateTime={objective.createdAt}>
                {dateFormatter.format(new Date(objective.createdAt))}
              </time>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ObjectiveList
