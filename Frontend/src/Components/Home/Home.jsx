import React from 'react'
import './home.css'

const Home = () => {
  return (
    <div className="Home">
        <div className="section section-1">
            <span className='big-heading'>The Future of <span className="colored-text">Security</span></span>
            <span className="smaller-text">Keep your homes protected <span className='bold-text'>the smart way.</span></span>
        </div>

        <div className="circle-1"></div>
        <div className="circle-2"></div>
        <div className="circle-3"></div>

        <div className="section section-2">
            <span className='smaller-heading'>What we do:</span>
            <span className="paragraph-text">
                Home safety and security have become increasingly vital
                in modern living environments, where potential hazards
                such as gas leaks, fire outbreaks, flooding, earthquakes, and
                unauthorized intrusions pose significant risks.
                <br />
                <br />
                Using cutting-edge IoT sensors, we have created an integrated home monitoring and danger alert system the efficiently collects, processes, and communicates data from multiple sensors to provide real-time safety alerts.
            </span>
        </div>
    </div>
  )
}

export default Home