// ============ the plants close by ============
// On a world that lives, the plants' page works out which 36 kinds grow at a spot: each is a history of its own, birth by birth. It asks its planet for height, rain and warmth,
// and here that planet is the dive's own world. The plants stand on the dive's ground, in its light, its wind and its seasons, and within their reach the dive's own trees make room.
// A stand is as wide as sixteen kilometers, so one seldom walks out of it. It depends on the key, the place and the age of the world, and on nothing else.
const GROVEW=16000,THEN=1400,GLOBEN=256,FOOTN=256,FOOTS=[.4,1.6,6.4],TALLR=PHONE?250:430,GROVE={scene:null,map:null,now:null,face:null,bed:null,bad:false,on:0,show:0,t:0,id:'',idT:0};
// the world as a map on the six sides of a cube, a spot every forty kilometers: height over the sea, warmth at the shore, rain
const GLOBEF=HEAD+HASH+GROUND+`uniform vec3 uA;uniform vec4 jGl;out vec4 o;
void main(){ivec2 p=ivec2(gl_FragCoord.xy);int n=${GLOBEN},f=p.x/n;vec2 s=(vec2(p.x-f*n,p.y)+.5)/float(n),w=mix((1.-4.*(1.-s)*(1.-s))/3.,(4.*s*s-1.)/3.,step(.5,s));
  vec3 u=normalize(f==0?vec3(1,w):f==1?vec3(-w.x,1,w.y):f==2?vec3(-w,1):f==3?vec3(-1,-w.y,-w.x):f==4?vec3(w.y,-1,-w.x):vec3(w.y,w.x,-1)),d=u*jGl.x-uA,e,s_=slow(d,jGl.y);
  o=vec4(rise(d,jGl.y,vec4(s_.x,0,0,0),s_.y,e).x-uLow,jGl.z-46.*u.z*u.z+1.6*s_.z,clamp((s_.z*.55+.60)/1.15,0.,1.),1.);}`;
// the dive's ground around the eye on three sheets, so that a plant's foot is found quickly: height, and whether anything can stand there
const LEVELF=HEAD+HASH+GROUND+`uniform vec3 uA,jS,jE,jNo;uniform vec4 jTo,zKv,zKs;out vec4 o;
void main(){vec2 x=(gl_FragCoord.xy-.5)*jTo.z+jTo.xy;vec3 d=jS+jE*x.x+jNo*x.y-normalize(jS+uA)*(dot(x,x)/(2.*uRad)),e;float oc=min(24.,log2(uRad/(F0*jTo.z*1.6)));vec3 s_=slowly(d,oc);vec4 H=rise(d,oc,vec4(s_.x,0,0,0),s_.y,e);vec3 up=normalize(uA+d);
  float sl=length(H.yzw-up*dot(H.yzw,up)),bare=dot(gK,zKs.xyz)>0.?min(1.,max(max(gK.x*zKv.x,gK.y*zKv.y),gK.z*zKv.z)):0.;o=vec4(H.x-jTo.w,(1.-bare)*(1.-smoothstep(.62,1.,sl))*(uWet>0.?smoothstep(1.2,4.,H.x-uLow+.8*e.z):1.),0.,1.);}`;
// where a plant's foot is and how much of it is there. jRise: how far all of them have come up. k: its own number, so that they don't all come at once
const FOOTJ='precision highp sampler2DArray;'+DEEPJ+LAND_GLSL+`
uniform sampler2DArray jBed;uniform vec4 jBx[3];uniform float jRise;
vec2 jFoot(vec2 p,float k){int l=0;vec2 q;for(;l<2;l++){q=(p-jBx[l].xy)/jBx[l].z;if(min(q.x,q.y)>1.&&max(q.x,q.y)<${FOOTN-2}.)break;}q=clamp((p-jBx[l].xy)/jBx[l].z,0.,${FOOTN-1}.-.01);ivec2 i=ivec2(q);vec2 f=q-vec2(i),
  b=mix(mix(texelFetch(jBed,ivec3(i,l),0).xy,texelFetch(jBed,ivec3(i+ivec2(1,0),l),0).xy,f.x),mix(texelFetch(jBed,ivec3(i+ivec2(0,1),l),0).xy,texelFetch(jBed,ivec3(i+ivec2(1,1),l),0).xy,f.x),f.y);
  float w=jHow(p);if(w>0.){int L;float m;vec4 h=land(p,L,m);w*=jDry(h.z);b.x=mix(b.x,h.x,w);b.y*=1.-w*smoothstep(0.,.05,h.y-h.x);}return vec2(b.x,smoothstep(k*.75,k*.75+.25,b.y*jRise));}
`;
const LEAFJ='precision highp sampler2D;precision highp sampler3D;precision highp sampler2DArray;precision highp sampler2DArrayShadow;uniform vec3 jSun,jEye;uniform float jSunR,jSnow;\n'+LITJ+SHADE_GLSL;
// ---- what the plants' page asks, answered by the dive's world. This runs here and in the hands beside the page ----
const groveText=E=>{const{Planet,Flora,Stand,Work,spotAt,h1}=E,globe=m=>{const P=new Planet(m.key);P.noted=m.h;P.notedW=m.w;P.notedR=m.r;P.ages=100;return P}; // now lies between two cold spells, as THEN is a whole number of them
  // the dive's hills instead of its own
  class Flat extends Stand{constructor(P,life,code,T,A){super(P,life,code,T,A);this.zw=-1e9;this.k=h1(this.k+A.own|0)}z(){return 0}}
  class Hand extends Work{globe(q){this.M=q;this.id=this.sid=''}
    world(q){if(this.id!==q.life){this.id=q.life;this.sid='';this.P=globe(this.M);this.F=new Flora(this.P,q.life)}}
    lines(q){this.world(q);const[f,s,t]=spotAt(q.code);return{list:q.L.map(L=>{const n=this.F.births,x=this.F.kindAt(L,f,s,t,q.T,q.here);x.births=this.F.births-n;return x})}}
    stand(q){const id=q.life+'/'+q.A.own;if(this.sid!==id){this.world(q);this.S=new Flat(this.P,q.life,q.code,q.T,q.A);this.sid=id}return this.S}}
  return{globe,Flat,Hand}};
const{Engine:ENGINE,Scene:GroveScene}=FLORA_PAGE,GROVES=groveText(ENGINE);
const GROWERS=crew(`const Engine=(${FLORA_PAGE.make})(),W=new((${groveText})(Engine).Hand);self.onmessage=e=>{const{id,job,q}=e.data;let a,err;try{a=W[job](q)}catch(x){err=String(x&&x.stack||x)}const give=a&&a.give||[];if(a)delete a.give;self.postMessage({id,a,err},give)};`,()=>new GROVES.Hand,4);
// ---- getting ready ----
function groveReady(){if(!PROG.level){program('level',VFULL,LEVELF);program('globe',VFULL,GLOBEF);return false}
  if(!GROVE.scene){GROVE.scene=new GroveScene(gl,PHONE,FOOTJ,LEAFJ);GROWERS.start();gl.bindVertexArray(null);return false}
  return['level','globe'].every(n=>PROG[n].ok||!SITE.par||gl.getProgramParameter(PROG[n].p,SITE.par.COMPLETION_STATUS_KHR))&&GROVE.scene.ready()}
if(NEARBY){let n=0;const t=setInterval(()=>{if(busy||!W||!W.w||!living(W)||SITE.bad||!SITE.all||++n<4)return;try{if(!SITE.scene.ready())return;if(GROVE.bad||groveReady())clearInterval(t)}catch(e){GROVE.bad=true;console.warn('the plants close by: '+(e.message||e))}},400)}
function groveMap(w,v,id){const n=GLOBEN,c=w.w,R=c.R,m=GROVE.map={id,key:h1(w.p.h+77|0),life:h1(w.p.h+Math.round(c.past.age*200+w.ty/5e6)*7919|0)};if(!GROVE.gb){const t=gl.createTexture(),f=gl.createFramebuffer(),b=gl.createBuffer();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32F,6*n,n);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,b);gl.bufferData(gl.PIXEL_PACK_BUFFER,n*n*96,gl.STREAM_READ);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);GROVE.gb={f,b}}
  gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(null);gl.bindFramebuffer(gl.FRAMEBUFFER,GROVE.gb.f);gl.viewport(0,0,6*n,n);use('globe');const A=[0,0,R];groundUni(v.wd,A,10);iceUni(w,v.wd);V3('uA',A);V4('jGl',[R,Math.log2(R/(F0*1.6*R*1.5708/n)),w.warm-w.dT,0]);full();
  gl.bindBuffer(gl.PIXEL_PACK_BUFFER,GROVE.gb.b);gl.readPixels(0,0,6*n,n,gl.RGBA,gl.FLOAT,0);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);m.wait=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush()}
function groveRead(m){const x=gl.clientWaitSync(m.wait,0,0);if(x===gl.TIMEOUT_EXPIRED)return false;gl.deleteSync(m.wait);m.wait=null;const n=GLOBEN,a=new Float32Array(n*n*24);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,GROVE.gb.b);gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,a);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);const[h,w,r]=[0,1,2].map(()=>new Float32Array(6*n*n));
  for(let j=0,k=0;j<n;j++)for(let f=0;f<6;f++)for(let i=0;i<n;i++,k+=4){const q=(f*n+j)*n+i;h[q]=a[k];w[q]=a[k+1];r[q]=a[k+2]}Object.assign(m,{h,w,r});GROWERS.all('globe',{key:m.key,h,w,r});m.P=GROVES.globe(m);return true}
// the day of the year, from 0 to 1 with midwinter at .02, and how much the axis leans
function groveDay(w){const p=w.p;if(!(p.n>=0))return[.45,0];const o=spotOf(p),n=nrm(cross(spotOf(p,.02),o)),e=sub(w.spin,mul(n,dot(w.spin,n))),k=len(e);if(k<.05)return[.45,k];const x=mul(e,1/k),y=cross(n,x),d=.52+Math.atan2(-dot(o,y),-dot(o,x))/TAU+(w.u[2]<0?.5:0);return[d-Math.floor(d),k]}
// ---- which kinds grow here ----
function groveAsk(w,k,id,m){const E=ENGINE,c=w.w,R=c.R,n=GLOBEN,low=w.low||0,o=new Float64Array(3),spot=u=>{E.toPlace(...u,o);const i=x=>Math.min(n-1,Math.floor(x*n));return(o[0]*n+i(o[2]))*n+i(o[1])},hs=[];
  for(let i=-2;i<3;i++)for(let j=-2;j<3;j++){const h=land(c,nrm(add(k.S,mul(add(mul(k.E,i*GROVEW*.2),mul(k.N,j*GROVEW*.2)),1/R))),12)-low;if(h>2)hs.push(h)}hs.sort((a,b)=>a-b);const h=hs.length?hs[hs.length>>1]:5,at=spot(k.S),T=m.w[at]-.0065*h,rain=m.r[at],z=k.S[2],swing=(5+27*z*z)*(1.2-.5*rain)*cl(groveDay(w)[1]/.398,.1,1.7);
  // seeds come from the nearest coast that the map knows
  let best=k.S;for(let r=0;r<14&&m.h[spot(best)]<4;r++)for(let a=0;a<16;a++){const q=nrm(add(k.S,add(mul(k.E,Math.cos(a*.3927)*r*.004),mul(k.N,Math.sin(a*.3927)*r*.004))));if(m.h[spot(q)]>=4){best=q;break}}
  E.toPlace(...best,o);const here={T,W:rain,C:T-swing*.62,swing,north:z,h,d:h,chill:0},s={...k,id,here,st:'ask',life:m.life,code:E.codeOf(o[0],o[1],o[2]),tiles:new Map,asked:new Set,inbox:[],grown:0,ms:performance.now()},q={life:s.life,code:s.code,T:THEN},parts=Array.from({length:GROWERS.n*2},(_,i)=>Array.from({length:E.KINDS},(_,L)=>L).filter(L=>L%(GROWERS.n*2)===i));
  Promise.all(parts.map(L=>GROWERS.ask('lines',{...q,here,L},0))).then(r=>{if(GROVE.now!==s)return;const A={climate:here,list:r.flatMap(r=>r.list).sort((a,b)=>a.L-b.L),own:h1(k.i*7919+k.j|0)},S=new GROVES.Flat(m.P,s.life,s.code,THEN,A);for(const K of S.kinds){K.beat=E.beatOf(K.H);K.classes=K.D.P.map(p=>p.wood>.5?0:p.green>.4?1:2);K.name=FLORA_PAGE.nameOf(K,K.D,here).join(' ');K.form=FLORA_PAGE.formOf(K,K.D)}
    Object.assign(s,{q:{...q,A},plan:S,kinds:S.kinds,births:A.list.reduce((v,x)=>v+x.births,0),zone:FLORA_PAGE.zoneOf(here),st:'grow',fresh:true});
    S.kinds.map((K,i)=>i).sort((a,b)=>S.kinds[a].layer-S.kinds[b].layer||S.kinds[b].common-S.kinds[a].common).forEach((i,at)=>{const K=S.kinds[i];GROWERS.ask('dress',{g:K.g,H:K.H,salt:K.salt,layer:K.layer,small:PHONE},3+at*.01).then(r=>{if(GROVE.now===s)s.inbox.push([i,r.w])})})});
  return s}
// the plants around the eye. A new set takes the place of the old one when all of it has come
function groveLots(s,x,y,year){const S=s.plan;if(!s.at||Math.hypot(x-s.at[0],y-s.at[1])>3.2||s.at[2]!==year){s.at=[x,y,year];const reach=PHONE?.6:.9,list=S.around(x,y,reach),id=t=>t.join()+','+year,far=t=>{const q=ENGINE.SIDE*t[1]*S.d[t[0]];return Math.hypot((t[2]+.5)*q-x,(t[3]+.5)*q-y)+t[0]*4},miss=list.filter(t=>!s.tiles.has(id(t))&&!s.asked.has(id(t))).map(t=>[far(t),t]).sort((a,b)=>a[0]-b[0]).map(t=>t[1]);s.want=list.map(id);s.wantAt=[x,y];
    for(let i=0;i<miss.length;i+=48){const some=miss.slice(i,i+48);some.forEach(t=>s.asked.add(id(t)));GROWERS.ask('tiles',{...s.q,year,list:some},2+i*1e-4).then(r=>{if(GROVE.now!==s)return;some.forEach((t,k)=>{const[l,by,a,b]=t,q=ENGINE.SIDE*by*S.d[l];s.asked.delete(id(t));s.tiles.set(id(t),{l,by,d:r.out[k],cx:(a+.5)*q,cy:(b+.5)*q,r:q*.75+S.d[l]*2,end:S.reach(l)*reach})});s.want.fresh=true})}s.want.fresh=true}
  if(s.want.fresh&&s.want.every(k=>s.tiles.has(k))){s.tiles=new Map(s.want.map(k=>[k,s.tiles.get(k)]));s.had=s.wantAt;GROVE.scene.tiles=s.tiles;s.want.fresh=false;SITE.scene.shadeStale=true}}
// the dive gives every world the leaves its sun calls for: how far the green of these kinds is from that, and the ground's cover in the same colors
function groveTurf(s,pal,day){const E=ENGINE,c=[0,0,0];let n=0;for(const K of s.kinds){const p=FLORA_PAGE.leafOf(K.D);if(!p)continue;const a=K.common*[1,.6,.3,.2,.3,.1][K.layer];E.colorsOf(p)[0].forEach((v,i)=>{v/=255;c[i]+=a*v*v*(v*.35+.65)});n+=a}
  const own=n?c.map(v=>v/n):pal[0],lum=c=>c[0]*.3+c[1]*.59+c[2]*.11,k=lum(own)/lum(pal[0]);s.tint=own.map((v,i)=>cl(pal[0][i]*k/Math.max(v,.004),.3,4));
  const t=E.groundOf(s.plan,s.kinds,day),bed=lum(t.litter)/lum(pal[2]);const g=t.grass.map((v,i)=>v*s.tint[i]),j=lum(g)/lum(pal[0]);t.grass=g.map((v,i)=>v*.35+pal[0][i]*j*.65);t.litter=t.litter.map((v,i)=>v*.6+pal[2][i]*bed*.4);return t}
// ---- before a picture ----
function groveEnd(){GROVE.now=null;GROVE.on=GROVE.show=0;GROWERS.drop();if(GROVE.scene)GROVE.scene.tiles=new Map}
const groveOn=()=>SITE.here&&GROVE.now&&GROVE.now.had&&GROVE.show>0;
// the square the plants are drawn in: the one of the ground, or, while that is still on its way, the last one or one of their own
function groveFace(w,v){const s=SITE.now;let f=GROVE.face;if(s&&s.st!=='sea')f=s;else if(!f||f.h!==w.p.h||Math.hypot(...mul(sub(v.up,f.S),w.w.R))>2500){const k=cellOf(v.up,w.w.R);f={...k,h:w.p.h,H0:land(w.w,k.S,15),st:'',on:0,wet:!!w.w.wet,sea:w.low||0}}siteFace(f,w,v);return GROVE.face=f}
function groveStep(w,P,v){if(P.back)return;const c=w.w,T=TIME,dt=Math.min(.1,Math.max(0,T-GROVE.t)),alt=P.alt-P.gh;GROVE.t=T;if(!NEARBY||GROVE.bad||SITE.bad||c.giant||!c.past||!living(w)||alt>3000){if(GROVE.now)groveEnd();return}
  if(!SITE.scene||!SITE.scene.ready()||!groveReady()){surge=true;return}const u=v.up,k=cellOf(u,c.R,GROVEW),gid=[w.p.h,Math.round(c.past.age*200+w.ty/5e6),Math.round(w.warm-w.dT)].join(),id=[gid,k.i,k.j].join(),m=GROVE.map;let s=GROVE.now;if(id!==GROVE.id){GROVE.id=id;GROVE.idT=T}const calm=T-GROVE.idT>.25;
  if(s&&s.id!==id&&GROVE.on<=0){groveEnd();s=null}if(!s&&calm){surge=true;if(!m||m.id!==gid)groveMap(w,v,gid);else if(!m.wait||groveRead(m))s=GROVE.now=groveAsk(w,k,id,m)}if(!s||!s.plan){surge=true;return}
  const G=GROVE.scene;if(s.fresh){s.fresh=false;G.reset();G.kinds=s.kinds;s.day=-1}
  const q=mul(sub(u,s.S),c.R),x=dot(q,s.E),y=dot(q,s.N);s.eye=[x,y];
  const day=Math.floor(groveDay(w)[0]*365);if(day!==s.day){s.day=day;G.season(ENGINE.seasonOf(s.kinds,(day+.5)/365,s.here.T));s.turf=groveTurf(s,v.pal,(day+.5)/365)}
  for(const t=performance.now();s.inbox.length&&performance.now()-t<5;){const[i,x]=s.inbox.shift();G.kind(i,x);if(++s.grown===s.kinds.length){s.st='there';s.ms=performance.now()-s.ms}}gl.bindVertexArray(null);
  const year=Math.floor(w.ty),quick=(w.rate||0)>40,busy_=s.want&&s.want.fresh;groveLots(s,x,y,busy_&&s.at?s.at[2]:year);
  const near=s.had&&Math.hypot(x-s.had[0],y-s.had[1])<120,go=s.id===id&&s.st==='there'&&near&&!quick&&!bareGround();GROVE.on=cl(GROVE.on+(go?.45:-1.6)*dt);GROVE.show=GROVE.on*(1-ss(220,420,alt));if(s.st!=='there'||busy_||GROVE.on<1||GROVE.show>0)surge=true;
  if(GROVE.show>0)groveBed(w,groveFace(w,v),v)}
// the sheets that say how high the dive's ground lies
function groveBed(w,f,v){let B=GROVE.bed;const n=FOOTN;if(!B){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.RGBA32F,n,n,3);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D_ARRAY,k,gl.NEAREST);B=GROVE.bed={t,f:FOOTS.map((_,i)=>{const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,t,0,i);return f}),id:['','',''],box:new Float32Array(12)}}
  FOOTS.forEach((s,l)=>{const g=s*24,x=Math.round(f.eye[0]/g)*g-s*n/2,y=Math.round(f.eye[1]/g)*g-s*n/2,id=[GROVE.id,f.i,f.j,x,y].join();if(B.id[l]===id)return;B.id[l]=id;B.box.set([x,y,s,0],l*4);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(null);gl.bindFramebuffer(gl.FRAMEBUFFER,B.f[l]);gl.viewport(0,0,n,n);use('level');const A=mul(w.u||[1,0,0],w.w.R);groundUni(v.wd,A,24);iceUni(w,v.wd);slowUni(v.wd,v.up,w.E,w.N,24,w.u||[1,0,0]);V3('uA',A);V3('jS',sub(mul(f.S,w.w.R),A));V3('jE',f.E);V3('jNo',f.N);V4('jTo',[x,y,s,f.H0]);full()})}
// ---- drawing ----
// from the frame the plants are counted in to the one they are drawn in
function groveTurn(s,f){const a=dot(s.E,f.E),b=dot(s.N,f.E),c=dot(s.E,f.N),d=dot(s.N,f.N),[x,y]=s.eye;return{m:[a,b,f.eye[0]-a*x-b*y,c,d,f.eye[1]-c*x-d*y],turn:Math.atan2(c,a)}}
function groveTell(p,w,f,from,v){const sc=SITE.scene,o=f.o;into(p,()=>{if(v){v.common();T2('uVb',PP.vol&&VOL.p?VOL.p.t:(SHD||FB.flat).t);V2('uVi',[1/v.W_,1/v.H_]);T2('jShade',sc.sm,gl.TEXTURE_2D_ARRAY);F1('jShadeOn',sc.light&&f.shade?1:0);if(sc.light){gl.uniformMatrix4fv(at('jLight[0]'),false,sc.light);V3('jShadeAt',sc.shadeAt)}V3('jSun',o.sun);F1('jSunR',o.sunR);F1('jSnow',v.snow*(1-ss(-4,1,w.warm-46*(w.u[2]-w.dc)**2-.0065*Math.max(w.hs||0,0))))}
  nearUni(f,...f.ax);F1('jDeep',v?Math.log2(1+v.far*4):0);if(v)V3('jTint',GROVE.now.tint);T2('jH',sc.soil.sheets[0],gl.TEXTURE_2D_ARRAY);const L=new Float32Array(SHEETS*4);sc.soil.L.forEach((r,i)=>L.set([r.ox||0,r.oy||0,r.t||1,1/(sc.soil.G*(r.t||1))],i*4));V4v('jLv[0]',L);V2('jRing',[sc.soil.M,sc.soil.G]);T2('jBed',GROVE.bed.t,gl.TEXTURE_2D_ARRAY);V4v('jBx[0]',GROVE.bed.box);F1('jRise',GROVE.show);V3('jFrom',from);V3('jEye',o.eye);F1('jCurve',v?o.curve:0);F1('jFlat',v?0:1);F1('jTime',o.time)});gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,GROVE.scene.kt)}
const groveWind=w=>{const a=PP.air,e=a?a.e:0,n=a?a.n:0,l=Math.hypot(e,n);if(l<.1)return[.12,.06];const k=Math.min(2.2,.14+l/13)/l;return[e*k,n*k]};
// into the ground's three pictures from the sun
function groveShade(w,f,sc){const G=GROVE.scene,s=GROVE.now,o=f.o,tan=Math.max(o.sun[2],.12)/Math.hypot(o.sun[0],o.sun[1],1e-6),l=Math.hypot(o.sun[0],o.sun[1])||1,q=groveTurn(s,f),g=gl;groveTell(G.dark,w,f,sc.shadeAt);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.depthMask(true);g.disable(g.BLEND);g.enable(g.POLYGON_OFFSET_FILL);g.polygonOffset(1.5,2);g.viewport(0,0,sc.S,sc.S);
  [6,21,72].forEach((r,i)=>{const n=G.gather({x:s.eye[0],y:s.eye[1],z:o.eye[2]-o.ground,planes:null,reach:1,fine:.8*(PHONE?.6:1),low:r*1.45,...q},[5,4,3][i],i?2:1,r*1.45+Math.min(50,30/tan));if(!n)return;g.bindFramebuffer(g.FRAMEBUFFER,sc.sf[i]);G.plants(G.dark,sc.light.subarray(i*16,i*16+16),n,{wind:groveWind(w),pick:-1},[o.sun[0]/l,o.sun[1]/l])});g.disable(g.POLYGON_OFFSET_FILL);g.bindFramebuffer(g.FRAMEBUFFER,null)}
function groveDraw(w,P,v){if(P.back||!groveOn()||!GROVE.face||!GROVE.face.o||P.alt-P.gh>900)return;const G=GROVE.scene,s=GROVE.now,f=GROVE.face,o=siteLook(f,P,v),q=groveTurn(s,f),[a,b,,c,d]=q.m,g=gl;G.calls=G.tris=0;
  const n=G.gather({x:s.eye[0],y:s.eye[1],z:P.alt-P.gh,planes:o.cam.planes.length?o.cam.planes.map(p=>[p[0]*a+p[1]*c,p[0]*b+p[1]*d]):null,reach:1,fine:o.cam.fine*(PHONE?.7:1),...q},5,0,1e9);s.seen=n;if(!n)return;
  groveTell(G.placed,w,f,o.eye,v);g.bindFramebuffer(g.FRAMEBUFFER,FB.ms);g.viewport(0,0,v.W_,v.H_);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.depthMask(true);g.disable(g.BLEND);g.enable(g.SAMPLE_ALPHA_TO_COVERAGE);G.plants(G.placed,o.view,n,{wind:groveWind(w),pick:PANE.on==='plants'&&PANE.only?PANE.kind:-1});g.disable(g.SAMPLE_ALPHA_TO_COVERAGE);g.bindVertexArray(null);g.blendFunc(g.ONE,g.SRC_ALPHA)}
// how much the dive's own trees and tufts make room
const groveUni=()=>{const b=steep(SITE.bare);V4('jGrow',b>0?[Math.max(b,groveOn()?steep(GROVE.show):0),TALLR*.9,60,0]:groveOn()?[steep(GROVE.show),TALLR*.9,60,0]:[0,1,1,0])};
// ---- everything close by, before each picture ----
function closeStep(w,P,v){v.away=len(P.camS);siteStep(w,P,v);try{paneFaces();groveStep(w,P,v);const s=SITE.now,f=s&&s.st==='there'?s:groveOn()?GROVE.face:null;if(!P.back&&f&&!SITE.bad)siteShade(w,f,P)}catch(e){console.warn('the plants close by: '+(e.stack||e));GROVE.bad=true;GROVE.now=null}}
