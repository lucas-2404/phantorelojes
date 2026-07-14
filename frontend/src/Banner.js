import React from "react";
import "./index.css";


function Banner() {
  return (
    <div className="banner-container">
      <div className="banner-content text-center text-white">
        <h1 className="display-4 fw-bold">ELEGANCIA Y PRECISIÓN</h1>
        <p className="lead">Los mejores relojes para cada ocasión</p>
        <a href="/productos" className="btn btn-warning btn-lg mt-3">
          VER PRODUCTOS
        </a>
      </div>
    </div>
  );
}

export default Banner;
