import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaTiktok,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import google from "/images/gooleplay/google.png";
import apple from "/images/gooleplay/apple.png";
import logo from "/images/logo.png";

export default function Footer() {
  return (
    <div className="footer-main">
      <div className="row gy-4">
        <div className="col-12 col-sm-6 col-md-3">
          <p>Our Company</p>
          <ul>
            <li>Our Community</li>
            <li>Our Journey</li>
            <li>Our History</li>
          </ul>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <p>Careers</p>
          <ul>
            <li>Corporate</li>
            <li>Restaurant</li>
          </ul>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <p>Contact us</p>
          <ul>
            <li>Suggestion</li>
            <li>Complaint</li>
          </ul>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <p>NewsRoom</p>
          <ul>
            <li>Local</li>
          </ul>
        </div>
      </div>

      <div className="row social-main align-items-center">
        <div className="col-12 col-md-6 mb-3 mb-md-0">
          <div className="social-icons justify-content-center justify-content-md-start">
            <FaFacebookF />
            <FaXTwitter />
            <FaYoutube />
            <FaInstagram />
            <FaLinkedinIn />
            <FaTiktok />
          </div>
        </div>
        <div className="col-12 col-md-6 download d-flex justify-content-center justify-content-md-end">
          <img src={apple} alt="Apple Store" />
          <img src={google} alt="Google Play" />
        </div>
      </div>
      <hr />

      <div className="row align-items-center">
        <div className="col-12 col-md-6 contacts d-flex flex-column flex-md-row align-items-center align-items-md-start justify-content-center justify-content-md-start mb-3 mb-md-0">
          <p>Contact</p>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
        </div>
              <div className="col-12 col-md-6 logo d-flex flex-column align-items-center align-items-md-end">
          <div className="d-flex align-items-center gap-2 mt-2">
            <img src={logo} alt="Logo" />
            <span>©2025 McDonald's. All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </div>
  );
}