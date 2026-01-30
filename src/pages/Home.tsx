import React, { useState, useRef, useEffect, useCallback } from 'react';
import { IonPage, IonContent, IonIcon } from '@ionic/react';
import { flash, star, personCircle } from 'ionicons/icons';
import './Home.css';

/* IMÁGENES */
import fondoImg from '../assets/fondos/fondo.png';
import plantasImg from '../assets/fondos/plantas_cercanas.png';
import wayraImg from '../assets/wayra/wayra.png';

const nodesData = [
  { label: 'Saludos', top: '85%', left: '50%' },
  { label: 'Familia', top: '70%', left: '35%' },
  { label: 'Comida', top: '55%', left: '65%' },
  { label: 'Animales', top: '40%', left: '40%' },
  { label: 'Cultura', top: '30%', left: '60%' },
  { label: 'Examen', top: '15%', left: '50%' },
];

const Home: React.FC = () => {
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleNodeRef = useCallback((index: number): ((el: HTMLDivElement | null) => void) => {
    return (el: HTMLDivElement | null) => {
      if (el) nodeRefs.current[index] = el;
    };
  }, []);

  const handleNodeClick = (index: number) => {
    if (index === activeNodeIndex || index === activeNodeIndex + 1) {
      setActiveNodeIndex(index);
    }
  };

  // Scroll inicial para que el nodo activo aparezca abajo
  useEffect(() => {
    if (mapContainerRef.current && nodeRefs.current[activeNodeIndex]) {
      const container = mapContainerRef.current;
      const node = nodeRefs.current[activeNodeIndex];

      const nodeOffsetTop = node.offsetTop;
      const nodeHeight = node.offsetHeight;
      const containerHeight = container.clientHeight;

      // Posicionar nodo activo en la parte inferior de la pantalla
      container.scrollTop = nodeOffsetTop - containerHeight + nodeHeight + 20; // 20px margen
    }
  }, [activeNodeIndex]);

  return (
    <IonPage>
      <IonContent fullscreen>
        <div className="screen">

          {/* FONDO */}
          <img src={fondoImg} className="bg sky" />

          {/* HEADER */}
          <header className="top-bar">
            <div className="level-card">
              <span>Nivel Básico 1</span>
              <div className="progress">
                <div
                  className="progress-fill"
                  style={{ width: `${((activeNodeIndex + 1) / nodesData.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="stats">
              <div className="stat">
                <IonIcon icon={flash} /> 7
              </div>
              <div className="stat">
                <IonIcon icon={star} /> 1250 XP
              </div>
              <IonIcon icon={personCircle} className="profile" />
            </div>
          </header>

          {/* UNIDAD */}
          <section className="unit-card">
            <h4>UNIDAD 1</h4>
            <h2>{nodesData[activeNodeIndex].label}</h2>
          </section>

          {/* MAPA SCROLLEABLE */}
          <div className="map-container" ref={mapContainerRef}>
            <div className="map">

              {/* PLANTITAS ATRÁS */}
              <img src={plantasImg} className="plants-bg" />

              {/* CAMINO */}
              <svg viewBox="0 0 360 1200" className="path">
                <path
                  d="
                    M180 1180
                    C80 1100, 280 1020, 180 940
                    C100 860, 260 780, 180 700
                    C100 620, 260 540, 180 460
                    C100 380, 260 300, 180 220
                    C100 140, 260 60, 180 -20
                  "
                  stroke="white"
                  strokeWidth="5"
                  strokeDasharray="12,14"
                  fill="none"
                  opacity="0.6"
                />
              </svg>

              {/* NODOS */}
              {nodesData.map((node, index) => (
                <div
                  key={node.label}
                  ref={handleNodeRef(index)}
                  className={`node ${index === activeNodeIndex ? 'active' : index <= activeNodeIndex + 1 ? 'unlocked' : 'locked'}`}
                  style={{ top: node.top, left: node.left }}
                  onClick={() => handleNodeClick(index)}
                >
                  <div className="node-circle">
                    {index === activeNodeIndex ? <img src={wayraImg} alt="Wayra" style={{ width: '70%' }} /> :
                     index <= activeNodeIndex + 1 ? '🔓' : '🔒'}
                  </div>
                  <span>{node.label}</span>
                </div>
              ))}

            </div>
          </div>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
