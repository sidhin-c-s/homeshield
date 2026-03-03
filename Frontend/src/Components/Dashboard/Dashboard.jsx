import React, { useState, useEffect } from 'react'
import "./dashboard.css"

const Dashboard = () => {
    const [currentTime, setCurrentTime] = useState(new Date())

    // Update time every minute
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date())
        }, 60000)
        return () => clearInterval(timer)
    }, [])

    let gasParams = {
        name: "Gas",
        value: "High Levels!",
        status: "unsafe",
        reading: "300",
        icon: "💨",
        trend: "stable"
    }
    let flameParams = {
        name: "Flame",
        value: "No Fire",
        status: "safe",
        icon: "🔥",
        trend: "stable"
    }
    let earthquakeParams = {
        name: "Earthquake",
        value: "Stable",
        status: "safe",
        icon: "🌋",
        trend: "stable"
    }
    let floodingParams = {
        name: "Flooding",
        value: "Dry",
        status: "safe",
        icon: "💧",
        trend: "stable"
    }
    let intruderParams = {
        name: "Intruder",
        value: "No Detection",
        status: "safe",
        icon: "👤",
        trend: "stable"
    }

    // Format date
    const formattedDate = currentTime.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })
    
    const formattedTime = currentTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    })

    return (
        <div className="dashboard-container">
            {/* Header with sliding text animation */}
            <div className="dashboard-header">
                <div className="header-content">
                    <h1 className="dashboard-title">
                        <span className="title-static">Sensor</span>
                        <span className="title-sliding">
                            <span className="sliding-text-wrapper">
                                <span className="sliding-text">Monitoring</span>
                                <span className="sliding-text center">Dashboard</span>
                                <span className="sliding-text">System</span>
                            </span>
                        </span>
                        <span className="title-static">Network</span>
                    </h1>
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                </div>
                
                {/* Date/Time Display */}
                <div className="datetime-container">
                    <div className="date-display">{formattedDate}</div>
                    <div className="time-display">{formattedTime}</div>
                </div>
                
                {/* Status Bar */}
                <div className="status-bar">
                    <div className="status-item">
                        <span className="status-dot online"></span>
                        <span>System Online</span>
                    </div>
                    <div className="status-item">
                        <span className="status-dot active"></span>
                        <span>5 Sensors Active</span>
                    </div>
                    <div className="status-item">
                        <span className="status-dot"></span>
                        <span>All Systems Normal</span>
                        {/* TODO : modify to see if the systems are all normal or not */}
                    </div>
                </div>
            </div>

            {/* Dashboard Grid */}
            <div className='dashboard-grid'>
                <div className="grid-row">
                    <Card params={gasParams} delay={0.1} />
                    <Card params={flameParams} delay={0.2} />
                </div>
                <div className="grid-row">
                    <Card params={earthquakeParams} delay={0.3} />
                    <Card params={floodingParams} delay={0.4} />
                </div>
                <div className="grid-row">
                    <Card params={intruderParams} delay={0.5} />
                </div>
            </div>

            {/* Live Activity Indicator */}
            <div className="live-indicator">
                <span className="pulse-dot"></span>
                <span>Live Updates • Real-time Monitoring</span>
            </div>
        </div>
    )
}

const Card = ({ params, delay }) => {
    // Get status color
    const getStatusColor = (status) => {
        return status === 'safe' ? '#4ade80' : '#f87171'
    }

    // Get trend icon
    const getTrendIcon = (trend) => {
        if (trend === 'increasing') return '↑'
        if (trend === 'decreasing') return '↓'
        return '→'
    }

    return (
        <div 
            className={`sensor-card ${params.status === 'safe' ? 'status-safe' : 'status-warning'}`}
            style={{ animationDelay: `${delay}s` }}
        >
            {/* Card Header with Icon */}
            <div className="card-header">
                <div className="card-icon">{params.icon}</div>
                <h2 className="card-title">{params.name}</h2>
                <div className="card-indicator">
                    <span 
                        className="indicator-light"
                        style={{ backgroundColor: getStatusColor(params.status) }}
                    ></span>
                </div>
            </div>

            {/* Card Content */}
            <div className="card-content">
                <div className="value-container">
                    <span className="card-value">{params.value}</span>
                    <span className="trend-indicator">{getTrendIcon(params.trend)}</span>
                </div>
                <div className="reading-container">
                    <span className="card-reading">{params.reading}</span>
                </div>
            </div>

            {/* Card Footer with Status */}
            <div className="card-footer">
                <div className="status-badge">
                    <span className="status-text">{params.status}</span>
                </div>
            </div>

            {/* Hover Effect Overlay */}
            <div className="card-glow"></div>
        </div>
    )
}

export default Dashboard