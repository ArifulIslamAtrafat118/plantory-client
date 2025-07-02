import React from 'react'
import Header from '../../components/Header/Header'
import { Outlet } from 'react-router'
import Footer from '../../components/Footer/Footer'

function RootLayout() {
  return (
    <>
    <Header/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default RootLayout