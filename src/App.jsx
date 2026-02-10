import React, { useEffect } from 'react'
import Navbar from './assets/components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './assets/components/Home'
import About from './assets/components/About'
import InfoUser from './assets/pages/InfoUser'
import { useDispatch, useSelector } from 'react-redux'
import { getUsersInfo, loginSelector } from './assets/store/contact/ContactSlice'

const App = () => {

  // const { login } = useParams();
  const dispatch = useDispatch();

  const { data } = useSelector(loginSelector);



  useEffect(() => {
    dispatch(getUsersInfo());
  }, []);
  return (
    <>

      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/infouser/:login' element={<InfoUser />} />
      </Routes>
    </>
    // {
    //   data ? (
    //     <>

    //   ) : (
    //     <h1>loading...</h1>  
    //   )
    // }
  )
}

export default App