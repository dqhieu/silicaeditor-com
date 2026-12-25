// The crystal flower as a lens: it draws the flower with whatever is behind it bent by its petals.

/** How far the petals look aside at most, in widths of the flower. `flower-bend.webp` is in parts of it. */
const REACH = 0.039

const VERTEX = `
attribute vec2 corner;
varying vec2 at;
void main() {
  at = corner;
  gl_Position = vec4(corner.x, -corner.y, 0., 1.);
}`

// Lengths are in widths of the flower, with its middle at 0.
const FRAGMENT = `
precision highp float;
varying vec2 at;
uniform sampler2D flower, bend, behind;
uniform vec2 turn;      // the cosine and sine of its tilt
uniform float room;     // from the middle of the canvas to its edge
uniform float zoom, tall, dark;
uniform vec2 middle;    // of the flower on the picture behind it, from 0 to 1
uniform vec2 unit;      // one width of the flower on that picture

const vec3 LUMA = vec3(.299, .587, .114);

vec2 toPage(vec2 p) { return vec2(turn.x * p.x - turn.y * p.y, turn.y * p.x + turn.x * p.y) * zoom; }
vec3 look(vec2 p) { return texture2D(behind, middle + toPage(p) * unit).rgb; }

void main() {
  vec2 page = at * room / zoom;
  vec2 p = vec2(turn.x * page.x + turn.y * page.y, turn.x * page.y - turn.y * page.x);
  vec2 uv = vec2(p.x, p.y / tall) + .5;
  if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) { gl_FragColor = vec4(0.); return; }

  vec4 petal = texture2D(flower, uv);
  float cover = min(petal.a / .15, 1.);
  // Half a pixel of its own keeps the halves of the picture apart.
  float half_x = clamp(uv.x * .5, .002, .498);
  vec3 slope = texture2D(bend, vec2(half_x, uv.y)).rgb;
  vec3 around = texture2D(bend, vec2(half_x + .5, uv.y)).rgb;
  vec2 aside = (slope.rg - .5) * 2. * ${REACH};

  // Each color bends a little differently, which gives the letters their fringes.
  vec2 from = p * .98;
  vec3 seen = vec3(look(from - aside * .65).r, look(from - aside).g, look(from - aside * 1.35).b);

  vec3 onWhite = petal.rgb + 1. - petal.a;
  float light = dot(onWhite, LUMA);
  float gold = clamp((onWhite.r - onWhite.b - .16) * 5., 0., 1.);
  // The petals are thinner over the letters, so that those stay easy to read.
  float ink = dot(seen, LUMA);
  float letter = mix(1. - ink, ink, dark);
  float thin = 1. - .6 * letter * (1. - gold);
  vec3 color = petal.rgb * thin + seen * (1. - petal.a * thin);

  // At night the petals shine by themselves.
  vec3 glow = pow(clamp(onWhite - around * .6, 0., 1.), vec3(1.1)) * dark;
  color = 1. - (1. - color) * (1. - glow * (1. - .6 * letter));
  float glint = clamp((light - slope.b) * 3.2, 0., 1.) * step(.72, light);
  color += (1. - color) * glint * mix(.3, .5, dark) * (1. - .6 * letter);
  color = mix(color, onWhite, mix(.02, .05, dark));
  gl_FragColor = vec4(color * cover, cover);
}`

export type Pose = {
  /** The middle of the flower on the picture behind it, and its width there, in CSS pixels. */
  x: number
  y: number
  width: number
  /** In radians. */
  tilt: number
  zoom: number
}

export class Petals {
  private readonly gl: WebGLRenderingContext
  private readonly uniforms: Record<string, WebGLUniformLocation | null> = {}
  private readonly tall: number
  private behind = { width: 1, height: 1, dark: false }

  /** `room` is how much wider the canvas is than the flower, for it to tilt in. */
  constructor(
    private readonly canvas: HTMLCanvasElement,
    flower: HTMLImageElement,
    bend: HTMLImageElement,
    private readonly room: number,
  ) {
    const gl = canvas.getContext('webgl')
    if (!gl) throw new Error('No WebGL')
    this.gl = gl
    this.tall = flower.naturalHeight / flower.naturalWidth
    const program = gl.createProgram()!
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'No program')
    gl.useProgram(program)
    for (const name of ['flower', 'bend', 'behind', 'turn', 'room', 'zoom', 'tall', 'dark', 'middle', 'unit'])
      this.uniforms[name] = gl.getUniformLocation(program, name)

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const corner = gl.getAttribLocation(program, 'corner')
    gl.enableVertexAttribArray(corner)
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)

    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
    this.texture(0, 'flower', flower, true)
    this.texture(1, 'bend', bend, false)
  }

  private texture(unit: number, name: string, source: TexImageSource, premultiply: boolean) {
    const { gl } = this
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE)
    for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source)
    gl.uniform1i(this.uniforms[name]!, unit)
  }

  /** What the petals bend. `width` and `height` are its size on the page. */
  lay(picture: HTMLCanvasElement, width: number, height: number, dark: boolean) {
    const { gl } = this
    gl.activeTexture(gl.TEXTURE2)
    gl.deleteTexture(gl.getParameter(gl.TEXTURE_BINDING_2D))
    this.texture(2, 'behind', picture, false)
    this.behind = { width, height, dark }
  }

  draw({ x, y, width, tilt, zoom }: Pose) {
    const { gl, uniforms, behind, canvas } = this
    const size = Math.round(width * this.room * Math.min(devicePixelRatio, 3))
    if (canvas.width !== size) canvas.width = canvas.height = size
    gl.viewport(0, 0, size, size)
    gl.uniform2f(uniforms.turn!, Math.cos(tilt), Math.sin(tilt))
    gl.uniform1f(uniforms.room!, this.room / 2)
    gl.uniform1f(uniforms.zoom!, zoom)
    gl.uniform1f(uniforms.tall!, this.tall)
    gl.uniform1f(uniforms.dark!, behind.dark ? 1 : 0)
    gl.uniform2f(uniforms.middle!, x / behind.width, y / behind.height)
    gl.uniform2f(uniforms.unit!, width / behind.width, width / behind.height)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }
}

/**
 * The words of `elements` as they are on the page, on a picture of `area`. Letter by letter, since
 * not every browser can space or kern the letters of a canvas as the page does.
 */
export function copyWords(area: HTMLElement, elements: Iterable<HTMLElement>): HTMLCanvasElement {
  const box = area.getBoundingClientRect()
  const scale = Math.min(devicePixelRatio, 3, 4096 / Math.max(box.width, box.height))
  const canvas = Object.assign(document.createElement('canvas'), {
    width: Math.round(box.width * scale),
    height: Math.round(box.height * scale),
  })
  const context = canvas.getContext('2d', { alpha: false })!
  context.fillStyle = getComputedStyle(document.body).backgroundColor
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.scale(canvas.width / box.width, canvas.height / box.height)
  const range = document.createRange()
  for (const element of elements) {
    const style = getComputedStyle(element)
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    context.fillStyle = style.color
    const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = context.measureText('x')
    const words = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
    while (words.nextNode()) {
      const node = words.currentNode as Text
      for (let i = 0; i < node.length; i++) {
        const letter = node.data[i]!
        if (!letter.trim()) continue
        range.setStart(node, i)
        range.setEnd(node, i + 1)
        const at = range.getBoundingClientRect()
        const baseline = at.top + (at.height - ascent - descent) / 2 + ascent
        context.fillText(letter, at.left - box.left, baseline - box.top)
      }
    }
  }
  return canvas
}
