import { clamp } from '../story'

const vertex = `
attribute vec2 point;
varying vec2 vUv;
void main() {
  vUv=vec2(0.5+point.x*0.5, 0.5-point.y*0.5);
  gl_Position=vec4(point,0.,1.);
}`

// The lens turns around the opening of the ribbon, followed by a slower
// refractive wave along the glass. Its motion continues between scrolls.
const fragment = `
precision highp float;
uniform sampler2D original;
uniform float time;
uniform float travel;
uniform vec2 pointer;
varying vec2 vUv;
void main() {
  vec2 uv = vUv;
  vec2 c = vec2(0.735,0.292);
  vec2 p = (uv-c)*vec2(1.5,1.);
  float r = length(p);
  float t = time*0.44;
  float twist = (0.105*sin(t+r*5.)+0.041*sin(t*1.67-r*9.0)+travel*0.56)*exp(-r*1.7);
  twist += dot(pointer, vec2(.035, -.055));
  float cs = cos(twist), sn = sin(twist);
  vec2 rot = mat2(cs,-sn,sn,cs)*p;
  vec2 offset = (rot-p)*vec2(.66667,1.);
  offset += .009*vec2(sin(uv.y*5.+t), cos(uv.x*7.2+t*1.45));
  offset += .005*vec2(cos(uv.x*10.-t+uv.y*7.),sin(uv.x*7.-t*1.3+uv.y*11.));
  vec2 d = min(uv,1.0-uv);
  uv += offset*smoothstep(0.,0.146,min(d.x,d.y))*smoothstep(0.,0.16,r);
  vec3 light = texture2D(original, uv).rgb;
  float k = .5+.5*cos(uv.x*11.+uv.y*6.-t*3.1+r*9.);
  float glint = k*k*k*k*k;
  float sheen = smoothstep(.90,1.,cos(uv.x*6.4+uv.y*4.2-t*2.7+pointer.x*3.2));
  light *= vec3(0.975,0.98,1.0)+glint*vec3(.14,.16,.2);
  light += sheen * light * light * mix(vec3(.16,.32,.6),vec3(.65,.28,.12),uv.y);
  gl_FragColor=vec4(light,1.0);
}`

export class Optics {
  private canvas: HTMLCanvasElement
  private gl?: WebGLRenderingContext
  private image: HTMLImageElement
  private disposed = false
  private clock?: WebGLUniformLocation | null
  private scroll?: WebGLUniformLocation | null
  private mouse?: WebGLUniformLocation | null

  constructor(root: HTMLElement) {
    this.canvas = root.querySelector<HTMLCanvasElement>('.refraction')!
    this.image = root.querySelector<HTMLImageElement>('.flux')!
    if (this.image.complete && this.image.naturalWidth) this.init()
    else this.image.addEventListener('load', this.init, { once: true })
  }

  private init = () => {
    if (this.disposed) return
    const gl = this.canvas.getContext('webgl', { alpha: false, depth: false, antialias: false, powerPreference: 'low-power' })
    const debug = gl?.getExtension('WEBGL_debug_renderer_info')
    const renderer = gl && debug ? String(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)) : ''
    if (!gl || /SwiftShader|llvmpipe|Software Rasterizer/i.test(renderer)) {
      this.canvas.closest('.cinema')?.setAttribute('data-efficient', '')
      return
    }
    const w = clamp(Math.ceil(innerWidth * devicePixelRatio), 840, 1350)
    this.canvas.width = w
    this.canvas.height = Math.round(w / 1.5)
    const program = gl.createProgram()!
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return
      gl.attachShader(program, shader)
      gl.deleteShader(shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const point = gl.getAttribLocation(program, 'point')
    gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0)
    gl.enableVertexAttribArray(point)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, this.image)
    this.clock = gl.getUniformLocation(program, 'time')
    this.scroll = gl.getUniformLocation(program, 'travel')
    this.mouse = gl.getUniformLocation(program, 'pointer')
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
    this.gl = gl
    this.canvas.addEventListener('webglcontextlost', this.hide)
    this.canvas.addEventListener('webglcontextrestored', this.init)
  }

  private hide = () => {
    this.canvas.style.opacity = '0'
    this.gl = undefined
  }

  draw(time: number, frame: number, x: number, y: number) {
    if (!this.gl) return
    const gl = this.gl
    gl.uniform1f(this.clock!, time)
    gl.uniform1f(this.scroll!, frame)
    gl.uniform2f(this.mouse!, x, y)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    if (this.canvas.style.opacity !== '1') this.canvas.style.opacity = '1'
  }

  dispose() {
    this.disposed = true
    this.image.removeEventListener('load', this.init)
    this.canvas.removeEventListener('webglcontextlost', this.hide)
    this.canvas.removeEventListener('webglcontextrestored', this.init)
    this.hide()
  }
}
