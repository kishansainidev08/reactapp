import Footer from '../Footer/Footer'
import Header from '../Header/Header'
import { Outlet } from 'react-router'
import '../App.css'

const Root = () => {
  return (
    <div className="site-shell">
        <Header/>
      <div className="page-content"><Outlet/></div>
        <Footer/>
    </div>
  )
}

export default Root