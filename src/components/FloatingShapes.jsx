import { Sphere, Box, OrbitControls, Stars } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

function AnimatedSphere(props) {
  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.position.y = Math.sin(clock.getElapsedTime() + props.offset) * 0.5;
    ref.current.rotation.y += 0.003;
  });
  return (
    <Sphere ref={ref} args={[0.7, 32, 32]} {...props}>
      <meshStandardMaterial emissive="#a259ff" color="#181830" metalness={0.7} roughness={0.2} />
    </Sphere>
  );
}

function AnimatedBox(props) {
  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.position.x = Math.cos(clock.getElapsedTime() + props.offset) * 1.2;
    ref.current.rotation.x += 0.004;
    ref.current.rotation.y += 0.004;
  });
  return (
    <Box ref={ref} args={[1, 1, 1]} {...props}>
      <meshStandardMaterial emissive="#00dbff" color="#181830" metalness={0.6} roughness={0.3} />
    </Box>
  );
}

export default function FloatingShapes() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#00ffd0" />
      <AnimatedSphere position={[-2, 0, 0]} offset={0} />
      <AnimatedBox position={[2, 0, 0]} offset={1} />
      <Stars radius={20} depth={40} count={1200} factor={4} saturation={0.8} fade speed={1} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </>
  );
}
