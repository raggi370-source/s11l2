import { useRef, useState } from 'react'
import { Form } from 'react-bootstrap'
import { fetchJobs } from '../api/jobs'
import Job from './Job'
import Status from './Status'

const MainSearch = () => {
  const [query, setQuery] = useState('')
  const [jobs, setJobs] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [errore, setErrore] = useState(null)
  const controller = useRef(null) // la richiesta in corso, per poterla annullare

  const handleSubmit = async (e) => {
    e.preventDefault()
    controller.current?.abort()
    const current = new AbortController()
    controller.current = current

    setIsLoading(true)
    setErrore(null)
    try {
      setJobs(await fetchJobs({ search: query, limit: 20 }, { signal: current.signal }))
    } catch (err) {
      if (err.name !== 'AbortError') setErrore(err.message)
    } finally {
      if (!current.signal.aborted) setIsLoading(false)
    }
  }

  return (
    <>
      <h1>Cerca un lavoro da remoto</h1>
      <Form onSubmit={handleSubmit} role="search" className="my-3">
        <Form.Control
          type="search"
          aria-label="Cerca un lavoro"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Scrivi e premi Invio (es. react)"
        />
      </Form>
      <Status isLoading={isLoading} errore={errore} />
      {jobs.map((job) => (
        <Job key={job._id} data={job} />
      ))}
    </>
  )
}

export default MainSearch
