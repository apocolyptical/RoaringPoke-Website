import { Routes,Route } from "react-router";
import NavBar from "./Components/NavBar";
import Home from "./Routes/Home";
import About from "./Routes/About";
import Contacts from "./Routes/Contacts";
import Pokemon from "./Routes/Pokemon";
import Abilities from "./Routes/Abilities";
import NotFound from "./Routes/NotFound";

import { useState, useEffect } from "react";
import Videos from "./Routes/Videos";
import Cats from "./Routes/Cats";

function App() {

    const getUsersTheme = () => {
        const theme = localStorage.getItem("MY_THEME")
        return theme ? JSON.parse(theme) : "light"
    }

    const [theme, setTheme] = useState(getUsersTheme);

    useEffect(() => {
        const usedTheme = window.localStorage.getItem('MY_THEME');
        if (usedTheme !== null) setTheme(JSON.parse(usedTheme));
    }, [])

    useEffect(() => {
        window.localStorage.setItem('MY_THEME', JSON.stringify(theme));
    }, [theme])

    return(
        <>
            <div className="min-h-screen flex flex-col">
                <NavBar
                theme={theme}
                onThemeChanged={() => setTheme(theme === "light" ? "dark" : "light")}
                />
                <Routes>
                    <Route path="/" element={<Home theme={theme} />}/>
                    <Route path="/about" element={<About theme={theme} />}/>
                    <Route path="/contacts" element={<Contacts theme={theme} />}/>
                    <Route path="/pokemon/:pokeName" element={<Pokemon theme={theme} />}/>
                    <Route path="/abilities" element={<Abilities theme={theme} />}/>
                    <Route path="/videos" element={<Videos theme={theme} />}/>
                    <Route path="/cats" element={<Cats theme={theme} />}/>
                    <Route path="*" element={<NotFound theme={theme} />}/>
                </Routes>
            </div>
        </>
    )
}

export default App;