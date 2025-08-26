import React, { useState, useEffect } from "react";
import { testBackendConnection } from "./services/api";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [backendStatus, setBackendStatus] = useState("Testing...");

  useEffect(() => {
    const testConnection = async () => {
      const result = await testBackendConnection();
      setBackendStatus(result);
    };
    testConnection();
  }, []);

  return (
    <div className="App">
      <div className="container mt-4">
        <h1 className="text-center">WebSocket Chat App</h1>
        <div className="alert alert-success">
          <h4>Day 2 Project Status</h4>
          <p>
            <strong>Frontend:</strong> React running on port 3000
          </p>
          <p>
            <strong>Backend:</strong> {backendStatus}
          </p>
          <p>
            <strong>Database:</strong> PostgreSQL connected
          </p>
        </div>
        <div className="text-center">
          <p>Ready for Day 3: WebSocket implementation</p>
        </div>
      </div>
    </div>
  );
}

export default App;
