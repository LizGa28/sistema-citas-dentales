import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './AppointmentDetail.css';

const AppointmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cita, setCita] = useState(null);

  useEffect(() => {
    const citas = JSON.parse(localStorage.getItem('citas')) || [];
    const encontrada = citas.find(c => c.id === parseInt(id));
    if (encontrada) {
      setCita(encontrada);
    } else {
      navigate('/dashboard');
    }
  }, [id, navigate]);

  if (!cita) return <div className="loading">Cargando...</div>;

  const getEstadoClass = (estado) => {
    switch(estado) {
      case 'confirmada': return 'badge-confirmada';
      case 'pendiente': return 'badge-pendiente';
      default: return '';
    }
  };

  return (
    <div className="detail-container">
      <div className="detail-card">
        <h1>📋 Detalle de Cita</h1>
        
        <div className="detail-grid">
          <div className="detail-section">
            <h3>Paciente</h3>
            <p><strong>Nombre:</strong> {cita.paciente}</p>
            <p><strong>Edad:</strong> {cita.edad || '—'}</p>
            <p><strong>Teléfono:</strong> {cita.telefono || '—'}</p>
            <p><strong>Email:</strong> {cita.email || '—'}</p>
            <p><strong>Seguro:</strong> {cita.seguro || '—'}</p>
            <p><strong>NSS:</strong> {cita.nss || '—'}</p>
          </div>

          <div className="detail-section">
            <h3>Cita</h3>
            <p><strong>Dentista:</strong> {cita.dentista}</p>
            <p><strong>Fecha:</strong> {cita.fecha}</p>
            <p><strong>Hora:</strong> {cita.hora}</p>
            <p><strong>Tratamiento:</strong> {cita.tratamiento}</p>
            <p><strong>Estado:</strong> <span className={`badge ${getEstadoClass(cita.estado)}`}>{cita.estado}</span></p>
            <p><strong>Notas:</strong> {cita.notas || '—'}</p>
          </div>
        </div>

        <div className="detail-actions">
          <Link to={`/appointments/${id}/edit`} className="btn-edit">✏️ Editar</Link>
          <Link to="/dashboard" className="btn-back">← Volver</Link>
        </div>
      </div>
    </div>
  );
};

export default AppointmentDetail;