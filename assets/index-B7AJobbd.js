(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,ee=1029,O=1030,k=1031,A=1033,j=33776,M=33777,N=33778,te=33779,P=35840,F=35841,I=35842,ne=35843,re=36196,ie=37492,ae=37496,oe=37488,L=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,De=36284,Oe=36285,ke=36286,Ae=2300,je=2301,R=2302,Me=2303,Ne=2400,Pe=2401,z=2402,Fe=3200,Ie=`srgb`,Le=`srgb-linear`,Re=`linear`,ze=`srgb`,Be=7680,Ve=35044,He=2e3;function Ue(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function We(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ge(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ke(){let e=Ge(`canvas`);return e.style.display=`block`,e}var qe={};function Je(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ye(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Xe(...e){e=Ye(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Ze(...e){e=Ye(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Qe(...e){let t=e.join(` `);t in qe||(qe[t]=!0,Xe(...e))}function $e(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rt=1234567,it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nt[e&255]+nt[e>>8&255]+nt[e>>16&255]+nt[e>>24&255]+`-`+nt[t&255]+nt[t>>8&255]+`-`+nt[t>>16&15|64]+nt[t>>24&255]+`-`+nt[n&63|128]+nt[n>>8&255]+`-`+nt[n>>16&255]+nt[n>>24&255]+nt[r&255]+nt[r>>8&255]+nt[r>>16&255]+nt[r>>24&255]).toLowerCase()}function st(e,t,n){return Math.max(t,Math.min(n,e))}function ct(e,t){return(e%t+t)%t}function lt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ut(e,t,n){return e===t?0:(n-e)/(t-e)}function dt(e,t,n){return(1-n)*e+n*t}function ft(e,t,n,r){return dt(e,t,1-Math.exp(-n*r))}function pt(e,t=1){return t-Math.abs(ct(e,t*2)-t)}function mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ht(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function gt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function _t(e,t){return e+Math.random()*(t-e)}function vt(e){return e*(.5-Math.random())}function yt(e){e!==void 0&&(rt=e);let t=rt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bt(e){return e*it}function xt(e){return e*at}function St(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ct(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function wt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Tt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:Xe(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Et(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dt(e,t){if(t.constructor===Float32Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ot(e,t){if(t.constructor===Float32Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var kt={DEG2RAD:it,RAD2DEG:at,generateUUID:ot,clamp:st,euclideanModulo:ct,mapLinear:lt,inverseLerp:ut,lerp:dt,damp:ft,pingpong:pt,smoothstep:mt,smootherstep:ht,randInt:gt,randFloat:_t,randFloatSpread:vt,seededRandom:yt,degToRad:bt,radToDeg:xt,isPowerOfTwo:St,ceilPowerOfTwo:Ct,floorPowerOfTwo:wt,setQuaternionFromProperEuler:Tt,normalize:Ot,denormalize:Dt},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Xe(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jt.copy(this).projectOnVector(e),this.sub(jt)}reflect(e){return this.sub(jt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jt=new V,Mt=new At,Nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Qe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Pt.makeScale(e,t)),this}rotate(e){return Qe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Pt.makeRotation(-e)),this}translate(e,t){return Qe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Pt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pt=new Nt,Ft=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),It=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lt(){let e={enabled:!0,workingColorSpace:Le,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=zt(e.r),e.g=zt(e.g),e.b=zt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Bt(e.r),e.g=Bt(e.g),e.b=Bt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Re:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Le]:{primaries:t,whitePoint:r,transfer:Re,toXYZ:Ft,fromXYZ:It,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:Ft,fromXYZ:It,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),e}var Rt=Lt();function zt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Bt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Vt,Ht=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vt===void 0&&(Vt=Ge(`canvas`)),Vt.width=e.width,Vt.height=e.height;let t=Vt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Vt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ge(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=zt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(zt(t[e]/255)*255):t[e]=zt(t[e]);return{data:t,width:e.width,height:e.height}}return Xe(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ut=0,Wt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Gt(r[t].image)):e.push(Gt(r[t]))}else e=Gt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Gt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ht.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Xe(`Texture: Unable to serialize Texture.`),{})}var Kt=0,qt=new V,Jt=class r extends tt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kt++}),this.uuid=ot(),this.name=``,this.source=new Wt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qt).x}get height(){return this.source.getSize(qt).y}get depth(){return this.source.getSize(qt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Xe(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null,Jt.DEFAULT_MAPPING=300,Jt.DEFAULT_ANISOTROPY=1;var Yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xt=class extends tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Jt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Wt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Zt=class extends Xt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qt=class extends Jt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},$t=class extends Jt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},en=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tn.setFromMatrixColumn(e,0).length(),i=1/tn.setFromMatrixColumn(e,1).length(),a=1/tn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rn,e,an)}lookAt(e,t,n){let r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),on.crossVectors(n,cn),on.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),on.crossVectors(n,cn)),on.normalize(),sn.crossVectors(cn,on),r[0]=on.x,r[4]=sn.x,r[8]=cn.x,r[1]=on.y,r[5]=sn.y,r[9]=cn.y,r[2]=on.z,r[6]=sn.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],j=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*O+c*M,i[4]=a*S+o*E+s*k+c*N,i[8]=a*C+o*D+s*A+c*te,i[12]=a*w+o*ee+s*j+c*P,i[1]=l*x+u*T+d*O+f*M,i[5]=l*S+u*E+d*k+f*N,i[9]=l*C+u*D+d*A+f*te,i[13]=l*w+u*ee+d*j+f*P,i[2]=p*x+m*T+h*O+g*M,i[6]=p*S+m*E+h*k+g*N,i[10]=p*C+m*D+h*A+g*te,i[14]=p*w+m*ee+h*j+g*P,i[3]=_*x+v*T+y*O+b*M,i[7]=_*S+v*E+y*k+b*N,i[11]=_*C+v*D+y*A+b*te,i[15]=_*w+v*ee+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tn.set(r[0],r[1],r[2]).length(),o=tn.set(r[4],r[5],r[6]).length(),s=tn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nn.copy(this);let c=1/a,l=1/o,u=1/s;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=l,nn.elements[5]*=l,nn.elements[6]*=l,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,t.setFromRotationMatrix(nn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=He,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=He,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tn=new V,nn=new en,rn=new V(0,0,0),an=new V(1,1,1),on=new V,sn=new V,cn=new V,ln=new en,un=new At,dn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-st(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Xe(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ln.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ln,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return un.setFromEuler(this),this.setFromQuaternion(un,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER=`XYZ`;var fn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pn=0,mn=new V,hn=new At,gn=new en,_n=new V,vn=new V,yn=new V,bn=new At,xn=new V(1,0,0),Sn=new V(0,1,0),Cn=new V(0,0,1),wn={type:`added`},Tn={type:`removed`},En={type:`childadded`,child:null},Dn={type:`childremoved`,child:null},On=class e extends tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pn++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new dn,r=new At,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new en},normalMatrix:{value:new Nt}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.multiply(hn),this}rotateOnWorldAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.premultiply(hn),this}rotateX(e){return this.rotateOnAxis(xn,e)}rotateY(e){return this.rotateOnAxis(Sn,e)}rotateZ(e){return this.rotateOnAxis(Cn,e)}translateOnAxis(e,t){return mn.copy(e).applyQuaternion(this.quaternion),this.position.add(mn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xn,e)}translateY(e){return this.translateOnAxis(Sn,e)}translateZ(e){return this.translateOnAxis(Cn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_n.copy(e):_n.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(vn,_n,this.up):gn.lookAt(_n,vn,this.up),this.quaternion.setFromRotationMatrix(gn),r&&(gn.extractRotation(r.matrixWorld),hn.setFromRotationMatrix(gn),this.quaternion.premultiply(hn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Ze(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null):Ze(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,e,yn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,bn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};On.DEFAULT_UP=new V(0,1,0),On.DEFAULT_MATRIX_AUTO_UPDATE=!0,On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=class extends On{constructor(){super(),this.isGroup=!0,this.type=`Group`}},An={type:`move`},jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(An)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Nn={h:0,s:0,l:0},Pn={h:0,s:0,l:0};function Fn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var In=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ie){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Rt.workingColorSpace){if(e=ct(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Fn(i,r,e+1/3),this.g=Fn(i,r,e),this.b=Fn(i,r,e-1/3)}return Rt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ie){function n(t){t!==void 0&&parseFloat(t)<1&&Xe(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Xe(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Xe(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ie){let n=Mn[e.toLowerCase()];return n===void 0?Xe(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}copyLinearToSRGB(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ie){return Rt.workingToColorSpace(Ln.copy(this),e),Math.round(st(Ln.r*255,0,255))*65536+Math.round(st(Ln.g*255,0,255))*256+Math.round(st(Ln.b*255,0,255))}getHexString(e=Ie){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,r=Ln.g,i=Ln.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Ie){Rt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,r=Ln.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(Pn);let n=dt(Nn.h,Pn.h,t),r=dt(Nn.s,Pn.s,t),i=dt(Nn.l,Pn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new In;In.NAMES=Mn;var Rn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new In(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},zn=class extends On{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bn=new V,Vn=new V,Hn=new V,Un=new V,Wn=new V,Gn=new V,Kn=new V,qn=new V,Jn=new V,Yn=new V,Xn=new Yt,Zn=new Yt,Qn=new Yt,$n=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Bn.subVectors(e,t),r.cross(Bn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Bn.subVectors(r,t),Vn.subVectors(n,t),Hn.subVectors(e,t);let a=Bn.dot(Bn),o=Bn.dot(Vn),s=Bn.dot(Hn),c=Vn.dot(Vn),l=Vn.dot(Hn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Un)!==null&&Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Un)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Un.x),s.addScaledVector(a,Un.y),s.addScaledVector(o,Un.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Xn.setScalar(0),Zn.setScalar(0),Qn.setScalar(0),Xn.fromBufferAttribute(e,t),Zn.fromBufferAttribute(e,n),Qn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Xn,i.x),a.addScaledVector(Zn,i.y),a.addScaledVector(Qn,i.z),a}static isFrontFacing(e,t,n,r){return Bn.subVectors(n,t),Vn.subVectors(e,t),Bn.cross(Vn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Bn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Wn.subVectors(r,n),Gn.subVectors(i,n),qn.subVectors(e,n);let s=Wn.dot(qn),c=Gn.dot(qn);if(s<=0&&c<=0)return t.copy(n);Jn.subVectors(e,r);let l=Wn.dot(Jn),u=Gn.dot(Jn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Wn,a);Yn.subVectors(e,i);let f=Wn.dot(Yn),p=Gn.dot(Yn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Gn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Kn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Kn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Wn,a).addScaledVector(Gn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},er=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,nr):nr.fromBufferAttribute(r,t),nr.applyMatrix4(e.matrixWorld),this.expandByPoint(nr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nr),nr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),dr.subVectors(this.max,ur),ir.subVectors(e.a,ur),ar.subVectors(e.b,ur),or.subVectors(e.c,ur),sr.subVectors(ar,ir),cr.subVectors(or,ar),lr.subVectors(ir,or);let t=[0,-sr.z,sr.y,0,-cr.z,cr.y,0,-lr.z,lr.y,sr.z,0,-sr.x,cr.z,0,-cr.x,lr.z,0,-lr.x,-sr.y,sr.x,0,-cr.y,cr.x,0,-lr.y,lr.x,0];return!mr(t,ir,ar,or,dr)||(t=[1,0,0,0,1,0,0,0,1],!mr(t,ir,ar,or,dr))?!1:(fr.crossVectors(sr,cr),t=[fr.x,fr.y,fr.z],mr(t,ir,ar,or,dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tr=[new V,new V,new V,new V,new V,new V,new V,new V],nr=new V,rr=new er,ir=new V,ar=new V,or=new V,sr=new V,cr=new V,lr=new V,ur=new V,dr=new V,fr=new V,pr=new V;function mr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pr.fromArray(e,a);let o=i.x*Math.abs(pr.x)+i.y*Math.abs(pr.y)+i.z*Math.abs(pr.z),s=t.dot(pr),c=n.dot(pr),l=r.dot(pr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hr=new V,gr=new B,_r=0,vr=class extends tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_r++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ve,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:Et(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix4(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyNormalMatrix(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.transformDirection(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.array):Math.round(e*t)}},yr=class extends vr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},br=class extends vr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},xr=class extends vr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sr=new er,Cr=new V,wr=new V,Tr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Sr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Cr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(wr)),this.expandByPoint(Cr.copy(e.center).sub(wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Er=0,Dr=new en,Or=new On,kr=new V,Ar=new er,jr=new er,Mr=new V,Nr=class e extends tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ue(e)?br:yr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Nt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dr.makeRotationFromQuaternion(e),this.applyMatrix4(Dr),this}rotateX(e){return Dr.makeRotationX(e),this.applyMatrix4(Dr),this}rotateY(e){return Dr.makeRotationY(e),this.applyMatrix4(Dr),this}rotateZ(e){return Dr.makeRotationZ(e),this.applyMatrix4(Dr),this}translate(e,t,n){return Dr.makeTranslation(e,t,n),this.applyMatrix4(Dr),this}scale(e,t,n){return Dr.makeScale(e,t,n),this.applyMatrix4(Dr),this}lookAt(e){return Or.lookAt(e),Or.updateMatrix(),this.applyMatrix4(Or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new xr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Xe(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ze(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ar.setFromBufferAttribute(n),this.morphTargetsRelative?(Mr.addVectors(this.boundingBox.min,Ar.min),this.boundingBox.expandByPoint(Mr),Mr.addVectors(this.boundingBox.max,Ar.max),this.boundingBox.expandByPoint(Mr)):(this.boundingBox.expandByPoint(Ar.min),this.boundingBox.expandByPoint(Ar.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ze(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Ar.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];jr.setFromBufferAttribute(n),this.morphTargetsRelative?(Mr.addVectors(Ar.min,jr.min),Ar.expandByPoint(Mr),Mr.addVectors(Ar.max,jr.max),Ar.expandByPoint(Mr)):(Ar.expandByPoint(jr.min),Ar.expandByPoint(jr.max))}Ar.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Mr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Mr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Mr.fromBufferAttribute(a,t),o&&(kr.fromBufferAttribute(e,t),Mr.add(kr)),r=Math.max(r,n.distanceToSquared(Mr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ze(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new vr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new vr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mr.fromBufferAttribute(e,t),Mr.normalize(),e.setXYZ(t,Mr.x,Mr.y,Mr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vr(a,r,i)}if(this.index===null)return Xe(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ve,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ot()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ir=new V,Lr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Et(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix4(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyNormalMatrix(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.transformDirection(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Je(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new vr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Je(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.data.array):Math.round(e*t)}},Rr=new V,zr=new V,Br=new Nt,Vr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Rr.subVectors(n,t).cross(zr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Rr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Br.getNormalMatrix(e),r=this.coplanarPoint(Rr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hr=0,Ur=class extends tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new In(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Be,this.stencilZFail=Be,this.stencilZPass=Be,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Xe(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new In().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Vr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Wr=class extends Ur{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new In(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gr,Kr=new V,qr=new V,Jr=new V,Yr=new B,Xr=new B,Zr=new en,Qr=new V,$r=new V,ei=new V,ti=new B,ni=new B,ri=new B,ii=class extends On{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type=`Sprite`,Gr===void 0){Gr=new Nr;let e=new Pr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute(`position`,new Lr(e,3,0,!1)),Gr.setAttribute(`uv`,new Lr(e,2,3,!1))}this.geometry=Gr,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),qr.setFromMatrixScale(this.matrixWorld),Zr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Jr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ai(Qr.set(-.5,-.5,0),Jr,a,qr,r,i),ai($r.set(.5,-.5,0),Jr,a,qr,r,i),ai(ei.set(.5,.5,0),Jr,a,qr,r,i),ti.set(0,0),ni.set(1,0),ri.set(1,1);let o=e.ray.intersectTriangle(Qr,$r,ei,!1,Kr);if(o===null&&(ai($r.set(-.5,.5,0),Jr,a,qr,r,i),ni.set(0,1),o=e.ray.intersectTriangle(Qr,ei,$r,!1,Kr),o===null))return;let s=e.ray.origin.distanceTo(Kr);s<e.near||s>e.far||t.push({distance:s,point:Kr.clone(),uv:$n.getInterpolation(Kr,Qr,$r,ei,ti,ni,ri,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ai(e,t,n,r,i,a){Yr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Xr.copy(Yr):(Xr.x=a*Yr.x-i*Yr.y,Xr.y=i*Yr.x+a*Yr.y),e.copy(t),e.x+=Xr.x,e.y+=Xr.y,e.applyMatrix4(Zr)}var oi=new V,si=new V,ci=new V,li=new V,ui=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){si.copy(e).add(t).multiplyScalar(.5),ci.copy(t).sub(e).normalize(),li.copy(this.origin).sub(si);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ci),o=li.dot(this.direction),s=-li.dot(ci),c=li.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(si).addScaledVector(ci,d),f}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),r=oi.dot(oi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,j,M;if(y>=b&&y>=x?(w=s,D=u,k=p,M=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,j=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,j=_)):b>=x?(w=c,D=d,k=m,M=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,j=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,j=v)):(w=l,D=f,k=h,M=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,j=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,j=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,F=T-N*D,I=E-te*D,ne=ee-N*k,re=O-te*k,ie=A-N*M,ae=j-te*M,oe=ie*re-ae*ne,L=F*ae-I*ie,se=ne*I-re*F;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=P*(oe*D+L*k+se*M);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},di=class extends Ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new In(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fi=new en,pi=new ui,mi=new Tr,hi=new V,gi=new V,_i=new V,vi=new V,yi=new V,bi=new V,xi=new V,Si=new V,H=class extends On{constructor(e=new Nr,t=new di){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){bi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(yi.fromBufferAttribute(s,e),a?bi.addScaledVector(yi,r):bi.addScaledVector(yi.sub(t),r))}t.add(bi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mi.copy(n.boundingSphere),mi.applyMatrix4(i),pi.copy(e.ray).recast(e.near),mi.containsPoint(pi.origin)===!1&&(pi.intersectSphere(mi,hi)===null||pi.origin.distanceToSquared(hi)>(e.far-e.near)**2)||(fi.copy(i).invert(),pi.copy(e.ray).applyMatrix4(fi),(n.boundingBox===null||pi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=wi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=wi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=wi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=wi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ci(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Si.copy(s),Si.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Si);return l<n.near||l>n.far?null:{distance:l,point:Si.clone(),object:e}}function wi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,gi),e.getVertexPosition(c,_i),e.getVertexPosition(l,vi);let u=Ci(e,t,n,r,gi,_i,vi,xi);if(u){let e=new V;$n.getBarycoord(xi,gi,_i,vi,e),i&&(u.uv=$n.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=$n.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=$n.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};$n.getNormal(gi,_i,vi,t.normal),u.face=t,u.barycoord=e}return u}var Ti=class extends Jt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ei=class extends vr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Di=new en,Oi=new en,ki=[],Ai=new er,ji=new en,Mi=new H,Ni=new Tr,Pi=class extends H{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ji)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),Ai.copy(e.boundingBox).applyMatrix4(Di),this.boundingBox.union(Ai)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),Ni.copy(e.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(Ni)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Mi.geometry=this.geometry,Mi.material=this.material,Mi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ni.copy(this.boundingSphere),Ni.applyMatrix4(n),e.ray.intersectsSphere(Ni)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Di),Oi.multiplyMatrices(n,Di),Mi.matrixWorld=Oi,Mi.raycast(e,ki);for(let e=0,n=ki.length;e<n;e++){let n=ki[e];n.instanceId=i,n.object=this,t.push(n)}ki.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ti(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fi=new Tr,Ii=new B(.5,.5),Li=new V,Ri=class{constructor(e=new Vr,t=new Vr,n=new Vr,r=new Vr,i=new Vr,a=new Vr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=He,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476+Ii.distanceTo(e.center),Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Li.x=r.normal.x>0?e.max.x:e.min.x,Li.y=r.normal.y>0?e.max.y:e.min.y,Li.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Li)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zi=new en,Bi=class e{constructor(){this.coordinateSystem=He,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];zi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ri),n[e].setFromProjectionMatrix(zi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ri),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Vi=class extends Ur{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new In(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hi=new en,Ui=new ui,Wi=new Tr,Gi=new V,Ki=class extends On{constructor(e=new Nr,t=new Vi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wi.copy(n.boundingSphere),Wi.applyMatrix4(r),Wi.radius+=i,e.ray.intersectsSphere(Wi)===!1)return;Hi.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(Hi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Gi.fromBufferAttribute(l,n),qi(Gi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Gi.fromBufferAttribute(l,a),qi(Gi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function qi(e,t,n,r,i,a,o){let s=Ui.distanceSqToPoint(e);if(s<n){let n=new V;Ui.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ji=class extends Jt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yi=class extends Jt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xi=class extends Jt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zi=class extends Xi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qi=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},U=class e extends Nr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new xr(c,3)),this.setAttribute(`normal`,new xr(l,3)),this.setAttribute(`uv`,new xr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},$i=class e extends Nr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new xr(a,3)),this.setAttribute(`normal`,new xr(o,3)),this.setAttribute(`uv`,new xr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ea=class e extends Nr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new xr(u,3)),this.setAttribute(`normal`,new xr(d,3)),this.setAttribute(`uv`,new xr(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class e extends ea{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},na=class e extends Nr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new xr(i,3)),this.setAttribute(`normal`,new xr(i.slice(),3)),this.setAttribute(`uv`,new xr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ra=class e extends na{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ia=class e extends Nr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new xr(p,3)),this.setAttribute(`normal`,new xr(m,3)),this.setAttribute(`uv`,new xr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},aa=class e extends Nr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new xr(s,3)),this.setAttribute(`normal`,new xr(c,3)),this.setAttribute(`uv`,new xr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},oa=class e extends Nr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new xr(p,3)),this.setAttribute(`normal`,new xr(m,3)),this.setAttribute(`uv`,new xr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},sa=class e extends Nr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new xr(c,3)),this.setAttribute(`normal`,new xr(l,3)),this.setAttribute(`uv`,new xr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ca(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ua(i))i.isRenderTargetTexture?(Xe(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ua(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function la(e){let t={};for(let n=0;n<e.length;n++){let r=ca(e[n]);for(let e in r)t[e]=r[e]}return t}function ua(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function da(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function fa(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Rt.workingColorSpace}var pa={clone:ca,merge:la},ma=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ha=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ga=class extends Ur{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ma,this.fragmentShader=ha,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ca(e.uniforms),this.uniformsGroups=da(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new In().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Yt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Nt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new en().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_a=class extends ga{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},va=class extends Ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new In(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new In(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ya=class extends Ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Fe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ba=class extends Ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Sa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ca=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},wa=class extends Ca{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ne,endingEnd:Ne}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pe:i=e,o=2*t-n;break;case z:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Pe:a=e,s=2*n-t;break;case z:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ta=class extends Ca{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ea=class extends Ca{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Da=class extends Ca{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Aa(n,t,g,y,r);i[p]=Oa(x,o,_,b,m)}return i}};function Oa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ka(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Aa(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Oa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ka(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ja=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xa(t,this.TimeBufferType),this.values=xa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xa(e.times,Array),values:xa(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Sa(e.settings)&&(n.settings={inTangents:xa(e.settings.inTangents,Array),outTangents:xa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ae:t=this.InterpolantFactoryMethodDiscrete;break;case je:t=this.InterpolantFactoryMethodLinear;break;case R:t=this.InterpolantFactoryMethodSmooth;break;case Me:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Xe(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ae;case this.InterpolantFactoryMethodLinear:return je;case this.InterpolantFactoryMethodSmooth:return R;case this.InterpolantFactoryMethodBezier:return Me}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Sa(this.settings)&&(Ma(this.settings.inTangents,e),Ma(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Sa(this.settings)&&(Na(this.settings.inTangents,e),Na(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Ze(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Ze(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Ze(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&We(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Ze(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===R,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Sa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ma(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Na(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ja.prototype.ValueTypeName=``,ja.prototype.TimeBufferType=Float32Array,ja.prototype.ValueBufferType=Float32Array,ja.prototype.DefaultInterpolation=je;var Pa=class extends ja{constructor(e,t,n){super(e,t,n)}};Pa.prototype.ValueTypeName=`bool`,Pa.prototype.ValueBufferType=Array,Pa.prototype.DefaultInterpolation=Ae,Pa.prototype.InterpolantFactoryMethodLinear=void 0,Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends ja{constructor(e,t,n,r){super(e,t,n,r)}};Fa.prototype.ValueTypeName=`color`;var Ia=class extends ja{constructor(e,t,n,r){super(e,t,n,r)}};Ia.prototype.ValueTypeName=`number`;var La=class extends Ca{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)At.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ra=class extends ja{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};Ra.prototype.ValueTypeName=`quaternion`,Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends ja{constructor(e,t,n){super(e,t,n)}};za.prototype.ValueTypeName=`string`,za.prototype.ValueBufferType=Array,za.prototype.DefaultInterpolation=Ae,za.prototype.InterpolantFactoryMethodLinear=void 0,za.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends ja{constructor(e,t,n,r){super(e,t,n,r)}};Ba.prototype.ValueTypeName=`vector`;var Va=class extends On{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new In(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ha=class extends Va{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new In(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ua=new en,Wa=new V,Ga=new V,Ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wa.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wa),Ga.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ga),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ua,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ua)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qa=new V,Ja=new At,Ya=new V,Xa=class extends On{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=He,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qa,Ja,Ya),Ya.x===1&&Ya.y===1&&Ya.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ja,Ya.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(qa,Ja,Ya),Ya.x===1&&Ya.y===1&&Ya.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ja,Ya.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Za=new V,Qa=new B,$a=new B,eo=class extends Xa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Za.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Za.x,Za.y).multiplyScalar(-e/Za.z),Za.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Za.x,Za.y).multiplyScalar(-e/Za.z)}getViewSize(e,t){return this.getViewBounds(e,Qa,$a),t.subVectors($a,Qa)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},to=class extends Ka{constructor(){super(new eo(90,1,.5,500)),this.isPointLightShadow=!0}},no=class extends Va{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new to}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ro=class extends Xa{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},io=class extends Ka{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends Va{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new io}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},oo=-90,so=1,co=class extends On{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new eo(oo,so,e,t);r.layers=this.layers,this.add(r);let i=new eo(oo,so,e,t);i.layers=this.layers,this.add(i);let a=new eo(oo,so,e,t);a.layers=this.layers,this.add(a);let o=new eo(oo,so,e,t);o.layers=this.layers,this.add(o);let s=new eo(oo,so,e,t);s.layers=this.layers,this.add(s);let c=new eo(oo,so,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lo=class extends eo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},uo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=fo.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function fo(){this._document.hidden===!1&&this.reset()}var po=`\\[\\]\\.:\\/`,mo=RegExp(`[\\[\\]\\.:\\/]`,`g`),ho=`[^\\[\\]\\.:\\/]`,go=`[^`+po.replace(`\\.`,``)+`]`,_o=`((?:WC+[\\/:])*)`.replace(`WC`,ho),vo=`(WCOD+)?`.replace(`WCOD`,go),yo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ho),bo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ho),xo=RegExp(`^`+_o+vo+yo+bo+`$`),So=[`material`,`materials`,`bones`,`map`],Co=class{constructor(e,t,n){let r=n||wo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(mo,``)}static parseTrackName(e){let t=xo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);So.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xe(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Ze(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Ze(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Ze(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Ze(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Ze(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Ze(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Ze(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Ze(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Ze(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Ze(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wo.Composite=Co,wo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wo.prototype.GetterByBindingType=[wo.prototype._getValue_direct,wo.prototype._getValue_array,wo.prototype._getValue_arrayElement,wo.prototype._getValue_toArray],wo.prototype.SetterByBindingTypeAndVersioning=[[wo.prototype._setValue_direct,wo.prototype._setValue_direct_setNeedsUpdate,wo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wo.prototype._setValue_array,wo.prototype._setValue_array_setNeedsUpdate,wo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wo.prototype._setValue_arrayElement,wo.prototype._setValue_arrayElement_setNeedsUpdate,wo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wo.prototype._setValue_fromArray,wo.prototype._setValue_fromArray_setNeedsUpdate,wo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function To(e,t,n,r){let i=Eo(r);switch(n){case S:return e*t;case D:case ee:return e*t/i.components*i.byteLength;case O:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case A:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case ne:return Math.max(e,16)*Math.max(t,8)/4;case P:case I:return Math.max(e,8)*Math.max(t,8)/2;case re:case ie:case oe:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Eo(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?Xe(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Do(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Oo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var ko={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},W={common:{diffuse:{value:new In(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new In(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new In(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new In(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Ao={basic:{uniforms:la([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:ko.meshbasic_vert,fragmentShader:ko.meshbasic_frag},lambert:{uniforms:la([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new In(0)},envMapIntensity:{value:1}}]),vertexShader:ko.meshlambert_vert,fragmentShader:ko.meshlambert_frag},phong:{uniforms:la([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new In(0)},specular:{value:new In(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ko.meshphong_vert,fragmentShader:ko.meshphong_frag},standard:{uniforms:la([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new In(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ko.meshphysical_vert,fragmentShader:ko.meshphysical_frag},toon:{uniforms:la([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new In(0)}}]),vertexShader:ko.meshtoon_vert,fragmentShader:ko.meshtoon_frag},matcap:{uniforms:la([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:ko.meshmatcap_vert,fragmentShader:ko.meshmatcap_frag},points:{uniforms:la([W.points,W.fog]),vertexShader:ko.points_vert,fragmentShader:ko.points_frag},dashed:{uniforms:la([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ko.linedashed_vert,fragmentShader:ko.linedashed_frag},depth:{uniforms:la([W.common,W.displacementmap]),vertexShader:ko.depth_vert,fragmentShader:ko.depth_frag},normal:{uniforms:la([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:ko.meshnormal_vert,fragmentShader:ko.meshnormal_frag},sprite:{uniforms:la([W.sprite,W.fog]),vertexShader:ko.sprite_vert,fragmentShader:ko.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ko.background_vert,fragmentShader:ko.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:ko.backgroundCube_vert,fragmentShader:ko.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ko.cube_vert,fragmentShader:ko.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ko.equirect_vert,fragmentShader:ko.equirect_frag},distance:{uniforms:la([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ko.distance_vert,fragmentShader:ko.distance_frag},shadow:{uniforms:la([W.lights,W.fog,{color:{value:new In(0)},opacity:{value:1}}]),vertexShader:ko.shadow_vert,fragmentShader:ko.shadow_frag}};Ao.physical={uniforms:la([Ao.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new In(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new In(0)},specularColor:{value:new In(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:ko.meshphysical_vert,fragmentShader:ko.meshphysical_frag};var jo={r:0,b:0,g:0},Mo=new en,No=new Nt;No.set(-1,0,0,0,1,0,0,0,1);function Po(e,t,n,r,i,a){let o=new In(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new U(1,1,1),new ga({name:`BackgroundCubeMaterial`,uniforms:ca(Ao.backgroundCube.uniforms),vertexShader:Ao.backgroundCube.vertexShader,fragmentShader:Ao.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(No),l.material.toneMapped=Rt.getTransfer(i.colorSpace)!==ze,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new ia(2,2),new ga({name:`BackgroundMaterial`,uniforms:ca(Ao.background.uniforms),vertexShader:Ao.background.vertexShader,fragmentShader:Ao.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(i.colorSpace)!==ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(jo,fa(e)),n.buffers.color.setClear(jo.r,jo.g,jo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Fo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Io(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Lo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Xe(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Xe(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Xe(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ro(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Vr,s=new Nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var zo=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ji(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new U(5,5,5),i=new ga({name:`CubemapFromEquirect`,uniforms:ca(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new co(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Bo=256,Vo=3,Ho=20,Uo=256,Wo=16,Go=3,Ko=new V,qo=new In,Jo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new co(1,10,null),this._boxMesh=new H(new U(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ko}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(qo));let h=new co(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ts(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=es(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bo,wt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Bo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yo(e,!1,!1),n=Math.log2(e)-Vo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ts()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=es()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zo(),this._integrationMaterial=Qo());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Wo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Go)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Uo*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$o());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Yo(e,t,n){return new zo(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:Le,depthBuffer:n})}function Xo(e,t,n){return new ga({name:e,uniforms:t,vertexShader:ko.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Zo(){return Xo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uo}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qo(){return Xo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wo}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $o(){return Xo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ho}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function es(){return Xo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ts(){return Xo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ns(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new zo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Jo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Jo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function rs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Qe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function is(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?br:yr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function as(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function os(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Ze(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ss(e,t,n){let r=new WeakMap,i=new Yt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Qt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new B(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function cs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ls={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function us(e,t,n,r,i,a){let o=new Zt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Nr;u.setAttribute(`position`,new xr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new xr([0,2,0,0,2,0],2));let d=new _a({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new ro(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Zt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Zt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Xi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Rt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ls[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ds=new Jt,fs=new Xi(1,1),ps=new Zi(1),ms=new Qt,hs=new $t,gs=new Ji,_s=[],vs=[],ys=new Float32Array(16),bs=new Float32Array(9),xs=new Float32Array(4);function Ss(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_s[i];if(a===void 0&&(a=new Float32Array(i),_s[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ws(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ts(e,t){let n=vs[t];n===void 0&&(n=new Int32Array(t),vs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Es(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cs(n,t))return;e.uniform2fv(this.addr,t),ws(n,t)}}function Os(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cs(n,t))return;e.uniform3fv(this.addr,t),ws(n,t)}}function ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cs(n,t))return;e.uniform4fv(this.addr,t),ws(n,t)}}function As(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ws(n,t)}else{if(Cs(n,r))return;xs.set(r),e.uniformMatrix2fv(this.addr,!1,xs),ws(n,r)}}function js(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ws(n,t)}else{if(Cs(n,r))return;bs.set(r),e.uniformMatrix3fv(this.addr,!1,bs),ws(n,r)}}function Ms(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ws(n,t)}else{if(Cs(n,r))return;ys.set(r),e.uniformMatrix4fv(this.addr,!1,ys),ws(n,r)}}function Ns(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cs(n,t))return;e.uniform2iv(this.addr,t),ws(n,t)}}function Fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cs(n,t))return;e.uniform3iv(this.addr,t),ws(n,t)}}function Is(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cs(n,t))return;e.uniform4iv(this.addr,t),ws(n,t)}}function Ls(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Rs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cs(n,t))return;e.uniform2uiv(this.addr,t),ws(n,t)}}function zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cs(n,t))return;e.uniform3uiv(this.addr,t),ws(n,t)}}function Bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cs(n,t))return;e.uniform4uiv(this.addr,t),ws(n,t)}}function Vs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Hs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Vs(fs):ds,n.setTexture2D(t||a,i)}function Us(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hs,i)}function Ws(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Vs(ps):gs,n.setTextureCube(t||a,i)}function Gs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ms,i)}function Ks(e){switch(e){case 5126:return Es;case 35664:return Ds;case 35665:return Os;case 35666:return ks;case 35674:return As;case 35675:return js;case 35676:return Ms;case 5124:case 35670:return Ns;case 35667:case 35671:return Ps;case 35668:case 35672:return Fs;case 35669:case 35673:return Is;case 5125:return Ls;case 36294:return Rs;case 36295:return zs;case 36296:return Bs;case 35678:case 36198:case 36298:case 36306:case 35682:return Hs;case 35679:case 36299:case 36307:return Us;case 35680:case 36300:case 36308:case 36293:return Ws;case 36289:case 36303:case 36311:case 36292:return Gs}}function qs(e,t){e.uniform1fv(this.addr,t)}function Js(e,t){let n=Ss(t,this.size,2);e.uniform2fv(this.addr,n)}function Ys(e,t){let n=Ss(t,this.size,3);e.uniform3fv(this.addr,n)}function Xs(e,t){let n=Ss(t,this.size,4);e.uniform4fv(this.addr,n)}function Zs(e,t){let n=Ss(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Qs(e,t){let n=Ss(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function $s(e,t){let n=Ss(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ec(e,t){e.uniform1iv(this.addr,t)}function tc(e,t){e.uniform2iv(this.addr,t)}function nc(e,t){e.uniform3iv(this.addr,t)}function rc(e,t){e.uniform4iv(this.addr,t)}function ic(e,t){e.uniform1uiv(this.addr,t)}function ac(e,t){e.uniform2uiv(this.addr,t)}function oc(e,t){e.uniform3uiv(this.addr,t)}function sc(e,t){e.uniform4uiv(this.addr,t)}function cc(e,t,n){let r=this.cache,i=t.length,a=Ts(n,i);Cs(r,a)||(e.uniform1iv(this.addr,a),ws(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Vs(fs):ds;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function lc(e,t,n){let r=this.cache,i=t.length,a=Ts(n,i);Cs(r,a)||(e.uniform1iv(this.addr,a),ws(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hs,a[e])}function uc(e,t,n){let r=this.cache,i=t.length,a=Ts(n,i);Cs(r,a)||(e.uniform1iv(this.addr,a),ws(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Vs(ps):gs;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function dc(e,t,n){let r=this.cache,i=t.length,a=Ts(n,i);Cs(r,a)||(e.uniform1iv(this.addr,a),ws(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ms,a[e])}function fc(e){switch(e){case 5126:return qs;case 35664:return Js;case 35665:return Ys;case 35666:return Xs;case 35674:return Zs;case 35675:return Qs;case 35676:return $s;case 5124:case 35670:return ec;case 35667:case 35671:return tc;case 35668:case 35672:return nc;case 35669:case 35673:return rc;case 5125:return ic;case 36294:return ac;case 36295:return oc;case 36296:return sc;case 35678:case 36198:case 36298:case 36306:case 35682:return cc;case 35679:case 36299:case 36307:return lc;case 35680:case 36300:case 36308:case 36293:return uc;case 36289:case 36303:case 36311:case 36292:return dc}}var pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ks(t.type)}},mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fc(t.type)}},hc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function _c(e,t){e.seq.push(t),e.map[t.id]=t}function vc(e,t,n){let r=e.name,i=r.length;for(gc.lastIndex=0;;){let a=gc.exec(r),o=gc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_c(n,l===void 0?new pc(s,e,t):new mc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new hc(s),_c(n,e)),n=e}}}var yc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);vc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function bc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var xc=37297,Sc=0;function Cc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var wc=new Nt;function Tc(e){Rt._getMatrix(wc,Rt.workingColorSpace,e);let t=`mat3( ${wc.elements.map(e=>e.toFixed(4))} )`;switch(Rt.getTransfer(e)){case Re:return[t,`LinearTransferOETF`];case ze:return[t,`sRGBTransferOETF`];default:return Xe(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ec(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Cc(e.getShaderSource(t),r)}return i}function Dc(e,t){let n=Tc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Oc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function kc(e,t){let n=Oc[t];return n===void 0?(Xe(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ac=new V;function jc(){return Rt.getLuminanceCoefficients(Ac),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ac.x.toFixed(4)}, ${Ac.y.toFixed(4)}, ${Ac.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Mc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Fc).join(`
`)}function Nc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Pc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Fc(e){return e!==``}function Ic(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rc=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(e){return e.replace(Rc,Bc)}function Bc(e,t){let n=ko[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return zc(n)}var Vc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hc(e){return e.replace(Vc,Uc)}function Uc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Wc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Gc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Kc(e){return Gc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var qc={302:`ENVMAP_MODE_REFRACTION`};function Jc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:qc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Yc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Xc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Yc[e.combine]||`ENVMAP_BLENDING_NONE`}function Zc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Kc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Jc(n),d=Xc(n),f=Mc(n),p=Nc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Fc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Fc).join(`
`),g.length>0&&(g+=`
`)):(h=[Wc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Fc).join(`
`),g=[Wc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ko.tonemapping_pars_fragment,n.toneMapping===0?``:kc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ko.colorspace_pars_fragment,Dc(`linearToOutputTexel`,n.outputColorSpace),jc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Fc).join(`
`)),o=zc(o),o=Ic(o,n),o=Lc(o,n),s=zc(s),s=Ic(s,n),s=Lc(s,n),o=Hc(o),s=Hc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=bc(i,i.VERTEX_SHADER,v),x=bc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ec(i,b,`vertex`),n=Ec(i,x,`fragment`);Ze(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Xe(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new yc(i,m),w=Pc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,xc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Sc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Qc=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new el(e),t.set(e,n)),n}},el=class{constructor(e){this.id=Qc++,this.code=e,this.usedTimes=0}};function tl(e){return e===1030||e===37490||e===36285}function nl(e,t,n,r,i,a){let o=new fn,s=new $c,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Xe(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,ee,O;if(x){let e=Ao[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,O=t.id}let k=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,te=!!i.matcap,P=!!b,F=P&&b.isPMREMTexture===!0,I=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=he&&!!i.transmissionMap,ke=he&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,R=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let z=F?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:te,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:F,envMapMaxLod:F?z.length-1:null,envMapSize:F?z[0].width:null,aoMap:I,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&tl(i.normalMap.format),metalnessMap:L,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:he,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:R,alphaHash:Me,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:De&&p(i.specularIntensityMap.channel),transmissionMapUv:Oe&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||ce),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&Rt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ao[t];n=pa.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Zc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function rl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function il(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function al(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ol(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||il),r.length>1&&r.sort(t||al),i.length>1&&i.sort(t||al)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function sl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ol,e.set(t,[i])):n>=r.length?(i=new ol,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function cl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new In};break;case`SpotLight`:n={position:new V,direction:new V,color:new In,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new In,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new In,groundColor:new In};break;case`RectAreaLight`:n={color:new In,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function ll(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ul=0;function dl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fl(e){let t=new cl,n=ll(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new en,o=new en;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(dl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ul++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function pl(e){let t=new fl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function ml(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new pl(e),t.set(n,[a])):r>=i.length?(a=new pl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var hl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gl=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_l=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],vl=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],yl=new en,bl=new V,xl=new V;function Sl(e,t,n){let i=new Ri,a=new B,s=new B,c=new Yt,l=new ya,u=new ba,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new ga({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:hl,fragmentShader:gl}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Nr;y.setAttribute(`position`,new vr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new H(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Xe(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){Xe(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Xe(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Zt(a.x,a.y,{format:O,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Xi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new zo(a.x),p.map.depthTexture=new Zi(a.x,m)):(p.map=new Zt(a.x,a.y),p.map.depthTexture=new Xi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),bl.setFromMatrixPosition(d.matrixWorld),e.position.copy(bl),xl.copy(e.position),xl.add(_l[t]),e.up.copy(vl[t]),e.lookAt(xl),e.updateMatrixWorld(),n.makeTranslation(-bl.x,-bl.y,-bl.z),yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(yl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Zt(a.x,a.y,{format:O,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Cl(e,t){function n(){let t=!1,n=new Yt,r=null,i=new Yt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new In(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let P=null,F={},I=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Yt().fromArray(I),ie=new Yt().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),L(e.CULL_FACE),pe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(se(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ze(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ze(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Ze(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Ze(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?se(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?se(e.CULL_FACE):(L(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function _e(t){t!==O&&(M&&e.lineWidth(t),O=t)}function ve(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(k=n,A=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function ye(t){t?L(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+j-1),P!==t&&(e.activeTexture(t),P=t)}function xe(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+j-1:P);let i=F[r];i===void 0&&(i={type:void 0,texture:void 0},F[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function Se(){let t=F[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function R(){try{e.texImage3D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Pe(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function z(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ie(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,F={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new In(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,A=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:se,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:je,texImage3D:R,pixelStorei:Ne,getParameter:Me,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Pe,viewport:z,reset:Le}}function wl(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ge(`canvas`)}function ee(e,t,n){let r=1,i=Oe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Xe(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Xe(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(e){l.generateMipmap(e)}function A(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];Xe(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||Xe(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Re:Rt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function M(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,Xe(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function F(e){ne(e.target)}function I(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,F),P(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,I),P(e),oe(e)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ae(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function oe(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ne(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let L=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(e,t){let n=f.get(e);if(e.isVideoTexture&&Ee(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)Xe(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)Xe(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function le(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ve(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let ue={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},de={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},fe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function pe(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&Xe(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,ue[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,ue[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,ue[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,de[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,de[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,fe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function me(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,F),te(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=se(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ae(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=he(r.start,t.width,4),c=he(n.start,t.width,4);r.start<=o+1&&s===c&&he(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function _e(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=me(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Rt.getPrimaries(Rt.workingColorSpace),n=t.colorSpace===``?null:Rt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=ee(t.image,!1,p.maxTextureSize);e=De(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);pe(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=N(t,e);if(t.isDepthTexture)u=M(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ge(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=To(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else Xe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?Xe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=To(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Oe(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Oe(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);O(t)&&t.mipmapsAutoUpdate===!0&&k(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,n){if(t.image.length!==6)return;let r=me(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Rt.getPrimaries(Rt.workingColorSpace),o=t.colorSpace===``?null:Rt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=ee(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=De(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h);pe(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=M(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?Xe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Oe(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}O(t)&&t.mipmapsAutoUpdate===!0&&k(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,we(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function be(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=M(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Te(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,we(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,we(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);Te(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,we(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,we(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function xe(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?le(t.depthTexture,0):ce(t.depthTexture,0);let o=i.__webglTexture,s=we(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)xe(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?xe(t.__webglFramebuffer[0],e,0):xe(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),be(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),be(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(p.maxSamples,e.samples)}function Te(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ee(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function De(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Rt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Xe(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Ze(`WebGLTextures: Unsupported texture color space:`,n)),t}function Oe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=p.maxTextures&&Xe(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ce,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?_e(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?_e(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=le,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&ye(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Se(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,I),te(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Te(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=we(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),be(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),pe(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ye(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);O(t)?k(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),pe(o,r),ye(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),O(r)&&k(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),pe(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ye(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);O(t)?k(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Se(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(O(r)&&r.mipmapsAutoUpdate===!0){let t=A(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Te(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ce.length=0,Ce.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ce.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ce))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function Tl(e,t){function n(n,r=``){let i,a=Rt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var El=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dl=`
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

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ga({vertexShader:El,fragmentShader:Dl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new ia(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kl=class extends tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Ol,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],ee=new B,O=null,k=null,A=new eo;A.viewport=new Yt;let j=new eo;j.viewport=new Yt;let M=[A,j],N=new lo,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new jn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new jn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new jn,C[e]=t),t.getHandSpace()};function F(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}te=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Xe(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Xe(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Zt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Xi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Zt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=A.near=t,N.far=j.far=A.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,A.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;re(N,i);for(let e=0;e<a.length;e++)re(a[e],i);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,N,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ae=null;function oe(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new eo,o.layers.enable(n),o.viewport=new Yt,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Qi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let L=new Do;L.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},Al=new en,jl=new Nt;jl.set(-1,0,0,0,1,0,0,0,1);function Ml(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,fa(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Al.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(jl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Nl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Xe(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Xe(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Pl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fl=null;function Il(){return Fl===null&&(Fl=new Ti(Pl,16,16,O,g),Fl.name=`DFG_LUT`,Fl.minFilter=o,Fl.magFilter=o,Fl.wrapS=t,Fl.wrapT=t,Fl.generateMipmaps=!1,Fl.needsUpdate=!0),Fl}var Ll=class{constructor(e={}){let{canvas:t=Ke(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([A,k,ee]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,j=null,M=[],N=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,I=null,ne=null,re=null,ie=null;this._outputColorSpace=Ie;let ae=0,oe=0,L=null,se=-1,ce=null,le=new Yt,ue=new Yt,de=null,fe=new In(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new Yt(0,0,me,he),be=new Yt(0,0,me,he),xe=!1,Se=new Ri,Ce=new Bi,we=!1,Te=!1,Ee=new en,De=new V,Oe=new Yt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return L===null?ge:1}let R=n;function Me(e,n){return t.getContext(e,n)}let Ne,Pe,z,Fe,Le,Re,ze,Be,Ve,Ue,We,Ge,qe,Ye,Qe,et,tt,nt,rt,it,at,ot,st;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ut,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),R===null){let t=`webgl2`;if(R=Me(t,e),R===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),Ze(`WebGLRenderer: `+e.message),e}function ct(){Ne=new rs(R),Ne.init(),at=new Tl(R,Ne),Pe=new Lo(R,Ne,e,at),z=new Cl(R,Ne),Pe.reversedDepthBuffer&&h&&z.buffers.depth.setReversed(!0),ne=R.createFramebuffer(),re=R.createFramebuffer(),ie=R.createFramebuffer(),Fe=new os(R),Le=new rl,Re=new wl(R,Ne,z,Le,Pe,at,Fe),ze=new ns(P),Be=new Oo(R),ot=new Fo(R,Be),Ve=new is(R,Be,Fe,ot),Ue=new cs(R,Ve,Be,ot,Fe),nt=new ss(R,Pe,Re),Qe=new Ro(Le),We=new nl(P,ze,Ne,Pe,ot,Qe),Ge=new Ml(P,Le),qe=new sl,Ye=new ml(Ne),tt=new Po(P,ze,z,Ue,x,s),et=new Sl(P,Ue,Pe),st=new Nl(R,Fe,Pe,z),rt=new Io(R,Ne,Fe),it=new as(R,Ne,Fe),Fe.programs=We.programs,P.capabilities=Pe,P.extensions=Ne,P.properties=Le,P.renderLists=qe,P.shadowMap=et,P.state=z,P.info=Fe}S!==1009&&(te=new us(S,t.width,t.height,o,r,i));let lt=new kl(P,R);this.xr=lt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){lt.isPresenting?Xe(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)Ze(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Xe(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(le.copy(ye).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(ue.copy(be).multiplyScalar(je()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=C.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferuiv(R.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferiv(R.COLOR,0,E))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),tt.dispose(),qe.dispose(),Ye.dispose(),Re.dispose(),Le.dispose(),ze.dispose(),Ue.dispose(),Ve.dispose(),ot.dispose(),st.dispose(),We.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,yt),lt.removeEventListener(`sessionend`,bt),xt.stop()};function ut(e){e.preventDefault(),Je(`WebGLRenderer: Context Lost.`),F=!0}function dt(){Je(`WebGLRenderer: Context Restored.`),F=!1;let e=Fe.autoReset,t=et.enabled,n=et.autoUpdate,r=et.needsUpdate,i=et.type;ct(),Fe.autoReset=e,et.enabled=t,et.autoUpdate=n,et.needsUpdate=r,et.type=i}function ft(e){Ze(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),mt(t)}function mt(e){ht(e),Le.remove(e)}function ht(e){let t=Le.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=jt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=Be.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*je()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*je()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=Le.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),we===!0&&Qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),j=Ye.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),I!==null&&I.updateLights(j.state.lightsArray),Te=this.localClippingEnabled,we=Qe.init(this.clippingPlanes,Te),we===!0&&Qe.setGlobalState(this.clippingPlanes,t),I!==null&&et.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),j=N.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Le.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new Do;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,lt.setAnimationLoop(e),e===null?xt.stop():xt.start()},lt.addEventListener(`sessionstart`,yt),lt.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Ze(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(F===!0)return;I!==null&&I.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=te!==null&&(L===null||n)&&te.begin(P,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,L),j=Ye.get(e,N.length),j.init(t),j.state.textureUnits=Re.getTextureUnits(),N.push(j),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,He,t.reversedDepth),Te=this.localClippingEnabled,we=Qe.init(this.clippingPlanes,Te),O=qe.get(e,M.length),O.init(),M.push(O),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,P.sortObjects)}St(e,t,0,P.sortObjects),O.finish(),I!==null&&I.updateLights(j.state.lightsArray),P.sortObjects===!0&&O.sort(_e,ve),Ae=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ae&&tt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&Qe.beginShadows();let i=j.state.shadowsArray;if(et.render(i,e,t),we===!0&&Qe.endShadows(),(r&&te.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Ae&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(O,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Ae&&tt.render(e),Ct(O,e,t)}L!==null&&oe===0&&(Re.updateMultisampleRenderTarget(L),Re.updateRenderTargetMipmap(L)),r&&te.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),ot.resetDefaultState(),se=-1,ce=null,N.pop(),N.length>0?(j=N[N.length-1],Re.setTextureUnits(j.state.textureUnits),we===!0&&Qe.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,M.pop(),O=M.length>0?M[M.length-1]:null,I!==null&&I.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=Ue.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Oe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&O.push(e,i,a,n,Oe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),we===!0&&Qe.setGlobalState(P.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Zt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(fe),pe=P.getClearAlpha(),pe<1&&P.setClearColor(0xffffff,.5),P.clear(),Ae&&tt.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),we===!0&&Qe.setGlobalState(P.clippingPlanes,r),Tt(e,n,r),Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),P.toneMapping=f}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=ke);let r=Le.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return At(e,s),d}else s.uniforms=We.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,P),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Qe.uniform),At(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=Le.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function B(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=yc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function At(e,t){let n=Le.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function jt(e,t,n,r,i){t.isScene!==!0&&(t=ke),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?P.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Rt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Le.get(r),y=j.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;Qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Qe.numPlanes||v.numIntersection!==Qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Dt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?kt(r,t,i,s,h):Ot(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),ee=v.uniforms;if(z.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(R,`projectionMatrix`,e.projectionMatrix),E.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(R,De.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&E.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(R,`sunShadowMap`,y.state.sunShadowMap,Re),y.state.directionalShadowMap.length>0&&E.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,Re),y.state.spotShadowMap.length>0&&E.setValue(R,`spotShadowMap`,y.state.spotShadowMap,Re),y.state.pointShadowMap.length>0&&E.setValue(R,`pointShadowMap`,y.state.pointShadowMap,Re)),i.isSkinnedMesh){E.setOptional(R,i,`bindMatrix`),E.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(R,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(E.setOptional(R,i,`batchingTexture`),E.setValue(R,`batchingTexture`,i._matricesTexture,Re),E.setOptional(R,i,`batchingIdTexture`),E.setValue(R,`batchingIdTexture`,i._indirectTexture,Re),E.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(R,`batchingColorTexture`,i._colorsTexture,Re));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&nt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=Il()),w){if(E.setValue(R,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&Mt(ee,T),a&&r.fog===!0&&Ge.refreshFogUniforms(ee,a),Ge.refreshMaterialUniforms(ee,r,ge,he,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution}yc.upload(R,B(v),ee,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(yc.upload(R,B(v),ee,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(R,`center`,i.center),E.setValue(R,`modelViewMatrix`,i.modelViewMatrix),E.setValue(R,`normalMatrix`,i.normalMatrix),E.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,S),st.bind(n,S)}}return S}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=Le.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Le.get(e.texture).__webglTexture=t,Le.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Le.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=Le.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,Le.get(e.texture).__webglTexture,Le.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Le.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Le.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?Le.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).floor(),ue.copy(be).multiplyScalar(ge).floor(),de=xe;if(n!==0&&(r=ne),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=Le.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Le.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Le.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function Pt(e){let t=Le.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Ze(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Le.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){Ze(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Ze(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=L===null?null:Le.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Le.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,at.convert(l),at.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=L===null?null:Le.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await $e(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Re.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(Re.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Le.get(e),r=Le.get(t),h=Le.get(n.__renderTarget),g=Le.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Le.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Le.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Le.has(e)){let n=Le.get(e),r=Le.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,re),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){Le.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,z.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return He}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}},Rl={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},zl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Bl=new ro(-1,1,1,-1,0,1),Vl=new class extends Nr{constructor(){super(),this.setAttribute(`position`,new xr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new xr([0,2,0,0,2,0],2))}},Hl=class{constructor(e){this._mesh=new H(Vl,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Bl)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Ul=class extends zl{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ga?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pa.clone(e.uniforms),this.material=new ga({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Hl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Wl=class extends zl{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Gl=class extends zl{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Kl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new Zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ul(Rl),this.copyPass.material.blending=0,this.timer=new uo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Wl!==void 0&&(r instanceof Wl?n=!0:r instanceof Gl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ql=class extends zl{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new In}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Jl={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new In(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Yl=class e extends zl{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new In(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Zt(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Zt(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Zt(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Jl;this.highPassUniforms=pa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ga({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pa.clone(Rl.uniforms),this.blendMaterial=new ga({uniforms:this.copyUniforms,vertexShader:Rl.vertexShader,fragmentShader:Rl.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new In,this._oldClearAlpha=1,this._basic=new di,this._fsQuad=new Hl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new ga({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ga({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Yl.BlurDirectionX=new B(1,0),Yl.BlurDirectionY=new B(0,1);var Xl={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Zl=class extends zl{constructor(){super(),this.isOutputPass=!0,this.uniforms=pa.clone(Xl.uniforms),this.material=new _a({name:Xl.name,uniforms:this.uniforms,vertexShader:Xl.vertexShader,fragmentShader:Xl.fragmentShader}),this._fsQuad=new Hl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Rt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Ql(e,t,n){let r=(e|0)*374761393+(t|0)*668265263+(n|0)*0x7fffffff;return r=(r^r>>>13)*0x4bf19f61,r^=r>>>16,(r>>>0)%1e5/1e5}function $l(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=(i%n+n)%n,d=(u+1)%n,f=(a%n+n)%n,p=(f+1)%n,m=Ql(u,f,r),h=Ql(d,f,r),g=Ql(u,p,r),_=Ql(d,p,r);return m+(h-m)*c+(g+(_-g)*c-(m+(h-m)*c))*l}function eu(e,t,n,r=4,i=4,a=.5){let o=0,s=1,c=0,l=r;for(let r=0;r<i;r++)o+=s*$l(e*l,t*l,l,n+r*131),c+=s,s*=a,l*=2;return o/c}var tu=e=>e<0?0:e>1?1:e,nu=(e,t,n)=>e+(t-e)*n,ru=(e,t,n)=>{let r=tu((n-e)/(t-e));return r*r*(3-2*r)};function iu(t,{srgb:n=!0,anisotropy:r=8,wrap:i=!0}={}){let a=new Yi(t);return a.colorSpace=n?Ie:``,i&&(a.wrapS=a.wrapT=e),a.anisotropy=r,a.needsUpdate=!0,a}function au(e,t,n,r){let i=new Uint8ClampedArray(e*e*4),a=new Float32Array(e*e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let o=t((r+.5)/e,(n+.5)/e,r,n),s=(n*e+r)*4;i[s]=o[0],i[s+1]=o[1],i[s+2]=o[2],i[s+3]=255,a[n*e+r]=o[3]}let o=new Uint8ClampedArray(e*e*4),s=(t,n)=>a[(n+e)%e*e+(t+e)%e];for(let t=0;t<e;t++)for(let r=0;r<e;r++){let i=(s(r+1,t)-s(r-1,t))*n,a=(s(r,t+1)-s(r,t-1))*n,c=-i,l=a,u=1,d=Math.hypot(c,l,u);c/=d,l/=d,u/=d;let f=(t*e+r)*4;o[f]=(c*.5+.5)*255,o[f+1]=(l*.5+.5)*255,o[f+2]=(u*.5+.5)*255,o[f+3]=255}let c=document.createElement(`canvas`);c.width=c.height=e,c.getContext(`2d`).putImageData(new ImageData(i,e,e),0,0);let l=document.createElement(`canvas`);return l.width=l.height=e,l.getContext(`2d`).putImageData(new ImageData(o,e,e),0,0),{map:iu(c,{srgb:!0,anisotropy:r}),normalMap:iu(l,{srgb:!1,anisotropy:r})}}function ou(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function su(e,t,n,r){let i=eu(e,t,11,4,5),a=eu(e,t,23,16,3),o=eu(e,t,41,2,4),s=Math.abs(eu(e,t,77,5,4)-.5),c=ru(.42,.62,eu(e,t,89,3,2)),l=(1-ru(0,.018,s))*c,u=ru(.55,.78,o),d=Ql(n,r,5)>.988?-20:0,f=128+i*28+a*14-u*34+d-l*86,p=(a-.5)*14;return[tu((f+p)/255)*255,tu((f+p*.3)/255)*255,tu((f-p*.4)/255)*255,tu(.45+i*.35+a*.15-l*.4)]}function cu(e,t,n,r){let i=eu(e,t,111,5,5),a=eu(e,t,133,18,3),o=eu(e,t,151,2,3),s=(1-ru(0,.014,Math.abs(eu(e,t,171,6,3)-.5)))*ru(.45,.65,eu(e,t,99,3,2)),c=92+i*34+a*12+(o-.5)*28-s*55;return[c*.96,c*.98,c*1.02,tu(.4+i*.35+a*.12-s*.3)]}function lu(e,t,n,r){let i=e*2,a=t*2,o=i-Math.floor(i),s=a-Math.floor(a),c=Math.floor(i)%2,l=Math.floor(a)%2,u=Math.min(o,1-o),d=Math.min(s,1-s),f=Math.min(u,d),p=1-ru(0,.016,f),m=ru(.016,.03,f)*(1-ru(.03,.05,f)),h=(e,t)=>Math.hypot(o-e,s-t),g=0;for(let[e,t]of[[.08,.08],[.92,.08],[.08,.92],[.92,.92]])g=Math.max(g,1-ru(.012,.022,h(e,t)));let _=eu(e,t,31,6,4),v=eu(e,t,37,22,2),y=ru(.52,.8,eu(e,t,53,5,4))*.5,b=(Ql(c,l,7)-.5)*18,x=152+_*28+v*10+b-p*92-y*34+m*16+g*42,S=eu(e*2,t*18,61,5,2);return S>.62&&(x-=(S-.62)*90),[x,x*1.01,x*1.02,tu(.5+_*.15-p*.55+g*.4+m*.15)]}function uu(e,t,n,r){let i=Math.sin(e*Math.PI*2*14)*.5+.5,a=eu(e,t,201,6,4),o=ru(.55,.85,eu(e*3,t,207,4,3)),s=ru(.5,.85,eu(e,t*.45,211,3,3))*.45,c=150+i*34+a*20-o*32-s*30,l=ru(.6,.78,o+s*.5);return[c+l*30,c*.99-l*18,c*.97-l*32,tu(.2+i*.6+a*.1)]}function du(e,t,n,r){let i=eu(e,t,301,5,5),a=eu(e,t,307,18,3),o=eu(e,t,311,2,3),s=tu(i*.8+a*.25),c=ru(.35,.6,i),l=nu(88,158,s),u=nu(58,92,s)*(.85+o*.3),d=nu(44,54,s),f=c*.35;return[nu(l,70,f),nu(u,72,f),nu(d,76,f),tu(.35+i*.4+a*.2)]}function fu(e,t,n,r){let i=eu(e,t,401,4,5),a=eu(e,t,409,16,3),o=eu(e,t,419,48,2),s=Math.sin((e+t*.4+i*.25)*Math.PI*2*10)*.5+.5,c=+(Ql(n,r,33)>.992),l=+(Ql(n,r,71)>.995),u=126+i*30+a*14+s*8+o*6+c*35-l*30;return[u*1.1,u*.98,u*.82,tu(.35+s*.2+i*.3+a*.1+c*.2)]}function pu(e,t,n,r){let i=eu(e,t,501,4,5),a=eu(e,t,509,12,4),o=Math.sin((t*5+i*2.2)*Math.PI*2)*.5+.5,s=1-ru(0,.05,Math.abs(eu(e,t,521,7,4)-.5)),c=86+i*36+a*22+o*14-s*34;return[c*1.06,c*.97,c*.88,tu(.35+i*.35+a*.2+o*.1-s*.2)]}function mu(e,t,n,r){let i=eu(e*.35,t*5,601,16,3),a=eu(e,t,607,24,3),o=eu(e*.2,t*14,611,8,2),s=ru(.62,.72,eu(e*3,t*.4,617,12,2)),c=146+i*26+a*12+(o-.5)*36+s*22,l=ru(.62,.82,eu(e,t,631,4,3));return c-=l*30,[c*.98,c,c*1.04,tu(.5+i*.14+s*.16)]}function hu(e=128){let t=ou(e,e),n=t.getContext(`2d`),r=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);return r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.22,`rgba(255,255,255,0.82)`),r.addColorStop(.5,`rgba(255,255,255,0.3)`),r.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=r,n.fillRect(0,0,e,e),t}function gu(e){let t=ou(128,128),n=t.getContext(`2d`);n.translate(64,64);let r=e===`metal`?8:e===`sand`?11:9,i=n.createRadialGradient(0,0,0,0,0,r*2.2);e===`metal`?(i.addColorStop(0,`rgba(6,6,8,0.98)`),i.addColorStop(.42,`rgba(10,10,12,0.96)`),i.addColorStop(.62,`rgba(190,180,160,0.85)`),i.addColorStop(1,`rgba(80,75,70,0)`)):e===`sand`?(i.addColorStop(0,`rgba(28,22,15,0.8)`),i.addColorStop(.45,`rgba(60,48,34,0.6)`),i.addColorStop(1,`rgba(80,65,45,0)`)):(i.addColorStop(0,`rgba(12,12,12,0.96)`),i.addColorStop(.44,`rgba(25,24,22,0.92)`),i.addColorStop(.62,`rgba(150,146,136,0.75)`),i.addColorStop(1,`rgba(110,105,96,0)`)),n.fillStyle=i,n.beginPath(),n.arc(0,0,r*2.2,0,Math.PI*2),n.fill();let a=e===`sand`?14:9;n.lineCap=`round`;for(let t=0;t<a;t++){let i=t/a*Math.PI*2+Math.random()*.5,o=r*(e===`metal`?2.5+Math.random()*3.4:1.8+Math.random()*2.4);n.strokeStyle=e===`metal`?`rgba(210,200,180,0.55)`:e===`sand`?`rgba(35,28,20,0.38)`:`rgba(200,195,185,0.55)`,n.lineWidth=e===`sand`?1.6:1.1+Math.random()*1.2,n.beginPath(),n.moveTo(Math.cos(i)*r*.7,Math.sin(i)*r*.7),n.lineTo(Math.cos(i+.08)*o*.6,Math.sin(i+.08)*o*.6),n.lineTo(Math.cos(i-.05)*o,Math.sin(i-.05)*o),n.stroke()}return t}function _u(){let e=ou(256,256),t=e.getContext(`2d`),n=t.createRadialGradient(128,128,4,128,128,128);n.addColorStop(0,`rgba(4,4,4,0.92)`),n.addColorStop(.3,`rgba(8,7,6,0.72)`),n.addColorStop(.62,`rgba(16,13,10,0.34)`),n.addColorStop(1,`rgba(20,16,12,0)`),t.fillStyle=n,t.fillRect(0,0,256,256);for(let e=0;e<26;e++){let e=Math.random()*Math.PI*2,n=40+Math.random()*72,r=128+Math.cos(e)*n*.55,i=128+Math.sin(e)*n*.55,a=t.createRadialGradient(r,i,0,r,i,n*.7);a.addColorStop(0,`rgba(5,4,3,0.28)`),a.addColorStop(1,`rgba(5,4,3,0)`),t.fillStyle=a,t.fillRect(r-n,i-n,n*2,n*2)}return e}function vu(e=`holo`){let t=ou(256,256),n=t.getContext(`2d`);if(n.translate(128,128),n.strokeStyle=`#ff6a45`,n.fillStyle=`#ff8a5c`,n.shadowColor=`#ff5a30`,n.shadowBlur=12,e===`holo`){n.lineWidth=3.2,n.globalAlpha=.95,n.beginPath(),n.arc(0,0,54,0,Math.PI*2),n.stroke();for(let e=0;e<4;e++){let t=e*Math.PI/2+.22,r=t+.55;n.beginPath(),n.arc(0,0,78,t,r),n.stroke();let i=Math.cos(t-.1)*94,a=Math.sin(t-.1)*94;n.beginPath(),n.arc(i,a,4,0,Math.PI*2),n.fill()}n.beginPath(),n.arc(0,0,4.5,0,Math.PI*2),n.fill(),n.lineWidth=4;for(let e=0;e<4;e++){let t=e*Math.PI/2;n.beginPath(),n.moveTo(Math.cos(t)*16,Math.sin(t)*16),n.lineTo(Math.cos(t)*32,Math.sin(t)*32),n.stroke()}}else{n.lineWidth=5,n.beginPath(),n.arc(0,0,10,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(0,0,4.5,0,Math.PI*2),n.fill(),n.lineWidth=3.4;for(let e=0;e<4;e++){let t=e*Math.PI/2;n.beginPath(),n.moveTo(Math.cos(t)*30,Math.sin(t)*30),n.lineTo(Math.cos(t)*46,Math.sin(t)*46),n.stroke()}}return t}function yu(){let e=ou(256,256),t=e.getContext(`2d`);t.clearRect(0,0,256,256);let n=(()=>{let e=1337;return()=>(e=e*1664525+0x3c6ef35f>>>0)/4294967296})();for(let e=0;e<46;e++){let e=256*(.12+n()*.76),r=256*(.35+n()*.6),i=(n()-.5)*120,a=2+n()*4,o=n()>.6?[150+n()*30,128+n()*22,78+n()*25]:[96+n()*30,100+n()*26,56+n()*20];t.fillStyle=`rgba(${o[0]|0},${o[1]|0},${o[2]|0},${.82+n()*.18})`,t.beginPath(),t.moveTo(e-a,252),t.quadraticCurveTo(e+i*.35-a*.3,252-r*.55,e+i,252-r),t.quadraticCurveTo(e+i*.35+a*.5,252-r*.5,e+a,252),t.closePath(),t.fill()}return iu(e,{srgb:!0,anisotropy:4,wrap:!1})}var bu={head:`Rajdhani`,display:`Orbitron`,mono:`Share Tech Mono`};function xu(e,t,n,{bg:r=`#0b1118`,border:i=`#ff9d4d`,noise:a=!0}={}){if(e.fillStyle=r,e.fillRect(0,0,t,n),a){let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(255,255,255,0.07)`),r.addColorStop(.45,`rgba(255,255,255,0)`),r.addColorStop(1,`rgba(0,0,0,0.35)`),e.fillStyle=r,e.fillRect(0,0,t,n);let i=91;for(let r=0;r<600;r++){i=i*1664525+0x3c6ef35f>>>0;let r=i%t,a=(i>>>10)%n;e.fillStyle=`rgba(255,255,255,${(i>>>20)%20/255})`,e.fillRect(r,a,2,1)}}e.strokeStyle=`rgba(255,255,255,0.16)`,e.lineWidth=Math.max(2,t*.004),e.strokeRect(t*.012,n*.03,t*.976,n*.94),e.fillStyle=i,e.fillRect(t*.012,n*.03,t*.015,n*.94),e.fillStyle=`rgba(0,0,0,0.35)`;for(let r=0;r<12;r++)e.fillRect(t*.012,n*(.1+r*.065),t*.015,n*.03)}function Su(e,t,n,{transparent:r=!1}={}){let i=ou(e,t),a=i.getContext(`2d`);return r||a.clearRect(0,0,e,t),n(a,e,t),iu(i,{srgb:!0,anisotropy:8,wrap:!1})}function Cu(e,t,n,r,i,{align:a=`left`,stroke:o=!1}={}){let s=[...t],c=0,l=s.map(t=>{let n=e.measureText(t).width;return c+=n+i,n});c-=i;let u=a===`center`?n-c/2:a===`right`?n-c:n,d=e.textAlign;e.textAlign=`left`;for(let t=0;t<s.length;t++)o?e.strokeText(s[t],u,r):e.fillText(s[t],u,r),u+=l[t]+i;e.textAlign=d}function wu({code:e,cn:t,en:n,sub:r,accent:i=`#ff9d4d`,dark:a=`#0a1017`}){return Su(1024,360,(o,s,c)=>{xu(o,s,c,{bg:a,border:i}),o.fillStyle=i,o.fillRect(s*.045,c*.12,s*.012,c*.42),o.font=`800 ${Math.floor(c*.3)}px ${bu.display}`,o.fillStyle=i,o.textBaseline=`alphabetic`,o.fillText(e,s*.075,c*.42),o.font=`700 ${Math.floor(c*.19)}px ${bu.head}`,o.fillStyle=`#f1f4f7`,Cu(o,n,s*.22,c*.37,5),o.font=`700 ${Math.floor(c*.17)}px "Microsoft YaHei", sans-serif`,o.fillStyle=`#cbd5dd`,Cu(o,t,s*.22,c*.56,4),o.fillStyle=`rgba(255,255,255,0.12)`,o.fillRect(s*.075,c*.66,s*.85,2),o.font=`500 ${Math.floor(c*.095)}px ${bu.mono}`,o.fillStyle=`rgba(230,238,244,0.62)`,Cu(o,r,s*.075,c*.81,2),o.fillStyle=i;for(let e=0;e<9;e++)o.save(),o.translate(s*.72+e*26,c*.78),o.rotate(-.5),o.fillRect(0,0,12,24),o.restore()})}function Tu(e,t,n=`#ffb35c`){return Su(512,256,(r,i,a)=>{r.clearRect(0,0,i,a),r.fillStyle=n,r.fillRect(20,30,10,a-60),r.font=`800 112px ${bu.display}`,r.fillStyle=`#f2f0e9`,r.fillText(e,54,132),r.font=`600 30px ${bu.head}`,r.fillStyle=`rgba(240,236,228,0.72)`,Cu(r,t,58,180,4),r.fillStyle=`rgba(255,255,255,0.16)`,r.fillRect(58,202,330,3)},{transparent:!0})}function Eu(e,t,n){return Su(768,256,(r,i,a)=>{r.clearRect(0,0,i,a),r.fillStyle=n,r.fillRect(0,28,i*.014,a*.56),r.font=`800 86px ${bu.display}`,r.fillStyle=`rgba(9,13,18,0.82)`,r.fillText(e,32,112),r.font=`700 36px ${bu.head}`,r.fillStyle=`rgba(9,13,18,0.66)`,Cu(r,t,34,164,2);for(let e=0;e<6;e++)r.fillStyle=e%2?n:`rgba(9,13,18,0.55)`,r.fillRect(34+e*28,196,17,26)},{transparent:!0})}function Du(e,t=`OBJECTIVE`,n=`#ff9d4d`){return Su(512,512,(r,i,a)=>{r.translate(i/2,a/2),r.clearRect(-i/2,-a/2,i,a),r.strokeStyle=n,r.globalAlpha=.88,r.lineWidth=12,r.setLineDash([84,26]),r.beginPath(),r.arc(0,0,206,0,Math.PI*2),r.stroke(),r.setLineDash([]),r.lineWidth=4,r.beginPath(),r.arc(0,0,166,0,Math.PI*2),r.stroke(),r.rotate(-.12),r.font=`900 230px ${bu.display}`,r.fillStyle=n,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,0,4),r.rotate(.12),r.font=`700 30px ${bu.head}`,r.fillStyle=n,r.textAlign=`center`,Cu(r,t,0,144,8,{align:`center`}),Cu(r,`ZONE`,0,-132,16,{align:`center`})},{transparent:!0})}function Ou(e=`online`){let t=e===`offline`?`#ff5548`:e===`warn`?`#ffb14d`:`#62e3e8`,n=e===`offline`?`SIGNAL LOST`:e===`warn`?`CONTAINMENT BREACH`:`SYSTEM ONLINE`;return Su(512,256,(e,r,i)=>{e.clearRect(0,0,r,i),e.fillStyle=`rgba(2,10,14,0.55)`,e.fillRect(0,0,r,i),e.strokeStyle=t,e.globalAlpha=.85,e.lineWidth=3,e.strokeRect(8,8,r-16,i-16),e.fillStyle=t,e.fillRect(22,24,10,10),e.font=`700 28px ${bu.head}`,e.fillText(n,44,42),e.font=`400 20px ${bu.mono}`,e.globalAlpha=.75;for(let n=0;n<5;n++){let i=84+n*28,a=[180,260,140,300,220][n];e.fillStyle=t,e.fillRect(26,i,a*(.8+Math.random()*.2),8),e.fillStyle=`rgba(255,255,255,0.2)`,e.fillRect(26,i+12,r-80,2)}e.globalAlpha=.55,e.strokeStyle=t,e.beginPath();for(let t=26;t<r-26;t+=12){let n=220-Math.sin(t*.09)*8-Math.random()*8;t===26?e.moveTo(t,n):e.lineTo(t,n)}e.stroke()},{transparent:!0})}function ku(){let e=ou(256,128),t=e.getContext(`2d`);t.fillStyle=`#e8b22b`,t.fillRect(0,0,256,128),t.fillStyle=`#121417`;for(let e=-4;e<12;e++)t.beginPath(),t.moveTo(e*42,128),t.lineTo(e*42+22,128),t.lineTo(e*42+86,0),t.lineTo(e*42+64,0),t.closePath(),t.fill();t.fillStyle=`rgba(20,18,14,0.25)`;for(let e=0;e<80;e++)t.fillRect(Math.random()*256,Math.random()*128,2+Math.random()*8,1+Math.random()*3);return iu(e,{srgb:!0,anisotropy:8})}function Au(){return null}function ju(e){let t=Math.min(8,e.capabilities.getMaxAnisotropy()),n={};n.concrete=au(512,su,3.6,t),n.concreteDark=au(512,cu,3.4,t),n.panel=au(512,lu,4.2,t),n.corrugated=au(512,uu,5,t),n.rust=au(384,du,3,t),n.sand=au(512,fu,3,t),n.rock=au(512,pu,4,t),n.brushed=au(384,mu,2.2,t),n.glow=iu(hu(128),{srgb:!0,anisotropy:4,wrap:!1}),n.smoke=iu(hu(128),{srgb:!0,anisotropy:4,wrap:!1});let r=e=>iu(gu(e),{srgb:!0,anisotropy:4,wrap:!1});n.decalMetal=r(`metal`),n.decalConcrete=r(`concrete`),n.decalSand=r(`sand`),n.scorch=iu(_u(),{srgb:!0,anisotropy:4,wrap:!1}),n.reticleHolo=iu(vu(`holo`),{srgb:!0,anisotropy:4,wrap:!1}),n.reticlePistol=iu(vu(`pistol`),{srgb:!0,anisotropy:4,wrap:!1}),n.grass=yu();let i={};return i.zoneA=wu({code:`A`,cn:`通讯枢纽`,en:`COMMS ARRAY`,sub:`SIGNAL RELAY // SECTOR WEST`,accent:`#5fe0e6`}),i.zoneB=wu({code:`B`,cn:`精炼厂`,en:`REFINERY`,sub:`HELIOS FUEL PROCESSING // SECTOR EAST`,accent:`#ffb054`}),i.zoneC=wu({code:`C`,cn:`指挥中枢`,en:`COMMAND CITADEL`,sub:`IRON VEIL C2 NODE // SECTOR NORTH`,accent:`#ff4d42`,dark:`#130b0c`}),i.logistics=wu({code:`04`,cn:`物流仓储`,en:`LOGISTICS BAY`,sub:`CARGO HANDLING // AUTHORIZED ONLY`,accent:`#ffc56b`}),i.landing=wu({code:`01`,cn:`登陆区`,en:`LANDING ZONE`,sub:`K-7 OUTPOST // HELIOS RIFT`,accent:`#ff9d4d`}),i.gate=Su(1536,384,(e,t,n)=>{xu(e,t,n,{bg:`#090f16`,border:`#ff9d4d`}),e.fillStyle=`#ff9d4d`,e.fillRect(t*.035,n*.17,16,n*.6),e.font=`900 152px ${bu.display}`,e.fillStyle=`#f3f5f7`,Cu(e,`HELIOS RIFT`,94,n*.53,10),e.font=`700 46px ${bu.head}`,e.fillStyle=`#ffb168`,Cu(e,`K-7 OUTPOST  //  赫利俄斯裂谷前哨站`,98,n*.77,4),e.fillStyle=`rgba(255,255,255,0.2)`,e.fillRect(t*.66,n*.2,2,n*.46),e.font=`500 34px ${bu.mono}`,e.fillStyle=`rgba(230,235,240,0.6)`,e.fillText(`SECTOR 07`,t*.69,n*.34),e.fillText(`18:42 SOL-7`,t*.69,n*.47),e.fillText(`CLEARANCE OMEGA`,t*.69,n*.6),e.fillStyle=`#ff9d4d`;for(let r=0;r<4;r++)e.fillRect(t*.835+r*32,n*.68,20,20)}),i.containers=[Eu(`HELIOS`,`ORBITAL FREIGHT // K-7`,`#ff9d4d`),Eu(`K-7 CARGO`,`PRIORITY 02 // RIFLE`,`#62e3e8`),Eu(`NORTHSTAR`,`HEAVY INDUSTRIES`,`#c5d1d8`),Eu(`VEKTOR`,`FUEL CELLS // HAZMAT`,`#ffb054`),Eu(`AXIOM`,`LOGISTICS DIVISION`,`#6fd4b8`),Eu(`DANGER`,`FLAMMABLE // NO OPEN FLAME`,`#ff5a45`)],i.tanks=[Tu(`H-01`,`HYDRO-CELL STORAGE`,`#ffb054`),Tu(`H-02`,`HYDRO-CELL STORAGE`,`#ffb054`),Tu(`H-03`,`COOLANT RESERVE`,`#62e3e8`),Tu(`V-09`,`VOLATILE // CLASS A`,`#ff6a4a`)],i.warning=[Su(512,160,(e,t,n)=>{e.fillStyle=`#e8b22b`,e.fillRect(0,0,t,n),e.fillStyle=`#111`,e.fillRect(8,8,t-16,n-16),e.fillStyle=`#e8b22b`,e.font=`800 66px ${bu.display}`,e.textAlign=`center`,e.fillText(`DANGER`,t/2,84),e.font=`700 28px ${bu.head}`,e.fillStyle=`#f2e8c8`,Cu(e,`HIGH VOLTAGE // 高压危险`,t/2,124,3,{align:`center`})}),Su(512,160,(e,t,n)=>{xu(e,t,n,{bg:`#e8b22b`,border:`#111`}),e.fillStyle=`#111`,e.font=`800 64px ${bu.display}`,e.textAlign=`center`,e.fillText(`RESTRICTED`,t/2,82),e.font=`700 30px ${bu.head}`,e.textAlign=`center`,Cu(e,`AUTHORIZED PERSONNEL ONLY`,t/2,124,3,{align:`center`})})],n.signs=i,n.groundA=Du(`A`,`COMMS ARRAY`,`#62e3e8`),n.groundB=Du(`B`,`REFINERY`,`#ffb054`),n.groundC=Du(`C`,`COMMAND`,`#ff5147`),n.groundLZ=Du(`LZ`,`LANDING ZONE`,`#ff9d4d`),n.holoOnline=Ou(`online`),n.holoWarning=Ou(`warn`),n.holoOffline=Ou(`offline`),n.hazard=ku(),n.noiseStrip=Au(),n}var Mu=new V(0,1,0),Nu=new V(-.72,.17,-.22).normalize();function Pu(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Fu(e,t,n){let r=e.attributes.uv;for(let e=0;e<r.count;e++)r.setXY(e,r.getX(e)*t,r.getY(e)*n);return r.needsUpdate=!0,e}function Iu(e,t,n,r){let i=new U(e,t,n),a=i.attributes.uv,o=[[n,t],[n,t],[e,n],[e,n],[e,t],[e,t]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t;a.setXY(n,a.getX(n)*o[e][0]/r,a.getY(n)*o[e][1]/r)}return a.needsUpdate=!0,i}function Lu(e,t,n,r){let i=document.createElement(`canvas`);i.width=256,i.height=640;let a=i.getContext(`2d`),o=a.createLinearGradient(0,0,256,0);o.addColorStop(0,n),o.addColorStop(.5,`#1d1316`),o.addColorStop(1,n),a.fillStyle=o,a.fillRect(0,0,256,640);for(let e=0;e<6;e++){let t=20+e*42,n=a.createLinearGradient(t,0,t+34,0);n.addColorStop(0,`rgba(0,0,0,0.28)`),n.addColorStop(.5,`rgba(255,255,255,0.07)`),n.addColorStop(1,`rgba(0,0,0,0.25)`),a.fillStyle=n,a.fillRect(t,0,34,640)}a.strokeStyle=r,a.lineWidth=6,a.strokeRect(16,16,224,608),a.fillStyle=r,a.fillRect(36,48,184,8),a.fillRect(36,584,184,8),a.save(),a.translate(128,190),a.rotate(Math.PI/4),a.strokeStyle=r,a.lineWidth=7,a.strokeRect(-58,-58,116,116),a.lineWidth=3,a.strokeRect(-40,-40,80,80),a.restore(),a.fillStyle=r,a.font=`900 78px Orbitron, sans-serif`,a.textAlign=`center`,a.fillText(`Λ`,128,214),a.save(),a.translate(128,360),a.rotate(Math.PI/2),a.font=`900 68px Orbitron, sans-serif`,a.fillStyle=`#f2e9df`,a.textAlign=`center`,a.fillText(e,0,22),a.restore(),a.font=`700 22px Rajdhani, sans-serif`,a.fillStyle=r,a.textAlign=`center`,a.fillText(t,128,560),a.fillStyle=`rgba(0,0,0,0)`,a.globalCompositeOperation=`destination-out`;for(let e=0;e<8;e++)a.beginPath(),a.arc(e*36,642,14+e%3*6,0,Math.PI*2),a.fill();a.globalCompositeOperation=`source-over`;let s=new Yi(i);return s.colorSpace=Ie,s.anisotropy=8,s}var Ru=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 mv = viewMatrix * vec4(cameraPosition + position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_Position.z = gl_Position.w;
}`,zu=`
precision highp float;
uniform vec3 uSunDir;
uniform float uTime;
varying vec3 vDir;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm2(vec2 p) {
  float s = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { s += a * noise2(p); p = m * p; a *= 0.5; }
  return s;
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  float sd = max(dot(d, normalize(uSunDir)), 0.0);

  vec3 zenith = vec3(0.010, 0.028, 0.095);
  vec3 mid = vec3(0.095, 0.085, 0.21);
  vec3 horizon = vec3(0.96, 0.30, 0.115);
  float t = max(h, 0.0);
  vec3 col = mix(horizon, mid, smoothstep(0.0, 0.2, t));
  col = mix(col, zenith, smoothstep(0.12, 0.72, t));

  // warm bloom around the low sun and cool scattering opposite
  col += vec3(1.0, 0.40, 0.14) * pow(sd, 5.0) * 0.40;
  col += vec3(1.0, 0.58, 0.28) * pow(sd, 40.0) * 0.85;
  col += vec3(0.92, 0.35, 0.13) * pow(max(0.0, 1.0 - abs(h) * 4.2), 3.0) * (1.0 - sd) * 0.35;

  // cloud deck
  vec2 cuv = d.xz / (abs(h) + 0.16);
  float c1 = fbm2(cuv * 0.9 + vec2(uTime * 0.006, 3.0));
  float c2 = fbm2(cuv * 2.2 - vec2(uTime * 0.009, 1.5));
  float cloud = smoothstep(0.50, 0.76, c1 + c2 * 0.25) * smoothstep(-0.01, 0.10, h) * (1.0 - smoothstep(0.45, 0.8, h));
  float lit = smoothstep(0.25, 0.95, sd * 0.85 + smoothstep(0.45, 0.8, c2) * 0.55);
  vec3 cloudCol = mix(vec3(0.035, 0.038, 0.085), vec3(0.95, 0.34, 0.13), lit);
  cloudCol = mix(cloudCol, vec3(0.85, 0.62, 0.42), pow(sd, 8.0) * 0.5);
  col = mix(col, cloudCol, cloud * 0.86);

  // sun disc
  float disc = smoothstep(0.99935, 0.99972, sd);
  col += vec3(11.0, 7.0, 3.6) * disc;

  // stars high up
  vec2 sp = floor(d.xz / max(d.y, 0.25) * 170.0);
  float star = step(0.9975, hash21(sp)) * smoothstep(0.25, 0.55, h) * (1.0 - cloud);
  col += vec3(0.55, 0.65, 1.0) * star * 0.7;

  if (h < 0.0) {
    col = mix(col, vec3(0.075, 0.062, 0.075), smoothstep(0.0, -0.22, h));
  }
  col += (hash21(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.004;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;function Bu(e,t){let n=ju(t),r=[],i=[],a={spins:[],pulses:[],flames:[],holos:[],updaters:[]};e.updateMatrixWorld(!0);let o={uSunDir:{value:Nu.clone()},uTime:{value:0}},s=new ga({uniforms:o,vertexShader:Ru,fragmentShader:zu,side:1,depthTest:!1,depthWrite:!1,fog:!1}),c=new oa(1,48,24),l=new H(c,s);l.frustumCulled=!1,l.renderOrder=-1e3,e.add(l);try{let n=new Jo(t),r=new zn,i=new H(c,s);i.frustumCulled=!1,r.add(i),e.environment=n.fromScene(r,.015,.1,100).texture,e.environmentIntensity=.5,n.dispose()}catch(e){console.warn(`PMREM environment unavailable`,e)}e.fog=new Rn(7031370,.0054);let u=new Ha(9414368,4995630,.55);e.add(u);let d=new ao(0xffb07a,3.1);d.position.copy(Nu).multiplyScalar(170),d.castShadow=!0,d.shadow.mapSize.set(4096,4096),d.shadow.camera.left=-98,d.shadow.camera.right=98,d.shadow.camera.top=98,d.shadow.camera.bottom=-98,d.shadow.camera.near=20,d.shadow.camera.far=360,d.shadow.bias=-25e-5,d.shadow.normalBias=.045,e.add(d),e.add(d.target);let f=new ao(6192639,.42);f.position.set(70,45,60),e.add(f);let p={},m=(e,t,n=4)=>{let r=new va(t);return r.userData.tile=n,p[e]=r,r},h=m(`concrete`,{map:n.concrete.map,normalMap:n.concrete.normalMap,normalScale:new B(1.35,1.35),color:0xd9d2c4,roughness:.93,metalness:.02,envMapIntensity:.35},4.5),g=m(`concreteDark`,{map:n.concreteDark.map,normalMap:n.concreteDark.normalMap,normalScale:new B(1.35,1.35),color:0xa3adb8,roughness:.9,metalness:.05,envMapIntensity:.45},4),_=m(`panel`,{map:n.panel.map,normalMap:n.panel.normalMap,normalScale:new B(1.5,1.5),color:0xaab4bd,roughness:.5,metalness:.72,envMapIntensity:.9},3),v=m(`darkMetal`,{map:n.brushed.map,normalMap:n.brushed.normalMap,normalScale:new B(1,1),color:4410711,roughness:.46,metalness:.85,envMapIntensity:.85},2.5),y=m(`brushed`,{map:n.brushed.map,normalMap:n.brushed.normalMap,normalScale:new B(1,1),color:0xc3ccd5,roughness:.33,metalness:.92,envMapIntensity:1.1},3),b=m(`cream`,{map:n.brushed.map,normalMap:n.brushed.normalMap,normalScale:new B(.8,.8),color:0xd8cfbb,roughness:.5,metalness:.45,envMapIntensity:.75},3.5),x=m(`rust`,{map:n.rust.map,normalMap:n.rust.normalMap,normalScale:new B(1.3,1.3),color:0xcbb8a8,roughness:.86,metalness:.35,envMapIntensity:.4},3),S=m(`rock`,{map:n.rock.map,normalMap:n.rock.normalMap,normalScale:new B(1.5,1.5),color:0xd6ccbe,roughness:.97,metalness:.02,envMapIntensity:.3},6),C=m(`sand`,{map:n.sand.map,normalMap:n.sand.normalMap,normalScale:new B(1.5,1.5),color:0xe2caa4,roughness:1,metalness:0,envMapIntensity:.25},7),w=m(`asphalt`,{map:n.concreteDark.map,normalMap:n.concreteDark.normalMap,normalScale:new B(1.1,1.1),color:6054765,roughness:.88,metalness:.08,envMapIntensity:.4},4),T=m(`roadLine`,{color:0xd8cbac,roughness:.8,metalness:.05,emissive:3813664,emissiveIntensity:.25},2),E=m(`hazard`,{map:n.hazard,roughness:.68,metalness:.15},2),D=m(`dishMat`,{map:n.panel.map,normalMap:n.panel.normalMap,normalScale:new B(1,1),color:0x98a2aa,roughness:.36,metalness:.88,envMapIntensity:1,side:2},3),ee=m(`mountain`,{map:n.rock.map,normalMap:n.rock.normalMap,normalScale:new B(1.2,1.2),color:7432822,roughness:.98,metalness:0,envMapIntensity:.15},20),O=m(`black`,{color:1119514,roughness:.8,metalness:.3},2),k=[m(`crateWarm`,{map:n.panel.map,normalMap:n.panel.normalMap,color:0xb4a083,roughness:.66,metalness:.35,envMapIntensity:.6},2),m(`crateCool`,{map:n.panel.map,normalMap:n.panel.normalMap,color:8096663,roughness:.58,metalness:.5,envMapIntensity:.7},2),m(`crateRust`,{map:n.rust.map,normalMap:n.rust.normalMap,color:0xc9ae90,roughness:.8,metalness:.3,envMapIntensity:.4},2)],A={orange:m(`corrOrange`,{map:n.corrugated.map,normalMap:n.corrugated.normalMap,color:0xd8783a,roughness:.6,metalness:.45,envMapIntensity:.7},3),teal:m(`corrTeal`,{map:n.corrugated.map,normalMap:n.corrugated.normalMap,color:4165778,roughness:.58,metalness:.45,envMapIntensity:.7},3),blue:m(`corrBlue`,{map:n.corrugated.map,normalMap:n.corrugated.normalMap,color:5138067,roughness:.58,metalness:.45,envMapIntensity:.7},3),gray:m(`corrGray`,{map:n.corrugated.map,normalMap:n.corrugated.normalMap,color:0xb2bcc4,roughness:.52,metalness:.55,envMapIntensity:.8},3),dark:m(`corrDark`,{map:n.corrugated.map,normalMap:n.corrugated.normalMap,color:6253171,roughness:.55,metalness:.55,envMapIntensity:.75},3),rust:m(`corrRust`,{map:n.corrugated.map,normalMap:n.corrugated.normalMap,color:0xb18463,roughness:.72,metalness:.4,envMapIntensity:.5},3)},j=(e,t=2.6)=>new va({color:329480,emissive:e,emissiveIntensity:t,roughness:.4,metalness:.2}),M={cyan:j(5234918,2.6),cyanSoft:j(5234918,1.35),amber:j(0xff9a3c,2.7),warm:j(0xffb468,3),red:j(0xff3326,2.8),redDim:j(0xff3326,1.3),white:j(0xfff0d8,1.8)},N=new di({color:new In(2.6,1,.25),transparent:!0,opacity:.85,blending:2,depthWrite:!1,side:2,fog:!1}),te=new di({color:new In(4.5,2.4,1),transparent:!0,opacity:.9,blending:2,depthWrite:!1,side:2,fog:!1});function P(t,n,i,a,o,s,c,l={}){let u=new H(Iu(t,n,i,l.tile??a.userData.tile??4),a);return u.position.set(o,s,c),u.rotation.set(l.rx||0,l.ry||0,l.rz||0),u.castShadow=l.cast!==!1,u.receiveShadow=l.receive!==!1,e.add(u),l.hit!==!1&&r.push(u),u}function F(t,n,i,a,o,s,c={}){let l=new ia(t,n);c.tile&&Fu(l,t/c.tile,n/c.tile);let u=new H(l,i);return u.position.set(a,o,s),u.rotation.set(c.rx||0,c.ry||0,c.rz||0),u.castShadow=!!c.cast,u.receiveShadow=!!c.receive,e.add(u),c.hit&&r.push(u),u}function I(t,n,i,a,o,s,c,l={}){let u=new ea(t,n,i,l.seg??20,1,!!l.open);if(l.uv)Fu(u,l.uv[0],l.uv[1]);else{let e=l.tile??a.userData.tile??4;Fu(u,Math.max(1,Math.PI*(t+n)/e),i/e)}let d=new H(u,a);return d.position.set(o,s,c),l.rx&&(d.rotation.x=l.rx),l.ry&&(d.rotation.y=l.ry),l.rz&&(d.rotation.z=l.rz),d.castShadow=l.cast!==!1,d.receiveShadow=l.receive!==!1,e.add(d),l.hit!==!1&&r.push(d),d}function ne(e,t,n,i,a,{seg:o=6,hit:s=!1,cast:c=!0}={}){let l=new V().subVectors(n,t),u=l.length(),d=new ea(i,i,u,o);Fu(d,Math.max(1,2*Math.PI*i/2.5),u/2.5);let f=new H(d,a);return f.position.copy(t).addScaledVector(l,.5),f.quaternion.setFromUnitVectors(Mu,l.clone().normalize()),f.castShadow=c,f.receiveShadow=!0,e.add(f),s&&r.push(f),f}function re(t,n,r,i,a={}){return ne(e,t,n,r,i,{hit:!0,...a})}function ie(t,{hit:n=!0,cast:i=!0}={}){t.traverse(e=>{e.isMesh&&(n&&r.push(e),i&&(e.castShadow=!0,e.receiveShadow=!0))}),e.add(t)}function ae(e,t,n,r,a,o=0){i.push({type:`box`,minX:e-n/2,maxX:e+n/2,minZ:t-r/2,maxZ:t+r/2,minY:o,maxY:a})}function oe(e,t,n,r,a=0){i.push({type:`cyl`,x:e,z:t,r:n,minY:a,maxY:r})}function L(e,t=.32){return new va({map:e,roughness:.62,metalness:.08,emissive:0xffffff,emissiveMap:e,emissiveIntensity:t})}function se(e,t=0xffffff,n=.9){let r=new di({map:e,transparent:!0,opacity:n,blending:2,depthWrite:!1,side:2,toneMapped:!0,fog:!1});r.color.setRGB(t*1.35,t*1.35,t*1.35);let i={mat:r,base:n,speed:2.2+Math.random()*2,phase:Math.random()*6};return a.holos.push(i),r}function ce(t,r,i,a,o,s=.6){let c=new Wr({map:n.glow,color:new In(t),transparent:!0,opacity:s,blending:2,depthWrite:!1,fog:!1,toneMapped:!0});c.color.multiplyScalar(2.2);let l=new ii(c);return l.position.set(i,a,o),l.scale.set(r,r,1),e.add(l),l}function le(t,r,i,a,o=.16){let s=new di({map:n.glow,color:a,transparent:!0,opacity:o,blending:2,depthWrite:!1,fog:!0}),c=new H(new ia(i*2,i*2),s);return c.rotation.x=-Math.PI/2,c.position.set(t,.055,r),c.renderOrder=2,e.add(c),c}function ue(e,t){let n=Math.hypot(e,t),r=kt.smoothstep(n,84,150);if(r<=0)return 0;let i=de(e*.011+2.3,t*.011+1.7,83,4,4),a=de(e*.032+.4,t*.032+.4,43,5,3);return r*(10+i*26+(a-.5)*7)}function de(e,t,n,r,i){let a=0,o=1,s=0,c=r;for(let r=0;r<i;r++)a+=o*pe(e*c,t*c,c,n+r*131),s+=o,o*=.5,c*=2;return a/s}function fe(e,t,n){let r=(e|0)*374761393+(t|0)*668265263+n*0x7fffffff;return r=(r^r>>>13)*0x4bf19f61,r^=r>>>16,(r>>>0)%1e5/1e5}function pe(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=(i%n+n)%n,d=(u+1)%n,f=(a%n+n)%n,p=(f+1)%n,m=fe(u,f,r),h=fe(d,f,r),g=fe(u,p,r),_=fe(d,p,r),v=m+(h-m)*c;return v+(g+(_-g)*c-v)*l}let me=new ia(640,640,128,128);me.rotateX(-Math.PI/2);{let e=me.attributes.position;for(let t=0;t<e.count;t++)e.setY(t,ue(e.getX(t),e.getZ(t)));e.needsUpdate=!0,me.computeVertexNormals(),Fu(me,640/7,640/7)}let he=new H(me,C);he.receiveShadow=!0,e.add(he),r.push(he);{let t=Pu(2024);for(let n=0;n<26;n++){let r=n/26*Math.PI*2+(t()-.5)*.16,i=205+t()*95,a=38+t()*45,o=42+t()*80,s=new ta(a,o,7+Math.floor(t()*3),3),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=c.getY(e),r=1+(fe(e,n,5)-.5)*.35*(t<o*.3?1:.4);c.setX(e,c.getX(e)*r),c.setZ(e,c.getZ(e)*r),t>o*.3&&c.setY(e,t+(fe(e,n,9)-.5)*o*.08)}s.computeVertexNormals();let l=new H(s,ee),u=ue(Math.cos(r)*120,Math.sin(r)*120);l.position.set(Math.cos(r)*i,u+o/2-12,Math.sin(r)*i),l.rotation.y=t()*Math.PI,l.scale.set(.8+t()*.7,.85+t()*.45,.8+t()*.7),l.receiveShadow=!1,l.castShadow=!1,e.add(l)}}function ge(t,n,i,a){let o=new ia(t,n);Fu(o,t/5,n/5);let s=new H(o,w);return s.rotation.x=-Math.PI/2,s.position.set(i,.032,a),s.receiveShadow=!0,e.add(s),r.push(s),s}ge(8.5,40,0,42),ge(8.5,40,0,-42),ge(8,48,46,0),ge(8,48,-46,0),ge(6,14,-60,-10),ge(6,10,56,-7),ge(8,26,0,-33);{let e=T;for(let t of[30,38,46,54,-30,-38,-46,-54,-62])P(.16,.012,3,e,0,.048,t,{hit:!1,cast:!1,receive:!1});for(let t of[-30,-38,-46,-54,-62,30,38,46,54,62])P(3,.012,.16,e,t,.048,0,{hit:!1,cast:!1,receive:!1});for(let t=0;t<6;t++)P(.55,.012,2.8,e,-2.6+t*1.04,.05,23.5,{hit:!1,cast:!1,receive:!1})}{let t=new $i(23,64);t.rotateX(-Math.PI/2),Fu(t,10,10);let n=new H(t,g);n.position.y=.026,n.receiveShadow=!0,e.add(n),r.push(n);let i=new H(new aa(21.2,21.55,96),new di({color:new In(.55,.28,.1),transparent:!0,opacity:.55,blending:2,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.05,e.add(i);let a=new H(new aa(20.4,20.55,96),new di({color:new In(.08,.3,.32),transparent:!0,opacity:.5,blending:2,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.052,e.add(a)}Pu(7719);function _e(e,t,r=`x`,i=!0){let a=r===`x`;P(a?4.2:.98,.28,a?.98:4.2,g,e,.14,t,{tile:2.5}),P(a?4:.64,.86,a?.64:4,h,e,.7,t,{tile:2.2}),P(a?4:.52,.17,a?.52:4,g,e,1.2,t,{tile:2}),ae(e,t,a?4:.8,a?.8:4,1.3);let o=L(n.hazard,.06);o.color.setHex(0x9a9a9a),a?(F(1.6,.32,o,e,.78,t+.335,{hit:!1}),F(1.6,.32,o,e,.78,t-.335,{hit:!1,ry:Math.PI})):(F(1.6,.32,o,e+.335,.78,t,{hit:!1,ry:Math.PI/2}),F(1.6,.32,o,e-.335,.78,t,{hit:!1,ry:-Math.PI/2})),i&&P(.2,.08,.2,M.amber,e,1.32,t,{hit:!1,cast:!1})}function ve(e,t,n=1.8,r=0,i=0,a=0){P(n,n,n,k[i%k.length],e,r+n/2,t,{tile:2,ry:a}),P(n+.03,.1,n+.03,v,e,r+n*.76,t,{tile:1.5,hit:!0,ry:a}),P(n*.92,.12,.12,v,e,r+n*.5,t+n/2+.01,{hit:!0,ry:a}),ae(e,t,n,n,r+n,r)}function ye(e,t,n,r,i,a=0,o=1){let s=2.8,c=2.6,l=n===`x`,u=l?11:s,d=l?s:11,f=a+c/2;P(u,c,d,r,e,f,t,{tile:3});let p=.16;for(let n of[-1,1])for(let r of[-1,1])P(p,2.66,p,v,e+n*(u/2-.07),f,t+r*(d/2-.07),{tile:1.5});let m=v;if(l){for(let n of[-1,1])for(let r of[a+.08,a+c-.08])P(11.04,.15,.16,m,e,r,t+n*(d/2-.04),{tile:1.5});for(let n of[-1,1])for(let r of[a+.08,a+c-.08])P(.16,.15,2.84,m,e+n*(u/2-.04),r,t,{tile:1.5})}else{for(let n of[-1,1])for(let r of[a+.08,a+c-.08])P(.16,.15,11.04,m,e+n*(u/2-.04),r,t,{tile:1.5});for(let n of[-1,1])for(let r of[a+.08,a+c-.08])P(2.84,.15,.16,m,e,r,t+n*(d/2-.04),{tile:1.5})}if(i){let n=L(i,.28),r=a+1.38;l?F(6.2,2.07,n,e,r,t+o*(d/2+.035),{ry:o>0?0:Math.PI,hit:!1}):F(6.2,2.07,n,e+o*(u/2+.035),r,t,{ry:o>0?Math.PI/2:-Math.PI/2,hit:!1})}ae(e,t,u,d,a+c,a)}function be(t,n,i,a=1,o=!0){let s=new ra(i,2),c=s.attributes.position,l=Pu(a*7919+13),u=.8+l()*.5,d=.62+l()*.35,f=.8+l()*.5;for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getY(e),r=c.getZ(e),i=1+Math.sin(t*1.7+a)*Math.cos(r*1.3+a*2.1)*.14+(fe(e,a,3)-.5)*.07;c.setXYZ(e,t*i,n*i,r*i)}s.computeVertexNormals();let p=new H(s,S);return p.scale.set(u,d,f),p.position.set(t,i*d*.28,n),p.rotation.set(l()*.3,l()*Math.PI*2,l()*.2),p.castShadow=!0,p.receiveShadow=!0,e.add(p),r.push(p),o&&oe(t,n,i*.68*Math.min(u,f),i*d),p}function xe(t,n,i,a,o,s,c=`front`){I(i,i,a,b,t,o+a/2,n,{seg:28,tile:4});let l=I(i+.45,i+.6,.5,g,t,o+.25,n,{seg:28,tile:3});l.castShadow=!0;for(let s of[a*.28,a*.72]){let a=new H(new sa(i+.06,.11,8,40),v);a.rotation.x=Math.PI/2,a.position.set(t,o+s,n),a.castShadow=!0,e.add(a),r.push(a)}let u=I(i+.03,i+.03,.55,E,t,o+1.15,n,{seg:28,uv:[9,1],hit:!1});u.castShadow=!1;let d=new H(new oa(i,28,12,0,Math.PI*2,0,Math.PI/2),b);d.scale.y=.42,d.position.set(t,o+a,n),d.castShadow=!0,d.receiveShadow=!0,e.add(d),r.push(d);let f=new H(new sa(i+.02,.12,8,40),v);f.rotation.x=Math.PI/2,f.position.set(t,o+a,n),e.add(f),r.push(f);let p=L(s,.25);c===`front`?F(3.8,1.9,p,t,o+a*.55,n+i+.05,{hit:!1}):c===`west`?F(3.8,1.9,p,t-i-.05,o+a*.55,n,{ry:-Math.PI/2,hit:!1}):F(3.8,1.9,p,t+i+.05,o+a*.55,n,{ry:Math.PI/2,hit:!1}),oe(t,n,i+.2,o+a)}function Se(e,t,n,r){I(.1,.14,6.6,v,e,3.3,t,{seg:8}),ae(e,t,.35,.35,6.6),P(n===0?.09:1.5,.09,r===0?.09:1.5,v,e+n*.75,6.5,t+r*.75,{hit:!0});let i=e+n*1.4,a=t+r*1.4;P(.55,.1,.3,M.warm,i,6.4,a,{hit:!1,cast:!1,ry:n===0?Math.PI/2:0}),ce(0xffb36a,2.6,i,6.3,a,.5),le(i,a,4.6,0xffa45c,.17)}function Ce(e,t){I(.16,.24,9.5,v,e,4.75,t,{seg:8}),P(1.8,.2,.5,v,e,9.6,t,{hit:!0});for(let n of[-.55,.55])P(.55,.36,.16,M.white,e+n,9.4,t,{hit:!1,cast:!1}),ce(0xffe2b8,2.4,e+n,9.35,t,.55);ae(e,t,.45,.45,9.6),le(e,t,6.2,0xffd0a0,.13)}function we(e,t,n,r,i,a,o=0){let s=F(r,i,new va({map:a,roughness:.9,metalness:0,side:2,emissive:0xffffff,emissiveMap:a,emissiveIntensity:.12}),e,t,n,{ry:o,hit:!1});return s.renderOrder=1,s}function Te(t,n,r,i=1,o=120,s=40){let c=new kn;c.position.set(t,n,r);let l=new ta(.95*i,3.8*i,10,1,!0);l.translate(0,1.9*i,0);let u=new H(l,N);c.add(u);let d=new ta(.45*i,2.1*i,8,1,!0);d.translate(0,1.05*i,0);let f=new H(d,te);c.add(f),e.add(c),ce(0xff8a3c,5.2*i,t,n+1.6*i,r,.6);let p=new no(0xff8238,o,s,2);return p.position.set(t,n+1.8*i,r),e.add(p),a.flames.push({obj:c,base:1,sx:1,sz:1,speed:7+Math.random()*4,phase:Math.random()*9,light:p,intensity:o}),c}let Ee=[];function De(t,r,i,o,s,c,l,u){let d=Ee.length*2.1;P(2.1,.2,1.1,g,r,.1,i,{tile:1.5}),P(1.85,1,.85,v,r,.62,i,{tile:1.5}),ae(r,i,2,.95,2.6),P(1.72,1.05,.3,v,r,1.46,i+.28,{tile:1.5}),P(1.85,.09,.56,v,r,.985,i+.48,{tile:1.2,hit:!0}),P(1.2,.05,.32,O,r,1.04,i+.5,{tile:1,hit:!1});let f=j(u,2.4);P(.07,.75,.07,f,r-.9,.65,i+.4,{hit:!1,cast:!1}),P(.07,.75,.07,f,r+.9,.65,i+.4,{hit:!1,cast:!1});let p=new di({map:n.holoOnline,transparent:!0,opacity:.95,blending:2,depthWrite:!1,side:2,toneMapped:!0,fog:!1});p.color.setRGB(1.4,1.4,1.4);let m=F(1.42,.78,p,r,1.52,i+.435,{hit:!1});m.renderOrder=3;let h=new di({map:n.holoOnline,transparent:!0,opacity:.8,blending:2,depthWrite:!1,side:2,toneMapped:!0,fog:!1});h.color.setRGB(1.35,1.35,1.35);let _=F(2.25,1.12,h,r,2.85,i+.18,{hit:!1});_.renderOrder=4,a.holos.push({mat:h,base:.8,speed:2.9+d*.2,phase:d}),I(.035,.05,1.7,v,r-.8,1.72,i-.2,{seg:6}),P(.16,.12,.16,M.red,r-.8,2.62,i-.2,{hit:!1,cast:!1}),ce(u,2.6,r,2.7,i+.3,.35);let y=new no(u,34,10,2);y.position.set(r,2.3,i+1.4),e.add(y);let b={online:6480872,warn:0xffb14d,offline:0xff5548},x={id:t,title:o,titleEn:s,holdTime:c,position:new V(r,1.5,i),radius:3.5,active:!1,completed:!1,progress:0,mode:l,screenMat:p,holoMat:h,accentMat:f,light:y,phase:d,baseLight:34,setMode(e){let t=e===`offline`?n.holoOffline:e===`warn`?n.holoWarning:n.holoOnline;p.map=t,h.map=t,p.needsUpdate=!0,h.needsUpdate=!0;let r=b[e]||6480872;f.emissive.setHex(r),y.color.setHex(r),x.mode=e},setActive(e){x.active=e,e&&x.mode===`offline`&&x.setMode(`online`),!e&&!x.completed&&x.setMode(`offline`)},setCompleted(e){x.completed=e,e&&(x.setMode(`online`),x.active=!0)}};return x.setMode(l),Ee.push(x),x}let Oe=De(`hackA`,-51.5,-14.2,`破解通讯终端`,`SLICE COMMS UPLINK`,1.8,`online`,6283494);Oe.active=!0;let ke=De(`hackB`,50.5,-7.5,`接管精炼控制`,`SEIZE REFINERY CONTROL`,1.8,`online`,0xffb054);ke.active=!0;let Ae=De(`coreC`,4.5,-52,`接入指挥核心`,`UPLINK CITADEL CORE`,2.2,`offline`,0xff5548);Ae.active=!1;{P(8.8,.35,8.8,g,0,.175,0,{tile:3}),P(7.2,1.1,7.2,h,0,.9,0,{tile:3}),ae(0,0,7.4,7.4,12.5),I(2.35,2.5,10.2,_,0,6.55,0,{seg:24,tile:3}),I(2.62,2.62,.5,v,0,1.7,0,{seg:24,tile:2}),I(2.52,2.52,.4,v,0,4.7,0,{seg:24,tile:2}),I(2.52,2.52,.4,v,0,8.7,0,{seg:24,tile:2});for(let e of[.7,2.27,3.84,5.41]){let t=Math.cos(e)*2.46,n=Math.sin(e)*2.46;P(.24,8.2,.14,M.cyan,t,6.6,n,{hit:!1,cast:!1,ry:Math.PI/2-e})}let t=new H(new sa(4.6,.13,8,64),M.cyan);t.rotation.x=Math.PI/2,t.position.y=9.4,e.add(t);let n=new H(new sa(6.1,.08,8,64),M.cyanSoft);n.rotation.x=Math.PI/2+.16,n.position.y=12.3,e.add(n),a.spins.push({obj:t,axis:`y`,base:0,speed:.35}),a.spins.push({obj:n,axis:`y`,base:.4,speed:-.22}),I(.18,.7,10.4,v,0,16.9,0,{seg:10}),I(.12,.12,6.5,v,-1.4,15.2,0,{seg:6,rz:.5,hit:!1}),I(.12,.12,6.5,v,1.4,15.2,0,{seg:6,rz:-.5,hit:!1}),P(.42,.42,.42,M.red,0,22.3,0,{hit:!1,cast:!1}),ce(0xff4a35,3.4,0,22.3,0,.65),P(.6,.25,.6,v,0,21.95,0,{hit:!1});let r=new H(new sa(3.2,.035,6,48),new di({color:new In(.25,1,1.1),transparent:!0,opacity:.55,blending:2,depthWrite:!1,fog:!1}));r.position.set(0,14.5,0),r.rotation.x=Math.PI/2-.5,e.add(r),a.spins.push({obj:r,axis:`z`,base:0,speed:.5});let i=new no(5692644,90,28,2);i.position.set(0,7.5,0),e.add(i);let o=le(0,0,10.5,4179148,.11);o.position.y=.06}for(let e of[-1,1])P(2.2,8.8,2.2,h,e*8.5,4.4,60,{tile:3}),ae(e*8.5,60,2.2,2.2,8.8),P(2.7,.35,2.7,v,e*8.5,8.97,60,{tile:2}),P(.14,4.8,.36,M.cyan,e*7.36,4.2,60.95,{hit:!1,cast:!1}),P(.16,.16,.35,M.red,e*8.5,9.4,61,{hit:!1,cast:!1}),ce(0xff4d3a,1.8,e*8.5,9.4,61,.55);P(19.2,2.5,2.2,_,0,9.1,60,{tile:3}),F(15.6,3.9,L(n.signs.gate,.5),0,9.3,61.13,{hit:!0}),P(16.4,.1,.2,M.amber,0,7.9,61.18,{hit:!1,cast:!1}),ce(0xffa44f,5.5,0,8,61.4,.28);for(let e of[-1,1]){P(20.5,3.1,.75,h,e*20,1.55,60,{tile:3}),P(20.5,.22,1,g,e*20,3.2,60,{tile:2.5}),ae(e*20,60,20.5,.8,3.2);for(let t of[0,.33,.66]){let r=e*(11+t*8.5);P(3.4,.55,.82,v,r,2.4,60,{tile:2,hit:!0}),F(2.7,.45,L(n.signs.warning[0],.1),r,2.4,60.43,{hit:!1})}P(.8,3.8,.8,g,e*30.4,1.9,60,{tile:2.5}),ae(e*30.4,60,.8,.8,3.8)}{let t=I(11.7,11.95,.18,g,0,.09,37,{seg:64,tile:3});t.castShadow=!1;let r=new va({map:n.hazard,roughness:.65,metalness:.15}),i=new H(new aa(9.3,10.9,64),r);i.rotation.x=-Math.PI/2,i.position.set(0,.19,37),i.receiveShadow=!0,i.material.map.needsUpdate=!0,e.add(i),i.geometry.attributes.uv.array.forEach((e,t,n)=>{n[t]=e*6}),i.geometry.attributes.uv.needsUpdate=!0;let a=F(6.4,6.4,new di({map:n.groundLZ,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),0,.2,38,{rx:-Math.PI/2,hit:!1});a.renderOrder=2;for(let e=0;e<18;e++){let t=e/18*Math.PI*2,n=Math.cos(t)*11.45,r=37+Math.sin(t)*11.45;I(.11,.14,.36,e%3==0?M.cyan:M.amber,n,.32,r,{seg:6,hit:!1,cast:!1})}let o=new no(0xffb066,45,22,2);o.position.set(0,2.2,37),e.add(o),ce(0xffb066,4,0,1,37,.22)}{let t=new kn;t.position.set(-18.5,.02,34);let r=new va({map:n.panel.map,normalMap:n.panel.normalMap,color:7371653,roughness:.42,metalness:.8,envMapIntensity:1}),i=v,a=new va({map:n.panel.map,normalMap:n.panel.normalMap,color:0xa48e72,roughness:.5,metalness:.6,envMapIntensity:.9}),o=(e,n,r,i,a,o=0,s=0,c=0)=>{let l=new H(e,n);return l.position.set(r,i,a),l.rotation.set(o,s,c),t.add(l),l},s=new ea(2.05,2.4,8.4,18,1,!1);Fu(s,4,3),o(s,r,0,2.65,.4,Math.PI/2,0,0);let c=new ta(2.05,3.4,18,1,!1);Fu(c,4,2),o(c,r,0,2.65,-5.5,-Math.PI/2,0,0),o(new U(3.6,.3,2.8),i,0,3.2,5),o(new U(1.2,1.8,2.4),r,0,4.4,5.2);let l=new U(14.5,.24,3.8);Fu(l,4,2),o(l,r,0,2.45,.9);for(let e of[-1,1]){o(new U(2.6,.2,2.2),a,e*5.4,2.5,2.9);let t=new ea(.78,.9,3.8,14);Fu(t,3,2),o(t,i,e*5.6,2.25,2.1,Math.PI/2,0,0),o(new ea(.62,.7,.5,14),M.cyanSoft,e*5.6,2.25,4.1,Math.PI/2,0,0),o(new U(.22,1,.22),i,e*2.1,.55,1.4),o(new U(.3,.15,3.6),i,e*2.1,.08,1.4),o(new U(.22,1,.22),i,e*2,.55,-2.4),o(new U(.3,.15,2.2),i,e*2,.08,-2.4),o(new U(.06,.32,7.2),M.amber,e*2.33,3.15,.3)}o(new U(2.3,.95,2.2),i,0,4.05,-2.9,-.15,0,0),o(new U(1.9,.55,.12),M.cyanSoft,0,4.1,-4.02,-.15,0,0),o(new U(2.6,.12,.3),a,0,4.5,-1.9),ie(t),ae(-18.5,34,15,14.5,5.6),ce(5234918,3.2,-24.1,2.3,38.1,.5),ce(5234918,3.2,-12.9,2.3,38.1,.5);let u=new no(5232870,30,14,2);u.position.set(-18.5,2.6,40.5),e.add(u)}{P(26,7,15,h,-61,3.5,-27,{tile:4}),ae(-61,-27,26,15,7.2),P(27.2,.4,16.2,g,-61,7.2,-27,{tile:3.5}),P(27.2,.55,.35,g,-61,7.62,-19.35,{tile:3}),P(27.2,.55,.35,g,-61,7.62,-34.65,{tile:3}),P(.35,.55,16.2,g,-74.45,7.62,-27,{tile:3}),P(.35,.55,16.2,g,-47.55,7.62,-27,{tile:3});for(let e of[-73,-68.5,-54.5,-49.8])P(.9,6.8,.42,g,e,3.45,-19.38,{tile:3});P(4.9,5.2,.32,v,-61,2.6,-19.4,{tile:2}),P(4,4.5,.16,O,-61,2.25,-19.52,{tile:2}),P(.07,4.5,.12,v,-61,2.25,-19.6,{hit:!0}),P(.13,4.6,.18,M.cyan,-63.05,2.35,-19.56,{hit:!1,cast:!1}),P(.13,4.6,.18,M.cyan,-58.95,2.35,-19.56,{hit:!1,cast:!1}),P(4.2,.13,.18,M.cyan,-61,4.65,-19.56,{hit:!1,cast:!1}),F(8.4,2.95,L(n.signs.zoneA,.5),-61,5.7,-19.18,{hit:!0}),ce(5823716,4.4,-61,5.4,-18.7,.2);let t=(e,t,n,r=`front`)=>{r===`front`?(P(1.95,1.35,.14,v,e,t,n,{tile:1.5,hit:!1}),P(1.6,1,.08,M.warm,e,t,n+.08,{hit:!1,cast:!1})):(P(.14,1.35,1.95,v,e,t,n,{tile:1.5,hit:!1}),P(.08,1,1.6,M.cyanSoft,e+.08,t,n,{hit:!1,cast:!1}))};t(-70.4,3.6,-19.42),t(-66.6,3.6,-19.42),t(-52.6,3.8,-19.42),t(-55.7,1.9,-19.42),t(-47.94,3.6,-23,`east`),t(-47.94,3.6,-28,`east`);let i=F(1.9,.95,se(n.holoOnline,.8,.85),-56.4,5.6,-19.16,{hit:!1});i.renderOrder=3,P(8,4,10,g,-77.5,2,-27,{tile:3.5}),ae(-77.5,-27,8,10,4),P(8.6,.3,10.6,h,-77.5,4.15,-27,{tile:3}),P(2.2,2.1,1.8,_,-77,5.35,-29,{tile:2}),P(1.8,1.6,1.6,_,-75,5.1,-25,{tile:2}),P(4.2,2.2,2.4,_,-45.2,1.1,-23.5,{tile:2}),ae(-45.2,-23.5,4.2,2.4,2.2);for(let e=0;e<4;e++)P(.1,1.4,.02,O,-46.7+e*.32,1.15,-22.27,{hit:!1,cast:!1});P(.16,.12,.16,M.amber,-43.6,1.9,-22.25,{hit:!1,cast:!1}),ce(0xff9b42,1.6,-43.6,1.9,-22.1,.45),re(new V(-47,1.3,-23.5),new V(-48,.25,-24.4),.09,O),P(2.6,1.2,1.9,_,-67.5,8.1,-30.2,{tile:2}),P(1.9,.9,1.5,_,-57.3,7.9,-31.2,{tile:2}),P(2.2,1,1.8,v,-51.5,8,-24.5,{tile:2});let o=e=>{let t=new kn,n=new kn;n.rotation.x=-.82,t.add(n);let r=new H(new oa(e,28,14,0,Math.PI*2,0,Math.PI*.42),D);r.rotation.x=Math.PI,r.position.y=e,r.castShadow=!0,r.receiveShadow=!0,n.add(r);let i=new V(0,e*1.08,0);for(let t=0;t<3;t++){let r=t/3*Math.PI*2+.4;ne(n,new V(Math.cos(r)*e*.95,e*.75,Math.sin(r)*e*.95),i,Math.max(.03,e*.018),v,{hit:!0})}let a=new H(new ea(e*.1,e*.1,e*.16,8),v);return a.position.copy(i),a.castShadow=!0,n.add(a),{az:t,tilt:n}},s=o(3.7);I(.45,.6,1.4,v,-68.2,8.05,-29.3,{seg:10,tile:2}),I(.2,.2,1.3,v,-68.2,9.4,-29.3,{seg:8,tile:2,hit:!1}),s.az.position.set(-68.2,10,-29.3),e.add(s.az),s.az.traverse(e=>{e.isMesh&&(r.includes(e)||r.push(e))}),a.spins.push({obj:s.az,axis:`y`,base:.5,speed:.1});let c=o(2.4);I(.35,.5,1.1,v,-55.8,7.95,-28.5,{seg:10,tile:2}),I(.16,.16,.9,v,-55.8,8.85,-28.5,{seg:8,hit:!1}),c.az.position.set(-55.8,9.3,-28.5),c.az.rotation.y=-.7,e.add(c.az),c.az.traverse(e=>{e.isMesh&&!r.includes(e)&&r.push(e)});let l=o(1.6);I(.25,.38,3.2,v,-78.5,1.6,-19.5,{seg:10,tile:2}),I(.12,.12,.7,v,-78.5,3.3,-19.5,{seg:8,hit:!1}),l.az.position.set(-78.5,3.65,-19.5),l.az.rotation.y=1.2,e.add(l.az),l.az.traverse(e=>{e.isMesh&&!r.includes(e)&&r.push(e)}),oe(-78.5,-19.5,.4,5);let u=(e,t,n)=>{I(.14,.26,n,v,e,n/2,t,{seg:8,tile:2}),oe(e,t,.4,n);for(let r=1;r<=3;r++){let i=r/4*n+.6;P(1.6-r*.25,.08,.08,v,e,i,t,{hit:!1}),P(.08,.08,1.6-r*.25,v,e,i,t,{hit:!1})}I(.08,.08,3.2,v,e,n+1.4,t,{seg:6,hit:!1}),P(.22,.22,.22,M.red,e,n+3.1,t,{hit:!1,cast:!1}),ce(0xff4333,2,e,n+3.1,t,.6)};u(-72,-10.5,14),u(-43.5,-13.5,11),_e(-69,-12,`x`),_e(-49.5,-12.2,`x`),_e(-47.5,-7.5,`z`),_e(-72.5,-8,`z`),_e(-46,-28.5,`z`),_e(-77,-17.5,`z`),ve(-44.6,-6.6,1.9,0,1),ve(-46.8,-6.8,1.6,0,0),ve(-45.4,-6.7,1.5,1.9,2),ve(-69.5,-5.6,1.9,0,2),ve(-78.5,-15.5,2,0,0),ve(-44.5,-17.5,1.6,0,0);let d=F(7.5,7.5,new di({map:n.groundA,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),-57,.14,-15.5,{rx:-Math.PI/2,hit:!1});d.renderOrder=2}{P(20,6.5,12,h,60,3.25,-19,{tile:4}),ae(60,-19,20,12,6.8),P(21,.4,13,g,60,6.7,-19,{tile:3.5}),P(21,.5,.35,g,60,7.05,-12.65,{tile:3}),P(21,.5,.35,g,60,7.05,-25.35,{tile:3}),P(.35,.5,13,g,49.6,7.05,-19,{tile:3}),P(.35,.5,13,g,70.4,7.05,-19,{tile:3}),P(2.1,4.6,.32,v,65.6,2.3,-12.9,{tile:2}),P(1.65,3.9,.16,O,65.6,2.2,-13.02,{tile:2}),P(.11,4,.18,M.amber,64.5,2.2,-13.06,{hit:!1,cast:!1}),P(.11,4,.18,M.amber,66.7,2.2,-13.06,{hit:!1,cast:!1}),F(8.4,2.95,L(n.signs.zoneB,.5),57.2,5.15,-12.75,{hit:!0}),F(2.5,.78,L(n.signs.warning[0],.1),68.8,4.5,-12.78,{hit:!1});let t=F(1.9,.95,se(n.holoOnline,.8,.85),52.9,4.55,-12.76,{hit:!1});t.renderOrder=3;for(let e of[52.6,58.5,61.2,69.2])P(1.8,1.2,.13,v,e,2.6,-12.92,{tile:1.5,hit:!1}),P(1.45,.85,.08,M.warm,e,2.6,-12.83,{hit:!1,cast:!1});for(let e of[-16,-21])P(.13,1.3,1.9,v,70.06,3.7,e,{tile:1.5,hit:!1}),P(.08,.95,1.55,M.cyanSoft,70.14,3.7,e,{hit:!1,cast:!1});P(2.4,1.1,1.6,_,54,7.45,-21,{tile:2}),P(2,1.3,1.8,_,66,7.55,-22.5,{tile:2}),I(1.3,1.3,8.5,y,58.5,8.2,-16.5,{seg:20,rz:Math.PI/2,tile:3}),I(1.36,1.36,.3,E,54.8,8.2,-16.5,{seg:20,rz:Math.PI/2,uv:[4,1],hit:!1,cast:!1});for(let e of[-1,1])I(.6,.85,1.2,v,58.5+e*3.2,7.15,-16.5,{seg:12,tile:2,hit:!1});for(let e of[51.4,53.2,55])I(.16,.16,6.2,y,e,3.2,-12.68,{seg:8,tile:2});re(new V(51.4,6.2,-12.68),new V(55,6.2,-12.68),.14,v),re(new V(55,6.2,-12.68),new V(55,8.1,-16.5),.14,v);for(let e of[58,64,70])P(.38,3.6,.38,v,e,1.8,-11.2,{tile:2}),P(.5,.25,1.5,v,e,3.5,-11.2,{tile:2}),ae(e,-11.2,.45,.45,3.6);I(.2,.2,19,y,64,3.15,-11.5,{seg:10,rz:Math.PI/2,tile:2.5}),I(.16,.16,19,x,64,2.75,-11,{seg:10,rz:Math.PI/2,tile:2.5}),I(.14,.14,19,v,64,3.55,-11,{seg:8,rz:Math.PI/2,tile:2.5});for(let t of[60,67.5]){let n=new H(new sa(.36,.06,6,18),x);n.position.set(t,3.15,-10.9),n.rotation.x=Math.PI/2,e.add(n),r.push(n),I(.07,.07,.9,v,t,2.85,-11.3,{seg:6,hit:!0})}let i=(t,n,i,a,o=y)=>{I(i+.5,i+.6,.6,g,t,.3,n,{seg:24,tile:3}),I(i,i,a,o,t,.6+a/2,n,{seg:24,tile:4}),oe(t,n,i+.35,.6+a);let s=new H(new oa(i,24,10,0,Math.PI*2,0,Math.PI/2),o);s.scale.y=.55,s.position.set(t,.6+a,n),s.castShadow=!0,e.add(s),r.push(s);for(let o of[.25,.52,.78]){let s=new H(new sa(i+.06,.08,6,36),v);s.rotation.x=Math.PI/2,s.position.set(t,.6+a*o,n),e.add(s),r.push(s)}for(let[o,s]of[[.42,i+.9],[.72,i+.8]]){let i=new H(new sa(s,.055,6,32),v);i.rotation.x=Math.PI/2,i.position.set(t,.6+a*o,n),e.add(i),r.push(i)}P(.08,a*.75,.5,v,t-i-.08,.6+a*.42,n,{tile:2,hit:!0}),P(.3,.12,.12,M.red,t,.6+a+i*.58+.2,n,{hit:!1,cast:!1}),ce(0xff4433,2.3,t,.6+a+i*.58+.2,n,.6)};i(44.5,-18,2,22),i(51,-27.5,1.7,26,b),re(new V(44.5,17.5,-18),new V(51,17.5,-27.5),.25,y),re(new V(46.2,12.5,-18),new V(49.8,13.2,-20.2),.2,v),re(new V(44.5,7.5,-18),new V(49.8,8.5,-20.2),.16,x),I(1.1,1.4,27,x,42,13.5,-27,{seg:18,tile:4}),oe(42,-27,1.6,27);for(let e of[7,14,21])I(1.2,1.2,.25,v,42,e,-27,{seg:18,tile:2});I(1.25,1,1.2,v,42,27.4,-27,{seg:16,tile:2});for(let[e,t]of[[1.5,0],[-1.2,1],[-1.2,-1]])re(new V(42+e,.2,-27+t),new V(42+e*.75,22,-27+t*.75),.1,v);Te(42,28.1,-27,1.55,240,48),xe(76,-18,4.4,12,0,n.signs.tanks[0],`front`),xe(78,-4,4,10,0,n.signs.tanks[1],`west`),xe(72,9,4.2,13,0,n.signs.tanks[2],`front`),xe(72,22,3.2,9,0,n.signs.tanks[3],`front`),re(new V(72,3.4,-18),new V(72,3.4,-4),.24,y),re(new V(76,3,-13.6),new V(76,3,-12),.2,v),re(new V(72,2.8,4.8),new V(72,2.8,9),.2,x),re(new V(68,2.8,9),new V(72,2.8,9),.24,y),I(.05,.06,2.4,v,53.8,1.2,-9.2,{seg:6}),F(1.2,.9,L(n.signs.warning[1],.12),53.8,2.3,-9.15,{hit:!0}),_e(46,-9.5,`z`),_e(61.5,-4.5,`z`),_e(68.5,-6.5,`z`),_e(64,2,`x`),_e(56,7,`z`),_e(77.5,3.9,`z`),ve(58.5,5.2,1.9,0,0),ve(60.7,5.3,1.6,0,1),ve(59.6,5.2,1.6,1.9,2),ve(68.2,3.4,2,0,0),ve(62,12,1.8,0,1),ve(44,2.5,1.8,0,2),ve(47.2,8.2,1.6,0,0),ve(67.5,16.5,1.8,0,1),ve(45.5,-30,2,0,2);let a=F(8,8,new di({map:n.groundB,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),58,.14,-5.2,{rx:-Math.PI/2,hit:!1});a.renderOrder=2;let o=new no(0xffa45a,55,24,2);o.position.set(56,7,-10.5),e.add(o)}let je=[];{P(34,13,18,h,0,6.5,-70,{tile:4}),ae(0,-70,34,18,13.5),P(35.2,.5,19.2,g,0,13.25,-70,{tile:3.5}),P(35.2,.75,.45,g,0,13.8,-60.6,{tile:3}),P(35.2,.75,.45,g,0,13.8,-79.4,{tile:3}),P(.45,.75,19.2,g,-17.4,13.8,-70,{tile:3}),P(.45,.75,19.2,g,17.4,13.8,-70,{tile:3});for(let e of[-10.2,-5.4,5.4,10.2])P(1.3,12,.7,g,e,6,-60.65,{tile:3});P(8.2,8.2,.5,v,0,4.1,-60.75,{tile:2.5}),P(6.8,7.4,.2,O,0,3.8,-60.96,{tile:2}),P(.15,7.2,.24,M.red,-3.7,3.95,-60.45,{hit:!1,cast:!1}),P(.15,7.2,.24,M.red,3.7,3.95,-60.45,{hit:!1,cast:!1}),P(7.6,.16,.24,M.red,0,7.7,-60.45,{hit:!1,cast:!1}),P(.22,7,.12,v,-2.1,3.85,-60.8,{hit:!0}),P(.22,7,.12,v,2.1,3.85,-60.8,{hit:!0});for(let e=0;e<5;e++)P(1,.15,.14,M.redDim,0,1+e*1.35,-60.85,{hit:!1,cast:!1});F(10,3.5,L(n.signs.zoneC,.55),0,11.2,-60.4,{hit:!0}),ce(0xff4433,6,0,8.6,-59.9,.24);for(let e of[-8.4,-7,7,8.4])for(let t of[4.7,10.3])P(.7,2,.15,v,e,t,-60.5,{tile:1.2,hit:!1}),P(.42,1.65,.08,M.redDim,e,t,-60.4,{hit:!1,cast:!1});for(let t of[-1,1]){let n=t*15.5;P(8.4,18.5,10.4,h,n,9.25,-65,{tile:4}),ae(n,-65,8.4,10.4,18.5),P(9.4,.5,11.4,g,n,18.7,-65,{tile:3});for(let e=0;e<4;e++)P(1.3,.9,.5,g,n-3.6+e*2.4,19.4,-59.55,{tile:2.5}),P(1.3,.9,.5,g,n-3.6+e*2.4,19.4,-70.45,{tile:2.5});P(.5,.9,9.5,g,n-3.95,19.4,-65,{tile:2.5}),P(.5,.9,9.5,g,n+3.95,19.4,-65,{tile:2.5});for(let e of[8.2,13])P(.7,2.4,.15,v,n,e,-59.7,{tile:1.2,hit:!1}),P(.4,1.9,.08,M.red,n,e,-59.6,{hit:!1,cast:!1}),P(1.5,.45,.15,M.red,n,e-1.45,-59.7,{hit:!1,cast:!1});we(n,11.3,-59.48,3,7.2,Lu(`VEIL`,`IRON VEIL COMMAND`,`#2c0b0b`,`#d8a24e`)),I(.08,.12,5.5,v,n-t*1.5,21.5,-67,{seg:6}),P(.24,.24,.24,M.red,n-t*1.5,24.3,-67,{hit:!1,cast:!1}),ce(0xff4130,2.6,n-t*1.5,24.3,-67,.65);let r=new di({color:new In(t<0?.2:1,t<0?.8:.28,t<0?1:.2),transparent:!0,opacity:.05,blending:2,depthWrite:!1,side:2,fog:!1}),i=new H(new ea(.25,2.8,46,16,1,!0),r);i.position.set(n,42,-65),i.rotation.z=t*.3,i.rotation.x=.22,e.add(i),je.push({mat:r,base:.055,speed:1.1,phase:t})}I(2.2,2.8,2,v,0,14.5,-70,{seg:16,tile:2}),I(.8,1.4,8,_,0,19.5,-70,{seg:14,tile:2}),I(.12,.35,5,v,0,25.5,-70,{seg:8}),P(.4,.4,.4,M.red,0,28.2,-70,{hit:!1,cast:!1}),ce(0xff4030,4.2,0,28.2,-70,.7);{let t=new ia(48,24);t.rotateX(-Math.PI/2),Fu(t,10,5);let i=new H(t,g);i.position.set(0,.035,-50),i.receiveShadow=!0,e.add(i),r.push(i);let a=F(32,.8,new va({map:n.hazard,roughness:.7,metalness:.1}),0,.055,-39.4,{rx:-Math.PI/2,hit:!1,tile:2.5});a.receiveShadow=!0}for(let e of[-6.8,6.8])I(.28,.4,2.6,v,e,1.3,-57.2,{seg:10,tile:2}),I(.75,.4,.6,x,e,2.75,-57.2,{seg:12,tile:2}),ae(e,-57.2,.9,.9,3),Te(e,3,-57.2,.5,42,18);_e(-10.5,-42.5,`x`),_e(10.5,-42.5,`x`),_e(-15.5,-48,`z`),_e(15.5,-48,`z`),_e(-7.5,-51.5,`x`),_e(9.5,-56.2,`x`),_e(-21,-39.5,`x`),_e(21,-39.5,`x`),ve(7.8,-47,1.9,0,1),ve(9.9,-47.2,1.6,0,2),ve(8.8,-47.1,1.5,1.9,0),ve(-9.2,-53,2,0,0),ve(-11.4,-53.2,1.6,0,1),ve(-18.5,-54,1.8,0,2),ve(19.2,-52,1.9,0,0);for(let e of[-1,1])I(1.2,1.5,1,g,e*22.5,.5,-53,{seg:14,tile:2}),I(.7,.9,.8,v,e*22.5,1.35,-53,{seg:12,tile:2}),P(.32,.32,3.6,v,e*22.5,1.55,-50.5,{tile:1.5,ry:e*.1}),oe(e*22.5,-53,1.5,1.9),P(.18,.14,.18,M.red,e*22.5,2.05,-53.7,{hit:!1,cast:!1});let t=F(8.5,8.5,new di({map:n.groundC,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),0,.14,-48.5,{rx:-Math.PI/2,hit:!1});t.renderOrder=2;let i=new no(0xff4636,85,34,2);i.position.set(0,6,-55.5),e.add(i);let a=new no(0xffa040,35,20,2);a.position.set(0,3.4,-58),e.add(a)}ye(-76,-10,`z`,A.rust,n.signs.containers[2],0,1),ye(22,24,`x`,A.teal,n.signs.containers[0],0,1),ye(22.4,24,`x`,A.orange,n.signs.containers[1],2.62,1),ye(-26,23,`z`,A.orange,n.signs.containers[3],0,1),ye(-36,5.2,`x`,A.blue,n.signs.containers[4],0,1),ye(36,-14,`x`,A.gray,n.signs.containers[5],0,1),ye(42,16,`z`,A.rust,n.signs.containers[2],0,1),ye(-44,-36,`x`,A.rust,n.signs.containers[4],0,1),ye(27,-36,`x`,A.orange,n.signs.containers[0],0,1),ye(-30,-52,`z`,A.blue,n.signs.containers[1],0,1),ye(35,-54,`z`,A.gray,n.signs.containers[2],0,1),ye(72,36,`z`,A.teal,n.signs.containers[1],0,1),ye(-66,28,`x`,A.rust,n.signs.containers[5],0,1),ye(52,30,`x`,A.dark,n.signs.containers[3],0,1),[[-6.7,46,`z`],[6.7,31,`z`],[9.6,20.5,`x`],[10.5,11.2,`x`],[-10.5,11.2,`x`],[12.2,-10.2,`z`],[-12.2,-10.2,`z`],[17.5,4.9,`z`],[-17.5,4.9,`z`],[24,9.3,`x`],[-28,-6,`x`],[30,26,`z`],[-30,24,`z`],[44,-36,`x`],[-46,-42,`x`],[50,22,`z`],[-58,14,`x`],[26,52,`x`],[-34,44,`z`],[62,48,`x`]].forEach(([e,t,n],r)=>_e(e,t,n,r%2==0)),[[14,8,2,0,0],[14.2,10.3,1.8,0,1],[15.5,8.2,1.4,0,2],[14,8,1.7,2,1],[-13.5,-8.3,2,0,0],[-13.5,-10.5,1.6,0,2],[-18.5,6.2,1.9,0,1],[18.5,-6.2,1.7,0,2],[9,27.2,1.8,0,0],[10.8,27.4,1.4,0,1],[-9.5,44.2,1.8,0,1],[9.2,44.2,2,0,0],[-22.5,41.5,1.8,0,2],[26,38,1.7,0,0],[34,-26,2,0,1],[-34,-32,1.8,0,2],[42,40,2,0,0],[-40,21,1.6,0,1],[40,22,1.8,0,2],[-30,-22,1.7,0,0],[30,-22,1.8,0,1],[-56,32,1.8,0,0],[56,-32,1.7,0,2],[-58,48,2,0,1],[58,54,1.8,0,0],[-22,62,1.8,0,2],[22,64,1.7,0,0],[-8,67,1.8,0,1]].forEach(([e,t,n,r,i])=>ve(e,t,n,r,i)),[[-76,42,5.5],[78,48,6],[84,-30,5],[-82,-30,5.5],[-34,58,3.5],[40,62,4.2],[36.5,8.5,2.2],[-40,10,2.4],[44,-28,3],[-38,-44,3.5],[60,34,4.5],[-58,36,4],[-60,58,4.5],[66,-38,4],[0,74,4.2],[25,-68,4],[-26,-68,4.5],[84,22,4],[-86,12,4.6],[68,-33,2.8],[-66,-46,3.2],[52,-40,2.6],[-12,72,2.6],[12,72,3],[-48,22,2.3],[48,54,2.8],[-72,6,2.5],[78,30,2.8]].forEach(([e,t,n],r)=>be(e,t,n,11+r*7,!0));{let e=Pu(303);for(let t=0;t<16;t++){let n=e()*Math.PI*2,r=30+e()*52,i=Math.cos(n)*r,a=Math.sin(n)*r;Math.hypot(i,a)>82||be(i,a,.4+e()*.7,300+t,!1)}}Se(6.2,52,-1,0),Se(-6.2,24,1,0),Se(6.2,-27,-1,0),Se(-7.4,-38,1,0),Se(28,5.9,0,-1),Se(42,5.9,0,-1),Se(38,-5.9,0,1),Se(-28,5.9,0,-1),Se(-42,5.9,0,-1),Se(-32,-5.9,0,1),Se(6.2,-45,-1,0),Se(-7.6,-22,1,0),Ce(13.8,48),Ce(-13.8,48),Ce(20.5,-58.5),Ce(-20.5,-58.5);{let t=new va({map:n.grass,alphaTest:.38,side:2,roughness:.95,metalness:0,color:0xe0d2ad,transparent:!1}),r=new ia(.95,.7);r.translate(0,.35,0);let a=1100,o=new Pi(r,t,a),s=Pu(9911),c=new On,l=0,u=0,d=(e,t)=>{if(Math.hypot(e,t)<23.5||Math.hypot(e,t-37)<12.2)return!0;for(let n of i)if(n.type===`box`){if(e>n.minX-1&&e<n.maxX+1&&t>n.minZ-1&&t<n.maxZ+1)return!0}else if(Math.hypot(e-n.x,t-n.z)<n.r+1)return!0;return!1};for(;l<a&&u<a*20;){u++;let e=(s()*2-1)*83,t=(s()*2-1)*80;if(Math.hypot(e,t)>83||Math.abs(e)<5.8&&Math.abs(t)>8||Math.abs(t)<5.5&&Math.abs(e)>8||Math.abs(e+60)<4.2&&t<-2&&t>-18||Math.abs(e-56)<4.2&&t<-1&&t>-13||Math.abs(e)<5.2&&t<-22&&t>-58||d(e,t))continue;c.position.set(e,0,t),c.rotation.set(0,s()*Math.PI*2,0);let n=.75+s()*1.15;c.scale.set(n,n,n),c.updateMatrix(),o.setMatrixAt(l,c.matrix),l++}o.count=l,o.instanceMatrix.needsUpdate=!0,o.castShadow=!1,o.receiveShadow=!0,o.frustumCulled=!1,e.add(o)}let R;{let t=new Float32Array(2100),r=Pu(5150);for(let e=0;e<700;e++)t[e*3]=(r()*2-1)*80,t[e*3+1]=.2+r()*22,t[e*3+2]=(r()*2-1)*78;let i=new Nr;i.setAttribute(`position`,new vr(t,3)),R=new Ki(i,new Vi({map:n.glow,color:0xffcf9e,size:.11,sizeAttenuation:!0,transparent:!0,opacity:.5,depthWrite:!1,blending:2,fog:!1})),e.add(R)}let Me=new kn;Me.position.set(0,0,37);let Ne=new di({color:new In(.25,1,1.05),transparent:!0,opacity:.4,blending:2,depthWrite:!1,side:2,fog:!1}),Pe=new H(new aa(8.5,9.3,72),Ne);Pe.rotation.x=-Math.PI/2,Pe.position.y=.22,Me.add(Pe);let z=new di({color:new In(.12,.55,.6),transparent:!0,opacity:.055,blending:2,depthWrite:!1,side:2,fog:!1}),Fe=new H(new ea(2.2,8.6,30,28,1,!0),z);Fe.position.y=15,Me.add(Fe);let Ie=new Wr({map:n.glow,color:new In(5628136),transparent:!0,opacity:.34,blending:2,depthWrite:!1,fog:!1});Ie.color.multiplyScalar(2);let Le=new ii(Ie);Le.position.set(0,.7,0),Le.scale.set(6.5,6.5,1),Me.add(Le),Me.visible=!1,e.add(Me);let Re={A:{id:`A`,name:`通讯枢纽`,nameEn:`COMMS ARRAY`,center:new V(-57,0,-17),marker:new V(-57,3.6,-17),radius:30,terminal:Oe,objective:`入侵通讯阵列终端`},B:{id:`B`,name:`精炼厂`,nameEn:`REFINERY`,center:new V(58,0,-5),marker:new V(58,3.8,-5),radius:32,terminal:ke,objective:`夺取精炼厂控制权`},C:{id:`C`,name:`指挥中枢`,nameEn:`COMMAND CITADEL`,center:new V(0,0,-48),marker:new V(0,4.2,-51),radius:34,terminal:Ae,objective:`击败熔炉 TITAN，接入指挥核心`}},ze=[{type:`ammo`,position:new V(-43.5,0,-9)},{type:`ammo`,position:new V(-67,0,-5.8)},{type:`health`,position:new V(-45.5,0,-19.5)},{type:`ammo`,position:new V(55,0,2.5)},{type:`health`,position:new V(47,0,8.2)},{type:`ammo`,position:new V(73.5,0,-9.5)},{type:`ammo`,position:new V(4,0,-44.5)},{type:`health`,position:new V(-12.5,0,-56)},{type:`ammo`,position:new V(15.5,0,-12)},{type:`health`,position:new V(12.5,0,27.5)},{type:`ammo`,position:new V(9.5,0,42)},{type:`health`,position:new V(-12.5,0,28.5)},{type:`ammo`,position:new V(-18,0,18)},{type:`health`,position:new V(32,0,-32)},{type:`ammo`,position:new V(-36,0,-28)},{type:`health`,position:new V(53,0,18)}],Be=[new V(-43.5,0,-11.5),new V(-67,0,-14),new V(61,0,7.4),new V(70.5,0,-8),new V(64,0,10.5),new V(-9,0,-45.5),new V(10.2,0,-49.5),new V(17,0,-14),new V(-15.5,0,10.5),new V(8.5,0,25.2),new V(-8.5,0,38.5),new V(31,0,20),new V(-24,0,-20),new V(46,0,-22)],Ve={center:new V(0,0,37),radius:9.6},He={position:new V(0,0,49),yaw:0},Ue={radius:82};function We(e,t){o.uTime.value=t;for(let e of a.spins)e.obj.rotation[e.axis]=(e.base||0)+t*e.speed;for(let e of a.pulses)e.mat.emissiveIntensity=e.base+Math.sin(t*e.speed+e.phase)*e.amp;for(let e of a.flames){let n=e.base*(1+Math.sin(t*e.speed+e.phase)*.13+Math.sin(t*e.speed*2.37+e.phase*.7)*.06);e.obj.scale.set(e.sx*n,n,e.sz*n),e.light&&(e.light.intensity=e.intensity*(.84+.16*n))}for(let e of a.holos)e.mat.opacity=Math.max(.05,e.base*(.86+.14*Math.sin(t*e.speed+e.phase)));for(let e=0;e<je.length;e++){let n=je[e];n.mat.opacity=n.base*(.8+.2*Math.sin(t*n.speed+n.phase+e))}for(let e of Ee){let n=.86+.14*Math.sin(t*2.8+e.phase)-(Math.sin(t*37+e.phase)>.965?.25:0),r=e.active?1:.45;e.screenMat.opacity=Math.min(1,.95*r*n),e.holoMat.opacity=Math.min(1,.82*r*n),e.light.intensity=(e.active?e.baseLight:e.baseLight*.4)*(.86+.14*Math.sin(t*3.1+e.phase))}Me.visible&&(Ne.opacity=.34+.16*Math.sin(t*2.6),z.opacity=.048+.018*Math.sin(t*1.8+1),Fe.rotation.y=t*.12),R.rotation.y=t*.0035,R.position.y=Math.sin(t*.11)*.3}function Ge(){e.traverse(e=>{e.isMesh&&e.geometry?.dispose()})}return e.updateMatrixWorld(!0),{textures:n,materials:p,colliders:i,shootables:r,zones:Re,terminals:Ee,terminalA:Oe,terminalB:ke,terminalC:Ae,pickupSpawns:ze,barrelSpawns:Be,extraction:Ve,extractionBeacon:Me,setExtractionActive(e){Me.visible=e},spawn:He,bounds:Ue,sunDir:Nu.clone(),update:We,dispose:Ge}}var Vu=new V(0,1,0),Hu=new V(0,0,1),Uu=`
attribute vec3 aColor;
attribute float aSize;
attribute float aAlpha;
uniform float uScale;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vColor = aColor;
  vAlpha = aAlpha;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = clamp(aSize * uScale / max(0.6, -mv.z), 0.0, 720.0);
  gl_Position = projectionMatrix * mv;
}`,Wu=`
precision highp float;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.06, d);
  gl_FragColor = vec4(vColor, vAlpha * a);
}`,Gu=class{constructor(e,t,n,r){this.capacity=t,this.positions=new Float32Array(t*3),this.colors=new Float32Array(t*3),this.sizes=new Float32Array(t),this.alphas=new Float32Array(t),this.parts=Array.from({length:t},()=>({active:!1,pos:new V,vel:new V,age:0,life:1,size0:.1,size1:.1,color0:[1,1,1],color1:[1,1,1],gravity:0,drag:0,alpha:1,fadeIn:.1,hold:.5})),this.cursor=0;let i=new Nr;i.setAttribute(`position`,new vr(this.positions,3)),i.setAttribute(`aColor`,new vr(this.colors,3)),i.setAttribute(`aSize`,new vr(this.sizes,1)),i.setAttribute(`aAlpha`,new vr(this.alphas,1)),this.geo=i,this.mat=new ga({uniforms:{uScale:{value:700}},vertexShader:Uu,fragmentShader:Wu,transparent:!0,depthWrite:!1,blending:n?2:1}),this.points=new Ki(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=r,e.add(this.points),this.active=0}emit(e){let t=this.parts[this.cursor];this.cursor=(this.cursor+1)%this.capacity,t.active||this.active++,t.active=!0,t.age=0,t.pos.copy(e.pos),t.vel.copy(e.vel),t.life=e.life,t.size0=e.size,t.size1=e.sizeEnd??e.size,t.color0=e.color,t.color1=e.colorEnd??e.color,t.gravity=e.gravity??0,t.drag=e.drag??0,t.alpha=e.alpha??1,t.fadeIn=e.fadeIn??.08,t.hold=e.hold??.55}update(e){let t=0;for(let n=0;n<this.capacity;n++){let r=this.parts[n];if(!r.active){this.alphas[n]=0;continue}if(r.age+=e,r.age>=r.life){r.active=!1,this.alphas[n]=0;continue}t++;let i=Math.exp(-r.drag*e);r.vel.multiplyScalar(i),r.vel.y+=r.gravity*e,r.pos.addScaledVector(r.vel,e);let a=r.age/r.life,o=n*3;this.positions[o]=r.pos.x,this.positions[o+1]=r.pos.y,this.positions[o+2]=r.pos.z;let s=r.color0,c=r.color1;this.colors[o]=s[0]+(c[0]-s[0])*a,this.colors[o+1]=s[1]+(c[1]-s[1])*a,this.colors[o+2]=s[2]+(c[2]-s[2])*a,this.sizes[n]=r.size0+(r.size1-r.size0)*a;let l=r.alpha*Math.min(1,a/Math.max(.001,r.fadeIn));a>r.hold&&(l*=Math.max(0,1-(a-r.hold)/(1-r.hold))),this.alphas[n]=l}this.active=t,this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0}};function Ku(e,t,n,r){let i=t.textures,a=(e=0,t=1)=>e+Math.random()*(t-e),o=new Gu(e,900,!0,8),s=new Gu(e,500,!1,7),c=[],l=new ea(1,1,1,6,1,!0);for(let t=0;t<28;t++){let t=new di({color:new In().setScalar(1),transparent:!0,opacity:.95,blending:2,depthWrite:!1,fog:!1,toneMapped:!0}),n=new H(l,t);n.visible=!1,n.frustumCulled=!1,n.renderOrder=6,e.add(n),c.push({mesh:n,mat:t,active:!1,travel:0,dist:1,speed:240,segLen:2.4,from:new V,dir:new V,radius:.02,color:[1,1,1]})}let u=0;function d(e,t,n=[2.6,1.55,.65],r={}){let i=c[u];u=(u+1)%c.length,i.from.copy(e),i.dir.subVectors(t,e),i.dist=i.dir.length(),i.dist<.05||(i.dir.multiplyScalar(1/i.dist),i.travel=0,i.speed=r.speed??260,i.segLen=r.segLen??2.6,i.radius=r.radius??.022,i.color=n,i.active=!0,i.mesh.quaternion.setFromUnitVectors(Vu,i.dir),i.mesh.scale.set(i.radius,i.segLen,i.radius),i.mat.color.setRGB(n[0],n[1],n[2]),i.mat.opacity=.95,i.mesh.visible=!0)}let f={metal:{tex:i.decalMetal,metalness:.2,roughness:1,color:0xdddddd},concrete:{tex:i.decalConcrete,metalness:0,roughness:1,color:0xcccccc},sand:{tex:i.decalSand,metalness:0,roughness:1,color:0xd8c8b0},scorch:{tex:i.scorch,metalness:0,roughness:1,color:0xffffff}},p={},m=new ia(1,1);for(let t of Object.keys(f)){let n=f[t],r=new va({map:n.tex,color:n.color,transparent:!0,depthWrite:!1,roughness:n.roughness,metalness:n.metalness,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,alphaTest:.02,toneMapped:!0}),i=[];for(let t=0;t<44;t++){let t=new H(m,r);t.visible=!1,t.renderOrder=2,t.receiveShadow=!1,e.add(t),i.push(t)}p[t]={meshes:i,cursor:0}}function h(e,t,n,r=.32){let i=p[e]||p.concrete,o=i.meshes[i.cursor];i.cursor=(i.cursor+1)%i.meshes.length,o.position.copy(t).addScaledVector(n,.016),o.quaternion.setFromUnitVectors(Hu,n),o.rotateZ(Math.random()*Math.PI*2);let s=r*a(.85,1.2);o.scale.set(s,s,s),o.visible=!0}let g=[];for(let t=0;t<5;t++){let t=new no(0xffb060,0,20,2);e.add(t),g.push({light:t,life:0,max:.1,intensity:0})}let _=0;function v(e,t=0xffb060,n=80,r=.09,i=14){let a=g[_];_=(_+1)%g.length,a.light.position.copy(e),a.light.color.setHex(t),a.light.distance=i,a.light.intensity=n,a.life=r,a.max=r,a.intensity=n}let y=[],b=new ea(1,1,1,6,1),x=new va({color:0xd7a33c,metalness:1,roughness:.28,envMapIntensity:1.1});for(let t=0;t<26;t++){let t=new H(b,x);t.visible=!1,t.castShadow=!1,e.add(t),y.push({mesh:t,active:!1,life:0,vel:new V,spin:new V,rest:!1})}let S=0;function C(e,t,n={}){let r=y[S];S=(S+1)%y.length,r.active=!0,r.rest=!1,r.life=3.5,r.mesh.position.copy(e),r.mesh.visible=!0;let i=n.radius??.011;r.mesh.scale.set(i,n.length??.06,i),r.mesh.rotation.set(a(0,6),a(0,6),a(0,6)),r.vel.copy(t),r.spin.set(a(-18,18),a(-18,18),a(-18,18))}let w=[],T=new aa(.82,1,64);for(let t=0;t<5;t++){let t=new di({color:new In(1.6,.75,.3),transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2,fog:!1}),n=new H(T,t);n.rotation.x=-Math.PI/2,n.visible=!1,e.add(n),w.push({mesh:n,mat:t,active:!1,life:0,max:.55,radius:6,strength:1})}let E=0,D=[],ee=new oa(1,18,12);for(let t=0;t<4;t++){let t=new di({color:new In(2.2,.9,.28),transparent:!0,opacity:0,blending:2,depthWrite:!1,fog:!1}),n=new H(ee,t);n.visible=!1,e.add(n),D.push({mesh:n,mat:t,active:!1,life:0,max:.24,radius:3})}let O=0,k=new V,A=new V,j=new V;function M(e){let t=A,n=j;return Math.abs(e.y)>.9?t.set(1,0,0):t.crossVectors(Vu,e).normalize(),n.crossVectors(e,t).normalize(),[t.clone(),n.clone()]}function N(e,t,n){let[r,i]=M(e),a=Math.cos(kt.degToRad(t)),o=1-Math.random()*(1-a),s=Math.sqrt(Math.max(0,1-o*o)),c=Math.random()*Math.PI*2;return n.set(0,0,0).addScaledVector(e,o).addScaledVector(r,Math.cos(c)*s).addScaledVector(i,Math.sin(c)*s),n}let te=new V;function P(e,t,n,r,i,a,s,c={}){o.emit({pos:e,vel:t,life:n,size:r,sizeEnd:i,color:a,colorEnd:s,gravity:c.gravity??-6,drag:c.drag??.5,alpha:c.alpha??1,fadeIn:c.fadeIn??.04,hold:c.hold??.35})}function F(e,t,n,r,i,a,o=.4,c={}){s.emit({pos:e,vel:t,life:n,size:r,sizeEnd:i,color:a,colorEnd:a,gravity:c.gravity??.35,drag:c.drag??1.4,alpha:o,fadeIn:c.fadeIn??.12,hold:c.hold??.4})}function I(e,t,n,r,i={}){let o=i.speed??5.5;for(let s=0;s<n;s++)N(t,i.spread??62,te),k.copy(e).addScaledVector(t,.02),A.copy(te).multiplyScalar(o*a(.4,1.25)),A.y+=a(.2,1.4),P(k.clone(),A.clone(),a(.16,.45),a(.035,.085),.005,r,[r[0]*.3,r[1]*.15,.02],{gravity:-11,drag:1.2,fadeIn:.02,hold:.2})}function ne(e,t,n=`concrete`){let r=t||Vu;if(n===`metal`){h(`metal`,e,r,.3),I(e,r,10,[3.2,1.8,.65],{speed:7.5,spread:68});for(let t=0;t<2;t++)k.copy(e).addScaledVector(r,.1),F(k.clone(),A.copy(r).multiplyScalar(a(.3,.9)).add(j.set(a(-.3,.3),a(.2,.6),a(-.3,.3))).clone(),a(.4,.8),.16,.7,[.16,.15,.14],.18,{gravity:.4,drag:1.5})}else if(n===`sand`){h(`sand`,e,r,.4);for(let t=0;t<6;t++)N(r,55,te),k.copy(e).addScaledVector(r,.05),A.copy(te).multiplyScalar(a(.5,1.6)),F(k.clone(),A.clone(),a(.45,1),a(.18,.3),a(.7,1.2),[.34,.27,.18],.3,{gravity:-.4,drag:2.2,fadeIn:.1,hold:.3})}else{h(`concrete`,e,r,.34),I(e,r,4,[2.4,1.5,.7],{speed:4,spread:55});for(let t=0;t<4;t++)N(r,50,te),k.copy(e).addScaledVector(r,.05),A.copy(te).multiplyScalar(a(.4,1.3)),A.y+=.2,F(k.clone(),A.clone(),a(.5,1),a(.16,.28),a(.6,1.1),[.42,.4,.37],.3,{gravity:-.2,drag:2.4,fadeIn:.1,hold:.3});for(let t=0;t<4;t++)N(r,70,te),k.copy(e).addScaledVector(r,.03),A.copy(te).multiplyScalar(a(1.5,4)),A.y+=a(.4,1.2),F(k.clone(),A.clone(),a(.4,.8),a(.04,.08),.03,[.1,.1,.1],.6,{gravity:-9,drag:.5})}}function re(e,t,n={}){let r=t||Vu,i=n.color||[2.8,1.5,.55];I(e,r,n.count??7,i,{speed:5,spread:70}),k.copy(e).addScaledVector(r,.12),P(k.clone(),k.copy(r).multiplyScalar(.6).clone(),.14,.65,.1,i,[i[0]*.3,i[1]*.2,.05],{gravity:0,drag:2,fadeIn:.01,hold:.2})}function ie(e,t={}){let n=t.color||[2.8,1.25,.4];v(e,t.flashColor??0xff7a40,t.big?200:65,.18,t.big?26:14);let r=t.big?40:18;for(let i=0;i<r;i++)te.set(a(-1,1),a(-.3,1),a(-1,1)).normalize(),k.copy(e),A.copy(te).multiplyScalar(a(1,t.big?7:4)),A.y+=a(.5,2.2),P(k.clone(),A.clone(),a(.25,.7),a(.09,.25),.01,n,[.25,.08,.03],{gravity:-4,drag:1.3,hold:.25});for(let n=0;n<(t.big?18:7);n++)te.set(a(-1,1),a(-.2,1),a(-1,1)).normalize(),k.copy(e).addScaledVector(te,.3),A.copy(te).multiplyScalar(a(.3,1.4)),F(k.clone(),A.clone(),a(.8,1.8),a(.4,.7),a(1.4,2.4),[.1,.1,.11],.35,{gravity:.6,drag:1.8})}function ae(e,t={}){let n=t.scale??1,r=e.clone();v(r,0xffa04a,320*n,.3,48*n);let i=w[E];E=(E+1)%w.length,i.active=!0,i.life=0,i.max=.55,i.radius=7.5*n,i.strength=1,i.mesh.visible=!0,i.mesh.position.set(r.x,.12,r.z),i.mesh.scale.setScalar(.6),i.mat.opacity=.75;let o=D[O];O=(O+1)%D.length,o.active=!0,o.life=0,o.max=.24,o.radius=2.5*n,o.mesh.visible=!0,o.mesh.position.copy(r),o.mesh.scale.setScalar(.5),o.mat.opacity=.9;for(let e=0;e<46;e++){let e=Math.random()*Math.PI*2,t=a(.15,1);te.set(Math.cos(e)*a(.2,1),t,Math.sin(e)*a(.2,1)).normalize(),k.copy(r).addScaledVector(te,a(.1,.6)*n),A.copy(te).multiplyScalar(a(2,8)*n),A.y+=a(.5,2.5),P(k.clone(),A.clone(),a(.22,.65),a(.7,1.6)*n,a(.2,.5)*n,[3.4,1.5,.4],[.45,.08,.01],{gravity:-1.5,drag:2.2,hold:.3})}for(let e=0;e<56;e++)te.set(a(-1,1),a(.05,1),a(-1,1)).normalize(),k.copy(r).addScaledVector(te,.2),A.copy(te).multiplyScalar(a(5,17)*Math.sqrt(n)),P(k.clone(),A.clone(),a(.35,1),a(.035,.09),.006,[3.2,1.7,.6],[1,.25,.03],{gravity:-12,drag:.8,hold:.2});for(let e=0;e<24;e++){let e=Math.random()*Math.PI*2;te.set(Math.cos(e),a(.1,1),Math.sin(e)).normalize(),k.copy(r).addScaledVector(te,a(.2,1.5)*n),A.copy(te).multiplyScalar(a(.5,2.2)*n),A.y+=a(.8,2.4),F(k.clone(),A.clone(),a(1.4,3.2),a(.7,1.3)*n,a(2.5,4.5)*n,[.12,.1,.085],.45,{gravity:.5,drag:1.5,fadeIn:.15,hold:.35})}r.y<3.5&&h(`scorch`,new V(r.x,.065,r.z),Vu,4.2*n)}function oe(e,t){for(let n=0;n<10;n++){let n=Math.random()*Math.PI*2;k.set(e.x+Math.cos(n)*.35,.08+Math.random()*.25,e.z+Math.sin(n)*.35),A.set(Math.cos(n)*a(.8,2),a(.1,.5),Math.sin(n)*a(.8,2)).addScaledVector(t,-a(.5,2.5)),F(k.clone(),A.clone(),a(.45,.9),a(.4,.65),a(1.2,2),[.3,.26,.2],.28,{gravity:.1,drag:2.2,fadeIn:.05,hold:.3})}for(let n=0;n<12;n++)k.set(e.x+a(-.5,.5),a(.1,1.8),e.z+a(-.5,.5)),A.copy(t).multiplyScalar(-a(1,4)),A.y+=a(-.2,.5),P(k.clone(),A.clone(),a(.2,.45),a(.05,.12),.01,[.3,1.6,1.9],[.04,.2,.28],{gravity:0,drag:1.5,hold:.2})}function L(e,t={}){let n=t.color||[.4,1.8,2.1],r=t.count??14;for(let t=0;t<r;t++)te.set(a(-1,1),a(0,1),a(-1,1)).normalize(),k.copy(e),A.copy(te).multiplyScalar(a(.6,2.2)),P(k.clone(),A.clone(),a(.3,.7),a(.05,.12),.01,n,[n[0]*.2,n[1]*.2,n[2]*.2],{gravity:.5,drag:1.8,hold:.3})}function se(e,t){if(r&&n){let e=r.domElement.height/(2*Math.tan(kt.degToRad(n.fov)*.5));o.mat.uniforms.uScale.value=e,s.mat.uniforms.uScale.value=e}o.update(e),s.update(e);for(let t of c){if(!t.active)continue;t.travel+=t.speed*e;let n=t.travel/t.dist;if(n>=1){t.active=!1,t.mesh.visible=!1;continue}let r=Math.max(0,n-t.segLen/t.dist),i=Math.max(.05,(n-r)*t.dist);k.copy(t.from).addScaledVector(t.dir,r*t.dist),A.copy(t.from).addScaledVector(t.dir,n*t.dist),t.mesh.position.copy(k).add(A).multiplyScalar(.5),t.mesh.scale.set(t.radius,i,t.radius),n>.85&&(t.mat.opacity=Math.max(0,(1-n)/.15)*.95)}for(let t of g){if(t.life<=0)continue;if(t.life-=e,t.life<=0){t.light.intensity=0;continue}let n=t.life/t.max;t.light.intensity=t.intensity*n*n}for(let t of y)t.active&&(t.life-=e,t.life<=0?(t.active=!1,t.mesh.visible=!1):t.rest||(t.vel.y-=13*e,t.mesh.position.addScaledVector(t.vel,e),t.mesh.rotation.x+=t.spin.x*e,t.mesh.rotation.y+=t.spin.y*e,t.mesh.rotation.z+=t.spin.z*e,t.mesh.position.y<.035&&(t.mesh.position.y=.035,Math.abs(t.vel.y)>.8?(t.vel.y=-t.vel.y*.32,t.vel.x*=.55,t.vel.z*=.55,t.spin.multiplyScalar(.5)):(t.vel.set(0,0,0),t.spin.set(0,0,0),t.rest=!0))));for(let t of w){if(!t.active)continue;t.life+=e;let n=t.life/t.max;if(n>=1){t.active=!1,t.mesh.visible=!1;continue}let r=.6+t.radius*(1-(1-n)**2.2);t.mesh.scale.set(r,r,r),t.mat.opacity=.75*(1-n)*(1-n)}for(let t of D){if(!t.active)continue;t.life+=e;let n=t.life/t.max;if(n>=1){t.active=!1,t.mesh.visible=!1;continue}let r=.5+t.radius*n**.55;t.mesh.scale.setScalar(r),t.mat.opacity=.9*(1-n)}}return{update:se,tracer:d,impact:ne,enemyHit:re,enemyDeath:ie,explosion:ae,dash:oe,shell:C,decal:h,flash:v,burst:L,sparks:I}}var qu=new V;function Ju(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;qu.copy(t),qu[r]=0,qu.normalize();let l=.5*o/(o+s),u=1-qu.angleTo(e)/c;return Math.sign(qu[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Yu=class e extends U{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Ju(m,c,`z`,`y`,i,n),f[a+1]=1-Ju(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Ju(m,c,`z`,`y`,i,n),f[a+1]=1-Ju(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Ju(m,c,`x`,`z`,i,e),f[a+1]=Ju(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Ju(m,c,`x`,`z`,i,e),f[a+1]=1-Ju(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Ju(m,c,`x`,`y`,i,e),f[a+1]=1-Ju(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Ju(m,c,`x`,`y`,i,e),f[a+1]=1-Ju(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Xu=Math.PI/180,Zu=(e,t,n)=>Math.max(t,Math.min(n,e)),Qu=(e,t,n)=>e+(t-e)*n,$u=e=>(e=Zu(e,0,1),e*e*(3-2*e)),ed=(e,t,n,r)=>Qu(e,t,1-Math.exp(-n*r));function td(e,t,n){let r=e.attributes.uv;for(let e=0;e<r.count;e++)r.setXY(e,r.getX(e)*t,r.getY(e)*n);return e}function nd(e,t,n,r=.01,i=2,a=1,o=1){let s=new Yu(e,t,n,i,r);return(a!==1||o!==1)&&td(s,a,o),s}function rd(e,t,n,r=12,i=1,a=1){let o=new ea(e,t,n,r);return o.rotateX(Math.PI/2),(i!==1||a!==1)&&td(o,i,a),o}function id(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.translate(128,128);let n=t.createRadialGradient(0,0,0,0,0,120);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.18,`rgba(255,236,180,0.95)`),n.addColorStop(.42,`rgba(255,160,70,0.55)`),n.addColorStop(1,`rgba(255,90,20,0)`),t.fillStyle=n,t.fillRect(-128,-128,256,256),t.globalCompositeOperation=`lighter`;for(let e=0;e<7;e++){t.save(),t.rotate(e/7*Math.PI*2+.2);let n=e%2?112:86,r=t.createLinearGradient(0,0,n,0);r.addColorStop(0,`rgba(255,240,200,0.95)`),r.addColorStop(.5,`rgba(255,170,80,0.45)`),r.addColorStop(1,`rgba(255,100,20,0)`),t.fillStyle=r,t.beginPath(),t.moveTo(0,-13),t.lineTo(n,0),t.lineTo(0,13),t.closePath(),t.fill(),t.restore()}let r=new Yi(e);return r.colorSpace=Ie,r}var ad={rifle:{id:`rifle`,slot:1,name:`VK-7`,nameEn:`VK-7 突击步枪`,mode:`AUTO`,modeLabel:`全自动`,magSize:30,reserveStart:150,reserveMax:270,rpm:720,damage:24,headMult:2,range:320,falloffStart:38,falloffEnd:120,falloffMin:.58,hipSpread:1.15*Xu,adsSpread:.22*Xu,bloomPerShot:.2*Xu,bloomMax:2.2*Xu,movePenalty:.45*Xu,reloadTime:2.05,recoilV:.29*Xu,recoilH:.14*Xu,kickZ:.032,kickPitch:.017,kickYaw:.009,kickRoll:.012,tracerColor:[2.8,1.65,.65],shake:.05,shellVel:2.4,hipPos:new V(.255,-.245,-.5),adsPos:new V(0,-.175,-.442),hipRot:new dn(0,.055,-.018),zoom:.72,muzzle:new V(0,.048,-.95),sightY:.174},pistol:{id:`pistol`,slot:2,name:`M9`,nameEn:`M9 重手枪`,mode:`SEMI`,modeLabel:`半自动`,magSize:8,reserveStart:40,reserveMax:72,rpm:340,damage:58,headMult:2.2,range:240,falloffStart:25,falloffEnd:85,falloffMin:.55,hipSpread:.85*Xu,adsSpread:.12*Xu,bloomPerShot:.55*Xu,bloomMax:2.8*Xu,movePenalty:.35*Xu,reloadTime:1.5,recoilV:1.15*Xu,recoilH:.35*Xu,kickZ:.055,kickPitch:.06,kickYaw:.02,kickRoll:.03,tracerColor:[2.9,1.7,.7],shake:.11,shellVel:2,hipPos:new V(.215,-.225,-.46),adsPos:new V(0,-.122,-.4),hipRot:new dn(0,.04,-.015),zoom:.8,muzzle:new V(0,.075,-.235),sightY:.122}};function od({camera:e,world:t,effects:n,audio:r}){let i=t.textures,a=new kn;a.name=`viewmodel-root`,e.add(a);let o=new va({map:i.brushed.map,normalMap:i.brushed.normalMap,normalScale:new B(.7,.7),color:5858157,metalness:.9,roughness:.4,envMapIntensity:1.15}),s=new va({map:i.brushed.map,normalMap:i.brushed.normalMap,normalScale:new B(.6,.6),color:2896956,metalness:.95,roughness:.36,envMapIntensity:1.2}),c=new va({color:1711651,roughness:.78,metalness:.14}),l=new va({color:1185048,roughness:.96,metalness:0}),u=new va({color:0xcf6a2d,roughness:.44,metalness:.35,emissive:7746574,emissiveIntensity:.4}),d=new va({color:397330,emissive:5234918,emissiveIntensity:2.2,roughness:.4}),f=new va({color:1051397,emissive:0xffa04a,emissiveIntensity:2.6,roughness:.4}),p=new va({color:1843237,roughness:.88,metalness:.06}),m=new va({color:2830906,roughness:.5,metalness:.55,envMapIntensity:.8}),h=new va({color:2239027,roughness:.92,metalness:.04}),g=new In(.95,.34,.2),_=id(),v=(e,t,n,r,i,a,o=0,s=0,c=0)=>{let l=new H(t,n);return l.position.set(r,i,a),l.rotation.set(o,s,c),l.castShadow=!1,l.receiveShadow=!1,e.add(l),l};function y(e,t,n,r,i,a,o){let s=new V().subVectors(n,t),c=new H(new ea(r,i,s.length(),12),a);if(c.position.copy(t).addScaledVector(s,.5),c.quaternion.setFromUnitVectors(new V(0,1,0),s.clone().normalize()),e.add(c),o){let n=new H(new ea(r*1.04,r*1.09,.045,12),o);n.position.copy(t).addScaledVector(s,.86),n.quaternion.copy(c.quaternion),e.add(n);let i=new H(new ea(r*1.14,r*1.1,.06,12),m);i.position.copy(t).addScaledVector(s,.2),i.quaternion.copy(c.quaternion),e.add(i)}return c}function b(e,t){let n=new kn;n.position.copy(e);let r=new Wr({map:_,color:0xffc07a,transparent:!0,opacity:.95,blending:2,depthTest:!1,depthWrite:!1,toneMapped:!0,fog:!1});r.color.multiplyScalar(2.2);let i=new ii(r);i.scale.set(t,t,1),i.renderOrder=20,n.add(i);let a=r.clone();a.color.setRGB(1.6,1.5,2.2);let o=new ii(a);return o.scale.set(t*.45,t*.45,1),o.renderOrder=21,n.add(o),n.visible=!1,{group:n,sprite:i,sprite2:o,mat:r,mat2:a,size:t}}function x(){let e=new kn;v(e,nd(.096,.105,.34,.013,3,2,2),o,0,.04,-.08),v(e,nd(.084,.066,.24,.011,2,2,2),s,0,-.026,-.055),v(e,new U(.02,.035,.22),o,-.05,.055,-.1),v(e,new U(.004,.012,.06),S(),-.061,.04,-.14),v(e,new U(.05,.014,.54),s,0,.103,-.16);for(let t=0;t<11;t++)v(e,new U(.054,.009,.018),s,0,.113,-.37+t*.042);v(e,nd(.082,.088,.34,.015,2,2,2),o,0,.036,-.44);for(let t of[-1,1])for(let n=0;n<4;n++)v(e,new U(.004,.032,.055),s,t*.042,.044,-.33-n*.075);v(e,new U(.066,.01,.2),c,0,-.014,-.435),v(e,new U(.086,.011,.045),u,0,.032,-.565),v(e,rd(.013,.013,.36,14,2,2),s,0,.048,-.76),v(e,rd(.024,.024,.11,14),o,0,.048,-.655),v(e,rd(.03,.03,.09,14),o,0,.048,-.885);for(let t of[-.855,-.885,-.915])v(e,new sa(.031,.005,6,16),s,0,.048,t);v(e,rd(.019,.019,.18,12),s,0,.035,.16),v(e,nd(.058,.105,.15,.016,2,1.5,1.5),c,0,.015,.25),v(e,new U(.064,.115,.022),l,0,.008,.335),v(e,new U(.062,.014,.1),u,0,.062,.26),v(e,nd(.046,.15,.062,.013,2),c,0,-.135,.07,-.28),v(e,new U(.05,.085,.012),l,0,-.125,.041,-.28);for(let t=0;t<4;t++)v(e,new U(.047,.006,.014),l,0,-.085-t*.03,.104+t*.009,-.28);v(e,new U(.012,.007,.08),s,0,-.105,.01),v(e,new U(.008,.045,.008),s,0,-.083,.043),v(e,nd(.01,.03,.012,.004,2),s,0,-.08,.004,.25);let t=new kn;t.position.set(0,-.072,-.06),e.add(t),v(t,nd(.056,.185,.092,.011,2,1.5,1.5),c,0,-.085,.005,.12),v(t,new U(.06,.014,.1),u,0,-.178,.017,.12),v(t,new U(.058,.028,.094),s,0,-.028,0,.12);for(let e=0;e<3;e++)v(t,new U(.058,.006,.07),s,0,-.085-e*.03,.02+e*.004,.12);v(e,new U(.006,.032,.075),s,.0505,.07,-.05);let n=v(e,new U(.008,.022,.062),s,.053,.072,-.052);v(e,new U(.04,.014,.022),s,-.012,.094,.06),v(e,nd(.064,.024,.12,.006,2),s,0,.123,-.045),v(e,new U(.009,.082,.052),s,-.032,.175,-.05),v(e,new U(.009,.082,.052),s,.032,.175,-.05),v(e,new U(.073,.009,.052),s,0,.22,-.05),v(e,new U(.06,.007,.03),s,0,.134,-.086),v(e,new U(.008,.028,.014),s,-.032,.14,-.023),v(e,new U(.008,.028,.014),s,.032,.14,-.023);let r=new di({map:i.reticleHolo,transparent:!0,opacity:.95,blending:1,depthTest:!1,depthWrite:!1,side:2,toneMapped:!0,fog:!1});r.color.copy(g);let a=new H(new ia(.034,.034),r);a.position.set(0,.175,-.058),a.renderOrder=18,e.add(a);let f=new H(new ia(.056,.072),new di({color:new In(.12,.35,.38),transparent:!0,opacity:.1,blending:2,depthWrite:!1,side:2,fog:!1}));f.position.set(0,.176,-.066),f.renderOrder=17,e.add(f);let _=document.createElement(`canvas`);_.width=160,_.height=52;let x=_.getContext(`2d`),C=new Yi(_);C.colorSpace=Ie,C.anisotropy=4;let w=new di({map:C,transparent:!0,blending:2,depthWrite:!1,toneMapped:!0});w.color.setRGB(1.35,1.35,1.35);let T=new H(new ia(.09,.029),w);T.position.set(-.0495,.062,-.02),T.rotation.y=-Math.PI/2,T.renderOrder=3,e.add(T),v(e,rd(.017,.017,.1,12),s,-.052,.014,-.46),v(e,new $i(.013,12),d,-.052,.014,-.512,0,Math.PI,0),v(e,new U(.004,.012,.15),u,-.042,.073,-.34),v(e,new U(.004,.012,.15),u,.042,.073,-.34),v(e,new U(.03,.006,.02),d,0,.135,-.14),v(e,new U(.01,.02,.02),s,0,.112,-.4),v(e,nd(.066,.095,.078,.024,2),p,.004,-.125,.077,-.1),v(e,nd(.05,.045,.05,.018,2),m,.028,-.11,.085,-.1,0,.25),v(e,nd(.028,.03,.076,.011,2),p,-.03,-.103,.04,.1,0,.08),v(e,nd(.028,.03,.076,.011,2),p,-.032,-.133,.037,.1,-.03,.04),v(e,nd(.028,.03,.07,.011,2),p,-.031,-.163,.033,.1,-.06,0);for(let t of[-.103,-.133,-.163])v(e,nd(.012,.022,.05,.006,2),m,-.046,t-.004,.037);v(e,nd(.026,.042,.03,.011,2),p,.04,-.09,.062,.15,.2,.35),y(e,new V(.14,-.37,.29),new V(.015,-.155,.12),.036,.05,h,u),v(e,nd(.072,.05,.11,.016,2),p,-.002,-.034,-.43),v(e,nd(.02,.062,.112,.009,2),p,-.044,-.003,-.43,0,0,.25),v(e,nd(.02,.046,.07,.009,2),p,.044,-.006,-.405,0,0,-.25),v(e,nd(.06,.018,.065,.008,2),m,0,-.06,-.43);for(let t=0;t<3;t++)v(e,nd(.012,.03,.05,.006,2),m,-.054,.025,-.47+t*.04,0,0,.25);y(e,new V(-.17,-.36,.2),new V(-.025,-.072,-.37),.036,.05,h,u);let E=b(new V(0,.048,-.94),.36);return e.add(E.group),{group:e,mag:t,magBase:t.position.clone(),bolt:n,boltBaseZ:n.position.z,muzzle:new V(0,.048,-.94),flash:E,sc:_,sctx:x,sTex:C,reticle:a,retMat:r}}function S(){return s}function C(){let e=new kn;v(e,nd(.04,.052,.2,.009,2,2,2),o,0,.07,-.06);for(let t of[-1,1])for(let n=0;n<5;n++)v(e,new U(.002,.038,.008),s,t*.0205,.072,.015+n*.015);v(e,new U(.042,.012,.05),u,0,.099,-.145),v(e,new U(.01,.012,.2),s,0,.045,-.06),v(e,rd(.01,.01,.06,12),s,0,.075,-.195),v(e,new U(.026,.016,.055),s,0,.05,-.2),v(e,nd(.036,.036,.16,.008,2),c,0,.032,-.045),v(e,new U(.026,.018,.06),s,0,.013,-.165),v(e,rd(.014,.014,.055,12),s,0,.012,-.2),v(e,new $i(.011,12),f,0,.012,-.229,0,Math.PI,0),v(e,new U(.01,.007,.07),s,0,-.03,.018),v(e,new U(.007,.048,.007),s,0,-.006,.05),v(e,nd(.01,.03,.012,.004,2),s,0,-.008,.014,.22),v(e,nd(.038,.135,.056,.014,2),c,0,-.065,.055,-.2),v(e,nd(.04,.1,.012,.006,2),l,0,-.07,.086,-.2),v(e,nd(.04,.1,.012,.006,2),l,0,-.07,.024,-.2),v(e,new U(.004,.024,.03),u,-.021,-.07,.055,-.2);for(let t=0;t<4;t++)v(e,new U(.041,.005,.013),l,0,-.03-t*.03,.086+t*.006,-.2);v(e,nd(.012,.032,.022,.004,2),s,0,.078,.065,.35),v(e,new U(.03,.008,.018),s,0,.048,.035);let t=new kn;t.position.set(0,-.122,.08),e.add(t),v(t,new U(.042,.022,.06),s,0,0,0,-.2),v(t,new U(.046,.009,.066),u,0,-.015,.004,-.2),v(e,nd(.04,.015,.075,.005,2),s,0,.103,-.042),v(e,new U(.006,.032,.032),s,-.017,.124,-.056),v(e,new U(.006,.032,.032),s,.017,.124,-.056),v(e,new U(.04,.006,.032),s,0,.142,-.056),v(e,new U(.036,.005,.02),s,0,.108,0),v(e,new U(.006,.012,.01),d,.014,.099,.03),v(e,new U(.006,.012,.01),d,.014,.099,.048);let n=new di({map:i.reticlePistol,transparent:!0,opacity:.95,blending:1,depthTest:!1,depthWrite:!1,side:2,toneMapped:!0,fog:!1});n.color.copy(g);let r=new H(new ia(.027,.027),n);r.position.set(0,.124,-.062),r.renderOrder=18,e.add(r);let a=new H(new ia(.036,.042),new di({color:new In(.12,.35,.38),transparent:!0,opacity:.1,blending:2,depthWrite:!1,side:2,fog:!1}));a.position.set(0,.124,-.068),a.renderOrder=17,e.add(a),v(e,nd(.07,.09,.075,.024,2),p,.003,-.072,.088,-.18),v(e,nd(.052,.042,.05,.016,2),m,.028,-.058,.092,-.18,0,.25),v(e,nd(.068,.027,.03,.011,2),p,-.002,-.045,.006,.05),v(e,nd(.068,.027,.03,.011,2),p,-.002,-.075,.004,.05),v(e,nd(.066,.027,.03,.011,2),p,-.002,-.105,.002,.05);for(let t of[-.045,-.075,-.105])v(e,nd(.022,.02,.03,.007,2),m,-.036,t-.004,.004);v(e,nd(.025,.036,.026,.01,2),p,.038,-.062,.06,.15,.2,.35),y(e,new V(.14,-.34,.24),new V(.018,-.105,.115),.034,.046,h,u),v(e,nd(.062,.082,.072,.022,2),p,-.036,-.072,.07,-.2,.1,.15),v(e,nd(.028,.062,.028,.01,2),p,-.022,-.042,0,0,0,.2),v(e,nd(.028,.06,.028,.01,2),p,-.026,-.076,-.002,0,0,.2),v(e,nd(.04,.022,.06,.01,2),m,-.052,-.07,.072,-.2,.1,.15),y(e,new V(-.16,-.34,.17),new V(-.04,-.105,.075),.034,.046,h,u);let _=b(new V(0,.075,-.235),.22);return e.add(_.group),{group:e,mag:t,magBase:t.position.clone(),bolt:null,boltBaseZ:0,muzzle:new V(0,.075,-.235),flash:_,reticle:r,retMat:n}}let w=x(),T=C();w.group.visible=!0,T.group.visible=!1,a.add(w.group),a.add(T.group);let E=new no(0xa9c2ff,1.15,2.8,2);E.position.set(-.32,.3,.1),e.add(E);let D={current:`rifle`,mode:`ready`,ads:0,reloadT:0,switchT:0,switchOut:.2,switchIn:.23,switchTo:null,switchSwapped:!1,fireTimer:0,bloom:0,spread:0,kickZ:0,kickPitch:0,kickYaw:0,kickRoll:0,boltBack:0,bobPhase:0,bobAmount:0,swayX:0,swayY:0,sprint:0,flashT:0,adsLock:0,emptyHandled:!1,ammo:{rifle:{mag:ad.rifle.magSize,reserve:ad.rifle.reserveStart},pistol:{mag:ad.pistol.magSize,reserve:ad.pistol.reserveStart}}};function ee(){return ad[D.current]}function O(){return D.current===`rifle`?w:T}function k(){return D.ammo[D.current]}function A(){let e=D.ammo.rifle,t=w.sctx;t.clearRect(0,0,w.sc.width,w.sc.height),t.save(),t.font=`900 30px Orbitron, sans-serif`,t.textBaseline=`alphabetic`,t.shadowColor=`#5ff2f6`,t.shadowBlur=8,t.fillStyle=e.mag<=5?`#ff8a4a`:`#9bfbff`,t.fillText(String(e.mag).padStart(2,`0`),6,36),t.shadowBlur=4,t.font=`500 17px "Share Tech Mono", monospace`,t.fillStyle=`#6fe6ea`,t.fillText(`|`+String(e.reserve).padStart(3,`0`),68,35),t.font=`600 10px Rajdhani, sans-serif`,t.fillStyle=`#ffb066`,t.fillText(`VK-7 // AUTO`,6,49),t.restore(),w.sTex.needsUpdate=!0}A();function j(){let e=ee(),t=k();return{id:D.current,def:e,mag:t.mag,reserve:t.reserve,mode:D.mode,reloading:D.mode===`reloading`,switching:D.mode===`switching`,ads:D.ads,aiming:D.ads>.55,spread:D.spread,bloom:D.bloom,reloadProgress:D.mode===`reloading`?D.reloadT/e.reloadTime:0,ammoAll:D.ammo}}function M(){D.current=`rifle`,D.mode=`ready`,D.ads=0,D.reloadT=0,D.switchT=0,D.switchTo=null,D.switchSwapped=!1,D.fireTimer=0,D.bloom=0,D.spread=0,D.kickZ=0,D.kickPitch=0,D.kickYaw=0,D.kickRoll=0,D.boltBack=0,D.bobPhase=0,D.bobAmount=0,D.swayX=0,D.swayY=0,D.sprint=0,D.flashT=0,D.adsLock=0,D.emptyHandled=!1,D.ammo.rifle.mag=ad.rifle.magSize,D.ammo.rifle.reserve=ad.rifle.reserveStart,D.ammo.pistol.mag=ad.pistol.magSize,D.ammo.pistol.reserve=ad.pistol.reserveStart,w.group.visible=!0,T.group.visible=!1,w.flash.group.visible=!1,T.flash.group.visible=!1,w.mag.position.copy(w.magBase),T.mag.position.copy(T.magBase),A(),I.onAmmo?.(j())}function N(){if(D.mode!==`ready`)return;let e=ee(),t=k();t.mag>=e.magSize||t.reserve<=0||(D.mode=`reloading`,D.reloadT=0,r?.reload?.(D.current))}function te(){D.mode===`reloading`&&(D.mode=`ready`)}function P(e){e!==D.current&&ad[e]&&D.mode!==`switching`&&(D.mode=`switching`,D.switchT=0,D.switchTo=e,D.switchSwapped=!1,D.ads=Math.min(D.ads,.15),r?.weaponSwitch?.())}function F(){let t=ee(),i=k();e.updateMatrixWorld(!0);let a=O(),o=new V;e.getWorldPosition(o);let s=new V(0,0,-1).applyQuaternion(e.getWorldQuaternion(new At)),c=new V(1,0,0).applyQuaternion(e.quaternion),l=new V(0,1,0).applyQuaternion(e.quaternion),u=ne(),d=u*Math.sqrt(Math.random()),f=Math.random()*Math.PI*2,p=s.clone().addScaledVector(c,Math.cos(f)*d).addScaledVector(l,Math.sin(f)*d).normalize(),m=a.muzzle.clone();a.group.localToWorld(m),i.mag--,D.fireTimer=60/t.rpm,D.bloom=Math.min(t.bloomMax,D.bloom+t.bloomPerShot),D.boltBack=1,D.flashT=.055;let h=a.flash;h.group.visible=!0;let g=h.size*(.85+Math.random()*.4);h.sprite.scale.set(g,g,1),h.sprite.material.rotation=Math.random()*Math.PI*2,h.sprite2.scale.set(g*.45,g*.45,1),n?.flash?.(m,0xffb066,D.ads>.5?36:55,.055,11);let _=1-D.ads*.35;D.kickZ+=t.kickZ*_,D.kickPitch+=t.kickPitch*_,D.kickYaw+=(Math.random()-.5)*2*t.kickYaw*_,D.kickRoll+=(Math.random()-.5)*2*t.kickRoll*_;let v=D.ads>.5?.72:1;I.onRecoil?.(t.recoilV*v*(.85+Math.random()*.3),t.recoilH*v*(Math.random()*2-1)*(.7+Math.random()*.6)),I.onShake?.(t.shake*(D.ads>.5?.6:1)),I.fireBullet?.({weaponId:t.id,def:t,origin:o,direction:p,muzzle:m,spread:u,damage:t.damage,headMult:t.headMult,range:t.range,falloffStart:t.falloffStart,falloffEnd:t.falloffEnd,falloffMin:t.falloffMin});let y=new V(.06,.075,-.03);a.group.localToWorld(y);let b=new V(1,0,0).applyQuaternion(e.quaternion),x=new V(0,1,0).applyQuaternion(e.quaternion),S=new V(0,0,1).applyQuaternion(e.quaternion),C=b.multiplyScalar(1.4+Math.random()*.9).addScaledVector(x,1.1+Math.random()*.8).addScaledVector(S,.35+Math.random()*.4).multiplyScalar(t.shellVel/2.4);n?.shell?.(y,C,{radius:t.id===`rifle`?.0105:.009,length:t.id===`rifle`?.06:.045}),r?.shoot?.(D.current,D.ads>.5),i.mag<=0&&i.reserve>0&&setTimeout(()=>{D.mode===`ready`&&D.ammo[D.current].mag===0&&N()},120),A(),I.onAmmo?.(j())}let I={fireBullet:null,onRecoil:null,onShake:null,onAmmo:null};function ne(){let e=ee(),t=k(),n=D.ads,r=Qu(e.hipSpread,e.adsSpread,n)+D.bloom*(1-.55*n);return r+=(I.movePenalty??0)*(1-n*.8),I.grounded||(r+=1.4*Xu),t.mag===0&&(r+=.5*Xu),r}function re(e){if(D.mode!==`ready`)return;ee();let t=k();D.fireTimer>0||(t.mag<=0?(e.firePressed&&r?.emptyMag?.(),t.reserve>0&&D.fireTimer<=0&&N()):F())}function ie(e,t){I.movePenalty=(t.moveAmount||0)*ee().movePenalty,I.grounded=t.grounded!==!1;let n=ee(),i=k();if(D.fireTimer=Math.max(0,D.fireTimer-e),D.flashT-=e,D.flashT<=0&&(O().flash.group.visible=!1),D.boltBack=Math.max(0,D.boltBack-e*18),D.bloom*=Math.exp(-e*(D.ads>.5?6.5:4.5)),D.bloom=Math.max(0,D.bloom-e*.08*Xu),D.mode===`reloading`&&(D.reloadT+=e,D.reloadT>=n.reloadTime)){let e=n.magSize-i.mag,t=Math.min(e,i.reserve);i.mag+=t,i.reserve-=t,D.mode=`ready`,D.reloadT=0,A(),r?.reloadEnd?.(D.current),I.onAmmo?.(j())}if(D.mode===`switching`){if(D.switchT+=e,!D.switchSwapped&&D.switchT>=D.switchOut){D.switchSwapped=!0;let e=O();e.group.visible=!1,D.current=D.switchTo;let t=O();t.group.visible=!0,D.switchTo=null,A(),r?.equip?.(D.current),I.onAmmo?.(j())}D.switchT>=D.switchOut+D.switchIn&&(D.mode=`ready`,D.switchT=0,D.switchTo=null)}t.switchTo&&t.switchTo!==D.current?(D.mode===`reloading`&&te(),D.mode===`ready`&&P(t.switchTo)):t.toggleWeapon&&D.mode!==`switching`&&(D.mode===`reloading`&&te(),D.mode===`ready`&&P(D.current===`rifle`?`pistol`:`rifle`)),t.reloadPressed&&D.mode===`ready`&&N();let a=ee();k(),D.mode===`ready`&&(a.mode===`AUTO`?t.fireHeld&&re(t):t.firePressed&&re(t));let o=t.adsHeld&&D.mode===`ready`&&!t.sprinting;D.ads=ed(D.ads,+!!o,o?11:13,e),D.ads<.001&&(D.ads=0),D.spread=ne();let s=t.sprinting&&(t.moveAmount||0)>.4&&D.ads<.2&&D.mode===`ready`?1:0;D.sprint=ed(D.sprint,s,10,e);let c=t.moveAmount||0,l=(t.grounded===!1?.2:1)*(1-D.ads*.82);c>.05&&(D.bobPhase+=e*(5.2+6.4*c)*(t.sprinting?.82:1)),D.bobAmount=ed(D.bobAmount,c,8,e);let u=t.lookDX||0,d=t.lookDY||0,f=1-D.ads*.75,p=Zu(u*.65,-.035,.035)*f,m=Zu(d*.65,-.03,.03)*f;D.swayX=ed(D.swayX,p,9,e),D.swayY=ed(D.swayY,m,9,e);let h=Math.exp(-e*12.5);D.kickZ*=h,D.kickPitch*=h,D.kickYaw*=h,D.kickRoll*=h;let g=O(),_=$u(D.ads),v=n.hipPos.clone().lerp(n.adsPos,_),y=new dn(Qu(n.hipRot.x,0,_),Qu(n.hipRot.y,0,_),Qu(n.hipRot.z,0,_));v.x-=D.swayX*.5,v.y+=D.swayY*.35,y.y+=D.swayX*1.1,y.x+=D.swayY*1.3;let b=performance.now()*.001,x=1-D.ads*.7;v.y+=Math.sin(b*1.25)*.0015*x,v.x+=Math.sin(b*.8+1.2)*.001*x,y.z+=Math.sin(b*.9)*.002*x;let S=(.0045+.0075*D.bobAmount)*l,C=Math.sin(D.bobPhase),w=Math.abs(Math.cos(D.bobPhase));if(v.x+=C*S,v.y-=w*S*.85,y.z+=C*S*.65,y.x+=Math.cos(D.bobPhase*2)*S*.25,t.grounded===!1&&(v.y+=.012,y.x+=.02),D.sprint>.001){let e=D.sprint;v.y-=.055*e,v.x-=.02*e,v.z+=.03*e,y.x-=.19*e,y.y+=.34*e,y.z+=.1*e}let T=0;if(D.mode===`reloading`){let e=Zu(D.reloadT/n.reloadTime,0,1);T=Math.sin(Math.PI*e),v.y-=.085*T,v.z+=.045*T,y.x-=.32*T,y.z+=.3*T,y.y+=.12*T;let t=0;e<.18?t=0:e<.46?t=$u((e-.18)/.28):e<.7?t=1:e<.9&&(t=1-$u((e-.7)/.2)),g.mag.position.y=g.magBase.y-t*(n.id===`rifle`?.17:.07),g.mag.position.z=g.magBase.z-t*.02,g.mag.rotation.x=-t*.35,e<.06&&r?.magOut?.(D.current)}else g.mag.position.copy(g.magBase),g.mag.rotation.x=0;if(D.mode===`switching`){let e;e=D.switchT<D.switchOut?$u(D.switchT/D.switchOut):1-$u((D.switchT-D.switchOut)/D.switchIn),v.y-=.36*e,v.z+=.05*e,y.x-=.6*e,y.z+=.22*e,y.y+=.1*e}v.z+=D.kickZ,y.x+=D.kickPitch,y.y+=D.kickYaw,y.z+=D.kickRoll,g.group.position.copy(v),g.group.rotation.copy(y),n.id===`rifle`&&g.bolt?g.bolt.position.z=g.boltBaseZ+D.boltBack*.035:n.id,g.reticle.visible=D.ads>.1,g.retMat.opacity=.35+.65*D.ads}return{defs:ad,state:D,root:a,models:{rifle:w,pistol:T},update:ie,hudState:j,get currentId(){return D.current},get adsBlend(){return D.ads},get zoomFactor(){return Qu(1,ee().zoom,D.ads)},get spread(){return D.spread},setContext(e){Object.assign(I,e)},addAmmo(e=30,t=8){let n=D.ammo;n.rifle.reserve=Math.min(ad.rifle.reserveMax,n.rifle.reserve+e),n.pistol.reserve=Math.min(ad.pistol.reserveMax,n.pistol.reserve+t),A(),I.onAmmo?.(j())},startReload:N,cancelReload:te,updateDisplay:A,currentSpread:ne,reset:M}}var sd=Math.PI/180,cd=(e,t,n)=>Math.max(t,Math.min(n,e)),ld=(e,t,n)=>e+(t-e)*n,ud=e=>(e=cd(e,0,1),e*e*(3-2*e)),dd=(e,t)=>e+Math.random()*(t-e),fd=new Map;function pd(e,t,n,r=.03,i=2){let a=`rb:${e}:${t}:${n}:${r}:${i}`,o=fd.get(a);return o||(o=new Yu(e,t,n,i,r),fd.set(a,o)),o}function md(e,t,n){let r=`b:${e}:${t}:${n}`,i=fd.get(r);return i||(i=new U(e,t,n),fd.set(r,i)),i}function hd(e,t,n,r=10){let i=`c:${e}:${t}:${n}:${r}`,a=fd.get(i);return a||(a=new ea(e,t,n,r),fd.set(i,a)),a}function gd(e,t,n,r=10){let i=`cz:${e}:${t}:${n}:${r}`,a=fd.get(i);return a||(a=new ea(e,t,n,r),a.rotateX(Math.PI/2),fd.set(i,a)),a}function _d(e,t=12,n=9){let r=`s:${e}:${t}:${n}`,i=fd.get(r);return i||(i=new oa(e,t,n),fd.set(r,i)),i}function G(e,t,n,r=0,i=0,a=0,o=0,s=0,c=0,l=!0){let u=new H(t,n);return u.position.set(r,i,a),u.rotation.set(o,s,c),u.castShadow=l,u.receiveShadow=!1,e.add(u),u}function vd(e,t,n,r,i,a,o=!0){let s=new V().subVectors(n,t),c=new H(pd(r,i,s.length(),Math.min(r,i)*.35,2),a);return c.position.copy(t).addScaledVector(s,.5),c.quaternion.setFromUnitVectors(new V(0,0,1),s.normalize()),c.castShadow=o,e.add(c),c}var yd={grunt:{id:`grunt`,name:`守卫步兵`,hp:70,radius:.42,height:2,eyeY:1.88,idleSpeed:.85,chaseSpeed:4,accel:2.4,aggro:36,attackMax:34,prefMin:5,prefMax:22,burst:3,shotDelay:.125,cdMin:1.9,cdMax:2.9,spread:2.3*sd,damage:6,hitRadius:.5,stagger:.16,armorColor:5397091,bodyColor:2567218,visorColor:0xff4b30,glowColor:0xff6a33,deathColor:[2.8,1.05,.4],tracerColor:[2.7,.85,.34],hits:[{y:1.88,r:.25,part:`head`,shadow:!1},{y:1.44,r:.35,part:`body`},{y:.78,r:.33,part:`legs`}]},elite:{id:`elite`,name:`重装督军`,hp:210,radius:.56,height:2.24,eyeY:2.1,idleSpeed:.7,chaseSpeed:2.9,accel:1.9,aggro:40,attackMax:38,prefMin:6,prefMax:24,burst:5,shotDelay:.1,cdMin:2,cdMax:2.7,spread:2*sd,damage:9,hitRadius:.55,stagger:.1,armorColor:7232584,bodyColor:2961461,visorColor:0xffc04a,glowColor:0xffa53d,deathColor:[3,1.4,.45],tracerColor:[2.9,1,.35],hits:[{y:2.1,r:.285,part:`head`,shadow:!1},{y:1.62,r:.42,part:`body`},{y:.86,r:.38,part:`legs`}]},boss:{id:`boss`,name:`熔炉 TITAN`,hp:1250,radius:1.02,height:3.8,eyeY:3.4,idleSpeed:0,chaseSpeed:1.85,accel:1.2,aggro:80,attackMax:46,prefMin:8,prefMax:20,burst:6,shotDelay:.115,cdMin:1.9,cdMax:2.4,spread:2.7*sd,damage:11,hitRadius:1.3,stagger:.02,armorColor:4867649,bodyColor:2237995,visorColor:0xff3a25,glowColor:0xff722f,deathColor:[3.2,1.2,.35],tracerColor:[3,.6,.25],enrageAt:.42,hits:[{y:3.42,r:.38,part:`head`,shadow:!1},{y:2.58,r:.86,part:`body`},{y:2.56,z:.6,r:.37,part:`core`},{y:1.25,r:.62,part:`legs`}]}};function bd(e,t,n,r,i=82){let a=e,o=t;for(let e=0;e<3;e++)for(let e=0;e<r.length;e++){let t=r[e];if(t.type===`box`){if(t.maxY<.4)continue;let e=cd(a,t.minX,t.maxX),r=cd(o,t.minZ,t.maxZ),i=a-e,s=o-r,c=i*i+s*s;if(c<n*n){if(c>1e-6){let e=Math.sqrt(c);a+=i/e*(n-e+.001),o+=s/e*(n-e+.001)}else{let e=a-t.minX,r=t.maxX-a,i=o-t.minZ,s=t.maxZ-o,c=Math.min(e,r,i,s);c===e?a=t.minX-n-.001:c===r?a=t.maxX+n+.001:o=c===i?t.minZ-n-.001:t.maxZ+n+.001}}}else if(t.type===`cyl`){if(t.maxY<.4)continue;let e=a-t.x,r=o-t.z,i=t.r+n,s=e*e+r*r;if(s<i*i){let n=Math.sqrt(Math.max(s,1e-6));a=t.x+e/n*(i+.001),o=t.z+r/n*(i+.001)}}}let s=Math.hypot(a,o);return s>i&&(a=a/s*i,o=o/s*i),[a,o]}function xd(e,t,n,r){let i=n;for(let a=0;a<r.length;a++){let o=r[a];if(o.type===`box`){let r=0,a=n;if(Math.abs(t.x)<1e-8){if(e.x<o.minX||e.x>o.maxX)continue}else{let n=(o.minX-e.x)/t.x,i=(o.maxX-e.x)/t.x;if(n>i){let e=n;n=i,i=e}if(r=Math.max(r,n),a=Math.min(a,i),r>a)continue}if(Math.abs(t.y)<1e-8){if(e.y<o.minY||e.y>o.maxY)continue}else{let n=(o.minY-e.y)/t.y,i=(o.maxY-e.y)/t.y;if(n>i){let e=n;n=i,i=e}if(r=Math.max(r,n),a=Math.min(a,i),r>a)continue}if(Math.abs(t.z)<1e-8){if(e.z<o.minZ||e.z>o.maxZ)continue}else{let n=(o.minZ-e.z)/t.z,i=(o.maxZ-e.z)/t.z;if(n>i){let e=n;n=i,i=e}if(r=Math.max(r,n),a=Math.min(a,i),r>a)continue}r>=0&&r<i&&(i=r)}else{let n=e.x-o.x,r=e.z-o.z,a=t.x*t.x+t.z*t.z;if(a<1e-9)continue;let s=2*(n*t.x+r*t.z),c=n*n+r*r-o.r*o.r,l=s*s-4*a*c;if(l<0)continue;let u=Math.sqrt(l),d=(-s-u)/(2*a);if(d<0&&(d=(-s+u)/(2*a)),d<0||d>=i)continue;let f=e.y+t.y*d;if(f<o.minY||f>o.maxY)continue;i=d}}return i}function Sd(e,t){let n=yd[e],r=new va({map:t.panel.map,normalMap:t.panel.normalMap,normalScale:new B(.6,.6),color:n.armorColor,roughness:.42,metalness:.78,envMapIntensity:.85}),i=new va({map:t.brushed.map,normalMap:t.brushed.normalMap,normalScale:new B(.5,.5),color:n.bodyColor,roughness:.5,metalness:.82,envMapIntensity:.75}),a=new va({color:1382686,roughness:.82,metalness:.28}),o=new va({color:1975081,roughness:.86,metalness:.12}),s=new va({color:1051142,emissive:n.glowColor,emissiveIntensity:2.6,roughness:.4}),c=new di({color:new In(n.visorColor)});return c.color.multiplyScalar(2.6),c.toneMapped=!0,{armor:r,body:i,joint:a,glove:o,glow:s,visor:c,baseGlow:2.6}}function Cd(e,t){let n=e===`elite`,r=new kn,i=new kn;i.position.y=1,r.add(i),G(r,pd(.34,.22,.24,.055),t.body,0,.97,0),G(r,pd(n?.4:.34,.14,.28,.04),t.armor,0,.9,.01),G(r,pd(.26,.09,.2,.03),t.joint,0,1.07,0);let a=[];for(let e of[-1,1]){let i=new kn;i.position.set(e*.145,.94,0),r.add(i),G(i,pd(.17,.42,.2,.05),t.body,0,-.21,0),G(i,_d(.085),t.joint,0,-.43,.025,0,0,0,!1),G(i,pd(.15,.4,.17,.045),t.body,0,-.64,.01),G(i,pd(.14,.16,.08,.03),t.armor,0,-.44,.09),G(i,pd(n?.2:.17,.12,.3,.04),t.joint,0,-.88,.06),G(i,pd(n?.19:.16,.08,.12,.025),t.armor,0,-.89,.19),G(i,pd(.05,.26,.14,.02),t.armor,e*.095,-.2,.02),a.push(i)}if(G(i,pd(.27,.17,.21,.04),t.joint,0,.06,0),G(i,pd(n?.34:.3,.2,.24,.045),t.body,0,.18,0),G(i,pd(n?.52:.46,.4,.31,.06),t.body,0,.44,.01),G(i,pd(n?.42:.36,.25,.11,.04),t.armor,0,.48,.17),G(i,pd(.2,.12,.065,.025),t.armor,0,.24,.13),G(i,pd(.28,.08,.22,.03),t.joint,0,.67,0),n&&(G(i,pd(.34,.1,.13,.03),t.armor,0,.6,.185),G(i,md(.2,.026,.015),t.glow,0,.63,.255,0,0,0,!1),G(i,md(.06,.06,.02),t.glow,.14,.36,.168,0,0,0,!1)),G(i,md(.035,.035,.02),t.glow,.1,.56,.224,0,0,0,!1),G(i,md(.1,.014,.012),t.glow,-.11,.36,.23,0,0,0,!1),G(i,pd(n?.38:.3,n?.4:.34,n?.2:.16,.045),t.armor,0,.45,-.2),G(i,md(.026,.19,.02),t.glow,-.1,.47,n?-.31:-.288,0,0,0,!1),G(i,md(.026,.19,.02),t.glow,.1,.47,n?-.31:-.288,0,0,0,!1),n)for(let e of[-1,1])G(i,hd(.045,.055,.34,8),t.joint,e*.13,.72,-.21),G(i,md(.05,.02,.05),t.glow,e*.13,.9,-.21,0,0,0,!1);else G(i,hd(.04,.045,.22,8),t.joint,.09,.69,-.2);for(let e of[-1,1])G(i,_d(n?.1:.085),t.joint,e*.3,.59,0,0,0,0,!1),G(i,pd(n?.26:.21,n?.2:.17,n?.3:.25,.06),t.armor,e*(n?.385:.355),n?.66:.635,0),n&&(G(i,pd(.27,.1,.32,.045),t.armor,e*.405,.76,0,0,0,-e*.12),G(i,md(.015,.07,.2,0),t.glow,e*.53,.68,0,0,0,0,!1));let o=new kn;o.position.set(0,.74,.02),i.add(o),G(o,hd(.055,.065,.09,8),t.joint,0,.01,-.01,0,0,0,!1),G(o,pd(.25,.24,.25,.07),t.armor,0,.15,0),G(o,pd(.17,.13,.055,.025),t.body,0,.11,.125),G(o,md(.185,.04,.03),t.visor,0,.162,.143,0,0,0,!1),G(o,pd(.21,.035,.1,.015),t.armor,0,.21,.1),G(o,pd(n?.1:.08,.04,.2,.02),t.body,0,.28,-.01),n?(G(o,pd(.2,.05,.08,.02),t.armor,0,.02,.1,.3,0,0),G(o,md(.02,.16,.05),t.glow,.11,.28,-.04,0,0,0,!1)):(G(o,md(.012,.16,.012),t.joint,-.09,.36,-.05,0,0,0,!1),G(o,md(.028,.028,.028),t.glow,-.09,.45,-.05,0,0,0,!1));for(let e of[-1,1])G(o,hd(.045,.045,.04,10),t.joint,e*.135,.15,0,0,0,Math.PI/2,!1);let s=new kn;s.position.set(.16,.42,.28),n&&s.scale.setScalar(1.22),i.add(s),G(s,pd(.075,.125,.52,.025),t.body,0,0,.14),G(s,pd(.065,.08,.24,.02),t.armor,0,.015,.34),G(s,gd(.022,.022,.32,8),t.joint,0,.025,.53),G(s,gd(.036,.036,.09,8),t.joint,0,.025,.71),G(s,pd(.058,.1,.2,.025),t.body,0,-.025,-.11),G(s,pd(.05,.17,.08,.02),t.joint,0,-.115,.1,.22,0,0),G(s,pd(.036,.04,.14,.012),t.joint,0,.085,.17),G(s,md(.01,.022,.17),t.glow,-.04,.045,.32,0,0,0,!1),G(s,md(.01,.022,.1),t.glow,.04,.045,.15,0,0,0,!1),n&&(G(s,pd(.09,.1,.26,.02),t.armor,0,0,.36),G(s,gd(.012,.012,.3,6),t.glow,.035,.075,.42,0,0,0,!1),G(s,gd(.012,.012,.3,6),t.glow,-.035,.075,.42,0,0,0,!1));let c=new On;c.position.set(0,.025,.78),s.add(c);let l=new V(.17,.34,.36),u=new V(-.04,.33,.43),d=new V(.4,.26,.15),f=new V(-.33,.24,.19),p=n?.16:.13;return vd(i,new V(.31,.57,-.01),d,p,p,t.body),vd(i,d,l,p*.88,p*.88,t.joint),vd(i,new V(-.31,.57,-.01),f,p,p,t.body),vd(i,f,u,p*.88,p*.88,t.joint),G(i,_d(p*.55),t.armor,d.x,d.y,d.z,0,0,0,!1),G(i,_d(p*.55),t.armor,f.x,f.y,f.z,0,0,0,!1),G(i,pd(n?.14:.11,.11,.14,.04),t.glove,l.x,l.y,l.z),G(i,pd(n?.14:.11,.11,.14,.04),t.glove,u.x,u.y,u.z),G(i,md(.018,.05,.12),t.glow,-.465,.64,0,0,0,0,!1),{model:r,torso:i,legs:a,head:o,gunRoot:s,muzzles:[c],baseMuzzleLocal:c.position.clone()}}function wd(e){let t=new kn,n=new kn;n.position.y=2,t.add(n),G(t,pd(1.02,.42,.64,.12),e.body,0,1.82,0),G(t,pd(.7,.26,.5,.08),e.joint,0,1.6,0),G(t,pd(.5,.32,.14,.05),e.armor,0,1.8,.34);let r=[];for(let n of[-1,1]){let i=new kn;i.position.set(n*.56,1.65,0),t.add(i),G(i,pd(.38,.74,.45,.09),e.body,0,-.36,0),G(i,_d(.21),e.joint,0,-.76,.03),G(i,pd(.32,.68,.36,.08),e.body,0,-1.1,.03),G(i,pd(.27,.3,.16,.05),e.armor,0,-.78,.19),G(i,pd(.42,.2,.72,.06),e.joint,0,-1.52,.11),G(i,pd(.38,.14,.3,.04),e.armor,0,-1.5,.38),G(i,hd(.045,.045,.5,8),e.joint,n*.2,-1.12,-.16,.18,0,0),G(i,md(.06,.02,.06),e.glow,n*.23,-.96,.2,0,0,0,!1),r.push(i)}G(n,pd(.66,.34,.52,.1),e.joint,0,.05,0),G(n,md(.5,.06,.5),e.glow,0,.19,0,0,0,0,!1),G(n,pd(1.55,1.05,.95,.14),e.body,0,.58,0),G(n,pd(.58,.78,.2,.07),e.armor,-.45,.62,.47),G(n,pd(.58,.78,.2,.07),e.armor,.45,.62,.47),G(n,pd(1.2,.18,.22,.05),e.armor,0,1.02,.42),G(n,pd(1.25,.16,.86,.05),e.armor,0,1.12,.02);{let t=new H(new sa(.36,.085,8,24),e.joint);t.position.set(0,.58,.55),n.add(t);let r=new H(new sa(.27,.028,6,24),e.glow);r.position.set(0,.58,.6),n.add(r);let i=new H(_d(.2,16,12),e.glow);i.position.set(0,.58,.59),i.scale.z=.6,n.add(i),G(n,pd(.05,.9,.05,.01),e.joint,0,.58,.62,0,0,0,!1)}for(let t=0;t<5;t++)G(n,md(.11,.16,.02),t%2?e.glow:e.body,-.78+t*.14,.98,.535,0,0,.5,!1);G(n,pd(1,.72,.42,.09),e.armor,0,.62,-.6);for(let t of[-1,0,1])G(n,hd(.1,.13,.55,10),e.joint,t*.3,1.08,-.66),G(n,md(.14,.03,.14),e.glow,t*.3,1.35,-.66,0,0,0,!1);G(n,md(.6,.05,.04),e.glow,0,.76,-.82,0,0,0,!1);let i=[];for(let t of[-1,1]){G(n,pd(.58,.56,.68,.11),e.armor,t*1.02,.82,0),G(n,_d(.23),e.joint,+t,.6,.05,0,0,0,!1),G(n,pd(.34,.5,.4,.08),e.body,t*1.08,.4,.2,-.25,0,0),G(n,pd(.42,.42,.62,.09),e.body,t*1.08,.32,.52),G(n,pd(.46,.18,.4,.05),e.armor,t*1.08,.52,.5),G(n,gd(.15,.16,.9,12),e.joint,t*1.08,.32,.98),G(n,gd(.19,.19,.16,12),e.armor,t*1.08,.32,1.1),G(n,gd(.17,.17,.1,12),e.armor,t*1.08,.32,1.28),G(n,md(.1,.1,.12),e.glow,t*1.08,.32,1.35,0,0,0,!1);for(let r=0;r<3;r++)G(n,gd(.165,.165,.035,12),e.glow,t*1.08,.32,.82+r*.13,0,0,0,!1);let r=new On;r.position.set(t*1.08,.32,1.4),n.add(r),i.push(r),G(n,md(.06,.38,.06),e.joint,t*1.3,1.35,-.1,0,0,t*.25,!1),G(n,md(.1,.1,.1),e.glow,t*1.36,1.54,-.1,0,0,0,!1)}G(n,md(.03,.2,.4),e.glow,-1.33,.85,.1,0,0,0,!1),G(n,md(.03,.2,.4),e.glow,1.33,.85,.1,0,0,0,!1);let a=new kn;a.position.set(0,1.25,.12),n.add(a),G(a,hd(.16,.2,.14,10),e.joint,0,.02,-.04,0,0,0,!1),G(a,pd(.44,.36,.46,.09),e.armor,0,.14,0),G(a,pd(.3,.18,.07,.03),e.body,0,.1,.235),G(a,md(.32,.055,.035),e.visor,0,.165,.262,0,0,0,!1),G(a,pd(.48,.065,.22,.03),e.armor,0,.32,.06),G(a,md(.06,.24,.06),e.joint,-.2,.42,-.06,0,0,.15,!1),G(a,md(.08,.08,.08),e.glow,-.22,.56,-.06,0,0,0,!1);for(let t of[-1,1])G(a,hd(.075,.075,.07,10),e.joint,t*.24,.14,0,0,0,Math.PI/2,!1);return{model:t,torso:n,legs:r,head:a,gunRoot:n,muzzles:i,baseMuzzleLocal:new V(0,.32,1.4)}}var Td=class{constructor(e,t,n,r,i={}){this.mgr=e,this.type=t,this.def=yd[t],this.isBoss=t===`boss`;let[a,o]=bd(n,r,this.def.radius+.1,e.colliders,81);this.pos=new V(a,0,o),this.home=new B(a,o),this.yaw=i.yaw??Math.random()*Math.PI*2,this.hp=this.def.hp,this.alive=!0,this.alerted=!!i.alerted,this.state=this.alerted?`combat`:`idle`,this.radius=this.def.radius,this.velocity=new B,this.walkPhase=Math.random()*Math.PI*2,this.moveAmount=0,this.wanderTimer=dd(1,4),this.wanderTarget=new B(a,o),this.los=!1,this.losTimer=Math.random()*.15,this.alertTimer=0,this.cooldown=dd(.4,1.2),this.burstLeft=0,this.burstTimer=0,this.strafeDir=Math.random()<.5?-1:1,this.strafeTimer=dd(1.4,2.8),this.gunRecoil=0,this.stagger=0,this.flash=0,this.deathT=0,this.remove=!1,this.bossBooms=0,this.shockCd=4,this.enraged=!1,this.muzzleIndex=0,this.lookWobble=Math.random()*Math.PI*2,this.wasBossRoared=!1;let s=e.typeMats[t];this.mats={armor:s.armor.clone(),body:s.body.clone(),joint:s.joint,glove:s.glove,glow:s.glow,visor:s.visor};let c=t===`boss`?wd(this.mats):Cd(t,this.mats);this.model=c.model,this.torso=c.torso,this.legs=c.legs,this.head=c.head,this.gunRoot=c.gunRoot,this.muzzles=c.muzzles,t===`elite`&&this.model.scale.setScalar(1.12),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw,this.sceneGroup=this.model,e.scene.add(this.model),t===`boss`&&this.model.traverse(e=>{e.isMesh&&e.material!==this.mats.glow&&e.material!==this.mats.visor&&(e.castShadow=!0)}),this.targets=this.def.hits.map(e=>({enemy:this,center:new V,radius:e.r,part:e.part,mult:1,active:!0}))}get centerY(){return this.def.height*(this.type===`elite`?1.12:1)*.55}alert(){this.alive&&(this.alerted||(this.alerted=!0,this.state===`idle`&&(this.state=`combat`),this.losTimer=0,this.cooldown=dd(.35,.9),this.isBoss&&!this.wasBossRoared?(this.wasBossRoared=!0,this.mgr.audio?.bossRoar?.()):this.isBoss||this.mgr.audio?.enemyAlert?.(this.type)))}appendTargets(e){if(!this.alive)return;let t=Math.sin(this.yaw),n=Math.cos(this.yaw),r=this.type===`elite`?1.12:1;for(let i=0;i<this.targets.length;i++){let a=this.targets[i],o=this.def.hits[i];a.active=!0,a.center.set(this.pos.x+(o.z||0)*t*r,this.pos.y+o.y*r,this.pos.z+(o.z||0)*n*r),a.radius=o.r*r,e.push(a)}}takeDamage(e,t=`body`){if(!this.alive)return{killed:!1,damage:0};let n=Math.max(1,e);return this.hp-=n,this.flash=1,this.stagger=Math.max(this.stagger,this.def.stagger),this.alert(),this.mgr.alertNear(this.pos,this.isBoss?28:15,this),this.hp<=0?(this.die(t),{killed:!0,damage:n}):(this.isBoss&&!this.enraged&&this.hp/this.def.hp<=this.def.enrageAt&&(this.enraged=!0,this.mgr.audio?.bossEnrage?.(),this.cooldown=Math.min(this.cooldown,.3)),{killed:!1,damage:n})}die(e){this.alive=!1,this.hp=0,this.state=`dead`,this.deathT=0,this.burstLeft=0;let t=new V(this.pos.x,this.pos.y+this.centerY,this.pos.z);this.mgr.effects?.enemyDeath?.(t,{color:this.def.deathColor,big:this.isBoss||this.type===`elite`}),this.mgr.audio?.enemyDeath?.(this.type),this.mgr.alertNear(this.pos,20,this),this.mgr.ctx?.onKill?.(this,{part:e||`body`,headshot:e===`head`,core:e===`core`})}shootOnce(e){if(!this.alive||!this.mgr.ctx?.isPlayerAlive?.())return;let t=this.def;this.model.updateMatrixWorld(!0);let n=new V,r=this.muzzles[this.muzzleIndex%this.muzzles.length];this.muzzleIndex++,r.getWorldPosition(n);let i=e,a=new V().subVectors(i,n).normalize(),o=new V().crossVectors(a,new V(0,1,0)).normalize(),s=new V().crossVectors(o,a).normalize(),c=t.spread*(this.enraged?.78:1)*Math.sqrt(Math.random()),l=Math.random()*Math.PI*2,u=a.clone().addScaledVector(o,Math.cos(l)*c).addScaledVector(s,Math.sin(l)*c).normalize(),d=xd(n,u,70,this.mgr.colliders),f=new V().subVectors(i,n),p=f.dot(u),m=Math.max(0,f.lengthSq()-p*p),h=t.hitRadius,g=p>.5&&p<d&&m<h*h,_;_=g?p:d<70?d:70;let v=n.clone().addScaledVector(u,_);this.mgr.effects?.tracer?.(n,v,t.tracerColor),this.mgr.effects?.flash?.(n,0xff7a45,this.isBoss?70:24,.05,11),this.mgr.ctx?.enemyShotNoise?.(n),g?this.mgr.ctx?.hurtPlayer?.(t.damage,this,v):d<70&&!g&&this.mgr.effects?.impact?.(v,u.clone().negate(),`concrete`),this.mgr.audio?.enemyShoot?.(this.type),this.gunRecoil=1,this.mgr.audio?.enemyBulletWhiz?.(this.isBoss)}startBurst(){let e=this.def;this.burstLeft=e.burst+(this.enraged?2:0),this.burstTimer=.16,this.cooldown=dd(e.cdMin,e.cdMax)*(this.enraged?.68:1)}update(e,t,n,r){this.flash>.002?(this.flash*=Math.exp(-e*9),this.flash<.01&&(this.flash=0)):this.flash!==0&&(this.flash=0);let i=this.flash;if(this.mats.armor.emissive.setRGB(i*1.1,i*.5,i*.18),this.mats.body.emissive.setRGB(i*.7,i*.3,i*.1),this.mats.armor.emissiveIntensity=1,this.mats.body.emissiveIntensity=1,!this.alive){this.updateDeath(e,t);return}let a=this.def,o=n.x,s=n.y,c=n.z,l=o-this.pos.x,u=c-this.pos.z,d=Math.hypot(l,u);if(this.stagger=Math.max(0,this.stagger-e),this.losTimer-=e,this.losTimer<=0){this.losTimer=.14+Math.random()*.06;let e=new V(this.pos.x,this.pos.y+a.eyeY*(this.type===`elite`?1.12:1),this.pos.z),t=new V(o-e.x,s-e.y,c-e.z),n=t.length();t.normalize();let r=xd(e,t,n,this.mgr.colliders);this.los=r>=n-.4}if(!this.alerted&&r){let e=this.type===`elite`?1.12:1;this.pos.y+a.eyeY*e,d<a.aggro&&(d<11||this.los)&&this.alert()}let f=0,p=0,m=0,h=this.yaw;if(this.state===`idle`||!this.alerted||!r){if(this.state===`combat`&&!r&&(this.state=`idle`),this.wanderTimer-=e,this.wanderTimer<=0){let e=Math.random()*Math.PI*2,t=dd(.5,5.5);this.wanderTarget.set(this.home.x+Math.cos(e)*t,this.home.y+Math.sin(e)*t),this.wanderTimer=dd(3,7)}let n=this.wanderTarget.x-this.pos.x,i=this.wanderTarget.y-this.pos.z,o=Math.hypot(n,i);o>.4&&this.type!==`boss`&&(p=n/o,m=i/o,f=a.idleSpeed*.65),h=this.yaw+Math.sin(t*.4+this.lookWobble)*e*.5}else{this.state!==`combat`&&(this.state=`combat`),h=Math.atan2(l,u);let t=!1;(!this.los||d>a.prefMax)&&(t=d>a.prefMin*.8);let i=0;if(this.los&&d<=a.prefMax&&d>=a.prefMin*.8&&(i=1),d<a.prefMin*.8)p=-l/(d||1),m=-u/(d||1),f=a.chaseSpeed*.7;else if(t)p=l/(d||1),m=u/(d||1),f=a.chaseSpeed*(this.los?.78:1);else if(i&&this.type!==`boss`){this.strafeTimer-=e,this.strafeTimer<=0&&(this.strafeDir*=-1,this.strafeTimer=dd(1.4,3.2));let t=1/(d||1),n=-u*t*this.strafeDir,r=l*t*this.strafeDir,i=(d-ld(a.prefMin,a.prefMax,.45))*.05;p=n+l*t*cd(i,-.5,.5),m=r+u*t*cd(i,-.5,.5);let o=Math.hypot(p,m)||1;p/=o,m/=o,f=a.chaseSpeed*.5}else if(i&&this.isBoss){let t=1/(d||1);this.strafeTimer-=e,this.strafeTimer<=0&&(this.strafeDir*=-1,this.strafeTimer=dd(2.5,4)),p=-u*t*this.strafeDir*.7,m=l*t*this.strafeDir*.5,f=a.chaseSpeed*.35}if(this.stagger>0&&(f*=.35),this.los&&d<a.attackMax&&r?this.burstLeft<=0?(this.cooldown-=e,this.cooldown<=0&&(this.isBoss?this.mgr.audio?.bossAttack?.():this.mgr.audio?.enemyAlert?.(this.type,!0),this.startBurst())):(this.burstTimer-=e,this.burstTimer<=0&&(this.shootOnce(n),this.burstTimer=a.shotDelay,this.burstLeft--)):this.cooldown=Math.max(this.cooldown,.3),this.isBoss&&(this.shockCd-=e,this.shockCd<=0&&d<5.6)){this.shockCd=6.5;let e=new V(this.pos.x,.3,this.pos.z);this.mgr.effects?.explosion?.(e,{scale:.9}),this.mgr.audio?.explosion?.(.55),this.mgr.ctx?.onBossShock?.(e),d<6.4&&this.mgr.ctx?.hurtPlayer?.(16,this,e),this.mgr.ctx?.onShake?.(.55)}}let g=h-this.yaw;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;let _=this.isBoss?1.6:5.5;this.yaw+=cd(g,-_*e,_*e);let v=p*f,y=m*f,b=1-Math.exp(-e*(a.accel+3));this.velocity.x=ld(this.velocity.x,v,b),this.velocity.y=ld(this.velocity.y,y,b);let x=this.pos.x+this.velocity.x*e,S=this.pos.z+this.velocity.y*e;[x,S]=bd(x,S,this.radius,this.mgr.colliders,this.mgr.boundsRadius-this.radius);let C=this.mgr.enemies;for(let e=0;e<C.length;e++){let t=C[e];if(t===this||!t.alive)continue;let n=x-t.pos.x,r=S-t.pos.z,i=this.radius+t.radius+.15,a=n*n+r*r;if(a<i*i&&a>1e-5){let e=Math.sqrt(a),t=(i-e)*.5;x+=n/e*t,S+=r/e*t}}let w=Math.hypot(x-this.pos.x,S-this.pos.z);this.pos.x=x,this.pos.z=S,this.moveAmount=cd(w/Math.max(e,1e-4)/Math.max(a.chaseSpeed,.1),0,1.2);let T=Math.hypot(this.velocity.x,this.velocity.y),E=T>.15,D=this.isBoss?2.1:4.6+(this.type===`elite`?-.5:0);E&&(this.walkPhase+=e*T*D);let ee=(this.isBoss?.4:.55)*cd(T/Math.max(a.chaseSpeed,.1),0,1)*!!E,O=Math.sin(this.walkPhase);if(this.legs[0]&&(this.legs[0].rotation.x=O*ee),this.legs[1]&&(this.legs[1].rotation.x=-O*ee),this.torso.position.y=(this.isBoss?2:1)+Math.abs(Math.sin(this.walkPhase))*(E?this.isBoss?.06:.025:0)+Math.sin(t*1.6+this.lookWobble)*.006,this.torso.rotation.x=(E&&!this.isBoss?.05:0)-this.stagger*1.3,this.torso.rotation.z=E?Math.sin(this.walkPhase)*(this.isBoss?.022:.03):0,this.gunRecoil>.001){if(this.gunRecoil*=Math.exp(-e*16),!this.isBoss)this.gunRoot.position.z=.28-this.gunRecoil*.06;else for(let e=0;e<this.muzzles.length;e++);}else this.isBoss||(this.gunRoot.position.z=.28);this.mats.glow.emissiveIntensity=2.6+Math.sin(t*(this.isBoss?3.2:2)+this.lookWobble)*.5+(this.enraged?.9:0),this.model.position.set(this.pos.x,this.pos.y,this.pos.z),this.model.rotation.set(0,this.yaw,0),this.type===`boss`&&(this.model.rotation.y=this.yaw)}updateDeath(e,t){this.deathT+=e;let n=ud(cd(this.deathT/(this.isBoss?1.1:.55),0,1));if(this.model.rotation.x=-n*(Math.PI/2)*.94,this.model.position.y=this.pos.y-n*.04,this.isBoss){let e=new V(this.pos.x,this.centerY*.9,this.pos.z),t=[.18,.5,.85,1.3,1.9,2.5];for(;this.bossBooms<t.length&&this.deathT>t[this.bossBooms];){let t=this.bossBooms,n=new V(e.x+dd(-1.2,1.2),e.y+dd(-.8,1.2),e.z+dd(-1.2,1.2));this.mgr.effects?.explosion?.(n,{scale:.65+(t===3?.45:.15)}),this.mgr.effects?.burst?.(n,{color:[3,1.35,.4],count:16}),this.mgr.audio?.explosion?.(.4+t*.05),this.mgr.ctx?.onShake?.(.25),this.bossBooms++}}this.deathT>14&&this.deathT<20&&(this.model.position.y-=e*.35),this.deathT>20&&(this.remove=!0),this.mats.glow.emissiveIntensity=Math.max(0,2.6*(1-this.deathT/3)),this.mats.visor&&this.mats.visor.color.multiplyScalar(Math.max(.6,1-e*.8))}};function Ed({scene:e,world:t,effects:n,audio:r,ctx:i}){let a=t.colliders,o=t.bounds.radius,s={};for(let e of Object.keys(yd))s[e]=Sd(e,t.textures);let c=[],l=null,u={scene:e,effects:n,audio:r,ctx:i,colliders:a,boundsRadius:o,enemies:c,typeMats:s,alertNear(e,t,n=null){for(let r of c)r.alive&&r!==n&&Math.hypot(r.pos.x-e.x,r.pos.z-e.z)<t&&r.alert()}};function d(e,t,n,r={}){if(!yd[e])return null;let i=new Td(u,e,t,n,r);return c.push(i),e===`boss`&&(l=i),i.alerted&&i.alert(),i}function f(t,n){let r=i.getPlayerCenter(),a=r?r.clone():new V,o=!i.isPlayerAlive||i.isPlayerAlive();for(let e=0;e<c.length;e++)c[e].update(t,n,a,o);for(let t=c.length-1;t>=0;t--){let n=c[t];n.remove&&(e.remove(n.model),n.mats.armor.dispose(),n.mats.body.dispose(),n===l&&(l=null),c.splice(t,1))}}function p(){let e=[];for(let t of c)t.appendTargets(e);return e}function m(e,t){u.alertNear(e,t)}function h(){for(let e of c)e.alert()}function g(){for(let t of c)e.remove(t.model),t.mats.armor.dispose(),t.mats.body.dispose();c.length=0,l=null}return{enemies:c,spawn:d,update:f,getTargets:p,alertNear:u.alertNear,alertArea:m,alertAll:h,clear:g,get boss(){return l},get aliveCount(){let e=0;for(let t of c)t.alive&&e++;return e},rayBlocked(e,t,n){return xd(e,t,n,a)},defs:yd}}var K=e=>document.getElementById(e),Dd=(e,t,n)=>Math.max(t,Math.min(n,e)),Od=(e,t)=>String(Math.max(0,Math.floor(e))).padStart(t,`0`),kd=180/Math.PI,Ad={rifle:{name:`VK-7 隼`,en:`VK-7 FALCON // 5.56 AP`,mode:`全自动`,short:`VK-7`},pistol:{name:`M9 蝰蛇`,en:`M9 VIPER // 9MM HV`,mode:`半自动`,short:`M9`}},jd={0:`N`,45:`NE`,90:`E`,135:`SE`,180:`S`,225:`SW`,270:`W`,315:`NW`};function Md({world:e,camera:t}){let n={hud:K(`hud`),loading:K(`screen-loading`),title:K(`screen-title`),pause:K(`screen-pause`),controls:K(`screen-controls`),settings:K(`screen-settings`),result:K(`screen-result`),lockHint:K(`lock-hint`),flash:K(`flash-layer`),damageVignette:K(`damage-vignette`),lowHealth:K(`low-health`),cinemaBars:K(`cinema-bars`),objectiveList:K(`objective-list`),minimap:K(`minimap`),compass:K(`compass`),alert:K(`alert-banner`),alertText:K(`alert-text`),score:K(`score-value`),comboMult:K(`combo-mult`),comboFill:K(`combo-fill`),killfeed:K(`killfeed`),bossBar:K(`boss-bar`),bossName:document.querySelector(`.boss-name`),bossHpText:K(`boss-hp-text`),bossFill:K(`boss-hp-fill`),healthValue:K(`health-value`),healthFill:K(`health-fill`),healthBar:document.querySelector(`.health-bar`),healthStatus:K(`health-status`),dashAbility:K(`ability-dash`),dashFill:K(`dash-fill`),grenadePips:K(`grenade-pips`),weaponName:K(`weapon-name`),weaponNameEn:K(`weapon-name-en`),weaponMode:K(`weapon-mode`),ammoMag:K(`ammo-mag`),ammoReserve:K(`ammo-reserve`),ammoFill:K(`ammo-fill`),reloadHint:K(`reload-hint`),weaponSlots:[...document.querySelectorAll(`#weapon-slots .slot`)],crosshair:K(`crosshair`),hitmarker:K(`hitmarker`),interact:K(`interact-prompt`),interactTitle:K(`interact-title`),interactFill:K(`interact-fill`),interactSub:K(`interact-sub`),radio:K(`radio-subtitle`),radioText:K(`radio-text`),radioSpeaker:document.querySelector(`#radio-subtitle .radio-speaker`),toast:K(`toast`),toastKicker:K(`toast-kicker`),toastTitle:K(`toast-title`),toastSub:K(`toast-sub`),weaponBanner:K(`weapon-banner`),markers:K(`world-markers`),floatLayer:K(`float-layer`),damageDirs:K(`damage-dirs`),pauseObjective:K(`pause-objective`),pauseKills:K(`pause-kills`),pauseTime:K(`pause-time`),loadingFill:K(`loading-fill`),loadingPct:K(`loading-pct`),loadingText:K(`loading-text`),resultKicker:K(`result-kicker`),resultTitle:K(`result-title`),resultSub:K(`result-sub`),resultRank:K(`result-rank`),resultQuote:K(`result-quote`),resultStats:K(`result-stats`),scoreValueCache:null},r=!1,i={},a=[],o=[],s=[],c=!1,l=0,u=-1,d=-1,f=-1,p=document.createElement(`canvas`);p.width=p.height=720,(function(){let t=p.getContext(`2d`);t.clearRect(0,0,720,720),t.fillStyle=`#081017`,t.beginPath(),t.arc(360,360,360,0,Math.PI*2),t.fill();let n=e=>360+e*4,r=e=>360+e*4;t.strokeStyle=`rgba(140,175,195,0.08)`,t.lineWidth=1;for(let e=15;e<=90;e+=15)t.beginPath(),t.arc(360,360,e*4,0,Math.PI*2),t.stroke();for(let e=0;e<360;e+=45){let n=e*Math.PI/180;t.beginPath(),t.moveTo(360,360),t.lineTo(360+Math.cos(n)*90*4,360+Math.sin(n)*90*4),t.stroke()}t.lineCap=`round`;let i=[[[0,52],[0,25],[-23,22],[-36,5],[-44,-12]],[[0,25],[25,20],[41,10],[52,-4]],[[0,25],[0,4],[0,-16],[0,-40]],[[-36,5],[-52,4],[-58,8]]];for(let e of[0,1])for(let a of i){t.strokeStyle=e===0?`rgba(74,88,98,0.42)`:`rgba(20,28,35,0.85)`,t.lineWidth=e===0?11:6,t.setLineDash(e===0?[]:[10,9]),t.beginPath(),t.moveTo(n(a[0][0]),r(a[0][1]));for(let e=1;e<a.length-1;e++){let i=(a[e][0]+a[e+1][0])/2,o=(a[e][1]+a[e+1][1])/2;t.quadraticCurveTo(n(a[e][0]),r(a[e][1]),n(i),r(o))}let i=a[a.length-1];t.lineTo(n(i[0]),r(i[1])),t.stroke()}t.setLineDash([]);let a=[{...e.zoneA,color:`#5fe0e6`},{...e.zoneB,color:`#ffb054`},{...e.zoneC,color:`#ff5148`}];for(let e of a){let i=t.createRadialGradient(n(e.center.x),r(e.center.z),0,n(e.center.x),r(e.center.z),e.radius*4);i.addColorStop(0,e.color+`26`),i.addColorStop(.7,e.color+`10`),i.addColorStop(1,e.color+`00`),t.fillStyle=i,t.beginPath(),t.arc(n(e.center.x),r(e.center.z),e.radius*4,0,Math.PI*2),t.fill(),t.strokeStyle=e.color+`99`,t.lineWidth=2,t.beginPath(),t.arc(n(e.center.x),r(e.center.z),e.radius*4,0,Math.PI*2),t.stroke(),t.fillStyle=e.color,t.font=`700 34px Orbitron, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e.code,n(e.marker.x),r(e.marker.z)-2)}for(let i of e.colliders)if(!(i.maxY!==void 0&&i.maxY<.35)){if(i.type===`box`){let a=(i.maxX-i.minX)*4,o=(i.maxZ-i.minZ)*4,s=n(i.minX),c=r(i.minZ),l=`#33424e`,u=(i.minX+i.maxX)/2,d=(i.minZ+i.maxZ)/2;Math.hypot(u-e.zoneA.center.x,d-e.zoneA.center.z)<36?l=`#3a4c59`:Math.hypot(u-e.zoneB.center.x,d-e.zoneB.center.z)<38?l=`#4a4238`:Math.hypot(u-e.zoneC.center.x,d-e.zoneC.center.z)<38&&(l=`#4a3b3a`),t.fillStyle=l,t.fillRect(s,c,a,o),t.strokeStyle=`rgba(165,195,212,0.28)`,t.lineWidth=1,t.strokeRect(s+.5,c+.5,Math.max(0,a-1),Math.max(0,o-1))}else if(i.type===`cyl`){let e=Math.max(1.2,i.r*4);t.fillStyle=`#3b4954`,t.strokeStyle=`rgba(165,195,212,0.26)`,t.lineWidth=1,t.beginPath(),t.arc(n(i.x),r(i.z),e,0,Math.PI*2),t.fill(),t.stroke()}}let o=e.extraction;t.strokeStyle=`rgba(255,154,74,0.75)`,t.lineWidth=2,t.setLineDash([7,6]),t.beginPath(),t.arc(n(o.center.x),r(o.center.z),o.radius*4,0,Math.PI*2),t.stroke(),t.setLineDash([]),t.fillStyle=`rgba(255,154,74,0.85)`,t.font=`600 20px "Share Tech Mono", monospace`,t.textAlign=`center`,t.fillText(`LZ`,n(o.center.x),r(o.center.z)+7),t.fillStyle=`rgba(200,220,235,0.5)`,t.font=`600 18px "Share Tech Mono", monospace`,t.fillText(`START`,n(e.spawn.position.x),r(e.spawn.position.z)+5),t.fillStyle=`rgba(111,228,232,0.75)`,t.font=`600 22px Orbitron, sans-serif`,t.fillText(`N`,360,18)})();function m(e){n.markers.innerHTML=``,a=e.map(e=>({...e,position:e.position.clone?e.position.clone():new V(e.position.x,e.position.y,e.position.z),el:null,distEl:null,lastDist:-1}));for(let e of a){let t=document.createElement(`div`);t.className=`world-marker ${e.cls||``} ${e.state===`locked`?`locked`:``}`,t.innerHTML=`<div class="wm-hex"><span>${e.code}</span></div><div class="wm-label">${e.label}</div><div class="wm-dist">--</div>`,t.style.display=e.visible===!1?`none`:``,n.markers.appendChild(t),e.el=t,e.distEl=t.querySelector(`.wm-dist`)}}function h(e){let{camera:t,playerPos:n,yaw:r}=e,i=window.innerWidth,o=window.innerHeight;for(let e of a){if(!e.el)continue;if(e.visible===!1){e.el.style.display=`none`;continue}e.el.style.display=``;let a=e.position.clone().project(t),s=a.z<1,c=(a.x*.5+.5)*i,l=(-a.y*.5+.5)*o;s||(c=i-c,l=o-l);let u=e.margin||70,d=Dd(c,u,i-u),f=Dd(l,90,o-150),p=!s||Math.abs(d-c)>1||Math.abs(f-l)>1;if(p&&d<390&&f>245&&f<640&&(d=390),p&&d<270&&f<=245&&(d=270),e.el.classList.toggle(`edge`,p),s)e.el.style.left=`${d}px`,e.el.style.top=`${f}px`;else{let t=e.position.x-n.x,a=e.position.z-n.z,s=-Math.sin(r)*t-Math.cos(r)*a,c=Math.cos(r)*t-Math.sin(r)*a,l=Math.atan2(c,s),d=i/2+i*.4*Math.sin(l),f=o*.62+o*.34*Math.cos(l),p=Dd(d,u,i-u),m=Dd(f,90,o-150);p<390&&m>245&&m<640&&(p=390),p<270&&m<=245&&(p=270),e.el.style.left=`${p}px`,e.el.style.top=`${m}px`}let m=Math.round(e.position.distanceTo(n));m!==e.lastDist&&(e.lastDist=m,e.distEl.textContent=`${m} M`)}}let g=n.minimap.getContext(`2d`),_=160/70;function v(e,t,n){let r=Math.sin(n),i=Math.cos(n);return[e*i-t*r,t*i+e*r]}function y(t,n){let{playerPos:r,yaw:i,enemies:a,extractionActive:o}=n,s=g,c=n.time||0;s.clearRect(0,0,360,360),s.save(),s.beginPath(),s.arc(180,180,166,0,Math.PI*2),s.clip();let l=s.createRadialGradient(180,180,10,180,180,166);l.addColorStop(0,`rgba(10,20,28,0.92)`),l.addColorStop(1,`rgba(4,8,12,0.94)`),s.fillStyle=l,s.fillRect(0,0,360,360),s.save(),s.translate(180,180),s.rotate(i),s.translate(-r.x*_,-r.z*_),s.drawImage(p,-90*_,-90*_,180*_,180*_),s.restore(),s.save();let u=s.createRadialGradient(180,180,4,180,180,86);u.addColorStop(0,`rgba(255,190,120,0.22)`),u.addColorStop(1,`rgba(255,154,74,0)`),s.fillStyle=u,s.beginPath(),s.moveTo(180,180),s.arc(180,180,92,-Math.PI/2-.62,-Math.PI/2+.62),s.closePath(),s.fill(),s.restore();let d=(e,t)=>{let[n,a]=v(e-r.x,t-r.z,i);return[180+n*_,180+a*_]};if(e.terminals)for(let t of e.terminals){let[e,n]=d(t.position.x,t.position.z);Math.hypot(e-180,n-180)>162||(s.save(),s.translate(e,n),s.rotate(Math.PI/4),s.fillStyle=t.completed?`#74e6a8`:t.active?`#ffb054`:`#ff5147`,s.fillRect(-4,-4,8,8),s.strokeStyle=`rgba(5,9,13,0.9)`,s.lineWidth=2,s.strokeRect(-4,-4,8,8),s.restore())}if(o){let[t,n]=d(e.extraction.center.x,e.extraction.center.z),r=.6+Math.sin(c*3)*.3;s.strokeStyle=`rgba(255,154,74,${.55+r*.35})`,s.lineWidth=2.5,s.beginPath(),s.arc(t,n,9+r*4,0,Math.PI*2),s.stroke(),s.fillStyle=`#ff9a4a`,s.beginPath(),s.arc(t,n,3,0,Math.PI*2),s.fill()}for(let t of[e.zoneA,e.zoneB,e.zoneC]){let[e,n]=d(t.marker.x,t.marker.z);Math.hypot(e-180,n-180)>152||(s.font=`700 16px Orbitron, sans-serif`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=t.code===`A`&&t.terminalA?.completed||t.code===`B`&&t.terminalB?.completed||t.code===`C`&&t.terminalC?.completed?`#74e6a8`:t.code===`A`?`#5fe0e6`:t.code===`B`?`#ffb054`:`#ff5148`,s.fillText(t.code,e,n))}if(a)for(let e of a){if(!e.alive)continue;let t=e.pos.x-r.x,n=e.pos.z-r.z;if(t*t+n*n>5776)continue;let[i,a]=d(e.pos.x,e.pos.z),o=e.isBoss,l=e.alerted?.65+Math.sin(c*6+e.lookWobble)*.35:.55;s.save(),s.translate(i,a),e.alerted&&(s.fillStyle=`rgba(255,80,64,${.18+l*.15})`,s.beginPath(),s.arc(0,0,o?15:9,0,Math.PI*2),s.fill()),s.rotate(Math.PI/4),s.fillStyle=o?`#ff7a2e`:e.alerted?`#ff5a4a`:`#c06058`;let u=o?8:4.5;s.fillRect(-u/2,-u/2,u,u),s.strokeStyle=`rgba(4,8,12,0.85)`,s.lineWidth=1.5,s.strokeRect(-u/2,-u/2,u,u),s.restore()}s.save(),s.translate(180,180),s.fillStyle=`rgba(255,154,74,0.18)`,s.beginPath(),s.arc(0,0,16,0,Math.PI*2),s.fill(),s.fillStyle=`#ffe0bf`,s.beginPath(),s.moveTo(0,-13),s.lineTo(8,9),s.lineTo(0,4),s.lineTo(-8,9),s.closePath(),s.fill(),s.strokeStyle=`rgba(0,0,0,0.6)`,s.lineWidth=1.5,s.stroke(),s.restore();let f=c*.8%(Math.PI*2),m=s.createConicGradient?s.createConicGradient(f,180,180):null;m&&(m.addColorStop(0,`rgba(111,228,232,0)`),m.addColorStop(.86,`rgba(111,228,232,0)`),m.addColorStop(.97,`rgba(111,228,232,0.2)`),m.addColorStop(1,`rgba(111,228,232,0)`),s.fillStyle=m,s.fillRect(0,0,360,360)),s.restore(),s.strokeStyle=`rgba(190,215,230,0.18)`,s.lineWidth=2,s.beginPath(),s.arc(180,180,166,0,Math.PI*2),s.stroke(),s.strokeStyle=`rgba(200,222,236,0.32)`,s.lineWidth=1.5;for(let e=0;e<12;e++){let t=e*Math.PI/6-Math.PI/2;s.beginPath(),s.moveTo(180+Math.cos(t)*162,180+Math.sin(t)*162),s.lineTo(180+Math.cos(t)*154,180+Math.sin(t)*154),s.stroke()}}let b=n.compass.getContext(`2d`),x=1e3;function S(e){let{yaw:t,playerPos:n}=e,r=b;r.clearRect(0,0,x,88);let i=(-t*kd%360+360)%360,o=x/110;r.textAlign=`center`,r.textBaseline=`alphabetic`;for(let e=0;e<360;e+=5){let t=(e-i+540)%360-180;if(Math.abs(t)>57)continue;let n=x/2+t*o,a=e%15==0,s=e%45==0,c=1-(Math.abs(t)/55)**2.4;r.strokeStyle=`rgba(225,237,245,${(s?.85:a?.55:.28)*c})`,r.lineWidth=s?2.2:a?1.6:1;let l=s?18:a?10:6;if(r.beginPath(),r.moveTo(n,76),r.lineTo(n,76-l),r.stroke(),s){let t=jd[e]||``,i=e%90==0;r.font=i?`700 26px Orbitron, sans-serif`:`600 16px Rajdhani, sans-serif`,r.fillStyle=i?`rgba(244,248,251,${c})`:`rgba(200,216,228,${.7*c})`,r.fillText(t,n,34),i&&(r.font=`500 13px "Microsoft YaHei", sans-serif`,r.fillStyle=`rgba(170,192,206,${.65*c})`,r.fillText([`北`,`东`,`南`,`西`][e/90],n,52))}else a&&e%30==0&&(r.font=`500 14px "Share Tech Mono", monospace`,r.fillStyle=`rgba(180,200,214,${.55*c})`,r.fillText(String(e),n,30))}for(let e of a){if(e.visible===!1||e.noCompass)continue;let t=e.position.x-n.x,a=e.position.z-n.z,s=((Math.atan2(t,-a)*kd%360+360)%360-i+540)%360-180;if(Math.abs(s)>54)continue;let c=x/2+s*o;r.fillStyle=e.cls===`red`?`#ff5148`:e.cls===`cyan`?`#6fe4e8`:`#ffb054`,r.save(),r.translate(c,66),r.rotate(Math.PI/4),r.fillRect(-5,-5,10,10),r.restore(),r.font=`700 13px Orbitron, sans-serif`,r.fillText(e.code,c,82)}r.fillStyle=`rgba(255,154,74,0.7)`,r.fillRect(x/2-1,76,2,12)}function C(){r=!0,n.hud.classList.remove(`hidden`)}function w(){r=!1,n.hud.classList.add(`hidden`)}function T(e,t){n.loadingFill.style.width=`${e}%`,n.loadingPct.textContent=`${Math.round(e)}%`,t&&(n.loadingText.textContent=t)}function E(e){n.objectiveList.innerHTML=``;for(let t of e){let e=document.createElement(`div`);e.className=`objective-item ${t.state}`,e.innerHTML=`
        <div class="obj-tag">${t.code}</div>
        <div class="obj-body">
          <div class="obj-title">${t.title}</div>
          <div class="obj-sub">${t.sub||``}</div>
        </div>
        <div class="obj-state">${t.state===`done`?`完成`:t.state===`active`?`进行中`:t.state===`locked`?`未解锁`:`待命`}</div>`,n.objectiveList.appendChild(e)}}function D(e){let t=e.def,r=Ad[e.id]||{name:t.name,en:t.nameEn,mode:t.modeLabel,short:t.name};n.weaponName.textContent=r.name,n.weaponNameEn.textContent=r.en,n.weaponMode.textContent=r.mode,n.ammoMag.textContent=Od(e.mag,2),n.ammoReserve.textContent=Od(e.reserve,3),n.ammoMag.classList.toggle(`low`,e.mag>0&&e.mag<=Math.ceil(t.magSize*.2)),n.ammoMag.classList.toggle(`empty`,e.mag===0);let i=Dd(e.mag/t.magSize,0,1);n.ammoFill.style.width=`${i*100}%`,n.weaponSlots.forEach(t=>{let n=Number(t.dataset.slot);t.classList.toggle(`active`,e.id===`rifle`&&n===0||e.id===`pistol`&&n===1)}),n.reloadHint.textContent=e.reloading?`换弹中 ${Math.round(e.reloadProgress*100)}%`:e.switching?`切换中…`:e.mag===0&&e.reserve===0?`弹药耗尽`:`R 换弹`,n.reloadHint.classList.toggle(`reloading`,e.reloading)}function ee(e){if(e.health!==u){u=e.health,n.healthValue.textContent=Math.max(0,Math.ceil(e.health));let t=Dd(e.health/e.maxHealth,0,1);n.healthFill.style.width=`${t*100}%`,n.healthBar.classList.toggle(`low`,t<=.5&&t>.25),n.healthBar.classList.toggle(`critical`,t<=.25),n.healthStatus.textContent=t>.7?`状态良好`:t>.45?`轻度损伤`:t>.25?`重伤`:`生命危急`}if(e.dash!==d&&(d=e.dash,n.dashFill.style.width=`${Dd(e.dash,0,1)*100}%`,n.dashAbility.classList.toggle(`cooling`,e.dash<.999)),e.grenades!==f){f=e.grenades;let t=e.maxGrenades||3;n.grenadePips.innerHTML=``;for(let r=0;r<t;r++){let t=document.createElement(`i`);r<e.grenades&&(t.className=`full`),n.grenadePips.appendChild(t)}}}function O(e,{ads:t=0,reloading:r=!1,hidden:i=!1}={}){let a=Dd(6+e*kd*7.4,7,42);n.crosshair.style.setProperty(`--gap`,`${a.toFixed(1)}px`),n.crosshair.classList.toggle(`ads`,t>.22||i),n.crosshair.classList.toggle(`reloading`,r)}function k(e=`normal`){let t=n.hitmarker;t.classList.remove(`show`,`head`,`kill`,`shield`,`boss`),e===`head`?t.classList.add(`head`):e===`kill`?t.classList.add(`kill`):e===`headkill`?t.classList.add(`kill`,`head`):e===`core`&&t.classList.add(`boss`),t.offsetWidth,t.classList.add(`show`),clearTimeout(i.hit),i.hit=setTimeout(()=>t.classList.remove(`show`),280)}function A(e=.6){n.damageVignette.style.opacity=String(Dd(e,0,1)),clearTimeout(i.dmg),i.dmg=setTimeout(()=>{n.damageVignette.style.opacity=`0`},140)}function j(e=`#ffffff`,t=.35,r=260){let i=n.flash;i.style.background=e,i.style.transition=`none`,i.style.opacity=String(t),i.offsetWidth,i.style.transition=`opacity ${r}ms ease-out`,i.style.opacity=`0`}function M(e){n.lowHealth.classList.toggle(`active`,e)}function N(e){n.cinemaBars.classList.toggle(`active`,e)}function te(e,t=1,r=0){let i=Od(e,6);i!==n.scoreValueCache&&(n.scoreValueCache=i,n.score.textContent=i),n.comboMult.textContent=`×${t.toFixed(1)}`,n.comboFill.style.width=`${Dd(r,0,1)*100}%`}function P(e,t,r=``){let i=document.createElement(`div`);for(i.className=`kill-item ${r}`,i.innerHTML=`<span class="ki-ico">${e}</span><span>${t}</span>`,n.killfeed.appendChild(i);n.killfeed.children.length>5;)n.killfeed.firstElementChild.remove();setTimeout(()=>{i.classList.add(`fading`),setTimeout(()=>i.remove(),380)},4200)}function F(e,t,r=``){let i=document.createElement(`div`);i.className=`float-num ${r}`,i.textContent=t,n.floatLayer.appendChild(i),o.push({el:i,pos:e.clone(),life:0,maxLife:.85}),o.length>28&&o.shift().el.remove()}function I(e){let t=document.createElement(`div`);t.className=`damage-dir`,t.style.transform=`rotate(${e}rad)`,n.damageDirs.appendChild(t),setTimeout(()=>t.remove(),1350)}function ne(e,t,r,a=3e3){clearTimeout(i.toast),n.toast.classList.remove(`hidden`,`toast-out`),n.toastKicker.textContent=e,n.toastTitle.textContent=t,n.toastSub.textContent=r||``,n.toast.offsetWidth,i.toast=setTimeout(()=>{n.toast.classList.add(`toast-out`),i.toast=setTimeout(()=>n.toast.classList.add(`hidden`),400)},a)}function re(e,t=1700){clearTimeout(i.banner),n.weaponBanner.textContent=e,n.weaponBanner.classList.remove(`hidden`),i.banner=setTimeout(()=>n.weaponBanner.classList.add(`hidden`),t)}function ie(e,t,r=0){clearTimeout(i.alert),e?(t&&(n.alertText.textContent=t),n.alert.classList.remove(`hidden`),r>0&&(i.alert=setTimeout(()=>n.alert.classList.add(`hidden`),r))):n.alert.classList.add(`hidden`)}function ae({show:e=!1,title:t=``,progress:r=0,sub:i=``,complete:a=!1,promptKey:o=`E`}={}){if(n.interact.classList.toggle(`hidden`,!e),!e)return;t&&(n.interactTitle.textContent=t),n.interactFill.style.width=`${Dd(r,0,1)*100}%`,n.interactSub.textContent=i||`保持站位 · HOLD TO INTERACT`,n.interact.classList.toggle(`complete`,a);let s=n.interact.querySelector(`.interact-key`);s&&(s.textContent=o)}function oe(e,t=3600,n=`指挥部 // COMMAND`){s.push({text:e,duration:t,speaker:n}),c||L()}function L(){if(!s.length){c=!1;return}c=!0;let e=s.shift();n.radioSpeaker.textContent=e.speaker,n.radioText.textContent=e.text,n.radio.classList.remove(`hidden`),l=setTimeout(()=>{n.radio.classList.add(`hidden`),l=setTimeout(L,280)},e.duration)}function se(e,t=1,r=null){if(n.bossBar.classList.toggle(`hidden`,!e),!e)return;r&&(n.bossName.textContent=r);let i=Dd(t,0,1);n.bossFill.style.width=`${i*100}%`,n.bossHpText.textContent=`${Math.ceil(i*100)}%`}function ce(e,t,r){n.pauseObjective.textContent=e||`—`,n.pauseKills.textContent=String(t),n.pauseTime.textContent=r}function le(e){n.result.classList.remove(`hidden`),n.result.classList.toggle(`fail`,!e.success),n.resultKicker.textContent=e.kicker||(e.success?`OPERATION COMPLETE // 行动结束`:`OPERATION FAILED // 行动失败`),n.resultTitle.textContent=e.title||(e.success?`任务成功`:`任务失败`),n.resultSub.textContent=e.sub||``,n.resultRank.textContent=e.rank||`—`,n.resultQuote.textContent=e.quote||``,n.resultStats.innerHTML=``;for(let t of e.stats||[]){let e=document.createElement(`div`);e.className=`stat`,e.innerHTML=`<span>${t.label}</span><b class="${t.cls||``}">${t.value}</b>`,n.resultStats.appendChild(e)}}function ue(e){let t=window.innerWidth,n=window.innerHeight;for(let r=o.length-1;r>=0;r--){let i=o[r],a=i.pos.clone().project(e);a.z>1?i.el.style.opacity=`0`:(i.el.style.left=`${(a.x*.5+.5)*t}px`,i.el.style.top=`${(-a.y*.5+.5)*n}px`)}}function de(e,t){for(let t=o.length-1;t>=0;t--){let n=o[t];n.life+=e,n.life>n.maxLife&&(n.el.remove(),o.splice(t,1))}if(t&&t.camera&&(ue(t.camera),r)){let n=t.playerPos,r=t.yaw||0;h({camera:t.camera,playerPos:n,yaw:r}),y(e,t),S({yaw:r,playerPos:n})}}return n.grenadePips.innerHTML=`<i class="full"></i><i class="full"></i><i class="full"></i>`,{refs:n,screens:{loading:n.loading,title:n.title,pause:n.pause,controls:n.controls,settings:n.settings,result:n.result,lockHint:n.lockHint},show:C,hide:w,setLoading:T,setObjectives:E,setAmmo:D,setVitals:ee,setCrosshair:O,hitmarker:k,damageFlash:A,flash:j,setLowHealth:M,setCinema:N,setScore:te,addKill:P,floatText:F,addDamageDir:I,toast:ne,banner:re,setAlert:ie,interaction:ae,radio:oe,setBoss:se,setPauseStats:ce,showResult:le,update:de,setMarkers:m,get markerList(){return a},setLockHint(e){n.lockHint.classList.toggle(`hidden`,!e)},setFlashAlpha(e){n.flash.style.opacity=String(e)},clearRadio(){s=[],clearTimeout(l),c=!1,n.radio.classList.add(`hidden`)},resetCombatUI(){n.killfeed.innerHTML=``,n.floatLayer.innerHTML=``,n.damageDirs.innerHTML=``,o=[],n.hitmarker.classList.remove(`show`,`head`,`kill`,`shield`,`boss`),n.damageVignette.style.opacity=`0`,n.lowHealth.classList.remove(`active`),n.alert.classList.add(`hidden`),n.interact.classList.add(`hidden`),n.bossBar.classList.add(`hidden`),clearTimeout(i.toast),n.toast.classList.add(`hidden`),n.weaponBanner.classList.add(`hidden`)}}}var Nd=.15,Pd=25,Fd=.6,Id=Fd/4,Ld=4,Rd=2,zd=.5,Bd=(e,t,n)=>e<t?t:e>n?n:e,Vd=(e,t=0)=>{if(e==null||e===``)return t;let n=typeof e==`number`?e:Number(e);return Number.isFinite(n)?n:t},Hd=e=>440*2**((e-69)/12),Ud=[{name:`Dm`,pad:[50,53,57,62],bass:38,arp:[74,77,81,86],bell:[74,77,81,84,86,89]},{name:`Bb`,pad:[46,50,53,58],bass:34,arp:[74,77,82,86],bell:[74,77,82,86,89]},{name:`F`,pad:[53,57,60,65],bass:41,arp:[72,77,81,84],bell:[72,77,81,84,89]},{name:`C`,pad:[48,55,60,64],bass:36,arp:[72,76,79,84],bell:[72,76,79,84,88]}],Wd=class{constructor(){this.ctx=null,this._ready=!1,this._initing=!1,this.mode=`title`,this.intensity=0,this.vol={master:.8,music:.5,sfx:.85},this._curves={soft:this._makeCurve(1,0),drive:this._makeCurve(3.2,.06),fuzz:this._makeCurve(7,.15)},this._noise={},this._timer=null,this._onVisibility=null,this._lastDt=0,this._beatIndex=0,this._nextBeatTime=0,this._nextBoomAt=0,this.masterGain=null,this.compressor=null,this.safetyLimiter=null,this.outputGain=null,this.sfxBus=null,this.musicBus=null,this.sfxSend=null,this.musicSend=null,this.reverb=null,this.reverbReturn=null,this.layers=null,this.padChords=[],this.ambience=null,this._persistentNodes=[]}get ready(){return this._ready===!0&&this.ctx!==null}init(){if(this._ready||this._initing||typeof window>`u`)return;let e=window.AudioContext||window.webkitAudioContext;if(typeof e!=`function`)return;this._initing=!0;let t=null;try{if(t=new e,this.ctx=t,this._buildGraph(),this._noise={white:this._makeNoise(`white`,3),brown:this._makeNoise(`brown`,4),pink:this._makeNoise(`pink`,3)},this._buildMusic(),this._buildAmbience(),this._ready=!0,this._applyVolumes(.02,!0),this._applyLayers(!0),this._onVisibility=()=>{if(this._ready&&this.ctx&&typeof document<`u`&&!document.hidden){let e=this.ctx.currentTime;this._beatIndex=0,this._nextBeatTime=e+.06,this._nextBoomAt=Math.max(this._nextBoomAt,e+2)}},typeof document<`u`&&typeof document.addEventListener==`function`&&document.addEventListener(`visibilitychange`,this._onVisibility),this._beatIndex=0,this._nextBeatTime=t.currentTime+.12,this._nextBoomAt=t.currentTime+8+Math.random()*12,this._timer=setInterval(()=>this._scheduleTick(),Pd),t.state===`suspended`)try{let e=t.resume();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}catch(e){try{console.warn(`[AudioEngine] 初始化失败，音频已禁用：`,e)}catch{}if(this._ready=!1,this._timer){try{clearInterval(this._timer)}catch{}this._timer=null}if(this._onVisibility&&typeof document<`u`&&typeof document.removeEventListener==`function`)try{document.removeEventListener(`visibilitychange`,this._onVisibility)}catch{}if(this._onVisibility=null,this.ctx=null,t)try{t.close()}catch{}}finally{this._initing=!1}}resume(){if(this.ctx)try{if(this.ctx.state===`suspended`||this.ctx.state===`interrupted`){let e=this.ctx.resume();e&&typeof e.catch==`function`&&e.catch(()=>{})}}catch{}}dispose(){if(this._timer){try{clearInterval(this._timer)}catch{}this._timer=null}if(this._onVisibility&&typeof document<`u`&&typeof document.removeEventListener==`function`)try{document.removeEventListener(`visibilitychange`,this._onVisibility)}catch{}this._onVisibility=null,this._ready=!1;let e=this.ctx;if(this.ctx=null,e)try{e.state!==`closed`&&e.close()}catch{}}setVolumes(e){e&&typeof e==`object`&&(e.master!==void 0&&(this.vol.master=Bd(Vd(e.master,this.vol.master),0,1)),e.music!==void 0&&(this.vol.music=Bd(Vd(e.music,this.vol.music),0,1)),e.sfx!==void 0&&(this.vol.sfx=Bd(Vd(e.sfx,this.vol.sfx),0,1)),this.ctx&&this._applyVolumes(.06,!1))}_applyVolumes(e=.06,t=!1){if(!this.ctx)return;let n=this.ctx.currentTime,r=(r,i)=>{if(r)try{t?(r.cancelScheduledValues(n),r.setValueAtTime(i,n)):(r.cancelScheduledValues(n),r.setTargetAtTime(i,n,Math.max(.01,e)))}catch{try{r.value=i}catch{}}};r(this.masterGain&&this.masterGain.gain,this.vol.master),r(this.sfxBus&&this.sfxBus.gain,this.vol.sfx),r(this.musicBus&&this.musicBus.gain,this.vol.music),r(this.sfxSend&&this.sfxSend.gain,this.vol.sfx*.55),r(this.musicSend&&this.musicSend.gain,this.vol.music*.7)}setMode(e){(e===`title`||e===`game`||e===`paused`)&&(this.mode=e,this.ready&&(this._applyLayers(!1),this._scheduleTick()))}setIntensity(e){let t=Bd(Math.round(Vd(e,0)),0,2);this.intensity=t,this.ready&&(this._applyLayers(!1),this._scheduleTick())}update(e){this._lastDt=Vd(e,0),this._scheduleTick()}_applyLayers(e=!1){if(!this.ctx||!this.layers)return;let t=this.ctx.currentTime,n={pad:0,drone:0,rhythm:0,ostinato:0,motif:0},r={wind:.8,hum:.5},i=this.mode,a=this.intensity;i===`title`?(n.pad=.92,n.drone=.2,n.motif=.9,r.wind=1,r.hum=.35):i===`paused`?(n.pad=.14,n.drone=.1,r.wind=.2,r.hum=.08):(r.wind=.82,r.hum=.55,a<=0?(n.pad=.24,n.drone=.36,n.rhythm=.42):a===1?(n.pad=.46,n.drone=.28,n.rhythm=.85):(n.pad=.56,n.drone=.4,n.rhythm=.95,n.ostinato=.85,r.wind=.7));let o=(n,r)=>{if(n)try{n.cancelScheduledValues(t),e?n.setValueAtTime(r,t):n.setTargetAtTime(r,t,zd)}catch{try{n.value=r}catch{}}};for(let e of Object.keys(n))o(this.layers[e]&&this.layers[e].gain,n[e]);this.ambience&&(o(this.ambience.windLevel&&this.ambience.windLevel.gain,r.wind),o(this.ambience.humLevel&&this.ambience.humLevel.gain,r.hum))}_buildGraph(){let e=this.ctx,t=e.createGain();t.gain.value=this.vol.master;let n=e.createDynamicsCompressor();n.threshold.value=-10,n.knee.value=12,n.ratio.value=4,n.attack.value=.003,n.release.value=.25;let r=e.createBiquadFilter();r.type=`highpass`,r.frequency.value=22,r.Q.value=.7;let i=e.createGain();i.gain.value=.95;let a=e.createWaveShaper();a.curve=this._makeLimiterCurve(.7,.9),a.oversample=`none`,t.connect(n),n.connect(a),a.connect(r),r.connect(i),i.connect(e.destination),this.masterGain=t,this.compressor=n,this.safetyLimiter=a,this.outputGain=i,this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.vol.sfx,this.musicBus=e.createGain(),this.musicBus.gain.value=this.vol.music,this.sfxBus.connect(t),this.musicBus.connect(t),this.reverb=e.createConvolver(),this.reverb.buffer=this._makeIR(2.6),this.reverbReturn=e.createGain(),this.reverbReturn.gain.value=.85,this.reverb.connect(this.reverbReturn),this.reverbReturn.connect(t),this.sfxSend=e.createGain(),this.sfxSend.gain.value=this.vol.sfx*.55,this.musicSend=e.createGain(),this.musicSend.gain.value=this.vol.music*.7,this.sfxSend.connect(this.reverb),this.musicSend.connect(this.reverb)}_makeCurve(e=2,t=0){let n=1024,r=new Float32Array(n),i=Math.tanh(e);for(let a=0;a<n;a++){let n=a/1023*2-1,o=Math.tanh(e*(n+t*n*n));o=i>1e-6?o/i:o,r[a]=Bd(o,-1,1)}return r}_makeLimiterCurve(e=.8,t=.96){let n=2048,r=new Float32Array(n),i=Math.max(1e-4,t-e);for(let a=0;a<n;a++){let n=a/2047*2-1,o=Math.abs(n),s=o;o>e&&(s=e+i*Math.tanh((o-e)/i)),r[a]=Bd(n<0?-s:s,-t,t)}return r}_makeNoise(e,t){let n=this.ctx,r=n.sampleRate,i=Math.max(1,Math.floor(r*t)),a=n.createBuffer(1,i,r),o=a.getChannelData(0);if(e===`brown`){let e=0;for(let t=0;t<i;t++){let n=Math.random()*2-1;e=(e+.02*n)/1.02,o[t]=Bd(e*3.5,-1,1)}}else if(e===`pink`){let e=0,t=0,n=0,r=0,a=0,s=0,c=0;for(let l=0;l<i;l++){let i=Math.random()*2-1;e=.99886*e+i*.0555179,t=.99332*t+i*.0750759,n=.969*n+i*.153852,r=.8665*r+i*.3104856,a=.55*a+i*.5329522,s=-.7616*s-i*.016898,o[l]=Bd((e+t+n+r+a+s+c+i*.5362)*.11,-1,1),c=i*.115926}}else for(let e=0;e<i;e++)o[e]=Math.random()*2-1;return a}_makeIR(e=2.6){let t=this.ctx,n=t.sampleRate,r=Math.max(1,Math.floor(n*e)),i=Math.floor(n*.012),a=t.createBuffer(2,r,n);for(let e=0;e<2;e++){let t=a.getChannelData(e),o=0;for(let a=0;a<r;a++){if(a<i){t[a]=0;continue}let s=(a-i)/n,c=Math.random()*2-1;o=o*.68+c*.32;let l=Math.exp(-s*2.1)*Math.max(0,1-a/r)**1.5,u=0;a===i+Math.floor(n*(.017+e*.004))&&(u=.55),a===i+Math.floor(n*(.037+e*.006))&&(u=.35),a===i+Math.floor(n*(.061+e*.009))&&(u=.22),t[a]=o*l*(e===0?1:.92)+u*(e===0?.5:-.5)}}return a}_v(){return{nodes:[],sources:[]}}_gain(e,t=1){let n=this.ctx.createGain();return n.gain.value=t,e.nodes.push(n),n}_biquad(e,t,n=1e3,r=.7){let i=this.ctx.createBiquadFilter();return i.type=t,i.frequency.value=Math.max(10,Vd(n,1e3)),i.Q.value=Math.max(1e-4,Vd(r,.7)),e.nodes.push(i),i}_shaper(e,t=`soft`,n=`none`){let r=this.ctx.createWaveShaper();return r.curve=this._curves[t]||this._curves.soft,r.oversample=n,e.nodes.push(r),r}_panner(e,t=0){let n=Bd(Vd(t,0),-1,1);if(typeof this.ctx.createStereoPanner==`function`){let t=this.ctx.createStereoPanner();return t.pan.value=n,e.nodes.push(t),t}return this._gain(e,1)}_end(e){if(!e.sources.length){for(let t of e.nodes)try{t.disconnect()}catch{}return}let t=e.sources[0];for(let n of e.sources)n.end>t.end&&(t=n);let n=e.nodes.slice(),r=e.sources.map(e=>e.src);t.src.onended=()=>{for(let e of n)try{e.disconnect()}catch{}for(let e of r)try{e.disconnect()}catch{}}}_canPlay(){return this._ready===!0&&!!this.ctx&&this.ctx.state===`running`}_safe(e){if(!this._canPlay())return;let t=this.ctx,n=this._v();try{e.call(this,t.currentTime+.004,n)}catch{}finally{this._end(n)}}_nz(e,t,n,r={}){let i=this.ctx,a=this._noise[r.buf||`white`]||this._noise.white;if(!a)return null;let o=i.createBufferSource();o.buffer=a,o.loop=!0,r.rate&&o.playbackRate.setValueAtTime(Math.max(.25,Vd(r.rate,1)),t);let s=Math.max(1e-4,Vd(r.peak,.3)),c=Math.max(5e-4,Vd(r.attack,.002)),l=Math.max(0,Vd(r.hold,0)),u=Math.max(.01,Vd(r.dur,.1)),d=t+c+l+u,f=i.createGain();f.gain.setValueAtTime(0,t),f.gain.linearRampToValueAtTime(s,t+c),l>0&&f.gain.setValueAtTime(s,t+c+l),f.gain.exponentialRampToValueAtTime(1e-4,d);let p=o;if(r.shaper){let t=i.createWaveShaper();t.curve=this._curves[r.shaper]||this._curves.soft,t.oversample=r.oversample||`none`,p.connect(t),p=t,e.nodes.push(t)}if(r.filter&&r.filter!==`none`){let n=i.createBiquadFilter();n.type=r.filter;let a=Math.max(20,Vd(r.freq,1e3));if(n.frequency.setValueAtTime(a,t),r.freqEnd){let e=Math.max(20,Vd(r.freqEnd,a)),i=Math.max(.005,Vd(r.sweep,c+l+u));n.frequency.exponentialRampToValueAtTime(e,t+i)}n.Q.value=Math.max(1e-4,Vd(r.q,.7)),p.connect(n),p=n,e.nodes.push(n)}p.connect(f),f.connect(n),e.nodes.push(f);let m=Math.max(0,a.duration-.15),h=Math.random()*m;return o.start(t,h),o.stop(d+.03),e.sources.push({src:o,end:d+.03}),f}_osc(e,t,n,r={}){let i=this.ctx,a=i.createOscillator();a.type=r.type||`sine`;let o=Math.max(10,Vd(r.freq,440));if(a.frequency.setValueAtTime(o,t),r.freqEnd){let e=Math.max(10,Vd(r.freqEnd,o)),n=Math.max(.005,Vd(r.sweep,.1));a.frequency.exponentialRampToValueAtTime(e,t+n)}r.detune&&a.detune.setValueAtTime(Vd(r.detune,0),t);let s=Math.max(1e-4,Vd(r.peak,.2)),c=Math.max(5e-4,Vd(r.attack,.002)),l=Math.max(0,Vd(r.hold,0)),u=Math.max(.01,Vd(r.decay,.1)),d=t+c+l+u,f=i.createGain();f.gain.setValueAtTime(0,t),f.gain.linearRampToValueAtTime(s,t+c),l>0&&f.gain.setValueAtTime(s,t+c+l),f.gain.exponentialRampToValueAtTime(1e-4,d);let p=a;if(r.filter&&r.filter!==`none`){let n=i.createBiquadFilter();n.type=r.filter;let a=Math.max(20,Vd(r.cutoff,1e3));if(n.frequency.setValueAtTime(a,t),r.cutoffEnd){let e=Math.max(20,Vd(r.cutoffEnd,a)),i=Math.max(.005,Vd(r.cutoffSweep,c+l+u));n.frequency.exponentialRampToValueAtTime(e,t+i)}n.Q.value=Math.max(1e-4,Vd(r.q,.7)),p.connect(n),p=n,e.nodes.push(n)}if(r.shaper){let t=i.createWaveShaper();t.curve=this._curves[r.shaper]||this._curves.soft,t.oversample=r.oversample||`none`,p.connect(t),p=t,e.nodes.push(t)}return p.connect(f),f.connect(n),e.nodes.push(f),a.start(t),a.stop(d+.03),e.sources.push({src:a,end:d+.03}),f}_sfxBusOut(e,t=1,n=0){let r=Bd(Vd(t,1),0,4),i=this._gain(e,1),a=this._gain(e,r);if(i.connect(a),a.connect(this.sfxBus),n>0){let t=this._gain(e,r*Bd(Vd(n,0),0,2));i.connect(t),t.connect(this.sfxSend)}return i}_spatialOut(e,t,n,r={}){let i=Math.max(0,Vd(t,0)),a=Bd(Vd(r.gain,1),0,4),o=Bd(1/(1+(i/14)**1.15),.03,1)*a,s=Bd(Vd(r.lpScale,1),.1,4),c=Bd((17500*Math.exp(-i/55)+500)*s,250,19e3),l=this._gain(e,1),u=this._biquad(e,`lowpass`,c,.6);l.connect(u);let d=this._panner(e,n);u.connect(d);let f=this._gain(e,o);d.connect(f),f.connect(this.sfxBus);let p=Bd(Vd(r.send,.2),0,2);if(p>0){let t=this._gain(e,o*p);d.connect(t),t.connect(this.sfxSend)}return l}uiClick(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.2,.06);this._osc(t,e,n,{type:`triangle`,freq:1180,freqEnd:760,sweep:.028,peak:.5,attack:.001,decay:.045}),this._nz(t,e,n,{buf:`white`,filter:`bandpass`,freq:3200,q:1.2,peak:.22,attack:5e-4,dur:.014})})}uiHover(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.1,.03);this._osc(t,e,n,{type:`sine`,freq:1900,freqEnd:2200,sweep:.02,peak:.32,attack:.001,decay:.028})})}shoot(e=`rifle`){this._safe((t,n)=>{let r=e===`pistol`,i=this._sfxBusOut(n,r?.78:.58,r?.32:.16),a=this._gain(n,1),o=this._shaper(n,`soft`,`2x`);a.connect(o),o.connect(i);let s=1+(Math.random()-.5)*.05;r?(this._nz(n,t,a,{buf:`white`,filter:`highpass`,freq:3e3*s,q:.7,peak:.5,attack:6e-4,dur:.045}),this._nz(n,t,a,{buf:`white`,shaper:`fuzz`,oversample:`2x`,filter:`lowpass`,freq:2100*s,freqEnd:300,sweep:.28,q:.9,peak:.9,attack:.0015,dur:.34}),this._nz(n,t,a,{buf:`white`,filter:`bandpass`,freq:720*s,q:1,peak:.45,attack:.001,dur:.11}),this._osc(n,t,a,{type:`sine`,freq:200*s,freqEnd:36,sweep:.14,peak:1,attack:.001,decay:.3}),this._osc(n,t,a,{type:`sine`,freq:90*s,freqEnd:27,sweep:.2,peak:.42,attack:.002,decay:.42}),this._nz(n,t+.006,a,{buf:`white`,filter:`bandpass`,freq:2400,q:5,peak:.22,attack:6e-4,dur:.016}),this._osc(n,t+.006,a,{type:`triangle`,freq:540*s,peak:.06,attack:.001,decay:.09})):(this._nz(n,t,a,{buf:`white`,filter:`highpass`,freq:3900*s,q:.7,peak:.48,attack:5e-4,dur:.032}),this._nz(n,t,a,{buf:`white`,shaper:`fuzz`,oversample:`2x`,filter:`lowpass`,freq:4800*s,freqEnd:560,sweep:.12,q:.8,peak:.82,attack:.001,dur:.145}),this._nz(n,t,a,{buf:`white`,filter:`bandpass`,freq:1150*s,q:.9,peak:.32,attack:.001,dur:.06}),this._osc(n,t,a,{type:`sine`,freq:168*s,freqEnd:48,sweep:.09,peak:.88,attack:8e-4,decay:.165}),this._osc(n,t,a,{type:`sine`,freq:82*s,freqEnd:40,sweep:.14,peak:.4,attack:.002,decay:.2}),this._nz(n,t+.005,a,{buf:`white`,filter:`bandpass`,freq:2700,q:6,peak:.24,attack:6e-4,dur:.014}),this._osc(n,t+.005,a,{type:`triangle`,freq:1880*s,peak:.07,attack:8e-4,decay:.02}))})}hitmarker(e=!1,t=!1){this._safe((n,r)=>{let i=!!e,a=this._sfxBusOut(r,1,.03),o=i?2250:1400;if(this._osc(r,n,a,{type:`triangle`,freq:o,peak:i?.17:.16,attack:8e-4,decay:.03}),this._osc(r,n,a,{type:`sine`,freq:o*1.5,peak:.05,attack:6e-4,decay:.018}),this._nz(r,n,a,{buf:`white`,filter:`highpass`,freq:5200,q:.7,peak:i?.17:.12,attack:4e-4,dur:.011}),i&&this._osc(r,n,a,{type:`sine`,freq:3600,peak:.055,attack:5e-4,decay:.035}),t){let e=i?1568:1175,t=i?2349:1760;this._osc(r,n+.012,a,{type:`triangle`,freq:e,peak:.13,attack:.002,decay:.07}),this._osc(r,n+.075,a,{type:`triangle`,freq:t,peak:.15,attack:.002,decay:.11}),this._osc(r,n+.075,a,{type:`sine`,freq:t*2,peak:.035,attack:.002,decay:.06})}})}killConfirm(e=!1){this._safe((t,n)=>{let r=this._sfxBusOut(n,1,.12),i=!!e,a=i?[1174.66,1567.98,2349.32]:[880,1318.51],o=i?.07:.085;a.forEach((e,i)=>{let a=t+i*o;this._osc(n,a,r,{type:`triangle`,freq:e,peak:.15,attack:.004,decay:.22}),this._osc(n,a,r,{type:`sine`,freq:e*2,peak:.035,attack:.004,decay:.12})})})}reload(e=`out`){(e===`out`||e===`in`||e===`rack`||e===`dry`)&&this._safe((t,n)=>{let r=this._sfxBusOut(n,.9,.09);e===`out`?(this._nz(n,t,r,{buf:`white`,filter:`bandpass`,freq:2500,q:5,peak:.3,attack:8e-4,dur:.02}),this._osc(n,t,r,{type:`triangle`,freq:880,peak:.08,attack:.001,decay:.035}),this._nz(n,t+.02,r,{buf:`white`,filter:`bandpass`,freq:900,freqEnd:480,sweep:.11,q:1,peak:.22,attack:.012,dur:.1}),this._osc(n,t+.1,r,{type:`sine`,freq:150,freqEnd:68,sweep:.05,peak:.2,attack:.002,decay:.07})):e===`in`?(this._nz(n,t,r,{buf:`white`,filter:`bandpass`,freq:620,freqEnd:1400,sweep:.09,q:1,peak:.2,attack:.018,dur:.075}),this._osc(n,t+.105,r,{type:`sine`,freq:115,freqEnd:55,sweep:.05,peak:.36,attack:.0015,decay:.085}),this._nz(n,t+.105,r,{buf:`white`,filter:`lowpass`,freq:1100,q:.7,peak:.25,attack:.001,dur:.03}),this._nz(n,t+.108,r,{buf:`white`,filter:`bandpass`,freq:2300,q:5,peak:.18,attack:6e-4,dur:.013})):e===`rack`?(this._nz(n,t,r,{buf:`white`,filter:`bandpass`,freq:2200,q:5,peak:.26,attack:8e-4,dur:.018}),this._osc(n,t,r,{type:`triangle`,freq:1050,peak:.06,attack:.001,decay:.05}),this._nz(n,t+.015,r,{buf:`white`,filter:`bandpass`,freq:720,freqEnd:1500,sweep:.075,q:2,peak:.14,attack:.008,dur:.07}),this._nz(n,t+.105,r,{buf:`white`,filter:`bandpass`,freq:3100,q:6,peak:.3,attack:6e-4,dur:.02}),this._osc(n,t+.105,r,{type:`triangle`,freq:1280,peak:.07,attack:.001,decay:.06}),this._osc(n,t+.106,r,{type:`sine`,freq:185,freqEnd:80,sweep:.05,peak:.18,attack:.0015,decay:.07})):(this._nz(n,t,r,{buf:`white`,filter:`highpass`,freq:2800,q:.7,peak:.2,attack:5e-4,dur:.012}),this._osc(n,t,r,{type:`triangle`,freq:1900,peak:.075,attack:8e-4,decay:.022}),this._osc(n,t,r,{type:`sine`,freq:130,freqEnd:80,sweep:.03,peak:.06,attack:.001,decay:.035}),this._osc(n,t+.006,r,{type:`triangle`,freq:2850,peak:.022,attack:.001,decay:.04}))})}weaponSwitch(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.85,.1);this._nz(t,e,n,{buf:`white`,filter:`bandpass`,freq:700,freqEnd:1800,sweep:.14,q:.9,peak:.22,attack:.025,dur:.12}),this._nz(t,e+.11,n,{buf:`white`,filter:`bandpass`,freq:2400,q:5,peak:.24,attack:8e-4,dur:.02}),this._osc(t,e+.11,n,{type:`sine`,freq:160,freqEnd:80,sweep:.05,peak:.18,attack:.002,decay:.07}),this._nz(t,e+.17,n,{buf:`white`,filter:`bandpass`,freq:1700,q:4,peak:.18,attack:8e-4,dur:.018})})}equip(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.9,.1);this._nz(t,e,n,{buf:`white`,filter:`bandpass`,freq:900,freqEnd:1500,sweep:.06,q:1,peak:.16,attack:.008,dur:.06}),this._nz(t,e+.06,n,{buf:`white`,filter:`bandpass`,freq:2100,q:5,peak:.26,attack:8e-4,dur:.018}),this._osc(t,e+.06,n,{type:`sine`,freq:140,freqEnd:68,sweep:.05,peak:.26,attack:.0015,decay:.08}),this._nz(t,e+.115,n,{buf:`white`,filter:`bandpass`,freq:2800,q:5,peak:.16,attack:6e-4,dur:.014})})}footstep(e=.5,t=`concrete`){if(!this._canPlay())return;let n=Bd(Vd(e,.5),0,1);n<.02||this._safe((e,r)=>{let i=t===`metal`||t===`sand`?t:`concrete`,a=.22+.58*n,o=this._sfxBusOut(r,a,.05),s=1+(Math.random()-.5)*.1;i===`metal`?(this._nz(r,e,o,{buf:`white`,filter:`bandpass`,freq:1650*s,q:2.6,peak:.34,attack:.0015,dur:.06}),this._nz(r,e,o,{buf:`white`,filter:`bandpass`,freq:4200*s,q:3,peak:.09,attack:.001,dur:.022}),this._osc(r,e,o,{type:`triangle`,freq:370*s,peak:.06,attack:.002,decay:.09,filter:`lowpass`,cutoff:1800,q:.7}),this._osc(r,e,o,{type:`sine`,freq:110*s,freqEnd:58,sweep:.04,peak:.3,attack:.002,decay:.065})):i===`sand`?(this._nz(r,e,o,{buf:`white`,filter:`bandpass`,freq:950*s,freqEnd:480,sweep:.07,q:.7,peak:.3,attack:.006,dur:.09}),this._nz(r,e,o,{buf:`brown`,filter:`lowpass`,freq:380,q:.8,peak:.26,attack:.004,dur:.07}),this._osc(r,e,o,{type:`sine`,freq:82*s,freqEnd:48,sweep:.03,peak:.12,attack:.004,decay:.055})):(this._nz(r,e,o,{buf:`white`,filter:`bandpass`,freq:760*s,q:1.2,peak:.33,attack:.0015,dur:.042}),this._nz(r,e,o,{buf:`brown`,filter:`lowpass`,freq:260,q:.8,peak:.24,attack:.002,dur:.05}),this._osc(r,e,o,{type:`sine`,freq:112*s,freqEnd:54,sweep:.035,peak:.3,attack:.0015,decay:.06}),this._nz(r,e,o,{buf:`white`,filter:`highpass`,freq:2500,q:.7,peak:.06,attack:.001,dur:.016}))})}jump(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.8,.06);this._nz(t,e,n,{buf:`white`,filter:`bandpass`,freq:380,freqEnd:950,sweep:.14,q:.8,peak:.2,attack:.03,dur:.13}),this._osc(t,e+.03,n,{type:`sine`,freq:95,freqEnd:58,sweep:.06,peak:.18,attack:.004,decay:.1})})}land(e=.5){this._safe((t,n)=>{let r=Bd(Vd(e,.5),0,1),i=this._sfxBusOut(n,.35+.65*r,.08);this._osc(n,t,i,{type:`sine`,freq:135,freqEnd:42,sweep:.075,peak:.58,attack:.002,decay:.16}),this._nz(n,t,i,{buf:`brown`,filter:`lowpass`,freq:620,freqEnd:170,sweep:.11,q:.8,peak:.4,attack:.002,dur:.12}),this._nz(n,t+.01,i,{buf:`white`,filter:`bandpass`,freq:1500,freqEnd:650,sweep:.05,q:.9,peak:.12,attack:.002,dur:.045})})}dash(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.85,.14);this._nz(t,e,n,{buf:`white`,filter:`bandpass`,freq:480,freqEnd:2600,sweep:.13,q:.8,peak:.3,attack:.022,dur:.16}),this._nz(t,e+.02,n,{buf:`white`,filter:`highpass`,freq:1800,q:.7,peak:.12,attack:.03,dur:.12}),this._osc(t,e,n,{type:`sawtooth`,freq:130,freqEnd:62,sweep:.18,peak:.16,attack:.015,decay:.18,filter:`lowpass`,cutoff:600,cutoffEnd:220,cutoffSweep:.16,q:1.5}),this._osc(t,e,n,{type:`sine`,freq:95,freqEnd:48,sweep:.07,peak:.22,attack:.006,decay:.14})})}enemyShoot(e=`trooper`,t=0,n=0){this._safe((r,i)=>{let a=e||`trooper`,o={trooper:{gain:.58,send:.2},elite:{gain:.64,send:.2},heavy:{gain:.82,send:.28},drone:{gain:.45,send:.15},boss:{gain:.98,send:.45}},s=o[a]||o.trooper,c=this._spatialOut(i,t,n,{gain:s.gain,send:s.send,lpScale:a===`drone`?1.15:1}),l=1+(Math.random()-.5)*.06;if(a===`drone`){let e=this._gain(i,1),t=this._shaper(i,`soft`,`2x`);e.connect(t),t.connect(c),this._osc(i,r,e,{type:`sawtooth`,freq:1900*l,freqEnd:420,sweep:.12,peak:.5,attack:.002,decay:.15,filter:`lowpass`,cutoff:4200,cutoffEnd:800,cutoffSweep:.13,q:2,shaper:`drive`}),this._osc(i,r,e,{type:`square`,freq:2600*l,freqEnd:900,sweep:.09,peak:.25,attack:.001,decay:.1,filter:`lowpass`,cutoff:3600,q:1}),this._nz(i,r,e,{buf:`white`,filter:`bandpass`,freq:3200*l,freqEnd:900,sweep:.1,q:1.2,peak:.35,attack:.001,dur:.1,shaper:`drive`}),this._osc(i,r,e,{type:`sine`,freq:120,freqEnd:60,sweep:.12,peak:.3,attack:.003,decay:.14})}else if(a===`boss`){let e=this._gain(i,1),t=this._shaper(i,`soft`,`2x`);e.connect(t),t.connect(c),this._nz(i,r,e,{buf:`white`,filter:`highpass`,freq:1800,q:.7,peak:.3,attack:6e-4,dur:.05}),this._nz(i,r,e,{buf:`white`,shaper:`fuzz`,oversample:`2x`,filter:`lowpass`,freq:2600*l,freqEnd:180,sweep:.5,q:.9,peak:.78,attack:.002,dur:.6}),this._osc(i,r,e,{type:`sine`,freq:120*l,freqEnd:26,sweep:.3,peak:.95,attack:.002,decay:.55}),this._osc(i,r,e,{type:`sawtooth`,freq:88*l,freqEnd:42,sweep:.45,peak:.3,attack:.006,decay:.5,filter:`lowpass`,cutoff:650,cutoffEnd:160,cutoffSweep:.45,q:2,shaper:`drive`}),this._osc(i,r,e,{type:`sine`,freq:58*l,freqEnd:24,sweep:.4,peak:.45,attack:.004,decay:.65}),this._nz(i,r+.01,e,{buf:`white`,filter:`bandpass`,freq:520,q:3,peak:.25,attack:.01,dur:.3}),this._nz(i,r+.05,e,{buf:`brown`,filter:`bandpass`,freq:260,freqEnd:120,sweep:.3,q:1,peak:.3,attack:.03,dur:.5})}else if(a===`heavy`){let e=this._gain(i,1),t=this._shaper(i,`soft`,`2x`);e.connect(t),t.connect(c),this._nz(i,r,e,{buf:`white`,filter:`highpass`,freq:2200*l,q:.7,peak:.25,attack:6e-4,dur:.035}),this._nz(i,r,e,{buf:`white`,shaper:`fuzz`,oversample:`2x`,filter:`lowpass`,freq:1500*l,freqEnd:240,sweep:.25,q:.9,peak:.75,attack:.0015,dur:.3}),this._osc(i,r,e,{type:`sine`,freq:112*l,freqEnd:36,sweep:.2,peak:.82,attack:.001,decay:.28}),this._osc(i,r,e,{type:`sine`,freq:60*l,freqEnd:28,sweep:.3,peak:.4,attack:.002,decay:.38}),this._nz(i,r+.006,e,{buf:`white`,filter:`bandpass`,freq:2600,q:4,peak:.16,attack:8e-4,dur:.014})}else a===`elite`?(this._nz(i,r,c,{buf:`white`,filter:`highpass`,freq:4200*l,q:.7,peak:.4,attack:5e-4,dur:.028}),this._nz(i,r,c,{buf:`white`,filter:`bandpass`,freq:1900*l,q:.8,peak:.3,attack:.001,dur:.05}),this._nz(i,r,c,{buf:`white`,shaper:`fuzz`,oversample:`2x`,filter:`lowpass`,freq:4200*l,freqEnd:800,sweep:.09,q:.9,peak:.58,attack:.001,dur:.105}),this._osc(i,r,c,{type:`sine`,freq:170*l,freqEnd:60,sweep:.07,peak:.6,attack:.001,decay:.11}),this._osc(i,r,c,{type:`triangle`,freq:880*l,peak:.08,attack:.001,decay:.025})):(this._nz(i,r,c,{buf:`white`,filter:`highpass`,freq:2600*l,q:.7,peak:.32,attack:6e-4,dur:.03}),this._nz(i,r,c,{buf:`white`,shaper:`fuzz`,oversample:`2x`,filter:`lowpass`,freq:3400*l,freqEnd:500,sweep:.12,q:.8,peak:.58,attack:.001,dur:.13}),this._osc(i,r,c,{type:`sine`,freq:140*l,freqEnd:48,sweep:.09,peak:.62,attack:.001,decay:.14}),this._osc(i,r,c,{type:`sine`,freq:70*l,freqEnd:36,sweep:.13,peak:.28,attack:.002,decay:.18}),this._nz(i,r+.004,c,{buf:`white`,filter:`bandpass`,freq:2800,q:5,peak:.18,attack:6e-4,dur:.012}))})}impact(e=`concrete`,t=0,n=0){this._safe((r,i)=>{let a=e===`metal`||e===`sand`?e:`concrete`,o=this._spatialOut(i,t,n,{gain:.72,send:.16,lpScale:1.1}),s=1+(Math.random()-.5)*.12;a===`metal`?(this._osc(i,r,o,{type:`triangle`,freq:2450*s,peak:.22,attack:8e-4,decay:.13}),this._osc(i,r,o,{type:`sine`,freq:3650*s,peak:.09,attack:8e-4,decay:.07}),this._osc(i,r,o,{type:`triangle`,freq:5150*s,peak:.045,attack:6e-4,decay:.04}),this._nz(i,r,o,{buf:`white`,filter:`highpass`,freq:3800,q:.7,peak:.26,attack:5e-4,dur:.022}),this._osc(i,r,o,{type:`sine`,freq:140,freqEnd:78,sweep:.04,peak:.12,attack:.001,decay:.045})):a===`sand`?(this._nz(i,r,o,{buf:`white`,filter:`lowpass`,freq:1500*s,freqEnd:300,sweep:.1,q:.7,peak:.3,attack:.004,dur:.11}),this._nz(i,r,o,{buf:`brown`,filter:`lowpass`,freq:420,q:.7,peak:.2,attack:.004,dur:.07}),this._osc(i,r,o,{type:`sine`,freq:85,freqEnd:55,sweep:.04,peak:.08,attack:.003,decay:.05})):(this._nz(i,r,o,{buf:`white`,filter:`bandpass`,freq:1550*s,freqEnd:480,sweep:.075,q:.9,peak:.34,attack:.001,dur:.075}),this._nz(i,r,o,{buf:`brown`,filter:`lowpass`,freq:650,q:.8,peak:.22,attack:.0015,dur:.055}),this._osc(i,r,o,{type:`sine`,freq:125,freqEnd:58,sweep:.04,peak:.2,attack:.0015,decay:.05}))})}enemyHit(e=!1){this._safe((t,n)=>{let r=!!e,i=this._sfxBusOut(n,.9,.08);this._osc(n,t,i,{type:`sine`,freq:145,freqEnd:62,sweep:.06,peak:.26,attack:.0015,decay:.08}),this._nz(n,t,i,{buf:`white`,shaper:`drive`,filter:`bandpass`,freq:880,q:1.2,peak:.24,attack:.001,dur:.05}),this._nz(n,t,i,{buf:`white`,filter:`highpass`,freq:2600,q:.7,peak:.12,attack:6e-4,dur:.013}),r&&(this._osc(n,t,i,{type:`triangle`,freq:2150,peak:.15,attack:8e-4,decay:.06}),this._nz(n,t,i,{buf:`white`,filter:`bandpass`,freq:3900,q:4,peak:.12,attack:6e-4,dur:.028}),this._osc(n,t,i,{type:`triangle`,freq:3300,peak:.06,attack:6e-4,decay:.035}))})}enemyDeath(e=0,t=0){this._safe((n,r)=>{let i=this._spatialOut(r,e,t,{gain:.85,send:.28}),a=1+(Math.random()-.5)*.08;this._osc(r,n,i,{type:`sine`,freq:122*a,freqEnd:38,sweep:.12,peak:.5,attack:.002,decay:.22}),this._nz(r,n,i,{buf:`white`,shaper:`fuzz`,filter:`lowpass`,freq:900,freqEnd:220,sweep:.16,q:.8,peak:.36,attack:.002,dur:.18}),this._osc(r,n,i,{type:`sawtooth`,freq:250*a,freqEnd:52,sweep:.34,peak:.18,attack:.005,decay:.38,filter:`lowpass`,cutoff:1100,cutoffEnd:220,cutoffSweep:.3,q:2,shaper:`drive`}),this._nz(r,n+.12,i,{buf:`white`,filter:`bandpass`,freq:1800,q:4,peak:.15,attack:8e-4,dur:.035}),this._osc(r,n+.17,i,{type:`sine`,freq:92*a,freqEnd:44,sweep:.08,peak:.28,attack:.002,decay:.15}),this._nz(r,n+.17,i,{buf:`brown`,filter:`lowpass`,freq:420,q:.8,peak:.2,attack:.002,dur:.09})})}explosion(e=0,t=0,n=1){let r=n?1:.68;this._explode(e,t,r,!1)}barrelExplode(e=0){let t=(Math.random()*2-1)*.25;this._explode(e,t,.95,!0)}_explode(e,t,n,r){this._safe((i,a)=>{let o=1+(Math.random()-.5)*.06,s=this._spatialOut(a,e,t,{gain:Bd(Vd(n,.8),.1,1.2)*.95,send:.5}),c=this._gain(a,1),l=this._shaper(a,`soft`,`2x`);c.connect(l),l.connect(s);let u=.7+.3*n;this._osc(a,i,c,{type:`sine`,freq:130*o,freqEnd:27,sweep:.24,peak:.95,attack:.002,decay:.5*u}),this._osc(a,i,c,{type:`sine`,freq:72*o,freqEnd:23,sweep:.4,peak:.5,attack:.003,decay:.8*u}),this._nz(a,i,c,{buf:`white`,shaper:`fuzz`,oversample:`2x`,filter:`lowpass`,freq:3800*o,freqEnd:180,sweep:.45,q:.8,peak:.95,attack:.002,dur:.7*u}),this._nz(a,i,c,{buf:`white`,filter:`highpass`,freq:1800,q:.7,peak:.32,attack:5e-4,dur:.06}),this._nz(a,i+.06,c,{buf:`white`,filter:`bandpass`,freq:2500*o,q:.8,peak:.16,attack:.03,hold:.1,dur:.55*u}),this._nz(a,i+.04,c,{buf:`brown`,filter:`lowpass`,freq:170,q:.9,peak:.38,attack:.03,hold:.12,dur:.85*u}),r&&(this._nz(a,i+.02,c,{buf:`white`,filter:`bandpass`,freq:780*o,q:3,peak:.2,attack:.002,dur:.3}),this._osc(a,i+.02,c,{type:`triangle`,freq:270*o,peak:.08,attack:.002,decay:.45}),this._nz(a,i+.24,c,{buf:`white`,filter:`bandpass`,freq:1300,q:4,peak:.12,attack:.001,dur:.04}))})}grenadePin(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.65,.2);this._nz(t,e,n,{buf:`white`,filter:`highpass`,freq:5e3,q:.7,peak:.16,attack:5e-4,dur:.012}),this._osc(t,e,n,{type:`sine`,freq:3300,peak:.1,attack:8e-4,decay:.075}),this._osc(t,e,n,{type:`triangle`,freq:4650,peak:.06,attack:8e-4,decay:.055}),this._osc(t,e,n,{type:`triangle`,freq:1500,peak:.05,attack:.001,decay:.025})})}throwGrenade(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.8,.08);this._nz(t,e,n,{buf:`white`,filter:`bandpass`,freq:480,freqEnd:1400,sweep:.13,q:.9,peak:.24,attack:.03,dur:.15}),this._nz(t,e+.03,n,{buf:`white`,filter:`highpass`,freq:2e3,q:.7,peak:.06,attack:.04,dur:.1})})}grenadeBounce(e=0,t=0){this._safe((n,r)=>{let i=this._spatialOut(r,e,t,{gain:.65,send:.22}),a=1+(Math.random()-.5)*.12;this._nz(r,n,i,{buf:`white`,filter:`bandpass`,freq:1900*a,q:4,peak:.3,attack:8e-4,dur:.025}),this._osc(r,n,i,{type:`triangle`,freq:690*a,peak:.09,attack:.001,decay:.06}),this._osc(r,n,i,{type:`sine`,freq:235*a,freqEnd:120,sweep:.04,peak:.2,attack:.0015,decay:.075}),this._nz(r,n,i,{buf:`brown`,filter:`lowpass`,freq:520,q:.8,peak:.13,attack:.001,dur:.035})})}alarm(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.6,.3),r=[0,1,0,1],i=[740,587.33];for(let a=0;a<4;a++){let o=e+a*.3,s=i[r[a]];this._osc(t,o,n,{type:`sawtooth`,freq:s,detune:-5,peak:.21,attack:.012,hold:.2,decay:.065,filter:`lowpass`,cutoff:1700,q:1.2,shaper:`soft`}),this._osc(t,o,n,{type:`square`,freq:s,detune:6,peak:.07,attack:.012,hold:.18,decay:.05,filter:`lowpass`,cutoff:1500,q:1}),this._osc(t,o,n,{type:`sine`,freq:s*2,peak:.035,attack:.015,hold:.16,decay:.05})}})}objectiveProgress(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.8,.06);this._osc(t,e,n,{type:`sine`,freq:880,peak:.11,attack:.002,decay:.075}),this._osc(t,e,n,{type:`triangle`,freq:1320,peak:.035,attack:.002,decay:.04}),this._nz(t,e,n,{buf:`white`,filter:`highpass`,freq:6e3,q:.7,peak:.05,attack:5e-4,dur:.01})})}objectiveDone(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.62,.42),r=this._gain(t,1),i=this._shaper(t,`soft`);r.connect(i),i.connect(n),[62,65,69,74,77].forEach((n,i)=>{let a=e+i*.09;this._osc(t,a,r,{type:`triangle`,freq:Hd(n),peak:.16,attack:.006,decay:.55,filter:`lowpass`,cutoff:2600,q:.7}),this._osc(t,a,r,{type:`sawtooth`,freq:Hd(n),detune:5,peak:.045,attack:.008,decay:.4,filter:`lowpass`,cutoff:1900,q:.8})}),[50,57,62,65].forEach((n,i)=>{this._osc(t,e+i*.02,r,{type:`triangle`,freq:Hd(n),peak:.06,attack:.35,hold:.35,decay:1.1,filter:`lowpass`,cutoff:1200,q:.7})}),this._nz(t,e+.25,r,{buf:`white`,filter:`highpass`,freq:6e3,q:.7,peak:.035,attack:.08,decay:.8}),this._osc(t,e+.42,r,{type:`sine`,freq:Hd(86),peak:.07,attack:.01,decay:1.2})})}bossRoar(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.78,.5),r=this._gain(t,1),i=this._shaper(t,`soft`,`2x`);r.connect(i),i.connect(n),this._osc(t,e,r,{type:`sine`,freq:58,freqEnd:23,sweep:1.8,peak:.65,attack:.08,hold:.25,decay:1.6}),this._osc(t,e,r,{type:`sine`,freq:110,freqEnd:45,sweep:1.5,peak:.25,attack:.15,hold:.2,decay:1.4,shaper:`soft`}),this._osc(t,e,r,{type:`sawtooth`,freq:98,freqEnd:42,sweep:1.9,detune:-9,peak:.34,attack:.16,hold:.35,decay:1.6,filter:`lowpass`,cutoff:950,cutoffEnd:150,cutoffSweep:1.6,q:2.4,shaper:`drive`}),this._osc(t,e,r,{type:`sawtooth`,freq:147,freqEnd:63,sweep:1.9,detune:8,peak:.2,attack:.18,hold:.3,decay:1.5,filter:`lowpass`,cutoff:1200,cutoffEnd:240,cutoffSweep:1.5,q:2.2,shaper:`drive`}),this._nz(t,e+.03,r,{buf:`brown`,shaper:`drive`,filter:`bandpass`,freq:240,freqEnd:110,sweep:1.5,q:1.2,peak:.4,attack:.12,hold:.3,dur:1.4}),this._osc(t,e+.08,r,{type:`triangle`,freq:740,freqEnd:360,sweep:.9,peak:.08,attack:.05,decay:.85}),this._nz(t,e+.05,r,{buf:`white`,filter:`bandpass`,freq:2400,q:6,peak:.1,attack:.06,dur:.8})})}playerHurt(e=.5){this._safe((t,n)=>{let r=Bd(Vd(e,.5),0,1),i=this._sfxBusOut(n,.9,.1),a=this._gain(n,1),o=this._biquad(n,`lowpass`,900,.7);a.connect(o),o.connect(i),this._osc(n,t,a,{type:`sine`,freq:112,freqEnd:44,sweep:.09,peak:.36+.34*r,attack:.002,decay:.2+.12*r}),this._nz(n,t,a,{buf:`brown`,filter:`lowpass`,freq:520,freqEnd:180,sweep:.12,q:.8,peak:.16+.22*r,attack:.002,dur:.13+.08*r}),this._nz(n,t,a,{buf:`white`,shaper:`drive`,filter:`bandpass`,freq:1200,q:1,peak:.08+.08*r,attack:.001,dur:.03}),this._osc(n,t+.04,i,{type:`sine`,freq:5200,peak:.012+.04*r,attack:.04,hold:.06,decay:.35+.35*r}),this._osc(n,t+.04,i,{type:`sine`,freq:5270,peak:.008+.022*r,attack:.04,hold:.05,decay:.3+.3*r})})}emptyMag(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.8,.04);this._nz(t,e,n,{buf:`white`,filter:`highpass`,freq:3e3,q:.7,peak:.15,attack:5e-4,dur:.01}),this._osc(t,e,n,{type:`triangle`,freq:1850,peak:.07,attack:8e-4,decay:.022}),this._osc(t,e,n,{type:`sine`,freq:130,freqEnd:80,sweep:.03,peak:.06,attack:.001,decay:.035}),this._osc(t,e+.012,n,{type:`triangle`,freq:2750,peak:.022,attack:.001,decay:.035})})}melee(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.82,.2);this._nz(t,e,n,{buf:`white`,filter:`bandpass`,freq:340,freqEnd:1900,sweep:.1,q:.9,peak:.28,attack:.035,dur:.14}),this._nz(t,e+.02,n,{buf:`white`,filter:`highpass`,freq:1600,q:.7,peak:.07,attack:.04,dur:.1});let r=e+.11;this._nz(t,r,n,{buf:`white`,filter:`bandpass`,freq:2800,q:3,peak:.3,attack:8e-4,dur:.03}),this._osc(t,r,n,{type:`triangle`,freq:640,peak:.12,attack:.001,decay:.12}),this._osc(t,r,n,{type:`sine`,freq:1950,peak:.05,attack:.001,decay:.05}),this._osc(t,r,n,{type:`sine`,freq:130,freqEnd:58,sweep:.05,peak:.3,attack:.0015,decay:.1})})}victory(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.55,.5),r=this._gain(t,1),i=this._shaper(t,`soft`);r.connect(i),i.connect(n),[62,66,69,74,78,81,86].forEach((n,i)=>{let a=e+i*.105;this._osc(t,a,r,{type:`triangle`,freq:Hd(n),peak:.14,attack:.005,decay:.6,filter:`lowpass`,cutoff:3e3,q:.7}),this._osc(t,a,r,{type:`sawtooth`,freq:Hd(n),detune:5,peak:.04,attack:.008,decay:.4,filter:`lowpass`,cutoff:2200,q:.8})}),[50,57,62,66,69].forEach((n,i)=>{this._osc(t,e+.62+i*.015,r,{type:`triangle`,freq:Hd(n),peak:.06,attack:.12,hold:.5,decay:1.4,filter:`lowpass`,cutoff:1500,q:.7})}),this._osc(t,e+.66,r,{type:`sine`,freq:Hd(86),peak:.1,attack:.01,decay:1.6}),this._osc(t,e+.66,r,{type:`sine`,freq:Hd(98),peak:.035,attack:.01,decay:1}),this._nz(t,e+.55,r,{buf:`white`,filter:`highpass`,freq:6e3,q:.7,peak:.03,attack:.12,hold:.1,dur:1}),this._osc(t,e+.62,r,{type:`sine`,freq:Hd(38),peak:.16,attack:.05,hold:.3,decay:1.2})})}defeat(){this._safe((e,t)=>{let n=this._sfxBusOut(t,.62,.55),r=this._gain(t,1),i=this._shaper(t,`soft`);r.connect(i),i.connect(n),[50,48,46,45].forEach((n,i)=>{let a=e+i*.42;this._osc(t,a,r,{type:`sawtooth`,freq:Hd(n),detune:-6,peak:.15,attack:.02,hold:.15,decay:1,filter:`lowpass`,cutoff:720,cutoffEnd:260,cutoffSweep:.9,q:1.8,shaper:`soft`}),this._osc(t,a,r,{type:`triangle`,freq:Hd(n),detune:4,peak:.1,attack:.02,hold:.15,decay:1,filter:`lowpass`,cutoff:900,q:.8})}),[38,45,50].forEach((n,i)=>{this._osc(t,e+1.5+i*.02,r,{type:`triangle`,freq:Hd(n),peak:.07,attack:.3,hold:.5,decay:1.8,filter:`lowpass`,cutoff:650,q:.7})}),this._osc(t,e+1.7,r,{type:`sine`,freq:62,freqEnd:26,sweep:.8,peak:.42,attack:.02,hold:.1,decay:1.4}),this._nz(t,e+.2,r,{buf:`brown`,filter:`lowpass`,freq:220,q:.8,peak:.22,attack:.4,hold:.4,dur:1.6}),this._osc(t,e+3,r,{type:`sine`,freq:55,freqEnd:30,sweep:.5,peak:.16,attack:.05,decay:.9})})}_buildMusic(){let e=this.ctx,t={};for(let n of[`pad`,`drone`,`rhythm`,`ostinato`,`motif`]){let r=e.createGain();r.gain.value=0,r.connect(this.musicBus),t[n]=r,this._persistentNodes.push(r)}this.layers=t;let n={pad:.5,drone:.12,ostinato:.2,motif:.55};for(let r of Object.keys(n)){let i=e.createGain();i.gain.value=n[r],t[r].connect(i),i.connect(this.musicSend),this._persistentNodes.push(i)}let r=e.createOscillator();r.type=`sine`,r.frequency.value=.06;let i=e.createGain();i.gain.value=140,r.connect(i),r.start(),this._persistentNodes.push(r,i),this.padChords=[];for(let n=0;n<Ud.length;n++){let r=Ud[n],a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=760,a.Q.value=.8,i.connect(a.frequency);let o=e.createGain();o.gain.value=+(n===0),a.connect(o),o.connect(t.pad),r.pad.forEach((t,n)=>{let r=Hd(t),i=e.createOscillator();i.type=`sawtooth`,i.frequency.value=r,i.detune.value=-7-n*.8;let o=e.createGain();o.gain.value=.085,i.connect(o),o.connect(a),i.start();let s=e.createOscillator();s.type=`triangle`,s.frequency.value=r,s.detune.value=6+n*.9;let c=e.createGain();c.gain.value=.1,s.connect(c),c.connect(a),s.start(),this._persistentNodes.push(i,s,o,c)}),this._persistentNodes.push(a,o),this.padChords.push({gain:o,filter:a})}let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=150,a.Q.value=.9,a.connect(t.drone);let o=e.createOscillator();o.type=`sine`,o.frequency.value=.07;let s=e.createGain();s.gain.value=32,o.connect(s),s.connect(a.frequency),o.start(),this._persistentNodes.push(a,o,s);for(let t of[{type:`sine`,freq:36.71,gain:.28,detune:-3},{type:`triangle`,freq:73.42,gain:.12,detune:4},{type:`sawtooth`,freq:73.42,gain:.06,detune:-7},{type:`sine`,freq:110,gain:.04,detune:5}]){let n=e.createOscillator();n.type=t.type,n.frequency.value=t.freq,n.detune.value=t.detune;let r=e.createGain();r.gain.value=t.gain,n.connect(r),r.connect(a),n.start(),this._persistentNodes.push(n,r)}}_setPadChord(e,t){if(this.padChords&&this.padChords.length)for(let n=0;n<this.padChords.length;n++)try{this.padChords[n].gain.gain.setTargetAtTime(+(n===e),t,.6)}catch{}}_kick(e,t,n){let r=this._v(),i=this.layers.rhythm,a=Bd(Vd(t,.5),1e-4,1.5);this._osc(r,e,i,{type:`sine`,freq:n?172:150,freqEnd:n?42:48,sweep:n?.13:.09,peak:a,attack:.0015,decay:n?.34:.24}),n&&this._osc(r,e,i,{type:`sine`,freq:64,freqEnd:40,sweep:.22,peak:a*.42,attack:.003,decay:.3}),this._nz(r,e,i,{buf:`white`,filter:`lowpass`,freq:1700,q:.7,peak:a*.16,attack:5e-4,dur:.018}),this._end(r)}_hat(e,t,n=!1){let r=this._v();this._nz(r,e,this.layers.rhythm,{buf:`white`,filter:`highpass`,freq:n?6200:7600,q:.7,peak:Math.max(1e-4,t),attack:.001,decay:n?.1:.032}),this._end(r)}_snare(e,t){let n=this._v(),r=this.layers.rhythm;this._nz(n,e,r,{buf:`white`,filter:`bandpass`,freq:1900,q:.8,peak:t,attack:.001,decay:.11}),this._nz(n,e,r,{buf:`white`,filter:`highpass`,freq:4200,q:.7,peak:t*.4,attack:8e-4,decay:.045}),this._osc(n,e,r,{type:`sine`,freq:185,freqEnd:120,sweep:.06,peak:t*.85,attack:.0015,decay:.075}),this._end(n)}_bassNote(e,t,n,r){let i=this._v(),a=this.layers.rhythm,o=Bd(Vd(t,73),20,400);this._osc(i,e,a,{type:`sawtooth`,freq:o,peak:n,attack:.006,hold:.09,decay:.2,filter:`lowpass`,cutoff:r?900:760,cutoffEnd:170,cutoffSweep:.18,q:r?3.2:2.6,shaper:`soft`}),this._osc(i,e,a,{type:`square`,freq:o,detune:5,peak:n*(r?.4:.3),attack:.006,hold:.06,decay:.16,filter:`lowpass`,cutoff:560,cutoffEnd:180,cutoffSweep:.15,q:1.4}),this._end(i)}_ostNote(e,t,n,r){let i=this._v(),a=this._panner(i,[-.3,.3,-.14,.14][r&3]);a.connect(this.layers.ostinato),this._osc(i,e,a,{type:`square`,freq:t,peak:n,attack:.002,hold:.015,decay:.055,filter:`lowpass`,cutoff:2500,cutoffEnd:1300,cutoffSweep:.07,q:1.2}),this._end(i)}_bell(e,t,n,r,i){let a=this._v(),o=this._panner(a,i);o.connect(this.layers.motif);let s=Bd(Vd(t,880),60,8e3);this._osc(a,e,o,{type:`sine`,freq:s,peak:n,attack:.012,hold:r?.04:0,decay:r?2.2:1.1}),this._osc(a,e,o,{type:`sine`,freq:s*2.005,peak:n*.26,attack:.008,decay:r?1.2:.65}),this._osc(a,e,o,{type:`triangle`,freq:s*3.01,peak:n*.07,attack:.005,decay:.45}),this._end(a)}_musicPulse(e,t,n){let r=this._v(),i=Hd(t),a=this.layers.rhythm;this._osc(r,e,a,{type:`sine`,freq:i,peak:n,attack:.03,hold:.06,decay:1.3}),this._osc(r,e,a,{type:`sine`,freq:i*2,peak:n*.22,attack:.03,hold:.02,decay:.7}),this._end(r)}_texture(e,t){let n=this._v();this._nz(n,e,this.layers.rhythm,{buf:`brown`,filter:`bandpass`,freq:420,freqEnd:980,sweep:2.2,q:.8,peak:t,attack:1.1,hold:.2,decay:.9}),this._end(n)}_scheduleBeat(e,t){if(!this.layers)return;let n=Math.floor(e/Ld),r=e%Ld,i=Math.floor(n/Rd)%Ud.length,a=Ud[i];if(r===0&&n%Rd===0&&this._setPadChord(i,Math.max(t,this.ctx.currentTime)),this.mode===`paused`)return;if(this.mode===`title`){if(Math.random()<[.4,.14,.26,.1][r]){let e=a.bell,n=e[Math.floor(Math.random()*e.length)],i=Math.random()<.38?Id*2:0,o=r===0||Math.random()<.3,s=(Math.random()*2-1)*.45,c=t+i+(Math.random()-.5)*.015;this._bell(c,Hd(n),o?.115:.085,o,s),o&&Math.random()<.3&&this._bell(c+.015,Hd(n-12),.045,!0,-s*.6)}return}let o=this.intensity;if(o<=0){r===0?(this._musicPulse(t,a.bass,.2),n%2==0&&this._texture(t+.3,.26)):r===2&&n%2==1&&this._musicPulse(t+Id*2,a.bass+7,.1);return}let s=o>=2;for(let e=0;e<4;e++){let i=r*4+e,o=t+e*Id;if(s?i===0||i===8?this._kick(o,.82,!0):i===4||i===12?this._kick(o,.7,!0):i===10?this._kick(o,.34,!0):i===14&&this._kick(o,.3,!0):i===0?this._kick(o,.52,!1):i===8?this._kick(o,.48,!1):i===10?this._kick(o,.27,!1):i===14&&n%2==1&&this._kick(o,.22,!1),s?(this._hat(o,i%4==2?.09:i%2==0?.06:.032,!1),i===14&&this._hat(o,.065,!0)):(i%2==0&&this._hat(o,i%4==2?.085:.055,!1),i===14&&n%2==0&&this._hat(o,.055,!0)),s&&(i===4||i===12)&&this._snare(o,.14),i%2==0){let e=i/2,t=[0,0,12,0,7,0,12,7],n=.165*(e===0||e===4?1.15:e===2||e===6?.95:.85)*(s?1.12:1);this._bassNote(o,Hd(a.bass+t[e]),n,s)}if(s){let e=a.arp,t=i%4==0?1.12:i%4==2?.9:.72;this._ostNote(o,Hd(e[i%4]),.075*t,i)}}}_scheduleTick(){if(!this.ready||!this.ctx)return;let e=this.ctx;if(e.state!==`running`||typeof document<`u`&&document.hidden)return;let t=e.currentTime;if(this._nextBoomAt<=0&&(this._nextBoomAt=t+8+Math.random()*12),t>=this._nextBoomAt){if(this.mode!==`paused`)try{this._distantBoom(t)}catch{}this._nextBoomAt=t+8+Math.random()*12}this._nextBeatTime<=0&&(this._nextBeatTime=t+.07),(this._nextBeatTime<t-.08||this._nextBeatTime>t+1.2)&&(this._beatIndex=0,this._nextBeatTime=t+.06);let n=t+Nd,r=0;for(;this._nextBeatTime<n&&r++<8;){try{this._scheduleBeat(this._beatIndex,this._nextBeatTime)}catch{}this._beatIndex++,this._nextBeatTime+=Fd}}_buildAmbience(){let e=this.ctx,t=e.createGain();t.gain.value=.8,t.connect(this.sfxBus);let n=e.createGain();n.gain.value=.8,n.connect(t);let r=e.createGain();r.gain.value=.22,r.connect(n);let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=420,i.Q.value=.65,i.connect(r);let a=e.createBufferSource();a.buffer=this._noise.brown,a.loop=!0,a.connect(i),a.start();let o=e.createOscillator();o.type=`sine`,o.frequency.value=.065;let s=e.createGain();s.gain.value=170,o.connect(s),s.connect(i.frequency),o.start();let c=e.createOscillator();c.type=`sine`,c.frequency.value=.1;let l=e.createGain();l.gain.value=.07,c.connect(l),l.connect(r.gain),c.start();let u=e.createBiquadFilter();u.type=`bandpass`,u.frequency.value=1500,u.Q.value=1.4;let d=e.createGain();d.gain.value=.045,u.connect(d),d.connect(n);let f=e.createBufferSource();f.buffer=this._noise.white,f.loop=!0,f.connect(u),f.start();let p=e.createOscillator();p.type=`sine`,p.frequency.value=.043;let m=e.createGain();m.gain.value=420,p.connect(m),m.connect(u.frequency),p.start();let h=e.createGain();h.gain.value=.5,h.connect(t);let g=e.createGain();g.gain.value=.3,g.connect(h);let _=e.createBiquadFilter();_.type=`lowpass`,_.frequency.value=130,_.Q.value=.8,_.connect(g);for(let t of[{type:`sine`,freq:36.71,gain:.55,detune:0},{type:`triangle`,freq:55,gain:.22,detune:5},{type:`sawtooth`,freq:73.42,gain:.1,detune:-6}]){let n=e.createOscillator();n.type=t.type,n.frequency.value=t.freq,n.detune.value=t.detune;let r=e.createGain();r.gain.value=t.gain,n.connect(r),r.connect(_),n.start(),this._persistentNodes.push(n,r)}let v=e.createOscillator();v.type=`sine`,v.frequency.value=.05;let y=e.createGain();y.gain.value=.06,v.connect(y),y.connect(g.gain),v.start(),this._persistentNodes.push(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y),this.ambience={bus:t,windLevel:n,humLevel:h}}_distantBoom(e){if(!this._canPlay())return;let t=this._v(),n=e+.02;try{let e=(Math.random()*2-1)*.6,r=this._gain(t,1),i=this._biquad(t,`lowpass`,260+Math.random()*140,.8),a=this._panner(t,e),o=this._gain(t,.1+Math.random()*.05),s=this._gain(t,.11);if(r.connect(i),i.connect(a),a.connect(o),o.connect(this.sfxBus),a.connect(s),s.connect(this.sfxSend),this._osc(t,n,r,{type:`sine`,freq:62,freqEnd:26,sweep:.25,peak:.85,attack:.02,decay:.55}),this._nz(t,n,r,{buf:`brown`,filter:`lowpass`,freq:230,q:.8,peak:.6,attack:.05,dur:.7}),Math.random()<.7){let e=n+.3+Math.random()*.3;this._osc(t,e,r,{type:`sine`,freq:55,freqEnd:25,sweep:.2,peak:.45,attack:.02,decay:.5}),this._nz(t,n+.3,r,{buf:`brown`,filter:`lowpass`,freq:190,q:.8,peak:.3,attack:.05,dur:.5})}}catch{}finally{this._end(t)}}};function Gd(){return new Wd}var Kd=e=>document.getElementById(e),qd=(e,t,n)=>e<t?t:e>n?n:e,Jd=(e,t,n)=>e+(t-e)*n,Yd=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),Xd=(e,t,n)=>{let r=t-e;return Math.abs(r)<=n?t:e+Math.sign(r)*n},Zd=()=>new Promise(e=>requestAnimationFrame(()=>e())),Qd=e=>new Promise(t=>setTimeout(t,e)),$d=e=>{let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),r=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`},ef=1.7,tf=19.5,nf=6.4,rf=4,af=4.6,of=6,sf=3,cf=[[`grunt`,-63,-15.5],[`grunt`,-58.5,-8.5],[`grunt`,-54,-8],[`grunt`,-65.5,-6],[`elite`,-62,-11.5],[`grunt`,54.5,-4.5],[`grunt`,57.5,-10.5],[`grunt`,66.5,-10.2],[`grunt`,69,-2.8],[`elite`,63.8,-1.8],[`grunt`,0,-46.5],[`grunt`,-6,-45],[`grunt`,6,-42],[`grunt`,-12,-49],[`elite`,1.5,-48],[`grunt`,-30,8],[`grunt`,30,-22],[`grunt`,34,26],[`grunt`,-38,24],[`grunt`,-24,-34]],lf={sens:1,fov:78,shake:!0,master:.8,sfx:.9,music:.55,quality:`high`,motionBlur:!0},uf={...lf};try{let e=localStorage.getItem(`ember-protocol-settings`);if(e){let t=JSON.parse(e);uf={...lf,...t},[`low`,`medium`,`high`,`ultra`].includes(uf.quality)||(uf.quality=`high`),uf.shake=uf.shake!==!1&&uf.shake!==0,(uf.master>1||uf.sfx>1||uf.music>1)&&(uf.master>1&&(uf.master/=100),uf.sfx>1&&(uf.sfx/=100),uf.music>1&&(uf.music/=100))}}catch{}function df(){try{localStorage.setItem(`ember-protocol-settings`,JSON.stringify(uf))}catch{}}var q={loadingFill:Kd(`loading-fill`),loadingPct:Kd(`loading-pct`),loadingText:Kd(`loading-text`),btnStart:Kd(`btn-start`),btnControls:Kd(`btn-controls`),btnSettings:Kd(`btn-settings`),btnResume:Kd(`btn-resume`),btnPauseSettings:Kd(`btn-pause-settings`),btnRestart:Kd(`btn-restart`),btnQuit:Kd(`btn-quit`),btnAgain:Kd(`btn-again`),btnResultTitle:Kd(`btn-result-title`),btnFullscreen:Kd(`btn-fullscreen`),setSens:Kd(`set-sens`),setSensOut:Kd(`set-sens-out`),setFov:Kd(`set-fov`),setFovOut:Kd(`set-fov-out`),setShake:Kd(`set-shake`),setMaster:Kd(`set-master`),setMasterOut:Kd(`set-master-out`),setSfx:Kd(`set-sfx`),setSfxOut:Kd(`set-sfx-out`),setMusic:Kd(`set-music`),setMusicOut:Kd(`set-music-out`),setMotionBlur:Kd(`set-motionblur`),qualityButtons:[...document.querySelectorAll(`[data-q]`)],adsLock:Kd(`ads-lock`),lockHint:Kd(`lock-hint`)},ff,pf,mf,hf,gf,_f,vf,yf,J,bf,xf,Sf,Y,X,Cf=!1,wf=!1,Z=`boot`,Tf=null,Ef=`title`,Df=0,Of=0,kf=0,Af=0,jf=0,Mf=0,Nf=0,Pf=0,Ff=!1,If=!1,Lf=!1,Rf=!1,zf=null,Bf=!1,Vf=!1,Hf=!1,Uf=!1,Wf=!1,Gf=0,Kf=0,qf=0,Jf={id:null,stage:0},Yf=!1,Xf=!1,Zf=!1,Qf=-1,$f=0,ep=0,tp=0,np=new Set,Q={pos:new V,vel:new V,yaw:0,pitch:0,eyeCur:ef,rollCur:0,grounded:!0,alive:!0,health:100,maxHealth:100,crouching:!1,sprinting:!1,moving:0,bobPhase:0,bobAmp:0,stepAccum:0,landDip:0,grenades:sf,dashCd:0,dashT:0,dashInvuln:0,invuln:0,slideT:0,slideCd:0,dashDir:new V,slideDir:new V,lastHurt:-100,damageTaken:0};function rp(){return{phase:`recon`,time:0,kills:0,headshots:0,coreKills:0,score:0,comboCount:0,comboTime:0,shotsFired:0,shotsHit:0,zoneA:!1,zoneB:!1,zoneCVisited:!1,bossSpawned:!1,bossDead:!1,assaultStarted:!1,assaultPending:!1,coreActive:!1,coreDone:!1,extractionActive:!1,evacTimer:0,won:!1,visited:{A:!1,B:!1,C:!1}}}var $=rp(),ip=[];function ap(e,t){ip.push({t:e,fn:t})}function op(){ip.length=0}function sp(e){for(let t=ip.length-1;t>=0;t--)if(ip[t].t-=e,ip[t].t<=0){let e=ip[t].fn;ip.splice(t,1);try{e()}catch(e){console.error(e)}}}var cp={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.42},uGrain:{value:.028},uChroma:{value:.16},uMotion:{value:0},uHurt:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime, uVignette, uGrain, uChroma, uMotion, uHurt;
    varying vec2 vUv;
    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);
      vec2 ca = c * (0.0008 + uChroma * 0.0018);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - ca).b;
      if (uMotion > 0.001) {
        vec3 acc = col;
        float wsum = 1.0;
        for (int i = 1; i <= 5; i++) {
          float f = float(i) / 5.0;
          vec2 suv = uv - c * (uMotion * 0.045 * f);
          acc += texture2D(tDiffuse, suv).rgb;
          wsum += 1.0;
        }
        col = acc / wsum;
      }
      col.r += uHurt * 0.18 * smoothstep(0.03, 0.5, r2);
      col.b -= uHurt * 0.03 * smoothstep(0.05, 0.5, r2);
      float vig = smoothstep(0.92, 0.25, length(c * vec2(1.06, 1.0)));
      col *= mix(1.0, vig, uVignette);
      float g = hash12(uv * vec2(1920.0, 1080.0) + fract(uTime) * 57.0) - 0.5;
      col += g * uGrain * (0.3 + dot(col, vec3(0.3)));
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `};function lp(e){let t=window.devicePixelRatio||1;return e===`ultra`?Math.min(2,Math.max(1.5,t*1.5)):e===`high`?Math.min(t,1.5):e===`medium`?Math.min(t,1):Math.min(t,.75)}function up(){ff=new Ll({canvas:Kd(`game-canvas`),antialias:!0,powerPreference:`high-performance`,stencil:!1,alpha:!1}),ff.outputColorSpace=Ie,ff.toneMapping=4,ff.toneMappingExposure=1.08,ff.shadowMap.enabled=!0,ff.shadowMap.type=1,ff.setPixelRatio(lp(uf.quality)),ff.setSize(window.innerWidth,window.innerHeight,!1),ff.info.autoReset=!0}function dp(){let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),n=new Zt(e,t,{type:g,samples:uf.quality===`low`?0:4,depthBuffer:!0});hf=new Kl(ff,n),hf.setPixelRatio(lp(uf.quality)),hf.setSize(e,t),yf=new ql(pf,mf),hf.addPass(yf),gf=new Yl(new B(e,t),.36,.6,.84),hf.addPass(gf),_f=new Ul(cp),hf.addPass(_f),vf=new Zl,hf.addPass(vf),gf.enabled=uf.quality!==`low`}function fp(e){if(uf.quality=e,ff){let t=lp(e);ff.setPixelRatio(t),ff.setSize(window.innerWidth,window.innerHeight,!1),hf&&(hf.setPixelRatio(t),hf.setSize(window.innerWidth,window.innerHeight)),gf&&(gf.enabled=e!==`low`),_f&&(_f.uniforms.uGrain.value=e===`low`?.014:.03),ff.toneMappingExposure=e===`low`?1.1:1.08}km(),df()}function pp(){if(!ff)return;let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);ff.setSize(e,t,!1),hf&&hf.setSize(e,t),mf&&(mf.aspect=e/t,mf.updateProjectionMatrix())}var mp=[],hp=[],gp=[],_p={};function vp(e,t,n,r=.6){let i=new ii(new Wr({map:e,color:t,transparent:!0,opacity:r,depthWrite:!1,blending:2,fog:!1,toneMapped:!0}));return i.scale.setScalar(n),i}function yp(){let e=J.textures;_p.ammoBoxMat=new va({color:2763814,roughness:.55,metalness:.55}),_p.ammoBoxMat2=new va({color:3422255,roughness:.5,metalness:.4}),_p.ammoGlow=new va({color:2298117,emissive:0xff9a42,emissiveIntensity:2.8,roughness:.4}),_p.healthMat=new va({color:0xdde3e5,roughness:.32,metalness:.25}),_p.healthBand=new va({color:398604,emissive:6487960,emissiveIntensity:2.6,roughness:.4}),_p.grenadeMat=new va({color:2238507,roughness:.4,metalness:.7,emissive:2167299,emissiveIntensity:.3}),_p.grenadeBand=new va({color:1707010,emissive:0xff8a3a,emissiveIntensity:2.2,roughness:.4}),J.pickupSpawns.forEach((t,n)=>{let r=new kn,i;if(t.type===`ammo`){let t=new H(new U(.5,.26,.34),_p.ammoBoxMat);t.position.y=.46,t.castShadow=!0;let n=new H(new U(.54,.05,.38),_p.ammoBoxMat2);n.position.y=.62,n.castShadow=!0;let a=new H(new U(.54,.045,.36),_p.ammoGlow);a.position.y=.5;let o=a.clone();o.position.y=.42;let s=new H(new U(.2,.05,.06),_p.ammoBoxMat2);s.position.y=.67,r.add(t,n,a,o,s),i=vp(e.glow,0xff9a42,1.35,.5)}else{let t=new H(new ea(.15,.16,.42,12),_p.healthMat);t.position.y=.5,t.castShadow=!0;let n=new H(new ea(.162,.162,.09,12),_p.healthBand);n.position.y=.5;let a=new H(new ea(.06,.08,.08,10),_p.ammoBoxMat2);a.position.y=.75,r.add(t,n,a),i=vp(e.glow,6487960,1.3,.5)}i.position.y=.55,r.add(i),r.position.copy(t.position),pf.add(r),mp.push({group:r,base:t.position.clone(),type:t.type,active:!0,respawn:0,phase:n*1.37,sprite:i})});let t=new ea(.34,.34,.9,14),n=new ea(.3,.3,.04,14),r=new ea(.355,.355,.16,14,1,!0),i=new sa(.34,.025,6,18);_p.barrelBody=new va({map:e.corrugated.map,normalMap:e.corrugated.normalMap,normalScale:new B(1.1,1.1),color:9382940,roughness:.56,metalness:.5,envMapIntensity:1}),_p.barrelLid=new va({map:e.brushed.map,normalMap:e.brushed.normalMap,color:3882562,roughness:.42,metalness:.85}),_p.barrelBand=new va({map:e.hazard,color:0xffffff,roughness:.52,metalness:.25,emissive:6965772,emissiveIntensity:.35}),J.barrelSpawns.forEach((e,a)=>{let o=new kn,s=new H(t,_p.barrelBody);s.position.y=.46,s.castShadow=!0,s.receiveShadow=!0;let c=new H(n,_p.barrelLid);c.position.y=.94,c.castShadow=!0;let l=new H(r,_p.barrelBand);l.position.y=.62;let u=new H(i,_p.barrelLid);u.rotation.x=Math.PI/2,u.position.y=.12;let d=u.clone();d.position.y=.84,o.add(s,c,l,u,d),o.position.copy(e),o.rotation.y=a*1.7,pf.add(o),hp.push({group:o,pos:e.clone(),alive:!0,hp:42,fuse:-1,radius:.36,glowUntil:0,labelGlow:null})}),_p.grenadeGeo=new oa(.085,12,10),_p.grenadeRingGeo=new sa(.087,.015,6,16)}function bp(){for(let e of mp)e.active=!0,e.respawn=0,e.group.visible=!0,e.group.position.copy(e.base),e.sprite&&(e.sprite.material.opacity=.5)}function xp(){for(let e of hp)e.alive=!0,e.hp=42,e.fuse=-1,e.group.visible=!0,e.group.scale.setScalar(1)}function Sp(){for(let e of gp)pf.remove(e.mesh);gp.length=0}function Cp(e,t){for(let n of mp){if(!n.active){n.respawn-=e,n.respawn<=0&&(n.active=!0,n.group.visible=!0);continue}if(n.group.position.y=n.base.y+.08+Math.sin(t*1.8+n.phase)*.055,n.group.rotation.y=t*.32+n.phase,n.sprite&&(n.sprite.material.opacity=.38+Math.sin(t*2.6+n.phase)*.14),!Q.alive)continue;let r=Q.pos.x-n.base.x,i=Q.pos.z-n.base.z;if(r*r+i*i<1.7*1.7){if(n.type===`health`){if(Q.health>=Q.maxHealth-.5)continue;let e=Q.health;Q.health=Math.min(Q.maxHealth,Q.health+28),Q.health-e>1&&Y.floatText(new V(n.base.x,1.15,n.base.z),`+${Math.round(Q.health-e)} 生命`,`heal`)}else n.type===`ammo`&&(xf.addAmmo(30,8),Q.grenades<sf&&Math.random()<.6&&Q.grenades++,Y.floatText(new V(n.base.x,1.15,n.base.z),`+ 弹药`,`heal`));X.uiClick(),Y.setVitals({health:Q.health,maxHealth:Q.maxHealth,dash:wp(),grenades:Q.grenades,maxGrenades:sf}),n.active=!1,n.group.visible=!1,n.respawn=n.type===`health`?38:30}}for(let n of hp)if(n.alive&&n.fuse>=0){n.fuse-=e;let r=2.6+Math.sin(t*48)*.7;n.group.scale.setScalar(1+Math.max(0,Math.sin(t*36))*.018*r*.3),Math.sin(t*30)>.4?n.group.position.x=n.pos.x+Math.sin(t*80)*.008:n.group.position.x=n.pos.x,n.fuse<=0&&Yp(n)}for(let t=gp.length-1;t>=0;t--){let n=gp[t];n.fuse-=e,n.vel.y-=tf*.82*e;let r=!1;for(let t=0;t<2;t++){let t=e/2,r=n.pos.x+n.vel.x*t,i=n.pos.z+n.vel.z*t,a=n.pos.y+n.vel.y*t,o=.085;for(let e of J.colliders)if(e.type===`cyl`){let t=r-e.x,s=i-e.z,c=e.r+o;if(t*t+s*s<c*c&&a<e.maxY&&a>e.minY-.4){let r=Math.hypot(t,s)||1e-4;n.pos.x=e.x+t/r*(c+.002),n.pos.z=e.z+s/r*(c+.002);let i=(n.vel.x*t+n.vel.z*s)/r;i<0&&(n.vel.x-=t/r*i*1.55,n.vel.z-=s/r*i*1.55,Math.abs(i)>.8&&X.grenadeBounce(qd(Math.hypot(n.pos.x-Q.pos.x,n.pos.z-Q.pos.z),0,40),0))}}for(let e of J.colliders)if(e.type===`box`&&!(a+o<e.minY||a-o>e.maxY)&&r>e.minX-o&&r<e.maxX+o&&i>e.minZ-o&&i<e.maxZ+o){let t=r-(e.minX-o),a=e.maxX+o-r,s=i-(e.minZ-o),c=e.maxZ+o-i,l=Math.min(t,a,s,c);l===t?(n.pos.x=e.minX-o,n.vel.x=-Math.abs(n.vel.x)*.42):l===a?(n.pos.x=e.maxX+o,n.vel.x=Math.abs(n.vel.x)*.42):l===s?(n.pos.z=e.minZ-o,n.vel.z=-Math.abs(n.vel.z)*.42):(n.pos.z=e.maxZ+o,n.vel.z=Math.abs(n.vel.z)*.42),X.grenadeBounce(qd(Math.hypot(n.pos.x-Q.pos.x,n.pos.z-Q.pos.z),0,40),0)}if(a-o<=0){if(a=o,n.vel.y<-1){let e=-n.vel.y;X.grenadeBounce(qd(Math.hypot(n.pos.x-Q.pos.x,n.pos.z-Q.pos.z),0,40),0),n.vel.y=e*.36,n.vel.x*=.7,n.vel.z*=.7,n.vel.y<1.1&&(n.vel.y=0)}else n.vel.y=0}if(n.pos.y=a,a>=0){let e=n.pos.x+n.vel.x*t,r=n.pos.z+n.vel.z*t,i=Math.hypot(e,r);i>J.bounds.radius-1?(n.pos.x=e/i*(J.bounds.radius-1),n.pos.z=r/i*(J.bounds.radius-1),n.vel.x*=-.3,n.vel.z*=-.3):(n.pos.x=e,n.pos.z=r)}n.mesh.position.copy(n.pos),n.mesh.rotation.x+=n.vel.z*t*3.2,n.mesh.rotation.z-=n.vel.x*t*3.2}n.fuse<=0&&(r=!0),r&&(pf.remove(n.mesh),gp.splice(t,1),Xp(n.pos))}}function wp(){return 1-qd(Q.dashCd/rf,0,1)}function Tp(e,t,n=.06){if(X&&Cf&&X.ctx)try{let r=X.ctx;if(r.state===`suspended`)return;let i=r.currentTime,a=r.createOscillator(),o=r.createGain();a.type=`square`,a.frequency.setValueAtTime(e,i),a.frequency.exponentialRampToValueAtTime(e*.62,i+t),o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(n,i+.012),o.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(o);let s=X.sfxBus||X.master||r.destination;o.connect(s),a.start(i),a.stop(i+t+.03)}catch{}}function Ep(){return{shoot:e=>X.shoot(e),reload:()=>X.reload(`out`),magOut:()=>{},reloadEnd:()=>{},equip:()=>X.equip(),weaponSwitch:()=>X.weaponSwitch(),emptyMag:()=>X.emptyMag()}}function Dp(){return{enemyShoot:(e,t,n)=>X.enemyShoot(e===`grunt`?`trooper`:e,t??0,n??0),enemyDeath:e=>X.enemyDeath(e===`boss`?6:12,0),enemyAlert:e=>{e!==`boss`&&Tp(e===`elite`?430:610,.16,e===`elite`?.08:.05)},enemyBulletWhiz:e=>{e&&Math.random()<.5&&Tp(240,.09,.035)},bossRoar:()=>X.bossRoar(),bossEnrage:()=>{X.bossRoar(),X.alarm()},bossAttack:()=>X.bossRoar(),explosion:(e=0,t=0,n=1)=>X.explosion(e,t,n)}}function Op(){let e=xf.hudState();e.mode===`reloading`?(Jf.id!==e.id&&(Jf.id=e.id,Jf.stage=0),Jf.stage===0&&e.reloadProgress>=.45&&(X.reload(`in`),Jf.stage=1),Jf.stage===1&&e.reloadProgress>=.86&&(X.reload(`rack`),Jf.stage=2)):Jf.id!==null&&(Jf.id=null,Jf.stage=0)}function kp(){if(X){if(Cf)try{X.resume()}catch{}else{Cf=!0;try{X.init(),X.resume()}catch(e){console.warn(`audio init failed`,e)}Ap();try{X.setMode(Z===`title`||Z===`boot`?`title`:Z===`paused`?`paused`:`game`)}catch{}}}}function Ap(){if(X)try{X.setVolumes({master:uf.master,sfx:uf.sfx,music:uf.music})}catch{}}function jp(){Q.pos.set(J.spawn.position.x,0,J.spawn.position.z),Q.vel.set(0,0,0),Q.yaw=J.spawn.yaw||0,Q.pitch=0,Q.eyeCur=ef,Q.rollCur=0,Q.grounded=!0,Q.alive=!0,Q.health=Q.maxHealth,Q.crouching=!1,Q.sprinting=!1,Q.moving=0,Q.bobPhase=0,Q.bobAmp=0,Q.stepAccum=0,Q.landDip=0,Q.grenades=sf,Q.dashCd=0,Q.dashT=0,Q.dashInvuln=0,Q.invuln=0,Q.slideT=0,Q.slideCd=0,Q.lastHurt=-100,Q.damageTaken=0,mf.rotation.order=`YXZ`,mf.position.set(Q.pos.x,Q.pos.y+ef,Q.pos.z),mf.rotation.set(0,Q.yaw,0),mf.fov=uf.fov,mf.updateProjectionMatrix(),mf.updateMatrixWorld(!0),$f=0,ep=0,Jf.id=null,Jf.stage=0}function Mp(e,t){Q.dashCd=Math.max(0,Q.dashCd-e),Q.dashInvuln=Math.max(0,Q.dashInvuln-e),Q.invuln=Math.max(0,Q.invuln-e),Q.dashT=Math.max(0,Q.dashT-e),Q.slideT=Math.max(0,Q.slideT-e),Q.slideCd=Math.max(0,Q.slideCd-e),qf=Math.max(0,qf-e),$f=Math.max(0,$f-e),ep=Math.max(0,ep-e);let n=xf?xf.adsBlend:0,r=uf.sens*.00205*(1-n*.24),i=-Gf*r,a=-Kf*r;Q.yaw+=i,Q.pitch=qd(Q.pitch+a,-1.45,1.45),Gf=0,Kf=0,Q.yaw>Math.PI*2&&(Q.yaw-=Math.PI*2),Q.yaw<-Math.PI*2&&(Q.yaw+=Math.PI*2);let o=+!!np.has(`KeyW`)-!!np.has(`KeyS`),s=+!!np.has(`KeyD`)-!!np.has(`KeyA`),c=Math.sin(Q.yaw),l=Math.cos(Q.yaw),u=-c,d=-l,f=l,p=-c,m=u*o+f*s,h=d*o+p*s,g=Math.hypot(m,h),_=g>.01;_&&(m/=g,h/=g);let v=np.has(`ControlLeft`)||np.has(`ControlRight`)||np.has(`KeyC`),y=np.has(`ShiftLeft`)||np.has(`ShiftRight`);Vf&&(Vf=!1,Q.grounded&&(Q.slideT=0,Q.vel.y=nf,Q.grounded=!1,X.jump()));let b=Math.hypot(Q.vel.x,Q.vel.z);if(v&&Q.grounded&&Q.slideT<=0&&Q.slideCd<=0&&(y||b>7)&&b>6&&_){Q.slideT=.62,Q.slideCd=1.05,Q.slideDir.set(m,0,h);let e=Math.max(b,10.4);Q.vel.x=m*e,Q.vel.z=h*e,X.footstep(.85,Bp(Q.pos.x,Q.pos.z)),Pp(.05)}let x=Q.slideT>0,S=y&&_&&o>0&&!v&&!x&&Q.grounded&&n<.15&&!Ff;Q.sprinting=S;let C=0;if(x?(C=4.2+7*(Q.slideT/.62),m=Q.slideDir.x,h=Q.slideDir.z):_&&(C=v?2.8:S?8.5:5.4,n>.05&&(C*=1-.36*n),Q.grounded||(C*=.86)),Q.dashT<=0){let t=_||x?m*C:0,n=_||x?h*C:0,r=Q.grounded?x?7:_?46:36:9;Q.vel.x=Xd(Q.vel.x,t,r*e),Q.vel.z=Xd(Q.vel.z,n,r*e)}if(Hf&&(Hf=!1,Q.dashCd<=0&&Q.alive&&(_||(m=u,h=d),Q.dashDir.set(m,0,h),Q.dashT=.22,Q.dashCd=rf,Q.dashInvuln=.26,Q.invuln=Math.max(Q.invuln,.18),Q.vel.x=m*24,Q.vel.z=h*24,Q.vel.y=Math.min(Q.vel.y,0),X.dash(),bf.dash(new V(Q.pos.x,.08,Q.pos.z),Q.dashDir),Pp(.12),Nf=1.8,Y.flash(`#8fd9ff`,.08,160))),Q.dashT>0){let e=7+19*(Q.dashT/.22);Q.vel.x=Q.dashDir.x*e,Q.vel.z=Q.dashDir.z*e}Q.vel.y-=tf*e;let w=Q.pos.x+Q.vel.x*e,T=Q.pos.z+Q.vel.z*e,[E,D]=bd(w,T,.38,J.colliders,J.bounds.radius-1.6);if(Math.abs(E-w)>1e-5&&(Q.vel.x*=.2),Math.abs(D-T)>1e-5&&(Q.vel.z*=.2),Q.pos.x=E,Q.pos.z=D,Q.grounded)Q.pos.y=0;else if(Q.pos.y+=Q.vel.y*e,Q.pos.y<=0){let e=-Q.vel.y;Q.pos.y=0,Q.vel.y=0,Q.grounded=!0,e>2.5&&(Q.landDip=Math.min(.22,e*.022),Pp(Math.min(.2,e*.018)),X.land(qd(e/11,.2,1))),Q.slideCd=Math.max(Q.slideCd,.08)}let ee=v||x;Q.crouching=ee;let O=x?.82:ee?1.1:ef;Q.eyeCur=Yd(Q.eyeCur,O,13,e);let k=Math.hypot(Q.vel.x,Q.vel.z);Q.moving=qd(k/8.5,0,1.2);let A=Q.grounded&&k>.6?qd(k/5.4,0,1.35):0;if(Q.bobAmp=Yd(Q.bobAmp,A,8,e),Q.grounded&&k>.5){Q.bobPhase+=e*(5.6+k*1.25),Q.stepAccum+=k*e;let t=S?2.7:2.05;Q.stepAccum>=t&&(Q.stepAccum=0,X.footstep(qd(k/8.4,.25,1),Bp(Q.pos.x,Q.pos.z)))}Q.landDip=Yd(Q.landDip,0,9,e);let j=0;_&&!x&&Q.grounded&&(j=-s*.03*qd(k/5.4,0,1)),x&&(j=.06),Q.dashT>0&&(j=.035),Q.rollCur=Yd(Q.rollCur,j,8,e),Q.alive&&Q.health<30&&Df-Q.lastHurt>6.5&&(Q.health=Math.min(30,Q.health+e*4.5)),Uf&&(Uf=!1,$p(),!Q.alive)||Wf&&(Wf=!1,em())}function Np(e,t){let n=xf?xf.adsBlend:0,r=1-n*.85,i=Math.sin(Q.bobPhase*2)*.019*Q.bobAmp*r,a=Math.cos(Q.bobPhase)*.022*Q.bobAmp*r,o=Math.sin(Q.yaw),s=Math.cos(Q.yaw),c=-o,l=Fp(t);mf.position.set(Q.pos.x+s*a,Q.pos.y+Q.eyeCur+i-Q.landDip,Q.pos.z+c*a),mf.rotation.order=`YXZ`,mf.rotation.set(Q.pitch+l.x,Q.yaw+l.y,Q.rollCur+l.z);let u=uf.fov*(xf?xf.zoomFactor:1);Q.sprinting&&(u+=3*(1-n*.7)),Q.dashT>0&&(u+=9*(Q.dashT/.22)),mf.fov=Yd(mf.fov,u,10,e),mf.updateProjectionMatrix(),mf.updateMatrixWorld(!0)}function Pp(e){tp=Math.min(1,tp+e*+!!uf.shake)}function Fp(e){let t=tp*tp;return t<2e-4?{x:0,y:0,z:0}:{x:(Math.sin(e*63)+Math.sin(e*41.3)*.6)*.011*t,y:(Math.sin(e*57+1.3)+Math.sin(e*37.1)*.6)*.011*t,z:(Math.sin(e*49+2.1)+Math.sin(e*33.7)*.5)*.014*t}}new V,new V;var Ip=new V(0,1,0);function Lp(e,t,n,r){let i=e.x-n.x,a=e.y-n.y,o=e.z-n.z,s=i*t.x+a*t.y+o*t.z,c=i*i+a*a+o*o-r*r,l=s*s-c;if(l<0)return-1;let u=Math.sqrt(l),d=-s-u;return d>.01?d:(d=-s+u,d>.01?d:-1)}function Rp(e,t,n,r,i,a,o){let s=-1,c=null,l=e.x-n,u=e.z-r,d=t.x*t.x+t.z*t.z;if(d>1e-9){let f=2*(l*t.x+u*t.z),p=l*l+u*u-i*i,m=f*f-4*d*p;if(m>=0){let l=Math.sqrt(m),u=(-f-l)/(2*d);if(u<0&&(u=(-f+l)/(2*d)),u>.02){let l=e.y+t.y*u;l>=a&&l<=o&&(s=u,c=new V((e.x+t.x*u-n)/i,0,(e.z+t.z*u-r)/i))}}}if(Math.abs(t.y)>1e-8)for(let l of[o,a]){let a=(l-e.y)/t.y;if(a>.02&&(s<0||a<s)){let u=e.x+t.x*a,d=e.z+t.z*a;(u-n)*(u-n)+(d-r)*(d-r)<=i*i&&(s=a,c=new V(0,l===o?1:-1,0))}}return s>0?{t:s,normal:c}:null}function zp(e,t){return Math.abs(e)<15&&t>26&&t<54}function Bp(e,t){return zp(e,t)?`metal`:Math.abs(e)<5.2||Math.hypot(e+61,t+25)<21||Math.hypot(e-58,t+12)<24||Math.hypot(e,t+51)<25||Math.abs(t+8)<4.5&&Math.abs(e)<78?`concrete`:`sand`}function Vp(e){let t=e.x-mf.position.x,n=e.z-mf.position.z,r=Math.hypot(t,n)||1,i=Math.cos(Q.yaw),a=-Math.sin(Q.yaw);return qd((t*i+n*a)/r*.75,-.8,.8)}function Hp(e,t,n){let r=n,i=null,a=null,o=[e.x,e.y,e.z],s=[t.x,t.y,t.z];for(let t=0;t<J.colliders.length;t++){let n=J.colliders[t];if(n.type===`box`){let e=0,t=r,c=-1,l=0,u=[n.minX,n.minY,n.minZ],d=[n.maxX,n.maxY,n.maxZ],f=!0;for(let n=0;n<3;n++)if(Math.abs(s[n])<1e-8){if(o[n]<u[n]||o[n]>d[n]){f=!1;break}}else{let r=(u[n]-o[n])/s[n],i=(d[n]-o[n])/s[n],a=-1;if(r>i){let e=r;r=i,i=e,a=1}if(r>e&&(e=r,c=n,l=a),i<t&&(t=i),e>t){f=!1;break}}if(!f||e<=.02||e>=r||c<0)continue;r=e,i=new V(c===0?l:0,c===1?l:0,c===2?l:0),a=n}else{let t=s.x*s.x+s.z*s.z;if(t>1e-9){let o=e.x-n.x,c=e.z-n.z,l=2*(o*s.x+c*s.z),u=o*o+c*c-n.r*n.r,d=l*l-4*t*u;if(d>=0){let o=Math.sqrt(d),c=(-l-o)/(2*t);if(c<.02&&(c=(-l+o)/(2*t),c<.02&&(c=1/0)),c<r){let t=e.y+s.y*c;t>=n.minY&&t<=n.maxY&&(r=c,a=n,i=new V((e.x+s.x*c-n.x)/n.r,0,(e.z+s.z*c-n.z)/n.r))}}}if(Math.abs(s.y)>1e-8)for(let t of[n.maxY,n.minY]){let o=(t-e.y)/s.y;if(o>.02&&o<r){let c=e.x+s.x*o,l=e.z+s.z*o;(c-n.x)*(c-n.x)+(l-n.z)*(l-n.z)<=n.r*n.r&&(r=o,a=n,i=new V(0,t===n.maxY?1:-1,0))}}}}if(!a)return null;let c=new V().copy(e).addScaledVector(t,r),l=`concrete`;return(a.type===`cyl`||i&&i.y>.75&&zp(c.x,c.z))&&(l=`metal`),zp(c.x,c.z)&&c.y>.22&&(l=`metal`),{t:r,point:c,normal:i,collider:a,surface:l}}function Up(e){if(!Q.alive||Z!==`playing`)return;$.shotsFired++;let t=e.origin,n=e.direction,r=e.range,i=`none`,a=null,o=null,s=null,c=null,l=Sf.getTargets();for(let e=0;e<l.length;e++){let o=l[e];if(!o.active||!o.enemy.alive)continue;let s=Lp(t,n,o.center,o.radius);s>.05&&s<r&&(r=s,i=`enemy`,a=o)}for(let e=0;e<hp.length;e++){let a=hp[e];if(!a.alive)continue;let c=Rp(t,n,a.pos.x,a.pos.z,.38,0,1.02);c&&c.t>.05&&c.t<r&&(r=c.t,i=`barrel`,o=a,s=c.normal)}let u=Hp(t,n,r);if(u&&u.t<r&&(r=u.t,i=`world`,s=u.normal,c=u.surface),n.y<-1e-4){let e=-t.y/n.y;e>.05&&e<r&&(r=e,i=`ground`,s=Ip,c=Bp(t.x+n.x*e,t.z+n.z*e),a=null,o=null)}let d=new V().copy(t).addScaledVector(n,r),f=r<=e.falloffStart?1:Math.max(e.falloffMin,1-(1-e.falloffMin)*qd((r-e.falloffStart)/(e.falloffEnd-e.falloffStart),0,1)),p={speed:e.weaponId===`pistol`?200:330,segLen:e.weaponId===`pistol`?2:3.2,radius:e.weaponId===`pistol`?.028:.02};if(bf.tracer(e.muzzle,d,e.def.tracerColor,p),i===`enemy`){let t=a,r=t.enemy,i=t.part||`body`,o=i===`head`?e.headMult:i===`core`?2.3:i===`legs`?.8:1,c=e.damage*o*f;$.shotsHit++;let l=s||new V().copy(n).multiplyScalar(-1),u=r.takeDamage(c,i),p=i===`core`?[3.4,1.85,.75]:i===`head`?[3,1.55,.5]:[2.7,1.4,.5];if(bf.enemyHit(d,l,{color:p,count:i===`head`?10:7}),X.hitmarker(i===`head`,u.killed),i===`core`?Y.hitmarker(u.killed?`kill`:`core`):Y.hitmarker(u.killed?i===`head`?`headkill`:`kill`:i===`head`?`head`:`normal`),(i===`head`||i===`core`)&&Y.floatText(d.clone().add(new V(0,.22,0)),`${Math.round(c)}`,i===`core`?`big`:`head`),i!==`core`){let e=Math.min(.22,c*.002);r.pos.x+=n.x*e,r.pos.z+=n.z*e}}else if(i===`barrel`){let t=s||new V().copy(n).multiplyScalar(-1);bf.impact(d,t,`metal`),X.impact(`metal`,r,Vp(d)),o.hp-=(e.weaponId===`pistol`?16:9)*f,o.hp<=0&&Yp(o)}else if(i===`world`||i===`ground`){let e=c||`concrete`;bf.impact(d,s,e),X.impact(e,r,Vp(d))}}function Wp(e,t=null){if(Z!==`playing`||!Q.alive||window.__EMBER_DEBUG_GOD__||Q.invuln>0)return;let n=e;if(Q.dashT>0&&(n*=.35),n=Math.max(.5,n),Q.health-=n,Q.damageTaken+=n,Q.lastHurt=Df,Mf=Math.min(1,Mf+n/24),Y.damageFlash(qd(n/22,.3,1)),t){let e=t.x-Q.pos.x,n=t.z-Q.pos.z,r=-Math.sin(Q.yaw),i=-Math.cos(Q.yaw),a=Math.cos(Q.yaw),o=-Math.sin(Q.yaw),s=Math.atan2(e*a+n*o,e*r+n*i);Y.addDamageDir(s)}X.playerHurt(qd(n/26,.22,1)),Pp(.14+n*.008),Q.health<=0&&(Q.health=0,Gp())}function Gp(){Q.alive&&(Q.alive=!1,Q.health=0,Q.vel.set(0,0,0),Q.sprinting=!1,Q.slideT=0,Q.dashT=0,wm(),op(),Z=`dead`,jf=0,xf.root.visible=!1,Y.interaction({show:!1}),Yf=!1,Y.setLowHealth(!1),Y.setCrosshair(.02,{ads:0,hidden:!0}),Y.setBoss(!1),Zf=!1,Y.setAlert(!1),Y.setCinema(!1),Y.flash(`#5a0c08`,.4,600),X.defeat(),Tp(120,.5,.1))}function Kp(e,t){if(Z!==`playing`&&Z!==`dead`)return;t.part;let n=!!t.headshot,r=!!t.core,i=e.isBoss;$.kills++,n&&$.headshots++,r&&$.coreKills++,$.comboCount++,$.comboTime=af;let a=1+Math.min(4,$.comboCount*.25),o=e.type===`grunt`?100:e.type===`elite`?250:3e3;n&&(o=Math.round(o*1.25)),r&&(o=Math.round(o*1.15)),i&&(o+=2500);let s=Math.round(o*a);$.score+=s,Y.setScore($.score,a,1),Y.addKill(i?`☠`:n?`◎`:`✕`,n?`爆头击杀`:r?`核心击毁`:i?`熔炉泰坦`:e.type===`elite`?`精英击杀`:`目标击毁`,n?`head`:i?`boss`:e.type===`elite`?`shock`:``),Y.floatText(new V(e.pos.x,e.pos.y+e.def.height+.35,e.pos.z),`+${s}`,i?`big`:n?`head`:`core`),X.killConfirm(n),i&&qp()}function qp(){$.bossDead||($.bossDead=!0,$.phase===`assault`&&($.phase=`bossDead`),Y.setBoss(!1),Zf=!1,op(),Y.banner(`TITAN DOWN // 熔炉泰坦已击毁`,2400),Y.toast(`TARGET DESTROYED // 目标击毁`,`熔炉泰坦 已击毁`,`指挥核心正在重新上线，准备接入`,3600),Y.radio(`指挥台：命中要害！泰坦倒了！干得漂亮，特工——去接入指挥核心。`,4200),X.objectiveDone(),$.score+=2e3,tm(),ap(2.6,()=>{$.bossDead&&!$.coreDone&&($.coreActive=!0,J.terminalC.setActive(!0),J.terminalC.completed||(J.terminalC.progress=0),Y.toast(`CORE ONLINE // 核心上线`,`指挥核心已激活`,`前往 C 区接入核心，启动撤离`,2800),tm())}))}function Jp(e,t){e.alive&&(e.alive=!1,e.fuse=t,t<=0&&(e.fuse=.06))}function Yp(e){if(e.group.visible===!1)return;e.alive=!1,e.group.visible=!1,e.fuse=-1,e.hp=0;let t=new V(e.pos.x,.55,e.pos.z);bf.explosion(t,{scale:1.15});let n=Math.hypot(t.x-Q.pos.x,t.z-Q.pos.z);X.barrelExplode(n),n<40&&Pp(qd(.55*(1-n/40),0,.55)),Qp(t,6.4,130,12),Zp(t,e)}function Xp(e){let t=new V(e.x,Math.max(.25,e.y),e.z);bf.explosion(t,{scale:1.2});let n=Math.hypot(t.x-Q.pos.x,t.z-Q.pos.z);X.explosion(n,0,1),Pp(qd(.62*(1-n/38),0,.62)),Qp(t,7,140,8.5),Zp(t,null)}function Zp(e,t){for(let n of hp){if(n===t||!n.alive||n.fuse>=0)continue;let r=Math.hypot(n.pos.x-e.x,n.pos.z-e.z);r<6.2&&Jp(n,.14+r*.035+Math.random()*.06)}}function Qp(e,t,n,r){for(let r of Sf.enemies){if(!r.alive)continue;let i=Math.hypot(r.pos.x-e.x,r.pos.z-e.z);if(i<t+(r.type===`boss`?.9:.3)){let e=n*(1-qd((i-.6)/t,0,.78))*(r.isBoss?.55:1),a=r.takeDamage(e,`body`);a&&a.killed}}if(Q.alive&&Z===`playing`){let n=Math.hypot(Q.pos.x-e.x,Q.pos.z-e.z);if(n<t){let i=r*(.35+.65*(1-qd(n/t,0,1)));i>.6&&Wp(i,e)}}}function $p(){if(ep>0)return;if(Q.grenades<=0){X.emptyMag(),Y.toast(`NO GRENADES // 没有手雷`,`破片手雷耗尽`,`搜索补给箱或控制终端获取补给`,1800);return}Q.grenades--,ep=.75,X.grenadePin(),X.throwGrenade();let e=new kn,t=new H(_p.grenadeGeo,_p.grenadeMat);t.castShadow=!0;let n=new H(_p.grenadeRingGeo,_p.grenadeBand);n.rotation.x=Math.PI/2,e.add(t,n);let r=vp(J.textures.glow,0xff7a35,.7,.55);e.add(r),pf.add(e);let i=new V;mf.getWorldDirection(i);let a=new V().copy(mf.position).addScaledVector(i,.55);a.y-=.12;let o=new V(Math.cos(Q.yaw),0,-Math.sin(Q.yaw));a.addScaledVector(o,.2),e.position.copy(a);let s=new V().copy(i).multiplyScalar(17.5);s.y+=3.6,s.x+=Q.vel.x*.45,s.z+=Q.vel.z*.45,gp.push({mesh:e,pos:a.clone(),vel:s,fuse:2.15}),Y.setVitals({health:Q.health,maxHealth:Q.maxHealth,dash:wp(),grenades:Q.grenades,maxGrenades:sf}),Pp(.04)}function em(){if($f>0)return;$f=.68,X.melee();let e=new V;mf.getWorldDirection(e);let t=mf.position,n=null,r=1e9;for(let i of Sf.enemies){if(!i.alive)continue;let a=i.pos.x-t.x,o=i.pos.z-t.z,s=Math.hypot(a,o);if(s>3.5+i.def.radius)continue;let c=i.pos.y+i.def.height*.55-t.y,l=Math.hypot(a,c,o)||1,u=a/l*e.x+c/l*e.y+o/l*e.z;if(u<.55)continue;let d=s-u*2;d<r&&(r=d,n=i)}if(Q.rollCur+=(Math.random()<.5?-1:1)*.02,Pp(.12),n){let t=n.isBoss?55:120,r=n.takeDamage(t,`body`),i=new V(n.pos.x,n.pos.y+n.def.height*.55,n.pos.z);bf.enemyHit(i,new V().copy(e).multiplyScalar(-1),{color:[3.2,1.8,.7],count:12}),X.hitmarker(!1,r.killed),Y.hitmarker(r.killed?`kill`:`normal`),Y.floatText(i.clone().add(new V(0,.4,0)),`${Math.round(t)}`,`big`);let a=n.isBoss?.08:.55;n.pos.x+=e.x*a,n.pos.z+=e.z*a}}function tm(){if(!Y||!J)return;let e=[];e.push({code:`A`,title:`夺取通讯枢纽`,sub:$.zoneA?`区域已控制 · SECURED`:`前往 A 区 · 按住 E 入侵通讯终端`,state:$.zoneA?`done`:`active`}),e.push({code:`B`,title:`夺取精炼厂`,sub:$.zoneB?`区域已控制 · SECURED`:`前往 B 区 · 按住 E 接管精炼控制`,state:$.zoneB?`done`:`active`});let t=$.bossDead?`done`:$.assaultStarted?`active`:`locked`;e.push({code:`C`,title:`击毁熔炉泰坦`,sub:$.bossDead?`目标已击毁 · 指挥核心上线`:$.bossSpawned?`C 区 · 攻击头部与胸口核心`:$.assaultStarted?`前往 C 区 · 指挥中枢`:`夺取 A 区与 B 区后解锁`,state:t});let n=$.won?`done`:$.extractionActive||$.bossDead?`active`:`locked`;e.push({code:`LZ`,title:`接入核心并撤离`,sub:$.coreDone||$.extractionActive?`前往 LZ 登陆区并坚守 6 秒`:$.bossDead?$.coreActive?`接入 C 区指挥核心，随后前往 LZ`:`指挥核心正在上线…`:`击毁熔炉泰坦后解锁`,state:n}),Y.setObjectives(e);let r=[];$.zoneA||r.push({position:J.zoneA.marker,code:`A`,label:`通讯枢纽`,cls:`cyan`}),$.zoneB||r.push({position:J.zoneB.marker,code:`B`,label:`精炼厂`,cls:`cyan`}),$.coreDone||r.push({position:J.zoneC.marker,code:`C`,label:`指挥中枢`,cls:`red`,state:$.assaultStarted?``:`locked`}),$.extractionActive&&r.push({position:J.extraction.center.clone().setY(4.8),code:`LZ`,label:`撤离区`,cls:`cyan`}),Y.setMarkers(r)}function nm(e){if(!e.completed){if(e.setCompleted(!0),e.progress=1,X.objectiveDone(),Y.flash(`#ffb168`,.12,300),Q.health=Math.min(Q.maxHealth,Q.health+30),xf.addAmmo(60,16),Q.grenades=Math.min(sf,Q.grenades+1),e===J.terminalA){if($.zoneA)return;$.zoneA=!0,Y.toast(`OBJECTIVE SECURED // 目标已占领`,`A 区 · 通讯枢纽已接管`,`弹药与生命补给已投放`,3e3),Y.radio(`指挥台：通讯阵列接入成功。铁幕的加密链路已经为我们敞开。`,3400)}else if(e===J.terminalB){if($.zoneB)return;$.zoneB=!0,Y.toast(`OBJECTIVE SECURED // 目标已占领`,`B 区 · 精炼厂已接管`,`弹药与生命补给已投放`,3e3),Y.radio(`指挥台：精炼厂控制权到手，燃料供给已切断。干得好。`,3400)}else if(e===J.terminalC){if($.coreDone)return;$.coreDone=!0,$.phase=`extraction`,$.extractionActive=!0,$.evacTimer=0,J.setExtractionActive(!0),X.alarm(),Y.toast(`EXTRACTION ONLINE // 撤离信标已激活`,`指挥核心已接入`,`前往 LZ 登陆区并坚守 6 秒`,3600),Y.banner(`EXTRACTION // 撤离信标已激活`,2200),Y.radio(`指挥台：核心数据已下载，撤离信标上线。回登陆区，我们带你回家，特工。`,4400),am(),tm();return}$.zoneA&&$.zoneB&&!$.assaultStarted&&($.assaultStarted=!0,$.phase=`assaultPending`,ap(1.5,()=>{rm()})),tm()}}function rm(){$.bossSpawned||$.phase===`result`||Z===`title`||Z===`result`||($.assaultStarted=!0,$.bossSpawned=!0,$.phase=`assault`,Sf.spawn(`boss`,-2,-55.5,{alerted:!0}),Sf.spawn(`grunt`,16,-37,{alerted:!0}),Sf.spawn(`grunt`,-16,-37,{alerted:!0}),Sf.spawn(`grunt`,9,-44,{alerted:!0}),Sf.spawn(`grunt`,-9,-44,{alerted:!0}),Sf.spawn(`elite`,12,-52,{alerted:!0}),Sf.alertArea(J.zoneC.center,48,null),X.alarm(),X.setIntensity(2),Qf=2,Y.setAlert(!1),Y.toast(`HIGH VALUE TARGET // 高危目标`,`熔炉泰坦 已部署`,`击毁重型指挥机甲，随后接入 C 区核心`,4200),Y.banner(`TITAN CLASS HOSTILE // 泰坦级敌人出现`,2200),Y.radio(`指挥台：雷达确认大型热源！熔炉泰坦正在启动。瞄准它的头部和胸口核心，不要让它贴近！`,4800),tm())}function im(e){if(Z!==`playing`)return;let t=Math.hypot(e.x-Q.pos.x,e.z-Q.pos.z);t<9&&(Pp(qd(.65*(1-t/9),.1,.65)),Y.damageFlash(qd(.6*(1-t/9),.15,.6)))}function am(){for(let[e,t,n]of[[`grunt`,13,28],[`grunt`,-13,28],[`grunt`,15,44],[`grunt`,-15,42],[`elite`,0,26],[`grunt`,4,23]])Sf.spawn(e,t,n,{alerted:!0})}function om(e){let t=null,n=null,r=1/0;for(let e of J.terminals){if(e.completed)continue;let t=e.position.x-Q.pos.x,i=e.position.z-Q.pos.z,a=Math.hypot(t,i);a<e.radius&&a<r&&(r=a,n=e)}if(n){if(!n.active)t={show:!0,title:`${n.title} // ${n.titleEn}`,progress:0,complete:!1,promptKey:`×`,sub:n===J.terminalC?`指挥核心离线 · 先击毁熔炉泰坦`:`终端离线`};else{let r=n.progress||0;if(np.has(`KeyE`)&&Q.alive){if(r<=1e-4&&!Xf&&(X.objectiveProgress(),Xf=!0),r=Math.min(1,r+e/n.holdTime),n.progress=r,r>=1){if(nm(n),n=null,t=null,Xf=!1,Y.interaction({show:!1,progress:0,complete:!1,title:``,sub:``,promptKey:`E`}),Z!==`playing`)return;Yf=!0,ap(.05,()=>{Y.interaction({show:!1})})}else t={show:!0,title:`${n.title} // ${n.titleEn}`,progress:r,complete:!1,promptKey:`E`,sub:`保持站位 · 正在接入终端…`}}else Xf=!1,r>0&&(r=Math.max(0,r-e*.9),n.progress=r),t={show:!0,title:`${n.title} // ${n.titleEn}`,progress:r,complete:!1,promptKey:`E`,sub:`按住 E 接入终端`}}}if(!t&&$.extractionActive&&Q.alive){let n=J.extraction.center.x-Q.pos.x,r=J.extraction.center.z-Q.pos.z;if(Math.hypot(n,r)<J.extraction.radius){if($.evacTimer=Math.min(of,$.evacTimer+e),t={show:!0,title:`呼叫撤离飞行器 // CALL EXTRACTION`,progress:$.evacTimer/of,complete:!1,promptKey:`LZ`,sub:`坚守撤离区 · 剩余 ${Math.max(0,of-$.evacTimer).toFixed(1)}s`},$.evacTimer>=of){Y.interaction({show:!1}),cm();return}}else $.evacTimer>0&&($.evacTimer=Math.max(0,$.evacTimer-e*.7))}t?(Y.interaction(t),Yf=!0):Yf&&=(Y.interaction({show:!1}),!1)}function sm(){for(let e of[J.zoneA,J.zoneB,J.zoneC])$.visited[e.id]||Math.hypot(Q.pos.x-e.center.x,Q.pos.z-e.center.z)<e.radius&&($.visited[e.id]=!0,e.id===`A`?Y.radio(`指挥台：你已进入 ${e.name} 区域。找到终端，按住 E 入侵。远处红桶是燃料桶——可以引爆。`,4200):e.id===`B`?Y.radio(`指挥台：精炼厂区域。终端在厂房西侧，小心巡逻的精英守卫。`,3800):e.id===`C`&&Y.radio(`指挥台：指挥中枢。这里就是核心所在，准备迎接重火力。`,3600))}function cm(){$.won||($.won=!0,$.phase=`won`,op(),Y.banner(`MISSION COMPLETE // 任务完成`,2e3),X.objectiveDone(),ap(.9,()=>{Cm(!0)}))}function lm(){return $.zoneA?$.zoneB?$.bossSpawned?$.bossDead?$.coreDone?$.extractionActive?`LZ · 呼叫撤离飞行器`:`自由行动`:$.coreActive?`C 区 · 接入指挥核心`:`等待指挥核心上线`:`C 区 · 击毁熔炉泰坦`:`C 区 · 前往指挥中枢`:`B 区 · 夺取精炼厂`:`A 区 · 夺取通讯枢纽`}function um(){op(),$=rp(),jp(),Sp(),xf.reset(),xf.root.visible=!0,Sf.clear(),xp(),bp();for(let e of J.terminals)e.completed=!1,e.progress=0;J.terminalA.setMode(`online`),J.terminalA.setActive(!0),J.terminalB.setMode(`online`),J.terminalB.setActive(!0),J.terminalC.setMode(`offline`),J.terminalC.setActive(!1),J.setExtractionActive(!1);for(let[e,t,n]of cf)Sf.spawn(e,t,n);Y.resetCombatUI(),Y.setBoss(!1),Y.setAlert(!1),Y.setCinema(!1),Y.clearRadio(),Y.setLowHealth(!1),Y.interaction({show:!1}),Y.setLockHint(!1),Y.setAmmo(xf.hudState()),Y.setVitals({health:Q.health,maxHealth:Q.maxHealth,dash:wp(),grenades:Q.grenades,maxGrenades:sf}),Y.setScore(0,1,0),Y.setCrosshair(.02,{ads:0,hidden:!0}),Yf=!1,Xf=!1,Zf=!1,Qf=-1,Jf.id=null,Jf.stage=0,Pp(0),tp=0,Mf=0,Nf=0,jf=0,Q.rollCur=0,q.adsLock&&q.adsLock.classList.add(`hidden`),tm(),mf.fov=uf.fov,mf.updateProjectionMatrix(),X.setIntensity(0),ap(1,()=>{Z===`playing`&&Y.radio(`指挥台：欢迎回来，特工。铁幕组织占领了 K-7 前哨站——先拿下 A 区通讯枢纽与 B 区精炼厂，打开通往指挥中枢的路。`,5600)})}function dm(){if(!Y)return;let e=Y.screens;for(let t of[`loading`,`title`,`pause`,`controls`,`settings`,`result`])e[t]&&e[t].classList.add(`hidden`)}function fm(){wm(),op(),Sp(),Z=`title`,Tf=null,Af=0,document.pointerLockElement&&document.exitPointerLock(),dm(),Y.hide(),Y.setBoss(!1),Y.interaction({show:!1}),Y.setLowHealth(!1),Y.clearRadio(),Y.setAlert(!1),Y.setCinema(!1),Y.setLockHint(!1),Yf=!1,q.adsLock&&q.adsLock.classList.add(`hidden`),xf.root.visible=!1,Y.screens.title&&Y.screens.title.classList.remove(`hidden`),X.setMode(`title`),X.setIntensity(0),mf.fov=58,mf.updateProjectionMatrix(),Fm(0)}function pm(){Z===`title`&&(kp(),X.setMode(`game`),dm(),Y.show(),um(),Z=`lockwait`,Y.setLockHint(!0),bm())}function mm(){if(xf){Z=`playing`,Tf=null,dm(),Y.screens.lockHint?.classList.add(`hidden`),Y.show(),xf.root.visible=!0,wm(),kp(),X.setMode(`game`);try{X.resume()}catch{}Y.setLockHint(!1),tm()}}function hm(){Z===`playing`&&(Z=`paused`,wm(),Y.setLockHint(!1),Y.screens.pause&&Y.screens.pause.classList.remove(`hidden`),Y.setPauseStats(lm(),$.kills,$d($.time)),X.setMode(`paused`))}function gm(){Z!==`paused`||Tf||(kp(),dm(),Z=`lockwait`,Y.setLockHint(!0),bm())}function _m(){Z===`paused`&&(kp(),dm(),Y.show(),um(),Z=`lockwait`,Y.setLockHint(!0),bm())}function vm(){Z===`result`&&(kp(),X.setMode(`game`),dm(),Y.show(),um(),Z=`lockwait`,Y.setLockHint(!0),bm())}function ym(){document.pointerLockElement&&document.exitPointerLock(),wm(),dm(),xf.root.visible=!1,fm()}function bm(){if(ff)try{let e=ff.domElement.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{Z===`lockwait`&&Y.setLockHint(!0)})}catch{Z===`lockwait`&&Y.setLockHint(!0)}}function xm(e,t){if(Y){Tf=e,Ef=t;for(let e of[`title`,`pause`,`controls`,`settings`])Y.screens[e]&&Y.screens[e].classList.add(`hidden`);Y.screens[e]?.classList.remove(`hidden`),e===`settings`&&km()}}function Sm(){if(!Tf)return;Y?.screens[Tf]&&Y.screens[Tf].classList.add(`hidden`);let e=Ef;Tf=null,e===`pause`?Z===`paused`&&Y.screens.pause&&Y.screens.pause.classList.remove(`hidden`):Z===`title`&&Y.screens.title&&Y.screens.title.classList.remove(`hidden`)}function Cm(e){if(Z===`result`)return;wm(),op(),document.pointerLockElement&&document.exitPointerLock(),Z=`result`,Tf=null,dm(),Y.hide(),Y.setBoss(!1),Y.interaction({show:!1}),Y.setLowHealth(!1),Y.clearRadio(),Y.setCinema(!1),Y.setAlert(!1),Y.setLockHint(!1),q.adsLock&&q.adsLock.classList.add(`hidden`),xf.root.visible=!1,Yf=!1;let t=$.shotsFired>0?Math.round($.shotsHit/$.shotsFired*100):0,n=$d($.time);if(e){let e=`C`;$.score>=1e4&&t>=45?e=`S`:$.score>=7e3?e=`A`:$.score>=4200&&(e=`B`),Y.showResult({success:!0,kicker:`OPERATION COMPLETE // 行动结束`,title:`任务成功`,sub:`K-7 前哨站已恢复控制 // OUTPOST SECURED`,rank:e,quote:{S:`“教科书级的突入。K-7 前哨站重新回到人类手里——今晚，铁幕睡不着了。”`,A:`“干净、利落、致命。指挥台向你致敬，特工。”`,B:`“任务完成，伤亡在可接受范围内。下次把准星再压低一点。”`,C:`“活着回来就是胜利。复盘一下，下次打得更漂亮。”`}[e],stats:[{label:`行动用时`,value:n},{label:`击毁目标`,value:$.kills},{label:`爆头击杀`,value:$.headshots},{label:`命中率`,value:`${t}%`},{label:`总得分`,value:$.score.toLocaleString(`en-US`),cls:`accent`}]}),X.setMode(`title`),X.victory()}else Y.showResult({success:!1,kicker:`OPERATION FAILED // 行动失败`,title:`任务失败`,sub:`特工生命体征消失 // SIGNAL LOST`,rank:`—`,quote:`“前哨站仍在铁幕手中。重整旗鼓，再次出击。”`,stats:[{label:`存活时间`,value:n},{label:`击毁目标`,value:$.kills},{label:`爆头击杀`,value:$.headshots},{label:`命中率`,value:`${t}%`},{label:`总得分`,value:$.score.toLocaleString(`en-US`)}]}),X.setMode(`title`)}function wm(){np.clear(),Ff=!1,If=!1,Lf=!1,Rf=!1,zf=null,Bf=!1,Vf=!1,Hf=!1,Uf=!1,Wf=!1,Gf=0,Kf=0}function Tm(e){if(e.code===`Escape`){if(Tf){Sm(),e.preventDefault();return}if(Z===`paused`){gm(),e.preventDefault();return}if(Z===`lockwait`){Y.setLockHint(!1),Z=`paused`,Y.screens.pause&&Y.screens.pause.classList.remove(`hidden`),Y.setPauseStats(lm(),$.kills,$d($.time)),X.setMode(`paused`),e.preventDefault();return}}else if(Z===`playing`&&(!e.target||e.target.tagName!==`INPUT`&&e.target.tagName!==`TEXTAREA`)&&((e.code===`Space`||e.code===`Tab`||e.code.startsWith(`Arrow`))&&e.preventDefault(),!e.repeat))switch(np.add(e.code),e.code){case`Space`:Vf=!0;break;case`KeyR`:Rf=!0;break;case`Digit1`:zf=`rifle`;break;case`Digit2`:zf=`pistol`;break;case`KeyQ`:Hf=!0;break;case`KeyG`:Uf=!0;break;case`KeyV`:Wf=!0}}function Em(e){np.delete(e.code)}function Dm(){window.addEventListener(`keydown`,Tm),window.addEventListener(`keyup`,Em),window.addEventListener(`blur`,()=>{wm()}),document.addEventListener(`mousemove`,e=>{document.pointerLockElement===ff.domElement&&Z===`playing`&&Q.alive&&(Gf+=qd(e.movementX||0,-320,320),Kf+=qd(e.movementY||0,-320,320))}),document.addEventListener(`mousedown`,e=>{Z===`playing`&&document.pointerLockElement===ff.domElement&&(e.button===0?(Ff=!0,Lf=!0):e.button===2&&(If=!0))}),document.addEventListener(`mouseup`,e=>{e.button===0?Ff=!1:e.button===2&&(If=!1)}),document.addEventListener(`contextmenu`,e=>{e.preventDefault()}),document.addEventListener(`wheel`,e=>{Z===`playing`&&document.pointerLockElement===ff.domElement&&(e.preventDefault(),qf>0||(qf=.22,xf&&xf.hudState().mode!==`switching`&&(zf=xf.currentId===`rifle`?`pistol`:`rifle`)))},{passive:!1}),document.addEventListener(`pointerlockchange`,()=>{document.pointerLockElement===ff.domElement?(Z===`lockwait`||Z===`paused`)&&mm():Z===`playing`&&hm()}),document.addEventListener(`pointerlockerror`,()=>{Z===`lockwait`&&Y.setLockHint(!0)}),document.addEventListener(`pointerdown`,()=>{kp(),Z===`lockwait`&&!Tf&&bm()},!0),document.addEventListener(`click`,e=>{e.target&&e.target.closest&&e.target.closest(`button`)&&Cf&&X&&X.uiClick()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Z===`playing`&&(document.pointerLockElement?document.exitPointerLock():hm())}),window.addEventListener(`resize`,pp),document.addEventListener(`fullscreenchange`,Om)}function Om(){if(!q.btnFullscreen)return;let e=!!document.fullscreenElement;q.btnFullscreen.innerHTML=e?`退出全屏 <span>EXIT FULLSCREEN</span>`:`切换全屏 <span>FULLSCREEN</span>`}function km(){if(q.setSens&&(q.setSens.value=uf.sens,q.setSensOut.textContent=Number(uf.sens).toFixed(2),q.setFov.value=uf.fov,q.setFovOut.textContent=String(Math.round(uf.fov)),q.setShake&&(q.setShake.checked=uf.shake!==!1),q.setMaster.value=Math.round(uf.master*100),q.setMasterOut.textContent=`${Math.round(uf.master*100)}%`,q.setSfx.value=Math.round(uf.sfx*100),q.setSfxOut.textContent=`${Math.round(uf.sfx*100)}%`,q.setMusic.value=Math.round(uf.music*100),q.setMusicOut.textContent=`${Math.round(uf.music*100)}%`,q.setMotionBlur&&(q.setMotionBlur.checked=!!uf.motionBlur),q.qualityButtons))for(let e of q.qualityButtons)e.classList.toggle(`active`,e.dataset.q===uf.quality)}function Am(){if(!q.setSens)return;let e=(e,t,n)=>{e&&e.addEventListener(t,n)};if(e(q.setSens,`input`,()=>{uf.sens=parseFloat(q.setSens.value),q.setSensOut.textContent=uf.sens.toFixed(2),df()}),e(q.setFov,`input`,()=>{uf.fov=parseFloat(q.setFov.value),q.setFovOut.textContent=String(Math.round(uf.fov)),df()}),e(q.setShake,`change`,()=>{uf.shake=!!q.setShake.checked,df()}),e(q.setMaster,`input`,()=>{uf.master=parseFloat(q.setMaster.value)/100,q.setMasterOut.textContent=`${Math.round(uf.master*100)}%`,Ap(),df()}),e(q.setSfx,`input`,()=>{uf.sfx=parseFloat(q.setSfx.value)/100,q.setSfxOut.textContent=`${Math.round(uf.sfx*100)}%`,Ap(),df()}),e(q.setMusic,`input`,()=>{uf.music=parseFloat(q.setMusic.value)/100,q.setMusicOut.textContent=`${Math.round(uf.music*100)}%`,Ap(),df()}),e(q.setMotionBlur,`change`,()=>{uf.motionBlur=q.setMotionBlur.checked,df()}),q.qualityButtons)for(let e of q.qualityButtons)e.addEventListener(`click`,()=>{fp(e.dataset.q),X.uiClick()});e(q.btnFullscreen,`click`,()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})})}function jm(){Z===`lockwait`&&bm()}function Mm(){let e=(e,t,n)=>{e&&e.addEventListener(t,n)};e(q.btnStart,`click`,pm),e(q.btnControls,`click`,()=>{kp(),xm(`controls`,`title`)}),e(q.btnSettings,`click`,()=>{kp(),xm(`settings`,`title`)}),e(q.btnResume,`click`,gm),e(q.btnPauseSettings,`click`,()=>xm(`settings`,`pause`)),e(q.btnRestart,`click`,_m),e(q.btnQuit,`click`,ym),e(q.btnAgain,`click`,vm),e(q.btnResultTitle,`click`,ym),document.querySelectorAll(`[data-close]`).forEach(e=>{e.addEventListener(`click`,()=>{e.dataset.close===`settings`&&df(),Sm()})}),e(q.lockHint,`click`,jm),e(Kd(`game-canvas`),`click`,()=>{Z===`lockwait`?bm():Z===`playing`&&document.pointerLockElement!==ff.domElement&&(Tf||bm())}),Om()}function Nm(e,t){let n=qd(e,0,100);q.loadingFill&&(q.loadingFill.style.width=`${n}%`),q.loadingPct&&(q.loadingPct.textContent=`${String(Math.round(n)).padStart(3,`0`)}%`),q.loadingText&&t&&(q.loadingText.textContent=t)}async function Pm(){if(document.fonts)try{await Promise.all([document.fonts.load(`700 48px Rajdhani`),document.fonts.load(`800 48px Rajdhani`),document.fonts.load(`700 48px Orbitron`),document.fonts.load(`900 48px Orbitron`),document.fonts.load(`400 24px "Share Tech Mono"`)]),await document.fonts.ready}catch{}}function Fm(e){Af+=e;let t=Af,n=Math.sin(t*.055)*.55-.18,r=34+Math.sin(t*.09)*3.5;mf.position.set(Math.sin(n)*r,9.2+Math.sin(t*.14)*1.1,16+Math.cos(n)*r*.88),mf.lookAt(0,5.8,-18+Math.sin(t*.07)*4),mf.rotation.z+=Math.sin(t*.17)*.012,Math.abs(mf.fov-58)>.01&&(mf.fov=58,mf.updateProjectionMatrix()),mf.updateMatrixWorld(!0)}function Im(e,t){$.comboTime>0&&($.comboTime=Math.max(0,$.comboTime-e),$.comboTime===0&&($.comboCount=0));let n=1+Math.min(4,$.comboCount*.25),r=xf.hudState();Y.setAmmo(r),Y.setVitals({health:Math.max(0,Q.health),maxHealth:Q.maxHealth,dash:wp(),grenades:Q.grenades,maxGrenades:sf}),Y.setCrosshair(xf.currentSpread,{ads:xf.adsBlend,reloading:r.mode===`reloading`,hidden:xf.adsBlend>.55||r.mode===`switching`}),q.adsLock&&q.adsLock.classList.toggle(`hidden`,xf.adsBlend<.55),Y.setLowHealth(Q.alive&&Q.health<35),Y.setScore($.score,n,$.comboTime/af),Y.update(e,{camera:mf,playerPos:Q.pos,yaw:Q.yaw,enemies:Sf.enemies,extractionActive:$.extractionActive,time:t}),Lm()}function Lm(){let e=Sf.boss;e&&e.alive?(Y.setBoss(!0,qd(e.hp/e.def.hp,0,1),`熔炉泰坦 // TITAN`),Zf=!0):Zf&&=(Y.setBoss(!1),!1)}function Rm(){let e=0;if(Sf.boss&&Sf.boss.alive)e=2;else if($.extractionActive)e=1;else for(let t of Sf.enemies)if(t.alive&&t.alerted&&Math.hypot(t.pos.x-Q.pos.x,t.pos.z-Q.pos.z)<52){e=1;break}if(e!==Qf){Qf=e;try{X.setIntensity(e)}catch{}}}var zm={fireHeld:!1,firePressed:!1,reloadPressed:!1,switchTo:null,toggleWeapon:!1,adsHeld:!1,sprinting:!1,moveAmount:0,grounded:!0,lookDX:0,lookDY:0};function Bm(e,t){$.time+=e,sp(e);let n=Q.yaw;if(Mp(e,Of),Z!==`playing`)return;Np(e,t);let r=Q.yaw-n;r>Math.PI&&(r-=Math.PI*2),r<-Math.PI&&(r+=Math.PI*2);let i=xf.hudState();zm.fireHeld=Ff,zm.firePressed=Lf,zm.reloadPressed=Rf,zm.switchTo=zf,zm.toggleWeapon=Bf,zm.adsHeld=If&&Q.alive&&!Q.sprinting,zm.sprinting=Q.sprinting,zm.moveAmount=qd(Math.hypot(Q.vel.x,Q.vel.z)/5.4,0,1.6),zm.grounded=Q.grounded,zm.lookDX=r,zm.lookDY=0,xf.update(e,zm),Lf=!1,Rf=!1,zf=null,Bf=!1,Op(),i.mode!==`reloading`&&xf.hudState().mode,Lm(),Sf.update(e,Of),Z===`playing`?(Cp(e,Of),Z===`playing`?(om(e),Z===`playing`?(sm(),Im(e,Of),Rm(),xf.hudState().mag===0?Pf-=e:Pf=0,bf.update(e,Of),J.update(e,Of)):(bf.update(e,Of),J.update(e,Of))):(bf.update(e,Of),J.update(e,Of))):(bf.update(e,Of),J.update(e,Of))}function Vm(e,t){jf+=e,$.time+=e*.25,Q.eyeCur=Yd(Q.eyeCur,.3,5,e),Q.rollCur=Yd(Q.rollCur,.55,3.5,e),Q.pos.y>0&&(Q.pos.y=Math.max(0,Q.pos.y-e*3)),mf.position.set(Q.pos.x,Q.pos.y+Q.eyeCur,Q.pos.z),mf.rotation.order=`YXZ`,mf.rotation.set(Jd(Q.pitch,.15,qd(+jf,0,1)),Q.yaw,Q.rollCur),mf.updateMatrixWorld(!0),Sf.update(e,Of),Cp(e,Of),bf.update(e,Of),J.update(e,Of),Y.update(e,{camera:mf,playerPos:Q.pos,yaw:Q.yaw,enemies:Sf.enemies,extractionActive:$.extractionActive,time:Of}),Lm(),jf>1.85&&Cm(!1)}function Hm(e){Mf=Math.max(0,Mf-e*2),tp=Math.max(0,tp-e*1.8);let t=uf.motionBlur&&Z===`playing`?Q.dashT>0?1:Q.sprinting?.25:0:0;if(Nf=Yd(Nf,t,7,e),_f){let e=_f.uniforms;e.uTime.value=Df,e.uVignette.value=Z===`playing`?.4+(Q.health<35?.14:0):.42,e.uChroma.value=.16+Mf*1.25,e.uMotion.value=Nf,e.uHurt.value=Mf,e.uGrain.value=uf.quality===`low`?.014:.03}}function Um(){hf&&hf.render()}function Wm(e){if(!wf)return;let t=e*.001,n=kf?t-kf:.016;if(n=qd(n,5e-4,.05),kf=t,Df+=n,(Z===`playing`||Z===`title`)&&(Of+=n),X)try{X.update(n)}catch{}switch(Z){case`title`:Fm(n),J.update(n,Of),bf.update(n,Of);break;case`playing`:Bm(n,t);break;case`dead`:Vm(n,t);break;case`result`:J.update(n*.3,Of),bf.update(n,Of)}Hm(n),xf&&Z===`playing`&&mf.updateMatrixWorld(),Um()}async function Gm(){try{Nm(4,`校准渲染管线 // CALIBRATING RENDERER`),await Pm(),await Zd(),up(),pf=new zn,mf=new eo(uf.fov,window.innerWidth/window.innerHeight,.05,620),mf.rotation.order=`YXZ`,pf.add(mf),Nm(16,`合成程序化材质 // SYNTHESIZING TEXTURES`),await Zd(),J=Bu(pf,ff),J.zoneA=J.zones.A,J.zoneB=J.zones.B,J.zoneC=J.zones.C,J.zoneA.code=`A`,J.zoneB.code=`B`,J.zoneC.code=`C`,J.zoneA.terminalA=J.zones.A.terminal,J.zoneB.terminalB=J.zones.B.terminal,J.zoneC.terminalC=J.zones.C.terminal,Nm(56,`搭建前哨站地形 // BUILDING OUTPOST`),await Zd(),bf=Ku(pf,J,mf,ff),X=Gd(),Ap(),Y=Md({world:J,camera:mf}),Nm(72,`部署战术 HUD // LOADING HUD`),await Zd(),dp(),Am(),km(),Nm(80,`装配武器系统 // ASSEMBLING WEAPONS`),await Zd(),xf=od({camera:mf,world:J,effects:bf,audio:Ep()}),xf.setContext({fireBullet:Up,onRecoil:(e,t)=>{Q.pitch=qd(Q.pitch+e,-1.45,1.45),Q.yaw+=t},onShake:e=>Pp(e),onAmmo:e=>{Y&&Y.setAmmo(e)}}),xf.root.visible=!1,Nm(88,`同步敌方单位 // DEPLOYING HOSTILES`),await Zd(),Sf=Ed({scene:pf,world:J,effects:bf,audio:Dp(),ctx:{getPlayerCenter:()=>new V(Q.pos.x,Q.pos.y+(Q.crouching?.95:1.35),Q.pos.z),isPlayerAlive:()=>Q.alive&&Z===`playing`,hurtPlayer:(e,t,n)=>{n?Wp(e,n):Wp(e,t?new V(t.pos.x,t.pos.y+1.5,t.pos.z):null)},onKill:(e,t)=>Kp(e,t),enemyShotNoise:e=>Sf.alertNear(e,15,28),onBossShock:e=>im(e),onShake:e=>Pp(e)}}),yp(),Mm(),Dm(),fp(uf.quality),jp();for(let e of J.terminals)e.completed=!1,e.progress=0;J.terminalC.setMode(`offline`),J.terminalC.setActive(!1),J.setExtractionActive(!1),Nm(96,`校正音频与画面 // FINALIZING`),await Zd(),Km(),Nm(100,`部署完成 // DEPLOYMENT COMPLETE`),await Qd(380),q.loadingFill&&q.loadingFill.parentElement?.classList.add(`done`),dm(),Y.showLoadingSafe?.(!1),wf=!0,kf=0,Z=`title`,Y.hide(),Y.screens.title&&Y.screens.title.classList.remove(`hidden`),X.setMode(`title`),mf.fov=58,mf.updateProjectionMatrix(),ff.setAnimationLoop(Wm),window.__EMBER__={get state(){return Z},get mission(){return $},get player(){return Q},get weapons(){return xf},get enemies(){return Sf},get world(){return J},get hud(){return Y},get audio(){return X},debugPlay(){Z===`title`&&(dm(),Y.show(),um()),Z=`playing`,Y.setLockHint(!1),wm(),Y.screens.title&&Y.screens.title.classList.add(`hidden`),Y.screens.result&&Y.screens.result.classList.add(`hidden`),Y.screens.pause&&Y.screens.pause.classList.add(`hidden`),Cf=!0,X.setMode(`game`)},debugBoss(){$.zoneA&&$.zoneB&&($.assaultStarted=!0,rm())},debugExtraction(){$.bossDead=!0,$.assaultStarted=!0,$.bossSpawned=!0,$.coreActive=!0,J.terminalC.setActive(!0),$.zoneA=!0,$.zoneB=!0},debugQuit(){ym()},debugInput(e={}){`fireHeld`in e&&(Ff=!!e.fireHeld),e.firePressed&&(Lf=!0,Ff=!0),`adsHeld`in e&&(If=!!e.adsHeld),e.reloadPressed&&(Rf=!0),e.switchTo&&(zf=e.switchTo),e.jump&&(Vf=!0),e.dash&&(Hf=!0),e.grenade&&(Uf=!0),e.melee&&(Wf=!0),typeof e.lookDX==`number`&&(Gf+=e.lookDX),typeof e.lookDY==`number`&&(Kf+=e.lookDY)},debugTeleport(e,t,n=Q.yaw,r=Q.pitch){Q.pos.set(e,0,t),Q.vel.set(0,0,0),Q.yaw=n,Q.pitch=r},debugHurt(e){Wp(e,null)},debugStartBoss(){$.zoneA=!0,$.zoneB=!0,$.assaultStarted=!0,tm(),rm()}}}catch(e){console.error(`[EMBER] boot failed`,e),Nm(0,`初始化失败: ${e.message}`);let t=Kd(`screen-loading`);if(t){let n=t.querySelector(`.loading-meta`);n&&(n.textContent=`BOOT FAILURE // `+(e.stack||e.message))}}}function Km(){dm(),Y.hide(),Z=`title`,Tf=null,Af=0,xf.root.visible=!1,mf.fov=58,mf.updateProjectionMatrix(),Fm(0),Y.screens.title&&Y.screens.title.classList.remove(`hidden`)}Gm();