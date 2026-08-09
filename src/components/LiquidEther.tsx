"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./LiquidEther.css";

export default function LiquidEther({
  mouseForce = 20,
  cursorSize = 100,
  isViscous = false,
  viscous = 30,
  iterationsViscous = 32,
  iterationsPoisson = 32,
  dt = 0.014,
  BFECC = true,
  resolution = 0.5,
  isBounce = false,
  colors = ["#5227FF", "#FF9FFC", "#B497CF"],
  style = {},
  className = "",
  autoDemo = true,
  autoSpeed = 0.5,
  autoIntensity = 2.2,
  takeoverDuration = 0.25,
  autoResumeDelay = 1000,
  autoRampDuration = 0.6,
}: {
  mouseForce?: number;
  cursorSize?: number;
  isViscous?: boolean;
  viscous?: number;
  iterationsViscous?: number;
  iterationsPoisson?: number;
  dt?: number;
  BFECC?: boolean;
  resolution?: number;
  isBounce?: boolean;
  colors?: string[];
  style?: React.CSSProperties;
  className?: string;
  autoDemo?: boolean;
  autoSpeed?: number;
  autoIntensity?: number;
  takeoverDuration?: number;
  autoResumeDelay?: number;
  autoRampDuration?: number;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const webglRef = useRef<any>(null);
  const rafRef = useRef<number | null>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);
  const intersectionObserverRef = useRef<IntersectionObserver | null>(null);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    function makePaletteTexture(stops: string[]) {
      const arr = stops.length > 0 ? stops : ["#ffffff", "#ffffff"];
      const w = arr.length;
      const data = new Uint8Array(w * 4);
      for (let i = 0; i < w; i++) {
        const c = new THREE.Color(arr[i]);
        data[i * 4] = Math.round(c.r * 255);
        data[i * 4 + 1] = Math.round(c.g * 255);
        data[i * 4 + 2] = Math.round(c.b * 255);
        data[i * 4 + 3] = 255;
      }
      const tex = new THREE.DataTexture(data, w, 1, THREE.RGBAFormat);
      tex.magFilter = THREE.LinearFilter;
      tex.minFilter = THREE.LinearFilter;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.generateMipmaps = false;
      tex.needsUpdate = true;
      return tex;
    }

    const paletteTex = makePaletteTexture(colors);
    const bgVec4 = new THREE.Vector4(0, 0, 0, 0);

    class CommonClass {
      width = 0; height = 0; aspect = 1; pixelRatio = 1;
      time = 0; delta = 0;
      container: HTMLElement | null = null;
      renderer: THREE.WebGLRenderer | null = null;
      clock: THREE.Clock | null = null;
      init(c: HTMLElement) {
        this.container = c;
        this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        this.resize();
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.autoClear = false;
        this.renderer.setClearColor(new THREE.Color(0x000000), 0);
        this.renderer.setPixelRatio(this.pixelRatio);
        this.renderer.setSize(this.width, this.height);
        this.renderer.domElement.style.width = "100%";
        this.renderer.domElement.style.height = "100%";
        this.renderer.domElement.style.display = "block";
        this.clock = new THREE.Clock();
        this.clock.start();
      }
      resize() {
        if (!this.container) return;
        const rect = this.container.getBoundingClientRect();
        this.width = Math.max(1, Math.floor(rect.width));
        this.height = Math.max(1, Math.floor(rect.height));
        this.aspect = this.width / this.height;
        if (this.renderer) this.renderer.setSize(this.width, this.height, false);
      }
      update() {
        this.delta = this.clock!.getDelta();
        this.time += this.delta;
      }
    }
    const Common = new CommonClass();

    class MouseClass {
      mouseMoved = false;
      coords = new THREE.Vector2();
      coords_old = new THREE.Vector2();
      diff = new THREE.Vector2();
      container: HTMLElement | null = null;
      listenerTarget: Window | null = null;
      isHoverInside = false;
      hasUserControl = false;
      isAutoActive = false;
      autoIntensity = 2.0;
      takeoverActive = false;
      takeoverStartTime = 0;
      takeoverDuration = 0.25;
      takeoverFrom = new THREE.Vector2();
      takeoverTo = new THREE.Vector2();
      onInteract: (() => void) | null = null;
      private _onMouseMove = this.onMouseMove.bind(this);
      private _onTouchStart = this.onTouchStart.bind(this);
      private _onTouchMove = this.onTouchMove.bind(this);
      init(c: HTMLElement) {
        this.container = c;
        this.listenerTarget = window;
        this.listenerTarget.addEventListener("mousemove", this._onMouseMove);
        this.listenerTarget.addEventListener("touchstart", this._onTouchStart, { passive: true });
        this.listenerTarget.addEventListener("touchmove", this._onTouchMove, { passive: true });
      }
      dispose() {
        if (this.listenerTarget) {
          this.listenerTarget.removeEventListener("mousemove", this._onMouseMove);
          this.listenerTarget.removeEventListener("touchstart", this._onTouchStart);
          this.listenerTarget.removeEventListener("touchmove", this._onTouchMove);
        }
      }
      isPointInside(clientX: number, clientY: number) {
        if (!this.container) return false;
        const rect = this.container.getBoundingClientRect();
        return clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
      }
      setCoords(x: number, y: number) {
        if (!this.container) return;
        const rect = this.container.getBoundingClientRect();
        const nx = (x - rect.left) / rect.width;
        const ny = (y - rect.top) / rect.height;
        this.coords.set(nx * 2 - 1, -(ny * 2 - 1));
        this.mouseMoved = true;
      }
      setNormalized(nx: number, ny: number) {
        this.coords.set(nx, ny);
        this.mouseMoved = true;
      }
      onMouseMove(event: MouseEvent) {
        if (!this.isPointInside(event.clientX, event.clientY)) return;
        if (this.onInteract) this.onInteract();
        this.setCoords(event.clientX, event.clientY);
        this.hasUserControl = true;
      }
      onTouchStart(event: TouchEvent) {
        if (event.touches.length !== 1) return;
        const t = event.touches[0];
        if (this.onInteract) this.onInteract();
        this.setCoords(t.clientX, t.clientY);
        this.hasUserControl = true;
      }
      onTouchMove(event: TouchEvent) {
        if (event.touches.length !== 1) return;
        const t = event.touches[0];
        if (this.onInteract) this.onInteract();
        this.setCoords(t.clientX, t.clientY);
      }
      update() {
        this.diff.subVectors(this.coords, this.coords_old);
        this.coords_old.copy(this.coords);
        if (this.isAutoActive && !this.takeoverActive) this.diff.multiplyScalar(this.autoIntensity);
      }
    }
    const Mouse = new MouseClass();

    class AutoDriver {
      mouse: MouseClass;
      enabled: boolean;
      speed: number;
      resumeDelay: number;
      rampDurationMs: number;
      active = false;
      current = new THREE.Vector2();
      target = new THREE.Vector2();
      lastTime = performance.now();
      activationTime = 0;
      margin = 0.2;
      manager: { lastUserInteraction: number };
      constructor(mouse: MouseClass, manager: { lastUserInteraction: number }, opts: any) {
        this.mouse = mouse;
        this.manager = manager;
        this.enabled = opts.enabled;
        this.speed = opts.speed;
        this.resumeDelay = opts.resumeDelay;
        this.rampDurationMs = opts.rampDuration || 0;
        this.pickNewTarget();
      }
      pickNewTarget() {
        this.target.set((Math.random() * 2 - 1) * (1 - this.margin), (Math.random() * 2 - 1) * (1 - this.margin));
      }
      forceStop() { this.active = false; this.mouse.isAutoActive = false; }
      update() {
        if (!this.enabled) return;
        const now = performance.now();
        if (now - this.manager.lastUserInteraction < this.resumeDelay) {
          if (this.active) this.forceStop();
          return;
        }
        if (!this.active) {
          this.active = true;
          this.current.copy(this.mouse.coords);
          this.lastTime = now;
          this.activationTime = now;
        }
        this.mouse.isAutoActive = true;
        let dtSec = (now - this.lastTime) / 1000;
        this.lastTime = now;
        if (dtSec > 0.2) dtSec = 0.016;
        const dir = new THREE.Vector2().subVectors(this.target, this.current);
        const dist = dir.length();
        if (dist < 0.01) { this.pickNewTarget(); return; }
        dir.normalize();
        let ramp = 1;
        if (this.rampDurationMs > 0) {
          const t = Math.min(1, (now - this.activationTime) / this.rampDurationMs);
          ramp = t * t * (3 - 2 * t);
        }
        const step = this.speed * dtSec * ramp;
        this.current.addScaledVector(dir, Math.min(step, dist));
        this.mouse.setNormalized(this.current.x, this.current.y);
      }
    }

    const face_vert = `attribute vec3 position;uniform vec2 px;uniform vec2 boundarySpace;varying vec2 uv;precision highp float;void main(){vec3 pos=position;vec2 scale=1.0-boundarySpace*2.0;pos.xy=pos.xy*scale;uv=vec2(0.5)+(pos.xy)*0.5;gl_Position=vec4(pos,1.0);}`;
    const mouse_vert = `precision highp float;attribute vec3 position;attribute vec2 uv;uniform vec2 center;uniform vec2 scale;uniform vec2 px;varying vec2 vUv;void main(){vec2 pos=position.xy*scale*2.0*px+center;vUv=uv;gl_Position=vec4(pos,0.0,1.0);}`;

    const advection_frag = `precision highp float;uniform sampler2D velocity;uniform float dt;uniform bool isBFECC;uniform vec2 fboSize;uniform vec2 px;varying vec2 uv;void main(){vec2 ratio=max(fboSize.x,fboSize.y)/fboSize;if(isBFECC==false){vec2 vel=texture2D(velocity,uv).xy;vec2 uv2=uv-vel*dt*ratio;vec2 newVel=texture2D(velocity,uv2).xy;gl_FragColor=vec4(newVel,0.0,0.0);}else{vec2 spot_new=uv;vec2 vel_old=texture2D(velocity,uv).xy;vec2 spot_old=spot_new-vel_old*dt*ratio;vec2 vel_new1=texture2D(velocity,spot_old).xy;vec2 spot_new2=spot_old+vel_new1*dt*ratio;vec2 error=spot_new2-spot_new;vec2 spot_new3=spot_new-error/2.0;vec2 vel_2=texture2D(velocity,spot_new3).xy;vec2 spot_old2=spot_new3-vel_2*dt*ratio;vec2 newVel2=texture2D(velocity,spot_old2).xy;gl_FragColor=vec4(newVel2,0.0,0.0);}}`;
    const color_frag = `precision highp float;uniform sampler2D velocity;uniform sampler2D palette;uniform vec4 bgColor;varying vec2 uv;void main(){vec2 vel=texture2D(velocity,uv).xy;float lenv=clamp(length(vel),0.0,1.0);vec3 c=texture2D(palette,vec2(lenv,0.5)).rgb;vec3 outRGB=mix(bgColor.rgb,c,lenv);float outA=mix(bgColor.a,1.0,lenv);gl_FragColor=vec4(outRGB,outA);}`;
    const divergence_frag = `precision highp float;uniform sampler2D velocity;uniform float dt;uniform vec2 px;varying vec2 uv;void main(){float x0=texture2D(velocity,uv-vec2(px.x,0.0)).x;float x1=texture2D(velocity,uv+vec2(px.x,0.0)).x;float y0=texture2D(velocity,uv-vec2(0.0,px.y)).y;float y1=texture2D(velocity,uv+vec2(0.0,px.y)).y;float divergence=(x1-x0+y1-y0)/2.0;gl_FragColor=vec4(divergence/dt);}`;
    const externalForce_frag = `precision highp float;uniform vec2 force;uniform vec2 center;uniform vec2 scale;uniform vec2 px;varying vec2 vUv;void main(){vec2 circle=(vUv-0.5)*2.0;float d=1.0-min(length(circle),1.0);d*=d;gl_FragColor=vec4(force*d,0.0,1.0);}`;
    const poisson_frag = `precision highp float;uniform sampler2D pressure;uniform sampler2D divergence;uniform vec2 px;varying vec2 uv;void main(){float p0=texture2D(pressure,uv+vec2(px.x*2.0,0.0)).r;float p1=texture2D(pressure,uv-vec2(px.x*2.0,0.0)).r;float p2=texture2D(pressure,uv+vec2(0.0,px.y*2.0)).r;float p3=texture2D(pressure,uv-vec2(0.0,px.y*2.0)).r;float div=texture2D(divergence,uv).r;float newP=(p0+p1+p2+p3)/4.0-div;gl_FragColor=vec4(newP);}`;
    const pressure_frag = `precision highp float;uniform sampler2D pressure;uniform sampler2D velocity;uniform vec2 px;uniform float dt;varying vec2 uv;void main(){float step=1.0;float p0=texture2D(pressure,uv+vec2(px.x*step,0.0)).r;float p1=texture2D(pressure,uv-vec2(px.x*step,0.0)).r;float p2=texture2D(pressure,uv+vec2(0.0,px.y*step)).r;float p3=texture2D(pressure,uv-vec2(0.0,px.y*step)).r;vec2 v=texture2D(velocity,uv).xy;vec2 gradP=vec2(p0-p1,p2-p3)*0.5;v=v-gradP*dt;gl_FragColor=vec4(v,0.0,1.0);}`;
    const viscous_frag = `precision highp float;uniform sampler2D velocity;uniform sampler2D velocity_new;uniform float v;uniform vec2 px;uniform float dt;varying vec2 uv;void main(){vec2 old=texture2D(velocity,uv).xy;vec2 new0=texture2D(velocity_new,uv+vec2(px.x*2.0,0.0)).xy;vec2 new1=texture2D(velocity_new,uv-vec2(px.x*2.0,0.0)).xy;vec2 new2=texture2D(velocity_new,uv+vec2(0.0,px.y*2.0)).xy;vec2 new3=texture2D(velocity_new,uv-vec2(0.0,px.y*2.0)).xy;vec2 newv=4.0*old+v*dt*(new0+new1+new2+new3);newv/=4.0*(1.0+v*dt);gl_FragColor=vec4(newv,0.0,0.0);}`;

    class ShaderPass {
      props: any;
      uniforms: any; scene: THREE.Scene; camera: THREE.Camera; material: THREE.RawShaderMaterial | null = null; plane: THREE.Mesh | null = null;
      constructor(props: any) { this.props = props; this.uniforms = props.material?.uniforms; this.scene = new THREE.Scene(); this.camera = new THREE.Camera(); }
      init() {
        if (this.uniforms) {
          this.material = new THREE.RawShaderMaterial(this.props.material);
          const g = new THREE.PlaneGeometry(2, 2);
          this.plane = new THREE.Mesh(g, this.material);
          this.scene.add(this.plane);
        }
      }
      update() {
        Common.renderer!.setRenderTarget(this.props.output || null);
        Common.renderer!.render(this.scene, this.camera);
        Common.renderer!.setRenderTarget(null);
      }
    }

    class Simulation {
      options: any;
      fbos: any = {};
      fboSize = new THREE.Vector2();
      cellScale = new THREE.Vector2();
      advection: any; externalForce: any; viscousPass: any; divergence: any; poisson: any; pressure: any;
      constructor(opts: any) {
        this.options = { iterations_poisson: 32, iterations_viscous: 32, mouse_force: 20, resolution: 0.5, cursor_size: 100, viscous: 30, isBounce: false, dt: 0.014, isViscous: false, BFECC: true, ...opts };
        this.init();
      }
      getFloatType() { return /(iPad|iPhone|iPod)/i.test(navigator.userAgent) ? THREE.HalfFloatType : THREE.FloatType; }
      calcSize() {
        const w = Math.max(1, Math.round(this.options.resolution * Common.width));
        const h = Math.max(1, Math.round(this.options.resolution * Common.height));
        this.cellScale.set(1 / w, 1 / h);
        this.fboSize.set(w, h);
      }
      init() {
        this.calcSize();
        const type = this.getFloatType();
        const opts = { type, depthBuffer: false, stencilBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping };
        const keys = ["vel_0", "vel_1", "vel_viscous0", "vel_viscous1", "div", "pressure_0", "pressure_1"];
        keys.forEach(k => { this.fbos[k] = new THREE.WebGLRenderTarget(this.fboSize.x, this.fboSize.y, opts); });
        this.createPasses();
      }
      createPasses() {
        const cs = this.cellScale;
        this.advection = new ShaderPass({ material: { vertexShader: face_vert, fragmentShader: advection_frag, uniforms: { boundarySpace: { value: cs }, px: { value: cs }, fboSize: { value: this.fboSize }, velocity: { value: this.fbos.vel_0.texture }, dt: { value: this.options.dt }, isBFECC: { value: true } } }, output: this.fbos.vel_1 });
        this.advection.init();
        this.externalForce = new ShaderPass({ output: this.fbos.vel_1 });
        this.externalForce.init();
        const mouseG = new THREE.PlaneGeometry(1, 1);
        const mouseM = new THREE.RawShaderMaterial({ vertexShader: mouse_vert, fragmentShader: externalForce_frag, blending: THREE.AdditiveBlending, depthWrite: false, uniforms: { px: { value: cs }, force: { value: new THREE.Vector2() }, center: { value: new THREE.Vector2() }, scale: { value: new THREE.Vector2(this.options.cursor_size, this.options.cursor_size) } } });
        this.externalForce.mouse = new THREE.Mesh(mouseG, mouseM);
        this.externalForce.scene.add(this.externalForce.mouse);
        this.viscousPass = new ShaderPass({ material: { vertexShader: face_vert, fragmentShader: viscous_frag, uniforms: { boundarySpace: { value: cs }, velocity: { value: this.fbos.vel_1.texture }, velocity_new: { value: this.fbos.vel_viscous0.texture }, v: { value: this.options.viscous }, px: { value: cs }, dt: { value: this.options.dt } } }, output: this.fbos.vel_viscous1, output0: this.fbos.vel_viscous0, output1: this.fbos.vel_viscous1 });
        this.viscousPass.init();
        this.divergence = new ShaderPass({ material: { vertexShader: face_vert, fragmentShader: divergence_frag, uniforms: { boundarySpace: { value: cs }, velocity: { value: this.fbos.vel_viscous0.texture }, px: { value: cs }, dt: { value: this.options.dt } } }, output: this.fbos.div });
        this.divergence.init();
        this.poisson = new ShaderPass({ material: { vertexShader: face_vert, fragmentShader: poisson_frag, uniforms: { boundarySpace: { value: cs }, pressure: { value: this.fbos.pressure_0.texture }, divergence: { value: this.fbos.div.texture }, px: { value: cs } } }, output: this.fbos.pressure_1, output0: this.fbos.pressure_0, output1: this.fbos.pressure_1 });
        this.poisson.init();
        this.pressure = new ShaderPass({ material: { vertexShader: face_vert, fragmentShader: pressure_frag, uniforms: { boundarySpace: { value: cs }, pressure: { value: this.fbos.pressure_0.texture }, velocity: { value: this.fbos.vel_viscous0.texture }, px: { value: cs }, dt: { value: this.options.dt } } }, output: this.fbos.vel_0 });
        this.pressure.init();
      }
      resize() { this.calcSize(); for (let k in this.fbos) this.fbos[k].setSize(this.fboSize.x, this.fboSize.y); }
      update() {
        this.advection.uniforms.dt.value = this.options.dt;
        this.advection.uniforms.isBFECC.value = this.options.BFECC;
        this.advection.update();
        const forceX = (Mouse.diff.x / 2) * this.options.mouse_force;
        const forceY = (Mouse.diff.y / 2) * this.options.mouse_force;
        const cs = this.cellScale;
        const u = this.externalForce.mouse.material.uniforms;
        u.force.value.set(forceX, forceY);
        u.center.value.set(Mouse.coords.x, Mouse.coords.y);
        u.scale.value.set(this.options.cursor_size, this.options.cursor_size);
        this.externalForce.update();
        let vel = this.fbos.vel_1;
        if (this.options.isViscous) {
          const vp = this.viscousPass;
          for (let i = 0; i < this.options.iterations_viscous; i++) {
            const fbo_in = i % 2 === 0 ? vp.props.output0 : vp.props.output1;
            const fbo_out = i % 2 === 0 ? vp.props.output1 : vp.props.output0;
            vp.uniforms.velocity_new.value = fbo_in.texture;
            vp.props.output = fbo_out;
            vp.update();
          }
          vel = this.options.iterations_viscous % 2 === 0 ? this.fbos.vel_viscous1 : this.fbos.vel_viscous0;
        }
        this.divergence.uniforms.velocity.value = vel.texture;
        this.divergence.update();
        const pp = this.poisson;
        for (let i = 0; i < this.options.iterations_poisson; i++) {
          const p_in = i % 2 === 0 ? pp.props.output0 : pp.props.output1;
          const p_out = i % 2 === 0 ? pp.props.output1 : pp.props.output0;
          pp.uniforms.pressure.value = p_in.texture;
          pp.props.output = p_out;
          pp.update();
        }
        const pressure = this.options.iterations_poisson % 2 === 1 ? this.fbos.pressure_1 : this.fbos.pressure_0;
        this.pressure.uniforms.velocity.value = vel.texture;
        this.pressure.uniforms.pressure.value = pressure.texture;
        this.pressure.update();
      }
    }

    class WebGLManager {
      output: any;
      lastUserInteraction = performance.now();
      autoDriver: AutoDriver;
      constructor() {
        Common.init(container!);
        Mouse.init(container!);
        Mouse.autoIntensity = autoIntensity;
        Mouse.takeoverDuration = takeoverDuration;
        Mouse.onInteract = () => { this.lastUserInteraction = performance.now(); if (this.autoDriver) this.autoDriver.forceStop(); };
        this.autoDriver = new AutoDriver(Mouse, this, { enabled: autoDemo, speed: autoSpeed, resumeDelay: autoResumeDelay, rampDuration: autoRampDuration * 1000 });
        container!.prepend(Common.renderer!.domElement);
        const sim = new Simulation({ mouse_force: mouseForce, cursor_size: cursorSize, isViscous, viscous, iterations_viscous: iterationsViscous, iterations_poisson: iterationsPoisson, dt, BFECC, resolution, isBounce });
        const scene = new THREE.Scene();
        const camera = new THREE.Camera();
        const outputMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.RawShaderMaterial({
          vertexShader: face_vert, fragmentShader: color_frag, transparent: true, depthWrite: false,
          uniforms: { velocity: { value: sim.fbos.vel_0.texture }, boundarySpace: { value: new THREE.Vector2() }, palette: { value: paletteTex }, bgColor: { value: bgVec4 } }
        }));
        scene.add(outputMesh);
        this.output = { simulation: sim, scene, camera, mesh: outputMesh, render: () => { sim.update(); Common.renderer!.setRenderTarget(null); Common.renderer!.render(scene, camera); } };
        this._loop = this.loop.bind(this);
        this._resize = () => { Common.resize(); sim.resize(); };
        window.addEventListener("resize", this._resize);
      }
      _loop: () => void;
      _resize: () => void;
      running = false;
      loop() {
        if (!this.running) return;
        this.autoDriver.update();
        Mouse.update();
        Common.update();
        this.output.render();
        rafRef.current = requestAnimationFrame(this._loop);
      }
      start() { if (this.running) return; this.running = true; this._loop(); }
      pause() { this.running = false; if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; } }
      dispose() {
        this.pause();
        window.removeEventListener("resize", this._resize);
        Mouse.dispose();
        if (Common.renderer) {
          const c = Common.renderer.domElement;
          if (c?.parentNode) c.parentNode.removeChild(c);
          Common.renderer.dispose();
        }
      }
    }

    container.style.position = container.style.position || "relative";
    container.style.overflow = container.style.overflow || "hidden";
    const wm = new WebGLManager();
    webglRef.current = wm;
    wm.start();

    const io = new IntersectionObserver((entries) => {
      const entry = entries[0];
      isVisibleRef.current = entry.isIntersecting && entry.intersectionRatio > 0;
      if (webglRef.current) {
        isVisibleRef.current && !document.hidden ? webglRef.current.start() : webglRef.current.pause();
      }
    }, { threshold: [0, 0.01, 0.1] });
    io.observe(container);
    intersectionObserverRef.current = io;

    const ro = new ResizeObserver(() => {
      if (webglRef.current) webglRef.current._resize();
    });
    ro.observe(container);
    resizeObserverRef.current = ro;

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      resizeObserverRef.current?.disconnect();
      intersectionObserverRef.current?.disconnect();
      webglRef.current?.dispose();
      webglRef.current = null;
    };
  }, [colors, mouseForce, cursorSize, isViscous, viscous, iterationsViscous, iterationsPoisson, dt, BFECC, resolution, isBounce, autoDemo, autoSpeed, autoIntensity, takeoverDuration, autoResumeDelay, autoRampDuration]);

  return <div ref={mountRef} className={`liquid-ether-container ${className}`} style={style} />;
}
