import React, { Component } from "react";
import logo from "/images/logo.png";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";
import Menu from "./Menu";
import "./Navbar.css";
import { NavLink , Link } from "react-router-dom";

export default class Navbar extends Component {
  render() {
    return (
      <>
        <header className="bg-white  shadow-sm">
          <div className="container d-flex flex-wrap">
            {/* LEFT SECTION: LOGO */}
            <div
              className="d-flex align-items-center me-4"
              style={{ minWidth: "100px" }}
            >
              <Link to="/">
                <img
                  src={logo}
                  alt="Logo"
                  style={{ height: "100px", cursor: "pointer" }}
                />
              </Link>{" "}
            </div>

            {/* RIGHT SECTION: TOP LINKS + BOTTOM MENU */}
            <div className="flex-grow-1">
              {/* TOP BAR */}
              <div className="d-flex justify-content-between align-items-center flex-wrap py-2">
                {/* Top Links */}
                <div className="d-flex align-items-center flex-wrap gap-3">
                  <a
                    href="#"
                    className="text-dark text-decoration-none fw-semibold"
                  >
                    Careers
                  </a>
                  <a
                    href="#"
                    className="text-dark text-decoration-none fw-semibold"
                  >
                    Contact Us
                  </a>
                </div>

                {/* Right: Search | Location | Order Button */}
                <div className="d-flex align-items-center gap-3 mt-2 mt-md-0">
                  <div className="d-flex align-items-center text-dark">
                    <FaSearch className="me-1" />
                    <span className="fw-semibold">Search</span>
                  </div>
                  <div className="d-flex align-items-center text-dark">
                    <FaMapMarkerAlt className="me-1 text-danger" />
                    <span className="fw-semibold">Locate Me</span>
                  </div>
                  <button className="btn btn-warning fw-bold rounded-2 px-3">
                    Order on McDelivery
                  </button>
                </div>
              </div>

              {/* BOTTOM MENU */}
              <nav className="mt-2">
                <ul className="nav justify-content-start gap-3">
                  <li className="nav-item dropdown">
                    <NavLink
                      className="nav-link dropdown-toggle"
                      to="/menu"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      Our Menu
                    </NavLink>
                    <Menu />
                  </li>
                  <li className="nav-item">
                    <NavLink
                      className="nav-link text-dark fw-semibold"
                      to="/about"
                    >
                      About Our Food
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      className="nav-link text-dark fw-semibold"
                      to="/rights"
                    >
                      Your Right To Know
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      className="nav-link text-dark fw-semibold"
                      to="/app"
                    >
                      Our App
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      className="nav-link text-dark fw-semibold"
                      to="/family"
                    >
                      Family
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      className="nav-link text-dark fw-semibold"
                      to="/trending"
                    >
                      Trending Now
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      className="nav-link text-dark fw-semibold"
                      to="/rounding"
                    >
                      Rounding Up
                    </NavLink>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </header>

        {/* Spacer to push page content below fixed header */}
        <div style={{ height: "50px" }}></div>
      </>
    );
  }
}
