import React, { useEffect, useState } from "react";
import axios from "axios";

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (!id) {
      const storedName = localStorage.getItem("userName");
      const storedEmail = localStorage.getItem("userEmail");
      if (storedName || storedEmail) {
        setUser({ fullname: storedName || "Demo User", email: storedEmail || "user@zerodha.local" });
      }
      setLoading(false);
      return;
    }

    axios
      .get(`${process.env.REACT_APP_API_URL || "http://localhost:3002"}/user/${id}`)
      .then((res) => {
        setUser(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching user profile:", err);
        const storedName = localStorage.getItem("userName") || "Demo User";
        const storedEmail = localStorage.getItem("userEmail") || "user@zerodha.local";
        setUser({ fullname: storedName, email: storedEmail });
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: "30px" }}><h3>Loading profile...</h3></div>;

  return (
    <div style={{ padding: "30px", maxWidth: "600px" }}>
      <h3 className="title">User Profile</h3>
      <div
        style={{
          background: "#fff",
          border: "1px solid #eee",
          borderRadius: "6px",
          padding: "24px",
          marginTop: "16px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
          <div
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              background: "#ff5722",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: "600",
            }}
          >
            {user?.fullname ? user.fullname.slice(0, 2).toUpperCase() : "ZU"}
          </div>
          <div>
            <h4 style={{ margin: "0 0 4px 0", color: "#424242" }}>{user?.fullname || "Zerodha User"}</h4>
            <p style={{ margin: 0, color: "#888", fontSize: "14px" }}>{user?.email || "No email available"}</p>
          </div>
        </div>

        <hr style={{ borderTop: "1px solid #eee", margin: "16px 0" }} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", fontSize: "14px" }}>
          <div>
            <span style={{ color: "#888" }}>Client ID:</span>
            <p style={{ margin: "4px 0 0", fontWeight: "500" }}>{user?._id ? user._id.slice(-6).toUpperCase() : "ZU1234"}</p>
          </div>
          <div>
            <span style={{ color: "#888" }}>Account Status:</span>
            <p style={{ margin: "4px 0 0", fontWeight: "500", color: "#4caf50" }}>Active</p>
          </div>
          <div>
            <span style={{ color: "#888" }}>Segment:</span>
            <p style={{ margin: "4px 0 0", fontWeight: "500" }}>Equity, F&O, Currency</p>
          </div>
          <div>
            <span style={{ color: "#888" }}>Demat DP ID:</span>
            <p style={{ margin: "4px 0 0", fontWeight: "500" }}>1208160012345678</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
