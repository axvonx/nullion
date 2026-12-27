import { RING_SHARE } from './motion';

/** One triangle over the whole picture. */
export const CORNERS = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

/** How far the disc leans toward the eye. */
const TILT = (24 * Math.PI) / 180;

/**
 * Once per size: every pixel's ray, bent round the hole as the Landauer room does it (.lavish/fidelity/scenes/landauer/z5-3t.js).
 * Where it crosses the disc, up to three times (radius, negative for the underside; angle), the photon ring, and whether the hole keeps it.
 */
export const RAYS = `#version 300 es
precision highp float;layout(location=0) out vec4 A;layout(location=1) out vec4 B;uniform vec4 box;uniform vec2 size;
const float D=40.,BC=2.598,NY=${Math.cos(TILT).toFixed(6)},NZ=${(-Math.sin(TILT)).toFixed(6)}; // the eye's distance and the shadow's radius, in horizon radii; the disc's normal
void main(){vec2 q=box.xy+gl_FragCoord.xy/size*box.zw;vec3 v=normalize(vec3(q*BC/D,1.)),p=vec3(0.,0.,-D);vec3 L=cross(p,v);float h2=dot(L,L),r=D,low=D,s0=p.z*NZ;vec2 H[3];H[0]=H[1]=H[2]=vec2(0.);int n=0;float cap=0.;
 for(int i=0;i<900;i++){float dt=min(1.5,.05*r);vec3 o=p;v+=p*(-.75*h2/pow(r,5.)*dt);p+=v*dt;r=length(p);v+=p*(-.75*h2/pow(r,5.)*dt);low=min(low,r);
  float s1=p.y*NY+p.z*NZ;if((s0>0.)!=(s1>0.)&&n<3){vec3 h=mix(o,p,s0/(s0-s1));float hr=length(h);if(hr>1.6&&hr<12.){float w=h.y*NZ-h.z*NY;H[n]=vec2(s0>0.?hr:-hr,atan(w,h.x));n++;}}
  s0=s1;if(r<1.){cap=1.;break;}if(r>12.&&dot(p,v)>0.)break;}
 A=vec4(H[0],H[1]);B=vec4(H[2],cap>0.?0.:clamp(1.-(low-1.5)/.16,0.,1.),cap);}`;

/** Every frame: the rooms as rings going down the hole, the disc's fire over them, and the words painted on it. */
export const SCREEN = `#version 300 es
precision highp float;precision highp sampler2DArray;out vec4 o;
uniform vec2 C;                  // the hole's middle, in pixels
uniform float rh,t;              // its radius in pixels; seconds
uniform float go,first,texR;     // how far this step is; the slot of the first ring; a room picture's side
uniform float off,tw,heatUp;     // where the words are; how far their trail reaches; extra heat
uniform sampler2DArray rooms;uniform sampler2D word,rayA,rayB;
uniform vec3 accent[8];uniform float ready[8];
uniform vec3 band;               // the words: from, to (horizon radii), their arc
uniform vec4 box;                // the part of the picture whose rays are traced
uniform vec4 bit,burst;          // motion.ts, Fallen
const float PI=3.14159265,K=${RING_SHARE};
float hash(float n){return fract(sin(n*127.1)*43758.5453);}
// the game's own black hole's colours, dark to white-hot
vec3 heat(float h){h=clamp(h,0.,1.)*5.;vec3 c0=vec3(.02,.012,.03),c1=vec3(.27,.045,.03),c2=vec3(.66,.16,.05),c3=vec3(1.,.44,.1),c4=vec3(1.,.76,.36),c5=vec3(1.,.96,.84);
 return h<1.?mix(c0,c1,h):h<2.?mix(c1,c2,h-1.):h<3.?mix(c2,c3,h-2.):h<4.?mix(c3,c4,h-3.):mix(c4,c5,h-4.);}
const float RIN=3.5073,ROUT=11.4,CE=.9135; // the Landauer hole's disc, in horizon radii
float n2(vec2 p,float m){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 float a=hash(i.x*17.3+mod(i.y,m)*1.13),b=hash((i.x+1.)*17.3+mod(i.y,m)*1.13),c=hash(i.x*17.3+mod(i.y+1.,m)*1.13),d=hash((i.x+1.)*17.3+mod(i.y+1.,m)*1.13);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
float wrap(float a){return a-2.*PI*floor(a/(2.*PI)+.5);}
float omega(float r){return .95*pow(RIN/r,1.5);}
// the fire: arcs that turn faster the nearer they are, so they shear into spirals and thin out while new ones take over
float layer(float r,float a,float tau,float seed){float w=(a+omega(r)*tau)/(2.*PI)+seed*.37,q=r+tau*.045;
 float s=pow(n2(vec2(q*1.5+seed*9.,w*5.),5.),1.5)*.9+pow(n2(vec2(q*4.6+seed*5.,w*11.),11.),2.)*.75+pow(n2(vec2(q*13.+seed*3.,w*14.),14.),2.4)*.7;return s;}
float fire(float r,float a){const float T=9.;float x=t/T,f0=fract(x),f1=fract(x+.5),s0=floor(x),s1=floor(x+.5)+.5;
 return layer(r,a,(f0-.5)*T,mod(s0*3.1,19.))*(1.-abs(2.*f0-1.))+layer(r,a,(f1-.5)*T,mod(s1*3.1,19.))*(1.-abs(2.*f1-1.));}
// clumps: knots of hotter matter that wind inwards, stretch and go in
float clumps(float r,float a){float s=0.;for(int j=0;j<4;j++){float fj=float(j),T=11.+fj*2.3,x=t/T+fj*.29,c=floor(x),g=fract(x),rj=mix(8.8,2.4,g*g*(.5+.5*g)),h=hash(c*7.7+fj*3.3);
  float aj=h*6.283-omega(rj)*g*T*.9,da=wrap(a-aj),dr=r-rj;da+=dr*.42;da=wrap(da);float wa=.16+g*.8;
  s+=exp(-dr*dr/(.16+.22*(1.-g)))*exp(-da*da/(wa*wa))*smoothstep(0.,.12,g)*smoothstep(1.,.9,g)*(1.1-.35*g);}return s;}
// letters stay hard-edged pixels however far they are bent
vec2 ink(float u,float v){vec2 z=vec2(textureSize(word,0)),q=vec2(fract(u),clamp(v,0.,1.))*z,w=vec2(max(fwidth(u*z.x),1e-4),max(fwidth(v*z.y),1e-4));w.x=min(w.x,1.);w.y=min(w.y,1.);vec2 i=floor(q-.5)+.5,f=clamp((q-i-.5)/w+.5,0.,1.);return textureLod(word,(i+f)/z,0.).rg*step(0.,v)*step(v,1.);}
vec3 room(vec2 q,float s){ // s: how far down the tunnel, in hole radii
 float B=2.6,u=log(s/B)/log(K)+go,k=floor(u),Sk=B*pow(K,k-go);vec2 l=normalize(q)*s/Sk;
 float rho=length(l),th=(k-go)*.1;l=mat2(cos(th),sin(th),-sin(th),cos(th))*l;
 float idx=mod(first+k,8.);int sl=int(idx+.5)%8;float px=Sk*rh;
 vec3 c=textureLod(rooms,vec3(.5+.5*l.x,.5-.5*l.y,float(sl)),max(0.,log2(texR*.5/px)-.25)).rgb*ready[sl];
 float e=(1.-rho)/(1.-K);
 c*=mix(.42,1.,smoothstep(0.,.16,e)); // each room lies a step below the one before
 float lw=max(.011,1.6/px);c=mix(c,vec3(.01),smoothstep(lw*2.6,lw*1.8,1.-rho));c=mix(c,accent[sl],smoothstep(lw*1.3,lw*.7,1.-rho)*.95);
 return c;}
// one crossing of the disc: how hot it is there, and how much it hides of what lies behind
float acc=0.,tr=1.;
void hit(float rs,float a,float k){if(rs==0.)return;float r=abs(rs),d;
 float f=fire(r,a),cl=clumps(r,a),rag=n2(vec2(r*2.,(a+omega(9.)*t)/(2.*PI)*9.),9.);
 float body=smoothstep(RIN-.25,RIN+.35,r)*smoothstep(ROUT,ROUT-2.9,r+rag*1.3-.4);
 float fallIn=smoothstep(1.7,RIN,r)*step(r,RIN+.35)*pow(n2(vec2(3.,(a+log(r)*5.+t*1.7)/(2.*PI)*7.),7.),3.)*.8; // threads torn off the inner edge
 d=clamp(body*(.2+.95*f)+fallIn+cl*body,0.,1.4);
 float em=d*(1.+heatUp)*pow(RIN/r,1.05)*(.64-.34*cos(a)*CE)*(rs<0.?.75:1.)*(k>.5?.85:1.)+cl*body*.45;
 if(burst.w>0.){vec2 p=vec2(cos(a),sin(a))*r-burst.xy;float R=length(p),z=burst.z;for(int i=0;i<3;i++){float g=z-float(i)*.13;if(g>0.&&g<1.)em+=smoothstep(.2,.02,abs(R-g*(2.3+float(i)*.4)))*(1.-g)*(1.-g)*1.5*body;}}
 float al=.88*min(d,1.);
 if(rs>0.){float v=(band.y-r)/(band.y-band.x);if(v>0.&&v<1.){vec2 kk=vec2(0.);for(int i=0;i<4;i++){float o=off+float(i)*tw,u=.5-wrap(a-PI*.5-o)/band.z,g=i==0?1.:.34-.08*float(i);if(u>0.&&u<1.){vec2 z=ink(u,v);kk=max(kk,z*g);}if(tw==0.)break;}
   em=mix(em,.02,kk.g*.96);al=max(al,kk.g);em=mix(em,1.75+.4*f+.5*cl,kk.r);}
  float near=smoothstep(.62,.46,abs(wrap(a-PI*.5-off))/band.z)*smoothstep(band.x-.5,band.x+.1,r)*smoothstep(band.y+.5,band.y-.1,r);em*=mix(1.,.62,near*(1.-smoothstep(.9,1.,em)));}
 acc+=tr*em;tr*=1.-al;}
void main(){vec2 q=(gl_FragCoord.xy-C)/rh;float roll=.045*sin(t*.23)+.02*sin(t*.61),cr=cos(roll),sr=sin(roll);vec2 z=mat2(cr,sr,-sr,cr)*q/(1.+.012*sin(t*.9));float r=length(q),a=atan(z.y,z.x);
 float rs=r-.95/max(r,.4);vec3 c=room(q,max(rs,.3));float glow=exp(-max(0.,length(z*vec2(.42,1.))-1.)*1.9);
 c*=.1+.9*smoothstep(1.05,3.,length(z*vec2(.62,1.15)));c+=c*vec3(1.6,.7,.25)*glow*(1.+.35*sin(t*1.3)*sin(t*.47)); // its light falls on the rooms
 vec2 uv=(z-box.xy)/box.zw;
 if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){ivec2 px=ivec2(uv*vec2(textureSize(rayA,0)));vec4 A=texelFetch(rayA,px,0),B=texelFetch(rayB,px,0);
  if(B.w>0.)c=vec3(.006,.004,.012);
  hit(A.x,A.y,0.);hit(A.z,A.w,1.);hit(B.x,B.y,2.);
  float ring=B.z*tr*(.4-.6*cos(a+PI)*-1.*CE*.5+.35*n2(vec2(1.,(a+t*1.9)/(2.*PI)*9.),9.))*1.5;
  c=c*tr+heat(1.-exp(-acc*1.55))*smoothstep(.0,.12,acc);c=max(c,heat(clamp(ring,0.,1.))*smoothstep(.02,.3,ring));}
 if(bit.w>=0.){vec2 b=(q-bit.xy)/bit.z;float on=0.;ivec2 g=ivec2(floor((b+1.)*vec2(2.5,3.5)));if(abs(b.x)<1.&&abs(b.y)<1.){if(bit.w<.5)on=(g.x==0||g.x==4)?((g.y>0&&g.y<6)?1.:0.):((g.y==0||g.y==6)?1.:0.);else on=(g.x==2||(g.y==0&&g.x>0&&g.x<4)||(g.x==1&&g.y==5))?1.:0.;}
  c=mix(c,vec3(.9,.97,1.),on);}
 o=vec4(c,1.);}`;
