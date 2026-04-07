import { useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Phone } from 'lucide-react';

function ThreeBackground({ canvasRef }: { canvasRef: React.RefObject<HTMLCanvasElement | null> }) {
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.9 }}
    />
  );
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animationId: number;
    let renderer: any = null;

    const init = async () => {
      try {
        const THREE = await import('three');

        const r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer = r;
        r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        r.setSize(canvas.offsetWidth || 1280, canvas.offsetHeight || 700);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, (canvas.offsetWidth || 1280) / (canvas.offsetHeight || 700), 0.1, 1000);
        camera.position.z = 5;

        const particleCount = 180;
        const positions = new Float32Array(particleCount * 3);
        const velocities: { vx: number; vy: number }[] = [];

        for (let i = 0; i < particleCount; i++) {
          positions[i * 3] = (Math.random() - 0.5) * 20;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 2;
          velocities.push({ vx: (Math.random() - 0.5) * 0.002, vy: (Math.random() - 0.5) * 0.002 });
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const material = new THREE.PointsMaterial({ color: 0xc9a84c, size: 0.06, transparent: true, opacity: 0.6 });
        const particles = new THREE.Points(geometry, material);
        scene.add(particles);

        const lineGeometry = new THREE.BufferGeometry();
        const lineMaterial = new THREE.LineBasicMaterial({ color: 0xc9a84c, transparent: true, opacity: 0.08 });
        const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
        scene.add(lines);

        const clock = new THREE.Clock();

        const animate = () => {
          animationId = requestAnimationFrame(animate);
          const t = clock.getElapsedTime();
          const pos = geometry.attributes.position.array as Float32Array;
          const linePositions: number[] = [];

          for (let i = 0; i < particleCount; i++) {
            pos[i * 3] += velocities[i].vx;
            pos[i * 3 + 1] += velocities[i].vy;
            if (Math.abs(pos[i * 3]) > 10) velocities[i].vx *= -1;
            if (Math.abs(pos[i * 3 + 1]) > 10) velocities[i].vy *= -1;
          }

          for (let i = 0; i < particleCount; i++) {
            for (let j = i + 1; j < particleCount; j++) {
              const dx = pos[i * 3] - pos[j * 3];
              const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
              if (Math.sqrt(dx * dx + dy * dy) < 3) {
                linePositions.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
                linePositions.push(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]);
              }
            }
          }

          geometry.attributes.position.needsUpdate = true;
          lineGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3));

          particles.rotation.y = t * 0.025;
          lines.rotation.y = t * 0.025;
          r.render(scene, camera);
        };

        animate();

        const handleResize = () => {
          if (!canvas) return;
          camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
          camera.updateProjectionMatrix();
          r.setSize(canvas.offsetWidth, canvas.offsetHeight);
        };
        window.addEventListener('resize', handleResize);

        return () => {
          window.removeEventListener('resize', handleResize);
          geometry.dispose();
          material.dispose();
        };
      } catch {
        // WebGL not available in this environment — silently skip Three.js
      }
    };

    const cleanup = init();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      cleanup.then((fn) => fn?.());
      if (renderer) renderer.dispose();
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a1628]">
      <ThreeBackground canvasRef={canvasRef} />

      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(10,22,40,0) 0%, rgba(10,22,40,0.7) 100%), linear-gradient(180deg, rgba(10,22,40,0.2) 0%, rgba(10,22,40,0.9) 100%)',
        }}
      />

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-px w-12 bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
              Established 1985 — New York
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white leading-none mb-6"
          >
            Justice
            <br />
            <span className="text-[#c9a84c] italic">Demands</span>
            <br />
            Excellence.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-white/60 text-lg lg:text-xl leading-relaxed max-w-xl mb-10"
          >
            LexisGroup represents individuals and institutions in matters of consequence.
            Four decades of expertise. Uncompromising standards. Results that define careers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-[#c9a84c] hover:bg-[#b8963e] text-[#0a1628] font-semibold tracking-wider rounded-none px-8 py-6 text-base transition-all duration-300 hover:shadow-xl hover:shadow-[#c9a84c]/20 group cursor-pointer"
                data-testid="button-hero-consultation"
              >
                Schedule Consultation
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/practice-areas">
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/5 hover:border-white/40 rounded-none px-8 py-6 text-base tracking-wider group bg-transparent cursor-pointer"
                data-testid="button-hero-practice"
              >
                <Phone className="mr-2 w-4 h-4" />
                Our Practice Areas
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-[#c9a84c]/60 to-transparent"
        />
        <span className="text-white/30 text-xs tracking-[0.2em] uppercase">Scroll</span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/20 to-transparent" />
    </section>
  );
}
