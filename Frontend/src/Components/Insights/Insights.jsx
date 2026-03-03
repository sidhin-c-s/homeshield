import React, { useState } from 'react'
import "./insights.css"

const Insights = () => {
    const [activeTab, setActiveTab] = useState('sensors')

    // Sensor data
    const sensors = [
        {
            id: 1,
            name: "MQ-2 Gas Sensor",
            type: "Gas Leak Detection",
            description: "The MQ-2 is a semiconductor gas sensor that detects concentrations of combustible gases in the air. It operates on the principle of conductivity change when gas molecules interact with its tin dioxide (SnO2) sensing layer.",
            working: "When target gases come into contact with the sensing element, the sensor's conductivity increases proportionally to the gas concentration. A simple voltage divider circuit converts this resistance change into an analog voltage reading, which is processed by the Arduino Uno to determine gas levels and trigger alerts when thresholds are exceeded.",
            detection: ["LPG", "Propane", "Hydrogen", "Methane", "Smoke"],
            range: "300 - 10,000 ppm",
            voltage: "5V DC",
            image: "📡",
            color: "#3b82f6"
        },
        {
            id: 2,
            name: "Flame Sensor",
            type: "Fire Detection",
            description: "This infrared flame sensor detects the presence of fire or flame by sensing infrared light emitted by flames in the 760-1100nm wavelength range.",
            working: "The sensor uses a YG1006 NPN silicon phototransistor that responds to infrared radiation. When a flame is present, the IR intensity increases, causing the phototransistor to conduct more current. The sensor module includes a comparator circuit (LM393) that provides both digital and analog outputs, allowing for adjustable sensitivity and threshold-based triggering.",
            detection: ["Open flames", "Fire sources", "IR radiation"],
            range: "Up to 100cm (adjustable)",
            voltage: "3.3V - 5V DC",
            image: "🔥",
            color: "#ef4444"
        },
        {
            id: 3,
            name: "Water Level Sensor",
            type: "Flood Detection",
            description: "A water level sensor that detects the presence and level of water through exposed parallel conductors that change resistance when submerged.",
            working: "The sensor operates on the principle of conductivity - as water covers more of the sensor's exposed traces, the conductivity between them increases. This creates a variable resistance that produces an analog voltage output proportional to the water level. The Arduino reads this voltage and can determine flood conditions based on configured thresholds.",
            detection: ["Water presence", "Water level", "Flood conditions"],
            range: "0 - 4cm depth",
            voltage: "3.3V - 5V DC",
            image: "💧",
            color: "#06b6d4"
        },
        {
            id: 4,
            name: "Calibrated Vibration Sensor",
            type: "Earthquake Detection",
            description: "A high-sensitivity vibration sensor calibrated to detect seismic activity by measuring ground motion and vibrations characteristic of earthquakes.",
            working: "The sensor uses a piezoelectric element or MEMS accelerometer that generates electrical signals when subjected to mechanical stress from vibrations. The calibrated version includes signal conditioning circuitry that filters out normal ambient vibrations and only triggers on patterns matching seismic activity. Multiple axes of detection allow for determining vibration direction and intensity.",
            detection: ["Seismic waves", "Ground vibrations", "Tremors"],
            range: "0.5Hz - 50Hz frequency",
            voltage: "3.3V - 5V DC",
            image: "🌋",
            color: "#f59e0b"
        },
        {
            id: 5,
            name: "ESP32-CAM",
            type: "Facial Recognition System",
            description: "An ESP32-based camera module with onboard camera and microSD card slot, programmed for real-time facial detection and recognition for intruder identification.",
            working: "The ESP32-CAM captures video frames and processes them using embedded computer vision algorithms. It detects human faces, extracts facial features, and compares them against a database of known individuals. When an unrecognized face is detected, the system triggers an alert and can capture images for security logging. The module communicates wirelessly with the central Raspberry Pi for coordination and alert handling.",
            detection: ["Human faces", "Motion", "Intruders"],
            resolution: "UXGA (1600x1200)",
            voltage: "3.3V - 5V DC",
            image: "👤",
            color: "#8b5cf6"
        }
    ]

    // Hardware data
    const hardware = [
        {
            id: 1,
            name: "Arduino Uno",
            type: "Microcontroller Board",
            description: "The Arduino Uno is an open-source microcontroller board based on the Microchip ATmega328P. It serves as the primary data acquisition unit for analog sensors.",
            specs: [
                "Microcontroller: ATmega328P",
                "Operating Voltage: 5V",
                "Digital I/O Pins: 14 (6 PWM capable)",
                "Analog Input Pins: 6",
                "Flash Memory: 32 KB",
                "SRAM: 2 KB",
                "Clock Speed: 16 MHz"
            ],
            role: "Collects data from MQ-2, flame, water level, and vibration sensors. Processes analog readings and sends processed data to Raspberry Pi via serial communication.",
            image: "⚡",
            color: "#0077b6"
        },
        {
            id: 2,
            name: "Raspberry Pi",
            type: "Single-Board Computer",
            description: "The Raspberry Pi serves as the central hub, running the main application logic, database, and web server for the dashboard interface.",
            specs: [
                "Processor: Broadcom BCM2837",
                "RAM: 1GB - 8GB depending on model",
                "Storage: microSD card",
                "Connectivity: WiFi, Bluetooth, Ethernet",
                "GPIO Pins: 40",
                "USB Ports: 4",
                "Video/Audio: HDMI, 3.5mm jack"
            ],
            role: "Runs the main Python application that coordinates all sensors, processes ESP32-CAM data, maintains SQLite database, hosts the React dashboard, and manages LoRa communication for remote alerts.",
            image: "🍓",
            color: "#c41e3a"
        },
        {
            id: 3,
            name: "EByte LoRa E32 433T20D",
            type: "Wireless Communication Module",
            description: "A long-range wireless transceiver module operating in the 433MHz frequency band using LoRa modulation technology for reliable, low-power communication.",
            specs: [
                "Frequency: 433MHz",
                "Transmission Power: 20dBm (100mW)",
                "Range: Up to 3-5km (line of sight)",
                "Modulation: LoRa",
                "Interface: UART/TTL",
                "Data Rate: 0.3kbps - 19.2kbps",
                "Supply Voltage: 2.3V - 5.5V"
            ],
            role: "Enables wireless communication between the main system and remote alert stations. Provides reliable long-range transmission of sensor data and alerts even during power outages or internet disconnection.",
            image: "📶",
            color: "#10b981"
        }
    ]

    // System architecture data
    const architecture = [
        {
            layer: "Sensor Layer",
            components: "MQ-2, Flame Sensor, Water Level Sensor, Vibration Sensor, ESP32-CAM",
            description: "Physical sensors that continuously monitor environmental conditions and detect specific events.",
            icon: "🔍"
        },
        {
            layer: "Data Acquisition",
            components: "Arduino Uno, ESP32-CAM",
            description: "Microcontrollers that read sensor data, perform initial processing, and format data for transmission.",
            icon: "📊"
        },
        {
            layer: "Processing Layer",
            components: "Raspberry Pi (Python Application)",
            description: "Central processing unit that aggregates all sensor data, runs detection algorithms, and maintains the database.",
            icon: "⚙️"
        },
        {
            layer: "Communication",
            components: "LoRa E32 Module, WiFi/Ethernet",
            description: "Handles local wireless communication for remote alerts and internet connectivity for external notifications.",
            icon: "📡"
        },
        {
            layer: "Presentation",
            components: "React Dashboard (Web Interface)",
            description: "User-facing interface that displays real-time sensor data, historical trends, and system status.",
            icon: "🖥️"
        }
    ]

    return (
        <div className="insights-container">
            {/* Header with animated gradient */}
            <div className="insights-header">
                <h1 className="insights-title">
                    <span className="title-icon">🔬</span>
                    System Insights
                    <span className="title-icon">📊</span>
                </h1>
                <p className="insights-subtitle">
                    Technical deep-dive into the sensors and hardware powering your security system
                </p>
                <div className="header-decoration">
                    <div className="decoration-pulse"></div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="tab-navigation">
                <button 
                    className={`tab-button ${activeTab === 'sensors' ? 'active' : ''}`}
                    onClick={() => setActiveTab('sensors')}
                >
                    <span className="tab-icon">📡</span>
                    Sensors
                </button>
                <button 
                    className={`tab-button ${activeTab === 'hardware' ? 'active' : ''}`}
                    onClick={() => setActiveTab('hardware')}
                >
                    <span className="tab-icon">⚙️</span>
                    Hardware
                </button>
                <button 
                    className={`tab-button ${activeTab === 'architecture' ? 'active' : ''}`}
                    onClick={() => setActiveTab('architecture')}
                >
                    <span className="tab-icon">🏗️</span>
                    Architecture
                </button>
            </div>

            {/* Content Sections */}
            <div className="insights-content">
                {/* Sensors Tab */}
                {activeTab === 'sensors' && (
                    <div className="sensors-grid">
                        {sensors.map((sensor, index) => (
                            <div 
                                key={sensor.id} 
                                className="sensor-card"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="sensor-header" style={{ borderColor: sensor.color }}>
                                    <div className="sensor-icon" style={{ background: `linear-gradient(135deg, ${sensor.color}20, transparent)` }}>
                                        <span className="icon-large">{sensor.image}</span>
                                    </div>
                                    <div className="sensor-title">
                                        <h2>{sensor.name}</h2>
                                        <span className="sensor-type" style={{ color: sensor.color }}>{sensor.type}</span>
                                    </div>
                                </div>

                                <div className="sensor-body">
                                    <p className="sensor-description">{sensor.description}</p>
                                    
                                    <div className="sensor-working">
                                        <h3>How it works</h3>
                                        <p>{sensor.working}</p>
                                    </div>

                                    <div className="sensor-details">
                                        <div className="detail-grid">
                                            <div className="detail-item">
                                                <span className="detail-label">Detection:</span>
                                                <div className="detail-tags">
                                                    {sensor.detection.map(item => (
                                                        <span key={item} className="tag" style={{ background: `${sensor.color}20`, color: sensor.color }}>
                                                            {item}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="detail-item">
                                                <span className="detail-label">Range:</span>
                                                <span className="detail-value">{sensor.range}</span>
                                            </div>
                                            <div className="detail-item">
                                                <span className="detail-label">Voltage:</span>
                                                <span className="detail-value">{sensor.voltage}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="sensor-footer" style={{ background: `linear-gradient(90deg, ${sensor.color}10, transparent)` }}>
                                    <div className="sensor-status">
                                        <span className="status-dot" style={{ background: sensor.color }}></span>
                                        <span>Active in system</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Hardware Tab */}
                {activeTab === 'hardware' && (
                    <div className="hardware-grid">
                        {hardware.map((item, index) => (
                            <div 
                                key={item.id} 
                                className="hardware-card"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="hardware-header" style={{ borderColor: item.color }}>
                                    <div className="hardware-icon" style={{ background: `linear-gradient(135deg, ${item.color}20, transparent)` }}>
                                        <span className="icon-large">{item.image}</span>
                                    </div>
                                    <div className="hardware-title">
                                        <h2>{item.name}</h2>
                                        <span className="hardware-type" style={{ color: item.color }}>{item.type}</span>
                                    </div>
                                </div>

                                <div className="hardware-body">
                                    <p className="hardware-description">{item.description}</p>
                                    
                                    <div className="hardware-specs">
                                        <h3>Specifications</h3>
                                        <ul className="specs-list">
                                            {item.specs.map((spec, i) => (
                                                <li key={i}>
                                                    <span className="spec-bullet" style={{ background: item.color }}></span>
                                                    {spec}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="hardware-role">
                                        <h3>System Role</h3>
                                        <p>{item.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Architecture Tab */}
                {activeTab === 'architecture' && (
                    <div className="architecture-container">
                        <div className="architecture-diagram">
                            {architecture.map((layer, index) => (
                                <div 
                                    key={layer.layer} 
                                    className="architecture-layer"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="layer-number">{index + 1}</div>
                                    <div className="layer-content">
                                        <div className="layer-header">
                                            <span className="layer-icon">{layer.icon}</span>
                                            <h3>{layer.layer}</h3>
                                        </div>
                                        <p className="layer-components">{layer.components}</p>
                                        <p className="layer-description">{layer.description}</p>
                                    </div>
                                    {index < architecture.length - 1 && (
                                        <div className="layer-connector">
                                            <span className="connector-arrow">↓</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Summary Card */}
                        <div className="architecture-summary">
                            <h3>System Overview</h3>
                            <p>
                                This multi-layered architecture ensures reliable, real-time monitoring and alerting. 
                                Sensors continuously collect environmental data, which is processed by microcontrollers 
                                and aggregated by the central Raspberry Pi. The LoRa module provides robust wireless 
                                backup communication, while the React dashboard offers intuitive visualization and control.
                            </p>
                            <div className="summary-stats">
                                <div className="stat">
                                    <span className="stat-number">5</span>
                                    <span className="stat-label">Sensors</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-number">3</span>
                                    <span className="stat-label">Hardware Units</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-number">5</span>
                                    <span className="stat-label">Layers</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer Note */}
            <div className="insights-footer">
                <p>All sensors calibrated and tested • Real-time monitoring active • Data updated continuously</p>
            </div>
        </div>
    )
}

export default Insights