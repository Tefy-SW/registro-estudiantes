import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import api from "../api";

export default function GestionEstudiantes() {
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [row, setRow] = useState({});

  const cargar = async () => {
    const res = await api.get("/estudiantes");
    setData(res.data);
  };

  useEffect(() => { cargar(); }, []);

  const startEdit = (item) => {
    setEditId(item.id);
    setRow({ ...item });
  };

  const cancelEdit = () => {
    setEditId(null);
    setRow({});
  };

  const saveEdit = async () => {
    const n1 = Number(row.nota_1p), n2 = Number(row.nota_2p);
    if (!row.nombre || !row.apellido || !row.materia ||
        Number.isNaN(n1) || Number.isNaN(n2) || n1 < 0 || n1 > 20 || n2 < 0 || n2 > 20) {
      Swal.fire("Datos inválidos", "Revisa campos y rango de notas (0–20).", "warning");
      return;
    }
    try {
      await api.put(`/estudiantes/${editId}`, {
        nombre: row.nombre,
        apellido: row.apellido,
        materia: row.materia,
        nota_1p: n1,
        nota_2p: n2
      });
      Swal.fire("Actualizado", "Cambios guardados.", "success");
      setEditId(null);
      await cargar();
    } catch {
      Swal.fire("Error", "No se pudo actualizar.", "error");
    }
  };

  const eliminar = async (id) => {
    const c = await Swal.fire({
      title: "¿Eliminar?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    });
    if (!c.isConfirmed) return;
    try {
      await api.delete(`/estudiantes/${id}`);
      Swal.fire("Eliminado", "Registro eliminado correctamente.", "success");
      await cargar();
    } catch {
      Swal.fire("Error", "No se pudo eliminar.", "error");
    }
  };

  return (
    <div className="py-4">
      <h1 className="mb-3">Gestión de Estudiantes</h1>
      <div className="table-responsive">
        <table className="table table-bordered align-middle">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Materia</th>
              <th>Nota 1P</th>
              <th>Nota 2P</th>
              <th>Promedio</th>
              <th style={{width: 180}}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>

                <td>
                  {editId === item.id ? (
                    <input className="form-control"
                      value={row.nombre || ""}
                      onChange={(e) => setRow({ ...row, nombre: e.target.value })} />
                  ) : item.nombre}
                </td>

                <td>
                  {editId === item.id ? (
                    <input className="form-control"
                      value={row.apellido || ""}
                      onChange={(e) => setRow({ ...row, apellido: e.target.value })} />
                  ) : item.apellido}
                </td>

                <td>
                  {editId === item.id ? (
                    <input className="form-control"
                      value={row.materia || ""}
                      onChange={(e) => setRow({ ...row, materia: e.target.value })} />
                  ) : item.materia}
                </td>

                <td>
                  {editId === item.id ? (
                    <input type="number" step="0.01" className="form-control"
                      value={row.nota_1p ?? ""}
                      onChange={(e) => setRow({ ...row, nota_1p: e.target.value })} />
                  ) : item.nota_1p}
                </td>

                <td>
                  {editId === item.id ? (
                    <input type="number" step="0.01" className="form-control"
                      value={row.nota_2p ?? ""}
                      onChange={(e) => setRow({ ...row, nota_2p: e.target.value })} />
                  ) : item.nota_2p}
                </td>

                <td>{editId === item.id
                    ? ((Number(row.nota_1p) + Number(row.nota_2p)) / 2 || "").toFixed
                      ? ((Number(row.nota_1p) + Number(row.nota_2p)) / 2).toFixed(2)
                      : item.promedio
                    : item.promedio}</td>

                <td className="d-flex gap-2">
                  {editId === item.id ? (
                    <>
                      <button className="btn btn-sm btn-success" onClick={saveEdit}>Guardar</button>
                      <button className="btn btn-sm btn-secondary" onClick={cancelEdit}>Cancelar</button>
                    </>
                  ) : (
                    <>
                      <button className="btn btn-sm btn-primary" onClick={() => startEdit(item)}>Editar</button>
                      <button className="btn btn-sm btn-danger" onClick={() => eliminar(item.id)}>Eliminar</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr><td colSpan="8" className="text-center py-4">Sin registros</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
