import { useEffect, useState } from 'react';

const FallingJasmine = () => {
  const [flowers, setFlowers] = useState([]);

  useEffect(() => {
    const createFlower = () => {
      const id = Date.now() + Math.random();
      const startX = Math.random() * window.innerWidth;
      
      setFlowers(prev => [...prev, {
        id,
        x: startX,
        y: -20,
        rotation: Math.random() * 360,
        scale: 0.3 + Math.random() * 0.4, // Smaller scale for jasmine
        speed: 0.5 + Math.random() * 1.5, // Slower, more graceful falling
        opacity: 0.6 + Math.random() * 0.4,
        petalCount: 5 + Math.floor(Math.random() * 3), // 5-7 petals for variation
        type: Math.floor(Math.random() * 3), // Different jasmine varieties
      }]);

      // Remove flower after it falls
      setTimeout(() => {
        setFlowers(prev => prev.filter(f => f.id !== id));
      }, 10000);
    };

    const interval = setInterval(createFlower, 600); // More frequent for better effect
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const animate = () => {
      setFlowers(prev => 
        prev.map(flower => ({
          ...flower,
          y: flower.y + flower.speed,
          rotation: flower.rotation + 0.2, // Slower rotation for elegance
          x: flower.x + Math.sin(flower.y * 0.02) * 0.3, // Gentle swaying motion
        })).filter(flower => flower.y < window.innerHeight + 100)
      );
      
      requestAnimationFrame(animate);
    };

    const animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const renderJasmineFlower = (flower) => {
    const { petalCount, type, opacity } = flower;
    
    // Different jasmine flower styles
    if (type === 0) {
      // Classic jasmine with 5 petals
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Center of flower */}
          <circle cx="15" cy="15" r="4" fill="#FDF7F0" fillOpacity={opacity} />
          <circle cx="15" cy="15" r="2" fill="#E9B17A" fillOpacity={opacity * 0.8} />
          
          {/* Petals */}
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <g key={i} transform={`rotate(${angle}, 15, 15)`}>
              <path
                d="M15 5 Q18 8 15 15 Q12 8 15 5"
                fill="#FDF7F0"
                fillOpacity={opacity}
                stroke="#E9B17A"
                strokeWidth="0.3"
                strokeOpacity={opacity * 0.5}
              />
            </g>
          ))}
        </svg>
      );
    } else if (type === 1) {
      // Double-petal jasmine (more lush)
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Center */}
          <circle cx="15" cy="15" r="3" fill="#FDF7F0" fillOpacity={opacity} />
          <circle cx="15" cy="15" r="1.5" fill="#E9B17A" fillOpacity={opacity * 0.6} />
          
          {/* Inner petals */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <g key={`inner-${i}`} transform={`rotate(${angle}, 15, 15)`}>
              <path
                d="M15 7 Q17 10 15 14 Q13 10 15 7"
                fill="#FDF7F0"
                fillOpacity={opacity}
                stroke="#E9B17A"
                strokeWidth="0.2"
                strokeOpacity={opacity * 0.3}
              />
            </g>
          ))}
          
          {/* Outer petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <g key={`outer-${i}`} transform={`rotate(${angle}, 15, 15)`}>
              <path
                d="M15 4 Q19 9 15 15 Q11 9 15 4"
                fill="#FDF7F0"
                fillOpacity={opacity * 0.7}
                stroke="#E9B17A"
                strokeWidth="0.2"
                strokeOpacity={opacity * 0.2}
              />
            </g>
          ))}
        </svg>
      );
    } else {
      // Star-shaped jasmine (common variety)
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="15" cy="15" r="3" fill="#FDF7F0" fillOpacity={opacity} />
          <circle cx="15" cy="15" r="1.5" fill="#E9B17A" fillOpacity={opacity * 0.7} />
          
          {/* Pointed petals */}
          {[0, 51.4, 102.8, 154.2, 205.6, 257, 308.4].map((angle, i) => (
            <g key={i} transform={`rotate(${angle}, 15, 15)`}>
              <path
                d="M15 5 L17 12 L15 14 L13 12 L15 5"
                fill="#FDF7F0"
                fillOpacity={opacity * 0.9}
                stroke="#E9B17A"
                strokeWidth="0.3"
                strokeOpacity={opacity * 0.4}
              />
            </g>
          ))}
        </svg>
      );
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {flowers.map(flower => (
        <div
          key={flower.id}
          className="absolute will-change-transform"
          style={{
            left: `${flower.x}px`,
            top: `${flower.y}px`,
            transform: `rotate(${flower.rotation}deg) scale(${flower.scale})`,
            filter: 'drop-shadow(0 2px 4px rgba(233, 177, 122, 0.2))',
            transition: 'transform 0.1s linear',
          }}
        >
          {renderJasmineFlower(flower)}
        </div>
      ))}
    </div>
  );
};

export default FallingJasmine;