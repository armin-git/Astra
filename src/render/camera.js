import * as T from 'three';
import {clamp,ease,mix,damp,smoothAngle} from './common.js';

export const views=[['System',0],['Orbit',.34],['Clouds',.635],['City',.958]];
// Altitude in planetary radii. Interpolate in log space so the last metres
// get as much travel time as the whole outer system.
const stops=[[0,62],[.09,28],[.18,10],[.26,4.4],[.34,2.56],[.40,1.07],[.48,.325],[.57,.092],[.66,.026],[.77,.0086],[.89,.0038],[.958,.00175],[1,.00098]];
export function heightAt(t){
  t=clamp(t);
  let i=1;
  while(i<stops.length-1&&stops[i][0]<t)i++;
  const [a,u]=stops[i-1],[b,v]=stops[i];
  return u*Math.pow(v/u,(t-a)/(b-a));
}
export function lensAt(camera,z,{w,h,x,y,azimuth=0,pitch=0,panX=0,panY=0,radius=1,shake=0}){
  const close=ease(.54,.94,z);
  const alt=heightAt(z)*mix(1.51/Math.min(1.51,Math.max(1,w/h)),1,ease(0,.17,z));
  const aspect=w/h;
  const focal=mix(1.303*Math.min(1,aspect),.94,close);
  camera.fov=Math.atan(.5/focal)*360/Math.PI;
  camera.aspect=aspect;
  camera.near=Math.max(.000009,Math.min(.18,alt*.028));
  camera.far=195;
  const turn=azimuth*close;
  const angle=clamp((1.344+pitch-.104*ease(.96,1,z))*close,.0,1.38);
  const tx=panX*close,ty=panY*close;
  const base=mix(1,.999976+Math.sqrt(Math.max(0,1-tx*tx-ty*ty))-1,close);
  const r=alt*Math.sin(angle),f=Math.sin(turn),g=Math.cos(turn);
  camera.position.set(tx+f*r,ty-g*r,base+alt*Math.cos(angle)).multiplyScalar(radius);
  camera.up.set(-f,g,0);
  camera.lookAt(tx*radius,ty*radius,base*radius);
  // Turn in place at street level so near and distant objects move together.
  const city=ease(.72,.81,z);
  camera.position.x-=city*f*r*radius;
  camera.position.y+=city*(g-1)*r*radius;
  camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[8]=1-2*x+shake;
  camera.projectionMatrix.elements[9]=2*y-1-shake*.41;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  camera.updateMatrixWorld(true);
}
// Apparent limb of a sphere centred on the look-at point in render pixels.
export function projectedRadius(camera,distance,radius,height){
  if(distance<=radius)return 0;
  return height*.5*camera.projectionMatrix.elements[5]*radius/Math.sqrt(distance*distance-radius*radius);
}
export function moveLens(state,dt,motion=true){
  const rest=state.goal-state.zoom;
  if(!motion||Math.abs(rest)<.00004){
    state.zoom=state.goal;state.speed=0;return;
  }
  const desired=clamp(rest*4.6,-.32,.32);
  state.speed=damp(state.speed,desired,11,dt);
  const next=state.zoom+state.speed*dt;
  if((state.goal-next)*rest<=0){state.zoom=state.goal;state.speed=0}
  else state.zoom=clamp(next);
}
export function viewName(t,age){
  if(t<.126)return 'Solar system';
  if(t<.24)return 'High orbit';
  if(t<.42)return 'Low orbit';
  if(t<.54)return 'Stratosphere';
  if(t<.69)return 'Cloud deck';
  if(t<.84)return age>3.35?'Aurora Bay':'Coastline';
  if(t>.982&&age>3.35)return 'Riverside';
  return age>3.35?'Aurora City':age>2.4?'Boreal forest':age>1.55?'Tidal basin':'Caldera';
}

