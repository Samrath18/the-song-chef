import { useState } from 'react';
import songChefLogo from "./images/song-chef-logo.png"
import Intro from "./components/Intro"
import Home from "./components/Home"
import Search from "./components/Search"

export default function App() {
  const [page, setPage] = useState("intro");
  const [selection, setSelection] = useState(0)

  return (
    <div className="app-container">
      <Intro page={page} songChefLogo={songChefLogo} onClick={() => setPage("home")} />
      <Home page={page} songChefLogo={songChefLogo} onClick={(num) => {
        setPage("search")
        setSelection(num)
      }} />
      <Search page={page} selection={selection} songChefLogo={songChefLogo} onClick={() => setPage("home")} />
    </div>
  )
}
