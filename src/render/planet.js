import * as T from 'three';
import {steamLayer,coastGL} from './steam.js';
import {coolingSeconds,reliefGL,tideGL,impactRowsGL,impactRows,reserveRows} from './impact-map.js';
import {glsl,shader,mesh,basicVertex,group,vary,u,uniforms,TAU,points,alpha,add,rng,clamp,ease,sparkFrag} from './common.js';

const weather=`
uniform float vapor;
// Latitude-dependent advection makes the two cloud decks shear past each other.
float clouds(vec3 p){
  float t=tm*.008;
  p.xz=rot(t+.17*sin(8.*p.y+t*2.1))*p.xz;
  vec2 cyclone=p.xy-vec2(-.24,.23);
  p.xy+=rot(-exp(-22.*dot(cyclone,cyclone))*3.)*cyclone-cyclone;
  vec3 pp=p*7.9+seed+vec3(.0,t,.0);
  pp+=.68*warp(pp*.58)+.16*warp(pp*3.1);
  float h=fbm(pp);
  float cirrus=fbm4(pp*3.+3.*h);
  float humidity=max(smoothstep(.0,.29,water),vapor);
  return humidity*sat(smoothstep(.51,.745,h+.22*(cirrus-.42)+.065*vapor)+.24*smoothstep(.43,.72,cirrus)*smoothstep(.35,.56,h));
}
`;
const basinVertex=tideGL+`
uniform float water,age;
varying vec3 vP,vWorld,vN;
void main(){
  vec3 q=normalize(position);
  float depth=max(0.,1.-length(position));
  float lift=0.;
  if(depth>.000001){
    float phase=basinPhase(q);
    lift=smoothstep(-.12,.14,phase)*smoothstep(1.,2.,age)*smoothstep(0.,.3,water);
    lift*=1.-max(aridity(q),heatZone(q));
  }
  vP=position+q*depth*lift;
  vN=normalize(mat3(modelMatrix)*mix(normal,q,lift));
  vec4 w=modelMatrix*vec4(vP,1.);
  vWorld=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
const impactsGL=reliefGL+tideGL+`
vec3 applyScars(vec3 c,vec3 q,float detailNoise){
  c*=1.-archivedDamage(q)*(.82-.2*detailNoise);
  for(int i=0;i<scarCount;i++){
    vec4 hit=scarAt(i);
    if(hit.w<0.)break;
    float d=distance(q,hit.xyz)/widthAt(i)+.42*(detailNoise-.5);
    float wall=exp(-16.*abs(d-1.));
    float hole=(1.-smoothstep(.76,1.06,d))*smoothstep(0.,.25,hit.w);
    if(d>2.6)continue;
    vec3 before=c;
    float heat=exp(-hit.w*.045);
    float cracks=exp(-abs(detailNoise-.51)*36.)*(1.-smoothstep(.95,2.15,d));
    c*=1.-.48*(1.-smoothstep(.95,1.95,d))*smoothstep(0.,1.,hit.w);
    c+=vec3(1.7,.31,.042)*cracks*heat;
    float veins=smoothstep(.44,.8,detailNoise);
    c=mix(c,vec3(.02,.013,.032)+.065*detailNoise,hole*(.92-.17*veins));
    if(d<1.45){
      float crust=fbm4(q*98.+vec3(0.,hit.w*.067,0.));
      float pool=(1.-smoothstep(.64,1.4,d+.38*(crust-.5)))*smoothstep(.0,.65,hit.w);
      float melt=smoothstep(.32,.61,crust+.13*heat);
      c+=pool*heat*mix(vec3(.27,.022,.002),vec3(1.78,.61,.055),melt);
    }
    c+=vec3(1.37,.33,.056)*(wall*1.81*heat+hole*heat*(.45+veins)+exp(-d*2.4-hit.w)*4.);
    c+=vec3(1.,.7,.31)*exp(-d*2.3-3.*hit.w)*7.;
    float power=sqrt(sat((widthAt(i)-.1786)/.5358));
    if(power>.001){
      // Radial faults continue past the rim. Anchor the pattern in planet space.
      vec3 radial=normalize(q-hit.xyz+.000001);
      vec3 fault=radial*12.+warp(q*26.)*1.8+q*6.;
      float fissure=exp(-55.*abs(nv(fault)-.5));
      float branch=exp(-78.*abs(fbm4(2.3*fault)-.5));
      float extent=1.-smoothstep(1.12,1.88,d+.34*(detailNoise-.5));
      float mantle=exp(-hit.w*.027);
      float wallBand=smoothstep(.38,.72,d)*(1.-smoothstep(.88,1.04,d));
      float strata=.5+.5*cos(d*31.+detailNoise*9.);
      float slope=sat(dot(normalize(vN),normalize(cameraPosition-vWorld)));
      vec3 basalt=vec3(.13,.047,.033)*(.3+strata)*(.2+slope);
      c=mix(c,basalt,wallBand*(.48+.51*power));
      c*=1.-power*.76*extent*smoothstep(.97,1.16,d);
      c+=vec3(2.8,.39,.032)*(fissure+.43*branch)*extent*mantle*power;
      c+=vec3(1.8,.24,.012)*power*mantle*exp(-sq((d-.48)*13.))*strata;
      float flash=exp(-sq((d-2.3*(1.-exp(-hit.w*1.7)))*16.));
      c+=vec3(2.6,.81,.21)*power*flash*exp(-hit.w*.96);
    }
    c=mix(before,c,cooling(hit.w));
  }
  return c;
}
`;
const landFrag=glsl+vary+weather+coastGL+impactsGL+`
uniform mat3 objectLight;
uniform vec3 ringNormal;
uniform float hero,integrity,breakup;
void main(){
  vec3 n=normalize(vN),q=normalize(vP),view=normalize(cameraPosition-vWorld);
  float nv0=max(0.,dot(view,n)),ndl=dot(n,lightDir);
  float molten=1.-smoothstep(1.,2.,age),plants=smoothstep(2.,3.,age),urban=smoothstep(3.,4.,age);
  vec3 localSun=objectLight*lightDir;
  vec3 terrain;
  float twist1;
  float base=continent(q,terrain,twist1);
  float veins=fbm(terrain*10.);
  float mountains=ridge(terrain*6.4+veins*.65);
  float h=base+.057*(mountains-.48)+.024*(veins-.47);
  h+=(.495-water)*.56*(1.-molten);
  float shore=smoothstep(.49,.558,h);
  float land=smoothstep(.539,.546,h);
  float snow=smoothstep(.905,.99,abs(q.y)+.41*(veins-.46)+.39*(base-.50));
  float high=smoothstep(.61,.76,h+.083*mountains);
  float wavelets=fbm4(terrain*166.+vec3(0.,0.,tm*.17));
  float reliefUnits=reliefHeight(q);
  float ridgeMask=smoothstep(.6,7.,reliefUnits)*(1.-molten);
  float permanent=aridity(q);
  float boil=heatZone(q);
  float parched=max(permanent,boil);
  float desert=1.-smoothstep(.0,.38,water);
  float drought=max(desert,parched)*(1.-molten);
  float available=(1.-parched)*smoothstep(.0,.15,water);
  float basin=smoothstep(.45,4.,-reliefUnits)*(1.-molten)*available;
  float phase=2.;
  if(basin>0.)phase=basinPhase(q)+.22*(veins-.5)+.063*(wavelets-.5);
  float wet=basin*smoothstep(-.045,.055,phase);
  float depth=sat(-reliefUnits/30.)*smoothstep(-.04,.31,phase);
  // A depressed floor must be rock until the water physically reaches it.
  float exposed=max(ridgeMask,smoothstep(.2,2.,-reliefUnits));
  land=mix(land,1.,max(exposed,1.-available)*(1.-molten))*(1.-wet);
  snow*=1.-drought;
  snow*=1.-wet;
  float fresnel=pow(1.-nv0,3.);
  vec3 sea=mix(vec3(.008,.083,.226),vec3(.029,.42,.77),smoothstep(.19,.546,h));
  sea+=vec3(.009,.48,.34)*shore*shore;
  vec3 lagoon=mix(vec3(.025,.64,.65),vec3(.006,.068,.24),sqrt(depth));
  lagoon=mix(lagoon,vec3(.003,.018,.09),smoothstep(34.,124.,-reliefUnits)*depth);
  lagoon*=.68+.62*wavelets+.13*sin(phase*94.+wavelets*5.)*exp(-6.*abs(phase));
  sea=mix(sea,lagoon,wet);
  // Slower gravity waves trail the pressure front. Only water receives
  // the changing slope, dark troughs and foam at breaking crests.
  float swell=0.,foam=0.;
  float ocean=(1.-land)*(1.-molten)*(1.-snow);
  if(ocean>0.){
    for(int i=0;i<scarCount;i++){
      vec4 hit=scarAt(i);
      float seconds=hit.w;
      if(seconds<0.||seconds>14.)break;
      float arc=(.42+1.8*widthAt(i))*(1.-exp(-.175*seconds));
      float x=(distance(q,hit.xyz)-2.*sin(.5*arc))/(.016+.0014*seconds);
      if(x>3.||x< -12.)continue;
      float power=smoothstep(.05,.7,seconds)*(1.-smoothstep(4.,14.,seconds));
      float crest=cos(x*1.62)*exp(-abs(x)*(x>0.?1.3:.28))*power;
      swell+=crest;
      foam+=smoothstep(.09,.79,crest)*(.34+.56*wavelets+.37*shore);
    }
  }
  sea*=1.+.39*clamp(swell,-1.,1.);
  sea=mix(sea,vec3(.73,.95,1.),sat(foam));
  vec3 forest=mix(vec3(.015,.164,.113),vec3(.46,.68,.21),veins*veins);
  forest=mix(forest,vec3(.65,.15,.045)+vec3(.35,.42,.1)*veins,orchid);
  vec3 dry=mix(vec3(.51,.27,.165),vec3(.83,.66,.46),veins);
  vec3 rock=mix(dry,forest,plants*smoothstep(.32,.52,twist1+.1*shore));
  rock=mix(rock,vec3(.66,.56,.44),.36*high);
  rock=mix(rock,vec3(.88,.87,.86),smoothstep(.55,.86,mountains)*high);
  vec3 basalt=mix(vec3(.105,.078,.085),vec3(.66,.45,.31),mountains*veins*1.8);
  basalt=mix(basalt,vec3(.86,.94,1.),smoothstep(15.,25.,reliefUnits+6.*mountains));
  rock=mix(rock,mix(vec3(.19,.067,.035),vec3(.69,.29,.103),veins+.27*mountains),drought);
  rock=mix(rock,basalt,ridgeMask);
  rock+=vec3(.16,.15,.11)*pow(shore,6.)*(1.-smoothstep(.534,.557,h));
  vec3 ground=mix(sea,rock,land);
  ground=mix(ground,vec3(.8,.94,1.),snow);
  ground=mix(ground,vec3(.21,.14,.145)*(.23+.54*veins+.4*mountains),molten);
  // Screen-space terrain derivatives perturb the diffuse and specular normals.
  float rocky=mix(land,1.,molten);
  float height=.0029*(rocky*(mountains+.54*veins)+.095*wavelets)+.004*ocean*swell+.005*ridgeMask*mountains;
  vec3 grad=vec3(dFdx(height),dFdy(height),0.);
  vec3 bumps=normalize(n-grad*min(1500.,.55/max(length(fwidth(vWorld)),.00001)));
  float micro=mix(dot(bumps,lightDir),ndl,.24+.55*fresnel);
  float sunlit=smoothstep(-.11,.27,ndl);
  float glitter=pow(max(0.,dot(normalize(view+lightDir),normalize(mix(n,bumps,.65)))),96.);
  vec3 light=vec3(1.09,1.046,.988)*pow(max(0.,micro),.61)*sunlit;
  // Ring cast shadow.
  float den=dot(lightDir,ringNormal);
  float t=-dot(n,ringNormal)/(abs(den)<.0001?.0001:den);
  float rad=length(n+lightDir*t);
  float shadow=step(.0,t)*smoothstep(1.25,1.5,rad)*(1.-smoothstep(1.77,2.21,rad));
  light*=1.-.43*shadow*smoothstep(.0,.16,abs(den));
  float intact=1.-atmosphereGap(q);
  float cover=clouds(normalize(q+.027*localSun))*intact;
  light*=1.-cover*.65*(1.-molten);
  vec3 albedo=ground*(.67+.62*veins)+vec3(1.,.84,.59)*glitter*(1.-land)*(1.-molten);
  float f=abs(base-.503)+.108*abs(veins-.47);
  float lava=exp(-f*58.)+.225*exp(-abs(veins-.483)*69.);
  if(molten>.001){
    vec3 flow=terrain*5.+.32*warp(terrain*11.+tm*.053)+.25*warp(terrain*8.-tm*.081);
    float fissure=abs(fbm4(flow+tm*.028)-.51);
    float current=.59+.41*nv(terrain*28.+tm*.17);
    lava+=molten*current*(.66*exp(-fissure*36.)+.24*exp(-f*12.));
  }
  vec3 emission=molten*(vec3(1.64,.275,.026)*lava+vec3(1.3,.86,.4)*pow(lava,3.)+.12*vec3(.69,.054,.0)*mountains);
  float density=smoothstep(.46,.715,veins+.25*shore-.20)*land*(1.-snow);
  float pin=smoothstep(.61,.84,nv(terrain*117.));
  float tracks=pow(1.-abs(.51-nv(terrain*26.)),51.);
  float city=(pin*1.29+.35*tracks+.054)*density*life*(1.-drought);
  emission+=mix(vec3(1.,.57,.17),vec3(.12,.73,1.),azure)*city*urban*(1.-sunlit)*2.22;
  vec3 color=albedo*(vec3(.032,.061,.156)+light)+emission+vec3(.011,.012,.048);
  float rim=pow(1.-nv0,2.55)*intact;
  vec3 air=mix(vec3(.13,.48,1.),vec3(1.,.26,.044),molten);
  air=mix(air,vec3(.88,.32,.088),desert*(1.-molten));
  float day=smoothstep(-.22,.31,ndl);
  color+=air*(.24+day*1.29)*rim+day*pow(rim,3.)*.74;
  color+=vec3(.36,.12,.52)*(1.-day)*rim;
  color+=vec3(.04,.15,.36)*exp(-abs(ndl)*7.)*smoothstep(0.,.35,nv0)*(1.-molten);
  float aurora=abs(q.y)-.806+.051*sin(q.x*12.+q.z*3.+tm*.35)+.043*veins;
  color+=vec3(.01,.69,.44)*exp(-abs(aurora)*35.)*(.16+veins)*(1.-day)*plants;
  vec3 scarred=applyScars(color,q,veins);
  color=mix(scarred,color,wet);
  if(parched>.001&&age>1.){
    // A frozen crust splits along connected contours of the underlying rock.
    // Slow advection carries hot seams around rafts of solid basalt.
    vec3 flow=warp(q*5.2+seed+tm*.056);
    vec3 stone=q*14.+seed+.56*flow;
    vec3 bend=warp(stone*.51)+.23*warp(stone*2.6);
    float fault=fbm4(stone+bend*1.93);
    float channel=abs(fault-.49+.015*sin(tm*.67+veins*14.));
    float core=exp(-channel*109.)+.42*exp(-abs(veins-.53)*164.);
    float halo=exp(-channel*27.);
    vec3 stream=stone*4.+bend*7.-vec3(.0,tm*.65,tm*.19);
    float current=fbm4(stream+warp(stream*.37+tm*.16));
    float crustEdge=smoothstep(.49,.68,current+.072*sin(tm*.63+fault*25.));
    float magma=permanent*(.52+.48*smoothstep(4.,100.,-reliefUnits));
    float crust=smoothstep(.1,.96,permanent);
    vec3 carbon=vec3(.065,.036,.026)*(.42+mountains+veins)*(.43+1.7*sunlit);
    carbon+=vec3(.21,.064,.025)*smoothstep(12.,48.,reliefUnits)*sunlit;
    color=mix(color,carbon,crust*(.95-.79*boil)*(1.-molten));
    vec3 glow=vec3(1.5,.115,.008)*halo+vec3(2.85,.68,.056)*core*current;
    color+=glow*max(magma,.40*boil)*(.18+current+.62*crustEdge)*(1.-molten);
    color+=vec3(1.8,.39,.025)*magma*crustEdge*exp(-channel*11.)*current;
    color*=1.-.29*crustEdge*(1.-halo)*permanent;
    float contact=boil*(1.-boil)*4.*smoothstep(.0,.13,water)*(1.-permanent);
    color+=contact*vec3(.82,.55,.31)*smoothstep(.34,.71,wavelets+.4*(veins-.5))*(1.-molten);
  }
  float breaker=basin*exp(-abs(phase)*37.);
  float wake=basin*smoothstep(0.,.04,phase)*exp(-phase*8.)*max(0.,cos(phase*134.+veins*8.));
  color+=vec3(.57,.94,1.)*(breaker+.44*wake)*(.31+wavelets)*(.23+day);
  color+=vec3(.85,.68,.47)*breaker*smoothstep(.38,.68,wavelets);
  if(integrity<1.){
    float fail=1.-integrity;
    vec3 fault=q*4.1+warp(q*9.)*.47+seed;
    float seam=abs(fbm4(fault)-.5);
    float pulse=.66+.34*sin(tm*1.51+8.*veins);
    float crack=exp(-seam*mix(220.,63.,fail));
    color+=vec3(2.37,.38,.026)*crack*fail*fail*(pulse+.72*veins);
    if(breakup>=0.){
      float fracture=smoothstep(.38,2.65,breakup);
      float edge=seam+.077*veins-.64*fracture;
      if(edge<0.)discard;
      color+=vec3(3.6,1.41,.34)*exp(-edge*21.)*smoothstep(.0,.6,breakup);
    }
  }
  // Magnetic filaments stretch with the circulating plasma.
  if(age<1.){
    vec3 field=q*4.5+seed;
    field.xz=rot(.32*sin(q.y*3.+tm*.23))*field.xz;
    field+=1.04*warp(q*2.+tm*.126)+.31*warp(q*6.4-tm*.12);
    float filament=fbm(field+tm*.068),wisp=fbm4(field*4.+filament*3.-tm*.19);
    float heat=pow(smoothstep(.26,.87,filament),2.15);
    float line=exp(-abs(filament-.55)*94.)+exp(-abs(wisp-.64)*96.)*.28;
    vec3 star=mix(vec3(.009,.021,.104),vec3(.29,.083,.65),heat*1.33);
    star+=vec3(.048,.36,.65)*pow(wisp,3.)*2.1;
    star+=mix(vec3(.06,.65,1.25),vec3(1.38,.49,.085),smoothstep(.53,.8,wisp))*
          ((.14+.73*heat)*line+pow(wisp,9.)*3.);
    star+=vec3(.29,.69,1.24)*rim+.32*pow(rim,4.);
    star*=.82+.17*ndl;
    color=mix(star,color,smoothstep(0.,1.,age));
  }
  gl_FragColor=vec4(color,1.);
}`;
const cloudFrag=glsl+vary+weather+tideGL+`
uniform mat3 objectLight;
uniform float cloudFade;

void main(){
  vec3 n=normalize(vN),q=normalize(vP),view=normalize(cameraPosition-vWorld);
  vec3 sun=objectLight*lightDir;
  // A single pressure front on the cloud sphere. Chord distance is
  // invariant around the impact axis, even at a pole or the UV seam.
  float compression=0.,wake=0.,warmth=0.;
  vec3 shift=vec3(0.);
  for(int i=0;i<scarCount;i++){
    vec4 hit=scarAt(i);
    float t=hit.w;
    if(t<0.||t>=10.)break;
    float theta=(.58+2.85*widthAt(i))*(1.-exp(-.43*t));
    float delta=distance(q,hit.xyz)-2.*sin(.5*theta);
    float width=.012+.005*t;
    float x=delta/width;
    if(x>4.)continue;
    float energy=smoothstep(0.,.13,t)*(1.-smoothstep(3.,10.,t))/(1.+.13*t);
    wake+=.8*energy*(1.-smoothstep(-.28,0.,delta));
    if(x< -10.)continue;
    float edge=exp(-sq(x)*1.4)*energy;
    float trail=exp(-sq((x+2.4)*.47))*energy;
    compression+=edge;
    wake+=trail;
    warmth+=edge*exp(-2.*t);
    vec3 tangent=dot(q,hit.xyz)*q-hit.xyz;
    shift+=tangent/max(.001,length(tangent))*(edge+.55*trail)*.038;
  }
  float c=clouds(normalize(q-shift));
  c*=1.-.64*sat(wake);
  float day=smoothstep(-.16,.32,dot(n,lightDir));
  float facing=sat(dot(view,n));
  float fine=fbm4(q*107.+tm*.035);
  float soft=fbm4(q*35.+sun*.14+tm*.02);
  float lit=sat(.6+dot(n,lightDir)*.41+.52*(fine-.5)+.5*(soft-.5));
  vec3 color=mix(vec3(.055,.065,.165),vec3(1.07,1.08,1.14)*lit,day);
  color+=vec3(.126,.32,.55)*sq(1.-facing)*(.23+day);
  color+=vec3(.9,.36,.15)*exp(-abs(dot(n,lightDir)-.07)*14.)*c;
  // Sparse lightning flashes travel with the storm fronts.
  float strike=pow(sat(sin(tm*3.17+floor(q.y*6.)*3.3)),46.)*pow(sat(sin(tm*24.)),3.);
  float flash=strike*(1.-day)*pow(smoothstep(.57,.78,soft),2.);
  color+=vec3(.64,.84,1.35)*flash;
  // Condensation catches sunlight. Turbulence changes density only.
  float mist=sat(compression)*(.43+.51*fine);
  color=mix(color,vec3(.19,.24,.32)+day*vec3(.91,.86,.79),mist);
  color+=vec3(.54,.23,.06)*warmth;
  c=mix(c,1.,mist*smoothstep(.0,.10,water))*(1.-atmosphereGap(q))*(1.-aridity(q));
  // A rising plume spreads into an anvil outside the cloud-free blast zone.
  if(vapor>.001){
    vec3 wind=q;
    wind.xz=rot(-.027*sin(tm*.19+q.y*8.))*wind.xz;
    float cell=fbm4(wind*21.+warp(wind*10.+tm*.034)*2.8+tm*.052);
    float anvil=0.;
    for(int i=0;i<scarCount;i++){
      vec4 hit=scarAt(i);
      float t=hit.w;
      if(t>138.)break;
      vec2 src=texelFetch(scarRows,ivec2(1,i),0).xy;
      if(src.y<=0.)continue;
      vec3 centre=hit.xyz;
      centre.xz=rot(.002*t)*centre.xz;
      float d=distance(wind,centre);
      float edge=min(.78,src.x*1.55)+.36*(1.-exp(-t*.028));
      float band=exp(-sq((d-edge+.31*(cell-.5))/.195));
      anvil+=band*smoothstep(2.,16.,t)*(1.-smoothstep(54.,138.,t))*min(1.,src.y*9.);
    }
    float cap=sat(anvil*1.7)*smoothstep(.28,.67,cell+.16*(fine-.5))*(1.-atmosphereGap(q));
    vec3 litTop=mix(vec3(.11,.145,.25),vec3(1.16,1.22,1.31),day)*(.52+.61*cell+.31*fine);
    color=mix(color,litTop+vec3(.42,.76,1.4)*strike,cap);
    c=mix(c,1.,cap*vapor);
  }
  c*=smoothstep(.93,1.85,age)*cloudFade*smoothstep(.0,.21,facing);
  gl_FragColor=vec4(color,c*.93);
}`;
const airFrag=glsl+vary+impactRowsGL+`
uniform vec3 centerWorld;
uniform float atmosphere,sphereSize;
uniform mat3 objectLight;
void main(){
  vec3 n=normalize(vN);
  vec3 v=normalize(cameraPosition-vWorld);
  float d=length(cross(v,centerWorld-cameraPosition));
  float h=max(d/max(sphereSize,.0001)-.999,0.);
  float day=smoothstep(-.52,.64,dot(n,lightDir));
  vec3 color=mix(vec3(.44,.156,1.),vec3(.095,.53,1.48),day);
  color=mix(vec3(.82,.256,.073),color,smoothstep(.0,.34,water));
  color=mix(color,vec3(1.,.245,.054),1.-smoothstep(.98,2.,age));
  color=mix(color,vec3(.39,.56,1.),1.-smoothstep(0.,.84,age));
  float density=1.35*exp(-h*122.)+.4*exp(-h*28.)+.16*exp(-h*9.);
  vec3 eye=cameraPosition-centerWorld;
  vec3 tangent=eye-dot(eye,v)*v;
  density*=.39+.61*smoothstep(.0,.27,water);
  density*=(.26+.79*day)*(1.-.95*atmosphereGap(normalize(objectLight*tangent)));
  color+=vec3(.67,.84,.95)*exp(-h*132.)*day;
  gl_FragColor=vec4(color,atmosphere*density*(1.-smoothstep(.14,.26,h)));
}`;


const ringFrag=glsl+vary+`
uniform float opacity;
uniform vec3 ringTint;
uniform vec3 centerWorld;
uniform float bodyRadius;
void main(){
  vec3 rel=(vWorld-centerWorld)/bodyRadius;
  float r=length(vP.xy);
  float a=atan(vP.y,vP.x)-tm*.021/(r*r);
  float d=nv(vec3(r*251.,41.,3.));
  float f=nv(vec3(r*54.,21.,9.));
  float chem=nv(vec3(r*10.,2.,6.));
  float gaps=1.-.92*smoothstep(1.723,1.73,r)*(1.-smoothstep(1.769,1.781,r));
  gaps*=1.-.73*smoothstep(1.88,1.89,r)*(1.-smoothstep(1.91,1.92,r));
  float ring=smoothstep(1.147,1.5,r)*(1.-smoothstep(1.81,2.27,r));
  float hair=.25*pow(max(.0,cos(r*864.)),18.)*(1.-smoothstep(.004,.026,fwidth(r)));
  float density=(.15+.48*f+.49*d*d+hair)*ring*gaps;
  density+=.27*exp(-145.*abs(r-1.26))+.21*exp(-283.*abs(r-2.27));
  float transmission=smoothstep(.84,1.1,length(cross(rel,lightDir)))+step(.0,dot(rel,lightDir));
  float speckle=nv(vec3(sin(a)*66.,cos(a)*66.,r*83.));
  vec3 col=mix(vec3(.351,.31,.646),vec3(1.28,.738,.489),.47*chem+.6*f);
  col+=vec3(.42,.48,.66)*speckle*d+.17*f;
  col*=mix(.32,1.,sat(transmission));
  col+=.41*pow(sat(dot(normalize(rel),lightDir)),3.);
  gl_FragColor=vec4(col*ringTint,density*opacity);
}`;
export function ring(parent,common,radius,tint,tilt=.34,opacity=1,dust=false){
  const axis=group(parent);
  axis.rotation.order='ZXY';axis.rotation.z=tilt;axis.rotation.x=1.84;
  axis.scale.setScalar(radius);
  const local={...common,...uniforms({
    opacity,centerWorld:new T.Vector3(),ringTint:new T.Vector3(...tint),bodyRadius:radius
  })};
  mesh(axis,new T.RingGeometry(1.13,2.35,240),shader(local,ringFrag,{...alpha,side:T.DoubleSide,forceSinglePass:true}),4);
  if(dust){
    const rnd=rng(567),pos=[],extra=[];
    for(let i=0;i<15500;i++){
      const a=rnd()*TAU,r=1.25+.98*rnd();
      pos.push(r*Math.cos(a),r*Math.sin(a),(rnd()-.5)*(.008+.053*rnd()**4));
      extra.push(rnd(),rnd());
    }
    points(axis,local,{position:[pos,3],extra:[extra,2]},glsl+`
    attribute vec2 extra;
    uniform float opacity; uniform vec2 res;
    varying vec4 tint;
    void main(){
      float r=length(position.xy);
      vec3 p=position;
      p.xy=rot(tm*.071/(r*r))*p.xy;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp((.7+5.*pow(extra.x,5.))*res.y*.003/max(.1,-mv.z),.75,13.);
      tint=vec4(mix(vec3(.53,.65,.99),vec3(1.3,.84,.48),extra.y),.74*opacity*extra.x);
    }`,sparkFrag,5);
  }
  return {
    axis,uniforms:local,
    tick(op){
      parent.getWorldPosition(local.centerWorld.value);
      local.opacity.value=opacity*op;
      axis.visible=op>.01;
    }
  };
}
export function planet(scene,common){
  const root=group(scene),surface=group(root);
  const bodyGeo=new T.SphereGeometry(1,320,192);
  const ringed=ring(root,common,1,[1.09,.95,1.08],.37,1,true);
  const local={...common,...uniforms({
    centerWorld:new T.Vector3(),objectLight:new T.Matrix3(),
    ringNormal:new T.Vector3(),cloudFade:1,atmosphere:1,sphereSize:1,hero:0,
    scarRows:impactRows(),scarCount:0,weatherCount:0,integrity:1,breakup:-1
  })};
  const body=mesh(surface,bodyGeo,shader(local,landFrag,{},basinVertex));
  const clouds=mesh(surface,new T.SphereGeometry(1,192,128),shader(local,cloudFrag,{...alpha,side:T.DoubleSide,forceSinglePass:true}),2);
  clouds.scale.setScalar(1.028);
  const air=mesh(root,new T.SphereGeometry(1.26,128,80),shader(local,airFrag,{...add,side:T.BackSide}),3);
  const updateSteam=steamLayer(surface,local);
  const column=new T.Vector3();
  return {root,body,surface,clouds,air,ringed,
    tick(v){
      surface.updateWorldMatrix(true,false);
      root.getWorldPosition(local.centerWorld.value);
      local.objectLight.value.setFromMatrix4(surface.matrixWorld).invert();
      local.ringNormal.value.set(0,0,1).applyQuaternion(ringed.axis.quaternion);
      updateSteam(v);
      local.hero.value=v.hero;
      local.integrity.value=v.core??1;
      local.breakup.value=v.rupture??-1;
      local.sphereSize.value=root.scale.x;
      const shell=1-ease(.4,2.5,local.breakup.value);
      local.atmosphere.value=(1.-ease(.46,.55,v.zoom))*shell;
      air.visible=local.atmosphere.value>.01;
      local.cloudFade.value=(1.-ease(.59,.68,v.zoom))*shell;
      clouds.visible=local.cloudFade.value>.001&&v.age>.9;
      ringed.tick(shell*(1.-ease(.47,.59,v.zoom))*v.rings*ease(0.,.84,v.age));
      local.scarCount.value=v.scars.length;
      // City columns share the weather pass without stamping extra planetary craters.
      const hits=v.cityHits??[],now=Date.now();
      let recent=0;
      while(recent<hits.length&&now-hits[hits.length-1-recent][4]<coolingSeconds*1000)recent++;
      local.weatherCount.value=v.scars.length+recent;
      const rows=reserveRows(local.scarRows,local.weatherCount.value);
      for(let i=0;i<recent;i++){
        const [x,y,z,r,at]=hits[hits.length-1-i],offset=(v.scars.length+i)*8;
        column.set(x,y,200000+z).applyMatrix3(local.objectLight.value).normalize().toArray(rows,offset);
        rows[offset+3]=Math.max(0,(now-at)/1000);
        rows[offset+4]=Math.max(750,r*7)/200000;
      }
      v.scars.forEach((s,i)=>{
        s.n.toArray(rows,i*8);
        rows[i*8+3]=s.t;
        rows[i*8+4]=s.radius;
        rows[i*8+5]=(s.escaped||0)+(s.condensate||0);
        rows[i*8+6]=s.initialSea??.5;
      });
    }
  };
}

