import React from "react";
import { NavLink } from "react-router";

function Nav() {
  return (
    <div className="flex justify-between bg-black text-white rounded mb-5 p-5 item-center ">
      {/* left */}
      <div className="flex">
        <img src="" alt="" />
        <p>sky</p>
        <p>Mart</p>
      </div>
      {/* middle */}
      <div className="flex gap-5 ">
        <NavLink to={"/home"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
        <NavLink to={"/shop"}>Shop</NavLink>
      </div>
      {/* right */}
      <div className="flex gap-5">
        <button></button>
        <button></button>
      </div>
    </div>
  );
}

export default Nav;
