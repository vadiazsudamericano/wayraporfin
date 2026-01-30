import React, { useState, useEffect } from 'react';
import { IonContent, IonPage, IonIcon, IonButton } from '@ionic/react';
import { 
  flash, 
  star, 
  personCircle, 
  logOutOutline, 
  settingsOutline,
  trophy,
  medal,
  flame,
  ribbon
} from 'ionicons/icons';
import { auth } from '../services/firebaseConfig';
import { useHistory } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Perfil.css';

const Perfil: React.FC = () => {
  const history = useHistory();
  const [userName, setUserName] = useState('Yachakuj');

  useEffect(() => {
    const user = auth.currentUser;
    if (user?.displayName) setUserName(user.displayName);
  }, []);

  const handleLogout = () => {
    auth.signOut();
    history.replace('/login');
  };

  const stats = [
    { 
      icon: flash, 
      value: '7', 
      label: 'Días de Racha', 
      color: '#FF9600',
      gradient: 'linear-gradient(135deg, #FF9600 0%, #FF6B00 100%)'
    },
    { 
      icon: star, 
      value: '1,250', 
      label: 'Puntos XP', 
      color: '#4DD4F0',
      gradient: 'linear-gradient(135deg, #4DD4F0 0%, #1CB0F6 100%)'
    },
    { 
      icon: trophy, 
      value: '12', 
      label: 'Trofeos', 
      color: '#FFD700',
      gradient: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)'
    },
    { 
      icon: medal, 
      value: '5', 
      label: 'Logros', 
      color: '#AA2CF0',
      gradient: 'linear-gradient(135deg, #AA2CF0 0%, #7B18F0 100%)'
    }
  ];

  const achievements = [
    { icon: flame, title: 'Racha Imparable', description: '7 días consecutivos' },
    { icon: star, title: 'Primera Victoria', description: 'Completa tu primer reto' },
    { icon: ribbon, title: 'Aprendiz', description: 'Supera 10 lecciones' }
  ];

  return (
    <IonPage>
      <IonContent fullscreen className="perfil-page">
        <div className="perfil-container">
          
          {/* Header con Avatar */}
          <motion.div 
            className="perfil-header"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="avatar-wrapper"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="avatar-glow" />
              <IonIcon icon={personCircle} className="avatar-icon" />
              <motion.div 
                className="edit-badge"
                whileHover={{ scale: 1.15, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <IonIcon icon={settingsOutline} />
              </motion.div>
              <div className="status-indicator" />
            </motion.div>
            
            <h1 className="user-name">{userName}</h1>
            <span className="user-tag">Estudiante de Software</span>
            <div className="user-level">
              <span className="level-badge">Nivel 5</span>
            </div>
          </motion.div>

          {/* Grid de Estadísticas */}
          <motion.div 
            className="stats-grid-perfil"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, staggerChildren: 0.1 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-item-perfil"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                style={{
                  background: `${stat.gradient}15`,
                  borderColor: `${stat.color}40`
                }}
              >
                <div 
                  className="stat-icon"
                  style={{ 
                    background: stat.gradient,
                    boxShadow: `0 4px 15px ${stat.color}40`
                  }}
                >
                  <IonIcon icon={stat.icon} />
                </div>
                <div className="stat-info">
                  <strong style={{ color: stat.color }}>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
                <div 
                  className="stat-glow" 
                  style={{ background: stat.gradient }}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Sección de Logros */}
          <motion.div 
            className="achievements-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h2 className="section-title">Logros Recientes</h2>
            <div className="achievements-list">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  className="achievement-card"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + index * 0.15 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  <div className="achievement-icon">
                    <IonIcon icon={achievement.icon} />
                  </div>
                  <div className="achievement-info">
                    <strong>{achievement.title}</strong>
                    <span>{achievement.description}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Botón de Logout */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            style={{ width: '100%' }}
          >
            <IonButton 
              expand="block" 
              fill="clear" 
              className="logout-btn" 
              onClick={handleLogout}
            >
              <IonIcon slot="start" icon={logOutOutline} />
              Cerrar Sesión
            </IonButton>
          </motion.div>
        </div>

        {/* Partículas decorativas */}
        <div className="profile-particles">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -40, 0],
                opacity: [0.1, 0.4, 0.1],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: i * 0.6,
              }}
            />
          ))}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Perfil;