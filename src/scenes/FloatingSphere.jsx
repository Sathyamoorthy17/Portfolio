import { Float } from "@react-three/drei";

function FloatingSphere() {
  return (
    <Float
      speed={2}
      rotationIntensity={2}
      floatIntensity={3}
    >
      <mesh>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial
          color="#00E5FF"
          wireframe
        />
      </mesh>
    </Float>
  );
}

export default FloatingSphere;