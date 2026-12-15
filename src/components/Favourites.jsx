import { Button, ListGroup } from 'react-bootstrap'
import { StarFill } from 'react-bootstrap-icons'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { removeFavourite } from '../redux/favouritesSlice'
import { companyPath } from '../api/jobs'

const Favourites = () => {
  const favourites = useSelector((state) => state.favourites.list)
  const dispatch = useDispatch()

  return (
    <>
      <h1>Aziende preferite</h1>
      {favourites.length === 0 && <p className="text-body-secondary">Nessuna azienda tra i preferiti.</p>}
      <ListGroup className="my-3">
        {favourites.map((fav) => (
          // il nome dell'azienda è unico nella lista: è una key stabile
          <ListGroup.Item key={fav} className="d-flex align-items-center gap-2">
            <StarFill color="gold" aria-hidden="true" />
            <Link to={companyPath(fav)} className="me-auto">{fav}</Link>
            <Button variant="outline-danger" size="sm" onClick={() => dispatch(removeFavourite(fav))}>
              Rimuovi
            </Button>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </>
  )
}

export default Favourites
