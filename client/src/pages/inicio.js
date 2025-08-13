import React from "react";
import { Link } from "react-router-dom";

export default function inicio() {
  return (
    <div
      className="d-flex align-items-center justify-content-center text-center"
      style={{
        minHeight: "80vh",
        background: "linear-gradient(135deg, #327807ff, #32c764ff)",
        color: "white"
      }}
    >
      <div className="container">
        <h1 className="display-4 fw-bold mb-3">Sistema de Registro de Estudiantes</h1>
        <p className="lead mb-4">
          Administra y consulta de forma sencilla la información de los estudiantes.
        </p>

        <div className="d-flex flex-wrap gap-3 justify-content-center">
          <a
            href="https://www.espe.edu.ec"
            target="_blank"
            rel="noreferrer"
            className="btn btn-light btn-lg px-4 shadow"
          >
            Visita la página oficial de la ESPE
          </a>

          
        </div>
      </div>
    </div>
  );
}
