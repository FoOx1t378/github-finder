import React from 'react'
import { Link } from 'react-router-dom'
import logo from "./../img/github.svg"

const Navbar = () => {
    return (
        <>
            <div className="header">
                <div className="container">
                    <div className="header__nav">
                        <Link to="/" className='logo'> <img src={logo} alt="" /> GitHub Finder </Link>
                        <ul className="header__nav_list">
                            <li className="header__nav_list_item">
                                <Link to="/" className='header__nav_list_item_link'> Home </Link>
                            </li>
                            <li className="header__nav_list_item">
                                <Link to="/About" className='header__nav_list_item_link'> About </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar