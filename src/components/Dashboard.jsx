import React from "react";
import "./Dashboard.css";
import { Link } from "react-router-dom";

// logos in src/assets
import reactLogo from "../assets/react.png";
import cLogo from "../assets/c.png";
import angularLogo from "../assets/angular.png";
import nodeLogo from "../assets/node.png";
import pythonLogo from "../assets/python.png";

const techs = [
  { name: "React JS", logo: reactLogo },
  { name: "C", logo: cLogo },
  { name: "Angular", logo: angularLogo },
  { name: "Node.js", logo: nodeLogo },
  { name: "Python", logo: pythonLogo },
];

export default function Dashboard() {
  return (
    <div>
      <div className="logout_btn">
        <Link to = "/">Logout</Link>
      </div>
    <div className="dashboard">
      {techs.map((t, i) => (
        <button key={i} className="card" onClick={() => alert(t.name)}>
          <img src={t.logo} alt={t.name} />
          <p>{t.name}</p>
        </button>
      ))}
    </div>
    </div>
    
  );
}
