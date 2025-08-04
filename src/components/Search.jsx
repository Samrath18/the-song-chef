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

        let type = ""
        if (props.selection === 1) type = "track"
        else if (props.selection === 2) type = "artist"
        else if (props.selection === 3) type = "genre"
        else if (props.selection === 4) type = "mood"

        fetch(`http://localhost:3001/api/autocomplete?q=${input}&type=${type}`)
            .then(res => res.json())
            .then(data => {
                const unique = Array.from(new Set(data.results || []))
                setSuggestions(unique)
                setSkipSuggestions(false)
            })
    }, [input, props.selection])

    function getSongs(formData) {
        let type = ""
        if (props.selection === 1) type = "track"
        else if (props.selection === 2) type = "artist"
        else if (props.selection === 3) type = "genre"
        else if (props.selection === 4) type = "mood"

        const search = formData.get("search")
        fetch(`http://localhost:3001/ai/getsongs?input=${search}&type=${type}`)
            .then(res => res.json())
            .then(data => {
                console.log(data)
            })
    }

    return (
        <div className={`search-section ${props.page === "search" ? "slide-in" : ""}`}>
            <div className={`navbar ${props.page === "search" ? "fade-in-navbar" : "fade-out-navbar"}`}>
                <img src={props.songChefLogo}></img>
                <h2>The Song Chef</h2>
            </div>
            <button className="back-btn" onClick={() => {
                setInput("")
                setSuggestions([])
                props.onClick()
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
        </div>
    )
} 
