import React, { useState } from "react";

const Dashboard = ({ onLogout }) => {
  const [activeMenu, setActiveMenu] = useState("users");
  const [searchFilters, setSearchFilters] = useState({
    userId: "",
    userName: "",
    warehouse: ""
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const getUserData = () => {
    try {
      const userData = localStorage.getItem("user");
      return userData ? JSON.parse(userData) : {};
    } catch (error) {
      return {};
    }
  };

  const user = getUserData();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    onLogout && onLogout();
  };


  const fetchUsers = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:8282/user/all-user", {
=======
  const fetchTripDetails = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("/api/trip-details", {
>>>>>>> Stashed changes
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
      const data = await response.json();
<<<<<<< Updated upstream
      
      // Check if current user is admin
      const currentUser = getUserData();
      const isAdmin = currentUser.role && (currentUser.role.includes('ADMIN') || currentUser.role.includes('SUPER'));
      
      if (!isAdmin) {
        alert('Access granted! You have permission to view user data.');
      }
      
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
      setUsers(sampleUsers);
=======
      setTripDetails(data);
    } catch (error) {
      console.error("Error fetching trip details:", error);
>>>>>>> Stashed changes
    } finally {
      setLoading(false);
    }
  };

<<<<<<< Updated upstream
=======
  const handleMenuClick = (menuId) => {
    setActiveMenu(menuId);
    if (menuId === "Get Trip Details") {
      fetchTripDetails();
    }
  };

>>>>>>> Stashed changes
  const sampleUsers = [
    { id: 1, userId: "test@test.com", userName: "Shyamanand Jha", locked: "N", division: "N/A", facility: "N/A", warehouse: "N/A", role: "SUPER ADMIN", status: "Active" },
    { id: 2, userId: "essai.okta01@manitou-group.com", userName: "okta Manitou user", locked: "N", division: "N/A", facility: "N/A", warehouse: "N/A", role: "SUPER ADMIN", status: "Active" },
    { id: 3, userId: "Soni94", userName: "Soni", locked: "N", division: "N/A", facility: "N/A", warehouse: "N/A", role: "ACCOUNTS", status: "In-Active" },
    { id: 4, userId: "testing@testing.com", userName: "Testing", locked: "N", division: "N/A", facility: "N/A", warehouse: "N/A", role: "SUPER ADMIN", status: "Active" },
    { id: 5, userId: "vivek", userName: "vivek", locked: "N", division: "1NA", facility: "1A1", warehouse: "1N1", role: "ADMIN", status: "Active" },
    { id: 6, userId: "Soni93", userName: "Soni1", locked: "N", division: "1NA", facility: "1A4", warehouse: "5N1", role: "USER", status: "Active" },
    { id: 7, userId: "shyamanand", userName: "Shyamanand Jha", locked: "N", division: "N/A", facility: "N/A", warehouse: "N/A", role: "SUPER ADMIN", status: "Active" },
    { id: 8, userId: "AshutoshAdmin", userName: "Ashutosh Sharma", locked: "N", division: "1NA", facility: "1A4", warehouse: "5N1", role: "ADMIN", status: "Active" }
  ];

  const menuItems = [
    { id: "users", label: "Users", icon: "👥" },
    { id: "Get Trip Details", label: "Dispatcher", icon: "📋" },
    { id: "inbound", label: "Inbound", icon: "📥" },
    { id: "machine-outbound", label: "Machine Outbound", icon: "🚛" },
    { id: "parts-outbound", label: "Parts Outbound", icon: "📦" },
    { id: "delivery", label: "Delivery", icon: "🚚" },
    { id: "file-upload", label: "File Upload", icon: "📁" },
    { id: "reports", label: "Reports", icon: "📊" },
    { id: "file-upload-history", label: "File Upload History", icon: "📋" }
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f8fafc" }}>
      {/* Header */}
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "60px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        zIndex: 1000
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ fontWeight: "bold", fontSize: "24px", color: "#fff" }}>Trip Details</div>
          <div style={{ fontSize: "12px", color: "#e2e8f0" }}>DASHBOARD</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ fontSize: "24px", fontWeight: "bold", color: "#fff" }}>Trip Menu</div>
          <button
            onClick={handleLogout}
            style={{
              padding: "10px 20px",
              backgroundColor: "#ff6b6b",
              color: "#fff",
              border: "none",
              borderRadius: "25px",
              cursor: "pointer",
              fontWeight: "500",
              transition: "all 0.3s ease"
            }}
          >
            Sign out - {user.username || "Jenkins"}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <div style={{
        width: "200px",
        background: "linear-gradient(180deg, #4ecdc4 0%, #44a08d 100%)",
        marginTop: "60px",
        minHeight: "calc(100vh - 60px)",
        position: "fixed",
        left: 0
      }}>
        {menuItems.map((item) => (
          <div
            key={item.id}
            onClick={() => handleMenuClick(item.id)}
            style={{
              padding: "12px 20px",
              color: "#fff",
              cursor: "pointer",
              backgroundColor: activeMenu === item.id ? "rgba(255,255,255,0.2)" : "transparent",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              transition: "all 0.3s ease"
            }}
          >
            <span>{item.icon}</span>
            <span style={{ fontSize: "14px" }}>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div style={{
        marginLeft: "200px",
        marginTop: "60px",
        padding: "20px",
        width: "calc(100% - 200px)"
      }}>
        <div style={{
          backgroundColor: "#fff",
          borderRadius: "16px",
          padding: "24px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
        }}>
          {activeMenu === "Get Trip Details" ? (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <h2 style={{ margin: 0, fontSize: "24px", fontWeight: "700", color: "#2d3748" }}>Trip Details</h2>
                <button 
                  onClick={fetchTripDetails}
                  disabled={loading}
                  style={{
                    padding: "12px 24px",
                    backgroundColor: loading ? "#ccc" : "#667eea",
                    color: "#fff",
                    border: "none",
                    borderRadius: "25px",
                    cursor: loading ? "not-allowed" : "pointer",
                    fontWeight: "500"
                  }}
                >
                  {loading ? "Loading..." : "🔄 Refresh"}
                </button>
              </div>
              {loading ? (
                <div style={{ textAlign: "center", padding: "40px" }}>Loading trip details...</div>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  {tripDetails.length > 0 ? (
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                      <thead>
                        <tr style={{ backgroundColor: "#f7fafc" }}>
                          <th style={{ padding: "12px", textAlign: "left", borderBottom: "2px solid #e2e8f0" }}>Trip ID</th>
                          <th style={{ padding: "12px", textAlign: "left", borderBottom: "2px solid #e2e8f0" }}>Status</th>
                          <th style={{ padding: "12px", textAlign: "left", borderBottom: "2px solid #e2e8f0" }}>Date</th>
                          <th style={{ padding: "12px", textAlign: "left", borderBottom: "2px solid #e2e8f0" }}>Details</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tripDetails.map((trip, index) => (
                          <tr key={index}>
                            <td style={{ padding: "12px", borderBottom: "1px solid #e2e8f0" }}>{trip.id}</td>
                            <td style={{ padding: "12px", borderBottom: "1px solid #e2e8f0" }}>{trip.status}</td>
                            <td style={{ padding: "12px", borderBottom: "1px solid #e2e8f0" }}>{trip.date}</td>
                            <td style={{ padding: "12px", borderBottom: "1px solid #e2e8f0" }}>{trip.details}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>No trip details available</div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <h2 style={{ margin: 0, fontSize: "24px", fontWeight: "700", color: "#2d3748" }}>Users Dashboard List</h2>
            <div style={{ display: "flex", gap: "10px" }}>
              <button style={{
                padding: "12px 24px",
                backgroundColor: "#48bb78",
                color: "#fff",
                border: "none",
                borderRadius: "25px",
                cursor: "pointer",
                fontWeight: "500",
                transition: "all 0.3s ease"
              }}>
                📊 Export to Excel
              </button>
              <button 
                onClick={fetchUsers}
                disabled={loading}
                style={{
                  padding: "12px 24px",
                  backgroundColor: loading ? "#ccc" : "#667eea",
                  color: "#fff",
                  border: "none",
                  borderRadius: "25px",
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: "500",
                  transition: "all 0.3s ease"
                }}
              >
                {loading ? "Loading..." : "👥 Show Users"}
              </button>
            </div>
          </div>

          {/* Search Filters */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
            <input
              type="text"
              placeholder="User ID Search"
              value={searchFilters.userId}
              onChange={(e) => setSearchFilters({...searchFilters, userId: e.target.value})}
              style={{
                padding: "12px 16px",
                border: "2px solid #e2e8f0",
                borderRadius: "12px",
                fontSize: "14px",
                outline: "none",
                transition: "border-color 0.3s ease"
              }}
            />
            <input
              type="text"
              placeholder="User Name"
              value={searchFilters.userName}
              onChange={(e) => setSearchFilters({...searchFilters, userName: e.target.value})}
              style={{
                padding: "12px 16px",
                border: "2px solid #e2e8f0",
                borderRadius: "12px",
                fontSize: "14px",
                outline: "none",
                transition: "border-color 0.3s ease"
              }}
            />
            <input
              type="text"
              placeholder="Warehouse"
              value={searchFilters.warehouse}
              onChange={(e) => setSearchFilters({...searchFilters, warehouse: e.target.value})}
              style={{
                padding: "12px 16px",
                border: "2px solid #e2e8f0",
                borderRadius: "12px",
                fontSize: "14px",
                outline: "none",
                transition: "border-color 0.3s ease"
              }}
            />
            <button style={{
              padding: "12px 20px",
              backgroundColor: "#667eea",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              fontWeight: "500",
              transition: "all 0.3s ease"
            }}>
              🔍 Search
            </button>
            <button style={{
              padding: "12px 20px",
              backgroundColor: "#ff9f43",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              fontWeight: "500",
              transition: "all 0.3s ease"
            }}>
              🔄 Reset
            </button>
          </div>

          {/* Users Table */}
          <div style={{ overflowX: "auto", borderRadius: "12px", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
              <thead>
                <tr style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "#fff" }}>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Sr.No.</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>User ID</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>User Name</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Locked Status</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Division</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Facility</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Warehouse</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Role</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Status</th>
                  <th style={{ padding: "16px 12px", textAlign: "left", fontWeight: "600" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {(users.length > 0 ? users : sampleUsers).map((user, index) => (
                  <tr key={user.id} style={{ 
                    borderBottom: "1px solid #f1f5f9",
                    backgroundColor: index % 2 === 0 ? "#f8fafc" : "#fff",
                    transition: "background-color 0.3s ease"
                  }}>
                    <td style={{ padding: "16px 12px", fontWeight: "500" }}>{index + 1}</td>
                    <td style={{ padding: "16px 12px", color: "#667eea", fontWeight: "500" }}>{user.email || user.userId}</td>
                    <td style={{ padding: "16px 12px", fontWeight: "500" }}>{user.username || user.userName}</td>
                    <td style={{ padding: "16px 12px" }}>{user.locked || "N"}</td>
                    <td style={{ padding: "16px 12px" }}>{user.division || "N/A"}</td>
                    <td style={{ padding: "16px 12px" }}>{user.facility || "N/A"}</td>
                    <td style={{ padding: "16px 12px" }}>{user.warehouse || "N/A"}</td>
                    <td style={{ padding: "16px 12px", fontWeight: "500" }}>{user.roles ? user.roles.join(", ") : user.role}</td>
                    <td style={{ padding: "16px 12px" }}>
                      <span style={{
                        padding: "6px 12px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "500",
                        backgroundColor: user.status === "Active" || user.status === "ACTIVE" ? "#d4edda" : "#f8d7da",
                        color: user.status === "Active" || user.status === "ACTIVE" ? "#155724" : "#721c24"
                      }}>
                        {user.status}
                      </span>
                    </td>
                    <td style={{ padding: "16px 12px" }}>
                      <div style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "50%",
                        backgroundColor: user.status === "Active" || user.status === "ACTIVE" ? "#48bb78" : "#a0aec0",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                      }}></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;