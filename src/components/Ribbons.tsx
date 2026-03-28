import { useEffect, useRef } from "react";
import { Color, Polyline, Renderer, Transform, Vec3 } from "ogl";

import "./Ribbons.css";

type RibbonsProps = {
  colors?: string[];
};

export function Ribbons({ colors = ["#ff9157", "#fef08a", "#5eead4", "#60a5fa"] }: RibbonsProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const renderer = new Renderer({ alpha: true, dpr: Math.min(window.devicePixelRatio || 1, 2) });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.position = "absolute";
    gl.canvas.style.inset = "0";
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    container.appendChild(gl.canvas);

    const scene = new Transform();
    const lines: {
      points: Vec3[];
      polyline: Polyline;
      spring: number;
      friction: number;
      velocity: Vec3;
      offset: Vec3;
    }[] = [];

    const vertex = `
      precision highp float;
      attribute vec3 position;
      attribute vec3 next;
      attribute vec3 prev;
      attribute vec2 uv;
      attribute float side;
      uniform vec2 uResolution;
      uniform float uDPR;
      uniform float uThickness;
      varying vec2 vUv;

      vec4 getPosition() {
        vec4 current = vec4(position, 1.0);
        vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
        vec2 nextScreen = next.xy * aspect;
        vec2 prevScreen = prev.xy * aspect;
        vec2 tangent = normalize(nextScreen - prevScreen);
        vec2 normal = vec2(-tangent.y, tangent.x);
        normal /= aspect;
        normal *= mix(1.0, 0.15, pow(abs(uv.y - 0.5) * 2.0, 2.0));
        float dist = length(nextScreen - prevScreen);
        normal *= smoothstep(0.0, 0.02, dist);
        float pixelWidthRatio = 1.0 / (uResolution.y / uDPR);
        float pixelWidth = current.w * pixelWidthRatio;
        normal *= pixelWidth * uThickness;
        current.xy -= normal * side;
        return current;
      }

      void main() {
        vUv = uv;
        gl_Position = getPosition();
      }
    `;

    const fragment = `
      precision highp float;
      uniform vec3 uColor;
      varying vec2 vUv;

      void main() {
        float fade = 1.0 - smoothstep(0.0, 1.0, vUv.y);
        gl_FragColor = vec4(uColor, fade * 0.95);
      }
    `;

    const center = (colors.length - 1) / 2;
    for (let index = 0; index < colors.length; index += 1) {
      const points = Array.from({ length: 44 }, () => new Vec3());
      const polyline = new Polyline(gl, {
        points,
        vertex,
        fragment,
        uniforms: {
          uColor: { value: new Color(colors[index]) },
          uThickness: { value: 26 + index * 2 },
        },
      });
      polyline.mesh.setParent(scene);
      lines.push({
        points,
        polyline,
        spring: 0.035 + index * 0.005,
        friction: 0.84 + index * 0.02,
        velocity: new Vec3(),
        offset: new Vec3((index - center) * 0.08, (index - center) * -0.02, 0),
      });
    }

    const resize = () => {
      renderer.setSize(container.clientWidth, container.clientHeight);
      lines.forEach((line) => line.polyline.resize());
    };

    const mouse = new Vec3(0.4, 0.15, 0);
    const onMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.set(((event.clientX - rect.left) / rect.width) * 2 - 1, ((event.clientY - rect.top) / rect.height) * -2 + 1, 0);
    };

    let raf = 0;
    const tmp = new Vec3();
    const update = () => {
      raf = window.requestAnimationFrame(update);
      lines.forEach((line) => {
        tmp.copy(mouse).add(line.offset).sub(line.points[0]).multiply(line.spring);
        line.velocity.add(tmp).multiply(line.friction);
        line.points[0].add(line.velocity);
        for (let index = 1; index < line.points.length; index += 1) {
          line.points[index].lerp(line.points[index - 1], 0.82);
        }
        line.polyline.updateGeometry();
      });
      renderer.render({ scene });
    };

    resize();
    window.addEventListener("resize", resize);
    container.addEventListener("mousemove", onMove);
    update();

    return () => {
      window.removeEventListener("resize", resize);
      container.removeEventListener("mousemove", onMove);
      window.cancelAnimationFrame(raf);
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
    };
  }, [colors]);

  return <div className="ribbons-container" ref={containerRef} />;
}
