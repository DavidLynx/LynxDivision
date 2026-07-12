"use client";

import { Component, Suspense, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Bounds,
  Center,
  ContactShadows,
  Html,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import type { Group } from "three";
import type { Locale } from "@/data/locales";

type LogoModelViewerProps = {
  locale: Locale;
  modelPath: string;
  title: string;
};

type ViewerCopy = {
  loading: string;
  failedTitle: string;
  failedBody: string;
};

const copy: Record<Locale, ViewerCopy> = {
  en: {
    loading: "Loading 3D mark",
    failedTitle: "3D preview unavailable",
    failedBody:
      "The model could not be loaded. The 2D logo system remains available in the card.",
  },
  es: {
    loading: "Cargando marca 3D",
    failedTitle: "Vista 3D no disponible",
    failedBody:
      "El modelo no se pudo cargar. El sistema de logo 2D sigue disponible en la tarjeta.",
  },
};

function LoadingState({ locale }: { locale: Locale }) {
  return (
    <Html center>
      <div className="rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(0,0,0,0.7)] px-4 py-2 font-mono text-[0.65rem] uppercase text-[rgba(255,255,255,0.7)]">
        {copy[locale].loading}
      </div>
    </Html>
  );
}

function Model({ modelPath }: { modelPath: string }) {
  const groupRef = useRef<Group>(null);
  const { scene } = useGLTF(modelPath);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
    }
  });

  return (
    <Bounds fit clip observe margin={1.2}>
      <Center>
        <group ref={groupRef}>
          <primitive object={scene} />
        </group>
      </Center>
    </Bounds>
  );
}

class ModelErrorBoundary extends Component<
  { children: ReactNode; locale: Locale },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="grid h-full place-items-center px-6 text-center">
          <div>
            <p className="text-sm font-semibold text-foreground">
              {copy[this.props.locale].failedTitle}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
              {copy[this.props.locale].failedBody}
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export function LogoModelViewer({
  locale,
  modelPath,
  title,
}: LogoModelViewerProps) {
  return (
    <ModelErrorBoundary locale={locale}>
      <Canvas
        aria-label={title}
        camera={{ fov: 35, position: [0, 0.25, 4.4] }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <color args={["#070707"]} attach="background" />
        <ambientLight intensity={0.9} />
        <directionalLight intensity={1.4} position={[3, 4, 5]} />
        <directionalLight intensity={0.45} position={[-3, 1, -2]} />
        <Suspense fallback={<LoadingState locale={locale} />}>
          <Model modelPath={modelPath} />
          <ContactShadows
            blur={2.4}
            far={8}
            opacity={0.24}
            position={[0, -1.3, 0]}
            scale={7}
          />
          <OrbitControls
            autoRotate={false}
            enablePan={false}
            enableZoom={false}
            maxPolarAngle={Math.PI / 1.85}
            minPolarAngle={Math.PI / 3.1}
          />
        </Suspense>
      </Canvas>
    </ModelErrorBoundary>
  );
}
