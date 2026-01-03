import { IoMdClose } from "react-icons/io";

const MobileMenu = ({ links, handleClick, active, setIsOpen }) => {
  return (
    <div className="w-full h-full flex flex-col">
      {/* Close button */}
      <div className="flex justify-end p-6">
        <button
          onClick={() => setIsOpen(false)}
          className="p-2 rounded-lg bg-slate-900/50 hover:bg-slate-900 transition-all duration-300 group"
          aria-label="Close menu"
        >
          <IoMdClose className="text-2xl text-cyan-400 group-hover:text-white group-hover:rotate-90 transition-all duration-300" />
        </button>
      </div>

      {/* Navigation links */}
      <nav className="flex-1 overflow-y-auto px-6 py-4">
        <ul className="space-y-2">
          {links.map((link, index) => (
            <li key={index}>
              <button
                onClick={() => handleClick(link)}
                className={`w-full text-left px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-between group ${
                  active === link
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30"
                    : "text-gray-300 hover:bg-slate-900/50 hover:text-white"
                }`}
              >
                <span>{link}</span>
                {active === link ? (
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                ) : (
                  <svg
                    className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

     
    </div>
  );
};

export default MobileMenu;