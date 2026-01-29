import { NavLink } from "react-router";
import SLogo from "./sLogo";
import { useEffect, useState, useRef } from "react";


export function NavBar(){
    let isSmallView = true
    const [isSideBarVisible, setIsSideBarVisible] = useState(false);
    const sidebarRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
          const target = event.target as Node;
          if (
            sidebarRef.current &&
            !sidebarRef.current.contains(target) &&
            buttonRef.current &&
            !buttonRef.current.contains(target)
          ) {
            setIsSideBarVisible(false);
          }
        }

        document.addEventListener("mouseup", handleClickOutside);
        return () => document.removeEventListener("mouseup", handleClickOutside);
    }, [])


    let sideBar = <div ref={sidebarRef}
      className={`fixed top-0 z-99  w-25  md:w-50  absolute max-h-dvh  bg-gray-100 border-1 border-[#db603b] 
      
      transform transition-transform duration-000 ease-linear
              ${isSideBarVisible ? "translate-x-0 " : "-translate-x-full"}`}
      >
        <aside className="w-25  md:w-50  bg-gray-900 text-white absolute  h-screen py-4">
          <nav className="flex justify-center flex-wrap px-4 py-8 space-y-3 pt-15">
            
            <a href="#" className="flex items-center px-4 py-2 hover:bg-gray-800 rounded">
              <svg className="w-6 h-6 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m0-4a4 4 0 100-8 4 4 0 000 8zm6 4a4 4 0 100-8 4 4 0 000 8z"/></svg>
              <span className="hidden md:inline">Team</span>
            </a>
            <a href="#" className="flex items-center px-4 py-2 hover:bg-gray-800 rounded">
              <svg
                  className="w-6 h-6 mr-3 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
              >
                  <path d="M9 17v-6h13v6M9 5v6h13V5M3 6h.01M3 12h.01M3 18h.01" />
              </svg>
              {/* Hide on small screens, show from md and up */}
              <span className="hidden md:inline">Projects</span>
            </a>
            <a href="#" className="flex items-center px-4 py-2 hover:bg-gray-800 rounded">
              <svg className="w-6 h-6 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3M3 11h18M5 19h14a2 2 0 002-2v-7H3v7a2 2 0 002 2z"/></svg>
              <span className="hidden md:inline">Calendar</span>
            </a>
            <a href="#" className="flex items-center px-4 py-2 hover:bg-gray-800 rounded">
              <svg className="w-6 h-6 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 20h9M12 4h9M3 4h.01M3 20h.01M3 12h18"/></svg>
              <span className="hidden md:inline">Documnets</span>
            </a>
            <a href="#" className="flex items-center px-4 py-2 hover:bg-gray-800 rounded">
              <svg className="w-6 h-6 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 17v-6h13v6M9 5v6h13V5M3 6h.01M3 12h.01M3 18h.01"/></svg>
              <span className="hidden md:inline">Reports</span>
            </a>
          </nav>

          

          <div className="flex justify-center">
            <div className="absolute bottom-20 p-2  ">
            <a href="#" className="flex items-center text-sm text-gray-400 hover:text-white">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3M20 12a8 8 0 11-16 0 8 8 0 0116 0z"/></svg>
              <span className="hidden md:inline">Settings</span>
            </a>
          </div>
          </div>
        </aside>

  <main className="flex-1 p-6">
  </main>
</div>

return <>
    <button ref={buttonRef}
    onClick={() => setIsSideBarVisible(!isSideBarVisible)}
    className="fixed top-0 z-100 absolute mx-2 my-2 w-21  font-extrabold ">
       <SLogo/>
    </button>
    
    {isSideBarVisible && sideBar}
    </>
}