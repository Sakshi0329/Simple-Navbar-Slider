import React from 'react'
import { CustomNavbar } from './Navbar'
import { Footer } from './Footer'
import { Outlet } from 'react-router-dom'

export const RoutersLayout = () => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh'
        }}>
            <CustomNavbar />
            <div style={{ flex: 1 }}>
                <Outlet />
            </div>
            <Footer />
        </div>
    )
}