import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(email, password);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Credenciales incorrectas');
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (!resetEmail) {
      setResetMessage('Por favor ingresa tu correo electrónico');
      return;
    }
    // Simulación de envío de correo
    setResetMessage('📧 Se ha enviado un enlace de recuperación a tu correo');
    setTimeout(() => {
      setShowForgotPassword(false);
      setResetMessage('');
      setResetEmail('');
    }, 3000);
  };

  const openForm = () => {
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEmail('');
    setPassword('');
    setError('');
    setShowForgotPassword(false);
    setResetMessage('');
    setResetEmail('');
  };

  return (
    <div className="login-container">
      {/* VIDEO DE FONDO */}
      <div className="video-background">
        <video autoPlay loop muted playsInline>
          <source src="/videos/fondoden.mp4" type="video/mp4" />
          Tu navegador no soporta videos.
        </video>
        <div className="video-overlay"></div>
      </div>

      {/* TEXTO IZQUIERDO */}
      <div className="clinic-title">
        <h1 className="professional-heartbeat">CONSULTORIO</h1>
        <h1 className="professional-heartbeat">DENTAL</h1>
        
        <button className="access-button" onClick={openForm}>
          <span className="access-icon">🦷</span>
          ACCEDER AL SISTEMA
        </button>
      </div>

      {/* MODAL DEL FORMULARIO */}
      {showForm && (
        <div className="form-modal-overlay" onClick={closeForm}>
          <div className="form-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeForm}>×</button>
            
            <div className="uiverse-form">
              <div id="login-area">
                <p>🦷 Administrador de Citas</p>
              </div>

              {!showForgotPassword ? (
                /* ===== FORMULARIO DE LOGIN ===== */
                <>
                  {error && <div className="error-message">{error}</div>}

                  <div id="email-container">
                    <input
                      type="email"
                      placeholder="Correo electrónico"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div id="password-container">
                    <input
                      type="password"
                      placeholder="Contraseña"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <a 
                      href="#" 
                      onClick={(e) => {
                        e.preventDefault();
                        setShowForgotPassword(true);
                      }}
                    >
                      ¿Olvidaste tu contraseña?
                    </a>
                  </div>

                  <div id="footer-container">
                    <button type="button" onClick={handleSubmit}>
                      Iniciar sesión
                    </button>
                  </div>
                </>
              ) : (
                /* ===== FORMULARIO DE RECUPERACIÓN DE CONTRASEÑA ===== */
                <>
                  <div style={{ padding: '1.5em 1em 0.5em', textAlign: 'center' }}>
                    <h3 style={{ 
                      color: '#1e3a5f', 
                      marginBottom: '0.5em',
                      fontSize: '1.3rem',
                      fontWeight: '600'
                    }}>
                      Recuperar Contraseña
                    </h3>
                    <p style={{ 
                      color: '#666', 
                      fontSize: '0.9em', 
                      marginBottom: '1.5em',
                      lineHeight: '1.5'
                    }}>
                      Te enviaremos un enlace a tu correo para restablecer tu contraseña.
                    </p>
                  </div>

                  {resetMessage && (
                    <div className="error-message" style={{ 
                      background: resetMessage.includes('enviado') ? '#e3f5e3' : '#fee2e2',
                      color: resetMessage.includes('enviado') ? '#107c10' : '#b91c1c',
                      border: resetMessage.includes('enviado') ? '1px solid #a5d6a5' : '1px solid #fecaca'
                    }}>
                      {resetMessage}
                    </div>
                  )}

                  <div id="email-container">
                    <input
                      type="email"
                      placeholder="Tu correo electrónico"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div id="footer-container">
                    <button type="button" onClick={handleForgotPassword}>
                      Enviar enlace
                    </button>
                    <button 
                      type="button" 
                      onClick={() => {
                        setShowForgotPassword(false);
                        setResetMessage('');
                        setResetEmail('');
                      }}
                      style={{ 
                        marginTop: '0.8em',
                        background: 'transparent',
                        color: '#666',
                        boxShadow: 'none',
                        fontSize: '0.9em',
                        border: '1px solid #ddd'
                      }}
                    >
                      ← Volver al login
                    </button>
                  </div>
                </>
              )}

              <div id="whitefilter"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;