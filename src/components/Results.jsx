import spotifyLogo from "../images/spotify-logo.png"

export default function Results(props) {
    return (
        <div className="result-block">
            <div className="result-text">
                <h5 className="result-song-name">{props.song}</h5>
                <h5 className="result-artist-name">{props.artist}</h5>
                <a href={props.link} target="_blank" rel="noopener noreferrer">
                    <img src={spotifyLogo} className="spotify-btn"></img>
                </a>
            </div>
            <img className="album-cover" src={props.albumCover}></img>
        </div>
    )
}