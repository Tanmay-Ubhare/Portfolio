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
uniform sampler2D artwork;
uniform float clock, focus, opacity;
void main(){
  vec2 uv = vUv;
  vec2 edge = min(uv, 1.-uv) * vec2(1.6, 1.);
  float border = min(edge.x, edge.y);
  float glint = .5 + .5*sin(9.*uv.x + 5.*uv.y - clock*.8);
  float rim = 1.-smoothstep(.002, .006, border);
  vec3 color = texture2D(artwork, uv).rgb;
  color = mix(vec3(.015,.14,.24), color, .4+.60*focus);
  color += vec3(.08,.27,.32)*exp(-12.*border)*(.25+.75*glint);
  color += vec3(.58,.94,1.)*(.27+.69*glint)*rim;
  gl_FragColor = vec4(color, opacity * (.8 + .2*focus));
}`;
