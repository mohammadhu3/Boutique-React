import React from "react";
import Cards from "../Cards/Cards";
import "./Boutiques.css";

function Boutiques(props) {
  return (
    <div className="Boutiques">
      {props.catalogue.map((value, index) => (
        <Cards key={index} costume={value} />
      ))}
    </div>
  );
}
export default Boutiques;
