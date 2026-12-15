import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { fetchJobs } from '../api/jobs'
import Job from './Job'
import Status from './Status'

const CompanySearchResults = () => {
  const { companyName } = useParams()
  const [jobs, setJobs] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [errore, setErrore] = useState(null)

  // companyName è una dipendenza: passando da un'azienda all'altra la lista si aggiorna
  useEffect(() => {
    const controller = new AbortController()
    const load = async () => {
      setIsLoading(true)
      setErrore(null)
      try {
        setJobs(await fetchJobs({ company: companyName }, { signal: controller.signal }))
      } catch (err) {
        if (err.name !== 'AbortError') setErrore(err.message)
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }
    load()
    return () => controller.abort()
  }, [companyName])

  return (
    <>
      <h1>Offerte di {companyName}</h1>
      <Status isLoading={isLoading} errore={errore} />
      {jobs.map((job) => (
        <Job key={job._id} data={job} />
      ))}
    </>
  )
}

export default CompanySearchResults
