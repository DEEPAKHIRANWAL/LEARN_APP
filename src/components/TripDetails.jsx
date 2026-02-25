import React, { useState, useEffect } from "react";

const TripDetails = ({ onBack }) => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://13.233.133.222:8282/api/trip", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      if (response.ok) {
        const data = await response.json();
        setTrips(data);
      } else {
        setError("Failed to fetch trips");
      }
    } catch (error) {
      console.error("Error fetching trips:", error);
      setError("Error fetching trips");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      backgroundColor: "#fff",
      borderRadius: "16px",
      padding: "24px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2 style={{ margin: 0, fontSize: "24px", fontWeight: "700", color: "#2d3748" }}>All Trips ({trips.length})</h2>
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={fetchTrips}
            disabled={loading}
            style={{
              padding: "10px 20px",
              backgroundColor: loading ? "#ccc" : "#667eea",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: loading ? "not-allowed" : "pointer",
              fontWeight: "500"
            }}
          >
            {loading ? "Loading..." : "🔄 Refresh"}
          </button>
          <button
            onClick={onBack}
            style={{
              padding: "10px 20px",
              backgroundColor: "#6c757d",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "500"
            }}
          >
            ← Back
          </button>
        </div>
      </div>

      {error && (
        <div style={{
          padding: "12px",
          backgroundColor: "#f8d7da",
          color: "#721c24",
          borderRadius: "8px",
          marginBottom: "20px",
          border: "1px solid #f5c6cb"
        }}>
          {error}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
          Loading trips...
        </div>
      ) : (
        <div style={{ overflowX: "auto", borderRadius: "12px", overflow: "hidden" }}>
          {trips.length > 0 ? (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
              <thead>
                <tr style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "#fff" }}>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Trip Code</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Date</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Type</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Status</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Vehicle</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Driver</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Mobile</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Source</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Destination</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Material</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Packages</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Price</th>
                </tr>
              </thead>
              <tbody>
                {trips.map((trip, index) => (
                  <tr key={trip.id} style={{
                    borderBottom: "1px solid #f1f5f9",
                    backgroundColor: index % 2 === 0 ? "#f8fafc" : "#fff",
                    transition: "background-color 0.3s ease"
                  }}>
                    <td style={{ padding: "16px 12px", fontWeight: "500", color: "#667eea" }}>{trip.tripCode}</td>
                    <td style={{ padding: "16px 12px" }}>{trip.tripDate}</td>
                    <td style={{ padding: "16px 12px" }}>
                      <span style={{
                        padding: "4px 8px",
                        borderRadius: "12px",
                        fontSize: "12px",
                        fontWeight: "500",
                        backgroundColor: trip.tripType === "OUTBOUND" ? "#e3f2fd" : "#f3e5f5",
                        color: trip.tripType === "OUTBOUND" ? "#1976d2" : "#7b1fa2"
                      }}>
                        {trip.tripType}
                      </span>
                    </td>
                    <td style={{ padding: "16px 12px" }}>
                      <span style={{
                        padding: "4px 8px",
                        borderRadius: "12px",
                        fontSize: "12px",
                        fontWeight: "500",
                        backgroundColor: "#d4edda",
                        color: "#155724"
                      }}>
                        {trip.status}
                      </span>
                    </td>
                    <td style={{ padding: "16px 12px", fontWeight: "500" }}>{trip.vehicleNumber}</td>
                    <td style={{ padding: "16px 12px" }}>{trip.driverName}</td>
                    <td style={{ padding: "16px 12px" }}>{trip.driverMobile}</td>
                    <td style={{ padding: "16px 12px" }}>{trip.sourceWarehouse}</td>
                    <td style={{ padding: "16px 12px" }}>{trip.destinationWarehouse}</td>
                    <td style={{ padding: "16px 12px" }}>{trip.materialType}</td>
                    <td style={{ padding: "16px 12px", textAlign: "center" }}>{trip.totalPackages}</td>
                    <td style={{ padding: "16px 12px", fontWeight: "500", color: "#28a745" }}>₹{trip.pricePerPerson}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div style={{ textAlign: "center", color: "#666", fontSize: "16px", padding: "40px" }}>
              No trips found
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TripDetails;