import { useState } from 'react';
import { motion } from "motion/react"
import songChefLogo from "./images/song-chef-logo.png"

export default function App() {
  const [showHome, setShowHome] = useState(false);

  const handleClick = () => {
    setShowHome(true)
  }

  return (
    <div className="app-container">
      <div className={`intro-section ${showHome ? "slide-up" : ""}`}>
        <h1 className="fade-animation">The Song Chef</h1>
        <motion.img className="pulsing-image"
          src={songChefLogo}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: 1,
            scale: [0, 1.5, 1],
          }}
          transition={{
            duration: 0.8,
          }}
        />
        <button className="fade-animation" onClick={handleClick}>Enter the Kitchen 👨‍🍳</button>
      </div>
      <div className={`home-section ${showHome ? "slide-in" : ""}`}>
        <div className={`navbar ${showHome ? "fade-navbar" : ""}`}>
          <img src={songChefLogo}></img>
          <h2>The Song Chef</h2>
        </div>
        <h1>Welcome to the Kitchen.</h1>
        <h1>The Song Chef should recommend...</h1>
        <div className="btn-container">
          <div className="btn-div">
            <button>Similar Songs</button>
            <button>Similar Artists</button>
          </div>
          <div className="btn-div">
            <button>Songs from a Genre</button>
            <button>Songs Based on Your Mood</button>
          </div>
        </div>
      </div>
    </div>
  )
}
