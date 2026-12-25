// One instanced school. A travelling wave bends each fish increasingly
// towards its tail, with small phase differences between neighbours.
export const shoalVertex = /* glsl */ `
uniform float clock, aspect, dive, scroll;
varying float opacity;
float random(float n) { return fract(sin(n * 41.73) * 1538.32); }
void main() {
  float id = float(gl_InstanceID);
  float phase = random(id+14.);
  float size = .014 + .021*phase;
  float t = clock*(3.5+phase) + id*1.81;
  float travel = fract(.68 + .016*clock);
  vec2 center = vec2(1.45*travel-.24, .77);
  center.x += .24*(random(id+8.)-.5) + .013*sin(.3*t);
  center.y += .106*(random(id+1.)-.5) + .019*sin(clock*.51+id) + .054*scroll;
  center.y += .08*(center.x-.5);
  vec2 p = position.xy;
  float tail = 1.-smoothstep(-.5,.15,p.x);
  p.x += tail*.065*sin(t-3.*p.x);
  p.y += tail*.052*cos(t-3.*p.x);
  float heading = .13 + .18*sin(t*.31);
  p = mat2(cos(heading),sin(heading),-sin(heading),cos(heading))*p;
  center += p * size / vec2(aspect,1.);
  opacity = (.38+.39*phase)*(1.-smoothstep(.09,.22,dive));
  gl_Position = vec4(center*2.-1.,.7,1.);
}`;

export const shoalFragment = /* glsl */ `
varying float opacity;
void main(){
  gl_FragColor = vec4(.004,.062,.123,opacity);
}`;
