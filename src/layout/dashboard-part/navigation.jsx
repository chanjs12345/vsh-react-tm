import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from '../../css/dashboard.module.css'
const navItems = [
    { label: 'Me', to: '/dashboard/profile' },
    { label: 'Calendar', to: '/dashboard/calendar' },
    {
        label: 'Ticket',
        key: 'ticket',
        children: [
            { label: '📱 Open Ticket', to: '/dashboard/product/phone' },
            { label: '💻 Confirmed Ticket', to: '/dashboard/product/tab' }
        ]
    },
    {
        label: 'Settings',
        key: 'settings',
        children: [
            { label: '🔧 Preferences', to: '/dashboard/settings/preferences' },
            { label: '🔒 Security', to: '/dashboard/settings/security' }
        ]
    }
]


export const Navigation = () => {
    const [openSubmenus, setOpenSubmenus] = useState({})
    const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768)

    const location = useLocation()

    // Update isDesktop when window resizes
    useEffect(() => {
        const handleResize = () => {
            setIsDesktop(window.innerWidth >= 768)
        }
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const isActive = (path) => location.pathname === path

    useEffect(() => {
        const newOpenState = {}

        navItems.forEach(item => {
            if (item.children) {
                const isActiveChild = item.children.some(child =>
                    location.pathname.startsWith(child.to)
                )
                newOpenState[item.key] = isActiveChild
            }
        })

        setOpenSubmenus(prev => ({ ...prev, ...newOpenState }))
    }, [location.pathname])

    const handleToggle = (key) => {
        setOpenSubmenus(prev => ({
            ...prev,
            [key]: !prev[key]
        }))
    }

    return (
        <ul className={styles["nav-list"]}>
            {navItems.map(item => {
                if (!item.children) {
                    return (
                        <li key={item.label} className={isActive(item.to) ? styles["active"] : ''}>
                            <Link to={item.to}>{item.label}</Link>
                        </li>
                    )
                }

                const isOpen = openSubmenus[item.key]
                const hasActiveChild = item.children.some(child =>
                    location.pathname.startsWith(child.to)
                )

                return (
                    <li
                        key={item.label}
                        onMouseEnter={() => isDesktop && setOpenSubmenus(prev => ({ ...prev, [item.key]: true }))}
                        onMouseLeave={() => isDesktop && setOpenSubmenus(prev => ({ ...prev, [item.key]: false }))}
                    >
                        <div
                            onClick={() => !isDesktop && handleToggle(item.key)}
                            className={styles["nav-item-with-children"]}
                        >
                            {item.label}
                            <span className="arrow">{isOpen ? '▲' : '▼'}</span>
                        </div>

                        <ul className={`${styles["sub-list"]} ${isOpen ? styles["open"] : styles["closed"]}`}>
                            {item.children.map(child => (
                                <li key={child.to} className={isActive(child.to) ? styles["active"] : ''}>
                                    <Link to={child.to}>{child.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </li>
                )
            })}
        </ul>

    )
}
