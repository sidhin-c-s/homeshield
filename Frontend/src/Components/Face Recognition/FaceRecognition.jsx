import React, { useState } from 'react'
import "./facerecognition.css"

const FaceRecognition = () => {
    const [selectedFilter, setSelectedFilter] = useState('all')
    const [selectedImage, setSelectedImage] = useState(null)

    // Generate placeholder face data
    const generateFaces = () => {
        const faces = []
        const names = [
            "Unknown Person", "John Smith", "Sarah Johnson", "Michael Chen", 
            "Emily Rodriguez", "David Kim", "Lisa Patel", "James Wilson",
            "Maria Garcia", "Robert Brown", "Anonymous", "Visitor"
        ]
        const statuses = ['recognized', 'unrecognized', 'flagged']
        const locations = ['Front Door']
        
        // Generate 24 placeholder faces with varying timestamps
        for (let i = 0; i < 24; i++) {
            const date = new Date()
            date.setHours(date.getHours() - Math.floor(Math.random() * 48)) // Random time in last 48 hours
            date.setMinutes(Math.floor(Math.random() * 60))
            
            const confidence = Math.floor(Math.random() * 30) + 70 // 70-99% confidence
            const status = statuses[Math.floor(Math.random() * statuses.length)]
            const name = status === 'recognized' ? names[Math.floor(Math.random() * 8) + 1] : names[Math.floor(Math.random() * 4)]
            const location = locations[Math.floor(Math.random() * locations.length)]
            
            faces.push({
                id: i + 1,
                name: name,
                status: status,
                confidence: confidence,
                timestamp: date,
                location: location,
                image: `https://via.placeholder.com/300x300/2a2a3a/ffffff?text=Face+${i+1}`,
                thumbnail: `https://via.placeholder.com/100x100/2a2a3a/ffffff?text=F${i+1}`,
                recognizedAs: status === 'recognized' ? name : null,
                confidenceColor: confidence > 90 ? '#4ade80' : confidence > 80 ? '#fbbf24' : '#f87171'
            })
        }
        
        // Sort by timestamp (most recent first)
        return faces.sort((a, b) => b.timestamp - a.timestamp)
    }

    const [faces] = useState(generateFaces())
    const [filteredFaces, setFilteredFaces] = useState(faces)

    // Filter faces based on selected filter
    const handleFilterChange = (filter) => {
        setSelectedFilter(filter)
        if (filter === 'all') {
            setFilteredFaces(faces)
        } else {
            setFilteredFaces(faces.filter(face => face.status === filter))
        }
    }

    // Format timestamp
    const formatTimestamp = (date) => {
        const now = new Date()
        const diffMs = now - date
        const diffMins = Math.floor(diffMs / 60000)
        const diffHours = Math.floor(diffMs / 3600000)
        const diffDays = Math.floor(diffMs / 86400000)

        if (diffMins < 1) return 'Just now'
        if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`
        if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
        if (diffDays === 1) return 'Yesterday'
        return `${diffDays} days ago`
    }

    // Format time for display
    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        })
    }

    // Format date for display
    const formatDate = (date) => {
        return date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            year: 'numeric'
        })
    }

    return (
        <div className="face-recognition-container">
            {/* Header */}
            <div className="fr-header">
                <h1 className="fr-title">
                    <span className="title-icon">👤</span>
                    Face Recognition System
                    <span className="title-icon">📸</span>
                </h1>
                <p className="fr-subtitle">
                    Real-time facial detection and recognition monitoring
                </p>
                
                {/* Status Bar */}
                <div className="fr-status-bar">
                    <div className="status-item">
                        <span className="status-dot online"></span>
                        <span>Camera Online</span>
                    </div>
                    <div className="status-item">
                        <span className="status-dot processing"></span>
                        <span>Processing Live</span>
                    </div>
                    <div className="status-item">
                        <span className="status-dot"></span>
                        <span>24 Faces Detected Today</span>
                    </div>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="stats-grid">
                <div className="stat-card recognized">
                    <div className="stat-icon">✓</div>
                    <div className="stat-content">
                        <span className="stat-value">{faces.filter(f => f.status === 'recognized').length}</span>
                        <span className="stat-label">Recognized</span>
                    </div>
                </div>
                <div className="stat-card unrecognized">
                    <div className="stat-icon">?</div>
                    <div className="stat-content">
                        <span className="stat-value">{faces.filter(f => f.status === 'unrecognized').length}</span>
                        <span className="stat-label">Unrecognized</span>
                    </div>
                </div>
                <div className="stat-card flagged">
                    <div className="stat-icon">!</div>
                    <div className="stat-content">
                        <span className="stat-value">{faces.filter(f => f.status === 'flagged').length}</span>
                        <span className="stat-label">Flagged</span>
                    </div>
                </div>
                <div className="stat-card cameras">
                    <div className="stat-icon">📹</div>
                    <div className="stat-content">
                        <span className="stat-value">1</span>
                        <span className="stat-label">Active Cameras</span>
                    </div>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="filter-tabs">
                <button 
                    className={`filter-tab ${selectedFilter === 'all' ? 'active' : ''}`}
                    onClick={() => handleFilterChange('all')}
                >
                    All Detections
                    <span className="filter-count">{faces.length}</span>
                </button>
                <button 
                    className={`filter-tab ${selectedFilter === 'recognized' ? 'active' : ''}`}
                    onClick={() => handleFilterChange('recognized')}
                >
                    Recognized
                    <span className="filter-count">{faces.filter(f => f.status === 'recognized').length}</span>
                </button>
                <button 
                    className={`filter-tab ${selectedFilter === 'unrecognized' ? 'active' : ''}`}
                    onClick={() => handleFilterChange('unrecognized')}
                >
                    Unrecognized
                    <span className="filter-count">{faces.filter(f => f.status === 'unrecognized').length}</span>
                </button>
                <button 
                    className={`filter-tab ${selectedFilter === 'flagged' ? 'active' : ''}`}
                    onClick={() => handleFilterChange('flagged')}
                >
                    Flagged
                    <span className="filter-count">{faces.filter(f => f.status === 'flagged').length}</span>
                </button>
            </div>

            {/* Main Content */}
            <div className="fr-content">
                {/* All Detected Faces Section */}
                <div className="faces-section">
                    <div className="section-header">
                        <h2>All Detected Faces</h2>
                        <span className="section-count">{filteredFaces.length} images</span>
                    </div>

                    {/* Faces Grid */}
                    <div className="faces-grid">
                        {filteredFaces.map((face) => (
                            <div 
                                key={face.id} 
                                className={`face-card ${face.status}`}
                                onClick={() => setSelectedImage(face)}
                            >
                                {/* Image Container */}
                                <div className="face-image-container">
                                    <img 
                                        src={face.thumbnail} 
                                        alt={`Face ${face.id}`}
                                        className="face-image"
                                    />
                                    {/* Status Badge */}
                                    <div className={`face-status-badge ${face.status}`}>
                                        {face.status === 'recognized' && '✓'}
                                        {face.status === 'unrecognized' && '?'}
                                        {face.status === 'flagged' && '!'}
                                    </div>
                                    {/* Confidence Ring */}
                                </div>

                                {/* Face Info */}
                                <div className="face-info">
                                    <div className="face-name">
                                        {face.name}
                                        {face.status === 'recognized' && (
                                            <span className="verified-badge" title="Verified Identity">✓</span>
                                        )}
                                    </div>
                                    
                                    {/* Timestamp */}
                                    <div className="face-timestamp">
                                        <span className="timestamp-icon">🕒</span>
                                        <div className="timestamp-details">
                                            <span className="timestamp-relative">{formatTimestamp(face.timestamp)}</span>
                                            <span className="timestamp-absolute">
                                                {formatDate(face.timestamp)} • {formatTime(face.timestamp)}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Location */}

                                    {/* Confidence Bar */}
                                    <div className="confidence-bar">
                                        <div 
                                            className="confidence-fill"
                                            style={{ 
                                                width: `${face.confidence}%`,
                                                backgroundColor: face.confidenceColor
                                            }}
                                        ></div>
                                        <span className="confidence-text">{face.confidence}% match</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Image Preview Modal */}
                {selectedImage && (
                    <div className="preview-modal" onClick={() => setSelectedImage(null)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <button className="modal-close" onClick={() => setSelectedImage(null)}>×</button>
                            
                            <div className="modal-image-container">
                                <img 
                                    src={selectedImage.image} 
                                    alt={`Face ${selectedImage.id}`}
                                    className="modal-image"
                                />
                                <div className={`modal-status-badge ${selectedImage.status}`}>
                                    {selectedImage.status === 'recognized' && '✓ Recognized'}
                                    {selectedImage.status === 'unrecognized' && '? Unrecognized'}
                                    {selectedImage.status === 'flagged' && '! Flagged'}
                                </div>
                            </div>

                            <div className="modal-details">
                                <h2>{selectedImage.name}</h2>
                                
                                <div className="modal-detail-grid">
                                    <div className="modal-detail-item">
                                        <span className="detail-label">Date & Time</span>
                                        <span className="detail-value">
                                            {selectedImage.timestamp.toLocaleString('en-US', {
                                                weekday: 'long',
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                                second: '2-digit'
                                            })}
                                        </span>
                                    </div>

                                    <div className="modal-detail-item">
                                        <span className="detail-label">Location</span>
                                        <span className="detail-value">{selectedImage.location}</span>
                                    </div>

                                    <div className="modal-detail-item">
                                        <span className="detail-label">Confidence</span>
                                        <div className="modal-confidence">
                                            <div className="modal-confidence-bar">
                                                <div 
                                                    className="modal-confidence-fill"
                                                    style={{ 
                                                        width: `${selectedImage.confidence}%`,
                                                        backgroundColor: selectedImage.confidenceColor
                                                    }}
                                                ></div>
                                            </div>
                                            <span className="modal-confidence-text">{selectedImage.confidence}%</span>
                                        </div>
                                    </div>

                                    {selectedImage.recognizedAs && (
                                        <div className="modal-detail-item">
                                            <span className="detail-label">Recognized As</span>
                                            <span className="detail-value recognized-name">
                                                {selectedImage.recognizedAs}
                                                <span className="verified-badge-large">✓ Verified</span>
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <div className="modal-actions">
                                    <button className="modal-action-btn primary">
                                        <span>🔍</span>
                                        Enhance Image
                                    </button>
                                    <button className="modal-action-btn">
                                        <span>📥</span>
                                        Download
                                    </button>
                                    {selectedImage.status === 'unrecognized' && (
                                        <button className="modal-action-btn warning">
                                            <span>⚠️</span>
                                            Flag as Suspicious
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Live Activity Indicator */}
            <div className="live-indicator">
                <span className="pulse-dot"></span>
                <span>Camera 1: Live feed • Motion detected 2 min ago</span>
                <span className="camera-badge">ESP32-CAM</span>
            </div>
        </div>
    )
}

export default FaceRecognition