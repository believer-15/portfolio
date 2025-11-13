import { useEffect, useRef } from "react";
import { ANIMATION_CONFIG } from "../data/constants";

const BackgroundCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    // Animation variables
    let symbols: any[] = [];
    let animationId: number;
    let mouseX = 0;
    let mouseY = 0;
    let isMouseMoving = false;

    // Initialize symbols - reduced count for better performance
    const symbolCount = Math.min(30, ANIMATION_CONFIG.CANVAS_SYMBOL_COUNT);
    for (let i = 0; i < symbolCount; i++) {
      symbols.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        opacity: 0,
        speedY: Math.random() * 0.5 + 0.2,
        speedX: (Math.random() - 0.5) * 0.15,
        life: Math.random() * 3 + 2,
        createdAt: Date.now(),
        size: Math.random() * 6 + 10,
        rotation: 0,
        rotationSpeed: (Math.random() - 0.5) * 0.01,
        pulsePhase: Math.random() * Math.PI * 2,
        mouseOffsetX: 0,
        mouseOffsetY: 0,
      });
    }

    // Mouse handling
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      isMouseMoving = true;

      clearTimeout((window as any).mouseTimeout);
      (window as any).mouseTimeout = setTimeout(() => {
        isMouseMoving = false;
      }, 1000);
    };

    canvas.addEventListener("mousemove", handleMouseMove);

    // Animation loop
    function animate() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      const now = Date.now();

      // Clean up old symbols and add new ones
      symbols = symbols.filter((s) => now - s.createdAt < s.life * 1000);

      while (symbols.length < symbolCount) {
        symbols.push({
          x: Math.random() * canvas!.width,
          y: Math.random() * canvas!.height,
          opacity: 0,
          speedY: Math.random() * 0.5 + 0.2,
          speedX: (Math.random() - 0.5) * 0.15,
          life: Math.random() * 3 + 2,
          createdAt: Date.now(),
          size: Math.random() * 6 + 10,
          rotation: 0,
          rotationSpeed: (Math.random() - 0.5) * 0.01,
          pulsePhase: Math.random() * Math.PI * 2,
          mouseOffsetX: 0,
          mouseOffsetY: 0,
        });
      }

      symbols.forEach((symbol) => {
        const elapsed = (now - symbol.createdAt) / 1000;
        symbol.opacity = Math.sin((elapsed / symbol.life) * Math.PI) * 0.6;

        // Update position
        symbol.y -= symbol.speedY;
        symbol.x += symbol.speedX;

        // Wrap around screen
        if (symbol.y < -50) {
          symbol.y = canvas!.height + 50;
          symbol.x = Math.random() * canvas!.width;
        }
        if (symbol.x < -50) symbol.x = canvas!.width + 50;
        if (symbol.x > canvas!.width + 50) symbol.x = -50;

        // Mouse interaction
        const dx = mouseX - symbol.x;
        const dy = mouseY - symbol.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (
          distance < ANIMATION_CONFIG.MOUSE_INFLUENCE_RADIUS &&
          isMouseMoving
        ) {
          const force =
            (ANIMATION_CONFIG.MOUSE_INFLUENCE_RADIUS - distance) /
            ANIMATION_CONFIG.MOUSE_INFLUENCE_RADIUS;
          const angle = Math.atan2(dy, dx);
          symbol.mouseOffsetX = -Math.cos(angle) * force * 30;
          symbol.mouseOffsetY = -Math.sin(angle) * force * 30;
        } else {
          symbol.mouseOffsetX *= 0.98;
          symbol.mouseOffsetY *= 0.98;
        }

        // Apply mouse offset
        const finalX = symbol.x + symbol.mouseOffsetX;
        const finalY = symbol.y + symbol.mouseOffsetY;

        // Update rotation and pulsing
        symbol.rotation += symbol.rotationSpeed;
        symbol.pulsePhase += 0.03;
        const pulse = 1 + Math.sin(symbol.pulsePhase) * 0.2;
        const finalSize = symbol.size * pulse;

        // Render symbol - simplified for better performance
        ctx!.save();
        ctx!.translate(finalX, finalY);
        ctx!.rotate(symbol.rotation);
        ctx!.globalAlpha = symbol.opacity;

        // Simplified solid color instead of gradient
        const isNearMouse = distance < ANIMATION_CONFIG.MOUSE_INFLUENCE_RADIUS && isMouseMoving;
        ctx!.fillStyle = isNearMouse ? "rgba(50, 98, 242, 0.9)" : "rgba(91, 38, 212, 0.7)";
        
        ctx!.font = `${finalSize}px Arial`;
        ctx!.textAlign = "center";
        ctx!.textBaseline = "middle";
        
        // Render single symbol type for simplicity
        ctx!.fillText("∞", 0, 0);

        ctx!.restore();
      });

      animationId = requestAnimationFrame(animate);
    }

    animationId = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      window.removeEventListener("resize", updateCanvasSize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
      clearTimeout((window as any).mouseTimeout);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full bg-black pointer-events-none z-0"
      style={{
        background:
          "radial-gradient(ellipse at center, #0a0a0a 0%, #000000 100%)",
      }}
    />
  );
};

export default BackgroundCanvas;
