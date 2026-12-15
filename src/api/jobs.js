export const JOBS_URL = 'https://strive-benchmark.herokuapp.com/api/jobs'

// Lancia un errore se la risposta non è ok: chi chiama decide cosa mostrare
export const fetchJobs = async (params, { signal } = {}) => {
  // URLSearchParams codifica spazi e caratteri speciali (es. "Google LLC")
  const response = await fetch(`${JOBS_URL}?${new URLSearchParams(params)}`, { signal })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const { data } = await response.json()
  return data
}

export const companyPath = (name) => `/company/${encodeURIComponent(name)}`
