import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import FloatingSphere from "./FloatingSphere";

function HeroCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={1} />

      <pointLight position={[10, 10, 10]} />

      <FloatingSphere />

      <OrbitControls
        autoRotate
        enableZoom={false}
      />
    </Canvas>
  );
}

export default HeroCanvas;