import { Button, ButtonGroup } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import React from "react";
import Dashboard from "./pages/Dashboard";

// import { useNavigate } from "react-router-dom"; // Mengimpor useNavigate

function App() {
  // const navigate = useNavigate(); // Inisialisasi navigate

  // const handleClick = () => {
  //   navigate("/login"); // Menavigasi ke halaman login
  // };

  return (
    <div className="min-h-screen">
      <Dashboard />
    </div>
  );
}

export default App;
