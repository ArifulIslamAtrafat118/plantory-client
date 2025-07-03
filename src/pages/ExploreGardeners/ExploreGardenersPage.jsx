import React from 'react'
import Header from '../../components/Header/Header'
import { Outlet } from 'react-router'
import Footer from '../../components/Footer/Footer'

function ExploreGardenersPage() {
  return (
    <>
    <Header/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default ExploreGardenersPage