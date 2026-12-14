import Footer from '../Footer/Footer'
import Header from '../Header/Header'
import { Outlet } from 'react-router'

const Root = () => {
  return (
    <>
        <Header/>
        <Outlet/>
        <Footer/>
    </> 
  )
}

export default Root