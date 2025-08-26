import React, { useState } from 'react'
import { Outlet, Link, Navigate, useLocation } from 'react-router-dom'
import { DashboardHeader } from './dashboard-part/header'
// import useAuth from '../hooks/useAuth'
import styles from '../css/dashboard.module.css'
import { Navigation } from './dashboard-part/navigation'

export const Dashboard = () => {
    const {role} = true
    const location = useLocation();

    return (
        // role ? 
        (
        <div className={styles["dashboard-container"]}>
          <DashboardHeader /> 
            <div className={styles["dashboard-main"]}>
                <nav className={styles["dashboard-nav"]}>
                    <Navigation />
                </nav>
                <div className={styles["dashboard-content"]}>
                    <Outlet />
                </div>
            </div>
        </div>
        ) 
        
        // : (
        //       <Navigate to="/" state={{from:location}} replace/>
        //     )
    )
}