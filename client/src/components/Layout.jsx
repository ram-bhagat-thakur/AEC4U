import FloatingContactCtas from './FloatingContactCtas'
import Footer from './Footer'
import HeaderTopBar from './HeaderTopBar'
import Navbar from './Navbar'

function Layout({ children }) {
  return <><HeaderTopBar /><Navbar />{children}<Footer /><FloatingContactCtas /></>
}

export default Layout
