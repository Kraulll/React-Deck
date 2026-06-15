import React from "react";
import "./Card.css";

function Card({ image }) {
  const randomRotation = Math.random() * 30 - 15;
  return (
    <img
      className="Card"
      src={image}
      alt="playing card"
      style={{
        transform: `rotate(${randomRotation}deg)`,
      }}
    />
  );
}

export default Card;
