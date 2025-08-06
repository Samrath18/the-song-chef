export default function Results(props) {
    return (
        <>
            <h2>{props.song}</h2>
            <h3>{props.artist}</h3>
            <a href={props.link} target="_blank" rel="noopener noreferrer">
                <button>View on Spotify</button>
            </a>
        </>
    )
}