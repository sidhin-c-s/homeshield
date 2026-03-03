import React from 'react'
import "./aboutus.css"

const AboutUs = () => {
    // Team members data with placeholder information
    const teamMembers = [
        {
            id: 1,
            name: "Karthik H",
            class: "Computer Science Engineering",
            rollNo: "74",
            photo: "https://via.placeholder.com/150/2a3f5e/ffffff?text=AJ",
            department: "IoT Development and Web",
            email: "alex.j@university.edu"
        },
        {
            id: 2,
            name: "Sidhinchandran C S",
            class: "Computer Science Engineering",
            rollNo: "110",
            photo: "https://via.placeholder.com/150/3a4f6e/ffffff?text=SC",
            department: "App Development and Backend",
            email: "sarah.c@university.edu"
        },
        {
            id: 3,
            name: "Mohammed Rishal",
            class: "Computer Science Engineering",
            rollNo: "88",
            photo: "https://via.placeholder.com/150/4a5f7e/ffffff?text=MR",
            department: "Frontend Development",
            email: "michael.r@university.edu"
        },
        {
            id: 4,
            name: "Nived Krishna A",
            class: "Computer Science Engineering",
            rollNo: "97",
            photo: "https://via.placeholder.com/150/5a6f8e/ffffff?text=EW",
            department: "App Development",
        }
    ]

    return (
        <div className="about-container">
            {/* Header Section */}
            <div className="about-header">
                <h1 className="about-title">Meet Our Team</h1>
                <p className="about-subtitle">Talented individuals working together to build amazing experiences</p>
                <div className="header-decoration"></div>
            </div>

            {/* Team Stats */}
            <div className="stats-container">
                <div className="stat-card">
                    <span className="stat-number">{teamMembers.length}</span>
                    <span className="stat-label">Team Members</span>
                </div>
                <div className="stat-card">
                    <span className="stat-number">CSE</span>
                    <span className="stat-label">Department</span>
                </div>
                <div className="stat-card">
                    <span className="stat-number">2</span>
                    <span className="stat-label">Projects</span>
                </div>
            </div>

            {/* Team Grid */}
            <div className="team-grid">
                {teamMembers.map((member) => (
                    <MemberCard key={member.id} member={member} />
                ))}
            </div>

            {/* Footer Note */}
            <div className="about-footer">
                <p>© 2026 University Team · All rights reserved · Placeholder information for demonstration</p>
            </div>
        </div>
    )
}

const MemberCard = ({ member }) => {
    return (
        <div className="member-card">
            {/* Photo Container */}
            <div className="photo-container">
                <img 
                    src={member.photo} 
                    alt={member.name}
                    className="member-photo"
                />
                <div className="photo-overlay">
                    <span className="view-profile">View Profile</span>
                </div>
            </div>

            {/* Member Info */}
            <div className="member-info">
                <h2 className="member-name">{member.name}</h2>
                <p className="member-department">{member.department}</p>
                
                <div className="details-container">
                    <div className="detail-item">
                        <span className="detail-icon">📚</span>
                        <span className="detail-text">{member.class}</span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-icon">🔢</span>
                        <span className="detail-text">Roll No: {member.rollNo}</span>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default AboutUs