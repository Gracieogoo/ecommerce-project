import React from 'react'
import { Outlet } from 'react-router-dom'

const DashboardLayout = () => {
  return (
    <div>
        <aside>Sidebar</aside>
        <nav>Navbar</nav>
        <main><Outlet /></main>
        <footer>Footer</footer>
    </div>
  )
}

export default DashboardLayout