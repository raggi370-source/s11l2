import { Col, Row } from 'react-bootstrap'
import { Star, StarFill } from 'react-bootstrap-icons'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { addFavourite, removeFavourite } from '../redux/favouritesSlice'
import { companyPath } from '../api/jobs'

const Job = ({ data }) => {
  const isFav = useSelector((state) => state.favourites.list.includes(data.company_name))
  const dispatch = useDispatch()

  const toggle = () =>
    dispatch(isFav ? removeFavourite(data.company_name) : addFavourite(data.company_name))

  return (
    <Row className="mx-0 mt-3 p-3 border rounded align-items-center">
      <Col xs={12} md={4} className="d-flex align-items-center gap-2">
        <button
          type="button"
          className="btn btn-link p-0"
          onClick={toggle}
          aria-label={isFav ? `Togli ${data.company_name} dai preferiti` : `Aggiungi ${data.company_name} ai preferiti`}
        >
          {isFav ? <StarFill color="gold" /> : <Star color="gold" />}
        </button>
        <Link to={companyPath(data.company_name)}>{data.company_name}</Link>
      </Col>
      <Col xs={12} md={8}>
        <a href={data.url} target="_blank" rel="noreferrer">
          {data.title}
        </a>
      </Col>
    </Row>
  )
}

export default Job
