// ============ the ground close by, as the card sees it ============
// The dive's ground and the ground page's story meet here. The dive draws its ground in two steps: a net gives the height, a picture of the soil gives slope, color and gloss.
// Close to the eye both take what the story says instead, and the dive's own light, sea, air and clouds do the rest, so nothing has to be matched afterwards.
const{GEO,Ground,GROUND_ACTS,Scene,LEVELS:SHEETS,COMMON:NEARC,LAND_GLSL,SHADE_GLSL,STUFF_GLSL,TAPS_GLSL,LOOK_GLSL,habitOf,puffsOf}=GROUND_PAGE;
// jOn: how much of the story is there yet, how far it reaches from the eye, how high its middle lies, whether this world has a sea. jHalf: from the middle to the edges. jHere: where the eye is
const NEAR=`
uniform vec4 jOn;uniform vec2 jHalf,jHere;uniform float jSea;uniform vec3 jS,jE,jNo;
vec2 jAt(vec3 d){d-=jS;return vec2(dot(d,jE),dot(d,jNo));}
float jHow(vec2 p){vec2 b=jHalf-abs(p);return jOn.x*(1.-smoothstep(.62,1.,length(p-jHere)/jOn.y))*smoothstep(0.,60.,min(b.x,b.y));}
float jDry(float z){return jOn.w>0.?smoothstep(1.2,5.,jOn.z+z-jSea):1.;} // the shore stays as the sea knows it
`;
// for the net, and for whatever stands on the ground: the height at a place, no finer than what is drawn there
const NETJ=NEAR+LAND_GLSL+`
vec4 jLand(vec2 p,float cell){int l=0;vec2 e;for(;l<${SHEETS-1};l++){e=abs((p-jLv[l].xy)/jLv[l].z-.5-jRing.y*.5)/jRing.x;if(max(e.x,e.y)<1.)break;}
  float mo=l<${SHEETS-1}?clamp((max(e.x,e.y)-.80)/.17,0.,1.):0.,L=clamp(log2(cell/jLv[0].z)-1.,float(l)+mo,${SHEETS-1}.);int a=int(L);float f=L-float(a);
  vec4 h=quad((p-jLv[a].xy)/jLv[a].z-.5,a);if(f>.002)h=mix(h,quad((p-jLv[a+1].xy)/jLv[a+1].z-.5,a+1),f);return h;}
float jHigh(vec3 d,float cell,float h){if(jOn.x<=0.)return h;vec2 p=jAt(d);float k=jHow(p);if(k<=0.)return h;vec4 z=jLand(p,cell);return mix(h,jOn.z+z.x,k*jDry(z.z));}
`;
// for the soil: slope, color, gloss, how open it lies and whether the sun gets there. o3.w carries three things at once: how much of the story there is, and either how closed in a place is or how it glows
const SOILJ=NEAR+NEARC+`vec3 jSunC,jZen,jHor,jGnd;vec3 air(vec3 d){return vec3(0.);}`+LAND_GLSL+SHADE_GLSL+STUFF_GLSL+`uniform sampler2DArray jK,jM;uniform vec4 jTurf,jFallen;uniform float jGreen,jBare;
`+TAPS_GLSL+`
void jSoil(vec3 b,vec3 rd,float t,float w,vec3 up,inout vec4 o0,inout vec4 o1,inout vec4 o3){
  if(jOn.x<=0.||t>jOn.y*2.)return;vec2 p_=jAt(b);float how=jHow(p_);if(how<=.002)return;
  int vL=0;vec2 e_;for(;vL<${SHEETS-1};vL++){e_=abs((p_-jLv[vL].xy)/jLv[vL].z-.5-jRing.y*.5)/jRing.x;if(max(e_.x,e_.y)<1.)break;}
  float vMo=vL<${SHEETS-1}?clamp((max(e_.x,e_.y)-.80)/.17,0.,1.):0.,d=t;vec4 h4=quad((p_-jLv[vL].xy)/jLv[vL].z-.5,vL);how*=jDry(h4.z);if(how<=.002)return;
  vec3 vP=vec3(p_,h4.x),q=vec3((p_-jLv[vL].xy)*jLv[vL].w,float(vL));vec3 N0=vec3(textureLod(jN,q,0.).xy*2.-1.,0.);N0.z=sqrt(max(.03,1.-dot(N0.xy,N0.xy)));
  vec3 r_=vec3(dot(rd,jE),dot(rd,jNo),dot(rd,up));float ci=max(-dot(r_,N0),.09);vec2 mj=normalize(r_.xy+1e-5)*w/ci;float ma=length(mj),foot=max(ma/float(TAPS),w),L=clamp(log2(max(foot,1e-5)/jLv[0].z)+.35,float(vL)+vMo,${SHEETS-1}.);
`+LOOK_GLSL+`
  // on a living world, where plants grow: fallen leaves under the trees and grass between them, in the colors of what grows here. Farther off or as long as no plants are there, the dive's own color of the place takes over
  if(jTurf.w>0.){vec2 x=vP.xy;float A_=nz(vec3(x*.031,.2)).r,B_=nz(vec3(x*.37,.4)).r,C_=nz(vec3(x*2.3,.6)).r,D_=nz(vec3(x*11.,.8)).r,sh_=clamp(jTurf.w-1.,0.,1.),on=(1.-smoothstep(.45,1.,length(N0.xy)/N0.z))*(1.-wet)*(1.-jBare),far_=mix(1.,smoothstep(30.,150.,t),sh_);
    float l=jFallen.w*smoothstep(-.55,.35,A_+.6*B_+.3*C_)*on,g=smoothstep(.30,.62,jGreen*1.1+.45*A_+.30*B_+.22*C_+.15*D_)*on;al=mix(al,jFallen.rgb*max(.2,.85+.45*C_+.6*D_),l*.9);al=mix(al,jTurf.rgb*max(.2,.85+.25*A_+.35*C_+.55*D_),g*.92);gl*=1.-.8*max(l,g);al=mix(al,o1.rgb*(.92+.16*C_),far_*on*.94);gl*=1.-.8*far_*on;}
  sun*=shade(vP+N*.012);float hot_=0.;if(k.a>.004&&wet<.02)hot_=k.a*2.*(.75+.5*nz(vec3(p.xy*.4,jTime*.05)).r+.3*nz(p*3.).r);
  vec3 s_=-(N.x*jE+N.y*jNo)/max(N.z,.14);s_-=up*dot(s_,up);o0=mix(o0,vec4(jOn.z+h4.x,s_),how);o1.rgb=mix(o1.rgb,al,how);
  o3.y=mix(o3.y,clamp(gl*.85+me*.3,0.,1.),how);o3.z*=mix(1.,sun,how);float part=floor(how*15.+.5);o3.w=hot_>.02?-(part+clamp(hot_*how/3.,0.,.96)):part+.96*clamp(1.-ao,0.,1.);
}
`;
// for what is drawn over the ground: stones, crystals, liquids, vents. They get the dive's sun, sky, air, cloud shade and dust, in the frame of the place: x east, y north, z up
const LITJ='\n'+HEAD.slice(HEAD.indexOf('#define'))+HASH+PAT+VIEW+`uniform float uRad;`+AIR+SKYBITS+NEAR+`uniform sampler2D uVb;uniform vec2 uVi;
vec3 jSunC,jZen,jHor,jGnd;vec3 jOut(vec3 d){return d.x*jE+d.y*jNo+d.z*uUp;}
void jLit(vec3 r){vec3 up=normalize(uUp+jOut(r)/uRad);float h=max(jOn.z+jEye.z+r.z,0.),mu=dot(up,uS);vec3 sn=sunAt(h,mu),amb=uSC*(uBr*1.35+.045)*(.15+.58*smoothstep(-.12,.45,mu))+sn*.05;sn*=own(h,mu);
  if(uVm>0.){vec4 m=mapAt(up);amb*=1.-.86*uVm*overcast(m);sn*=1.-uVm*sunShade(up,uS,mu,h,m);}amb+=uFa;
  if(uClK>0.||uWq>0){gV=1.-uVm;vec3 cu=normalize(up+uS*(uHc/uRad)/max(mu,.12));sn*=1.-.72*smoothstep(.05,.8,cover(cu,7.))*(uClK>0.?uClK:1.);}
  jSunC=sn*1.15;jZen=jHor=amb*.95;jGnd=amb*.24+sn*max(mu,0.)*.07;}
vec3 air(vec3 d){vec3 L,T;air(jOut(d),1e9,3,.5,L,T);return L;}
vec3 sky(vec3 d){return air(d)+jSunC*8.*smoothstep(jSunR*1.6+.004,jSunR*.8,acos(clamp(dot(d,jSun),-1.,1.)));}
vec3 tone(vec3 c){return c;}
vec3 fog(vec3 c,vec3 p,float rel){vec3 r=jOut(p-jEye),L,T;float t=length(r);air(r/t,t,3,.5,L,T);c=c*T+L;
  if(uVm>0.&&uFog.w>0.){vec4 a=mapAt(uUp),b=mapAt(normalize(uUp*uRad+r));float k=uDd>0.?.5*(smoothstep(.12,.7,a.r)+smoothstep(.12,.7,b.r)):.5*(pow(max(a.b,0.),.63)+pow(max(b.b,0.),.63));vec4 q=textureLod(uVb,gl_FragCoord.xy*uVi,0.);c=mix(mix(uFog.rgb,q.rgb/max(1.-q.a,.05),smoothstep(.95,.7,q.a)),c,exp(-uVm*uFog.w*k*t));}return c;}
`;
// for the corners of all these: how deep they lie, in the dive's own measure of depth
const DEEPJ=NEAR+`uniform float jDeep;vec4 deep(vec4 P){if(jDeep>0.){float w=P.w;P.z=(2.*log2(max(1e-4,1.+w*4.))/jDeep-1.)*w;}return P;}
`;
