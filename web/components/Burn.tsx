"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const REST = 52;
const GLOW_MS = 6000;

const VERTEX = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";

/* A noise field, lowest near the middle, decides when each point of the paper burns. */
const FRAGMENT = `precision highp float;varying vec2 v;uniform sampler2D tex;uniform float t,time;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){
  vec2 uv=(v-.5)*1.12+.5;
  if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.){gl_FragColor=vec4(0.);return;}
  vec2 q=vec2(uv.x,uv.y*1.387);
  float d=length((uv-vec2(.53,.45))*vec2(1.12,1.))*1.05;
  float e=d+(fbm(q*3.2)-.5)*.52+(fbm(q*17.)-.5)*.09-(t*1.35-.28);
  vec3 c=texture2D(tex,uv).rgb;
  c=mix(c,c*vec3(.80,.62,.42),smoothstep(.15,.03,e));
  c=mix(c,vec3(.09,.05,.04),smoothstep(.055,.018,e+(fbm(q*30.)-.5)*.03));
  float glow=smoothstep(.016,.002,e)*(.72+.28*n(q*22.+time*1.6));
  c=mix(c,mix(vec3(1.,.32,.03),vec3(1.,.93,.6),glow),glow);
  float a=smoothstep(-.003,.002,e);
  gl_FragColor=vec4(c*a,a);
}`;

function compile(gl: WebGLRenderingContext) {
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, "p");
    gl.linkProgram(program);
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export default function Burn() {
    const stage = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const range = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const box = stage.current!, view = canvas.current!, slider = range.current!;
        const paper = box.querySelector<HTMLImageElement>(".paper")!;
        const abort = new AbortController();
        const { signal } = abort;

        const cutPaper = () => {
            const cut = () => { paper.style.clipPath = `inset(0 0 ${slider.value}% 0)`; };
            slider.addEventListener("input", cut, { signal });
            cut();
        };

        const gl = view.getContext("webgl", { alpha: true, premultipliedAlpha: true });
        const program = gl && compile(gl);
        if (!gl || !program) {
            cutPaper();
            return () => { abort.abort(); paper.style.clipPath = ""; };
        }

        let frame = 0;
        const observers: { disconnect(): void }[] = [];

        const start = () => {
            if (signal.aborted) return;
            gl.useProgram(program);
            gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
            gl.enableVertexAttribArray(0);
            gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
            gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, texture);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            const uT = gl.getUniformLocation(program, "t"), uTime = gl.getUniformLocation(program, "time");

            const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
            const began = performance.now();
            let value = still ? REST : 0, auto = !still, visible = true, restAt = began + GLOW_MS;

            const draw = (now: number) => {
                gl.uniform1f(uT, value / 100);
                gl.uniform1f(uTime, still ? 0 : now / 1000);
                gl.drawArrays(gl.TRIANGLES, 0, 3);
            };
            const loop = (now: number) => {
                if (auto) {
                    const k = Math.min(1, Math.max(0, (now - began - 700) / 3200));
                    value = REST * (1 - Math.pow(1 - k, 2.4));
                    slider.value = String(value);
                    if (k === 1) auto = false;
                }
                draw(now);
                // The embers stop once nothing has moved for a while, to save battery.
                frame = visible && !still && now < restAt ? requestAnimationFrame(loop) : 0;
            };

            const wake = () => {
                restAt = performance.now() + GLOW_MS;
                if (still) draw(performance.now());
                else if (!frame) frame = requestAnimationFrame(loop);
            };

            slider.value = String(value);
            slider.addEventListener("input", () => { auto = false; value = Number(slider.value); wake(); }, { signal });

            const resize = new ResizeObserver(() => {
                const ratio = Math.min(devicePixelRatio || 1, 2);
                view.width = Math.round(view.offsetWidth * ratio);
                view.height = Math.round(view.offsetHeight * ratio);
                gl.viewport(0, 0, view.width, view.height);
                draw(performance.now());
            });
            resize.observe(box);
            const seen = new IntersectionObserver(([entry]) => {
                visible = entry.isIntersecting;
                if (visible) wake();
            });
            seen.observe(box);
            observers.push(resize, seen);
            view.addEventListener("webglcontextlost", () => { cancelAnimationFrame(frame); visible = false; box.classList.remove("lit"); cutPaper(); }, { signal });
            box.classList.add("lit");
        };

        const texture = new window.Image();
        texture.onload = start;
        texture.onerror = cutPaper;
        texture.src = "/work/paper.webp";

        return () => {
            abort.abort();
            cancelAnimationFrame(frame);
            observers.forEach((o) => o.disconnect());
            box.classList.remove("lit");
        };
    }, []);

    return (
        <figure className="burn">
            <div className="stage" ref={stage}>
                <Image className="phone" src="/work/wfh-form.webp" width={700} height={1515} priority alt="The WFH Plumbing inspection app, asking the same water meter questions as the paper form." />
                <Image className="paper" src="/work/paper.webp" width={1000} height={1387} priority alt="A paper home inspection list filled in by hand." />
                <canvas ref={canvas} aria-hidden="true" />
            </div>
            <figcaption>
                <label>
                    <span aria-hidden="true">Paper</span>
                    <input ref={range} type="range" min={0} max={100} step="any" defaultValue={REST} aria-label="Burn the paper form away to show the app" />
                    <span aria-hidden="true">Software</span>
                </label>
                <small>WFH Plumbing&apos;s inspection list, redrawn with sample answers, and the app that replaced it.</small>
            </figcaption>
        </figure>
    );
}
