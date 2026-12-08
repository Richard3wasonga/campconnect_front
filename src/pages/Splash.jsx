import React, { useEffect } from "react";
import logo from "../assets/campus-connect-logo.png";
import high from "../assets/high.svg";
import lower from "../assets/lower.svg";
import { useNavigate } from 'react-router'

const Splash = () => {
     const navigate = useNavigate()

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/auth', { replace: true })
        }, 4000)

        return () => clearTimeout(timer)
    }, [navigate])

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
