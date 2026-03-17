import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import './AppointmentForm.css';

const AppointmentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    paciente: '',
    dentista: '',
    fecha: '',
    hora: '',
    telefono: '',
    email: '',
    edad: '',
    seguro: '',
    nss: '',
    tratamiento: '',
    notas: '',
    estado: 'pendiente'
  });

  useEffect(() => {
    if (isEditing) {
      const citas = JSON.parse(localStorage.getItem('citas')) || [];
      const cita = citas.find(c => c.id === parseInt(id));
      if (cita) setFormData(cita);
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const citas = JSON.parse(localStorage.getItem('citas')) || [];
    
    if (isEditing) {
      const updated = citas.map(c => c.id === parseInt(id) ? { ...formData, id: parseInt(id) } : c);
      localStorage.setItem('citas', JSON.stringify(updated));
    } else {
      const newCita = { ...formData, id: Date.now() };
      localStorage.setItem('citas', JSON.stringify([...citas, newCita]));
    }
    navigate('/dashboard');
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h1>{isEditing ? '✏️ Editar Cita' : '🦷 Nueva Cita'}</h1>
        <form onSubmit={handleSubmit}>
          
          {/* Datos del paciente */}
          <h3 className="form-section-title">Datos del Paciente</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Nombre completo *</label>
              <input type="text" name="paciente" value={formData.paciente} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Edad</label>
              <input type="number" name="edad" value={formData.edad} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Teléfono</label>
              <input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} placeholder="55-1234-5678" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="paciente@mail.com" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Seguro médico</label>
              <input type="text" name="seguro" value={formData.seguro} onChange={handleChange} placeholder="GNP, AXA, etc." />
            </div>
            <div className="form-group">
              <label>NSS (Seguro Social)</label>
              <input type="text" name="nss" value={formData.nss} onChange={handleChange} />
            </div>
          </div>

          {/* Datos de la cita */}
          <h3 className="form-section-title">Detalles de la Cita</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Dentista *</label>
              <input type="text" name="dentista" value={formData.dentista} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Estado *</label>
              <select name="estado" value={formData.estado} onChange={handleChange}>
                <option value="pendiente">⏳ Pendiente</option>
                <option value="confirmada">✅ Confirmada</option>
                <option value="cancelada">❌ Cancelada</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Fecha *</label>
              <input type="date" name="fecha" value={formData.fecha} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Hora *</label>
              <input type="time" name="hora" value={formData.hora} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>Tratamiento *</label>
            <input type="text" name="tratamiento" value={formData.tratamiento} onChange={handleChange} required placeholder="Ej: Limpieza, Extracción, etc." />
          </div>

          <div className="form-group">
            <label>Notas adicionales</label>
            <textarea name="notas" rows="3" value={formData.notas} onChange={handleChange} placeholder="Alergias, observaciones, etc."></textarea>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit">{isEditing ? 'Actualizar Cita' : 'Guardar Cita'}</button>
            <Link to="/dashboard" className="btn-cancel">Cancelar</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AppointmentForm;