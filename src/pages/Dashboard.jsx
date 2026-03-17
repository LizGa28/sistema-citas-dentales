import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState('todas');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedCita, setSelectedCita] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [formMessage, setFormMessage] = useState({ type: '', text: '' });
  const [viewType, setViewType] = useState('lista'); // lista, dia, semana, mes
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [rescheduleData, setRescheduleData] = useState({ id: null, fecha: '', hora: '' });

  // Datos de ejemplo
  const [citas, setCitas] = useState([
    {
      id: 1,
      paciente: 'María García',
      telefono: '555-0123',
      email: 'isa.bell23@hotmail.com',
      edad: 32,
      dentista: 'Dr. Carlos Ruiz',
      fecha: '2026-03-20',
      hora: '15:00',
      tratamiento: 'Tapar muelas',
      estado: 'pendiente',
      notificada: false
    },
    {
      id: 2,
      paciente: 'Carmen López',
      telefono: '555-0345',
      email: 'carmen.lopez@email.com',
      edad: 38,
      dentista: 'Dr. Carlos Ruiz',
      fecha: '2026-03-20',
      hora: '09:00',
      tratamiento: 'Blanqueamiento dental',
      estado: 'pendiente',
      notificada: false
    },
    {
      id: 3,
      paciente: 'Roberto Sánchez',
      telefono: '555-0678',
      email: 'roberto.sanchez@email.com',
      edad: 45,
      dentista: 'Dra. Ana Martínez',
      fecha: '2026-03-20',
      hora: '10:30',
      tratamiento: 'Limpieza dental profunda',
      estado: 'confirmada',
      notificada: true
    },
    {
      id: 4,
      paciente: 'Pedro Martínez',
      telefono: '555-0890',
      email: 'pedro.martinez@email.com',
      edad: 52,
      dentista: 'Deltavianny Reyes',
      fecha: '2026-03-20',
      hora: '12:15',
      tratamiento: 'Extracción de muela del juicio',
      estado: 'confirmada',
      notificada: true
    },
    {
      id: 5,
      paciente: 'Ana Torres',
      telefono: '555-1234',
      email: 'ana.torres@email.com',
      edad: 29,
      dentista: 'Dr. Carlos Ruiz',
      fecha: '2026-03-20',
      hora: '16:30',
      tratamiento: 'Limpieza dental',
      estado: 'pendiente',
      notificada: false
    },
    {
      id: 6,
      paciente: 'Luis Fernández',
      telefono: '555-5678',
      email: 'luis.fernandez@email.com',
      edad: 41,
      dentista: 'Dra. Ana Martínez',
      fecha: '2026-03-20',
      hora: '17:45',
      tratamiento: 'Extracción de muela',
      estado: 'pendiente',
      notificada: false
    },
    {
      id: 7,
      paciente: 'Sofia Ramírez',
      telefono: '555-9012',
      email: 'sofia.ramirez@email.com',
      edad: 35,
      dentista: 'Deltavianny Reyes',
      fecha: '2026-03-20',
      hora: '18:30',
      tratamiento: 'Blanqueamiento dental',
      estado: 'pendiente',
      notificada: false
    }
  ]);

  // Estado para nueva cita/edición
  const [formData, setFormData] = useState({
    paciente: '',
    telefono: '',
    email: '',
    edad: '',
    dentista: '',
    fecha: '',
    hora: '',
    tratamiento: '',
    estado: 'pendiente'
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Función para ver cita
  const handleView = (cita) => {
    setSelectedCita(cita);
    setModalType('view');
    setShowModal(true);
  };

  // Función para editar cita
  const handleEdit = (cita) => {
    setSelectedCita(cita);
    setFormData(cita);
    setModalType('edit');
    setShowModal(true);
  };

  // Función para nueva cita
  const handleNew = () => {
    setFormData({
      paciente: '',
      telefono: '',
      email: '',
      edad: '',
      dentista: '',
      fecha: '',
      hora: '',
      tratamiento: '',
      estado: 'pendiente'
    });
    setFormMessage({ type: '', text: '' });
    setModalType('new');
    setShowModal(true);
  };

  // Función para eliminar cita
  const handleDelete = (cita) => {
    setSelectedCita(cita);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setCitas(citas.filter(c => c.id !== selectedCita.id));
    setShowDeleteConfirm(false);
    setSelectedCita(null);
  };

  // Función para guardar cita (nueva o editada)
  const handleSave = () => {
    // Validaciones básicas
    if (!formData.paciente || !formData.telefono || !formData.email || !formData.edad || !formData.dentista || !formData.fecha || !formData.hora || !formData.tratamiento) {
      setFormMessage({ type: 'error', text: 'Todos los campos son obligatorios' });
      return;
    }

    // Validar fecha no pasada
    const fechaCita = new Date(`${formData.fecha}T${formData.hora}`);
    const ahora = new Date();
    if (fechaCita < ahora) {
      setFormMessage({ type: 'error', text: 'No se pueden agendar citas en el pasado' });
      return;
    }

    // Validar horario laboral (8am - 8pm)
    const hora = parseInt(formData.hora.split(':')[0]);
    if (hora < 8 || hora >= 20) {
      setFormMessage({ type: 'error', text: 'Horario laboral: 8:00 AM - 8:00 PM' });
      return;
    }

    // Validar duración mínima (30 min)
    const fechaExistente = citas.find(c => 
      c.fecha === formData.fecha && 
      c.hora === formData.hora && 
      c.id !== (selectedCita?.id || 0)
    );
    if (fechaExistente) {
      setFormMessage({ type: 'error', text: 'Ya existe una cita en ese horario' });
      return;
    }

    // Validar cita duplicada (mismo paciente, misma fecha)
    const citaDuplicada = citas.find(c => 
      c.paciente.toLowerCase() === formData.paciente.toLowerCase() && 
      c.fecha === formData.fecha && 
      c.id !== (selectedCita?.id || 0)
    );
    if (citaDuplicada) {
      setFormMessage({ type: 'error', text: 'El paciente ya tiene una cita en esta fecha' });
      return;
    }

    if (modalType === 'new') {
      const newCita = {
        ...formData,
        id: citas.length + 1,
        notificada: false
      };
      setCitas([...citas, newCita]);
      setFormMessage({ type: 'success', text: 'Cita creada exitosamente' });
    } else if (modalType === 'edit') {
      setCitas(citas.map(c => 
        c.id === selectedCita.id ? { ...formData, id: c.id, notificada: c.notificada } : c
      ));
      setFormMessage({ type: 'success', text: 'Cita actualizada exitosamente' });
    }
    
    // Cerrar modal después de 1.5 segundos
    setTimeout(() => {
      setShowModal(false);
      setSelectedCita(null);
      setFormMessage({ type: '', text: '' });
    }, 1500);
  };

  // Función para confirmar cita rápidamente
  const handleQuickConfirm = (id) => {
    setCitas(citas.map(c => 
      c.id === id ? { ...c, estado: 'confirmada' } : c
    ));
  };

  // Función para rechazar cita
  const handleReject = (id) => {
    if (window.confirm('¿Motivo del rechazo? (Se notificará al paciente)')) {
      setCitas(citas.filter(c => c.id !== id));
    }
  };

  // Función para reprogramar
  const handleReschedule = (cita) => {
    setRescheduleData({ id: cita.id, fecha: cita.fecha, hora: cita.hora });
    setShowRescheduleModal(true);
  };

  const confirmReschedule = () => {
    if (!rescheduleData.fecha || !rescheduleData.hora) {
      alert('Selecciona nueva fecha y hora');
      return;
    }

    setCitas(citas.map(c => 
      c.id === rescheduleData.id ? { ...c, fecha: rescheduleData.fecha, hora: rescheduleData.hora, estado: 'pendiente' } : c
    ));
    setShowRescheduleModal(false);
  };

  // Función para copiar teléfono
  const handleCopyPhone = (telefono) => {
    navigator.clipboard.writeText(telefono);
    alert('Teléfono copiado al portapapeles');
  };

  // Función para enviar WhatsApp
  const handleSendWhatsApp = (telefono, paciente) => {
    const mensaje = `Hola ${paciente}, te recordamos tu cita en el consultorio dental.`;
    window.open(`https://wa.me/52${telefono}?text=${encodeURIComponent(mensaje)}`, '_blank');
  };

  // Función para exportar a PDF
  const handleExportPDF = () => {
    const citasHoy = getCitasPorFecha(new Date().toISOString().split('T')[0]);
    const contenido = citasHoy.map(c => `${c.hora} - ${c.paciente} - ${c.dentista} - ${c.estado}`).join('\n');
    const blob = new Blob([contenido], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `citas-${new Date().toLocaleDateString()}.txt`;
    a.click();
  };

  // Función para obtener citas por fecha
  const getCitasPorFecha = (fecha) => {
    return citas.filter(c => c.fecha === fecha);
  };

  // Función para verificar alertas
  const getCitasProximas = () => {
    const ahora = new Date();
    return citas.filter(c => {
      const fechaCita = new Date(`${c.fecha}T${c.hora}`);
      const diffMinutos = (fechaCita - ahora) / (1000 * 60);
      return diffMinutos > 0 && diffMinutos <= 15 && c.estado !== 'cancelada';
    });
  };

  const getCitasAtrasadas = () => {
    const ahora = new Date();
    return citas.filter(c => {
      const fechaCita = new Date(`${c.fecha}T${c.hora}`);
      return fechaCita < ahora && c.estado === 'pendiente';
    });
  };

  const citasProximas = getCitasProximas();
  const citasAtrasadas = getCitasAtrasadas();
  const citasHoy = getCitasPorFecha(new Date().toISOString().split('T')[0]);

  const getStatusClass = (estado) => {
    switch(estado) {
      case 'confirmada': return 'status-confirmed';
      case 'pendiente': return 'status-pending';
      case 'cancelada': return 'status-cancelled';
      default: return '';
    }
  };

  const getStatusText = (estado) => {
    switch(estado) {
      case 'confirmada': return 'Confirmada';
      case 'pendiente': return 'Pendiente';
      case 'cancelada': return 'Cancelada';
      default: return estado;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-MX', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).replace(/\//g, '/');
  };

  const formatDateTime = (dateString, timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'p. m.' : 'a. m.';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  const stats = {
    total: citas.length,
    confirmadas: citas.filter(c => c.estado === 'confirmada').length,
    pendientes: citas.filter(c => c.estado === 'pendiente').length,
    pacientes: new Set(citas.map(c => c.paciente)).size,
    hoy: citasHoy.length,
    proximas: citasProximas.length,
    atrasadas: citasAtrasadas.length
  };

  const dentistas = [
    'Dr. Carlos Ruiz',
    'Deltavianny Reyes',
    'Genevitthe Kinehed',
    'Dra. Ana Martínez',
    'Dr. Roberto Sánchez'
  ];

  const filteredCitas = citas
    .filter(cita => {
      if (viewType === 'lista') return selectedFilter === 'todas' || cita.estado === selectedFilter;
      if (viewType === 'dia') return cita.fecha === selectedDate.toISOString().split('T')[0];
      if (viewType === 'semana') {
        const inicio = new Date(selectedDate);
        inicio.setDate(inicio.getDate() - inicio.getDay());
        const fin = new Date(inicio);
        fin.setDate(fin.getDate() + 6);
        const citaFecha = new Date(cita.fecha);
        return citaFecha >= inicio && citaFecha <= fin;
      }
      if (viewType === 'mes') {
        return cita.fecha.startsWith(selectedDate.toISOString().slice(0, 7));
      }
      return true;
    })
    .filter(cita => 
      cita.paciente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cita.dentista.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cita.tratamiento.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="dashboard-container">
      {/* Video de fondo */}
      <div className="video-background">
        <video autoPlay loop muted playsInline>
          <source src="/videos/dental_video.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay"></div>
      </div>

      {/* Barra superior */}
      <nav className="dashboard-nav">
        <div className="nav-logo">
          <span className="nav-icon">🦷</span>
          <span className="nav-title">Administrador de Citas</span>
        </div>
        <div className="nav-user">
          <span className="user-email">{user?.email || 'admin@consultorio.com'}</span>
          <button onClick={handleLogout} className="logout-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Salir
          </button>
        </div>
      </nav>

      {/* Contenido principal */}
      <main className="dashboard-main">
        {/* ALERTAS SIMPLES - CAMPANITA */}
        {(stats.proximas > 0 || stats.atrasadas > 0) && (
          <div className="alerts-container">
            {stats.proximas > 0 && (
              <div className="alert alert-warning">
                <span className="alert-icon">🔔</span>
                <span className="alert-text">
                  {stats.proximas} cita{stats.proximas > 1 ? 's' : ''} en los próximos 15 minutos
                </span>
              </div>
            )}
            {stats.atrasadas > 0 && (
              <div className="alert alert-danger">
                <span className="alert-icon">⏰</span>
                <span className="alert-text">
                  {stats.atrasadas} cita{stats.atrasadas > 1 ? 's' : ''} atrasada{stats.atrasadas > 1 ? 's' : ''}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Tarjetas de estadísticas mejoradas */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-label">TOTAL CITAS</span>
              <span className="stat-trend">+{stats.total}%</span>
            </div>
            <span className="stat-value">{stats.total}</span>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-label">CONFIRMADAS</span>
              <span className="stat-trend positive">{stats.total > 0 ? Math.round((stats.confirmadas/stats.total)*100) : 0}%</span>
            </div>
            <span className="stat-value">{stats.confirmadas}</span>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-label">PENDIENTES</span>
              <span className="stat-trend warning">{stats.total > 0 ? Math.round((stats.pendientes/stats.total)*100) : 0}%</span>
            </div>
            <span className="stat-value">{stats.pendientes}</span>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-label">PACIENTES</span>
              <span className="stat-trend">+{stats.pacientes}</span>
            </div>
            <span className="stat-value">{stats.pacientes}</span>
          </div>
        </div>

        {/* Resumen diario */}
        <div className="daily-summary">
          <div className="summary-card">
            <span className="summary-label">Citas hoy</span>
            <span className="summary-value">{stats.hoy}</span>
          </div>
          <div className="summary-card">
            <span className="summary-label">Próximas</span>
            <span className="summary-value">{stats.proximas}</span>
          </div>
          <div className="summary-card">
            <span className="summary-label">Tiempo promedio</span>
            <span className="summary-value">45 min</span>
          </div>
        </div>

        {/* Controles de vista */}
        <div className="view-controls">
          <div className="view-buttons">
            <button 
              className={`view-btn ${viewType === 'lista' ? 'active' : ''}`}
              onClick={() => setViewType('lista')}
            >
              Lista
            </button>
            <button 
              className={`view-btn ${viewType === 'dia' ? 'active' : ''}`}
              onClick={() => setViewType('dia')}
            >
              Día
            </button>
            <button 
              className={`view-btn ${viewType === 'semana' ? 'active' : ''}`}
              onClick={() => setViewType('semana')}
            >
              Semana
            </button>
            <button 
              className={`view-btn ${viewType === 'mes' ? 'active' : ''}`}
              onClick={() => setViewType('mes')}
            >
              Mes
            </button>
          </div>
          {viewType !== 'lista' && (
            <input 
              type="date" 
              value={selectedDate.toISOString().split('T')[0]}
              onChange={(e) => setSelectedDate(new Date(e.target.value))}
              className="date-picker"
            />
          )}
          <button className="export-btn" onClick={handleExportPDF}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Exportar
          </button>
        </div>

        {/* Controles de tabla */}
        <div className="table-controls">
          <div className="filters">
            <button 
              className={`filter-btn ${selectedFilter === 'todas' ? 'active' : ''}`}
              onClick={() => setSelectedFilter('todas')}
            >
              Todas
            </button>
            <button 
              className={`filter-btn ${selectedFilter === 'confirmada' ? 'active' : ''}`}
              onClick={() => setSelectedFilter('confirmada')}
            >
              Confirmadas
            </button>
            <button 
              className={`filter-btn ${selectedFilter === 'pendiente' ? 'active' : ''}`}
              onClick={() => setSelectedFilter('pendiente')}
            >
              Pendientes
            </button>
          </div>
          
          <div className="search-box">
            <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input 
              type="text" 
              placeholder="Buscar paciente, dentista o tratamiento..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button className="new-appointment-btn" onClick={handleNew}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Nueva Cita
          </button>
        </div>

        {/* Tabla con scroll */}
        <div className="table-scroll-container">
          <div className="table-scroll-x">
            <table className="appointments-table">
              <thead>
                <tr>
                  <th>PACIENTE</th>
                  <th>TELÉFONO</th>
                  <th>EMAIL</th>
                  <th>EDAD</th>
                  <th>DENTISTA</th>
                  <th>FECHA</th>
                  <th>HORA</th>
                  <th>TRATAMIENTO</th>
                  <th>ESTADO</th>
                  <th>ACCIONES RÁPIDAS</th>
                  <th>ACCIONES</th>
                </tr>
              </thead>
              <tbody>
                {filteredCitas.map(cita => {
                  const fechaCita = new Date(`${cita.fecha}T${cita.hora}`);
                  const ahora = new Date();
                  const diffMinutos = (fechaCita - ahora) / (1000 * 60);
                  const esProxima = diffMinutos > 0 && diffMinutos <= 15;
                  const esAtrasada = fechaCita < ahora && cita.estado === 'pendiente';

                  return (
                    <tr key={cita.id} className={
                      esProxima ? 'row-warning' : 
                      esAtrasada ? 'row-danger' : 
                      cita.estado === 'confirmada' ? 'row-success' : ''
                    }>
                      <td className="patient-name">{cita.paciente}</td>
                      <td>{cita.telefono}</td>
                      <td className="email-cell">{cita.email}</td>
                      <td>{cita.edad}</td>
                      <td className="dentist-name">{cita.dentista}</td>
                      <td>{formatDate(cita.fecha)}</td>
                      <td>{cita.hora}</td>
                      <td className="treatment-cell" title={cita.tratamiento}>
                        {cita.tratamiento.length > 25 ? cita.tratamiento.substring(0, 25) + '...' : cita.tratamiento}
                      </td>
                      <td>
                        <span className={`status-badge ${getStatusClass(cita.estado)}`}>
                          {getStatusText(cita.estado)}
                        </span>
                      </td>
                      <td>
                        <div className="quick-actions">
                          {cita.estado === 'pendiente' && (
                            <button 
                              className="quick-btn confirm" 
                              onClick={() => handleQuickConfirm(cita.id)}
                              title="Confirmar cita"
                            >
                              ✓
                            </button>
                          )}
                          <button 
                            className="quick-btn copy" 
                            onClick={() => handleCopyPhone(cita.telefono)}
                            title="Copiar teléfono"
                          >
                            📋
                          </button>
                          <button 
                            className="quick-btn whatsapp" 
                            onClick={() => handleSendWhatsApp(cita.telefono, cita.paciente)}
                            title="Enviar WhatsApp"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M19.077 4.928C17.191 3.041 14.683 2 12.006 2 6.798 2 2.548 6.193 2.54 11.393c-.003 1.747.456 3.457 1.328 4.985L2.25 21.75l5.422-1.56c1.473.87 3.146 1.34 4.886 1.342h.004c5.19 0 9.458-4.198 9.466-9.398.004-2.51-.972-4.87-2.857-6.756l-.094-.094zm-7.071 14.514h-.003c-1.497-.001-2.962-.41-4.237-1.182l-.304-.18-3.217.927.86-3.142-.198-.315c-.811-1.293-1.246-2.8-1.245-4.354.008-4.318 3.517-7.82 7.842-7.82 2.093 0 4.062.817 5.542 2.298 1.48 1.481 2.293 3.45 2.29 5.537-.008 4.322-3.516 7.83-7.84 7.83z"/>
                              <path d="M16.626 14.044c-.241-.12-1.424-.703-1.644-.783-.22-.08-.38-.12-.54.12-.16.24-.62.783-.76.943-.14.16-.28.18-.52.06-.922-.46-1.544-1.046-2.146-1.824-.16-.22-.017-.34.12-.54.123-.16.274-.36.366-.54.09-.18.04-.34-.02-.46-.06-.12-.523-1.266-.724-1.734-.19-.44-.38-.38-.52-.38-.14 0-.3 0-.46 0-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.683 2.577 4.083 3.534.57.227 1.016.363 1.364.464.573.146 1.095.126 1.508.077.46-.056 1.424-.582 1.624-1.144.2-.562.2-1.044.14-1.144-.06-.1-.22-.16-.46-.28z"/>
                            </svg>
                          </button>
                          <button 
                            className="quick-btn reschedule" 
                            onClick={() => handleReschedule(cita)}
                            title="Reprogramar"
                          >
                            📅
                          </button>
                          {cita.estado === 'pendiente' && (
                            <button 
                              className="quick-btn reject" 
                              onClick={() => handleReject(cita.id)}
                              title="Rechazar cita"
                            >
                              ✗
                            </button>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="action-btn view" onClick={() => handleView(cita)}>Ver</button>
                          <button className="action-btn edit" onClick={() => handleEdit(cita)}>Editar</button>
                          <button className="action-btn delete" onClick={() => handleDelete(cita)}>Eliminar</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pie de tabla */}
        <div className="table-footer">
          <span className="table-info">
            Mostrando {filteredCitas.length} de {citas.length} citas
          </span>
        </div>
      </main>

      {/* MODAL PARA VER/EDITAR/NUEVA CITA */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className={`modal-content ${modalType === 'view' ? 'modal-view' : modalType === 'edit' ? 'modal-edit' : 'modal-new'}`} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {modalType === 'view' && 'Detalles de la Cita'}
                {modalType === 'edit' && 'Editar Cita'}
                {modalType === 'new' && 'Nueva Cita'}
              </h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="modal-body">
              {modalType === 'view' ? (
                <div className="view-details">
                  <div className="detail-row">
                    <label>Paciente</label>
                    <span>{selectedCita?.paciente}</span>
                  </div>
                  <div className="detail-row">
                    <label>Teléfono</label>
                    <span>{selectedCita?.telefono}</span>
                  </div>
                  <div className="detail-row">
                    <label>Email</label>
                    <span>{selectedCita?.email}</span>
                  </div>
                  <div className="detail-row">
                    <label>Edad</label>
                    <span>{selectedCita?.edad} años</span>
                  </div>
                  <div className="detail-row">
                    <label>Dentista</label>
                    <span>{selectedCita?.dentista}</span>
                  </div>
                  <div className="detail-row">
                    <label>Fecha</label>
                    <span>{formatDate(selectedCita?.fecha)}</span>
                  </div>
                  <div className="detail-row">
                    <label>Hora</label>
                    <span>{formatDateTime(selectedCita?.fecha, selectedCita?.hora)}</span>
                  </div>
                  <div className="detail-row">
                    <label>Tratamiento</label>
                    <span>{selectedCita?.tratamiento}</span>
                  </div>
                  <div className="detail-row">
                    <label>Estado</label>
                    <span className={`status-badge ${getStatusClass(selectedCita?.estado)}`}>
                      {getStatusText(selectedCita?.estado)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="form-details">
                  {formMessage.text && (
                    <div className={`form-message ${formMessage.type}`}>
                      {formMessage.text}
                    </div>
                  )}
                  
                  <div className="form-section">
                    <h4 className="form-section-title">Información del Paciente</h4>
                    <div className="form-row">
                      <label>Paciente</label>
                      <input
                        type="text"
                        value={formData.paciente}
                        onChange={(e) => setFormData({...formData, paciente: e.target.value})}
                        placeholder="Nombre completo del paciente"
                        required
                      />
                    </div>
                    
                    <div className="form-row-group">
                      <div className="form-row half">
                        <label>Teléfono</label>
                        <input
                          type="tel"
                          value={formData.telefono}
                          onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                          placeholder="555-0123"
                          required
                        />
                      </div>
                      <div className="form-row half">
                        <label>Email</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="correo@ejemplo.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-row half">
                      <label>Edad</label>
                      <input
                        type="number"
                        value={formData.edad}
                        onChange={(e) => setFormData({...formData, edad: e.target.value})}
                        placeholder="Edad"
                        min="0"
                        max="120"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-section">
                    <h4 className="form-section-title">Detalles de la Cita</h4>
                    <div className="form-row">
                      <label>Dentista</label>
                      <select
                        value={formData.dentista}
                        onChange={(e) => setFormData({...formData, dentista: e.target.value})}
                        required
                      >
                        <option value="">Seleccionar dentista</option>
                        {dentistas.map(d => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-row-group">
                      <div className="form-row half">
                        <label>Fecha</label>
                        <input
                          type="date"
                          value={formData.fecha}
                          onChange={(e) => setFormData({...formData, fecha: e.target.value})}
                          min={new Date().toISOString().split('T')[0]}
                          required
                        />
                      </div>
                      <div className="form-row half">
                        <label>Hora</label>
                        <input
                          type="time"
                          value={formData.hora}
                          onChange={(e) => setFormData({...formData, hora: e.target.value})}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <label>Tratamiento</label>
                      <textarea
                        value={formData.tratamiento}
                        onChange={(e) => setFormData({...formData, tratamiento: e.target.value})}
                        placeholder="Descripción detallada del tratamiento"
                        rows="4"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-section">
                    <h4 className="form-section-title">Estado de la Cita</h4>
                    <div className="form-row">
                      <label>Estado</label>
                      <select
                        value={formData.estado}
                        onChange={(e) => setFormData({...formData, estado: e.target.value})}
                      >
                        <option value="pendiente">Pendiente</option>
                        <option value="confirmada">Confirmada</option>
                        <option value="cancelada">Cancelada</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              {modalType === 'view' ? (
                <button className="modal-btn close" onClick={() => setShowModal(false)}>
                  Cerrar
                </button>
              ) : (
                <>
                  <button className="modal-btn cancel" onClick={() => setShowModal(false)}>
                    Cancelar
                  </button>
                  <button className="modal-btn save" onClick={handleSave}>
                    {modalType === 'new' ? 'Crear Cita' : 'Guardar Cambios'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de reprogramación */}
      {showRescheduleModal && (
        <div className="modal-overlay" onClick={() => setShowRescheduleModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Reprogramar Cita</h3>
              <button className="modal-close" onClick={() => setShowRescheduleModal(false)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <div className="form-details">
                <div className="form-row">
                  <label>Nueva Fecha</label>
                  <input
                    type="date"
                    value={rescheduleData.fecha}
                    onChange={(e) => setRescheduleData({...rescheduleData, fecha: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="form-row">
                  <label>Nueva Hora</label>
                  <input
                    type="time"
                    value={rescheduleData.hora}
                    onChange={(e) => setRescheduleData({...rescheduleData, hora: e.target.value})}
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-btn cancel" onClick={() => setShowRescheduleModal(false)}>
                Cancelar
              </button>
              <button className="modal-btn save" onClick={confirmReschedule}>
                Reprogramar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de confirmación para eliminar */}
      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={() => setShowDeleteConfirm(false)}>
          <div className="modal-content modal-delete confirm-delete" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Confirmar Eliminación</h3>
              <button className="modal-close" onClick={() => setShowDeleteConfirm(false)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <p>¿Estás seguro de eliminar la cita de <strong>{selectedCita?.paciente}</strong>?</p>
              <p className="delete-warning">Esta acción no se puede deshacer.</p>
            </div>
            <div className="modal-footer">
              <button className="modal-btn cancel" onClick={() => setShowDeleteConfirm(false)}>
                Cancelar
              </button>
              <button className="modal-btn delete-confirm" onClick={confirmDelete}>
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;