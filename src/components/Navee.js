import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";


export default function Navee({movies,setmovies}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const [showSearch, setShowSearch] = useState(false);

  return (
    <div className={scrolled ? "nave scrolled" : "nave"}>
        <Link to="/">
          <img src='logo.png' alt='logo'className='logo' />
        </Link>
        <div className='naveitems'>
        <ul>
            <li>Welcome</li>
            <li>Series</li>
            <li>Movies</li>
            <li>Games</li>
            <li>New Products</li>
            <li>My List</li>
            <li>Explore by Languages</li>
        </ul>
        </div>
        <div className='naveright'>
          {showSearch && (
          <input
            type="text"
            placeholder="    Search..."
            className="search-input"
            onChange={(e) => setmovies(text=> text.filter(item=> item.name.toLowerCase().includes(e.target.value.toLowerCase())))}
          /> 
        )}
        <img src='search.svg' alt='search icon' className='profile' 
        onClick={() => setShowSearch(!showSearch)}
          style={{ cursor: "pointer" }}/>


        <img src='notification.svg' alt='notification icon' className='profile'/>
        <div className='profile'>
        <img src='profile.jpg' alt='profile icon' className='profile1'/>
        <img src='triangle.svg' alt='profile icon' className='triangle'/>
        </div>
        </div>
        
        

    </div>
  )
}

