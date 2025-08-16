import React from "react";
import { menuData } from "../Data/Menu";
import { useParams } from "react-router-dom";
import "./Product.css";

export default function ProductbyId() {
  const { id } = useParams();
  const productId = parseInt(id);
  const product = menuData
    .flatMap((cat) => cat.items)
    .find((p) => p.id === productId);
  console.log(product, "product data");
  return (
    <>
      <div className="row align-items-center">
        <div className="col-12 col-md-8 product-image">
          <img src={product.img} alt={product.title} />
        </div>
        <div className="col-12 col-md-4">
          <p className="title-sec">{product.title}</p>
          <p>{product.description}</p>
          <button className="btn btn-warning">Order on McDelivery</button>
        </div>
      </div>
      <div className="row info">
        <h1>Nutrition Information</h1>
        <p>
          We are scrupulous about following the laws of the Pakistan to ensure
          the highest food safety and Halal standards. Food safety regulations
          differ from country to country and range from standards set by local
          government authorities to international regulatory bodies such as the
          World Health Organization. Generally, McDonald's sets its own company
          standards at or above the very highest of international standards
        </p>
        <div>
          <button className="btn btn-warning d-block mx-auto mt-3">
            View Nutritional Guide
          </button>
        </div>
      </div>
      {/* <div id="cardCarousel" className="carousel slide" data-bs-ride="false">
        <div className="carousel-inner">
          {product.map((slideItems, slideIndex) => (
            <div
              className={`carousel-item ${slideIndex === 0 ? "active" : ""}`}
              key={slideIndex}
            >
              <div className="row">
                {slideItems.map((item, cardIndex) => (
                  <div className="col-md-3" key={cardIndex}>
                    <div className="card">
                      <img
                        src={item.image}
                        className="card-img-top"
                        alt={item.title}
                        style={{ height: "200px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5 className="card-title">{item.title}</h5>
                        <p className="card-text">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div> */}
    </>
  );
}
