export default function Intro(props) {
    let label = ""

    if (props.selection === 1) {
        label = "Enter a song:"
    }
    else if (props.selection === 2) {
        label = "Enter an artist:"
    }
    else if (props.selection === 3) {
        label = "Enter a genre:"
    }
    else if (props.selection === 4) {
        label = "Enter your mood:"
    }

    return (
        <div className={`search-section ${props.page === "search" ? "slide-in" : ""}`}>
            <div className={`navbar ${props.page === "search" ? "fade-in-navbar" : "fade-out-navbar"}`}>
                <img src={props.songChefLogo}></img>
                <h2>The Song Chef</h2>
            </div>
            <button className="back-btn" onClick={props.onClick}>Back</button>
            <form>
                <label htmlFor="search">{label}</label>
                <div>
                    <input type="text" id="search" name="search" />
                    <button type="submit">Get songs</button>
                </div>
            </form>
        </div>
    )
}