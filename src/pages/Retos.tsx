import React from 'react';
import { IonContent, IonPage, IonIcon } from '@ionic/react';
import { play, trophy, flame, star } from 'ionicons/icons';
import { motion, Variants } from 'framer-motion';
import './Retos.css';

const Retos: React.FC = () => {
  const niveles = [
    { 
      id: 1, 
      titulo: 'Nivel Principiante', 
      descripcion: 'Comienza tu aventura',
      img: '/assets/jaguar_hola.png', 
      color: '#4DD4F0',
      icon: star,
      completados: 3,
      total: 10
    },
    { 
      id: 2, 
      titulo: 'Nivel Intermedio', 
      descripcion: 'Desafíos moderados',
      img: '/assets/jaguar_cool.png', 
      color: '#AA2CF0',
      icon: flame,
      completados: 1,
      total: 8
    },
    { 
      id: 3, 
      titulo: 'Nivel Avanzado', 
      descripcion: 'Solo para expertos',
      img: '/assets/jaguar_pro.png', 
      color: '#7B18F0',
      icon: trophy,
      completados: 0,
      total: 6
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <IonPage>
      <IonContent fullscreen className="retos-bg">
        <motion.div 
          className="retos-header"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1>Desafíos</h1>
          <p>Supera los niveles y demuestra tu poder</p>
        </motion.div>

        <motion.div 
          className="retos-list"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {niveles.map((nivel) => (
            <motion.div 
              key={nivel.id}
              variants={cardVariants}
              className="reto-card"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Botón de Play */}
              <motion.div 
                className="play-button-glass"
                whileHover={{ scale: 1.15, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
              >
                <IonIcon icon={play} />
              </motion.div>

              {/* Información del Reto */}
              <div className="reto-info">
                <div className="reto-info-header">
                  <IonIcon 
                    icon={nivel.icon} 
                    className="reto-icon"
                    style={{ color: nivel.color }}
                  />
                  <h2>{nivel.titulo}</h2>
                </div>
                <p>{nivel.descripcion}</p>
                
                {/* Barra de progreso */}
                <div className="reto-progress">
                  <div className="progress-bar">
                    <motion.div 
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${(nivel.completados / nivel.total) * 100}%` }}
                      transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                      style={{ 
                        backgroundColor: nivel.color,
                        boxShadow: `0 0 10px ${nivel.color}80`
                      }}
                    />
                  </div>
                  <span className="progress-text">
                    {nivel.completados}/{nivel.total} completados
                  </span>
                </div>
              </div>

              {/* Visual del Jaguar */}
              <motion.div 
                className="reto-visual"
                whileHover={{ scale: 1.05, rotate: 3 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div 
                  className="visual-glow" 
                  style={{ 
                    boxShadow: `0 0 30px ${nivel.color}60, 0 0 60px ${nivel.color}30`
                  }}
                />
                <img 
                  src={nivel.img} 
                  alt={nivel.titulo} 
                  className="jaguar-badge" 
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Elemento decorativo flotante */}
        <motion.div
          className="floating-particles"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        >
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            />
          ))}
        </motion.div>
      </IonContent>
    </IonPage>
  );
};

export default Retos;