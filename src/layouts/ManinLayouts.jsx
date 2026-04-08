import React, { Children } from 'react'
import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

export default function ManinLayouts() {
    return (
        <div>
            <Header />
            <Outlet />
            <Footer />
        </div>
    )
}
