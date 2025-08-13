import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Inicio from "./pages/inicio";
import RegistroEstudiante from "./pages/RegistroEstudiante";
import GestionEstudiantes from "./pages/GestionEstudiantes";

export default function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom mb-3">
        <div className="container">
          <NavLink className="navbar-brand fw-bold" to="/">Registro ESPE</NavLink>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div id="nav" className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">Inicio</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/registro">Registro de Estudiante</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/gestion">Gestión de Estudiantes</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/registro" element={<RegistroEstudiante />} />
          <Route path="/gestion" element={<GestionEstudiantes />} />
        </Routes>
      </div>
    </Router>
  );
}

