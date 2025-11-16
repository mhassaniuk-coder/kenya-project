import React, { useState, useEffect } from 'react';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    const handleMouseOver = (e) => {
      const isInteractive = e.target.matches('button, a, [role="button"], input, select, textarea, [data-cursor-hover]');
      setIsHovering(isInteractive);
    };

    document.addEventListener('mousemove', updateMousePosition);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      document.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Main cursor dot */}
      <div
        className={`fixed top-0 left-0 w-4 h-4 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full pointer-events-none z-50 transition-all duration-300 ease-out mix-blend-difference ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${isHovering ? 'scale-150' : 'scale-100'}`}
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
          transition: isHovering ? 'all 0.1s ease' : 'all 0.3s ease-out'
        }}
      />
      
      {/* Cursor trail */}
      <div
        className={`fixed top-0 left-0 w-8 h-8 border-2 border-cyan-400/30 rounded-full pointer-events-none z-40 transition-all duration-500 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${isHovering ? 'scale-200 opacity-50' : 'scale-100'}`}
        style={{
          left: mousePosition.x - 16,
          top: mousePosition.y - 16,
          transition: isHovering ? 'all 0.15s ease' : 'all 0.5s ease-out'
        }}
      />
      
      {/* Inner glow */}
      <div
        className={`fixed top-0 left-0 w-12 h-12 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-full pointer-events-none z-30 transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${isHovering ? 'scale-300 opacity-20' : 'scale-100'}`}
        style={{
          left: mousePosition.x - 24,
          top: mousePosition.y - 24,
          transition: isHovering ? 'all 0.2s ease' : 'all 0.7s ease-out'
        }}
      />
    </>
  );
};

export default CustomCursor;