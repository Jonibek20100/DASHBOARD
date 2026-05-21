import React from "react";
import { FaBell, FaPlus } from "react-icons/fa";
import img from '../image.png'
export default function Navbar() {
  return (
    <div className="navbar">
      <h1>JONIBEK DEV - DASHBOARD</h1>

      <div className="nav-right">
        <button>
          <FaPlus />
        </button>

        <button>
          <FaBell />
        </button>

        <img
          src={img}
          alt={img}
        />
      </div>
    </div>
  );
}