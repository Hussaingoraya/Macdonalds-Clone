import React, { useState } from "react";
import "./FullMenu.css";
import { menuCategories, menuData } from "../Data/Menu";
import { CardsData } from "../Data/Crads";
import { Link } from "react-router-dom";

export default function FullMenu() {
  const [selectedCategory, setSelectedCategory] = useState(
    menuCategories[0].id
  );

  const filteredData = menuData.find((cat) => cat.id === selectedCategory);

  console.log(filteredData);
  return (
    <>
      <h2 className="text-center my-4 category-title">
        {filteredData.title} Menu
      </h2>

      <div className="menu-main">
        <div className="menu-links">
          {menuCategories.map((item, index) => (
            <div
              key={index}
              className={`d-flex align-items-center ${
                selectedCategory === item.id ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(item.id)}
            >
              <div>
                <img
                  style={{ width: "80px", height: "80px" }}
                  src={item.img}
                  alt=""
                />
              </div>
              <div>
                <h6 style={{ paddingLeft: "10px" }}>{item.title}</h6>
              </div>
            </div>
          ))}
        </div>

        <div className="row row-cols-1 row-cols-md-3 g-4 menuItem ">
          {filteredData && filteredData.items.length > 0 ? (
            filteredData.items.map((food, i) => (
              <div key={i} className="col menu-item">
                <div className="card  ">
                  <Link to={`/product/${food.id}`}>
                    <img src={food.img} className="card-img-top" alt="..." />
                    <div className="card-body">
                      <h5 className="card-title">{food.title}</h5>
                    </div>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p>No items available</p>
          )}
        </div>
      </div>

      <div className="row mt-4">
        {CardsData.slice(0, 3).map((item, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card h-100">
              <img src={item.img} className="card-img-top " alt={item.title} />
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
    </>
  );
}
