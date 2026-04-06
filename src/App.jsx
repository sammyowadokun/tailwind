import { useState } from "react";
 
function App() {

  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  return (
    <div className={`${theme} min-h-screen text-slate-900 dark:bg-background dark:text-primary` }>
      {/* [NavBar] */}
      <div className="flex items-center justify-between p-5">
        <div className="font-bold">Logo</div>

        {/* [ Desktop Nav] */}
        <div className="hidden sm:flex gap-10">
          <span className="">Home</span>
          <span className="">About</span>
          <span className="">Contact</span>

          <button className="px-4 py-3 bg-slate-500 text-white rounded"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")} >
              {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </div>

        <button className="nav-hamburger sm:hidden">
          <svg className="cursor-pointer fill-slate-900 dark:fill-white" onClick={() => setOpen(!open)} 
              width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect y="4" width="24" height="2.5" rx="1.25" />
            <rect y="10.75" width="24" height="2.5" rx="1.25" />
            <rect y="17.5" width="24" height="2.5" rx="1.25" />
          </svg>
        </button>

      </div>

      {/* [ Mobile Nav] */}
        {open && (
          <div className="flex flex-col items-center gap-5 bg-slate-0 
             dark:bg-background dark:text-white p-4 sm:hidden">
            <span className="">Home</span>
            <span className="">About</span>
            <span className="">Contact</span>

            <button className="px-4 py-3 bg-slate-500 text-white rounded"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")} >
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
          </div>
        )}


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 
          text-white dark:bg-background dark:text-white text-center text-semibold p-6 gap-6">
        <div className="bg-slate-500 p-4 rounded-xl hover:bg-slate-700 hover:scale-105 transition-all duration-700">Feature One</div>
        <div className="bg-slate-500 p-4 rounded-xl hover:bg-slate-700 hover:scale-105">Feature Two</div>
        <div className="bg-slate-500 p-4 rounded-xl hover:bg-slate-700">Feature Three</div>
        <div className="bg-slate-500 p-4 rounded-xl hover:bg-slate-700">Feature Four</div>
        <div className="bg-slate-500 p-4 rounded-xl hover:bg-slate-700">Feature Five</div>
        <div className="bg-slate-500 p-4 rounded-xl hover:bg-slate-700">Feature Six</div>
      </div>
    </div>
  )
}
 
export default App