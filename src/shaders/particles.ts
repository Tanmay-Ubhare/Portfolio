export const particlesVertex = /* glsl */ `
uniform float clock,dive,pixels,scroll,ascent;
uniform vec2 pointer;
varying float alpha, bubble, glow;
void main(){
  float z=position.z;
  glow=smoothstep(.86,1.,dive);
  bubble=step(.945-.14*ascent,z)*(1.-glow);
  vec2 pos=position.xy;
  pos.x+=.011*sin(clock*.36*z+pos.y*352.)+pointer.x*.03*z;
  pos.y=fract(pos.y+(.018+.055*ascent)*scroll*z+clock*(.005+.009*z)+pointer.y*.017*z);
  alpha=(.12+.52*z)*smoothstep(.01,.14,pos.y)*(1.-smoothstep(.91,1.,pos.y));
  alpha*=.48+.52*smoothstep(.2,.7,pos.x);
  float flicker = .55 + .45 * sin(clock*(.52+z)+position.x*500.);
  alpha*=1.-smoothstep(.38,.6,dive)+glow*flicker*1.85;
  alpha+=ascent*.26*bubble;
  gl_Position=vec4(pos*2.-1.,-.5,1.);
  gl_PointSize=pixels*mix(1.35+3.6*z*z+glow*20.*pow(z,5.),6.+210.*abs(z-.945),bubble);
}`;
export const particlesFragment = /* glsl */ `
varying float alpha,bubble,glow;
void main(){
  vec2 q=gl_PointCoord*2.-1.;
  float d=length(q);
  float dust=exp(-d*d*4.5);
  float rim=exp(-pow(abs((d-.68)*8.),2.))*(.14+.55*abs(q.y));
  float spec=3.*exp(-42.*dot(q+vec2(.32,.46),q+vec2(.32,.46)));
  float a=mix(dust,rim+spec,bubble);
  float halo = .24*exp(-d*d*3.) + 1.3*exp(-d*d*50.);
  vec3 tint = mix(vec3(.65,.93,1.),vec3(.12,.96,1.),glow);
  gl_FragColor=vec4(tint,alpha*mix(a,halo,glow));
}`;
