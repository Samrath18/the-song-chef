export default function Home(props) {
        
    return (
        <div className={`home-section ${props.page === "home" ? "slide-in" : props.page === "search" ? "slide-up" : ""}`}>
            <div className={`navbar ${props.page === "home" ? "fade-in-navbar" : "fade-out-navbar"}`}>
                <img src={props.songChefLogo}></img>
                <h2>The Song Chef</h2>
            </div>
            <h1>Welcome to the Kitchen.</h1>
            <h1>The Song Chef should recommend...</h1>
            <div className="btn-container">
                <div className="btn-div">
                    <button onClick={() => props.onClick(1)}>Similar Songs</button>
                    <button onClick={() => props.onClick(2)}>Songs from an Artist</button>
                </div>
                <div className="btn-div">
                    <button onClick={() => props.onClick(3)}>Songs from a Genre</button>
                    <button onClick={() => props.onClick(4)}>Songs Based on Your Mood</button>
                </div>
            </div>
        </div>
    )
}