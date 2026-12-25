export const glassVertex = /* glsl */ `
varying vec3 vNormal, vLocal, vEye, vSide;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  vNormal=normalMatrix*normal;
  vSide=normal;
  vLocal=position;
  vEye=p.xyz;
  gl_Position=projectionMatrix*p;
}`;

export const glassFragment = /* glsl */ `
varying vec3 vNormal,vLocal,vEye,vSide;
uniform sampler2D spectrum;
uniform float clock,strength,light,ior,layer,focus;
float bell(float v,float w){return exp(-v*v/(w*w));}
float band(float v,float w) {
  float aa=max(.0008,fwidth(v)*.57);
  return 1.-smoothstep(w-aa,w+aa,abs(v));
}
float box(vec2 p,vec2 b,float r){
  vec2 q=abs(p)-b+r;
  return min(max(q.x,q.y),0.)+length(max(q,0.))-r;
}
float line(vec2 p,vec2 a,vec2 b){
  vec2 pa=p-a, ba=b-a;
  return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.));
}
float brackets(vec2 p){
  vec2 q=abs(p);
  float signs=line(q,vec2(.5,0.),vec2(.267,.212));
  float slash=line(p,vec2(-.102,.315),vec2(.102,-.315));
  return min(signs,slash);
}
vec3 studio(vec3 r){
  float k=dot(r,vec3(.7,.43,-.4));
  float a=dot(r,vec3(-.28,.88,.38));
  float b=dot(r,vec3(.51,.56,.55));
  vec3 c=vec3(.002,.018,.086);
  c+=vec3(.013,.32,.95)*smoothstep(-.1,.7,a);
  c+=vec3(.42,.83,1.)*bell(k-.64,.065);
  c+=vec3(.06,.42,.98)*bell(k+.64,.17);
  c+=vec3(.61,.96,1.)*bell(b+.54,.042);
  c+=vec3(.1,.83,1.)*bell(a-.84,.09);
  c+=vec3(.48,.93,1.4)*bell(a+.68,.06);
  c+=vec3(.15,.6,1.15)*bell(k+.15,.042);
  c+=vec3(1.3,1.45,1.65)*bell(b-.54,.04);
  return c;
}
void main(){
  vec3 N=normalize(vNormal),I=normalize(vEye);
  vec2 p=vLocal.xz;
  vec3 axis=abs(normalize(vSide));
  vec3 R=reflect(I,N);
  vec3 T=refract(I,N,1./ior);
  float face=clamp(-dot(I,N),0.,1.);
  float fresnel=.055+.945*pow(1.-face,3.);
  float d=-box(p,vec2(.99,.80),.095);
  float y=vLocal.y;
  float pos=p.x-p.y;
  float t=clock*.28+layer*.76;
  float glint=bell(pos+.27+.84*sin(t),.18);
  float edgeMix=smoothstep(.005,.084,d);
  float waves=texture2D(spectrum,p*.39+vec2(.02,-.04)*t).b;
  vec3 refl=studio(R),through=studio(reflect(T,normalize(N+vec3(.1,-.1,.08))));
  vec3 cyan=vec3(.04,.82,1.);
  vec3 ice=vec3(.68,.98,1.);
  vec3 c=mix(vec3(.001,.054,.245),vec3(.026,.33,.79),.5-.28*p.y-.18*p.x);
  c+=vec3(.02,.085,.135)*waves;
  c+=vec3(.02,.24,.31)*bell(pos+.26,.42);
  c+=vec3(.0,.16,.36)*bell(pos-.38,.68);
  c*=1.-.24*layer;
  c+=refl*.27+through*vec3(.06,.18,.29);
  c+=vec3(.06,.34,.46)*glint*.25;
  // The upper plane transmits much less light than the polished perimeter.
  float sweep=bell(pos+.61+.13*cos(t),.19)+.16*bell(pos+.32,.04);
  c*=vec3(.52,.38,.59);
  c+=vec3(.04,.14,.24)*sweep;
  c+=vec3(.008,.08,.13)*bell(p.y+.67,.22);
  c+=vec3(.04,.1,.15)*bell(p.x-.72,.18);
  c+=ice*.26*bell(d-.10,.032)*glint;
  c*=1.-.44*smoothstep(-.55,.35,p.y);
  float grid=max(band(fract(p.x*8.+.5)-.5,.012),band(fract(p.y*8.+.5)-.5,.012));
  float frame=box(p,vec2(.861,.677),.056);
  float outline=band(frame,.0034)+.35*band(frame+.038,.0018);
  c+=outline*ice*.61;
  if(layer<.5){
    // Etched pair of angle brackets and a slash on the interface layer.
    float glyph=brackets(p);
    c+=grid*vec3(.02,.08,.135)*(1.-smoothstep(-.14,-.01,frame));
    c+=ice*.22*bell(glyph,.08);
    c=mix(c,vec3(.92,1.,1.),band(glyph,.046));
    vec2 q=p+vec2(.734,.545);
    float dots=length(vec2(mod(q.x+.048,.096)-.048,q.y));
    if(abs(q.x-.096)<.142)c+=ice*band(dots,.023);
    c+=ice*.7*band(line(p,vec2(-.73,.54),vec2(-.29,.54)),.006);
    c+=ice*.6*band(line(p,vec2(.51,.54),vec2(.71,.54)),.006);
  }else if(layer<1.5){
    // Processor and copper traces on the service layer.
    vec2 q=abs(p);
    if(q.x>q.y)q=q.yx;
    float core=box(p,vec2(.31),.026);
    c*=.69+.22*smoothstep(-.06,.035,core);
    c+=cyan*(band(core,.012)+band(core+.042,.004));
    vec2 m=vec2(q.x-.32*max(0.,q.y-.41),q.y);
    float pin=abs(fract(m.x*13.+.5)-.5);
    float trace=band(pin,.06)*step(m.x,.297)*step(.31,q.y)*step(q.y,.64);
    c+=cyan*trace*(.6+.8*bell(fract(t+q.y*1.6),.14));
    c+=ice*.72*band(length(vec2(pin/13.,q.y-.622)),.014)*step(m.x,.30);
    c+=ice*.6*band(box(p,vec2(.18),.016),.006);
  }else{
    // Regular rows of storage cells beneath the circuitry.
    vec2 cell=fract(p*vec2(9.,9.)+.5)-.5;
    float dotGrid=1.-smoothstep(.055,.132,length(cell));
    c+=cyan*dotGrid*(.55+.35*sin(p.x*5.+t))*step(.18,d);
    c+=cyan*.34*band(frame+.132,.003);
    c+=vec3(.0,.28,.72)*bell(p.x+p.y+.56,.18);
  }
  vec3 side=vec3(.001,.025,.125)+.19*refl+.17*through;
  side+=vec3(.0,.12,.53)*(.41+.52*sin(80.*y+pos*3.+layer));
  side+=cyan*bell(y+.029,.01)*.45;
  side+=ice*bell(y-.021,.003)*.61;
  side+=ice*.39*bell(y+.001,.0028);
  side+=cyan*(.17+.72*glint)*bell(y-.035,.03);
  side+=refl*(.34*fresnel+.18)+ice*bell(face,.12);
  side+=vec3(.13,.37,.65)*bell(face-.6,.045);
  side*=.45+.45*glint+.29*bell(pos-.35,.16);
  side+=ice*bell(y-.015,.0025)*.74;
  side+=ice*bell(pos-.58-.29*sin(t),.08)*.9;
  side+=cyan*bell(pos-.46-.29*sin(t),.028)*.6;
  side+=ice*bell(pos+.57+.22*cos(t),.1)*.52;
  float rim=bell(d-.064,.009)+.56*bell(d-.04,.006)+.36*bell(d-.089,.005);
  c=mix(side,c,edgeMix*axis.y);
  c+=vec3(.48,.91,1.)*rim*(.46+.94*glint);
  c+=vec3(.26,.76,1.)*bell(d,.008)*.51;
  c+=vec3(.17,.47,.72)*bell(d-.084,.054)*glint;
  c+=focus*vec3(.03,.17,.22);
  c*=.68+light*.32;
  gl_FragColor=vec4(c,strength);
}`;
