import React, { useRef, useEffect, useState } from 'react';

const InteractiveChart = ({ 
  data = [], 
  type = 'line', 
  title = 'Analytics Chart',
  className = '',
  animated = true 
}) => {
  const canvasRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (canvasRef.current) {
      observer.observe(canvasRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    
    // Set canvas size
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Sample data for demonstration
    const chartData = data.length > 0 ? data : [
      { label: 'Jan', value: 20 },
      { label: 'Feb', value: 35 },
      { label: 'Mar', value: 45 },
      { label: 'Apr', value: 60 },
      { label: 'May', value: 80 },
      { label: 'Jun', value: 95 }
    ];

    // Chart dimensions
    const padding = 60;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    // Find max value for scaling
    const maxValue = Math.max(...chartData.map(d => d.value));
    const minValue = Math.min(...chartData.map(d => d.value));

    // Animation variables
    const animationDuration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / animationDuration, 1);
      
      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // Draw background grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      
      for (let i = 0; i <= 10; i++) {
        const y = padding + (chartHeight / 10) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
      }

      // Draw axis
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(padding, padding);
      ctx.lineTo(padding, height - padding);
      ctx.lineTo(width - padding, height - padding);
      ctx.stroke();

      // Draw data based on type
      if (type === 'line') {
        drawLineChart(ctx, chartData, padding, chartWidth, chartHeight, maxValue, minValue, progress);
      } else if (type === 'bar') {
        drawBarChart(ctx, chartData, padding, chartWidth, chartHeight, maxValue, progress);
      } else if (type === 'area') {
        drawAreaChart(ctx, chartData, padding, chartWidth, chartHeight, maxValue, minValue, progress);
      }

      // Draw labels
      drawLabels(ctx, chartData, padding, chartWidth, chartHeight, maxValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    const drawLineChart = (ctx, data, padding, chartWidth, chartHeight, maxValue, minValue, progress) => {
      const pointSpacing = chartWidth / (data.length - 1);
      const valueRange = maxValue - minValue;

      // Draw line
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.8)';
      ctx.lineWidth = 3;
      ctx.beginPath();

      data.forEach((point, index) => {
        const x = padding + pointSpacing * index;
        const y = height - padding - ((point.value - minValue) / valueRange) * chartHeight * progress;
        
        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });

      ctx.stroke();

      // Draw points
      data.forEach((point, index) => {
        const x = padding + pointSpacing * index;
        const y = height - padding - ((point.value - minValue) / valueRange) * chartHeight * progress;
        
        ctx.fillStyle = 'rgba(6, 182, 212, 1)';
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();

        // Add glow effect
        ctx.shadowColor = 'rgba(6, 182, 212, 0.5)';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    const drawBarChart = (ctx, data, padding, chartWidth, chartHeight, maxValue, progress) => {
      const barWidth = chartWidth / data.length * 0.7;
      const barSpacing = chartWidth / data.length;

      data.forEach((point, index) => {
        const x = padding + barSpacing * index + (barSpacing - barWidth) / 2;
        const barHeight = (point.value / maxValue) * chartHeight * progress;
        const y = height - padding - barHeight;

        // Draw bar
        const gradient = ctx.createLinearGradient(x, y, x, height - padding);
        gradient.addColorStop(0, 'rgba(168, 85, 247, 0.8)');
        gradient.addColorStop(1, 'rgba(6, 182, 212, 0.8)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);

        // Add subtle shadow
        ctx.shadowColor = 'rgba(168, 85, 247, 0.3)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 5;
        ctx.fillRect(x, y, barWidth, barHeight);
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
      });
    };

    const drawAreaChart = (ctx, data, padding, chartWidth, chartHeight, maxValue, minValue, progress) => {
      const pointSpacing = chartWidth / (data.length - 1);
      const valueRange = maxValue - minValue;

      // Create gradient
      const gradient = ctx.createLinearGradient(0, padding, 0, height - padding);
      gradient.addColorStop(0, 'rgba(6, 182, 212, 0.3)');
      gradient.addColorStop(1, 'rgba(168, 85, 247, 0.1)');

      // Draw area
      ctx.fillStyle = gradient;
      ctx.beginPath();

      data.forEach((point, index) => {
        const x = padding + pointSpacing * index;
        const y = height - padding - ((point.value - minValue) / valueRange) * chartHeight * progress;
        
        if (index === 0) {
          ctx.moveTo(x, height - padding);
          ctx.lineTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });

      // Close path to bottom
      ctx.lineTo(padding + pointSpacing * (data.length - 1), height - padding);
      ctx.closePath();
      ctx.fill();

      // Draw line on top
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.8)';
      ctx.lineWidth = 3;
      ctx.beginPath();

      data.forEach((point, index) => {
        const x = padding + pointSpacing * index;
        const y = height - padding - ((point.value - minValue) / valueRange) * chartHeight * progress;
        
        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });

      ctx.stroke();
    };

    const drawLabels = (ctx, data, padding, chartWidth, chartHeight, maxValue) => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'center';

      // X-axis labels
      data.forEach((point, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        ctx.fillText(point.label, x, height - padding + 20);
      });

      // Y-axis labels
      ctx.textAlign = 'right';
      for (let i = 0; i <= 5; i++) {
        const value = (maxValue / 5) * i;
        const y = height - padding - (chartHeight / 5) * i;
        ctx.fillText(Math.round(value), padding - 10, y + 4);
      }
    };

    animate();
  }, [isVisible, data, type]);

  const handleMouseMove = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <div className={`relative group ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-white/10"
        onMouseMove={handleMouseMove}
        style={{ minHeight: '300px' }}
      />
      
      {/* Interactive overlay */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-transparent via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      {/* Chart title */}
      <div className="absolute top-4 left-4 text-white font-semibold text-lg">
        {title}
      </div>
      
      {/* Interactive tooltip */}
      <div 
        className="absolute pointer-events-none z-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg px-3 py-2 text-white text-sm transform -translate-x-1/2 -translate-y-full"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          opacity: mousePosition.x > 0 ? 1 : 0
        }}
      >
        <div className="text-center">
          <div className="font-semibold">Interactive Data</div>
          <div className="text-white/70">Hover for details</div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveChart;