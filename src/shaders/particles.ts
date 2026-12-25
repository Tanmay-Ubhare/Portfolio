export const particlesVertex = /* glsl */ `
uniform float clock,dive,pixels,scroll;
uniform vec2 pointer;
varying float alpha, bubble;
void main(){
  float z=position.z;
  bubble=step(.945,z);
  vec2 pos=position.xy;
  pos.x+=.011*sin(clock*.36*z+pos.y*352.)+pointer.x*.03*z;
  pos.y=fract(pos.y+.018*scroll*z+clock*(.005+.009*z)+pointer.y*.017*z);
  alpha=(.12+.52*z)*smoothstep(.01,.14,pos.y)*(1.-smoothstep(.91,1.,pos.y));
  alpha*=.48+.52*smoothstep(.2,.7,pos.x);
  alpha*=1.-smoothstep(.52,.83,dive);
  gl_Position=vec4(pos*2.-1.,-.5,1.);
  gl_PointSize=pixels*mix(1.35+3.6*z*z,6.+210.*(z-.945),bubble);
}`;
export const particlesFragment = /* glsl */ `
varying float alpha,bubble;
void main(){
  vec2 q=gl_PointCoord*2.-1.;
  float d=length(q);
  float dust=exp(-d*d*4.5);
  float rim=exp(-pow(abs((d-.68)*8.),2.))*(.14+.55*abs(q.y));
  float spec=3.*exp(-42.*dot(q+vec2(.32,.46),q+vec2(.32,.46)));
  float a=mix(dust,rim+spec,bubble);
  gl_FragColor=vec4(.65,.93,1.,alpha*a);
}`;
