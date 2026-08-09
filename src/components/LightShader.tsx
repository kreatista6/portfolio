"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function LightShader({
  colors = ["#61f9b1", "#0e1510"],
  className = "",
  style = {},
}: {
  colors?: string[];
  className?: string;
  style?: React.CSSProperties;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const c = new THREE.Color(colors[0] || "#61f9b1");
    const c2 = new THREE.Color(colors[1] || "#0e1510");

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform float uTime;
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      varying vec2 vUv;

      void main() {
        vec2 uv = vUv;
      float wave1 = sin(uv.x * 6.0 + uv.y * 4.0 + uTime * 0.75) * 0.5 + 0.5;
      float wave2 = cos(uv.y * 8.0 - uv.x * 5.0 + uTime * 0.6) * 0.5 + 0.5;
      float wave3 = sin((uv.x + uv.y) * 7.0 + uTime * 0.5) * 0.5 + 0.5;
        float mixVal = (wave1 * 0.5 + wave2 * 0.3 + wave3 * 0.2);
        vec3 color = mix(uColor1, uColor2, mixVal * 0.6 + 0.2);
        gl_FragColor = vec4(color, 0.15 + mixVal * 0.08);
      }
    `;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.prepend(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 },
      uColor1: { value: c },
      uColor2: { value: c2 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    let running = true;
    function animate(time: number) {
      if (!running) return;
      uniforms.uTime.value = time * 0.001;
      renderer.render(scene, camera);
      animRef.current = requestAnimationFrame(animate);
    }
    animRef.current = requestAnimationFrame(animate);

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) renderer.setSize(w, h);
    });
    ro.observe(container);

    return () => {
      running = false;
      if (animRef.current) cancelAnimationFrame(animRef.current);
      ro.disconnect();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [colors.join(",")]);

  return <div ref={mountRef} className={className} style={{ position: "relative", overflow: "hidden", ...style }} />;
}
