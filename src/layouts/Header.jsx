import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { NavLink } from 'react-router-dom';
export default function Header() {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm position-sticky top-0 z-1">
            <div className="container">

                {/* Logo */}
                <a className="navbar-brand fw-bold" href="#">
                    ShopEase
                </a>

                {/* Toggle button (for mobile) */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navbar content */}
                <div className="collapse navbar-collapse" id="navbarContent">

                    {/* Links */}
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-3">
                        <li className="nav-item">
                            <NavLink to={'/'} className="nav-link ">Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to={'/products'} className="nav-link" >Shop</NavLink>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Categories</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Contact</a>
                        </li>
                    </ul>

                    {/* Search bar */}
                    <form className="d-flex me-3">
                        <input
                            className="form-control me-2"
                            type="search"
                            placeholder="Search products..."
                        />
                        <button className="btn btn-outline-primary" type="submit">
                            Search
                        </button>
                    </form>

                    {/* Icons */}
                    <div className="d-flex align-items-center gap-3">
                        <a href="#" className="text-dark">
                            <FaUser size={20} />
                        </a>
                        <a href="#" className="text-dark position-relative">
                            <FaShoppingCart size={20} />
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                2
                            </span>
                        </a>
                    </div>

                </div>
            </div>
        </nav>
    )
}
