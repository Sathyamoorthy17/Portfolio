import { Canvas } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Html,
} from "@react-three/drei";

import { FaJava, FaGitAlt } from "react-icons/fa";

import {
  SiSpringboot,
  SiMysql,
  SiPostman,
} from "react-icons/si";

function Sphere() {
  return (
    <Float
      speed={2}
      rotationIntensity={2}
      floatIntensity={2}
    >
      <mesh>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial
          wireframe
          color="#22d3ee"
        />
      </mesh>

      <Html position={[3, 0, 0]}>
        <FaJava size={40} color="#22d3ee" />
      </Html>

      <Html position={[-3, 0, 0]}>
        <SiSpringboot size={40} color="#22d3ee" />
      </Html>

      <Html position={[0, 3, 0]}>
        <SiMysql size={40} color="#22d3ee" />
      </Html>

      <Html position={[0, -3, 0]}>
        <FaGitAlt size={40} color="#22d3ee" />
      </Html>

      <Html position={[2, 2, 0]}>
        <SiPostman size={40} color="#22d3ee" />
      </Html>
    </Float>
  );
}

function TechSphere() {
  return (
    <section className="h-[400px]">
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={2} />
        <pointLight position={[5, 5, 5]} />

        <Sphere />

        <OrbitControls
          autoRotate
          autoRotateSpeed={2}
          enableZoom={false}
        />
      </Canvas>
    </section>
  );
}

export default TechSphere;