import { Container, Nav, Navbar } from 'react-bootstrap'
import { NavLink, Outlet } from 'react-router'
import { useSelector } from 'react-redux'

const Layout = () => {
  const count = useSelector((state) => state.favourites.list.length)
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark" className="mb-4">
        <Container>
          <Navbar.Brand as={NavLink} to="/">Remote Jobs</Navbar.Brand>
          <Nav>
            <NavLink to="/" end className="nav-link">Cerca</NavLink>
            <NavLink to="/favourites" className="nav-link">Preferiti ({count})</NavLink>
          </Nav>
        </Container>
      </Navbar>
      <Container as="main">
        <Outlet />
      </Container>
    </>
  )
}

export default Layout
