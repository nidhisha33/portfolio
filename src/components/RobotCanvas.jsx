import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Preload, useGLTF, Stage } from '@react-three/drei';
import '../RobotCanvas.css';

const Model = ({ url }) => {
    const { scene } = useGLTF(url);
    return <primitive object={scene} />;
};

const RobotCanvas = () => {
    const [modelPath, setModelPath] = useState(null);

    useEffect(() => {
        setModelPath('/model/kiddo_robot.glb');
    }, []);

    return (
        <div className="canvas-container">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 50 }}
                gl={{ preserveDrawingBuffer: true }}
                dpr={[1, 2]} // Clamp pixel ratio for performance
                shadows
            >
                <Suspense fallback={null}>
                    {modelPath && (
                        <Stage environment="city" intensity={0.6} adjustCamera>
                            <Model url={modelPath} />
                        </Stage>
                    )}
                    <OrbitControls
                        enableZoom={false}
                        autoRotate
                        autoRotateSpeed={1}
                        makeDefault
                    />
                    <Preload all />
                </Suspense>
            </Canvas>
        </div>
    );
};

export default RobotCanvas;
