import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import MainSearch from './components/MainSearch'
import CompanySearchResults from './components/CompanySearchResults'
import Favourites from './components/Favourites'

const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<MainSearch />} />
      <Route path="company/:companyName" element={<CompanySearchResults />} />
      <Route path="favourites" element={<Favourites />} />
      <Route path="*" element={<p>Pagina non trovata.</p>} />
    </Route>
  </Routes>
)

export default App
