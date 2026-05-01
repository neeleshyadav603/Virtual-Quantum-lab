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
    </div>
  );
}
