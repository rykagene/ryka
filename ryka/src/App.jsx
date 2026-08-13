import { Outlet } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Cursor from './components/Cursor.jsx'

export default function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
