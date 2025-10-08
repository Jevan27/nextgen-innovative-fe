import React, { useState } from "react";
import { Search, ChevronDown, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "../../assets/nextgen_logo.svg";

export default function BlogNavbar() {
  const [activePage, setActivePage] = useState("Home");
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showCategoriesDropdown, setShowCategoriesDropdown] = useState(false);

  const navLinks = ["Home", "Articles", "Categories", "About Us"];
  const categories = ["Technology", "Lifestyle", "Business", "Health", "Travel"];

  const handleNavClick = (link) => {
    if (link === "Categories") {
      setShowCategoriesDropdown(!showCategoriesDropdown);
    } else {
      setActivePage(link);
      setShowCategoriesDropdown(false);
    }
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between py-0.5">
          {/* Logo - Left Column */}
          <div className="flex-shrink-0 py-2">
            <img
              src={logo}
              alt="BlogHub Logo"
              className="h-auto w-28 cursor-pointer hover:opacity-80 transition-opacity duration-200"
            />
          </div>

          {/* Navigation Links - Center Column */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div 
                key={link} 
                className="relative"
                onMouseEnter={() => link === "Categories" && setShowCategoriesDropdown(true)}
                onMouseLeave={() => link === "Categories" && setShowCategoriesDropdown(false)}
              >
                <Button
                  variant="ghost"
                  onClick={() => handleNavClick(link)}
                  className={`relative px-1 py-2 text-lg cursor-pointer font-semibold transition-all duration-200 group h-auto hover:bg-transparent ${
                    activePage === link
                      ? "text-black"
                      : "text-gray-600 hover:text-black"
                  }`}
                >
                  <span className="flex items-center gap-1">
                    {link}
                    {link === "Categories" && (
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showCategoriesDropdown ? 'rotate-180' : ''}`} />
                    )}
                  </span>
                  {activePage === link && (
                    <span
                      className="absolute bottom-0 left-0 w-full h-0.5 rounded-full"
                      style={{ backgroundColor: "#2bbca7" }}
                    />
                  )}
                  {activePage !== link && (
                    <span
                      className="absolute bottom-0 left-0 w-0 h-0.5 rounded-full group-hover:w-full transition-all duration-300"
                      style={{ backgroundColor: "#2bbca7" }}
                    />
                  )}
                </Button>

                {/* Categories Dropdown */}
                {link === "Categories" && showCategoriesDropdown && (
                  <div className="absolute top-full left-0 pt-2 z-50">
                    <div className="w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2">
                      {categories.map((category) => (
                        <button
                          key={category}
                          onClick={() => {
                            setActivePage("Categories");
                            setShowCategoriesDropdown(false);
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 transition-colors duration-150 hover:text-black"
                          style={{ backgroundColor: 'transparent' }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e6f7f4'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Search Icon/Box - Right Column */}
          <div className="flex items-center gap-2">
            {showSearch ? (
              <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-5 duration-300">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  className="px-4 py-2 w-64 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-200"
                  style={{ focusRingColor: '#2bbca7' }}
                  autoFocus
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setShowSearch(false);
                    setSearchQuery("");
                  }}
                  className="rounded-full hover:bg-gray-100 h-10 w-10 cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="w-5 h-5 text-gray-700" />
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowSearch(true)}
                className="rounded-full hover:bg-gray-100 h-10 w-10 cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-6 h-6 text-gray-700" />
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-700 hover:bg-gray-100"
              aria-label="Menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Button
                key={link}
                variant={activePage === link ? "default" : "ghost"}
                onClick={() => setActivePage(link)}
                className={`justify-start text-sm font-medium ${
                  activePage === link
                    ? "text-white hover:opacity-90"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                style={
                  activePage === link ? { backgroundColor: "#2bbca7" } : {}
                }
              >
                {link}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}