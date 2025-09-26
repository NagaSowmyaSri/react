import React, { useContext, useState } from "react";
import { Container, Row, Col, Card, Spinner, Button } from "react-bootstrap";
import { AuthContext } from "../../services/context/AuthContext";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const Dashboard = () => {
  const { user, loggedIn, handleLogin, logout } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const doLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/token/`,
        { username, password },
        { headers: { "Content-Type": "application/json" } }
      );

      // Save JWT tokens (access + refresh)
      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);

      // Use context's handleLogin
      handleLogin(username, response.data.access);
      console.log("Login successful:", response.data);
    } catch (err) {
      console.error("Login failed:", err);
      if (err.code === "ERR_NETWORK") {
        setError("Cannot connect to backend. Is Django running?");
      } else {
        const backendMsg =
          err.response?.data?.detail ||
          err.response?.data?.non_field_errors ||
          err.response?.statusText ||
          "Invalid username or password";
        setError(backendMsg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    setUsername("");
    setPassword("");
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
  };

  return (
    <>
      <h1 className="mb-3">{user ? `Welcome, ${user}` : "Not logged in"}</h1>
      <h2 className="mb-4">{loggedIn ? "✅ Logged In" : "❌ Logged Out"}</h2>

      {!loggedIn ? (
        <>
          <input
            placeholder="Username"
            className="form-control mb-2"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            placeholder="Password"
            type="password"
            className="form-control mb-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button variant="primary" onClick={doLogin} disabled={loading}>
            {loading ? <Spinner animation="border" size="sm" /> : "Log In"}
          </Button>
          {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
        </>
      ) : (
        <Button variant="danger" onClick={handleLogout}>
          Log Out
        </Button>
      )}

      {loggedIn && (
        <Container fluid className="p-4">
          <h3 className="mb-4">Dashboard</h3>
          <Row className="g-3">
            <Col md={4}>
              <Card className="p-3 shadow-sm">
                <h6>Products</h6>
                <p className="mb-0">Manage your products</p>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="p-3 shadow-sm">
                <h6>Users</h6>
                <p className="mb-0">Create and manage users</p>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="p-3 shadow-sm">
                <h6>Stats</h6>
                <p className="mb-0">Overview & stats</p>
              </Card>
            </Col>
          </Row>
        </Container>
      )}
    </>
  );
};

export default Dashboard;
