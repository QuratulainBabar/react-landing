import React from 'react'
import Header from './Header'
import Footer from './Footer'

function Layout({ childern }) {
  return (
    <>
    <Header/>
    <div>{childern}</div>
    <Footer/>
    </>
  )
}

export default Layout;