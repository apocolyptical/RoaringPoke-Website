import { useState } from "react";
import { Link } from "react-router-dom";

function NavBar(props) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`${props.theme} bg-white dark:bg-slate-800 z-10`}>
      <div className="flex position: fixed top-0 w-screen items-center justify-between h-12 p-4 bg-Pokeball-Top text-slate-900 dark:bg-Duskball-Top dark:text-white">
        <div className="w-105">Logo</div>
        
        <div className="flex bg-white dark:bg-Duskball-Circle border border-black rounded-3xl min-h-12 min-w-12 items-center justify-center">
          <div className="bg-white dark:bg-Duskball-Circle border border-black rounded-3xl min-h-8 min-w-8"></div>
        </div>
        {/* Desktop Nav*/}
        <div className="hidden sm:flex gap-2 w-105 text-white">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contacts">Contacts</Link>
          <Link to="/pokemon/null">Pokemon</Link>
          <Link to="/abilities">Abilities</Link>
          <Link to="/videos">Videos</Link>
          <Link to="/cats">Cats</Link>
          <button 
          className="cursor-pointer"
          onClick={() => {props.onThemeChanged()}}>
          {props.theme === "light" ? "☀️ " : "🌙"}
          </button>
        </div>

        <div className="flex sm:hidden w-105 justify-end">
          <button className="sm:hidden text-xl hover:cursor-pointer" onClick={() => setOpen(!open)}>≡</button>
        </div>

      </div>

      {/* Mobile Nav*/}
        {open && (
        <div className="flex position: fixed top-12 w-screen z-2 flex-col items-center divide-y-2 divide-Duskball-Circle bg-Pokeball-Top text-slate-900 dark:bg-Duskball-Darker-Top dark:text-white sm:hidden gap-2 pt-12">
          <Link onClick={() => setOpen(!open)} to="/">Home</Link>
          <Link onClick={() => setOpen(!open)} to="/about">About</Link>
          <Link onClick={() => setOpen(!open)} to="/contacts">Contacts</Link>
          <Link onClick={() => setOpen(!open)} to="/pokemon/null">Pokemon</Link>
          <Link onClick={() => setOpen(!open)} to="/abilities">Abilities</Link>
          <Link onClick={() => setOpen(!open)} to="/videos">Videos</Link>
          <button 
          className="cursor-pointer pb-3"
          onClick={() => {props.onThemeChanged();}}>
          {props.theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
        )}

      {/*<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 p-4 text-white font-bold text-2xl sm:text-lg text-center">
        <div className="bg-slate-500 hover:bg-slate-600 hover:scale-105 hover:cursor-pointer rounded-xl p-4 transition-all duration-200">Feature 1</div>
        <div className="bg-slate-500 hover:bg-slate-600 hover:scale-105 hover:cursor-pointer rounded-xl p-4 transition-all duration-200">Feature 2</div>
        <div className="bg-slate-500 hover:bg-slate-600 hover:scale-105 hover:cursor-pointer rounded-xl p-4 transition-all duration-200">Feature 3</div> 
        <div className="bg-slate-500 hover:bg-slate-600 hover:scale-105 hover:cursor-pointer rounded-xl p-4 transition-all duration-200">Feature 4</div>
        <div className="bg-slate-500 hover:bg-slate-600 hover:scale-105 hover:cursor-pointer rounded-xl p-4 transition-all duration-200">Feature 5</div>
        <div className="bg-slate-500 hover:bg-slate-600 hover:scale-105 hover:cursor-pointer rounded-xl p-4 transition-all duration-200">Feature 6</div>
      </div>*/}
    </div>
  )
}

export default NavBar
