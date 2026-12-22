/*!
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var World=(()=>{var Ia=Object.defineProperty;var Hu=Object.getOwnPropertyDescriptor;var Wu=Object.getOwnPropertyNames;var qu=Object.prototype.hasOwnProperty;var Xu=(i,t)=>{for(var e in t)Ia(i,e,{get:t[e],enumerable:!0})},Yu=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Wu(t))!qu.call(i,s)&&s!==e&&Ia(i,s,{get:()=>t[s],enumerable:!(n=Hu(t,s))||n.enumerable});return i};var Zu=i=>Yu(Ia({},"__esModule",{value:!0}),i);var Lv={};Xu(Lv,{create:()=>Dv,viewName:()=>nc,views:()=>Du,worlds:()=>Xi});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Nc=0,ll=1,zc=2;var cl=1,Oc=2,Un=3,Yn=0,be=1,xe=2,jn=0,Ai=1,sr=2,hl=3,ul=4,Bc=5,di=100,kc=101,Vc=102,Gc=103,Hc=104,Wc=200,qc=201,Xc=202,Yc=203,Vr=204,Gr=205,Zc=206,Jc=207,$c=208,jc=209,Kc=210,Qc=211,th=212,eh=213,nh=214,uo=0,fo=1,po=2,Ei=3,mo=4,go=5,vo=6,xo=7,dl=0,ih=1,sh=2,Kn=0,rh=1,oh=2,ah=3,lh=4,ch=5,hh=6,uh=7;var fl=300,Li=301,Ui=302,yo=303,_o=304,rr=306,Zn=1e3,ui=1001,Hr=1002,ke=1003,dh=1004;var or=1005;var Me=1006,Mo=1007;var Fn=1008;var bn=1009,pl=1010,ml=1011,_s=1012,bo=1013,Nn=1014,fn=1015,vi=1016,So=1017,wo=1018,Ms=1020,gl=35902,vl=35899,xl=1021,yl=1022,rn=1023,cs=1026,bs=1027,Fi=1028,To=1029,_l=1030,Ao=1031;var Eo=1033,ar=33776,lr=33777,cr=33778,hr=33779,Co=35840,Ro=35841,Po=35842,Io=35843,Do=36196,Lo=37492,Uo=37496,Fo=37808,No=37809,zo=37810,Oo=37811,Bo=37812,ko=37813,Vo=37814,Go=37815,Ho=37816,Wo=37817,qo=37818,Xo=37819,Yo=37820,Zo=37821,Jo=36492,$o=36494,jo=36495,Ko=36283,Qo=36284,ta=36285,ea=36286;var Vs=2300,Wr=2301,kr=2302,tl=2400,el=2401,nl=2402;var fh=3200,ph=3201;var mh=0,gh=1,Qn="",un="srgb",Ci="srgb-linear",Gs="linear",ee="srgb";var Ti=7680;var il=519,vh=512,xh=513,yh=514,Ml=515,_h=516,Mh=517,bh=518,Sh=519,sl=35044,na=35048;var bl="300 es",An=2e3,Hs=2001;var Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hc=1234567,Bs=Math.PI/180,hs=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Sl(i,t){return(i%t+t)%t}function Ju(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $u(i,t,e){return i!==t?(e-i)/(t-i):0}function ks(i,t,e){return(1-e)*i+e*t}function ju(i,t,e,n){return ks(i,t,1-Math.exp(-e*n))}function Ku(i,t=1){return t-Math.abs(Sl(i,t*2)-t)}function Qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ed(i,t){return i+Math.floor(Math.random()*(t-i+1))}function nd(i,t){return i+Math.random()*(t-i)}function id(i){return i*(.5-Math.random())}function sd(i){i!==void 0&&(hc=i);let t=hc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rd(i){return i*Bs}function od(i){return i*hs}function ad(i){return(i&i-1)===0&&i!==0}function ld(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function as(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var je={DEG2RAD:Bs,RAD2DEG:hs,generateUUID:Ss,clamp:Jt,euclideanModulo:Sl,mapLinear:Ju,inverseLerp:$u,lerp:ks,damp:ju,pingpong:Ku,smoothstep:Qu,smootherstep:td,randInt:ed,randFloat:nd,randFloatSpread:id,seededRandom:sd,degToRad:rd,radToDeg:od,isPowerOfTwo:ad,ceilPowerOfTwo:ld,floorPowerOfTwo:cd,setQuaternionFromProperEuler:hd,normalize:Je,denormalize:as},Ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==p||h!==g){let m=1-a,f=c*d+l*p+h*g+u*v,b=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let T=Math.sqrt(y),A=Math.atan2(T,f*b);m=Math.sin(m*A)/T,a=Math.sin(a*A)/T}let x=a*b;if(c=c*m+d*x,l=l*m+p*x,h=h*m+g*x,u=u*m+v*x,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-a*p,t[e+2]=l*g+h*p+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Da.copy(this).projectOnVector(t),this.sub(Da)}reflect(t){return this.sub(Da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new I,uc=new tn,Ot=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],b=s[1],y=s[4],x=s[7],T=s[2],A=s[5],C=s[8];return r[0]=o*v+a*b+c*T,r[3]=o*m+a*y+c*A,r[6]=o*f+a*x+c*C,r[1]=l*v+h*b+u*T,r[4]=l*m+h*y+u*A,r[7]=l*f+h*x+u*C,r[2]=d*v+p*b+g*T,r[5]=d*m+p*y+g*A,r[8]=d*f+p*x+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(La.makeScale(t,e)),this}rotate(t){return this.premultiply(La.makeRotation(-t)),this}translate(t,e){return this.premultiply(La.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},La=new Ot;function wl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wh(){let i=Ws("canvas");return i.style.display="block",i}var dc={};function us(i){i in dc||(dc[i]=!0,console.warn(i))}function Th(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fc=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){let i={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ee&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ee&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ci]:{primaries:t,whitePoint:n,transfer:Gs,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var Kt=ud();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zi,qr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zi===void 0&&(Zi=Ws("canvas")),Zi.width=t.width,Zi.height=t.height;let s=Zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dd=0,ds=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ua(s[o].image)):r.push(Ua(s[o]))}else r=Ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fd=0,Fa=new I,en=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,s=ui,r=Me,o=Fn,a=rn,c=bn,l=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Ss(),this.name="",this.source=new ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fa).x}get height(){return this.source.getSize(Fa).y}get depth(){return this.source.getSize(Fa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zn:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Hr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zn:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Hr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=fl;en.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,x=(p+1)/2,T=(f+1)/2,A=(h+d)/4,C=(u+v)/4,L=(g+m)/4;return y>x&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=C/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=L/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=L/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xr=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new en(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ds(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends Xr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qs=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fs=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),xr.subVectors(this.max,Ds),Ji.subVectors(t.a,Ds),$i.subVectors(t.b,Ds),ji.subVectors(t.c,Ds),si.subVectors($i,Ji),ri.subVectors(ji,$i),Mi.subVectors(Ji,ji);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Mi.z,Mi.y,si.z,0,-si.x,ri.z,0,-ri.x,Mi.z,0,-Mi.x,-si.y,si.x,0,-ri.y,ri.x,0,-Mi.y,Mi.x,0];return!Na(e,Ji,$i,ji,xr)||(e=[1,0,0,0,1,0,0,0,1],!Na(e,Ji,$i,ji,xr))?!1:(yr.crossVectors(si,ri),e=[yr.x,yr.y,yr.z],Na(e,Ji,$i,ji,xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vn=[new I,new I,new I,new I,new I,new I,new I,new I],Sn=new I,vr=new In,Ji=new I,$i=new I,ji=new I,si=new I,ri=new I,Mi=new I,Ds=new I,xr=new I,yr=new I,bi=new I;function Na(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bi.fromArray(i,r);let a=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),c=t.dot(bi),l=e.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var pd=new In,Ls=new I,za=new I,_n=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);let e=Ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(za)),this.expandByPoint(Ls.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gn=new I,Oa=new I,_r=new I,oi=new I,Ba=new I,Mr=new I,ka=new I,Ri=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oa.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(Oa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(_r),a=oi.dot(this.direction),c=-oi.dot(_r),l=oi.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oa).addScaledVector(_r,d),p}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,r){Ba.subVectors(e,t),Mr.subVectors(n,t),ka.crossVectors(Ba,Mr);let o=this.direction.dot(ka),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,t);let c=a*this.direction.dot(Mr.crossVectors(oi,Mr));if(c<0)return null;let l=a*this.direction.dot(Ba.cross(oi));if(l<0||c+l>o)return null;let h=-a*oi.dot(ka);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,v,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,v,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),o=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*c,p=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(md,t,gd)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ai.crossVectors(n,cn),ai.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ai.crossVectors(n,cn)),ai.normalize(),br.crossVectors(cn,ai),s[0]=ai.x,s[4]=br.x,s[8]=cn.x,s[1]=ai.y,s[5]=br.y,s[9]=cn.y,s[2]=ai.z,s[6]=br.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],b=n[3],y=n[7],x=n[11],T=n[15],A=s[0],C=s[4],L=s[8],_=s[12],S=s[1],N=s[5],V=s[9],P=s[13],D=s[2],F=s[6],R=s[10],B=s[14],z=s[3],X=s[7],$=s[11],nt=s[15];return r[0]=o*A+a*S+c*D+l*z,r[4]=o*C+a*N+c*F+l*X,r[8]=o*L+a*V+c*R+l*$,r[12]=o*_+a*P+c*B+l*nt,r[1]=h*A+u*S+d*D+p*z,r[5]=h*C+u*N+d*F+p*X,r[9]=h*L+u*V+d*R+p*$,r[13]=h*_+u*P+d*B+p*nt,r[2]=g*A+v*S+m*D+f*z,r[6]=g*C+v*N+m*F+f*X,r[10]=g*L+v*V+m*R+f*$,r[14]=g*_+v*P+m*B+f*nt,r[3]=b*A+y*S+x*D+T*z,r[7]=b*C+y*N+x*F+T*X,r[11]=b*L+y*V+x*R+T*$,r[15]=b*_+y*P+x*B+T*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+v*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],b=u*m*l-v*d*l+v*c*p-a*m*p-u*c*f+a*d*f,y=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,x=h*v*l-g*u*l+g*a*p-o*v*p-h*a*f+o*u*f,T=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,A=e*b+n*y+s*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=b*C,t[1]=(v*d*r-u*m*r-v*s*p+n*m*p+u*s*f-n*d*f)*C,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*f+n*c*f)*C,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*C,t[4]=y*C,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*C,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*f-e*c*f)*C,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*C,t[8]=x*C,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*f-e*u*f)*C,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*f+e*a*f)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*C,t[12]=T*C,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*C,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,v=o*h,m=o*u,f=a*u,b=c*l,y=c*h,x=c*u,T=n.x,A=n.y,C=n.z;return s[0]=(1-(v+f))*T,s[1]=(p+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(p-x)*A,s[5]=(1-(d+f))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+y)*C,s[9]=(m-b)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ki.set(s[0],s[1],s[2]).length(),o=Ki.set(s[4],s[5],s[6]).length(),a=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);let l=1/r,h=1/o,u=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=An,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===An)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Hs)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=An,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===An)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Hs)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ki=new I,wn=new jt,md=new I(0,0,0),gd=new I(1,1,1),ai=new I,br=new I,cn=new I,mc=new jt,gc=new tn,nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gc.setFromEuler(this),this.setFromQuaternion(gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vd=0,vc=new I,Qi=new tn,Hn=new jt,Sr=new I,Us=new I,xd=new I,yd=new tn,xc=new I(1,0,0),yc=new I(0,1,0),_c=new I(0,0,1),Mc={type:"added"},_d={type:"removed"},ts={type:"childadded",child:null},Va={type:"childremoved",child:null},Fe=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new nn,n=new tn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ot}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(yc,t)}rotateZ(t){return this.rotateOnAxis(_c,t)}translateOnAxis(t,e){return vc.copy(t).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(yc,t)}translateZ(t){return this.translateOnAxis(_c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Us,Sr,this.up):Hn.lookAt(Sr,Us,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_d),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new I(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new I,Wn=new I,Ga=new I,qn=new I,es=new I,ns=new I,bc=new I,Ha=new I,Wa=new I,qa=new I,Xa=new ve,Ya=new ve,Za=new ve,hi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),Wn.subVectors(n,e),Ga.subVectors(t,e);let o=Tn.dot(Tn),a=Tn.dot(Wn),c=Tn.dot(Ga),l=Wn.dot(Wn),h=Wn.dot(Ga),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xa.setScalar(0),Ya.setScalar(0),Za.setScalar(0),Xa.fromBufferAttribute(t,e),Ya.fromBufferAttribute(t,n),Za.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xa,r.x),o.addScaledVector(Ya,r.y),o.addScaledVector(Za,r.z),o}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Wn.subVectors(t,e),Tn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Tn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;es.subVectors(s,n),ns.subVectors(r,n),Ha.subVectors(t,n);let c=es.dot(Ha),l=ns.dot(Ha);if(c<=0&&l<=0)return e.copy(n);Wa.subVectors(t,s);let h=es.dot(Wa),u=ns.dot(Wa);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(es,o);qa.subVectors(t,r);let p=es.dot(qa),g=ns.dot(qa);if(g>=0&&p<=g)return e.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ns,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return bc.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(bc,a);let f=1/(m+v+d);return o=v*f,a=d*f,e.copy(n).addScaledVector(es,o).addScaledVector(ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Sl(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ja(o,r,t+1/3),this.g=Ja(o,r,t),this.b=Ja(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=Ah[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return Kt.workingToColorSpace(Xe.copy(this),t),Math.round(Jt(Xe.r*255,0,255))*65536+Math.round(Jt(Xe.g*255,0,255))*256+Math.round(Jt(Xe.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=un){Kt.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(wr);let n=ks(li.h,wr.h,e),s=ks(li.s,wr.s,e),r=ks(li.l,wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new qt;qt.NAMES=Ah;var Md=0,$n=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=Ai,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vr,this.blendDst=Gr,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ei,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vr&&(n.blendSrc=this.blendSrc),this.blendDst!==Gr&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ei&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Dn=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new I,Tr=new Ut,bd=0,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sl,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=as(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=as(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=as(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=as(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=as(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sl&&(t.usage=this.usage),t}};var Xs=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ys=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sd=0,xn=new jt,$a=new Fe,is=new I,hn=new In,Fs=new In,Le=new I,de=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wl(t)?Ys:Xs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return $a.lookAt(t),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(hn.min,Fs.min),hn.expandByPoint(Le),Le.addVectors(hn.max,Fs.max),hn.expandByPoint(Le)):(hn.expandByPoint(Fs.min),hn.expandByPoint(Fs.max))}hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Le.fromBufferAttribute(a,l),c&&(is.fromBufferAttribute(t,l),Le.add(is)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new I,c[L]=new I;let l=new I,h=new I,u=new I,d=new Ut,p=new Ut,g=new Ut,v=new I,m=new I;function f(L,_,S){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let N=1/(p.x*g.y-g.x*p.y);isFinite(N)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(N),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(N),a[L].add(v),a[_].add(v),a[S].add(v),c[L].add(m),c[_].add(m),c[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,_=b.length;L<_;++L){let S=b[L],N=S.start,V=S.count;for(let P=N,D=N+V;P<D;P+=3)f(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new I,x=new I,T=new I,A=new I;function C(L){T.fromBufferAttribute(s,L),A.copy(T);let _=a[L];y.copy(_),y.sub(T.multiplyScalar(T.dot(_))).normalize(),x.crossVectors(A,_);let N=x.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,N)}for(let L=0,_=b.length;L<_;++L){let S=b[L],N=S.start,V=S.count;for(let P=N,D=N+V;P<D;P+=3)C(t.getX(P+0)),C(t.getX(P+1)),C(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new we(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sc=new jt,Si=new Ri,Ar=new _n,wc=new I,Er=new I,Cr=new I,Rr=new I,ja=new I,Pr=new I,Tc=new I,Ir=new I,Ne=class extends Fe{constructor(t=new de,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ja.fromBufferAttribute(u,t),o?Pr.addScaledVector(ja,h):Pr.addScaledVector(ja.sub(e),h))}e.add(Pr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(Ar.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Ar,wc)===null||Si.origin.distanceToSquared(wc)>(t.far-t.near)**2))&&(Sc.copy(r).invert(),Si.copy(t.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,T=y;x<T;x+=3){let A=a.getX(x),C=a.getX(x+1),L=a.getX(x+2);s=Dr(this,f,t,n,l,h,u,A,C,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let b=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=Dr(this,o,t,n,l,h,u,b,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,T=y;x<T;x+=3){let A=x,C=x+1,L=x+2;s=Dr(this,f,t,n,l,h,u,A,C,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let b=m,y=m+1,x=m+2;s=Dr(this,o,t,n,l,h,u,b,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function wd(i,t,e,n,s,r,o,a){let c;if(t.side===be?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Yn,a),c===null)return null;Ir.copy(a),Ir.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ir);return l<e.near||l>e.far?null:{distance:l,point:Ir.clone(),object:i}}function Dr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Er),i.getVertexPosition(c,Cr),i.getVertexPosition(l,Rr);let h=wd(i,t,e,n,Er,Cr,Rr,Tc);if(h){let u=new I;hi.getBarycoord(Tc,Er,Cr,Rr,u),s&&(h.uv=hi.getInterpolatedAttribute(s,a,c,l,u,new Ut)),r&&(h.uv1=hi.getInterpolatedAttribute(r,a,c,l,u,new Ut)),o&&(h.normal=hi.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};hi.getNormal(Er,Cr,Rr,d.normal),h.face=d,h.barycoord=u}return h}var fi=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function g(v,m,f,b,y,x,T,A,C,L,_){let S=x/C,N=T/L,V=x/2,P=T/2,D=A/2,F=C+1,R=L+1,B=0,z=0,X=new I;for(let $=0;$<R;$++){let nt=$*N-P;for(let dt=0;dt<F;dt++){let Tt=dt*S-V;X[v]=Tt*b,X[m]=nt*y,X[f]=D,l.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[f]=A>0?1:-1,h.push(X.x,X.y,X.z),u.push(dt/C),u.push(1-$/L),B+=1}}for(let $=0;$<L;$++)for(let nt=0;nt<C;nt++){let dt=d+nt+F*$,Tt=d+nt+F*($+1),Vt=d+(nt+1)+F*($+1),kt=d+(nt+1)+F*$;c.push(dt,Tt,kt),c.push(Tt,Vt,kt),z+=6}a.addGroup(p,z,_),p+=z,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ni(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Ni(i[e]);for(let s in n)t[s]=n[s]}return t}function Td(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Eh={clone:Ni,merge:Ye},Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=Td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zs=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ci=new I,Ac=new Ut,Ec=new Ut,Ee=class extends Zs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,Ac,Ec),e.subVectors(Ec,Ac)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ss=-90,rs=1,Yr=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ee(ss,rs,t,e);s.layers=this.layers,this.add(s);let r=new Ee(ss,rs,t,e);r.layers=this.layers,this.add(r);let o=new Ee(ss,rs,t,e);o.layers=this.layers,this.add(o);let a=new Ee(ss,rs,t,e);a.layers=this.layers,this.add(a);let c=new Ee(ss,rs,t,e);c.layers=this.layers,this.add(c);let l=new Ee(ss,rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Js=class extends en{constructor(t=[],e=Li,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zr=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Js(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new fi(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:be,blending:jn});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Me),new Yr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},yn=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cd={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ve=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ln=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ke,h=ke,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},os=new jt,Cc=new jt,Lr=[],Rc=new In,Rd=new jt,Ns=new Ne,zs=new _n,pi=class extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Rc.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(Rc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),zs.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,os),Cc.multiplyMatrices(n,os),Ns.matrixWorld=Cc,Ns.raycast(t,Lr);for(let o=0,a=Lr.length;o<a;o++){let c=Lr[o];c.instanceId=r,c.object=this,e.push(c)}Lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ln(new Float32Array(s*this.count),s,this.count,Fi,fn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ka=new I,Pd=new I,Id=new Ot,Pn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ka.subVectors(n,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Id.getNormalMatrix(t),s=this.coplanarPoint(Ka).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new _n,Dd=new Ut(.5,.5),Ur=new I,$s=class{constructor(t=new Pn,e=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],v=r[9],m=r[10],f=r[11],b=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,p-h,f-g,T-b).normalize(),s[1].setComponents(l+o,p+h,f+g,T+b).normalize(),s[2].setComponents(l+a,p+u,f+v,T+y).normalize(),s[3].setComponents(l-a,p-u,f-v,T-y).normalize(),n)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,p-d,f-m,T-x).normalize();else if(s[4].setComponents(l-c,p-d,f-m,T-x).normalize(),e===An)s[5].setComponents(l+c,p+d,f+m,T+x).normalize();else if(e===Hs)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);let e=Dd.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ur.x=s.normal.x>0?t.max.x:t.min.x,Ur.y=s.normal.y>0?t.max.y:t.min.y,Ur.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gs=class extends $n{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Jr=new I,$r=new I,Pc=new jt,Os=new Ri,Fr=new _n,Qa=new I,Ic=new I,jr=class extends Fe{constructor(t=new de,e=new gs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Jr.fromBufferAttribute(e,s-1),$r.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Jr.distanceTo($r);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(s),Fr.radius+=r,t.ray.intersectsSphere(Fr)===!1)return;Pc.copy(s).invert(),Os.copy(t.ray).applyMatrix4(Pc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let f=h.getX(v),b=h.getX(v+1),y=Nr(this,t,Os,c,f,b,v);y&&e.push(y)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),f=Nr(this,t,Os,c,v,m,g-1);f&&e.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let f=Nr(this,t,Os,c,v,v+1,v);f&&e.push(f)}if(this.isLineLoop){let v=Nr(this,t,Os,c,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nr(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Jr.fromBufferAttribute(a,s),$r.fromBufferAttribute(a,r),e.distanceSqToSegment(Jr,$r,Qa,Ic)>n)return;Qa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Qa);if(!(l<t.near||l>t.far))return{distance:l,point:Ic.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var js=class extends jr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Kr=class extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dc=new jt,rl=new Ri,zr=new _n,Or=new I,En=class extends Fe{constructor(t=new de,e=new Kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(s),zr.radius+=r,t.ray.intersectsSphere(zr)===!1)return;Dc.copy(s).invert(),rl.copy(t.ray).applyMatrix4(Dc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,v=p;g<v;g++){let m=l.getX(g);Or.fromBufferAttribute(u,m),Lc(Or,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,v=p;g<v;g++)Or.fromBufferAttribute(u,g),Lc(Or,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lc(i,t,e,n,s,r,o){let a=rl.distanceSqToPoint(i);if(a<e){let c=new I;rl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pi=class extends en{constructor(t,e,n=Nn,s,r,o,a=ke,c=ke,l,h=cs,u=1){if(h!==cs&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ks=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ii=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,v=[],m=n/2,f=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(p,2));function b(){let x=new I,T=new I,A=0,C=(e-t)/n;for(let L=0;L<=r;L++){let _=[],S=L/r,N=S*(e-t)+t;for(let V=0;V<=s;V++){let P=V/s,D=P*c+a,F=Math.sin(D),R=Math.cos(D);T.x=N*F,T.y=-S*n+m,T.z=N*R,u.push(T.x,T.y,T.z),x.set(F,C,R).normalize(),d.push(x.x,x.y,x.z),p.push(P,1-S),_.push(g++)}v.push(_)}for(let L=0;L<s;L++)for(let _=0;_<r;_++){let S=v[_][L],N=v[_+1][L],V=v[_+1][L+1],P=v[_][L+1];(t>0||_!==0)&&(h.push(S,N,P),A+=3),(e>0||_!==r-1)&&(h.push(N,V,P),A+=3)}l.addGroup(f,A,0),f+=A}function y(x){let T=g,A=new Ut,C=new I,L=0,_=x===!0?t:e,S=x===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),g++;let N=g;for(let V=0;V<=s;V++){let D=V/s*c+a,F=Math.cos(D),R=Math.sin(D);C.x=_*R,C.y=m*S,C.z=_*F,u.push(C.x,C.y,C.z),d.push(0,S,0),A.x=F*.5+.5,A.y=R*.5*S+.5,p.push(A.x,A.y),g++}for(let V=0;V<s;V++){let P=T+V,D=N+V;x===!0?h.push(D,D+1,P):h.push(D+1,D,P),L+=3}l.addGroup(f,L,x===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qs=class i extends Ii{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vs=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new I,x=new I,T=new I;for(let A=0;A<e.length;A+=3)p(e[A+0],y),p(e[A+1],x),p(e[A+2],T),c(y,x,T,b)}function c(b,y,x,T){let A=T+1,C=[];for(let L=0;L<=A;L++){C[L]=[];let _=b.clone().lerp(x,L/A),S=y.clone().lerp(x,L/A),N=A-L;for(let V=0;V<=N;V++)V===0&&L===A?C[L][V]=_:C[L][V]=_.clone().lerp(S,V/N)}for(let L=0;L<A;L++)for(let _=0;_<2*(A-L)-1;_++){let S=Math.floor(_/2);_%2===0?(d(C[L][S+1]),d(C[L+1][S]),d(C[L][S])):(d(C[L][S+1]),d(C[L+1][S+1]),d(C[L+1][S]))}}function l(b){let y=new I;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(b),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let b=new I;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let x=m(b)/2/Math.PI+.5,T=f(b)/Math.PI+.5;o.push(x,1-T)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let y=o[b+0],x=o[b+2],T=o[b+4],A=Math.max(y,x,T),C=Math.min(y,x,T);A>.9&&C<.1&&(y<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),T<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function p(b,y){let x=b*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){let b=new I,y=new I,x=new I,T=new I,A=new Ut,C=new Ut,L=new Ut;for(let _=0,S=0;_<r.length;_+=9,S+=6){b.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),x.set(r[_+6],r[_+7],r[_+8]),A.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),L.set(o[S+4],o[S+5]),T.copy(b).add(y).add(x).divideScalar(3);let N=m(T);v(A,S+0,b,N),v(C,S+2,y,N),v(L,S+4,x,N)}}function v(b,y,x,T){T<0&&b.x===1&&(o[y]=b.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},xs=class i extends vs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ze=class i extends vs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ys=class i extends vs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},me=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let b=f*d-o;for(let y=0;y<l;y++){let x=y*u-r;g.push(x,-b,0),v.push(0,0,1),m.push(y/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let b=0;b<a;b++){let y=b+l*f,x=b+l*(f+1),T=b+1+l*(f+1),A=b+1+l*f;p.push(y,x,A),p.push(x,T,A)}this.setIndex(p),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},tr=class i extends de{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,p=new I,g=new Ut;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let f=r+m/n*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let f=0;f<n;f++){let b=f+m,y=b,x=b+n+1,T=b+n+2,A=b+1;a.push(y,x,A),a.push(x,T,A)}}this.setIndex(a),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Te=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,d=new I,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){let b=[],y=f/n,x=0;f===0&&o===0?x=.5/e:f===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let A=T/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+x,1-y),b.push(l++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){let y=h[f][b+1],x=h[f][b],T=h[f+1][b],A=h[f+1][b+1];(f!==0||o>0)&&p.push(y,x,A),(f!==n-1||c<Math.PI)&&p.push(x,T,A)}this.setIndex(p),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var er=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new I,u=new I,d=new I;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let v=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,b=(s+1)*p+g;o.push(v,m,b),o.push(m,f,b)}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Qr=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},to=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ld(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eo=class extends Di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tl,endingEnd:tl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case el:r=t,a=2*e-n;break;case nl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case el:o=t,c=2*n-e;break;case nl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,y=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let T=0;T!==a;++T)r[T]=f*o[h+T]+b*o[l+T]+y*o[c+T]+x*o[u+T];return r}},no=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},io=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vs:e=this.InterpolantFactoryMethodDiscrete;break;case Wr:e=this.InterpolantFactoryMethodLinear;break;case kr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Wr;case this.InterpolantFactoryMethodSmooth:return kr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ld(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Wr;var mi=class extends dn{constructor(t,e,n){super(t,e,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Vs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};so.prototype.ValueTypeName="color";var ro=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="number";var oo=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)tn.slerpFlat(r,0,o,l-a,o,l,c);return r}},nr=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends dn{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Vs;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};ao.prototype.ValueTypeName="vector";var lo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ch=new lo,co=class{constructor(t){this.manager=t!==void 0?t:Ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mn=class extends Zs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Oe=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ho=class extends Ee{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Al="\\[\\]\\.:\\/",Ud=new RegExp("["+Al+"]","g"),El="[^"+Al+"]",Fd="[^"+Al.replace("\\.","")+"]",Nd=/((?:WC+[\/:])*)/.source.replace("WC",El),zd=/(WCOD+)?/.source.replace("WCOD",Fd),Od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",El),Bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",El),kd=new RegExp("^"+Nd+zd+Od+Bd+"$"),Vd=["material","materials","bones","map"],ol=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ud,"")}static parseTrackName(t){let e=kd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=ol;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fv=new Float32Array(1);var Uc=new jt,ir=class{constructor(t,e,n=0,s=1/0){this.ray=new Ri(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Uc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uc),this}intersectObject(t,e=!0,n=[]){return al(t,this,n,e),n.sort(Fc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)al(t[s],this,n,e);return n.sort(Fc),n}};function Fc(i,t){return i.distance-t.distance}function al(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)al(r[o],t,e,!0)}}function Cl(i,t,e,n){let s=Gd(n);switch(e){case xl:return i*t;case Fi:return i*t/s.components*s.byteLength;case To:return i*t/s.components*s.byteLength;case _l:return i*t*2/s.components*s.byteLength;case Ao:return i*t*2/s.components*s.byteLength;case yl:return i*t*3/s.components*s.byteLength;case rn:return i*t*4/s.components*s.byteLength;case Eo:return i*t*4/s.components*s.byteLength;case ar:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:case Io:return Math.max(i,16)*Math.max(t,8)/4;case Co:case Po:return Math.max(i,8)*Math.max(t,8)/2;case Do:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jo:case $o:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ko:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ta:case ea:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gd(i){switch(i){case bn:case pl:return{byteLength:1,components:1};case _s:case ml:case vi:return{byteLength:2,components:1};case So:case wo:return{byteLength:2,components:4};case Nn:case bo:case fn:return{byteLength:4,components:1};case gl:case vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wd(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,of=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Af=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,If=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Of=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ep=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Pp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Up=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Kp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,tm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,om=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,am=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_m=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Sm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wt={alphahash_fragment:qd,alphahash_pars_fragment:Xd,alphamap_fragment:Yd,alphamap_pars_fragment:Zd,alphatest_fragment:Jd,alphatest_pars_fragment:$d,aomap_fragment:jd,aomap_pars_fragment:Kd,batching_pars_vertex:Qd,batching_vertex:tf,begin_vertex:ef,beginnormal_vertex:nf,bsdfs:sf,iridescence_fragment:rf,bumpmap_pars_fragment:of,clipping_planes_fragment:af,clipping_planes_pars_fragment:lf,clipping_planes_pars_vertex:cf,clipping_planes_vertex:hf,color_fragment:uf,color_pars_fragment:df,color_pars_vertex:ff,color_vertex:pf,common:mf,cube_uv_reflection_fragment:gf,defaultnormal_vertex:vf,displacementmap_pars_vertex:xf,displacementmap_vertex:yf,emissivemap_fragment:_f,emissivemap_pars_fragment:Mf,colorspace_fragment:bf,colorspace_pars_fragment:Sf,envmap_fragment:wf,envmap_common_pars_fragment:Tf,envmap_pars_fragment:Af,envmap_pars_vertex:Ef,envmap_physical_pars_fragment:Of,envmap_vertex:Cf,fog_vertex:Rf,fog_pars_vertex:Pf,fog_fragment:If,fog_pars_fragment:Df,gradientmap_pars_fragment:Lf,lightmap_pars_fragment:Uf,lights_lambert_fragment:Ff,lights_lambert_pars_fragment:Nf,lights_pars_begin:zf,lights_toon_fragment:Bf,lights_toon_pars_fragment:kf,lights_phong_fragment:Vf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Hf,lights_physical_pars_fragment:Wf,lights_fragment_begin:qf,lights_fragment_maps:Xf,lights_fragment_end:Yf,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:Jf,logdepthbuf_pars_vertex:$f,logdepthbuf_vertex:jf,map_fragment:Kf,map_pars_fragment:Qf,map_particle_fragment:tp,map_particle_pars_fragment:ep,metalnessmap_fragment:np,metalnessmap_pars_fragment:ip,morphinstance_vertex:sp,morphcolor_vertex:rp,morphnormal_vertex:op,morphtarget_pars_vertex:ap,morphtarget_vertex:lp,normal_fragment_begin:cp,normal_fragment_maps:hp,normal_pars_fragment:up,normal_pars_vertex:dp,normal_vertex:fp,normalmap_pars_fragment:pp,clearcoat_normal_fragment_begin:mp,clearcoat_normal_fragment_maps:gp,clearcoat_pars_fragment:vp,iridescence_pars_fragment:xp,opaque_fragment:yp,packing:_p,premultiplied_alpha_fragment:Mp,project_vertex:bp,dithering_fragment:Sp,dithering_pars_fragment:wp,roughnessmap_fragment:Tp,roughnessmap_pars_fragment:Ap,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:Cp,shadowmap_vertex:Rp,shadowmask_pars_fragment:Pp,skinbase_vertex:Ip,skinning_pars_vertex:Dp,skinning_vertex:Lp,skinnormal_vertex:Up,specularmap_fragment:Fp,specularmap_pars_fragment:Np,tonemapping_fragment:zp,tonemapping_pars_fragment:Op,transmission_fragment:Bp,transmission_pars_fragment:kp,uv_pars_fragment:Vp,uv_pars_vertex:Gp,uv_vertex:Hp,worldpos_vertex:Wp,background_vert:qp,background_frag:Xp,backgroundCube_vert:Yp,backgroundCube_frag:Zp,cube_vert:Jp,cube_frag:$p,depth_vert:jp,depth_frag:Kp,distanceRGBA_vert:Qp,distanceRGBA_frag:tm,equirect_vert:em,equirect_frag:nm,linedashed_vert:im,linedashed_frag:sm,meshbasic_vert:rm,meshbasic_frag:om,meshlambert_vert:am,meshlambert_frag:lm,meshmatcap_vert:cm,meshmatcap_frag:hm,meshnormal_vert:um,meshnormal_frag:dm,meshphong_vert:fm,meshphong_frag:pm,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:vm,meshtoon_frag:xm,points_vert:ym,points_frag:_m,shadow_vert:Mm,shadow_frag:bm,sprite_vert:Sm,sprite_frag:wm},lt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},zn={basic:{uniforms:Ye([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ye([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ye([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ye([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ye([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ye([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ye([lt.points,lt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ye([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ye([lt.common,lt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ye([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ye([lt.sprite,lt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ye([lt.common,lt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ye([lt.lights,lt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};zn.physical={uniforms:Ye([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var ia={r:0,b:0,g:0},zi=new nn,Tm=new jt;function Am(i,t,e,n,s,r,o){let a=new qt(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1,T=g(y);T===null?f(a,c):T&&T.isColor&&(f(T,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===rr)?(h===void 0&&(h=new Ne(new fi(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Ni(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zi.copy(x.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(zi)),h.material.toneMapped=Kt.getTransfer(T.colorSpace)!==ee,(u!==T||d!==T.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ne(new me(2,2),new $e({name:"BackgroundMaterial",uniforms:Ni(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(T.colorSpace)!==ee,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,x){y.getRGB(ia,Tl(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,x,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:v,addToRenderList:m,dispose:b}}function Em(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,N,V,P,D){let F=!1,R=u(P,V,N);r!==R&&(r=R,l(r.object)),F=p(S,P,V,D),F&&g(S,P,V,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(S,N,V,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,N,V){let P=V.wireframe===!0,D=n[S.id];D===void 0&&(D={},n[S.id]=D);let F=D[N.id];F===void 0&&(F={},D[N.id]=F);let R=F[P];return R===void 0&&(R=d(c()),F[P]=R),R}function d(S){let N=[],V=[],P=[];for(let D=0;D<e;D++)N[D]=0,V[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:P,object:S,attributes:{},index:null}}function p(S,N,V,P){let D=r.attributes,F=N.attributes,R=0,B=V.getAttributes();for(let z in B)if(B[z].location>=0){let $=D[z],nt=F[z];if(nt===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),$===void 0||$.attribute!==nt||nt&&$.data!==nt.data)return!0;R++}return r.attributesNum!==R||r.index!==P}function g(S,N,V,P){let D={},F=N.attributes,R=0,B=V.getAttributes();for(let z in B)if(B[z].location>=0){let $=F[z];$===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&($=S.instanceColor));let nt={};nt.attribute=$,$&&$.data&&(nt.data=$.data),D[z]=nt,R++}r.attributes=D,r.attributesNum=R,r.index=P}function v(){let S=r.newAttributes;for(let N=0,V=S.length;N<V;N++)S[N]=0}function m(S){f(S,0)}function f(S,N){let V=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;V[S]=1,P[S]===0&&(i.enableVertexAttribArray(S),P[S]=1),D[S]!==N&&(i.vertexAttribDivisor(S,N),D[S]=N)}function b(){let S=r.newAttributes,N=r.enabledAttributes;for(let V=0,P=N.length;V<P;V++)N[V]!==S[V]&&(i.disableVertexAttribArray(V),N[V]=0)}function y(S,N,V,P,D,F,R){R===!0?i.vertexAttribIPointer(S,N,V,D,F):i.vertexAttribPointer(S,N,V,P,D,F)}function x(S,N,V,P){v();let D=P.attributes,F=V.getAttributes(),R=N.defaultAttributeValues;for(let B in F){let z=F[B];if(z.location>=0){let X=D[B];if(X===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(X=S.instanceColor)),X!==void 0){let $=X.normalized,nt=X.itemSize,dt=t.get(X);if(dt===void 0)continue;let Tt=dt.buffer,Vt=dt.type,kt=dt.bytesPerElement,Z=Vt===i.INT||Vt===i.UNSIGNED_INT||X.gpuType===bo;if(X.isInterleavedBufferAttribute){let K=X.data,ft=K.stride,It=X.offset;if(K.isInstancedInterleavedBuffer){for(let _t=0;_t<z.locationSize;_t++)f(z.location+_t,K.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _t=0;_t<z.locationSize;_t++)m(z.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let _t=0;_t<z.locationSize;_t++)y(z.location+_t,nt/z.locationSize,Vt,$,ft*kt,(It+nt/z.locationSize*_t)*kt,Z)}else{if(X.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)f(z.location+K,X.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let K=0;K<z.locationSize;K++)m(z.location+K);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let K=0;K<z.locationSize;K++)y(z.location+K,nt/z.locationSize,Vt,$,nt*kt,nt/z.locationSize*K*kt,Z)}}else if(R!==void 0){let $=R[B];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(z.location,$);break;case 3:i.vertexAttrib3fv(z.location,$);break;case 4:i.vertexAttrib4fv(z.location,$);break;default:i.vertexAttrib1fv(z.location,$)}}}}b()}function T(){L();for(let S in n){let N=n[S];for(let V in N){let P=N[V];for(let D in P)h(P[D].object),delete P[D];delete N[V]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let N=n[S.id];for(let V in N){let P=N[V];for(let D in P)h(P[D].object),delete P[D];delete N[V]}delete n[S.id]}function C(S){for(let N in n){let V=n[N];if(V[S.id]===void 0)continue;let P=V[S.id];for(let D in P)h(P[D].object),delete P[D];delete V[S.id]}}function L(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Cm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==rn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let L=C===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==bn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==fn&&!L)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function Pm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Pn,a=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,y=b*4,x=f.clippingState||null;c.value=x,x=h(g,d,y,p);for(let T=0;T!==y;++T)x[T]=e[T];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let f=p+v*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,x=p;y!==v;++y,x+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Im(i){let t=new WeakMap;function e(o,a){return a===yo?o.mapping=Li:a===_o&&(o.mapping=Ui),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===yo||a===_o)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Zr(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ts=4,Rh=[.125,.215,.35,.446,.526,.582],ki=20,Rl=new Mn,Ph=new qt,Pl=null,Il=0,Dl=0,Ll=!1,Bi=(1+Math.sqrt(5))/2,ws=1/Bi,Ih=[new I(-Bi,ws,0),new I(Bi,ws,0),new I(-ws,0,Bi),new I(ws,0,Bi),new I(0,Bi,-ws),new I(0,Bi,ws),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Dm=new I,oa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Dm}=r;Pl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pl,Il,Dl),this._renderer.xr.enabled=Ll,t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Li||t.mapping===Ui?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Me,minFilter:Me,generateMipmaps:!1,type:vi,format:rn,colorSpace:Ci,depthBuffer:!1},s=Dh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lm(r)),this._blurMaterial=Um(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,Rl)}_sceneToCubeUV(t,e,n,s,r){let c=new Ee(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Ph),u.toneMapping=Kn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Dn({name:"PMREM.Background",side:be,depthWrite:!1,depthTest:!1}),m=new Ne(new fi,v),f=!1,b=t.background;b?b.isColor&&(v.color.copy(b),t.background=null,f=!0):(v.color.copy(Ph),f=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;sa(s,x*T,y>2?T:0,T,T),u.setRenderTarget(s),f&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Li||t.mapping===Ui;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;sa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Rl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ih[(s-r-1)%Ih.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ne(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ki-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);let f=[],b=0;for(let C=0;C<ki;++C){let L=C/v,_=Math.exp(-L*L/2);f.push(_),C===0?b+=_:C<m&&(b+=2*_)}for(let C=0;C<f.length;C++)f[C]=f[C]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let x=this._sizeLods[s],T=3*x*(s>y-Ts?s-y+Ts:0),A=4*(this._cubeSize-x);sa(e,T,A,3*x,2*x),c.setRenderTarget(e),c.render(u,Rl)}};function Lm(i){let t=[],e=[],n=[],s=i,r=i-Ts+1+Rh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ts?c=Rh[o-i+Ts-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,b=new Float32Array(v*g*p),y=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,L=A>2?0:-1,_=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];b.set(_,v*g*A),y.set(d,m*g*A);let S=[A,A,A,A,A,A];x.set(S,f*g*A)}let T=new de;T.setAttribute("position",new we(b,v)),T.setAttribute("uv",new we(y,m)),T.setAttribute("faceIndex",new we(x,f)),t.push(T),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dh(i,t,e){let n=new Ue(i,t,e);return n.texture.mapping=rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Um(i,t,e){let n=new Float32Array(ki),s=new I(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Lh(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Uh(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Hl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Fm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===yo||c===_o,h=c===Li||c===Ui;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new oa(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new oa(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Nm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zm(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let b=p.array;v=p.version;for(let y=0,x=b.length;y<x;y+=3){let T=b[y+0],A=b[y+1],C=b[y+2];d.push(T,A,A,C,C,T)}}else if(g!==void 0){let b=g.array;v=g.version;for(let y=0,x=b.length/3-1;y<x;y+=3){let T=y+0,A=y+1,C=y+2;d.push(T,A,A,C,C,T)}}else return;let m=new(wl(d)?Ys:Xs)(d,1);m.version=v;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Om(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*v[b];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function km(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*T*4*u),C=new qs(A,x,T,u);C.type=fn,C.needsUpdate=!0;let L=y*4;for(let S=0;S<u;S++){let N=m[S],V=f[S],P=b[S],D=x*T*4*S;for(let F=0;F<N.count;F++){let R=F*L;p===!0&&(s.fromBufferAttribute(N,F),A[D+R+0]=s.x,A[D+R+1]=s.y,A[D+R+2]=s.z,A[D+R+3]=0),g===!0&&(s.fromBufferAttribute(V,F),A[D+R+4]=s.x,A[D+R+5]=s.y,A[D+R+6]=s.z,A[D+R+7]=0),v===!0&&(s.fromBufferAttribute(P,F),A[D+R+8]=s.x,A[D+R+9]=s.y,A[D+R+10]=s.z,A[D+R+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new Ut(x,T)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Vm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Qh=new en,Fh=new Pi(1,1),tu=new qs,eu=new fs,nu=new Js,Nh=[],zh=[],Oh=new Float32Array(16),Bh=new Float32Array(9),kh=new Float32Array(4);function Es(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nh[s];if(r===void 0&&(r=new Float32Array(s),Nh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function la(i,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Xm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;kh.set(n),i.uniformMatrix2fv(this.addr,!1,kh),Re(e,n)}}function Ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Bh.set(n),i.uniformMatrix3fv(this.addr,!1,Bh),Re(e,n)}}function Zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Oh.set(n),i.uniformMatrix4fv(this.addr,!1,Oh),Re(e,n)}}function Jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fh.compareFunction=Ml,r=Fh):r=Qh,e.setTexture2D(t||r,s)}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||eu,s)}function rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nu,s)}function og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tu,s)}function ag(i){switch(i){case 5126:return Gm;case 35664:return Hm;case 35665:return Wm;case 35666:return qm;case 35674:return Xm;case 35675:return Ym;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return $m;case 35668:case 35672:return jm;case 35669:case 35673:return Km;case 5125:return Qm;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return og}}function lg(i,t){i.uniform1fv(this.addr,t)}function cg(i,t){let e=Es(t,this.size,2);i.uniform2fv(this.addr,e)}function hg(i,t){let e=Es(t,this.size,3);i.uniform3fv(this.addr,e)}function ug(i,t){let e=Es(t,this.size,4);i.uniform4fv(this.addr,e)}function dg(i,t){let e=Es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fg(i,t){let e=Es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pg(i,t){let e=Es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mg(i,t){i.uniform1iv(this.addr,t)}function gg(i,t){i.uniform2iv(this.addr,t)}function vg(i,t){i.uniform3iv(this.addr,t)}function xg(i,t){i.uniform4iv(this.addr,t)}function yg(i,t){i.uniform1uiv(this.addr,t)}function _g(i,t){i.uniform2uiv(this.addr,t)}function Mg(i,t){i.uniform3uiv(this.addr,t)}function bg(i,t){i.uniform4uiv(this.addr,t)}function Sg(i,t,e){let n=this.cache,s=t.length,r=la(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qh,r[o])}function wg(i,t,e){let n=this.cache,s=t.length,r=la(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||eu,r[o])}function Tg(i,t,e){let n=this.cache,s=t.length,r=la(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||nu,r[o])}function Ag(i,t,e){let n=this.cache,s=t.length,r=la(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tu,r[o])}function Eg(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return xg;case 5125:return yg;case 36294:return _g;case 36295:return Mg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}var Fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ag(e.type)}},Nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}},zl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ul=/(\w+)(\])?(\[|\.)?/g;function Vh(i,t){i.seq.push(t),i.map[t.id]=t}function Cg(i,t,e){let n=i.name,s=n.length;for(Ul.lastIndex=0;;){let r=Ul.exec(n),o=Ul.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Vh(e,l===void 0?new Fl(a,i,t):new Nl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new zl(a),Vh(e,u)),e=u}}}var As=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Cg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Gh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Rg=37297,Pg=0;function Ig(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Hh=new Ot;function Dg(i){Kt._getMatrix(Hh,Kt.workingColorSpace,i);let t=`mat3( ${Hh.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Gs:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ig(i.getShaderSource(t),a)}else return r}function Lg(i,t){let e=Dg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ug(i,t){let e;switch(t){case rh:e="Linear";break;case oh:e="Reinhard";break;case ah:e="Cineon";break;case lh:e="ACESFilmic";break;case hh:e="AgX";break;case uh:e="Neutral";break;case ch:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ra=new I;function Fg(){Kt.getLuminanceCoefficients(ra);let i=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function zg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Og(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ur(i){return i!==""}function qh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(i){return i.replace(Bg,Vg)}var kg=new Map;function Vg(i,t){let e=Wt[t];if(e===void 0){let n=kg.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ol(e)}var Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(i){return i.replace(Gg,Hg)}function Hg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Wg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Oc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function qg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case Ui:t="ENVMAP_TYPE_CUBE";break;case rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ui:t="ENVMAP_MODE_REFRACTION";break}return t}function Yg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dl:t="ENVMAP_BLENDING_MULTIPLY";break;case ih:t="ENVMAP_BLENDING_MIX";break;case sh:t="ENVMAP_BLENDING_ADD";break}return t}function Zg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Jg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Wg(e),l=qg(e),h=Xg(e),u=Yg(e),d=Zg(e),p=Ng(e),g=zg(r),v=s.createProgram(),m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),f.length>0&&(f+=`
`)):(m=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),f=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Lg("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),o=Ol(o),o=qh(o,e),o=Xh(o,e),a=Ol(a),a=qh(a,e),a=Xh(a,e),o=Yh(o),a=Yh(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=b+m+o,x=b+f+a,T=Gh(s,s.VERTEX_SHADER,y),A=Gh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(N){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(v)||"",P=s.getShaderInfoLog(T)||"",D=s.getShaderInfoLog(A)||"",F=V.trim(),R=P.trim(),B=D.trim(),z=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,A);else{let $=Wh(s,T,"vertex"),nt=Wh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+F+`
`+$+`
`+nt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(R===""||B==="")&&(X=!1);X&&(N.diagnostics={runnable:z,programLog:F,vertexShader:{log:R,prefix:m},fragmentShader:{log:B,prefix:f}})}s.deleteShader(T),s.deleteShader(A),L=new As(s,v),_=Og(s,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Rg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}var $g=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kl(t),e.set(t,n)),n}},kl=class{constructor(t){this.id=$g++,this.code=t,this.usedTimes=0}};function jg(i,t,e,n,s,r,o){let a=new ps,c=new Bl,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,N,V,P){let D=V.fog,F=P.geometry,R=_.isMeshStandardMaterial?V.environment:null,B=(_.isMeshStandardMaterial?e:t).get(_.envMap||R),z=B&&B.mapping===rr?B.image.height:null,X=g[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,nt=$!==void 0?$.length:0,dt=0;F.morphAttributes.position!==void 0&&(dt=1),F.morphAttributes.normal!==void 0&&(dt=2),F.morphAttributes.color!==void 0&&(dt=3);let Tt,Vt,kt,Z;if(X){let te=zn[X];Tt=te.vertexShader,Vt=te.fragmentShader}else Tt=_.vertexShader,Vt=_.fragmentShader,c.update(_),kt=c.getVertexShaderID(_),Z=c.getFragmentShaderID(_);let K=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),It=P.isInstancedMesh===!0,_t=P.isBatchedMesh===!0,Yt=!!_.map,Ie=!!_.matcap,U=!!B,$t=!!_.aoMap,Dt=!!_.lightMap,Ft=!!_.bumpMap,xt=!!_.normalMap,ue=!!_.displacementMap,yt=!!_.emissiveMap,Ht=!!_.metalnessMap,De=!!_.roughnessMap,_e=_.anisotropy>0,E=_.clearcoat>0,M=_.dispersion>0,H=_.iridescence>0,J=_.sheen>0,Q=_.transmission>0,Y=_e&&!!_.anisotropyMap,wt=E&&!!_.clearcoatMap,ot=E&&!!_.clearcoatNormalMap,Mt=E&&!!_.clearcoatRoughnessMap,bt=H&&!!_.iridescenceMap,st=H&&!!_.iridescenceThicknessMap,ut=J&&!!_.sheenColorMap,Lt=J&&!!_.sheenRoughnessMap,St=!!_.specularMap,ct=!!_.specularColorMap,Gt=!!_.specularIntensityMap,O=Q&&!!_.transmissionMap,rt=Q&&!!_.thicknessMap,at=!!_.gradientMap,mt=!!_.alphaMap,tt=_.alphaTest>0,j=!!_.alphaHash,vt=!!_.extensions,Bt=Kn;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let re={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:Tt,fragmentShader:Vt,defines:_.defines,customVertexShaderID:kt,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:_t,batchingColor:_t&&P._colorsTexture!==null,instancing:It,instancingColor:It&&P.instanceColor!==null,instancingMorph:It&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ci,alphaToCoverage:!!_.alphaToCoverage,map:Yt,matcap:Ie,envMap:U,envMapMode:U&&B.mapping,envMapCubeUVHeight:z,aoMap:$t,lightMap:Dt,bumpMap:Ft,normalMap:xt,displacementMap:d&&ue,emissiveMap:yt,normalMapObjectSpace:xt&&_.normalMapType===gh,normalMapTangentSpace:xt&&_.normalMapType===mh,metalnessMap:Ht,roughnessMap:De,anisotropy:_e,anisotropyMap:Y,clearcoat:E,clearcoatMap:wt,clearcoatNormalMap:ot,clearcoatRoughnessMap:Mt,dispersion:M,iridescence:H,iridescenceMap:bt,iridescenceThicknessMap:st,sheen:J,sheenColorMap:ut,sheenRoughnessMap:Lt,specularMap:St,specularColorMap:ct,specularIntensityMap:Gt,transmission:Q,transmissionMap:O,thicknessMap:rt,gradientMap:at,opaque:_.transparent===!1&&_.blending===Ai&&_.alphaToCoverage===!1,alphaMap:mt,alphaTest:tt,alphaHash:j,combine:_.combine,mapUv:Yt&&v(_.map.channel),aoMapUv:$t&&v(_.aoMap.channel),lightMapUv:Dt&&v(_.lightMap.channel),bumpMapUv:Ft&&v(_.bumpMap.channel),normalMapUv:xt&&v(_.normalMap.channel),displacementMapUv:ue&&v(_.displacementMap.channel),emissiveMapUv:yt&&v(_.emissiveMap.channel),metalnessMapUv:Ht&&v(_.metalnessMap.channel),roughnessMapUv:De&&v(_.roughnessMap.channel),anisotropyMapUv:Y&&v(_.anisotropyMap.channel),clearcoatMapUv:wt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:st&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&v(_.sheenRoughnessMap.channel),specularMapUv:St&&v(_.specularMap.channel),specularColorMapUv:ct&&v(_.specularColorMap.channel),specularIntensityMapUv:Gt&&v(_.specularIntensityMap.channel),transmissionMapUv:O&&v(_.transmissionMap.channel),thicknessMapUv:rt&&v(_.thicknessMap.channel),alphaMapUv:mt&&v(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(xt||_e),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Yt||mt),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:P.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:dt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Yt&&_.map.isVideoTexture===!0&&Kt.getTransfer(_.map.colorSpace)===ee,decodeVideoTextureEmissive:yt&&_.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(_.emissiveMap.colorSpace)===ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xe,flipSided:_.side===be,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:vt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&_.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function f(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)S.push(N),S.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(b(S,_),y(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function b(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function y(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){let S=g[_.type],N;if(S){let V=zn[S];N=Eh.clone(V.uniforms)}else N=_.uniforms;return N}function T(_,S){let N;for(let V=0,P=h.length;V<P;V++){let D=h[V];if(D.cacheKey===S){N=D,++N.usedTimes;break}}return N===void 0&&(N=new Jg(i,S,_,r),h.push(N)),N}function A(_){if(--_.usedTimes===0){let S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),_.destroy()}}function C(_){c.remove(_)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:L}}function Kg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Jh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $h(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,g,v,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function a(u,d,p,g,v,m){let f=o(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,v,m){let f=o(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||Qg),n.length>1&&n.sort(d||Jh),s.length>1&&s.sort(d||Jh)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function t0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $h,i.set(n,[o])):s>=r.length?(o=new $h,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function e0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new qt};break;case"SpotLight":e={position:new I,direction:new I,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function n0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var i0=0;function s0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function r0(i){let t=new e0,e=n0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new jt,o=new jt;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,b=0,y=0,x=0,T=0,A=0,C=0;l.sort(s0);for(let _=0,S=l.length;_<S;_++){let N=l[_],V=N.color,P=N.intensity,D=N.distance,F=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=V.r*P,u+=V.g*P,d+=V.b*P;else if(N.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(N.sh.coefficients[R],P);C++}else if(N.isDirectionalLight){let R=t.get(N);if(R.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,z=e.get(N);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=N.shadow.matrix,b++}n.directional[p]=R,p++}else if(N.isSpotLight){let R=t.get(N);R.position.setFromMatrixPosition(N.matrixWorld),R.color.copy(V).multiplyScalar(P),R.distance=D,R.coneCos=Math.cos(N.angle),R.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),R.decay=N.decay,n.spot[v]=R;let B=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,B.updateMatrices(N),N.castShadow&&A++),n.spotLightMatrix[v]=B.matrix,N.castShadow){let z=e.get(N);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=F,x++}v++}else if(N.isRectAreaLight){let R=t.get(N);R.color.copy(V).multiplyScalar(P),R.halfWidth.set(N.width*.5,0,0),R.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=R,m++}else if(N.isPointLight){let R=t.get(N);if(R.color.copy(N.color).multiplyScalar(N.intensity),R.distance=N.distance,R.decay=N.decay,N.castShadow){let B=N.shadow,z=e.get(N);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,z.shadowCameraNear=B.camera.near,z.shadowCameraFar=B.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=N.shadow.matrix,y++}n.point[g]=R,g++}else if(N.isHemisphereLight){let R=t.get(N);R.skyColor.copy(N.color).multiplyScalar(P),R.groundColor.copy(N.groundColor).multiplyScalar(P),n.hemi[f]=R,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==b||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=b,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=C,n.version=i0++)}function c(l,h){let u=0,d=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let f=0,b=l.length;f<b;f++){let y=l[f];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function jh(i){let t=new r0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function o0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new jh(i),t.set(s,[a])):r>=o.length?(a=new jh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var a0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function c0(i,t,e){let n=new $s,s=new Ut,r=new Ut,o=new ve,a=new Qr({depthPacking:ph}),c=new to,l={},h=e.maxTextureSize,u={[Yn]:be,[be]:Yn,[xe]:xe},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:a0,fragmentShader:l0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl;let f=this.type;this.render=function(A,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let _=i.getRenderTarget(),S=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),V=i.state;V.setBlending(jn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let P=f!==Un&&this.type===Un,D=f===Un&&this.type!==Un;for(let F=0,R=A.length;F<R;F++){let B=A[F],z=B.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let X=z.getFrameExtents();if(s.multiply(X),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,z.mapSize.y=r.y)),z.map===null||P===!0||D===!0){let nt=this.type!==Un?{minFilter:ke,magFilter:ke}:{};z.map!==null&&z.map.dispose(),z.map=new Ue(s.x,s.y,nt),z.map.texture.name=B.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let $=z.getViewportCount();for(let nt=0;nt<$;nt++){let dt=z.getViewport(nt);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),V.viewport(o),z.updateMatrices(B,nt),n=z.getFrustum(),x(C,L,z.camera,B,this.type)}z.isPointLightShadow!==!0&&this.type===Un&&b(z,L),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(_,S,N)};function b(A,C){let L=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ue(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,L,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,L,p,v,null)}function y(A,C,L,_){let S=null,N=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)S=N;else if(S=L.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let V=S.uuid,P=C.uuid,D=l[V];D===void 0&&(D={},l[V]=D);let F=D[P];F===void 0&&(F=S.clone(),D[P]=F,C.addEventListener("dispose",T)),S=F}if(S.visible=C.visible,S.wireframe=C.wireframe,_===Un?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let V=i.properties.get(S);V.light=L}return S}function x(A,C,L,_,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Un)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let P=t.update(A),D=A.material;if(Array.isArray(D)){let F=P.groups;for(let R=0,B=F.length;R<B;R++){let z=F[R],X=D[z.materialIndex];if(X&&X.visible){let $=y(A,X,_,S);A.onBeforeShadow(i,A,C,L,P,$,z),i.renderBufferDirect(L,null,P,$,A,z),A.onAfterShadow(i,A,C,L,P,$,z)}}}else if(D.visible){let F=y(A,D,_,S);A.onBeforeShadow(i,A,C,L,P,F,null),i.renderBufferDirect(L,null,P,F,A,null),A.onAfterShadow(i,A,C,L,P,F,null)}}let V=A.children;for(let P=0,D=V.length;P<D;P++)x(V[P],C,L,_,S)}function T(A){A.target.removeEventListener("dispose",T);for(let L in l){let _=l[L],S=A.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}var h0={[uo]:fo,[po]:vo,[mo]:xo,[Ei]:go,[fo]:uo,[vo]:po,[xo]:mo,[go]:Ei};function u0(i,t){function e(){let O=!1,rt=new ve,at=null,mt=new ve(0,0,0,0);return{setMask:function(tt){at!==tt&&!O&&(i.colorMask(tt,tt,tt,tt),at=tt)},setLocked:function(tt){O=tt},setClear:function(tt,j,vt,Bt,re){re===!0&&(tt*=Bt,j*=Bt,vt*=Bt),rt.set(tt,j,vt,Bt),mt.equals(rt)===!1&&(i.clearColor(tt,j,vt,Bt),mt.copy(rt))},reset:function(){O=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let O=!1,rt=!1,at=null,mt=null,tt=null;return{setReversed:function(j){if(rt!==j){let vt=t.get("EXT_clip_control");j?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),rt=j;let Bt=tt;tt=null,this.setClear(Bt)}},getReversed:function(){return rt},setTest:function(j){j?K(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(j){at!==j&&!O&&(i.depthMask(j),at=j)},setFunc:function(j){if(rt&&(j=h0[j]),mt!==j){switch(j){case uo:i.depthFunc(i.NEVER);break;case fo:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case Ei:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case vo:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=j}},setLocked:function(j){O=j},setClear:function(j){tt!==j&&(rt&&(j=1-j),i.clearDepth(j),tt=j)},reset:function(){O=!1,at=null,mt=null,tt=null,rt=!1}}}function s(){let O=!1,rt=null,at=null,mt=null,tt=null,j=null,vt=null,Bt=null,re=null;return{setTest:function(te){O||(te?K(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(te){rt!==te&&!O&&(i.stencilMask(te),rt=te)},setFunc:function(te,kn,Rn){(at!==te||mt!==kn||tt!==Rn)&&(i.stencilFunc(te,kn,Rn),at=te,mt=kn,tt=Rn)},setOp:function(te,kn,Rn){(j!==te||vt!==kn||Bt!==Rn)&&(i.stencilOp(te,kn,Rn),j=te,vt=kn,Bt=Rn)},setLocked:function(te){O=te},setClear:function(te){re!==te&&(i.clearStencil(te),re=te)},reset:function(){O=!1,rt=null,at=null,mt=null,tt=null,j=null,vt=null,Bt=null,re=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,b=null,y=null,x=null,T=null,A=null,C=new qt(0,0,0),L=0,_=!1,S=null,N=null,V=null,P=null,D=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,B=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),R=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),R=B>=2);let X=null,$={},nt=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),Tt=new ve().fromArray(nt),Vt=new ve().fromArray(dt);function kt(O,rt,at,mt){let tt=new Uint8Array(4),j=i.createTexture();i.bindTexture(O,j),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<at;vt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(rt+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return j}let Z={};Z[i.TEXTURE_2D]=kt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Ei),Ft(!1),xt(ll),K(i.CULL_FACE),$t(jn);function K(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ft(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function It(O,rt){return u[O]!==rt?(i.bindFramebuffer(O,rt),u[O]=rt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function _t(O,rt){let at=p,mt=!1;if(O){at=d.get(rt),at===void 0&&(at=[],d.set(rt,at));let tt=O.textures;if(at.length!==tt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let j=0,vt=tt.length;j<vt;j++)at[j]=i.COLOR_ATTACHMENT0+j;at.length=tt.length,mt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,mt=!0);mt&&i.drawBuffers(at)}function Yt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Ie={[di]:i.FUNC_ADD,[kc]:i.FUNC_SUBTRACT,[Vc]:i.FUNC_REVERSE_SUBTRACT};Ie[Gc]=i.MIN,Ie[Hc]=i.MAX;let U={[Wc]:i.ZERO,[qc]:i.ONE,[Xc]:i.SRC_COLOR,[Vr]:i.SRC_ALPHA,[Kc]:i.SRC_ALPHA_SATURATE,[$c]:i.DST_COLOR,[Zc]:i.DST_ALPHA,[Yc]:i.ONE_MINUS_SRC_COLOR,[Gr]:i.ONE_MINUS_SRC_ALPHA,[jc]:i.ONE_MINUS_DST_COLOR,[Jc]:i.ONE_MINUS_DST_ALPHA,[Qc]:i.CONSTANT_COLOR,[th]:i.ONE_MINUS_CONSTANT_COLOR,[eh]:i.CONSTANT_ALPHA,[nh]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(O,rt,at,mt,tt,j,vt,Bt,re,te){if(O===jn){v===!0&&(ft(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),O!==Bc){if(O!==m||te!==_){if((f!==di||x!==di)&&(i.blendEquation(i.FUNC_ADD),f=di,x=di),te)switch(O){case Ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sr:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,y=null,T=null,A=null,C.set(0,0,0),L=0,m=O,_=te}return}tt=tt||rt,j=j||at,vt=vt||mt,(rt!==f||tt!==x)&&(i.blendEquationSeparate(Ie[rt],Ie[tt]),f=rt,x=tt),(at!==b||mt!==y||j!==T||vt!==A)&&(i.blendFuncSeparate(U[at],U[mt],U[j],U[vt]),b=at,y=mt,T=j,A=vt),(Bt.equals(C)===!1||re!==L)&&(i.blendColor(Bt.r,Bt.g,Bt.b,re),C.copy(Bt),L=re),m=O,_=!1}function Dt(O,rt){O.side===xe?ft(i.CULL_FACE):K(i.CULL_FACE);let at=O.side===be;rt&&(at=!at),Ft(at),O.blending===Ai&&O.transparent===!1?$t(jn):$t(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let mt=O.stencilWrite;a.setTest(mt),mt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),yt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function xt(O){O!==Nc?(K(i.CULL_FACE),O!==N&&(O===ll?i.cullFace(i.BACK):O===zc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),N=O}function ue(O){O!==V&&(R&&i.lineWidth(O),V=O)}function yt(O,rt,at){O?(K(i.POLYGON_OFFSET_FILL),(P!==rt||D!==at)&&(i.polygonOffset(rt,at),P=rt,D=at)):ft(i.POLYGON_OFFSET_FILL)}function Ht(O){O?K(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function De(O){O===void 0&&(O=i.TEXTURE0+F-1),X!==O&&(i.activeTexture(O),X=O)}function _e(O,rt,at){at===void 0&&(X===null?at=i.TEXTURE0+F-1:at=X);let mt=$[at];mt===void 0&&(mt={type:void 0,texture:void 0},$[at]=mt),(mt.type!==O||mt.texture!==rt)&&(X!==at&&(i.activeTexture(at),X=at),i.bindTexture(O,rt||Z[O]),mt.type=O,mt.texture=rt)}function E(){let O=$[X];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(O){Tt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Tt.copy(O))}function Lt(O){Vt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Vt.copy(O))}function St(O,rt){let at=l.get(rt);at===void 0&&(at=new WeakMap,l.set(rt,at));let mt=at.get(O);mt===void 0&&(mt=i.getUniformBlockIndex(rt,O.name),at.set(O,mt))}function ct(O,rt){let mt=l.get(rt).get(O);c.get(rt)!==mt&&(i.uniformBlockBinding(rt,mt,O.__bindingPointIndex),c.set(rt,mt))}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,$={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,b=null,y=null,x=null,T=null,A=null,C=new qt(0,0,0),L=0,_=!1,S=null,N=null,V=null,P=null,D=null,Tt.set(0,0,i.canvas.width,i.canvas.height),Vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ft,bindFramebuffer:It,drawBuffers:_t,useProgram:Yt,setBlending:$t,setMaterial:Dt,setFlipSided:Ft,setCullFace:xt,setLineWidth:ue,setPolygonOffset:yt,setScissorTest:Ht,activeTexture:De,bindTexture:_e,unbindTexture:E,compressedTexImage2D:M,compressedTexImage3D:H,texImage2D:bt,texImage3D:st,updateUBOMapping:St,uniformBlockBinding:ct,texStorage2D:ot,texStorage3D:Mt,texSubImage2D:J,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:wt,scissor:ut,viewport:Lt,reset:Gt}}function d0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ut,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return p?new OffscreenCanvas(E,M):Ws("canvas")}function v(E,M,H){let J=1,Q=_e(E);if((Q.width>H||Q.height>H)&&(J=H/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Y=Math.floor(J*Q.width),wt=Math.floor(J*Q.height);u===void 0&&(u=g(Y,wt));let ot=M?g(Y,wt):u;return ot.width=Y,ot.height=wt,ot.getContext("2d").drawImage(E,0,0,Y,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+wt+")."),ot}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,M,H,J,Q=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=M;if(M===i.RED&&(H===i.FLOAT&&(Y=i.R32F),H===i.HALF_FLOAT&&(Y=i.R16F),H===i.UNSIGNED_BYTE&&(Y=i.R8)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.R8UI),H===i.UNSIGNED_SHORT&&(Y=i.R16UI),H===i.UNSIGNED_INT&&(Y=i.R32UI),H===i.BYTE&&(Y=i.R8I),H===i.SHORT&&(Y=i.R16I),H===i.INT&&(Y=i.R32I)),M===i.RG&&(H===i.FLOAT&&(Y=i.RG32F),H===i.HALF_FLOAT&&(Y=i.RG16F),H===i.UNSIGNED_BYTE&&(Y=i.RG8)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RG8UI),H===i.UNSIGNED_SHORT&&(Y=i.RG16UI),H===i.UNSIGNED_INT&&(Y=i.RG32UI),H===i.BYTE&&(Y=i.RG8I),H===i.SHORT&&(Y=i.RG16I),H===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),H===i.UNSIGNED_INT&&(Y=i.RGB32UI),H===i.BYTE&&(Y=i.RGB8I),H===i.SHORT&&(Y=i.RGB16I),H===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),H===i.UNSIGNED_INT&&(Y=i.RGBA32UI),H===i.BYTE&&(Y=i.RGBA8I),H===i.SHORT&&(Y=i.RGBA16I),H===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){let wt=Q?Gs:Kt.getTransfer(J);H===i.FLOAT&&(Y=i.RGBA32F),H===i.HALF_FLOAT&&(Y=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Y=wt===ee?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(E,M){let H;return E?M===null||M===Nn||M===Ms?H=i.DEPTH24_STENCIL8:M===fn?H=i.DEPTH32F_STENCIL8:M===_s&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Nn||M===Ms?H=i.DEPTH_COMPONENT24:M===fn?H=i.DEPTH_COMPONENT32F:M===_s&&(H=i.DEPTH_COMPONENT16),H}function T(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==ke&&E.minFilter!==Me?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function A(E){let M=E.target;M.removeEventListener("dispose",A),L(M),M.isVideoTexture&&h.delete(M)}function C(E){let M=E.target;M.removeEventListener("dispose",C),S(M)}function L(E){let M=n.get(E);if(M.__webglInit===void 0)return;let H=E.source,J=d.get(H);if(J){let Q=J[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&_(E),Object.keys(J).length===0&&d.delete(H)}n.remove(E)}function _(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let H=E.source,J=d.get(H);delete J[M.__cacheKey],o.memory.textures--}function S(E){let M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let Q=0;Q<M.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=E.textures;for(let J=0,Q=H.length;J<Q;J++){let Y=n.get(H[J]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(H[J])}n.remove(E)}let N=0;function V(){N=0}function P(){let E=N;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),N+=1,E}function D(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function F(E,M){let H=n.get(E);if(E.isVideoTexture&&Ht(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,E,M);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function R(E,M){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Z(H,E,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function B(E,M){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Z(H,E,M);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function z(E,M){let H=n.get(E);if(E.version>0&&H.__version!==E.version){K(H,E,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}let X={[Zn]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Hr]:i.MIRRORED_REPEAT},$={[ke]:i.NEAREST,[dh]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[Me]:i.LINEAR,[Mo]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},nt={[vh]:i.NEVER,[Sh]:i.ALWAYS,[xh]:i.LESS,[Ml]:i.LEQUAL,[yh]:i.EQUAL,[bh]:i.GEQUAL,[_h]:i.GREATER,[Mh]:i.NOTEQUAL};function dt(E,M){if(M.type===fn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Me||M.magFilter===Mo||M.magFilter===or||M.magFilter===Fn||M.minFilter===Me||M.minFilter===Mo||M.minFilter===or||M.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,X[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,X[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,X[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,$[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,$[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,nt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ke||M.minFilter!==or&&M.minFilter!==Fn||M.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Tt(E,M){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",A));let J=M.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let Y=D(M);if(Y!==E.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[Y].usedTimes++;let wt=Q[E.__cacheKey];wt!==void 0&&(Q[E.__cacheKey].usedTimes--,wt.usedTimes===0&&_(M)),E.__cacheKey=Y,E.__webglTexture=Q[Y].texture}return H}function Vt(E,M,H){return Math.floor(Math.floor(E/H)/M)}function kt(E,M,H,J){let Y=E.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,J,M.data);else{Y.sort((st,ut)=>st.start-ut.start);let wt=0;for(let st=1;st<Y.length;st++){let ut=Y[wt],Lt=Y[st],St=ut.start+ut.count,ct=Vt(Lt.start,M.width,4),Gt=Vt(ut.start,M.width,4);Lt.start<=St+1&&ct===Gt&&Vt(Lt.start+Lt.count-1,M.width,4)===ct?ut.count=Math.max(ut.count,Lt.start+Lt.count-ut.start):(++wt,Y[wt]=Lt)}Y.length=wt+1;let ot=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let st=0,ut=Y.length;st<ut;st++){let Lt=Y[st],St=Math.floor(Lt.start/4),ct=Math.ceil(Lt.count/4),Gt=St%M.width,O=Math.floor(St/M.width),rt=ct,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Gt,O,rt,at,H,J,M.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function Z(E,M,H){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);let Q=Tt(E,M),Y=M.source;e.bindTexture(J,E.__webglTexture,i.TEXTURE0+H);let wt=n.get(Y);if(Y.version!==wt.__version||Q===!0){e.activeTexture(i.TEXTURE0+H);let ot=Kt.getPrimaries(Kt.workingColorSpace),Mt=M.colorSpace===Qn?null:Kt.getPrimaries(M.colorSpace),bt=M.colorSpace===Qn||ot===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let st=v(M.image,!1,s.maxTextureSize);st=De(M,st);let ut=r.convert(M.format,M.colorSpace),Lt=r.convert(M.type),St=y(M.internalFormat,ut,Lt,M.colorSpace,M.isVideoTexture);dt(J,M);let ct,Gt=M.mipmaps,O=M.isVideoTexture!==!0,rt=wt.__version===void 0||Q===!0,at=Y.dataReady,mt=T(M,st);if(M.isDepthTexture)St=x(M.format===bs,M.type),rt&&(O?e.texStorage2D(i.TEXTURE_2D,1,St,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,St,st.width,st.height,0,ut,Lt,null));else if(M.isDataTexture)if(Gt.length>0){O&&rt&&e.texStorage2D(i.TEXTURE_2D,mt,St,Gt[0].width,Gt[0].height);for(let tt=0,j=Gt.length;tt<j;tt++)ct=Gt[tt],O?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,Lt,ct.data):e.texImage2D(i.TEXTURE_2D,tt,St,ct.width,ct.height,0,ut,Lt,ct.data);M.generateMipmaps=!1}else O?(rt&&e.texStorage2D(i.TEXTURE_2D,mt,St,st.width,st.height),at&&kt(M,st,ut,Lt)):e.texImage2D(i.TEXTURE_2D,0,St,st.width,st.height,0,ut,Lt,st.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,St,Gt[0].width,Gt[0].height,st.depth);for(let tt=0,j=Gt.length;tt<j;tt++)if(ct=Gt[tt],M.format!==rn)if(ut!==null)if(O){if(at)if(M.layerUpdates.size>0){let vt=Cl(ct.width,ct.height,M.format,M.type);for(let Bt of M.layerUpdates){let re=ct.data.subarray(Bt*vt/ct.data.BYTES_PER_ELEMENT,(Bt+1)*vt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Bt,ct.width,ct.height,1,ut,re)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,st.depth,ut,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,St,ct.width,ct.height,st.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,st.depth,ut,Lt,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,St,ct.width,ct.height,st.depth,0,ut,Lt,ct.data)}else{O&&rt&&e.texStorage2D(i.TEXTURE_2D,mt,St,Gt[0].width,Gt[0].height);for(let tt=0,j=Gt.length;tt<j;tt++)ct=Gt[tt],M.format!==rn?ut!==null?O?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,St,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,Lt,ct.data):e.texImage2D(i.TEXTURE_2D,tt,St,ct.width,ct.height,0,ut,Lt,ct.data)}else if(M.isDataArrayTexture)if(O){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,St,st.width,st.height,st.depth),at)if(M.layerUpdates.size>0){let tt=Cl(st.width,st.height,M.format,M.type);for(let j of M.layerUpdates){let vt=st.data.subarray(j*tt/st.data.BYTES_PER_ELEMENT,(j+1)*tt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,st.width,st.height,1,ut,Lt,vt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,ut,Lt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,st.width,st.height,st.depth,0,ut,Lt,st.data);else if(M.isData3DTexture)O?(rt&&e.texStorage3D(i.TEXTURE_3D,mt,St,st.width,st.height,st.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,ut,Lt,st.data)):e.texImage3D(i.TEXTURE_3D,0,St,st.width,st.height,st.depth,0,ut,Lt,st.data);else if(M.isFramebufferTexture){if(rt)if(O)e.texStorage2D(i.TEXTURE_2D,mt,St,st.width,st.height);else{let tt=st.width,j=st.height;for(let vt=0;vt<mt;vt++)e.texImage2D(i.TEXTURE_2D,vt,St,tt,j,0,ut,Lt,null),tt>>=1,j>>=1}}else if(Gt.length>0){if(O&&rt){let tt=_e(Gt[0]);e.texStorage2D(i.TEXTURE_2D,mt,St,tt.width,tt.height)}for(let tt=0,j=Gt.length;tt<j;tt++)ct=Gt[tt],O?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ut,Lt,ct):e.texImage2D(i.TEXTURE_2D,tt,St,ut,Lt,ct);M.generateMipmaps=!1}else if(O){if(rt){let tt=_e(st);e.texStorage2D(i.TEXTURE_2D,mt,St,tt.width,tt.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Lt,st)}else e.texImage2D(i.TEXTURE_2D,0,St,ut,Lt,st);m(M)&&f(J),wt.__version=Y.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function K(E,M,H){if(M.image.length!==6)return;let J=Tt(E,M),Q=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+H);let Y=n.get(Q);if(Q.version!==Y.__version||J===!0){e.activeTexture(i.TEXTURE0+H);let wt=Kt.getPrimaries(Kt.workingColorSpace),ot=M.colorSpace===Qn?null:Kt.getPrimaries(M.colorSpace),Mt=M.colorSpace===Qn||wt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let bt=M.isCompressedTexture||M.image[0].isCompressedTexture,st=M.image[0]&&M.image[0].isDataTexture,ut=[];for(let j=0;j<6;j++)!bt&&!st?ut[j]=v(M.image[j],!0,s.maxCubemapSize):ut[j]=st?M.image[j].image:M.image[j],ut[j]=De(M,ut[j]);let Lt=ut[0],St=r.convert(M.format,M.colorSpace),ct=r.convert(M.type),Gt=y(M.internalFormat,St,ct,M.colorSpace),O=M.isVideoTexture!==!0,rt=Y.__version===void 0||J===!0,at=Q.dataReady,mt=T(M,Lt);dt(i.TEXTURE_CUBE_MAP,M);let tt;if(bt){O&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Gt,Lt.width,Lt.height);for(let j=0;j<6;j++){tt=ut[j].mipmaps;for(let vt=0;vt<tt.length;vt++){let Bt=tt[vt];M.format!==rn?St!==null?O?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,Bt.width,Bt.height,St,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,Gt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,Bt.width,Bt.height,St,ct,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,Gt,Bt.width,Bt.height,0,St,ct,Bt.data)}}}else{if(tt=M.mipmaps,O&&rt){tt.length>0&&mt++;let j=_e(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Gt,j.width,j.height)}for(let j=0;j<6;j++)if(st){O?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ut[j].width,ut[j].height,St,ct,ut[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,ut[j].width,ut[j].height,0,St,ct,ut[j].data);for(let vt=0;vt<tt.length;vt++){let re=tt[vt].image[j].image;O?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,re.width,re.height,St,ct,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,Gt,re.width,re.height,0,St,ct,re.data)}}else{O?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,St,ct,ut[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,St,ct,ut[j]);for(let vt=0;vt<tt.length;vt++){let Bt=tt[vt];O?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,St,ct,Bt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,Gt,St,ct,Bt.image[j])}}}m(M)&&f(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function ft(E,M,H,J,Q,Y){let wt=r.convert(H.format,H.colorSpace),ot=r.convert(H.type),Mt=y(H.internalFormat,wt,ot,H.colorSpace),bt=n.get(M),st=n.get(H);if(st.__renderTarget=M,!bt.__hasExternalTextures){let ut=Math.max(1,M.width>>Y),Lt=Math.max(1,M.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,Mt,ut,Lt,M.depth,0,wt,ot,null):e.texImage2D(Q,Y,Mt,ut,Lt,0,wt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),yt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,st.__webglTexture,0,ue(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,st.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(E,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let J=M.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Y=x(M.stencilBuffer,Q),wt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=ue(M);yt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Y,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Y,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Y,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,E)}else{let J=M.textures;for(let Q=0;Q<J.length;Q++){let Y=J[Q],wt=r.convert(Y.format,Y.colorSpace),ot=r.convert(Y.type),Mt=y(Y.internalFormat,wt,ot,Y.colorSpace),bt=ue(M);H&&yt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Mt,M.width,M.height):yt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,Mt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),F(M.depthTexture,0);let Q=J.__webglTexture,Y=ue(M);if(M.depthTexture.format===cs)yt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(M.depthTexture.format===bs)yt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Yt(E){let M=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=J}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let J=E.texture.mipmaps;J&&J.length>0?_t(M.__webglFramebuffer[0],E):_t(M.__webglFramebuffer,E)}else if(H){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=i.createRenderbuffer(),It(M.__webglDepthbuffer[J],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else{let J=E.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),It(M.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(E,M,H){let J=n.get(E);M!==void 0&&ft(J.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Yt(E)}function U(E){let M=E.texture,H=n.get(E),J=n.get(M);E.addEventListener("dispose",C);let Q=E.textures,Y=E.isWebGLCubeRenderTarget===!0,wt=Q.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,o.memory.textures++),Y){H.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[ot]=[];for(let Mt=0;Mt<M.mipmaps.length;Mt++)H.__webglFramebuffer[ot][Mt]=i.createFramebuffer()}else H.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let ot=0;ot<M.mipmaps.length;ot++)H.__webglFramebuffer[ot]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ot=0,Mt=Q.length;ot<Mt;ot++){let bt=n.get(Q[ot]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&yt(E)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){let Mt=Q[ot];H.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ot]);let bt=r.convert(Mt.format,Mt.colorSpace),st=r.convert(Mt.type),ut=y(Mt.internalFormat,bt,st,Mt.colorSpace,E.isXRRenderTarget===!0),Lt=ue(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,ut,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,H.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),It(H.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),dt(i.TEXTURE_CUBE_MAP,M);for(let ot=0;ot<6;ot++)if(M.mipmaps&&M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)ft(H.__webglFramebuffer[ot][Mt],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Mt);else ft(H.__webglFramebuffer[ot],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(M)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ot=0,Mt=Q.length;ot<Mt;ot++){let bt=Q[ot],st=n.get(bt),ut=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ut=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,st.__webglTexture),dt(ut,bt),ft(H.__webglFramebuffer,E,bt,i.COLOR_ATTACHMENT0+ot,ut,0),m(bt)&&f(ut)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ot=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,J.__webglTexture),dt(ot,M),M.mipmaps&&M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)ft(H.__webglFramebuffer[Mt],E,M,i.COLOR_ATTACHMENT0,ot,Mt);else ft(H.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,ot,0);m(M)&&f(ot),e.unbindTexture()}E.depthBuffer&&Yt(E)}function $t(E){let M=E.textures;for(let H=0,J=M.length;H<J;H++){let Q=M[H];if(m(Q)){let Y=b(E),wt=n.get(Q).__webglTexture;e.bindTexture(Y,wt),f(Y),e.unbindTexture()}}}let Dt=[],Ft=[];function xt(E){if(E.samples>0){if(yt(E)===!1){let M=E.textures,H=E.width,J=E.height,Q=i.COLOR_BUFFER_BIT,Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(E),ot=M.length>1;if(ot)for(let bt=0;bt<M.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let Mt=E.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<M.length;bt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let st=n.get(M[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,Q,i.NEAREST),c===!0&&(Dt.length=0,Ft.length=0,Dt.push(i.COLOR_ATTACHMENT0+bt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Dt.push(Y),Ft.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ft)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let bt=0;bt<M.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let st=n.get(M[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ue(E){return Math.min(s.maxSamples,E.samples)}function yt(E){let M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ht(E){let M=o.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function De(E,M){let H=E.colorSpace,J=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==Ci&&H!==Qn&&(Kt.getTransfer(H)===ee?(J!==rn||Q!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function _e(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=V,this.setTexture2D=F,this.setTexture2DArray=R,this.setTexture3D=B,this.setTextureCube=z,this.rebindTextures=Ie,this.setupRenderTarget=U,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=yt}function f0(i,t){function e(n,s=Qn){let r,o=Kt.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===So)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pl)return i.BYTE;if(n===ml)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===bo)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===vi)return i.HALF_FLOAT;if(n===xl)return i.ALPHA;if(n===yl)return i.RGB;if(n===rn)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===Fi)return i.RED;if(n===To)return i.RED_INTEGER;if(n===_l)return i.RG;if(n===Ao)return i.RG_INTEGER;if(n===Eo)return i.RGBA_INTEGER;if(n===ar||n===lr||n===cr||n===hr)if(o===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Ro||n===Po||n===Io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Do||n===Lo||n===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Do||n===Lo)return o===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fo||n===No||n===zo||n===Oo||n===Bo||n===ko||n===Vo||n===Go||n===Ho||n===Wo||n===qo||n===Xo||n===Yo||n===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===No)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Go)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ho)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===$o||n===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jo)return o===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ko||n===Qo||n===ta||n===ea)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var p0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ks(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:p0,fragmentShader:m0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Vl,f={},b=e.getContextAttributes(),y=null,x=null,T=[],A=[],C=new Ut,L=null,_=new Ee;_.viewport=new ve;let S=new Ee;S.viewport=new ve;let N=[_,S],V=new ho,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=T[Z];return K===void 0&&(K=new ms,T[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=T[Z];return K===void 0&&(K=new ms,T[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=T[Z];return K===void 0&&(K=new ms,T[Z]=K),K.getHandSpace()};function F(Z){let K=A.indexOf(Z.inputSource);if(K===-1)return;let ft=T[K];ft!==void 0&&(ft.update(Z.inputSource,Z.frame,l||o),ft.dispatchEvent({type:Z.type,data:Z.inputSource}))}function R(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",B);for(let Z=0;Z<T.length;Z++){let K=A[Z];K!==null&&(A[Z]=null,T[Z].disconnect(K))}P=null,D=null,m.reset();for(let Z in f)delete f[Z];t.setRenderTarget(y),p=null,d=null,u=null,s=null,x=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",R),s.addEventListener("inputsourceschange",B),b.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,It=null,_t=null;b.depth&&(_t=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=b.stencil?bs:cs,It=b.stencil?Ms:Nn);let Yt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ue(d.textureWidth,d.textureHeight,{format:rn,type:bn,depthTexture:new Pi(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Ue(p.framebufferWidth,p.framebufferHeight,{format:rn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(Z){for(let K=0;K<Z.removed.length;K++){let ft=Z.removed[K],It=A.indexOf(ft);It>=0&&(A[It]=null,T[It].disconnect(ft))}for(let K=0;K<Z.added.length;K++){let ft=Z.added[K],It=A.indexOf(ft);if(It===-1){for(let Yt=0;Yt<T.length;Yt++)if(Yt>=A.length){A.push(ft),It=Yt;break}else if(A[Yt]===null){A[Yt]=ft,It=Yt;break}if(It===-1)break}let _t=T[It];_t&&_t.connect(ft)}}let z=new I,X=new I;function $(Z,K,ft){z.setFromMatrixPosition(K.matrixWorld),X.setFromMatrixPosition(ft.matrixWorld);let It=z.distanceTo(X),_t=K.projectionMatrix.elements,Yt=ft.projectionMatrix.elements,Ie=_t[14]/(_t[10]-1),U=_t[14]/(_t[10]+1),$t=(_t[9]+1)/_t[5],Dt=(_t[9]-1)/_t[5],Ft=(_t[8]-1)/_t[0],xt=(Yt[8]+1)/Yt[0],ue=Ie*Ft,yt=Ie*xt,Ht=It/(-Ft+xt),De=Ht*-Ft;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(De),Z.translateZ(Ht),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),_t[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let _e=Ie+Ht,E=U+Ht,M=ue-De,H=yt+(It-De),J=$t*U/E*_e,Q=Dt*U/E*_e;Z.projectionMatrix.makePerspective(M,H,J,Q,_e,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function nt(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let K=Z.near,ft=Z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),V.near=S.near=_.near=K,V.far=S.far=_.far=ft,(P!==V.near||D!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,D=V.far),V.layers.mask=Z.layers.mask|6,_.layers.mask=V.layers.mask&3,S.layers.mask=V.layers.mask&5;let It=Z.parent,_t=V.cameras;nt(V,It);for(let Yt=0;Yt<_t.length;Yt++)nt(_t[Yt],It);_t.length===2?$(V,_,S):V.projectionMatrix.copy(_.projectionMatrix),dt(Z,V,It)};function dt(Z,K,ft){ft===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(ft.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=hs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Z){return f[Z]};let Tt=null;function Vt(Z,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let It=!1;ft.length!==V.cameras.length&&(V.cameras.length=0,It=!0);for(let U=0;U<ft.length;U++){let $t=ft[U],Dt=null;if(p!==null)Dt=p.getViewport($t);else{let xt=u.getViewSubImage(d,$t);Dt=xt.viewport,U===0&&(t.setRenderTargetTextures(x,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(x))}let Ft=N[U];Ft===void 0&&(Ft=new Ee,Ft.layers.enable(U),Ft.viewport=new ve,N[U]=Ft),Ft.matrix.fromArray($t.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray($t.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),U===0&&(V.matrix.copy(Ft.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),It===!0&&V.cameras.push(Ft)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let U=u.getDepthInformation(ft[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(_t&&_t.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<ft.length;U++){let $t=ft[U].camera;if($t){let Dt=f[$t];Dt||(Dt=new Ks,f[$t]=Dt);let Ft=u.getCameraImage($t);Dt.sourceTexture=Ft}}}}for(let ft=0;ft<T.length;ft++){let It=A[ft],_t=T[ft];It!==null&&_t!==void 0&&_t.update(It,K,l||o)}Tt&&Tt(Z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let kt=new Kh;kt.setAnimationLoop(Vt),this.setAnimationLoop=function(Z){Tt=Z},this.dispose=function(){}}},Oi=new nn,g0=new jt;function v0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Tl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,b,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===be&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===be&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=t.get(f),y=b.envMap,x=b.envMapRotation;y&&(m.envMap.value=y,Oi.copy(x),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4(g0.makeRotationFromEuler(Oi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,b,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===be&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let x=y.program;n.uniformBlockBinding(b,x)}function l(b,y){let x=s[b.id];x===void 0&&(g(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(b,T);let A=t.render.frame;r[b.id]!==A&&(d(b),r[b.id]=A)}function h(b){let y=u();b.__bindingPointIndex=y;let x=i.createBuffer(),T=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let y=s[b.id],x=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,C=x.length;A<C;A++){let L=Array.isArray(x[A])?x[A]:[x[A]];for(let _=0,S=L.length;_<S;_++){let N=L[_];if(p(N,A,_,T)===!0){let V=N.__offset,P=Array.isArray(N.value)?N.value:[N.value],D=0;for(let F=0;F<P.length;F++){let R=P[F],B=v(R);typeof R=="number"||typeof R=="boolean"?(N.__data[0]=R,i.bufferSubData(i.UNIFORM_BUFFER,V+D,N.__data)):R.isMatrix3?(N.__data[0]=R.elements[0],N.__data[1]=R.elements[1],N.__data[2]=R.elements[2],N.__data[3]=0,N.__data[4]=R.elements[3],N.__data[5]=R.elements[4],N.__data[6]=R.elements[5],N.__data[7]=0,N.__data[8]=R.elements[6],N.__data[9]=R.elements[7],N.__data[10]=R.elements[8],N.__data[11]=0):(R.toArray(N.__data,D),D+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,y,x,T){let A=b.value,C=y+"_"+x;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{let L=T[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return T[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(b){let y=b.uniforms,x=0,T=16;for(let C=0,L=y.length;C<L;C++){let _=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,N=_.length;S<N;S++){let V=_[S],P=Array.isArray(V.value)?V.value:[V.value];for(let D=0,F=P.length;D<F;D++){let R=P[D],B=v(R),z=x%T,X=z%B.boundary,$=z+X;x+=X,$!==0&&T-$<B.storage&&(x+=T-$),V.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=B.storage}}}let A=x%T;return A>0&&(x+=T-A),b.__size=x,b.__cache={},this}function v(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){let y=b.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var aa=class{constructor(t={}){let{canvas:e=wh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=un;let A=0,C=0,L=null,_=-1,S=null,N=new ve,V=new ve,P=null,D=new qt(0),F=0,R=e.width,B=e.height,z=1,X=null,$=null,nt=new ve(0,0,R,B),dt=new ve(0,0,R,B),Tt=!1,Vt=new $s,kt=!1,Z=!1,K=new jt,ft=new I,It=new ve,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function Ie(){return L===null?z:1}let U=n;function $t(w,k){return e.getContext(w,k)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),U===null){let k="webgl2";if(U=$t(k,w),U===null)throw $t(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Dt,Ft,xt,ue,yt,Ht,De,_e,E,M,H,J,Q,Y,wt,ot,Mt,bt,st,ut,Lt,St,ct,Gt;function O(){Dt=new Nm(U),Dt.init(),St=new f0(U,Dt),Ft=new Rm(U,Dt,t,St),xt=new u0(U,Dt),Ft.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),ue=new Bm(U),yt=new Kg,Ht=new d0(U,Dt,xt,yt,Ft,St,ue),De=new Im(x),_e=new Fm(x),E=new Wd(U),ct=new Em(U,E),M=new zm(U,E,ue,ct),H=new Vm(U,M,E,ue),st=new km(U,Ft,Ht),ot=new Pm(yt),J=new jg(x,De,_e,Dt,Ft,ct,ot),Q=new v0(x,yt),Y=new t0,wt=new o0(Dt),bt=new Am(x,De,_e,xt,H,p,c),Mt=new c0(x,H,Ft),Gt=new x0(U,ue,Ft,xt),ut=new Cm(U,Dt,ue),Lt=new Om(U,Dt,ue),ue.programs=J.programs,x.capabilities=Ft,x.extensions=Dt,x.properties=yt,x.renderLists=Y,x.shadowMap=Mt,x.state=xt,x.info=ue}O();let rt=new Gl(x,U);this.xr=rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=Dt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Dt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(R,B,!1))},this.getSize=function(w){return w.set(R,B)},this.setSize=function(w,k,W=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=w,B=k,e.width=Math.floor(w*z),e.height=Math.floor(k*z),W===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(R*z,B*z).floor()},this.setDrawingBufferSize=function(w,k,W){R=w,B=k,z=W,e.width=Math.floor(w*W),e.height=Math.floor(k*W),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(N)},this.getViewport=function(w){return w.copy(nt)},this.setViewport=function(w,k,W,q){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,k,W,q),xt.viewport(N.copy(nt).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(dt)},this.setScissor=function(w,k,W,q){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,k,W,q),xt.scissor(V.copy(dt).multiplyScalar(z).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(w){xt.setScissorTest(Tt=w)},this.setOpaqueSort=function(w){X=w},this.setTransparentSort=function(w){$=w},this.getClearColor=function(w){return w.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,W=!0){let q=0;if(w){let G=!1;if(L!==null){let it=L.texture.format;G=it===Eo||it===Ao||it===To}if(G){let it=L.texture.type,ht=it===bn||it===Nn||it===_s||it===Ms||it===So||it===wo,gt=bt.getClearColor(),pt=bt.getClearAlpha(),Pt=gt.r,Nt=gt.g,Ct=gt.b;ht?(g[0]=Pt,g[1]=Nt,g[2]=Ct,g[3]=pt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Pt,v[1]=Nt,v[2]=Ct,v[3]=pt,U.clearBufferiv(U.COLOR,0,v))}else q|=U.COLOR_BUFFER_BIT}k&&(q|=U.DEPTH_BUFFER_BIT),W&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),bt.dispose(),Y.dispose(),wt.dispose(),yt.dispose(),De.dispose(),_e.dispose(),H.dispose(),ct.dispose(),Gt.dispose(),J.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Rn),rt.removeEventListener("sessionend",sc),yi.stop()};function at(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=ue.autoReset,k=Mt.enabled,W=Mt.autoUpdate,q=Mt.needsUpdate,G=Mt.type;O(),ue.autoReset=w,Mt.enabled=k,Mt.autoUpdate=W,Mt.needsUpdate=q,Mt.type=G}function tt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function j(w){let k=w.target;k.removeEventListener("dispose",j),vt(k)}function vt(w){Bt(w),yt.remove(w)}function Bt(w){let k=yt.get(w).programs;k!==void 0&&(k.forEach(function(W){J.releaseProgram(W)}),w.isShaderMaterial&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,W,q,G,it){k===null&&(k=_t);let ht=G.isMesh&&G.matrixWorld.determinant()<0,gt=zu(w,k,W,q,G);xt.setMaterial(q,ht);let pt=W.index,Pt=1;if(q.wireframe===!0){if(pt=M.getWireframeAttribute(W),pt===void 0)return;Pt=2}let Nt=W.drawRange,Ct=W.attributes.position,Zt=Nt.start*Pt,ne=(Nt.start+Nt.count)*Pt;it!==null&&(Zt=Math.max(Zt,it.start*Pt),ne=Math.min(ne,(it.start+it.count)*Pt)),pt!==null?(Zt=Math.max(Zt,0),ne=Math.min(ne,pt.count)):Ct!=null&&(Zt=Math.max(Zt,0),ne=Math.min(ne,Ct.count));let ge=ne-Zt;if(ge<0||ge===1/0)return;ct.setup(G,q,gt,W,pt);let oe,se=ut;if(pt!==null&&(oe=E.get(pt),se=Lt,se.setIndex(oe)),G.isMesh)q.wireframe===!0?(xt.setLineWidth(q.wireframeLinewidth*Ie()),se.setMode(U.LINES)):se.setMode(U.TRIANGLES);else if(G.isLine){let Rt=q.linewidth;Rt===void 0&&(Rt=1),xt.setLineWidth(Rt*Ie()),G.isLineSegments?se.setMode(U.LINES):G.isLineLoop?se.setMode(U.LINE_LOOP):se.setMode(U.LINE_STRIP)}else G.isPoints?se.setMode(U.POINTS):G.isSprite&&se.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))se.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Rt=G._multiDrawStarts,fe=G._multiDrawCounts,Qt=G._multiDrawCount,an=pt?E.get(pt).bytesPerElement:1,Yi=yt.get(q).currentProgram.getUniforms();for(let ln=0;ln<Qt;ln++)Yi.setValue(U,"_gl_DrawID",ln),se.render(Rt[ln]/an,fe[ln])}else if(G.isInstancedMesh)se.renderInstances(Zt,ge,G.count);else if(W.isInstancedBufferGeometry){let Rt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,fe=Math.min(W.instanceCount,Rt);se.renderInstances(Zt,ge,fe)}else se.render(Zt,ge)};function re(w,k,W){w.transparent===!0&&w.side===xe&&w.forceSinglePass===!1?(w.side=be,w.needsUpdate=!0,gr(w,k,W),w.side=Yn,w.needsUpdate=!0,gr(w,k,W),w.side=xe):gr(w,k,W)}this.compile=function(w,k,W=null){W===null&&(W=w),f=wt.get(W),f.init(k),y.push(f),W.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();let q=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let it=G.material;if(it)if(Array.isArray(it))for(let ht=0;ht<it.length;ht++){let gt=it[ht];re(gt,W,G),q.add(gt)}else re(it,W,G),q.add(it)}),f=y.pop(),q},this.compileAsync=function(w,k,W=null){let q=this.compile(w,k,W);return new Promise(G=>{function it(){if(q.forEach(function(ht){yt.get(ht).currentProgram.isReady()&&q.delete(ht)}),q.size===0){G(w);return}setTimeout(it,10)}Dt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let te=null;function kn(w){te&&te(w)}function Rn(){yi.stop()}function sc(){yi.start()}let yi=new Kh;yi.setAnimationLoop(kn),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(w){te=w,rt.setAnimationLoop(w),w===null?yi.stop():yi.start()},rt.addEventListener("sessionstart",Rn),rt.addEventListener("sessionend",sc),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(k),k=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,k,L),f=wt.get(w,y.length),f.init(k),y.push(f),K.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Vt.setFromProjectionMatrix(K,An,k.reversedDepth),Z=this.localClippingEnabled,kt=ot.init(this.clippingPlanes,Z),m=Y.get(w,b.length),m.init(),b.push(m),rt.enabled===!0&&rt.isPresenting===!0){let it=x.xr.getDepthSensingMesh();it!==null&&Ra(it,k,-1/0,x.sortObjects)}Ra(w,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(X,$),Yt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Yt&&bt.addToRenderList(m,w),this.info.render.frame++,kt===!0&&ot.beginShadows();let W=f.state.shadowsArray;Mt.render(W,w,k),kt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,G=m.transmissive;if(f.setupLights(),k.isArrayCamera){let it=k.cameras;if(G.length>0)for(let ht=0,gt=it.length;ht<gt;ht++){let pt=it[ht];oc(q,G,w,pt)}Yt&&bt.render(w);for(let ht=0,gt=it.length;ht<gt;ht++){let pt=it[ht];rc(m,w,pt,pt.viewport)}}else G.length>0&&oc(q,G,w,k),Yt&&bt.render(w),rc(m,w,k);L!==null&&C===0&&(Ht.updateMultisampleRenderTarget(L),Ht.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(x,w,k),ct.resetDefaultState(),_=-1,S=null,y.pop(),y.length>0?(f=y[y.length-1],kt===!0&&ot.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ra(w,k,W,q){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Vt.intersectsSprite(w)){q&&It.setFromMatrixPosition(w.matrixWorld).applyMatrix4(K);let ht=H.update(w),gt=w.material;gt.visible&&m.push(w,ht,gt,W,It.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Vt.intersectsObject(w))){let ht=H.update(w),gt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),It.copy(w.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),It.copy(ht.boundingSphere.center)),It.applyMatrix4(w.matrixWorld).applyMatrix4(K)),Array.isArray(gt)){let pt=ht.groups;for(let Pt=0,Nt=pt.length;Pt<Nt;Pt++){let Ct=pt[Pt],Zt=gt[Ct.materialIndex];Zt&&Zt.visible&&m.push(w,ht,Zt,W,It.z,Ct)}}else gt.visible&&m.push(w,ht,gt,W,It.z,null)}}let it=w.children;for(let ht=0,gt=it.length;ht<gt;ht++)Ra(it[ht],k,W,q)}function rc(w,k,W,q){let G=w.opaque,it=w.transmissive,ht=w.transparent;f.setupLightsView(W),kt===!0&&ot.setGlobalState(x.clippingPlanes,W),q&&xt.viewport(N.copy(q)),G.length>0&&mr(G,k,W),it.length>0&&mr(it,k,W),ht.length>0&&mr(ht,k,W),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function oc(w,k,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new Ue(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?vi:bn,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let it=f.state.transmissionRenderTarget[q.id],ht=q.viewport||N;it.setSize(ht.z*x.transmissionResolutionScale,ht.w*x.transmissionResolutionScale);let gt=x.getRenderTarget(),pt=x.getActiveCubeFace(),Pt=x.getActiveMipmapLevel();x.setRenderTarget(it),x.getClearColor(D),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Yt&&bt.render(W);let Nt=x.toneMapping;x.toneMapping=Kn;let Ct=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),kt===!0&&ot.setGlobalState(x.clippingPlanes,q),mr(w,W,q),Ht.updateMultisampleRenderTarget(it),Ht.updateRenderTargetMipmap(it),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ne=0,ge=k.length;ne<ge;ne++){let oe=k[ne],se=oe.object,Rt=oe.geometry,fe=oe.material,Qt=oe.group;if(fe.side===xe&&se.layers.test(q.layers)){let an=fe.side;fe.side=be,fe.needsUpdate=!0,ac(se,W,q,Rt,fe,Qt),fe.side=an,fe.needsUpdate=!0,Zt=!0}}Zt===!0&&(Ht.updateMultisampleRenderTarget(it),Ht.updateRenderTargetMipmap(it))}x.setRenderTarget(gt,pt,Pt),x.setClearColor(D,F),Ct!==void 0&&(q.viewport=Ct),x.toneMapping=Nt}function mr(w,k,W){let q=k.isScene===!0?k.overrideMaterial:null;for(let G=0,it=w.length;G<it;G++){let ht=w[G],gt=ht.object,pt=ht.geometry,Pt=ht.group,Nt=ht.material;Nt.allowOverride===!0&&q!==null&&(Nt=q),gt.layers.test(W.layers)&&ac(gt,k,W,pt,Nt,Pt)}}function ac(w,k,W,q,G,it){w.onBeforeRender(x,k,W,q,G,it),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(x,k,W,q,w,it),G.transparent===!0&&G.side===xe&&G.forceSinglePass===!1?(G.side=be,G.needsUpdate=!0,x.renderBufferDirect(W,k,q,G,w,it),G.side=Yn,G.needsUpdate=!0,x.renderBufferDirect(W,k,q,G,w,it),G.side=xe):x.renderBufferDirect(W,k,q,G,w,it),w.onAfterRender(x,k,W,q,G,it)}function gr(w,k,W){k.isScene!==!0&&(k=_t);let q=yt.get(w),G=f.state.lights,it=f.state.shadowsArray,ht=G.state.version,gt=J.getParameters(w,G.state,it,k,W),pt=J.getProgramCacheKey(gt),Pt=q.programs;q.environment=w.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(w.isMeshStandardMaterial?_e:De).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",j),Pt=new Map,q.programs=Pt);let Nt=Pt.get(pt);if(Nt!==void 0){if(q.currentProgram===Nt&&q.lightsStateVersion===ht)return cc(w,gt),Nt}else gt.uniforms=J.getUniforms(w),w.onBeforeCompile(gt,x),Nt=J.acquireProgram(gt,pt),Pt.set(pt,Nt),q.uniforms=gt.uniforms;let Ct=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ct.clippingPlanes=ot.uniform),cc(w,gt),q.needsLights=Bu(w),q.lightsStateVersion=ht,q.needsLights&&(Ct.ambientLightColor.value=G.state.ambient,Ct.lightProbe.value=G.state.probe,Ct.directionalLights.value=G.state.directional,Ct.directionalLightShadows.value=G.state.directionalShadow,Ct.spotLights.value=G.state.spot,Ct.spotLightShadows.value=G.state.spotShadow,Ct.rectAreaLights.value=G.state.rectArea,Ct.ltc_1.value=G.state.rectAreaLTC1,Ct.ltc_2.value=G.state.rectAreaLTC2,Ct.pointLights.value=G.state.point,Ct.pointLightShadows.value=G.state.pointShadow,Ct.hemisphereLights.value=G.state.hemi,Ct.directionalShadowMap.value=G.state.directionalShadowMap,Ct.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ct.spotShadowMap.value=G.state.spotShadowMap,Ct.spotLightMatrix.value=G.state.spotLightMatrix,Ct.spotLightMap.value=G.state.spotLightMap,Ct.pointShadowMap.value=G.state.pointShadowMap,Ct.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=Nt,q.uniformsList=null,Nt}function lc(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=As.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function cc(w,k){let W=yt.get(w);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function zu(w,k,W,q,G){k.isScene!==!0&&(k=_t),Ht.resetTextureUnits();let it=k.fog,ht=q.isMeshStandardMaterial?k.environment:null,gt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ci,pt=(q.isMeshStandardMaterial?_e:De).get(q.envMap||ht),Pt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Nt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ct=!!W.morphAttributes.position,Zt=!!W.morphAttributes.normal,ne=!!W.morphAttributes.color,ge=Kn;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ge=x.toneMapping);let oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,se=oe!==void 0?oe.length:0,Rt=yt.get(q),fe=f.state.lights;if(kt===!0&&(Z===!0||w!==S)){let Ze=w===S&&q.id===_;ot.setState(q,w,Ze)}let Qt=!1;q.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==fe.state.version||Rt.outputColorSpace!==gt||G.isBatchedMesh&&Rt.batching===!1||!G.isBatchedMesh&&Rt.batching===!0||G.isBatchedMesh&&Rt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Rt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Rt.instancing===!1||!G.isInstancedMesh&&Rt.instancing===!0||G.isSkinnedMesh&&Rt.skinning===!1||!G.isSkinnedMesh&&Rt.skinning===!0||G.isInstancedMesh&&Rt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Rt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Rt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Rt.instancingMorph===!1&&G.morphTexture!==null||Rt.envMap!==pt||q.fog===!0&&Rt.fog!==it||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==ot.numPlanes||Rt.numIntersection!==ot.numIntersection)||Rt.vertexAlphas!==Pt||Rt.vertexTangents!==Nt||Rt.morphTargets!==Ct||Rt.morphNormals!==Zt||Rt.morphColors!==ne||Rt.toneMapping!==ge||Rt.morphTargetsCount!==se)&&(Qt=!0):(Qt=!0,Rt.__version=q.version);let an=Rt.currentProgram;Qt===!0&&(an=gr(q,k,G));let Yi=!1,ln=!1,Is=!1,pe=an.getUniforms(),gn=Rt.uniforms;if(xt.useProgram(an.program)&&(Yi=!0,ln=!0,Is=!0),q.id!==_&&(_=q.id,ln=!0),Yi||S!==w){xt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pe.setValue(U,"projectionMatrix",w.projectionMatrix),pe.setValue(U,"viewMatrix",w.matrixWorldInverse);let Qe=pe.map.cameraPosition;Qe!==void 0&&Qe.setValue(U,ft.setFromMatrixPosition(w.matrixWorld)),Ft.logarithmicDepthBuffer&&pe.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pe.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,ln=!0,Is=!0)}if(G.isSkinnedMesh){pe.setOptional(U,G,"bindMatrix"),pe.setOptional(U,G,"bindMatrixInverse");let Ze=G.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),pe.setValue(U,"boneTexture",Ze.boneTexture,Ht))}G.isBatchedMesh&&(pe.setOptional(U,G,"batchingTexture"),pe.setValue(U,"batchingTexture",G._matricesTexture,Ht),pe.setOptional(U,G,"batchingIdTexture"),pe.setValue(U,"batchingIdTexture",G._indirectTexture,Ht),pe.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&pe.setValue(U,"batchingColorTexture",G._colorsTexture,Ht));let vn=W.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&st.update(G,W,an),(ln||Rt.receiveShadow!==G.receiveShadow)&&(Rt.receiveShadow=G.receiveShadow,pe.setValue(U,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(gn.envMap.value=pt,gn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(gn.envMapIntensity.value=k.environmentIntensity),ln&&(pe.setValue(U,"toneMappingExposure",x.toneMappingExposure),Rt.needsLights&&Ou(gn,Is),it&&q.fog===!0&&Q.refreshFogUniforms(gn,it),Q.refreshMaterialUniforms(gn,q,z,B,f.state.transmissionRenderTarget[w.id]),As.upload(U,lc(Rt),gn,Ht)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(As.upload(U,lc(Rt),gn,Ht),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pe.setValue(U,"center",G.center),pe.setValue(U,"modelViewMatrix",G.modelViewMatrix),pe.setValue(U,"normalMatrix",G.normalMatrix),pe.setValue(U,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Ze=q.uniformsGroups;for(let Qe=0,Pa=Ze.length;Qe<Pa;Qe++){let _i=Ze[Qe];Gt.update(_i,an),Gt.bind(_i,an)}}return an}function Ou(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Bu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,k,W){let q=yt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),yt.get(w.texture).__webglTexture=k,yt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let W=yt.get(w);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};let ku=U.createFramebuffer();this.setRenderTarget=function(w,k=0,W=0){L=w,A=k,C=W;let q=!0,G=null,it=!1,ht=!1;if(w){let pt=yt.get(w);if(pt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(pt.__webglFramebuffer===void 0)Ht.setupRenderTarget(w);else if(pt.__hasExternalTextures)Ht.rebindTextures(w,yt.get(w.texture).__webglTexture,yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ct=w.depthTexture;if(pt.__boundDepthTexture!==Ct){if(Ct!==null&&yt.has(Ct)&&(w.width!==Ct.image.width||w.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(w)}}let Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ht=!0);let Nt=yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[k])?G=Nt[k][W]:G=Nt[k],it=!0):w.samples>0&&Ht.useMultisampledRTT(w)===!1?G=yt.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?G=Nt[W]:G=Nt,N.copy(w.viewport),V.copy(w.scissor),P=w.scissorTest}else N.copy(nt).multiplyScalar(z).floor(),V.copy(dt).multiplyScalar(z).floor(),P=Tt;if(W!==0&&(G=ku),xt.bindFramebuffer(U.FRAMEBUFFER,G)&&q&&xt.drawBuffers(w,G),xt.viewport(N),xt.scissor(V),xt.setScissorTest(P),it){let pt=yt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,pt.__webglTexture,W)}else if(ht){let pt=k;for(let Pt=0;Pt<w.textures.length;Pt++){let Nt=yt.get(w.textures[Pt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Pt,Nt.__webglTexture,W,pt)}}else if(w!==null&&W!==0){let pt=yt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pt.__webglTexture,W)}_=-1},this.readRenderTargetPixels=function(w,k,W,q,G,it,ht,gt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(pt=pt[ht]),pt){xt.bindFramebuffer(U.FRAMEBUFFER,pt);try{let Pt=w.textures[gt],Nt=Pt.format,Ct=Pt.type;if(!Ft.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-q&&W>=0&&W<=w.height-G&&(w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt),U.readPixels(k,W,q,G,St.convert(Nt),St.convert(Ct),it))}finally{let Pt=L!==null?yt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(U.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,k,W,q,G,it,ht,gt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(pt=pt[ht]),pt)if(k>=0&&k<=w.width-q&&W>=0&&W<=w.height-G){xt.bindFramebuffer(U.FRAMEBUFFER,pt);let Pt=w.textures[gt],Nt=Pt.format,Ct=Pt.type;if(!Ft.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Zt),U.bufferData(U.PIXEL_PACK_BUFFER,it.byteLength,U.STREAM_READ),w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt),U.readPixels(k,W,q,G,St.convert(Nt),St.convert(Ct),0);let ne=L!==null?yt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(U.FRAMEBUFFER,ne);let ge=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Th(U,ge,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Zt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,it),U.deleteBuffer(Zt),U.deleteSync(ge),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,W=0){let q=Math.pow(2,-W),G=Math.floor(w.image.width*q),it=Math.floor(w.image.height*q),ht=k!==null?k.x:0,gt=k!==null?k.y:0;Ht.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,ht,gt,G,it),xt.unbindTexture()};let Vu=U.createFramebuffer(),Gu=U.createFramebuffer();this.copyTextureToTexture=function(w,k,W=null,q=null,G=0,it=null){it===null&&(G!==0?(us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=G,G=0):it=0);let ht,gt,pt,Pt,Nt,Ct,Zt,ne,ge,oe=w.isCompressedTexture?w.mipmaps[it]:w.image;if(W!==null)ht=W.max.x-W.min.x,gt=W.max.y-W.min.y,pt=W.isBox3?W.max.z-W.min.z:1,Pt=W.min.x,Nt=W.min.y,Ct=W.isBox3?W.min.z:0;else{let vn=Math.pow(2,-G);ht=Math.floor(oe.width*vn),gt=Math.floor(oe.height*vn),w.isDataArrayTexture?pt=oe.depth:w.isData3DTexture?pt=Math.floor(oe.depth*vn):pt=1,Pt=0,Nt=0,Ct=0}q!==null?(Zt=q.x,ne=q.y,ge=q.z):(Zt=0,ne=0,ge=0);let se=St.convert(k.format),Rt=St.convert(k.type),fe;k.isData3DTexture?(Ht.setTexture3D(k,0),fe=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ht.setTexture2DArray(k,0),fe=U.TEXTURE_2D_ARRAY):(Ht.setTexture2D(k,0),fe=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let Qt=U.getParameter(U.UNPACK_ROW_LENGTH),an=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Yi=U.getParameter(U.UNPACK_SKIP_PIXELS),ln=U.getParameter(U.UNPACK_SKIP_ROWS),Is=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,oe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Pt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Nt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ct);let pe=w.isDataArrayTexture||w.isData3DTexture,gn=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let vn=yt.get(w),Ze=yt.get(k),Qe=yt.get(vn.__renderTarget),Pa=yt.get(Ze.__renderTarget);xt.bindFramebuffer(U.READ_FRAMEBUFFER,Qe.__webglFramebuffer),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Pa.__webglFramebuffer);for(let _i=0;_i<pt;_i++)pe&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.get(w).__webglTexture,G,Ct+_i),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.get(k).__webglTexture,it,ge+_i)),U.blitFramebuffer(Pt,Nt,ht,gt,Zt,ne,ht,gt,U.DEPTH_BUFFER_BIT,U.NEAREST);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||yt.has(w)){let vn=yt.get(w),Ze=yt.get(k);xt.bindFramebuffer(U.READ_FRAMEBUFFER,Vu),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Gu);for(let Qe=0;Qe<pt;Qe++)pe?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vn.__webglTexture,G,Ct+Qe):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vn.__webglTexture,G),gn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.__webglTexture,it,ge+Qe):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ze.__webglTexture,it),G!==0?U.blitFramebuffer(Pt,Nt,ht,gt,Zt,ne,ht,gt,U.COLOR_BUFFER_BIT,U.NEAREST):gn?U.copyTexSubImage3D(fe,it,Zt,ne,ge+Qe,Pt,Nt,ht,gt):U.copyTexSubImage2D(fe,it,Zt,ne,Pt,Nt,ht,gt);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else gn?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(fe,it,Zt,ne,ge,ht,gt,pt,se,Rt,oe.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(fe,it,Zt,ne,ge,ht,gt,pt,se,oe.data):U.texSubImage3D(fe,it,Zt,ne,ge,ht,gt,pt,se,Rt,oe):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,it,Zt,ne,ht,gt,se,Rt,oe.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,it,Zt,ne,oe.width,oe.height,se,oe.data):U.texSubImage2D(U.TEXTURE_2D,it,Zt,ne,ht,gt,se,Rt,oe);U.pixelStorei(U.UNPACK_ROW_LENGTH,Qt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,an),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Yi),U.pixelStorei(U.UNPACK_SKIP_ROWS,ln),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Is),it===0&&k.generateMipmaps&&U.generateMipmap(fe),xt.unbindTexture()},this.initRenderTarget=function(w){yt.get(w).__webglFramebuffer===void 0&&Ht.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ht.setTextureCube(w,0):w.isData3DTexture?Ht.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ht.setTexture2DArray(w,0):Ht.setTexture2D(w,0),xt.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,xt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var le=Math.PI*2,Xt=(i,t=0,e=1)=>Math.max(t,Math.min(i,e)),ye=(i,t,e)=>i+(t-i)*e,et=(i,t,e)=>{let n=Xt((e-i)/(t-i));return n*n*(3-2*n)},Cn=(i,t,e,n)=>ye(i,t,1-Math.exp(-n*e));function ce(i=1){let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var Wl=i=>({value:i});function he(i){return Object.fromEntries(Object.entries(i).map(([t,e])=>[t,Wl(e)]))}function iu(){let i=ce(6875141),t=64,e=new Uint8Array(t*t*t*4);for(let s=0;s<e.length;s++)e[s]=i()*256;let n=new fs(e,t,t,t);return n.wrapS=n.wrapT=n.wrapR=Zn,n.generateMipmaps=!0,n.magFilter=Me,n.minFilter=Fn,n.needsUpdate=!0,n}var At=`
precision highp sampler3D;
uniform sampler3D volume;
uniform float tm,seed,age,water,life,dawn,orchid,azure,detail,nearGround,system,motion;
uniform vec3 lightDir;
const float PI=3.14159265;
const float TAU=6.2831853;
const mat3 twist=mat3(0.,.80,.60,-.80,.36,-.48,-.60,-.48,.64);
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float hash(vec2 p){
  vec3 v=fract(vec3(p.xyx)*.1031);
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
mat2 rot(float r){float s=sin(r),c=cos(r);return mat2(c,s,-s,c);}
float nv(vec3 p){return textureLod(volume,p/64.,0.).x;}
vec3 warp(vec3 p){return textureLod(volume,p/64.,0.).xyz-.5;}
float fbm(vec3 p){
  float val=0.,a=.50;
  for(int i=0;i<7;++i){
    val+=a*nv(p);
    p=twist*p*2.06+vec3(1.2,3.4,5.6);
    a*=.51;
  }
  return val;
}
float fbm4(vec3 p){
  return nv(p)*.52+nv(twist*p*2.1)*.27+nv(p*4.23)*.14+nv(twist*p*8.5)*.07;
}
float ridge(vec3 p){
  float sum=0.,a=.5,weight=1.;
  for(int k=0;k<6;++k){
    float f=1.-abs(nv(p)*2.-1.);
    f=f*f*weight;
    sum+=a*f;
    weight=sat(f*2.1);
    a*=.52;p=twist*p*2.15;
  }
  return sum;
}
`,ql=`
varying vec3 vP,vWorld,vN;
void main(){
  vP=position;
  vN=normalize(mat3(modelMatrix)*normal);
  vec4 w=modelMatrix*vec4(position,1.);
  vWorld=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Be=`varying vec3 vP,vWorld,vN;
`,Vi=`
varying vec2 st;
void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Ge={transparent:!0,depthWrite:!1,blending:sr},Ke={transparent:!0,depthWrite:!1};function Et(i,t,e={},n=ql){return new $e({uniforms:i,fragmentShader:t,vertexShader:n,...e})}function zt(i,t,e,n=0){let s=new Ne(t,e);return s.renderOrder=n,i.add(s),s}function Ae(i){let t=new yn;return i.add(t),t}function Xl(i,t){for(let[e,[n,s]]of Object.entries(t))i.setAttribute(e,new ie(n,s));return i}function pn(i,t,e,n,s,r=1,o={}){let a=new En(Xl(new de,e),Et(t,s,{...Ge,...o},n));return a.renderOrder=r,a.frustumCulled=!1,i.add(a),a}var ti=`
varying vec4 tint;
void main(){
  vec2 q=gl_PointCoord-.5;
  float r=dot(q,q);
  float a=exp(-r*15.)*.24+exp(-r*105.);
  gl_FragColor=vec4(tint.rgb,a*tint.a);
}`;function He(i,t,e,n=7,s=0){let r=Et(he({tint:new I(...t),opacity:1,variant:s}),`
  varying vec2 st;
  uniform vec3 tint;
  uniform float opacity,variant;
  void main(){
    vec2 p=st*2.-1.;
    float d=length(p);
    float a=exp(-d*5.)+.72*exp(-d*12.);
    if(variant>.5){
      a+=.96*exp(-abs(p.y)*575.-abs(p.x)*3.);
      a+=.26*exp(-abs(p.x)*440.-abs(p.y)*8.);
      a+=.24*pow(abs(sin(atan(p.y,p.x)*6.)),26.)*exp(-d*8.);
    }
    gl_FragColor=vec4(tint,opacity*a*(1.-smoothstep(.76,1.,d)));
  }`,{...Ge},`
    varying vec2 st;
    void main(){
      st=uv;
      vec4 pos=modelViewMatrix*vec4(0.,0.,0.,1.);
      pos.xy+=position.xy*length(modelMatrix[0].xyz);
      gl_Position=projectionMatrix*pos;
    }
  `),o=zt(i,new me(1,1),r,n);return o.scale.setScalar(e),o}function su(i,t){return Math.atan2(Math.sin(t-i),Math.cos(t-i))}var y0=At+`
uniform float activeAmount;
uniform vec2 res;
attribute vec3 driftSeed;
varying vec4 tint;
void main(){
  float f=position.x,arm=position.y,z=position.z;
  float r=.73+f*2.23;
  float a=arm+tm*.55/(.34+r*r)-f*5.+driftSeed.x*.26;
  float wind=.069*sin(a*4.+tm*.65);
  r+=.07*sin(a*6.-r*3.+tm*.37)+.074*driftSeed.z;
  vec3 p=vec3(r*cos(a),r*sin(a),z*(.11+.07*r)+wind);
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  float twinkle=.7+.3*sin(tm*3.+arm+driftSeed.x*15.);
  float large=pow(driftSeed.y,10.);
  gl_PointSize=clamp((.71+13.*large)*twinkle*res.y*.004/max(.2,-mv.z),1.,13.);
  vec3 c=mix(vec3(.1,.53,1.71),vec3(.69,.33,.96),f);
  c=mix(c,vec3(1.36,.68,.18),smoothstep(.72,.92,driftSeed.z));
  tint=vec4(c,activeAmount*twinkle*(.66+large)*(1.-smoothstep(.43,1.,f)));
}`;function ru(i,t){let e=Ae(i),n={...t,...he({activeAmount:0})},s=ce(1060927),r=[],o=[];for(let a=0;a<21e3;a++){let c=s(),l=a%5*le/5,h=s()**3;r.push(c,l+(s()-.5)*(.16+.92*h),(s()-.5)*(.28+2.5*h)),o.push(s(),s(),s())}return pn(e,n,{position:[r,3],driftSeed:[o,3]},y0,ti,6),(a,c)=>{let l=(1-et(.18,1.04,a))*(1-et(.43,.57,c));e.visible=l>.001,e.rotation.set(1.14+.13*Math.sin(t.tm.value*.21),0,.39,"ZXY"),n.activeAmount.value=l}}var mn=1/60,lu=.251,Yl=.56;function ca(i,t,e,n,s,r){return{pos:i,vel:t,radius:e,mass:e**3,kind:n,seed:s,heat:r,angle:s*le,ice:n===2?e**3:0,spin:Math.sin(s*251)*.038/(e+.044),flash:0,impacts:[]}}function ou(i,t,e,n,s,r,o){let a=new I(t,e,n).normalize();a.lengthSq()||a.set(0,0,1);let c=s*(1+.38*Xt(Math.sqrt(r)*2));i.impacts.push({n:a,size:c,time:o,angle:i.angle,life:.46+1.85*et(.005,.24,c)})}function au(i,t,e,n,s,r,o){let a=i.mass+t.mass,c=i.mass/a,l=t.mass/a,h=t.vel.x-i.vel.x,u=t.vel.y-i.vel.y,d=t.vel.z-i.vel.z,p=h*h+u*u+d*d,g=2*lu*a/(i.radius+t.radius),v=1.6+.84*Math.min(1,i.heat+t.heat),m=p<g*v+65e-5,f=i.mass>=t.mass?i:t;if((m||e*h+n*u+s*d<0)&&(f===i?ou(i,e,n,s,t.radius,p,o):ou(t,-e,-n,-s,i.radius,p,o)),m){let T=i.spin*i.mass*i.radius**2+t.spin*t.mass*t.radius**2+.65*i.mass*l*(s*h-e*d);i.pos.lerp(t.pos,l),i.vel.lerp(t.vel,l),i.kind=f.kind,i.seed=f.seed,i.satellite=f.satellite,i.angle=f.angle;for(let A of t.impacts)i.impacts.push(A);return i.heat=Math.min(1.45,c*i.heat+l*t.heat+3.5*p*Math.sqrt(c*l)),i.ice+=t.ice,i.mass=a,i.radius=Math.cbrt(a),i.spin=Xt(T/(a*i.radius**2),-.085/i.radius,.085/i.radius),t.mass=0,i.flash=Math.max(i.flash,Math.min(1,4*Math.sqrt(c*l))),!0}let b=i.radius+t.radius-r;r<1e-9?(e=1,n=s=0):(e/=r,n/=r,s/=r);let y=h*e+u*n+d*s;if(i.pos.x-=e*b*l,i.pos.y-=n*b*l,i.pos.z-=s*b*l,t.pos.x+=e*b*c,t.pos.y+=n*b*c,t.pos.z+=s*b*c,y>=0)return!1;let x=-y*(1.43-.18*Math.min(1,i.heat+t.heat));return i.vel.x-=e*x*l,i.vel.y-=n*x*l,i.vel.z-=s*x*l,t.vel.x+=e*x*c,t.vel.y+=n*x*c,t.vel.z+=s*x*c,i.flash=Math.max(i.flash,Math.min(1,x*l*3)),t.flash=Math.max(t.flash,Math.min(1,x*c*3)),!0}var Cs=class i{constructor(t,e=[]){this.seed=t,this.time=0,this.carry=0,this.contacts=0,this.bodies=[],this.focus=new I,this.settled=0;let n=ce(t);for(let o=0;o<340;o++){let a=o<9?.19+.084*n():o<68?.093+.062*n():.018+.066*n()**2,c=new I,l=new I,h=!1;for(let p=0;p<160&&!h;p++)c.setFromSphericalCoords(1,Math.acos(2*n()-1),le*n()),l.copy(c).multiplyScalar(.38+.78*Math.cbrt(n())),h=this.bodies.every(g=>g.pos.distanceToSquared(l)>(a+g.radius)**2);if(!h)continue;let u=c.clone().multiplyScalar(.118+.065*n()+.51*n()**3*Math.max(0,1-a*6));u.x+=.033*l.z,u.z-=.033*l.x;let d=l.length()<.77?1:n()<.22?2:n()<.5?3:0;this.bodies.push(ca(l,u,a,d,n(),d===2?.09:d===3?1.42:.48+.53*n()))}let s=new I,r=0;for(let o of this.bodies)s.addScaledVector(o.vel,o.mass),r+=o.mass;for(let o of this.bodies)o.vel.addScaledVector(s,-1/r);this.jets=this.bodies.filter(o=>o.kind===3&&o.radius>.065).map(o=>[...o.pos.toArray(),...o.vel.toArray()]),this.jets.length||this.jets.push([0,0,0,0,.2,0]);for(let o of e)o.satellite=!0;this.bodies.push(...e),this.total=this.bodies.reduce((o,a)=>o+a.mass,0),this.refresh()}get fraction(){return this.largest.mass/this.total}get progress(){return .86*Xt(this.fraction/Yl)+.14*Xt(this.settled/8)}get ready(){return this.settled>=8}refresh(){this.largest=this.bodies.reduce((t,e)=>t.mass>e.mass?t:e)}advance(t){for(this.carry+=t;this.carry>=mn;)this.carry-=mn,this.step()}step(){let t=this.bodies,e=.063;t.sort((r,o)=>(o.radius>=e)-(r.radius>=e)||r.pos.x-o.pos.x),this.time+=mn;let n=!1;for(let r=0;r<t.length;r++){let o=t[r];if(!o.mass)continue;let a=o.pos;for(let c=r+1;c<t.length;c++){let l=t[c];if(!l.mass)continue;let h=l.pos.x-a.x;if(o.radius<e&&h>.18)break;let u=l.pos.y-a.y,d=l.pos.z-a.z,p=h*h+u*u+d*d,g=o.radius+l.radius;if(p<g*g){au(o,l,h,u,d,Math.sqrt(p),this.time)&&this.contacts++,l.mass||(n=!0);continue}if(p<(g+.045)**2&&g<.085){let y=(l.vel.x-o.vel.x)*mn,x=(l.vel.y-o.vel.y)*mn,T=(l.vel.z-o.vel.z)*mn,A=-(h*y+u*x+d*T),C=y*y+x*x+T*T,L=A*A-C*(p-g*g);if(A>0&&L>=0&&A-Math.sqrt(L)<C){let _=(A-Math.sqrt(L))/C;au(o,l,h+y*_,u+x*_,d+T*_,g,this.time)&&this.contacts++,l.mass||(n=!0);continue}}let v=p+.015*g*g,m=lu*mn/(v*Math.sqrt(v)),f=m*l.mass,b=m*o.mass;o.vel.x+=f*h,o.vel.y+=f*u,o.vel.z+=f*d,l.vel.x-=b*h,l.vel.y-=b*u,l.vel.z-=b*d}a.addScaledVector(o.vel,mn),o.angle+=o.spin*mn,o.heat*=Math.exp(-mn/(12+75*o.radius)),o.flash*=.93,o.impacts.length&&(o.impacts=o.impacts.filter(c=>this.time-c.time<c.life))}n&&(this.bodies=t.filter(r=>r.mass),this.refresh()),this.fraction>=Yl&&(this.settled+=mn);let s=et(.22,Yl,this.fraction);this.focus.lerp(this.largest.pos,Math.min(1,s*mn*(1+this.settled)+et(5,8,this.settled)))}snapshot(){return{seed:this.seed,total:this.total,time:this.time,carry:this.carry,contacts:this.contacts,impacts:this.bodies.flatMap((t,e)=>t.impacts.map(n=>[e,...n.n.toArray(),n.size,n.time,n.angle,n.life])),jets:this.jets,focus:this.focus.toArray(),settled:this.settled,bodies:this.bodies.map(t=>[...t.pos.toArray(),...t.vel.toArray(),t.radius,t.kind,t.seed,t.heat,t.angle,t.spin,t.flash,t.mass,t.ice,+!!t.satellite])}}static restore(t){if(!t||!Array.isArray(t.bodies)||!t.bodies.length||![t.seed,t.time,t.total,t.contacts,t.settled,t.carry].every(Number.isFinite)||t.total<=0||t.carry<0||t.carry>mn||!Array.isArray(t.focus)||t.focus.length!==3||!t.focus.every(Number.isFinite)||!t.bodies.every(n=>Array.isArray(n)&&n.length===16&&n.every(Number.isFinite)&&n[6]>0&&n[13]>0))return null;let e=Object.create(i.prototype);for(let n of["seed","time","total","carry","contacts","settled"])e[n]=t[n];if(!Array.isArray(t.jets)||!t.jets.length||!t.jets.every(n=>Array.isArray(n)&&n.length===6&&n.every(Number.isFinite)))return null;e.jets=t.jets,e.focus=new I().fromArray(t.focus),e.bodies=t.bodies.map(n=>{let s=ca(new I().fromArray(n),new I().fromArray(n,3),n[6],n[7],n[8],n[9]);return s.angle=n[10],s.spin=n[11],s.flash=n[12],s.mass=n[13],s.ice=n[14],s.satellite=!!n[15],s});for(let n of Array.isArray(t.impacts)?t.impacts:[])!Array.isArray(n)||n.length!==8||!n.every(Number.isFinite)||!e.bodies[n[0]]||n[4]<=0||n[5]>e.time||n[7]<=0||n[7]>3||e.time-n[5]>=n[7]||e.bodies[n[0]].impacts.push({n:new I().fromArray(n,1),size:n[4],time:n[5],angle:n[6],life:n[7]});return e.refresh(),e}};var uu=`
vec3 mineral(vec3 d,float s){return d+vec3(s*31.,s*17.,s*6.);}
float surfaceAt(vec3 d,float s,float relief,float roundness){
  vec3 axes=.97+.53*warp(vec3(35.*s));
  float r=(.80+.47*relief)/length(d/axes);
  // Radial cuts keep the fractured surface watertight as it relaxes.
  vec3 plane=normalize(vec3(.8,s-.5,.38));
  r=min(r,(.46+.29*s)/max(.01,dot(d,plane)));
  r=min(r,(.45+.37*fract(s*23.))/max(.01,-d.y));
  r=min(r,(.53+.29*fract(s*57.))/max(.01,d.z));
  return mix(r,1.,roundness);
}
vec3 turnRock(vec3 v,float a,float s){
  v.xy=rot(a+s*8.)*v.xy;
  v.yz=rot(a*.61-s*12.)*v.yz;
  return v;
}
`,cu=At+uu+`
attribute vec4 centerSize,state,phase;
varying vec3 localP,radial,worldP;
varying vec4 geology;
varying float opacity,detailWeight;
uniform vec2 res;
void main(){
  float seedV=state.x;
  float roundness=phase.z;
  vec3 d=position;
  localP=mineral(d,seedV);
  float shape=fbm4(localP*2.8);
  vec3 v=turnRock(d,state.y,seedV)*surfaceAt(d,seedV,shape,roundness);
  radial=mat3(modelMatrix)*v;
  worldP=(modelMatrix*vec4(centerSize.xyz+centerSize.w*v,1.)).xyz;
  geology=vec4(state.z,state.w,shape,roundness);
  opacity=phase.y;
  float distanceToEye=max(.01,-(modelViewMatrix*vec4(centerSize.xyz,1.)).z);
  detailWeight=smoothstep(7.,62.,centerSize.w*res.y*projectionMatrix[1][1]*.5/distanceToEye);
  gl_Position=projectionMatrix*viewMatrix*vec4(worldP,1.);
}`,hu=At+`
varying vec3 localP,radial,worldP;
varying float opacity,detailWeight;
varying vec4 geology;
uniform vec3 furnace;
uniform float timeSince;
void main(){
  vec3 p=localP;
  float metal=1.-step(.45,abs(geology.x-1.));
  float ice=1.-step(.45,abs(geology.x-2.));
  float mantle=step(2.5,geology.x);
  float heat=geology.y;
  float ageV=timeSince*.085;
  vec3 flow=p*3.8+.63*warp(p*4.3+ageV)+.34*warp(p*9.-ageV*.6);
  // Filter the highlights and veins once a facet covers only a few pixels.
  float fine=detailWeight;
  float grain=mix(.48,fbm4(p*14.),fine);
  float strata=sin(p.y*63.+18.*geology.z+grain*8.);
  float relief=grain+.05*strata*fine;
  vec3 face=normalize(cross(dFdx(worldP),dFdy(worldP)));
  vec3 n=normalize(mix(face,normalize(radial),mix(.62,.19,fine)+.77*geology.w*fine));
  vec3 dp=dFdx(worldP),dq=dFdy(worldP);
  vec3 slope=cross(dq,n)*dFdx(relief)+cross(n,dp)*dFdy(relief);
  n=normalize(n-.0023*fine*slope/max(1.e-8,abs(dot(dp,cross(dq,n)))));
  float ore=smoothstep(.41,.67,relief);
  vec3 base=mix(vec3(.052,.045,.057),vec3(.54,.32,.20),ore);
  base=mix(base,vec3(.12,.21,.24),smoothstep(.52,.69,geology.z)*.94);
  base=mix(base,mix(vec3(.086,.098,.126),vec3(.52,.54,.59),ore),metal);
  base=mix(base,mix(vec3(.055,.23,.35),vec3(.81,.96,1.),ore),ice);
  base*=1.-.7*mantle;
  vec3 view=normalize(cameraPosition-worldP);
  float rim=pow(1.-sat(dot(n,view)),3.);
  float diffuse=max(0.,dot(n,lightDir));
  float shine=pow(max(0.,dot(n,normalize(view+lightDir))),mix(19.,74.,metal));
  vec3 toFire=furnace-worldP;
  float bounce=max(0.,dot(n,normalize(toFire)))/(1.+dot(toFire,toFire)*1.7);
  vec3 color=base*(vec3(.19,.23,.32)+vec3(1.72,1.61,1.49)*diffuse);
  color+=vec3(.48,.72,1.)*(rim*(.13+.55*ice+.24*metal)+shine*fine*(.13+1.65*metal+.89*ice));
  color+=vec3(1.,.22,.039)*base*bounce*(1.1+4.*exp(-timeSince*.061));
  float seam=abs(fbm4(flow+vec3(0.,ageV*.63,0.))-.5+.093*(grain-.5));
  float plates=fbm4(flow*.72+warp(p*8.-ageV)*.25);
  float crust=smoothstep(.018,.17,seam+.16*grain-.074*heat+.23*(plates-.45));
  float channel=mix(.1,exp(-seam*54.),fine);
  float lava=smoothstep(.18,1.13,heat)*(1.-crust)*(.29+.27*mantle+.44*heat);
  float liquid=sat(mix(.22*heat,lava,fine)+channel*heat*.85);
  color=mix(color,vec3(.55,.017,.002),liquid);
  color+=vec3(1.27,.158,.01)*liquid*liquid+vec3(2.55,.92,.13)*liquid*(channel+.09*lava);
  gl_FragColor=vec4(color,opacity);
}`,_0=At+uu+`
attribute vec4 body,normalSize,rotation,pulse;
uniform vec2 res;
varying vec4 tint;
varying float ring;
void main(){
  float s=rotation.x,t=pulse.x,size=normalSize.w;
  vec3 d=normalSize.xyz;
  d.yz=rot(-rotation.y*.61+s*12.)*d.yz;
  d.xy=rot(-rotation.y-s*8.)*d.xy;
  vec3 n=turnRock(d,rotation.z,s);
  float radius=surfaceAt(d,s,fbm4(mineral(d,s)*2.8),rotation.w);
  vec3 p=body.xyz+n*(body.w*(radius+.012)+size*.12);
  float id=float(gl_VertexID);
  float power=smoothstep(.006,.17,size);
  float diameter=size*(2.2+3.8*sqrt(t));
  ring=-1.;
  if(id==0.){
    ring=sqrt(t);
    tint=vec4(vec3(2.7,.48,.048)+vec3(1.6,1.3,.68)*exp(-t*9.),
              (.25+.72*power)*exp(-3.8*t)*(1.-t));
  }else{
    vec3 side=normalize(cross(n,abs(n.y)<.9?vec3(0,1,0):vec3(1,0,0)));
    float az=id*2.39996+pulse.y;
    vec3 tangent=cos(az)*side+sin(az)*cross(n,side);
    float v=hash(vec2(id,pulse.y)),f=min(1.,t*(1.+1.2*v));
    p+=size*(tangent*f*(1.3+3.4*v)+n*(.42+hash(vec2(pulse.y,id))*2.9)*4.*f*(1.-f));
    diameter=size*(.045+.11*v);
    tint=vec4(mix(vec3(3.7,1.6,.41),vec3(2.,.18,.014),f),
      smoothstep(0.,.08,f)*(1.-f)*(.38+power)*step(id,8.+power*56.));
  }
  vec4 eye=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*eye;
  gl_PointSize=clamp(diameter*res.y*projectionMatrix[1][1]*.5/max(.01,-eye.z),id==0.?6.:1.,320.);
}`,M0=`
varying vec4 tint;
varying float ring;
void main(){
  float r=length(gl_PointCoord-.5)*2.;
  float glow=exp(-r*r*5.);
  if(ring>=0.)glow+=.62*exp(-abs(r-.79*ring)*32.)+1.8*exp(-r*r*31.);
  gl_FragColor=vec4(tint.rgb,tint.a*glow*(1.-smoothstep(.8,1.,r)));
}`,b0=At+`
attribute vec4 source,drift;
uniform float timeSince;
varying vec4 tint;
void main(){
  float t=timeSince;
  float temp=source.w*exp(-t*drift.w)*(1.-smoothstep(42.,55.,t));
  vec4 eye=modelViewMatrix*vec4(source.xyz+drift.xyz*t,1.);
  gl_Position=projectionMatrix*eye;
  gl_PointSize=clamp((2.3+source.w*5.6)*5./max(.1,-eye.z),.75,21.);
  tint=vec4(mix(vec3(.57,.11,.041),vec3(3.5,.49,.02)+vec3(.64,.79,.17)*temp,temp),
    smoothstep(0.,.55,t)*min(1.,temp*1.54)*(.7+.3*sin(source.x*52.+t*1.4)));
}`,S0=`
varying vec4 tint;
void main(){
  float r=length(gl_PointCoord-.5)*2.;
  gl_FragColor=vec4(tint.rgb,tint.a*(exp(-r*r*16.)+.19*exp(-r*r*3.4)));
}`,w0=At+`
attribute vec4 anchor,plume;
uniform float timeSince;
varying vec4 tint;
varying float id;
void main(){
  vec4 eye=modelViewMatrix*vec4(anchor.xyz,1.);
  gl_Position=projectionMatrix*eye;
  gl_PointSize=clamp(anchor.w*res.y*projectionMatrix[1][1]/max(.1,-eye.z),1.,720.);
  float hot=plume.x;
  id=plume.y;
  tint=vec4(mix(vec3(.37,.33,.39),vec3(1.57,.29,.039),sat(hot)),
    (.12+.28*hot)*plume.z*smoothstep(.04,.84,timeSince)*smoothstep(.16,1.,-eye.z));
}`,T0=At+`
varying vec4 tint;
varying float id;
uniform float timeSince;
void main(){
  vec2 q=2.*gl_PointCoord-1.;
  float r=dot(q,q);
  if(r>1.)discard;
  float cloud=fbm4(vec3(q*2.6+id*11.,id*35.+timeSince*.091));
  gl_FragColor=vec4(tint.rgb,tint.a*sq(1.-r)*smoothstep(.23,.78,cloud));
}`,ha=class{constructor(t,e,n){this.root=Ae(t),this.surface=n,this.u={...e,timeSince:{value:0},furnace:{value:new I}},this.mat=Et(this.u,hu,{},cu),this.bins=[];for(let r of[1,5,12,22]){let o=r===22,a=zt(this.root,new Oe,o?Et(this.u,hu,Ke,cu):this.mat,o?4:1);a.layers.set(1),a.frustumCulled=!1,a.userData.detail=r,this.bins.push(a)}let s=(r,o,a,c,l)=>{let h={position:[new Float32Array(r*3),3]};for(let d of o)h[d]=[new Float32Array(r*4),4];let u=pn(this.root,this.u,h,a,c,l);return u.layers.set(1),u};this.haze=s(220,["anchor","plume"],`uniform vec2 res;
`+w0,T0,6),this.spray=s(18500,["source","drift"],b0,S0,7),this.bursts=new En(new Oe,Et(this.u,M0,Ge,_0)),this.bursts.frustumCulled=!1,this.bursts.layers.set(1),this.bursts.renderOrder=8,this.root.add(this.bursts)}prepareBursts(t){let e=this.bursts;if(e.visible=t>0,t>(e.userData.capacity||0)){e.geometry.dispose();let n=e.geometry=new Oe,s=e.userData.capacity=2**Math.ceil(Math.log2(Math.max(32,t)));n.setAttribute("position",new we(new Uint8Array(195),3));for(let r of["body","normalSize","rotation","pulse"])n.setAttribute(r,new sn(new Float32Array(s*4),4).setUsage(na))}return e.geometry.instanceCount=t,e.geometry.attributes}reserve(t,e){if(t.userData.capacity>=e)return;let n=t.userData.capacity=2**Math.ceil(Math.log2(Math.max(16,e)));t.geometry.dispose();let s=t.geometry=new Oe;s.setAttribute("position",new ze(1,t.userData.detail).attributes.position);for(let r of["centerSize","state","phase"])s.setAttribute(r,new sn(new Float32Array(n*4),4).setUsage(na))}update(t,e){this.root.visible=!0;let n=this.u.timeSince.value=t.time,s=et(0,8,t.settled),r=t.largest,o=et(8,12,t.settled),a=1+s*(1/r.radius-1),c=t.focus;this.u.furnace.value.copy(r.pos).sub(c).multiplyScalar(a),this.root.localToWorld(this.u.furnace.value);let l=this.prepareBursts(t.bodies.reduce((y,x)=>y+x.impacts.length,0)),h=0,u=this.surface?.quaternion.clone().invert().multiply(this.root.quaternion),d=u?.clone().invert(),{anchor:p,plume:g}=this.haze.geometry.attributes,{source:v,drift:m}=this.spray.geometry.attributes,f=this.spray.visible=n<55,b=0;for(let y of this.bins)this.reserve(y,y.userData.detail<10?t.bodies.length:y.userData.detail===12?64:1),y.geometry.instanceCount=0;for(let y of t.bodies){let x=y===r,T=y.radius*a,A=y.seed,C=(y.pos.x-c.x)*a,L=(y.pos.y-c.y)*a,_=(y.pos.z-c.z)*a,S=x?s:0,N=T*(y.satellite?1:et(0,.72,n))*(x?1+.021*s*(1-o):1);for(let z of y.impacts){let X=z.n,$=y.angle;x&&e&&u&&(z.local??=X.clone().applyQuaternion(u),X=z.local.clone().applyQuaternion(d),$=z.angle),l.body.setXYZW(h,C,L,_,N),l.normalSize.setXYZW(h,X.x,X.y,X.z,z.size*a),l.rotation.setXYZW(h,A,z.angle,$,S),l.pulse.setXYZW(h++,(n-z.time)/z.life,z.time*9+A,0,0)}if(x&&e&&o>=1)continue;let V=this.bins[x&&e?3:T>.32?2:T>.065?1:0].geometry,P=V.instanceCount++,{centerSize:D,state:F,phase:R}=V.attributes,B=Math.max(y.heat,x?s*1.08:0);if(D.setXYZW(P,C,L,_,N),F.setXYZW(P,A,y.angle,y.kind,B),R.setXYZW(P,0,x?1-o:1,S,0),T>.078&&b<p.count){let z=T*(2.42+Math.min(3,n*.14))+.16;p.setXYZW(b,C,L,_,z),g.setXYZW(b++,B,A,(.19+.81*Math.exp(-n*.05))*(x?1-o:1),0)}}for(let y of Object.values(l))y.isInstancedBufferAttribute&&(y.needsUpdate=!0);for(let y of this.bins){y.visible=y.geometry.instanceCount>0;for(let x of["centerSize","state","phase"])y.geometry.attributes[x].needsUpdate=!0}if(this.haze.geometry.setDrawRange(0,b),p.needsUpdate=g.needsUpdate=!0,f&&t!==this.previous){let y=ce(t.seed+379),x=t.jets;for(let T=0;T<v.count;T++){let A=x[T%x.length],C=y()*.24,L=y()**3;v.setXYZW(T,A[0]+(y()-.5)*C,A[1]+(y()-.5)*C,A[2]+(y()-.5)*C,.16+.97*y()**3);let _=.67+L*2.8;m.setXYZW(T,A[3]*_+(y()-.5)*C,A[4]*_+(y()-.5)*C,A[5]*_+(y()-.5)*C,.081+.1*y())}v.needsUpdate=m.needsUpdate=!0}this.spray.position.copy(c).multiplyScalar(-a),this.spray.scale.setScalar(a),this.previous=t}};var A0=At+`
uniform float orbitClock;
attribute vec4 origin,orbit,spin;
varying vec3 rock,oriented;
varying float heat;
void main(){
  float t=max(0.,orbitClock-orbit.x);
  vec3 n=origin.xyz;
  vec3 x=normalize(cross(n,abs(n.y)<.93?vec3(0,1,0):vec3(1,0,0)));
  vec3 side=x*cos(orbit.y)+cross(n,x)*sin(orbit.y);
  float a=orbit.z;
  float rate=sqrt(.32/(a*a*a));
  float angle=rate*t*smoothstep(0.,2.8,t);
  float lift=1.-exp(-t*(.55+spin.w));
  float radius=mix(origin.w,a+.046*sin(angle*2.+spin.z),lift);
  vec3 center=(n*cos(angle)+side*sin(angle))*radius;
  heat=exp(-t*.42);
  rock=position+spin.xyz*5.;
  vec3 v=position*(.66+.6*abs(spin.xyz))*(.69+.57*nv(rock*2.7));
  t*=.045/(orbit.w+.044);
  v.xy=rot(spin.y*t*.63)*v.xy;
  v.yz=rot(spin.x*t*.51)*v.yz;
  oriented=mat3(modelMatrix)*v;
  float size=orbit.w*smoothstep(0.,.57,t);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(center+size*v,1.);
}`,E0=At+`
varying vec3 rock,oriented;
varying float heat;
void main(){
  vec3 normalV=normalize(cross(dFdx(oriented),dFdy(oriented)));
  float grain=fbm4(rock*7.);
  float veins=exp(-49.*abs(grain-.54));
  vec3 stone=mix(vec3(.056,.044,.056),vec3(.58,.45,.38),grain);
  vec3 c=stone*(.21+1.51*max(0.,dot(normalV,lightDir)));
  c+=vec3(2.17,.47,.038)*(grain+veins)*heat;
  gl_FragColor=vec4(c,1.);
}`,ua=class{constructor(t,e,n){this.host=t,this.surface=n,this.uniforms={...e,orbitClock:{value:0}},this.material=Et(this.uniforms,E0,{},A0),this.reset()}reset(){this.sim=this.after=null,this.view=new tn,this.field&&(this.field.root.visible=!1,this.field.previous=null),this.batches=[],this.count=0,this.clock=0,this.tick(0),this.rocks&&(this.rocks.geometry.instanceCount=0)}reserve(t){if(this.capacity>=t)return;this.capacity=2**Math.ceil(Math.log2(Math.max(128,t)));let e=new ze(1,1),n=new Oe;n.setAttribute("position",e.attributes.position);for(let s of["origin","orbit","spin"]){let r=new Float32Array(this.capacity*4);this.rocks&&r.set(this.rocks.geometry.attributes[s].array),n.setAttribute(s,new sn(r,4))}this.rocks?(this.rocks.geometry.dispose(),this.rocks.geometry=n):(this.rocks=zt(this.host,n,this.material,1),this.rocks.frustumCulled=!1,this.rocks.layers.set(1))}add(t,e,n=1,s=Math.floor(Math.random()*2147483647),r=this.clock){if(!t){this.breakApart(s);return}let o=Math.ceil(6+9*e*e);this.reserve(this.count+o);let{origin:a,orbit:c,spin:l}=this.rocks.geometry.attributes,h=ce(s),u=le*h();this.batches.push([t.toArray(),e,n,s,r]);let d=t;for(let p=0;p<o;p++){let g=this.count++,v=u+(h()-.5)*(.055+.42*h()**4),m=1.21+h()*.65,f=p===0&&h()<.16*e,b=.005+.017*h()**3+(f?.038+.019*e:0);a.setXYZW(g,d.x,d.y,d.z,n),c.setXYZW(g,r,v,m,b),l.setXYZW(g,h()*2-1,h()*2-1,h()*2-1,h())}a.needsUpdate=c.needsUpdate=l.needsUpdate=!0,this.rocks.geometry.instanceCount=this.count,this.rocks.visible=!0}breakApart(t){let e=[];if(this.count){let{origin:n,orbit:s,spin:r}=this.rocks.geometry.attributes;for(let o=0;o<this.count;o++){let a=new I().fromBufferAttribute(n,o),l=a.clone().cross(Math.abs(a.y)<.93?new I(0,1,0):new I(1,0,0)).normalize().applyAxisAngle(a,s.getY(o)),h=this.clock-s.getX(o),u=s.getZ(o),d=Math.sqrt(.32/u**3),p=d*h*et(0,2.8,h),g=.55+r.getW(o),v=1-Math.exp(-h*g),m=ye(n.getW(o),u+.046*Math.sin(p*2+r.getZ(o)),v),f=a.clone().multiplyScalar(Math.cos(p)).addScaledVector(l,Math.sin(p)),b=l.multiplyScalar(Math.cos(p)).addScaledVector(a,-Math.sin(p)).multiplyScalar(d*m*et(0,2.8,h)).addScaledVector(f,g*(u-m)),y=.5+.5*r.getX(o);if(h<.8){let x=new I().fromBufferAttribute(r,o);f.addScaledVector(x,.16*(1-h/.8)).normalize(),b.addScaledVector(x,.22)}e.push(ca(f.multiplyScalar(m),b,s.getW(o),y<.3?1:0,y,Math.exp(-h*.42)))}}if(this.after){let n=this.after.largest;for(let s of this.after.bodies)s===n||s.pos.distanceTo(n.pos)>120*n.radius||(s.pos.sub(n.pos).multiplyScalar(1/n.radius).applyQuaternion(this.view),s.vel.sub(n.vel).multiplyScalar(1/n.radius).applyQuaternion(this.view),s.impacts.length=0,e.push(s));this.after=null}this.batches=[],this.view.identity(),this.sim=new Cs(t,e),this.tick(0)}rotate(t,e){this.view.premultiply(new tn().setFromEuler(new nn(e,t,0))).normalize()}tick(t){this.clock+=t,this.uniforms.orbitClock.value=this.clock,this.rocks&&(this.rocks.visible=!this.sim&&this.count>0);let e=this.sim||this.after;e&&(e.advance(t),this.sim&&(this.count=e.bodies.length),this.field??=new ha(this.host,this.uniforms,this.surface),this.field.root.quaternion.copy(this.view),this.field.update(e,!!this.after))}snapshot(){return{clock:this.clock,batches:this.batches,view:this.view.toArray(),simulation:this.sim?.snapshot(),survivors:this.after?.snapshot()}}restore(t,e){this.reset(),Number.isFinite(t?.clock)&&(this.clock=Math.max(0,t.clock));for(let n of Array.isArray(t?.batches)?t.batches:[]){if(!Array.isArray(n))continue;let[s,r,o,a,c]=n;!Array.isArray(s)||s.length!==3||!s.every(Number.isFinite)||![r,o,a,c].every(Number.isFinite)||r<=0||r>4||this.add(new I().fromArray(s).normalize(),r,o,a,c)}e?(this.sim=Cs.restore(t?.simulation),this.sim||this.breakApart(7317)):this.after=Cs.restore(t?.survivors),t?.view?.length===4&&Array.isArray(t.view)&&t.view.every(Number.isFinite)&&this.view.fromArray(t.view).normalize(),this.tick(0)}};var We=512,On=256,Gi=.047*3.8,Hi=Gi*3.25;function du(i){let t="";for(let e=0;e<i.length;e+=4096)t+=String.fromCharCode(...i.subarray(e,e+4096));return btoa(t)}function fu(i,t){if(typeof i!="string"||!i||i.length>18e4)return!1;try{let e=atob(i);if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return!0}catch{return!1}}var da=class{constructor(){this.data=new Uint8Array(We*On),this.texture=new Ln(this.data,We,On,Fi),this.texture.wrapS=Zn,this.texture.magFilter=this.texture.minFilter=Me,this.dry=new Uint8Array(We*On),this.dryTexture=new Ln(this.dry,We,On,Fi),this.dryTexture.wrapS=Zn,this.dryTexture.magFilter=this.dryTexture.minFilter=Me,this.clear()}clear(){this.data.fill(192),this.encoded="",this.texture.needsUpdate=!0,this.dry.fill(0),this.dryEncoded="",this.dryTexture.needsUpdate=!0}stamp({n:t,radius:e,manual:n},s=!1){let r=Math.atan2(t.z,t.x),o=n?je.clamp((e/Gi-1)/3,0,1):0,a=n&&e>Hi,c=Math.sqrt(o);for(let l=0;l<On;l++){let h=((l+.5)/On-.5)*Math.PI,u=Math.sin(h)*t.y,d=Math.cos(h)*Math.hypot(t.x,t.z);if(!(u+d<1-e*e*.72))for(let p=0;p<We;p++){let g=u+d*Math.cos(((p+.5)/We-.5)*2*Math.PI-r),v=Math.sqrt(Math.max(0,2-2*g))/e,m=l*We+p;if(v>1.2)continue;let f=Math.max(0,1-v*v/.89)**(1.6-.55*c),b=((p+.5)/We-.5)*2*Math.PI,y=Math.cos(h)*Math.cos(b),x=Math.sin(h),T=Math.cos(h)*Math.sin(b),A=Math.sin(47*y+33*x-29*T)*Math.cos(57*T-38*x+15*y);if(a){let N=1-je.smoothstep(v+.038*A,1.015,1.155);this.dry[m]=Math.max(this.dry[m],Math.round(N*255))}if(s)continue;let C=.97+.046*A,L=(.41+.23*A+.12*Math.sin(94*x+63*T))*Math.exp(-(((v-C)/.135)**2)),_=c*Math.sin(v*32+A*1.8)*v*f,S=n?L*(34+64*c)-(f+.135*_)*(34+100*c+36*o):6*(L-f);this.data[m]=Math.round(je.clamp(this.data[m]+S,0,255))}}a&&(this.dryTexture.needsUpdate=!0,this.dryEncoded=null),s||(this.texture.needsUpdate=!0,this.encoded=null)}sample(t,e){let n=(Math.atan2(t.z,t.x)/(2*Math.PI)+.5)*We-.5,s=je.clamp((Math.asin(je.clamp(t.y,-1,1))/Math.PI+.5)*On-.5,0,On-1),r=Math.floor(n),o=Math.floor(s),a=n-r,c=l=>e[l*We+(r+We)%We]*(1-a)+e[l*We+(r+1)%We]*a;return je.lerp(c(o),c(Math.min(o+1,On-1)),s-o)}height(t){let e=this.sample(t,this.data)-192;return e*48e-5-.228*(Math.max(0,-e-34)/158)**1.5+.032*(Math.max(0,e-20)/43)**2}surfaceRadius(t,e,n,s){let r=this.height(t);if(r>=0||n<=0||s<=1)return 1+r;let o=(h,u,d)=>je.smoothstep(d,h,u),a=2,c=this.sample(t,this.dry)/255;for(let h of e){let u=h.radius,d=t.distanceTo(h.n)/u;if(d>1.65)continue;let p=o(.08,.28,(u/Gi-1)/3),v=(.78+(1.23+.3*o(.22,.72,u)-.78)*o(0,5,h.t))*(1-o(26,115,h.t));c=Math.max(c,p*o(0,.55,h.t)*o(0,.2,v)*(1-o(v-.09,v+.05,d))),d<1.08&&(a=Math.min(a,(h.t-34*p-12)/(48+Math.min(45,u*108))-Math.max(0,1-d)))}let l=o(-.12,.14,a)*o(1,2,s)*o(0,.3,n)*(1-c);return 1+r*(1-l)}deform(t){let e=t.attributes.position,n=t.userData.base??=e.array.slice(),s=new I;for(let r=0;r<e.count;r++)s.fromArray(n,r*3),s.multiplyScalar(1+this.height(s)),e.setXYZ(r,s.x,s.y,s.z);e.needsUpdate=!0,t.computeVertexNormals(),t.computeBoundingSphere()}encode(){return this.encoded??=du(this.data)}encodeDry(){return this.dryEncoded??=du(this.dry)}restore(t,e){this.clear(),fu(t,this.data)&&(this.encoded=t),fu(e,this.dry)&&(this.dryEncoded=e)}recoverDryBasins(){let t=new I,e=new I,n=new I,s=[];for(let r=0;r<this.data.length;r++)this.data[r]<=40&&s.push(r);s.sort((r,o)=>this.data[r]-this.data[o]);for(let r of s){if(this.dry[r])continue;let o=((r%We+.5)/We-.5)*2*Math.PI,a=((Math.floor(r/We)+.5)/On-.5)*Math.PI;t.set(Math.cos(a)*Math.cos(o),Math.sin(a),Math.cos(a)*Math.sin(o)),e.set(-Math.sin(o),0,Math.cos(o));let c=[];for(let l=0;l<12;l++){let h=.38;for(;h<.66&&this.height(n.copy(t).applyAxisAngle(e,h))<-.008;)h+=.02;c.push(h),e.applyAxisAngle(t,Math.PI/6)}c.sort((l,h)=>l-h),!(c[3]<.45)&&this.stamp({n:t,manual:!0,radius:Math.min(.72,Math.max(.59,c[6]*1.19))},!0)}}},dr=`
uniform sampler2D relief;
float reliefHeight(vec3 p){
  return texture2D(relief,vec2(atan(p.z,p.x)/6.2831853,asin(clamp(p.y,-1.,1.))/3.14159265)+.5).r*255.-192.;
}
float archivedDamage(vec3 p){
  return smoothstep(.5,29.,-reliefHeight(p));
}`,Rs=dr+`
uniform mat3 objectLight;
float displacement(vec3 p){
  return reliefHeight(normalize(objectLight*(vec3(p.xy,200000.))))*.28;
}`,ei=150;function fr(i=16){let t=new Ln(new Float32Array(i*8),2,i,rn,fn);return t.needsUpdate=!0,t}function fa(i,t){return i.value.image.height<t&&(i.value.dispose(),i.value=fr(2**Math.ceil(Math.log2(t)))),i.value.needsUpdate=!0,i.value.image.data}var Zl=`
uniform highp sampler2D scarRows;
uniform int scarCount;
vec4 scarAt(int i){return texelFetch(scarRows,ivec2(0,i),0);}
float widthAt(int i){return texelFetch(scarRows,ivec2(1,i),0).x;}
// Planet-fixed atmospheric damage survives rotation and save/restore.
uniform int weatherCount;
float atmosphereGap(vec3 q){
  float gap=0.;
  for(int i=0;i<weatherCount;i++){
    vec4 hit=scarAt(i);
    float radius=min(.78,widthAt(i)*1.55)*smoothstep(0.,1.7,hit.w);
    float d=distance(q,hit.xyz);
    if(d>=radius)continue;
    float edge=d/radius+.095*(sin(71.*q.x+47.*q.z)*sin(53.*q.y-38.*q.z));
    gap=max(gap,(1.-smoothstep(.71,.95,edge))*(1.-smoothstep(95.,${ei}.0,hit.w)));
  }
  return gap;
}
float cooling(float seconds){return 1.-smoothstep(22.,${ei}.0,seconds);}
`,Bn=Zl+`
uniform sampler2D aridMap;
float aridity(vec3 q){
  vec2 uv=vec2(atan(q.z,q.x)/6.2831853,asin(clamp(q.y,-1.,1.))/3.14159265)+.5;
  return textureLod(aridMap,uv,0.).r;
}
float boilPower(float radius){
  return smoothstep(.08,.28,(radius-${Gi})/${Gi*3});
}
// The evaporation front outruns the molten floor and retreats as it cools.
float boilFront(float radius,float seconds){
  float reach=1.23+.30*smoothstep(.22,.72,radius);
  return mix(.78,reach,smoothstep(0.,5.,seconds))*(1.-smoothstep(26.,115.,seconds));
}
float heatZone(vec3 q){
  float heat=0.;
  for(int i=0;i<scarCount;i++){
    vec4 hit=scarAt(i);
    if(hit.w>115.)break;
    float r=widthAt(i),power=boilPower(r);
    if(power==0.)continue;
    float d=distance(q,hit.xyz)/r;
    float front=boilFront(r,hit.w);
    heat=max(heat,power*smoothstep(.0,.55,hit.w)*smoothstep(.0,.2,front)*
      (1.-smoothstep(front-.09,front+.05,d)));
  }
  return heat;
}
float floodPhase(float d,float seconds,float radius){
  float travel=48.+min(45.,radius*108.);
  return (seconds-12.)/travel-(1.-clamp(d,0.,1.));
}
float basinPhase(vec3 q){
  float phase=2.;
  for(int i=0;i<scarCount;i++){
    vec4 hit=scarAt(i);
    float radius=widthAt(i);
    float d=distance(q,hit.xyz)/radius;
    if(d<1.08)phase=min(phase,floodPhase(d,hit.w-34.*boilPower(radius),radius));
  }
  return phase;
}`;var pa=class{constructor(){this.reset()}reset(t=0){this.loss=Number.isFinite(t)?Xt(t):0,this.sea=0,this.cloud=0}impact(t,e,n,s){let r=Xt((t.radius/Gi-1)/3),o=et(1,2,n),a=s.reduce((u,d)=>u+(d.condensate||0)*(1-et(42,138,d.t)),0),c=Math.max(0,e-this.loss-a)*o;t.initialSea=c;let l=Math.min(c,.009+.3*r**1.65)*et(.08,.28,r),h=t.radius>Hi?.235*r**2:.025*et(.4,.75,r);t.escaped=Math.min(l,h),t.condensate=l-t.escaped,this.loss+=t.escaped}sample(t,e){let n=t-this.loss,s=0;for(let r of e){let o=et(0,13,r.t),a=(r.condensate||0)*(1-et(42,138,r.t));n+=(r.escaped||0)*(1-o)-a*o,s+=o*(a+(r.escaped||0)*(1-et(12,66,r.t)))}this.sea=Xt(n,0,t),this.cloud=Xt(s*8)}};var ma=999,C0=`
uniform float elapsed,firstBatch,span,flight,salt;
#ifdef CITY
uniform float waterHit,fallDepth;
#else
uniform float strength;
uniform vec2 drift;
#endif
varying vec4 tint;
varying vec2 slant;
vec3 random3(uint id){
  uvec3 v=uvec3(id)*uvec3(1597334677u,3812015801u,2798796415u);
  v=(v^(v>>16u))*uvec3(2246822519u,3266489917u,668265263u);
  return vec3(v^(v>>13u))*(1./4294967296.);
}
void main(){
  float batch=firstBatch+float(gl_InstanceID);
  uint id=uint(batch)*8192u+uint(gl_VertexID)+uint(salt);
  vec3 r=random3(id),k=random3(id+15004517u);
  float birth=(batch+r.z)*span/999.;
  float t=(elapsed-birth)/(flight*(.31+.69*k.x));
  if(t<=0.||t>=1.){
    gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
  }
  // Jets share a bearing but split and fan out as the curtain cools.
  float jet=floor(r.x*37.);
  float az=jet*2.39996+salt*.0001+.31*sin(13.*jet+salt)+(r.y-.5)*(.04+.53*k.z*k.z);
  vec2 axis=vec2(cos(az),sin(az));
  float energy=(1.-.65*birth/span)*(.62+.38*sin(jet*17.));
  float arc=4.*t*(1.-t);
  float reach=(.19+1.85*k.y)*energy;
  float loft=(.09+1.21*k.x*k.x)*energy;
  // Launch bearing stays fixed. Only the shard silhouette can tumble.
  float roll=6.283185*r.y+(elapsed-birth)*(k.y-.5)*3.;
  slant=vec2(cos(roll),sin(roll));
  vec2 path=axis*(.05*k.y+reach*t);
  #ifdef CITY
    // Solve the parabola for the chosen apex and a buried endpoint.
    float rise=sqrt(loft);
    float vertical=rise-t*(rise+sqrt(loft+fallDepth));
    vec3 p=vec3(path,loft-vertical*vertical);
    float water=waterHit;
  #else
    // A simultaneous expanding sheet across the footprint, not a nozzle.
    float launch=.11*sqrt(r.z);
    vec2 spread=(axis*(launch+.58*reach*t)+drift*t*.15)*strength;
    // Vary the launch energy within each jet to break up the common apex.
    float loftScale=.27+.96*pow(r.y,2.)+.37*pow(k.z,6.);
    float radius=1.004+.39*loft*loftScale*arc*strength-.34*t*t*t*t;
    vec3 p=normalize(vec3(spread,1.))*radius-vec3(0.,0.,1.);
    float water=0.;
  #endif
  vec4 eye=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*eye;
  float chunk=smoothstep(.973,1.,k.z);
  float hot=smoothstep(.88,.99,r.z)*(1.-smoothstep(.08,.85,t));
  vec3 grit=mix(vec3(.068,.041,.033),vec3(.62,.38,.21),k.y*k.y);
  vec3 lava=mix(vec3(1.2,.095,.006),vec3(3.,1.52,.32),r.y);
  vec3 color=mix(grit,lava,hot);
  color=mix(color,mix(vec3(.09,.36,.54),vec3(.84,.96,1.),r.y),water);
  float opacity=.032+.16*smoothstep(.88,.99,r.z)+.43*chunk+.044*water;
  #ifndef CITY
    opacity*=mix(.24,.85,max(chunk,hot));
    float landing=smoothstep(.15,.32,t)*(1.-smoothstep(.0,.022,abs(radius-1.)));
    color+=vec3(1.5,.36,.04)*landing*(.06+chunk);
  #endif
  tint=vec4(color,opacity);
  gl_PointSize=1.+chunk*(1.6+2.2*r.y)+hot*1.2;
}`,R0=`
varying vec4 tint;
varying vec2 slant;
void main(){
  vec2 q=gl_PointCoord-.5;
  float edge=abs(dot(q,slant))+.62*abs(dot(q,vec2(-slant.y,slant.x)));
  gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.17,.49,edge)));
}`;function ga(i,t,e=!1){let n=e?3.8:.1,s=e?2.7:5.5,r=new Oe;r.setAttribute("position",new we(new Uint8Array(3*(e?678:4540)),3)),r.boundingSphere=new _n(new I,e?3:6);let o={...t,firstBatch:{value:0},span:{value:n},flight:{value:s},salt:{value:0}},a=new En(r,Et(o,R0,{...Ke,defines:e?{CITY:1}:{}},C0));return a.visible=!1,a.frustumCulled=!1,a.renderOrder=e?10:8,i.add(a),{cloud:a,reset(){o.salt.value=Math.floor(Math.random()*1e6),a.visible=!1},update(c){let l=Math.max(0,Math.min(ma,Math.floor((c-s)*ma/n))),h=Math.max(0,Math.min(ma,Math.ceil(c*ma/n)));o.firstBatch.value=l,r.instanceCount=h-l,a.visible=h>l}}}var P0=`
uniform vec3 planetOffset;
uniform float releaseAt,clockTime,seedValue,launchSpan,contact;
varying vec4 tint;
void main(){
  float id=float(gl_VertexID/4);
  float tail=float(gl_VertexID%4);
  float wide=smoothstep(6.,42.,length(modelViewMatrix[3].xyz));
  vec3 r=fract(sin((id+seedValue)*vec3(13.19,77.31,41.53))*17351.);
  float t=clockTime-launchSpan*r.y*r.y-tail*mix(.0015,.063,wide);
  if(t<0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
  // A narrow fan of bound ejecta shares a plane through the impact.
  // Spread in orbital period stretches the fan into a ring before reentry.
  if(int(id)%12==0){
    if(tail>0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    float flight=max(0.,t-releaseAt);
    t=min(t,releaseAt);
    float heading=seedValue+.068*(r.y-.5);
    vec3 tangent=vec3(cos(heading),sin(heading),0.);
    float a=1.19+.37*r.z;
    float rate=sqrt(.32/(a*a*a));
    float end=300.+200.*r.x;
    float landed=t-end;
    if(landed>=0.){landed+=flight;flight=0.;}
    if(landed>=.62){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    float altitude=(a-1.)*smoothstep(0.,6.,t)*(1.-smoothstep(end-42.,end,t));
    float phase=rate*min(t,end);
    float radius=mix(contact,1.,smoothstep(0.,1.,t))+altitude*(1.-.16*cos(phase))+.006*smoothstep(end-2.,end,t);
    vec3 p=planetOffset+radius*(vec3(0.,0.,cos(phase))+tangent*sin(phase));
    p+=flight*radius*rate*(tangent*cos(phase)-vec3(0.,0.,sin(phase)));
    vec4 eye=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp((1.4+2.9*r.x)*sqrt(5./max(.1,-eye.z)),1.3,7.);
    float hot=max(exp(-t*.18),smoothstep(end-15.,end,t));
    tint=vec4(mix(vec3(.58,.76,1.),vec3(2.,.57,.13),hot),.52+.36*r.z);
    if(landed>=0.){
      float f=landed/.62;
      gl_PointSize*=1.+(2.+4.*r.x)*sqrt(f);
      tint=vec4(3.1,.67,.11,(1.-f)*(1.-f)*(.65+r.x));
    }
    return;
  }
  float jet=floor(r.x*17.);
  float angle=jet*2.4+seedValue+.23*(r.y-.5);
  float up=.28+.67*fract(jet*.618)+.04*r.z;
  vec3 dir=vec3(vec2(cos(angle),sin(angle))*sqrt(1.-up*up),up);
  float mu=.32,excess=.56+1.84*r.z*r.z;
  vec3 velocity=dir*sqrt(2.*mu+excess*excess);
  float a=mu/(excess*excess),tau=a/excess;
  float m=t/tau,b=1.+1./a,k=velocity.z/excess;
  float h=asinh(m/(b+k));
  for(int i=0;i<4;i++){
    float s=sinh(h),c=cosh(h);
    h-=(b*s-h+k*(c-1.)-m)/(b*c-1.+k*s);
  }
  vec3 p=vec3(0.,0.,1.-a*(cosh(h)-1.))+velocity*(t-tau*(sinh(h)-h));
  p.z+=(contact-1.)*exp(-t*1.6);
  vec4 eye=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*eye;
  float bright=pow(r.y,6.);
  gl_PointSize=clamp((2.4+bright*4.)*sqrt(29./max(1.,-eye.z)),1.4,6.)+wide*1.75;
  vec3 light=mix(vec3(.21,1.36,2.45),vec3(2.3,.62,.09),exp(-t*.135));
  tint=vec4(light,(.24+.47*wide+.75*bright)*exp(-.72*tail)*min(1.,80./max(1.,-eye.z)));
}`,I0=`
varying vec4 tint;
void main(){
  vec2 d=gl_PointCoord-.5;
  gl_FragColor=vec4(tint.rgb,tint.a*exp(-dot(d,d)*14.));
}`,va=class{constructor(t){this.host=t,this.streams=[]}launch(t,e,n=.09,s=1){let r=Math.round(256*Math.min(4,e)**2),o=new de;o.setAttribute("position",new we(new Uint8Array(r*4*3),3));let a={releaseAt:{value:1e6},contact:{value:s},launchSpan:{value:n},planetOffset:{value:new I},clockTime:{value:0},seedValue:{value:Math.random()*97}},c=new En(o,Et(a,I0,Ge,P0));c.layers.set(1),c.frustumCulled=!1,c.renderOrder=10,c.quaternion.setFromUnitVectors(new I(0,0,1),t),this.host.parent?(c.position.copy(this.host.position),this.host.parent.add(c)):this.host.add(c),c.userData.inverse=c.quaternion.clone().invert(),this.streams.push(c)}tick(t,e=!1){for(let n=this.streams.length-1;n>=0;n--){let s=this.streams[n],r=s.material.uniforms;e&&r.releaseAt.value>540&&(r.releaseAt.value=r.clockTime.value),s.parent!==this.host&&s.material.uniforms.planetOffset.value.subVectors(this.host.position,s.position).applyQuaternion(s.userData.inverse),!((s.material.uniforms.clockTime.value+=t)<540)&&(s.removeFromParent(),s.geometry.dispose(),s.material.dispose(),this.streams.splice(n,1))}}clear(){this.tick(1/0)}};var pu=new I(0,0,1),D0=`
uniform float size,span;
varying vec2 st;
void main(){
  st=uv;
  vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
  vec3 dir=normalize(modelViewMatrix[2].xyz);
  vec3 side=normalize(cross(normalize(-p.xyz),dir));
  float width=size*(1.+2.35*sqrt(st.y)+1.16*st.y);
  p.xyz+=side*position.x*width*3.+dir*(span*st.y-size*.42);
  gl_Position=projectionMatrix*p;
}`,L0=At+`
uniform float alpha,ice;
varying vec2 st;
void main(){
  float t=st.y;
  float u=st.x*2.-1.;
  vec3 p=vec3(u*3.,t*10.-tm*8.,tm*.7);
  float eddy=fbm4(p*.96);
  float flame=fbm4(p*3.+eddy);
  float v=u+(eddy-.51)*.29*(.32+t)+.08*sin(t*6.);
  float l=pow(1.-t,1.9);
  float ribbon=exp(-abs(v)*(8.+t*21.));
  float band=exp(-abs(abs(v)-.16)*34.);
  float f=exp(-abs(v)*6.)*l*(.26+1.39*eddy+.47*flame);
  float g=pow(1.-t,.72)*ribbon*2.5;
  vec3 hot=mix(vec3(1.55,.31,.036),vec3(.12,.64,1.31),ice);
  vec3 color=hot*(f*1.25+band*l*.56);
  color+=mix(vec3(1.4,.88,.43),vec3(.43,1.2,1.72),ice)*g*(.78+flame);
  color+=vec3(.41,.22,1.)*exp(-abs(v)*2.4)*t*l*.58;
  gl_FragColor=vec4(color,alpha*(1.-smoothstep(.74,1.,abs(u))));
}`,U0=At+Be+`
uniform vec3 axis;
uniform float ice;
void main(){
  vec3 n=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
  float leading=sat(.55-.53*dot(n,axis));
  float grit=fbm4(vP*7.);
  float rim=pow(1.-sat(dot(n,normalize(cameraPosition-vWorld))),2.);
  float melt=exp(-abs(grit-.46)*31.);
  vec3 c=vec3(.28,.102,.07)*grit;
  c+=mix(vec3(1.84,.46,.065),vec3(.33,.69,1.39),ice)*(.23+1.22*melt+rim+leading*leading);
  c+=vec3(1.6,1.31,.99)*pow(leading,5.);
  gl_FragColor=vec4(c,1.);
}`,F0=At+`
uniform float size,span,alpha,ice;
uniform vec2 res;
varying vec4 tint;
attribute vec3 extra;
void main(){
  float f=fract(position.z+tm*(.71+extra.y*.74));
  float a=f*extra.x;
  vec3 p=vec3(position.xy*(.31+7.*a)*size,a*span*.88);
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(res.y*size*.82*extra.z*(1.-f)/max(.1,-mv.z),1.,14.);
  tint=vec4(mix(vec3(1.48,.58,.13),vec3(.28,1.,1.4),ice)+.46*extra.y,alpha*(1.-f));
}`,N0=At+`
uniform vec2 drift;
uniform float elapsed,strength;
uniform vec2 res;
varying vec4 tint;
attribute vec3 extra;
void main(){
  float ageSec=max(0.,elapsed-.075*pow(extra.z,4.));
  float life=1.6+extra.x*7.8,t=min(1.,ageSec/life);
  vec2 xy=(position.xy*.16+drift*.044)*min(ageSec,life)*strength;
  float h=(.014+.017*position.z)*life*life*t*(1.-t)*strength;
  float radius=1.031+h-.37*t*t*t*t;
  vec3 p=normalize(vec3(xy,1.))*radius-vec3(0.,0.,1.);
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(res.y*strength*(.004+.017*pow(extra.y,2.))*(1.-t*.3)/max(.15,-mv.z),1.,14.);
  vec3 c=mix(vec3(2.5,.42,.035),vec3(2.3,1.22,.36),extra.z);
  tint=vec4(mix(c,vec3(.12,.053,.024),smoothstep(.18,.94,t)),step(.0001,ageSec));
  tint.rgb+=vec3(1.4,.38,.053)*extra.y*step(.4,t)*(1.-smoothstep(.0,.027,abs(radius-1.)));
}`,z0=At+`
uniform float elapsed,strength;
uniform vec2 drift;
varying vec3 rockColor;
void main(){
  float id=float(gl_InstanceID);
  vec3 a=fract(sin(vec3(id+1.)*vec3(17.3,51.8,92.1))*3453.);
  float life=4.2+7.9*a.x;
  float t=sat((elapsed-.06*a.z)/life);
  float angle=id*2.4;
  vec2 xy=(vec2(cos(angle),sin(angle))*(.28+1.04*a.y)+drift*.44)*t;
  float radius=1.006+strength*life*life*.016*t*(1.-t)-.36*t*t*t*t;
  vec3 center=normalize(vec3(xy,1.))*radius-vec3(0.,0.,1.);
  float grit=nv(position*3.7+a*61.);
  vec3 v=position*(.47+a)*(.0018+.0058*pow(a.z,3.))*strength*(.56+.86*grit);
  v.xy=rot(angle+elapsed*(a.x-.5)*4.)*v.xy;
  v.yz=rot(angle+elapsed*(a.y-.5)*3.)*v.yz;
  vec3 normalW=normalize(mat3(modelMatrix)*v);
  rockColor=vec3(.058,.046,.041)+vec3(.4,.31,.24)*sat(dot(normalW,lightDir));
  rockColor+=vec3(2.2,.48,.032)*exp(-t*2.7)*(a.y+1.3*smoothstep(.44,.65,grit));
  rockColor+=vec3(3.,.69,.11)*(.31+a.z)*step(.4,t)*(1.-smoothstep(.0,.044,abs(radius-1.)));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(center+v*smoothstep(0.,.02,t),1.);
}`,O0=`
uniform float strength;
varying vec3 entry,eye,sun;
uniform vec3 lightDir;
void main(){
  entry=(position+vec3(0.,0.,.085))*sqrt(strength);
  mat4 inv=inverse(modelMatrix);
  eye=(inv*vec4(cameraPosition,1.)).xyz;
  sun=normalize(mat3(inv)*lightDir);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(entry,1.);
}`,B0=At+`
uniform float elapsed,strength,contact;
uniform vec2 drift;
varying vec3 entry,eye,sun;
void main(){
  float t=elapsed;
  if(t<=.01||t>=9.)discard;
  float scale=sqrt(strength);
  vec3 ray=normalize(entry-eye);
  vec3 center=vec3(0.,0.,.085);
  float farWall=length(entry-eye)/scale;
  float span=min(farWall,2.*dot(entry/scale-center,ray));
  vec3 start=entry/scale-ray*span;
  vec3 planet=eye+vec3(0.,0.,contact);
  float along=-dot(planet,ray);
  float disc=along*along-dot(planet,planet)+1.;
  if(disc>0.&&along>0.)span-=max(0.,farWall-(along-sqrt(disc))/scale);
  if(span<=0.)discard;
  float grow=1.-exp(-t*3.);
  float rise=.25*(1.-exp(-t*.68));
  float fade=smoothstep(.02,.31,t)*(1.-smoothstep(1.,9.,t));
  float stepLen=span/36.;
  vec3 p=start+ray*stepLen*(.28+.44*hash(floor(gl_FragCoord.xy)));
  vec4 acc=vec4(0.);
  for(int i=0;i<36;i++,p+=ray*stepLen){
    float edge=1.-smoothstep(.42,.61,length(p-center));
    float h=(length(p*scale+vec3(0.,0.,contact))-1.)/scale;
    if(edge<=0.||h<=0.||h>.54)continue;
    vec2 xy=p.xy-drift*(h*.31+.012*t);
    float r=length(xy);
    vec3 flow=vec3(xy/(1.+.085*t),h-rise)*17.+seed;
    vec3 roll=warp(flow*.64+vec3(.13*t,0.,-.27*t));
    // A thin ground surge rolls under slower, uneven rising billows.
    float radial=r+.092*roll.x;
    float loft=rise*(.72+.78*roll.y);
    float base=exp(-sq((radial-.265*grow-.012*t)/.085)-sq(h/.062)-t*.54);
    float cloud=exp(-sq((radial-.157*grow-.018*t)/.117)-sq((h-loft)/(.078+.013*t)));
    float envelope=(base+cloud)*edge*fade*smoothstep(.0,.031,h);
    if(envelope<.005)continue;
    vec3 q=flow+2.2*roll+vec3(0.,0.,-.36*t);
    float n=fbm4(q);
    float density=smoothstep(.28,.72,n)*envelope;
    float opacity=1.-exp(-density*stepLen*5.1);
    float lit=sat(.36+.36*sun.z+1.9*(n-fbm4(q+sun*.94))+.25*h);
    vec3 col=mix(vec3(.066,.058,.069),vec3(.72,.63,.52),lit);
    col+=vec3(2.4,.61,.09)*exp(-t*.86-h*7.-r*5.)*(.6+n);
    acc.rgb+=(1.-acc.a)*opacity*col;
    acc.a+=(1.-acc.a)*opacity;
  }
  gl_FragColor=vec4(acc.rgb/max(.001,acc.a),acc.a);
}`,k0=At+`
varying vec3 vP,vWorld,vN;
void main(){
  vP=position;
  vN=normal;
  vec3 p=position*(.66+.57*nv(position*3.));
  vec4 world=modelMatrix*vec4(p,1.);
  vWorld=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`;function V0(){let i=ce(1207),t=[],e=[],n=[],s=[];for(let r=0;r<4300;r++){let o=i()*le,a=i();r<410&&(t.push(Math.cos(o)*a,Math.sin(o)*a,i()),n.push(i(),i(),i()));let c=r%3?o:Math.round(o*9/le)*le/9+.12*(i()-.5);e.push(Math.cos(c)*a,Math.sin(c)*a,.26+i()*.7),s.push(i(),i(),i())}return{velocity:t,debris:e,extra:n,spray:s}}var xa=V0();function G0(i,t,e){let n={...e,...he({ice:0,size:.025,span:.91,alpha:1,axis:new I,elapsed:0,strength:1})},s=Ae(i),r=Ae(t);n.drift={value:new Ut},n.contact={value:1};let o=new Te(.63,32,20);zt(r,o,Et(n,B0,{transparent:!0,depthWrite:!1,depthTest:!1,side:be},O0),9).frustumCulled=!1;let a=zt(s,new ze(1,4),Et(n,U0,{},k0),7),c=zt(s,new me(1,1,1,32),Et(n,L0,{...Ge,side:xe,forceSinglePass:!0},D0),8);c.frustumCulled=!1;let l=He(s,[1.68,.41,.09],.27,9,1),h={position:[xa.velocity,3],extra:[xa.extra,3]};pn(s,n,h,F0,ti,9),pn(r,n,{position:[xa.debris,3],extra:[xa.spray,3]},N0,ti,10);let u=new Oe;u.attributes=new ze(1,1).attributes,u.instanceCount=240,zt(r,u,Et(n,"varying vec3 rockColor; void main(){gl_FragColor=vec4(rockColor,1.);}",{},z0),4).frustumCulled=!1;let d=He(r,[2.98,1.44,.51],.66,10,1);d.position.z=.039;let p=He(r,[2,.33,.05],.36,11);p.position.z=.058,s.visible=r.visible=!1;let g=ga(r,n);for(let v of[s,r])v.traverse(m=>m.layers.set(1));return{u:n,trail:s,hit:r,stone:a,halo:l,blast:d,fire:p,dust:g,active:!1,idle:0,start:new I,end:new I,q:new I}}function mu(i){for(let t of[i.trail,i.hit])t.removeFromParent(),t.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()});i.active=i.trail.visible=i.hit.visible=!1}var ya=class{constructor(t,e,n,s){this.escape=new va(t),this.remnants=new ua(t,n,e),this.slots=[],this.createProjectile=()=>G0(t,e,n),this.scars=s,this.map=new da,this.waterCycle=new pa,this.revision=0,this.surface=e,this.rnd=ce(806),this.reset()}snapshot(){return{version:2,cooling:this.cooling,delay:this.delay,core:this.core,rupture:this.rupture,rocks:this.remnants.snapshot(),dry:this.map.encodeDry(),loss:this.waterCycle.loss,last:this.lastImpact?.toArray(),archive:this.map.encode(),hits:this.scars.map(t=>({point:t.n.toArray(),radius:t.radius,manual:t.manual,escaped:t.escaped,condensate:t.condensate,initialSea:t.initialSea,at:Date.now()-1e3*t.t}))}}restore(t){this.reset(),t?.version===2&&this.map.restore(t.archive,t.dry),this.waterCycle.reset(t?.loss),this.core=Number.isFinite(t?.core)?Xt(t.core):1,this.cooling=this.core>0&&t?.cooling===!0,this.cooling&&Number.isFinite(t.delay)&&(this.delay=Xt(t.delay,0,45)),this.rupture=this.core===0?Math.max(0,Number.isFinite(t.rupture)?t.rupture:20):-1,this.remnants.restore(t?.rocks,this.core===0),Array.isArray(t?.last)&&t.last.length===3&&t.last.every(Number.isFinite)&&(this.lastImpact=new I().fromArray(t.last).normalize());for(let e of Array.isArray(t?.hits)?t.hits:[]){if(!Array.isArray(e?.point)||e.point.length!==3||!e.point.every(Number.isFinite)||!Number.isFinite(e.at)||!Number.isFinite(e.radius)||e.radius<=0||e.radius>1)continue;let n=new I().fromArray(e.point);if(n.lengthSq()<.5)continue;let s={n:n.normalize(),radius:e.radius,manual:!!e.manual,t:Math.max(0,(Date.now()-e.at)/1e3)};s.escaped=Number.isFinite(e.escaped)?Xt(e.escaped):0,s.condensate=Number.isFinite(e.condensate)?Xt(e.condensate):0,s.initialSea=Number.isFinite(e.initialSea)?Xt(e.initialSea):.5,t.dry===void 0&&s.manual&&s.radius>Hi&&this.map.stamp(s,!0),s.t<ei&&this.scars.push(s),e.manual&&!this.lastImpact&&(this.lastImpact=n.clone()),t.version!==2&&this.map.stamp(s)}t?.version===2&&t.dry===void 0&&this.map.recoverDryBasins()}reset(t=!1){t||(this.escape.clear(),this.resetSurface())}resetSurface(){this.remnants.reset(),this.core=1,this.rupture=-1,this.cooling=!1,this.waterCycle.reset(),this.scars.length=0,this.lastImpact=null,this.map.clear(),this.revision++;for(let t of this.slots)mu(t);this.slots.length=0,this.turn=0,this.delay=1.35}reform(){let{sim:t,view:e}=this.remnants;if(this.core!==0||!t?.ready)return null;let n=t.largest.ice/t.largest.mass;return this.resetSurface(),this.remnants.after=t,this.remnants.view=e,this.remnants.tick(0),this.cooling=!0,this.delay=45,{seed:1+49*(t.seed*.61803398875%1),water:Xt(.19+1.65*n,.19,.76)}}launch(t=null,e=!1,n=1){if(this.core<=0)return;let s=this.slots.find(h=>!h.active);s||(s=this.createProjectile(),this.slots.push(s)),s.idle=0;let r=s.u,o=this.rnd,a=o()>.5?1:-1,c=e?.047*n:t?.025+o()*.009:.009+o()*.015,l=!t&&o()>.32;if(s.active=!0,s.landed=!1,s.manual=e,s.impact=!!t,s.dust.reset(),s.trail.visible=!0,s.hit.visible=!1,s.time=0,s.duration=t?e?1.14:1.48:2.1+o()*.63,r.size.value=c,r.ice.value=+l,r.strength.value=c/.035,r.span.value=t?1.17:1.52,s.halo.material.uniforms.tint.value.set(...l?[.37,1.2,2.5]:[2,.53,.074]),s.halo.scale.setScalar(c*13.4),s.stone.scale.set(c,.91*c,c*1.26),t){s.q.copy(t).normalize(),s.end.copy(s.q).applyQuaternion(this.surface.quaternion);let h=Math.abs(s.end.x)>.39?Math.sign(s.end.x):a,u=new I(h*(1.25+o()*.75),1.74,1.05);u.addScaledVector(s.end,Math.max(.46-s.end.dot(u),0));let d=Math.max(0,-this.map.height(s.q));d>.02&&u.lerp(s.end.clone().multiplyScalar(u.length()),et(.02,.23,d)*.84),s.start.copy(s.end).add(u),this.delay=4.05}else{let h=(.08+o()*.29)*a,u=new I(Math.sin(h),Math.cos(h),0).multiplyScalar(.46+.36*o());u.z=1.07;let d=new I(Math.cos(h),-Math.sin(h),.02).multiplyScalar(3.3*a);s.start.copy(u).add(d),s.end.copy(u).sub(d)}return s}automatic(t){let e=this.rnd;if(!t)return this.launch();let n=new I(-.43+.94*e(),.05+e()*.54,.82).normalize();return n.applyQuaternion(this.surface.quaternion.clone().invert()),this.launch(n)}tick(t,e,n,s,r=.5,o=4){this.escape.tick(t,this.core===0),this.rupture>=0&&(this.rupture+=t),this.remnants.tick(t);for(let a=this.slots.length-1;a>=0;a--){let c=this.slots[a];!c.active&&(c.idle+=t)>15&&(mu(c),this.slots.splice(a,1))}for(let a of this.scars)a.t+=t;for(;this.scars.length&&this.scars.at(-1).t>=ei;)this.scars.pop();if(this.core>0&&e&&n&&t>0&&(this.delay-=t)<=0){let a=this.turn++%6;this.automatic(a===0),a!==0&&s?.("pass"),this.delay=a%3===1?4.1+this.rnd()*2:5.5+this.rnd()*2}for(let a of this.slots){if(!a.active)continue;let c=a.u;a.time+=t;let l=Xt(a.time/a.duration),h=Math.max(0,a.time-a.duration);a.impact&&!a.landed&&(this.waterCycle.sample(r,this.scars),a.contact=this.map.surfaceRadius(a.q,this.scars,this.waterCycle.sea,o),a.end.copy(a.q).applyQuaternion(this.surface.quaternion).multiplyScalar(a.contact));let u=l*(.76+.24*l);if(a.trail.position.lerpVectors(a.start,a.end,u),c.axis.value.subVectors(a.start,a.end).normalize(),a.trail.quaternion.setFromUnitVectors(pu,c.axis.value),a.stone.rotation.set(a.time*3,a.time*4,a.time*.9),c.alpha.value=et(0,.14,l)*(a.impact?1-et(0,.18,h):1-et(.89,1,l)),a.halo.material.uniforms.opacity.value=c.alpha.value,a.stone.visible=l<1,a.trail.visible=c.alpha.value>.001,l>=1&&a.impact){if(!a.landed){a.landed=!0;let p=a.end.clone().normalize(),g=c.size.value/.047;if(this.escape.launch(p,g,.09,a.contact),this.remnants.add(p,g,a.contact),a.manual&&g>3.25){let m=et(.06,.24,1-a.contact);if(this.core=Math.max(0,this.core-(.25+.135*m)*(g/4)**2),this.core===0){this.cooling=!1,this.rupture=0,this.remnants.breakApart(Math.floor(Math.random()*2147483647));for(let f of this.slots)f!==a&&!f.landed&&(f.active=f.trail.visible=f.hit.visible=!1)}}this.scars.unshift({n:a.q.clone(),radius:c.size.value*(a.manual?3.8:2.82),t:h,manual:a.manual}),this.waterCycle.impact(this.scars[0],r,o,this.scars),this.map.stamp(this.scars[0]),a.manual&&(this.lastImpact=a.q.clone()),this.revision++,a.hit.position.copy(a.q).multiplyScalar(a.contact),c.contact.value=a.contact,a.hit.quaternion.setFromUnitVectors(pu,a.q);let v=c.axis.value.clone().negate().applyQuaternion(this.surface.quaternion.clone().invert()).applyQuaternion(a.hit.quaternion.clone().invert());c.drift.value.set(v.x,v.y),(e||a.manual)&&s?.(a.manual?"crater":"rumble")}c.elapsed.value=h,a.dust.update(h);let d=c.strength.value;a.blast.scale.setScalar(d*(.31+.64*et(0,.24,h))),a.fire.scale.setScalar(d*(.14+.52*et(0,1.8,h))),a.blast.material.uniforms.opacity.value=3.8*Math.exp(-h*19)+1.3*Math.exp(-h*4.6),a.fire.material.uniforms.opacity.value=1.55*Math.exp(-h*.72),a.hit.visible=!0}l>=1&&(!a.impact||h>12.7)&&(a.active=a.hit.visible=a.trail.visible=!1)}}};var gu=At+Be+`
uniform vec3 shell,vein;
uniform float charge,kind;
void main(){
  vec3 n=normalize(vN);
  float ndl=sat(dot(n,normalize(vec3(-.52,.64,.64))));
  vec3 eye=vec3(0.,0.,1.);
  float spec=pow(sat(dot(n,normalize(vec3(-.47,.58,1.47)))),56.);
  float fres=pow(1.-sat(n.z),2.);
  float fleck=nv(vP*6.+tm*.68);
  vec3 body=shell*(.18+.82*ndl);
  float seam=pow(sat(cos((vP.x+vP.z*.4)*27.-tm*3.)),12.);
  body+=vein*(seam*.36+fleck*.16+fres*.48);
  body+=vec3(.92,1.23,1.51)*(spec+fres*.74);
  body+=charge*.41;
  if(kind>.5)body=body*.46+vein*(.74+.51*fleck)+fres*.35;
  gl_FragColor=vec4(body,1.);
}`,H0=`
uniform float tm,side,level,rank,charge,pace;
varying vec2 shape;
varying float shine;
void main(){
  float s=uv.x,c=uv.y;
  float flex=tm*(3.96+.68*pace)-s*2.14-rank*.42;
  float wave=sin(flex)*.34+.18;
  float span=(19.+level*8.1)*pow(.93,rank);
  float reach=span*s;
  float chord=(1.-s*s)*(17.+8.8*sin(s*3.14))*(1.-.076*rank);
  float curl=sin(flex+.46)*reach*.12;
  vec3 p=vec3(9.-rank*9.1-(1.-c)*chord-(.26+rank*.34)*reach-s*s*6.+curl,
              side*(reach*cos(wave)+3.-3.*rank*s),sin(wave)*reach+sin(c*3.14)*4.6-rank*1.37);
  p.x+=charge*4.*s;
  p.z+=sin(4.*s+tm*4.+c)*s*2.;
  shape=uv;
  shine=cos(flex)*.31+.71;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,W0=`
uniform float tm,side,rank,charge;
uniform vec3 shell,vein;
varying vec2 shape;
varying float shine;
void main(){
  float s=shape.x,c=shape.y;
  float silk=pow(abs(cos(c*19.+s*3.9+sin(s*6.)*.73)),20.);
  float ripple=.5+.5*sin(s*33.-tm*5.+sin(c*11.));
  float edge=pow(abs(c*2.-1.),18.);
  float rib=pow(max(0.,cos(c*66.+3.1*sin(s*8.+c))),16.);
  vec3 color=mix(shell,vein,s);
  color+=vec3(.13,.21,.36)*ripple+.61*silk+.81*edge+rib*.4;
  color=mix(color,vec3(1.6,1.45,.83),charge*.65);
  gl_FragColor=vec4(color*(.88+.41*shine),min(1.,.33+.23*shine+.26*silk+.25*edge+.35*s));
}`,q0=`
uniform float tm,side,level,rank,pace;
varying vec2 shape;
void main(){
  float s=uv.x;
  float r=(sin(4.6*s-tm*4.+rank)+sin(s*8.-tm*3.5))*.5;
  float z=cos(s*8.-tm*5.+rank)*s*5.;
  vec3 p=vec3(-7.-s*(34.+level*7.-rank*12.),
    side*(1.+rank*3.+r*s*(11.+level*3.)+s*rank*8.)+(uv.y-.5)*2.64*(1.-s*.73),z);
  shape=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,X0=`
uniform vec3 vein;
varying vec2 shape;
void main(){gl_FragColor=vec4(vein+.36,1.-.65*shape.x);}
`,Y0=At+`
varying vec3 vP,vWorld,vN;
void main(){
  vP=position;
  vN=normalize(mat3(modelMatrix)*normal);
  vec3 p=position*(.91+.24*nv(position*3.+tm*.46));
  vec4 w=modelMatrix*vec4(p,1.);
  vWorld=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Z0=At+Be+`
uniform vec3 hue;
uniform float enemy;
void main(){
  vec3 n=normalize(vN);
  float d=dot(n,normalize(vec3(-.5,.7,.6)));
  float fres=pow(1.-abs(n.z),1.78);
  vec3 c=hue*(.86+.25*d)+.69*max(d,0.)+fres*.64;
  if(enemy>.5){
    float molten=abs(fbm4(vP*1.5+tm*.24)-.46);
    c=vec3(.24,.01,.045)+hue*(exp(-molten*68.)+.31*d+fres*.92);
  }
  gl_FragColor=vec4(c,1.);
}`;function J0(i,t){let e=Ae(i),n=[],s={...t,...he({shell:new I(.09,.331,.8),vein:new I(.11,1.45,1.79),charge:0,pace:0,level:0,kind:0})},r=Et(s,gu),o=Et({...s,...he({kind:1})},gu),a=new Te(1,32,16);zt(e,a,r).scale.set(16,8.4,9);let l=zt(e,a,o);l.position.set(8.4,0,5.1),l.scale.set(8.1,5.6,5.5);let h=zt(e,new ys(1),o);h.scale.set(5,2,2),h.position.set(-13,0,4);let u=He(e,[.067,.366,.696],97,7),d=new me(1,1,28,13),p=new me(1,1,48,1);for(let v of[-1,1])for(let m=0;m<3;m++){let f={...s,...he({rank:m,side:v})},b=zt(e,d,Et(f,W0,{...Ke,side:xe,forceSinglePass:!0},H0),4-m),y=zt(e,p,Et(f,X0,{...Ge,side:xe,forceSinglePass:!0},q0),6);b.frustumCulled=y.frustumCulled=!1,n.push({rank:m,flipper:b,tendril:y})}let g=zt(e,new er(26,.68,6,80),o);return(v,m)=>{let f=v.player;e.position.set(f.x,m.h-f.y,0),e.rotation.set(f.bank*.57,.15*Math.sin(m.time*3),-f.angle,"ZXY"),e.scale.setScalar(v.scale*(1.02+.038*v.stage));let b=Math.min(1,v.dash*3);u.material.uniforms.opacity.value=.56+b*.52,h.rotation.x=m.time*4,s.level.value=v.stage,s.charge.value=b,s.pace.value=Xt(f.speed/330),s.shell.value.set(...v.orange?[.89,.132,.069]:[.034,.39,.88]),s.vein.value.set(...v.purple?[.96,.56,1.54]:v.orange?[1.61,1.1,.36]:[.17,1.35,1.52]);for(let y of n)y.flipper.visible=y.rank<=Math.floor(v.stage/2),y.tendril.visible=y.rank<=v.stage;g.visible=v.stage>=3,g.rotation.set(.68+Math.sin(m.time*3)*.29,1.02,m.time*.9)}}function Jl(i,t,e,n){let s=Ae(i),r={...t,...he({hue:new I(...e),enemy:+n})},o=zt(s,n?new ze(1,1):new ys(1),Et(r,Z0,{},n?Y0:ql));n||o.scale.set(.76,1.39,.76);let a=He(s,e,n?5.8:9,3,n?0:1);return a.material.uniforms.opacity.value=n?.67:.51,{g:s,core:o}}var _a=class{constructor(t){this.scene=new Ve,this.cam=new Mn(-1,1,1,-1,10,1400),this.cam.position.set(0,0,700),this.body=J0(this.scene,t),this.gems=Array.from({length:14},()=>Jl(this.scene,t,[.073,.972,1.45],!1)),this.foes=Array.from({length:8},()=>Jl(this.scene,t,[1.48,.05,.154],!0)),this.motes=Array.from({length:4},()=>Jl(this.scene,t,[1,.54,1.38],!1))}render(t,e,n,s,r){let o=this.cam;o.left=0,o.right=n,o.top=s,o.bottom=0,o.updateProjectionMatrix(),this.body(e,{w:n,h:s,time:r});function a(c,l,h){c.forEach(({g:u,core:d},p)=>{let g=l[p];if(u.visible=!!g,!g)return;let v=r*2.81+g.phase;if(u.position.set(g.x,s-g.y,-18),u.scale.setScalar(e.scale*h*(g.gold?1.24:1)*(.97+.088*Math.sin(v))),d.rotation.set(Math.sin(v)*.37,v*1.16,.34*Math.sin(1.2*v)),"gold"in g){let m=g.gold?[1.48,.766,.112]:[.064,.94,1.33];d.material.uniforms.hue.value.set(...m),u.children[1].material.uniforms.tint.value.set(...m)}})}a(this.gems,e.orbs,6.83),a(this.foes,e.foes,15),a(this.motes,e.wisps,5.72),t.clearDepth(),t.render(this.scene,o)}};var xi=2048,yu=950,_u=4.35,Ma=i=>Math.max(0,Math.min(xi-1,Math.floor((Math.asinh(i/yu)/_u+1)*xi/2))),vu=i=>yu*Math.sinh(((i+.5)/xi*2-1)*_u),ni=`
uniform sampler2D cityMask;
vec3 impactAt(vec2 xy){
  return textureLod(cityMask,.5+asinh(xy/950.)/8.7,0.).rgb;
}
float pitAt(vec3 damage){return 12.*damage.b-46.*damage.g;}
`,$l=class{constructor(){this.pixels=new Uint8Array(xi*xi*4),this.texture=new Ln(this.pixels,xi,xi),this.texture.magFilter=this.texture.minFilter=Me,this.reset()}reset(){this.hits=[],this.pixels.fill(0),this.texture.needsUpdate=!0}restore(t){if(this.reset(),!!Array.isArray(t))for(let e of t)Array.isArray(e)&&(e.length===5||e.length===6)&&e.every(Number.isFinite)&&e[3]>=20&&e[3]<=420*4&&this.stamp(e)}stamp(t){let[e,n,s,r]=t,o=je.clamp(((t[5]??1)-1)/3,0,1);this.hits.push(t);let a=r*1.85;for(let c=Ma(n-a);c<=Ma(n+a);c++)for(let l=Ma(e-a);l<=Ma(e+a);l++){let h=vu(l)-e,u=vu(c)-n,d=Math.atan2(u,h),p=Math.hypot(h,u)/r*(1+.07*Math.sin(7*d+s)+.04*Math.sin(13*d+e)),g=4*(c*xi+l),v=this.pixels;v[g]=Math.min(255,v[g]+Math.round(255*je.smoothstep(1.6+.18*o-p,0,1.2))),v[g+1]=Math.min(255,v[g+1]+Math.round((96+140*o)*Math.max(0,1-p*p)**1.5));let m=1+.34*Math.sin(9*d+e)+.24*Math.cos(17*d+n);v[g+2]=Math.min(255,v[g+2]+Math.round((118+74*o)*m*Math.exp(-(((p-1)/.18)**2))))}this.texture.needsUpdate=!0}},xu=`
varying vec3 loc;
void main(){
  float z=floor(100./gl_FragCoord.w+.5);
  gl_FragColor=vec4(mod(z,256.),mod(floor(z/256.),256.),floor(z/65536.),255.)/255.;
}`,jl=class{constructor(){this.target=new Ue(1,1),this.materials=new Map}pick(t,e,n,s){let{cam:r,ground:o,town:a}=e,c=new Ut(2*n-1,1-2*s),l=r.clone(),h=new jt().makeScale(4096,4096,1);h.setPosition(-4096*c.x,-4096*c.y,0),l.projectionMatrix.premultiply(h),l.projectionMatrixInverse.copy(l.projectionMatrix).invert();let u=new Uint8Array(4),d=t.getRenderTarget(),p=t.getClearColor(new qt),g=t.getClearAlpha(),v=[];try{t.setRenderTarget(this.target),t.setClearColor(0,0),t.clear();for(let y of[o,a]){for(let x of y.children){let T=x.material;if(!this.materials.has(T)){let A=y===a?ni+xu.replace("float z=","if(impactAt(loc.xy).r>.89)discard;float z="):xu;this.materials.set(T,Et(T.uniforms,A,{},T.vertexShader))}v.push([x,T]),x.material=this.materials.get(T)}t.render(y,l)}t.readRenderTargetPixels(this.target,0,0,1,1,u)}finally{for(let[y,x]of v)y.material=x;t.setRenderTarget(d),t.setClearColor(p,g)}let m=(u[0]+256*u[1]+65536*u[2])*.01,f=new I(c.x,c.y,0).applyMatrix4(r.projectionMatrixInverse),b=m>0&&m<34e3?m:2400;return f.multiplyScalar(-b/f.z).applyMatrix4(r.matrixWorld),(!m||m>=34e3)&&(f.z=12),f}},$0=`
varying vec3 point,origin;
void main(){
  point=position;
  origin=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,j0=At+`
uniform float elapsed,waterHit;
varying vec3 point,origin;
void main(){
  vec3 rd=normalize(point-origin);
  float span=-2.*dot(point,rd);
  if(span<=0.)discard;
  float stepLen=span/24.;
  vec3 p=point+rd*stepLen*hash(gl_FragCoord.xy);
  vec4 cloud=vec4(0.);
  float age=max(elapsed,0.);
  float lift=.73*(1.-exp(-age*.43));
  float grow=1.-exp(-age*3.);
  float fade=1.-smoothstep(3.,12.,age*(1.+waterHit));
  for(int i=0;i<24;i++,p+=rd*stepLen){
    float h=p.z+.42;
    if(h<-.18||cloud.a>.98)continue;
    vec2 xy=p.xy-vec2(.21,.08)*h;
    float r=length(xy);
    float head=length(vec2(r-.135*grow,h-lift))-.28*grow;
    float column=max(r-.17*grow,h-lift);
    float wave=length(vec2(r-.68*grow,h*2.4))-.144*grow+.022*age;
    float d=min(head,min(column,wave));
    if(d>.15)continue;
    vec3 q=vec3(xy,h-.12*age)*9.;
    q+=warp(q*.38+age*.13)*1.4;
    float n=fbm4(q);
    float density=smoothstep(-.04,.15,(n-.48)*.64-d)*fade;
    float a=1.-exp(-density*stepLen*6.);
    float l=sat(.3+.32*h+2.6*(n-fbm4(q+lightDir*.73)));
    vec3 c=mix(vec3(.072,.054,.046),vec3(.64,.52,.39),l);
    c=mix(c,vec3(.45,.64,.77)*(.64+l),waterHit);
    c+=vec3(3.5,.76,.075)*exp(-age*1.4-r*3.-h*2.)*(n+.27)*(1.-waterHit*.85);
    cloud.rgb+=(1.-cloud.a)*a*c;cloud.a+=(1.-cloud.a)*a;
  }
  gl_FragColor=vec4(cloud.rgb/max(.001,cloud.a),cloud.a);
}`,K0=`
attribute vec3 velocity;
uniform float elapsed,waterHit,fallDepth,units;
varying vec4 tint;
void main(){
  float t=max(0.,elapsed-position.y*.31);
  vec3 p=velocity*t;
  p.z-=(.54+fallDepth/16.)*t*t;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp((2.+position.x*5.)*450./max(1.,-mv.z*units),1.,11.);
  vec3 hot=mix(vec3(2.6,.74,.08),vec3(.48,.78,1.),waterHit);
  tint=vec4(mix(hot,vec3(.16,.08,.04),smoothstep(.3,3.,t)),step(.0001,t));
}`;function Q0(i,t){let e={...t,...he({elapsed:0,waterHit:0,fallDepth:1,units:1})},n=new yn;i.add(n),n.visible=!1;let s=zt(n,new Te(1,26,16),Et(e,j0,Ke,$0),11);s.position.z=.84,s.scale.setScalar(2);let r=He(n,[3.7,1.31,.32],4,14),o=zt(n,new xs(.094,1),new Dn({color:16764017})),a=zt(n,new Qs(.082,2.4,12,10,!0),new $e({...Ge,side:xe,forceSinglePass:!0,vertexShader:`
      varying float progress;
      void main(){progress=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"varying float progress;void main(){gl_FragColor=vec4(2.,.42,.046,pow(1.-progress,2.));}"}),9),c=He(n,[3.7,.95,.14],1.1,10),l=ce(632),h=[],u=[];for(let v=0;v<590;v++){let m=l()*le,f=.14+l()*1.4;h.push(l(),l(),0),u.push(Math.cos(m)*f,Math.sin(m)*f,.24+l()*1.46)}let d=pn(n,e,{position:[h,3],velocity:[u,3]},K0,ti,12);d.frustumCulled=!1;let p=new pi(new xs(.5),new Dn,88);p.frustumCulled=!1,n.add(p);let g=Array.from({length:88},(v,m)=>{let f=l()*le;return p.setColorAt(m,new qt().setScalar(.045+.29*l())),{x:Math.cos(f),y:Math.sin(f),dist:.42+l()*1.42,h:.26+l()*1.1,scale:new I(.018+l()*.068,.014+l()*.065,.027+l()*.078)}});return{root:n,u:e,plume:s,stone:o,tail:a,halo:c,flash:r,sparks:d,rock:p,pieces:g,dust:ga(n,e,!0),dir:new I,mount:new yn}}var tv=Rs+ni+`
varying vec3 shade;
uniform vec3 lightDir;
void main(){
  vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
  p.z+=displacement(p)+pitAt(impactAt(p.xy));
  vec3 n=normalize(mat3(instanceMatrix)*normal);
  shade=instanceColor*(.31+.79*max(dot(n,lightDir),0.));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,ev=`
varying vec3 shade;
void main(){gl_FragColor=vec4(shade,1.);}
`,ba=class{constructor(t){this.damage=new $l,this.scene=new Ve,this.slots=[],this.common=t,this.pending=[],this.pickPass=new jl,this.obj=new Fe}buildDebris(t,e){this.elevation=e;let n=Et(t,ev,{},tv);this.debris=new pi(new ze(1,0),n,12288),this.debris.frustumCulled=!1,this.scene.add(this.debris),this.rebuild()}rebuild(){if(!this.debris)return;let t=this.obj,e=0;for(let[n,s,r,o,a]of this.damage.hits.slice(-128)){let c=ce(a|0);for(let l=0;l<96;l++){let h=c()*le,u=o*(.66+.74*c()),d=n+Math.cos(h)*u,p=s+Math.sin(h)*u,g=this.elevation(d,p);if(g<-1)continue;let v=Math.min(2.9,o*.048)*(.13+c()**2);t.position.set(d,p,g+.27*v),t.rotation.set(c(),c(),h),t.scale.set(v*(1+c()),v*.83,v*(.38+c())),t.updateMatrix(),this.debris.setMatrixAt(e,t.matrix),this.debris.setColorAt(e++,new qt(.34,.248,.176).multiplyScalar(.24+c()))}}this.debris.count=e,this.debris.visible=e>0,this.debris.instanceMatrix.needsUpdate=!0,this.debris.instanceColor&&(this.debris.instanceColor.needsUpdate=!0)}restore(t){this.pending.length=0,this.damage.restore(t),this.rebuild();for(let e of this.slots)e.root.visible=!1}project(t,e,n,s){for(let{root:r,mount:o,u:a}of this.slots){if(!r.visible)continue;if(e){r.parent!==this.scene&&(this.scene.add(r),o.removeFromParent()),a.units.value=1;continue}r.parent!==o&&(o.quaternion.copy(t.quaternion).invert(),t.add(o),o.add(r));let c=Math.max(.01,n.position.length()-1),l=je.smoothstep(c,.34,1.25),h=je.lerp(1/s,Math.max(1/s,Math.min(.09,.008*c)/r.scale.x),l);o.scale.setScalar(h),o.position.copy(r.position).multiplyScalar(1/s-h),o.position.z+=1+Math.min(.012,.004*c),o.position.applyQuaternion(o.quaternion),a.units.value=s}}launch(t,e,n,s=1){let r=this.slots.find(c=>!c.root.visible);if(!r&&this.slots.length<8&&(r=Q0(this.scene,this.common),this.slots.push(r)),!r){this.pending.push([t.clone(),{position:e.position.clone(),quaternion:e.quaternion.clone()},n,s]);return}let o=je.clamp(e.position.distanceTo(t)*.076,34,420)*s,a=Math.hypot(t.x,t.y)+7*o;r.u.fallDepth.value=Math.max(.1,(t.z+145+a*a/4e5)/o),r.scale=s,r.root.parent!==this.scene&&(r.mount.removeFromParent(),this.scene.add(r.root)),r.dust.reset(),r.root.position.copy(t),r.root.scale.setScalar(o),r.time=-.85,r.landed=!1,r.root.visible=!0,r.dir.set(Math.random()>.5?.52:-.52,0,0).applyQuaternion(e.quaternion),r.dir.z=1,r.dir.normalize(),r.tail.quaternion.setFromUnitVectors(new I(0,1,0),r.dir),r.u.waterHit.value=Math.abs(t.z-n)<.15?1:0,this.animate(r)}land(t){t.landed=!0;let{x:e,y:n,z:s}=t.root.position;this.damage.stamp([e,n,s,t.root.scale.x,Date.now(),t.scale]),this.rebuild()}tick(t,e){for(;this.pending.length&&this.slots.some(n=>!n.root.visible);)this.launch(...this.pending.shift());for(let n of this.slots)if(n.root.visible){if(n.time+=t,!n.landed&&n.time>=0&&(this.land(n),e(n.root.position,n.scale)),n.time>=12){n.root.visible=!1;continue}this.animate(n)}}animate(t){let e=t.time;if(t.u.elapsed.value=e,t.dust.update(e),t.stone.visible=t.halo.visible=t.tail.visible=e<0,t.plume.visible=t.flash.visible=e>=0,t.sparks.visible=e>=0&&e<4.4,t.rock.visible=e>=0&&e<3.2&&!t.u.waterHit.value,e<0){t.stone.position.copy(t.dir).multiplyScalar(-e*10),t.tail.position.copy(t.stone.position).addScaledVector(t.dir,1.2),t.halo.position.copy(t.stone.position);return}if(t.flash.material.uniforms.opacity.value=2.7*Math.exp(-5*e)+.41*Math.exp(-e),t.rock.visible){let n=this.obj;t.pieces.forEach((s,r)=>{let o=Math.min(1,e/(.8+s.h)),a=Math.sqrt(s.h),c=a-o*(a+Math.sqrt(s.h+t.u.fallDepth.value));n.position.set(s.x*s.dist*o,s.y*s.dist*o,s.h-c*c),n.rotation.set(r+e*2*s.x,r*.53+e*1.5*s.y,r),n.scale.copy(s.scale),n.updateMatrix(),t.rock.setMatrixAt(r,n.matrix)}),t.rock.instanceMatrix.needsUpdate=!0}}};var Ps=2e5,ii=i=>272+66*Math.sin(.0038*i)+43*Math.sin(.0014*i),qi=i=>55+13*Math.cos(i*.006);function Sa(i,t){let e=Math.imul(i,198491317)^Math.imul(t,6542989);return e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296}function Wi(i,t){let e=Math.floor(i),n=Math.floor(t),s=et(0,1,i-e),r=et(0,1,t-n);return ye(ye(Sa(e,n),Sa(e+1,n),s),ye(Sa(e,n+1),Sa(e+1,n+1),s),r)}function pr(i,t){let e=Math.sqrt(i*i+t*t),n=-e*e/(2*Ps),s=Math.abs(t-ii(i))-qi(i),r=1-et(5550,6850,Math.hypot(i,t-420)),o=et(5600,10200,e+1720*(Wi(i*72e-5,t*65e-5)-.5)),a=1,c=1,l=0,h=i*4e-4+105.6,u=t*43e-5-72;for(let m=0;m<7;m++){let f=1-Math.abs(2*Wi(h,u)-1);l+=a*c*f*f,c=Xt(2.6*f*f),a*=.49;let b=1.88*h+.824*u;u=1.88*u-.824*h,h=b}let d=103+Math.sqrt(l+.01)*(520+1340*et(5200,17600,e)),p=0,g=(d*o+l*96)*(1-p)-p*170,v=ye(-30,11.8,et(-34,21,s));return ye(g+n,v,r)}var wa=dr+ni+Bn+`
uniform mat3 objectLight;
uniform vec3 eye;
uniform float terrainMix,seaZ,cityPower,growth;
uniform sampler2D lightMap;
uniform mat4 sunMatrix;
uniform float shadowReady;
float shadowAt(vec3 v,vec3 n){
  if(shadowReady<.5)return 1.;
  vec4 q=sunMatrix*vec4(v,1.);
  vec3 p=q.xyz*.5+.5;
  float edge=max(abs(p.x-.5),abs(p.y-.5));
  if(edge>.495)return 1.;
  float bias=.00014+.00036*(1.-sat(dot(n,lightDir)));
  float vis=0.;
  for(int i=0;i<4;i++){
    vec2 o=vec2(i%2,i/2)-.5;
    vis+=step(p.z-bias,textureLod(lightMap,p.xy+o/2048.,0.).x);
  }
  return mix(.32+.17*vis,1.,smoothstep(.45,.495,edge));
}
vec3 fogAt(vec3 col,vec3 v){
  vec3 q=normalize(objectLight*(v+vec3(0.,0.,200000.)));
  float ash=archivedDamage(q),heat=0.;
  for(int i=0;i<scarCount;i++){
    vec4 hit=scarAt(i);
    float d=distance(q,hit.xyz)/widthAt(i);
    float zone=(1.-smoothstep(.77,1.12,d))*cooling(hit.w);
    ash=max(ash,zone);
    heat=max(heat,zone*exp(-hit.w*.045));
  }
  float burnt=aridity(q);
  ash=max(ash,burnt);
  heat=max(heat,burnt*.64);
  if(ash>.001){
    float charred=fbm4(v*.029);
    col=mix(col,col*vec3(.27,.19,.16)+.046*charred,ash);
    col+=vec3(1.7,.35,.034)*heat*(.12+exp(-55.*abs(charred-.54)));
  }
  vec3 d=v-eye;
  float l=length(d);
  float day=smoothstep(-.21,.16,dawn);
  float haze=1.-exp(-l*.000172*exp(-max(.0,v.z)*.00013));
  float nearFog=1.-exp(-l*.00028);
  float towards=pow(sat(dot(d/l,lightDir)),5.);
  vec3 cloud=mix(vec3(.056,.096,.22),vec3(.71,.55,.44),day);
  cloud+=day*vec3(.48,.176,.053)*towards;
  vec3 horizon=mix(vec3(.085,.14,.28),vec3(.81,.51,.37),day);
  horizon+=day*vec3(.19,.052,.02)*towards;
  col=mix(col,cloud,.54*nearFog);
  return mix(col,horizon,haze*haze);
}
vec3 lightAt(vec3 n,vec3 v){
  float day=smoothstep(-.19,.22,dawn);
  float sky=max(0.,n.z);
  vec3 fill=mix(vec3(.075,.102,.216),vec3(.465,.54,.63),day);
  vec3 sun=mix(vec3(.175,.326,.67),vec3(1.22,.83,.58),day);
  float diffuse=max(0.,dot(n,lightDir));
  return (.68+.32*sky)*fill+sun*diffuse*shadowAt(v,n);
}
`,nv=Rs+ni+`
varying vec3 loc,norm;
void main(){
  loc=position;
  loc.z+=displacement(loc)+pitAt(impactAt(loc.xy));
  norm=normal;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(loc,1.);
}
`,iv=At+wa+`
varying vec3 loc,norm;
void main(){
  float l=length(loc.xy);
  vec3 n=normalize(norm);
  vec3 f=normalize(cross(dFdx(loc),dFdy(loc)));
  n=normalize(mix(n,f,.38));
  vec3 p=loc*.0091;
  float detailA=fbm4(p);
  float moss=fbm4(p*4.7+.47*detailA);
  float gravel=fbm4(p*51.);
  float slope=1.-n.z;
  vec3 forest=mix(vec3(.066,.177,.113),vec3(.363,.456,.143),moss);
  forest=mix(forest,vec3(.486,.218,.094)+.27*moss,orchid*.62);
  forest=mix(vec3(.32,.217,.153),forest,growth);
  vec3 stone=mix(vec3(.22,.19,.205),vec3(.52,.474,.44),detailA);
  vec3 col=mix(forest,stone,smoothstep(.1,.47,slope+.17*moss));
  vec3 sand=mix(vec3(.38,.205,.114),vec3(.92,.703,.47),detailA);
  sand=mix(sand,vec3(.42,.192,.103),smoothstep(170.,1580.,loc.z));
  col=mix(sand,col,.32*smoothstep(.57,.76,moss));
  col=mix(col,vec3(.922,.89,.93),smoothstep(1210.,1620.,loc.z+370.*detailA-410.*slope));
  col=mix(col,vec3(.696,.55,.36),1.-smoothstep(3.,10.,loc.z-seaZ));
  col*=.5+.46*detailA+.46*gravel;
  col*=mix(.92,1.,smoothstep(0.,62.,loc.z));
  col*=lightAt(n,loc);
  vec3 blast=impactAt(loc.xy);
  vec3 rubble=mix(vec3(.033,.023,.017),vec3(.245,.173,.121),gravel)*(.38+lightAt(f,loc));
  col=mix(col,rubble,smoothstep(.05,.82,blast.r+.24*(moss-.5))*step(.001,blast.r));
  col+=vec3(.28,.168,.09)*blast.b*(.35+gravel);
  float heat=(1.-smoothstep(1.,2.,age));
  col+=vec3(1.2,.23,.034)*exp(-49.*abs(detailA-.51))*heat;
  gl_FragColor=vec4(fogAt(col,loc),terrainMix*(1.-smoothstep(25200.,34200.,l)));
}`,sv=`
uniform float seaZ;
varying vec3 loc;
void main(){
  loc=position;
  loc.z+=seaZ;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(loc,1.);
}`,rv=At+wa+`
varying vec3 loc;
uniform highp sampler2D cityTides;
uniform int cityTideCount;
void main(){
  vec2 q=loc.xy;
  vec3 globe=normalize(objectLight*vec3(q,200000.));
  if(age>=2.&&(water<.005||max(aridity(globe),heatZone(globe))>.5))discard;
  float phase=reliefHeight(globe)<-.5?basinPhase(globe):2.;
  if(impactAt(q).g>.002){
    for(int i=0;i<cityTideCount;i++){
      vec4 hit=texelFetch(cityTides,ivec2(0,i),0);
      if(hit.w<0.)break;
      float d=distance(q,hit.xy)/hit.z;
      if(d<1.){phase=min(phase,floodPhase(d,hit.w,hit.z*.001));break;}
    }
  }
  vec3 wave=vec3(q*vec2(.084,.32),tm*.24);
  wave.xy+=.63*warp(wave*.45).xy;
  vec2 perturb=warp(wave).xy+.47*warp(wave*3.45).xy;
  phase+=.043*perturb.x+.16*(fbm4(loc*.024)-.5);
  if(phase<0.&&age>=2.)discard;
  vec3 n=normalize(vec3(.125*perturb,1.));
  float day=smoothstep(-.22,.16,dawn);
  vec3 view=normalize(eye-loc);
  float glint=pow(sat(dot(reflect(-lightDir,n),view)),185.);
  float fac=pow(1.-sat(dot(n,view)),2.3);
  vec3 waterColor=mix(vec3(.018,.158,.25),vec3(.031,.48,.52),fbm4(loc*.011));
  vec3 reflection=mix(vec3(.08,.119,.246),vec3(.481,.568,.663),day);
  float plank=nv(vec3(.034*q.x+.52*perturb.x,2.,3.));
  float vertical=nv(vec3(.015*q.x,5.,1.))+.16*perturb.y;
  float ripples=smoothstep(218.,401.,q.y+vertical*70.);
  reflection=mix(reflection,vec3(.04,.105,.21)+.16*plank,ripples*.84);
  reflection+=mix(vec3(.15,.74,1.),vec3(1.28,.64,.3),vertical)*pow(plank,6.)*ripples*cityPower;
  vec3 color=mix(waterColor,reflection,fac)*(.21+day*.79);
  float eq=abs(q.y-(272.+66.*sin(.0038*q.x)+43.*sin(.0014*q.x)));
  float bank=55.+13.*cos(q.x*.006);
  float edge=smoothstep(-9.,11.,eq-bank+perturb.x*11.)*(1.-smoothstep(900.,2050.,length(q)));
  color+=vec3(.22,.44,.39)*edge*(.25+day);
  float lights=pow(nv(vec3(.07*q.x+perturb.y,.136*q.y+tm*.09,14.)),5.);
  color+=vec3(1.6,.764,.22)*lights*cityPower*(1.-day)*smoothstep(0.,160.,q.y);
  color+=vec3(1.86,1.17,.53)*glint*day;
  color*=.5+.5*shadowAt(loc,n);
  float lava=1.-smoothstep(1.,2.,age);
  float hot=fbm4(vec3(q*.046,tm*.17));
  color=mix(color,vec3(.186,.049,.025)+vec3(1.83,.42,.031)*smoothstep(.23,.76,hot),lava);
  float surf=exp(-max(phase,0.)*13.)*(.75+.32*cos(phase*150.+perturb.y*3.));
  color+=vec3(.53,.91,1.)*surf*(.72+.38*perturb.x)*(.28+day)*(1.-lava);
  gl_FragColor=vec4(fogAt(color,loc),terrainMix*(1.-smoothstep(25700.,33500.,length(q))));
}`;function Mu(i,t){let e=[],n=[],r=l=>Math.sign(l)*(Math.abs(l)*10.8+Math.pow(l/165,8)*35e3);for(let l=-165;l<=165;l++){let h=r(l);for(let u=-165;u<=165;u++){let d=r(u),p=e.length/3;if(e.push(d,h,pr(d,h)),u<165&&l<165){let g=p+330+1;n.push(p,p+1,g,g,p+1,g+1)}}}let o=Xl(new de,{position:[e,3]});o.setIndex(n),o.computeVertexNormals();let a=zt(i,o,Et(t,iv,{transparent:!0},nv),-2),c=zt(i,new me(72e3,72e3),Et(t,rv,{transparent:!0},sv),-1);return{land:a,ocean:c}}var bu=Rs+ni+`
uniform float cityPower,growth,tm,seaZ;
attribute vec4 origin,shape,paint;
varying vec3 loc,norm,paintRGB,lp,extent;
varying float kind,salt;
void main(){
  salt=origin.w;kind=paint.w;
  paintRGB=paint.xyz;
  extent=shape.xyz;
  lp=position*extent;
  vec3 anchor=origin.xyz;
  float a=shape.w;
  if(kind==7.||kind==8.){
    float dir=cos(a);
    anchor.x=mod(origin.x+tm*dir*(12.+24.*salt)+1190.,2380.)-1190.;
    if(kind==8.){
      anchor.y+=53.*sin(tm*.17+salt*13.);anchor.z+=18.*sin(tm*.42+21.*salt);
    }
  }
  if(kind==9.)anchor.y=mod(origin.y+tm*cos(a)*19.+845.,2360.)-845.;
  if(kind==10.){
    anchor.x=mod(origin.x+cos(a)*tm*11.+1790.,3580.)-1790.;
    anchor.y+=272.+66.*sin(.0038*anchor.x)+43.*sin(.0014*anchor.x);
    anchor.z=seaZ+.4+.27*sin(tm+salt*4.);
    a+=atan(.25*cos(.0038*anchor.x)+.061*cos(.0014*anchor.x));
  }
  if(kind==14.){lp.z-=shape.z*1.6*position.x*position.x;lp.y*=1.-1.7*abs(position.x);}
  if(kind==3.)lp.x*=position.z>.0?.006:1.;
  if(kind==13.){
    lp.xyz*=.94+.13*sin(position.y*12.+origin.x)*sin(position.z*10.+origin.y);
    lp.x+=.44*sin(.72*tm+anchor.x*.046)*(.5+position.z);
  }
  if(kind==5.){
    lp.xy*=.5-position.z;
    lp.x+=1.38*sin(.73*tm+anchor.x*.047)*(.5+position.z);
  }
  float s=sin(a),c=cos(a);
  mat2 basis=mat2(c,s,-s,c);
  loc=anchor+vec3(basis*lp.xy,lp.z);
  vec3 scar=impactAt(anchor.xy);
  if(kind!=11.&&kind!=12.&&kind!=10.&&max(extent.x,extent.y)<160.){
    float damage=smoothstep(.22,.98,scar.r);
    float h=max(0.,loc.z-12.);
    loc.xy+=damage*h*vec2(.18*sin(anchor.x),.21*cos(anchor.y));
    loc.z-=damage*h*(.66+.31*abs(sin(salt*42.+lp.x*.43+lp.y*.28)));
    loc.z+=pitAt(scar);
  }
  if(kind!=8.&&kind!=10.)loc.z+=displacement(loc);
  norm=vec3(basis*normal.xy,normal.z);
  if(kind==3.&&abs(normal.x)>.8)norm=normalize(norm+vec3(0.,0.,1.56));
  if(kind==5.)norm=normalize(norm+vec3(0.,0.,.31));
  if(kind==5.||kind==6.||kind==13.){
    loc.z-=shape.z*(1.-growth)*1.5;
    if(growth<.01)loc.z=-750.;
  }else{
    float rate=smoothstep(salt*.45,.52+salt*.48,cityPower);
    loc.z=mix(-22.,loc.z,rate);
    if(kind==8.&&rate<.98)loc.z=-90.;
    if(cityPower<.025)loc.z=-800.;
  }
  gl_Position=projectionMatrix*modelViewMatrix*vec4(loc,1.);
}`,ov=At+wa+`
varying vec3 loc,norm,paintRGB,lp,extent;
varying float kind,salt;
void main(){
  vec3 n=normalize(norm);
  vec3 eyeVec=normalize(eye-loc);
  float day=smoothstep(-.21,.21,dawn);
  float lit=1.-day;
  vec3 lighting=lightAt(n,loc);
  float sunSpot=pow(sat(dot(reflect(-lightDir,n),eyeVec)),36.);
  vec3 base=paintRGB;
  vec3 color=base*lighting;
  if(kind==1.||kind==2.){
    if(abs(n.z)<.5){
      bool tall=kind==1.;
      vec2 uv=vec2(abs(n.x)>.5?lp.y:lp.x,lp.z)+.5*vec2(abs(n.x)>.5?extent.y:extent.x,extent.z);
      float floors=tall?max(2.,floor(extent.z/4.2)):max(1.,floor(extent.z/3.6));
      vec2 spacing=tall?vec2(3.4,extent.z/floors):vec2(4.2,extent.z/floors);
      vec2 v=uv/spacing;
      vec2 frame=abs(fract(v)-.5);
      float unit=hash(floor(v)+salt*584.);
      vec2 aa=min(vec2(.25),fwidth(v)*.52);
      vec2 pane=1.-smoothstep((tall?vec2(.435,.37):vec2(.281,.24))-aa,
                              (tall?vec2(.445,.39):vec2(.3,.25))+aa,frame);
      float glass=pane.x*pane.y;
      if(!tall)glass*=.74*step(.21,unit);
      float border=min(.5*extent.x-abs(lp.x),.5*extent.y-abs(lp.y));
      float edge=max(.5*extent.x-abs(lp.x),.5*extent.y-abs(lp.y));
      glass*=smoothstep(.05,.59,edge);
      vec3 sky=reflect(-eyeVec,n);
      vec3 mirror=mix(vec3(.067,.113,.186),vec3(.483,.611,.758),sat(sky.z*1.67+.14));
      mirror+=vec3(1.,.73,.466)*sunSpot*.64;
      mirror=mix(mirror,vec3(.021,.084,.14),lit);
      float occ=smoothstep(.34,.37,unit);
      vec3 interior=mix(vec3(1.3,.591,.158),vec3(1.38,1.13,.694),unit);
      interior=mix(interior,vec3(.238,.871,1.2),step(.77,salt+azure*.3));
      vec3 win=mirror*(.63+unit*.43)*(.45+lighting*.54)+
               occ*interior*(tall?.074:.035)+interior*lit*occ*.84;
      color=mix(color,win,glass);
      if(tall){
        float band=step(.95,fract(v.y*.25))*step(.65,salt);
        vec3 neon=mix(vec3(.18,.96,1.61),vec3(1.5,.566,.16),step(.56,salt));
        color+=neon*(.022+.29*lit)*step(.68,salt)*(band+.85*(1.-smoothstep(.07,.64,edge))+.72*step(extent.z-1.4,uv.y));
      }
      color*=.71+.29*smoothstep(0.,12.,uv.y);
    }else{
      color*=.77+.2*hash(floor(lp.xy));
    }
  }else if(kind==3.){
    float rows=smoothstep(.78,.99,fract(abs(lp.x)*2.2));
    color*=.91-rows*.12+.12*nv(loc*1.6);
    color*=.88+.12*step(.12,fract(lp.y*2.8));
    color+=vec3(.33,.206,.134)*sunSpot;
  }else if(kind==4.){
    color=paintRGB*(.29+1.18*lit);
  }else if(kind==5.||kind==13.){
    float leaf=nv(loc*.65)+.32*nv(loc*2.8);
    color=mix(color,color*vec3(2.4,.58,.33),orchid);
    color*=.57+.88*leaf+.46*sat(lp.z/extent.z+.45);
    color+=vec3(.029,.069,.008)*day;
  }else if(kind==7.||kind==8.||kind==9.||kind==10.){
    float d=kind==9.?lp.y/extent.y:lp.x/extent.x;
    float across=abs(kind==9.?lp.x/extent.x:lp.y/extent.y);
    float lamp=step(.18,across)*step(.31,abs(d))*step(.02,lp.z);
    color+=lamp*(vec3(1.78,.26,.061)*step(.45,-d)+vec3(1.16,1.57,1.96)*step(.47,d));
    if(abs(d)<.28&&lp.z>0.)color=mix(color,vec3(.124,.25,.36),.61);
    if(kind==8.)color+=vec3(.061,.75,1.12)*step(.3,lp.z/extent.z);
  }else if(kind==11.){
    float stripe=1.-smoothstep(.105,.28,abs(lp.x));
    stripe*=step(.38,fract(lp.y*.081));
    float side=step(extent.x*.5-.72,abs(lp.x));
    if(extent.x>28.)color+=vec3(.63,.78,.875)*(1.-smoothstep(.14,.25,abs(abs(lp.x)-8.)))*step(.43,fract(lp.y*.085));
    color+=vec3(.88,.65,.15)*stripe+vec3(.47,.806,1.12)*side*(.22+lit);
  }else if(kind==12.){
    float stripe=1.-smoothstep(.075,.18,abs(lp.y));
    color+=vec3(.87,.76,.46)*stripe*step(.33,fract(lp.x*.12));
  }
  if(kind==11.||kind==12.){
    vec2 road=kind==11.?loc.xy:loc.yx;
    float lane=kind==11.?lp.x:lp.y;
    color*=.82+.23*nv(loc*1.9)+.08*nv(loc*.22);
    color*=1.-.16*smoothstep(.45,.85,cos(lane*2.));
    if(kind==11.&&extent.x>28.&&loc.y<80.){
      float junction=abs(mod(road.y+42.,84.)-42.);
      if(junction<6.)color=paintRGB*lighting;
      if(junction>7.&&junction<10.&&abs(lane)<15.&&fract(lane*.74)>.46)
        color=mix(color,vec3(.8,.74,.62)*lighting,.77);
    }
  }
  color+=vec3(.022,.019,.018);
  vec3 localHit=impactAt(loc.xy);
  if(localHit.r>.89&&kind!=10.)discard;
  color=mix(color,vec3(.052,.04,.032)*(.3+lighting)*(.35+nv(loc*.48)),smoothstep(.07,.88,localHit.r));
  gl_FragColor=vec4(fogAt(color,loc),1.);
}`,av=i=>[(i>>16)/255,(i>>8&255)/255,(i&255)/255];function Ta(i,t,e){let n=[],s=[],r=[];function o(c,l,h,u,d,p,g,v=0,m=0,f=0){n.push(c,l,h,f),s.push(u,d,p,m);let[b,y,x]=typeof g=="number"?av(g):g;r.push(b,y,x,v)}function a(){let c=new Oe;c.index=t.index,c.attributes=t.attributes,c.instanceCount=n.length/4;for(let[h,u]of Object.entries({origin:n,shape:s,paint:r}))c.setAttribute(h,new sn(new Float32Array(u),4));let l=zt(i,c,e);return l.frustumCulled=!1,l}return{add:o,finish:a}}function Su(i,t){let e=Et(t,ov,{},bu),n=Ta(i,new fi,e),s=n.add,r=Ta(i,new Ii(.5,.5,1,12).rotateX(Math.PI/2),e),o=r.add,a=Ta(i,new Ii(.34,.52,1,6).rotateX(Math.PI/2),e),c=a.add,l=Ta(i,new ze(.5,1),e),h=l.add,u=ce(51783),d=P=>P[Math.floor(u()*P.length)],p=[10897453,11229754,9197117,12021320,9000775,10244663],g=[13546387,15849650,14259562,15391684,15255446],v=[3560566,3632011,6452618,4679556,9274496,8417906],m=[1.6,.694,.155],f=[.137,1.18,1.61],b=5327688,y=12502991,x=(P,D)=>et(50,290,-P)*et(0,180,Math.abs(P+588))*et(-70,100,-D)*(25*Math.sin(D*.008)+13*Math.cos(D*.013));function T(P,D,F,R){let B=d([3167553,2709083,4157773,4286528,5337407,2646109]),z=u()*le;if(u()<.29&&Math.abs(P)<1350){A(P,D,F,R*1.28);return}if(Math.abs(P)<750&&Math.abs(D)<930){if(s(P,D,F+R*.24,R*.067,R*.069,R*.53,5452843,6),u()<.76){let X=d([3179105,8493118,11226917,8954941,5868601,2261608]);h(P,D,F+R*.66,R*.77,R*.73,R*.76,X,13,z);for(let $=0;$<4;$++){let nt=z+$*1.51;h(P+Math.cos(nt)*R*.21,D+Math.sin(nt)*R*.19,F+R*(.5+$*.079),R*.48,R*.49,R*.52,X,13,nt)}return}for(let X=0;X<3;X++)c(P,D,F+R*(.52+.21*X),R*(.76-X*.14),R*(.76-X*.14),R*.61,B,5,z+X*.47)}else c(P,D,F+R*.56,R*.87,R*.85,R,B,5,z)}function A(P,D,F,R){o(P,D,F+R*.5,.46,.46,R,7557945);for(let B=0;B<9;B++){let z=B*2.4+R,X=2.1+.9*Math.sin(B*8);h(P+Math.cos(z)*X*.49,D+Math.sin(z)*X*.49,F+R+.35*Math.cos(B),X*1.45,.84,.72,B%2?6844466:4214822,14,z)}}function C(P,D,F,R,B){let z=u(),X=12,$=d(g),nt=d(p);if(s(P,D,X+B*.5,F,R,B,$,2,0,z),s(P,D,X+.28,F+.64,R+.71,.56,7636098,0,0,z),s(P,D,X+B-.25,F+1.05,R+.87,.52,15459284,0,0,z),Math.abs(P)<500&&Math.abs(D)<700){let Tt=z<.5?-1:1,Vt=D-R*.5;s(P+1.7,Vt-2.55,12.17,3.2,5.1,.22,12168339),s(P+Tt*F*.26,Vt,12+B*.29,F*.39,5,B*.57,$,2,0,z),s(P+Tt*F*.26,Vt,12+B*.57+1,F*.46,5.5,2.35,nt,3,0,z),s(P,D+R*.5+1,12.84,F+4,.52,1.83,5929786),z>.44&&(s(P-3,D-1,12+B+2.1,F*.57,R*.64,4.4,$,2,0,z),s(P-3,D-1,12+B+5.28,F*.65,R*.7,2.55,nt,3,0,z))}if(z<.37){s(P,D,X+B+.25,F+.8,R+.8,.55,14337449),s(P-2,D,X+B+1.14,2.6,2.5,1.5,9865078);for(let Tt of[-1,1])s(P+Tt*F*.5,D,X+B+.72,.36,R,.79,$),s(P,D+Tt*R*.5,X+B+.72,F,.36,.79,$)}else s(P,D,X+B+1.03,F+1.6,R+1.4,2.6,nt,3,0,z);let dt=P-F*.26;s(dt,D-R*.5-1.4,13.87,5.7,3.4,3.74,$),s(dt,D-R*.5-3.13,13.49,4.9,.16,2.95,9993573),s(dt,D-R*.5-5.98,12.04,5.6,5.8,.12,13677720),z>.72&&s(P+F*.27,D+R*.5+4,12.1,5.4,6.2,.24,3124161),z<.51&&s(P,D+R*.5+8,12.76,F+4,.35,1.6,11897449),s(P+1.7,D-R*.5-.28,X+1.58,2.5,.75,3.26,5583915,0,0,z),s(P+1.7,D-R*.5-.49,X+3.44,3.14,1.14,.24,m,4,0,z)}function L(P,D,F,R,B,z=!1){let X=u(),$=d(v),nt=z?m:10983045;if(!z&&X<.35){s(P,D,11+B*.5,F,R,B,$,1,0,X),s(P,D,11+B,F+.6,R+.6,.85,y),s(P+F*.18,D,13+B,F*.33,R*.56,4,8878443);return}let dt=z?o:s;if(dt(P,D,11+B*.5,F,R,B,$,1,0,X),dt(P,D,12+B,F+1.8,R+1.8,1.8,nt,z?4:0,0,X),dt(P,D,12+B+B*.047,F*.74,R*.74,B*.092,$,1,0,X),B>117&&X>.53&&(dt(P,D,12+B*1.094,F*.77,R*.77,2,nt,z?4:0,0,X),dt(P,D,12+B*1.14,F*.41,R*.41,B*.09,y,1,0,X),o(P,D,12+B*1.24,1.62,1.62,B*.15,y,0,0,X),o(P,D,12+B*1.315,2.5,2.5,2.6,m,4,0,X)),z){for(let Tt=0;Tt<12;Tt++){let Vt=Tt*le/12;s(P+.5*F*Math.cos(Vt),D+.5*R*Math.sin(Vt),12+B*.5,1.7,2,B,f,4,0,X)}for(let Tt=0;Tt<3;Tt++)o(P,D,12+B*(.36+Tt*.26),F*1.14,R*1.14,4,y,0,0,X)}}for(let P=-9;P<5;P++){let D=P*84;D<82&&(s(0,D,12,2360,12,.32,b,12),s(0,D,11.9,2360,16,.22,10065286));for(let F=-15;F<15;F++){let R=F*84+42;if(!(!(D<ii(R)-qi(R)-76)||Math.hypot(R,D)>1310))for(let z of[-1,1])for(let X of[-1,1]){let $=D+X*_(15,20),nt=R+z*_(11,17)+x(R,$);if(Math.abs(nt)<30)continue;if(Wi(R*.006+13,D*.005)<.23&&Math.abs(R)>65){s(nt,$,11.91,23,28,.12,7895108);for(let Vt=0;Vt<4;Vt++)T(nt+_(-8,8),$+_(-9,9),12,_(5,11));continue}u()>.12&&C(nt,$,_(14,20),_(12,17),u()<.72?_(3.3,4.4):_(6.3,7.5));let dt=nt+z*5,Tt=$+X*11;Math.abs(dt)>23&&Math.abs(R-dt)<30&&T(dt,Tt,11,_(7,13)),z===1&&u()>.25&&T(R+x(R,$),$+3,11,_(9,17))}}}for(let P=-14;P<=14;P++){let D=P*84;if(D<-56&&D!==-588)for(let F=0;F<38;F++){let R=-845+F*24,B=x(D,R),z=x(D,R+24),X=-Math.atan2(z-B,24),$=Math.hypot(24,z-B)+.7;s(D+(B+z)/2,R+12,12,11,$,.33,b,11,X),s(D+(B+z)/2,R+12,11.91,15,$,.23,13085578,0,X)}else D&&(s(D,-389,12,11,912,.33,b,11),s(D,-389,11.91,15,912,.23,13085578));for(let F=-21;F<3;F++)if(F%3!==0){let R=F*39;if(R>ii(D)-qi(D)-14)continue;let B=D===0?17.4:D+6+x(D,R);s(B,R,15.4,.24,.24,7,y),s(B,R,19.1,1.13,1.13,.83,m,4)}}for(let P=0;P<12;P++){let D=484+94*P;s(0,D,12,2660,18,.35,b,12);for(let F=-14;F<=14;F++){let R=F*94;P===0&&s(R,980,12,15,1090,.4,b,11);let B=R+47,z=D+47;if(Math.abs(B)<100&&z<859||Math.hypot(B,z-422)>1650||z<ii(B)+qi(B)+78)continue;if(u()<.115){for(let dt=0;dt<22;dt++)T(B-33+66*u(),z-33+66*u(),11,14+u()*14);continue}let $=15+Math.exp(-Math.hypot(B-120,z-1080)/591)**2*(110+206*u()),nt=(.28+.69*u())*$;nt<32?(s(B,z,12+nt/2,_(29,66),_(30,55),nt,d(g),2,0,u()),s(B,z,12+nt,18,16,1.9,11578017)):L(B+_(-6,6),z+_(-6,6),35+27*u(),36+23*u(),nt,u()<.048),nt>90&&L(B-30,z-25,15,19,nt*.51)}}L(176,952,67,65,154,!0),L(-196,806,63,60,126,!1);for(let P of[-1,1]){for(let D=0;D<12;D++){let F=P*(34+275*u()),R=433+u()*56;R>ii(F)+qi(F)+14&&T(F,R,11,11+5*u())}for(let D=-1420;D<=1420;D+=20){let F=ii(D)+P*(qi(D)+21);s(D,F,8,21,18,9,8491415),s(D,F-P*8.3,12.8,21,.91,.79,12756363),Math.abs(D)>36&&u()<.63&&T(D,F+P*16,11,10+8*u())}}for(let P of[-588,0,588]){let D=ii(P),F=P===0?34:19;s(P,360,13,F,2370,2.14,b,11);for(let R of[-1,1]){let B=P+R*(F/2-.5);s(B,D,14.3,1,411,1.52,y),s(B,D,15.25,.72,411,.46,9930614);for(let z of[-1,1]){let X=D+z*71;s(B,X,21,4.3,6.4,89,10271433),s(B,X,65.7,4.92,7.07,2.81,m,4);for(let $=0;$<=35;$++){let nt=$/35,dt=3+44*nt*nt;s(B,D+z*nt*70,15+dt*.5,.49,.64,dt,$%6===0?f:y,$%6===0?4:0),s(B,D+z*nt*70,15+dt,.95,2.3,1.52,y)}}}if(!P)for(let R=-812;R<84;R+=84)for(let B of[-1,1])s(B*15.6,R,14.18,2.45,64,.42,13216388),A(B*15.6,R+6,14.4,_(11,17)),A(B*15.6,R+24,14.4,_(8,13));for(let R=0;R<94;R++){let B=R%2?1:-1;s(P+B*(P?F*.2:d([4,10])),_(-820,1480),15.04,2.08,4.96,1.72,d(p),9,B>0?0:Math.PI,u())}}function _(P,D){return ye(P,D,u())}for(let P=-9;P<12;P++){let D=P>0?484+94*(P-1):P*84;for(let F=0;F<23;F++){let R=F%2?1:-1;s(_(-1140,1140),D+R*2.21,13.52,5.8,2.51,2.26,d(g),7,R>0?0:Math.PI,u())}}for(let P=0;P<14;P++)s(_(-1540,1540),_(-75,75),0,24,7,4,y,10,P%2?0:Math.PI,u());for(let P=-14;P<=15;P++)for(let D=-15;D<=15;D++){let F=D*335,R=P*335;if(Math.hypot(F,R-420)>5200||Math.abs(R-ii(F))<268||Math.abs(F)<1570&&R>-1030&&R<1780)continue;let B=Wi(D*.27+12,P*.26);if(B<.19)continue;let z=(Wi(D*.24,P*.32)-.5)*.92,X=Math.cos(z),$=Math.sin(z);s(F,R,11.96,328,13,.35,b,12,z),D%3===0&&s(F-156,R,12,12,337,.34,b,11);for(let nt=-3;nt<=3;nt++)for(let dt=-2;dt<=2;dt++){if(!dt||u()>B+.32)continue;let Tt=nt*39+_(-4,4),Vt=dt*49+_(-9,9),kt=F+Tt*X-Vt*$,Z=R+Tt*$+Vt*X,K=_(3,7)+(B>.63?_(0,10):0);s(kt,Z,11.6+K*.5,_(18,31),_(17,28),K,d(g),2,z,u()),u()<.48&&s(kt,Z,11.6+K,26,22,2,d(p),3,z)}}for(let P=0;P<5500;P++){let D=_(-4780,4780),F=_(-2470,4700);if(Math.abs(D)<1420&&F>-854&&F<1680)continue;let R=pr(D,F);R<3||R>930||Wi(D*.0027,F*.0027)<.36||T(D,F,R-1,3+6*u())}let S=n.finish(),N=r.finish(),V=a.finish();return{buildings:S,structures:N,foliage:V,canopy:l.finish(),vertex:bu}}var lv=At+Bn+`
uniform mat3 objectLight;
uniform vec3 eye;
uniform mat4 frame,invP;
uniform float strength,vapor;
varying vec2 st;
float cloudMass(vec3 p){
  vec3 point=vec3(p.xy*.00069,p.z*.00111)+vec3(tm*.023,-tm*.008,tm*.007);
  point.xy+=.26*warp(point*.86).xy;
  float wisps=fbm4(point*1.37+seed);
  float anvil=nv(point*.44+seed*.61);
  float cover=mix(wisps,anvil,.39);
  // A lighter column directly above the landing corridor.
  float gap=1.-smoothstep(400.,2030.,length(p.xy-vec2(150.,-230.)));
  float density=smoothstep(.44,.708,cover-.205*gap+.06*vapor);
  float cap=smoothstep(1170.,2190.,p.z)*(1.-smoothstep(3150.,4520.,p.z));
  return density*cap;
}
void main(){
  vec4 ray=invP*vec4(st*2.-1.,1.,1.);
  vec3 d=normalize(mat3(frame)*ray.xyz);
  if(abs(d.z)<.004)discard;
  float start=(1140.-eye.z)/d.z,end=(4500.-eye.z)/d.z;
  float a=max(.0,min(start,end)),b=min(33000.,max(start,end));
  if(a>=b)discard;
  float n=detail>1.5?29.:detail>.5?17.:10.;
  float stepLen=(b-a)/n;
  vec3 column=eye+d*clamp((2600.-eye.z)/d.z,a,b);
  vec3 q=normalize(objectLight*vec3(column.xy,200000.));
  float intact=(1.-atmosphereGap(q))*(1.-aridity(q))*max(vapor,smoothstep(.0,.24,water));
  if(intact<.001)discard;
  float pos=a+stepLen*(.425+.15*hash(gl_FragCoord.xy));
  vec4 sum=vec4(0.);
  float lit=smoothstep(-.07,.16,dawn);
  for(int i=0;i<29;i++){
    if(float(i)>=n||sum.a>.986)break;
    vec3 p=eye+pos*d;
    float mass=cloudMass(p);
    if(mass>.009){
      float shadow=cloudMass(p+lightDir*373.);
      float local=sat(.74+(mass-shadow)*1.2-shadow*.42+.27*(p.z-2060.)/2010.);
      vec3 color=mix(vec3(.265,.37,.626),vec3(1.06,.976,.916),local);
      color+=vec3(.26,.164,.12)*pow(sat(dot(d,lightDir)),5.);
      color=mix(vec3(.105,.116,.22),color,lit);
      float alpha=1.-exp(-mass*.0029*stepLen);
      sum+=vec4(color,1.)*alpha*(1.-sum.a);
    }
    pos+=stepLen;
  }
  gl_FragColor=vec4(sum.rgb/max(.001,sum.a),sum.a*strength*intact);
}`,Aa=class{constructor(t){this.common=t,this.impacts=new ba(t),this.local={...t,...he({eye:new I,terrainMix:0,seaZ:0,growth:1,cityPower:1,lightMap:null,sunMatrix:new jt,shadowReady:0,frame:new jt,invP:new jt,strength:0})},this.local.cityMask={value:this.impacts.damage.texture},this.local.cityTides={value:fr()},this.local.cityTideCount={value:0},this.clouds=new Ve;let e=Et(this.local,lv,{transparent:!0,depthTest:!1,depthWrite:!1},Vi);zt(this.clouds,new me(2,2),e).frustumCulled=!1,this.cam=new Ee,this.shadowCam=new Mn(-1560,1560,1640,-1640,50,12200),this.ground=new Ve,this.town=new Ve,this.counter=0}build(){this.map||(this.map=Mu(this.ground,this.local),this.city=Su(this.town,this.local),this.impacts.buildDebris(this.local,pr),this.depth=new Ue(2048,2048,{minFilter:ke,magFilter:ke,depthBuffer:!0,depthTexture:new Pi(2048,2048,Nn)}),this.local.lightMap.value=this.depth.depthTexture,this.depthMaterial=Et(this.local,ni+"varying vec3 loc; void main(){if(impactAt(loc.xy).r>.89)discard;gl_FragColor=vec4(1.);}",{colorWrite:!1},this.city.vertex))}shadows(t){let e=this.local,n=this.shadowCam;e.shadowReady.value=0,!(e.dawn.value<-.02||e.detail.value<.5||e.cityPower.value<.04||this.zoom<.717)&&((this.counter++%3===0||!this.shadowValid)&&(n.position.copy(e.lightDir.value).multiplyScalar(5910),n.position.y+=270,n.lookAt(0,270,0),n.updateMatrixWorld(!0),e.sunMatrix.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this.town.overrideMaterial=this.depthMaterial,t.setRenderTarget(this.depth),t.clearDepth(),t.render(this.town,n),this.town.overrideMaterial=null,this.shadowValid=!0),e.shadowReady.value=1)}tick(t,e,n){if(this.zoom=e,e<.42)return;this.build();let s=this.local,r=this.cam,o=this.impacts.damage.hits,a=Date.now(),c=0;for(;c<o.length&&a-o[o.length-1-c][4]<ei*1e3;)c++;s.cityTideCount.value=c;let l=fa(s.cityTides,c);for(let u=0;u<c;u++){let d=o[o.length-1-u];l[u*8]=d[0],l[u*8+1]=d[1],l[u*8+2]=d[3],l[u*8+3]=Math.max(0,(a-d[4])/1e3)}r.copy(t),r.position.z-=1,r.position.multiplyScalar(Ps),r.near=Xt(r.position.z*8e-4,.41,47),r.far=22e4;let h=t.projectionMatrix.elements;r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=h[8],r.projectionMatrix.elements[9]=h[9],r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.updateMatrixWorld(!0),s.frame.value.copy(r.matrixWorld),s.invP.value.copy(r.projectionMatrixInverse),s.eye.value.copy(r.position),s.terrainMix.value=et(.483,.59,e),s.strength.value=et(.465,.609,e)*(1-et(.69,.85,e))*et(1,2,s.age.value),s.seaZ.value=Xt((s.water.value-.5)*67,-30,32),s.growth.value=et(2.08,3,s.age.value)*et(.56,.705,e)*et(0,.25,s.water.value),s.cityPower.value=et(3,4,s.age.value)*et(.525,.615,e)*s.life.value,this.city.buildings.visible=this.city.structures.visible=s.cityPower.value>.02,this.city.canopy.visible=this.city.foliage.visible=s.growth.value>.03&&e>.64,this.shadows(n)}render(t,e){if(this.zoom<.465)return;let s=this.local;s.terrainMix.value>.001&&(t.clearDepth(),t.render(this.ground,this.cam),t.render(this.town,this.cam),e(),t.render(this.impacts.scene,this.cam)),s.strength.value>.001&&t.render(this.clouds,this.cam)}};var cv=At+`
varying vec2 st;
void main(){
  vec2 x=(st-.5)*vec2(2.28,1.26);
  vec3 p=vec3(x*2.12,7.34);
  p.xy*=rot(-.18);
  float m=fbm(p*.84);
  vec3 d0=warp(p*.8+5.)*.47+warp(p*2.6)*.129;
  float dist=x.y-.55*x.x+.185+.57*(m-.51)+.18*d0.x;
  float band=exp(-sq(dist*3.3))+.23*exp(-sq((dist-.49)*7.));
  p+=d0;
  float dens=fbm(p*2.+m*1.5);
  float w=fbm(p*4.85+2.03*dens);
  float filament=fbm(p*14.+2.*w+3.*dens);
  float thin=fbm4(p*48.+filament*2.);
  float warpD=dens+.41*(w-.5)+.24*(filament-.5)+.077*(thin-.5);
  float light=exp(-abs(warpD-.56)*15.);
  vec3 background=vec3(.008,.013,.044)+vec3(.033,.038,.12)*m*m*2.;
  float t=sin(.8+x.x*5.+m*4.5);
  vec3 gas=mix(vec3(.052,.18,.54),vec3(.39,.099,.41),.5+.5*t);
  vec3 c=background+gas*(.18+.99*band)*pow(w,1.95);
  c+=band*mix(vec3(.18,.28,.72),vec3(.69,.21,.40),smoothstep(.4,.55,m))*light*(.42+.77*filament);
  c+=band*vec3(1.,.57,.36)*light*light*pow(filament,3.4)*2.;
  c+=vec3(.21,.58,.76)*band*pow(max(0.,1.-abs(warpD-.4)*6.),3.)*w*.31;
  c*=.32+.68*smoothstep(.28,.56,warpD);
  c+=vec3(.26,.32,.65)*pow(thin,5.)*band*.7;
  c+=vec3(.12,.09,.21)*pow(filament,4.)*2.;
  // Unresolved stars are part of the far dust layer.
  for(int k=0;k<3;k++){
    vec2 v=st*vec2(1620.,924.)*(1.+float(k)*.35);
    float f=hash(floor(v));
    c+=vec3(.77,.82,1.)*pow(f,35.)*.65*(.19+band)*exp(-dot(fract(v)-.5,fract(v)-.5)*15.);
  }
  gl_FragColor=vec4(c,1.);
}`,hv=`
vec3 airColor(vec3 dir){
  float h=clamp(dir.z,-.16,1.);
  float rising=smoothstep(-.15,.25,dawn);
  float sundot=max(0.,dot(dir,lightDir));
  vec3 horizon=mix(vec3(.09,.15,.34),vec3(1.07,.613,.408),rising);
  vec3 upper=mix(vec3(.008,.01,.055),vec3(.064,.312,.69),rising);
  vec3 sunset=mix(horizon,upper,1.-exp(-max(0.,h)*4.3));
  sunset+=vec3(.7,.38,.1)*rising*(.42*pow(sundot,9.)+.59*pow(sundot,128.)+2.9*pow(sundot,1500.));
  sunset+=vec3(.08,.18,.27)*(1.-smoothstep(.0,.12,abs(h)));
  return sunset;
}
`,uv=At+hv+`
uniform sampler2D atlas;
uniform vec2 res;
uniform float systemTime;
// Three staggered trails in the distant sky, occluded by foreground worlds.
vec3 passingMeteors(vec2 uv){
  float cycle=floor(systemTime/24.);
  float phase=mod(systemTime,24.)-3.-hash(vec2(cycle,seed))*5.;
  if(phase<0.||phase>4.)return vec3(0.);
  float flip=hash(vec2(seed,cycle+13.))<.5?-1.:1.;
  float driftY=.62+.25*hash(vec2(cycle,31.));
  vec3 sum=vec3(0.);
  for(int i=0;i<3;i++){
    float k=float(i),t=(phase-.34*k)/ (2.12+.16*k);
    vec2 path=vec2(1.48*flip,-.46+.047*k);
    vec2 head=vec2(.5,driftY-.09*k)+(t-.5)*path;
    vec2 d=(uv-head)*res;
    vec2 axis=normalize(path*res);
    float along=-dot(d,axis),across=abs(dot(d,vec2(-axis.y,axis.x)));
    float width=max(.85,res.y*.0015)*(1.-.13*k);
    float tail=exp(-max(0.,along)/(.073*res.x))*smoothstep(-width,width,along);
    float core=exp(-length(d)/(width*2.));
    vec3 tint=mix(vec3(.26,.73,1.5),vec3(1.5,.53,.22),k*.5);
    sum+=tint*(tail*(exp(-across/width)*1.85+.18*exp(-across/(width*6.)))+core*3.);
    sum+=vec3(2.)*core*core;
  }
  return sum;
}
uniform vec2 drift,aspect;
uniform mat4 cameraToWorld,inverseP;
varying vec2 st;
void main(){
  vec2 p=(st-.5)*aspect;
  vec2 tc=.5+p+drift*.008+vec2(sin(tm*.029),cos(tm*.041))*.009;
  vec3 c=texture2D(atlas,tc).rgb;
  vec3 haze=texture2D(atlas,.5+p*.87+drift*.014+vec2(.16,-.09)+sin(tm*.04)*.015).rgb;
  // Advect fine gas separately from the distant star atlas.
  if(nearGround<1.){
    vec3 domain=vec3(p*vec2(6.,4.)+drift*.04,seed+tm*.018*motion);
    vec3 wind=warp(domain)+.29*warp(domain*3.7-tm*.023*motion);
    float gas=fbm4(domain*3.2+wind*1.76);
    float veil=exp(-abs(gas-.54)*22.);
    float dust=smoothstep(.31,.68,gas);
    vec3 threads=mix(vec3(.10,.46,.78),vec3(.69,.19,.48),dust);
    float band=smoothstep(.054,.39,c.r+c.b+haze.b*.25);
    c*=1.+band*(dust-.54)*.49;
    c+=threads*band*veil*(.09+.31*nv(domain*38.+wind*9.));
  }
  c=(c+haze*.19)*(1.-.49*system);
  if(system>.90&&motion>.5)c+=passingMeteors(st)*smoothstep(.90,1.,system);
  if(nearGround>0.){
    vec4 ray=inverseP*vec4(st*2.-1.,1.,1.);
    vec3 dir=normalize(mat3(cameraToWorld)*ray.xyz);
    vec3 col=airColor(dir);
    if(dir.z>-.1){
      vec3 v=vec3(dir.xy/max(dir.z+.09,.05),tm*.009)*vec3(.66,.80,1.);
      float scud=fbm4(v+seed)+fbm4(v*3.)*.28;
      col=mix(col,mix(vec3(.23,.28,.42),vec3(1.,.88,.77),smoothstep(-.1,.4,dawn)),
              smoothstep(.65,.84,scud)*smoothstep(-.02,.16,dir.z)*.68);
    }
    c=mix(c,col+c*.2*(1.-smoothstep(-.08,.23,dawn)),nearGround);
  }
  gl_FragColor=vec4(c,1.);
}`,dv=`
uniform vec2 drift,res;
uniform float tm,nearGround,motion,system;
varying vec4 tint;
varying float size;
attribute vec2 params;
void main(){
  vec2 p=position.xy;
  float z=position.z;
  p+=drift*vec2(.017,.027)*z;
  p+=motion*vec2(sin(tm*.03+z),cos(tm*.024))*z*.016;
  p=fract(p+1.04)*1.08-.54;
  gl_Position=vec4(p*2.,.999,1.);
  float f=pow(params.x,6.);
  size=f;
  gl_PointSize=clamp((.81+f*3.2+pow(f,19.)*17.)*res.y/950.,1.,42.);
  vec3 col=mix(vec3(.49,.76,1.2),vec3(1.22,.87,.73),params.y);
  tint=vec4(col,(.62+.68*f)*(.79+.21*sin(tm*2.14+params.y*987.))*(1.-nearGround));
}`,fv=`
varying vec4 tint; varying float size;
void main(){
  vec2 p=abs(gl_PointCoord*2.-1.);
  float d=length(p);
  float bright=exp(-d*d*6.5);
  if(size>.85){
    bright=exp(-d*5.5)+exp(-d*d*90.)*1.2;
    bright+=exp(-min(p.x,p.y)*40.-d*3.)*.83;
  }
  gl_FragColor=vec4(tint.rgb*bright,tint.a);
}`;function wu(i,t,e){let n=new Ue(2560,1440,{depthBuffer:!1}),s=new Ve,r=new Mn(-1,1,1,-1,0,1),o=zt(s,new me(2,2),Et(e,cv,{},Vi));o.frustumCulled=!1,i.setRenderTarget(n),i.render(s,r),i.setRenderTarget(null),o.material.dispose(),o.geometry.dispose();let a={...e,...he({systemTime:0,atlas:n.texture,aspect:new Ut(.9,.9),inverseP:new jt,cameraToWorld:new jt})},c=zt(t,new me(2,2),Et(a,uv,{depthWrite:!1,depthTest:!1},Vi),-200);c.frustumCulled=!1;let l=ce(8566),h=[],u=[];for(let p=0;p<8100;p++)h.push(l(),l(),l()),u.push(l(),l());let d=pn(t,e,{position:[h,3],params:[u,2]},dv,fv,-180);return(p,g)=>{e.system.value>.9&&e.motion.value&&(a.systemTime.value+=g),a.inverseP.value.copy(p.projectionMatrixInverse),a.cameraToWorld.value.copy(p.matrixWorld),a.aspect.value.set(Math.min(.9,p.aspect*.5),Math.min(.9,1.61/p.aspect)),d.visible=e.nearGround.value<.99}}var Kl=`
float continent(vec3 q,out vec3 terrain,out float twist1){
  vec3 v=q*3.65+vec3(seed);
  twist1=fbm(v*1.48);
  terrain=v+twist1*.85+.074*warp(v*4.);
  return fbm(terrain);
}
`,pv=At+Be+Bn+Kl+`
uniform mat3 objectLight;
uniform float steamFade;
void main(){
  vec3 ray=normalize(objectLight*(vWorld-cameraPosition));
  vec3 start=normalize(vP)*1.16;
  float along=-dot(start,ray);
  float path=along-sqrt(max(0.,along*along-1.16*1.16+1.));
  vec3 mid=normalize(start+ray*path*.5);
  vec3 sun=normalize(objectLight*lightDir);
  float day=smoothstep(-.32,.6,dot(mid,sun));
  float forward=pow(max(dot(ray,sun),0.),7.);
  float jitter=hash(floor(gl_FragCoord.xy));
  vec4 sum=vec4(0.);
  for(int i=0;i<scarCount;i++){
    vec4 hit=scarAt(i);
    float t=hit.w;
    if(t>112.||sum.a>.98)break;
    vec3 source=texelFetch(scarRows,ivec2(1,i),0).xyz;
    if(source.y<=0.)continue;
    float radius=source.x;
    float power=sqrt(min(1.,source.y*5.));
    float front=max(boilFront(radius,t),radius>${Hi}?1.09:0.)*radius;
    float width=.035+.084*power;
    if(abs(distance(mid,hit.xyz)-front)>width*2.5+path*.6)continue;
    vec3 terrain;
    float twist1;
    float ground=continent(mid,terrain,twist1)+(.495-source.z)*.56;
    float coast=1.-smoothstep(.41,.63,ground);
    float eddy=fbm4(mid*9.+vec3(.022*t,seed,.0));
    float feed=(.17+.83*coast)*smoothstep(.16,.61,eddy);
    float energy=smoothstep(.12,2.6,t)*(1.-smoothstep(32.,112.,t))*power*feed;
    float top=.014+(.06+.084*power)*smoothstep(.3,8.,t)*(.36+.64*feed);
    float count=detail>1.5?15.:9.;
    float stride=path/count;
    for(int j=0;j<15;j++){
      if(float(j)>=count||sum.a>.98)break;
      vec3 p=start+ray*(float(j)+jitter)*stride;
      float h=length(p)-1.,z=h/top;
      if(z>1.||z<0.)continue;
      vec3 q=normalize(p);
      float dist=distance(q,hit.xyz)-front;
      float spread=width*(.3+z);
      if(abs(dist-.091*z)>spread*1.7)continue;
      // Wind shear, large overturning lobes and fine turbulent strands.
      vec3 flow=p*24.-q*t*.32+vec3(1.,.18,-.26)*(h*12.-.065*t);
      vec3 roll=warp(flow*.52+seed);
      float noise=fbm4(flow+roll*2.7);
      float crosswind=(dist-.091*z+width*(noise-.5)*1.15)/spread;
      float density=exp(-crosswind*crosswind*2.4)*smoothstep(.32,.64,noise);
      density*=smoothstep(0.,.08,z)*(1.-smoothstep(.52,1.,z));
      float opacity=1.-exp(-density*stride*energy*29.);
      float scatter=.35+.65*day+.48*forward;
      float light=.27+.65*noise+.75*(noise-nv(flow+roll*2.7+sun*.48));
      vec3 color=mix(vec3(.32,.48,.69),vec3(1.14,1.21,1.28),light)*scatter;
      color+=vec3(1.45,.48,.09)*exp(-z*5.)*(1.-smoothstep(14.,72.,t));
      sum.rgb+=color*(1.-sum.a)*opacity;
      sum.a+=(1.-sum.a)*opacity;
    }
  }
  gl_FragColor=vec4(sum.rgb/max(.0001,sum.a),sum.a*steamFade);
}`;function Tu(i,t){t.steamFade={value:0};let e=zt(i,new Te(1.16,128,80),Et(t,pv,Ke),4);return({zoom:n,age:s,scars:r})=>{t.steamFade.value=(1-et(.45,.523,n))*et(1,2,s),e.visible=t.steamFade.value>.001&&r.some(o=>o.t<112&&(o.escaped||o.condensate))}}var Au=`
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
`,mv=Bn+`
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
}`,gv=dr+Bn+`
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
`,vv=At+Be+Au+Kl+gv+`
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
}`,xv=At+Be+Au+Bn+`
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
}`,yv=At+Be+Zl+`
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
}`,_v=At+Be+`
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
}`;function Ql(i,t,e,n,s=.34,r=1,o=!1){let a=Ae(i);a.rotation.order="ZXY",a.rotation.z=s,a.rotation.x=1.84,a.scale.setScalar(e);let c={...t,...he({opacity:r,centerWorld:new I,ringTint:new I(...n),bodyRadius:e})};if(zt(a,new tr(1.13,2.35,240),Et(c,_v,{...Ke,side:xe,forceSinglePass:!0}),4),o){let l=ce(567),h=[],u=[];for(let d=0;d<15500;d++){let p=l()*le,g=1.25+.98*l();h.push(g*Math.cos(p),g*Math.sin(p),(l()-.5)*(.008+.053*l()**4)),u.push(l(),l())}pn(a,c,{position:[h,3],extra:[u,2]},At+`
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
    }`,ti,5)}return{axis:a,uniforms:c,tick(l){i.getWorldPosition(c.centerWorld.value),c.opacity.value=r*l,a.visible=l>.01}}}function Eu(i,t){let e=Ae(i),n=Ae(e),s=new Te(1,320,192),r=Ql(e,t,1,[1.09,.95,1.08],.37,1,!0),o={...t,...he({centerWorld:new I,objectLight:new Ot,ringNormal:new I,cloudFade:1,atmosphere:1,sphereSize:1,hero:0,scarRows:fr(),scarCount:0,weatherCount:0,integrity:1,breakup:-1})},a=zt(n,s,Et(o,vv,{},mv)),c=zt(n,new Te(1,192,128),Et(o,xv,{...Ke,side:xe,forceSinglePass:!0}),2);c.scale.setScalar(1.028);let l=zt(e,new Te(1.26,128,80),Et(o,yv,{...Ge,side:be}),3),h=Tu(n,o),u=new I;return{root:e,body:a,surface:n,clouds:c,air:l,ringed:r,tick(d){n.updateWorldMatrix(!0,!1),e.getWorldPosition(o.centerWorld.value),o.objectLight.value.setFromMatrix4(n.matrixWorld).invert(),o.ringNormal.value.set(0,0,1).applyQuaternion(r.axis.quaternion),h(d),o.hero.value=d.hero,o.integrity.value=d.core??1,o.breakup.value=d.rupture??-1,o.sphereSize.value=e.scale.x;let p=1-et(.4,2.5,o.breakup.value);o.atmosphere.value=(1-et(.46,.55,d.zoom))*p,l.visible=o.atmosphere.value>.01,o.cloudFade.value=(1-et(.59,.68,d.zoom))*p,c.visible=o.cloudFade.value>.001&&d.age>.9,r.tick(p*(1-et(.47,.59,d.zoom))*d.rings*et(0,.84,d.age)),o.scarCount.value=d.scars.length;let g=d.cityHits??[],v=Date.now(),m=0;for(;m<g.length&&v-g[g.length-1-m][4]<ei*1e3;)m++;o.weatherCount.value=d.scars.length+m;let f=fa(o.scarRows,o.weatherCount.value);for(let b=0;b<m;b++){let[y,x,T,A,C]=g[g.length-1-b],L=(d.scars.length+b)*8;u.set(y,x,2e5+T).applyMatrix3(o.objectLight.value).normalize().toArray(f,L),f[L+3]=Math.max(0,(v-C)/1e3),f[L+4]=Math.max(750,A*7)/2e5}d.scars.forEach((b,y)=>{b.n.toArray(f,y*8),f[y*8+3]=b.t,f[y*8+4]=b.radius,f[y*8+5]=(b.escaped||0)+(b.condensate||0),f[y*8+6]=b.initialSea??.5})}}}var Cu=15,Ru=`
float cycle(float id){return fract(tm/(89.+3.7*id)+.38197*id);}
float storm(float phase){
  return smoothstep(.035,.19,phase)*(1.-smoothstep(.19,.54,phase));
}
float extent(float id){return .088+.125*fract(.67*id+.16);}
vec3 region(float id){
  float a=id*2.39996,lat=.59*sin(id*3.72);
  return vec3(cos(a)*cos(lat),sin(lat),sin(a)*cos(lat));
}
vec3 fieldAxis(vec3 base,float id){
  vec3 east=normalize(cross(base,vec3(0.,1.,0.)));
  float tilt=.94*cos(id*2.37)+.21;
  return east*cos(tilt)+cross(base,east)*sin(tilt);
}
`,Mv=At+Be+Ru+`
// Sample a slice through 3D convection cells without seams at the poles.
float convection(vec3 q,float pixel){
  if(pixel>.65)return .55;
  vec3 tile=floor(q),local=fract(q);
  float first=9.,second=9.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){
    vec3 offset=vec3(i,j,k);
    vec3 r=fract((tile+offset)*vec3(.1031,.1030,.0973));
    r+=dot(r,r.yxz+33.33);
    vec3 center=fract((r.xxy+r.yzz)*r.zyx);
    vec3 d=offset+.14+.72*center-local;
    float dist=dot(d,d);
    second=min(second,max(first,dist));
    first=min(first,dist);
  }
  float lane=sqrt(second)-sqrt(first);
  float cell=.46*smoothstep(.012,.27+pixel*.32,lane)+.59*exp(-3.*first);
  return mix(cell,.55,smoothstep(.19,.65,pixel));
}

void main(){
  vec3 p=normalize(vP);
  float mu=sat(dot(normalize(vN),normalize(cameraPosition-vWorld)));
  float px=max(length(dFdx(p)),length(dFdy(p)));
  float t=tm*.047;
  // Differential drift and a slow overturn at the boundaries of large cells.
  vec3 wind=warp(p*6.4+seed+vec3(t*.28,0.,-t*.17));
  vec3 flow=p+.046*wind;
  vec3 curl=warp(flow*19.+wind*1.6+vec3(-t*.37,t*.51,0.));
  flow+=.014*curl;
  float convectionBand=fbm4(flow*11.+seed+wind*.88);
  vec3 granules=flow*168.+.57*warp(flow*136.+t)+.23*warp(flow*382.-t*.63);
  float grain=convection(granules+t*.52,px*168.);
  float fine=(fbm4(granules*2.33+t)-.5)*(1.-smoothstep(.0015,.005,px));
  float turbulence=fbm4(flow*43.+curl*1.6+t*.36);

  float nearest=5.,power=0.,activity=0.,weight=0.;
  vec3 axis=vec3(0.),fieldFlow=vec3(0.);
  for(int i=0;i<${Cu};i++){
    float id=float(i);
    vec3 base=region(id);
    if(dot(p,base)<.78)continue;
    vec3 side=fieldAxis(base,id);
    for(int j=0;j<2;j++){
      vec3 foot=normalize(base+side*extent(id)*float(j*2-1));
      float d=dot(p-foot,p-foot);
      // Blend both polarities, including where neighbouring regions overlap.
      float influence=exp(-d*38.);
      fieldFlow+=cross(foot,p)*influence*float(j*2-1);
      activity+=storm(cycle(id))*influence;
      weight+=influence;
      if(d<nearest){
        nearest=d;axis=foot;
        power=fract(id*.75488+.63*float(j)+.18);
      }
    }
  }

  vec3 delta=p-axis;
  activity/=max(.001,weight);
  float belt=1.-exp(-1.35*weight);
  vec3 swirl=cross(axis,delta);
  vec3 curved=flow+fieldFlow*(.84+.41*wind.x)+.005*warp(flow*78.+curl+t);
  // Sample along the magnetic field to give the chromosphere directional fibres.
  vec3 field=normalize(cross(p,wind+.013)+fieldFlow*7.+.0001);
  vec3 q=curved*83.+curl*1.4+t*.23;
  float fibres=.36*nv(q)+.24*(nv(q+field*.86)+nv(q-field*.86))
    +.08*(nv(q+field*1.64)+nv(q-field*1.64));
  float strands=(fibres-.49)*(1.-smoothstep(.005,.017,px));
  float network=fbm4(curved*18.+1.36*wind+vec3(.0,-t*.23,t*.17));
  float ridges=exp(-abs(network-.51)*26.);
  float heat=sat(.43+.27*(grain-.49)+.51*fine+.66*(convectionBand-.48)
    +.60*(turbulence-.49)+.87*strands+.14*ridges);
  vec3 color=mix(vec3(.49,.058,.007),vec3(1.36,.58,.092),heat);
  color+=vec3(.54,.49,.25)*heat*heat*heat;
  // Long cool filaments in absorption, surrounded by hot magnetic knots.
  float line=fbm4(curved*8.+wind*.6+seed*.32)-.48;
  float filament=exp(-abs(line+.024*strands)*83.)*smoothstep(.47,.66,network)*belt;
  color*=1.-.61*filament;
  float knots=smoothstep(.43,.70,network+.58*strands);
  color+=vec3(.92,.57,.24)*belt*(.12+.64*knots+.33*ridges)*(.58+.74*activity);

  // Dark irregular umbrae, with smaller neighbouring pores. The radial
  // structure is confined to the penumbra, never at the centre of a spot.
  vec3 spotOffset=delta+.014*curl+.008*warp(flow*67.+t*.24);
  float width=.011+.052*power*power;
  float r=length(spotOffset)/width;
  float pores=fbm4(curved*54.+seed+t*.19);
  float core=1.-smoothstep(.28,.59,r+.44*(pores-.5));
  float pen=1.-smoothstep(.49,1.15,r+.52*(pores-.5));
  float threads=nv(spotOffset*89.+swirl*52.+wind*3.);
  float specks=smoothstep(.69,.8,pores)*exp(-nearest*150.);
  float contrast=smoothstep(.09,.6,power)*(1.-smoothstep(.011,.049,px));
  color*=1.-contrast*sat(.44*specks+pen*(.67-.39*threads)+.41*core);
  color+=vec3(.12,.032,.005)*core;
  color*=.38+.62*pow(mu,.72);
  color+=vec3(.93,.19,.028)*exp(-mu*13.)*(.37+grain);
  gl_FragColor=vec4(color,1.);
}`,bv=At+Be+`
uniform mat4 modelMatrix;
void main(){
  vec3 eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz*1.65;
  vec3 ray=normalize(vP*1.65-eye);
  vec3 tangent=eye-dot(eye,ray)*ray;
  float height=length(tangent)-1.;
  if(height<-.006)discard;
  vec3 dir=normalize(tangent);
  float h=max(0.,height);
  vec3 wind=warp(dir*9.+tm*.017);
  vec3 q=dir*12.+wind*(.67+2.7*h);
  float streamer=fbm4(q+dir*(h*3.-tm*.059));
  float silk=nv(dir*132.+q*3.+dir*(h*18.-tm*.21));
  float plume=pow(sat(streamer+.27*silk),3.6)*exp(-h*6.1);
  float jets=nv(dir*328.+q*5.+h*19.-tm*.19);
  float spray=smoothstep(.3,.84,jets)*(1.-smoothstep(.0,.009+.036*silk,h));
  float rim=exp(-h*72.)*(.48+.43*silk)+spray;
  vec3 color=vec3(1.58,.27,.037)*plume+vec3(1.44,.58,.11)*rim;
  color+=vec3(.75,.105,.012)*exp(-h*15.)*smoothstep(.32,.8,streamer);
  gl_FragColor=vec4(color,1.-smoothstep(.41,.62,h));
}`,Sv=At+Ru+`
attribute vec4 loopData;
varying vec3 arc;
varying vec4 energy;
vec3 path(float u,vec3 base,vec3 side,vec3 across,float flare,float lift){
  float id=loopData.x,s=loopData.y;
  float w=extent(id);
  float bow=sin(PI*u);
  float bend=cos(PI*u);
  float twist=tm*.086+id*7.+5.*u;
  float shear=.28*sin(twist)+s*.53+.22*sin(2.*twist+loopData.z);
  float height=w*(.88+.21*sin(id*17.)+.26*s)+flare*(.096+.05*s);
  height*=1.+.17*bend*sin(id*23.+tm*.043);
  vec3 dir=normalize(base+side*w*(bend*(1.+.14*s)+.26*bow*shear)
    +across*(s*.026+bow*w*shear));
  vec3 center=dir*(.997+bow*(height+.009*sin(twist*2.+s)));
  return center+lift*bow*(base+across*.46*shear+side*bend*.52);
}
void main(){
  float id=loopData.x,s=loopData.y;
  vec3 base=region(id),side=fieldAxis(base,id),across=cross(base,side);
  float phase=cycle(id),flare=storm(phase);
  float erupt=step(.61,s);
  float lift=erupt*smoothstep(.14,.61,phase)*(.44+.54*s);
  float u=uv.x;
  vec3 pos=path(u,base,side,across,flare,lift);
  vec3 tangent=path(u+.002,base,side,across,flare,lift)-pos;
  vec4 eye=modelViewMatrix*vec4(pos,1.);
  // Taper foreshortened bends before the projected tangent reverses.
  vec3 normalPlane=cross(normalize(eye.xyz),normalize(mat3(modelViewMatrix)*tangent));
  float projected=length(normalPlane);
  vec3 axis=normalPlane/max(.18,projected);
  float bow=sin(PI*u);
  float width=loopData.w*(.66+.67*bow)*(.9+.43*flare+1.66*lift);
  float lateral=uv.y*2.-1.;
  eye.xyz+=axis*lateral*width*length(modelMatrix[0].xyz);
  gl_Position=projectionMatrix*eye;
  float visibility=mix(1.,smoothstep(.0,.12,phase)*(1.-smoothstep(.25,.61,phase)),erupt);
  visibility*=smoothstep(.02,.29,projected);
  float facing=dot(normalize(mat3(modelViewMatrix)*base),normalize(-eye.xyz));
  float limb=1.-smoothstep(.0,.46,facing);
  float activeRegion=.38+.52*fract(.72*id+.12)+.85*flare;
  arc=vec3(u,lateral,loopData.z);
  energy=vec4(visibility*activeRegion*(.17+.64*limb),flare,loopData.w,lift);
}`,wv=At+`
varying vec3 arc;
varying vec4 energy;
void main(){
  float u=arc.x,z=arc.z,flare=energy.y;
  // Counter-streaming plasma, with dense, slowly falling knots on both legs.
  float fall=abs(u-.5);
  float drift=tm*.28+flare*.84;
  float curtain=smoothstep(.024,.05,energy.z);
  float y=arc.y;
  float roll=nv(vec3(u*11.,z,tm*.093));
  y+=.34*(roll-.5)+energy.w*.43*(nv(vec3(u*19.,z,tm*.13))-.5);
  float r=abs(y);
  if(r>1.)discard;
  float depth=sqrt(max(0.,1.-r*r));
  float mass=0.;
  vec3 p=vec3(fall*17.-drift,y*3.5,z);
  for(int i=0;i<4;i++){
    float layer=(float(i)-1.5)*.5*depth;
    vec3 q=p+vec3(u*4.,.0,layer*2.4);
    mass+=.25*nv(q+warp(q*.61+tm*.063)*1.6);
  }
  float wisps=nv(vec3(u*9.+drift*.55,y*11.+roll*2.,z));
  float knot=smoothstep(.22,.78,mass+.21*(wisps-.5));
  float density=depth*(.14+1.12*knot)*exp(-r*r*2.7);
  float thread=exp(-abs(y+.13*(wisps-.5))*12.)*(.13+.84*knot);
  float foot=exp(-min(u,1.-u)*15.);
  float light=(density*.42+thread*.58)*mix(.79,.49,curtain);
  vec3 col=mix(vec3(1.37,.127,.016),vec3(1.85,.66,.096),sat(.6*knot+.21*flare+foot));
  gl_FragColor=vec4(col,energy.x*light*(1.+.59*foot)*(1.-smoothstep(.72,1.,abs(arc.y))));
}`;function Pu(i,t,e,n){let s=zt(i,t,Et(e,Mv));s.scale.setScalar(n),zt(s,new Te(1,128,80),Et(e,bv,{...Ge,side:be}),5).scale.setScalar(1.65);let o=[],a=ce(783);for(let u=0;u<Cu;u++)for(let d=0;d<18;d++){let p=(d+a())/9-1,g=d%5===0?.043+.025*a():.007+.012*a();o.push(u,p,64*a(),g)}let c=new Oe,l=new me(1,1,88,1);c.setIndex(l.index),c.setAttribute("position",l.attributes.position),c.setAttribute("uv",l.attributes.uv),c.setAttribute("loopData",new sn(new Float32Array(o),4)),c.instanceCount=o.length/4;let h=Et(e,wv,{...Ge,side:xe,forceSinglePass:!0},Sv);return zt(s,c,h,6).frustumCulled=!1,s}var Tv=At+Be+`
uniform float kind;
void main(){
  vP=position;
  vec3 q=normalize(position);
  float relief=ridge(q*8.+kind*16.)-.55;
  float h=relief*(kind==1.?.021:.009);
  vec4 w=modelMatrix*vec4(q*(1.+h),1.);
  vWorld=w.xyz;
  vN=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Av=At+Be+`
uniform vec3 paletteA,paletteB,sunPos;
uniform float kind;
// Rotate on the sphere around a storm's own axis, avoiding mirrored storms
// on the far hemisphere and any seam at the longitude wrap.
vec3 cyclone(vec3 p,vec3 axis,float size,float spin){
  vec3 center=normalize(axis);
  float d=length(p-center)/size;
  float a=spin*exp(-d*d*1.7);
  return center*dot(center,p)*(1.-cos(a))+p*cos(a)+cross(center,p)*sin(a);
}
void main(){
  vec3 p=normalize(vP),n=normalize(vN),view=normalize(cameraPosition-vWorld);
  vec3 sun=normalize(sunPos-vWorld);
  float lat=p.y;
  float noise=fbm(p*4.+kind*7.);
  float delta=fbm(p*22.+noise*.82);
  float high=fbm4(p*70.+delta*.73);
  float elevation=.55*noise+.32*delta+.13*high;
  float fine=fbm4(p*184.+3.*high);
  float vortex=0.,wisps=0.,belts=0.;
  if(kind==2.||kind==4.){
    float iceGiant=step(kind,2.);
    vec3 eye=normalize(mix(vec3(.33,-.32,1.),vec3(-.44,.25,.96),iceGiant));
    vec3 wind=cyclone(p,eye,.29,6.+.44*sin(tm*.37));
    wind=cyclone(wind,vec3(.56,.49,-.69),.21,-5.3);
    wind=cyclone(wind,vec3(-.89,-.37,.29),.16,4.8);
    wind=cyclone(wind,vec3(0.,1.,0.),.38,-4.4);
    wind.xz=rot(.036*tm+.105*sin(wind.y*37.+kind+tm*.56))*wind.xz;
    vec3 eddy=warp(8.*wind+tm*.035);
    vec3 stream=wind+.036*eddy+.008*warp(wind*39.+eddy*1.8);
    lat=stream.y;
    float cells=fbm4(stream*vec3(21.,114.,21.)+12.*eddy.y);
    wisps=fbm4(stream*vec3(56.,290.,56.)+cells*1.4);
    belts=.5+.5*sin(lat*34.+4.2*nv(vec3(7.*lat,3.,kind)));
    elevation=.31*belts+.30*nv(vec3(lat*29.,kind,1.))+.24*cells+.15*wisps;
    elevation+=.094*sin(185.*lat+cells*3.);
    float d=distance(eye,p)+.023*(cells-.5);
    vortex=exp(-sq((d-.117)*19.))-.85*exp(-sq(d*23.));
    high=.48*cells+.52*wisps;
  }
  if(kind==1.||kind==5.){
    vec3 dx=dFdx(vWorld),dy=dFdy(vWorld);
    vec3 a=cross(dy,n),b=cross(n,dx);
    float det=dot(dx,a);
    float bump=(.52*delta+.27*high+.12*fine)*(kind==1.?.012:.007);
    vec3 grad=(a*dFdx(bump)+b*dFdy(bump))*sign(det);
    n=normalize(n-grad/max(abs(det),1.e-9));
  }
  float diffuse=dot(n,sun),lit=smoothstep(-.15,.48,diffuse);
  float fres=pow(1.-sat(dot(view,normalize(vN))),3.);
  vec3 col=mix(paletteA,paletteB,smoothstep(.29,.72,elevation));
  col*=.75+.56*high;
  col*=.087+max(0.,diffuse)*.92;
  col+=vec3(.011,.019,.053)+fres*(paletteB+.11)*(.29+.61*lit);
  if(kind==1.){
    float magma=exp(-66.*abs(elevation-.47));
    float vents=exp(-110.*abs(delta-.51))*smoothstep(.44,.65,noise);
    col+=vec3(1.5,.26,.022)*(magma+vents)*(.86+.28*sin(tm*1.8+high*9.));
    float flow=fbm4(p*92.+warp(p*17.)*2.+vec3(0.,-.22*tm,0.));
    float crust=ridge(p*24.+noise*2.);
    float caldera=1.-smoothstep(.147,.175,length(p-normalize(vec3(.4,-.25,1.)))+.052*(high-.5));
    float lava=smoothstep(.63,.73,noise+.1*(delta-.5))+.92*caldera;
    col*=.47+.60*crust+.35*fine;
    col=mix(col,mix(vec3(.13,.018,.013),vec3(2.4,.53,.032),smoothstep(.33,.63,flow)),sat(lava));
    col+=vec3(1.5,.26,.026)*exp(-122.*abs(crust-.56))*smoothstep(.45,.63,delta);
    col+=vec3(.85,.081,.012)*fres*(.3+flow);
  }
  if(kind==2.||kind==4.){
    vec3 haze=kind==2.?vec3(.53,.32,1.):vec3(1.,.69,.31);
    col+=haze*(.16+.74*lit)*(.39*vortex+.47*(wisps-.44)+.09*belts);
    col+=vec3(.85,.9,1.)*smoothstep(.57,.73,high)*(.12+.36*lit);
    if(kind==2.){
      float flash=pow(sat(sin(tm*4.7+floor(9.*p.y)*13.)),22.);
      float thunder=smoothstep(.62,.78,noise)*flash*(1.-lit);
      col+=vec3(.32,.59,1.5)*thunder*(.3+exp(-95.*abs(high-.49)));
    }else{
      vec3 axis=vec3(sin(.24)*sin(1.84),-cos(.24)*sin(1.84),cos(1.84));
      vec3 radial=normalize(vN);
      float den=dot(axis,sun);
      float t=-dot(axis,radial)/(den+(den<0.?-.0001:.0001));
      float r=length(radial+t*sun);
      float shade=step(0.,t)*smoothstep(1.13,1.22,r)*(1.-smoothstep(2.16,2.35,r));
      col*=1.-shade*(.34+.095*sin(r*145.))*(1.-smoothstep(.46,.55,lit)*.1);
    }
    col+=haze*fres*.27;
  }
  if(kind==5.){
    float ice=smoothstep(.48,.77,abs(lat)+delta*.26);
    col=mix(col,vec3(.67,.9,1.)*(.19+lit*.82)*(.6+high*.68),ice);
    col+=vec3(.06,.46,.59)*exp(-75.*abs(delta+.08*high-.56));
    col+=vec3(.04,.78,.53)*exp(-46.*abs(abs(lat)-.69-.1*noise))*(1.-lit)*(.6+.4*sin(tm+23.*delta));
    float fault=fbm4(p*11.+warp(p*4.)*.72);
    float split=abs(fault-.5+.034*(high-.5));
    col*=1.-.75*exp(-split*55.);
    col+=vec3(.13,.93,1.4)*exp(-split*205.)*(.23+fine)*(.78+.22*sin(tm+noise*20.));
    col+=vec3(.63,.88,1.)*pow(sat(dot(n,normalize(view+sun))),48.)*lit;
    float curtain=abs(abs(p.y)-.76-.065*sin(11.*p.x+3.*p.z+tm*.51));
    float rays=fbm4(vec3(p.xz*84.,tm*.73));
    col+=mix(vec3(.09,1.,.69),vec3(.47,.16,1.),smoothstep(.0,.07,curtain))*exp(-curtain*24.)*rays*(1.-lit);
  }
  if(kind==6.){
    float pit=length(fract(p*7.)-.5);
    col*=1.-.52*(1.-smoothstep(.17,.29,pit))+.27*exp(-52.*abs(pit-.29));
  }
  gl_FragColor=vec4(col,1.);
}`,Ev=At+`
varying vec3 localP,worldP,normalP;
varying float tone;
void main(){
  vec3 p=position;
  vec3 translation=instanceMatrix[3].xyz;
  tone=hash(translation.xy);
  p*=.78+.47*nv(p*2.+10.*tone);
  localP=p+tone;
  vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);
  worldP=w.xyz;
  normalP=normalize(mat3(modelMatrix*instanceMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Cv=At+`
varying vec3 localP,worldP,normalP;
varying float tone;
uniform float visibility;
void main(){
  vec3 n=normalize(mix(normalize(cross(dFdx(worldP),dFdy(worldP))),normalP,.5));
  float d=dot(n,lightDir);
  float ridge=fbm4(localP*8.);
  float rim=pow(1.-sat(dot(normalize(cameraPosition-worldP),n)),3.);
  vec3 color=mix(vec3(.252,.234,.293),vec3(.678,.46,.314),tone*.55);
  color*=.68+1.05*ridge;
  color*=max(.0,d)*1.31+.09;
  color+=vec3(.035,.037,.092)+vec3(.26,.44,.72)*rim*(.33+max(.0,d));
  gl_FragColor=vec4(color,visibility);
}`;function tc(i,t,e,n,s){let r={...t,visibility:Wl(1)},o=new ze(1,n),a=Et(r,Cv,{transparent:!0,depthWrite:!0},Ev),c=new pi(o,a,e),l=new Fe,h=ce(43982+e);for(let u=0;u<e;u++){let[d,p,g,v]=s(u,h);l.position.set(d,p,g),l.rotation.set(h()*6,h()*6,h()*6),l.scale.set(v*(.72+h()*.72),v*(.68+h()*.42),v),l.updateMatrix(),c.setMatrixAt(u,l.matrix)}return c.frustumCulled=!1,c.renderOrder=6,i.add(c),c}var Xi=[{name:"Solara",radius:2.04,orbit:0,phase:0,kind:0},{name:"Pyre",radius:.56,orbit:4.9,phase:2.88,kind:1,a:[.14,.022,.037],b:[.99,.58,.2]},{name:"Vesper",radius:.8,orbit:8.14,phase:4.65,kind:2,a:[.17,.07,.32],b:[.97,.69,.91]},{name:"Astra",radius:1,orbit:13,phase:.31,kind:3},{name:"Umbra",radius:1.73,orbit:20,phase:2.25,kind:4,a:[.43,.11,.025],b:[1.21,.96,.69]},{name:"Rime",radius:1.35,orbit:28,phase:5.85,kind:5,a:[.029,.15,.31],b:[.46,1,1.02]}];function ec(i,t,e,n,s,r,o,a){let c={...t,...he({kind:n,paletteA:new I(...s),paletteB:new I(...r),sunPos:o})},l=zt(i,e,Et(c,Av,{},n===1||n===5?Tv:void 0));return l.scale.setScalar(a),l}function Iu(i,t,e){let n=Ae(i),s=new Te(1,96,64),r=new Te(1,256,160),o=new tn().setFromEuler(new nn(1.01,0,.15,"ZXY")),a=new I,c=Xi.map((x,T)=>{let{orbit:A,kind:C,radius:L,a:_,b:S}=x,N;if(T!==0){let R=Array.from({length:256},(B,z)=>{let X=z/256*le;return new I(A*Math.cos(X),A*Math.sin(X),0).applyQuaternion(o)});N=new js(new de().setFromPoints(R),new gs({color:new qt(.46,.72,.97),...Ke,opacity:.35})),N.renderOrder=1,n.add(N)}let V,P,D,F=Ae(n);return T===0?(V=Pu(F,r,t,L),P=[He(F,[.82,.31,.04],23,5),He(F,[.74,.32,.035],11,4)]):C===3?F.add(e):(V=ec(F,t,r,C,_,S,a,L),V.rotation.z=C===4?.24:-.29,C===4&&(D=Ql(F,t,L,[1,.79,.6],.24,.92))),{...x,holder:F,orbitLine:N,sphere:V,flames:P,ornament:D,coord:new I}}),l=Ae(n);l.quaternion.copy(o);let h=tc(l,t,1950,0,(x,T)=>{let A=T()*le,C=15.34+T()*2.1;return[Math.cos(A)*C,Math.sin(A)*C,(T()-.5)*.75,.02+T()**4*.095]}),u=c[3].holder,d=new I(-5,2.3,1.55),p=ec(u,t,s,6,[.086,.083,.139],[.74,.68,.67],d,.126),g=ec(u,t,s,6,[.103,.073,.12],[.64,.55,.51],d,.066),v=Ae(u);v.rotation.set(1.76,0,.37,"ZXY");let m=tc(v,t,380,1,(x,T)=>{let A=T()*le,C=1.37+T()*1.05;return[Math.cos(A)*C,Math.sin(A)*C,(T()-.5)*(.055+.32*T()**7),.0029+T()**7*.014]}),f=Ae(u),b=tc(f,t,47,3,(x,T)=>{let A=T()*le,C=1.46+T()*.81;return[Math.cos(A)*C,Math.sin(A)*C*.78,T()*.83,.011+.082*T()**4]}),y=new I;return{bodies:c,tick(x){for(let C=0;C<c.length;C++){let L=c[C],_=L.phase+x.orbit*(.77/Math.pow(L.orbit||1,1.5));L.coord.set(L.orbit*Math.cos(_),L.orbit*Math.sin(_),0).applyQuaternion(o),L.sphere&&(L.sphere.rotation.y=x.time*(C===0?.0035:.078)),L.orbitLine&&(L.orbitLine.visible=x.system>.01,L.orbitLine.material.opacity=.33*x.system),L.holder.position.copy(L.coord),L.holder.visible=C===3||x.system>.001||C===x.target||C===x.from}y.copy(c[x.from].coord).lerp(c[x.target].coord,x.swap).multiplyScalar(-x.lock),n.position.copy(y),a.copy(y),n.updateMatrixWorld(!0),c[4].ornament.tick(1),l.rotateZ(x.dt*.007),h.visible=x.system>.05,h.material.uniforms.visibility.value=x.system;let T=x.orbit*.055;p.position.set(-1.47*Math.cos(T-.08),.85+.34*Math.sin(T),-1.38+1.35*Math.sin(T)),p.rotation.y=x.time*.084,g.position.set(1.58*Math.cos(-T*.67),-.64+.29*Math.sin(-T*.67),-.22+1.38*Math.sin(-T*.67)),g.rotation.y=-x.time*.071;let A=(1-et(.42,.49,x.zoom))*x.solidity;p.visible=g.visible=A>.001,p.scale.setScalar(.126*A),g.scale.setScalar(.066*A),m.visible=b.visible=A>.003,m.material.uniforms.visibility.value=b.material.uniforms.visibility.value=A,m.rotation.z=x.orbit*.069,v.rotation.x=1.767+.052*Math.sin(x.time*.089),f.rotation.z=-x.orbit*.013,b.scale.setScalar(1)}}}var Rv=`
uniform sampler2D color;
uniform vec2 delta;
uniform float threshold;
varying vec2 st;
vec3 tap(vec2 offset){
  return texture2D(color,st+delta*offset).rgb;
}
void main(){
  vec3 s=tap(vec2(0.))*.2;
  s+=(tap(vec2(-1.,1.))+tap(vec2(1.,1.))+tap(vec2(1.,-1.))+tap(vec2(-1.,-1.)))*.125;
  s+=(tap(vec2(2.,0.))+tap(vec2(-2.,0.))+tap(vec2(0.,2.))+tap(vec2(0.,-2.)))*.075;
  float y=max(s.r,max(s.g,s.b));
  if(threshold>0.)s*=smoothstep(.57,1.25,y)*.88;
  gl_FragColor=vec4(min(s,vec3(4.)),1.);
}`,Pv=`
precision highp sampler3D;
uniform sampler3D thermalNoise;
uniform float solarRadius;
uniform sampler2D color,glowA,glowB,glowC,glowD;
uniform vec2 center,res;
uniform float time,flare,menuFade,portrait,crush,wake,brightness,bloom,play,tunnel;
varying vec2 st;
vec3 tent(sampler2D tex,vec2 p,vec2 step2){
  return (texture2D(tex,p+step2*vec2(-.5,-.5)).rgb+
    texture2D(tex,p+step2*vec2(.5,-.5)).rgb+
    texture2D(tex,p+step2*vec2(.5,.5)).rgb+
    texture2D(tex,p+step2*vec2(-.5,.5)).rgb)*.25;
}
void main(){
  vec2 scale=res/min(res.x,res.y);
  vec2 x=(st-center)*scale;
  float r=length(x);
  vec2 p=st;
  if(crush>.0){
    float a=crush*1.14/(r+.055);
    mat2 warp=mat2(cos(a),sin(a),-sin(a),cos(a));
    p=center+warp*x*(1.-crush*.32)/scale;
  }
  if(wake>.0){
    float d=r-(1.-wake)*.85;
    p-=x/scale*exp(-190.*d*d)*.071*wake;
  }
  // Heat shimmer is an optical effect confined to the resolved stellar disc
  // and corona. Sample scene and glow at the same refracted coordinates.
  if(solarRadius>0.){
    vec2 q=(st-center)*res/solarRadius;
    float d=length(q);
    if(d<1.54){
      float limb=exp(-abs(d-1.)*5.3);
      float strength=(.15+.85*limb)*(1.-smoothstep(1.25,1.54,d));
      vec2 dir=q/max(.1,d);
      vec3 flow=vec3(q*13.-dir*1.1*sin(time*.52),time*.78);
      vec2 rolling=textureLod(thermalNoise,flow/64.,0.).rg-.5;
      vec3 ripple=vec3(q*41.+rolling*1.64,1.86*time-d*8.);
      vec2 fine=textureLod(thermalNoise,ripple/64.,0.).gb-.5;
      float pixels=min(solarRadius*.019,res.y*.008);
      p+=pixels*strength*(rolling+.49*fine)/res;
    }
  }
  vec3 c=texture2D(color,p).rgb;
  if(tunnel>0.001){
    vec3 m=vec3(0.);
    for(int i=1;i<=5;i++)m+=texture2D(color,p-(p-center)*float(i)*tunnel*.023).rgb;
    c=mix(c,m*.2,min(1.,tunnel*1.6));
  }
  vec3 b=texture2D(glowA,p).rgb*.16+tent(glowB,p,6./res)*.29+
         tent(glowC,p,13./res)*.4+tent(glowD,p,28./res)*.55;
  c+=b*bloom;
  if(crush>.0){
    float horizon=r-.137*crush;
    c*=1.-smoothstep(.0,.65,crush)*(1.-smoothstep(-.018,.0,horizon));
    c+=vec3(1.3,.35,.08)*crush*(1.7*exp(-230.*abs(horizon))+.45*exp(-18.*abs(horizon)));
  }
  c+=vec3(.95,.87,1.)*flare*exp(-r*3.);
  // Soft knee rolls hot emissives toward white.
  vec3 hot=max(c-.78,vec3(0.));
  c=min(c,vec3(.78))+.23*(1.-exp(-4.4*hot));
  c+=.058*min(2.,max(hot.x,max(hot.y,hot.z)));
  c*=brightness;
  vec2 edge=st-.5;
  c*=1.-.58*dot(edge,edge);
  float shade=mix(1.-smoothstep(.235,.52,st.x),1.-smoothstep(.02,.72,st.y),portrait);
  c*=1.-menuFade*shade*.83;
  c=mix(c,vec3(.013,.019,.058),shade*menuFade*.42);
  c*=1.-play*.56*smoothstep(.32,.51,abs(edge.y));
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  gl_FragColor=vec4(c+.008*grain,1.);
}`,Ea=class{constructor(t,e){this.render=t,this.hdr=t.extensions.has("EXT_color_buffer_float");let n=(r=!1)=>new Ue(1,1,{type:this.hdr?vi:bn,depthBuffer:r,stencilBuffer:!1,minFilter:Me,magFilter:Me});this.main=n(!0),this.mips=Array.from({length:4},()=>n()),this.cam=new Mn(-1,1,1,-1,0,1),this.scene=new Ve;let s=(r,o)=>Et(he(o),r,{depthTest:!1,depthWrite:!1},Vi);this.down=s(Rv,{color:null,delta:new Ut,threshold:0}),this.compose=s(Pv,{thermalNoise:e,solarRadius:0,color:this.main.texture,glowA:this.mips[0].texture,glowB:this.mips[1].texture,glowC:this.mips[2].texture,glowD:this.mips[3].texture,center:new Ut(.5,.5),res:new Ut,time:0,flare:0,menuFade:0,portrait:0,crush:0,wake:0,brightness:1,bloom:.35,play:0,tunnel:0}),this.quad=zt(this.scene,new me(2,2),this.compose),this.quad.frustumCulled=!1}resize(t,e){t===this.main.width&&e===this.main.height||(this.main.setSize(t,e),this.compose.uniforms.res.value.set(t,e),this.mips.forEach((n,s)=>n.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1))))}draw(t,e,n,s){let r=this.render;r.autoClear=!1,r.setRenderTarget(this.main),r.clear(),r.render(t,e),s&&s(r),this.quad.material=this.down;let o=this.down.uniforms,a=this.main;for(let l=0;l<this.mips.length;l++)o.threshold.value=l===0?1:0,o.color.value=a.texture,o.delta.value.set(1/a.width,1/a.height).multiplyScalar(l===0?.67:1.35),r.setRenderTarget(this.mips[l]),r.render(this.scene,this.cam),a=this.mips[l];this.quad.material=this.compose;let c=this.compose.uniforms;c.center.value.set(n.x,1-n.y),c.solarRadius.value=n.solarRadius;for(let l of["time","brightness","crush","wake","flare","menuFade","portrait","play","tunnel"])c[l].value=n[l];c.bloom.value=Xt(n.bloom,0,.95),r.setRenderTarget(null),r.render(this.scene,this.cam)}};var Du=[["System",0],["Orbit",.34],["Clouds",.635],["City",.958]],Ca=[[0,62],[.09,28],[.18,10],[.26,4.4],[.34,2.56],[.4,1.07],[.48,.325],[.57,.092],[.66,.026],[.77,.0086],[.89,.0038],[.958,.00175],[1,98e-5]];function Iv(i){i=Xt(i);let t=1;for(;t<Ca.length-1&&Ca[t][0]<i;)t++;let[e,n]=Ca[t-1],[s,r]=Ca[t];return n*Math.pow(r/n,(i-e)/(s-e))}function Lu(i,t,{w:e,h:n,x:s,y:r,azimuth:o=0,pitch:a=0,panX:c=0,panY:l=0,radius:h=1,shake:u=0}){let d=et(.54,.94,t),p=Iv(t)*ye(1.51/Math.min(1.51,Math.max(1,e/n)),1,et(0,.17,t)),g=e/n,v=ye(1.303*Math.min(1,g),.94,d);i.fov=Math.atan(.5/v)*360/Math.PI,i.aspect=g,i.near=Math.max(9e-6,Math.min(.18,p*.028)),i.far=195;let m=o*d,f=Xt((1.344+a-.104*et(.96,1,t))*d,0,1.38),b=c*d,y=l*d,x=ye(1,.999976+Math.sqrt(Math.max(0,1-b*b-y*y))-1,d),T=p*Math.sin(f),A=Math.sin(m),C=Math.cos(m);i.position.set(b+A*T,y-C*T,x+p*Math.cos(f)).multiplyScalar(h),i.up.set(-A,C,0),i.lookAt(b*h,y*h,x*h);let L=et(.72,.81,t);i.position.x-=L*A*T*h,i.position.y+=L*(C-1)*T*h,i.updateProjectionMatrix(),i.projectionMatrix.elements[8]=1-2*s+u,i.projectionMatrix.elements[9]=2*r-1-u*.41,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld(!0)}function Uu(i,t,e,n){return t<=e?0:n*.5*i.projectionMatrix.elements[5]*e/Math.sqrt(t*t-e*e)}function Fu(i,t,e=!0){let n=i.goal-i.zoom;if(!e||Math.abs(n)<4e-5){i.zoom=i.goal,i.speed=0;return}let s=Xt(n*4.6,-.32,.32);i.speed=Cn(i.speed,s,11,t);let r=i.zoom+i.speed*t;(i.goal-r)*n<=0?(i.zoom=i.goal,i.speed=0):i.zoom=Xt(r)}function nc(i,t){return i<.126?"Solar system":i<.24?"High orbit":i<.42?"Low orbit":i<.54?"Stratosphere":i<.69?"Cloud deck":i<.84?t>3.35?"Aurora Bay":"Coastline":i>.982&&t>3.35?"Riverside":t>3.35?"Aurora City":t>2.4?"Boreal forest":t>1.55?"Tidal basin":"Caldera"}var on=3,ic=class{constructor(t){let e=new aa({canvas:t,alpha:!1,powerPreference:"high-performance",antialias:!1});e.setClearColor(131864),e.info.autoReset=!1,this.renderer=e;let n=new Ve,s=new Ee;this.scene=n,this.cam=s,this.common=he({tm:0,seed:13.74,age:4,water:.5,vapor:0,life:1,dawn:.52,orchid:0,azure:0,nearGround:0,lightDir:new I,detail:2,system:0,motion:1,res:new Ut,drift:new Ut,volume:iu()}),this.fx=new Ea(e,this.common.volume.value),this.sky=wu(e,n,this.common),this.planet=Eu(n,this.common),this.seedDisc=ru(this.planet.root,this.common),this.approach=new Aa(this.common),this.creatures=new _a(this.common),this.system=Iu(n,this.common,this.planet.root);let r=this.system.bodies[on].holder;this.glint=He(r,[2.24,1.32,.57],.936,9,1),this.nova=He(r,[3.1,1.21,.34],1,11),this.corona=He(r,[.22,.51,1.4],2.61,8),this.scars=[],this.showers=new ya(r,this.planet.surface,this.common,this.scars),this.effectCam=new Ee;let o=new Ne(this.planet.body.geometry,new Dn({colorWrite:!1}));o.layers.set(2),this.planet.surface.add(o);let a=this.planet.body.material.uniforms;a.aridMap={value:this.showers.map.dryTexture},a.relief={value:this.showers.map.texture};for(let l of["scarRows","scarCount","weatherCount","objectLight","relief","aridMap"])this.approach.local[l]=a[l];let c=this.planet.body;c.getVertexPosition=(l,h)=>(h.fromBufferAttribute(c.geometry.attributes.position,l),h.lengthSq()<.999999&&(h.normalize(),h.multiplyScalar(this.showers.map.surfaceRadius(h,this.scars,this.common.water.value,this.look))),h),this.ray=new ir,this.pointer=new Ut,this.proj=new I,this.orbit=0,this.time=0,this.swap=1,this.from=on,this.target=on,this.scale=1,this.reset("menu",!0),t.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.lost=!0}),t.addEventListener("webglcontextrestored",()=>location.reload())}get viewName(){return this.target===3?nc(this.zoom,this.look):this.zoom<.1?"Solar system":Xi[this.target].name}navigate(t){this.showers.core===0&&this.target===on&&(t=Math.min(.36,t)),this.target!==on&&t>.407&&(this.from=this.target=on,this.swap=1,this.zoom=.27),this.goal=Xt(t),t>.85&&this.zoom<.85&&(this.pitch=0,this.panX=this.panY=0)}drag(t,e,n=!1){if(this.zoom<.124){this.orbit+=t*.14;return}let s=.35;if(t*=s,e*=s,this.zoom<.57){if(this.showers.core===0&&this.target===on){this.showers.remnants.rotate(t*.0065,e*.0062);return}this.yaw+=t*.0065,this.tilt=Xt(this.tilt+e*.0062,-1.48,1.48);return}if(n){let r=Math.sin(this.azimuth),o=Math.cos(this.azimuth),a=(t*o+e*r)*28e-7,c=(e*o-t*r)*28e-7;this.panX=Xt(this.panX-a,-.0025,.0025),this.panY=Xt(this.panY+c,-.0025,.0025)}else this.azimuth+=t*.006,this.pitch=Xt(this.pitch-e*.0034,-1.02,.19)}screenLabels(t,e){return this.zoom>.147?[]:this.system.bodies.map((n,s)=>{let r=n.holder.getWorldPosition(new I),o=this.toScreen(r,t,e),a=e*n.radius*.5*this.cam.projectionMatrix.elements[5]/Math.max(1,this.cam.position.z-r.z);return{...o,r:a,i:s,name:n.name}})}aim(t,e,n,s){if(this.showers.core===0)return null;this.pointer.set(2*t/n-1,1-2*e/s),this.ray.setFromCamera(this.pointer,this.cam);let r=this.planet.body,o=this.ray.intersectObject(r,!1)[0];return o?this.planet.surface.worldToLocal(o.point).normalize():null}cityStrike(t,e,n,s,r=1){let o=this.approach;if(!o.map||this.zoom<.81||this.target!==on)return;let a=o.impacts.pickPass.pick(this.renderer,o,t/n,e/s);o.impacts.launch(a,o.cam,o.local.seaZ.value,r)}reset(t,e=!1){let n=t==="menu";this.goal=n?.349:.34,this.yaw=0,this.tilt=0,this.pitch=0,this.azimuth=0,this.panX=this.panY=0,this.target=this.from=on,this.swap=1,this.speed=0,this.zoom=this.goal,this.muX=0,this.muY=0,t!=="explore"&&(this.showers.reset(),this.approach.impacts.restore([])),this.solarAngle=0,this.sunGoal=0,this.dragX=this.dragY=0,e&&(this.x=.723,this.y=.486,this.look=4,this.menuFade=1,this.brightness=1)}focus(t){t>=0&&t<Xi.length&&(this.from=this.target,this.target=t,this.swap=0,this.goal=.33)}resize(t,e,n){let s=[105e4,235e4,55e5][n],r=Math.min([.72,1,1.22][n]*devicePixelRatio,Math.sqrt(s/(t*e)))*this.scale,o=Math.max(2,Math.floor(t*r)),a=Math.max(2,Math.floor(e*r));(this.renderer.domElement.width!==o||this.renderer.domElement.height!==a)&&(this.renderer.setSize(o,a,!1),this.common.res.value.set(o,a),this.fx.resize(o,a))}toScreen(t,e,n){return this.proj.copy(t).project(this.cam),{x:(1+this.proj.x)*e*.5,y:(1-this.proj.y)*n*.5,valid:this.proj.z<1&&this.proj.z>0}}render(t){if(this.lost)return!1;let{mode:e,w:n,h:s,dt:r,motion:o}=t,a=e==="menu",c=e==="explore",l=e==="end",h=e==="run",u=n/s<=.8,d=o?r:1;if(this.time+=r,this.orbit+=r*(t.spin?1:0)*(o?1:.2),this.muX=Cn(this.muX,(t.cursor.x-.5)*2,4.3,d),this.muY=Cn(this.muY,(t.cursor.y-.5)*2,4.3,d),this.menuFade=Cn(this.menuFade,a&&!t.hidden?1:0,4.2,d),a&&(this.goal=u?.305:ye(.318,.349,et(1.13,1.67,n/s))),l&&(this.goal=u?.291:.337),this.showers.core===0&&this.target===on){let U=ye(.34,.245,et(.25,2.3,this.showers.rupture));this.goal=Math.min(this.goal,this.showers.rupture<5?U:a?.27:.34),this.zoom=Math.min(this.zoom,.44)}Fu(this,r,o);let p=this.zoom,g=1-et(.09,.235,p),v=et(.044,.201,p),m=et(.52,.706,p),f=(1-et(.35,.505,p))*(1-g),b=o&&a,y=b?this.muX*.012:0,x=b?this.muY*.018:0,T=.5,A=.5;a||l?(T=u?.5:ye(.782,.73,et(1.13,1.66,n/s))+y,A=u?.253:.492+x):c&&t.panel&&n>760?T+=.101*f:c&&n<=760&&t.panel&&(A-=.1*f),this.x=Cn(this.x,T,4.5,d),this.y=Cn(this.y,A,4.5,d),this.look=Cn(this.look,t.age,2.35,d);let C=t.collapse,L=et(0,2.5,C)*(C<2.5),_=C>=2.5?et(2.5,4.5,C):e==="birth"?et(.1,2.3,t.elapsed):1,S=Math.max(1e-4,(1-L)*_);this.swap=Math.min(1,this.swap+d*1.1);let N=et(0,1,this.swap),V=ye(1,ye(Xi[this.from].radius,Xi[this.target].radius,N),v);if(Lu(this.cam,p,{w:n,h:s,x:this.x,y:this.y,azimuth:this.azimuth,pitch:this.pitch,panX:this.panX,panY:this.panY,radius:V,shake:o?t.shake:0}),this.swap===1&&(this.from=this.target),this.target!==on&&this.target!==0){let U=this.system.bodies[this.target].sphere;U.rotation.x=this.tilt}let P=this.showers.remnants.after,D=P?et(8,27,P.settled):1;if(this.system.tick({time:this.time,orbit:this.orbit,dt:r,system:g,lock:v,swap:N,from:this.from,target:this.target,zoom:p,solidity:S*D*(1-et(.6,3,this.showers.rupture))}),this.target!==on){let U=this.system.bodies[this.target].sphere;U.rotation.y+=this.yaw}let F=this.planet,R=1-et(.37,.574,p);t.spin&&(this.target!==on||this.showers.core>0)&&(this.yaw+=(o?r*.045:0)*R),R===1&&(this.yaw=su(0,this.yaw)),F.surface.rotation.set(this.tilt,this.yaw,.23,"ZXY"),F.ringed.axis.rotation.x=1.767+.052*Math.sin(this.time*.089)+.11*this.tilt,F.root.scale.setScalar(S);let B=this.common;this.solarAngle=Cn(this.solarAngle,this.sunGoal,2.4,d);let z=new I(-.859,.58,.163).normalize();z.applyAxisAngle(new I(0,1,0),this.solarAngle);let X=new I(-.326,.941,.158).normalize().applyAxisAngle(new I(1,0,0),this.solarAngle),$=B.lightDir.value.copy(z).lerp(X,et(.43,.735,p)).normalize();B.tm.value=this.time*(o?1:.3),B.seed.value=t.seed,B.age.value=this.look,B.life.value=t.life,B.orchid.value=t.orchid,B.azure.value=t.azure,B.nearGround.value=m,B.dawn.value=$.z,B.drift.value.set((o?this.muX:0)+this.orbit*.013+g*1.31,(o?-this.muY:0)-g*.57),B.detail.value=t.quality,B.system.value=g,B.motion.value=+o,this.sky(this.cam,r),this.seedDisc(this.look,p);let nt=this.target===on&&this.swap===1&&p>.19&&p<.524&&S>.96&&this.look>.77;this.showers.tick(r,nt,e!=="end"&&!t.skipShowers&&o,t.onSound,t.water,this.look);let dt=this.showers.waterCycle;dt.sample(t.water,this.scars),B.water.value=dt.sea,B.vapor.value=dt.cloud,this.approach.impacts.tick(r,(U,$t)=>{let Dt=U.clone();Dt.z+=2e5,this.showers.escape.launch(Dt.normalize(),$t,1.6),this.showers.remnants.add(Dt,$t),this.approach.shadowValid=!1,this.showers.revision++,t.onSound?.("crater")}),this.reliefRevision!==this.showers.revision&&(this.showers.map.deform(F.body.geometry),this.reliefRevision=this.showers.revision);let Tt=this.showers.rupture;F.root.visible=Tt<2.65;let Vt=this.showers.remnants,kt=Vt.after?Vt.after.settled-8:-1,Z=Vt.sim?.settled||0;this.nova.visible=Tt>=0&&Tt<6||Z>5||kt>=0&&kt<3,this.nova.scale.setScalar(1+7*et(.15,2.7,Tt)),this.nova.material.uniforms.opacity.value=5*et(0,.74,Tt)*(1-et(.74,5.2,Tt)),(Z>5||kt>=0&&kt<3)&&(this.nova.scale.setScalar(3.4),this.nova.material.uniforms.opacity.value=2.4*(kt<0?et(5,8,Z):1-et(0,3,kt))),F.tick({core:this.showers.core,rupture:Tt,hero:+a,zoom:p,age:this.look,rings:t.rings*(kt>=0?et(1,30,kt):1),scars:this.scars,cityHits:this.approach.impacts.damage.hits});let K=this.cam.position.length(),ft=1/Math.max(K,1.1),It=Math.atan2($.y,$.x)+.075*Math.sin(this.time*.072);this.glint.position.set(Math.cos(It),Math.sin(It),0).multiplyScalar(Math.sqrt(1-ft*ft)*1.008),this.glint.position.z=ft+.023,this.corona.position.copy(this.glint.position);let _t=ye(.41,1,et(0,1,this.look))*(1-et(.38,.49,p))*(1-g)*S*(1.1-.74*Math.abs($.z));this.glint.visible=this.corona.visible=Tt<2.65,this.glint.material.uniforms.opacity.value=_t*(1.1+.081*Math.sin(this.time*1.6)),this.corona.material.uniforms.opacity.value=.74*_t,this.brightness=Cn(this.brightness,h?.79:1,3,d),this.renderer.info.reset(),this.planet.body.visible=p<.604,this.approach.tick(this.cam,p,this.renderer);let Yt=p>=.465&&this.approach.local.terrainMix.value>.001;this.cam.layers.set(0),Yt||this.cam.layers.enable(1),this.approach.impacts.project(this.planet.surface,Yt,this.cam,Ps);let Ie=o&&this.target===0&&this.swap===1&&v===1?Uu(this.cam,K,V,this.fx.main.height):0;return this.fx.draw(this.scene,this.cam,{time:this.time,x:this.x,y:this.y,solarRadius:Ie,crush:L,flare:(1-_)*2.3,brightness:this.brightness,menuFade:this.menuFade,portrait:+u,play:+h,tunnel:Math.abs(this.speed)*1.41,wake:t.wave,bloom:.32},U=>{this.approach.render(U,()=>{if(!this.showers.remnants.count&&!this.showers.remnants.after&&!this.showers.escape.streams.length&&!this.showers.slots.some(Dt=>Dt.active))return;let $t=this.effectCam.copy(this.cam);$t.projectionMatrix.copy(this.approach.cam.projectionMatrix),$t.projectionMatrix.elements[14]/=Ps,$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.layers.set(1),$t.layers.enable(2),U.render(this.scene,$t)}),t.actor&&this.creatures.render(U,t.actor,n,s,this.time)}),!0}},Nu,Dv=i=>{try{return Nu=new ic(i),Nu}catch(t){return console.error("Could not initialize WebGL 2",t),null}};return Zu(Lv);})();
