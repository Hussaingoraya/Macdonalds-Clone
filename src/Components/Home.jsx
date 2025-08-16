import React, { useState } from "react";
import { CardsData } from "../Data/Crads";
import './Home.css'

export default function Home() {
  return (
    <>
      <div className="container home-main" >
        <div className="row">
          {CardsData.map((item, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card h-100">
                <img
                  src={item.img}
                  className="card-img-top "
                  alt={item.title}
                />
                <div className="card-body">
                  <h5
                    style={{
                      fontFamily: "Speedee, sans-serif",
                      fontSize: "28px",
                      color: "rgb(219, 0, 7)",
                    }}
                    className="card-title text-center mb-5"
                  >
                    {item.title}
                  </h5>
                  <p className="card-text text-center">{item.description}</p>
                </div>
                <div className="card-footer bg-transparent border-top-0 d-flex justify-content-center align-items-center mb-4">
                  <button type="button" className="btn btn-warning">
                    {item.button}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
