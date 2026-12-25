export const compassVertex = /* glsl */ `
varying vec3 vNormal,vPoint,vView;
void main(){
  vec4 eye=modelViewMatrix*vec4(position,1.);
  vNormal=normalMatrix*normal;
  vPoint=position;
  vView=eye.xyz;
  gl_Position=projectionMatrix*eye;
}`;

export const compassFragment = /* glsl */ `
varying vec3 vNormal,vPoint,vView;
uniform float clock,strength,part;
const float PI=3.14159265;

float glow(float v,float w){return exp(-v*v/(w*w));}
float stripe(float v,float width){
  float aa=max(.0005,.6*fwidth(v));
  return 1.-smoothstep(width-aa,width+aa,abs(v));
}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.00584))));}
float ticks(float a,float count,float width){
  float s=sin(a*count*.5);
  return stripe(s,width);
}
vec3 reflection(vec3 r){
  float t=clock*.21;
  float x=dot(r,vec3(.79,.6,.12))+.1*sin(t);
  float y=dot(r,vec3(-.46,.79,.45));
  vec3 color=vec3(.008,.044,.105)+vec3(.02,.14,.26)*(r.y+.92);
  color+=vec3(.31,.72,1.)*glow(x-.48,.24);
  color+=vec3(1.1,1.28,1.43)*glow(x-.38,.052);
  color+=vec3(.84,.98,1.)*glow(y+.52,.075);
  color+=vec3(.21,.71,1.4)*glow(x+.56,.13);
  color+=vec3(1.4,1.5,1.6)*glow(x+.58,.021);
  color+=vec3(.24,.58,.85)*glow(y-.94,.08);
  return color;
}

void main(){
  vec3 n=normalize(vNormal),eye=normalize(vView);
  vec3 env=reflection(reflect(eye,n));
  vec2 p=vPoint.xy;
  float r=length(p);
  float a=atan(p.x,p.y);
  float grain=hash(gl_FragCoord.xy)-.5;
  vec3 ice=vec3(.65,.96,1.);
  vec3 aqua=vec3(.06,.87,1.);
  vec3 gold=vec3(1.,.74,.34);
  vec3 c;
  if(part<.5){
    // Deep enamel dial, engraved wind rose and minute track.
    c=vec3(.004,.031,.106)+vec3(.0,.102,.20)*glow(r-.46,.32);
    c+=vec3(.02,.09,.17)*glow(p.x+p.y-.25,.3);
    c+=aqua*.055*glow(r-.41,.22);
    float minor=ticks(a,120.,.21)*step(.801,r);
    float major=ticks(a,24.,.084)*step(.78,r);
    float point=ticks(a,6.,.028)*step(.685,r);
    c+=ice*(.62*minor+.65*major)+gold*point;
    c+=aqua*(.68*stripe(r-.84,.003)+.46*stripe(r-.778,.001));
    c+=ice*.45*stripe(r-.57,.0018)+aqua*.31*stripe(r-.547,.0012);
    c+=aqua*.28*ticks(a,72.,.22)*step(.512,r)*step(r,.544);
    c+=ice*.42*stripe(r-.197,.002);
    c+=aqua*.27*stripe(r-.344,.0016);
    // Short alternating points behind the long facets.
    float phi=mod(a+PI/12.,PI/6.)-PI/12.;
    float reach=mix(.39,.555,step(0.,cos(6.*a)));
    float edge=abs(sin(phi))*r+.16*(cos(phi)*r-reach);
    float facet=step(0.,phi);
    vec3 star=mix(vec3(.035,.21,.38),vec3(.3,.71,.84),facet);
    c=mix(c,star*(.53+.35*cos(a-.7)),1.-smoothstep(-.004,.004,edge));
    c+=ice*.28*stripe(edge,.0017);
    c+=env*.085+grain*.023;
  }else if(part<1.5){
    // Bezel and knurled edge, with thin inlaid metal bands.
    c=env*.53+vec3(.015,.077,.155);
    c+=ice*.34*glow(r-.951,.004);
    c+=aqua*(.64*glow(r-.873,.006)+.58*glow(r-.968,.006));
    c+=aqua*.22*glow(r-.865,.03);
    if((r>.889 && r<.905)||(r>.937 && r<.946)){
      c=(.18+.92*env.b)*gold+env*.21;
    }
    if(r>.977) c*=.55+.42*sin(a*144.);
    c+=grain*.055;
  }else if(part<2.5){
    // The bearing needle has two beveled faces on each side.
    float shine=step(0.,p.x);
    c=p.y>0.?mix(vec3(.94,.46,.085),vec3(1.,.87,.49),shine)
             :mix(vec3(.09,.49,.72),vec3(.69,.96,1.),1.-shine);
    c+=env*.27+grain*.023;
  }else if(part<3.5){
    c=(.31+env.b*.91)*gold+env*.21;
    if(r<.068)c=vec3(.008,.165,.24)+env*.53+aqua*glow(r-.055,.009);
  }else{
    // Curved mineral crystal. Only the reflected light is added to the face.
    float fresnel=pow(1.-max(0.,dot(n,-eye)),2.);
    float strip=p.x+.55*p.y+.38+.14*sin(clock*.36);
    c=env*(.072+.47*fresnel)+ice*.17*glow(strip,.13);
    c+=ice*.13*glow(strip-.15,.018)+aqua*.38*glow(r-.852,.015);
  }
  gl_FragColor=vec4(c,strength);
}`;
