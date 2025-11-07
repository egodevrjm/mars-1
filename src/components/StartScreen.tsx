import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useGame } from '../context/GameContext';

export function StartScreen() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { goToSetup } = useGame();

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 1);

    // Create Mars sphere
    const geometry = new THREE.SphereGeometry(2, 64, 64);

    // Mars-like material
    const material = new THREE.MeshStandardMaterial({
      color: 0xcc6633,
      roughness: 0.9,
      metalness: 0.1,
    });

    const mars = new THREE.Mesh(geometry, material);
    scene.add(mars);

    // Add subtle grid lines on the sphere
    const wireframe = new THREE.WireframeGeometry(geometry);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xff8844,
      transparent: true,
      opacity: 0.1,
    });
    const gridLines = new THREE.LineSegments(wireframe, lineMaterial);
    scene.add(gridLines);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 3, 5);
    scene.add(directionalLight);

    // Add point light for rim lighting effect
    const rimLight = new THREE.PointLight(0xff6633, 0.5);
    rimLight.position.set(-5, 0, -5);
    scene.add(rimLight);

    camera.position.z = 5;

    // Stars background
    const starsGeometry = new THREE.BufferGeometry();
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.02,
      transparent: true,
      opacity: 0.8,
    });

    const starsVertices = [];
    for (let i = 0; i < 10000; i++) {
      const x = (Math.random() - 0.5) * 2000;
      const y = (Math.random() - 0.5) * 2000;
      const z = (Math.random() - 0.5) * 2000;
      starsVertices.push(x, y, z);
    }

    starsGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(starsVertices, 3)
    );
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    // Animation loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Slow rotation
      mars.rotation.y += 0.001;
      gridLines.rotation.y += 0.001;

      // Gentle stars movement
      stars.rotation.x += 0.0001;
      stars.rotation.y += 0.0001;

      renderer.render(scene, camera);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="start-screen">
      <canvas ref={canvasRef} className="background-canvas" />

      <div className="start-overlay">
        <div className="title-container">
          <div className="telemetry-flicker">
            <span className="telemetry-line">ORBITAL INSERTION: COMPLETE</span>
            <span className="telemetry-line">SYSTEMS: NOMINAL</span>
            <span className="telemetry-line">AWAITING DIRECTIVE...</span>
          </div>

          <h1 className="game-title">
            MARS 1
            <span className="subtitle">FOUNDATION PROTOCOL</span>
          </h1>
        </div>

        <nav className="main-menu">
          <button className="menu-button primary" onClick={goToSetup}>
            [ NEW MISSION ]
          </button>
          <button className="menu-button" disabled>
            [ LOAD MISSION ]
          </button>
          <button className="menu-button" disabled>
            [ SETTINGS ]
          </button>
        </nav>

        <div className="version-info">
          <span>v1.0.0-prototype</span>
        </div>
      </div>
    </div>
  );
}
