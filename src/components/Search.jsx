import { useState, useEffect } from "react"

export default function Search(props) {
    let label = ""
    const [input, setInput] = useState("")
    const [suggestions, setSuggestions] = useState([])
    const [skipSuggestions, setSkipSuggestions] = useState(false)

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

    useEffect(() => {
        if (skipSuggestions || input.length < 2) return

        const timeout = setTimeout(() => {
            let type = ""
            if (props.selection === 1) type = "track"
            else if (props.selection === 2) type = "artist"
            else if (props.selection === 3) type = "genre"
            else if (props.selection === 4) type = "mood"

            const encodedInput = encodeURIComponent(input)

            fetch(`http://localhost:3001/spotifyapi/autocomplete?q=${encodedInput}&type=${type}`)
                .then(res => res.json())
                .then(data => {
                    const unique = Array.from(new Set(data.results || []))
                    if (unique.length > 0) {
                        setSuggestions(unique);
                    } else {
                        setSuggestions(["No Results"]);
                    }
                    setSkipSuggestions(false)
                })
                .catch(err => {
                    console.error("Autocomplete error:", err)
                })
        }, 300)

        return () => clearTimeout(timeout)
    }, [input, skipSuggestions, props.selection])

    function getSongs(formData) {
        setSuggestions([])
        let type = ""
        if (props.selection === 1) type = "track"
        else if (props.selection === 2) type = "artist"
        else if (props.selection === 3) type = "genre"
        else if (props.selection === 4) type = "mood"

        const search = formData.get("search")
        fetch(`http://localhost:3001/ai/getsongs?input=${search}&type=${type}`)
            .then(res => res.json())
            .then(async data => {
                const fetchPromises = data.results.map(async pair => {
                    let cleanedArtist = ""

                    if (pair.artist) {
                        cleanedArtist = pair.artist.replace(/[\(\[\{]?(ft\.?|feat\.?|featuring).*$/gi, "").trim()
                    }
                    try {
                        const res = await fetch(`http://localhost:3001/api/getinfo?song=${pair.song}&artist=${cleanedArtist}`)
                        if (!res.ok) {
                            console.warn(`Skipping: No match for "${pair.song}" by "${cleanedArtist}"`)
                            return null
                        }

                        const linkData = await res.json()
                        if (!linkData.results || !linkData.results.link) {
                            console.warn(`Skipping: Incomplete data for "${pair.song}" by "${cleanedArtist}"`)
                            return null
                        }

                        return {
                            song: linkData.results.songName,
                            artist: linkData.results.artistName,
                            link: linkData.results.link,
                            albumCover: linkData.results.albumCover
                        }
                    }
                    catch (err) {
                        console.error("Error fetching track info:", err)
                        return null
                    }
                })
                const finalResults = (await Promise.all(fetchPromises)).filter(Boolean)
                props.handleGetSongs(finalResults)
            })
    }

    return (
        <>
            <div className={`navbar ${props.page === "search" ? "fade-in-navbar" : "fade-out-navbar"}`}>
                <img src={props.songChefLogo}></img>
                <h2>The Song Chef</h2>
            </div>
            <button className="back-btn" onClick={() => {
                setInput("")
                setSuggestions([])
                props.onClick()
                props.hideResults()
            }}>Back</button>
            <form>
                <label htmlFor="search">{label}</label>
                <div className="autocomplete-wrapper">
                    <div className="input-wrapper">
                        <input
                            type="text"
                            id="search"
                            name="search"
                            value={input}
                            onChange={e => {
                                setInput(e.target.value)
                                setSkipSuggestions(false)
                            }}
                        />

                        {suggestions.length > 0 && (
                            <div className="autocomplete-list">
                                {suggestions.map((item, i) => (
                                    <div
                                        key={i}
                                        className="autocomplete-item"
                                        onClick={() => {
                                            setInput(item)
                                            setSuggestions([])
                                            setSkipSuggestions(true)
                                        }}
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <button formAction={getSongs}>Get songs</button>
                </div>
            </form>
        </>
    )
} 
