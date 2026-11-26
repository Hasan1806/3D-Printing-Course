export function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.45} color="#dfe3db" />
      <directionalLight
        position={[4, 8, 5]}
        color="#f7f7f2"
        intensity={2.15}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={20}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={7}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[-5, 3, -3]} color="#b9d7c3" intensity={0.85} />
      <spotLight position={[0, 7, 1]} angle={0.5} penumbra={0.75} intensity={1.3} color="#e9f1e6" />
      <pointLight position={[1, 0.2, 1]} intensity={0.4} distance={6} color="#d7ff3f" />
    </>
  );
}

