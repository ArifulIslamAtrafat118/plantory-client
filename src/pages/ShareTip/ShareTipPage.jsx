import React from 'react'
import { Outlet } from 'react-router'
import Footer from '../../components/Footer/Footer'

function ShareTipPage() {
  return (
    <>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default ShareTipPage