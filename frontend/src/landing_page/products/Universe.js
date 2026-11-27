import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-4">
          <img
            src="/media/images/smallcaseLogo.png"
            alt="smallcase"
            style={{ maxHeight: "60px", objectFit: "contain" }}
          />
          <p className="text-small text-muted mt-2">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-4">
          <img
            src="/media/images/smallcaseLogo.png"
            alt="Streak"
            style={{ maxHeight: "60px", objectFit: "contain" }}
          />
          <p className="text-small text-muted mt-2">Algo & strategy trading platform</p>
        </div>
        <div className="col-4 p-3 mt-4">
          <img
            src="/media/images/smallcaseLogo.png"
            alt="Sensibull"
            style={{ maxHeight: "60px", objectFit: "contain" }}
          />
          <p className="text-small text-muted mt-2">Options trading platform</p>
        </div>
        <div className="col-4 p-3 mt-4">
          <img
            src="/media/images/smallcaseLogo.png"
            alt="Zerodha Fund House"
            style={{ maxHeight: "60px", objectFit: "contain" }}
          />
          <p className="text-small text-muted mt-2">Asset management & mutual funds</p>
        </div>
        <div className="col-4 p-3 mt-4">
          <img
            src="/media/images/smallcaseLogo.png"
            alt="Tijori"
            style={{ maxHeight: "60px", objectFit: "contain" }}
          />
          <p className="text-small text-muted mt-2">Fundamental research platform</p>
        </div>
        <div className="col-4 p-3 mt-4">
          <img
            src="/media/images/smallcaseLogo.png"
            alt="Ditto"
            style={{ maxHeight: "60px", objectFit: "contain" }}
          />
          <p className="text-small text-muted mt-2">Insurance advisory platform</p>
        </div>
        <div className="col-12 mt-4 mb-5">
          <Link
            to="/signup"
            className="p-2 btn btn-primary fs-5"
            style={{ width: "20%", minWidth: "180px", margin: "0 auto", display: "inline-block" }}
          >
            Signup Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Universe;
