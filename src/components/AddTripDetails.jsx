import React, { useState } from "react";

const AddTripDetails = ({ onBack }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    tripDate: "",
    tripType: "OUTBOUND",
    vehicleNumber: "",
    driverName: "",
    driverMobile: "",
    sourceWarehouse: "",
    destinationWarehouse: "",
    materialType: "",
    totalPackages: "",
    pricePerPerson: "",
    qty: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://13.233.133.222:8282/api/trip", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          totalPackages: parseInt(formData.totalPackages),
          pricePerPerson: parseFloat(formData.pricePerPerson),
          qty: parseInt(formData.qty),
          createdBy: "admin"
        })
      });

      if (response.ok) {
        alert("Trip details added successfully!");
        setFormData({
          tripDate: "",
          tripType: "OUTBOUND",
          vehicleNumber: "",
          driverName: "",
          driverMobile: "",
          sourceWarehouse: "",
          destinationWarehouse: "",
          materialType: "",
          totalPackages: "",
          pricePerPerson: "",
          qty: ""
        });
      } else {
        alert("Failed to add trip details");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error adding trip details");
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
        <h2 style={{ margin: 0, fontSize: "24px", fontWeight: "700", color: "#2d3748" }}>Add Trip Details</h2>
        <button
          onClick={onBack}
          style={{
            padding: "10px 20px",
            backgroundColor: "#6c757d",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          ← Back
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "16px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "4px", fontWeight: "500" }}>Trip Date</label>
            <input
              type="date"
              name="tripDate"
              value={formData.tripDate}
              onChange={handleInputChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "14px"
              }}
            />
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "4px", fontWeight: "500" }}>Trip Type</label>
            <select
              name="tripType"
              value={formData.tripType}
              onChange={handleInputChange}
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "14px"
              }}
            >
              <option value="OUTBOUND">OUTBOUND</option>
              <option value="INBOUND">INBOUND</option>
            </select>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px", fontWeight: "500" }}>Vehicle Number</label>
            <input
              type="text"
              name="vehicleNumber"
              value={formData.vehicleNumber}
              onChange={handleInputChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "14px"
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px", fontWeight: "500" }}>Driver Name</label>
            <input
              type="text"
              name="driverName"
              value={formData.driverName}
              onChange={handleInputChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "14px"
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px", fontWeight: "500" }}>Driver Mobile</label>
            <input
              type="tel"
              name="driverMobile"
              value={formData.driverMobile}
              onChange={handleInputChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "14px"
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px", fontWeight: "500" }}>Source Warehouse</label>
            <input
              type="text"
              name="sourceWarehouse"
              value={formData.sourceWarehouse}
              onChange={handleInputChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "14px"
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px", fontWeight: "500" }}>Destination Warehouse</label>
            <input
              type="text"
              name="destinationWarehouse"
              value={formData.destinationWarehouse}
              onChange={handleInputChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "14px"
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px", fontWeight: "500" }}>Material Type</label>
            <input
              type="text"
              name="materialType"
              value={formData.materialType}
              onChange={handleInputChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "14px"
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px", fontWeight: "500" }}>Total Packages</label>
            <input
              type="number"
              name="totalPackages"
              value={formData.totalPackages}
              onChange={handleInputChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "14px"
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px", fontWeight: "500" }}>Price Per Person</label>
            <input
              type="number"
              step="0.01"
              name="pricePerPerson"
              value={formData.pricePerPerson}
              onChange={handleInputChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "14px"
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px", fontWeight: "500" }}>Quantity</label>
            <input
              type="number"
              name="qty"
              value={formData.qty}
              onChange={handleInputChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "14px"
              }}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "12px 24px",
            backgroundColor: loading ? "#ccc" : "#28a745",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: loading ? "not-allowed" : "pointer",
            fontWeight: "500",
            fontSize: "16px"
          }}
        >
          {loading ? "Adding..." : "Add Trip Details"}
        </button>
      </form>
    </div>
  );
};

export default AddTripDetails;