import React from "react";
import logo from "../assets/campus-connect-logo.png";
import high from "../assets/high.svg";
import lower from "../assets/lower.svg";

const Splash = () => {
  return (
    <main className="splash-container">
      <img src={high} alt="" className="splash-high" />

      <div className="splash-content">
        <img src={logo} alt="Campus Connect" className="splash-logo" />

        <h1>Campus connect</h1>
        <p>Your campus. Connected.</p>
      </div>

      <img src={lower} alt="" className="splash-lower" />

      <div className="splash-indicators">
        <span />
        <span className="active" />
        <span />
      </div>
    </main>
  );
};

export default Splash;
