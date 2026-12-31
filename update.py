"""Puts the pages together into index.html:

    python update.py "One key dive (7).html" "Ground with a past.html" "One key flora.html"

The pages are written elsewhere, each as one file, and are told apart by their titles. What is needed of them is kept in
parts/, so a new version of one page can be put in alone, and without any page the parts are only joined again. What
joins them is in join/, and is written here.
Every change below must find its place exactly once, so that a version it no longer fits is refused, not half changed.
"""

import base64
import re
import sys
from pathlib import Path

HERE = Path(__file__).parent
ADDRESS = "https://davidtswanson903.github.io/one-key-dive/"
SAYS = (
    "From one key: a web of galaxies, their stars, planets and moons, down to the shore of a world, with weather, seas "
    "and stars that age. All of it is worked out live on your graphics card, and nothing is loaded."
)
HEAD = f"""<meta name="description" content="{SAYS}">
<meta property="og:type" content="website"><meta property="og:title" content="One key dive">
<meta property="og:description" content="{SAYS}">
<meta property="og:url" content="{ADDRESS}"><meta property="og:image" content="{ADDRESS}preview.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="{ADDRESS}">
<meta name="theme-color" content="#05060b">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2305060b'/%3E%3Ccircle cx='16' cy='16' r='8' fill='%23ffc861'/%3E%3C/svg%3E">"""


def font():
    data = base64.b64encode((HERE / "font" / "outfit-latin.woff2").read_bytes()).decode()
    return (
        "<style>/* Outfit, SIL Open Font License 1.1: font/OFL.txt */"
        "@font-face{font-family:Outfit;font-weight:300 600;font-display:swap;"
        f"src:url(data:font/woff2;base64,{data}) format('woff2')}}</style>"
    )


def text(path):
    return (HERE / path).read_text(encoding="utf-8")


# ---- the dive ----
# What is found, as a pattern, and what takes its place.
PAGE = [
    ("its description", r'<meta name="claude:search" content="[^"]*">', HEAD),
    ("its font, so that nothing is loaded from elsewhere", r'<link href="https://fonts\.googleapis\.com/[^"]*" rel="stylesheet">', "<!-- font -->"),
    ("the last line of How it works", r"<p>The rules are made up for [^<]*</p>", "<p>The rules are made up for this demo.</p>"),
    (
        "the key in the address, so that a link leads to the same universe",
        r"\$\('key'\)\.value=String\(key\);",
        "$('key').value=String(key);try{const u=new URL(location.href);if((u.searchParams.get('key')??'324')!==String(key))"
        "{u.searchParams.set('key',key);history.replaceState(null,'',u)}}catch{/* a page opened from a disk may not */}",
    ),
]
# The same, but found word for word: where the dive asks the join.
HOOKS = [
    ("the parts and what the card must know, before the net", "const LANDV=HEAD+HASH+PAT+VIEW+GROUND+SEAG+`", lambda: text("parts/ground.js") + text("parts/plants.js") + text("join/look.js") + "const LANDV=HEAD+HASH+PAT+VIEW+GROUND+NETJ+SEAG+`"),
    ("the net's height", "float hg=rise(d,oc,vec4(vS.x,0,0,0),vS.y,ex).x,h=max(", "float hg=jHigh(d,cell,rise(d,oc,vec4(vS.x,0,0,0),vS.y,ex).x),h=max("),
    ("the soil's text", "const SOILF=HEAD+HASH+PAT+VIEW+GROUND+`", "const SOILF=HEAD+HASH+PAT+VIEW+GROUND+'\\n#ifndef PATCH\\n'+SOILJ+'\\n#endif\\n'+`"),
    (
        "the soil asked by a map instead of by a picture",
        "vec4 G=texelFetch(uG,ivec2(gl_FragCoord.xy),0);if(G.x<=0.)discard;float t=G.x;int gp=",
        "\n#ifdef PATCH\n  vec2 x_=(gl_FragCoord.xy-.5*jMap.x)*jMap.y;vec3 vD=jE*x_.x+jNo*x_.y-normalize(uA)*dot(x_,x_)/(2.*uRad),up=normalize(uA+vD),rd=-up;float w=jMap.y,t=w/uPixA,oc=log2(uRad/(F0*2.1*w));vec4 ex;vec3 s_=slow(vD,oc);vec4 G=vec4(t,s_);gFt=w;\n#else\n"
        "  vec4 G=texelFetch(uG,ivec2(gl_FragCoord.xy),0);if(G.x<=0.)discard;float t=G.x;int gp=",
    ),
    ("the end of that", "if(uNear>0.){where(up,s_);gPl=zPn>0?gp:-1;}else s_=slow(vD,oc);vec4 H=vec4(0);", "if(uNear>0.){where(up,s_);gPl=zPn>0?gp:-1;}else s_=slow(vD,oc);\n#endif\n  vec4 H=vec4(0);"),
    ("the map's size", "uniform float uWarm,uGrow,uShd,uLava,uDc,uPixA,uTime,uNear;uniform ivec2 uLp;", "uniform float uWarm,uGrow,uShd,uLava,uDc,uPixA,uTime,uNear;uniform ivec2 uLp;\n#ifdef PATCH\nuniform vec3 jMap,jE,jNo;\n#endif"),
    (
        "the soil's answer",
        "o1=vec4(c,rk);o3.xy=vec2(bare,glo);}}`;",
        "o1=vec4(c,rk);o3.xy=vec2(bare,glo);}\n#ifdef PATCH\n  o0=vec4(o0.x-jMap.z,o1.rgb);\n#else\n  jSoil(vD-up*o0.x,rd,t,w,up,o0,o1,o3);\n#endif\n}`;",
    ),
    (
        "what the light is told",
        "float h=H.x,sh=Qx.z;vec3 g=H.yzw,pc=up;",
        "float h=H.x,sh=Qx.z,j_=abs(Qx.w),jk=floor(j_+.002),jf=j_-jk;jk/=15.;vec3 g=H.yzw,pc=up;",
    ),
    ("less light where it is closed in", "float la=dot(up,uAx),T0=uWarm-46.*(la-uDc)*(la-uDc)-.0065*max(h-(uWet>0.?0.:2600.),0.)+1.6*ex.y;float slope=length(g);", "if(Qx.w>0.)amb*=1.-max(jf,0.);float la=dot(up,uAx),T0=uWarm-46.*(la-uDc)*(la-uDc)-.0065*max(h-(uWet>0.?0.:2600.),0.)+1.6*ex.y;float slope=length(g);"),
    ("the dive's own grain gives way", "k_*=3.;A*=.8;}g+=(b_-up*dot(b_,up))*.40*smoothstep(140.,30.,t);}", "k_*=3.;A*=.8;}g+=(b_-up*dot(b_,up))*.40*smoothstep(140.,30.,t)*(1.-jk);gr*=1.-jk;}"),
    ("what glows", "if(uHotG>0.)col+=(c*.55+.03)", "if(Qx.w<0.){float e=jf*3.;col+=vec3(1.,.20,.025)*e*2.4+vec3(1.,.62,.16)*max(0.,e-.45)*3.4;}if(uHotG>0.)col+=(c*.55+.03)"),
    ("the programs", "function programs(){", lambda: text("join/ground.js") + text("join/plants.js") + "function programs(){"),
    ("what is under one's feet", "h=land(c,u,oc),lo=w.low||0;if(!c.wet||", "h=siteFloor(w,u,land(c,u,oc)),lo=w.low||0;if(!c.wet||"),
    ("before a picture", "P.sk=sk;volFor(w,wd,P,up);", "P.sk=sk;closeStep(w,P,{common,wd,tan,sun,up,live,pal});volFor(w,wd,P,up);"),
    ("the net asks", "patt();ground();seaUni(sea,w);V3('uUp',up);", "patt();ground();siteUni();seaUni(sea,w);V3('uUp',up);"),
    ("the soil asks", "patt();ground();T2('uG',FB.gt);V3('uCamD',cD);", "patt();ground();siteUni(1);T2('uG',FB.gt);V3('uCamD',cD);"),
    ("over the ground", "gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE)}\n  rainDraw(w,wd,P,up,tan,px,W_,H_,2);", "gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE)}\n  {const v={common,tan,px,W_,H_,far,up,snow:wd.snow};groveDraw(w,P,v);siteDraw(w,P,v)}rainDraw(w,wd,P,up,tan,px,W_,H_,2);"),
    ("trees stand on it, and the dive's own stones make room", "const TREEV=HEAD+HASH+VIEW+GROUND+`", "const TREEV=HEAD+HASH+VIEW+GROUND+NETJ+`uniform vec4 jGrow;`+`"),
    ("at its height", "vec4 H=rise(d,24.,vec4(s_.x,0,0,0),s_.y,e_);ex=vec4(e_.x,s_.z,e_.yz);vec3 up=normalize(uA+d),g=H.yzw", "vec4 H=rise(d,24.,vec4(s_.x,0,0,0),s_.y,e_);if(jOn.x>0.){if(uKind==2&&u1(h1(h+77u))<jHow(jAt(d))*jDry(H.x-jOn.z))return;H.x=jHigh(d,.2,H.x);}if(jGrow.x>0.&&uKind<2){float o_=length(jAt(d)-jHere);if(u1(h1(h+77u))<jGrow.x*(1.-smoothstep(.70,.98,o_/(uKind==0?jGrow.y:jGrow.z))))return;}ex=vec4(e_.x,s_.z,e_.yz);vec3 up=normalize(uA+d),g=H.yzw"),
    ("how the panels look", "@media (prefers-reduced-motion:reduce){*{transition:none!important}}", lambda: text("join/views.css") + "@media (prefers-reduced-motion:reduce){*{transition:none!important}}"),
    ("their buttons", ">Measures</button>", ">Measures</button><button id=\"vg\" aria-expanded=\"false\" aria-controls=\"view\" hidden>Ground</button><button id=\"vp\" aria-expanded=\"false\" aria-controls=\"view\" hidden>Plants</button><button id=\"vs\" aria-expanded=\"false\" aria-controls=\"view\">Sound</button>"),
    ("where they stand", "<div class=\"hud\" id=\"num\"></div>", "<div class=\"hud\" id=\"num\"></div>\n<section class=\"hud\" id=\"view\" aria-label=\"What is here\" hidden></section>"),
    ("what they do", "$('mb').onclick=()=>{", lambda: text("join/ear.js") + text("join/views.js") + text("join/sound.js") + "$('mb').onclick=()=>{"),
    ("they are told what is near", "$('t2').textContent=x[1]}tellHere(L);", "$('t2').textContent=x[1]}tellHere(L);tellPane();"),
    ("the pointer over single things", "function hover(t){const r=pickAnswer();", "function hover(t){if(paneHover(t))return;const r=pickAnswer();"),
    ("a click on one", "if(!d||FL||busy||!PP)return;ptrAt=[d[0],d[1],1];", "if(!d||FL||busy||!PP)return;ptrAt=[d[0],d[1],1];if(paneClick(d))return;"),
    ("walking to a plant", "if(play||walk(dt))moved=true}", "if(play||walk(dt)||paneStep(dt))moved=true}"),
    ("their keys", "else if(e.key===','||e.key==='<')run(-1);", "else if(e.key==='g'||e.key==='G'){if(canGround()||PANE.on==='ground')openPane('ground')}else if(e.key==='f'||e.key==='F'){if(canPlants()||PANE.on==='plants')openPane('plants')}else if(e.key==='m'||e.key==='M')soundOn(!SOUND.on);else if(e.key===','||e.key==='<')run(-1);"),
    ("the wheel belongs to a panel while over it", "e.target.closest('#about')", "e.target.closest('#about,#view')"),
    ("the keys in the words", "<b>H</b> to hide the words.", "<b>G</b> for the ground you stand on, <b>F</b> for the plants around you, <b>M</b> for sound, <b>H</b> to hide the words."),
    ("the ground and the plants in the words", "<p><b>Supernova</b> flies to a heavy star", lambda: text("join/words.html").strip() + "<p><b>Supernova</b> flies to a heavy star"),
    ("the trees ask", "use('tree');common();ground();slowUni(", "use('tree');common();ground();siteUni();groveUni();slowUni("),
]

# ---- the ground page: what is taken from it, and what is changed on the way ----
RINGS = 9  # of thirteen: out to six hundred meters. Beyond that the dive's own ground goes on
GROUND = [
    ("fewer rings", "const LEVELS = 13;", f"const LEVELS = {RINGS};"),
    ("their list", "uniform vec4 jLv[13];", f"uniform vec4 jLv[{RINGS}];"),
    ("the last of them, in the land", "l=0;for(;l<12;l++){", f"l=0;for(;l<{RINGS - 1};l++){{"),
    ("there again", "mo=l<12?clamp((max(e.x,e.y)-.80)/.17,0.,1.):0.;if(mo>0.)h=mix(h,quad(", f"mo=l<{RINGS - 1}?clamp((max(e.x,e.y)-.80)/.17,0.,1.):0.;if(mo>0.)h=mix(h,quad("),
    ("and in the squares", "float mo=l<12?", f"float mo=l<{RINGS - 1}?"),
    ("in the look", "if(fL>.01&&L<12.)", f"if(fL>.01&&L<{RINGS - 1}.)"),
    ("in the list that is sent", "const L = new Float32Array(52);", f"const L = new Float32Array({RINGS * 4});"),
    ("the dive's light instead of its own", "uniform vec3 jSun,jSunC,jZen,jHor,jGnd,jEye,jGasC,jOrg;", "uniform vec3 jSun,jEye,jGasC,jOrg;"),
    ("a card that is there already", "constructor(canvas, small) {\n    this.small = small; const g = this.g = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!g) throw Error('no webgl2'); this.c = canvas;", "constructor(g, small, near, lit) {\n    this.small = small; this.g = g;"),
    ("only the painters that are needed", "['land', LAND_VS, LAND_FS], ['water',", "['water',"),
    ("the dive has a sky", " ['who', STONE_VS, WHO_FS], ['where', LAND_VS, WHERE_FS], ['sky', SKY_VS, SKY_FS],", ""),
    ("the corners' text", "s(g.VERTEX_SHADER, v)", "s(g.VERTEX_SHADER, v.replace('//NEAR', () => near))"),
    ("the light's text", "s(g.FRAGMENT_SHADER, f)", "s(g.FRAGMENT_SHADER, f.replace('//LIT', () => lit))"),
    ("the squares' corners", "LAND_VS = V3 + COMMON + LAND_GLSL + `", "LAND_VS = V3 + COMMON + '//NEAR\\n' + LAND_GLSL + `"),
    ("the water lies on the ground as it is drawn", "vRel=vP.z-h.z-jGas.x;vec3 r=vP-jEye;r.z-=dot(r.xy,r.xy)*jCurve;gl_Position=jView*vec4(r,1.);", "vP.z=mix(h.z,vP.z,jHow(xy)*jDry(h.z));vRel=vP.z-h.z-jGas.x;vec3 r=vP-jEye;r.z-=dot(r.xy,r.xy)*jCurve;gl_Position=deep(jView*vec4(r,1.));"),
    ("the water's light", "const WATER_FS = V3 + COMMON + LAND_GLSL + SHADE_GLSL + `", "const WATER_FS = V3 + COMMON + '//LIT\\n' + LAND_GLSL + SHADE_GLSL + `"),
    ("the water's edge", "if(dp<.004)discard;", "if(dp<.004||jHow(vP.xy)*jDry(0.)<.7)discard;jLit(vP-jEye);"),
    ("rings on the water, only as long as a picture can hold them", "{float c=j==0?.42:.17;vec2 u=p/c,", "{float c=j==0?.42:.17,fd=smoothstep(1.1,.35,d*jPix/(c*.07*max(V.z,.04)));if(fd<=0.)continue;vec2 u=p/c,"),
    ("and fading before that", "sign(R-e+.001)*smoothstep(60.,15.,d);", "sign(R-e+.001)*fd;"),
    ("the pieces' corners", "const STONE_VS = V3 + COMMON + LAND_GLSL + `", "const STONE_VS = V3 + COMMON + '//NEAR\\n' + LAND_GLSL + `"),
    ("a piece's size and place", "layout(location=3)in vec4 iA;", "layout(location=3)in vec4 iA0;vec4 iA;"),
    ("no larger than there is ground of its own for it", "void main(){vec3 p=aP.xyz*jExt,", "void main(){iA=iA0;int l0;float m0;vec4 h0=land(iA.xy,l0,m0);float w0=jHow(iA.xy)*jDry(h0.z);h0.x=mix(h0.z,h0.x,w0);iA.z*=smoothstep(.1,.6,w0);if(iA.z<=.0005){gl_Position=vec4(2.,2.,2.,1.);return;}vec3 p=aP.xyz*jExt,"),
    ("standing on it", "int l;float mo;vec4 h=land(iA.xy,l,mo);", "int l=l0;vec4 h=h0;"),
    ("and how deep", "r=vP-jFrom;r.z-=dot(r.xy,r.xy)*jCurve;gl_Position=jView*vec4(r,1.);", "r=vP-jFrom;r.z-=dot(r.xy,r.xy)*jCurve;gl_Position=deep(jView*vec4(r,1.));"),
    ("the pieces' light", "const STONE_FS = V3 + COMMON + SHADE_GLSL + STUFF_GLSL + `", "const STONE_FS = V3 + COMMON + '//LIT\\n' + SHADE_GLSL + STUFF_GLSL + `"),
    ("where it begins", "void main(){vec3 v=vP-jEye;float d=length(v);vec3 V=-v/d,N=normalize(vN);if(dot(N,V)<-.2)N=-N;", "void main(){jLit(vP-jEye);vec3 v=vP-jEye;float d=length(v);vec3 V=-v/d,N=normalize(vN);if(dot(N,V)<-.2)N=-N;"),
    ("the crystals' light", "const CLEAR_FS = V3 + COMMON + SHADE_GLSL + STUFF_GLSL + `", "const CLEAR_FS = V3 + COMMON + '//LIT\\n' + SHADE_GLSL + STUFF_GLSL + `"),
    ("where that begins", "void main(){vec3 v=vP-jEye;float d=length(v);vec3 V=-v/d,N=normalize(vN);vec4 A=jMa[jStuff],B=jMb[jStuff],C=jMc[jStuff];float s=vI.x,sun=", "void main(){jLit(vP-jEye);vec3 v=vP-jEye;float d=length(v);vec3 V=-v/d,N=normalize(vN);vec4 A=jMa[jStuff],B=jMb[jStuff],C=jMc[jStuff];float s=vI.x,sun="),
    ("the puffs' corners", "const PUFF_VS = V3 + COMMON + `", "const PUFF_VS = V3 + COMMON + '//NEAR\\n' + `"),
    ("how deep they float", "gl_Position=jView*vec4(vP-jEye,1.);", "gl_Position=deep(jView*vec4(vP-jEye,1.));"),
    ("the puffs' light", "const PUFF_FS = V3 + COMMON + `", "const PUFF_FS = V3 + COMMON + '//LIT\\n' + `"),
    ("where this begins", "float r=length(q);if(r>1.)discard;float k=floor(vS.x)", "float r=length(q);if(r>1.)discard;jLit(vP-jEye);float k=floor(vS.x)"),
]
# the dive's own air covers everything, so no gas lies in the lows
GROUND.append(("no gas of its own", "const G = GASES.filter(g => T > g[2] && T < g[3]);", "const G = [];"))
TWINS = [("vents only where they are meant to be", "if(t>9.)return;", "if(t>9.||ws<.01)return;")]  # in the script and on the card alike
UNLIT = ["vec3 tone(vec3 c)", "vec3 air(vec3 d)", "vec3 sky(vec3 d)", "float under(float h)", "vec4 gasTo(vec3 p", "vec3 fog(vec3 c"]  # the dive has its own


# ---- the plants' page ----
FLORA = [
    ("a card that is there already", "constructor(canvas, small) {\n    this.small = small; this.turn = 0; const g = this.g = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!g) throw Error('no webgl2'); this.c = canvas;", "constructor(g, small, near, lit) {\n    this.small = small; this.g = g;"),
    ("the painters", "this.dark = P(PLANT_VS, DARK_FS); this.landP = P(LAND_VS, LAND_FS); this.waterP = P(LAND_VS, WATER_FS); this.skyP = P(SKY_VS, SKY_FS);", "const at = v => v.replace('//NEAR', () => near); this.placed = P(at(PLACED_VS), PLACED_FS.replace('//LIT', () => lit)); this.dark = P(at(PLACED_VS), DARK_FS);"),
    ("the list of them", "for (const p of [this.plant, this.dark, this.landP, this.waterP, this.skyP, this.shotP, this.halfP])", "for (const p of [this.plant, this.placed, this.dark, this.shotP, this.halfP])"),
    ("the shadows are the ground's", "const S = this.S = 2048;", "const S = this.S = 16;"),
    ("nothing of its own land", "this.landV = g.createVertexArray(); this.lb = g.createBuffer(); this.li = g.createBuffer(); ", ""),
    ("low plants give shade only close by", "if (q > far + t.r) continue; if (pr", "if (q > (t.l > 2 && cam.low || far) + t.r) continue; if (pr"),
    ("counted in one frame and drawn in another", "L[p] = d[o]; L[p + 1] = d[o + 1];", "L[p] = cam.m[0] * d[o] + cam.m[1] * d[o + 1] + cam.m[2]; L[p + 1] = cam.m[3] * d[o] + cam.m[4] * d[o + 1] + cam.m[5];"),
    ("and turned with it", "L[p + 5] = d[o + 6] * 6.2832 * 7 % 6.2832;", "L[p + 5] = d[o + 6] * 6.2832 * 7 % 6.2832 + cam.turn;"),
]
# a plant as it stands on the dive's ground: its foot is put there by the card
PLACED_VS = [
    ("what the card must know", "layout(location=0)in vec4 aP;", "//NEAR\nlayout(location=0)in vec4 aP;"),
    ("a plant's place and size", "layout(location=4)in vec4 iA;layout(location=5)in vec4 iB;", "layout(location=4)in vec4 iA0;layout(location=5)in vec4 iB0;uniform vec3 jFrom;uniform float jCurve,jFlat;vec4 iA,iB;"),
    ("on the ground", "void main(){vec3 p=aP.xyz*jExt;", "void main(){iA=iA0;iB=iB0;{vec2 f=jFoot(iA.xy,iB.w);iA.z=f.x;iA.w*=f.y;iB.x*=f.y;if(f.y<=.02){gl_Position=vec4(2.,2.,2.,1.);return;}}vec3 p=aP.xyz*jExt;"),
    ("and how deep", "gl_Position=jView*vec4(vP,1.);}", "vec3 r=vP-jFrom;r.z-=dot(r.xy,r.xy)*jCurve;gl_Position=deep(jView*vec4(r,1.));if(jFlat>0.)gl_Position.z=max(gl_Position.z,-.999*gl_Position.w);}"),
]
PLACED_FS = [
    ("the light's text", "${COMMON_GLSL}${SHADOW_GLSL}${PIC_GLSL}", "//LIT\n${SOME_GLSL}${PIC_GLSL}"),
    ("where it begins", "void main(){vec3 V=normalize(jEye-vP),", "void main(){jLit(vP-jEye);vec3 V=normalize(jEye-vP),"),
    ("the leaves of this world", "${PIC_GLSL}", "uniform vec3 jTint;${PIC_GLSL}"),
    ("their color, but not that of flowers and of autumn", "vec3 a=lin(rgb*(.90+.20*vX.z));", "vec3 a=lin(rgb*(.90+.20*vX.z));a*=mix(vec3(1.),jTint,smoothstep(.02,.30,(rgb.g-rgb.b)/max(rgb.g,.01))*(1.-smoothstep(1.02,1.35,rgb.r/max(rgb.g,.01))));"),
    ("the dive's shadows", "sh=shadow(vP+N*.02);", "sh=shade(vP+N*.02);float far_=smoothstep(40.,220.,length(vP-jEye));ao=mix(ao,1.15,.7*far_);"),
    ("far off, the soft light the dive's own trees have", "+thin*.10;", "+thin*.10;d=mix(d,d*.75+.25,far_);"),
    ("and less of the crown's own shade", "sh*=mix(1.,.30,vX.y*vX.y)*mix(.46,1.,smoothstep(.12,.70,vC.a));", "sh*=mix(mix(1.,.30,vX.y*vX.y)*mix(.46,1.,smoothstep(.12,.70,vC.a)),1.,.7*far_);"),
    ("the dive's sky", "vec3 amb=mix(vec3(.20,.19,.13)*jSunC*.22+jSkyC*.10,jSkyC*.62+jHaze*.42,N.z*.5+.5)*ao;", "vec3 amb=mix(jGnd,jZen,N.z*.5+.5)*ao;"),
    ("a marked kind shows in any light", "c=mix(vec3(g)*.72,c,step(1.5,jPick));", "c=jPick>1.5?c*1.25+(a*.6+vec3(.42,.27,.06)*(.25+.75*ao))*(dot(jZen,vec3(.33))*.8+dot(jSunC,vec3(.33))*.08+.004):vec3(g)*.6;"),
    ("the dive's air", "o=vec4(tone(fog(c,vP)),alpha);", "o=vec4(fog(c,vP,0.),alpha);"),
]


def once(page, name, found, instead):
    times = page.count(found)
    if times != 1:
        sys.exit(f"Refused: {name}: found {times} times, not once.")
    return page.replace(found, instead() if callable(instead) else instead)


def between(page, a, b, name):
    i = page.find(a)
    j = page.find(b, i)
    if i < 0 or j < 0 or page.count(a) != 1:
        sys.exit(f"Refused: {name} is not where it was.")
    return page[i:j]


def block(page, start):
    """A function of the card's language, from its first word to its last bracket."""
    i, depth = page.index(start), 0
    for j in range(page.index("{", i), len(page)):
        depth += {"{": 1, "}": -1}.get(page[j], 0)
        if not depth:
            return page[i : j + 1]


def ground(page):
    t = between(page, "function geo(){", "// ====================================================================\n//  BETWEEN THE PLANET AND THE GROUND", "the ground's text")
    t = re.sub(r"\bu(?=[A-Z])", "j", t)  # the dive has names of the same shape
    a, b = t.index("const COMMON = `"), t.index("// the sheets, and the ground as it is drawn at any spot")
    common = t[a:b]
    for f in UNLIT:
        if common.count(f) != 1:
            sys.exit(f"Refused: {f} is not where it was.")
        common = common.replace(block(common, f), "")
    t = t[:a] + common + t[b:]
    taps = between(t, "#define TAPS 4\n", "void main(){vec3 v=vP-jEye;float d=length(v);vec3 V=-v/d,q=vec3(", "how the ground is looked at")
    look = between(t, "vec4 n,k,m;look(L,vP.xy,mj,n,k,m);", "sun*=shade(vP+N*.012);vec3 c=lit(al,N,V,gl,me,ao,sun);if(k.a", "the look of the ground")
    for name, found, instead in GROUND:
        t = once(t, name, found, instead)
        look = look.replace(found, instead) if found in look else look
    for name, found, instead in TWINS:
        if t.count(found) != 2:
            sys.exit(f"Refused: {name}: found {t.count(found)} times, not twice.")
        t = t.replace(found, instead)
    gives = "GEO,Ground,GROUND_ACTS,Scene,LEVELS,COMMON,LAND_GLSL,SHADE_GLSL,STUFF_GLSL,TAPS_GLSL,LOOK_GLSL,habitOf,puffsOf,geo"
    return (
        "// ============ the ground page: a story of small steps for any spot, and the stones, crystals, liquids and vents that come of it ============\n"
        "// taken from its page by update.py. Do not change it here\n"
        f"const GROUND_PAGE=(()=>{{\n{t}\nconst TAPS_GLSL=`{taps}`,LOOK_GLSL=`{look}`;\nreturn{{{gives}}}}})();\n"
    )


def flora(page):
    engine = between(page, "const Engine = (() => {\n", "})();\n</script>\n<script>", "the plants' engine").replace("const Engine = (() => {\n", "const make = () => {\n", 1) + "};\nconst Engine = make();\n"
    names = between(page, "const { h1, readKey, uv,", "// ====================================================================\n//  THE BALL.", "the plants' names")
    t = between(page, "// ====================================================================\n//  THE SCENE.", "// ====================================================================\n//  THE PAGE.", "the plants' scene")
    t = re.sub(r"\bu(?=[A-Z])", "j", t)
    for a, b, name in [("const LAND_VS = `", "const SKY_VS = `", "their land"), ("const SKY_FS = `", "class Scene {", "their sky"), ("  land(m) {", "  season(px) {", "their land's points"), ("  // ---- one picture ----\n", "}\nfunction lookFrom(", "their pictures"), ("function lightOf(", "\n\n\n", "their shadows")]:
        t = t.replace(between(t, a, b, name), "")
    for name, found, instead in FLORA:
        t = once(t, name, found, instead)
    common = between(t, "const COMMON_GLSL = `", "`;", "the plants' light")
    more = ["const SOME_GLSL = `" + "\n".join(block(common, f) for f in ("float h21(vec2 p)", "float n2(vec2 p)", "vec3 lin(vec3 c)")) + "`;"]
    for start, name, changes in [("const PLANT_VS = `", "PLACED_VS", PLACED_VS), ("const PLANT_FS = `", "PLACED_FS", PLACED_FS)]:
        s = between(t, start, "`;", name) + "`;"
        for what, found, instead in changes:
            s = once(s, what, found, instead)
        more.append(s.replace(start, f"const {name} = `", 1))
    t = once(t, "where a picture of a plant is taken", "// taking a picture: ", "\n".join(more) + "\n// taking a picture: ")
    gives = "make,Engine,Scene,nameOf,formOf,zoneOf,leafOf,flowerOf,hueOf,long"
    return (
        "// ============ the plants' page: 36 kinds for any spot, each a history of its own, and how they are grown and drawn ============\n"
        "// taken from its page by update.py. Do not change it here\n"
        f"const FLORA_PAGE=(()=>{{\n{engine}{names}{t}\nreturn{{{gives}}}}})();\n"
    )


def dive(page):
    for name, found, instead in PAGE:
        page, times = re.subn(found, lambda _: instead, page)
        if times != 1:
            sys.exit(f"Refused: {name}: found {times} times, not once.")
    return page


def joined(page):
    page = once(page, "the font", "<!-- font -->", font())
    for name, found, instead in HOOKS:
        page = once(page, name, found, instead)
    if others := sorted(set(re.findall(r'(?:src|href)="(https?://[^"]+)"', page)) - {ADDRESS}):
        sys.exit(f"Refused: the page would load or link {others}.")
    return page


def main(*sources):
    for source in sources:
        page = Path(source).read_text(encoding="utf-8").replace("\r\n", "\n")
        title = re.search(r"<title>([^<]*)</title>", page)[1]
        if title.startswith("Ground with a past"):
            (HERE / "parts" / "ground.js").write_text(ground(page), encoding="utf-8", newline="\n")
        elif title.startswith("One key flora"):
            (HERE / "parts" / "plants.js").write_text(flora(page), encoding="utf-8", newline="\n")
        elif title.startswith("One key dive"):
            (HERE / "parts" / "dive.html").write_text(dive(page), encoding="utf-8", newline="\n")
        else:
            sys.exit(f"Refused: {title} is none of the pages.")
    page = joined(text("parts/dive.html"))
    (HERE / "index.html").write_text(page, encoding="utf-8", newline="\n")
    print(f"index.html: {len(page.encode()) / 1000:.0f} kB")


if __name__ == "__main__":
    main(*sys.argv[1:])
