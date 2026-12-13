import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import './App.css';

function App() {
  const [temp, setTemp] = useState(25);
  const [time, setTime] = useState(10);
  const mountRef = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a192f);
    const camera = new THREE.PerspectiveCamera(75, 600 / 400, 0.1, 1000);
    camera.position.set(0, 1, 4);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(600, 400);
    mountRef.current.innerHTML = '';
    mountRef.current.appendChild(renderer.domElement);

    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(2, 2, 5);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));

    const shape = new THREE.Shape();
    shape.moveTo(-0.4, -1.5);
    shape.lineTo(0.4, -1.5);
    shape.lineTo(0.5, 0.5);
    shape.lineTo(0.2, 1.5);
    shape.lineTo(-0.2, 1.5);
    shape.lineTo(-0.5, 0.5);
    shape.lineTo(-0.4, -1.5);

    const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: true, bevelSize: 0.05 });
    const r = Math.min(255, 50 + temp * 2);
    const g = Math.max(0, 180 - temp * 1.5);
    const material = new THREE.MeshStandardMaterial({ color: new THREE.Color(`rgb(${r},${g},50)`), metalness: 0.4, roughness: 0.4 });
    const blade = new THREE.Mesh(geometry, material);
    scene.add(blade);

    const animate = () => {
      requestAnimationFrame(animate);
      blade.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    animate();
    return () => mountRef.current && (mountRef.current.innerHTML = '');
  }, [temp]);

  return (
    <div className="App">
      <header className="header">
        <h1>🚀 AeroTwin</h1>
        <p>Heat Conduction Digital Twin</p>
      </header>
      <div className="dashboard">
        <div className="card"><h3>🌡️ Temperature</h3><h1>{temp}°C</h1><input type="range" min="0" max="100" value={temp} onChange={(e) => setTemp(Number(e.target.value))} /></div>
        <div className="card"><h3>⏱️ Time</h3><h1>{time} sec</h1><input type="range" min="0" max="10" value={time} onChange={(e) => setTime(Number(e.target.value))} /></div>
        <div className="card"><h3>📊 Status</h3><h2 style={{ color: temp > 70 ? 'red' : 'green' }}>{temp > 70 ? '⚠️ HIGH HEAT' : '✅ NORMAL'}</h2></div>
      </div>
      <div className="visual-box">
        <h3>3D Turbine Blade Mesh - Week 1</h3>
        <div ref={mountRef} style={{ display: 'flex', justifyContent: 'center' }}></div>
      </div>
      <footer><p>Team AeroTwin | Member 3 - Week 1 - 3D Scaffolding</p></footer>
    </div>
  );
}
export default App;
