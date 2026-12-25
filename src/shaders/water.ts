// Water is projected onto a tessellated, camera-relative horizon. The packed
// spectrum contains two partial derivatives and the wave height.
export const waterVertex = /* glsl */ `
uniform float clock;
varying vec2 vScreen;
void main(){
  vec2 p=position.xy*1.045;
  float wave=sin(7.*p.x+2.*p.y+clock*.64)+.42*sin(14.*p.x-3.*p.y-clock*.73);
  vScreen=vec2(p.x,-p.y)*.5+.5;
  p.y+=.0035*wave*smoothstep(.15,1.,p.y);
  p.x+=.002*cos(8.*p.y-clock*.8);
  gl_Position=vec4(p,.999,1.);
}`;

export const waterFragment = /* glsl */ `
varying vec2 vScreen;
uniform sampler2D spectrum;
uniform float clock, dive, light, aspect;
uniform vec2 pointer, pulse;
uniform float pulseTime;
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float gauss(float v){return exp(-v*v);}
vec3 field(vec2 p){return (texture2D(spectrum,p).rgb-.5)*3.5;}
void main(){
  vec2 uv=vScreen;
  vec2 ripple=uv-pulse;
  ripple.x*=aspect;
  float radius=length(ripple);
  float dt=clock-pulseTime;
  uv+=.007*ripple/(.05+radius)*sin(113.*radius-16.*dt)*exp(-2.1*dt)*gauss((radius-.2*dt)*15.);
  float t=clock*.066;
  uv+=pointer*.005;
  float x=(uv.x-.705)*min(2.2,aspect);
  float y=uv.y + dive*.64;
  float d=x+.44*y;
  float halo=gauss(d*1.64);
  float shaft=(x+.5*y)/(y+.41);
  float r=(texture2D(spectrum,vec2(shaft*.27+.011*t,.013*t)).r-.5)*5.0;
  float s=(texture2D(spectrum,vec2(shaft*.74-.021*t,.14-.012*t)).r-.5)*5.;
  float l=field(vec2(shaft*1.3+.08*t,.59)).z;
  float rays=pow(max(.0,.47+r*.43+s*.22+l*.12),2.4);
  float beams=(rays*.59+.68*gauss(shaft*5.)+.3*gauss((shaft+.45)*11.))*gauss(shaft*.85);
  vec3 color=vec3(.002,.018,.072);
  color+=vec3(.0,.083,.27)*exp(-y*1.9);
  color+=vec3(.0,.27,.65)*halo*exp(-y*2.);
  color+=vec3(.01,.46,.54)*gauss(d*2.6)*exp(-y*3.7);
  color+=vec3(.27,.69,.84)*beams*exp(-y*2.95)*light;
  color+=vec3(.20,.36,.37)*gauss((x+.08)*4.)*gauss(y*4.2);
  // Grazing view of the water with a tightening perspective at its horizon.
  float h=.377-y-.13*x*x;
  if(h>.014){
    float z=1./max(h,.058);
    vec2 p=vec2(x*z*.23,z*.18);
    vec3 a=field(p*.52+vec2(.034*t,t*.09));
    p+=a.xy*.013;
    vec3 b=field(p+vec2(-.067*t,t*.03));
    vec3 c=field(p*2.23+vec2(.018*t,-.08*t));
    vec3 slope=a*.71+b*.69+c*.38;
    #ifdef FINE
      slope+=field(p*4.7+vec2(.13*t,.056*t))*.17;
    #endif
    vec3 n=normalize(vec3(slope.xy*.62,1.));
    vec3 eye=normalize(vec3(.65*x,1.,.37+h));
    float facing=max(0.,dot(eye,n));
    float fres=pow(1.-facing,4.);
    float shine=pow(max(0.,dot(n,normalize(vec3(-x*.76,.63,1.)))),13.);
    float lines=pow(1.-smoothstep(.0,.115,abs(slope.y-.16+.12*slope.x)),1.55);
    float energy=gauss((x+.015)*2.5)*exp(-y*4.);
    float glint=(shine+.17*lines+.21*smoothstep(.75,.86,facing))*(energy*2.8+.13);
    float caustic=.12*lines+.73*facing*facing+.22*fres;
    vec3 lit=color*(.20+caustic)+vec3(.52,1.,1.)*glint+energy*vec3(.07,.29,.34);
    float broken=slope.z*.032+.012*b.y;
    color=mix(color,lit, smoothstep(.06,.305,h+broken));
  }
  // Scatter light through layers of increasing optical depth.
  color+=vec3(0.,.037,.108)*gauss((x-.28)*1.85)*gauss((y-.54)*2.4)*light;
  color*=1.-.44*smoothstep(.54,1.2,y);
  color*=1.-.40*smoothstep(.32,.88,length((uv-.5)*vec2(1.13,.82)));
  color*=.65+.35*smoothstep(.03,.59,uv.x);
  // Let the last sunlight give way to cold pools of light at depth.
  float deep = smoothstep(.38, .94, dive);
  color = mix(color, vec3(.003,.014,.059), deep * .86);
  float floorLight = gauss((uv.y - 1.06) * 2.9);
  float shimmer = .8 + .2 * sin(clock * .32 + 6. * uv.x);
  color += vec3(.0,.34,.39) * gauss((uv.x-.18)*3.8) * floorLight * shimmer * deep;
  color += vec3(.09,.12,.43) * gauss((uv.x-.88)*3.1) * floorLight * deep;
  color += vec3(.0,.09,.18) * gauss((uv.x-.46)*2.4) * gauss((uv.y-.62)*2.) * deep;
  color+=(hash(gl_FragCoord.xy)-.5)*.022;
  gl_FragColor=vec4(color,1.);
}`;
