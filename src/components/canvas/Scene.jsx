import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, OrbitControls, Float, PerspectiveCamera } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Particles({ count = 200 }) {
    const points = useRef();

    const particlesPosition = useMemo(() => {
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            let x = (Math.random() - 0.5) * 15;
            let y = (Math.random() - 0.5) * 15;
            let z = (Math.random() - 0.5) * 15;
            positions.set([x, y, z], i * 3);
        }
        return positions;
    }, [count]);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (points.current) {
            points.current.rotation.y = time * 0.05;
            points.current.rotation.x = time * 0.02;
        }
    });

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particlesPosition.length / 3}
                    array={particlesPosition}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                color="#3B82F6"
                sizeAttenuation
                transparent
                opacity={0.8}
            />
        </points>
    );
}

function FloatingShape({ position, color, geometryType = "torus" }) {
    const meshRef = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = time * 0.2;
            meshRef.current.rotation.y = time * 0.1;
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={meshRef} position={position}>
                {geometryType === "torus" ? (
                    <torusKnotGeometry args={[0.8, 0.2, 100, 16]} />
                ) : (
                    <icosahedronGeometry args={[1, 0]} />
                )}
                <meshStandardMaterial
                    color={color}
                    roughness={0.1}
                    metalness={0.8}
                    emissive={color}
                    emissiveIntensity={0.5}
                />
            </mesh>
        </Float>
    );
}

export default function Scene() {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 bg-deep-black">
            <Canvas dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 10]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} color="#6366F1" intensity={2} />
                <pointLight position={[-10, -10, -10]} color="#10B981" intensity={2} />

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <Particles count={300} />

                <FloatingShape position={[-3, 2, 0]} color="#3B82F6" geometryType="torus" />
                <FloatingShape position={[3, -2, -2]} color="#6366F1" geometryType="icosahedron" />
                <FloatingShape position={[0, 0, -5]} color="#10B981" geometryType="torus" />

                {/* Fog for depth */}
                <fog attach="fog" args={['#0B0F19', 5, 20]} />
            </Canvas>
        </div>
    );
}
