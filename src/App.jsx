import { useState } from 'react';
import songChefLogo from "./images/song-chef-logo.png"
import Intro from "./components/Intro"
import Home from "./components/Home"
import Search from "./components/Search"
import Results from "./components/Results"

export default function App() {
  const [page, setPage] = useState("intro");
  const [selection, setSelection] = useState(0)
  const [showResults, setShowResults] = useState(false)
  const [resultsContent, setResultsContent] = useState([])

  function handleGetSongs(arr) {
    setShowResults(true)
    setResultsContent(arr)
    console.log(arr)
  }

  function hideResults() {
    setShowResults(false)
  }

  return (
    <div className="app-container">
      <Intro page={page} songChefLogo={songChefLogo} onClick={() => setPage("home")} />
      <Home page={page} songChefLogo={songChefLogo} onClick={(num) => {
        setPage("search")
        setSelection(num)
      }} />
      <div className={`search-section ${page === "search" ? "slide-in" : ""}`}>
        <Search
          page={page}
          selection={selection}
          songChefLogo={songChefLogo}
          handleGetSongs={handleGetSongs}
          hideResults={hideResults}
          onClick={() => setPage("home")} />

        <div className="results-grid">
          {showResults && resultsContent.map(({ song, artist, link, albumCover }, index) => (
            <Results key={index} song={song} artist={artist} link={link} albumCover={albumCover}/>
          ))}
        </div>
      </div>
    </div>
  )
}
