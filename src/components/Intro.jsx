import { motion } from "motion/react"

export default function Intro(props) {
    return (
        <div className={`intro-section ${props.page !== "intro" ? "slide-up" : ""}`}>
            <h1 className="fade-animation">The Song Chef</h1>
            <motion.img className="pulsing-image"
                src={props.songChefLogo}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                    opacity: 1,
                    scale: [0, 1.5, 1],
                }}
                transition={{
                    duration: 0.8,
                }}
            />
            <button className="fade-animation" onClick={props.onClick}>Enter the Kitchen 👨‍🍳</button>
        </div>
    )
}