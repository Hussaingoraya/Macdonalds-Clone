import React from "react";
import { menuCategories } from "../Data/Menu";
import { useNavigate } from "react-router-dom";

export default function Menu() {
  const navigate = useNavigate()
  const handleButtonClick = () => {
    navigate('/FullMenu');
  }
  return (
    <>
      <div
        className="dropdown-menu p-3"
        style={{
          minWidth: "900px",
          border: "none",
          boxShadow:
            " rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
        }}
      >
        <div className="row">
          {menuCategories.map((category, index) => (
            <div
              className="col-3 text-center mb-3 d-flex align-items-center"
              key={index}
            >
              <img
                src={category.img}
                alt={category.title}
                className="img-fluid rounded"
                style={{ height: "80px" }}
              />
              <p style={{ paddingLeft: "10px" }} className="mt-2">
                {category.title}
              </p>
            </div>
          ))}
        </div>
        <div className="d-flex justify-content-center">
          <button type="button" className="btn btn-light border" onClick={handleButtonClick}>
            View full menu
          </button>
        </div>
      </div>
    </>
  );
}
