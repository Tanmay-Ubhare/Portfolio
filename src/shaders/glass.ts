export const frameVertex = /* glsl */ `
varying vec2 vUv;
void main(){
  vUv = uv;
  vec3 p = position;
  p.z -= 0.085 * p.x * p.x;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
}`;

export const frameFragment = /* glsl */ `
varying vec2 vUv;
uniform sampler2D artwork, spectrum;
uniform float clock, focus, opacity;
void main(){
  vec2 uv = vUv;
  vec2 edge = min(uv, 1.-uv) * vec2(1.6, 1.);
  float border = min(edge.x, edge.y);
  float glint = .5 + .5*sin(9.*uv.x + 5.*uv.y - clock*.8);
  float rim = 1.-smoothstep(.002, .006, border);
  // Two counter-moving samples from the water's slope map bend the
  // image at the glass edge and concentrate light into narrow ribbons.
  vec2 flow = vec2(clock * .009, -clock * .016);
  vec2 point = uv * vec2(.41, .26);
  vec3 a = texture2D(spectrum, point + flow).rgb - .5;
  vec3 b = texture2D(spectrum, point.yx * 1.41 - flow + a.xy * .018).rgb - .5;
  float caustic = pow(max(0., 1. - 9. * abs(a.z + b.z)), 4.);
  vec2 bend = (a.xy + b.xy) * (.002 + .035 * exp(-border * 29.));
  vec3 color = texture2D(artwork, clamp(uv + bend, .001, .999)).rgb;
  color += vec3(.14,.42,.49) * caustic * (.17 + .83 * exp(-border * 12.));
  rim *= .75 + caustic;
  color = mix(vec3(.015,.14,.24), color, .4+.60*focus);
  color += vec3(.08,.27,.32)*exp(-12.*border)*(.25+.75*glint);
  color += vec3(.58,.94,1.)*(.27+.69*glint)*rim;
  gl_FragColor = vec4(color, opacity * (.8 + .2*focus));
}`;
