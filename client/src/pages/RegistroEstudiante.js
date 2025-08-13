import React, { useState } from "react";
import Swal from "sweetalert2";
import api from "../api";

export default function RegistroEstudiante() {
  const [form, setForm] = useState({
    nombre: "", apellido: "", materia: "", nota_1p: "", nota_2p: ""
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validar = () => {
    const { nombre, apellido, materia, nota_1p, nota_2p } = form;
    if (!nombre || !apellido || !materia || nota_1p === "" || nota_2p === "") {
      Swal.fire("Campos incompletos", "Llena todos los campos.", "warning");
      return false;
    }
    const n1 = Number(nota_1p), n2 = Number(nota_2p);
    if (Number.isNaN(n1) || Number.isNaN(n2) || n1 < 0 || n1 > 20 || n2 < 0 || n2 > 20) {
      Swal.fire("Notas inválidas", "Las notas deben ser numéricas entre 0 y 20.", "error");
      return false;
    }
    return true;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validar()) return;
    try {
      await api.post("/estudiantes", {
        ...form,
        nota_1p: Number(form.nota_1p),
        nota_2p: Number(form.nota_2p)
      });
      Swal.fire("Registrado", "Estudiante guardado correctamente.", "success");
      setForm({ nombre: "", apellido: "", materia: "", nota_1p: "", nota_2p: "" });
    } catch (err) {
      Swal.fire("Error", "No se pudo registrar. Revisa el servidor.", "error");
    }
  };

  const n1 = Number(form.nota_1p), n2 = Number(form.nota_2p);
  const promedioPreview =
    !Number.isNaN(n1) && !Number.isNaN(n2) ? ((n1 + n2) / 2).toFixed(2) : "-";

return (
  <div className="py-4">
    <div className="card shadow-lg border-0">
      <div className="card-header bg-success text-white">
        <h4 className="mb-0">Registro de Estudiante</h4>
      </div>
      <div className="card-body">
        <form className="row g-3" onSubmit={onSubmit}>
          <div className="col-md-6">
            <label className="form-label fw-bold">Nombre</label>
            <input 
              name="nombre" 
              value={form.nombre} 
              onChange={onChange} 
              className="form-control" 
              placeholder="Ingrese el nombre"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Apellido</label>
            <input 
              name="apellido" 
              value={form.apellido} 
              onChange={onChange} 
              className="form-control" 
              placeholder="Ingrese el apellido"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Materia</label>
            <input 
              name="materia" 
              value={form.materia} 
              onChange={onChange} 
              className="form-control" 
              placeholder="Ingrese la materia"
            />
          </div>
          <div className="col-md-3">
            <label className="form-label fw-bold">Nota 1P (0–20)</label>
            <input 
              type="number" 
              step="0.01" 
              name="nota_1p" 
              value={form.nota_1p} 
              onChange={onChange} 
              className="form-control" 
              placeholder="Ej: 15"
            />
          </div>
          <div className="col-md-3">
            <label className="form-label fw-bold">Nota 2P (0–20)</label>
            <input 
              type="number" 
              step="0.01" 
              name="nota_2p" 
              value={form.nota_2p} 
              onChange={onChange} 
              className="form-control" 
              placeholder="Ej: 18"
            />
          </div>
          <div className="col-12">
            <div className="alert alert-info">
              Promedio (auto): <strong>{promedioPreview}</strong>
            </div>
          </div>
          <div className="col-12 text-end">
            <button className="btn btn-success px-4">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  </div>
);

}
