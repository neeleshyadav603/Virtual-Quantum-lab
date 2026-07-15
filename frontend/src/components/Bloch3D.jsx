<<<<<<< HEAD
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Enhanced 3D Bloch Sphere visualization using Three.js
 * Features: Interactive rotation, smooth state transitions, axis labels
 */
export default function Bloch3D({ statevector }) {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const sphereRef = useRef(null);
  const stateVectorRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const dragStart = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);

    const camera = new THREE.PerspectiveCamera(
      75,
      canvasRef.current.clientWidth / canvasRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 2.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    canvasRef.current.appendChild(renderer.domElement);

    // Bloch sphere (wireframe)
    const sphereGeom = new THREE.IcosahedronGeometry(1, 16);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      wireframe: true,
      opacity: 0.3,
      transparent: true,
    });
    const sphere = new THREE.Mesh(sphereGeom, sphereMat);
    scene.add(sphere);

    // Axes
    const axisLength = 1.5;
    const axes = new THREE.Group();

    // X axis (red)
    const xGeom = new THREE.BufferGeometry();
    xGeom.setAttribute('position', new THREE.BufferAttribute(
      new Float32Array([0, 0, 0, axisLength, 0, 0]),
      3
    ));
    const xLine = new THREE.Line(xGeom, new THREE.LineBasicMaterial({ color: 0xff0000 }));
    axes.add(xLine);

    // Y axis (green)
    const yGeom = new THREE.BufferGeometry();
    yGeom.setAttribute('position', new THREE.BufferAttribute(
      new Float32Array([0, 0, 0, 0, axisLength, 0]),
      3
    ));
    const yLine = new THREE.Line(yGeom, new THREE.LineBasicMaterial({ color: 0x00ff00 }));
    axes.add(yLine);

    // Z axis (blue)
    const zGeom = new THREE.BufferGeometry();
    zGeom.setAttribute('position', new THREE.BufferAttribute(
      new Float32Array([0, 0, 0, 0, 0, axisLength]),
      3
    ));
    const zLine = new THREE.Line(zGeom, new THREE.LineBasicMaterial({ color: 0x0099ff }));
    axes.add(zLine);

    scene.add(axes);

    // State vector arrow
    const arrowGroup = new THREE.Group();
    const arrowMaterial = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });

    // Arrow shaft (cylinder)
    const shaftGeom = new THREE.CylinderGeometry(0.05, 0.05, 1, 8);
    shaftGeom.translate(0, 0.5, 0);
    const shaft = new THREE.Mesh(shaftGeom, arrowMaterial);
    arrowGroup.add(shaft);

    // Arrow head (cone)
    const headGeom = new THREE.ConeGeometry(0.1, 0.2, 8);
    headGeom.translate(0, 1.1, 0);
    const head = new THREE.Mesh(headGeom, arrowMaterial);
    arrowGroup.add(head);

    scene.add(arrowGroup);
    stateVectorRef.current = arrowGroup;

    // Mouse controls
    const onMouseDown = (e) => {
      setIsDragging(true);
      dragStart.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;

      const deltaX = e.clientX - dragStart.current.x;
      const deltaY = e.clientY - dragStart.current.y;

      setRotation((prev) => ({
        x: prev.x + deltaY * 0.005,
        y: prev.y + deltaX * 0.005,
      }));

      dragStart.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      setIsDragging(false);
    };

    renderer.domElement.addEventListener('mousedown', onMouseDown);
    renderer.domElement.addEventListener('mousemove', onMouseMove);
    renderer.domElement.addEventListener('mouseup', onMouseUp);
    renderer.domElement.addEventListener('mouseleave', onMouseUp);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Apply rotation
      sphere.rotation.x = rotation.x;
      sphere.rotation.y = rotation.y;
      axes.rotation.x = rotation.x;
      axes.rotation.y = rotation.y;
      arrowGroup.rotation.x = rotation.x;
      arrowGroup.rotation.y = rotation.y;

      renderer.render(scene, camera);
    };

    animate();

    // Store references
    sceneRef.current = scene;
    rendererRef.current = renderer;
    sphereRef.current = sphere;

    // Cleanup
    return () => {
      renderer.domElement.removeEventListener('mousedown', onMouseDown);
      renderer.domElement.removeEventListener('mousemove', onMouseMove);
      renderer.domElement.removeEventListener('mouseup', onMouseUp);
      renderer.domElement.removeEventListener('mouseleave', onMouseUp);
      renderer.dispose();
      canvasRef.current?.removeChild(renderer.domElement);
    };
  }, [rotation, isDragging]);

  // Update state vector arrow when statevector changes
  useEffect(() => {
    if (!sceneRef.current || !statevector || statevector.length < 2) return;

    const arrowGroup = sceneRef.current.getObjectByProperty('type', 'Group');
    if (!arrowGroup) return;

    // Calculate Bloch coordinates
    const alpha = statevector[0];
    const beta = statevector[1];

    const ar = typeof alpha === 'object' ? alpha.real || alpha[0] : alpha.real || 0;
    const ai = typeof alpha === 'object' ? alpha.imag || alpha[1] : alpha.imag || 0;
    const br = typeof beta === 'object' ? beta.real || beta[0] : beta.real || 0;
    const bi = typeof beta === 'object' ? beta.imag || beta[1] : beta.imag || 0;

    const x = 2 * (ar * br + ai * bi);
    const y = 2 * (ai * br - ar * bi);
    const z = ar * ar + ai * ai - (br * br + bi * bi);

    // Normalize to unit sphere
    const length = Math.sqrt(x * x + y * y + z * z);
    const nx = x / length;
    const ny = y / length;
    const nz = z / length;

    // Update arrow direction
    arrowGroup.lookAt(nx, ny, nz);
    arrowGroup.position.set(0, 0, 0);
  }, [statevector]);

  return (
    <div className="w-full h-full p-4 flex flex-col items-center justify-center">
      <div className="text-sm text-gray-400 mb-2">
        <p>Drag to rotate | X: Red | Y: Green | Z: Blue</p>
      </div>
      <div
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          maxHeight: '400px',
          cursor: isDragging ? 'grabbing' : 'grab',
        }}
      />
=======
import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

function blochCoordinates(statevector, blochVector) {
  if (blochVector && typeof blochVector.x === 'number') {
    const vector = new THREE.Vector3(
      blochVector.x ?? 0,
      blochVector.y ?? 0,
      blochVector.z ?? 0
    );

    if (vector.length() > 1) {
      vector.setLength(1);
    }

    return vector;
  }

  if (!statevector || statevector.length < 2) {
    return new THREE.Vector3(0, 0, 1);
  }

  const alpha = statevector[0];
  const beta = statevector[1];
  const ar = alpha.real ?? 0;
  const ai = alpha.imag ?? 0;
  const br = beta.real ?? 0;
  const bi = beta.imag ?? 0;

  const x = 2 * (ar * br + ai * bi);
  const y = 2 * (ai * br - ar * bi);
  const z = ar * ar + ai * ai - (br * br + bi * bi);
  const vector = new THREE.Vector3(x, y, z);

  if (vector.length() > 1) {
    vector.setLength(1);
  }

  return vector;
}

function AxisLabel({ position, color, children }) {
  return (
    <Text position={position} fontSize={0.1} color={color} anchorX="center" anchorY="middle">
      {children}
    </Text>
  );
}

function AnimatedStateVector({ statevector, blochVector }) {
  const lineRef = useRef();
  const pointRef = useRef();
  const current = useRef(new THREE.Vector3(0, 0, 1));
  const target = useMemo(() => blochCoordinates(statevector, blochVector), [blochVector, statevector]);

  useFrame(() => {
    current.current.lerp(target, 0.1);

    if (pointRef.current) {
      pointRef.current.position.copy(current.current);
    }

    if (lineRef.current) {
      lineRef.current.geometry.setFromPoints([new THREE.Vector3(0, 0, 0), current.current.clone()]);
    }
  });

  return (
    <>
      <Line ref={lineRef} points={[[0, 0, 0], [0, 0, 1]]} color="#00d4ff" lineWidth={3} />
      <mesh ref={pointRef} position={target}>
        <sphereGeometry args={[0.055, 32, 32]} />
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.5} />
      </mesh>
    </>
  );
}

function BlochScene({ statevector, blochVector }) {
  return (
    <>
      <ambientLight intensity={0.75} />
      <pointLight position={[3, 4, 5]} intensity={1.3} />

      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial color="#0f172a" wireframe transparent opacity={0.32} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.995, 1, 96]} />
        <meshBasicMaterial color="#1f2937" transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh rotation={[0, Math.PI / 2, 0]}>
        <ringGeometry args={[0.995, 1, 96]} />
        <meshBasicMaterial color="#1f2937" transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <Line points={[[-1.25, 0, 0], [1.25, 0, 0]]} color="#ef4444" lineWidth={2} />
      <Line points={[[0, -1.25, 0], [0, 1.25, 0]]} color="#22c55e" lineWidth={2} />
      <Line points={[[0, 0, -1.25], [0, 0, 1.25]]} color="#3b82f6" lineWidth={2} />

      <AxisLabel position={[1.35, 0, 0]} color="#ef4444">X</AxisLabel>
      <AxisLabel position={[0, 1.35, 0]} color="#22c55e">Y</AxisLabel>
      <AxisLabel position={[0, 0, 1.35]} color="#3b82f6">Z</AxisLabel>

      <AnimatedStateVector statevector={statevector} blochVector={blochVector} />
      <OrbitControls enablePan={false} enableZoom enableDamping dampingFactor={0.08} />
    </>
  );
}

export default function Bloch3D({ statevector, blochVector }) {
  return (
    <div className="w-full h-full min-h-[420px] bg-dark-300 rounded border border-dark-300 overflow-hidden">
      <div className="px-4 py-2 text-xs text-gray-400 border-b border-dark-300">
        Drag to rotate | Scroll to zoom | Animated vector is synchronized with the selected simulation step
      </div>

      <div className="h-[calc(100%-36px)] min-h-[380px]">
        <Canvas camera={{ position: [2.2, 1.7, 2.2], fov: 55 }}>
          <BlochScene statevector={statevector} blochVector={blochVector} />
        </Canvas>
      </div>
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    </div>
  );
}
