import { Alert, Spinner } from 'react-bootstrap'

// I tre stati della UI: caricamento, errore, dati (i dati li mostra il chiamante)
const Status = ({ isLoading, errore }) => (
  <>
    {isLoading && (
      <Spinner animation="border" className="d-block mx-auto my-4" role="status">
        <span className="visually-hidden">Caricamento…</span>
      </Spinner>
    )}
    {errore && <Alert variant="danger">Errore: {errore}</Alert>}
  </>
)

export default Status
