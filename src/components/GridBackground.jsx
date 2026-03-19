import { useEffect, useRef } from 'react';

const GridBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const spacing = window.innerWidth > 768 ? 50 : 40; // Density
    const mouseRadius = 150;
    
    let points = [];
    
    const initGrid = () => {
      points = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      
      for (let i = 0; i < cols; i++) {
        const colArray = [];
        for (let j = 0; j < rows; j++) {
          colArray.push({
            baseX: i * spacing,
            baseY: j * spacing,
            x: i * spacing,
            y: j * spacing,
            vx: 0,
            vy: 0
          });
        }
        points.push(colArray);
      }
    };
    initGrid();

    const mouse = { x: -1000, y: -1000 };
    let isActive = true;

    const animate = () => {
      if (!isActive) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }
      
      ctx.clearRect(0, 0, width, height);
      
      const cols = points.length;
      if (cols === 0) return;
      const rows = points[0].length;
      
      // Update points
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const p = points[i][j];
          const dx = mouse.x - p.baseX;
          const dy = mouse.y - p.baseY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          let targetX = p.baseX;
          let targetY = p.baseY;
          
          // Magnetic Pull
          if (distance < mouseRadius) {
            const force = (mouseRadius - distance) / mouseRadius;
            // Easing force smoothly towards the cursor
            targetX = p.baseX + (dx * force * 0.4);
            targetY = p.baseY + (dy * force * 0.4);
          }
          
          p.vx = (targetX - p.x) * 0.15; // Smooth spring
          p.vy = (targetY - p.y) * 0.15;
          
          p.x += p.vx;
          p.y += p.vy;
        }
      }
      
      // Draw Grid
      ctx.beginPath();
      // Faint dark lines for warm beige background
      ctx.strokeStyle = 'rgba(80, 70, 55, 0.1)'; 
      ctx.lineWidth = window.innerWidth > 768 ? 1 : 0.5;

      // Horizontal lines
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols - 1; i++) {
          ctx.moveTo(points[i][j].x, points[i][j].y);
          ctx.lineTo(points[i+1][j].x, points[i+1][j].y);
        }
      }
      
      // Vertical lines
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows - 1; j++) {
          ctx.moveTo(points[i][j].x, points[i][j].y);
          ctx.lineTo(points[i][j+1].x, points[i][j+1].y);
        }
      }
      
      ctx.stroke();
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initGrid();
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseOut = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };
    
    const handleFocus = () => isActive = true;
    const handleBlur = () => isActive = false;

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('blur', handleBlur);

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('blur', handleBlur);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1] opacity-70"
    />
  );
};

export default GridBackground;
