var e=Object.defineProperty,t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),n=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r}
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
;const r=1e3,i=1001,a=1002,o=1003,s=1004,c=1006,l=1008,u=1009,d=1012,f=1014,p=1015,m=1016,h=1017,g=1018,_=1020,v=1023,y=1026,b=1027,x=1028,S=1029,C=1030,w=1031,T=1033,E=2300,D=2301,ee=2302,O=2303,k=2400,te=2401,A=2402,j=`srgb`,M=`srgb-linear`,N=`linear`,ne=`srgb`,P=7680,re=35048,ie=2e3;function ae(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}const oe={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<`u`&&(oe.Float16Array=Float16Array);function F(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function se(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ce(){let e=se(`canvas`);return e.style.display=`block`,e}const le={};function ue(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function de(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function fe(...e){e=de(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function pe(...e){e=de(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function me(...e){let t=e.join(` `);t in le||(le[t]=!0,fe(...e))}function he(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}const ge={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};var _e=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};const ve=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ye=Math.PI/180,be=180/Math.PI;function xe(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ve[e&255]+ve[e>>8&255]+ve[e>>16&255]+ve[e>>24&255]+`-`+ve[t&255]+ve[t>>8&255]+`-`+ve[t>>16&15|64]+ve[t>>24&255]+`-`+ve[n&63|128]+ve[n>>8&255]+`-`+ve[n>>16&255]+ve[n>>24&255]+ve[r&255]+ve[r>>8&255]+ve[r>>16&255]+ve[r>>24&255]).toLowerCase()}function Se(e,t,n){return Math.max(t,Math.min(n,e))}function Ce(e,t){return(e%t+t)%t}function we(e,t,n){return(1-n)*e+n*t}function Te(e){return 2**Math.floor(Math.log2(e))}function Ee(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function De(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Ee(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Oe(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Ee(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var I=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Se(this.x,e.x,t.x),this.y=Se(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Se(this.x,e,t),this.y=Se(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Se(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:fe(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Se(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(je.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(je.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Se(this.x,e.x,t.x),this.y=Se(this.y,e.y,t.y),this.z=Se(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Se(this.x,e,t),this.y=Se(this.y,e,t),this.z=Se(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ae.copy(this).projectOnVector(e),this.sub(Ae)}reflect(e){return this.sub(Ae.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Se(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};const Ae=new L,je=new ke;var R=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return me(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Me.makeScale(e,t)),this}rotate(e){return me(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Me.makeRotation(-e)),this}translate(e,t){return me(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Me.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};const Me=new R,Ne=new R().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pe=new R().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fe(){let e={enabled:!0,workingColorSpace:M,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=Le(e.r),e.g=Le(e.g),e.b=Le(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Re(e.r),e.g=Re(e.g),e.b=Re(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?N:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[M]:{primaries:t,whitePoint:r,transfer:N,toXYZ:Ne,fromXYZ:Pe,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:j},outputColorSpaceConfig:{drawingBufferColorSpace:j}},[j]:{primaries:t,whitePoint:r,transfer:ne,toXYZ:Ne,fromXYZ:Pe,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:j}}}),e}const Ie=Fe();function Le(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Re(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let ze;var z=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ze===void 0&&(ze=se(`canvas`)),ze.width=e.width,ze.height=e.height;let t=ze.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ze}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=se(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Le(i[e]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Le(t[e]/255)*255):t[e]=Le(t[e]);return{data:t,width:e.width,height:e.height}}else return fe(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let Be=0;var Ve=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Be++}),this.uuid=xe(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(He(r[t].image)):e.push(He(r[t]))}else e=He(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function He(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?z.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(fe(`Texture: Unable to serialize Texture.`),{})}let B=0;const Ue=new L;var We=class e extends _e{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=c,s=l,d=v,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B++}),this.uuid=xe(),this.name=``,this.source=new Ve(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new R,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ue).x}get height(){return this.source.getSize(Ue).y}get depth(){return this.source.getSize(Ue).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){fe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case r:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case r:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null,We.DEFAULT_MAPPING=300,We.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Se(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Se(this.x,e.x,t.x),this.y=Se(this.y,e.y,t.y),this.z=Se(this.z,e.z,t.z),this.w=Se(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Se(this.x,e,t),this.y=Se(this.y,e,t),this.z=Se(this.z,e,t),this.w=Se(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ke=class extends _e{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ge(0,0,e,t),this.scissorTest=!1,this.viewport=new Ge(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new We({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ve(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},qe=class extends Ke{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Je=class extends We{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ye=class extends We{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Xe=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ze.setFromMatrixColumn(e,0).length(),i=1/Ze.setFromMatrixColumn(e,1).length(),a=1/Ze.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($e,e,et)}lookAt(e,t,n){let r=this.elements;return rt.subVectors(e,t),rt.lengthSq()===0&&(rt.z=1),rt.normalize(),tt.crossVectors(n,rt),tt.lengthSq()===0&&(Math.abs(n.z)===1?rt.x+=1e-4:rt.z+=1e-4,rt.normalize(),tt.crossVectors(n,rt)),tt.normalize(),nt.crossVectors(rt,tt),r[0]=tt.x,r[4]=nt.x,r[8]=rt.x,r[1]=tt.y,r[5]=nt.y,r[9]=rt.y,r[2]=tt.z,r[6]=nt.z,r[10]=rt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],te=r[10],A=r[14],j=r[3],M=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*te+c*N,i[12]=a*w+o*ee+s*A+c*ne,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*te+f*N,i[13]=l*w+u*ee+d*A+f*ne,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*te+g*N,i[14]=p*w+m*ee+h*A+g*ne,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*te+b*N,i[15]=_*w+v*ee+y*A+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ze.set(r[0],r[1],r[2]).length(),o=Ze.set(r[4],r[5],r[6]).length(),s=Ze.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Qe.copy(this);let c=1/a,l=1/o,u=1/s;return Qe.elements[0]*=c,Qe.elements[1]*=c,Qe.elements[2]*=c,Qe.elements[4]*=l,Qe.elements[5]*=l,Qe.elements[6]*=l,Qe.elements[8]*=u,Qe.elements[9]*=u,Qe.elements[10]*=u,t.setFromRotationMatrix(Qe),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ie,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ie,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};const Ze=new L,Qe=new Xe,$e=new L(0,0,0),et=new L(1,1,1),tt=new L,nt=new L,rt=new L,it=new Xe,at=new ke;var ot=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Se(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Se(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:fe(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return it.makeRotationFromQuaternion(e),this.setFromRotationMatrix(it,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return at.setFromEuler(this),this.setFromQuaternion(at,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ot.DEFAULT_ORDER=`XYZ`;var st=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}};let ct=0;const lt=new L,ut=new ke,dt=new Xe,ft=new L,pt=new L,mt=new L,ht=new ke,gt=new L(1,0,0),_t=new L(0,1,0),vt=new L(0,0,1),yt={type:`added`},bt={type:`removed`},xt={type:`childadded`,child:null},St={type:`childremoved`,child:null};let Ct=!0,wt=!0;var Tt=class e extends _e{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ct++}),this.uuid=xe(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new ot,r=new ke,i=new L(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new R}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=Ct,this.matrixWorldAutoUpdate=wt,this.matrixWorldNeedsUpdate=!1,this.layers=new st,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ut.setFromAxisAngle(e,t),this.quaternion.multiply(ut),this}rotateOnWorldAxis(e,t){return ut.setFromAxisAngle(e,t),this.quaternion.premultiply(ut),this}rotateX(e){return this.rotateOnAxis(gt,e)}rotateY(e){return this.rotateOnAxis(_t,e)}rotateZ(e){return this.rotateOnAxis(vt,e)}translateOnAxis(e,t){return lt.copy(e).applyQuaternion(this.quaternion),this.position.add(lt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gt,e)}translateY(e){return this.translateOnAxis(_t,e)}translateZ(e){return this.translateOnAxis(vt,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ft.copy(e):ft.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),pt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dt.lookAt(pt,ft,this.up):dt.lookAt(ft,pt,this.up),this.quaternion.setFromRotationMatrix(dt),r&&(dt.extractRotation(r.matrixWorld),ut.setFromRotationMatrix(dt),this.quaternion.premultiply(ut.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(pe(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yt),xt.child=e,this.dispatchEvent(xt),xt.child=null):pe(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bt),St.child=e,this.dispatchEvent(St),St.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dt.multiply(e.parent.matrixWorld)),e.applyMatrix4(dt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yt),xt.child=e,this.dispatchEvent(xt),xt.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pt,e,mt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pt,ht,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return me(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ct}static set DEFAULT_MATRIX_AUTO_UPDATE(e){me(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ct=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return me(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),wt}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){me(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),wt=e}};Tt.DEFAULT_UP=new L(0,1,0);var Et=class extends Tt{constructor(){super(),this.isGroup=!0,this.type=`Group`}};const Dt={type:`move`};var Ot=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dt)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};const kt={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},At={h:0,s:0,l:0},jt={h:0,s:0,l:0};function Mt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=j){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ie.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ie.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ie.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ie.workingColorSpace){if(e=Ce(e,1),t=Se(t,0,1),n=Se(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Mt(i,r,e+1/3),this.g=Mt(i,r,e),this.b=Mt(i,r,e-1/3)}return Ie.colorSpaceToWorking(this,r),this}setStyle(e,t=j){function n(t){t!==void 0&&parseFloat(t)<1&&fe(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:fe(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);fe(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=j){let n=kt[e.toLowerCase()];return n===void 0?fe(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Le(e.r),this.g=Le(e.g),this.b=Le(e.b),this}copyLinearToSRGB(e){return this.r=Re(e.r),this.g=Re(e.g),this.b=Re(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=j){return Ie.workingToColorSpace(Pt.copy(this),e),Math.round(Se(Pt.r*255,0,255))*65536+Math.round(Se(Pt.g*255,0,255))*256+Math.round(Se(Pt.b*255,0,255))}getHexString(e=j){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ie.workingColorSpace){Ie.workingToColorSpace(Pt.copy(this),t);let n=Pt.r,r=Pt.g,i=Pt.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4;break}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ie.workingColorSpace){return Ie.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=j){Ie.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,r=Pt.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(At),this.setHSL(At.h+e,At.s+t,At.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(At),e.getHSL(jt),At.s===0&&(At.h=jt.h),jt.s===0&&(jt.h=At.h);let n=we(At.h,jt.h,t),r=we(At.s,jt.s,t),i=we(At.l,jt.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};const Pt=new Nt;Nt.NAMES=kt;var Ft=class extends Tt{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ot,this.environmentIntensity=1,this.environmentRotation=new ot,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};const It=new L,Lt=new L,Rt=new L,zt=new L,Bt=new L,Vt=new L,Ht=new L,Ut=new L,Wt=new L,Gt=new L,Kt=new Ge,qt=new Ge,Jt=new Ge;var Yt=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),It.subVectors(e,t),r.cross(It);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){It.subVectors(r,t),Lt.subVectors(n,t),Rt.subVectors(e,t);let a=It.dot(It),o=It.dot(Lt),s=It.dot(Rt),c=Lt.dot(Lt),l=Lt.dot(Rt),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zt)!==null&&zt.x>=0&&zt.y>=0&&zt.x+zt.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,zt)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,zt.x),s.addScaledVector(a,zt.y),s.addScaledVector(o,zt.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Kt.setScalar(0),qt.setScalar(0),Jt.setScalar(0),Kt.fromBufferAttribute(e,t),qt.fromBufferAttribute(e,n),Jt.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kt,i.x),a.addScaledVector(qt,i.y),a.addScaledVector(Jt,i.z),a}static isFrontFacing(e,t,n,r){return It.subVectors(n,t),Lt.subVectors(e,t),It.cross(Lt).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return It.subVectors(this.c,this.b),Lt.subVectors(this.a,this.b),It.cross(Lt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Bt.subVectors(r,n),Vt.subVectors(i,n),Ut.subVectors(e,n);let s=Bt.dot(Ut),c=Vt.dot(Ut);if(s<=0&&c<=0)return t.copy(n);Wt.subVectors(e,r);let l=Bt.dot(Wt),u=Vt.dot(Wt);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Bt,a);Gt.subVectors(e,i);let f=Bt.dot(Gt),p=Vt.dot(Gt);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Vt,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ht.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ht,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Bt,a).addScaledVector(Vt,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Qt):Qt.fromBufferAttribute(r,t),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),$t.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),$t.copy(e.boundingBox)),$t.applyMatrix4(e.matrixWorld),this.union($t)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sn),cn.subVectors(this.max,sn),en.subVectors(e.a,sn),tn.subVectors(e.b,sn),nn.subVectors(e.c,sn),!fn(dn,en,tn,nn,cn)))return!1;rn.subVectors(tn,en),an.subVectors(nn,tn),on.subVectors(en,nn);let t=[0,-rn.z,rn.y,0,-an.z,an.y,0,-on.z,on.y,rn.z,0,-rn.x,an.z,0,-an.x,on.z,0,-on.x,-rn.y,rn.x,0,-an.y,an.x,0,-on.y,on.x,0];return fn(t,en,tn,nn,cn)?(ln.crossVectors(rn,an),t=[ln.x,ln.y,ln.z],fn(t,en,tn,nn,cn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};const Zt=[new L,new L,new L,new L,new L,new L,new L,new L],Qt=new L,$t=new Xt,en=new L,tn=new L,nn=new L,rn=new L,an=new L,on=new L,sn=new L,cn=new L,ln=new L,un=new L,dn=[1,0,0,0,1,0,0,0,1];function fn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){un.fromArray(e,a);let o=i.x*Math.abs(un.x)+i.y*Math.abs(un.y)+i.z*Math.abs(un.z),s=t.dot(un),c=n.dot(un),l=r.dot(un);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}const pn=new L,mn=new I;let hn=0;var gn=class extends _e{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=p,this.version=0,this._normalizationScale=e===void 0?void 0:Ee(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXY(t,mn.x,mn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?De(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Oe(e,this.array):Math.round(e*t)}},_n=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vn=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yn=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}};const bn=new Xt,xn=new L,Sn=new L;var Cn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bn.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xn.subVectors(e,this.center);let t=xn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xn,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xn.copy(e.center).add(Sn)),this.expandByPoint(xn.copy(e.center).sub(Sn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let wn=0;const Tn=new Xe,En=new Tt,Dn=new L,On=new Xt,kn=new Xt,An=new L,jn=new L,Mn=new L;var Nn=class e extends _e{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=xe(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ae(e)?vn:_n)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new R().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return En.lookAt(e),En.updateMatrix(),this.applyMatrix4(En.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dn).negate(),this.translate(Dn.x,Dn.y,Dn.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yn(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&fe(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pe(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];On.setFromBufferAttribute(n),this.morphTargetsRelative?(jn.addVectors(this.boundingBox.min,On.min),Mn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(jn),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pe(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];kn.setFromBufferAttribute(n),this.morphTargetsRelative?(jn.addVectors(On.min,kn.min),Mn.addVectors(On.max,kn.max),On.expandByPoint(jn),On.expandByPoint(Mn)):(On.expandByPoint(kn.min),On.expandByPoint(kn.max))}On.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)An.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(An));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)An.fromBufferAttribute(a,t),o&&(Dn.fromBufferAttribute(e,t),An.add(Dn)),r=Math.max(r,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pe(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pe(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let l=new L,u=new L,d=new L,f=new I,p=new I,m=new I,h=new L,g=new L;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new L,b=new L,x=new L,S=new L;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gn(a,r,i)}if(this.index===null)return fe(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}};const Pn=new L,Fn=new L,In=new R;var Ln=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Pn.subVectors(n,t).cross(Fn.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Pn),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||In.getNormalMatrix(e),r=this.coplanarPoint(Pn).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};let Rn=0;var zn=class extends _e{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rn++}),this.uuid=xe(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=P,this.stencilZFail=P,this.stencilZPass=P,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){fe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ln().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors==`number`?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new I().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new I().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}};const Bn=new L,Vn=new L,Hn=new L,Un=new L;var Wn=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Vn.copy(e).add(t).multiplyScalar(.5),Hn.copy(t).sub(e).normalize(),Un.copy(this.origin).sub(Vn);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Hn),o=Un.dot(this.direction),s=-Un.dot(Hn),c=Un.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Vn).addScaledVector(Hn,d),f}intersectSphere(e,t){if(e.radius<0)return null;Bn.subVectors(e.center,this.origin);let n=Bn.dot(this.direction),r=Bn.dot(Bn)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,te,A,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,te=_,A=v):(S=l,C=c,T=f,E=d,ee=h,O=m,te=v,A=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,te=v,A=g):(S=s,C=l,T=u,E=f,ee=p,O=h,te=g,A=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,te=g,A=_):(S=c,C=s,T=d,E=u,ee=m,O=p,te=_,A=g)),w===0)return null;let M=S/w,N=C/w,ne=1/w,P=T-M*D,re=E-N*D,ie=ee-M*k,ae=O-N*k,oe=te-M*j,F=A-N*j,se=oe*ae-F*ie,ce=P*F-re*oe,le=ie*re-ae*P;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=ne*(se*D+ce*k+le*j);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ot,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};const Kn=new Xe,qn=new Wn,Jn=new Cn,Yn=new L,Xn=new L,Zn=new L,Qn=new L,$n=new L,er=new L,tr=new L,nr=new I,rr=new I,ir=new I,ar=new Ge,or=new Ge,sr=new L,cr=new L;var V=class extends Tt{constructor(e=new Nn,t=new Gn){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences===void 0?this.morphTargetInfluences=void 0:this.morphTargetInfluences=e.morphTargetInfluences.slice(),e.morphTargetDictionary===void 0?this.morphTargetDictionary=void 0:this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){or.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ar.fromBufferAttribute(a[e],t),o?or.addScaledVector(ar,r):or.addScaledVector(ar.sub(n),r))}n.add(or)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jn.copy(n.boundingSphere),Jn.applyMatrix4(i),qn.copy(e.ray).recast(e.near),!(Jn.containsPoint(qn.origin)===!1&&(qn.intersectSphere(Jn,Yn)===null||qn.origin.distanceToSquared(Yn)>(e.far-e.near)**2))&&(Kn.copy(i).invert(),qn.copy(e.ray).applyMatrix4(Kn),!(n.boundingBox!==null&&qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qn)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ur(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ur(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ur(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ur(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function lr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;cr.copy(s),cr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(cr);return l<n.near||l>n.far?null:{distance:l,point:cr.clone(),object:e}}function ur(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Xn),e.getVertexAttribute(`position`,c,Zn),e.getVertexAttribute(`position`,l,Qn);let u=lr(e,t,n,r,Xn,Zn,Qn,sr);if(u){let t=new L;Yt.getBarycoord(sr,Xn,Zn,Qn,t),i&&(e.getVertexAttribute(`uv`,s,nr),e.getVertexAttribute(`uv`,c,rr),e.getVertexAttribute(`uv`,l,ir),u.uv=new I().addScaledVector(nr,t.x).addScaledVector(rr,t.y).addScaledVector(ir,t.z)),a&&(e.getVertexAttribute(`uv1`,s,nr),e.getVertexAttribute(`uv1`,c,rr),e.getVertexAttribute(`uv1`,l,ir),u.uv1=new I().addScaledVector(nr,t.x).addScaledVector(rr,t.y).addScaledVector(ir,t.z)),o&&(e.getVertexAttribute(`normal`,s,$n),e.getVertexAttribute(`normal`,c,er),e.getVertexAttribute(`normal`,l,tr),u.normal=new L().addScaledVector($n,t.x).addScaledVector(er,t.y).addScaledVector(tr,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new L,materialIndex:0};Yt.getNormal(Xn,Zn,Qn,n.normal),u.face=n,u.barycoord=t}return u}var dr=class extends We{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};const fr=new Cn,pr=new I(.5,.5),mr=new L;var hr=class{constructor(e=new Ln,t=new Ln,n=new Ln,r=new Ln,i=new Ln,a=new Ln){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ie,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){fr.center.set(0,0,0);let t=pr.distanceTo(e.center);return fr.radius=.7071067811865476+t,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(mr.x=r.normal.x>0?e.max.x:e.min.x,mr.y=r.normal.y>0?e.max.y:e.min.y,mr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};const gr=new Xe;var _r=class e{constructor(){this.coordinateSystem=ie,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];gr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new hr),n[e].setFromProjectionMatrix(gr,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},vr=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};const yr=new Xe,br=new Wn,xr=new Cn,Sr=new L;var Cr=class extends Tt{constructor(e=new Nn,t=new vr){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences===void 0?this.morphTargetInfluences=void 0:this.morphTargetInfluences=e.morphTargetInfluences.slice(),e.morphTargetDictionary===void 0?this.morphTargetDictionary=void 0:this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(r),xr.radius+=i,e.ray.intersectsSphere(xr)===!1)return;yr.copy(r).invert(),br.copy(e.ray).applyMatrix4(yr);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Sr.fromBufferAttribute(l,n),wr(Sr,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Sr.fromBufferAttribute(l,a),wr(Sr,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wr(e,t,n,r,i,a,o){let s=br.distanceSqToPoint(e);if(s<n){let n=new L;br.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tr=class extends We{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Er=class extends We{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dr=class extends We{constructor(e,t,n=f,r,i,a,s=o,c=o,l,u=y,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ve(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Or=class extends Dr{constructor(e,t=f,n=301,r,i,a=o,s=o,c,l=y){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},kr=class extends We{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ar=class e extends Nn{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yn(c,3)),this.setAttribute(`normal`,new yn(l,3)),this.setAttribute(`uv`,new yn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},jr=class e extends Nn{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new L,g=new L;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new yn(o,3)),this.setAttribute(`normal`,new yn(s,3)),this.setAttribute(`uv`,new yn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Mr=class e extends Nn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new L,l=new I;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new yn(a,3)),this.setAttribute(`normal`,new yn(o,3)),this.setAttribute(`uv`,new yn(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Nr=class e extends Nn{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new yn(u,3)),this.setAttribute(`normal`,new yn(d,3)),this.setAttribute(`uv`,new yn(f,2));function _(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new I,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pr=class e extends Nn{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new yn(i,3)),this.setAttribute(`normal`,new yn(i.slice(),3)),this.setAttribute(`uv`,new yn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new L,r=new L,i=new L;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new L;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new L;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new L,t=new L,n=new L,r=new L,o=new I,s=new I,c=new I;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Fr=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){fe(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new I:new L);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],i=[],a=[],o=new L,s=new Xe;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new L)}i[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Se(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Se(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ir=class extends Fr{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new I){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lr=class extends Ir{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Rr(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}const zr=new L,Br=new L,Vr=new Rr,Hr=new Rr,Ur=new Rr;var Wr=class extends Fr{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Br.subVectors(r[0],r[1]).add(r[0]),c=Br);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(zr.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=zr),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Vr.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Hr.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ur.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Vr.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Hr.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ur.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Vr.calc(s),Hr.calc(s),Ur.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gr(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Kr(e,t){let n=1-e;return n*n*t}function qr(e,t){return 2*(1-e)*e*t}function Jr(e,t){return e*e*t}function Yr(e,t,n,r){return Kr(e,t)+qr(e,n)+Jr(e,r)}function Xr(e,t){let n=1-e;return n*n*n*t}function Zr(e,t){let n=1-e;return 3*n*n*e*t}function Qr(e,t){return 3*(1-e)*e*e*t}function $r(e,t){return e*e*e*t}function ei(e,t,n,r,i){return Xr(e,t)+Zr(e,n)+Qr(e,r)+$r(e,i)}var ti=class extends Fr{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ei(e,r.x,i.x,a.x,o.x),ei(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ni=class extends Fr{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ei(e,r.x,i.x,a.x,o.x),ei(e,r.y,i.y,a.y,o.y),ei(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ri=class extends Fr{constructor(e=new I,t=new I){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ii=class extends Fr{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ai=class extends Fr{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Yr(e,r.x,i.x,a.x),Yr(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oi=class extends Fr{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Yr(e,r.x,i.x,a.x),Yr(e,r.y,i.y,a.y),Yr(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},si=class extends Fr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new I){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Gr(o,s.x,c.x,l.x,u.x),Gr(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this}},ci=Object.freeze({__proto__:null,ArcCurve:Lr,CatmullRomCurve3:Wr,CubicBezierCurve:ti,CubicBezierCurve3:ni,EllipseCurve:Ir,LineCurve:ri,LineCurve3:ii,QuadraticBezierCurve:ai,QuadraticBezierCurve3:oi,SplineCurve:si}),li=class extends Fr{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ci[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ci[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ui=class extends li{constructor(e){super(),this.type=`Path`,this.currentPoint=new I,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ri(this.currentPoint.clone(),new I(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ai(this.currentPoint.clone(),new I(e,t),new I(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ti(this.currentPoint.clone(),new I(e,t),new I(n,r),new I(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new si([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ir(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},di=class extends ui{constructor(e){super(e),this.uuid=xe(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ui().fromJSON(n))}return this}};function fi(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=pi(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=bi(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return hi(a,o,n,s,c,l,0),o}function pi(e,t,n,r,i){let a;if(i===Wi(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Vi(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Vi(i/r|0,e[i],e[i+1],a);return a&&Ni(a,a.next)&&(Hi(a),a=a.next),a}function mi(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ni(n,n.next)||Mi(n.prev,n,n.next)===0)){if(Hi(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function hi(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ti(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?_i(e,r,i,a):gi(e)){t.push(c.i,e.i,l.i),Hi(e),e=l.next,s=l.next;continue}if(e=l,e===s){o?o===1?(e=vi(mi(e),t),hi(e,t,n,r,i,a,2)):o===2&&yi(e,t,n,r,i,a):hi(mi(e),t,n,r,i,a,1);break}}}function gi(e){let t=e.prev,n=e,r=e.next;if(Mi(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ai(i,s,a,c,o,l,m.x,m.y)&&Mi(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _i(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Mi(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Di(p,m,t,n,r),v=Di(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ai(s,u,c,d,l,f,y.x,y.y)&&Mi(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ai(s,u,c,d,l,f,b.x,b.y)&&Mi(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ai(s,u,c,d,l,f,y.x,y.y)&&Mi(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ai(s,u,c,d,l,f,b.x,b.y)&&Mi(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function vi(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ni(r,i)&&Pi(r,n,n.next,i)&&Ri(r,i)&&Ri(i,r)&&(t.push(r.i,n.i,i.i),Hi(n),Hi(n.next),n=e=i),n=n.next}while(n!==e);return mi(n)}function yi(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ji(o,e)){let s=Bi(o,e);o=mi(o,o.next),s=mi(s,s.next),hi(o,t,n,r,i,a,0),hi(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function bi(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=pi(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Oi(o))}i.sort(xi);for(let e=0;e<i.length;e++)n=Si(i[e],n);return n}function xi(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Si(e,t){let n=Ci(e,t);if(!n)return t;let r=Bi(n,e);return mi(r,r.next),mi(n,n.next)}function Ci(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ni(e,n))return n;do{if(Ni(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ki(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ri(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&wi(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function wi(e,t){return Mi(e.prev,e,t.prev)<0&&Mi(t.next,e,e.next)<0}function Ti(e,t,n,r){let i=e;do i.z===0&&(i.z=Di(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ei(i)}function Ei(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Di(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Oi(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ki(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ai(e,t,n,r,i,a,o,s){return!(e===o&&t===s)&&ki(e,t,n,r,i,a,o,s)}function ji(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Li(e,t)&&(Ri(e,t)&&Ri(t,e)&&zi(e,t)&&(Mi(e.prev,e,t.prev)||Mi(e,t.prev,t))||Ni(e,t)&&Mi(e.prev,e,e.next)>0&&Mi(t.prev,t,t.next)>0)}function Mi(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ni(e,t){return e.x===t.x&&e.y===t.y}function Pi(e,t,n,r){let i=Ii(Mi(e,t,n)),a=Ii(Mi(e,t,r)),o=Ii(Mi(n,r,e)),s=Ii(Mi(n,r,t));return!!(i!==a&&o!==s||i===0&&Fi(e,n,t)||a===0&&Fi(e,r,t)||o===0&&Fi(n,e,r)||s===0&&Fi(n,t,r))}function Fi(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ii(e){return e>0?1:e<0?-1:0}function Li(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Pi(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ri(e,t){return Mi(e.prev,e,e.next)<0?Mi(e,t,e.next)>=0&&Mi(e,e.prev,t)>=0:Mi(e,t,e.prev)<0||Mi(e,e.next,t)<0}function zi(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Bi(e,t){let n=Ui(e.i,e.x,e.y),r=Ui(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Vi(e,t,n,r){let i=Ui(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Hi(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ui(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wi(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Gi=class{static triangulate(e,t,n=2){return fi(e,t,n)}},Ki=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];qi(e),Ji(n,e);let a=e.length;t.forEach(qi);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ji(n,t[e]);let o=Gi.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function qi(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ji(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Yi=class e extends Nn{constructor(e=new di([new I(.5,.5),new I(-.5,.5),new I(-.5,-.5),new I(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new yn(r,3)),this.setAttribute(`uv`,new yn(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Xi:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new L,b=new L,x=new L}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Ki.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Ki.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));if(s<=10000000000000001e-36*c*c){e.splice(r,1),n--;continue}t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function ee(e,t,n){return t||pe(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new I(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new I(r/a,i/a)}let te=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),te[e]=k(D[e],D[n],D[r]);let A=[],j,M=te.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=k(t[e],t[r],t[i]);A.push(j),M=M.concat(j)}let N;if(p===0)N=Ki.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=ee(D[t],te[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=A[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=ee(n[e],j[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}N=Ki.triangulateShape(e,t)}let ne=N.length,P=d+f;for(let e=0;e<O;e++){let t=l?ee(C[e],M[e],P):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?ee(C[t],M[t],P):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=ee(D[e],te[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=A[e];for(let e=0,i=t.length;e<i;e++){let i=ee(t[e],j[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}re(),ie();function re(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<ne;e++){let n=N[e];F(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=O*e;for(let e=0;e<ne;e++){let n=N[e];F(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=N[e];F(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=N[e];F(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=O*e,a=O*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function F(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zi(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ci[i.type]().fromJSON(i)),new e(r,t.options)}};const Xi={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new I(a,o),new I(s,c),new I(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new I(o,1-c),new I(l,1-d),new I(f,1-m),new I(h,1-_)]:[new I(s,1-c),new I(u,1-d),new I(p,1-m),new I(g,1-_)]}};function Zi(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Qi=class e extends Pr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},$i=class e extends Nn{constructor(e=[new I(0,-.5),new I(.5,0),new I(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Se(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new L,d=new I,f=new L,p=new L,m=new L,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new yn(a,3)),this.setAttribute(`uv`,new yn(o,2)),this.setAttribute(`normal`,new yn(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ea=class e extends Nn{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yn(p,3)),this.setAttribute(`normal`,new yn(m,3)),this.setAttribute(`uv`,new yn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ta=class e extends Nn{constructor(e=new di([new I(0,.5),new I(-.5,-.5),new I(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new yn(r,3)),this.setAttribute(`normal`,new yn(i,3)),this.setAttribute(`uv`,new yn(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Ki.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Ki.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Ki.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return na(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function na(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var ra=class e extends Nn{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new L,d=new L,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new yn(p,3)),this.setAttribute(`normal`,new yn(m,3)),this.setAttribute(`uv`,new yn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ia=class e extends Nn{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new L,f=new L,p=new L;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new yn(c,3)),this.setAttribute(`normal`,new yn(l,3)),this.setAttribute(`uv`,new yn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},aa=class e extends Nn{constructor(e=new oi(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,s=new L,c=new I,l=new L,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new yn(u,3)),this.setAttribute(`normal`,new yn(d,3)),this.setAttribute(`uv`,new yn(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ci[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function oa(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ca(i))i.isRenderTargetTexture?(fe(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i))if(ca(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice();else t[n][r]=i}}return t}function sa(e){let t={};for(let n=0;n<e.length;n++){let r=oa(e[n]);for(let e in r)t[e]=r[e]}return t}function ca(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function la(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ua(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}const da={clone:oa,merge:sa};var fa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ma=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fa,this.fragmentShader=pa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oa(e.uniforms),this.uniformsGroups=la(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Nt().setHex(r.value);break;case`v2`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ge().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Xe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ha=class extends ma{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ga=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ot,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_a=class extends ga{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new I(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return me(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){me(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},va=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ya=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ba(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Sa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ca=class extends Sa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:k,endingEnd:k}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case te:i=e,o=2*t-n;break;case A:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case te:a=e,s=2*n-t;break;case A:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wa=class extends Sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ta=class extends Sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ea=class extends Sa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1];i[p]=Da(ka(n,t,g,y,r),o,_,b,m)}return i}};function Da(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Oa(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ka(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Da(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Oa(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Aa=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ba(t,this.TimeBufferType),this.values=ba(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ba(e.times,Array),values:ba(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xa(e.settings)&&(n.settings={inTangents:ba(e.settings.inTangents,Array),outTangents:ba(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ea(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case E:t=this.InterpolantFactoryMethodDiscrete;break;case D:t=this.InterpolantFactoryMethodLinear;break;case ee:t=this.InterpolantFactoryMethodSmooth;break;case O:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return fe(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return E;case this.InterpolantFactoryMethodLinear:return D;case this.InterpolantFactoryMethodSmooth:return ee;case this.InterpolantFactoryMethodBezier:return O}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xa(this.settings)&&(ja(this.settings.inTangents,e),ja(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xa(this.settings)&&(Ma(this.settings.inTangents,e),Ma(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pe(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(pe(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){pe(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){pe(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&F(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){pe(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ee,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,xa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ja(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ma(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Aa.prototype.ValueTypeName=``,Aa.prototype.TimeBufferType=Float32Array,Aa.prototype.ValueBufferType=Float32Array,Aa.prototype.DefaultInterpolation=D;var Na=class extends Aa{constructor(e,t,n){super(e,t,n)}};Na.prototype.ValueTypeName=`bool`,Na.prototype.ValueBufferType=Array,Na.prototype.DefaultInterpolation=E,Na.prototype.InterpolantFactoryMethodLinear=void 0,Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Aa{constructor(e,t,n,r){super(e,t,n,r)}};Pa.prototype.ValueTypeName=`color`;var Fa=class extends Aa{constructor(e,t,n,r){super(e,t,n,r)}};Fa.prototype.ValueTypeName=`number`;var Ia=class extends Sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ke.slerpFlat(i,0,a,c-o,a,c,s);return i}},La=class extends Aa{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};La.prototype.ValueTypeName=`quaternion`,La.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Aa{constructor(e,t,n){super(e,t,n)}};Ra.prototype.ValueTypeName=`string`,Ra.prototype.ValueBufferType=Array,Ra.prototype.DefaultInterpolation=E,Ra.prototype.InterpolantFactoryMethodLinear=void 0,Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Aa{constructor(e,t,n,r){super(e,t,n,r)}};za.prototype.ValueTypeName=`vector`;const Ba={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Va(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Va(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Va(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}const Ha=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}};var Ua=class{constructor(e){this.manager=e===void 0?Ha:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME=`__DEFAULT`;const Wa={};var Ga=class extends Error{constructor(e,t){super(e),this.response=t}},Ka=class extends Ua{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Ba.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Wa[e]!==void 0){Wa[e].push({onLoad:t,onProgress:n,onError:r});return}Wa[e]=[],Wa[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&fe(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Wa[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}else throw new Ga(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Ba.add(`file:${e}`,t);let n=Wa[e];delete Wa[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Wa[e];if(n===void 0)throw this.manager.itemError(e),t;delete Wa[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};const qa=new WeakMap;var Ja=class extends Ua{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ba.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=qa.get(a);e===void 0&&(e=[],qa.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=se(`img`);function s(){l(),t&&t(this);let n=qa.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}qa.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Ba.remove(`image:${e}`);let n=qa.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}qa.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ba.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Ya=class extends Ua{constructor(e){super(e)}load(e,t,n,r){let i=new We,a=new Ja(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Xa=class extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Za=class extends Xa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}};const Qa=new Xe,$a=new L,eo=new L;var to=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new I(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new I(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$a.setFromMatrixPosition(e.matrixWorld),t.position.copy($a),eo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Qa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qa,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};const no=new L,ro=new ke,io=new L;var ao=class extends Tt{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=ie,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(no,ro,io),io.x===1&&io.y===1&&io.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,ro,io.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(no,ro,io),io.x===1&&io.y===1&&io.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,ro,io.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}};const oo=new L,so=new I,co=new I;var lo=class extends ao{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=be*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ye*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return be*2*Math.atan(Math.tan(ye*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oo.x,oo.y).multiplyScalar(-e/oo.z),oo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oo.x,oo.y).multiplyScalar(-e/oo.z)}getViewSize(e,t){return this.getViewBounds(e,so,co),t.subVectors(co,so)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ye*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uo=class extends ao{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fo=class extends to{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new fo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},mo=class extends Tt{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new lo(-90,1,e,t);r.layers=this.layers,this.add(r);let i=new lo(-90,1,e,t);i.layers=this.layers,this.add(i);let a=new lo(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new lo(-90,1,e,t);o.layers=this.layers,this.add(o);let s=new lo(-90,1,e,t);s.layers=this.layers,this.add(s);let c=new lo(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ho=class extends lo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};const go=RegExp(`[\\[\\]\\.:\\/]`,`g`),_o=RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),vo=[`material`,`materials`,`bones`,`map`],yo=[`__proto__`,`constructor`,`prototype`];var bo=class{constructor(e,t,n){let r=n||xo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(go,``)}static parseTrackName(e){let t=_o.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);vo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){fe(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(yo.includes(r)||yo.includes(n.objectIndex)||yo.includes(i)||yo.includes(a)){pe(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){pe(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){pe(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){pe(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){pe(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){pe(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){pe(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){pe(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;pe(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){pe(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){pe(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){pe(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xo.Composite=bo,xo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xo.prototype.GetterByBindingType=[xo.prototype._getValue_direct,xo.prototype._getValue_array,xo.prototype._getValue_arrayElement,xo.prototype._getValue_toArray],xo.prototype.SetterByBindingTypeAndVersioning=[[xo.prototype._setValue_direct,xo.prototype._setValue_direct_setNeedsUpdate,xo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xo.prototype._setValue_array,xo.prototype._setValue_array_setNeedsUpdate,xo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xo.prototype._setValue_arrayElement,xo.prototype._setValue_arrayElement_setNeedsUpdate,xo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xo.prototype._setValue_fromArray,xo.prototype._setValue_fromArray_setNeedsUpdate,xo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};const So=new I;var Co=class{constructor(e=new I(1/0,1/0),t=new I(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=So.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,So).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wo=class{constructor(){this.type=`ShapePath`,this.color=new Nt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new ui,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,i,a){return this.currentPath.bezierCurveTo(e,t,n,r,i,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(e,t){let n=!1,r=t.length;for(let i=0,a=r-1;i<r;a=i++){let r=t[i],o=t[a];r.y>e.y!=o.y>e.y&&e.x<(o.x-r.x)*(e.y-r.y)/(o.y-r.y)+r.x&&(n=!n)}return n}function t(t,n){let r=n.getCenter(new I);if(e(r,t))return r;let i=r.y,a=[],o=t.length;for(let e=0;e<o;e++){let n=t[e],r=t[(e+1)%o];if(n.y>i!=r.y>i){let e=n.x+(i-n.y)*(r.x-n.x)/(r.y-n.y);a.push(e)}}return a.length>1&&(a.sort((e,t)=>e-t),r.x=(a[0]+a[1])/2),r}let n=this.userData.style&&this.userData.style.fillRule||`nonzero`;n!==`nonzero`&&n!==`evenodd`&&(fe(`Fill-rule "`+n+`" is not supported, falling back to "nonzero".`),n=`nonzero`);let r=n===`nonzero`?(e=>e!==0):(e=>(e&1)!=0),i=[];for(let e of this.subPaths){let n=e.getPoints();if(n.length<3)continue;let r=Ki.area(n);if(r===0)continue;let a=new Co;for(let e=0;e<n.length;e++)a.expandByPoint(n[e]);i.push({subPath:e,points:n,boundingBox:a,interiorPoint:t(n,a),absArea:Math.abs(r),winding:r<0?-1:1,container:null,exclude:!1,role:null})}i.sort((e,t)=>t.absArea-e.absArea);for(let t=0;t<i.length;t++){let n=i[t],a=0;for(let r=t-1;r>=0;r--){let t=i[r];if(t.boundingBox.containsBox(n.boundingBox)&&e(n.interiorPoint,t.points)){n.container=t.exclude?t.container:t,a=t.winding,n.winding+=a;break}}r(n.winding)===r(a)&&(n.exclude=!0)}for(let e of i)e.exclude||(e.role=e.container===null||e.container.role===`hole`?`outer`:`hole`);let a=[],o=new Map;for(let e of i){if(e.exclude||e.role!==`outer`)continue;let t=new di;t.curves=e.subPath.curves,a.push(t),o.set(e,t)}for(let e of i){if(e.exclude||e.role!==`hole`)continue;let t=o.get(e.container);if(!t)continue;let n=new ui;n.curves=e.subPath.curves,t.holes.push(n)}return a}};function To(e,t,n,r){let i=Eo(r);switch(n){case 1021:return e*t;case x:return e*t/i.components*i.byteLength;case S:return e*t/i.components*i.byteLength;case C:return e*t*2/i.components*i.byteLength;case w:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case v:return e*t*4/i.components*i.byteLength;case T:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Eo(e){switch(e){case u:case 1010:return{byteLength:1,components:1};case d:case 1011:case m:return{byteLength:2,components:1};case h:case g:return{byteLength:2,components:4};case f:case 1013:case p:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?fe(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function Do(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Oo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}function a(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function o(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function s(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:a,remove:o,update:s}}const ko={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`};var Ao=class extends qe{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ar(5,5,5),i=new ma({name:`CubemapFromEquirect`,uniforms:oa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new V(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new mo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},jo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mo(1,10,null),this._boxMesh=new V(new Ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fo(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Po(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fo(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Po(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mo(e,t,n){return new Ao(e,{minFilter:l,generateMipmaps:t,type:m,colorSpace:M,depthBuffer:n})}function No(e,t,n){return new ma({name:e,uniforms:t,vertexShader:ko.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Po(e){return No(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Fo(e){return No(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Io=class{constructor(e){this._cubeMapGenerator=new jo(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Te(6/i),16),256),o=Math.min(2*a,256),s=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-s*s/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Mo(a,!1,!1),n.texture.minFilter=c);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Lo());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Te(n),256),512);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Lo(){return No(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const H={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},Ro={basic:{uniforms:sa([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:ko.meshbasic_vert,fragmentShader:ko.meshbasic_frag},lambert:{uniforms:sa([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:ko.meshlambert_vert,fragmentShader:ko.meshlambert_frag},phong:{uniforms:sa([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ko.meshphong_vert,fragmentShader:ko.meshphong_frag},standard:{uniforms:sa([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ko.meshphysical_vert,fragmentShader:ko.meshphysical_frag},toon:{uniforms:sa([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ko.meshtoon_vert,fragmentShader:ko.meshtoon_frag},matcap:{uniforms:sa([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:ko.meshmatcap_vert,fragmentShader:ko.meshmatcap_frag},points:{uniforms:sa([H.points,H.fog]),vertexShader:ko.points_vert,fragmentShader:ko.points_frag},dashed:{uniforms:sa([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ko.linedashed_vert,fragmentShader:ko.linedashed_frag},depth:{uniforms:sa([H.common,H.displacementmap]),vertexShader:ko.depth_vert,fragmentShader:ko.depth_frag},normal:{uniforms:sa([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:ko.meshnormal_vert,fragmentShader:ko.meshnormal_frag},sprite:{uniforms:sa([H.sprite,H.fog]),vertexShader:ko.sprite_vert,fragmentShader:ko.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ko.background_vert,fragmentShader:ko.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:ko.backgroundCube_vert,fragmentShader:ko.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ko.cube_vert,fragmentShader:ko.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ko.equirect_vert,fragmentShader:ko.equirect_frag},distance:{uniforms:sa([H.common,H.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ko.distance_vert,fragmentShader:ko.distance_frag},shadow:{uniforms:sa([H.lights,H.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:ko.shadow_vert,fragmentShader:ko.shadow_frag}};Ro.physical={uniforms:sa([Ro.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new R},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:ko.meshphysical_vert,fragmentShader:ko.meshphysical_frag};const zo={r:0,b:0,g:0},Bo=new Xe,Vo=new R;Vo.set(-1,0,0,0,1,0,0,0,1);function Ho(e,t,n,r,i,a){let o=new Nt(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Io(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t){let r=!1,i=h(t);i===null?y(o,s):i&&i.isColor&&(y(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new V(new Ar(1,1,1),new ma({name:`BackgroundCubeMaterial`,uniforms:oa(Ro.backgroundCube.uniforms),vertexShader:Ro.backgroundCube.vertexShader,fragmentShader:Ro.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Bo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vo),l.material.toneMapped=Ie.getTransfer(i.colorSpace)!==ne,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new V(new ea(2,2),new ma({name:`BackgroundMaterial`,uniforms:oa(Ro.background.uniforms),vertexShader:Ro.background.vertexShader,fragmentShader:Ro.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(i.colorSpace)!==ne,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function y(t,r){t.getRGB(zo,ua(e)),n.buffers.color.setClear(zo.r,zo.g,zo.b,r,a)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,y(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,y(o,s)},render:_,addToRenderList:v,dispose:b}}function Uo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Wo(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Go(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return!(t!==1023&&r.convert(t)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(fe(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&fe(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&fe(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ko(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ln,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}const qo=new L,Jo=new Nt;var Yo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jo(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=qo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Jo));let h=new mo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,Te(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mo(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mo(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xo(),this._integrationMaterial=Zo());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/16);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-3)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(256*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Xo(){return No(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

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
	`)}function Zo(){return No(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function Qo(){return No(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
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
	`)}function $o(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304)if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}else{let r=n.image;if(r&&r.height>0){let i=new Ao(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}else return null}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Yo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Yo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function es(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&me(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ts(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0?(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++,t):t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?vn:_n)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function ns(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function rs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:pe(`WebGLInfo: Unknown draw mode:`,r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function is(e,t,n){let r=new WeakMap,i=new Ge;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let m=o.attributes.position.count*f,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new Je(g,m,h,u);_.type=p,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new I(m,h)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function as(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}const os={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ss(e,t,n,r,i,a){let o=new qe(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Nn;u.setAttribute(`position`,new yn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new yn([0,2,0,0,2,0],2));let d=new ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new V(u,d),p=new uo(-1,1,1,-1,0,1),h=null,g=null,v=!1,y,x=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new qe(t,n,{type:m,depthBuffer:!1,stencilBuffer:!1}),c=new qe(t,n,{type:m,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Dr(t,n),a===!0&&(l.format=b,l.type=_)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(v||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=o,i=s;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,d.defines={},Ie.getTransfer(h)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=os[g];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(f,p),x=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const cs=new We,ls=new Dr(1,1),us=new Or(1),ds=new Je,fs=new Ye,ps=new Tr,ms=[],hs=[],gs=new Float32Array(16),_s=new Float32Array(9),vs=new Float32Array(4);function ys(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ms[i];if(a===void 0&&(a=new Float32Array(i),ms[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function bs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function xs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ss(e,t){let n=hs[t];n===void 0&&(n=new Int32Array(t),hs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Cs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bs(n,t))return;e.uniform2fv(this.addr,t),xs(n,t)}}function Ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(bs(n,t))return;e.uniform3fv(this.addr,t),xs(n,t)}}function Es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bs(n,t))return;e.uniform4fv(this.addr,t),xs(n,t)}}function Ds(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xs(n,t)}else{if(bs(n,r))return;vs.set(r),e.uniformMatrix2fv(this.addr,!1,vs),xs(n,r)}}function Os(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xs(n,t)}else{if(bs(n,r))return;_s.set(r),e.uniformMatrix3fv(this.addr,!1,_s),xs(n,r)}}function ks(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xs(n,t)}else{if(bs(n,r))return;gs.set(r),e.uniformMatrix4fv(this.addr,!1,gs),xs(n,r)}}function As(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bs(n,t))return;e.uniform2iv(this.addr,t),xs(n,t)}}function Ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bs(n,t))return;e.uniform3iv(this.addr,t),xs(n,t)}}function Ns(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bs(n,t))return;e.uniform4iv(this.addr,t),xs(n,t)}}function Ps(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bs(n,t))return;e.uniform2uiv(this.addr,t),xs(n,t)}}function Is(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bs(n,t))return;e.uniform3uiv(this.addr,t),xs(n,t)}}function Ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bs(n,t))return;e.uniform4uiv(this.addr,t),xs(n,t)}}function Rs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function zs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Rs(ls):cs,n.setTexture2D(t||a,i)}function Bs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||fs,i)}function Vs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Rs(us):ps,n.setTextureCube(t||a,i)}function Hs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ds,i)}function Us(e){switch(e){case 5126:return Cs;case 35664:return ws;case 35665:return Ts;case 35666:return Es;case 35674:return Ds;case 35675:return Os;case 35676:return ks;case 5124:case 35670:return As;case 35667:case 35671:return js;case 35668:case 35672:return Ms;case 35669:case 35673:return Ns;case 5125:return Ps;case 36294:return Fs;case 36295:return Is;case 36296:return Ls;case 35678:case 36198:case 36298:case 36306:case 35682:return zs;case 35679:case 36299:case 36307:return Bs;case 35680:case 36300:case 36308:case 36293:return Vs;case 36289:case 36303:case 36311:case 36292:return Hs}}function Ws(e,t){e.uniform1fv(this.addr,t)}function Gs(e,t){let n=ys(t,this.size,2);e.uniform2fv(this.addr,n)}function Ks(e,t){let n=ys(t,this.size,3);e.uniform3fv(this.addr,n)}function qs(e,t){let n=ys(t,this.size,4);e.uniform4fv(this.addr,n)}function Js(e,t){let n=ys(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ys(e,t){let n=ys(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Xs(e,t){let n=ys(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Zs(e,t){e.uniform1iv(this.addr,t)}function Qs(e,t){e.uniform2iv(this.addr,t)}function $s(e,t){e.uniform3iv(this.addr,t)}function ec(e,t){e.uniform4iv(this.addr,t)}function tc(e,t){e.uniform1uiv(this.addr,t)}function nc(e,t){e.uniform2uiv(this.addr,t)}function rc(e,t){e.uniform3uiv(this.addr,t)}function ic(e,t){e.uniform4uiv(this.addr,t)}function ac(e,t,n){let r=this.cache,i=t.length,a=Ss(n,i);bs(r,a)||(e.uniform1iv(this.addr,a),xs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Rs(ls):cs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function oc(e,t,n){let r=this.cache,i=t.length,a=Ss(n,i);bs(r,a)||(e.uniform1iv(this.addr,a),xs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||fs,a[e])}function sc(e,t,n){let r=this.cache,i=t.length,a=Ss(n,i);bs(r,a)||(e.uniform1iv(this.addr,a),xs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Rs(us):ps;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function cc(e,t,n){let r=this.cache,i=t.length,a=Ss(n,i);bs(r,a)||(e.uniform1iv(this.addr,a),xs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ds,a[e])}function lc(e){switch(e){case 5126:return Ws;case 35664:return Gs;case 35665:return Ks;case 35666:return qs;case 35674:return Js;case 35675:return Ys;case 35676:return Xs;case 5124:case 35670:return Zs;case 35667:case 35671:return Qs;case 35668:case 35672:return $s;case 35669:case 35673:return ec;case 5125:return tc;case 36294:return nc;case 36295:return rc;case 36296:return ic;case 35678:case 36198:case 36298:case 36306:case 35682:return ac;case 35679:case 36299:case 36307:return oc;case 35680:case 36300:case 36308:case 36293:return sc;case 36289:case 36303:case 36311:case 36292:return cc}}var uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Us(t.type)}},dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lc(t.type)}},fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}};const pc=/(\w+)(\])?(\[|\.)?/g;function mc(e,t){e.seq.push(t),e.map[t.id]=t}function hc(e,t,n){let r=e.name,i=r.length;for(pc.lastIndex=0;;){let a=pc.exec(r),o=pc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){mc(n,l===void 0?new uc(s,e,t):new dc(s,e,t));break}else{let e=n.map[s];e===void 0&&(e=new fc(s),mc(n,e)),n=e}}}var gc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);hc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _c(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}let vc=0;function yc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}const bc=new R;function xc(e){Ie._getMatrix(bc,Ie.workingColorSpace,e);let t=`mat3( ${bc.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(e)){case N:return[t,`LinearTransferOETF`];case ne:return[t,`sRGBTransferOETF`];default:return fe(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Sc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+yc(e.getShaderSource(t),r)}else return i}function Cc(e,t){let n=xc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}const wc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Tc(e,t){let n=wc[t];return n===void 0?(fe(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}const Ec=new L;function Dc(){return Ie.getLuminanceCoefficients(Ec),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ec.x.toFixed(4)}, ${Ec.y.toFixed(4)}, ${Ec.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Oc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(jc).join(`
`)}function kc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ac(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function jc(e){return e!==``}function Mc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Pc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(e){return e.replace(Pc,Ic)}function Ic(e,t){let n=ko[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Fc(n)}const Lc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rc(e){return e.replace(Lc,zc)}function zc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Bc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}const Vc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Hc(e){return Vc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}const Uc={302:`ENVMAP_MODE_REFRACTION`};function Wc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Uc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}const Gc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Kc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Gc[e.combine]||`ENVMAP_BLENDING_NONE`}function qc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Hc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Wc(n),d=Kc(n),f=Oc(n),p=kc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(jc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(jc).join(`
`),g.length>0&&(g+=`
`)):(h=[Bc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(jc).join(`
`),g=[Bc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ko.tonemapping_pars_fragment,n.toneMapping===0?``:Tc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ko.colorspace_pars_fragment,Cc(`linearToOutputTexel`,n.outputColorSpace),Dc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(jc).join(`
`)),o=Fc(o),o=Mc(o,n),o=Nc(o,n),s=Fc(s),s=Mc(s,n),s=Nc(s,n),o=Rc(o),s=Rc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=_c(i,i.VERTEX_SHADER,v),x=_c(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Sc(i,b,`vertex`),n=Sc(i,x,`fragment`);pe(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):fe(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new gc(i,m),w=Ac(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,37297)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=vc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}let Jc=0;var Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xc(e),t.set(e,n)),n}},Xc=class{constructor(e){this.id=Jc++,this.code=e,this.usedTimes=0}};function Zc(e){return e===1030||e===37490||e===36285}function Qc(e,t,n,r,i,a){let o=new st,s=new Yc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&fe(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,ee,O;if(x){let e=Ro[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,O=t.id}let k=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,ne=!!b,P=ne&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,F=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=ue&&!!i.anisotropyMap,be=de&&!!i.clearcoatMap,xe=de&&!!i.clearcoatNormalMap,Se=de&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,I=!!i.specularColorMap,ke=!!i.specularIntensityMap,L=ve&&!!i.transmissionMap,Ae=ve&&!!i.thicknessMap,je=!!i.gradientMap,R=!!i.alphaMap,Me=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let Le=P?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:P,envMapMaxLod:P?Le.length-1:null,envMapSize:P?Le[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:F,emissiveMap:se,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&Zc(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ye,clearcoat:de,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:I,specularIntensityMap:ke,transmission:ve,transmissionMap:L,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:R,alphaTest:Me,alphaHash:Ne,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:F&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:I&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:L&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:R&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||R),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&Ie.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(g(t,e),_(t,e)),t.push(e.customProgramCacheKey),t.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ro[t];n=da.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new qc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function $c(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function el(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||el),r.length>1&&r.sort(t||tl),i.length>1&&i.sort(t||tl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function rl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new nl,e.set(t,[i])):n>=r.length?(i=new nl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function il(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new Nt};break;case`SpotLight`:n={position:new L,direction:new L,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new Nt,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new Nt,groundColor:new Nt};break;case`RectAreaLight`:n={color:new Nt,position:new L,halfWidth:new L,halfHeight:new L};break}return e[t.id]=n,n}}}function al(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let ol=0;function sl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function cl(e){let t=new il,n=al(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,a=new Xe,o=new Xe;function s(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(sl);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ol++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ll(e){let t=new cl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function ul(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ll(e),t.set(n,[a])):r>=i.length?(a=new ll(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}const dl=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],fl=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],pl=new Xe,ml=new L,hl=new L;function gl(e,t,n){let r=new hr,i=new I,a=new I,s=new Ge,l=new va,u=new ya,d={},h=n.maxTextureSize,g={0:1,1:0,2:2},_=new ma({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let b=new Nn;b.setAttribute(`position`,new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new V(b,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,l){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||t.length===0)return;this.type===2&&(fe(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=w!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],g=d.shadow;if(g===void 0){fe(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;i.copy(g.mapSize);let b=g.getFrameExtents();i.multiply(b),a.copy(g.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/b.x),i.x=a.x*b.x,g.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/b.y),i.y=a.y*b.y,g.mapSize.y=a.y));let x=e.state.buffers.depth.getReversed();if(g.camera._reversedDepth=x,g.map===null||v===!0){if(g.map!==null&&(g.map.depthTexture!==null&&(g.map.depthTexture.dispose(),g.map.depthTexture=null),g.map.dispose()),this.type===3){if(d.isPointLight){fe(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}g.map=new qe(i.x,i.y,{format:C,type:m,minFilter:c,magFilter:c,generateMipmaps:!1}),g.map.texture.name=d.name+`.shadowMap`,g.map.depthTexture=new Dr(i.x,i.y,p),g.map.depthTexture.name=d.name+`.shadowMapDepth`,g.map.depthTexture.format=y,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=o,g.map.depthTexture.magFilter=o}else d.isPointLight?(g.map=new Ao(i.x),g.map.depthTexture=new Or(i.x,f)):(g.map=new qe(i.x,i.y),g.map.depthTexture=new Dr(i.x,i.y,f)),g.map.depthTexture.name=d.name+`.shadowMap`,g.map.depthTexture.format=y,this.type===1?(g.map.depthTexture.compareFunction=x?518:515,g.map.depthTexture.minFilter=c,g.map.depthTexture.magFilter=c):(g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=o,g.map.depthTexture.magFilter=o);g.camera.updateProjectionMatrix()}g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==i.x||g.map.height!==i.y)&&g.map.setSize(i.x,i.y);let S=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();d.isPointLight!==!0&&g.updateMatrices(d,l);let w=g.camera.layers.mask&4294967294?g.camera.layers:l.layers;for(let t=0;t<S;t++){let i=g.getCamera(t);if(d.isPointLight){let e=g.camera,n=g.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ml.setFromMatrixPosition(d.matrixWorld),e.position.copy(ml),hl.copy(e.position),hl.add(dl[t]),e.up.copy(fl[t]),e.lookAt(hl),e.updateMatrixWorld(),n.makeTranslation(-ml.x,-ml.y,-ml.z),pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g._frustum.setFromProjectionMatrix(pl,e.coordinateSystem,e.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)e.setRenderTarget(g.map,t),e.clear();else{t===0&&(e.setRenderTarget(g.map),e.clear());let n=g.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),_.viewport(s)}r=g.getFrustum(t),D(n,l,i,d,w,this.type)}g.isPointLightShadow!==!0&&this.type===3&&T(g,l),g.needsUpdate=!1}w=this.type,S.needsUpdate=!1,e.setRenderTarget(u,d,g)};function T(n,r){let a=t.update(x);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new qe(i.x,i.y,{format:C,type:m}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,_,x,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,v,x,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,ee)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],i,a,o,s,c)}function ee(e){e.target.removeEventListener(`dispose`,ee);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _l(e,t){function n(){let t=!1,n=new Ge,r=null,i=new Ge(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ge[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Nt(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,te=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=M>=1);let ne=null,P={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Ge().fromArray(re),oe=new Ge().fromArray(ie);function F(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=F(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=F(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=F(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=F(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ce(e.DEPTH_TEST),o.setFunc(3),be(!1),xe(1),ce(e.CULL_FACE),ve(0);function ce(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return t===e.FRAMEBUFFER?f[e.DRAW_FRAMEBUFFER]===n&&f[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),f[e.DRAW_FRAMEBUFFER]=n,f[e.READ_FRAMEBUFFER]=n,!0):f[t]===n?!1:(e.bindFramebuffer(t,n),f[t]=n,!0)}function de(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),f[t]||null}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h===t?!1:(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(le(e.BLEND),g=!1);return}if(g===!1&&(ce(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:pe(`WebGLState: Invalid blending: `,t);break}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:pe(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:pe(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:pe(`WebGLState: Invalid blending: `,t);break}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ye(t,n){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function xe(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function Se(t){t!==O&&(j&&e.lineWidth(t),O=t)}function Ce(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(k!==n||te!==r)&&(k=n,te=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function we(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Te(t){t===void 0&&(t=e.TEXTURE0+A-1),ne!==t&&(e.activeTexture(t),ne=t)}function Ee(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+A-1:ne);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function De(){let t=P[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Oe(){try{e.compressedTexImage2D(...arguments)}catch(e){pe(`WebGLState:`,e)}}function I(){try{e.compressedTexImage3D(...arguments)}catch(e){pe(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){pe(`WebGLState:`,e)}}function L(){try{e.texSubImage3D(...arguments)}catch(e){pe(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){pe(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){pe(`WebGLState:`,e)}}function R(){try{e.texStorage2D(...arguments)}catch(e){pe(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){pe(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){pe(`WebGLState:`,e)}}function Pe(){try{e.texImage3D(...arguments)}catch(e){pe(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Re(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function z(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,P={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Nt(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,te=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ce,disable:le,bindFramebuffer:ue,getBoundFramebuffer:de,drawBuffers:fe,useProgram:me,setBlending:ve,setMaterial:ye,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:Ce,setScissorTest:we,activeTexture:Te,bindTexture:Ee,unbindTexture:De,compressedTexImage2D:Oe,compressedTexImage3D:I,texImage2D:Ne,texImage3D:Pe,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:ze,uniformBlockBinding:z,texStorage2D:R,texStorage3D:Me,texSubImage2D:ke,texSubImage3D:L,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:Re,reset:Be}}function vl(e,t,n,u,d,f,p){let m=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new I,_=new WeakMap,v=new Set,y,x=new WeakMap,S=new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):se(`canvas`)}function E(e,t,n){let r=1,i=He(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=T(n,a));let o=t?T(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),fe(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&fe(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function D(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function ee(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];fe(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||fe(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?N:Ie.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,fe(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);u.get(e).__ref=t,S.add(t),C.register(e,t,t)}function M(e){let t=u.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function ne(e){re(e.target)}function P(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,ne),M(e),oe(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function ie(e){e.removeEventListener(`dispose`,P),M(e),ce(e)}function ae(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}S.clear(),v.clear()}function oe(e){let t=u.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&F(e),Object.keys(r).length===0&&x.delete(n)}u.remove(e)}function F(t){let n=u.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=x.get(r);delete i[n.__cacheKey],p.memory.textures--}function ce(t){let n=u.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&re(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=u.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),p.memory.textures--),u.remove(i[t])}u.remove(t)}let le=0;function ue(){le=0}function de(){return le}function he(e){le=e}function ge(){let e=le;return e>=d.maxTextures&&fe(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),le+=1,e}function _e(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ve(t,r){let i=u.get(t);if(t.isVideoTexture&&Be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)fe(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)fe(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ke(i,t,r);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+r)}function ye(t,r){let i=u.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version){ke(i,t,r);return}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+r)}function be(t,r){let i=u.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version){ke(i,t,r);return}n.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+r)}function xe(t,r){let i=u.get(t);if(t.version>0&&i.__version!==t.version){L(i,t,r);return}n.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+r)}let Se={[r]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},Ce={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},we={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function Te(n,r){let i=r.magFilter,a=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((i!==1003||a!==1003&&a!==1004)&&me(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),i=o,a=a!==1003&&a!==1006&&r.mipmaps.length>0?s:o),e.texParameteri(n,e.TEXTURE_WRAP_S,Se[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,Se[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,Se[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,Ce[i]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,Ce[a]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,we[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||u.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,d.getMaxAnisotropy())),u.get(r).__currentAnisotropy=r.anisotropy}}}function Ee(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),j(n));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=_e(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},p.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function De(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Oe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=De(n.start,r.width,4),c=De(t.start,r.width,4);n.start<=i+1&&a===c&&De(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ke(t,r,i){let a=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(a=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(a=e.TEXTURE_3D);let o=Ee(t,r),s=r.source;n.bindTexture(a,t.__webglTexture,e.TEXTURE0+i);let c=u.get(s);if(s.version!==c.__version||o===!0){if(n.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=Ie.getPrimaries(Ie.workingColorSpace),i=r.colorSpace===``?null:Ie.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let l=E(r.image,!1,d.maxTextureSize);l=Ve(r,l);let u=f.convert(r.format,r.colorSpace),p=f.convert(r.type),m=k(r.internalFormat,u,p,r.normalized,r.colorSpace,r.isVideoTexture);Te(a,r);let h,g=r.mipmaps,_=r.isVideoTexture!==!0,y=c.__version===void 0||o===!0,x=s.dataReady,S=A(r,l);if(r.isDepthTexture)m=te(r.format===b,r.type),y&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,l.width,l.height):n.texImage2D(e.TEXTURE_2D,0,m,l.width,l.height,0,u,p,null));else if(r.isDataTexture)if(g.length>0){_&&y&&n.texStorage2D(e.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data);r.generateMipmaps=!1}else _?(y&&n.texStorage2D(e.TEXTURE_2D,S,m,l.width,l.height),x&&Oe(r,l,u,p)):n.texImage2D(e.TEXTURE_2D,0,m,l.width,l.height,0,u,p,l.data);else if(r.isCompressedTexture)if(r.isCompressedArrayTexture){_&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,m,g[0].width,g[0].height,l.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],r.format!==1023)if(u!==null)if(_){if(x)if(r.layerUpdates.size>0){let i=To(h.width,h.height,r.format,r.type);for(let a of r.layerUpdates){let r=h.data.subarray(a*i/h.data.BYTES_PER_ELEMENT,(a+1)*i/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,h.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,l.depth,0,h.data,0,0);else fe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else _?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,l.depth,0,u,p,h.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{_&&y&&n.texStorage2D(e.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],r.format===1023?_?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data):u===null?fe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}else if(r.isDataArrayTexture)if(_){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,m,l.width,l.height,l.depth),x)if(r.layerUpdates.size>0){let t=To(l.width,l.height,r.format,r.type);for(let i of r.layerUpdates){let r=l.data.subarray(i*t/l.data.BYTES_PER_ELEMENT,(i+1)*t/l.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,l.width,l.height,1,u,p,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,l.width,l.height,l.depth,u,p,l.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,l.width,l.height,l.depth,0,u,p,l.data);else if(r.isData3DTexture)_?(y&&n.texStorage3D(e.TEXTURE_3D,S,m,l.width,l.height,l.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,l.width,l.height,l.depth,u,p,l.data)):n.texImage3D(e.TEXTURE_3D,0,m,l.width,l.height,l.depth,0,u,p,l.data);else if(r.isFramebufferTexture){if(y)if(_)n.texStorage2D(e.TEXTURE_2D,S,m,l.width,l.height);else{let t=l.width,r=l.height;for(let i=0;i<S;i++)n.texImage2D(e.TEXTURE_2D,i,m,t,r,0,u,p,null),t>>=1,r>>=1}}else if(r.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),l.hasAttribute(`drawable`)||l.setAttribute(`drawable`,``),l.parentNode!==i){i.appendChild(l),v.add(r),i.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}let a;try{a=i.getElementImageDefaultSize(l)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let o=Math.ceil(a.width),s=Math.ceil(a.height);if(o===0||s===0)return;(y||t.__width!==o||t.__height!==s)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,s,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=o,t.__height=s),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,l,{width:o,height:s}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&y){let t=He(g[0]);n.texStorage2D(e.TEXTURE_2D,S,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,p,h):n.texImage2D(e.TEXTURE_2D,t,m,u,p,h);r.generateMipmaps=!1}else if(_){if(y){let t=He(l);n.texStorage2D(e.TEXTURE_2D,S,m,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,p,l)}else n.texImage2D(e.TEXTURE_2D,0,m,u,p,l);D(r)&&r.mipmapsAutoUpdate===!0&&ee(a),c.__version=s.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function L(t,r,i){if(r.image.length!==6)return;let a=Ee(t,r),o=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let s=u.get(o);if(o.version!==s.__version||a===!0){n.activeTexture(e.TEXTURE0+i);let t=Ie.getPrimaries(Ie.workingColorSpace),c=r.colorSpace===``?null:Ie.getPrimaries(r.colorSpace),l=r.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=r.isCompressedTexture||r.image[0].isCompressedTexture,p=r.image[0]&&r.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=E(r.image[e],!0,d.maxCubemapSize):m[e]=p?r.image[e].image:r.image[e],m[e]=Ve(r,m[e]);let h=m[0],g=f.convert(r.format,r.colorSpace),_=f.convert(r.type),v=k(r.internalFormat,g,_,r.normalized,r.colorSpace),y=r.isVideoTexture!==!0,x=s.__version===void 0||a===!0,S=o.dataReady,C=A(r,h);Te(e.TEXTURE_CUBE_MAP,r);let w;if(r.isDepthTexture){if(v=te(r.format===b,r.type),x)if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}else if(u){y&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,C,v,h.width,h.height);for(let t=0;t<6;t++){w=m[t].mipmaps;for(let i=0;i<w.length;i++){let a=w[i];r.format===1023?y?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?fe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(w=r.mipmaps,y&&x){w.length>0&&C++;let t=He(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,C,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<w.length;r++){let i=w[r].image[t].image;y?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<w.length;r++){let i=w[r];y?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}D(r)&&r.mipmapsAutoUpdate===!0&&ee(e.TEXTURE_CUBE_MAP),s.__version=o.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function Ae(t,r,i,a,o,s){let c=f.convert(i.format,i.colorSpace),l=f.convert(i.type),d=k(i.internalFormat,c,l,i.normalized,i.colorSpace),p=u.get(r),h=u.get(i);if(h.__renderTarget=r,!p.__hasExternalTextures){let t=Math.max(1,r.width>>s),i=Math.max(1,r.height>>s);o===e.TEXTURE_3D||o===e.TEXTURE_2D_ARRAY?n.texImage3D(o,s,d,t,i,r.depth,0,c,l,null):n.texImage2D(o,s,d,t,i,0,c,l,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),z(r)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,a,o,h.__webglTexture,0,ze(r)):(o===e.TEXTURE_2D||o>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,a,o,h.__webglTexture,s),n.bindFramebuffer(e.FRAMEBUFFER,null)}function je(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;z(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ze(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ze(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=f.convert(a.format,a.colorSpace),s=f.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);z(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ze(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ze(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function R(t,r,i){let a=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let o=u.get(r.depthTexture);o.__renderTarget=r;let s=a?r.depthTexture.image[0]:r.depthTexture.image;(!o.__webglTexture||s.width!==r.width||s.height!==r.height)&&(s.width=r.width,s.height=r.height,r.depthTexture.needsUpdate=!0),a?xe(r.depthTexture,0):ve(r.depthTexture,0);let c=o.__webglTexture,l=ze(r),d=a?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,f=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)z(r)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,c,0);else if(r.depthTexture.format===1027)z(r)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Me(t){let r=u.get(t),i=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer)if(i)for(let e=0;e<6;e++)R(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?R(r.__webglFramebuffer[0],t,0):R(r.__webglFramebuffer,t,0);else if(i){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),je(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),je(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ne(t,n,r){let i=u.get(t);n!==void 0&&Ae(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Me(t)}function Pe(t){let r=t.texture,i=u.get(t),a=u.get(r);t.addEventListener(`dispose`,P),j(t);let o=t.textures,s=t.isWebGLCubeRenderTarget===!0,c=o.length>1;if(c||(a.__webglTexture===void 0&&(a.__webglTexture=e.createTexture()),a.__version=r.version,p.memory.textures++),s){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)i.__webglFramebuffer[t][n]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(c)for(let t=0,n=o.length;t<n;t++){let n=u.get(o[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),p.memory.textures++)}if(t.samples>0&&z(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<o.length;n++){let r=o[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=f.convert(r.format,r.colorSpace),s=f.convert(r.type),c=k(r.internalFormat,a,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ze(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),je(i.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(s){n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),Te(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let a=0;a<r.mipmaps.length;a++)Ae(i.__webglFramebuffer[n][a],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else Ae(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);D(r)?ee(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(c){for(let r=0,a=o.length;r<a;r++){let a=o[r],s=u.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),Te(c,a),Ae(i.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+r,c,0),D(a)&&ee(c)}n.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(o,a.__webglTexture),Te(o,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)Ae(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,o,n);else Ae(i.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,o,0);D(r)?ee(o):r.mipmaps.length>0&&e.texParameteri(o,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Me(t)}function Fe(e){let t=e.textures;for(let r=0,i=t.length;r<i;r++){let i=t[r];if(D(i)&&i.mipmapsAutoUpdate===!0){let t=O(e),r=u.get(i).__webglTexture;n.bindTexture(t,r),ee(t),n.unbindTexture()}}}let Le=[];function Re(t){if(t.samples>0){if(z(t)===!1){let r=t.textures,i=t.width,a=t.height,o=e.COLOR_BUFFER_BIT,s=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=u.get(t),l=r.length>1;if(l)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,c.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(o|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(o|=e.STENCIL_BUFFER_BIT)),l){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,c.__webglColorRenderbuffer[n]);let t=u.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,a,0,0,i,a,o,e.NEAREST),h===!0&&(Le.length=0,Le.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Le.push(s),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),l)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,c.__webglColorRenderbuffer[t]);let i=u.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function ze(e){return Math.min(d.maxSamples,e.samples)}function z(e){let n=u.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Be(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}function Ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ie.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&fe(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):pe(`WebGLTextures: Unsupported texture color space:`,n)),t}function He(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=ge,this.resetTextureUnits=ue,this.getTextureUnits=de,this.setTextureUnits=he,this.setTexture2D=ve,this.setTexture2DArray=ye,this.setTexture3D=be,this.setTextureCube=xe,this.rebindTextures=Ne,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=z,this.dispose=ae}function yl(e,t){function n(n,r=``){let i,a=Ie.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ma({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new ea(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xl=class extends _e{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,p=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,x=new bl,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],ee=new I,O=null,k=null,te=new lo;te.viewport=new Ge;let A=new lo;A.viewport=new Ge;let j=[te,A],M=new ho,N=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new Ot,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new Ot,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new Ot,E[e]=t),t.getHandSpace()};function P(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}N=null,ne=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),m=null,p=null,d=null,r=null,T=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&fe(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&fe(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),C.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;C.depth&&(o=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?b:y,a=C.stencil?_:f);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),p=d.createProjectionLayer(s),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new qe(p.textureWidth,p.textureHeight,{format:v,type:u,depthTexture:new Dr(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new qe(m.framebufferWidth,m.framebufferHeight,{format:v,type:u,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),M.near=A.near=te.near=t,M.far=A.far=te.far=n,(N!==M.near||ne!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,ne=M.far),M.layers.mask=e.layers.mask|6,te.layers.mask=M.layers.mask&-5,A.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(te.projectionMatrix),M.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,M,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=be*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&m===null))return s},this.setFoveation=function(e){s=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)},this.getCameraTexture=function(e){return S[e]};let F=null;function se(t,i){if(l=i.getViewerPose(c||a),h=i,l!==null){let t=l.views;m!==null&&(e.setRenderTargetFramebuffer(T,m.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=d.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=j[n];o===void 0&&(o=new lo,o.layers.enable(n),o.viewport=new Ge,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new kr,S[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let ce=new Do;ce.setAnimationLoop(se),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}};const Sl=new Xe,Cl=new R;Cl.set(-1,0,0,0,1,0,0,0,1);function wl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ua(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Sl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Cl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Tl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return typeof e==`number`||typeof e==`boolean`?t[n]=e:ArrayBuffer.isView(e)?t[n]=e.slice():t[n]=e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?fe(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):fe(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}const El=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Dl=null;function Ol(){return Dl===null&&(Dl=new dr(El,16,16,C,m),Dl.name=`DFG_LUT`,Dl.minFilter=c,Dl.magFilter=c,Dl.wrapS=i,Dl.wrapT=i,Dl.generateMipmaps=!1,Dl.needsUpdate=!0),Dl}var kl=class{constructor(e={}){let{canvas:t=ce(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:y=!1,outputBufferType:b=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let C=b,E=new Set([T,w,S]),D=new Set([u,f,d,_,h,g]),ee=new Uint32Array(4),O=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[],intensity:[]},te=null,A=null,M=[],N=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,re=!1,ae=null,oe=null,F=null,se=null;this._outputColorSpace=j;let le=0,de=0,me=null,ge=-1,_e=null,ve=new Ge,ye=new Ge,be=null,xe=new Nt(0),Se=0,Ce=t.width,we=t.height,Te=1,Ee=null,De=null,Oe=new Ge(0,0,Ce,we),I=new Ge(0,0,Ce,we),ke=!1,Ae=new hr,je=new _r,R=!1,Me=!1,Ne=new Xe,Pe=new L,Fe=new Ge,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function ze(){return me===null?Te:1}let z=n;function Be(e,n){return t.getContext(e,n)}let Ve,He,B,Ue,We,Ke,Je,Ye,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:v};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),z===null){let t=`webgl2`;if(z=Be(t,e),z===null)throw Be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ft()}catch(e){throw t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),pe(`WebGLRenderer: `+e.message),e}function ft(){Ve=new es(z),Ve.init(),lt=new yl(z,Ve),He=new Go(z,Ve,e,lt),B=new _l(z,Ve),He.reversedDepthBuffer&&y&&B.buffers.depth.setReversed(!0),oe=z.createFramebuffer(),F=z.createFramebuffer(),se=z.createFramebuffer(),Ue=new rs(z),We=new $c,Ke=new vl(z,Ve,B,We,He,lt,Ue),Je=new $o(P),Ye=new Oo(z),ut=new Uo(z,Ye),Ze=new ts(z,Ye,Ue,ut),Qe=new as(z,Ze,Ye,ut,Ue),ot=new is(z,He,Ke),rt=new Ko(We),$e=new Qc(P,Je,Ve,He,ut,rt),et=new wl(P,We),tt=new rl,nt=new ul(Ve),at=new Ho(P,Je,B,Qe,x,s),it=new gl(P,Qe,He),dt=new Tl(z,Ue,He,B),st=new Wo(z,Ve,Ue),ct=new ns(z,Ve,Ue),Ue.programs=$e.programs,P.capabilities=He,P.extensions=Ve,P.properties=We,P.renderLists=tt,P.shadowMap=it,P.state=B,P.info=Ue}C!==1009&&(ne=new ss(C,t.width,t.height,o,r,i));let pt=new xl(P,z);this.xr=pt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=Ve.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ve.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(e){e===void 0||e===Te||(Te=e,this.setSize(Ce,we,!1))},this.getSize=function(e){return e.set(Ce,we)},this.setSize=function(e,n,r=!0){if(pt.isPresenting){fe(`WebGLRenderer: Can't change size while VR device is presenting.`);return}Ce=e,we=n,t.width=Math.floor(e*Te),t.height=Math.floor(n*Te),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(Ce*Te,we*Te).floor()},this.setDrawingBufferSize=function(e,n,r){Ce=e,we=n,Te=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009){pe(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){fe(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(ve)},this.getViewport=function(e){return e.copy(Oe)},this.setViewport=function(e,t,n,r){e.isVector4?Oe.set(e.x,e.y,e.z,e.w):Oe.set(e,t,n,r),B.viewport(ve.copy(Oe).multiplyScalar(ze()).round())},this.getScissor=function(e){return e.copy(I)},this.setScissor=function(e,t,n,r){e.isVector4?I.set(e.x,e.y,e.z,e.w):I.set(e,t,n,r),B.scissor(ye.copy(I).multiplyScalar(ze()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(e){B.setScissorTest(ke=e)},this.setOpaqueSort=function(e){Ee=e},this.setTransparentSort=function(e){De=e},this.getClearColor=function(e){return e.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=E.has(t)}if(e){let e=me.texture.type,t=D.has(e),n=at.getClearColor(),r=at.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,z.clearBufferuiv(z.COLOR,0,ee)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,z.clearBufferiv(z.COLOR,0,O))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),ne!==null&&ne.dispose(),at.dispose(),tt.dispose(),nt.dispose(),Ke.dispose(),We.dispose(),Je.dispose(),Qe.dispose(),Ze.dispose(),ut.dispose(),dt.dispose(),$e.dispose(),pt.dispose(),pt.removeEventListener(`sessionstart`,Ct),pt.removeEventListener(`sessionend`,wt),Tt.stop()};function mt(e){e.preventDefault(),ue(`WebGLRenderer: Context Lost.`),re=!0}function ht(){ue(`WebGLRenderer: Context Restored.`),re=!1;let e=Ue.autoReset,t=it.enabled,n=it.autoUpdate,r=it.needsUpdate,i=it.type;ft(),Ue.autoReset=e,it.enabled=t,it.autoUpdate=n,it.needsUpdate=r,it.type=i}function gt(e){pe(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),vt(t)}function vt(e){yt(e),We.remove(e)}function yt(e){let t=We.get(e).programs;t!==void 0&&(t.forEach(function(e){$e.releaseProgram(e)}),(e.isShaderMaterial||e.isNodeMaterial)&&$e.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Le);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Lt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ut.setup(i,r,s,n,c);let h,g=st;if(c!==null&&(h=Ye.get(c),g=ct,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*ze()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*ze()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh)if(Ve.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ye.get(c).bytesPerElement:1,o=We.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function bt(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),R===!0&&rt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Mt(e,t,r),e.side=0,e.needsUpdate=!0,Mt(e,t,r),e.side=2):Mt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),A=nt.get(n),A.init(t),N.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ae!==null&&ae.updateLights(A.state.lightsArray),Me=this.localClippingEnabled,R=rt.init(this.clippingPlanes,Me),R===!0&&rt.setGlobalState(this.clippingPlanes,t),ae!==null&&it.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i)if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}),A=N.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=We.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Ve.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(e){xt&&xt(e)}function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new Do;Tt.setAnimationLoop(St),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){xt=e,pt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},pt.addEventListener(`sessionstart`,Ct),pt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){pe(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ae!==null&&ae.renderStart(e,t);let n=pt.enabled===!0&&pt.isPresenting===!0,r=ne!==null&&(me===null||n)&&ne.begin(P,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(t),t=pt.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,me),A=nt.get(e,N.length),A.init(t),A.state.textureUnits=Ke.getTextureUnits(),N.push(A),Ne.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?je.setFromArrayCamera(t):Ae.setFromProjectionMatrix(Ne,ie,t.reversedDepth),Me=this.localClippingEnabled,R=rt.init(this.clippingPlanes,Me),te=tt.get(e,M.length),te.init(),M.push(te),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,P.sortObjects)}Et(e,t,0,P.sortObjects),te.finish(),ae!==null&&ae.updateLights(A.state.lightsArray),P.sortObjects===!0&&te.sort(Ee,De),Re=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Re&&at.addToRenderList(te,e),this.info.autoReset===!0&&this.info.reset(),R===!0&&rt.beginShadows();let i=A.state.shadowsArray;if(it.render(i,e,t),R===!0&&rt.endShadows(),(r&&ne.hasRenderPass())===!1){let n=te.opaque,r=te.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Ot(n,r,e,a)}Re&&at.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Dt(te,e,n,n.viewport)}}else r.length>0&&Ot(n,r,e,t),Re&&at.render(e),Dt(te,e,t)}me!==null&&de===0&&(Ke.updateMultisampleRenderTarget(me),Ke.updateRenderTargetMipmap(me)),r&&ne.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),ut.resetDefaultState(),ge=-1,_e=null,N.pop(),N.length>0?(A=N[N.length-1],Ke.setTextureUnits(A.state.textureUnits),R===!0&&rt.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,M.pop(),te=M.length>0?M[M.length-1]:null,ae!==null&&ae.renderEnd()};function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?je:Ae;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Fe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ne);let i=Qe.update(e),a=e.material;a.visible&&te.push(e,i,a,n,Fe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?je:Ae;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Qe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Fe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Fe.copy(e.boundingSphere.center)),Fe.applyMatrix4(e.matrixWorld).applyMatrix4(Ne)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&te.push(e,i,c,n,Fe.z,s,t)}}else a.visible&&te.push(e,i,a,n,Fe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function Dt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),R===!0&&rt.setGlobalState(P.clippingPlanes,n),r&&B.viewport(ve.copy(r)),i.length>0&&kt(i,t,n),a.length>0&&kt(a,t,n),o.length>0&&kt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Ot(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=Ve.has(`EXT_color_buffer_half_float`)||Ve.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new qe(1,1,{generateMipmaps:!0,type:e?m:u,minFilter:l,samples:Math.max(4,He.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||ve;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(xe),Se=P.getClearAlpha(),Se<1&&P.setClearColor(16777215,.5),P.clear(),Re&&at.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),R===!0&&rt.setGlobalState(P.clippingPlanes,r),kt(e,n,r),Ke.updateMultisampleRenderTarget(a),Ke.updateRenderTargetMipmap(a),Ve.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,At(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ke.updateMultisampleRenderTarget(a),Ke.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,d),P.setClearColor(xe,Se),p!==void 0&&(r.viewport=p),P.toneMapping=f}function kt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&At(o,t,n,s,l,c)}}function At(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function jt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Mt(e,t,n){t.isScene!==!0&&(t=Le);let r=We.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=$e.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=$e.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Je.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return It(e,s),d}else s.uniforms=$e.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,P),d=$e.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rt.uniform),It(e,s),r.needsLights=zt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=jt(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Pt(e,t,n,r,i){let a=We.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Mt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ft(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=gc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function It(e,t){let n=We.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Lt(e,t,n,r,i){t.isScene!==!0&&(t=Le),Ke.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=me===null?P.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Ie.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Je.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=We.get(r),y=A.state.lights;if(R===!0&&(Me===!0||e!==_e)){let t=e===_e&&r.id===ge;rt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==rt.numPlanes||v.numIntersection!==rt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===jt(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Pt(r,t,i,s,h):Mt(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(B.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ge&&(ge=r.id,w=!0),C||_e!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(z,`projectionMatrix`,e.projectionMatrix),E.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(z,Pe.setFromMatrixPosition(e.matrixWorld)),He.logarithmicDepthBuffer&&E.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),_e!==e&&(_e=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(z,`sunShadowMap`,y.state.sunShadowMap,Ke),y.state.directionalShadowMap.length>0&&E.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,Ke),y.state.spotShadowMap.length>0&&E.setValue(z,`spotShadowMap`,y.state.spotShadowMap,Ke),y.state.pointShadowMap.length>0&&E.setValue(z,`pointShadowMap`,y.state.pointShadowMap,Ke)),i.isSkinnedMesh){E.setOptional(z,i,`bindMatrix`),E.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(z,`boneTexture`,e.boneTexture,Ke))}i.isBatchedMesh&&(E.setOptional(z,i,`batchingTexture`),E.setValue(z,`batchingTexture`,i._matricesTexture,Ke),E.setOptional(z,i,`batchingIdTexture`),E.setValue(z,`batchingIdTexture`,i._indirectTexture,Ke),E.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(z,`batchingColorTexture`,i._colorsTexture,Ke));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ot.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Ol()),w){if(E.setValue(z,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&Rt(D,T),a&&r.fog===!0&&et.refreshFogUniforms(D,a),et.refreshMaterialUniforms(D,r,Te,we,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=k,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}gc.upload(z,Ft(v),D,Ke)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(gc.upload(z,Ft(v),D,Ke),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(z,`center`,i.center),E.setValue(z,`modelViewMatrix`,i.modelViewMatrix),E.setValue(z,`normalMatrix`,i.normalMatrix),E.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dt.update(n,S),dt.bind(n,S)}}return S}function Rt(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function zt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=We.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),We.get(e.texture).__webglTexture=t,We.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=We.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,le=t,de=n;let r=null,i=!1,a=!1;if(e){let o=We.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ve.copy(e.viewport),ye.copy(e.scissor),be=e.scissorTest,B.viewport(ve),B.scissor(ye),B.setScissorTest(be),ge=-1;return}else if(o.__webglFramebuffer===void 0)Ke.setupRenderTarget(e);else if(o.__hasExternalTextures)Ke.rebindTextures(e,We.get(e.texture).__webglTexture,We.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&We.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ke.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=We.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ke.useMultisampledRTT(e)===!1?We.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ve.copy(e.viewport),ye.copy(e.scissor),be=e.scissorTest}else ve.copy(Oe).multiplyScalar(Te).round(),ye.copy(I).multiplyScalar(Te).round(),be=ke;if(n!==0&&(r=oe),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ve),B.scissor(ye),B.setScissorTest(be),i){let r=We.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=We.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=We.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}ge=-1};function Bt(e){let t=We.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=He.textureFormatReadable(e.format),t.__typeReadable=He.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){pe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=We.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=Bt(o);if(u.__formatReadable===!1){pe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){pe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,lt.convert(c),lt.convert(l),a)}finally{B.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=We.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=Bt(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,lt.convert(u),lt.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await he(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ke.setTexture2D(e,0),B.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=lt.convert(t.format),_=lt.convert(t.type),v;t.isData3DTexture?(Ke.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ke.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(Ke.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=We.get(e),r=We.get(t),h=We.get(n.__renderTarget),g=We.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||We.has(e)){let n=We.get(e),r=We.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,F),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){We.get(e).__webglFramebuffer===void 0&&Ke.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ke.setTextureCube(e,0):e.isData3DTexture?Ke.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ke.setTexture2DArray(e,0):Ke.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){le=0,de=0,me=null,B.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ie}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ie._getUnpackColorSpace()}};const Al=Math.PI,jl=Al*2,Ml=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Nl=(e,t,n)=>e+(t-e)*n,Pl=(e,t,n)=>{let r=Ml((n-e)/(t-e));return r*r*(3-2*r)},Fl=e=>1-(1-Ml(e))**3,Il=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},Ll=(e,t=3,n=.35)=>{if(e<=0)return 0;let r=jl*t,i=r*Math.sqrt(1-n*n);return 1-Math.exp(-n*r*e)*(Math.cos(i*e)+n*r/i*Math.sin(i*e))},Rl=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),zl=new Intl.NumberFormat(`id-ID`),Bl=e=>`Rp`+zl.format(Math.round(e)),Vl=e=>e>=1e9?`Rp`+zl.format(Math.round(e/1e7)/100)+` miliar`:e>=1e6?`Rp`+zl.format(Math.round(e/1e5)/10)+` juta`:e>=1e3?`Rp`+zl.format(Math.round(e/1e3))+` ribu`:`Rp`+Math.round(e),U=(e,t=document)=>t.querySelector(e),Hl=(e,t=document)=>[...t.querySelectorAll(e)];function Ul(e,t=24,n=!1){let r=[],i=e.length;for(let a=0;a<i;a++){let o=e[a],s=e[(a-1+i)%i],c=e[(a+1)%i];if(!n&&(a===0||a===i-1)){r.push(o);continue}let l=Math.hypot(s[0]-o[0],s[1]-o[1]),u=Math.hypot(c[0]-o[0],c[1]-o[1]),d=Math.min(o[2]??t,l*.48,u*.48);if(d<1){r.push([o[0],o[1]]);continue}let f=[o[0]+(s[0]-o[0])/l*d,o[1]+(s[1]-o[1])/l*d],p=[o[0]+(c[0]-o[0])/u*d,o[1]+(c[1]-o[1])/u*d],m=Math.max(4,Math.round(d/7));for(let e=0;e<=m;e++){let t=e/m,n=1-t;r.push([n*n*f[0]+2*n*t*o[0]+t*t*p[0],n*n*f[1]+2*n*t*o[1]+t*t*p[1]])}}return n&&r.push(r[0]),r}const Wl=(e,t,n,r,i,a=Math.max(8,Math.ceil(Math.abs(i-r)*n/9)))=>Array.from({length:a+1},(o,s)=>{let c=r+(i-r)*s/a;return[e+Math.cos(c)*n,t+Math.sin(c)*n]}),W={W:0,H:0,ct:0,ch:0,t:0,dt:0,mob:!1,s:12,dpr:1,lantai:[],tetikus:{x:-999,y:-999,cy:-999,ada:!1,tekan:!1,jari:!1},mutu:1,padatnya:1,gx:0,henti:!1},Gl=1500,Kl=-230,ql={belakang:Kl,panel:-56,depan:16},Jl=[`#2f9bff`,`#ff6b57`,`#ffc22e`,`#35c98a`,`#a56bff`,`#ff86b3`,`#17c3d6`,`#ff9a3d`,`#ffffff`,`#b8ea63`,`#ff5a7a`,`#5ad0ff`,`#f6c65b`,`#7fd6ff`,`#3b6bff`,`#ffb1c8`].map(e=>new Nt(e)),Yl=e=>({value:e});let Xl,Zl,Ql,$l,eu,tu,nu,ru,iu,au,ou,su,cu,lu,uu;const G={},du={sdf:Yl(null),kab:Yl(null),jw:Yl(new Ge),kv:Yl(new Ge),wk:Yl(0),jud:Yl([0,1,2,3].map(()=>new Ge(0,0,-1,-1)))},fu=(e,t={})=>new ma({uniforms:{...du,c:Yl(new Nt(e)),riak:Yl(t.riak??.05),bay:Yl(t.bay??1),y0:Yl(t.y0??-1e6),y1:Yl(t.y1??1e6),pus:Yl(new I(...t.pus||[0,0]))},vertexShader:`varying vec3 w;varying vec3 n;varying vec2 u;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);u=uv;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`precision highp float;uniform sampler2D sdf,kab;uniform vec4 jw,kv,jud[4];uniform vec3 c;uniform float wk,riak,bay,y0,y1;uniform vec2 pus;varying vec3 w;varying vec3 n;varying vec2 u;
float S(vec2 p){vec2 q=(p-jw.xy)/jw.zw;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return 1.;return texture2D(sdf,q).r;}
void main(){vec2 d=vec2(w.x,-w.y);float dz=-w.z;vec3 k=c;
 float r=length(d-pus),g=.5+.5*sin(r*.052-wk*.5);k*=1.+riak*(smoothstep(.45,.55,g)-.5);
 float up=n.y;
 if(abs(up)<.5){float a=smoothstep(0.,130.,d.y-y0),b=smoothstep(0.,150.,y1-d.y);k*=mix(.72,1.,a)*mix(.84,1.,b);k*=1.06-.10*smoothstep(y0,y1,d.y);}
 else k*=mix(.70,1.04,smoothstep(230.,0.,dz));
 vec2 o=vec2(-.16,-.34)*(dz+30.);float s=S(d+o)*255./3.9-12.;float s2=S(d+o*.5)*255./3.9-12.;
 float hj=1.;for(int i=0;i<4;i++){vec4 j=jud[i];vec2 e=smoothstep(vec2(-46.),vec2(-12.),d+o-j.xy)*smoothstep(vec2(-46.),vec2(-12.),j.zw-d-o);hj*=1.-.86*e.x*e.y;}
 k*=1.-bay*hj*(.29*(1.-smoothstep(-8.,40.,s))+.07*(1.-smoothstep(-2.,16.,s2)));
 vec2 q=(d+o*1.1-kv.xy)/kv.zw;vec4 f=texture2D(kab,vec2(q.x,1.-q.y));float a=clamp(f.a,0.,1.);if(q.y<0.||q.y>1.)a=0.;
 if(a>.01){vec3 wc=f.rgb/max(f.a,.01);float ka=.5+.5*sin(d.x*.045+sin(d.y*.05+wk*1.4)*1.6+wk);ka*=.5+.5*sin(d.y*.052-sin(d.x*.041-wk*1.1)*1.7);k=mix(k,k*mix(vec3(1.),wc,.55)*.86+wc*ka*.30,a*.62);}
 gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,side:t.side??0}),pu={},mu=(e,t={})=>{let n=e+JSON.stringify(t);return pu[n]??=new ga({color:e,roughness:.38,metalness:0,envMapIntensity:.62,...t})},hu=`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`;function gu(e,t,n={}){return new qe(Math.max(2,e|0),Math.max(2,t|0),{type:m,depthBuffer:!1,minFilter:c,magFilter:c,...n})}async function _u(e){Zl=e;let t=await waterBytes();lu=(await WebAssembly.instantiate(t,{})).instance.exports,uu=lu.memory,Object.assign(G,lu),Xl=new kl({canvas:Zl,antialias:!0,alpha:!1,powerPreference:`high-performance`,stencil:!1}),Xl.outputColorSpace=j,Zl.addEventListener("webglcontextlost",onLost),Zl.addEventListener("webglcontextrestored",onRestore),Xl.autoClear=!1,Xl.toneMapping=0,$l=new Ft,eu=new Ft,Ql=new lo(30,1,200,5e3);let n=new Ft,r=(e,t,r,i)=>{let a=new V(new Ar(1,1,1),new Gn({color:new Nt(e).multiplyScalar(t),side:2}));a.position.set(...r),a.scale.set(...i),n.add(a)};n.background=new Nt(`#d9cfc0`),r(`#fff6e0`,13,[-9,14,12],[8,1,7]),r(`#ffffff`,4,[-18,6,8],[1,9,12]),r(`#fff8ec`,3,[16,2,10],[1,10,8]),r(`#8f7f6c`,1,[0,-16,0],[60,1,60]);W.light=()=>{const generator=new Yo(Xl);W.environment=generator.fromScene(n,.02);generator.dispose();return W.environment.texture};let i=W.light();for(let e of[$l,eu]){e.environment=i;let t=new po(`#fff4e2`,2.1);t.position.set(-.45,.9,.8),e.add(t,new Za(`#ffffff`,`#c9b8a8`,.55))}let a=12e3,o=new Nn;return G.P=new Float32Array(uu.buffer,lu.pos(),a*2),G.V=new Float32Array(uu.buffer,lu.laju(),a*2),G.C=new Uint8Array(uu.buffer,lu.warna(),a),G.B=new Float32Array(uu.buffer,lu.benda(),768),G.K=new Int32Array(uu.buffer,lu.hitungan(),64),G.T=new Float32Array(uu.buffer,lu.tempel_buf(),512*256),o.setAttribute(`p`,new gn(G.P,2).setUsage(re)),o.setAttribute(`k`,new gn(G.C,1).setUsage(re)),o.setAttribute(`v`,new gn(G.V,2).setUsage(re)),o.setAttribute(`position`,new gn(new Float32Array(a*3),3)),cu=new Cr(o,new ma({uniforms:{kv:du.kv,uk:Yl(20),ek:Yl(0),pal:Yl(Jl)},vertexShader:`attribute vec2 p;attribute float k;attribute vec2 v;uniform vec4 kv;uniform float uk,ek;uniform vec3 pal[16];varying vec3 c;varying float b,z;void main(){float s=length(v);vec2 q=(p-v*ek-kv.xy)/kv.zw;z=ek>0.?smoothstep(260.,760.,s)*.8:1.;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);gl_PointSize=uk;c=pal[int(k+.5)];b=smoothstep(700.,1900.,s);}`,fragmentShader:`precision mediump float;varying vec3 c;varying float b,z;void main(){vec2 d=gl_PointCoord*2.-1.;float r=dot(d,d);if(r>1.)discard;float w=(1.-r);w*=w*.27*z;gl_FragColor=vec4(mix(c,vec3(1.),b*.16)*w,w);}`,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:201,blendDstAlpha:201})),cu.frustumCulled=!1,ou=new V(new ea(2,2),null),ou.frustumCulled=!1,su=new ao,W.mBlur=new ma({uniforms:{a:Yl(null),d:Yl(new I)},vertexShader:hu,fragmentShader:`precision highp float;uniform sampler2D a;uniform vec2 d;varying vec2 u;void main(){vec4 s=texture2D(a,u)*.227;s+=(texture2D(a,u+d*1.385)+texture2D(a,u-d*1.385))*.316;s+=(texture2D(a,u+d*3.231)+texture2D(a,u-d*3.231))*.07;gl_FragColor=s;}`,depthTest:!1,depthWrite:!1}),W.mAir=new ma({uniforms:{a:Yl(null),f:Yl(null),b:Yl(null),px:Yl(new I),uk:Yl(new I),wk:du.wk,kv:du.kv},vertexShader:hu,fragmentShader:`precision highp float;uniform sampler2D a,f,b;uniform vec2 px,uk;uniform float wk;uniform vec4 kv;varying vec2 u;
float g(vec2 q){return min(texture2D(f,q).a,1.15);}
void main(){vec3 bg=texture2D(a,u).rgb;vec4 F=texture2D(f,u);float h=F.a;vec3 o=bg;
 if(h>.12){float aa=max(fwidth(h),.02),m=smoothstep(.36-aa,.36+aa,h);
  vec2 e=px*1.5;vec2 G=vec2(g(u+vec2(e.x,0.))-g(u-vec2(e.x,0.)),g(u+vec2(0.,e.y))-g(u-vec2(0.,e.y)));
  vec2 E=px*8.;vec4 B=texture2D(b,u);vec2 Gb=vec2(texture2D(b,u+vec2(E.x,0.)).a-texture2D(b,u-vec2(E.x,0.)).a,texture2D(b,u+vec2(0.,E.y)).a-texture2D(b,u-vec2(0.,E.y)).a);
  float th=smoothstep(.36,1.05,h),l=length(G);vec2 d=l>1e-4?-G/l:vec2(0.);float mr=1.-th;
  vec3 n=normalize(vec3(d*mr*1.35*smoothstep(.0,.06,l)-Gb*.55,.62+th*.5));
  vec3 wc=F.rgb/max(h,.001);float dl=smoothstep(.35,1.,B.a);
  vec2 P=kv.xy+vec2(u.x,1.-u.y)*kv.zw;
  float c1=sin(P.x*.019+sin(P.y*.025+wk*.8)*1.7+wk*.5),c2=sin(P.y*.022-sin(P.x*.017-wk*.6)*1.8+wk*.3);float cs=1.-abs(c1+c2)*.9;
  vec3 rf=texture2D(a,u-n.xy*vec2(.022,.022*uk.x/uk.y)).rgb;
  vec3 k=mix(rf*(wc+.10),wc,.70);
  k=mix(k,wc*mix(vec3(1.),wc,.45),.55*dl);
  k+=(wc*.55+.06)*pow(max(cs,0.),3.)*.38*dl;
  k*=1.+.22*n.y;
  float tepi=smoothstep(.05,.55,mr)*smoothstep(1.,.62,mr);
  k=mix(k,wc*wc*.8,.40*smoothstep(.55,1.,mr)*(1.-max(0.,n.y)));
  k=mix(k,vec3(1.),tepi*smoothstep(.35,.95,d.y*.92-d.x*.38)*.72);
  k=mix(k,vec3(1.),smoothstep(.965,.99,dot(n,normalize(vec3(-.42,.60,.68))))*.0);
  k+=wc*.35*tepi*smoothstep(.5,1.,-d.y*.8+d.x*.5);
  o=mix(bg,k,m);}
 gl_FragColor=vec4(o,1.);
#include <colorspace_fragment>
}`,depthTest:!1,depthWrite:!1}),W.R=Xl,W}function vu(){let e=document.documentElement.clientWidth,t=window.innerHeight,n=matchMedia(`(max-width:959px),(max-width:1100px) and (orientation:portrait)`).matches;W.W=e,W.H=t,W.mob=n;let r=document.createElement(`div`);r.style.cssText=`position:absolute;height:100lvh;width:0`,document.body.append(r);let i=Math.max(t,r.offsetHeight);r.remove(),W.lebih=Math.round(i*.2),W.ch=i+W.lebih*2;let a=matchMedia(`(pointer:coarse)`).matches;{let e=Math.min(devicePixelRatio||1,a?1.75:2);W.dpr=renderRatio(e,a)}let o=(a?2300:3900)*W.padatnya;W.s=Ml(Math.sqrt(e*i*.42/(.866*o)),7.6,26),G.atur(W.s),Xl.setPixelRatio(W.dpr),Xl.setSize(e,W.ch,!1),Zl.style.width=e+`px`,Zl.style.height=W.ch+`px`;for(let e of[tu,nu,ru,iu])e?.dispose();tu=gu(e*W.dpr,W.ch*W.dpr,{depthBuffer:!0,samples:W.hemat?0:a?2:Math.min(4,Xl.capabilities.maxSamples),type:m}),nu=gu(e/2,W.ch/2),ru=gu(e/6,W.ch/6),iu=gu(e/6,W.ch/6),Ql.aspect=e/W.ch,Ql.fov=2*Math.atan(W.ch/2/Gl)*180/Al,Ql.updateProjectionMatrix(),cu.material.uniforms.uk.value=W.s*3.7/2,W.sel=W.mob?5:6,W.mx=Math.round(e*.1)+80,au?.dispose(),au=null}function yu(e,t){let n=e.length,r=[],i=[],a=Math.hypot(e[0][0]-e[n-1][0],e[0][1]-e[n-1][1])<.5&&n>3,o=t=>{let r=e[a?(t-1+n-1)%(n-1):Math.max(0,t-1)],i=e[a?(t+1)%(n-1):Math.min(n-1,t+1)],o=i[0]-r[0],s=i[1]-r[1],c=Math.hypot(o,s)||1;return[-s/c,o/c]},s=a?n-1:n;for(let n=0;n<s;n++){let[a,s]=o(n);r.push([e[n][0]+a*t,e[n][1]+s*t]),i.push([e[n][0]-a*t,e[n][1]-s*t])}let c=new di,l=e=>new I(e[0],-e[1]);if(a){let e=r.reduce((e,t,n)=>{let i=r[(n+1)%r.length];return e+t[0]*i[1]-i[0]*t[1]},0),t=i.reduce((e,t,n)=>{let r=i[(n+1)%i.length];return e+t[0]*r[1]-r[0]*t[1]},0),[n,a]=Math.abs(e)>Math.abs(t)?[r,i]:[i,r];c.setFromPoints(n.map(l));let o=new ui;return o.setFromPoints(a.map(l).reverse()),c.holes.push(o),c}let u=(e,n,r)=>{let i=Math.atan2(e[1]-n[1],e[0]-n[0]),a=[];for(let e=1;e<8;e++){let r=i+1*(-e/8*Al);a.push([n[0]+Math.cos(r)*t,n[1]+Math.sin(r)*t])}return a},d=u(r[s-1],e[n-1]),f=u(i[0],e[0]);return c.setFromPoints([...r,...d,...i.reverse(),...f].map(l)),c}const bu=(e,t,n,r=3)=>{let i=new Yi(e,{depth:n-t-r*2,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:3,curveSegments:16});return i.translate(0,0,t+r),i},xu=new Ya,Su={},Cu=e=>Su[e]??=new Promise((t,n)=>xu.load(e,e=>{e.colorSpace=j,e.generateMipmaps=!0,e.minFilter=l,e.anisotropy=4,Xl.initTexture(e),t(e)},void 0,()=>{console.warn(`gambar tidak ada`,e),n(e)}));let wu=0;var Tu=class{constructor(e,t){this.el=e,this.def=t,this.no=wu++,this.hidup=!1,this.dibangun=!1,W.lantai.push(this)}ukur(){let e=this.el.getBoundingClientRect();this.y=e.top+scrollY,this.h=e.height,this.y1=this.y+this.h-64}kotak(e){let t=(typeof e==`string`?this.el.querySelector(e):e).getBoundingClientRect();return{x:t.left,y:t.top+scrollY,w:t.width,h:t.height,cx:t.left+t.width/2,cy:t.top+scrollY+t.height/2,x1:t.right,y1:t.bottom+scrollY}}bangun(){if(this.dibangun)return;this.lubang=null,this.dibangun=!0,this.ukur();let e=W.W;this.A=new Et,this.D=new Et,this.A.visible=this.D.visible=!1,$l.add(this.A),eu.add(this.D),this.padat=[],this.sumber=[],this.saring=[],this.badan=[],this.takaran=[];let t=this.el.querySelector(`.padat`);t&&this.padat.push([`h`,Du(t)]);let n=this.def,r=e*1.5+600,i=this.y,a=this.y+this.h-64,o=new V(new ea(r,this.h+(this.no?120:900)),fu(n.warna,{y0:i,y1:a,riak:n.riak??.07,pus:[0,0]}));o.position.set(0,-(i+this.h/2)+(this.no?0:390),Kl),this.A.add(o),this.dindingM=o.material,this.masukX=inletFor(this.lalu),this.keluarX=null,this.def.bangun?.(this,W);{let t=(e,t)=>this.padat.push([`k`,e,i-64+4,t,i,2]),n=this.masukX,a=this.lalu?.el.id==="nikah"?0:W.s*(W.mob?1.3:1.2);this.no&&(n==null||!a?t(-r,e+r):(t(-r,n-a),t(n+a,e+r)))}this.keluarX??=0,this.dindingM.uniforms.pus.value.set(this.pusat?.[0]??0,this.pusat?.[1]??(i+a)/2),this.lantaiBawah(a,r),this.def.tetes!==!1&&this.masukX!=null&&this.pancur(this.masukX,this.y+4,W.s,this.def.tetes??70,0,{maks:900}),this.D.traverse(e=>e.frustumCulled=!0)}lantaiBawah(e,t){let n=this.def.slab||`#fff3dd`,r=this.lubang||(this.keluarX===!1?[]:[[this.keluarX,W.s*(W.mob?2.6:2.4)]]);r.sort((e,t)=>e[0]-t[0]),this.lubang=r;let i=-t/2,a=(t,n)=>{n-t>2&&this.padat.push([`k`,t+W.W/2,e,n+W.W/2,e+64+40,2])};for(let[e,t]of r){let n=e-W.W/2;a(i,n-t/2),i=n+t/2}if(a(i,t/2),this.def.rata)return;let o=new Ar(t,64,256);o.translate(0,-(e+64/2),-204/2);let s=mu(n,{roughness:.55}),c=fu(n,{riak:0});for(let e of[this.D,this.A])e.add(new V(o,[s,s,c,c,s,s]));for(let[t,n]of r){let r=this.def.pipa||`#ffc22e`;this.pipa(t,e-4,e+64+34,n/2+7,r,[[e+64+22,1.22,16]]);let i=new V(new ia(n/2+13,8,12,40).rotateX(Al/2),mu(r,{roughness:.25})),a=new V(new Mr(n/2+10,32).rotateX(-Al/2),new Gn({color:`#0b2a2b`}));i.position.set(t-W.W/2,-(e-4),0),a.position.set(t-W.W/2,-(e-4),0),this.D.add(a,i)}}pipa(e,t,n,r,i=`#ffc22e`,a=[]){let o=mu(i,{roughness:.25}),s=new V(new Nr(r,r,n-t,28,1,!0),o);e-=W.W/2,s.position.set(e,-(t+n)/2,0);let c=new Et;c.add(s);for(let[t,n,i]of a){let a=new V(new Nr(r*n,r*n,i,28),o);a.position.set(e,-t,0),c.add(a)}return this.D.add(c),c}dinding(e,t={}){let n=t.r??(W.mob?6:8),r=t.warna||`#fff7e8`,i=W.W/2;if(!t.maya){let a=new V(bu(yu(e.map(e=>[e[0]-i,e[1]]),n),t.z0??-60,t.z1??14,Math.min(3.2,n*.45)),mu(r,t.bahan||{}));(t.di||this.D).add(a),t.simpan&&(t.simpan.mesh=a)}if(!t.hias)for(let t=1;t<e.length;t++)this.padat.push([`r`,e[t-1][0],e[t-1][1],e[t][0],e[t][1],n]);return this.padat.length}panel(e,t,n={}){let r=new V(new ta(new di(e.map(e=>new I(e[0]-W.W/2,-e[1])))),fu(t,{riak:0,...n}));return r.position.z=n.z??ql.panel,this.A.add(r),r}gambar(e,t,n,r,i={}){let a=new Et,o=new V(new ea(1,1),new Gn({transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0}));if(o.scale.set(r,r,1),a.add(o),a.position.set(t-W.W/2,-n,i.z??-40),a.renderOrder=i.urut??1,o.renderOrder=i.urut??1,(i.depan?this.D:this.A).add(a),a.m=o,a.h=r,Cu(e).then(e=>{let t=e.image.width/e.image.height;o.material.map=e,o.material.opacity=i.op??1,o.material.needsUpdate=!0,o.scale.set(r*t,r,1),i.bawah&&(o.position.y=r/2),a.a=t}).catch(()=>{}),i.teduh){let e=new V(new ea(r*1.25,r*.26),Eu);e.rotation.x=-1.18,e.position.set(0,2,-8),a.add(e),e.renderOrder=0}return a}pancur(e,t,n,r,i=0,a={}){let o={x:e,y:t,w:n,v:r,k:i,buka:a.buka??!0,maks:a.maks??1e9,sisa:0,vx:a.vx||0,jumlah:a.jumlah??1/0,keluar:0};return this.sumber.push(o),o}buang(e,t,n,r,i){let a={x0:e,y0:t,x1:n,y1:r,f:i};return this.saring.push(a),a}isi(e,t=0,n={}){let r=1e9,i=-1e9,a=1e9,o=-1e9;for(let t of e)r=Math.min(r,t[0]),i=Math.max(i,t[0]),a=Math.min(a,t[1]),o=Math.max(o,t[1]);let s=W.s,c=0,l=0,u=(t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o[1]>n!=s[1]>n&&t<(s[0]-o[0])*(n-o[1])/(s[1]-o[1])+o[0]&&(r=!r)}return r};for(let e=o-s*.5;e>a;e-=s*.87,l++)for(let a=r+s*(.5+.5*(l&1));a<i;a+=s){if(c>=(n.maks??1e9))return c;u(a,e)&&(c+=G.tambah(a,e,n.vx||0,n.vy||0,typeof t==`function`?t(a,e):t,this.no))}return c}benda(e,t,n,r={}){let i=G.B,a=0;for(;a<63&&i[a*12+8]>.5;)a++;if(a>=63)return null;let o=a*12,s=(r.rapat??.5)*Al*n*n/(.866*W.s*W.s);G.daerah(e-n*.86,t-n*.86,e+n*.86,t+n*.86,this.no,1),i.set([e,t,r.vx||0,r.vy||0,0,r.putar||0,n,r.diam?0:1/Math.max(1,s),1,this.no,0,0],o);let c={i:a,q:o,r:n,seret:r.seret??!0,kurung:r.kurung,get x(){return i[o]},get y(){return i[o+1]},get vx(){return i[o+2]},get vy(){return i[o+3]},get a(){return i[o+4]},get basah(){return i[o+10]},set x(e){i[o]=e},set y(e){i[o+1]=e},set vx(e){i[o+2]=e},set vy(e){i[o+3]=e},set a(e){i[o+4]=e},set va(e){i[o+5]=e},set ruang(e){i[o+9]=e},buang(){i[o+8]=0,c.mati=!0},lantai:this};return this.badan.push(c),c}hitung(e,t,n,r){return G.daerah(e,t,n,r,this.no,0)}takar(e,t,n,r,i,a={}){let o={x0:e,y0:t,x1:n,y1:r,keran:i,sasaran:0,ada:0,o:a};return this.takaran.push(o),o}jaga(e){e.ada=G.daerah(e.x0,e.y0,e.x1,e.y1,this.no,0);let t=e.sasaran-e.ada;if(e.keran.buka=t>2,t<-14){let t=e.y1-(e.o.dasar??W.s*1.6);G.daerah(e.x0,t,e.x1,e.y1+30,this.no,1)}}gelas(e,t={}){let n=t.r??(W.mob?6:8),r=e.x+n,i=e.x1-n,a=e.y1-n;return this.dinding(Ul([[r,e.y+n],[r,a,t.lk??26],[i,a,t.lk??26],[i,e.y+n]]),{r:n,...t}),{x0:e.x+n*2,x1:e.x1-n*2,y0:e.y,y1:e.y1-n*2}}muat(e){return Math.max(0,(e.x1-e.x0)*(e.y1-e.y0)/(.866*W.s*W.s))}masuk(){this.hidup||(this.hidup=!0,this.bangun(),this.A.visible=this.D.visible=!0,this.t0=W.t,this.def.masuk?.(this,W))}pergi(){this.hidup&&(this.hidup=!1,this.A.visible=this.D.visible=!1,G.kosong(this.no),this.badan.forEach(e=>e.mati||e.buang()),this.badan=[],this.sumber.forEach(e=>{e.keluar=0,e.sisa=0}),this.def.pergi?.(this,W))}bongkar(){if(this.dibangun){this.pergi();releaseRoom(this);this.dibangun=!1}}};const Eu=new ma({transparent:!0,depthWrite:!1,vertexShader:hu.replace(`vec4(position.xy,0.,1.)`,`projectionMatrix*modelViewMatrix*vec4(position,1.)`),fragmentShader:`varying vec2 u;void main(){float r=length(u*2.-1.);gl_FragColor=vec4(.05,.08,.10,.34*smoothstep(1.,.1,r));}`});function Du(e){let t=e.getBoundingClientRect(),n=Math.max(4,(t.width+96)/508,(t.height+96)/248),r=Math.min(510,Math.ceil((t.width+96)/n)),i=Math.min(250,Math.ceil((t.height+96)/n)),a=document.createElement(`canvas`);a.width=r*2,a.height=i*2;let o=a.getContext(`2d`,{willReadFrequently:!0}),s=getComputedStyle(e);o.scale(2/n,2/n),o.translate(48-t.left,48-t.top),o.font=`${s.fontWeight} ${s.fontSize} ${s.fontFamily}`,o.letterSpacing=s.letterSpacing,o.textBaseline=`alphabetic`;let c=parseFloat(s.fontSize),l=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),u=document.createRange(),d;for(;d=l.nextNode();)for(let e=0;e<d.length;e++){if(/\s/.test(d.data[e]))continue;u.setStart(d,e),u.setEnd(d,e+1);let t=u.getBoundingClientRect();o.fillText(d.data[e],t.left,t.top+t.height/2+c*.36)}let f=o.getImageData(0,0,r*2,i*2).data,p=new Float32Array(r*i).fill(60),m=[];for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=0;for(let i=0;i<2;i++)for(let a=0;a<2;a++)n+=f[((e*2+i)*r*2+t*2+a)*4+3];n/=1020,n>.5&&m.push(t,e)}let h=Math.ceil(48/n);for(let e=0;e<m.length;e+=2){let t=m[e],a=m[e+1];for(let e=-h;e<=h;e++)for(let o=-h;o<=h;o++){let s=t+o,c=a+e;if(s<0||c<0||s>=r||c>=i)continue;let l=Math.hypot(o,e)*n-3;l<p[c*r+s]&&(p[c*r+s]=l)}}return{x:t.left-48+n/2,y:t.top+scrollY-48+n/2,w:r,h:i,c:n,D:p}}let Ou=0,ku=0,Au=0,ju=0;function Mu(){let e=scrollY,t=Math.round(e-W.lebih);t!==W.ct&&(W.ct=t,Zl.style.transform=`translate3d(0,${t}px,0)`)}function Nu(e){let t=W.W,n=-W.mx,r=W.y0,i=W.y1-r;W.sel=Math.max(W.mob?5:6,Math.sqrt((t+W.mx*2+20)*(i+20)/6e5)),G.jendela(n,r,t+W.mx*2,i,W.sel);let a=r-60,o=r+i+60,s=0;for(let e of du.jud.value)e.set(0,0,-1e4,-1e4);for(let e of W.lantai)if(e.hidup){for(let t of e.padat)if(t[0]===`r`){if(Math.max(t[2],t[4])<a||Math.min(t[2],t[4])>o)continue;G.ruas(t[1],t[2],t[3],t[4],t[5])}else if(t[0]===`k`){if(t[4]<a||t[2]>o)continue;G.kotak(t[1],t[2],t[3],t[4],t[5])}else if(t[0]===`h`){let e=t[1];if(!e||e.y>o||e.y+e.h*e.c<a)continue;s<4&&du.jud.value[s++].set(e.x-W.W/2,e.y,e.x+e.w*e.c-W.W/2,e.y+e.h*e.c),G.T.set(e.D),G.tempel(e.x,e.y,e.w,e.h,e.c)}e.def.padat?.(e,G)}e&&(G.ruas(-10,r,-10,o,12),G.ruas(t+10,r,t+10,o,12))}function Pu(e){let t=W.tetikus,n=G.B,r=t.ada&&!t.pegang?t.jari?30:22:0;if(t.y=t.cy+scrollY,n[762]<1)n[756]=t.x,n[757]=t.y,n[762]=r?1.5:0;else{let i=t.x-n[756],a=t.y-n[757],o=Math.hypot(i,a),s=Math.min(1,1300*e/(o||1));o>500?n[762]=0:(n[756]+=i*s,n[757]+=a*s,n[762]+=Ml(r-n[762],-200*e,90*e))}n[763]=0,n[765]=99,n[764]=+(n[762]>1)}function Fu(e){for(let t of e.badan){if(t.mati)continue;let n=t.r,r=t.kurung;if(r?.length===3){let e=t.x-r[0],i=t.y-r[1],a=Math.hypot(e,i),o=r[2]-n;if(a>o){let n=e/a,s=i/a,c=t.vx*n+t.vy*s;t.x=r[0]+n*o,t.y=r[1]+s*o,c>0&&(t.vx-=n*c,t.vy-=s*c)}continue}let[i,a,o,s]=r||[0,e.y,W.W,e.y1];t.x<i+n?(t.x=i+n,t.vx<0&&(t.vx*=-.2)):t.x>o-n&&(t.x=o-n,t.vx>0&&(t.vx*=-.2)),t.y<a+n?(t.y=a+n,t.vy<0&&(t.vy=0)):t.y>s-n&&(t.y=s-n,t.vy>0&&(t.vy=0))}}function Iu(e){W.t+=e,W.dt=e,W.tiap?.();let t=W.s,n=scrollY,r=(n-ku)/Math.max(e,.001);ku=n;let i=Ml((r-Au)/Math.max(e,.001),-9e3,9e3);Au=r,ju=Nl(ju,i,.14);{let e=W.ct,t=W.ct+W.ch,n=W.H*.14;for(let r of W.lantai)r.hidup?r.y<t+n&&r.y+r.h>e-n||r.pergi():r.y<t&&r.y+r.h>e&&r.masuk()}W.y0=W.ct-170,W.y1=W.ct+W.ch+170;for(let e of W.lantai)e.hidup&&(W.y0=Math.min(W.y0,e.y-60),W.y1=Math.max(W.y1,e.y+e.h+90));for(let e of W.lantai)if(e.hidup){e.def.tiap?.(e,W);for(let t of e.takaran)e.jaga(t)}let a=W.mob?1350:1700,o=Math.min(4,Math.floor((Ou+=e)*120+.01)),s=1/120,c=a+Ml(ju*.03,-175,175);Ou=Math.min(.03,Math.max(0,Ou-o*s)),Pu(e);for(let e=0;e<o;e++){for(let e of W.lantai)if(e.hidup){for(let n of e.sumber)if(!(!n.buka||n.keluar>=n.jumlah||!isFinite(n.x)))for(n.sisa+=n.v*s/t;n.sisa>=1;){if(--n.sisa,e.jml>n.maks)continue;let r=Math.max(1,Math.round(n.w/t));for(let i=0;i<r&&(G.tambah(n.x+(i-(r-1)/2)*t,n.y-n.sisa*t,n.vx+(Il(W.t*99+i+n.x)-.5)*30,n.v,typeof n.k==`function`?n.k(i):n.k,e.no),!(++n.keluar>=n.jumlah));i++);}}Nu(1),G.langkah(s,Ml(W.gx,-.55,.55)*a,c,W.mob||W.hemat?2:3,.035)}for(let e of W.lantai)e.hidup&&Fu(e);for(let e of W.lantai)if(e.hidup){e.jml=0;for(let t of e.saring){let n=G.daerah(t.x0,t.y0,t.x1,t.y1,e.no,1);n&&t.f&&t.f(n,G.K)}e.jml=G.daerah(-1e6,-1e6,1e6,1e6,e.no,0),e.def.sesudah?.(e,W)}G.daerah(-400,W.y0-40,W.W+400,W.y1+40,-1,2)}new I;function Lu(){let e=W.W,t=W.ch,n=W.ct;Nu();let r=G.medan8(),i=G.lebar(),a=G.tinggi();(!au||au.image.width!==i||au.image.height!==a)&&(au?.dispose(),au=new dr(new Uint8Array(uu.buffer,r,i*a),i,a,x,u),au.magFilter=au.minFilter=c,au.unpackAlignment=1,du.sdf.value=au),au.needsUpdate=!0,du.jw.value.set(-W.mx-e/2,W.y0,i*W.sel,a*W.sel),du.kv.value.set(0,n,e,t),du.wk.value=W.t;let o=cu.geometry,s=G.jumlah();o.setDrawRange(0,s);for(let e of[`p`,`k`,`v`]){let t=o.attributes[e];t.clearUpdateRanges(),t.addUpdateRange(0,s*t.itemSize),t.needsUpdate=!0}Xl.setClearColor(0,0),Xl.setRenderTarget(nu),Xl.clear();for(let e of W.hemat?[0,.018]:[0,.011,.022,.033])cu.material.uniforms.ek.value=e,cu.material.uniformsNeedUpdate=!0,Xl.render(cu,su);ou.material=W.mBlur;let l=W.mBlur.uniforms;l.a.value=nu.texture,l.d.value.set(1.6/ru.width,0),Xl.setRenderTarget(iu),Xl.render(ou,su),l.a.value=iu.texture,l.d.value.set(0,1.6/ru.height),Xl.setRenderTarget(ru),Xl.render(ou,su),l.a.value=ru.texture,l.d.value.set(2.4/ru.width,0),Xl.setRenderTarget(iu),Xl.render(ou,su),l.a.value=iu.texture,l.d.value.set(0,2.4/ru.height),Xl.setRenderTarget(ru),Xl.render(ou,su),du.kab.value=ru.texture,du.kv.value.set(-e/2,n,e,t),Ql.position.set(0,-(n+t/2),Gl),Xl.setRenderTarget(tu),Xl.setClearColor(`#fff3dd`,1),Xl.clear(),Xl.render($l,Ql),du.kv.value.set(0,n,e,t),l=W.mAir.uniforms,l.a.value=tu.texture,l.f.value=nu.texture,l.b.value=ru.texture,l.px.value.set(1/nu.width,1/nu.height),l.uk.value.set(e,t),ou.material=W.mAir,Xl.setRenderTarget(null),Xl.clear(),Xl.render(ou,su),du.kv.value.set(-e/2,n,e,t),Xl.clearDepth(),Xl.render(eu,Ql)}const Ru=e=>{e.A.visible=e.D.visible=!0,Xl.compileAsync(e.A,Ql,$l).catch(()=>{}),Xl.compileAsync(e.D,Ql,eu).catch(()=>{}),e.A.visible=e.D.visible=e.hidup};function zu(){W.lantai.forEach(e=>e.bongkar()),G.kosong(-1),W.lantai.forEach((e,t)=>{e.ukur(),e.lalu=W.lantai[t-1]}),W.nRebah=(W.nRebah||0)+1,document.body.style.background=`linear-gradient(${W.lantai.map(e=>`${e.def.warna} ${e.y}px ${e.y1}px,${e.def.slab||`#fff3dd`} ${e.y1}px ${e.y+e.h}px`).join()})`}const Bu=`pantur tetes-demi-tetes gajian-lewat-mana catat-pengeluaran tanggal-tagihan masukin-dulu-ke-wishlist rumah-dan-kpr uang-aman-dipakai tujuan-dan-mimpi buku-harga-dan-hemat-belanja bersama-keluarga bareng-bareng-kita-atur tetes-dan-tunas pelan-pelan-jadi-teratur offline-dan-privasi penutup`.split(` `);let Vu,Hu,Uu=!1,Wu=0,Gu,Ku=0;const qu=(e,t,n,r=.2,i=0,a=`sine`)=>{let o=Vu.currentTime+i,s=Vu.createOscillator(),c=Vu.createGain();s.type=a,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(t,o+n*.8),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(r,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+n),s.connect(c).connect(Hu),s.start(o),s.stop(o+n+.02)},Ju=(e,t,n,r=0)=>{let i=Vu.currentTime+r,a=Vu.createBuffer(1,Vu.sampleRate*e,Vu.sampleRate),o=a.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=(Math.random()*2-1)*(1-e/o.length);let s=Vu.createBufferSource(),c=Vu.createBiquadFilter(),l=Vu.createGain();s.buffer=a,c.type=`bandpass`,c.frequency.value=t,l.gain.value=n,s.connect(c).connect(l).connect(Hu),s.start(i)},Yu={tetes(){let e=420+Math.random()*260;qu(e,e*2.1,.13,.2)},sumbat(){qu(300,110,.12,.3),Ju(.05,900,.2)},buka(){qu(160,620,.16,.26),qu(500,980,.12,.12,.09)},kocok(){for(let e=0;e<11;e++)qu(240+Math.random()*320,170,.07,.16,e*.19,`triangle`)},menang(){[523,659,784,1047].forEach((e,t)=>qu(e,e*1.004,.34,.17,t*.085,`triangle`))},kasir(){for(let e=0;e<5;e++)Ju(.03,2600,.34,e*.045);qu(1320,1330,.3,.09,.26,`triangle`)},kartu(){Ju(.13,1500,.3)},baju(){qu(340,720,.1,.2),Ju(.08,2100,.12,.03)}},Xu=e=>{if(!Uu||!Vu||Vu.state!==`running`)return;let t=performance.now();t-Ku<45||(Ku=t,Yu[e]?.())},Zu=()=>{Gu.src=`media/musik/${Bu[Wu%Bu.length]}.m4a`,Gu.volume=.16,Gu.play().catch(()=>{})};function Qu(e,t){Uu=e;let n=U(`.suara`);if(n.setAttribute(`aria-pressed`,e),n.setAttribute(`aria-label`,e?`Matikan musik`:`Nyalakan musik`),t)try{localStorage.suara=+!!e}catch{}e?(Vu?Gu.play().catch(()=>{}):(Vu=new(window.AudioContext||window.webkitAudioContext),Hu=Vu.createGain(),Hu.gain.value=.5,Hu.connect(Vu.destination),Gu=new Audio,Gu.preload=`none`,Gu.onended=()=>{Wu++,Zu()},Zu()),Vu.resume()):Gu&&Gu.pause()}function $u(){bindAudio()}
function ed(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Nn;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=td(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=td(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function td(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?p:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new gn(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);const nd=(e,t,n=0)=>new L(e,t,n);function rd(e=`#79bfe9`,t={}){let n=new Et,r=new Et;n.add(r),n.badan=r;let i=new Wr([[0,-.93],[.42,-.89],[.8,-.66],[1,-.26],[.99,.1],[.82,.44],[.55,.72],[.31,.95],[.13,1.19],[0,1.42]].map(e=>nd(...e)),!1,`centripetal`).getPoints(48).map(e=>new I(Math.max(0,e.x),e.y));i[0].x=i.at(-1).x=0;let a=new $i(i,40),o=new Nt(t.atas||`#c4e8f7`),s=new Nt(e),c=new Nt(t.bawah||`#2f86d6`),l=[],u=a.attributes.position,d=new Nt;for(let e=0;e<u.count;e++){let t=u.getY(e);d.copy(c).lerp(s,Pl(-1,-.25,t)).lerp(o,Pl(-.1,1.1,t)),l.push(d.r,d.g,d.b)}a.setAttribute(`color`,new yn(l,3)),r.add(new V(a,new ga({vertexColors:!0,roughness:.3,envMapIntensity:.7})));let f=mu(`#18222b`,{roughness:.25}),p=mu(`#f2a9a7`),m=mu(t.kaki||`#6fb4e6`),h=new Gn({color:`#fff`}),g=(e,t)=>{let n=0,r=t;for(let e of i)Math.abs(e.y-r)<.09&&(n=Math.max(n,e.x));return Math.sqrt(Math.max(0,n*n-e*e))},_=(e,t,n,r,i)=>{let a=[];for(let o=0;o<=8;o++){let s=o/8*2-1,c=e+s*n,l=t+i*r*(1-s*s);a.push(nd(c,l,g(c,l)+.015))}return new V(ed([new aa(new Wr(a),16,.034,7),...[0,8].map(e=>new ra(.034,7,7).translate(a[e].x,a[e].y,a[e].z))]),f)},v=_(-.36,.02,.15,.12,1),y=_(.36,.02,.15,.12,1),b=_(0,-.17,.11,.08,-1);r.add(v,y,b);let x=[-1,1].map(e=>{let t=new V(new ra(.115,18,14),f);t.position.set(e*.36,.07,g(e*.36,.07)),t.scale.set(.86,1.15,.45);let n=new V(new ra(.036,8,8),h);return n.position.set(.03,.045,.095),t.add(n),r.add(t),t});n.lihat=e=>{x.forEach(t=>t.visible=e),v.visible=y.visible=!e},n.lihat(!0);for(let e of[-1,1]){let t=new V(new ra(.1,14,10),p);t.scale.set(1,1.05,.35),t.position.set(e*.62,-.13,g(e*.62,-.13)-.01),t.rotation.y=e*.68,r.add(t)}return n.tangan=[-1,1].map(e=>{let t=new Et;t.position.set(e*.9,-.18,0);let n=new V(new ra(.17,16,12),m);return n.scale.set(1,1.45,.85),n.position.set(e*.08,-.17,0),t.add(n),t.rotation.z=e*.28,r.add(t),t}),n.kaki=[-1,1].map(e=>{let t=new V(new ra(.2,16,12),m);return t.scale.set(1.1,.6,1.2),t.position.set(e*.33,-1,.1),n.add(t),t}),n.hidup=(e,t,i,a,o)=>{let s=e%3.7<.13;x.forEach(e=>e.scale.y=s?.12:1.15);let c=i.ada?Math.max(-1,Math.min(1,(i.x-a)/300)):Math.sin(e*.7)*.4,l=i.ada?Math.max(-1,Math.min(1,(i.y-o)/300)):0;r.rotation.y=c*.55,r.rotation.x=l*.3;let u=+!!t;n.tangan[0].rotation.z=-.28-u*(.9+.5*Math.sin(e*7)),n.tangan[1].rotation.z=.28+u*(.9+.5*Math.sin(e*7+1)),n.kaki[0].position.y=-1+.08*Math.sin(e*6)*u,n.kaki[1].position.y=-1-.08*Math.sin(e*6)*u},n}var id=n({GAJI:()=>ad,buka:()=>od,kenal:()=>cd});const ad=5e6,od={warna:`#ffc52e`,riak:.1,slab:`#ff7a4f`,pipa:`#fff3dd`,bangun(e){let t=W.W,n=e.kotak(`.bak`),r=n.y1,i=W.s,a=W.mob?7:10,o=Hl(`.bocor button`,e.el);e.pusat=[0,n.y+n.h*.45],e.lb=o.map((t,n)=>({e:t,x:e.kotak(t).cx,w:i*(W.mob?1.55:1.7),nama:U(`span`,t).textContent,b:U(`b`,t),n:0,tutup:0,mau:!1,laju:[1,.8,.62,1.15,.7][n]}));let s=t+40,c=W.mob?12:20,l=-40;e.lb.forEach((n,i)=>{let o=n.x-n.w/2-a,u=n.x+n.w/2+a;e.dinding([[l,r-c],[o,r],[o,r+26]],{r:a,warna:`#ff5a45`}),l=i<4?(u+e.lb[i+1].x-e.lb[i+1].w/2-a)/2:s,e.dinding([[u,r+26],[u,r],[l,r-c]],{r:a,warna:`#ff5a45`});let d=new Et,f=new V(new ra(n.w*.72,24,18),mu(`#073b38`)),p=new V(new Nr(n.w*.2,n.w*.2,n.w*.7,14),mu(`#fff3dd`));p.position.y=n.w*.85,d.add(f,p),d.position.set(n.x-t/2,-(r+4),4),d.visible=!1,e.D.add(d),n.g=d,n.k=(()=>{let t=e.kotak(U(`img`,n.e)),i=t.y+Math.max(12,t.h*.2);return e.buang(n.x-n.w*3,i,n.x+n.w*3,r+500,e=>{n.n+=e,n.u=W.t})})(),sd(n,e)});let u=(W.mob,t*.5),d=i*(W.mob?5:8);e.px=u,e.pipa(u,e.y-60,e.y+(W.mob?20:26),d/2+12,`#fff3dd`,[[e.y+(W.mob?16:20),1.16,18]]),e.keran=e.pancur(u,e.y+14,d,W.mob?620:760,0,{buka:!1}),e.y1b=r,e.x01=[0,t],e.keluarX=(e.lb[2].x+e.lb[3].x)/2,e.nPenuh=Math.round((W.mob?.42:.4)*n.h*t/(.866*i*i))},masuk(e){e.hari=1,e.fase=`isi`,e.keran.keluar=0,e.keran.jumlah=e.nPenuh,e.lb.forEach(e=>{e.n=0}),e.tf=W.t,e.kotak(`.bak`);let t=Math.round(e.nPenuh*.62),n=t*.866*W.s*W.s/W.W;e.isi([[8,e.y1b-24-n],[W.W-8,e.y1b-24-n],[W.W-8,e.y1b-24],[8,e.y1b-24]],0,{maks:t}),e.keran.jumlah=e.nPenuh-t,e.keran.buka=!0},padat(e){for(let t of e.lb)t.tutup>.5?G.ruas(t.x,e.y1b+2,t.x+.1,e.y1b+2,t.w*.72):Math.floor(W.t*t.laju*5.2%1*10)>5&&G.ruas(t.x-t.w,e.y1b+22,t.x+t.w,e.y1b+22,4)},tiap(e){let t=W.dt,n=W.t-e.tf;for(let n of e.lb)n.tutup=Rl(n.tutup,+!!n.mau,16,t),n.g.visible=n.tutup>.02,n.g.position.y=-(e.y1b+4)+(1-n.tutup)*90,n.g.scale.setScalar(.6+.4*n.tutup);let r=Ml(e.jml/e.nPenuh);if(e.fase===`isi`?e.keran.keluar>=e.keran.jumlah&&(e.fase=`bulan`,e.tf=W.t,e.hari=1):e.fase===`bulan`?(e.hari=Math.min(30,1+n*1.05),r<.012&&n>3?(e.fase=`habis`,e.tf=W.t):e.hari>=30&&(e.fase=`sisa`,e.tf=W.t)):n>3&&(e.fase=`isi`,e.tf=W.t,e.lb.forEach(e=>e.n=0),e.keran.keluar=0,e.keran.jumlah=Math.max(0,e.nPenuh-e.jml)),(W.t*12|0)!==e.tk){e.tk=W.t*12|0;updateSalary(e)}}},sd=(e,t)=>{e.mau=e.e.getAttribute("aria-pressed")==="true",e.e.setAttribute("aria-pressed",e.mau),e.e.onclick=()=>{e.mau=!e.mau,e.e.setAttribute(`aria-pressed`,e.mau),Xu(e.mau?`sumbat`:`buka`)}},cd={tetes:!1,warna:`#0f9d8c`,slab:`#fff3dd`,bangun(e){let t=W.W,n=e.kotak(`.hp`),r=e.kotak(`.kolam`),i=e.masukX;e.pusat=[n.cx-t/2,n.cy],e.padat.push([`k`,n.x,n.y,n.x1,n.y1,40]),e.b=e.gelas(r,{warna:`#ffc52e`,lk:40}),e.pc=e.pancur(i,e.y+4,W.s*3,420),e.tk=e.takar(r.x,e.y,r.x1,r.y1,e.pc,{}),e.tk.sasaran=e.muat(e.b)*.72,e.buang(-300,e.y1+24,t+300,e.y1+400),e.keluarX=W.mob?t*.5:r.x1+(n.x-r.x1)*.5},masuk(e){let t=e.b;e.isi([[t.x0,t.y0+(t.y1-t.y0)*.5],[t.x1,t.y0+(t.y1-t.y0)*.5],[t.x1,t.y1],[t.x0,t.y1]],0);let n=W.mob?36:56;e.tt=e.benda(t.x0+(t.x1-t.x0)*.22,t.y0+(t.y1-t.y0)*.5-n*.5,n,{rapat:.42,kurung:[t.x0,t.y0-n*2.2,t.x1,t.y1]}),e.T??=rd(),e.D.add(e.T),e.T.scale.setScalar(n)},pergi(e){e.tt=null},tiap(e){let t=e.tt;if(!t)return;e.T.position.set(t.x-W.W/2,-t.y,8),e.T.rotation.z=Ml(-t.vx/900,-.4,.4),e.T.hidup(W.t,t.basah>3,W.tetikus,t.x,t.y);let n=U(`.kata`,e.el),r=e.b;n.style.transform=`translate(${Ml(t.x-r.x0+t.r*.9,0,Math.max(0,r.x1-r.x0-240))}px,${t.y-r.y0-t.r*1.1-U(`.kata`,e.el).offsetHeight}px)`}};var ld;function K(e,t,n){function r(n,r){if(n._zod||Object.defineProperty(n,"_zod",{value:{def:r,constr:o,traits:new Set},enumerable:!1}),n._zod.traits.has(e))return;n._zod.traits.add(e),t(n,r);let i=o.prototype,a=Object.keys(i);for(let e=0;e<a.length;e++){let t=a[e];t in n||(n[t]=i[t].bind(n))}}let i=n?.Parent??Object;class a extends i{}Object.defineProperty(a,"name",{value:e});function o(e){var t;let i=n?.Parent?new a:this;r(i,e),(t=i._zod).deferred??(t.deferred=[]);for(let e of i._zod.deferred)e();return i}return Object.defineProperty(o,"init",{value:r}),Object.defineProperty(o,Symbol.hasInstance,{value:t=>n?.Parent&&t instanceof n.Parent?!0:t?._zod?.traits?.has(e)}),Object.defineProperty(o,"name",{value:e}),o}var ud=class extends Error{constructor(){super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`)}},dd=class extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name=`ZodEncodeError`}};(ld=globalThis).__zod_globalConfig??(ld.__zod_globalConfig={});const fd=globalThis.__zod_globalConfig;function pd(e){return e&&Object.assign(fd,e),fd}function md(e){let t=Object.values(e).filter(e=>typeof e==`number`);return Object.entries(e).filter(([e,n])=>t.indexOf(+e)===-1).map(([e,t])=>t)}function hd(e,t){return typeof t==`bigint`?t.toString():t}function gd(e){return{get value(){{let t=e();return Object.defineProperty(this,"value",{value:t}),t}throw Error(`cached value already set`)}}}function _d(e){return e==null}function vd(e){let t=+!!e.startsWith(`^`),n=e.endsWith(`$`)?e.length-1:e.length;return e.slice(t,n)}function yd(e,t){let n=e/t,r=Math.round(n),i=2**-52*Math.max(Math.abs(n),1);return Math.abs(n-r)<i?0:n-r}const bd=Symbol(`evaluating`);function xd(e,t,n){let r;Object.defineProperty(e,t,{get(){if(r!==bd)return r===void 0&&(r=bd,r=n()),r},set(n){Object.defineProperty(e,t,{value:n})},configurable:!0})}function Sd(e,t,n){Object.defineProperty(e,t,{value:n,writable:!0,enumerable:!0,configurable:!0})}function Cd(...e){let t={};for(let n of e){let e=Object.getOwnPropertyDescriptors(n);Object.assign(t,e)}return Object.defineProperties({},t)}function wd(e){return JSON.stringify(e)}function Td(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,``).replace(/[\s_-]+/g,`-`).replace(/^-+|-+$/g,``)}const Ed=`captureStackTrace`in Error?Error.captureStackTrace:(...e)=>{};function Dd(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}const Od=gd(()=>{if(fd.jitless||typeof navigator<`u`&&navigator?.userAgent?.includes(`Cloudflare`))return!1;try{return Function(``),!0}catch{return!1}});function kd(e){if(Dd(e)===!1)return!1;let t=e.constructor;if(t===void 0||typeof t!=`function`)return!0;let n=t.prototype;return!(Dd(n)===!1||Object.prototype.hasOwnProperty.call(n,`isPrototypeOf`)===!1)}function Ad(e){return kd(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}const jd=new Set([`string`,`number`,`symbol`]);function Md(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function Nd(e,t,n){let r=new e._zod.constr(t??e._zod.def);return(!t||n?.parent)&&(r._zod.parent=e),r}function q(e){let t=e;if(!t)return{};if(typeof t==`string`)return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw Error("Cannot specify both `message` and `error` params");t.error=t.message}return delete t.message,typeof t.error==`string`?{...t,error:()=>t.error}:t}function Pd(e){return Object.keys(e).filter(t=>e[t]._zod.optin===`optional`&&e[t]._zod.optout===`optional`)}const Fd={safeint:[-(2**53-1),2**53-1],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]};function Id(e,t){let n=e._zod.def,r=n.checks;if(r&&r.length>0)throw Error(`.pick() cannot be used on object schemas containing refinements`);return Nd(e,Cd(e._zod.def,{get shape(){let e={};for(let r in t){if(!(r in n.shape))throw Error(`Unrecognized key: "${r}"`);t[r]&&(e[r]=n.shape[r])}return Sd(this,`shape`,e),e},checks:[]}))}function Ld(e,t){let n=e._zod.def,r=n.checks;if(r&&r.length>0)throw Error(`.omit() cannot be used on object schemas containing refinements`);return Nd(e,Cd(e._zod.def,{get shape(){let r={...e._zod.def.shape};for(let e in t){if(!(e in n.shape))throw Error(`Unrecognized key: "${e}"`);t[e]&&delete r[e]}return Sd(this,`shape`,r),r},checks:[]}))}function Rd(e,t){if(!kd(t))throw Error(`Invalid input to extend: expected a plain object`);let n=e._zod.def.checks;if(n&&n.length>0){let n=e._zod.def.shape;for(let e in t)if(Object.getOwnPropertyDescriptor(n,e)!==void 0)throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Nd(e,Cd(e._zod.def,{get shape(){let n={...e._zod.def.shape,...t};return Sd(this,`shape`,n),n}}))}function zd(e,t){if(!kd(t))throw Error(`Invalid input to safeExtend: expected a plain object`);return Nd(e,Cd(e._zod.def,{get shape(){let n={...e._zod.def.shape,...t};return Sd(this,`shape`,n),n}}))}function Bd(e,t){if(e._zod.def.checks?.length)throw Error(`.merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.`);return Nd(e,Cd(e._zod.def,{get shape(){let n={...e._zod.def.shape,...t._zod.def.shape};return Sd(this,`shape`,n),n},get catchall(){return t._zod.def.catchall},checks:t._zod.def.checks??[]}))}function Vd(e,t,n){let r=t._zod.def.checks;if(r&&r.length>0)throw Error(`.partial() cannot be used on object schemas containing refinements`);return Nd(t,Cd(t._zod.def,{get shape(){let r=t._zod.def.shape,i={...r};if(n)for(let t in n){if(!(t in r))throw Error(`Unrecognized key: "${t}"`);n[t]&&(i[t]=e?new e({type:`optional`,innerType:r[t]}):r[t])}else for(let t in r)i[t]=e?new e({type:`optional`,innerType:r[t]}):r[t];return Sd(this,`shape`,i),i},checks:[]}))}function Hd(e,t,n){return Nd(t,Cd(t._zod.def,{get shape(){let r=t._zod.def.shape,i={...r};if(n)for(let t in n){if(!(t in i))throw Error(`Unrecognized key: "${t}"`);n[t]&&(i[t]=new e({type:`nonoptional`,innerType:r[t]}))}else for(let t in r)i[t]=new e({type:`nonoptional`,innerType:r[t]});return Sd(this,`shape`,i),i}}))}function Ud(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue!==!0)return!0;return!1}function Wd(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue===!1)return!0;return!1}function Gd(e,t){return t.map(t=>{var n;return(n=t).path??(n.path=[]),t.path.unshift(e),t})}function Kd(e){return typeof e==`string`?e:e?.message}function qd(e,t,n){let r=e.message?e.message:Kd(e.inst?._zod.def?.error?.(e))??Kd(t?.error?.(e))??Kd(n.customError?.(e))??Kd(n.localeError?.(e))??`Invalid input`,{inst:i,continue:a,input:o,...s}=e;return s.path??=[],s.message=r,t?.reportInput&&(s.input=o),s}function Jd(e){return Array.isArray(e)?`array`:typeof e==`string`?`string`:`unknown`}function Yd(...e){let[t,n,r]=e;return typeof t==`string`?{message:t,code:`custom`,input:n,inst:r}:{...t}}const Xd=(e,t)=>{e.name=`$ZodError`,Object.defineProperty(e,"_zod",{value:e._zod,enumerable:!1}),Object.defineProperty(e,"issues",{value:t,enumerable:!1}),e.message=JSON.stringify(t,hd,2),Object.defineProperty(e,"toString",{value:()=>e.message,enumerable:!1})},Zd=K(`$ZodError`,Xd),Qd=K(`$ZodError`,Xd,{Parent:Error});function $d(e,t=e=>e.message){let n={},r=[];for(let i of e.issues)i.path.length>0?(n[i.path[0]]=n[i.path[0]]||[],n[i.path[0]].push(t(i))):r.push(t(i));return{formErrors:r,fieldErrors:n}}function ef(e,t=e=>e.message){let n={_errors:[]},r=(e,i=[])=>{for(let a of e.issues)if(a.code===`invalid_union`&&a.errors.length)a.errors.map(e=>r({issues:e},[...i,...a.path]));else if(a.code===`invalid_key`)r({issues:a.issues},[...i,...a.path]);else if(a.code===`invalid_element`)r({issues:a.issues},[...i,...a.path]);else{let e=[...i,...a.path];if(e.length===0)n._errors.push(t(a));else{let r=n,i=0;for(;i<e.length;){let n=e[i];i===e.length-1?(r[n]=r[n]||{_errors:[]},r[n]._errors.push(t(a))):r[n]=r[n]||{_errors:[]},r=r[n],i++}}}};return r(e),n}const tf=e=>(t,n,r,i)=>{let a=r?{...r,async:!1}:{async:!1},o=t._zod.run({value:n,issues:[]},a);if(o instanceof Promise)throw new ud;if(o.issues.length){let t=new((i?.Err)??e)(o.issues.map(e=>qd(e,a,pd())));throw Ed(t,i?.callee),t}return o.value},nf=e=>async(t,n,r,i)=>{let a=r?{...r,async:!0}:{async:!0},o=t._zod.run({value:n,issues:[]},a);if(o instanceof Promise&&(o=await o),o.issues.length){let t=new((i?.Err)??e)(o.issues.map(e=>qd(e,a,pd())));throw Ed(t,i?.callee),t}return o.value},rf=e=>(t,n,r)=>{let i=r?{...r,async:!1}:{async:!1},a=t._zod.run({value:n,issues:[]},i);if(a instanceof Promise)throw new ud;return a.issues.length?{success:!1,error:new(e??Zd)(a.issues.map(e=>qd(e,i,pd())))}:{success:!0,data:a.value}},af=rf(Qd),of=e=>async(t,n,r)=>{let i=r?{...r,async:!0}:{async:!0},a=t._zod.run({value:n,issues:[]},i);return a instanceof Promise&&(a=await a),a.issues.length?{success:!1,error:new e(a.issues.map(e=>qd(e,i,pd())))}:{success:!0,data:a.value}},sf=of(Qd),cf=e=>(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return tf(e)(t,n,i)},lf=e=>(t,n,r)=>tf(e)(t,n,r),uf=e=>async(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return nf(e)(t,n,i)},df=e=>async(t,n,r)=>nf(e)(t,n,r),ff=e=>(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return rf(e)(t,n,i)},pf=e=>(t,n,r)=>rf(e)(t,n,r),mf=e=>async(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return of(e)(t,n,i)},hf=e=>async(t,n,r)=>of(e)(t,n,r),gf=/^[cC][0-9a-z]{6,}$/,_f=/^[0-9a-z]+$/,vf=/^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/,yf=/^[0-9a-vA-V]{20}$/,bf=/^[A-Za-z0-9]{27}$/,xf=/^[a-zA-Z0-9_-]{21}$/,Sf=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,Cf=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,wf=e=>e?RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,Tf=/^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;function Ef(){return RegExp(`^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`,`u`)}const Df=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Of=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,kf=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,Af=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,jf=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Mf=/^[A-Za-z0-9_-]*$/,Nf=/^https?$/,Pf=/^\+[1-9]\d{6,14}$/,Ff=`(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`,If=RegExp(`^${Ff}$`);function Lf(e){let t=`(?:[01]\\d|2[0-3]):[0-5]\\d`;return typeof e.precision==`number`?e.precision===-1?`${t}`:e.precision===0?`${t}:[0-5]\\d`:`${t}:[0-5]\\d\\.\\d{${e.precision}}`:`${t}(?::[0-5]\\d(?:\\.\\d+)?)?`}function Rf(e){return RegExp(`^${Lf(e)}$`)}function zf(e){let t=Lf({precision:e.precision}),n=[`Z`];e.local&&n.push(``),e.offset&&n.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);let r=`${t}(?:${n.join(`|`)})`;return RegExp(`^${Ff}T(?:${r})$`)}const Bf=e=>{let t=e?`[\\s\\S]{${e?.minimum??0},${e?.maximum??``}}`:`[\\s\\S]*`;return RegExp(`^${t}$`)},Vf=/^-?\d+$/,Hf=/^-?\d+(?:\.\d+)?$/,Uf=/^(?:true|false)$/i,Wf=/^[^A-Z]*$/,Gf=/^[^a-z]*$/,Kf=K(`$ZodCheck`,(e,t)=>{var n;e._zod??={},e._zod.def=t,(n=e._zod).onattach??(n.onattach=[])}),qf={number:`number`,bigint:`bigint`,object:`date`},Jf=K(`$ZodCheckLessThan`,(e,t)=>{Kf.init(e,t);let n=qf[typeof t.value];e._zod.onattach.push(e=>{let n=e._zod.bag,r=(t.inclusive?n.maximum:n.exclusiveMaximum)??1/0;t.value<r&&(t.inclusive?n.maximum=t.value:n.exclusiveMaximum=t.value)}),e._zod.check=r=>{(t.inclusive?r.value<=t.value:r.value<t.value)||r.issues.push({origin:n,code:`too_big`,maximum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),Yf=K(`$ZodCheckGreaterThan`,(e,t)=>{Kf.init(e,t);let n=qf[typeof t.value];e._zod.onattach.push(e=>{let n=e._zod.bag,r=(t.inclusive?n.minimum:n.exclusiveMinimum)??-1/0;t.value>r&&(t.inclusive?n.minimum=t.value:n.exclusiveMinimum=t.value)}),e._zod.check=r=>{(t.inclusive?r.value>=t.value:r.value>t.value)||r.issues.push({origin:n,code:`too_small`,minimum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),Xf=K(`$ZodCheckMultipleOf`,(e,t)=>{Kf.init(e,t),e._zod.onattach.push(e=>{var n;(n=e._zod.bag).multipleOf??(n.multipleOf=t.value)}),e._zod.check=n=>{if(typeof n.value!=typeof t.value)throw Error(`Cannot mix number and bigint in multiple_of check.`);(typeof n.value==`bigint`?n.value%t.value===BigInt(0):yd(n.value,t.value)===0)||n.issues.push({origin:typeof n.value,code:`not_multiple_of`,divisor:t.value,input:n.value,inst:e,continue:!t.abort})}}),Zf=K(`$ZodCheckNumberFormat`,(e,t)=>{Kf.init(e,t),t.format=t.format||`float64`;let n=t.format?.includes(`int`),r=n?`int`:`number`,[i,a]=Fd[t.format];e._zod.onattach.push(e=>{let r=e._zod.bag;r.format=t.format,r.minimum=i,r.maximum=a,n&&(r.pattern=Vf)}),e._zod.check=o=>{let s=o.value;if(n){if(!Number.isInteger(s)){o.issues.push({expected:r,format:t.format,code:`invalid_type`,continue:!1,input:s,inst:e});return}if(!Number.isSafeInteger(s)){s>0?o.issues.push({input:s,code:`too_big`,maximum:2**53-1,note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort}):o.issues.push({input:s,code:`too_small`,minimum:-(2**53-1),note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort});return}}s<i&&o.issues.push({origin:`number`,input:s,code:`too_small`,minimum:i,inclusive:!0,inst:e,continue:!t.abort}),s>a&&o.issues.push({origin:`number`,input:s,code:`too_big`,maximum:a,inclusive:!0,inst:e,continue:!t.abort})}}),Qf=K(`$ZodCheckMaxLength`,(e,t)=>{var n;Kf.init(e,t),(n=e._zod.def).when??(n.when=e=>{let t=e.value;return!_d(t)&&t.length!==void 0}),e._zod.onattach.push(e=>{let n=e._zod.bag.maximum??1/0;t.maximum<n&&(e._zod.bag.maximum=t.maximum)}),e._zod.check=n=>{let r=n.value;if(r.length<=t.maximum)return;let i=Jd(r);n.issues.push({origin:i,code:`too_big`,maximum:t.maximum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),$f=K(`$ZodCheckMinLength`,(e,t)=>{var n;Kf.init(e,t),(n=e._zod.def).when??(n.when=e=>{let t=e.value;return!_d(t)&&t.length!==void 0}),e._zod.onattach.push(e=>{let n=e._zod.bag.minimum??-1/0;t.minimum>n&&(e._zod.bag.minimum=t.minimum)}),e._zod.check=n=>{let r=n.value;if(r.length>=t.minimum)return;let i=Jd(r);n.issues.push({origin:i,code:`too_small`,minimum:t.minimum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),ep=K(`$ZodCheckLengthEquals`,(e,t)=>{var n;Kf.init(e,t),(n=e._zod.def).when??(n.when=e=>{let t=e.value;return!_d(t)&&t.length!==void 0}),e._zod.onattach.push(e=>{let n=e._zod.bag;n.minimum=t.length,n.maximum=t.length,n.length=t.length}),e._zod.check=n=>{let r=n.value,i=r.length;if(i===t.length)return;let a=Jd(r),o=i>t.length;n.issues.push({origin:a,...o?{code:`too_big`,maximum:t.length}:{code:`too_small`,minimum:t.length},inclusive:!0,exact:!0,input:n.value,inst:e,continue:!t.abort})}}),tp=K(`$ZodCheckStringFormat`,(e,t)=>{var n,r;Kf.init(e,t),e._zod.onattach.push(e=>{let n=e._zod.bag;n.format=t.format,t.pattern&&(n.patterns??=new Set,n.patterns.add(t.pattern))}),t.pattern?(n=e._zod).check??(n.check=n=>{t.pattern.lastIndex=0,!t.pattern.test(n.value)&&n.issues.push({origin:`string`,code:`invalid_format`,format:t.format,input:n.value,...t.pattern?{pattern:t.pattern.toString()}:{},inst:e,continue:!t.abort})}):(r=e._zod).check??(r.check=()=>{})}),np=K(`$ZodCheckRegex`,(e,t)=>{tp.init(e,t),e._zod.check=n=>{t.pattern.lastIndex=0,!t.pattern.test(n.value)&&n.issues.push({origin:`string`,code:`invalid_format`,format:`regex`,input:n.value,pattern:t.pattern.toString(),inst:e,continue:!t.abort})}}),rp=K(`$ZodCheckLowerCase`,(e,t)=>{t.pattern??=Wf,tp.init(e,t)}),ip=K(`$ZodCheckUpperCase`,(e,t)=>{t.pattern??=Gf,tp.init(e,t)}),ap=K(`$ZodCheckIncludes`,(e,t)=>{Kf.init(e,t);let n=Md(t.includes),r=new RegExp(typeof t.position==`number`?`^.{${t.position}}${n}`:n);t.pattern=r,e._zod.onattach.push(e=>{let t=e._zod.bag;t.patterns??=new Set,t.patterns.add(r)}),e._zod.check=n=>{n.value.includes(t.includes,t.position)||n.issues.push({origin:`string`,code:`invalid_format`,format:`includes`,includes:t.includes,input:n.value,inst:e,continue:!t.abort})}}),op=K(`$ZodCheckStartsWith`,(e,t)=>{Kf.init(e,t);let n=RegExp(`^${Md(t.prefix)}.*`);t.pattern??=n,e._zod.onattach.push(e=>{let t=e._zod.bag;t.patterns??=new Set,t.patterns.add(n)}),e._zod.check=n=>{n.value.startsWith(t.prefix)||n.issues.push({origin:`string`,code:`invalid_format`,format:`starts_with`,prefix:t.prefix,input:n.value,inst:e,continue:!t.abort})}}),sp=K(`$ZodCheckEndsWith`,(e,t)=>{Kf.init(e,t);let n=RegExp(`.*${Md(t.suffix)}$`);t.pattern??=n,e._zod.onattach.push(e=>{let t=e._zod.bag;t.patterns??=new Set,t.patterns.add(n)}),e._zod.check=n=>{n.value.endsWith(t.suffix)||n.issues.push({origin:`string`,code:`invalid_format`,format:`ends_with`,suffix:t.suffix,input:n.value,inst:e,continue:!t.abort})}}),cp=K(`$ZodCheckOverwrite`,(e,t)=>{Kf.init(e,t),e._zod.check=e=>{e.value=t.tx(e.value)}});var lp=class{constructor(e=[]){this.content=[],this.indent=0,this&&(this.args=e)}indented(e){this.indent+=1,e(this),--this.indent}write(e){if(typeof e==`function`){e(this,{execution:`sync`}),e(this,{execution:`async`});return}let t=e.split(`
`).filter(e=>e),n=Math.min(...t.map(e=>e.length-e.trimStart().length)),r=t.map(e=>e.slice(n)).map(e=>` `.repeat(this.indent*2)+e);for(let e of r)this.content.push(e)}compile(){let e=Function,t=this?.args,n=[...(this?.content??[``]).map(e=>`  ${e}`)];return new e(...t,n.join(`
`))}};const up={major:4,minor:4,patch:3},dp=K(`$ZodType`,(e,t)=>{var n;e??={},e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=up;let r=[...e._zod.def.checks??[]];e._zod.traits.has(`$ZodCheck`)&&r.unshift(e);for(let t of r)for(let n of t._zod.onattach)n(e);if(r.length===0)(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let t=(e,t,n)=>{let r=Ud(e),i;for(let a of t){if(a._zod.def.when){if(Wd(e)||!a._zod.def.when(e))continue}else if(r)continue;let t=e.issues.length,o=a._zod.check(e);if(o instanceof Promise&&n?.async===!1)throw new ud;if(i||o instanceof Promise)i=(i??Promise.resolve()).then(async()=>{await o,e.issues.length!==t&&(r||=Ud(e,t))});else{if(e.issues.length===t)continue;r||=Ud(e,t)}}return i?i.then(()=>e):e},n=(n,i,a)=>{if(Ud(n))return n.aborted=!0,n;let o=t(i,r,a);if(o instanceof Promise){if(a.async===!1)throw new ud;return o.then(t=>e._zod.parse(t,a))}return e._zod.parse(o,a)};e._zod.run=(i,a)=>{if(a.skipChecks)return e._zod.parse(i,a);if(a.direction===`backward`){let t=e._zod.parse({value:i.value,issues:[]},{...a,skipChecks:!0});return t instanceof Promise?t.then(e=>n(e,i,a)):n(t,i,a)}let o=e._zod.parse(i,a);if(o instanceof Promise){if(a.async===!1)throw new ud;return o.then(e=>t(e,r,a))}return t(o,r,a)}}xd(e,`~standard`,()=>({validate:t=>{try{let n=af(e,t);return n.success?{value:n.data}:{issues:n.error?.issues}}catch{return sf(e,t).then(e=>e.success?{value:e.data}:{issues:e.error?.issues})}},vendor:`zod`,version:1}))}),fp=K(`$ZodString`,(e,t)=>{dp.init(e,t),e._zod.pattern=[...e?._zod.bag?.patterns??[]].pop()??Bf(e._zod.bag),e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=String(n.value)}catch{}return typeof n.value==`string`||n.issues.push({expected:`string`,code:`invalid_type`,input:n.value,inst:e}),n}}),pp=K(`$ZodStringFormat`,(e,t)=>{tp.init(e,t),fp.init(e,t)}),mp=K(`$ZodGUID`,(e,t)=>{t.pattern??=Cf,pp.init(e,t)}),hp=K(`$ZodUUID`,(e,t)=>{if(t.version){let e={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[t.version];if(e===void 0)throw Error(`Invalid UUID version: "${t.version}"`);t.pattern??=wf(e)}else t.pattern??=wf();pp.init(e,t)}),gp=K(`$ZodEmail`,(e,t)=>{t.pattern??=Tf,pp.init(e,t)}),_p=K(`$ZodURL`,(e,t)=>{pp.init(e,t),e._zod.check=n=>{try{let r=n.value.trim();if(!t.normalize&&t.protocol?.source===Nf.source&&!/^https?:\/\//i.test(r)){n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid URL format`,input:n.value,inst:e,continue:!t.abort});return}let i=new URL(r);t.hostname&&(t.hostname.lastIndex=0,t.hostname.test(i.hostname)||n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid hostname`,pattern:t.hostname.source,input:n.value,inst:e,continue:!t.abort})),t.protocol&&(t.protocol.lastIndex=0,t.protocol.test(i.protocol.endsWith(`:`)?i.protocol.slice(0,-1):i.protocol)||n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid protocol`,pattern:t.protocol.source,input:n.value,inst:e,continue:!t.abort})),t.normalize?n.value=i.href:n.value=r;return}catch{n.issues.push({code:`invalid_format`,format:`url`,input:n.value,inst:e,continue:!t.abort})}}}),vp=K(`$ZodEmoji`,(e,t)=>{t.pattern??=Ef(),pp.init(e,t)}),yp=K(`$ZodNanoID`,(e,t)=>{t.pattern??=xf,pp.init(e,t)}),bp=K(`$ZodCUID`,(e,t)=>{t.pattern??=gf,pp.init(e,t)}),xp=K(`$ZodCUID2`,(e,t)=>{t.pattern??=_f,pp.init(e,t)}),Sp=K(`$ZodULID`,(e,t)=>{t.pattern??=vf,pp.init(e,t)}),Cp=K(`$ZodXID`,(e,t)=>{t.pattern??=yf,pp.init(e,t)}),wp=K(`$ZodKSUID`,(e,t)=>{t.pattern??=bf,pp.init(e,t)}),Tp=K(`$ZodISODateTime`,(e,t)=>{t.pattern??=zf(t),pp.init(e,t)}),Ep=K(`$ZodISODate`,(e,t)=>{t.pattern??=If,pp.init(e,t)}),Dp=K(`$ZodISOTime`,(e,t)=>{t.pattern??=Rf(t),pp.init(e,t)}),Op=K(`$ZodISODuration`,(e,t)=>{t.pattern??=Sf,pp.init(e,t)}),kp=K(`$ZodIPv4`,(e,t)=>{t.pattern??=Df,pp.init(e,t),e._zod.bag.format=`ipv4`}),Ap=K(`$ZodIPv6`,(e,t)=>{t.pattern??=Of,pp.init(e,t),e._zod.bag.format=`ipv6`,e._zod.check=n=>{try{new URL(`http://[${n.value}]`)}catch{n.issues.push({code:`invalid_format`,format:`ipv6`,input:n.value,inst:e,continue:!t.abort})}}}),jp=K(`$ZodCIDRv4`,(e,t)=>{t.pattern??=kf,pp.init(e,t)}),Mp=K(`$ZodCIDRv6`,(e,t)=>{t.pattern??=Af,pp.init(e,t),e._zod.check=n=>{let r=n.value.split(`/`);try{if(r.length!==2)throw Error();let[e,t]=r;if(!t)throw Error();let n=Number(t);if(`${n}`!==t||n<0||n>128)throw Error();new URL(`http://[${e}]`)}catch{n.issues.push({code:`invalid_format`,format:`cidrv6`,input:n.value,inst:e,continue:!t.abort})}}});function Np(e){if(e===``)return!0;if(/\s/.test(e)||e.length%4!=0)return!1;try{return atob(e),!0}catch{return!1}}const Pp=K(`$ZodBase64`,(e,t)=>{t.pattern??=jf,pp.init(e,t),e._zod.bag.contentEncoding=`base64`,e._zod.check=n=>{Np(n.value)||n.issues.push({code:`invalid_format`,format:`base64`,input:n.value,inst:e,continue:!t.abort})}});function Fp(e){if(!Mf.test(e))return!1;let t=e.replace(/[-_]/g,e=>e===`-`?`+`:`/`);return Np(t.padEnd(Math.ceil(t.length/4)*4,`=`))}const Ip=K(`$ZodBase64URL`,(e,t)=>{t.pattern??=Mf,pp.init(e,t),e._zod.bag.contentEncoding=`base64url`,e._zod.check=n=>{Fp(n.value)||n.issues.push({code:`invalid_format`,format:`base64url`,input:n.value,inst:e,continue:!t.abort})}}),Lp=K(`$ZodE164`,(e,t)=>{t.pattern??=Pf,pp.init(e,t)});function Rp(e,t=null){try{let n=e.split(`.`);if(n.length!==3)return!1;let[r]=n;if(!r)return!1;let i=JSON.parse(atob(r));return!(`typ`in i&&i?.typ!==`JWT`||!i.alg||t&&(!(`alg`in i)||i.alg!==t))}catch{return!1}}const zp=K(`$ZodJWT`,(e,t)=>{pp.init(e,t),e._zod.check=n=>{Rp(n.value,t.alg)||n.issues.push({code:`invalid_format`,format:`jwt`,input:n.value,inst:e,continue:!t.abort})}}),Bp=K(`$ZodNumber`,(e,t)=>{dp.init(e,t),e._zod.pattern=e._zod.bag.pattern??Hf,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=Number(n.value)}catch{}let i=n.value;if(typeof i==`number`&&!Number.isNaN(i)&&Number.isFinite(i))return n;let a=typeof i==`number`?Number.isNaN(i)?`NaN`:Number.isFinite(i)?void 0:`Infinity`:void 0;return n.issues.push({expected:`number`,code:`invalid_type`,input:i,inst:e,...a?{received:a}:{}}),n}}),Vp=K(`$ZodNumberFormat`,(e,t)=>{Zf.init(e,t),Bp.init(e,t)}),Hp=K(`$ZodBoolean`,(e,t)=>{dp.init(e,t),e._zod.pattern=Uf,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=!!n.value}catch{}let i=n.value;return typeof i==`boolean`||n.issues.push({expected:`boolean`,code:`invalid_type`,input:i,inst:e}),n}}),Up=K(`$ZodUnknown`,(e,t)=>{dp.init(e,t),e._zod.parse=e=>e}),Wp=K(`$ZodNever`,(e,t)=>{dp.init(e,t),e._zod.parse=(t,n)=>(t.issues.push({expected:`never`,code:`invalid_type`,input:t.value,inst:e}),t)});function Gp(e,t,n){e.issues.length&&t.issues.push(...Gd(n,e.issues)),t.value[n]=e.value}const Kp=K(`$ZodArray`,(e,t)=>{dp.init(e,t),e._zod.parse=(n,r)=>{let i=n.value;if(!Array.isArray(i))return n.issues.push({expected:`array`,code:`invalid_type`,input:i,inst:e}),n;n.value=Array(i.length);let a=[];for(let e=0;e<i.length;e++){let o=i[e],s=t.element._zod.run({value:o,issues:[]},r);s instanceof Promise?a.push(s.then(t=>Gp(t,n,e))):Gp(s,n,e)}return a.length?Promise.all(a).then(()=>n):n}});function qp(e,t,n,r,i,a){let o=n in r;if(e.issues.length){if(i&&a&&!o)return;t.issues.push(...Gd(n,e.issues))}if(!o&&!i){e.issues.length||t.issues.push({code:`invalid_type`,expected:`nonoptional`,input:void 0,path:[n]});return}e.value===void 0?o&&(t.value[n]=void 0):t.value[n]=e.value}function Jp(e){let t=Object.keys(e.shape);for(let n of t)if(!e.shape?.[n]?._zod?.traits?.has(`$ZodType`))throw Error(`Invalid element at key "${n}": expected a Zod schema`);let n=Pd(e.shape);return{...e,keys:t,keySet:new Set(t),numKeys:t.length,optionalKeys:new Set(n)}}function Yp(e,t,n,r,i,a){let o=[],s=i.keySet,c=i.catchall._zod,l=c.def.type,u=c.optin===`optional`,d=c.optout===`optional`;for(let i in t){if(i===`__proto__`||s.has(i))continue;if(l===`never`){o.push(i);continue}let a=c.run({value:t[i],issues:[]},r);a instanceof Promise?e.push(a.then(e=>qp(e,n,i,t,u,d))):qp(a,n,i,t,u,d)}return o.length&&n.issues.push({code:`unrecognized_keys`,keys:o,input:t,inst:a}),e.length?Promise.all(e).then(()=>n):n}const Xp=K(`$ZodObject`,(e,t)=>{if(dp.init(e,t),!Object.getOwnPropertyDescriptor(t,`shape`)?.get){let e=t.shape;Object.defineProperty(t,"shape",{get:()=>{let n={...e};return Object.defineProperty(t,"shape",{value:n}),n}})}let n=gd(()=>Jp(t));xd(e._zod,`propValues`,()=>{let e=t.shape,n={};for(let t in e){let r=e[t]._zod;if(r.values){n[t]??(n[t]=new Set);for(let e of r.values)n[t].add(e)}}return n});let r=Dd,i=t.catchall,a;e._zod.parse=(t,o)=>{a??=n.value;let s=t.value;if(!r(s))return t.issues.push({expected:`object`,code:`invalid_type`,input:s,inst:e}),t;t.value={};let c=[],l=a.shape;for(let e of a.keys){let n=l[e],r=n._zod.optin===`optional`,i=n._zod.optout===`optional`,a=n._zod.run({value:s[e],issues:[]},o);a instanceof Promise?c.push(a.then(n=>qp(n,t,e,s,r,i))):qp(a,t,e,s,r,i)}return i?Yp(c,s,t,o,n.value,e):c.length?Promise.all(c).then(()=>t):t}}),Zp=K(`$ZodObjectJIT`,(e,t)=>{Xp.init(e,t);let n=e._zod.parse,r=gd(()=>Jp(t)),i=e=>{let t=new lp([`shape`,`payload`,`ctx`]),n=r.value,i=e=>{let t=wd(e);return`shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`};t.write(`const input = payload.value;`);let a=Object.create(null),o=0;for(let e of n.keys)a[e]=`key_${o++}`;t.write(`const newResult = {};`);for(let r of n.keys){let n=a[r],o=wd(r),s=e[r],c=s?._zod?.optin===`optional`,l=s?._zod?.optout===`optional`;t.write(`const ${n} = ${i(r)};`),c&&l?t.write(`
        if (${n}.issues.length) {
          if (${o} in input) {
            payload.issues = payload.issues.concat(${n}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${o}, ...iss.path] : [${o}]
            })));
          }
        }
        
        if (${n}.value === undefined) {
          if (${o} in input) {
            newResult[${o}] = undefined;
          }
        } else {
          newResult[${o}] = ${n}.value;
        }
        
      `):c?t.write(`
        if (${n}.issues.length) {
          payload.issues = payload.issues.concat(${n}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${o}, ...iss.path] : [${o}]
          })));
        }
        
        if (${n}.value === undefined) {
          if (${o} in input) {
            newResult[${o}] = undefined;
          }
        } else {
          newResult[${o}] = ${n}.value;
        }
        
      `):t.write(`
        const ${n}_present = ${o} in input;
        if (${n}.issues.length) {
          payload.issues = payload.issues.concat(${n}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${o}, ...iss.path] : [${o}]
          })));
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${o}]
          });
        }

        if (${n}_present) {
          if (${n}.value === undefined) {
            newResult[${o}] = undefined;
          } else {
            newResult[${o}] = ${n}.value;
          }
        }

      `)}t.write(`payload.value = newResult;`),t.write(`return payload;`);let s=t.compile();return(t,n)=>s(e,t,n)},a,o=Dd,s=!fd.jitless,c=s&&Od.value,l=t.catchall,u;e._zod.parse=(d,f)=>{u??=r.value;let p=d.value;return o(p)?s&&c&&f?.async===!1&&f.jitless!==!0?(a||=i(t.shape),d=a(d,f),l?Yp([],p,d,f,u,e):d):n(d,f):(d.issues.push({expected:`object`,code:`invalid_type`,input:p,inst:e}),d)}});function Qp(e,t,n,r){for(let n of e)if(n.issues.length===0)return t.value=n.value,t;let i=e.filter(e=>!Ud(e));return i.length===1?(t.value=i[0].value,i[0]):(t.issues.push({code:`invalid_union`,input:t.value,inst:n,errors:e.map(e=>e.issues.map(e=>qd(e,r,pd())))}),t)}const $p=K(`$ZodUnion`,(e,t)=>{dp.init(e,t),xd(e._zod,`optin`,()=>t.options.some(e=>e._zod.optin===`optional`)?`optional`:void 0),xd(e._zod,`optout`,()=>t.options.some(e=>e._zod.optout===`optional`)?`optional`:void 0),xd(e._zod,`values`,()=>{if(t.options.every(e=>e._zod.values))return new Set(t.options.flatMap(e=>Array.from(e._zod.values)))}),xd(e._zod,`pattern`,()=>{if(t.options.every(e=>e._zod.pattern)){let e=t.options.map(e=>e._zod.pattern);return RegExp(`^(${e.map(e=>vd(e.source)).join(`|`)})$`)}});let n=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(r,i)=>{if(n)return n(r,i);let a=!1,o=[];for(let e of t.options){let t=e._zod.run({value:r.value,issues:[]},i);if(t instanceof Promise)o.push(t),a=!0;else{if(t.issues.length===0)return t;o.push(t)}}return a?Promise.all(o).then(t=>Qp(t,r,e,i)):Qp(o,r,e,i)}}),em=K(`$ZodDiscriminatedUnion`,(e,t)=>{t.inclusive=!1,$p.init(e,t);let n=e._zod.parse;xd(e._zod,`propValues`,()=>{let e={};for(let n of t.options){let r=n._zod.propValues;if(!r||Object.keys(r).length===0)throw Error(`Invalid discriminated union option at index "${t.options.indexOf(n)}"`);for(let[t,n]of Object.entries(r)){e[t]||(e[t]=new Set);for(let r of n)e[t].add(r)}}return e});let r=gd(()=>{let e=t.options,n=new Map;for(let r of e){let e=r._zod.propValues?.[t.discriminator];if(!e||e.size===0)throw Error(`Invalid discriminated union option at index "${t.options.indexOf(r)}"`);for(let t of e){if(n.has(t))throw Error(`Duplicate discriminator value "${String(t)}"`);n.set(t,r)}}return n});e._zod.parse=(i,a)=>{let o=i.value;if(!Dd(o))return i.issues.push({code:`invalid_type`,expected:`object`,input:o,inst:e}),i;let s=r.value.get(o?.[t.discriminator]);return s?s._zod.run(i,a):t.unionFallback||a.direction===`backward`?n(i,a):(i.issues.push({code:`invalid_union`,errors:[],note:`No matching discriminator`,discriminator:t.discriminator,options:Array.from(r.value.keys()),input:o,path:[t.discriminator],inst:e}),i)}}),tm=K(`$ZodIntersection`,(e,t)=>{dp.init(e,t),e._zod.parse=(e,n)=>{let r=e.value,i=t.left._zod.run({value:r,issues:[]},n),a=t.right._zod.run({value:r,issues:[]},n);return i instanceof Promise||a instanceof Promise?Promise.all([i,a]).then(([t,n])=>rm(e,t,n)):rm(e,i,a)}});function nm(e,t){if(e===t||e instanceof Date&&t instanceof Date&&+e==+t)return{valid:!0,data:e};if(kd(e)&&kd(t)){let n=Object.keys(t),r=Object.keys(e).filter(e=>n.indexOf(e)!==-1),i={...e,...t};for(let n of r){let r=nm(e[n],t[n]);if(!r.valid)return{valid:!1,mergeErrorPath:[n,...r.mergeErrorPath]};i[n]=r.data}return{valid:!0,data:i}}if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return{valid:!1,mergeErrorPath:[]};let n=[];for(let r=0;r<e.length;r++){let i=e[r],a=t[r],o=nm(i,a);if(!o.valid)return{valid:!1,mergeErrorPath:[r,...o.mergeErrorPath]};n.push(o.data)}return{valid:!0,data:n}}return{valid:!1,mergeErrorPath:[]}}function rm(e,t,n){let r=new Map,i;for(let n of t.issues)if(n.code===`unrecognized_keys`){i??=n;for(let e of n.keys)r.has(e)||r.set(e,{}),r.get(e).l=!0}else e.issues.push(n);for(let t of n.issues)if(t.code===`unrecognized_keys`)for(let e of t.keys)r.has(e)||r.set(e,{}),r.get(e).r=!0;else e.issues.push(t);let a=[...r].filter(([,e])=>e.l&&e.r).map(([e])=>e);if(a.length&&i&&e.issues.push({...i,keys:a}),Ud(e))return e;let o=nm(t.value,n.value);if(!o.valid)throw Error(`Unmergable intersection. Error path: ${JSON.stringify(o.mergeErrorPath)}`);return e.value=o.data,e}const im=K(`$ZodEnum`,(e,t)=>{dp.init(e,t);let n=md(t.entries),r=new Set(n);e._zod.values=r,e._zod.pattern=RegExp(`^(${n.filter(e=>jd.has(typeof e)).map(e=>typeof e==`string`?Md(e):e.toString()).join(`|`)})$`),e._zod.parse=(t,i)=>{let a=t.value;return r.has(a)||t.issues.push({code:`invalid_value`,values:n,input:a,inst:e}),t}}),am=K(`$ZodLiteral`,(e,t)=>{if(dp.init(e,t),t.values.length===0)throw Error(`Cannot create literal schema with no valid values`);let n=new Set(t.values);e._zod.values=n,e._zod.pattern=RegExp(`^(${t.values.map(e=>typeof e==`string`?Md(e):e?Md(e.toString()):String(e)).join(`|`)})$`),e._zod.parse=(r,i)=>{let a=r.value;return n.has(a)||r.issues.push({code:`invalid_value`,values:t.values,input:a,inst:e}),r}}),om=K(`$ZodTransform`,(e,t)=>{dp.init(e,t),e._zod.optin=`optional`,e._zod.parse=(n,r)=>{if(r.direction===`backward`)throw new dd(e.constructor.name);let i=t.transform(n.value,n);if(r.async)return(i instanceof Promise?i:Promise.resolve(i)).then(e=>(n.value=e,n.fallback=!0,n));if(i instanceof Promise)throw new ud;return n.value=i,n.fallback=!0,n}});function sm(e,t){return t===void 0&&(e.issues.length||e.fallback)?{issues:[],value:void 0}:e}const cm=K(`$ZodOptional`,(e,t)=>{dp.init(e,t),e._zod.optin=`optional`,e._zod.optout=`optional`,xd(e._zod,`values`,()=>t.innerType._zod.values?new Set([...t.innerType._zod.values,void 0]):void 0),xd(e._zod,`pattern`,()=>{let e=t.innerType._zod.pattern;return e?RegExp(`^(${vd(e.source)})?$`):void 0}),e._zod.parse=(e,n)=>{if(t.innerType._zod.optin===`optional`){let r=e.value,i=t.innerType._zod.run(e,n);return i instanceof Promise?i.then(e=>sm(e,r)):sm(i,r)}return e.value===void 0?e:t.innerType._zod.run(e,n)}}),lm=K(`$ZodExactOptional`,(e,t)=>{cm.init(e,t),xd(e._zod,`values`,()=>t.innerType._zod.values),xd(e._zod,`pattern`,()=>t.innerType._zod.pattern),e._zod.parse=(e,n)=>t.innerType._zod.run(e,n)}),um=K(`$ZodNullable`,(e,t)=>{dp.init(e,t),xd(e._zod,`optin`,()=>t.innerType._zod.optin),xd(e._zod,`optout`,()=>t.innerType._zod.optout),xd(e._zod,`pattern`,()=>{let e=t.innerType._zod.pattern;return e?RegExp(`^(${vd(e.source)}|null)$`):void 0}),xd(e._zod,`values`,()=>t.innerType._zod.values?new Set([...t.innerType._zod.values,null]):void 0),e._zod.parse=(e,n)=>e.value===null?e:t.innerType._zod.run(e,n)}),dm=K(`$ZodDefault`,(e,t)=>{dp.init(e,t),e._zod.optin=`optional`,xd(e._zod,`values`,()=>t.innerType._zod.values),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);if(e.value===void 0)return e.value=t.defaultValue,e;let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then(e=>fm(e,t)):fm(r,t)}});function fm(e,t){return e.value===void 0&&(e.value=t.defaultValue),e}const pm=K(`$ZodPrefault`,(e,t)=>{dp.init(e,t),e._zod.optin=`optional`,xd(e._zod,`values`,()=>t.innerType._zod.values),e._zod.parse=(e,n)=>(n.direction===`backward`||e.value===void 0&&(e.value=t.defaultValue),t.innerType._zod.run(e,n))}),mm=K(`$ZodNonOptional`,(e,t)=>{dp.init(e,t),xd(e._zod,`values`,()=>{let e=t.innerType._zod.values;return e?new Set([...e].filter(e=>e!==void 0)):void 0}),e._zod.parse=(n,r)=>{let i=t.innerType._zod.run(n,r);return i instanceof Promise?i.then(t=>hm(t,e)):hm(i,e)}});function hm(e,t){return!e.issues.length&&e.value===void 0&&e.issues.push({code:`invalid_type`,expected:`nonoptional`,input:e.value,inst:t}),e}const gm=K(`$ZodCatch`,(e,t)=>{dp.init(e,t),e._zod.optin=`optional`,xd(e._zod,`optout`,()=>t.innerType._zod.optout),xd(e._zod,`values`,()=>t.innerType._zod.values),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then(r=>(e.value=r.value,r.issues.length&&(e.value=t.catchValue({...e,error:{issues:r.issues.map(e=>qd(e,n,pd()))},input:e.value}),e.issues=[],e.fallback=!0),e)):(e.value=r.value,r.issues.length&&(e.value=t.catchValue({...e,error:{issues:r.issues.map(e=>qd(e,n,pd()))},input:e.value}),e.issues=[],e.fallback=!0),e)}}),_m=K(`$ZodPipe`,(e,t)=>{dp.init(e,t),xd(e._zod,`values`,()=>t.in._zod.values),xd(e._zod,`optin`,()=>t.in._zod.optin),xd(e._zod,`optout`,()=>t.out._zod.optout),xd(e._zod,`propValues`,()=>t.in._zod.propValues),e._zod.parse=(e,n)=>{if(n.direction===`backward`){let r=t.out._zod.run(e,n);return r instanceof Promise?r.then(e=>vm(e,t.in,n)):vm(r,t.in,n)}let r=t.in._zod.run(e,n);return r instanceof Promise?r.then(e=>vm(e,t.out,n)):vm(r,t.out,n)}});function vm(e,t,n){return e.issues.length?(e.aborted=!0,e):t._zod.run({value:e.value,issues:e.issues,fallback:e.fallback},n)}const ym=K(`$ZodReadonly`,(e,t)=>{dp.init(e,t),xd(e._zod,`propValues`,()=>t.innerType._zod.propValues),xd(e._zod,`values`,()=>t.innerType._zod.values),xd(e._zod,`optin`,()=>t.innerType?._zod?.optin),xd(e._zod,`optout`,()=>t.innerType?._zod?.optout),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then(bm):bm(r)}});function bm(e){return e.value=Object.freeze(e.value),e}const xm=K(`$ZodCustom`,(e,t)=>{Kf.init(e,t),dp.init(e,t),e._zod.parse=(e,t)=>e,e._zod.check=n=>{let r=n.value,i=t.fn(r);if(i instanceof Promise)return i.then(t=>Sm(t,n,r,e));Sm(i,n,r,e)}});function Sm(e,t,n,r){if(!e){let e={code:`custom`,input:n,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(e.params=r._zod.def.params),t.issues.push(Yd(e))}}var Cm,wm=class{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){let n=t[0];return this._map.set(e,n),n&&typeof n==`object`&&`id`in n&&this._idmap.set(n.id,e),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){let t=this._map.get(e);return t&&typeof t==`object`&&`id`in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){let t=e._zod.parent;if(t){let n={...this.get(t)??{}};delete n.id;let r={...n,...this._map.get(e)};return Object.keys(r).length?r:void 0}return this._map.get(e)}has(e){return this._map.has(e)}};function Tm(){return new wm}(Cm=globalThis).__zod_globalRegistry??(Cm.__zod_globalRegistry=Tm());const Em=globalThis.__zod_globalRegistry;function Dm(e,t){return new e({type:`string`,...q(t)})}function Om(e,t){return new e({type:`string`,format:`email`,check:`string_format`,abort:!1,...q(t)})}function km(e,t){return new e({type:`string`,format:`guid`,check:`string_format`,abort:!1,...q(t)})}function Am(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,...q(t)})}function jm(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v4`,...q(t)})}function Mm(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v6`,...q(t)})}function Nm(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v7`,...q(t)})}function Pm(e,t){return new e({type:`string`,format:`url`,check:`string_format`,abort:!1,...q(t)})}function Fm(e,t){return new e({type:`string`,format:`emoji`,check:`string_format`,abort:!1,...q(t)})}function Im(e,t){return new e({type:`string`,format:`nanoid`,check:`string_format`,abort:!1,...q(t)})}function Lm(e,t){return new e({type:`string`,format:`cuid`,check:`string_format`,abort:!1,...q(t)})}function Rm(e,t){return new e({type:`string`,format:`cuid2`,check:`string_format`,abort:!1,...q(t)})}function zm(e,t){return new e({type:`string`,format:`ulid`,check:`string_format`,abort:!1,...q(t)})}function Bm(e,t){return new e({type:`string`,format:`xid`,check:`string_format`,abort:!1,...q(t)})}function Vm(e,t){return new e({type:`string`,format:`ksuid`,check:`string_format`,abort:!1,...q(t)})}function Hm(e,t){return new e({type:`string`,format:`ipv4`,check:`string_format`,abort:!1,...q(t)})}function Um(e,t){return new e({type:`string`,format:`ipv6`,check:`string_format`,abort:!1,...q(t)})}function Wm(e,t){return new e({type:`string`,format:`cidrv4`,check:`string_format`,abort:!1,...q(t)})}function Gm(e,t){return new e({type:`string`,format:`cidrv6`,check:`string_format`,abort:!1,...q(t)})}function Km(e,t){return new e({type:`string`,format:`base64`,check:`string_format`,abort:!1,...q(t)})}function qm(e,t){return new e({type:`string`,format:`base64url`,check:`string_format`,abort:!1,...q(t)})}function Jm(e,t){return new e({type:`string`,format:`e164`,check:`string_format`,abort:!1,...q(t)})}function Ym(e,t){return new e({type:`string`,format:`jwt`,check:`string_format`,abort:!1,...q(t)})}function Xm(e,t){return new e({type:`string`,format:`datetime`,check:`string_format`,offset:!1,local:!1,precision:null,...q(t)})}function Zm(e,t){return new e({type:`string`,format:`date`,check:`string_format`,...q(t)})}function Qm(e,t){return new e({type:`string`,format:`time`,check:`string_format`,precision:null,...q(t)})}function $m(e,t){return new e({type:`string`,format:`duration`,check:`string_format`,...q(t)})}function eh(e,t){return new e({type:`number`,checks:[],...q(t)})}function th(e,t){return new e({type:`number`,check:`number_format`,abort:!1,format:`safeint`,...q(t)})}function nh(e,t){return new e({type:`boolean`,...q(t)})}function rh(e){return new e({type:`unknown`})}function ih(e,t){return new e({type:`never`,...q(t)})}function ah(e,t){return new Jf({check:`less_than`,...q(t),value:e,inclusive:!1})}function oh(e,t){return new Jf({check:`less_than`,...q(t),value:e,inclusive:!0})}function sh(e,t){return new Yf({check:`greater_than`,...q(t),value:e,inclusive:!1})}function ch(e,t){return new Yf({check:`greater_than`,...q(t),value:e,inclusive:!0})}function lh(e,t){return new Xf({check:`multiple_of`,...q(t),value:e})}function uh(e,t){return new Qf({check:`max_length`,...q(t),maximum:e})}function dh(e,t){return new $f({check:`min_length`,...q(t),minimum:e})}function fh(e,t){return new ep({check:`length_equals`,...q(t),length:e})}function ph(e,t){return new np({check:`string_format`,format:`regex`,...q(t),pattern:e})}function mh(e){return new rp({check:`string_format`,format:`lowercase`,...q(e)})}function hh(e){return new ip({check:`string_format`,format:`uppercase`,...q(e)})}function gh(e,t){return new ap({check:`string_format`,format:`includes`,...q(t),includes:e})}function _h(e,t){return new op({check:`string_format`,format:`starts_with`,...q(t),prefix:e})}function vh(e,t){return new sp({check:`string_format`,format:`ends_with`,...q(t),suffix:e})}function yh(e){return new cp({check:`overwrite`,tx:e})}function bh(e){return yh(t=>t.normalize(e))}function xh(){return yh(e=>e.trim())}function Sh(){return yh(e=>e.toLowerCase())}function Ch(){return yh(e=>e.toUpperCase())}function wh(){return yh(e=>Td(e))}function Th(e,t,n){return new e({type:`array`,element:t,...q(n)})}function Eh(e,t,n){let r=q(n);return r.abort??=!0,new e({type:`custom`,check:`custom`,fn:t,...r})}function Dh(e,t,n){return new e({type:`custom`,check:`custom`,fn:t,...q(n)})}function Oh(e,t){let n=kh(t=>(t.addIssue=e=>{if(typeof e==`string`)t.issues.push(Yd(e,t.value,n._zod.def));else{let r=e;r.fatal&&(r.continue=!1),r.code??=`custom`,r.input??=t.value,r.inst??=n,r.continue??=!n._zod.def.abort,t.issues.push(Yd(r))}},e(t.value,t)),t);return n}function kh(e,t){let n=new Kf({check:`custom`,...q(t)});return n._zod.check=e,n}function Ah(e){let t=e?.target??`draft-2020-12`;return t===`draft-4`&&(t=`draft-04`),t===`draft-7`&&(t=`draft-07`),{processors:e.processors??{},metadataRegistry:e?.metadata??Em,target:t,unrepresentable:e?.unrepresentable??`throw`,override:e?.override??(()=>{}),io:e?.io??`output`,counter:0,seen:new Map,cycles:e?.cycles??`ref`,reused:e?.reused??`inline`,external:e?.external??void 0}}function jh(e,t,n={path:[],schemaPath:[]}){var r;let i=e._zod.def,a=t.seen.get(e);if(a)return a.count++,n.schemaPath.includes(e)&&(a.cycle=n.path),a.schema;let o={schema:{},count:1,cycle:void 0,path:n.path};t.seen.set(e,o);let s=e._zod.toJSONSchema?.();if(s)o.schema=s;else{let r={...n,schemaPath:[...n.schemaPath,e],path:n.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(t,o.schema,r);else{let n=o.schema,a=t.processors[i.type];if(!a)throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);a(e,t,n,r)}let a=e._zod.parent;a&&(o.ref||=a,jh(a,t,r),t.seen.get(a).isParent=!0)}let c=t.metadataRegistry.get(e);return c&&Object.assign(o.schema,c),t.io===`input`&&Ph(e)&&(delete o.schema.examples,delete o.schema.default),t.io===`input`&&`_prefault`in o.schema&&((r=o.schema).default??(r.default=o.schema._prefault)),delete o.schema._prefault,t.seen.get(e).schema}function Mh(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);let r=new Map;for(let t of e.seen.entries()){let n=e.metadataRegistry.get(t[0])?.id;if(n){let e=r.get(n);if(e&&e!==t[0])throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(n,t[0])}}let i=t=>{let r=e.target===`draft-2020-12`?`$defs`:`definitions`;if(e.external){let n=e.external.registry.get(t[0])?.id,i=e.external.uri??(e=>e);if(n)return{ref:i(n)};let a=t[1].defId??t[1].schema.id??`schema${e.counter++}`;return t[1].defId=a,{defId:a,ref:`${i(`__shared`)}#/${r}/${a}`}}if(t[1]===n)return{ref:`#`};let i=`#/${r}/`,a=t[1].schema.id??`__schema${e.counter++}`;return{defId:a,ref:i+a}},a=e=>{if(e[1].schema.$ref)return;let t=e[1],{ref:n,defId:r}=i(e);t.def={...t.schema},r&&(t.defId=r);let a=t.schema;for(let e in a)delete a[e];a.$ref=n};if(e.cycles===`throw`)for(let t of e.seen.entries()){let e=t[1];if(e.cycle)throw Error(`Cycle detected: #/${e.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(let n of e.seen.entries()){let r=n[1];if(t===n[0]){a(n);continue}if(e.external){let r=e.external.registry.get(n[0])?.id;if(t!==n[0]&&r){a(n);continue}}if(e.metadataRegistry.get(n[0])?.id){a(n);continue}if(r.cycle){a(n);continue}if(r.count>1&&e.reused===`ref`){a(n);continue}}}function Nh(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);let r=t=>{let n=e.seen.get(t);if(n.ref===null)return;let i=n.def??n.schema,a={...i},o=n.ref;if(n.ref=null,o){r(o);let n=e.seen.get(o),s=n.schema;if(s.$ref&&(e.target===`draft-07`||e.target===`draft-04`||e.target===`openapi-3.0`)?(i.allOf=i.allOf??[],i.allOf.push(s)):Object.assign(i,s),Object.assign(i,a),t._zod.parent===o)for(let e in i)e===`$ref`||e===`allOf`||e in a||delete i[e];if(s.$ref&&n.def)for(let e in i)e===`$ref`||e===`allOf`||e in n.def&&JSON.stringify(i[e])===JSON.stringify(n.def[e])&&delete i[e]}let s=t._zod.parent;if(s&&s!==o){r(s);let t=e.seen.get(s);if(t?.schema.$ref&&(i.$ref=t.schema.$ref,t.def))for(let e in i)e===`$ref`||e===`allOf`||e in t.def&&JSON.stringify(i[e])===JSON.stringify(t.def[e])&&delete i[e]}e.override({zodSchema:t,jsonSchema:i,path:n.path??[]})};for(let t of[...e.seen.entries()].reverse())r(t[0]);let i={};if(e.target===`draft-2020-12`?i.$schema=`https://json-schema.org/draft/2020-12/schema`:e.target===`draft-07`?i.$schema=`http://json-schema.org/draft-07/schema#`:e.target===`draft-04`?i.$schema=`http://json-schema.org/draft-04/schema#`:e.target,e.external?.uri){let n=e.external.registry.get(t)?.id;if(!n)throw Error("Schema is missing an `id` property");i.$id=e.external.uri(n)}Object.assign(i,n.def??n.schema);let a=e.metadataRegistry.get(t)?.id;a!==void 0&&i.id===a&&delete i.id;let o=e.external?.defs??{};for(let t of e.seen.entries()){let e=t[1];e.def&&e.defId&&(e.def.id===e.defId&&delete e.def.id,o[e.defId]=e.def)}e.external||Object.keys(o).length>0&&(e.target===`draft-2020-12`?i.$defs=o:i.definitions=o);try{let n=JSON.parse(JSON.stringify(i));return Object.defineProperty(n,"~standard",{value:{...t[`~standard`],jsonSchema:{input:Ih(t,`input`,e.processors),output:Ih(t,`output`,e.processors)}},enumerable:!1,writable:!1}),n}catch{throw Error(`Error converting schema to JSON.`)}}function Ph(e,t){let n=t??{seen:new Set};if(n.seen.has(e))return!1;n.seen.add(e);let r=e._zod.def;if(r.type===`transform`)return!0;if(r.type===`array`)return Ph(r.element,n);if(r.type===`set`)return Ph(r.valueType,n);if(r.type===`lazy`)return Ph(r.getter(),n);if(r.type===`promise`||r.type===`optional`||r.type===`nonoptional`||r.type===`nullable`||r.type===`readonly`||r.type==="default"||r.type===`prefault`)return Ph(r.innerType,n);if(r.type===`intersection`)return Ph(r.left,n)||Ph(r.right,n);if(r.type===`record`||r.type===`map`)return Ph(r.keyType,n)||Ph(r.valueType,n);if(r.type===`pipe`)return e._zod.traits.has(`$ZodCodec`)?!0:Ph(r.in,n)||Ph(r.out,n);if(r.type===`object`){for(let e in r.shape)if(Ph(r.shape[e],n))return!0;return!1}if(r.type===`union`){for(let e of r.options)if(Ph(e,n))return!0;return!1}if(r.type===`tuple`){for(let e of r.items)if(Ph(e,n))return!0;return!!(r.rest&&Ph(r.rest,n))}return!1}const Fh=(e,t={})=>n=>{let r=Ah({...n,processors:t});return jh(e,r),Mh(r,e),Nh(r,e)},Ih=(e,t,n={})=>r=>{let{libraryOptions:i,target:a}=r??{},o=Ah({...i??{},target:a,io:t,processors:n});return jh(e,o),Mh(o,e),Nh(o,e)},Lh={guid:`uuid`,url:`uri`,datetime:`date-time`,json_string:`json-string`,regex:``},Rh=(e,t,n,r)=>{let i=n;i.type=`string`;let{minimum:a,maximum:o,format:s,patterns:c,contentEncoding:l}=e._zod.bag;if(typeof a==`number`&&(i.minLength=a),typeof o==`number`&&(i.maxLength=o),s&&(i.format=Lh[s]??s,i.format===``&&delete i.format,s===`time`&&delete i.format),l&&(i.contentEncoding=l),c&&c.size>0){let e=[...c];e.length===1?i.pattern=e[0].source:e.length>1&&(i.allOf=[...e.map(e=>({...t.target===`draft-07`||t.target===`draft-04`||t.target===`openapi-3.0`?{type:`string`}:{},pattern:e.source}))])}},zh=(e,t,n,r)=>{let i=n,{minimum:a,maximum:o,format:s,multipleOf:c,exclusiveMaximum:l,exclusiveMinimum:u}=e._zod.bag;typeof s==`string`&&s.includes(`int`)?i.type=`integer`:i.type=`number`;let d=typeof u==`number`&&u>=(a??-1/0),f=typeof l==`number`&&l<=(o??1/0),p=t.target===`draft-04`||t.target===`openapi-3.0`;d?p?(i.minimum=u,i.exclusiveMinimum=!0):i.exclusiveMinimum=u:typeof a==`number`&&(i.minimum=a),f?p?(i.maximum=l,i.exclusiveMaximum=!0):i.exclusiveMaximum=l:typeof o==`number`&&(i.maximum=o),typeof c==`number`&&(i.multipleOf=c)},Bh=(e,t,n,r)=>{n.type=`boolean`},Vh=(e,t,n,r)=>{n.not={}},Hh=(e,t,n,r)=>{let i=e._zod.def,a=md(i.entries);a.every(e=>typeof e==`number`)&&(n.type=`number`),a.every(e=>typeof e==`string`)&&(n.type=`string`),n.enum=a},Uh=(e,t,n,r)=>{let i=e._zod.def,a=[];for(let e of i.values)if(e===void 0){if(t.unrepresentable===`throw`)throw Error("Literal `undefined` cannot be represented in JSON Schema")}else if(typeof e==`bigint`){if(t.unrepresentable===`throw`)throw Error(`BigInt literals cannot be represented in JSON Schema`);a.push(Number(e))}else a.push(e);if(a.length!==0)if(a.length===1){let e=a[0];n.type=e===null?`null`:typeof e,t.target===`draft-04`||t.target===`openapi-3.0`?n.enum=[e]:n.const=e}else a.every(e=>typeof e==`number`)&&(n.type=`number`),a.every(e=>typeof e==`string`)&&(n.type=`string`),a.every(e=>typeof e==`boolean`)&&(n.type=`boolean`),a.every(e=>e===null)&&(n.type=`null`),n.enum=a},Wh=(e,t,n,r)=>{if(t.unrepresentable===`throw`)throw Error(`Custom types cannot be represented in JSON Schema`)},Gh=(e,t,n,r)=>{if(t.unrepresentable===`throw`)throw Error(`Transforms cannot be represented in JSON Schema`)},Kh=(e,t,n,r)=>{let i=n,a=e._zod.def,{minimum:o,maximum:s}=e._zod.bag;typeof o==`number`&&(i.minItems=o),typeof s==`number`&&(i.maxItems=s),i.type=`array`,i.items=jh(a.element,t,{...r,path:[...r.path,`items`]})},qh=(e,t,n,r)=>{let i=n,a=e._zod.def;i.type=`object`,i.properties={};let o=a.shape;for(let e in o)i.properties[e]=jh(o[e],t,{...r,path:[...r.path,`properties`,e]});let s=new Set(Object.keys(o)),c=new Set([...s].filter(e=>{let n=a.shape[e]._zod;return t.io===`input`?n.optin===void 0:n.optout===void 0}));c.size>0&&(i.required=Array.from(c)),a.catchall?._zod.def.type===`never`?i.additionalProperties=!1:a.catchall?a.catchall&&(i.additionalProperties=jh(a.catchall,t,{...r,path:[...r.path,`additionalProperties`]})):t.io===`output`&&(i.additionalProperties=!1)},Jh=(e,t,n,r)=>{let i=e._zod.def,a=i.inclusive===!1,o=i.options.map((e,n)=>jh(e,t,{...r,path:[...r.path,a?`oneOf`:`anyOf`,n]}));a?n.oneOf=o:n.anyOf=o},Yh=(e,t,n,r)=>{let i=e._zod.def,a=jh(i.left,t,{...r,path:[...r.path,`allOf`,0]}),o=jh(i.right,t,{...r,path:[...r.path,`allOf`,1]}),s=e=>`allOf`in e&&Object.keys(e).length===1;n.allOf=[...s(a)?a.allOf:[a],...s(o)?o.allOf:[o]]},Xh=(e,t,n,r)=>{let i=e._zod.def,a=jh(i.innerType,t,r),o=t.seen.get(e);t.target===`openapi-3.0`?(o.ref=i.innerType,n.nullable=!0):n.anyOf=[a,{type:`null`}]},Zh=(e,t,n,r)=>{let i=e._zod.def;jh(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},Qh=(e,t,n,r)=>{let i=e._zod.def;jh(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType,n.default=JSON.parse(JSON.stringify(i.defaultValue))},$h=(e,t,n,r)=>{let i=e._zod.def;jh(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType,t.io===`input`&&(n._prefault=JSON.parse(JSON.stringify(i.defaultValue)))},eg=(e,t,n,r)=>{let i=e._zod.def;jh(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType;let o;try{o=i.catchValue(void 0)}catch{throw Error(`Dynamic catch values are not supported in JSON Schema`)}n.default=o},tg=(e,t,n,r)=>{let i=e._zod.def,a=i.in._zod.traits.has(`$ZodTransform`),o=t.io===`input`?a?i.out:i.in:i.out;jh(o,t,r);let s=t.seen.get(e);s.ref=o},ng=(e,t,n,r)=>{let i=e._zod.def;jh(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType,n.readOnly=!0},rg=(e,t,n,r)=>{let i=e._zod.def;jh(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},ig=K(`ZodISODateTime`,(e,t)=>{Tp.init(e,t),jg.init(e,t)});function ag(e){return Xm(ig,e)}const og=K(`ZodISODate`,(e,t)=>{Ep.init(e,t),jg.init(e,t)});function sg(e){return Zm(og,e)}const cg=K(`ZodISOTime`,(e,t)=>{Dp.init(e,t),jg.init(e,t)});function lg(e){return Qm(cg,e)}const ug=K(`ZodISODuration`,(e,t)=>{Op.init(e,t),jg.init(e,t)});function dg(e){return $m(ug,e)}const fg=K(`ZodError`,(e,t)=>{Zd.init(e,t),e.name=`ZodError`,Object.defineProperties(e,{format:{value:t=>ef(e,t)},flatten:{value:t=>$d(e,t)},addIssue:{value:t=>{e.issues.push(t),e.message=JSON.stringify(e.issues,hd,2)}},addIssues:{value:t=>{e.issues.push(...t),e.message=JSON.stringify(e.issues,hd,2)}},isEmpty:{get(){return e.issues.length===0}}})},{Parent:Error}),pg=tf(fg),mg=nf(fg),hg=rf(fg),gg=of(fg),_g=cf(fg),vg=lf(fg),yg=uf(fg),bg=df(fg),xg=ff(fg),Sg=pf(fg),Cg=mf(fg),wg=hf(fg),Tg=new WeakMap;function Eg(e,t,n){let r=Object.getPrototypeOf(e),i=Tg.get(r);if(i||(i=new Set,Tg.set(r,i)),!i.has(t)){i.add(t);for(let e in n){let t=n[e];Object.defineProperty(r,e,{configurable:!0,enumerable:!1,get(){let n=t.bind(this);return Object.defineProperty(this,e,{configurable:!0,writable:!0,enumerable:!0,value:n}),n},set(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,enumerable:!0,value:t})}})}}}const Dg=K(`ZodType`,(e,t)=>(dp.init(e,t),Object.assign(e[`~standard`],{jsonSchema:{input:Ih(e,`input`),output:Ih(e,`output`)}}),e.toJSONSchema=Fh(e,{}),e.def=t,e.type=t.type,Object.defineProperty(e,"_def",{value:t}),e.parse=(t,n)=>pg(e,t,n,{callee:e.parse}),e.safeParse=(t,n)=>hg(e,t,n),e.parseAsync=async(t,n)=>mg(e,t,n,{callee:e.parseAsync}),e.safeParseAsync=async(t,n)=>gg(e,t,n),e.spa=e.safeParseAsync,e.encode=(t,n)=>_g(e,t,n),e.decode=(t,n)=>vg(e,t,n),e.encodeAsync=async(t,n)=>yg(e,t,n),e.decodeAsync=async(t,n)=>bg(e,t,n),e.safeEncode=(t,n)=>xg(e,t,n),e.safeDecode=(t,n)=>Sg(e,t,n),e.safeEncodeAsync=async(t,n)=>Cg(e,t,n),e.safeDecodeAsync=async(t,n)=>wg(e,t,n),Eg(e,`ZodType`,{check(...e){let t=this.def;return this.clone(Cd(t,{checks:[...t.checks??[],...e.map(e=>typeof e==`function`?{_zod:{check:e,def:{check:`custom`},onattach:[]}}:e)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,t){return Nd(this,e,t)},brand(){return this},register(e,t){return e.add(this,t),this},refine(e,t){return this.check(U_(e,t))},superRefine(e,t){return this.check(W_(e,t))},overwrite(e){return this.check(yh(e))},optional(){return w_(this)},exactOptional(){return E_(this)},nullable(){return O_(this)},nullish(){return w_(O_(this))},nonoptional(e){return P_(this,e)},array(){return c_(this)},or(e){return f_([this,e])},and(e){return g_(this,e)},transform(e){return R_(this,S_(e))},default(e){return A_(this,e)},prefault(e){return M_(this,e)},catch(e){return I_(this,e)},pipe(e){return R_(this,e)},readonly(){return B_(this)},describe(e){let t=this.clone();return Em.add(t,{description:e}),t},meta(...e){if(e.length===0)return Em.get(this);let t=this.clone();return Em.add(t,e[0]),t},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e){return e(this)}}),Object.defineProperty(e,"description",{get(){return Em.get(e)?.description},configurable:!0}),e)),Og=K(`_ZodString`,(e,t)=>{fp.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Rh(e,t,n,r);let n=e._zod.bag;e.format=n.format??null,e.minLength=n.minimum??null,e.maxLength=n.maximum??null,Eg(e,`_ZodString`,{regex(...e){return this.check(ph(...e))},includes(...e){return this.check(gh(...e))},startsWith(...e){return this.check(_h(...e))},endsWith(...e){return this.check(vh(...e))},min(...e){return this.check(dh(...e))},max(...e){return this.check(uh(...e))},length(...e){return this.check(fh(...e))},nonempty(...e){return this.check(dh(1,...e))},lowercase(e){return this.check(mh(e))},uppercase(e){return this.check(hh(e))},trim(){return this.check(xh())},normalize(...e){return this.check(bh(...e))},toLowerCase(){return this.check(Sh())},toUpperCase(){return this.check(Ch())},slugify(){return this.check(wh())}})}),kg=K(`ZodString`,(e,t)=>{fp.init(e,t),Og.init(e,t),e.email=t=>e.check(Om(Mg,t)),e.url=t=>e.check(Pm(Fg,t)),e.jwt=t=>e.check(Ym(Xg,t)),e.emoji=t=>e.check(Fm(Ig,t)),e.guid=t=>e.check(km(Ng,t)),e.uuid=t=>e.check(Am(Pg,t)),e.uuidv4=t=>e.check(jm(Pg,t)),e.uuidv6=t=>e.check(Mm(Pg,t)),e.uuidv7=t=>e.check(Nm(Pg,t)),e.nanoid=t=>e.check(Im(Lg,t)),e.guid=t=>e.check(km(Ng,t)),e.cuid=t=>e.check(Lm(Rg,t)),e.cuid2=t=>e.check(Rm(zg,t)),e.ulid=t=>e.check(zm(Bg,t)),e.base64=t=>e.check(Km(qg,t)),e.base64url=t=>e.check(qm(Jg,t)),e.xid=t=>e.check(Bm(Vg,t)),e.ksuid=t=>e.check(Vm(Hg,t)),e.ipv4=t=>e.check(Hm(Ug,t)),e.ipv6=t=>e.check(Um(Wg,t)),e.cidrv4=t=>e.check(Wm(Gg,t)),e.cidrv6=t=>e.check(Gm(Kg,t)),e.e164=t=>e.check(Jm(Yg,t)),e.datetime=t=>e.check(ag(t)),e.date=t=>e.check(sg(t)),e.time=t=>e.check(lg(t)),e.duration=t=>e.check(dg(t))});function Ag(e){return Dm(kg,e)}const jg=K(`ZodStringFormat`,(e,t)=>{pp.init(e,t),Og.init(e,t)}),Mg=K(`ZodEmail`,(e,t)=>{gp.init(e,t),jg.init(e,t)}),Ng=K(`ZodGUID`,(e,t)=>{mp.init(e,t),jg.init(e,t)}),Pg=K(`ZodUUID`,(e,t)=>{hp.init(e,t),jg.init(e,t)}),Fg=K(`ZodURL`,(e,t)=>{_p.init(e,t),jg.init(e,t)}),Ig=K(`ZodEmoji`,(e,t)=>{vp.init(e,t),jg.init(e,t)}),Lg=K(`ZodNanoID`,(e,t)=>{yp.init(e,t),jg.init(e,t)}),Rg=K(`ZodCUID`,(e,t)=>{bp.init(e,t),jg.init(e,t)}),zg=K(`ZodCUID2`,(e,t)=>{xp.init(e,t),jg.init(e,t)}),Bg=K(`ZodULID`,(e,t)=>{Sp.init(e,t),jg.init(e,t)}),Vg=K(`ZodXID`,(e,t)=>{Cp.init(e,t),jg.init(e,t)}),Hg=K(`ZodKSUID`,(e,t)=>{wp.init(e,t),jg.init(e,t)}),Ug=K(`ZodIPv4`,(e,t)=>{kp.init(e,t),jg.init(e,t)}),Wg=K(`ZodIPv6`,(e,t)=>{Ap.init(e,t),jg.init(e,t)}),Gg=K(`ZodCIDRv4`,(e,t)=>{jp.init(e,t),jg.init(e,t)}),Kg=K(`ZodCIDRv6`,(e,t)=>{Mp.init(e,t),jg.init(e,t)}),qg=K(`ZodBase64`,(e,t)=>{Pp.init(e,t),jg.init(e,t)}),Jg=K(`ZodBase64URL`,(e,t)=>{Ip.init(e,t),jg.init(e,t)}),Yg=K(`ZodE164`,(e,t)=>{Lp.init(e,t),jg.init(e,t)}),Xg=K(`ZodJWT`,(e,t)=>{zp.init(e,t),jg.init(e,t)}),Zg=K(`ZodNumber`,(e,t)=>{Bp.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>zh(e,t,n,r),Eg(e,`ZodNumber`,{gt(e,t){return this.check(sh(e,t))},gte(e,t){return this.check(ch(e,t))},min(e,t){return this.check(ch(e,t))},lt(e,t){return this.check(ah(e,t))},lte(e,t){return this.check(oh(e,t))},max(e,t){return this.check(oh(e,t))},int(e){return this.check(e_(e))},safe(e){return this.check(e_(e))},positive(e){return this.check(sh(0,e))},nonnegative(e){return this.check(ch(0,e))},negative(e){return this.check(ah(0,e))},nonpositive(e){return this.check(oh(0,e))},multipleOf(e,t){return this.check(lh(e,t))},step(e,t){return this.check(lh(e,t))},finite(){return this}});let n=e._zod.bag;e.minValue=Math.max(n.minimum??-1/0,n.exclusiveMinimum??-1/0)??null,e.maxValue=Math.min(n.maximum??1/0,n.exclusiveMaximum??1/0)??null,e.isInt=(n.format??``).includes(`int`)||Number.isSafeInteger(n.multipleOf??.5),e.isFinite=!0,e.format=n.format??null});function Qg(e){return eh(Zg,e)}const $g=K(`ZodNumberFormat`,(e,t)=>{Vp.init(e,t),Zg.init(e,t)});function e_(e){return th($g,e)}const t_=K(`ZodBoolean`,(e,t)=>{Hp.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Bh(e,t,n,r)});function n_(e){return nh(t_,e)}const r_=K(`ZodUnknown`,(e,t)=>{Up.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(e,t,n)=>void 0});function i_(){return rh(r_)}const a_=K(`ZodNever`,(e,t)=>{Wp.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Vh(e,t,n,r)});function o_(e){return ih(a_,e)}const s_=K(`ZodArray`,(e,t)=>{Kp.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Kh(e,t,n,r),e.element=t.element,Eg(e,`ZodArray`,{min(e,t){return this.check(dh(e,t))},nonempty(e){return this.check(dh(1,e))},max(e,t){return this.check(uh(e,t))},length(e,t){return this.check(fh(e,t))},unwrap(){return this.element}})});function c_(e,t){return Th(s_,e,t)}const l_=K(`ZodObject`,(e,t)=>{Zp.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>qh(e,t,n,r),xd(e,`shape`,()=>t.shape),Eg(e,`ZodObject`,{keyof(){return v_(Object.keys(this._zod.def.shape))},catchall(e){return this.clone({...this._zod.def,catchall:e})},passthrough(){return this.clone({...this._zod.def,catchall:i_()})},loose(){return this.clone({...this._zod.def,catchall:i_()})},strict(){return this.clone({...this._zod.def,catchall:o_()})},strip(){return this.clone({...this._zod.def,catchall:void 0})},extend(e){return Rd(this,e)},safeExtend(e){return zd(this,e)},merge(e){return Bd(this,e)},pick(e){return Id(this,e)},omit(e){return Ld(this,e)},partial(...e){return Vd(C_,this,e[0])},required(...e){return Hd(N_,this,e[0])}})});function u_(e,t){let n={type:`object`,shape:e??{},...q(t)};return new l_(n)}const d_=K(`ZodUnion`,(e,t)=>{$p.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Jh(e,t,n,r),e.options=t.options});function f_(e,t){return new d_({type:`union`,options:e,...q(t)})}const p_=K(`ZodDiscriminatedUnion`,(e,t)=>{d_.init(e,t),em.init(e,t)});function m_(e,t,n){return new p_({type:`union`,options:t,discriminator:e,...q(n)})}const h_=K(`ZodIntersection`,(e,t)=>{tm.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Yh(e,t,n,r)});function g_(e,t){return new h_({type:`intersection`,left:e,right:t})}const __=K(`ZodEnum`,(e,t)=>{im.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Hh(e,t,n,r),e.enum=t.entries,e.options=Object.values(t.entries);let n=new Set(Object.keys(t.entries));e.extract=(e,r)=>{let i={};for(let r of e)if(n.has(r))i[r]=t.entries[r];else throw Error(`Key ${r} not found in enum`);return new __({...t,checks:[],...q(r),entries:i})},e.exclude=(e,r)=>{let i={...t.entries};for(let t of e)if(n.has(t))delete i[t];else throw Error(`Key ${t} not found in enum`);return new __({...t,checks:[],...q(r),entries:i})}});function v_(e,t){let n=Array.isArray(e)?Object.fromEntries(e.map(e=>[e,e])):e;return new __({type:`enum`,entries:n,...q(t)})}const y_=K(`ZodLiteral`,(e,t)=>{am.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Uh(e,t,n,r),e.values=new Set(t.values),Object.defineProperty(e,"value",{get(){if(t.values.length>1)throw Error("This schema contains multiple valid literal values. Use `.values` instead.");return t.values[0]}})});function b_(e,t){return new y_({type:`literal`,values:Array.isArray(e)?e:[e],...q(t)})}const x_=K(`ZodTransform`,(e,t)=>{om.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Gh(e,t,n,r),e._zod.parse=(n,r)=>{if(r.direction===`backward`)throw new dd(e.constructor.name);n.addIssue=r=>{if(typeof r==`string`)n.issues.push(Yd(r,n.value,t));else{let t=r;t.fatal&&(t.continue=!1),t.code??=`custom`,t.input??=n.value,t.inst??=e,n.issues.push(Yd(t))}};let i=t.transform(n.value,n);return i instanceof Promise?i.then(e=>(n.value=e,n.fallback=!0,n)):(n.value=i,n.fallback=!0,n)}});function S_(e){return new x_({type:`transform`,transform:e})}const C_=K(`ZodOptional`,(e,t)=>{cm.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>rg(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function w_(e){return new C_({type:`optional`,innerType:e})}const T_=K(`ZodExactOptional`,(e,t)=>{lm.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>rg(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function E_(e){return new T_({type:`optional`,innerType:e})}const D_=K(`ZodNullable`,(e,t)=>{um.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Xh(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function O_(e){return new D_({type:`nullable`,innerType:e})}const k_=K(`ZodDefault`,(e,t)=>{dm.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Qh(e,t,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function A_(e,t){return new k_({type:`default`,innerType:e,get defaultValue(){return typeof t==`function`?t():Ad(t)}})}const j_=K(`ZodPrefault`,(e,t)=>{pm.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>$h(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function M_(e,t){return new j_({type:`prefault`,innerType:e,get defaultValue(){return typeof t==`function`?t():Ad(t)}})}const N_=K(`ZodNonOptional`,(e,t)=>{mm.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Zh(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function P_(e,t){return new N_({type:`nonoptional`,innerType:e,...q(t)})}const F_=K(`ZodCatch`,(e,t)=>{gm.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>eg(e,t,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function I_(e,t){return new F_({type:`catch`,innerType:e,catchValue:typeof t==`function`?t:()=>t})}const L_=K(`ZodPipe`,(e,t)=>{_m.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>tg(e,t,n,r),e.in=t.in,e.out=t.out});function R_(e,t){return new L_({type:`pipe`,in:e,out:t})}const z_=K(`ZodReadonly`,(e,t)=>{ym.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>ng(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function B_(e){return new z_({type:`readonly`,innerType:e})}const V_=K(`ZodCustom`,(e,t)=>{xm.init(e,t),Dg.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Wh(e,t,n,r)});function H_(e,t){return Eh(V_,e??(()=>!0),t)}function U_(e,t={}){return Dh(V_,e,t)}function W_(e,t){return Oh(e,t)}const G_=v_([`expense`,`income`,`any`]),K_=v_(`makan.belanja.transportasi.tagihan.rumah.kesehatan.pendidikan.keluarga.sosial.kewajiban.simpanan.gaya-hidup.usaha.kuliner.pemasukan.kendaraan.digital.anak.ibadah.donasi.hiburan.olahraga.fashion.perawatan.travel.hewan.utang.pajak.lainnya`.split(`.`));Object.freeze({makan:`Makan & minum`,belanja:`Belanja harian`,transportasi:`Transportasi`,tagihan:`Tagihan & utilitas`,rumah:`Rumah & tempat tinggal`,kesehatan:`Kesehatan`,pendidikan:`Pendidikan`,keluarga:`Keluarga`,sosial:`Sosial`,kewajiban:`Cicilan & kewajiban`,simpanan:`Simpanan & investasi`,"gaya-hidup":`Gaya hidup`,usaha:`Kerja & usaha`,kuliner:`Usaha kuliner`,pemasukan:`Pemasukan`,kendaraan:`Kendaraan`,digital:`Digital & langganan`,anak:`Anak-anak`,ibadah:`Ibadah`,donasi:`Donasi`,hiburan:`Hiburan`,olahraga:`Olahraga`,fashion:`Fashion`,perawatan:`Perawatan diri`,travel:`Travel`,hewan:`Hewan`,utang:`Utang`,pajak:`Pajak & administrasi`,lainnya:`Lainnya`});const J=(e,t,n,r,i,a,o)=>Object.freeze({code:e,label:t,group:n,flow:r,icon:i,essential:a,keywords:Object.freeze([...o])}),q_=(e,t,n,r,i,a,o,s)=>Object.freeze({...J(e,t,n,r,i,a,o),retired:!0,...s?{replacedBy:s}:{}}),J_=Object.freeze([J(`MAKAN_MINUM`,`Makan & minum`,`makan`,`expense`,`sendok-garpu`,!0,[]),J(`BELANJA_HARIAN`,`Belanja kebutuhan`,`belanja`,`expense`,`pasar`,!0,[`pasar`,`sayur`,`sayuran`,`bumbu`,`belanja mingguan`,`belanja bulanan`]),J(`TRANSPORTASI`,`Transportasi`,`transportasi`,`expense`,`ojol`,!0,[`gojek`,`gocar`,`goride`,`grab`,`grabbike`,`grabcar`,`maxim`,`ojol`,`ojek online`,`ojek`,`indriver`,`shopee food`,`ojek pangkalan`,`opang`,`becak`,`bemo`,`busway`,`transjakarta`]),J(`TAGIHAN_UTILITAS`,`Tagihan & utilitas`,`tagihan`,`expense`,`receipt`,!0,[]),J(`RUMAH_TEMPAT_TINGGAL`,`Kebutuhan rumah`,`rumah`,`expense`,`sofa`,!0,[]),J(`KESEHATAN_UMUM`,`Kesehatan`,`kesehatan`,`expense`,`alat-kesehatan`,!0,[]),J(`PENDIDIKAN_UMUM`,`Pendidikan`,`pendidikan`,`expense`,`buku`,!0,[]),J(`KELUARGA_UMUM`,`Keluarga`,`keluarga`,`expense`,`keluarga`,!1,[]),J(`SOSIAL_UMUM`,`Sosial`,`sosial`,`expense`,`bersulang`,!1,[]),q_(`KELUARGA_SOSIAL`,`Keluarga & sosial`,`sosial`,`expense`,`anak`,!1,[],`KELUARGA_UMUM`),J(`CICILAN_KEWAJIBAN`,`Cicilan`,`kewajiban`,`expense`,`cicilan`,!0,[]),J(`SIMPANAN_INVESTASI`,`Simpanan`,`simpanan`,`expense`,`deposito`,!1,[]),J(`GAYA_HIDUP_UMUM`,`Gaya hidup`,`gaya-hidup`,`expense`,`staycation`,!1,[]),J(`KERJA_USAHA`,`Pekerjaan`,`usaha`,`expense`,`usaha`,!1,[]),J(`PEMASUKAN_UMUM`,`Pemasukan`,`pemasukan`,`income`,`income`,!1,[]),J(`KENDARAAN_UMUM`,`Kendaraan`,`kendaraan`,`expense`,`bensin`,!1,[`bensin`,`pertalite`,`pertamax`,`solar`,`isi bensin`,`spbu`,`bbm`,`pertamina`,`shell`,`servis`,`bengkel`,`oli`]),J(`DIGITAL_LANGGANAN`,`Digital & langganan`,`digital`,`expense`,`tablet`,!1,[]),J(`ANAK_UMUM`,`Anak-anak`,`anak`,`expense`,`anak`,!1,[]),J(`IBADAH_UMUM`,`Ibadah`,`ibadah`,`expense`,`sajadah`,!1,[]),J(`DONASI_UMUM`,`Donasi`,`donasi`,`expense`,`donasi`,!1,[]),q_(`IBADAH_DONASI`,`Ibadah & donasi`,`ibadah`,`expense`,`zakat`,!1,[],`IBADAH_UMUM`),J(`UTANG_UMUM`,`Utang`,`utang`,`expense`,`debt`,!1,[]),J(`PAJAK_ADMINISTRASI`,`Administrasi`,`pajak`,`expense`,`lemari-arsip`,!1,[]),J(`MAKAN_WARUNG`,`Makan warung`,`makan`,`expense`,`warung`,!0,[`warung`,`warteg`,`makan`,`nasi`,`padang`,`soto`,`bakso`,`mie ayam`,`lalapan`,`penyetan`,`sarapan`,`makan siang`,`makan malam`]),J(`MAKAN_RESTORAN`,`Makan di restoran`,`makan`,`expense`,`kuliner-mewah`,!1,[`restoran`,`resto`,`cafe`,`kafe`,`steak`,`sushi`,`dinner`]),J(`MAKAN_ONLINE`,`Pesan makanan online`,`makan`,`expense`,`antar-makanan`,!1,[`gofood`,`grabfood`,`shopeefood`,`pesan makan`,`delivery makan`]),J(`KOPI_JAJAN`,`Kopi & jajan`,`makan`,`expense`,`kopi`,!1,[`kopi`,`ngopi`,`starbucks`,`boba`,`es teh`,`jajan`,`snack`,`cemilan`,`gorengan`,`martabak`]),J(`GALON_AIR_MINUM`,`Air minum & galon`,`makan`,`expense`,`dispenser`,!0,[`galon`,`air minum`,`aqua`,`isi ulang`]),q_(`BELANJA_PASAR`,`Belanja pasar`,`belanja`,`expense`,`pasar`,!0,[],`BELANJA_HARIAN`),J(`BELANJA_SUPERMARKET`,`Supermarket & minimarket`,`belanja`,`expense`,`supermarket`,!0,[`indomaret`,`alfamart`,`supermarket`,`minimarket`,`hypermart`,`superindo`,`belanja bulanan`]),J(`BERAS_SEMBAKO`,`Beras & sembako`,`belanja`,`expense`,`karung-beras`,!0,[`beras`,`sembako`,`minyak goreng`,`gula`,`telur`,`tepung`]),J(`GAS_LPG`,`Gas LPG`,`belanja`,`expense`,`tabung-gas`,!0,[`gas`,`lpg`,`elpiji`,`tabung gas`,`melon`]),J(`PERLENGKAPAN_RUMAH`,`Perlengkapan rumah`,`belanja`,`expense`,`lemari`,!1,[`sabun`,`deterjen`,`sapu`,`peralatan rumah`,`perabot`,`furnitur`,`kasur`]),q_(`OJEK_ONLINE`,`Ojek & taksi online`,`transportasi`,`expense`,`ojol`,!0,[],`TRANSPORTASI`),q_(`BENSIN`,`Bensin & bahan bakar`,`kendaraan`,`expense`,`bensin`,!0,[],`KENDARAAN_UMUM`),J(`TRANSPORT_UMUM`,`Transportasi umum`,`transportasi`,`expense`,`angkutan`,!0,[`angkot`,`bus`,`transjakarta`,`krl`,`commuter`,`mrt`,`lrt`,`kereta`,`damri`,`travel`]),J(`PARKIR_RETRIBUSI`,`Parkir & retribusi`,`transportasi`,`expense`,`parkir`,!1,[`parkir`,`retribusi`,`karcis`]),J(`TOL`,`Tol`,`transportasi`,`expense`,`tol`,!1,[`tol`,`e-toll`,`etoll`,`gerbang tol`]),J(`SERVIS_KENDARAAN`,`Servis kendaraan`,`kendaraan`,`expense`,`bengkel`,!1,[`servis`,`bengkel`,`ganti oli`,`oli`,`tambal ban`,`ban`,`sparepart`,`servis motor`,`servis mobil`,`derek`,`towing`,`aki`,`helm`,`cuci motor`,`cuci mobil`]),J(`PAJAK_KENDARAAN`,`Pajak & STNK kendaraan`,`kendaraan`,`expense`,`stnk`,!1,[`pajak motor`,`pajak mobil`,`stnk`,`samsat`,`perpanjang stnk`,`bpkb`,`balik nama`,`cek fisik`]),J(`LISTRIK`,`Listrik & token PLN`,`tagihan`,`expense`,`listrik`,!0,[`listrik`,`token listrik`,`pln`,`token pln`,`tagihan listrik`]),J(`AIR_PDAM`,`Air PDAM`,`tagihan`,`expense`,`air`,!0,[`pdam`,`air`,`tagihan air`,`pam`]),J(`PULSA_KUOTA`,`Pulsa & kuota`,`digital`,`expense`,`pulsa`,!0,[`pulsa`,`kuota`,`paket data`,`telkomsel`,`indosat`,`xl`,`tri`,`smartfren`,`by.u`]),J(`INTERNET_WIFI`,`Internet & WiFi rumah`,`digital`,`expense`,`internet`,!0,[`wifi`,`indihome`,`internet`,`biznet`,`first media`,`myrepublic`]),J(`LANGGANAN_DIGITAL`,`Langganan digital`,`digital`,`expense`,`recurring`,!1,[`langganan`,`subscription`,`streaming`,`musik`,`cloud`,`aplikasi berbayar`]),J(`IURAN_LINGKUNGAN`,`Iuran lingkungan & sampah`,`tagihan`,`expense`,`tong-sampah`,!0,[`iuran`,`sampah`,`keamanan`,`rt`,`rw`,`satpam`,`kebersihan`]),J(`SEWA_KOS`,`Kos & kontrakan`,`rumah`,`expense`,`kos`,!0,[`kos`,`kost`,`kontrakan`,`sewa rumah`,`sewa kamar`,`ngekos`]),J(`CICILAN_KPR`,`Cicilan KPR`,`rumah`,`expense`,`rumah`,!0,[`kpr`,`cicilan rumah`,`angsuran rumah`]),J(`PERBAIKAN_RUMAH`,`Perbaikan & renovasi`,`rumah`,`expense`,`palu`,!1,[`renovasi`,`perbaikan rumah`,`tukang`,`cat`,`semen`,`bocor`]),J(`PBB`,`PBB & pajak rumah`,`rumah`,`expense`,`pbb`,!1,[`pbb`,`pajak bumi`,`pajak rumah`]),J(`ART_ASISTEN`,`Asisten rumah tangga`,`rumah`,`expense`,`sapu`,!1,[`art`,`asisten rumah`,`pembantu`,`baby sitter`,`bibi`]),J(`BPJS_KESEHATAN`,`BPJS & asuransi kesehatan`,`kesehatan`,`expense`,`bpjs`,!0,[`bpjs`,`iuran bpjs`,`asuransi kesehatan`,`premi kesehatan`]),J(`BEROBAT`,`Dokter & rumah sakit`,`kesehatan`,`expense`,`klinik`,!0,[`dokter`,`rumah sakit`,`klinik`,`puskesmas`,`berobat`,`periksa`,`rawat`]),J(`OBAT_APOTEK`,`Obat & apotek`,`kesehatan`,`expense`,`apotek`,!0,[`obat`,`apotek`,`vitamin`,`resep`]),J(`PERAWATAN_GIGI`,`Perawatan gigi`,`kesehatan`,`expense`,`gigi`,!1,[`gigi`,`dokter gigi`,`behel`,`tambal gigi`]),J(`SPP_SEKOLAH`,`SPP & biaya sekolah`,`pendidikan`,`expense`,`sekolah`,!0,[`spp`,`sekolah`,`uang sekolah`,`iuran sekolah`,`seragam`,`buku sekolah`]),J(`KULIAH`,`Kuliah & UKT`,`pendidikan`,`expense`,`universitas`,!0,[`kuliah`,`ukt`,`semester`,`kampus`,`wisuda`]),J(`LES_KURSUS`,`Les & kursus`,`pendidikan`,`expense`,`bimbel`,!1,[`les`,`kursus`,`bimbel`,`privat`,`pelatihan`,`sertifikasi`]),J(`ALAT_SEKOLAH`,`Alat tulis & buku`,`pendidikan`,`expense`,`alat-tulis`,!1,[`alat tulis`,`buku`,`atk`,`fotokopi`,`print`]),J(`UANG_ANAK`,`Uang saku anak`,`anak`,`expense`,`dompet`,!0,[`uang saku`,`jajan anak`,`uang jajan`,`saku anak`]),J(`KIRIM_ORANG_TUA`,`Kiriman untuk keluarga`,`keluarga`,`expense`,`household`,!0,[`kirim orang tua`,`kiriman`,`transfer ibu`,`transfer bapak`,`keluarga di kampung`]),J(`ARISAN`,`Arisan`,`sosial`,`expense`,`arisan`,!1,[`arisan`,`setoran arisan`]),J(`KONDANGAN`,`Kondangan & hajatan`,`sosial`,`expense`,`kondangan`,!1,[`kondangan`,`nikahan`,`hajatan`,`resepsi`,`amplop`,`sumbangan nikah`,`aqiqah`,`khitanan`]),J(`ZAKAT_INFAQ`,`Zakat, infaq & sedekah`,`ibadah`,`expense`,`zakat`,!1,[`zakat`,`infaq`,`infak`,`sedekah`,`shodaqoh`,`fitrah`,`kotak amal`,`persembahan`,`perpuluhan`,`anak yatim`,`panti asuhan`,`santunan`]),J(`THR_ANGPAO`,`THR & angpao`,`sosial`,`expense`,`thr`,!1,[`thr`,`angpao`,`salam tempel`,`hampers`,`parcel`]),J(`DONASI`,`Donasi & bantuan`,`donasi`,`expense`,`kotak-donasi`,!1,[`donasi`,`galang dana`,`bantuan`,`santunan`]),J(`MUDIK`,`Mudik & pulang kampung`,`travel`,`expense`,`mudik`,!1,[`mudik`,`pulang kampung`,`tiket mudik`,`lebaran`]),J(`CICILAN_KENDARAAN`,`Cicilan kendaraan`,`kewajiban`,`expense`,`motor`,!0,[`cicilan motor`,`cicilan mobil`,`angsuran motor`,`leasing`,`adira`,`fif`]),J(`PAYLATER`,`Paylater & kartu kredit`,`utang`,`expense`,`paylater`,!0,[`paylater`,`shopee paylater`,`spaylater`,`kredivo`,`akulaku`,`kartu kredit`,`tagihan kartu`]),J(`PINJAMAN_BANK`,`Cicilan pinjaman`,`utang`,`expense`,`bank`,!0,[`pinjaman`,`kta`,`cicilan bank`,`angsuran pinjaman`,`kur`]),J(`KOPERASI_SIMPAN_PINJAM`,`Koperasi & simpan pinjam`,`utang`,`expense`,`koperasi`,!1,[`koperasi`,`simpan pinjam`,`setoran koperasi`]),J(`UTANG_PRIBADI`,`Bayar utang ke orang`,`utang`,`expense`,`orang`,!0,[`bayar utang`,`lunasi utang`,`utang teman`,`pinjam teman`]),J(`PAJAK_PENGHASILAN`,`Pajak penghasilan`,`pajak`,`expense`,`pajak`,!0,[`pph`,`pajak penghasilan`,`spt`,`pajak tahunan`]),J(`TABUNGAN`,`Tabungan`,`simpanan`,`expense`,`celengan`,!1,[`nabung`,`tabungan`,`menabung`,`setor tabungan`]),J(`DANA_DARURAT`,`Dana darurat`,`simpanan`,`expense`,`protected`,!1,[`dana darurat`,`emergency fund`]),J(`EMAS`,`Emas & logam mulia`,`simpanan`,`expense`,`emas`,!1,[`emas`,`logam mulia`,`antam`,`beli emas`]),J(`INVESTASI_PASAR`,`Investasi pasar modal`,`simpanan`,`expense`,`investasi`,!1,[`reksadana`,`reksa dana`,`saham`,`obligasi`,`sbn`,`orikeuangan`,`investasi`]),J(`ASURANSI`,`Asuransi & proteksi`,`simpanan`,`expense`,`asuransi`,!1,[`asuransi`,`premi`,`unit link`,`proteksi`]),J(`QURBAN_HAJI`,`Qurban, haji & umroh`,`simpanan`,`expense`,`kambing`,!1,[`qurban`,`kurban`,`haji`,`umroh`,`tabungan haji`]),J(`HIBURAN`,`Hiburan`,`hiburan`,`expense`,`hiburan`,!1,[`bioskop`,`nonton`,`game`,`konser`,`hiburan`,`karaoke`]),J(`OLAHRAGA`,`Olahraga`,`olahraga`,`expense`,`olahraga`,!1,[`gym`,`olahraga`,`fitness`,`futsal`,`badminton`,`renang`,`lari`]),J(`PAKAIAN`,`Fashion`,`fashion`,`expense`,`pakaian`,!1,[`baju`,`pakaian`,`celana`,`sepatu`,`sandal`,`tas`,`jilbab`,`hijab`]),J(`PERAWATAN_DIRI`,`Perawatan diri`,`perawatan`,`expense`,`salon`,!1,[`salon`,`potong rambut`,`barbershop`,`skincare`,`spa`,`facial`]),J(`LAUNDRY`,`Laundry`,`rumah`,`expense`,`laundry`,!1,[`laundry`,`cuci baju`,`setrika`]),J(`GADGET`,`Gadget & elektronik`,`belanja`,`expense`,`gadget`,!1,[`hp`,`handphone`,`laptop`,`gadget`,`elektronik`,`charger`,`headset`]),J(`LIBURAN`,`Travel`,`travel`,`expense`,`koper`,!1,[`liburan`,`wisata`,`jalan-jalan`,`hotel`,`tiket pesawat`,`healing`,`staycation`]),J(`HEWAN_PELIHARAAN`,`Hewan peliharaan`,`hewan`,`expense`,`peliharaan`,!1,[`kucing`,`anjing`,`pakan`,`hewan`,`vet`,`grooming`]),J(`ROKOK`,`Rokok & tembakau`,`hiburan`,`expense`,`rokok`,!1,[`rokok`,`sebat`,`vape`,`tembakau`]),J(`MODAL_USAHA`,`Modal & stok usaha`,`usaha`,`expense`,`gudang`,!1,[`modal`,`stok`,`kulakan`,`bahan baku`,`restock`]),J(`OPERASIONAL_USAHA`,`Operasional usaha`,`usaha`,`expense`,`mesin-produksi`,!1,[`sewa lapak`,`gaji karyawan`,`operasional`,`packing`,`ongkir jualan`]),J(`PERALATAN_KERJA`,`Peralatan kerja`,`usaha`,`expense`,`meja-kerja`,!1,[`peralatan kerja`,`alat kerja`,`software`,`domain`,`hosting`]),J(`PUPUK_TANI`,`Pupuk, bibit & tani`,`usaha`,`expense`,`pupuk`,!1,[`pupuk`,`bibit`,`benih`,`pestisida`,`traktor`,`sawah`]),J(`PAKAN_TERNAK`,`Pakan ternak`,`usaha`,`expense`,`ternak`,!1,[`pakan`,`ternak`,`ayam`,`kambing`,`sapi`,`vaksin ternak`]),J(`GAJI`,`Gaji`,`pemasukan`,`income`,`gaji`,!1,[`gaji`,`gajian`,`payroll`,`upah`,`salary`]),J(`BONUS_THR_MASUK`,`Bonus & THR diterima`,`pemasukan`,`income`,`piala`,!1,[`bonus`,`thr`,`insentif`,`komisi`,`tunjangan`]),J(`USAHA_PENJUALAN`,`Hasil usaha & jualan`,`pemasukan`,`income`,`etalase`,!1,[`jualan`,`omzet`,`penjualan`,`laba`,`untung`,`hasil dagang`,`omzet warung`,`penjualan harian`,`hasil jualan makanan`,`pencairan gofood`,`pencairan grabfood`,`pencairan shopeefood`,`pesanan katering`]),J(`FREELANCE_MASUK`,`Freelance & proyek`,`pemasukan`,`income`,`freelance`,!1,[`freelance`,`proyek`,`honor`,`fee`,`part time`,`side job`]),J(`PANEN`,`Hasil panen & ternak`,`pemasukan`,`income`,`panen`,!1,[`panen`,`hasil panen`,`jual gabah`,`jual ternak`,`hasil kebun`]),J(`SEWA_MASUK`,`Pendapatan sewa`,`pemasukan`,`income`,`aset-properti`,!1,[`sewa masuk`,`uang sewa`,`hasil kos`,`kontrakan masuk`]),J(`BUNGA_IMBAL_HASIL`,`Bunga & imbal hasil`,`pemasukan`,`income`,`aset-pendapatan-tetap`,!1,[`bunga`,`dividen`,`imbal hasil`,`kupon`,`bagi hasil`]),J(`PEMBERIAN`,`Kiriman & pemberian`,`pemasukan`,`income`,`terima-uang`,!1,[`dikasih`,`hadiah`,`pemberian`,`kiriman orang tua`,`angpao masuk`,`kiriman bulanan`,`transfer orang tua`]),J(`PENGEMBALIAN`,`Pengembalian`,`pemasukan`,`income`,`receivable`,!1,[`refund`,`pengembalian`,`cashback`,`dikembalikan`,`bayar utang ke saya`]),J(`PENJUALAN_BARANG`,`Jual barang pribadi`,`pemasukan`,`income`,`label-harga`,!1,[`jual hp`,`jual barang`,`preloved`,`lelang`]),J(`BIAYA_ADMIN`,`Biaya admin & transfer`,`lainnya`,`expense`,`transfer`,!1,[`admin`,`biaya transfer`,`biaya admin`,`denda`,`materai`]),J(`LAINNYA`,`Lainnya`,`lainnya`,`any`,`lainnya`,!1,[`lainnya`,`lain-lain`]),J(`MAKAN_KANTIN`,`Makan kantin & kantor`,`makan`,`expense`,`rantang`,!1,[`kantin`,`makan kantor`,`katering kantor`]),J(`JAJANAN_PASAR`,`Jajanan pasar & kaki lima`,`makan`,`expense`,`sate`,!1,[`jajanan pasar`,`kaki lima`,`gorengan pinggir jalan`,`street food`]),J(`BAKERY_DESSERT`,`Roti, kue & dessert`,`makan`,`expense`,`bakery`,!1,[`roti`,`bakery`,`kue`,`donat`,`dessert`,`es krim`]),J(`CATERING`,`Katering & makan acara`,`makan`,`expense`,`katering`,!1,[`katering`,`catering`,`nasi kotak`,`makan acara`,`prasmanan`]),J(`FOOD_COURT`,`Food court & mal`,`makan`,`expense`,`mie`,!1,[`food court`,`foodcourt`]),J(`MINUMAN_RINGAN`,`Minuman & snack kemasan`,`makan`,`expense`,`air-mineral`,!1,[`snack`,`minuman kemasan`,`air mineral botol`]),J(`DETERJEN_KEBERSIHAN`,`Deterjen & bahan pembersih`,`belanja`,`expense`,`deterjen`,!0,[`deterjen`,`sabun cuci`,`pembersih lantai`,`pewangi`,`karbol`]),J(`TOILETRIES`,`Sabun, sampo & perawatan mandi`,`belanja`,`expense`,`sampo`,!0,[`sabun mandi`,`sampo`,`pasta gigi`,`toiletries`]),J(`TISU_KERTAS`,`Tisu & produk kertas`,`belanja`,`expense`,`tisu`,!1,[`tisu`,`tissue`,`tisu gulung`]),J(`KEBUTUHAN_BAYI`,`Kebutuhan bayi`,`anak`,`expense`,`perlengkapan-bayi`,!0,[`popok`,`diapers`,`susu formula`,`perlengkapan bayi`,`bedak bayi`]),J(`PEMBALUT_FEMININE`,`Pembalut & perawatan kewanitaan`,`belanja`,`expense`,`pembalut`,!0,[`pembalut`,`pantyliner`,`menstrual cup`]),J(`FROZEN_FOOD`,`Frozen food & makanan beku`,`belanja`,`expense`,`makanan-beku`,!1,[`frozen food`,`nugget`,`sosis beku`,`makanan beku`]),J(`BELANJA_ONLINE`,`Belanja online umum`,`belanja`,`expense`,`belanja-online`,!1,[`belanja online`,`marketplace`,`checkout online`]),J(`TAKSI_KONVENSIONAL`,`Taksi konvensional`,`transportasi`,`expense`,`taksi`,!1,[`taksi`,`argo`,`bluebird`]),J(`CHARGING_EV`,`Isi daya kendaraan listrik`,`kendaraan`,`expense`,`ev-charge`,!1,[`charging mobil listrik`,`swap baterai`,`spklu`]),J(`KERETA_ANTARKOTA`,`Kereta antarkota`,`transportasi`,`expense`,`kereta`,!1,[`kereta api`,`tiket kereta`,`whoosh`,`kereta cepat`]),J(`PESAWAT`,`Tiket pesawat`,`transportasi`,`expense`,`pesawat`,!1,[`pesawat`,`tiket pesawat`,`penerbangan`,`bagasi pesawat`]),J(`KAPAL_FERRY`,`Kapal & ferry`,`transportasi`,`expense`,`kapal`,!1,[`kapal`,`ferry`,`penyeberangan`]),J(`CUCI_KENDARAAN`,`Cuci kendaraan`,`kendaraan`,`expense`,`cuci-mobil`,!1,[`cuci mobil`,`cuci motor`,`steam motor`]),J(`SEWA_KENDARAAN`,`Sewa kendaraan`,`kendaraan`,`expense`,`mobil`,!1,[`rental mobil`,`sewa motor`,`rental kendaraan`,`sewa mobil`,`rental`,`sewa sepeda motor`]),J(`ASURANSI_KENDARAAN`,`Asuransi kendaraan`,`kendaraan`,`expense`,`helm`,!1,[`asuransi mobil`,`asuransi motor`]),J(`SIM_SURAT_KENDARAAN`,`SIM & surat kendaraan`,`kendaraan`,`expense`,`kartu-nama`,!1,[`perpanjang sim`,`bikin sim`,`balik nama kendaraan`]),J(`KIRIM_BARANG`,`Kirim barang & kurir`,`transportasi`,`expense`,`troli-barang`,!1,[`ongkir`,`jne`,`j&t`,`sicepat`,`kurir`,`paket kirim`]),J(`GAS_PGN`,`Gas PGN`,`tagihan`,`expense`,`pipa-air`,!0,[`pgn`,`gas rumah`,`gas pipa`]),J(`PASCABAYAR`,`Telepon pascabayar`,`tagihan`,`expense`,`telepon`,!1,[`pascabayar`,`halo`,`tagihan kartu telepon`]),J(`TV_KABEL`,`TV kabel & satelit`,`digital`,`expense`,`parabola`,!1,[`tv kabel`,`parabola`,`indihome tv`]),J(`STREAMING_VIDEO`,`Streaming film & video`,`digital`,`expense`,`tv`,!1,[`netflix`,`disney+`,`prime video`,`vidio`,`streaming film`]),J(`STREAMING_MUSIK`,`Streaming musik`,`digital`,`expense`,`headphone`,!1,[`spotify`,`joox`,`apple music`,`streaming musik`]),J(`CLOUD_SOFTWARE`,`Cloud & aplikasi berlangganan`,`digital`,`expense`,`awan`,!1,[`icloud`,`google one`,`dropbox`,`langganan aplikasi`]),J(`IURAN_SAMPAH`,`Iuran sampah & keamanan`,`tagihan`,`expense`,`cctv`,!1,[`iuran sampah`,`iuran keamanan`,`satpam`,`ronda`]),J(`KONTRAKAN`,`Kontrakan & sewa rumah`,`rumah`,`expense`,`kunci-rumah`,!0,[`kontrakan`,`sewa rumah`,`ngontrak`]),J(`DEPOSIT_SEWA`,`Deposit sewa`,`rumah`,`expense`,`brankas`,!1,[`deposit sewa`,`uang jaminan sewa`]),J(`RENOVASI`,`Renovasi & tukang`,`rumah`,`expense`,`roller-cat`,!1,[`renovasi`,`tukang`,`bahan bangunan`,`semen`,`cat rumah`]),J(`IPL_APARTEMEN`,`IPL & service charge`,`rumah`,`expense`,`apartemen`,!0,[`ipl`,`service charge`,`iuran apartemen`,`maintenance apartemen`,`sinking fund`]),J(`PEST_CONTROL`,`Pest control & fogging`,`rumah`,`expense`,`semprot`,!1,[`pest control`,`fogging`,`basmi rayap`,`anti nyamuk jasa`]),J(`PERALATAN_DAPUR`,`Peralatan dapur & pecah belah`,`rumah`,`expense`,`peralatan-dapur`,!1,[`panci`,`wajan`,`piring`,`gelas`,`peralatan dapur`]),J(`HOME_APPLIANCE`,`Alat rumah tangga elektronik`,`rumah`,`expense`,`kulkas`,!1,[`kulkas`,`mesin cuci`,`rice cooker`,`kipas angin`,`ac rumah`]),J(`PERBAIKAN_ELEKTRONIK`,`Servis alat rumah tangga`,`rumah`,`expense`,`obeng`,!1,[`servis kulkas`,`servis ac`,`servis mesin cuci`]),J(`TANAMAN_KEBUN`,`Tanaman & kebun`,`rumah`,`expense`,`pot-tanaman`,!1,[`tanaman hias`,`pot`,`pupuk tanaman`,`berkebun`]),J(`PINDAHAN`,`Pindahan rumah`,`rumah`,`expense`,`truk`,!1,[`pindahan`,`jasa pindahan`,`angkut barang pindah`]),J(`BABYSITTER`,`Pengasuh anak`,`rumah`,`expense`,`bayi`,!1,[`babysitter`,`pengasuh`,`suster anak`]),J(`ASURANSI_KESEHATAN`,`Asuransi kesehatan swasta`,`kesehatan`,`expense`,`medical-checkup`,!0,[`asuransi kesehatan`,`premi kesehatan`]),J(`RAWAT_INAP`,`Rawat inap & rumah sakit`,`kesehatan`,`expense`,`ranjang-rs`,!1,[`rawat inap`,`opname`,`kamar rumah sakit`]),J(`IGD_DARURAT`,`IGD & gawat darurat`,`kesehatan`,`expense`,`ambulans`,!1,[`igd`,`ugd`,`gawat darurat`,`ambulans`]),J(`VITAMIN_SUPLEMEN`,`Vitamin & suplemen`,`kesehatan`,`expense`,`kapsul`,!1,[`vitamin`,`suplemen`,`madu`,`imboost`]),J(`LABORATORIUM`,`Laboratorium & medical check-up`,`kesehatan`,`expense`,`laboratorium`,!1,[`lab`,`cek darah`,`medical check up`,`rontgen`,`usg`]),J(`VAKSIN_IMUNISASI`,`Vaksin & imunisasi`,`kesehatan`,`expense`,`vaksin`,!1,[`vaksin`,`imunisasi`,`suntik vaksin`]),J(`FISIOTERAPI`,`Fisioterapi & rehabilitasi`,`kesehatan`,`expense`,`fisioterapi`,!1,[`fisioterapi`,`terapi`,`rehab medik`]),J(`KESEHATAN_MENTAL`,`Psikolog & kesehatan mental`,`kesehatan`,`expense`,`psikologi`,!1,[`psikolog`,`psikiater`,`konseling`,`terapi mental`]),J(`KACAMATA_MATA`,`Mata, kacamata & lensa`,`kesehatan`,`expense`,`kacamata`,!1,[`kacamata`,`softlens`,`lensa kontak`,`periksa mata`]),J(`KEHAMILAN_PERSALINAN`,`Kehamilan & persalinan`,`kesehatan`,`expense`,`kehamilan`,!1,[`obgyn`,`kandungan`,`persalinan`,`melahirkan`,`bidan`]),J(`ALAT_KESEHATAN`,`Alat kesehatan`,`kesehatan`,`expense`,`tensimeter`,!1,[`tensimeter`,`kursi roda`,`termometer`,`nebulizer`]),J(`JAMU_HERBAL`,`Jamu & herbal`,`kesehatan`,`expense`,`madu`,!1,[`jamu`,`herbal`,`obat tradisional`]),J(`PAUD_DAYCARE`,`PAUD & daycare`,`anak`,`expense`,`balok-susun`,!1,[`paud`,`daycare`,`playgroup`,`tk`]),J(`UANG_PANGKAL`,`Uang pangkal & pendaftaran`,`pendidikan`,`expense`,`formulir`,!1,[`uang pangkal`,`uang gedung`,`daftar ulang`,`biaya pendaftaran`]),J(`SERAGAM_SEKOLAH`,`Seragam sekolah`,`pendidikan`,`expense`,`seragam`,!1,[`seragam`,`seragam sekolah`,`sepatu sekolah`]),J(`BUKU_PELAJARAN`,`Buku pelajaran`,`pendidikan`,`expense`,`kuliah`,!1,[`buku pelajaran`,`lks`,`buku paket`]),J(`FOTOKOPI_PRINT`,`Fotokopi & cetak`,`pendidikan`,`expense`,`printer`,!1,[`fotokopi`,`print`,`jilid`,`cetak tugas`]),J(`UJIAN_TRYOUT`,`Ujian & tryout`,`pendidikan`,`expense`,`stopwatch`,!1,[`tryout`,`biaya ujian`,`utbk`,`snbt`]),J(`EKSTRAKURIKULER`,`Ekstrakurikuler & study tour`,`pendidikan`,`expense`,`ransel`,!1,[`ekskul`,`study tour`,`karyawisata`]),J(`PESANTREN_ASRAMA`,`Pesantren & asrama`,`pendidikan`,`expense`,`ranjang-susun`,!1,[`pesantren`,`asrama`,`mondok`]),J(`WISUDA_SERTIFIKASI`,`Wisuda & sertifikasi`,`pendidikan`,`expense`,`sertifikat`,!1,[`wisuda`,`toga`,`sertifikasi`,`ujian profesi`]),J(`KURSUS_ONLINE`,`Kursus online & pelatihan`,`pendidikan`,`expense`,`webcam`,!1,[`kursus online`,`webinar`,`pelatihan`,`bootcamp`]),J(`HADIAH_KADO`,`Hadiah & kado`,`sosial`,`expense`,`hadiah`,!1,[`kado`,`hadiah ulang tahun`,`hampers`,`parcel`]),J(`UANG_DUKA`,`Uang duka & pemakaman`,`sosial`,`expense`,`pemakaman`,!1,[`uang duka`,`melayat`,`pemakaman`,`takziah`]),J(`IURAN_ORGANISASI`,`Iuran komunitas & organisasi`,`sosial`,`expense`,`meja-rapat`,!1,[`iuran organisasi`,`iuran komunitas`,`iuran rt`]),J(`PERSEMBAHAN_IBADAH`,`Persembahan & perpuluhan`,`ibadah`,`expense`,`sedekah`,!1,[`persembahan`,`perpuluhan`,`kolekte`]),J(`MERAWAT_ORANG_TUA`,`Perawatan orang tua`,`keluarga`,`expense`,`lansia`,!1,[`perawat lansia`,`panti`,`biaya orang tua`]),J(`KUMPUL_KELUARGA`,`Kumpul keluarga`,`keluarga`,`expense`,`kue-ulang-tahun`,!1,[`family gathering`,`reuni keluarga`,`kumpul keluarga`]),J(`KARTU_KREDIT`,`Tagihan kartu kredit`,`utang`,`expense`,`kartu`,!1,[`kartu kredit`,`tagihan cc`,`annual fee kartu`]),J(`DENDA_KETERLAMBATAN`,`Denda & biaya keterlambatan`,`pajak`,`expense`,`denda`,!1,[`denda telat`,`late fee`,`denda tilang`]),J(`KTA_KUR`,`KTA & KUR`,`utang`,`expense`,`kredit`,!1,[`kta`,`kur`,`kredit tanpa agunan`]),J(`PEGADAIAN`,`Pegadaian & gadai`,`utang`,`expense`,`perhiasan`,!1,[`pegadaian`,`gadai`,`tebus gadai`]),J(`PINJAMAN_FINTECH`,`Pinjaman online`,`utang`,`expense`,`pinjol`,!1,[`pinjol`,`pinjaman online`,`cicilan fintech`]),J(`CICILAN_ELEKTRONIK`,`Cicilan elektronik & barang`,`kewajiban`,`expense`,`laptop`,!1,[`cicilan hp`,`cicilan elektronik`,`kredit barang`]),J(`REKSA_DANA`,`Reksa dana`,`simpanan`,`expense`,`aset-reksadana`,!1,[`reksadana`,`reksa dana`]),J(`SAHAM`,`Saham`,`simpanan`,`expense`,`aset-saham`,!1,[`saham`,`beli saham`,`ipo`]),J(`OBLIGASI_SBN`,`Obligasi & SBN`,`simpanan`,`expense`,`aset-obligasi`,!1,[`obligasi`,`sbn`,`sukuk`,`ori`]),J(`KRIPTO`,`Kripto`,`simpanan`,`expense`,`aset-kripto`,!1,[`kripto`,`crypto`,`bitcoin`]),J(`DANA_PENSIUN`,`Dana pensiun & DPLK`,`simpanan`,`expense`,`aset-dana-pensiun`,!1,[`dplk`,`dana pensiun`,`jht`]),J(`SINKING_FUND`,`Sinking fund tagihan tahunan`,`simpanan`,`expense`,`aset-tabungan`,!1,[`sinking fund`,`tabungan tahunan`]),J(`BIOSKOP`,`Bioskop`,`hiburan`,`expense`,`bioskop`,!1,[`bioskop`,`nonton`,`xxi`,`cinema xxi`,`cgv`,`cinepolis`,`flix`,`tiket film`]),J(`KARAOKE`,`Karaoke`,`hiburan`,`expense`,`karaoke`,!1,[`karaoke`,`ktv`]),J(`KONSER_EVENT`,`Konser, festival & event`,`hiburan`,`expense`,`konser`,!1,[`konser`,`festival`,`tiket event`,`pensi`]),J(`TAMAN_HIBURAN`,`Taman hiburan & wisata dalam kota`,`hiburan`,`expense`,`perosotan`,!1,[`dufan`,`waterpark`,`theme park`,`taman hiburan`,`museum`]),J(`GAME_TOPUP`,`Game & top-up`,`hiburan`,`expense`,`game`,!1,[`top up game`,`voucher game`,`diamond ml`,`uc pubg`,`steam`]),J(`ARCADE_BILIAR`,`Arcade, biliar & bowling`,`hiburan`,`expense`,`biliar`,!1,[`timezone`,`biliar`,`bowling`,`arcade`,`warnet`,`billiard`]),J(`BARBERSHOP`,`Barbershop & potong rambut`,`perawatan`,`expense`,`barber`,!1,[`barbershop`,`potong rambut`,`cukur`,`pangkas rambut`]),J(`SKINCARE_KOSMETIK`,`Skincare & kosmetik`,`perawatan`,`expense`,`skincare`,!1,[`skincare`,`kosmetik`,`make up`,`serum`,`sunscreen`,`makeup`]),J(`SPA_PIJAT`,`Spa, pijat & refleksi`,`perawatan`,`expense`,`spa`,!1,[`spa`,`pijat`,`refleksi`,`massage`,`urut`]),J(`PARFUM_GROOMING`,`Parfum & grooming`,`perawatan`,`expense`,`parfum`,!1,[`parfum`,`minyak wangi`,`grooming`]),J(`SEPATU_TAS`,`Sepatu, tas & aksesori`,`fashion`,`expense`,`heels`,!1,[`sepatu`,`sandal`,`tas`,`dompet`,`aksesori`]),J(`HIJAB_BUSANA`,`Hijab & busana muslim`,`fashion`,`expense`,`mukena`,!1,[`hijab`,`kerudung`,`gamis`,`koko`]),J(`JAHIT_PERMAK`,`Jahit & permak`,`fashion`,`expense`,`jahit`,!1,[`jahit`,`permak`,`penjahit`,`vermak`]),J(`GYM_FITNESS`,`Gym & fitness`,`olahraga`,`expense`,`gym`,!1,[`gym`,`fitness`,`membership gym`,`yoga`,`pilates`]),J(`SEWA_LAPANGAN`,`Sewa lapangan & olahraga bersama`,`olahraga`,`expense`,`bulutangkis`,!1,[`futsal`,`badminton`,`sewa lapangan`,`tenis`,`padel`]),J(`PERLENGKAPAN_OLAHRAGA`,`Perlengkapan olahraga`,`olahraga`,`expense`,`sepatu-lari`,!1,[`sepatu lari`,`raket`,`jersey`,`alat olahraga`]),J(`BUKU_HOBI`,`Buku & hobi`,`hiburan`,`expense`,`kamera`,!1,[`buku bacaan`,`komik`,`novel`,`hobi`,`alat musik`,`kamera`]),J(`HOTEL_PENGINAPAN`,`Hotel & penginapan`,`travel`,`expense`,`hotel`,!1,[`hotel`,`penginapan`,`villa`,`homestay`,`staycation`]),J(`OLEH_OLEH`,`Oleh-oleh & suvenir`,`travel`,`expense`,`tas`,!1,[`oleh-oleh`,`suvenir`,`buah tangan`]),J(`DOKTER_HEWAN`,`Dokter hewan & vaksin hewan`,`hewan`,`expense`,`dokter-hewan`,!1,[`dokter hewan`,`vet`,`vaksin kucing`,`steril kucing`]),J(`PERLENGKAPAN_HEWAN`,`Makanan & perlengkapan hewan`,`hewan`,`expense`,`pakan-hewan`,!1,[`makanan kucing`,`pasir kucing`,`dog food`,`grooming hewan`]),J(`STOK_KULAKAN`,`Stok & kulakan`,`usaha`,`expense`,`kontainer`,!1,[`kulakan`,`stok barang`,`bahan baku`,`restock`]),J(`PACKAGING_LABEL`,`Kemasan & label`,`usaha`,`expense`,`kemasan`,!1,[`packaging`,`kemasan`,`bubble wrap`,`label produk`]),J(`IKLAN_MARKETING`,`Iklan & pemasaran`,`usaha`,`expense`,`iklan`,!1,[`iklan`,`ads`,`facebook ads`,`endorse`,`promosi`,`foto menu`,`foto produk`]),J(`BIAYA_MARKETPLACE`,`Biaya marketplace & pembayaran`,`usaha`,`expense`,`rak-toko`,!1,[`biaya marketplace`,`fee admin toko`,`biaya payment gateway`]),J(`SEWA_TEMPAT_USAHA`,`Sewa toko & lapak`,`usaha`,`expense`,`kios`,!1,[`sewa toko`,`sewa lapak`,`sewa kios`,`coworking`]),J(`GAJI_PEGAWAI`,`Gaji pegawai & freelancer`,`usaha`,`expense`,`seragam-kerja`,!1,[`gaji karyawan`,`upah pegawai`,`bayar freelancer`,`gaji koki`,`gaji barista`,`upah kru`,`gaji pelayan`]),J(`JASA_PROFESIONAL`,`Jasa profesional & legal`,`usaha`,`expense`,`legal`,!1,[`akuntan`,`notaris usaha`,`konsultan`,`jasa hukum`]),J(`PERIZINAN_USAHA`,`Perizinan & pajak usaha`,`usaha`,`expense`,`izin-usaha`,!1,[`izin usaha`,`nib`,`pajak usaha`,`pbb usaha`]),J(`SOFTWARE_USAHA`,`Software & hosting usaha`,`usaha`,`expense`,`rakit-pc`,!1,[`hosting`,`domain`,`saas`,`software usaha`]),J(`BIBIT_PESTISIDA`,`Bibit & pestisida`,`usaha`,`expense`,`bibit`,!1,[`bibit`,`benih`,`pestisida`,`obat tanaman`]),J(`OBAT_TERNAK`,`Obat & dokter hewan ternak`,`usaha`,`expense`,`aset-ternak`,!1,[`obat ternak`,`vaksin ternak`,`vitamin ternak`]),J(`ALAT_TANI`,`Alat & sewa alat pertanian`,`usaha`,`expense`,`sekop-taman`,!1,[`alat tani`,`cangkul`,`traktor`,`sewa traktor`]),J(`LEMBUR`,`Lembur`,`pemasukan`,`income`,`jam-tangan`,!1,[`lembur`,`uang lembur`,`overtime`]),J(`TUNJANGAN`,`Tunjangan & insentif`,`pemasukan`,`income`,`medali`,!1,[`tunjangan`,`insentif`,`uang makan`,`uang transport kantor`]),J(`REIMBURSEMENT`,`Reimbursement`,`pemasukan`,`income`,`reimbursement`,!1,[`reimburse`,`reimbursement`,`ganti uang kantor`]),J(`HONOR`,`Honor & royalti`,`pemasukan`,`income`,`stand-mic`,!1,[`honor`,`royalti`,`royalty`,`fee narasumber`]),J(`PENSIUN`,`Pensiun`,`pemasukan`,`income`,`pensiun`,!1,[`pensiun`,`uang pensiun`,`taspen`]),J(`BEASISWA`,`Beasiswa`,`pemasukan`,`income`,`beasiswa`,!1,[`beasiswa`,`scholarship`]),J(`BANSOS`,`Bantuan & beasiswa`,`pemasukan`,`income`,`hampers`,!1,[`bansos`,`blt`,`pkh`,`bantuan pemerintah`,`bantuan`]),J(`KLAIM_ASURANSI`,`Klaim asuransi`,`pemasukan`,`income`,`klaim`,!1,[`klaim asuransi`,`pencairan asuransi`]),J(`CASHBACK`,`Cashback & kupon`,`pemasukan`,`income`,`tiket`,!1,[`cashback`,`kupon`,`voucher balik`]),J(`DIVIDEN`,`Dividen`,`pemasukan`,`income`,`dividen`,!1,[`dividen`,`deviden`]),q_(`KIRIMAN_KELUARGA`,`Kiriman keluarga`,`pemasukan`,`income`,`thr`,!1,[],`PEMBERIAN`),J(`BIAYA_TRANSFER`,`Biaya transfer & top-up`,`lainnya`,`expense`,`e-wallet`,!1,[`biaya transfer`,`biaya top up`,`biaya admin ewallet`,`qris`,`biaya qris`,`e-wallet`,`dompet digital`,`admin bank`]),J(`MATERAI_DOKUMEN`,`Materai & dokumen resmi`,`lainnya`,`expense`,`stempel`,!1,[`materai`,`legalisir`,`akta`,`dokumen resmi`]),J(`PASPOR_VISA`,`Paspor & visa`,`lainnya`,`expense`,`paspor`,!1,[`paspor`,`visa`,`imigrasi`]),J(`JASA_NOTARIS`,`Jasa notaris & legal pribadi`,`lainnya`,`expense`,`tanda-tangan`,!1,[`notaris`,`ppat`,`jasa hukum pribadi`]),J(`BPJS_KETENAGAKERJAAN`,`BPJS Ketenagakerjaan`,`kewajiban`,`expense`,`bpjs-tk`,!1,[`bpjs ketenagakerjaan`,`bpjs tk`,`jht`,`jaminan hari tua`,`jkk`,`jkm`,`jaminan pensiun`]),J(`MENYELENGGARAKAN_HAJAT`,`Hajatan sendiri`,`sosial`,`expense`,`tarub`,!1,[`hajatan sendiri`,`syukuran`,`akikah`,`aqiqah sendiri`,`sunatan`,`khitanan anak`,`lamaran`,`seserahan`,`mahar`,`tumpeng`,`prasmanan`,`baby shower`,`selamatan`]),J(`WAKAF`,`Wakaf`,`ibadah`,`expense`,`wakaf`,!1,[`wakaf`,`wakaf tunai`,`wakaf produktif`]),J(`SEPEDA`,`Sepeda & perlengkapannya`,`olahraga`,`expense`,`sepeda`,!1,[`sepeda`,`gowes`,`rantai sepeda`,`helm sepeda`,`servis sepeda`]),J(`USAHA_KULINER`,`Usaha kuliner`,`kuliner`,`expense`,`gerobak`,!1,[`usaha kuliner`,`usaha makanan`,`jualan makanan`,`fnb`,`kedai`,`belanja warung`]),J(`KULINER_BAHAN_SEGAR`,`Bahan segar dapur`,`kuliner`,`expense`,`daging`,!1,[`bahan segar`,`bahan baku dapur`,`belanja bahan jualan`,`stok daging`,`stok ayam`,`stok ikan`,`stok sayur`]),J(`KULINER_BAHAN_KERING`,`Bahan kering & bumbu`,`kuliner`,`expense`,`cobek`,!1,[`bahan kering`,`stok tepung`,`stok minyak`,`stok gula`,`stok beras jualan`,`stok bumbu`]),J(`KULINER_BAHAN_MINUMAN`,`Bahan minuman`,`kuliner`,`expense`,`boba`,!1,[`bahan minuman`,`biji kopi`,`bubuk minuman`,`topping minuman`,`stok susu`,`creamer`,`boba pearl`]),J(`KULINER_ES_AIR`,`Es batu & air`,`kuliner`,`expense`,`es-batu`,!1,[`es batu`,`es kristal`,`galon usaha`,`air usaha`]),J(`KULINER_GAS_DAPUR`,`Gas & arang dapur`,`kuliner`,`expense`,`kompor`,!1,[`gas 12 kg`,`elpiji 12 kg`,`arang`,`gas dapur usaha`]),J(`KULINER_KEMASAN`,`Cup, box & alat makan sekali pakai`,`kuliner`,`expense`,`es-teh`,!1,[`cup plastik`,`sedotan`,`thinwall`,`paper bag`,`box makanan`,`kemasan makanan`,`sendok plastik`,`cup sealer`]),J(`KULINER_PERALATAN`,`Peralatan dapur usaha`,`kuliner`,`expense`,`kulkas-display`,!1,[`peralatan dapur usaha`,`freezer`,`chiller`,`mesin kopi`,`wajan besar`,`showcase`]),J(`KULINER_KOMISI_APLIKASI`,`Komisi aplikasi pesan antar`,`kuliner`,`expense`,`komisi-aplikasi`,!1,[`komisi gofood`,`komisi grabfood`,`komisi shopeefood`,`potongan aplikasi`,`gobiz`,`grabmerchant`]),J(`KULINER_KASIR`,`Aplikasi kasir & mesin EDC`,`kuliner`,`expense`,`mesin-edc`,!1,[`aplikasi kasir`,`mesin edc`,`pos kasir`,`moka pos`,`majoo`,`printer struk`]),J(`KULINER_SEWA_EVENT`,`Sewa booth & bazar`,`kuliner`,`expense`,`tenda`,!1,[`sewa booth`,`bazar`,`sewa stand`,`biaya event`,`tenant bazar`]),J(`KULINER_SERTIFIKASI`,`Sertifikat halal, PIRT & BPOM`,`kuliner`,`expense`,`label-pangan`,!1,[`sertifikat halal`,`pirt`,`bpom`,`izin pirt`,`uji lab makanan`])]),Y_=new Map(J_.map(e=>[e.code,e]));Object.freeze({makan:`MAKAN_MINUM`,belanja:`BELANJA_HARIAN`,transportasi:`TRANSPORTASI`,tagihan:`TAGIHAN_UTILITAS`,rumah:`RUMAH_TEMPAT_TINGGAL`,kesehatan:`KESEHATAN_UMUM`,pendidikan:`PENDIDIKAN_UMUM`,keluarga:`KELUARGA_UMUM`,sosial:`SOSIAL_UMUM`,kewajiban:`CICILAN_KEWAJIBAN`,"gaya-hidup":`GAYA_HIDUP_UMUM`,usaha:`KERJA_USAHA`,kuliner:`USAHA_KULINER`,pemasukan:`PEMASUKAN_UMUM`,kendaraan:`KENDARAAN_UMUM`,digital:`DIGITAL_LANGGANAN`,anak:`ANAK_UMUM`,ibadah:`IBADAH_UMUM`,donasi:`DONASI_UMUM`,hiburan:`HIBURAN`,olahraga:`OLAHRAGA`,fashion:`PAKAIAN`,perawatan:`PERAWATAN_DIRI`,travel:`LIBURAN`,hewan:`HEWAN_PELIHARAAN`,utang:`UTANG_UMUM`,pajak:`PAJAK_ADMINISTRASI`}),Ag().refine(e=>Y_.has(e)||/^CUSTOM_[A-Z0-9_]{16,64}$/.test(e),{message:`unknown category`});function X_(e){let t=Y_.get(e);return t?.replacedBy?Y_.get(t.replacedBy)??t:t}Object.freeze(`TRANSPORTASI.BELANJA_HARIAN.PAKAIAN.MAKAN_MINUM.RUMAH_TEMPAT_TINGGAL.TAGIHAN_UTILITAS.KESEHATAN_UMUM.PENDIDIKAN_UMUM.KELUARGA_UMUM.SOSIAL_UMUM.CICILAN_KEWAJIBAN.GAYA_HIDUP_UMUM.KERJA_USAHA.USAHA_KULINER.KENDARAAN_UMUM.DIGITAL_LANGGANAN.ANAK_UMUM.IBADAH_UMUM.DONASI_UMUM.HIBURAN.OLAHRAGA.PERAWATAN_DIRI.LIBURAN.HEWAN_PELIHARAAN.UTANG_UMUM.PAJAK_ADMINISTRASI`.split(`.`)),Object.freeze([`GAJI`,`BONUS_THR_MASUK`,`USAHA_PENJUALAN`,`FREELANCE_MASUK`,`PEMBERIAN`,`SEWA_MASUK`,`PANEN`,`BUNGA_IMBAL_HASIL`,`PENGEMBALIAN`,`PENJUALAN_BARANG`,`PENSIUN`,`BANSOS`]);const Z_=`1.0.0`,Q_=/^~[A-Za-z0-9_-]{16,64}$/,$_=/^[a-z][a-z0-9-]{0,63}$/,ev=/^[1-9][0-9]*$/,tv=/^[0-9]{4}-(0[1-9]|1[0-2])-([0-2][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]\.[0-9]{3}Z$/,nv=/^([0-9]{4})-(0[1-9]|1[0-2])-([0-2][0-9]|3[01])$/,rv=/^[A-Z][A-Z0-9_]{0,63}$/,iv=/^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/,av=e=>e%4==0&&(e%100!=0||e%400==0),ov=e=>{let t=nv.exec(e);if(!t)return!1;let n=Number(t[1]),r=Number(t[2]);return Number(t[3])<=([31,av(n)?29:28,31,30,31,30,31,31,30,31,30,31][r-1]??0)},sv=[31,28,31,30,31,30,31,31,30,31,30,31],cv=e=>{if(!tv.test(e))return!1;let t=Number(e.slice(0,4)),n=Number(e.slice(5,7));return Number(e.slice(8,10))<=(n===2&&av(t)?29:sv[n-1])},lv=Ag().regex(Q_).transform(e=>e),uv=Ag().regex($_).transform(e=>e),dv=Ag().regex(ev).transform(e=>e),fv=Ag().refine(cv).transform(e=>e),pv=Ag().refine(ov).transform(e=>e);Ag().max(255).refine(e=>{try{return new Intl.DateTimeFormat(`en`,{timeZone:e}).format(0),!0}catch{return!1}});const mv=u_({origin:v_([`manual`,`system`,`import`,`migration`]),actor:v_([`local-user`,`system`]),sourceRef:lv.nullable(),policyVersions:u_({"SYS-MONEY":b_(Z_).optional()}).strict()}).strict(),hv=H_(e=>typeof e==`object`&&!!e&&!Array.isArray(e)&&[Object.prototype,null].includes(Object.getPrototypeOf(e))),gv=u_({id:lv,entityType:uv,scopeId:lv,createdAt:fv,updatedAt:fv,recordVersion:dv,lifecycle:v_([`active`,`deleted`]),deletedAt:fv.nullable(),provenance:mv,payload:hv}).strict().superRefine((e,t)=>{e.updatedAt<e.createdAt&&t.addIssue({code:`custom`,message:`updatedAt precedes createdAt`}),e.lifecycle===`active`!=(e.deletedAt===null)&&t.addIssue({code:`custom`,message:`lifecycle and deletedAt disagree`})}),_v={id:lv,scopeId:lv,createdAt:fv,updatedAt:fv,recordVersion:dv,lifecycle:v_([`active`,`deleted`]),deletedAt:fv.nullable(),provenance:mv},vv=u_({..._v,operationId:lv,entityType:uv,entityId:lv,action:Ag().regex(rv),beforeVersion:dv.nullable(),afterVersion:dv.nullable(),occurredAt:fv,reason:Ag().regex(rv)}).strict().superRefine((e,t)=>{(e.createdAt!==e.updatedAt||e.updatedAt!==e.occurredAt)&&t.addIssue({code:`custom`,message:`audit timestamps disagree`}),(e.recordVersion!==`1`||e.lifecycle!==`active`||e.deletedAt!==null)&&t.addIssue({code:`custom`,message:`audit envelope is not append-only`})}),yv=u_({entityType:uv,id:lv,record:gv.nullable()}).strict(),bv=u_({..._v,operationId:lv,status:v_([`active`,`consumed`,`invalidated`]),priorStates:c_(yv).min(1).max(64),relationshipRepair:u_({strategyVersion:b_(`1`),affectedIds:c_(lv).min(1).max(64)}).strict()}).strict().superRefine((e,t)=>{let n=e.priorStates.map(e=>`${e.entityType}\u0000${e.id}`),r=e.priorStates.map(e=>e.id);(new Set(n).size!==n.length||new Set(e.relationshipRepair.affectedIds).size!==e.relationshipRepair.affectedIds.length)&&t.addIssue({code:`custom`,message:`duplicate undo identity`}),(new Set(r).size!==r.length||r.some(t=>!e.relationshipRepair.affectedIds.includes(t))||r.length!==e.relationshipRepair.affectedIds.length)&&t.addIssue({code:`custom`,message:`undo identity sets disagree`});for(let n of e.priorStates)n.record&&(n.record.id!==n.id||n.record.entityType!==n.entityType||n.record.scopeId!==e.scopeId)&&t.addIssue({code:`custom`,message:`undo prior record identity disagrees`})}),xv=u_({key:b_(`database`),createdAt:fv,updatedAt:fv,recordVersion:dv,payload:u_({logicalSchemaVersion:b_(1),dexieSchemaDeclaration:b_(1),nativeIdbVersion:b_(10),registryVersion:b_(`1.0.0`),schemaDigest:b_(`7720c1a5b06151030efa89da5eb7079e7e02d641bd47765522f1bf01e227b344`)}).strict()}).strict().refine(e=>e.updatedAt>=e.createdAt),Sv=u_({key:b_(`database`),createdAt:fv,updatedAt:fv,recordVersion:dv,payload:u_({logicalSchemaVersion:b_(2),dexieSchemaDeclaration:b_(2),nativeIdbVersion:b_(20),registryVersion:b_(`2.0.0`),schemaDigest:b_(`3e9e9cfe09bbbd29c86f49e16e060585d8a9b608ade4645a69f8b049ac5f9a3a`)}).strict()}).strict().refine(e=>e.updatedAt>=e.createdAt),Cv=u_({key:b_(`money-policy`),createdAt:fv,updatedAt:fv,recordVersion:dv,payload:u_({policyId:b_(`SYS-MONEY`),policyVersion:b_(Z_)}).strict()}).strict().refine(e=>e.updatedAt>=e.createdAt);m_(`key`,[xv,Cv]),m_(`key`,[Sv,Cv]),u_({scopeId:lv,entityType:uv,lifecycle:v_([`active`,`deleted`]),order:v_([`updatedAt-id-ascending`,`updatedAt-id-descending`]),limit:Qg().int().min(1).max(100),cursor:u_({updatedAt:fv,id:lv}).strict().nullable()}).strict();const wv=u_({entityType:uv,id:lv,recordVersion:dv}).strict(),Tv=u_({kind:v_([`create`,`replace`,`soft-delete`]),entityType:uv,id:lv,record:gv}).strict();u_({operationId:lv,scopeId:lv,expectedVersions:c_(wv).max(64),recordChanges:c_(Tv).min(1).max(64),auditEvents:c_(vv).min(1).max(64),undoToken:bv.optional()}).strict();const Ev=[`VALIDATION`,`CONFLICT`,`NOT_FOUND`,`STORAGE_UNAVAILABLE`,`QUOTA_EXCEEDED`,`MIGRATION_REQUIRED`,`INVARIANT`,`CANCELLED`],Dv=[`invalid-input`,`stale-version`,`duplicate`,`missing`,`blocked`,`versionchange`,`quota`,`corrupt-record`,`unsupported-schema`,`migration-failed`,`unavailable`,`cancelled`,`unknown`],Ov=Object.freeze({"invalid-input":!1,"stale-version":!0,duplicate:!1,missing:!1,blocked:!0,versionchange:!0,quota:!1,"corrupt-record":!1,"unsupported-schema":!1,"migration-failed":!0,unavailable:!0,cancelled:!0,unknown:!1});u_({code:v_(Ev),correlationId:Ag().regex(/^err_[A-Za-z0-9_-]{16,64}$/),reason:v_(Dv),retryable:n_(),appVersion:Ag().max(64).regex(iv),supportedSchemaVersion:Qg().int().min(1).max(2147483647),observedSchemaVersion:Qg().int().min(0).max(2147483647).optional(),moneyPolicyVersion:b_(Z_).optional()}).strict().superRefine((e,t)=>{e.retryable!==Ov[e.reason]&&t.addIssue({code:`custom`,message:`retryable does not match reason`})}),u_({mode:b_(`read-only-safe-mode`),compatibility:v_([`supported-prior`,`supported-current`]),appVersion:Ag().max(64).regex(iv),supportedSchemaVersion:b_(1),observedSchemaVersion:b_(1),moneyPolicyVersion:b_(Z_)}).strict(),u_({mode:b_(`read-only-safe-mode`),compatibility:v_([`supported-prior`,`supported-current`]),appVersion:Ag().max(64).regex(iv),supportedSchemaVersion:b_(2),observedSchemaVersion:f_([b_(1),b_(2)]),moneyPolicyVersion:b_(Z_)}).strict().superRefine((e,t)=>{e.compatibility===`supported-prior`!=(e.observedSchemaVersion===1)&&t.addIssue({code:`custom`,message:`safe-mode compatibility and observed version disagree`})}),u_({protocolVersion:b_(`1.0.0`),kind:v_([`upgrade-intent`,`close-requested`,`reload-requested`,`blocked-notice`]),targetLogicalSchemaVersion:b_(1),lifecycleGeneration:Ag().regex(/^[1-9][0-9]{0,19}$/)}).strict(),u_({protocolVersion:b_(`1.0.0`),kind:v_([`upgrade-intent`,`close-requested`,`reload-requested`,`blocked-notice`]),targetLogicalSchemaVersion:b_(2),lifecycleGeneration:Ag().regex(/^[1-9][0-9]{0,19}$/)}).strict();const kv={maxDepth:32,maxNodes:5e4,maxBytes:1048576,maxObjectProperties:256,maxArrayItems:1e4,maxStringCodePoints:65536};({...kv}),{...kv};const Av={...kv,maxDepth:2,maxNodes:16,maxBytes:256};({...Av}),{...Av};
/**
* @license React
* react-jsx-runtime.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var jv=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),Y=t(((e,t)=>{t.exports=jv()}))();const Mv=Object.freeze({warung:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.6 12.4h16.8a8.4 8.4 0 0 1-16.8 0Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M2.6 20.6h18.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4 8.6c0-1.4 1.6-1.6 1.6-3M13.4 8.6c0-1.8 1.6-2 1.6-3.6`})]}),kopi:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 9.6h12v6.2a4 4 0 0 1-4 4H8.4a4 4 0 0 1-4-4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M16.4 11.4h1.8a2.4 2.4 0 0 1 0 4.8h-1.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4 6.6c0-1.2 1.4-1.4 1.4-2.6M12.4 6.6c0-1.4 1.4-1.6 1.4-3`})]}),pasar:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 9.4h17.2l-1.8 10a1.8 1.8 0 0 1-1.8 1.4H7a1.8 1.8 0 0 1-1.8-1.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 9.4 10.6 3.4M15.6 9.4 13.4 3.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.6 13.2v4M12 13.2v4M15.4 13.2v4`})]}),ojol:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 18a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0M6 18h0.01`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M15.4 18a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0M18 18h0.01`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.6 18h3.4l2.2-4.6h3.4l0.4 2.2M14.2 13.4l-1-2.4h-1.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M13.2 8.6a2.8 2.8 0 0 1 5.6 0v1h-5.6zM18.8 8.4h1.6`})]}),bensin:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 20.6V5.4a2 2 0 0 1 2-2h4.8a2 2 0 0 1 2 2v15.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 20.6h11`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M13.2 8.4h2.8a2 2 0 0 1 2 2v6a1.6 1.6 0 0 0 3.2 0V9.4l-2.2-2.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.8 7.6h4v3.4h-4z`})]}),angkutan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.4`,y:`4.4`,width:`17.2`,height:`12.4`,rx:`2.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 11.6h17.2`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`7.4`,cy:`19.4`,r:`1.8`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`16.6`,cy:`19.4`,r:`1.8`})]}),pulsa:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`7.4`,y:`2.6`,width:`9.2`,height:`18.8`,rx:`2.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10 16.6h1.4v2H10z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12.6 14.6H14v4h-1.4z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M15.2 12.6h1.4v6h-1.4z`})]}),internet:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8 9.4a13 13 0 0 1 18.4 0`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6 12.8a8.4 8.4 0 0 1 12 0`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.2 16.2a4 4 0 0 1 5.6 0`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`12`,cy:`19.6`,r:`1.3`})]}),listrik:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`4.4`,y:`3.4`,width:`15.2`,height:`17.2`,rx:`2.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m12.8 7.4-3 5.2h2.8l-1.2 4.4 3.8-5.6h-2.8z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8 18.2h8`})]}),air:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.2s5.6 6.2 5.6 10.2a5.6 5.6 0 0 1-11.2 0C6.4 9.4 12 3.2 12 3.2Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.4 13.8a2.6 2.6 0 0 0 2.6 2.6`})]}),kos:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4 20.6V4.4a1.6 1.6 0 0 1 1.6-1.6h10a1.6 1.6 0 0 1 1.6 1.6v16.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 20.6h17.2`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`14.6`,cy:`12`,r:`1.2`})]}),rumah:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 10.6 12 3.6l8.6 7`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.6 12.4v8.2h12.8v-8.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10 20.6v-5h4v5`})]}),motor:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`5.4`,cy:`16.6`,r:`3.4`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`18.6`,cy:`16.6`,r:`3.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M5.4 16.6h3.2l3.4-5.2h4.4l2.2 5.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M10.6 11.4 8.8 7.4h3.6`})]}),mobil:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 15.4 5 10.2a2 2 0 0 1 1.9-1.4h10.2a2 2 0 0 1 1.9 1.4l1.6 5.2`}),(0,Y.jsx)(`rect`,{className:`pi-b`,x:`2.8`,y:`15.4`,width:`18.4`,height:`4.4`,rx:`1.6`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`7`,cy:`19.8`,r:`1.4`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`17`,cy:`19.8`,r:`1.4`})]}),tol:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 20.6V8.6h3.2v12`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7.6 10.4h12.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 14.4h8.4`})]}),parkir:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`4.4`,y:`3.4`,width:`15.2`,height:`15.2`,rx:`3`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10 15V7.6h2.8a2.6 2.6 0 0 1 0 5.2H10`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 18.6v2.8`})]}),bengkel:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M15.4 3.4a5 5 0 0 0-5.9 6.4l-6 6a2 2 0 0 0 2.8 2.8l6-6a5 5 0 0 0 6.4-5.9l-3 3-3.2-3.2Z`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`6.4`,cy:`17.6`,r:`0.9`})]}),bpjs:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.2 20 6v6.2c0 4.6-3.3 7.9-8 9-4.7-1.1-8-4.4-8-9V6Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 8v7.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4 11.6h7.2`})]}),apotek:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M10 6.91A3.6 3.6 0 0 1 15.09 12L10 17.09A3.6 3.6 0 0 1 4.91 12Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m7.45 9.45 5.1 5.1`})]}),sekolah:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8 8.6 12 4.4l9.2 4.2-9.2 4.2z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.6 10.6v5.2c0 1.8 2.4 3.2 5.4 3.2s5.4-1.4 5.4-3.2v-5.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M20.4 9v5.4`})]}),kuliah:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4 4.4h6.4A1.6 1.6 0 0 1 12 6v14a1.6 1.6 0 0 0-1.6-1.6H4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M20 4.4h-6.4A1.6 1.6 0 0 0 12 6v14a1.6 1.6 0 0 1 1.6-1.6H20Z`})]}),anak:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`7.2`,r:`3.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.6 20.6l1.6-8h3.6l1.6 8z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.8 14.6 7 16.8M14.2 14.6l2.8 2.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M14.4 4.2l2.2-1.4v2.8z`})]}),arisan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`12`,r:`7.6`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`4.4`,r:`1.7`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`19.6`,cy:`12`,r:`1.7`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`12`,cy:`19.6`,r:`1.7`})]}),zakat:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 20.4c0-3 2.6-5 5.6-5h4.4a2 2 0 0 1 0 4h-3.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M13.4 15.4 20 12.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M15.8 3.4a3.6 3.6 0 0 1 0 6.8 3.6 3.6 0 0 1 0-6.8Z`})]}),sedekah:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 20.4S4 15.8 4 10.4a4 4 0 0 1 8-1.4 4 4 0 0 1 8 1.4c0 5.4-8 10-8 10Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 10.4a3 3 0 0 1 2-2.6`})]}),kondangan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`9.4`,cy:`15`,r:`4.2`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`15.4`,cy:`15`,r:`4.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6.4 6.4 12 3.4l5.6 3`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M12 3.4v3.2`})]}),"bpjs-tk":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.2 15.4a7.8 7.8 0 0 1 15.6 0`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 7.6v-3`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M2.8 15.4h18.4a1.4 1.4 0 0 1 0 2.8H2.8a1.4 1.4 0 0 1 0-2.8Z`})]}),tarub:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 9.4h17.2L18 4.4H6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 9.4c1.4 0 1.4 1.8 2.9 1.8s1.4-1.8 2.9-1.8 1.4 1.8 2.8 1.8 1.4-1.8 2.9-1.8 1.4 1.8 2.9 1.8 1.4-1.8 2.8-1.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M5.6 11.2v9.4M18.4 11.2v9.4`})]}),wakaf:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4 11.6h11.2v9h-11.2z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.6 11.6 12 6.4l7.4 5.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 14.4v4.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M9.6 20.6c0-1.4 1.1-2.4 2.4-2.4s2.4 1 2.4 2.4`})]}),thr:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.4`,y:`6.4`,width:`17.2`,height:`12.4`,rx:`2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m3.4 7.4 8.6 6 8.6-6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4 16.4h5.2`})]}),gaji:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`2.8`,y:`6.4`,width:`18.4`,height:`11.2`,rx:`1.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 9.6v4.8M10 10.4h3a1.4 1.4 0 0 1 0 2.8h-2a1.4 1.4 0 0 0 0 2.8h3`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M5.6 6.4v11.2M18.4 6.4v11.2`})]}),usaha:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 9.4h17.2v10a1.6 1.6 0 0 1-1.6 1.6H5a1.6 1.6 0 0 1-1.6-1.6Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 9.4 5.6 4h12.8l2.2 5.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4 13h5.2`})]}),freelance:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`2.8`,y:`7.4`,width:`18.4`,height:`12.4`,rx:`2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.6 7.4V5.6a2 2 0 0 1 2-2h2.8a2 2 0 0 1 2 2v1.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M2.8 12.4h18.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M10.6 12.4h2.8v2.4h-2.8z`})]}),panen:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 21V9.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 12.4c-3 0-5-1.8-5-4.4 2.8 0 5 1.6 5 4.4Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 10.4c0-2.8 2.2-4.4 5-4.4 0 2.6-2 4.4-5 4.4Z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M12 6.6c-1.6-1-2.2-2.4-2.2-3.8 1.6.4 2.2 1.8 2.2 3.8Z`})]}),ternak:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M8.4 20.6c-2.4-1.2-3.8-3.4-3.8-6 0-3.4 2.6-6 5.8-6 2.4 0 4.4 1.4 5.2 3.4l3.8 1.6-3.2 1.6c0 3-2.2 5.4-5.2 5.4`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`9.4`,cy:`11.6`,r:`0.9`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.4 8.6c0-1.6-.6-2.6-1.6-3.2 1.8-.6 3.2.4 3.6 2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M9.6 20.6v-3M12.4 20.4v-2.6`})]}),investasi:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 21v-8.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 13.4c-3.4 0-5.6-2.2-5.6-5.6 3.4 0 5.6 2.2 5.6 5.6Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 14.4c0-3 2-5 5-5 0 3-2 5-5 5Z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M8 21h8`})]}),emas:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4 8.4h11.2l1.8 4H4.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 12.4h17.2l-1.6 6.2a1.4 1.4 0 0 1-1.4 1H6.4a1.4 1.4 0 0 1-1.4-1z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.6 14.6h4.8`})]}),deposito:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`ellipse`,{className:`pi-a`,cx:`12`,cy:`6`,rx:`7.6`,ry:`3`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.4 6v5c0 1.7 3.4 3 7.6 3s7.6-1.3 7.6-3V6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.4 11v5c0 1.7 3.4 3 7.6 3s7.6-1.3 7.6-3v-5`})]}),asuransi:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8 12.4a9.2 9.2 0 0 1 18.4 0Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 12.4v6a2 2 0 0 0 4 0`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 3.2V1.8`})]}),pajak:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4 20.6h11.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 17.4h7.2v1.8H8.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.4 17.4V13a2.6 2.6 0 0 1-2-2.6V5.4a2 2 0 0 1 2-2h3.2a2 2 0 0 1 2 2v5a2.6 2.6 0 0 1-2 2.6v4.4`})]}),hiburan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.4`,y:`4.4`,width:`17.2`,height:`15.2`,rx:`2.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 8.4h17.2M3.4 15.6h17.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.2 10.6 14.6 12l-4.4 1.4z`})]}),olahraga:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 9.6v4.8M19.6 9.6v4.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7.4 7.6v8.8M16.6 7.6v8.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7.4 12h9.2`})]}),salon:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`6.4`,cy:`17.6`,r:`2.8`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`17.6`,cy:`17.6`,r:`2.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4 15.6 18.6 4.4M15.6 15.6 5.4 4.4`})]}),laundry:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`4.4`,y:`2.8`,width:`15.2`,height:`18.4`,rx:`2.4`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`14`,r:`5`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4 14a2.6 2.6 0 0 1 5.2 0`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M7.6 6.4h2M14.4 6.4h2`})]}),pakaian:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M9.4 3.4 4.4 6.6l1.8 4 2-1v10h7.6v-10l2 1 1.8-4-5-3.2z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.4 3.4a2.6 2.6 0 0 0 5.2 0`})]}),perabot:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 11.4V6.4a2 2 0 0 1 2-2h11.2a2 2 0 0 1 2 2v5`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 11.4h17.2v5.2H3.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M5.6 16.6v3.4M18.4 16.6v3.4`})]}),gadget:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`7`,y:`7`,width:`10`,height:`10`,rx:`1.5`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.4 7V3.6M12 7V3.6M14.6 7V3.6M9.4 20.4V17M12 20.4V17M14.6 20.4V17`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7 9.4H3.6M7 12H3.6M7 14.6H3.6M17 9.4h3.4M17 12h3.4M17 14.6h3.4`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`12`,cy:`12`,r:`1.6`})]}),peliharaan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`ellipse`,{className:`pi-a`,cx:`12`,cy:`16.4`,rx:`4`,ry:`3.4`}),(0,Y.jsx)(`ellipse`,{className:`pi-b`,cx:`5.6`,cy:`10.4`,rx:`2.2`,ry:`2.8`}),(0,Y.jsx)(`ellipse`,{className:`pi-c`,cx:`18.4`,cy:`10.4`,rx:`2.2`,ry:`2.8`}),(0,Y.jsx)(`ellipse`,{className:`pi-d`,cx:`9.6`,cy:`6.4`,rx:`2`,ry:`2.6`})]}),mudik:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8 20.6 12 3.4l9.2 17.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 20.6V13`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4 20.6h7.2`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`12`,cy:`10.4`,r:`1.4`})]}),wisata:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 13.4 20.6 6.4l-3.2 8.6-4.6.8-2.6 4.4-1.4-4.2z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m10.2 15.6 10.4-9.2`})]}),donasi:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 20.6v-6.2a3.6 3.6 0 0 1 3.6-3.6h8a3.6 3.6 0 0 1 3.6 3.6v6.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 8.6S8.4 6.4 8.4 4.6a1.8 1.8 0 0 1 3.6-.6 1.8 1.8 0 0 1 3.6.6c0 1.8-3.6 4-3.6 4Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4 15.4h7.2`})]}),koperasi:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`12`,r:`8.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 6.6 15.4 12 12 17.4 8.6 12z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M3.4 12h17.2`})]}),paylater:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`2.8`,y:`6`,width:`18.4`,height:`12`,rx:`2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M2.8 10h18.4`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`17.4`,cy:`14.4`,r:`3`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M17.4 12.8v1.8l1.2.8`})]}),rokok:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`2.8`,y:`14.4`,width:`14.8`,height:`4.2`,rx:`1.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M19.4 14.4h1.8v4.2h-1.8z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M13 14.4v4.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M17.4 10.4c0-1.6 1.6-1.8 1.6-3.4M20.4 10c0-1.4 1-1.6 1-2.8`})]}),bioskop:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.4`,y:`5.4`,width:`17.2`,height:`13.2`,rx:`2.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 9.4h17.2M3.4 14.6h17.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.4 11.2v1.6l2-0.8Z`})]}),karaoke:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`9.4`,y:`3.4`,width:`5.2`,height:`10`,rx:`2.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.4 12.4a5.6 5.6 0 0 0 11.2 0M12 18v2.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M17.6 5.4v3.4`})]}),"mesin-cuci":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`4.4`,y:`3.4`,width:`15.2`,height:`17.2`,rx:`2.4`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`14`,r:`4.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7.4 6.8h3.2`})]}),deterjen:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M8.4 8.4h5.2a2 2 0 0 1 2 2v8.2a2 2 0 0 1-2 2H8.4a2 2 0 0 1-2-2v-8.2a2 2 0 0 1 2-2Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.4 8.4V5.4h3.2v3M12.6 5.4h4.4l2 2.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.8 12.4h4.4`})]}),sofa:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 11.4h15.2v6.2H4.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.4 11.4V8.6a2 2 0 0 1 2-2h7.2a2 2 0 0 1 2 2v2.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6 17.6v2M18 17.6v2`})]}),apartemen:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4 3.4h13.2v17.2H5.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 7h2.4M13.2 7h2.4M8.4 11h2.4M13.2 11h2.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.4 20.6v-4.2h3.2v4.2`})]}),bayi:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`8`,r:`4.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.4 20.6a6.6 6.6 0 0 1 13.2 0`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.4 7.4h.1M13.5 7.4h.1`})]}),supermarket:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 5.4h2.4l2.4 9.2h8.6l2-6.4H7.4`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`10`,cy:`18.6`,r:`1.6`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`16.4`,cy:`18.6`,r:`1.6`})]}),bakery:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.6 12.6a4 4 0 0 1 4-4h8.8a4 4 0 0 1 0 8H7.6a4 4 0 0 1-4-4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 10.6l-1.4 4M12 10.6l-1.4 4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M15.6 10.6l-1.4 4`})]}),kereta:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`5.4`,y:`3.4`,width:`13.2`,height:`13.2`,rx:`2.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.4 10h13.2M8.4 20.6l2-4M15.6 20.6l-2-4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9 13.4h.1M15 13.4h.1`})]}),pesawat:(0,Y.jsx)(Y.Fragment,{children:(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.4l1.6 7.2 7 3v2l-7-1.2-1 4.6 2.4 1.8v1.6L12 21l-3-1.4v-1.6l2.4-1.8-1-4.6-7 1.2v-2l7-3Z`})}),kapal:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 13.4h15.2l-2 4.2H6.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 13.4V4.4l5.2 4.6M12 13.4H8.4V9`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M3.4 20.6c1.8 0 1.8-1 3.6-1s1.8 1 3.6 1 1.8-1 3.6-1 1.8 1 3.6 1`})]}),"ev-charge":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4 4.4h11.2v9.2a4 4 0 0 1-4 4h-3.2a4 4 0 0 1-4-4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.4 4.4V2.6M14.6 4.4V2.6M12 17.6v3.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12.6 7.4 10.4 11h3.2l-2.2 3.4`})]}),"cuci-mobil":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 17.4h15.2v-3l-1.8-3.6H6.2L4.4 14.4Z`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`8`,cy:`18.6`,r:`1.4`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`16`,cy:`18.6`,r:`1.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7.4 6.4v2M12 4.4v2.6M16.6 6.4v2`})]}),klinik:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 8.4 12 3.6l7.6 4.8v12.2H4.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 11.4v5M9.4 13.9h5.2`})]}),laboratorium:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M10 3.4h4v6l4.6 8.2a2 2 0 0 1-1.8 3H7.2a2 2 0 0 1-1.8-3L10 9.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.2 14.4h7.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4 3.4h5.2`})]}),vaksin:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M13.4 5.6 18.4 10.6 9.6 19.4H4.6v-5Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M15.4 3.6 20.4 8.6M11.4 7.6l5 5`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4 12.6l2.4 2.4`})]}),gigi:(0,Y.jsx)(Y.Fragment,{children:(0,Y.jsx)(`path`,{className:`pi-a`,d:`M7.4 3.6c2 0 2.6 1 4.6 1s2.6-1 4.6-1a3.4 3.4 0 0 1 3.4 3.6c0 4-1.6 5-2.4 9.4-.4 2.2-.8 4-2.2 4s-1.6-2.4-2-4.6c-.3-1.6-.6-2.4-1.4-2.4s-1.1.8-1.4 2.4c-.4 2.2-.6 4.6-2 4.6s-1.8-1.8-2.2-4C5.6 12.2 4 11.2 4 7.2a3.4 3.4 0 0 1 3.4-3.6Z`})}),kacamata:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`6.6`,cy:`13.4`,r:`3.6`}),(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`17.4`,cy:`13.4`,r:`3.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10.2 13.4h3.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M3 11.4 5 8.4M21 11.4 19 8.4`})]}),fisioterapi:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`13.4`,cy:`4.8`,r:`2.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M13.4 8.4 10 12.4l3.4 3v5.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10 12.4H6.4M13.4 11.4l4.2-1.6`})]}),psikologi:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M15.6 20.6v-3a6.2 6.2 0 1 0-7.2-6.1v2.1H6.4l2 2.6v4.4Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12.6 8.4 11 11h2.4l-1.6 2.6`})]}),universitas:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 4.4 21.4 9 12 13.6 2.6 9Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.4 11v4.6c0 1.6 2.6 3 5.6 3s5.6-1.4 5.6-3V11`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M20.4 9.6v5`})]}),sertifikat:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4 3.4h13.2v11.2H5.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 7h7.2M8.4 10.4h4.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 16.4a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8Z`})]}),printer:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 9.4h15.2v7H4.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7.4 9.4V3.6h9.2v5.8M7.4 14.4h9.2v6H7.4Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M16.4 11.9h1.2`})]}),hadiah:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 9.4h15.2v11.2H4.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.4 9.4V6.6h15.2v2.8M12 6.6v14`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 6.6C10.4 3.6 7 3.8 7.8 6c.5 1.4 2.6.9 4.2.6Zm0 0c1.6-3 5-2.8 4.2-.6-.5 1.4-2.6.9-4.2.6Z`})]}),pemakaman:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M8.4 20.6V9.4a3.6 3.6 0 0 1 7.2 0v11.2Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.4 20.6h13.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 11.4v4M10.2 13.4h3.6`})]}),konser:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M9.4 20.6V8.4l8.2-2.4v12.2`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`7`,cy:`20.6`,r:`2.4`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`15.2`,cy:`18.2`,r:`2.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4 11.4l8.2-2.4`})]}),tiket:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 7.4h17.2v3.2a1.4 1.4 0 0 0 0 2.8v3.2H3.4v-3.2a1.4 1.4 0 0 0 0-2.8Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M13.4 7.4v9.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7 11.4h3.2`})]}),game:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`4.4`,y:`4.4`,width:`15.2`,height:`15.2`,rx:`2.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 8.4h.01M15.6 8.4h.01M8.4 15.6h.01M15.6 15.6h.01`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 12h.01`})]}),biliar:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`7.6`,cy:`16.4`,r:`3.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M11.4 13 20.4 4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6.4 15.4h2.4`})]}),gym:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M8.4 8.4h7.2v7.2H8.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.4 7.4h4v9.2h-4ZM15.6 7.4h4v9.2h-4Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M2.6 10.4v3.2M21.4 10.4v3.2`})]}),bulutangkis:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M11.85 5.35A4.6 5.2 -45 1 1 5.35 11.85A4.6 5.2 -45 1 1 11.85 5.35Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M11.4 11.4 20 20`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6 8.6h5.2M8.6 6v5.2`})]}),renang:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`16.4`,cy:`7.4`,r:`2.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 13.4l5-2.6 3.6 2.2 3.4-1.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M3.4 18.6c1.8 0 1.8-1.2 3.6-1.2s1.8 1.2 3.6 1.2 1.8-1.2 3.6-1.2 1.8 1.2 3.6 1.2 1.8-1.2 3.6-1.2`})]}),yoga:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`5.4`,r:`2.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 8.4v5M12 13.4 6.4 17M12 13.4 17.6 17`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.4 20.6h15.2`})]}),kamera:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 8.4h4l1.6-2.4h6l1.6 2.4h4v11.2H3.4Z`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`13.4`,r:`3.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M18.4 10.4h.1`})]}),kerajinan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`6.4`,cy:`17.6`,r:`2.2`}),(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`6.4`,cy:`6.4`,r:`2.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 16.4 19.4 5.4M8.4 7.6l11 11`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M11.4 12h1.2`})]}),"dokter-hewan":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`15.4`,r:`4.2`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`6.6`,cy:`8.6`,r:`1.8`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`11`,cy:`6.4`,r:`1.8`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`16`,cy:`8`,r:`1.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 13.4v4M10 15.4h4`})]}),hotel:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 17.4h17.2v-4a3 3 0 0 0-3-3H3.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 7.4v13.2M20.6 17.4v3.2`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`7.6`,cy:`12.4`,r:`1.8`})]}),koper:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 7.4h15.2v13.2H4.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9 7.4V4.6h6v2.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4 11.4v5.2M14.6 11.4v5.2`})]}),skincare:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M7.4 9.4h9.2v11.2H7.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10.4 9.4V6.6h3.2v2.8M13.6 5.4h3.6v2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.6 13.4h4.8`})]}),barber:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M8.4 3.4h7.2v17.2H8.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 8.4 15.6 5M8.4 13.4l7.2-3.4M8.4 18.4l7.2-3.4`})]}),spa:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.6c4 2.4 6 5.4 6 8.4a6 6 0 0 1-12 0c0-3 2-6 6-8.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 8.4v7`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M3.4 20.6c1.8 0 1.8-1 3.6-1s1.8 1 3.6 1 1.8-1 3.6-1 1.8 1 3.6 1`})]}),parfum:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M7.4 10.4h7.2v10.2H7.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.4 10.4V7.6h3.2v2.8`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`18`,cy:`7.4`,r:`2.2`})]}),jahit:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 19.6 19.6 4.4`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`17.6`,cy:`6.4`,r:`2.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6.4 17.6c2 0 2-2 4-2s2 2 4 2`})]}),kartu:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`2.6`,y:`5.4`,width:`18.8`,height:`13.2`,rx:`2.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M2.6 10h18.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6.4 14.4h3.6`})]}),legal:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 4.4v16.2M6.4 20.6h11.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.4 8.4h15.2M6.6 8.4 4 14.4h5.2ZM17.4 8.4 14.8 14.4H20Z`})]}),paspor:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4 3.4h13.2v17.2H5.4Z`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`10.4`,r:`3.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4 16.4h5.2`})]}),gudang:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 9.4 12 4.4l8.6 5v11.2H3.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7.4 20.6v-6.2h9.2v6.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7.4 17.4h9.2`})]}),kemasan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 8.4 12 4.4l8.6 4v8.2L12 20.6l-8.6-4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 8.4 12 12.4l8.6-4M12 12.4v8.2`})]}),iklan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 10.4v3.2l11.2 5V5.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M15.6 9.4a2.6 2.6 0 0 1 0 5.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7 14.4v4.2h3v-3`})]}),reimbursement:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.4`,y:`7.4`,width:`17.2`,height:`9.2`,rx:`2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 12h7.2M8.4 12l2.4-2.4M8.4 12l2.4 2.4`})]}),pensiun:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`8.4`,r:`3.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.4 20.6c0-3 3.4-5.2 7.6-5.2s7.6 2.2 7.6 5.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 6.8v3.2`})]}),beasiswa:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M10 4.4 19.4 8.4 10 12.4 2.6 8.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6 10.4v3.6c0 1.2 1.8 2.2 4 2.2`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`16.6`,cy:`16.4`,r:`3.6`})]}),dividen:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 20.6V9.4h4.4v11.2ZM9.8 20.6V5.4h4.4v15.2ZM16.2 20.6v-8.2h4.4v8.2Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.4 6.4 8 3.4l2 2`})]}),lainnya:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`5.4`,cy:`12`,r:`1.8`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`12`,r:`1.8`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`18.6`,cy:`12`,r:`1.8`})]})}),Nv=Object.freeze({"fine-dining":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4 15.4a8 8 0 0 1 16 0`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`6.2`,r:`1.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M2.6 15.4h18.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.4 18.6h11.2`})]}),"kuliner-mewah":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M8 3.4h8l-.6 5.6a3.4 3.4 0 0 1-6.8 0Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 12.6v6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.6 20.6h6.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M19 4.4v3M17.5 5.9h3`})]}),dispenser:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M9 2.8h6l-.8 4.2H9.8Z`}),(0,Y.jsx)(`rect`,{className:`pi-b`,x:`5.4`,y:`7`,width:`13.2`,height:`13.6`,rx:`1.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.6 12.4h2.6v1.8H8.6z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M14 17.6h3.2`})]}),helm:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.6 14.4a8.4 8.4 0 0 1 16.8 0Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.6 14.4h16.8v2.2H3.6z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7.4 11.4h9.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M8 16.6v2.2a2 2 0 0 0 2 2h4`})]}),tablet:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.4`,y:`3`,width:`14`,height:`18`,rx:`2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.4 18.4h2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M19.4 3.4h2.4v11.6l-1.2 2.4-1.2-2.4Z`})]}),tv:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`2.8`,y:`6.4`,width:`18.4`,height:`11.6`,rx:`1.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m7 21 1.6-3M17 21l-1.6-3`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4 2.8 12 6.4l3.6-3.6`})]}),headphone:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 14.4V12a7.6 7.6 0 0 1 15.2 0v2.4`}),(0,Y.jsx)(`rect`,{className:`pi-b`,x:`3.4`,y:`13.4`,width:`4`,height:`6.4`,rx:`1.6`}),(0,Y.jsx)(`rect`,{className:`pi-c`,x:`16.6`,y:`13.4`,width:`4`,height:`6.4`,rx:`1.6`})]}),"peralatan-dapur":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 10.4h15.2v6.6a3.4 3.4 0 0 1-3.4 3.4H7.8a3.4 3.4 0 0 1-3.4-3.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M2.4 12.4h2M19.6 12.4h2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6.4 7.4h11.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M10.6 7.4a1.4 1.4 0 0 1 2.8 0`})]}),kulkas:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`5.4`,y:`2.8`,width:`13.2`,height:`18.4`,rx:`1.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.4 9.4h13.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4 5.6v2M8.4 12.4v3.6`})]}),"alat-kesehatan":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6 3.4v6.6a4.6 4.6 0 0 0 9.2 0V3.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10.6 14.6v1.6a4 4 0 0 0 8 0v-2`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`18.6`,cy:`11.6`,r:`2.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M4.4 3.4h3.2M13.6 3.4h3.2`})]}),"medical-checkup":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`5`,y:`4.4`,width:`14`,height:`17`,rx:`1.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9 6.4V3.4h6v3H9Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7.8 14.4h2l1.2-2.6 1.6 5.2 1.4-3.6h2.2`})]}),tensimeter:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 6.6h11.2v8.8H3.4z`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`18.4`,cy:`8.4`,r:`3`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M18.4 6.8v1.6h1.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M9 15.4v3a2.6 2.6 0 0 0 5.2 0`})]}),buku:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 3.4h11.2a2 2 0 0 1 2 2v15.2H6.4a2 2 0 0 1-2-2Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.4 18.6a2 2 0 0 1 2-2h11.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8 7.4h5.6M8 10.4h5.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M13.4 3.4v6l2.2-1.6 2 1.6`})]}),bimbel:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.4`,y:`3.4`,width:`17.2`,height:`12.4`,rx:`1.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.6 7.4h7.2M6.6 10.6h4.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M14.6 11.4l1.8 1.8 3.2-3.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M7.4 15.8 5.4 20.6M16.6 15.8l2 4.8`})]}),"alat-tulis":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M15.4 3.4 20.6 8.6 9.4 19.8l-6.2 1 1-6.2Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M13.4 5.4 18.6 10.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.2 14.6 9.4 19.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M2.6 21.4h6.4`})]}),seragam:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M8.4 3.4 12 6.6l3.6-3.2 4.8 2.6-2 4.4-1.8-.8v13H7.4v-13l-1.8.8-2-4.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.6 3.8 12 8.4l2.4-4.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M14.6 13.4h3v3h-3z`})]}),ransel:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6 7.4h12v11.4a2.2 2.2 0 0 1-2.2 2.2H8.2A2.2 2.2 0 0 1 6 18.8Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9 7.4V5.4a3 3 0 0 1 6 0v2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6 11.4h12`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M10.6 14.4h2.8v2.6h-2.8z`})]}),kursus:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8 3.4h18.4v11.2H2.8Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 14.6v3M12 17.6l-3.6 3.4M12 17.6l3.6 3.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6.4 7.4h7M6.4 10.4h5`})]}),dompet:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 7.4h17.2v11.2a1.6 1.6 0 0 1-1.6 1.6H5a1.6 1.6 0 0 1-1.6-1.6Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 7.4 6.6 3.8h10.8l3.2 3.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M14.6 12.4h6v3.6h-6a1.8 1.8 0 0 1 0-3.6Z`})]}),"perlengkapan-bayi":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 12.4h11.2a1.6 1.6 0 0 1 1.6 1.6v1.4H6a1.6 1.6 0 0 1-1.6-1.6Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M15.6 12.4V6.2a5.6 5.6 0 0 0-5.6 5.6`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`8.4`,cy:`18.4`,r:`2.2`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`15.6`,cy:`18.4`,r:`2.2`})]}),sajadah:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4 3.4h13.2v17.2H5.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.6 12.6a3.4 3.4 0 0 1 6.8 0v3.4H8.6Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M5.4 6.6h13.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M7.4 18.4h9.2`})]}),laptop:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 15.4V7a1.6 1.6 0 0 1 1.6-1.6h12a1.6 1.6 0 0 1 1.6 1.6v8.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M2.4 15.4h19.2v1.4a1.6 1.6 0 0 1-1.6 1.6H4a1.6 1.6 0 0 1-1.6-1.6Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10 16.8h4`})]}),perhiasan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`15`,r:`5.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9 6.4 12 3.4l3 3-3 3z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9 6.4h6`})]}),topi:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4 14.4a6.6 6.6 0 0 1 13.2 0Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.2 14.4h17.6a2 2 0 0 1-2 2H5.2a2 2 0 0 1-2-2Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 7.8v-2`})]}),sepeda:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`6`,cy:`16.4`,r:`3.6`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`18`,cy:`16.4`,r:`3.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6 16.4 9.4 10h5l3.6 6.4M12 16.4 9.4 10`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M14.4 10l-1.6-3h2.4M9.4 10H7.6`})]}),sepatu:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8 17.6V15c0-1 .8-1.6 2-2l4.6-1.6 2.2-3.2 2.4 1.6c1.6 2.6 5 3 7.2 4.4a2 2 0 0 1 1 1.8v1.6Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m11.6 11.6 1.6 1.2M13.2 9.8l1.6 1.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M2.8 20.4h18.4`})]}),mukena:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.4a7.4 7.4 0 0 1 7.4 7.4v9.6H4.6v-9.6A7.4 7.4 0 0 1 12 3.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.6 10.4a3.4 3.4 0 0 1 6.8 0`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.6 16.4h14.8`})]}),tas:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 9.4h15.2l-1.2 10a1.6 1.6 0 0 1-1.6 1.4H7.2a1.6 1.6 0 0 1-1.6-1.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 9.4V7.6a3.6 3.6 0 0 1 7.2 0v1.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.4 13.4h3.2`})]}),"rakit-pc":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`5`,y:`2.8`,width:`14`,height:`18.4`,rx:`1.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 6.4h7.2`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`12`,cy:`14.4`,r:`3`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M12 11.4v6M9 14.4h6`})]}),kompor:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.2`,y:`6.6`,width:`17.6`,height:`12.4`,rx:`2`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`8.4`,cy:`11.4`,r:`2.6`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`15.6`,cy:`11.4`,r:`2.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.4 16.4h11.2`})]}),smartphone:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`7`,y:`2.6`,width:`10`,height:`18.8`,rx:`2.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M11 5.6h2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.4 18.6h3.2`})]}),kado:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.4`,y:`9.4`,width:`17.2`,height:`11.2`,rx:`1.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M2.8 9.4h18.4v3.4H2.8z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 9.4v11.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M12 9.4C10 9.4 8.4 8 8.4 6.4S10 3.6 12 6.4c2-2.8 3.6-1.6 3.6 0S14 9.4 12 9.4Z`})]}),"jam-tangan":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`12`,r:`5.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 12V9.2M12 12h2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.8 6.6 9.6 2.8h4.8l.8 3.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M8.8 17.4l.8 3.8h4.8l.8-3.8`})]}),sate:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4,3.6v10.8M12,3.6v10.8M17.6,3.6v10.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.8,6.4h3.2v2.4H4.8zM10.4,6.4h3.2v2.4h-3.2zM16,6.4h3.2v2.4H16z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.8,10.4h3.2v2.4H4.8zM10.4,10.4h3.2v2.4h-3.2zM16,10.4h3.2v2.4H16z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M3.6,17.4h16.8`})]}),katering:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4,14.4a7.6,6 0 0 1 15.2,0z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4,14.4h17.2v2.6H3.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12,8.4V6.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.4,17.4v2.6M17.6,17.4v2.6`})]}),mie:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.6,11.4h16.8a8.4,7.4 0 0 1 -16.8,0z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7.4,11.4c0,-2.6 1.6,-4 4.6,-4s4.6,1.4 4.6,4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M14.4,7.4L19.6,3.4M16.4,8.4L21.6,4.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.4,19.4h11.2`})]}),"air-mineral":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M9.4,7.4h5.2v11.2a2,2 0 0 1 -2,2h-1.2a2,2 0 0 1 -2,-2z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10.4,3.6h3.2v3.8h-3.2z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4,11.4h5.2v3.6H9.4z`})]}),"troli-barang":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4,3.6v14.2h9.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7.4,6.4h7.2v4.4H7.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7.4,11.6h7.2v4.4H7.4z`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`7`,cy:`20`,r:`1.8`})]}),"kartu-nama":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4,6.4h17.2v11.2H3.4z`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`8`,cy:`11.4`,r:`2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12.4,10.4h5.2M12.4,13h5.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M5.4,15.4h5.2`})]}),"pipa-air":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4,6.4h4.2v11.2h7v-4.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.4,4.6h4.2v2.4H4.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M16.4,17h4.2v2.4h-4.2z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M8.6,11h4`})]}),peluit:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.6,8.4h9.4a4.6,4.6 0 0 1 0,9.2H6.6a2,2 0 0 1 -2,-2V10.4a2,2 0 0 1 2,-2z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.6,11.4H2.4v3.2h2.2`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`15.4`,cy:`13`,r:`1.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M9.4,8.4V5.6h3.4`})]}),palu:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4,4.4h9.2v3.8H5.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.4,4.8a3.4,3.4 0 0 0 0,2.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4,8.2l2.6,12.2`})]}),"helm-proyek":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4,15.4a5.6,7 0 0 1 11.2,0z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.6,15.4h16.8v2.6H3.6z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12,8.4v7M9.4,9.4v6M14.6,9.4v6`})]}),obeng:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M9.4,3.6h5.2v6.4a2.6,2.6 0 0 1 -5.2,0z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10.8,10.4h2.4v7.2h-2.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M11,17.6h2v3.4h-2z`})]}),"pot-tanaman":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.6,8.4h14.8l-2,11.2H6.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4,5.4h17.2v3H3.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4,12h5.2`})]}),madu:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4,9.4h8.2v11.2H6.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.4,6.4h10.2v3H5.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M18.4,4.4v7.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M17,11.6h2.8l-1.4,3z`})]}),stopwatch:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`13.6`,r:`7.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12,13.6V9.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.6,2.8h4.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M12,2.8v3.4M17.8,7l1.8,-1.8`})]}),"meja-rapat":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.6,12a7.4,4 0 0 1 14.8,0a7.4,4 0 0 1 -14.8,0z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4,5.4h2.6v2.4H8.4zM13,5.4h2.6v2.4H13z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4,16.2h2.6v2.4H8.4zM13,16.2h2.6v2.4H13z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M2.6,10.6h1.4v2.8H2.6zM20,10.6h1.4v2.8H20z`})]}),"balok-susun":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`4.4`,y:`15.4`,width:`15.2`,height:`5`,rx:`1`}),(0,Y.jsx)(`rect`,{className:`pi-b`,x:`6.4`,y:`9.8`,width:`11.2`,height:`5`,rx:`1`}),(0,Y.jsx)(`rect`,{className:`pi-c`,x:`8.4`,y:`4.2`,width:`7.2`,height:`5`,rx:`1`})]}),"kartu-koleksi":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4,8h15.2v11a1.6,1.6 0 0 1 -1.6,1.6H6a1.6,1.6 0 0 1 -1.6,-1.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7.4,8V4.6a1.4,1.4 0 0 1 1.4,-1.4h6.4a1.4,1.4 0 0 1 1.4,1.4V8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.6,12.4h4.8M9.6,15.6h4.8`})]}),"lemari-arsip":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4,3.6h13.2v16.8H5.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.4,9.2h13.2M5.4,14.8h13.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.4,6.4h3.2M10.4,12h3.2M10.4,17.6h3.2`})]}),perosotan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4,20.4V8.6h3.6v11.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.4,11.4h3.6M4.4,14.8h3.6M4.4,18.2h3.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8,8.6c6,0 8.4,4.4 11.6,11.8`})]}),"sepatu-lari":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8,16.6h14.6a4,4 0 0 0 3.8,-2.8l-6.4,-3.2l-3,2.4l-4.4,-2.6l-4.6,3z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M2.8,16.6h18.4v2.6H2.8z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4,12.4l1.4,-2.2M11.4,13.6l1.6,-2.4`})]}),"pakan-hewan":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.6,13.4h14.8a7.4,6 0 0 1 -14.8,0z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4,13.4a2.4,2.4 0 0 1 4.8,0M12.6,13.4a2,2 0 0 1 4,0`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6.4,19.6h11.2`})]}),"mesin-produksi":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4,8.4h11.2v11.2H4.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10,10.6l1.2,0.4l0.9,-0.9l1,1l1.2,-0.3l0.3,1.2l1,1l-1,1l-0.3,1.2l-1.2,-0.3l-1,1l-0.9,-0.9l-1.2,0.4l-0.4,-1.3l-1,-1l1,-1z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M15.6,11.4h4v8.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.4,5.4h3.2v3H6.4z`})]}),"kotak-perkakas":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.6,10.4h16.8v9.2H3.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4,10.4V7.4a1.6,1.6 0 0 1 1.6,-1.6h4a1.6,1.6 0 0 1 1.6,1.6v3`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M3.6,14.4h16.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M10.4,12.4h3.2`})]}),pupuk:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4,8.4h11.2v10.4a1.8,1.8 0 0 1 -1.8,1.8H8.2a1.8,1.8 0 0 1 -1.8,-1.8z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4,8.4l1.4,-4.8h4.4l1.4,4.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12,17c-2.6,0 -3.8,-1.6 -3.8,-4c2.6,0 3.8,1.6 3.8,4z`})]}),"rak-toko":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.6,4.4h16.8v15.2H3.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.6,9.4h16.8M3.6,14.4h16.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M5.6,6.4h2.4v3H5.6zM9.6,7.4h2.4v2H9.6z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M14.4,11.4h2.4v3h-2.4z`})]}),kios:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4,9.4h13.2v11H5.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.6,9.4l3.8,-4.8h9.2l3.8,4.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4,12.4h7.2v4.4H8.4z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M12,16.8v3.6`})]}),"seragam-kerja":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M9.4,3.6h5.2l4.8,2.4v13.8H4.6V6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.4,3.6L12,7.4l2.6,-3.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12,7.4v12.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.4,9.6h2.4v2.4H6.4z`})]}),bibit:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12,18.4v-6.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12,12.4c-3.4,0 -5.4,-1.6 -5.4,-4.4c3.4,0 5.4,1.6 5.4,4.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12,13.6c3,0 4.8,-1.6 4.8,-4.4c-3,0 -4.8,1.6 -4.8,4.4z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M5.4,18.4h13.2`})]}),"sekop-taman":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M8.4,12.4h7.2v4.4a3.6,3.6 0 0 1 -7.2,0z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12,12.4V6.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.6,3.4h4.8v3H9.6z`})]}),gerobak:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4,10.4h13.2v6.4H5.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.6,7.4h16.8l-1.8,3H5.4z`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`8.4`,cy:`19.2`,r:`2.2`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`16`,cy:`19.2`,r:`2.2`})]}),daging:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.6,13.2c0,-4.4 3.8,-8 8.6,-8c3.8,0 6.2,2.4 6.2,5.6c0,3.8 -3.4,6.2 -7.2,7.4l-2.4,0.8c-3,1 -5.2,-1.6 -5.2,-5.8z`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`9.4`,cy:`12.8`,r:`1.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M13.2,8.6c1.8,0.3 3,1.4 3.4,2.8`})]}),boba:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M7.4,8.4h9.2l-1.2,12.2H8.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.4,6.4h11.2v2H6.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M11,6.4l1.6,-3h2.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M9.4,17.4h0.1M11.6,18.4h0.1M13.8,17.4h0.1`})]}),"es-teh":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M7.4,7.4h9.2l-1.4,13.2H8.8z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.4,10.4h2.6v2.6H9.4zM12.6,13.4h2.4v2.4h-2.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M14.4,7.4L17.6,3.4`})]}),"kulkas-display":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4,3.4h13.2v17.2H5.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.4,8.4h13.2M5.4,14.4h13.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4,5.4v2M11,5.4v2M13.6,5.4v2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M16.4,10.4v2.4M16.4,16.4v2.4`})]}),"mesin-edc":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4,7.4h11.2v13a1.6,1.6 0 0 1 -1.6,1.6H8a1.6,1.6 0 0 1 -1.6,-1.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.6,10.4h6.8v3.2H8.6z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4,16.4h1.4M13.2,16.4h1.4M9.4,19h1.4M13.2,19h1.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M7.4,7.4V3.6h9.2v3.8`})]}),"food-truck":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.6,8.4h12.4v8.2H2.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M15,10.6h3.4l3,3.4v2.6h-6.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.6,10.6h8.4v3.4H4.6z`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`7.4`,cy:`18.6`,r:`2.4`})]}),piala:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M7.4,3.6h9.2v5.6a4.6,4.6 0 0 1 -9.2,0z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7.4,5.2H5a2.4,2.4 0 0 0 2.4,4.6M16.6,5.2H19a2.4,2.4 0 0 1 -2.4,4.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12,13.8v3.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M7.8,17.4h8.4v3H7.8z`})]}),kasir:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.6,10.4h14.8v9.2H4.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7.4,4.4h9.2v6H7.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.6,14.6h14.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M10.4,17h3.2`})]}),medali:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12,10.4l1.8,1l2,-0.4l0.4,2l1.4,1.6l-1.4,1.6l-0.4,2l-2,-0.4l-1.8,1l-1.8,-1l-2,0.4l-0.4,-2l-1.4,-1.6l1.4,-1.6l0.4,-2l2,0.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4,10.6L5.6,3.6h4l2.4,5.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M15.6,10.6l2.8,-7h-4l-2.4,5.8`})]}),"stand-mic":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M10.2,3.6h3.6a1.8,1.8 0 0 1 1.8,1.8v3.6a3.6,3.6 0 0 1 -7.2,0V5.4A1.8,1.8 0 0 1 10.2,3.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12,12.6v7.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7.6,20.4h8.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.4,9.6a5.6,5.6 0 0 0 11.2,0`})]}),hampers:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4,9.4h15.2l-1.6,10.2H6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12,9.4v10.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4,9.4a3.6,3.6 0 0 1 3.6,-3.6a3.6,3.6 0 0 1 3.6,3.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M5.4,13.4h13.2`})]}),stempel:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M9.4,3.6h5.2v4.2h-5.2z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7.4,7.8h9.2l1.4,5.4H6z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.6,15.6h14.8v2.4H4.6z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M3.6,20.4h16.8`})]}),"aset-reksadana":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.8 13.2h16.4a8.2 8.2 0 0 1-16.4 0Z`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`8.4`,cy:`8.6`,r:`2.4`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`13.6`,cy:`6.4`,r:`2.4`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`17.4`,cy:`9.8`,r:`2`})]}),"aset-saham":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.6 3.8v16.4`}),(0,Y.jsx)(`rect`,{className:`pi-b`,x:`4.4`,y:`7.6`,width:`4.4`,height:`7.2`,rx:`0.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M16.8 5.2v14.2`}),(0,Y.jsx)(`rect`,{className:`pi-d`,x:`14.6`,y:`9.4`,width:`4.4`,height:`6.4`,rx:`0.6`})]}),"aset-obligasi":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 6.4h17.2v11.2H3.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 6.4v11.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M3.4 10.4a1.8 1.8 0 0 1 0 3.2M20.6 10.4a1.8 1.8 0 0 0 0 3.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.2 11.8h3.4`})]}),"aset-kripto":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.2 20 7.6v8.8L12 20.8 4 16.4V7.6Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.6 13.6a2.4 2.4 0 0 1 0-3.4l1.2-1.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M14.4 10.4a2.4 2.4 0 0 1 0 3.4l-1.2 1.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M10.6 13.4 13.4 10.6`})]}),"aset-dana-pensiun":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4 3.4h11.2v3.2L12 12l5.6 5.4v3.2H6.4v-3.2L12 12 6.4 6.6Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.4 18.6h5.2`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`12`,cy:`7.6`,r:`1.4`})]}),"aset-tabungan":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 4.2h15.2v15.6H4.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.2 4.2v15.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.8 9.4h6.2M10.8 13.2h4.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M5.8 20.6v2.2l1.4-1.2 1.4 1.2v-2.2`})]}),"aset-usaha":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.6 8.6h16.8l-1.8-4.2H5.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.2 8.6v11.8h13.6V8.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.6 20.4v-6.2h4.2v6.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M15.4 12.4h2.2`})]}),"aset-ternak":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M8.2 9.4h7.6a3.4 3.4 0 0 1 3.4 3.4v1.8a4.6 4.6 0 0 1-4.6 4.6H9.4a4.6 4.6 0 0 1-4.6-4.6v-1.8a3.4 3.4 0 0 1 3.4-3.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.2 9.4C7 8 5.4 6.4 3.6 6.2c.4 2 1.4 3.4 2.6 4.4M15.8 9.4c1.2-1.4 2.8-3 4.6-3.2-.4 2-1.4 3.4-2.6 4.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10 13.6h.2M14 13.6h.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M10.6 17.2h2.8`})]}),"aset-properti":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4 3.6h11.2v17H6.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9 7.4h2.2M12.8 7.4H15M9 11.2h2.2M12.8 11.2H15`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.4 20.6v-4.4h3.2v4.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M3.8 20.6h16.4`})]}),"aset-pendapatan-tetap":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8 15.4h18.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.2 15.4V9.2M10.8 15.4V9.2M15.4 15.4V9.2M20 15.4V9.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M2.8 19.8h18.4`})]}),lemari:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`4.4`,y:`2.8`,width:`15.2`,height:`17.2`,rx:`1.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 2.8v17.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.4 10.4v2.6M13.6 10.4v2.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.4 20v1.6M17.6 20v1.6`})]}),cctv:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 7.6h11.8a2.6 2.6 0 0 1 2.6 2.6v1.6H4.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.6 11.8v2.4a2.4 2.4 0 0 0 4.8 0v-2.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M3.4 5.2v4.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M17.6 15.8c1.6 1.4 2.6 3 3 4.8`})]}),webcam:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`9.4`,r:`5.4`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`9.4`,r:`2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M5.2 14.8h13.6v2.4H5.2z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M7.6 17.2v2.8h8.8v-2.8`})]}),staycation:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8 10.4a7.6 7.6 0 0 1 15.2 0Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10.4 10.4v10.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12.6 20.6h8.6M13.4 20.6l1.4-4.6h5.2`})]}),heels:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 19.4c0-3.4 2.2-5.2 5.4-6.2l4-1.2 5.8-7c1.4 2.6 1 5.6-.8 8l-2.6 3.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M16.6 16.6v2.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M3.4 19.4h13.2`})]}),"meja-kerja":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8 9.4h18.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.4 9.4v11.2M19.6 9.4v11.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4 9.4v4h7.2v-4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M16.4 9.4V5.4l3.4-2.4`})]}),tenda:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 4.4 21.4 19.6H2.6Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 4.4v15.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 19.6c-1.8-3.6-1.8-6.6 0-9.4 1.8 2.8 1.8 5.8 0 9.4Z`})]}),"nasi-tumpeng":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12,3.4l6.4,13.4H5.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4,16.8h17.2l-1.4,3.4H4.8z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4,12.4h5.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M12,3.4v1.6`})]}),"roller-cat":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.6,5.4h11.2v4.4H3.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M14.8,7.6h3.6v4.8h-7.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.8,12.4h2.4v8.2H9.8z`})]}),"kue-ulang-tahun":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4,13.4h15.2v6.2H4.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.6,9.4h10.8v4H6.6z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4,9.4V6.4M12,9.4V6.4M14.6,9.4V6.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M9.4,5.4a0.8,1.2 0 0 1 0,-1.6M12,5.4a0.8,1.2 0 0 1 0,-1.6M14.6,5.4a0.8,1.2 0 0 1 0,-1.6`})]}),palet:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4,8.4h17.2v3.2H3.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4,13.4h17.2v3.2H3.4z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M5.4,11.6v1.8M12,11.6v1.8M18.6,11.6v1.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M5.4,16.6v2.4M18.6,16.6v2.4`})]}),etalase:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4,3.6h15.2v16.8H4.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.4,8.6h15.2M4.4,13.6h15.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12,3.6v16.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M7.4,6.4h1.6M15,11.4h1.6M7.4,16.4h1.6`})]}),kontainer:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.6,7.4h18.8v9.2H2.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.4,7.4v9.2M10.2,7.4v9.2M14,7.4v9.2M17.8,7.4v9.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.4,18.6h2.4M17.2,18.6h2.4`})]}),"antar-makanan":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.2 9.6h11.4l-.8 10.2H6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.6 9.6V7.4a2.4 2.4 0 0 1 4.8 0v2.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M17.8 12.2h3.6M18.6 15.4h2.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M7.4 13.6h7`})]}),rantang:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6 8.6h12v3.4H6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6 12h12v3.4H6z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6.4 15.4h11.2l-.6 3.8H7z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M4.6 18.2V6.8a1.4 1.4 0 0 1 1.4-1.4h12a1.4 1.4 0 0 1 1.4 1.4v11.4`})]}),"karung-beras":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M7 8.2c-1.8 2.6-2.4 6.4-1.6 10.4a2 2 0 0 0 2 1.6h9.2a2 2 0 0 0 2-1.6c.8-4-.2-7.8-1.8-10.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 8.2h7.6M9.6 8.2 8.6 4.6M14.4 8.2l1-3.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.2 13.6l.8.6M13.4 12.8l-.6.8M11.8 16.4l.6.6`})]}),"tabung-gas":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.6 10.4a5.4 5.4 0 0 1 10.8 0v7.4a2.6 2.6 0 0 1-2.6 2.6H9.2a2.6 2.6 0 0 1-2.6-2.6Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10.4 5V3.4h3.2V5`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.8 7.2c1-1.4 5.4-1.4 6.4 0`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.6 14.2h10.8`})]}),sampo:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4 9.2h6.2v10.6a1.2 1.2 0 0 1-1.2 1.2H7.6a1.2 1.2 0 0 1-1.2-1.2Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.5 9.2V6.4h2.6M9.5 6.4V4.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M14.6 16.4h5a1.4 1.4 0 0 1 1.4 1.4v1.8a1.4 1.4 0 0 1-1.4 1.4h-5a1.4 1.4 0 0 1-1.4-1.4v-1.8a1.4 1.4 0 0 1 1.4-1.4Z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M15.8 12.4a1.3 1.3 0 1 0 2.6 0 1.3 1.3 0 1 0-2.6 0M18.8 9.4a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0`})]}),tisu:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.8 12.2h16.4v7.2a1.2 1.2 0 0 1-1.2 1.2H5a1.2 1.2 0 0 1-1.2-1.2Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 12.2c.8-1.2 6.4-1.2 7.2 0`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10 11.4c-.6-2.4.2-4.6 2-6.2 1.2 1.6 2.6 2.2 3.8 1.6-.2 1.8-.8 3.4-2 4.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M3.8 15.6h16.4`})]}),"makanan-beku":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.6 7.4h14.8v12.2a1 1 0 0 1-1 1H5.6a1 1 0 0 1-1-1Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.6 4.4h16.8v3H3.6z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 10.2v7.8M8.6 12.1l6.8 3.9M15.4 12.1l-6.8 3.9`})]}),"belanja-online":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M7.2 2.8h9.6a1.4 1.4 0 0 1 1.4 1.4v15.6a1.4 1.4 0 0 1-1.4 1.4H7.2a1.4 1.4 0 0 1-1.4-1.4V4.2a1.4 1.4 0 0 1 1.4-1.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.2 10.4h5.6l-.5 5.6H9.7z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.6 10.4V9.2a1.4 1.4 0 0 1 2.8 0v1.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M10.8 18.6h2.4`})]}),stnk:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8 6.2h18.4v11.6H2.8z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.6 13.4v-1.6l1.2-2h4.4l1.2 2v1.6z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M14.4 9.6h4.2M14.4 12.4h3M14.4 15.2h4.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M7 13.4v1.4M10.8 13.4v1.4`})]}),telepon:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.2 3.8 8.8 3.4l1.6 4.2-1.8 1.4a11 11 0 0 0 6.4 6.4l1.4-1.8 4.2 1.6-.4 2.6a2 2 0 0 1-2.2 1.6C10.4 18.8 5.2 13.6 4.6 6a2 2 0 0 1 1.6-2.2Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M14.6 3.6a6 6 0 0 1 5.8 5.8M14.2 6.8a3 3 0 0 1 3 3`})]}),"tong-sampah":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.6 8.2h10.8l-1.2 11.6H7.8z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.4 8.2 6 5.6h12l.6 2.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M14.8 20.4a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M10.2 11.2l.3 5.8M13.8 11.2l-.3 5.8`})]}),parabola:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 8.6a8.6 8.6 0 0 0 11 11Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.6 14.4l5.2-5.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M16.4 8.4a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M8.2 17.6 6.6 21.4h5.6`})]}),awan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M7.2 18.4a4.2 4.2 0 0 1-.6-8.4 5.6 5.6 0 0 1 10.8-1.2 4.8 4.8 0 0 1-.2 9.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 20.6v-7.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4 15.6 12 13l2.6 2.6`})]}),pbb:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4 11.6 11 6.8l5.6 4.8v7H5.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M2.8 18.6h18.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M17.6 4.4h3.6v4.2l-1.8 1.4-1.8-1.4z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M9.6 18.6v-3.4h2.8v3.4`})]}),sapu:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M18.8 3.2 11.4 12.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M11.4 12.6c-2.6-.6-5 .4-6.4 2.8l-1.2 5.2 5.2-1.2c2.4-1.4 3.4-3.8 2.4-6.8Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6.4 17.4l2-2M8.2 18.8l1.6-1.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M14.6 19.4h.1M17.2 17.6h.1M16.4 20.8h.1`})]}),"kunci-rumah":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.8 9.2 7.6 5.4l3.8 3.8v5.4H3.8z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M11.4 11.8h9`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M17.4 11.8v2.6M19.8 11.8v3.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M7.6 10.6v1.4`})]}),brankas:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4 4.6h16v13.8H4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M13.2 11.4a2.6 2.6 0 1 0-5.2 0 2.6 2.6 0 0 0 5.2 0Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M16.8 9.4v4.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.2 18.4v2M17.8 18.4v2`})]}),semprot:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M7.8 10.2h6.4l.8 9.6a1.2 1.2 0 0 1-1.2 1.2H8.2A1.2 1.2 0 0 1 7 19.8Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.6 10.2V7.2h5l1.6 1.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.6 7.2 9 4.6h4.6v2.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M18.2 6.4h.1M20.2 5.2h.1M20 7.8h.1M18.8 9.2h.1`})]}),truk:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.6 6.4h11.2v10.8H2.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M13.8 10h4.4l3 3.6v3.6h-7.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M5 19a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 1 0-3.6 0M15.2 19a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 1 0-3.6 0`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M5.4 9.4h3.4v3.4H5.4z`})]}),"ranjang-rs":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3 16.2h18M3 11v9.2M21 13.6v6.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.8 13.6c0-1.2.8-1.8 2-1.8h1.6c.8 0 1.4.6 1.4 1.4v1.4H4.8Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.6 15v-2.2h8.6a1.8 1.8 0 0 1 1.8 1.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M18.4 3.4v6.2M16.8 3.4h3.2M17.4 5.6h2v1.8h-2z`})]}),ambulans:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.6 7.6h11v9.6H2.6zM13.6 10.4h4.6l3.2 3.4v3.4h-7.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.1 10v4.6M5.8 12.3h4.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7 7.6V5.8h2.2v1.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M4.6 19a1.6 1.6 0 1 0 3.2 0 1.6 1.6 0 1 0-3.2 0M15 19a1.6 1.6 0 1 0 3.2 0 1.6 1.6 0 1 0-3.2 0`})]}),kapsul:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4 13.2l6.4-6.4a3.6 3.6 0 0 1 5.1 5.1l-6.4 6.4a3.6 3.6 0 0 1-5.1-5.1Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.6 9.8l5.4 5.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M17.6 16.4a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2Z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M15 19h5.2`})]}),kehamilan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M11.2 4.6a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 1 0-3.6 0`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M11.6 8.4c-1.4 1-1.8 3-1.4 5l.6 3.4-.8 4.6M13.4 8.6c.4 1.4.4 2.4 0 3.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M13.4 11.8c3 .2 4.4 2 4.2 3.8-.2 1.6-2 2.6-5 2.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M15 14.6c.4-.6 1.4-.4 1.2.4l-1.2 1-1.2-1c-.2-.8.8-1 1.2-.4Z`})]}),formulir:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4 4.6h11.2v16.2H5.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.8 4.6V3h4.4v1.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7.8 9.4h1.2M10.6 9.4h3.6M7.8 12.8h1.2M10.6 12.8h3.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M20.8 10.6l-6 6-1.6.4.4-1.6 6-6Z`})]}),"ranjang-susun":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 3.6v17M19.6 3.6v17`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.4 9.2h15.2M4.4 6.8h3.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.4 16.4h15.2M16.2 14h3.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M12.6 11.6h2.8M12.8 14h2.8`})]}),lansia:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M8.4 4.4a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 1 0-3.6 0`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10 7.8c-1.2 1.6-1.4 4-1 6.2l.8 6.6M10.4 13.4 7.6 20.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.6 9.6l3.6 2.6M15.2 11.4 16 21`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M14.2 11.4c.2-1 1.8-1.2 2.2 0`})]}),bersulang:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.8 6l5.4-1.4.9 4.6a2.8 2.8 0 0 1-5.4 1.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.9 12.6 8.2 18.6M6.2 18.9l4-.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M20.2 6l-5.4-1.4-.9 4.6a2.8 2.8 0 0 0 5.4 1.4Z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M17.1 12.6l-1.3 6M17.8 18.9l-4-.8M12 2.4v1.8`})]}),"kotak-donasi":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 10.4h15.2v9.8H4.4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.2 12.8h5.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 8.6c-1.6-1.2-3.2-2.2-3.2-3.6a1.6 1.6 0 0 1 3.2-.4 1.6 1.6 0 0 1 3.2.4c0 1.4-1.6 2.4-3.2 3.6Z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M8.4 16.6h7.2`})]}),cicilan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.6 5.6h12.8v12.6H3.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.6 9.2h12.8M7 4v3M13 4v3`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M20.8 16.6a3.2 3.2 0 1 0-6.4 0 3.2 3.2 0 0 0 6.4 0Z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.6 12.4h1.6M10.2 12.4h1.6M6.6 15.2h1.6`})]}),"terima-uang":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 15.6h3.2l4.2 1.6h4.6a1.4 1.4 0 0 0 0-2.8h-3.2M6.6 20.4h8.8l5.6-3.4a1.4 1.4 0 0 0-1.4-2.4l-4.2 2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 13.8v7.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M15.2 6.4a2.8 2.8 0 1 0-5.6 0 2.8 2.8 0 0 0 5.6 0Z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M12.4 5.2v2.4`})]}),pinjol:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.8 3.2h8.4a1.2 1.2 0 0 1 1.2 1.2v15.2a1.2 1.2 0 0 1-1.2 1.2H4.8a1.2 1.2 0 0 1-1.2-1.2V4.4a1.2 1.2 0 0 1 1.2-1.2Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M11.2 10a2.2 2.2 0 1 0-4.4 0 2.2 2.2 0 0 0 4.4 0Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M14.4 12.4h6.4M18.4 10l2.4 2.4-2.4 2.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M8 5.6h2`})]}),denda:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M18.8 12.4a7.4 7.4 0 1 1-14.8 0 7.4 7.4 0 0 1 14.8 0Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M11.4 8.2v4.2l2.6 1.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M20.8 3.6v4.2M20.8 10.2v.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M3.4 6.2l2.4-2.4`})]}),celengan:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.2 11.4c.6-3 3.4-5 7.4-5 4.4 0 7.2 2.6 7.2 6 0 1.8-.8 3.2-2 4.2v2.8h-2.4l-.6-1.6c-1.4.4-3 .4-4.4 0l-.6 1.6H7.4v-3c-1-.8-1.6-1.6-2-2.6H3.6v-2.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.2 7.2 8.4 4.8l2.6 1.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M11 9.2h3.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M13.8 2.6a1.4 1.4 0 1 0-2.8 0 1.4 1.4 0 0 0 2.8 0Z`})]}),cobek:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.8 13.2h16.4a8.2 5.6 0 0 1-16.4 0Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.6 20.4h6.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M13.2 12.2l5.6-8.4a1.4 1.4 0 0 1 2.3 1.6l-6 7.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M8 11.4l.9-.6M10.6 10.8l.6.7`})]}),"es-batu":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.8 12.4l4.6-2.2 4.6 2.2v5l-4.6 2.2-4.6-2.2z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.8 12.4l4.6 2.2 4.6-2.2M8.4 14.6v5`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12.8 6.4l3.8-1.8 3.8 1.8v4.2l-3.8 1.8-3.8-1.8zM12.8 6.4l3.8 1.8 3.8-1.8M16.6 8.2v4.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M19.4 15.6v3M17.9 17.1h3`})]}),"label-pangan":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.2l2.2 1.6 2.7-.2.8 2.6 2.2 1.6-.9 2.6.9 2.6-2.2 1.6-.8 2.6-2.7-.2L12 19.6l-2.2-1.6-2.7.2-.8-2.6L4.1 14l.9-2.6-.9-2.6 2.2-1.6.8-2.6 2.7.2Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.8 11.6l2.2 2.2 4.2-4.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4 18.4 7.2 22l2.2-.8 1.2 1.6M15.6 18.4l1.2 3.6-2.2-.8-1.2 1.6`})]}),"label-harga":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 12.2V4.6a1.2 1.2 0 0 1 1.2-1.2h7.6l8.6 8.6a1.4 1.4 0 0 1 0 2l-6.6 6.6a1.4 1.4 0 0 1-2 0Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.6 7.4a1.2 1.2 0 1 0-2.4 0 1.2 1.2 0 0 0 2.4 0Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10.4 12.6l3.6 3.6M12.8 10.2l2.2 2.2`})]}),klaim:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5 3.4h8.2l3.6 3.6v5.2M5 3.4v17.2h6.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M13.2 3.4V7h3.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M17.2 12.4l3.6 1.4v3c0 2.2-1.6 3.6-3.6 4.4-2-.8-3.6-2.2-3.6-4.4v-3Z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M15.8 16.8l1 1 1.8-2`})]}),"tanda-tangan":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M14.6 4.2l5.2 5.2-7.6 7.6-3.8.8.8-3.8Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M11.4 11.4l2 2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M3 20.2c1.6-2.4 2.6-2.4 3 0s1.4 1.4 2.4-.6c.6-1.2 1.4-1.2 1.8.2`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M13.4 20.6h7.6`})]}),"izin-usaha":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.6 4.4h14.8v15.2H4.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.6 8.2c1.2 1.2 2.5 1.2 3.7 0 1.2 1.2 2.5 1.2 3.7 0 1.2 1.2 2.5 1.2 3.7 0 1.2 1.2 2.5 1.2 3.7 0`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7.4 12.4h6M7.4 15.2h3.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M14.6 15.6l1.2 1.2 2.2-2.4`})]}),"sendok-garpu":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.2 3.2v5.2a2.2 2.2 0 0 0 4.4 0V3.2M8.4 3.2v17.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M16.4 3.4c1.8 0 2.8 1.8 2.8 3.8s-1.2 3.6-2.8 3.6-2.8-1.6-2.8-3.6 1-3.8 2.8-3.8Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M16.4 10.8v10`})]}),kredit:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6 2.8h8.6l3.8 3.8v14.6H6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M14.6 2.8v3.8h3.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4 17l5.4-6.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M10.4 11.2a.9.9 0 1 0-1.8 0 .9.9 0 0 0 1.8 0ZM15.6 16.6a.9.9 0 1 0-1.8 0 .9.9 0 0 0 1.8 0Z`})]}),"komisi-aplikasi":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.2 4.4a1.6 1.6 0 0 1 1.6-1.6h7.4a1.6 1.6 0 0 1 1.6 1.6v15.2a1.6 1.6 0 0 1-1.6 1.6H5.8a1.6 1.6 0 0 1-1.6-1.6Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.4 18.2h2.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M22 14.2a3.4 3.4 0 1 0-6.8 0 3.4 3.4 0 0 0 6.8 0Z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M17.4 16l2.8-3.6M17.6 12.8h.1M20 15.6h.1`})]}),kambing:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.8 12.6c0-2 1.6-3.4 3.6-3.4h6.4c2 0 3.4 1.4 3.4 3.4v1c0 1.4-1 2.4-2.4 2.4H7.2c-1.4 0-2.4-1-2.4-2.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7.4 16v4.2M10 16v4.2M13.2 16v4.2M15.8 16v4.2M4.8 11.4l-1.4-1.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M17.4 10.4 19.4 8.2h1.8l.8 2.6-1.6 1.2h-1.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M19.6 8.2c-.2-1.8.8-3 2.4-3.2M21.2 12.2l.2 1.8`})]}),pembalut:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.4c4.6 0 6 1.8 4.8 4.4-.9 2-.9 3.6 0 5.6 1.2 2.8-.2 4.8-4.8 4.8s-6-2-4.8-4.8c.9-2 .9-3.6 0-5.6C6 5.2 7.4 3.4 12 3.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 5.8c2.6 0 3.2 1 2.6 2.4-.8 2-.8 3.6 0 5.6.6 1.4 0 2.4-2.6 2.4s-3.2-1-2.6-2.4c.8-2 .8-3.6 0-5.6C8.8 6.8 9.4 5.8 12 5.8Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 9.8c-.7 1-1.1 1.7-1.1 2.3a1.1 1.1 0 0 0 2.2 0c0-.6-.4-1.3-1.1-2.3Z`})]}),taksi:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 15.8v-2.6c0-.8.4-1.4 1.2-1.6l1.8-.4 1.8-3.2c.3-.6.9-.9 1.5-.9h4.6c.6 0 1.2.3 1.5.9l1.8 3.2 1.8.4c.8.2 1.2.8 1.2 1.6v2.6h-2.2M7.4 15.8h9.2M3.4 15.8h1.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10.2 7.1V5.2h3.6v1.9`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M5 16.2a1.6 1.6 0 1 0 3.2 0 1.6 1.6 0 1 0-3.2 0M15.8 16.2a1.6 1.6 0 1 0 3.2 0 1.6 1.6 0 1 0-3.2 0`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M12 7.4v3.8M7.8 11.2h8.4`})]})}),Pv=Object.freeze({wallet:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 8.4a2 2 0 0 1 2-2h11.2a2 2 0 0 1 2 2`}),(0,Y.jsx)(`rect`,{className:`pi-b`,x:`3.4`,y:`8.4`,width:`17.2`,height:`11.2`,rx:`2.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M20.6 12.4h-3.8a1.8 1.8 0 0 0 0 3.6h3.8`})]}),bank:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 9.4 12 4.2l8.6 5.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.2 11.4v6.2M10.4 11.4v6.2M13.6 11.4v6.2M17.8 11.4v6.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M3.8 20.2h16.4`})]}),"e-wallet":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`6.4`,y:`2.6`,width:`11.2`,height:`18.8`,rx:`2.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10 18.6h4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.6 8.6h4.8v3.8H9.6z`})]}),cash:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`2.6`,y:`6.4`,width:`18.8`,height:`11.2`,rx:`1.8`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`12`,r:`2.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M5.8 9.6h.01M18.2 14.4h.01`})]}),transfer:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4 8.6h13l-3.2-3.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M20 15.4H7l3.2 3.2`})]}),expense:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 4v11.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m7.6 11.2 4.4 4.4 4.4-4.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.4 19.6h15.2`})]}),income:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 19.6V8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m7.6 12.4 4.4-4.4 4.4 4.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.4 4.4h15.2`})]}),"safe-to-spend":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.6 16.4a9.4 9.4 0 0 1 18.8 0`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.6 20h10.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6.6 18v4M17.4 18v4`})]}),protected:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`2.8`,y:`7.4`,width:`18.4`,height:`9.2`,rx:`4.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.6 12h6.4`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`16.7`,cy:`12`,r:`2.2`})]}),goal:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`13.4`,r:`7.2`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`13.4`,r:`3.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`m12 13.4 7.4-7.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M17.4 4v4h4`})]}),debt:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M9.8 13.6 7.2 16.2a3.6 3.6 0 0 1-5.1-5.1l2.6-2.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m14.2 10.4 2.6-2.6a3.6 3.6 0 0 1 5.1 5.1l-2.6 2.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`m10.4 10.4 3.2 3.2`})]}),receivable:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 20.2h6.4l7-2.2a1.8 1.8 0 0 0-1-3.4l-4.2 1`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 14.6h3.2v5.6H3.4z`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`14.6`,cy:`7`,r:`3.6`})]}),budget:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`2.8`,y:`5.6`,width:`18.4`,height:`12.8`,rx:`2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M2.8 5.6 12 12.8l9.2-7.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 12.8v5.6`})]}),"net-worth":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.6v16.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5 20.4h14`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4 8.6h6.4l-3.2 5.4z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M13.6 8.6H20l-3.2 5.4z`})]}),recurring:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`12`,r:`8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 7.2V12l3.4 1.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M17.6 4.6 20.4 6l-1.4 2.8`})]}),cashflow:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8 16.4c3.2 0 3.2-8.8 6.4-8.8s3.2 8.8 6.4 8.8 2.6-4.4 5.6-4.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M2.8 20.4h18.4`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`9.2`,cy:`7.6`,r:`1.4`})]}),report:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`4`,y:`3.4`,width:`16`,height:`17.2`,rx:`2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8 15.6v-3.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 15.6V8.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M16 15.6v-5`})]}),"chart-bars":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.6 20.4h16.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.6 20.4v-5.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 20.4V8.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M17.4 20.4v-8.4`})]}),"chart-line":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.6 20.4h16.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m4.6 16.4 4.4-5 3.6 2.8 6.8-8`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`19.4`,cy:`6.2`,r:`1.5`})]}),"chart-donut":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`12`,r:`8.4`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`12`,r:`3.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 3.6a8.4 8.4 0 0 1 8.4 8.4`})]}),health:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8 12.4h4l1.8-4.2 3 9.2 2.4-6 1.6 3h6.4`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`20.4`,cy:`14.4`,r:`1.4`})]}),scenario:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 21v-6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 15 6 8.6M12 15V6.6M12 15l6-6.4`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`5.4`,cy:`7.6`,r:`1.6`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`12`,cy:`5`,r:`1.6`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`18.6`,cy:`7.6`,r:`1.6`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`12`,cy:`21`,r:`1.2`})]}),household:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`8.4`,cy:`8`,r:`3.2`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`16.4`,cy:`9.6`,r:`2.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M3 20.4c0-3.2 2.4-5.6 5.4-5.6s5.4 2.4 5.4 5.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M15 15.2c3 0 6 1.8 6 5.2`})]}),orang:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`7.4`,r:`3.7`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.2 20.4c0-3.9 3.1-6.7 6.8-6.7s6.8 2.8 6.8 6.7`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.8 20.6h14.4`})]}),keluarga:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`6.6`,cy:`6.8`,r:`2.9`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`17.4`,cy:`6.8`,r:`2.9`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`12`,cy:`13.2`,r:`2.1`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M2.4 20.4c0-2.9 1.9-5.1 4.2-5.1M21.6 20.4c0-2.9-1.9-5.1-4.2-5.1M8.4 20.4c0-2.1 1.6-3.6 3.6-3.6s3.6 1.5 3.6 3.6`})]}),split:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.6v6.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 10.4 5.6 20.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`m12 10.4 6.4 10`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`12`,cy:`3.6`,r:`1.4`})]}),automation:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4 7.4h8.4`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`16`,cy:`7.4`,r:`2.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M20 16.6h-8.4`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`8`,cy:`16.6`,r:`2.6`})]}),ledger:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5 3.6h11.6A2.4 2.4 0 0 1 19 6v14.4H7.4A2.4 2.4 0 0 1 5 18V3.6Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5 18a2.4 2.4 0 0 1 2.4-2.4H19`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.6 7.6h6.8M8.6 11h4.4`})]}),restore:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.6 12a8.4 8.4 0 1 0 2.5-6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.6 4.4V10h5.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 8.2V12l2.8 2`})]}),backup:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4 19.4a4.2 4.2 0 0 1 .5-8.4 6.2 6.2 0 0 1 12.1 1.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M18 12.6a3.4 3.4 0 0 1 .4 6.8H6.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 21.4v-7M9.6 16.4 12 14l2.4 2.4`})]}),integrity:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M9.74 10.87A2.4 2.4 0 0 1 13.13 14.26L9.74 17.65A2.4 2.4 0 0 1 6.35 14.26Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M14.26 6.35A2.4 2.4 0 0 1 17.65 9.74L14.26 13.13A2.4 2.4 0 0 1 10.87 9.74Z`})]}),install:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`6.6`,y:`2.6`,width:`10.8`,height:`18.8`,rx:`2.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 7v7.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`m9.4 11.8 2.6 2.6 2.6-2.6`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M10.4 18.6h3.2`})]}),"safe-mode":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.2 21 8v8l-9 4.8L3 16V8Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 9.4v4`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`12`,cy:`16`,r:`1`})]}),duplicate:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.4`,y:`3.4`,width:`12`,height:`12`,rx:`2`}),(0,Y.jsx)(`rect`,{className:`pi-b`,x:`8.6`,y:`8.6`,width:`12`,height:`12`,rx:`2`})]}),receipt:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5.4 2.8h13.2v18.4l-2.2-1.4-2.2 1.4-2.2-1.4-2.2 1.4-2.2-1.4-2.2 1.4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.6 7.6h6.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.6 11.4h6.8`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M8.6 15.2h4`})]}),conversation:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 6.4a2.4 2.4 0 0 1 2.4-2.4h12.4a2.4 2.4 0 0 1 2.4 2.4v7.2a2.4 2.4 0 0 1-2.4 2.4H9l-5.6 4Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7.4 8.6h9.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7.4 12h5.6`})]}),mic:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`9.2`,y:`2.6`,width:`5.6`,height:`11.2`,rx:`2.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.6 11.6a6.4 6.4 0 0 0 12.8 0`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 18v3.4`})]}),camera:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 8.4V5a1.6 1.6 0 0 1 1.6-1.6h3.4M20.6 8.4V5a1.6 1.6 0 0 0-1.6-1.6h-3.4M3.4 15.6V19a1.6 1.6 0 0 0 1.6 1.6h3.4M20.6 15.6V19a1.6 1.6 0 0 1-1.6 1.6h-3.4`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`12`,r:`3.6`})]}),freshness:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`12`,r:`8.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 12V6.8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 12h4.2`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`12`,cy:`12`,r:`1.1`})]}),horizon:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.6 18h18.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.4 18a6.6 6.6 0 0 1 13.2 0`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 5.4V2.8M18.6 8 20.4 6.2M5.4 8 3.6 6.2`})]})}),Fv=Object.freeze({"nav-today":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.5 11.2 12 4.2l8.5 7`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.8 9.6V18.8a1.6 1.6 0 0 0 1.6 1.6h9.2a1.6 1.6 0 0 0 1.6-1.6V9.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10 20.4v-3.9a2 2 0 0 1 4 0v3.9`})]}),"nav-plan":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6 21V9`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6 9c0-3 3-4 6-4s6-1 6-4`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`6`,cy:`21`,r:`1.6`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`18`,cy:`3`,r:`1.6`})]}),hitung:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`5`,y:`3`,width:`14`,height:`18`,rx:`2.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.2 7.2h7.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.6 12h.01M12 12h.01M15.4 12h.01`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M8.6 16.4h.01M12 16.4h.01M15.4 16.4h.01`})]}),"nav-future":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.8 20.5h18.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8.2 20.5v-6.2M8.2 17l-2-1.6M5.1 14.3a3.6 3.6 0 0 1 .3-6.9 3.9 3.9 0 0 1 7.4-.4 3.5 3.5 0 0 1-1.2 7.3Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M18 20.5v-5.4M18 18.4c1.3-.1 2.3.5 2.7 1.6-1.3.2-2.3-.4-2.7-1.6Z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M18 15.1c-1.9 0-3-1.4-3-3.6l1.5 1 1.5-2.2 1.5 2.2 1.5-1c0 2.2-1.1 3.6-3 3.6Z`})]}),"nav-data":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.5`,y:`4`,width:`17`,height:`6`,rx:`2`}),(0,Y.jsx)(`rect`,{className:`pi-b`,x:`3.5`,y:`14`,width:`17`,height:`6`,rx:`2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8 7h3`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M8 17h3`})]}),catat:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M15.4 3.6 20.4 8.6 9.9 19.1l-5.9 1 1-5.9z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M13.4 5.6 18.4 10.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4 21.5h16`})]}),"catat-tunas":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 21.2v-7.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M11.8 13.9C11.6 9.5 9.1 6.8 4.3 6.5c.2 4.6 2.8 7.3 7.5 7.4Z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12.2 11.7c.2-4.6 2.9-7.5 7.6-7.8-.2 4.8-3 7.6-7.6 7.8Z`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M8.1 21.2h7.8`})]}),salin:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`4`,y:`7`,width:`11`,height:`13`,rx:`2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8 4h9a2 2 0 0 1 2 2v10`})]}),"arsip-skenario":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`4`,y:`8`,width:`16`,height:`12`,rx:`2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3 5h18v3H3z`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M10 13h4`})]}),rentang:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M5 6v12`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M19 6v12`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M5 12h14`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`12`,cy:`12`,r:`2.2`})]}),"jadwal-bangun":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3 18h18`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6 18V9.5`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 18V5.5`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M18 18v-8`})]}),kamar:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4 20V5.2a1.2 1.2 0 0 1 1.2-1.2H14a1.2 1.2 0 0 1 1.2 1.2V20`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3 20h18`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M17.5 20v-4.4h3.2V20`}),(0,Y.jsx)(`circle`,{className:`pi-d`,cx:`12.4`,cy:`12.4`,r:`0.9`})]}),"umur-pakai":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M7 3.5h10`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7 20.5h10`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8 3.5c0 4 4 5.6 4 8.5s-4 4.5-4 8.5`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M16 3.5c0 4-4 5.6-4 8.5s4 4.5 4 8.5`})]}),mikrofon:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`9`,y:`3`,width:`6`,height:`10`,rx:`3`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5.5 11a6.5 6.5 0 0 0 13 0`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 17.5V21`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M8.5 21h7`})]}),suara:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4 9.5h3.4L12 5.6v12.8l-4.6-3.9H4z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M15.2 9.2a4 4 0 0 1 0 5.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M17.8 6.6a7.6 7.6 0 0 1 0 10.8`})]}),sunyi:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.6 9.6h3.3l4.5-3.8v12.4l-4.5-3.8H3.6z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M15.4 9.4l5 5.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M20.4 9.4l-5 5.2`})]}),buku:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 6.4C9.8 5 6.8 4.6 3.6 5.2v13c3.2-.6 6.2-.2 8.4 1.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 6.4c2.2-1.4 5.2-1.8 8.4-1.2v13c-3.2-.6-6.2-.2-8.4 1.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 6.4v13`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M6.2 9.4c1.4-.2 2.6 0 3.6.5M14.2 9.9c1-.5 2.2-.7 3.6-.5`})]}),piala:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M7.2 4h9.6v4.6a4.8 4.8 0 0 1-9.6 0z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M7.2 6H4.6a2.6 2.6 0 0 0 2.9 3.4M16.8 6h2.6a2.6 2.6 0 0 1-2.9 3.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 13.4v3.6M8.4 20.2h7.2l-.8-3.2H9.2z`})]}),gambar:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.6`,y:`4.6`,width:`16.8`,height:`14.8`,rx:`2.6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.8 16.6l5-5.2 4 4 2.6-2.6 5 4.6`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`15.6`,cy:`9`,r:`1.7`})]}),search:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`10.5`,cy:`10.5`,r:`6.5`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m15.4 15.4 4.6 4.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M7.4 10.5a3.1 3.1 0 0 1 3.1-3.1`})]}),bell:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6 10a6 6 0 0 1 12 0c0 4 1.4 5.4 2 6H4c.6-.6 2-2 2-6Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M10 19.5a2.2 2.2 0 0 0 4 0`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 4V2.4`})]}),settings:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.2 14 5l2.6-.5.9 2.5 2.3 1.3-.8 2.5.8 2.5-2.3 1.3-.9 2.5-2.6-.5-2 1.8-2-1.8-2.6.5-.9-2.5L4.2 14 5 11.5 4.2 9l2.3-1.3.9-2.5L10 5.7Z`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`11.6`,r:`3`})]}),help:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`12`,r:`9`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.4 9.3a2.7 2.7 0 0 1 5.2.9c0 1.8-2.6 2.2-2.6 4`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`12`,cy:`17.4`,r:`1`})]}),back:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`m10 6-6 6 6 6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4 12h16`})]}),close:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`m6 6 12 12`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m18 6-12 12`})]}),menu:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4 7h16`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4 12h16`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4 17h16`})]}),filter:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.5 5h17l-6.6 7.6v5.6L10.1 21v-8.4z`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`20.6`,r:`0.9`})]}),sort:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4 7h12`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4 12h8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4 17h4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M18 5v14l3-3`})]}),check:(0,Y.jsx)(Y.Fragment,{children:(0,Y.jsx)(`path`,{className:`pi-a`,d:`m4.5 12.6 4.7 4.7L19.5 7`})}),"chevron-right":(0,Y.jsx)(Y.Fragment,{children:(0,Y.jsx)(`path`,{className:`pi-a`,d:`m9 5 7 7-7 7`})}),alert:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.4 22 20.6H2Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 10v4.6`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`12`,cy:`17.6`,r:`1`})]}),info:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`12`,r:`9`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 11.2v5.4`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`12`,cy:`7.8`,r:`1`})]}),offline:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6.4 18.5a4 4 0 0 1 .5-8 6 6 0 0 1 11.1-1.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M18.4 10.4a4 4 0 0 1 .6 8h-8`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`m3.6 3.6 16.8 16.8`})]}),sync:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.6 11a7.4 7.4 0 0 1 12.6-4.4l2.2 2.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M19.4 13a7.4 7.4 0 0 1-12.6 4.4L4.6 15.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M19.4 4.4v4.4h-4.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M4.6 19.6v-4.4H9`})]}),lock:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`4.5`,y:`10.5`,width:`15`,height:`10.5`,rx:`2.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M8 10.5V7.8a4 4 0 0 1 8 0v2.7`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 14.4v3`})]}),shield:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 2.8 20 6v6.2c0 4.6-3.3 7.9-8 9-4.7-1.1-8-4.4-8-9V6Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m8.6 12.2 2.5 2.5 4.4-4.9`})]}),eye:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M2.6 12S6 5.8 12 5.8 21.4 12 21.4 12 18 18.2 12 18.2 2.6 12 2.6 12Z`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`12`,r:`3.1`})]}),"eye-off":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.2 8.4C2.9 9.9 2.6 12 2.6 12s3.4 6.2 9.4 6.2c1.7 0 3.2-.5 4.4-1.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M19 15.1c1.6-1.6 2.4-3.1 2.4-3.1S18 5.8 12 5.8c-.9 0-1.7.1-2.5.4`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`m3.6 3.6 16.8 16.8`})]}),undo:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.4 9.4h5.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M4.4 9.4V4.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4.9 9.9A8 8 0 1 1 4 15.4`})]}),trash:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4.6 6.6h14.8`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M9.4 6.6V4.4h5.2v2.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M6.6 6.6 7.6 20a1.5 1.5 0 0 0 1.5 1.4h5.8a1.5 1.5 0 0 0 1.5-1.4l1-13.4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M10.4 10.6v6.6M13.6 10.6v6.6`})]}),edit:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M4 20h4.2L20 8.2 15.8 4 4 15.8Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m14.2 5.6 4.2 4.2`})]}),plus:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 5v14`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M5 12h14`})]}),download:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 3.4v11.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m7.4 10.2 4.6 4.6 4.6-4.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4 18.4v1.4a1.4 1.4 0 0 0 1.4 1.4h13.2a1.4 1.4 0 0 0 1.4-1.4v-1.4`})]}),upload:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M12 20.6V9.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`m7.4 13.8 4.6-4.6 4.6 4.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M4 5.6V4.2a1.4 1.4 0 0 1 1.4-1.4h13.2A1.4 1.4 0 0 1 20 4.2v1.4`})]}),situs:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`12`,r:`9`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3 12h18`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M12 3c3 3.2 3 14.8 0 18c-3-3.2-3-14.8 0-18`})]}),sosial:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.5`,y:`3.5`,width:`17`,height:`17`,rx:`5`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`12`,r:`4`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`16.8`,cy:`7.2`,r:`1`})]}),clock:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`12`,cy:`12`,r:`9`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M12 6.6V12l3.4 2`})]}),calendar:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`3.5`,y:`5`,width:`17`,height:`16`,rx:`2.4`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.5 9.8h17`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8 3v4M16 3v4`}),(0,Y.jsx)(`path`,{className:`pi-d`,d:`M7.6 13.6h3v3h-3z`})]}),document:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M6 2.8h7.4L19 8.4V21a1.2 1.2 0 0 1-1.2 1.2H6A1.2 1.2 0 0 1 4.8 21V4A1.2 1.2 0 0 1 6 2.8Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M13.4 2.8v5.6H19`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8 12.6h7M8 15.8h7M8 19h4`})]}),refresh:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M20 12a8 8 0 1 1-2.6-5.9`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M20 3.6V9h-5.4`})]}),pending:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`circle`,{className:`pi-a`,cx:`5.6`,cy:`12`,r:`1.8`}),(0,Y.jsx)(`circle`,{className:`pi-b`,cx:`12`,cy:`12`,r:`1.8`}),(0,Y.jsx)(`circle`,{className:`pi-c`,cx:`18.4`,cy:`12`,r:`1.8`})]}),empty:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3.4 9.6h17.2v9a2 2 0 0 1-2 2H5.4a2 2 0 0 1-2-2Z`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M3.4 9.6 6.6 4h10.8l3.2 5.6`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M9.4 13.4h5.2`})]}),privacy:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`path`,{className:`pi-a`,d:`M3 12s3.6-6 9-6 9 6 9 6`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.4 14.4h11.2`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8.4 18h7.2`})]}),keyboard:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`rect`,{className:`pi-a`,x:`2.6`,y:`6`,width:`18.8`,height:`12`,rx:`2.2`}),(0,Y.jsx)(`path`,{className:`pi-b`,d:`M6.4 9.6h.01M9.6 9.6h.01M12.8 9.6h.01M16 9.6h.01`}),(0,Y.jsx)(`path`,{className:`pi-c`,d:`M8 14.4h8`})]})});Object.freeze({small:16,compact:20,default:24,large:32,hero:48}),Object.freeze({small:`var(--pantur-sys-size-icon-small)`,compact:`var(--pantur-sys-size-icon-compact)`,default:`var(--pantur-sys-size-icon-default)`,large:`var(--pantur-sys-size-icon-large)`,hero:`var(--pantur-sys-size-icon-hero)`});const Iv=Object.freeze({...Fv,...Pv,...Mv,...Nv}),Lv=new Map;Object.freeze(Object.keys(Iv).sort());function Rv(e){return typeof e==`string`&&(Object.hasOwn(Iv,e)||Lv.has(e))}const zv=uv.parse(`category-override-v1`),Bv=Object.freeze({set:`CATEGORY_OVERRIDE_SET`,cleared:`CATEGORY_OVERRIDE_CLEARED`}),Vv=u_({schemaVersion:b_(`1`),code:Ag().refine(e=>Y_.has(e),`not a built-in category`),label:Ag().trim().min(1).max(40).optional(),icon:Ag().refine(Rv,`unknown icon`).transform(e=>e).optional(),group:K_.optional(),hidden:n_().optional(),pinned:n_().optional()}).strict(),Hv=new Map([[zv,Vv]]),Uv=new Map([[zv,new Map([[`CREATE`,new Set([Bv.set])],[`REPLACE`,new Set([Bv.set])],[`SOFT_DELETE`,new Set([Bv.cleared])]])]]),Wv=uv.parse(`custom-category-v1`),Gv=/^CUSTOM_[A-Z0-9_]{16,64}$/,Kv=Object.freeze({created:`CUSTOM_CATEGORY_CREATED`,edited:`CUSTOM_CATEGORY_EDITED`,archived:`CUSTOM_CATEGORY_ARCHIVED`,restored:`CUSTOM_CATEGORY_RESTORED`}),qv=u_({schemaVersion:b_(`1`),code:Ag().regex(Gv),label:Ag().trim().min(1).max(40),flow:G_.exclude([`any`]),group:K_,icon:Ag().refine(Rv,`unknown icon`).transform(e=>e),aliases:c_(Ag().trim().min(1).max(30)).max(12)}).strict();new Map([[Wv,qv],...Hv]),new Map([...Uv,[Wv,new Map([[`CREATE`,new Set([Kv.created])],[`REPLACE`,new Set([Kv.edited,Kv.restored])],[`SOFT_DELETE`,new Set([Kv.archived])]])]]);const Jv={kind:`obligation`,to:`/plan/obligations/new`,icon:`calendar`},Yv={kind:`subscription`,to:`/plan/subscriptions`,icon:`sync`},Xv={kind:`document`,to:`/plan/documents`,icon:`document`};Object.freeze({LISTRIK:{...Jv,invitation:`Jadikan tagihan listrik ini kewajiban rutin`},AIR_PDAM:{...Jv,invitation:`Jadikan tagihan air ini kewajiban rutin`},INTERNET_WIFI:{...Jv,invitation:`Jadikan internet ini kewajiban rutin`},IURAN_LINGKUNGAN:{...Jv,invitation:`Jadikan iuran lingkungan ini kewajiban rutin`},PULSA_KUOTA:{...Jv,invitation:`Jadikan pulsa/kuota ini kewajiban rutin`},SEWA_KOS:{...Jv,invitation:`Jadikan sewa ini kewajiban rutin`},CICILAN_KPR:{...Jv,invitation:`Jadikan cicilan rumah ini kewajiban rutin`},ART_ASISTEN:{...Jv,invitation:`Jadikan gaji asisten rumah tangga ini kewajiban rutin`},BPJS_KESEHATAN:{...Jv,invitation:`Jadikan iuran BPJS ini kewajiban rutin`},LANGGANAN_DIGITAL:{...Yv,invitation:`Catat ini di daftar langganan`},PAJAK_KENDARAAN:{...Xv,invitation:`Catat masa berlaku STNK-nya`}}),Object.freeze({AMOUNT_MISSING:`Nominal belum terbaca. Isi sendiri sebelum menyimpan.`,AMOUNT_MULTIPLE:`Ada lebih dari satu angka. Periksa nominal yang dipakai.`,AMOUNT_TOO_LARGE:`Nominal terlalu besar untuk dibaca otomatis. Isi manual.`,CATEGORY_MISSING:`Kategori belum terbaca. Pilih kategori sebelum menyimpan.`,CATEGORY_MULTIPLE:`Beberapa kategori cocok. Pastikan pilihannya benar.`,DATE_MULTIPLE:`Ada lebih dari satu petunjuk tanggal. Periksa tanggalnya.`,DATE_IN_FUTURE:`Tanggalnya di masa depan. Pastikan ini memang yang kamu maksud.`,KIND_UNCERTAIN:`Belum jelas ini pemasukan atau pengeluaran. Pastikan pilihannya.`,ACCOUNT_MISSING:`Akun belum terbaca. Pilih akun sebelum menyimpan.`,INPUT_TRUNCATED:`Teks terlalu panjang dan dipotong sebelum dibaca.`});const Zv=Object.freeze([{suffix:`miliar`,factor:1000000000n},{suffix:`milyar`,factor:1000000000n},{suffix:`juta`,factor:1000000n},{suffix:`jtan`,factor:1000000n},{suffix:`jt`,factor:1000000n},{suffix:`ribu`,factor:1000n},{suffix:`rb`,factor:1000n},{suffix:`k`,factor:1000n}]),Qv=Object.freeze([`dapat`,`dapet`,`terima`,`diterima`,`masuk`,`gajian`,`gaji`,`bonus`,`cashback`,`refund`,`dibayar`,`hasil`,`untung`,`laba`,`omzet`,`jual`,`panen`,`dikirimi`,`dikasih`,`komisi`,`honor`,`dividen`,`bunga`,`imbal`]),$v=Object.freeze([`bayar`,`beli`,`belanja`,`keluar`,`habis`,`isi`,`top up`,`topup`,`jajan`,`kirim`,`sedekah`,`zakat`,`infaq`,`cicilan`,`angsuran`,`setor`,`iuran`,`sewa`,`servis`,`ongkos`,`biaya`,`tagihan`]),ey=Object.freeze(`cash.tunai.dompet.gopay.ovo.dana.shopeepay.linkaja.bca.bri.bni.mandiri.bsi.cimb.permata.jago.seabank.blu.jenius.danamon.btn.muamalat.neo.rekening.bank.atm.qris`.split(`.`)),ty=Object.freeze([{phrase:`kemarin lusa`,days:2},{phrase:`kemaren lusa`,days:2},{phrase:`kemarin`,days:1},{phrase:`kemaren`,days:1},{phrase:`hari ini`,days:0},{phrase:`barusan`,days:0},{phrase:`tadi`,days:0},{phrase:`minggu lalu`,days:7},{phrase:`seminggu lalu`,days:7},{phrase:`bulan lalu`,days:30}]),ny=/(?:rp\s*)?(\d{1,3}(?:\.\d{3})+|\d+)(?:[.,](\d{1,3}))?\s*(miliar|milyar|juta|jtan|jt|ribu|rb|k)?/g,ry=/\b(\d{1,2})[/-](\d{1,2})(?:[/-](\d{2,4}))?\b/g,iy=Object.freeze({jan:1,feb:2,mar:3,apr:4,mei:5,may:5,jun:6,jul:7,agu:8,agt:8,ags:8,aug:8,sep:9,okt:10,oct:10,nov:11,des:12,dec:12}),ay=/\b(\d{1,2}) (jan(?:uari|uary)?|feb(?:ruari|ruary)?|mar(?:et|ch)?|apr(?:il)?|mei|may|jun[ie]?|jul[iy]?|agu(?:stus)?|agt|ags|aug(?:ust)?|sept?(?:ember)?|okt(?:ober)?|oct(?:ober)?|nov(?:ember)?|des(?:ember)?|dec(?:ember)?)\b(?: (20[2-4]\d)\b(?![.,]\d| ?(?:ribu|rb|k|juta|jt)\b))?/g;function oy(e){return e.replace(ay,(e,t,n,r)=>`${t}/${iy[n.slice(0,3)]}${r?`/${r}`:``}`)}function sy(e){return e.replace(/\b\d{1,2}[/-]\d{1,2}(?:[/-]\d{2,4})?\b(?! ?(?:ribu|rb|k|juta|jt|jtan|miliar|milyar)\b)/g,` `)}function cy(e,t){let n=e.indexOf(t);for(;n!==-1;){let r=n===0?` `:e[n-1]??` `,i=e[n+t.length]??` `;if(!/[a-z0-9]/.test(r)&&!/[a-z0-9]/.test(i))return!0;n=e.indexOf(t,n+1)}return!1}function ly(e){return e.toLowerCase().replace(/[\u0000-\u001f\u007f]/g,` `).replace(/\s+/g,` `).trim()}function uy(e,t,n){let r=e.includes(`.`),i=e.replaceAll(`.`,``);if(i.length>18)return null;let a=n?Zv.find(e=>e.suffix===n)?.factor??1n:1n,o=t!==void 0&&(!r||t.length!==3)?(t??``).slice(0,3):``,s=10n**BigInt(o.length),c=(BigInt(i)*s+BigInt(o===``?`0`:o))*a*100n/s;return c<=0n||c>999999999999999999n?null:{minor:c,hadSuffix:n!==void 0}}function dy(e,t){ny.lastIndex=0;let n=[],r=!1;for(let t of e.matchAll(ny)){let e=uy(t[1]??``,t[2],t[3]);e?n.push(e):r=!0}if(n.length===0)return t.add(r?`AMOUNT_TOO_LARGE`:`AMOUNT_MISSING`),null;n.length>1&&t.add(`AMOUNT_MULTIPLE`),r&&t.add(`AMOUNT_TOO_LARGE`);let i=n.filter(e=>e.hadSuffix),a=i.length>0?i:n;return a.reduce((e,t)=>t.minor>e.minor?t:e,a[0]).minor}function fy(e,t){let n=Qv.filter(t=>cy(e,t)),r=$v.filter(t=>cy(e,t));return n.length>0&&r.length>0&&t.add(`KIND_UNCERTAIN`),n.length>r.length?`income`:(r.length===0&&n.length===0&&t.add(`KIND_UNCERTAIN`),`expense`)}function py(e,t,n){ry.lastIndex=0;let r=[...e.matchAll(ry)],i=ty.filter(t=>cy(e,t.phrase)),a=i.filter(e=>!i.some(t=>t!==e&&t.phrase.includes(e.phrase)));r.length+a.length>1&&t.add(`DATE_MULTIPLE`);let o=r[0];if(o){let e=Number(o[1]),r=Number(o[2]),i=o[3],a=r-Number(n.slice(5,7)),s=i===void 0?Number(n.slice(0,4))-+(a>6):i.length===2?2e3+Number(i):Number(i),c=`${String(s).padStart(4,`0`)}-${String(r).padStart(2,`0`)}-${String(e).padStart(2,`0`)}`,l=pv.safeParse(c);if(l.success)return l.data>n&&t.add(`DATE_IN_FUTURE`),{relativeDays:null,explicitDate:l.data}}let s=/(\d{1,4})\s*(hari|minggu|bulan)\s*(?:yang\s*)?(?:lalu|kemarin)/.exec(e);if(s){let e=Number(s[1]),t=s[2],n=t===`minggu`?e*7:t===`bulan`?e*30:e;if(Number.isFinite(n)&&n>0&&n<=730)return{relativeDays:n,explicitDate:null}}let c=a[0];return{relativeDays:c?c.days:null,explicitDate:null}}function my(e,t,n){let r=[];for(let n of J_){if(n.flow!==`any`&&n.flow!==t)continue;let i=0;for(let t of n.keywords)cy(e,t)&&(i=Math.max(i,t.length));i>0&&r.push({code:n.code,weight:i})}if(r.length===0)return n.add(`CATEGORY_MISSING`),{code:null,alternatives:Object.freeze([])};r.sort((e,t)=>t.weight-e.weight||e.code.localeCompare(t.code));let i=r[0],a=r.slice(1,4).map(e=>e.code);return r.some(e=>e!==i&&e.weight===i.weight)&&n.add(`CATEGORY_MULTIPLE`),{code:i.code,alternatives:Object.freeze(a)}}function hy(e,t){let n=ey.find(t=>cy(e,t));return n||t.add(`ACCOUNT_MISSING`),n??null}function gy(e,t){let n=new Set,r=typeof e==`string`?e:``,i=r.length>200?r.slice(0,200):r;i.length<r.length&&n.add(`INPUT_TRUNCATED`);let a=ly(i),o=fy(a,n),s=oy(a),c=dy(sy(s),n),l=py(s,n,t),u=my(a,o,n),d=hy(a,n);return Object.freeze({parserVersion:`1.0.0`,originalText:i,kind:o,amountMinor:c===null?null:c.toString(),relativeDays:l.relativeDays,explicitDate:l.explicitDate,categoryCode:u.code,categoryAlternatives:u.alternatives,accountHint:d,note:a.slice(0,140),ambiguities:Object.freeze([...n].sort())})}const _y=10n**12n;function vy(e){return BigInt(Math.max(e,0))*_y/(1000n*12n)}function yy(e,t){let n=_y,r=_y+e;for(let e=0;e<t;e+=1)n=n*r/_y;return n}function by(e,t,n){if(n<=0||e<=0n)return 0n;let r=vy(t);if(r===0n)return e/BigInt(n)+(e%BigInt(n)===0n?0n:1n);let i=yy(r,n),a=_y*(i-_y);if(a<=0n)return e/BigInt(n);let o=e*r*i;return o/a+(o%a===0n?0n:1n)}var xy=n({arisan:()=>Fy,catat:()=>Oy,investasi:()=>Iy,kalender:()=>Ay,kpr:()=>Ly,mobil:()=>Ry,tagihan:()=>jy,teks:()=>Sy});const Sy=(e,t)=>{e&&e.v!==t&&(e.v=t,e.textContent=t)},Cy=()=>W.W/2,wy=[[`makan`,`kopi`,`jajan`,`kuliner`,`groceries`,`food`],[`transport`,`bensin`,`parkir`,`ojek`,`kendaraan`,`tol`],[`belanja`,`shopping`,`fashion`,`rumah`],[`tagihan`,`listrik`,`internet`,`pulsa`,`utang`,`cicilan`,`kos`,`air`],[`hiburan`,`film`,`game`,`langganan`,`travel`]],Ty=classifyEntry,Ey=[`kopi 25rb`,`bensin 50rb`,`nonton 60rb`,`listrik 310rb`,`sepatu 275rb`,`nasi padang 28rb`,`ojek 18rb`],Dy=[1,2,4,6,5],Oy={warna:`#f4553f`,slab:`#fff3dd`,pipa:`#ffc52e`,bangun(e){let t=e.kotak(`.mesin`);e.masukX,t.x+60,t.x1-60,e.pusat=[0,t.cy],e.padat.push([`k`,t.x,t.y,t.x1,t.y1,26]),e.g=Hl(`.tabung div`,e.el).map((n,r)=>{let i=e.kotak(n),a=e.gelas(i,{warna:`#fff3dd`,lk:34});return{e:n,b:a,k:i,pc:e.pancur(i.cx,t.y1+10,W.s*3,260,Dy[r],{buka:!1,jumlah:0}),n:0,maks:e.muat(a)*.86,rb:U(`b`,n)}}),e.buang(-300,e.y1+24,W.W+300,e.y1+400),e.keluarX=W.W/2;let n=U(`form`,e.el),r=U(`input`,n);bindEntry(e,n,r),e.ketik=(t,n)=>{e.sentuh=W.t+(n?6:0),e.kt={s:t,i:0,t:W.t,c:n}},e.catat=t=>{let n;try{n=gy(t,`2026-12-28`)}catch{return!1}if(!n?.amountMinor||!Number.isSafeInteger(Number(n.amountMinor))||Number(n.amountMinor)<=0)return!1;let r=Number(n.amountMinor)/100,i=Ty(n.categoryCode,t),a=e.g[i];return a.n+=r,e.totals=e.g.map(x=>x.n),a.pc.jumlah=a.pc.keluar+Ml(Math.round(r/1e3*(W.mob?.7:1)),12,a.maks*.6),a.pc.buka=!0,setBucket(a),a.e.animate([{scale:1},{scale:1.08},{scale:1}],{duration:380}),Sy(U(`[data-kabar]`,e.el),`${t} masuk ke ${U(`span`,a.e).textContent}`),Xu(`tetes`),!0}},masuk(e){e.g.forEach((t,n)=>{let r=e.totals?.[n]??[186e3,95e3,24e4,31e4,6e4][n];t.n=r,setBucket(t);let i=Ml(r/1e3*.9,40,t.maks*.7)*.866*W.s*W.s/(t.b.x1-t.b.x0);e.isi([[t.b.x0,t.b.y1-i],[t.b.x1,t.b.y1-i],[t.b.x1,t.b.y1],[t.b.x0,t.b.y1]],Dy[n])}),e.sentuh=W.t-1.6,e.ci=0},tiap(e){let t=U(`input`,e.el);if(e.kt){let n=Math.floor((W.t-e.kt.t)*13);t.placeholder=e.kt.s.slice(0,n)+(n<e.kt.s.length?`|`:``),n>e.kt.s.length+6&&(e.catat(e.kt.s),e.kt=null,e.sentuh=W.t)}else !e.manual&&!reducedMotion.matches&&W.t-e.sentuh>1.7&&document.activeElement!==t&&!t.value&&e.ketik(Ey[e.ci++%Ey.length]);for(let t of e.g)G.daerah(t.k.x,t.k.y,t.k.x1,t.k.y1,e.no,0)>t.maks&&G.daerah(t.k.x,t.b.y1-W.s*1.2,t.k.x1,t.b.y1+20,e.no,1)}},ky=[[25,1,`ngopi`],[62,1,`makan dan parkir`],[18,2,`ojek`],[140,4,`belanja bulanan`],[35,1,`makan siang`],[88,5,`nonton berdua`],[120,1,`makan keluarga`],[22,1,`sarapan`],[54,2,`bensin`],[31,1,`makan siang`],[0,0,``],[215,4,`belanja mingguan`],[96,5,`main ke taman`],[70,1,`makan malam`],[28,1,`kopi`],[45,2,`bensin`],[16,1,`jajan`],[150,6,`internet`],[60,1,`makan`],[175,4,`kado ulang tahun`],[40,5,`gim`],[33,1,`makan siang`],[21,2,`parkir`],[0,0,``],[48,1,`makan`],[230,6,`listrik`],[82,1,`makan keluarga`],[36,2,`tol`]],Ay={tetes:260,warna:`#aee0fb`,slab:`#ff6b57`,riak:.05,bangun(e){let t=e.kotak(`.kotak`),n=W.mob?4:6,r=t.w/7,i=t.h/4;e.k=t,e.pusat=[t.cx-Cy(),t.cy];for(let i=0;i<=7;i++)e.dinding([[t.x+i*r,t.y],[t.x+i*r,t.y1]],{r:n,warna:`#fff3dd`});for(let r=0;r<=4;r++)e.dinding([[t.x,t.y+r*i],[t.x1,t.y+r*i]],{r:n,warna:`#fff3dd`});e.sel=ky.map((e,a)=>({x:t.x+a%7*r+n,y:t.y+(a/7|0)*i+n,w:r-n*2,h:i-n*2,d:e}));let a=e.kotak(`.hp`);e.padat.push([`k`,a.x,a.y,a.x1,a.y1,40]),e.buang(-300,e.y1+24,W.W+300,e.y1+400),e.masukX=null,e.keluarX=W.W*(W.mob?.5:.3);let o=U(`.rinci`,e.el);Hl(`.kotak button`,e.el).forEach((t,n)=>{let r=e.sel[n],i=t=>{Sy(o,r.d[0]?`Tanggal ${n+1}, ${r.d[2]} ${Bl(r.d[0]*1e3)}`:`Tanggal ${n+1}, tidak jajan sama sekali`),e.hidup&&G.dorong(r.x+r.w/2,r.y+r.h,r.w,(Il(W.t)-.5)*300,t?-900:-420)};t.onpointerenter=ev=>{if(ev.pointerType==="mouse"&&!e.pinned)i(0)},t.onclick=()=>{e.pinned=true;for(const b of Hl(".kotak button",e.el))b.setAttribute("aria-pressed",b===t);i(1);Xu("tetes")}})},masuk(e){for(let t of e.sel){let n=t.h*Ml(t.d[0]/250);n>3&&e.isi([[t.x,t.y+t.h-n],[t.x+t.w,t.y+t.h-n],[t.x+t.w,t.y+t.h],[t.x,t.y+t.h]],t.d[1])}}},jy={tetes:!1,warna:`#c9366b`,slab:`#ffc52e`,pipa:`#fff3dd`,bangun(e){let t=e.kotak(`.gajian`),n=W.mob?7:10,r=W.s;e.pusat=[0,t.cy];let i=Hl(`.stoples button`,e.el);e.a=t;let a=t.y1-10;e.q=i.map((t,n)=>{let r=e.kotak(t);return{e:t,k:r,b:e.gelas({...r,y:r.y},{warna:`#fff3dd`,lk:40}),n:+t.dataset.n,bayar:!1}});let o=e.muat(e.q[0].b)*.8;e.R=Math.min(o/12e5,(W.mob?.8:.74)*t.w*(a-t.y)/(.866*r*r)/401e4),e.q.forEach(t=>{t.t=t.n*e.R}),e.q.forEach((e,n)=>{W.mob,e.lx=W.mob?[t.x+t.w*.27,t.x+t.w*.73,t.x+t.w*.055,t.x+t.w*.945][n]:e.k.cx,e.lw=r*2.1});let s=[...e.q].sort((e,t)=>e.lx-t.lx),c=t.x;e.dinding([[t.x,t.y],[t.x,a]],{r:n,warna:`#fff3dd`});for(let t of s)e.dinding([[c,a],[t.lx-t.lw/2-n,a]],{r:n,warna:`#fff3dd`}),c=t.lx+t.lw/2+n;if(e.dinding([[c,a],[t.x1,a],[t.x1,t.y]],{r:n,warna:`#fff3dd`}),e.yb=a,W.mob)for(let t of[2,3]){let r=e.q[t],i=t===2?-1:1,o=r.lx+i*(r.lw/2+n),s=r.lx-i*(r.lw/2+n),c=e.q[t].k.y;e.dinding([[s,a],[s,c-34]],{r:4,warna:`#ffc52e`}),e.dinding([[o,a],[o,c-22],[o-i*30,c-8]],{r:4,warna:`#ffc52e`})}e.q.forEach(t=>{let r=new V(new Ar(t.lw+n*2,n*2.2,50),mu(`#ffc52e`));r.position.set(t.lx-Cy(),-a,0),e.D.add(r),t.m=r,t.b0=0,t.e.onclick=()=>{e.manual=true,e.auto=Infinity,e.ulang=0,e.bayar(t),e.paid=e.q.map(x=>x.bayar)}}),e.bayar=e=>{e.bayar||(e.bayar=!0,e.e.classList.add(`lunas`),Sy(U(`span`,e.e),`Lunas`),Xu(`buka`))},e.pc=e.pancur(e.masukX,e.y+4,r*4,520,0),e.tk=e.takar(t.x,e.y,t.x1,a+20,e.pc),e.keluarX=W.W*.5,e.buang(-300,e.y1+24,W.W+300,e.y1+400),e.hr??=i.map(e=>U("span",e).textContent)},masuk(e){let t=e.a;e.tk.sasaran=4e6*e.R,e.ulang=0,e.q.forEach((t,n)=>{t.bayar=!!e.paid?.[n],t.e.classList.toggle("lunas",t.bayar),Sy(U("span",t.e),t.bayar?"Lunas":e.hr[n])});let n=4e6*e.R*.866*W.s*W.s/(t.w-24);e.isi([[t.x+12,e.yb-10-n],[t.x1-12,e.yb-10-n],[t.x1-12,e.yb-10],[t.x+12,e.yb-10]],0),e.auto=e.manual||reducedMotion.matches?Infinity:W.t+2.4},padat(e){let t=W.mob?7:10;for(let n of e.q){let r=n.bayar?G.daerah(n.k.x,n.k.y-(W.mob?0:60),n.k.x1,n.k.y1,e.no,0):0;n.buka=n.bayar&&r<n.t,n.buka||G.ruas(n.lx-n.lw/2-t,e.yb,n.lx+n.lw/2+t,e.yb,t)}},tiap(e){for(let t of e.q)t.b0=Rl(t.b0,+!!t.buka,14,W.dt),t.m.position.z=t.b0*-90,t.m.visible=t.b0<.9;if(W.t>e.auto){let t=e.q.find(e=>!e.bayar);t?(e.bayar(t),e.auto=W.t+2.6):e.ulang||=W.t+5}e.ulang&&W.t>e.ulang&&(e.ulang=0,e.q.forEach((t,n)=>{t.bayar=!1,G.daerah(t.k.x,t.k.y,t.k.x1,t.k.y1,e.no,1),t.e.classList.remove(`lunas`),Sy(U(`span`,t.e),e.hr[n])}),e.tk.sasaran=4e6*e.R,e.auto=W.t+3.4);let t=e.q.reduce((e,t)=>e+(t.bayar?t.n:0),0);e.tk.sasaran=e.ulang||t?Math.min(e.tk.sasaran,(4e6-t)*e.R):4e6*e.R,t&&(e.tk.keran.buka=!1,e.tk.sasaran=Math.max(e.tk.sasaran,e.tk.ada)*1),Sy(U(`[data-aman]`,e.el),Bl(4e6-t)),Sy(U(`[data-aman-n]`,e.el),e.q.every(e=>e.bayar)?`aman dipakai`:`sisa uangmu`)}},My=[`Sari`,`Budi`,`Ani`,`Joko`,`Rina`,`Dedi`,`Lina`,`Agus`],Ny=[`#ff5a45`,`#2f9bff`,`#ffffff`,`#17b8a6`,`#ff86b3`,`#8447c4`,`#35c98a`,`#ff9a3d`];function Py(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=128;let i=r.getContext(`2d`);i.fillStyle=t===`#ffffff`?`#073b38`:`#fff`,i.font=`800 38px "Plus Jakarta Sans"`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,64,68);let a=new Er(r);a.userData.roomOwned=true,a.colorSpace=j;let o=new Et;o.add(new V(new ra(n,28,20),mu(t)));let s=new V(new ea(n*2,n*2),new Gn({map:a,transparent:!0}));return s.position.z=n+1,o.add(s),o}const Fy={warna:`#ffb52e`,slab:`#c9366b`,pipa:`#fff3dd`,bangun(e){let t=e.kotak(`.drum`),n=t.w/2-10,r=t.cx,i=t.cy;Object.assign(e,{R:n,cx:r,cy:i}),e.pusat=[r-Cy(),i],e.r=n*(W.mob?.19:.175);let a=e.kotak(`.hp`);e.padat.push([`k`,a.x,a.y,a.x1,a.y1,40]),e.G=new Et,e.G.position.set(r-Cy(),-i,0),e.D.add(e.G);let o=new V(new ia(n,10,18,90),mu(`#c9366b`));e.G.add(o),e.P=[0,1,2,3,4].map(t=>{let r=new V(new jr(6,n*.2,6,12),mu(`#fff3dd`)),i=new Et;return i.rotation.z=t/5*jl,r.position.y=n*.86,i.add(r),e.G.add(i),t/5*jl});let s=new V(new ia(n+15,7,14,90),mu(`#fff3dd`));s.position.set(r-Cy(),-i,-46),e.A.add(s),e.ring=Wl(r,i,n,0,jl,56),e.v=0,e.a=0,e.N=My.map((t,n)=>{let r=Py(t,Ny[n],e.r);return e.D.add(r),r}),e.buang(-300,e.y1+24,W.W+300,e.y1+400),e.keluarX=W.W*(W.mob?.92:.6),U(`.tombol`,e.el).onclick=()=>{e.auto=0,!(e.kocok||!e.bb)&&(e.kocok=W.t,e.menang=null,Sy(U(`[data-giliran]`,e.el),`Dikocok…`),Xu(`kocok`))}},masuk(e){e.bb=My.map((t,n)=>{let r=n/8*jl,i=e.R*(n%2?.5:.28);return e.benda(e.cx+Math.cos(r)*i,e.cy+Math.sin(r)*i,e.r,{rapat:.7,kurung:[e.cx,e.cy,e.R-10]})}),e.isi(Wl(e.cx,e.cy,e.R-14,.35,Al-.35),0),e.kocok=e.kocok?W.t:0,e.ke=0,e.auto=e.chosen||reducedMotion.matches||e.kocok?0:W.t+2.2,e.menang=null},pergi(e){e.bb=null},padat(e){for(let t=1;t<e.ring.length;t++){let n=e.ring[t-1],r=e.ring[t];G.ruas(n[0],n[1],r[0],r[1],10)}for(let t of e.P){let n=t+e.a+Al/2,r=Math.cos(n),i=-Math.sin(n);G.ruas(e.cx+r*e.R*.76,e.cy+i*e.R*.76,e.cx+r*e.R*.96,e.cy+i*e.R*.96,6)}},tiap(e){if(!e.bb)return;e.auto&&W.t>e.auto&&(e.auto=0,U(`.tombol`,e.el).click());let t=e.kocok?W.t-e.kocok:9;if(e.v=Rl(e.v,t<2.3?5.2:.25,3,W.dt),e.a-=e.v*W.dt,e.G.rotation.z=e.a,t<2.3){let t=e.v*1;for(let n of e.bb){if(n.mati)continue;let r=n.x-e.cx,i=n.y-e.cy;n.vx+=(-i*t-n.vx)*.1+(Il(W.t+n.i)-.5)*60,n.vy+=(r*t-n.vy)*.1}}else if(e.kocok){e.kocok=0;let t=Math.floor(Math.random()*8);e.chosen=true,e.menang={i:t,t:W.t,x:e.bb[t].x,y:e.bb[t].y},Sy(U(`[data-giliran]`,e.el),`Bulan ini giliran ${My[t]}!`),Xu(`menang`)}e.bb.forEach((t,n)=>{let r=e.N[n],i=e.menang;if(i&&i.i===n){let n=1-(1-Ml((W.t-i.t)/.6))**3;r.position.set(Nl(t.x,e.cx,n)-Cy(),-Nl(t.y,e.cy,n),Nl(6,150,n)),r.scale.setScalar(Nl(1,1.55,n)*(1+.05*Math.sin(W.t*6)*n)),r.rotation.z=Rl(r.rotation.z,0,8,W.dt),W.t-i.t>5&&(e.menang=null)}else r.position.set(t.x-Cy(),-t.y,6),r.scale.setScalar(1),r.rotation.z=Ml(-t.a,-1,1)*.5})}},Iy={tetes:!1,warna:`#15774a`,slab:`#ffc52e`,pipa:`#fff3dd`,bangun(e){let t=e.kotak(`.tahun`);e.pusat=[t.cx-Cy(),t.cy];let n=t.w/10,r=W.mob?3.5:6;for(let i=0;i<=10;i++)e.dinding([[t.x+i*n,t.y+6],[t.x+i*n,t.y1]],{r,warna:`#fff3dd`});e.dinding([[t.x,t.y1],[t.x1,t.y1]],{r,warna:`#fff3dd`}),e.t=[...Array(10)].map((i,a)=>{let o={x0:t.x+a*n+r,x1:t.x+(a+1)*n-r,y0:t.y,y1:t.y1-r},s=e.pancur(t.x+(a+.5)*n,t.y-26,W.s*(W.mob?1:2),420,2);return{b:o,q:e.takar(o.x0-r,t.y-60,o.x1+r,t.y1,s)}}),e.dinding([[t.x+6,t.y-44],[t.x1-6,t.y-44]],{r:W.mob?9:13,warna:`#ffc52e`,hias:!0,z0:-26,z1:26});let i=Ml(e.masukX,t.x+30,t.x1-30);e.masukX=i,e.pipa(i,e.y-10,t.y-40,W.mob?11:16,`#ffc52e`,[]),e.lalu&&(e.masukX=i),e.buang(-300,e.y1+24,W.W+300,e.y1+400),e.keluarX=W.W*(W.mob?.9:.565);let a=U(`#setor`,e.el),o=(e,t)=>e*(1.005**(t*12)-1)/(.06/12);e.set=()=>{let t=+a.value;e.t.forEach((n,r)=>n.q.sasaran=e.muat(n.b)*.93*o(t,r+1)/o(2e6,10)*1+6),Sy(U(`[data-setor]`,e.el),Bl(t)),Sy(U(`[data-jadi]`,e.el),Vl(o(t,10)))},a.oninput=e.set,e.set()},masuk(e){for(let t of e.t){let n=t.q.sasaran*.866*W.s*W.s/(t.b.x1-t.b.x0);e.isi([[t.b.x0,t.b.y1-n],[t.b.x1,t.b.y1-n],[t.b.x1,t.b.y1],[t.b.x0,t.b.y1]],2)}}},Ly={warna:`#ffd3b8`,slab:`#2f8f4e`,pipa:`#15774a`,riak:.05,bangun(e){let t=e.kotak(`.rumah`),n=W.mob?8:12,r=t.cx,i=t.y+t.h*.36;e.pusat=[r-Cy(),t.cy];let a=W.s*4.2,o=t.x+n,s=t.x1-n,c=t.y1-n,l=[[o-14,i+16],[r-a-6,t.y+38]],u=[[r+a+6,t.y+38],[s+14,i+16]];e.dinding([[o,i],[o,c],[s,c],[s,i]],{r:n,warna:`#fff3dd`}),e.dinding(l,{r:n*1.25,warna:`#e2452f`}),e.dinding(u,{r:n*1.25,warna:`#e2452f`}),e.dinding([[r,t.y-70],[r,c]],{r:n*.7,warna:`#fff3dd`}),e.dinding([[r-a-6,t.y+38],[r-a-6,t.y-16]],{r:n*.8,warna:`#fff3dd`}),e.dinding([[r+a+6,t.y+38],[r+a+6,t.y-16]],{r:n*.8,warna:`#fff3dd`});let d={x0:o+n,x1:r-n,y0:i+30,y1:c-n};e.b=[d,{x0:r+n,x1:s-n,y0:i+30,y1:c-n}],e.q=[e.takar(o,t.y-90,r,c,e.pancur(r-a*.55,t.y-30,W.s*2,420,0)),e.takar(r,t.y-90,s,c,e.pancur(r+a*.55,t.y-30,W.s*2,420,1))],e.buang(-300,e.y1+24,W.W+300,e.y1+400),e.keluarX=W.W*(W.mob?.5:.52);let f=U(`#harga`,e.el),p=U(`#tenor`,e.el);e.set=()=>{let t=f.value*1e6,n=+p.value,r=t*.8,i=Number(by(BigInt(r)*100n,90,n*12))/100,a=i*n*12-r,o=t=>e.muat(d)*Ml(t/15e8,0,1)*.9;e.q[0].sasaran=o(r),e.q[1].sasaran=o(a),Sy(U(`[data-harga]`,e.el),Vl(t)),Sy(U(`[data-tenor]`,e.el),n+` tahun`),Sy(U(`[data-cicil]`,e.el),Bl(Math.ceil(i/1e3)*1e3)),Sy(U(`[data-pokok]`,e.el),Vl(r)),Sy(U(`[data-bunga]`,e.el),Vl(a))},f.oninput=p.oninput=e.set,e.set()},masuk(e){e.q.forEach((t,n)=>{let r=e.b[n],i=t.sasaran*.866*W.s*W.s/(r.x1-r.x0);e.isi([[r.x0,r.y1-i],[r.x1,r.y1-i],[r.x1,r.y1],[r.x0,r.y1]],n)})}},Ry={warna:`#5b3fc4`,slab:`#fff3dd`,pipa:`#ffc52e`,bangun(e){e.b=[`.bn`,`.ls`].map((t,n)=>{let r=e.kotak(t),i=e.gelas(r,{warna:n?`#c9f3ea`:`#ffe2b8`,lk:44}),a=e.pancur(n?r.x1-40:r.x+40,r.y-60,W.s*3,460,n?6:7);return{k:r,b:i,q:e.takar(r.x,r.y-90,r.x1,r.y1,a),g:e.gambar(`seni/${n?`mobil-listrik`:`mobil`}.webp`,r.cx,r.y1-60,W.mob?84:Math.min(170,r.h*.42),{depan:!0,z:20,bawah:!0}),y:r.y1-60}}),e.pusat=[0,e.b[0].k.y],e.buang(-300,e.y1+24,W.W+300,e.y1+400),e.keluarX=W.W/2;let t=U(`#km`,e.el);e.set=()=>{let n=+t.value,r=n*30*13e3/12,i=n*30*.15*1700;[r,i].forEach((t,n)=>e.b[n].q.sasaran=Math.max(e.muat(e.b[n].b)*.8*t/(4500*13e3/12),14)),Sy(U(`[data-km]`,e.el),n+` km`),Sy(U(`[data-bensin]`,e.el),Bl(Math.round(r/1e3)*1e3)),Sy(U(`[data-listrik]`,e.el),Bl(Math.round(i/1e3)*1e3))},t.oninput=e.set,e.set()},masuk(e){e.b.forEach((t,n)=>{let r=t.q.sasaran*.866*W.s*W.s/(t.b.x1-t.b.x0);t.y=t.b.y1-r,e.isi([[t.b.x0,t.b.y1-r],[t.b.x1,t.b.y1-r],[t.b.x1,t.b.y1],[t.b.x0,t.b.y1]],n?6:7)})},tiap(e){e.b.forEach((t,n)=>{let r=Math.min(t.b.y1-2,G.muka(t.k.cx,t.k.w*.3,t.k.y,t.b.y1,e.no)+8);t.y=Rl(t.y,r,5,W.dt),t.g.position.y=-t.y,t.g.position.x=t.k.cx-Cy()+Math.sin(W.t*.8+n*2)*6,t.g.rotation.z=.03*Math.sin(W.t*1.7+n)})}};var zy=n({grafik:()=>Hy});const By=(e,t)=>{e.v!==t&&(e.v=t,e.textContent=t)},Vy=()=>W.W/2,Hy={warna:`#2347c5`,slab:`#15774a`,pipa:`#ffc52e`,tetes:!1,bangun(e){let t=e.kotak(`.garis`),n=e.masukX-4,r=W.mob?26:t.x+16,i=Hl(`.titik`,e.el),a=i.length;e.k=t,e.r=W.mob?9:14,e.pusat=[t.cx-Vy(),t.cy];let o=new Nr(e.r,e.r,1,20).rotateZ(Al/2),s=new ra(e.r*1.75,26,18),c=mu(`#fff3dd`),l=mu(`#ff5a45`);e.Y=e=>t.y1-18-(e-2)/17*(t.h-60),e.t=i.map((i,u)=>{let d={e:i,b:U(`b`,i),x:r+(n-r)*u/(a-1),m:new V(s,l)};e.D.add(d.m),u&&(d.g=new V(o,c),e.D.add(d.g)),i.style.left=d.x-t.x+`px`;let f=e=>{d.v=Ml(e,2.6,18.6),i.dataset.v=d.v,i.setAttribute("aria-valuenow",d.v.toFixed(1)),i.setAttribute("aria-valuetext",d.v.toFixed(1).replace(".",",")+" juta rupiah"),By(d.b,`Rp${d.v.toFixed(1).replace(`.`,`,`)} juta`)};i.setAttribute("role","slider"),i.setAttribute("aria-valuemin","2.6"),i.setAttribute("aria-valuemax","18.6"),i.setAttribute("aria-orientation","vertical"),f(+i.dataset.v),d.y=e.Y(d.v);let p=!1;return i.onpointerdown=e=>{p=!0,i.setPointerCapture(e.pointerId),i.classList.add(`on`),Xu(`tetes`)},i.onpointermove=e=>{p&&f(2+(t.y1-18-e.clientY-scrollY)/(t.h-60)*17)},i.onpointerup=i.onlostpointercapture=i.onpointercancel=()=>{p=!1,u<a-1&&i.classList.remove(`on`)},i.onkeydown=e=>{let t={ArrowUp:.5,ArrowDown:-.5,ArrowLeft:-.5,ArrowRight:.5,Home:-20,End:20}[e.key];t&&(f(d.v+t),e.preventDefault())},d}),i[a-1].classList.add(`on`),e.pancur(e.masukX,e.y+4,W.s*2.6,260,2),e.buang(-300,e.y1+24,W.W+300,e.y1+400);let u=e.kotak(`.hp`);e.padat.push([`k`,u.x,u.y,u.x1,u.y1,40]),e.keluarX=W.W*(W.mob?.5:.26)},masuk(e){e.t0=W.t,e.t.forEach(t=>t.y=e.Y(4))},padat(e){for(let t=1;t<e.t.length;t++){let n=e.t[t-1],r=e.t[t];G.ruas(n.x,n.y,r.x,r.y,e.r)}for(let t of e.t)G.ruas(t.x,t.y,t.x+.1,t.y,e.r*1.75);let t=e.t.at(-1);G.ruas(t.x+e.r*2.4,t.y,t.x+e.r*2.4,t.y-e.r*3.4,e.r*.8)},tiap(e){e.t.forEach((t,n)=>{if(W.t-e.t0>n*.09&&(t.y=Rl(t.y,e.Y(t.v),9,W.dt)),t.m.position.set(t.x-Vy(),-t.y,4),t.e.style.top=t.y-e.k.y+`px`,n){let r=e.t[n-1],i=t.x-r.x,a=t.y-r.y;t.g.position.set((r.x+t.x)/2-Vy(),-(r.y+t.y)/2,0),t.g.rotation.z=-Math.atan2(a,i),t.g.scale.x=Math.hypot(i,a)}})}};function Uy(){let e=new Et,t=new Et;e.add(t);let n=.0132,r=e=>(e-356)*n,i=e=>(770-e)*n,a=.06,o=1.55,s=new ga({color:`#fff`,roughness:.9});Cu(`layar/denah.webp`).then(e=>{s.map=e,s.needsUpdate=!0});let c=new ea(520*n,880*n),l=c.attributes.uv;for(let e=0;e<4;e++)l.setXY(e,(96+l.getX(e)*520)/700,1-(330+(1-l.getY(e))*880)/1515);let u=new V(c,s);u.position.z=a,t.add(u);let d=(e,t,n,r)=>new V(new Ar(e,t,n).translate(0,0,n/2),r),f=d(7.164,11.916,.3,mu(`#fff3dd`));f.position.z=-.26,t.add(f);let p=new ga({color:`#fff7ea`,roughness:.7,envMapIntensity:.6}),m=new ga({color:`#c98d55`,roughness:.6,transparent:!0,opacity:0}),h=mu(`#8fd0ee`,{roughness:.1}),g=[],_=(e,t,n)=>g.push([(e+t)/2,n,t-e+10,11]),v=(e,t,n)=>g.push([e,(t+n)/2,11,n-t+10]);_(138,203,373),_(291,388,373),_(433,469,373),_(520,527,373),v(138,373,809),v(574,373,809),v(356,373,520),v(465,373,518),_(356,386,518),_(436,480,518),_(558,574,518),_(138,356,591),v(356,591,604),v(356,664,809),_(138,203,809),_(291,381,809),_(446,468,809),_(556,574,809),_(350,574,1172);let y=g.map(([e,o,s,c],l)=>{let u=d(s*n,c*n,1,p);return u.position.set(r(e),i(o),a),u.o=l,u.t=o>1100?.45:1,t.add(u),u}),b=[[247,373,88],[410,373,44],[548,373,44],[247,809,88],[512,809,88]].map(([e,s,c])=>{let l=new Et,u=d(c*n,7*n,o*.5,h);return u.position.z=o*.3,l.add(u,d(c*n,11*n,o*.3,p)),l.position.set(r(e),i(s),a),t.add(l),l}),x=new V(new ea(436*n,436*n),m);x.position.set(r(356),i(591),.072),t.add(x);let S=new Et,C=mu(`#e2452f`,{roughness:.55}),w=250*n,T=470*n,E=1.5;for(let e of[-1,1]){let t=d(Math.hypot(w,E)+.15,T,.16,C);t.rotation.y=e*Math.atan2(E,w),t.position.set(e*w/2,0,E/2),S.add(t);for(let n=-6;n<=6;n++){let r=d(Math.hypot(w,E)+.15,.07,.1,mu(`#b93321`));r.rotation.y=t.rotation.y,r.position.set(e*(w/2+.07*e*0),n*T/13,.88),S.add(r)}}let D=new di([new I(-3.0999999999999996,0),new I(w-.2,0),new I(0,E-.12)]);for(let e of[-1,1]){let t=new V(new Yi(D,{depth:.12,bevelEnabled:!1}).rotateX(Al/2),p);t.position.y=e*(T/2-.25)+.06,S.add(t)}S.position.set(r(356),i(591),7.61),S.visible=!1,t.add(S);let ee=[],O=(e,t,o,s,c,l,u=0)=>{let f=d(o*n,s*n,c,mu(l));return f.position.set(r(e),i(t),a+u),f},k=(e,n,...a)=>{let o=new Et;return a.forEach(t=>{t.position.x-=r(e),t.position.y-=i(n),o.add(t)}),o.position.set(r(e),i(n),0),t.add(o),ee.push(o),o};k(247,450,O(247,450,116,144,.35,`#b9835a`),O(247,475,108,92,.55,`#7fc0ae`),O(219,405,46,26,.62,`#fff`),O(274,405,46,26,.62,`#fff`)),k(232,670,O(232,670,86,144,.35,`#b9835a`),O(232,695,80,92,.55,`#ff9f7a`),O(232,622,70,26,.62,`#fff`)),k(174,565,O(174,565,58,40,1,`#a8693c`)),k(319,783,O(319,783,58,40,1,`#a8693c`)),k(465,580,O(465,580,86,56,.5,`#c98d55`),O(443,540,28,24,.35,`#8a5a33`),O(487,540,28,24,.35,`#8a5a33`),O(443,620,28,24,.35,`#8a5a33`),O(487,620,28,24,.35,`#8a5a33`)),k(540,707,O(540,707,56,144,.42,`#5f9a78`),O(562,707,14,144,.8,`#4d8465`),O(533,707,34,116,.52,`#a9d3b4`)),k(479,707,O(479,707,36,72,.3,`#c98d55`)),k(547,445,O(547,445,42,108,.62,`#f4ead8`)),k(385,400,O(385,400,42,42,.12,`#9fdcf4`)),k(247,990,O(247,990,112,310,.55,`#e2574c`,.22),O(247,1e3,96,170,1,`#f4f7fa`,.22),O(247,915,88,14,.92,`#24343a`,.3),O(247,1082,88,14,.92,`#24343a`,.3),...[[190,890],[304,890],[190,1092],[304,1092]].map(([e,t])=>O(e,t,16,46,.5,`#22292c`)));{let e=k(520,1090),t=new V(new Nr(.09,.13,.9,10).rotateX(Al/2).translate(0,0,.45),mu(`#8a5733`));e.add(t);for(let[t,n,r,i]of[[0,0,1.3,.62],[.35,.1,1.05,.42],[-.35,-.05,1.1,.45]]){let a=new V(new Qi(i,3),mu(`#58b548`,{roughness:.8}));a.position.set(t,n,r),e.add(a)}}let te={k:0,cat:0,lantai:0,atap:0},A=new Nt(`#fff7ea`),j=new Nt(`#7fd0c4`);return e.atur=(e,t,n)=>{for(let e of[`cat`,`lantai`,`atap`])te[e]+=(t[e]-te[e])*(1-Math.exp(-6*n));y.forEach(t=>{let n=Fl((e-.02*t.o)/.55);t.scale.z=Math.max(.001,n*o*t.t)}),b.forEach((t,n)=>t.scale.z=Math.max(.001,Fl((e-.4-n*.03)/.4))),ee.forEach((t,n)=>{let r=Fl((e-.45-n*.03)/.35);t.scale.setScalar(Math.max(.001,r))}),p.color.copy(A).lerp(j,te.cat),m.opacity=te.lantai,S.visible=te.atap>.02,S.position.z=1.61+(1-te.atap)*7},e.isi=t,e}(()=>{let e=``;return`@Sumatra
Banda Aceh|4.76 5.35 5.51 5.33 5.03 5.06 4.96 5.11 4.99 4.66 4.31 4.19|0.94 0.97
Bandar Lampung|5.03 4.96 5.26 5.13 4.71 4.49 4.69 5.29 5.55 5.40 5.03 4.83|0.97 0.93
Batam|4.68 5.43 5.54 5.39 4.96 4.60 4.63 4.77 4.70 4.66 4.33 4.22|0.95 0.95
Bengkulu|4.62 4.73 4.99 4.89 4.73 4.61 4.56 4.77 4.88 4.76 4.70 4.52|0.97 0.93
Bukittinggi|4.52 4.71 4.93 4.91 4.90 4.78 4.75 4.69 4.55 4.52 4.57 4.46|0.96 0.95
Dumai|4.42 4.88 4.91 4.83 4.67 4.58 4.60 4.66 4.53 4.48 4.38 4.19|0.95 0.95
Jambi|4.26 4.49 4.69 4.70 4.65 4.60 4.62 4.81 4.68 4.48 4.48 4.20|0.97 0.94
Medan|4.50 4.94 5.19 4.97 4.82 4.93 4.76 4.79 4.60 4.41 4.23 4.12|0.95 0.96
Padang|4.52 4.71 4.93 4.91 4.90 4.78 4.75 4.69 4.55 4.52 4.57 4.46|0.96 0.94
Palembang|4.27 4.52 4.80 4.86 4.70 4.62 4.63 4.97 4.95 4.65 4.56 4.27|0.97 0.94
Pangkalpinang|4.45 4.90 5.10 4.79 4.62 4.50 4.75 5.17 5.17 4.74 4.39 3.98|0.97 0.94
Pekanbaru|4.37 4.61 4.92 5.00 4.85 4.75 4.77 4.79 4.65 4.72 4.63 4.32|0.96 0.95
Tanjungpinang|4.76 5.57 5.49 5.22 4.77 4.50 4.58 4.77 4.76 4.61 4.22 4.22|0.95 0.95
@Jawa
Bandung|4.58 4.39 4.97 4.97 4.83 4.71 4.99 5.53 5.84 5.53 5.05 4.69|0.98 0.92
Banyuwangi|5.35 5.48 5.53 5.44 5.06 4.76 4.90 5.46 6.15 6.42 5.97 5.22|0.99 0.91
Bekasi|4.58 4.39 4.97 4.97 4.83 4.71 4.99 5.53 5.84 5.53 5.05 4.69|0.98 0.92
Bogor|4.50 4.39 4.81 4.80 4.68 4.60 4.81 5.30 5.55 5.24 4.78 4.51|0.98 0.92
Cirebon|4.68 4.58 5.16 5.02 4.81 4.65 4.95 5.61 5.97 5.71 5.18 4.70|0.98 0.92
Depok|4.50 4.39 4.81 4.80 4.68 4.60 4.81 5.30 5.55 5.24 4.78 4.51|0.98 0.92
Jakarta|4.50 4.39 4.81 4.80 4.68 4.60 4.81 5.30 5.55 5.24 4.78 4.51|0.98 0.92
Jember|5.55 5.68 5.71 5.62 5.25 4.96 5.11 5.76 6.36 6.48 6.01 5.40|0.99 0.91
Karawang|4.58 4.39 4.97 4.97 4.83 4.71 4.99 5.53 5.84 5.53 5.05 4.69|0.98 0.92
Kediri|4.91 4.91 5.05 5.02 4.93 4.83 5.10 5.72 6.25 6.07 5.44 4.81|0.99 0.91
Madiun|5.09 4.93 5.18 5.21 5.09 4.93 5.16 5.76 6.21 6.02 5.50 5.03|0.99 0.91
Magelang|4.79 4.71 4.92 5.06 5.03 4.85 5.07 5.66 6.02 5.77 5.25 4.76|0.99 0.91
Malang|4.91 4.91 5.05 5.02 4.93 4.83 5.10 5.72 6.25 6.07 5.44 4.81|0.99 0.91
Purwokerto|4.87 4.82 5.04 4.98 4.83 4.67 4.82 5.35 5.57 5.35 4.90 4.67|0.98 0.92
Semarang|4.40 4.56 5.13 5.14 4.99 4.86 5.20 5.82 6.22 5.97 5.32 4.43|0.99 0.92
Serang|4.50 4.39 4.81 4.80 4.68 4.60 4.81 5.30 5.55 5.24 4.78 4.51|0.98 0.92
Surabaya|4.91 4.91 5.05 5.02 4.93 4.83 5.10 5.72 6.25 6.07 5.44 4.81|0.99 0.91
Surakarta|4.79 4.71 4.92 5.06 5.03 4.85 5.07 5.66 6.02 5.77 5.25 4.76|0.99 0.91
Tangerang|4.50 4.39 4.81 4.80 4.68 4.60 4.81 5.30 5.55 5.24 4.78 4.51|0.98 0.92
Tasikmalaya|4.99 4.91 5.11 4.98 4.69 4.46 4.50 5.04 5.32 5.12 4.89 4.85|0.98 0.92
Tegal|4.62 4.62 5.22 5.10 4.93 4.81 5.13 5.74 6.15 5.88 5.28 4.62|0.98 0.92
Yogyakarta|4.79 4.71 4.92 5.06 5.03 4.85 5.07 5.66 6.02 5.77 5.25 4.76|0.99 0.91
@Bali & Nusa Tenggara
Denpasar|5.28 5.43 5.50 5.53 5.15 4.93 5.09 5.72 6.33 6.51 6.08 5.22|0.99 0.91
Kupang|5.51 5.74 5.70 5.85 5.36 4.93 5.28 6.10 6.78 7.06 6.88 5.82|0.99 0.90
Labuan Bajo|5.64 5.76 5.94 5.83 5.45 5.11 5.33 6.00 6.63 6.83 6.60 5.74|0.99 0.91
Mataram|5.21 5.34 5.42 5.49 5.24 5.01 5.19 5.76 6.37 6.51 6.07 5.20|0.99 0.91
@Kalimantan
Balikpapan|4.53 4.90 4.91 4.83 4.65 4.31 4.61 4.95 5.02 4.88 4.65 4.51|0.96 0.94
Banjarmasin|4.57 4.65 4.95 5.03 5.02 4.71 4.90 5.44 5.50 5.23 4.94 4.51|0.97 0.93
Palangka Raya|4.79 4.80 5.00 5.01 4.98 4.79 4.83 5.20 5.15 4.95 4.90 4.72|0.97 0.94
Pontianak|4.90 5.23 5.40 5.28 5.14 5.06 5.18 5.35 5.02 4.75 4.68 4.59|0.96 0.94
Samarinda|4.50 5.05 5.06 4.95 4.69 4.35 4.58 4.97 5.08 4.91 4.61 4.49|0.96 0.95
Tanjung Selor|4.18 4.63 4.76 4.99 4.93 4.67 4.83 5.18 5.07 4.86 4.61 4.34|0.95 0.95
Tarakan|4.57 5.24 5.18 5.39 5.18 4.87 4.91 5.31 5.29 5.04 4.91 4.66|0.94 0.96
@Sulawesi
Gorontalo|5.05 5.28 5.55 5.56 5.20 4.66 4.78 5.31 5.84 5.78 5.34 5.06|0.95 0.95
Kendari|5.00 5.06 5.34 4.92 4.34 3.94 4.28 5.01 5.90 6.22 5.89 5.10|0.96 0.94
Makassar|4.54 4.76 5.22 5.34 5.14 4.85 5.24 6.04 6.55 6.45 5.79 4.63|0.98 0.92
Mamuju|4.92 5.20 5.46 5.50 5.28 5.00 5.26 5.77 6.02 5.82 5.42 4.90|0.97 0.93
Manado|4.69 5.11 5.51 5.64 5.47 5.06 5.30 5.82 6.01 5.77 5.26 4.89|0.95 0.95
Palu|4.75 5.22 5.36 5.33 5.02 4.64 4.87 5.27 5.59 5.38 5.11 4.75|0.96 0.94
Parepare|4.73 5.00 5.35 5.33 5.12 4.78 5.09 5.83 6.35 6.32 5.72 4.66|0.97 0.93
@Maluku & Papua
Ambon|5.25 5.45 5.45 5.11 4.65 3.86 3.81 4.49 5.07 5.77 5.78 5.31|0.96 0.95
Jayapura|4.85 4.77 4.84 4.96 4.80 4.53 4.45 4.92 5.03 5.25 4.82 4.78|0.96 0.94
Manokwari|4.89 5.10 5.27 5.17 5.07 4.51 4.59 5.06 5.27 5.40 4.89 4.75|0.96 0.94
Merauke|5.11 5.17 5.00 4.96 4.58 4.16 4.28 4.86 5.47 6.03 5.91 5.48|0.98 0.92
Nabire|5.26 5.29 5.28 5.03 4.77 4.38 4.44 4.77 4.95 5.20 5.12 5.11|0.96 0.94
Sofifi|5.27 5.54 5.71 5.57 5.27 4.72 4.81 5.17 5.54 5.74 5.47 5.27|0.95 0.95
Sorong|5.15 5.35 5.47 5.42 5.28 4.75 4.80 5.21 5.36 5.56 5.33 5.07|0.95 0.95
Ternate|5.27 5.54 5.71 5.57 5.27 4.72 4.81 5.17 5.54 5.74 5.47 5.27|0.95 0.95
Wamena|4.98 4.98 4.92 4.69 4.26 3.79 3.65 3.91 4.18 4.60 4.62 4.74|0.96 0.95`.split(`
`).flatMap(t=>{if(t[0]===`@`)return e=t.slice(1),[];let[n=``,r=``,i=``]=t.split(`|`),[a=1,o=1]=i.split(` `).map(Number);return[{nama:n,pulau:e,bulan:r.split(` `).map(Number),utara:a,selatan:o}]})})();const X=(e,t,n)=>Object.freeze({lo:e,hi:t,unit:n}),Wy=Object.freeze({"bata-merah":X(800,1200,`biji`),batako:X(2500,4e3,`biji`),hebel:X(8e3,11500,`biji`),semen:X(63e3,72e3,`sak`),mortar:X(85e3,12e4,`sak`),pasir:X(3e5,46e4,`m3`),split:X(28e4,4e5,`m3`),besi:X(13500,16500,`kg`),keramik:X(55e3,16e4,`m2`),granit:X(15e4,45e4,`m2`),"cat-ekonomi":X(22e3,4e4,`liter`),"cat-menengah":X(45e3,85e3,`liter`),"cat-premium":X(95e3,18e4,`liter`),"cat-eksterior":X(7e4,15e4,`liter`),"cat-anti-bocor":X(62e3,75e3,`kg`),plamir:X(15e3,3e4,`kg`),"genteng-tanah":X(75e3,15e4,`m2`),"genteng-beton":X(6e4,9e4,`m2`),"genteng-metal":X(65e3,11e4,`m2`),spandek:X(58e3,75e3,`m2`),"dak-beton":X(9e5,15e5,`m2`),"rangka-baja-ringan":X(15e4,22e4,`m2`),"rangka-kayu":X(18e4,28e4,`m2`),glasswool:X(35e3,6e4,`m2`),"kanopi-polikarbonat":X(45e4,85e4,`m2`),"kanopi-alderon":X(6e5,11e5,`m2`),"kanopi-spandek":X(38e4,65e4,`m2`),"kanopi-galvalum":X(35e4,6e5,`m2`),"kanopi-kaca-bening":X(12e5,22e5,`m2`),"kanopi-kaca-gelap":X(14e5,25e5,`m2`),tukang:X(15e4,25e4,`hari`),kenek:X(1e5,18e4,`hari`),"borongan-jasa":X(8e5,15e5,`m2`),"bangun-total":X(4e6,7e6,`m2`),"bor-dangkal":X(1e5,15e4,`m`),"bor-dalam":X(25e4,35e4,`m`),"pompa-dangkal":X(5e5,8e5,`unit`),"pompa-jet":X(12e5,22e5,`unit`),"pompa-satelit":X(3e6,65e5,`unit`),"pompa-booster":X(1e6,25e5,`unit`),"toren-500":X(9e5,13e5,`unit`),"toren-1000":X(12e5,22e5,`unit`),"toren-2000":X(26e5,42e5,`unit`),"toren-tanam":X(3e6,55e5,`unit`),"menara-toren":X(15e5,35e5,`unit`),"filter-sedimen":X(25e4,6e5,`set`),"filter-karbon":X(3e5,7e5,`set`),"filter-tabung":X(2e6,45e5,`set`),ro:X(2e6,45e5,`set`),uv:X(9e5,25e5,`set`),"pipa-pvc":X(9e3,25e3,`m`),"pipa-ppr":X(18e3,4e4,`m`),"septic-bata":X(4e6,8e6,`unit`),"septic-bio":X(25e5,91e5,`unit`),"pemanas-listrik":X(15e5,35e5,`unit`),"pemanas-gas":X(12e5,28e5,`unit`),"pemanas-surya":X(8e6,15e6,`unit`),"pemanas-heatpump":X(1e7,2e7,`unit`),mcb:X(45e3,1e5,`biji`),"box-mcb":X(15e4,45e4,`unit`),"kabel-15":X(11e3,15e3,`m`),"kabel-25":X(25e3,32e3,`m`),"kabel-4":X(38e3,52e3,`m`),"kabel-6":X(55e3,75e3,`m`),titik:X(15e4,25e4,`titik`),arde:X(3e5,8e5,`set`),"petir-konvensional":X(3e6,7e6,`set`),"petir-elektrostatis":X(1e7,25e6,`set`),"tambah-daya":X(374800,374800,`unit`),"surya-ongrid":X(115e5,15e6,`kwp`),"surya-baterai":X(5e6,85e5,`kwh`),"surya-hybrid-inverter":X(25e5,45e5,`kwp`),"ac-setengah":X(28e5,36e5,`unit`),"ac-satu":X(34e5,46e5,`unit`),"ac-inverter-tambah":X(7e5,15e5,`unit`),"ac-pasang":X(35e4,6e5,`unit`),"kompor-induksi":X(4e5,25e5,`unit`),"kompor-gas":X(25e4,15e5,`unit`),"batu-kali":X(25e4,4e5,`m3`),"plafon-gipsum":X(25e3,35e3,`m2`),"plafon-pvc":X(55e3,1e5,`m2`),"plafon-grc":X(2e4,32e3,`m2`),"rangka-hollow":X(35e3,55e3,`m2`),"jasa-plafon":X(35e3,6e4,`m2`),"pintu-kayu":X(18e5,35e5,`set`),"pintu-aluminium":X(15e5,3e6,`set`),"pintu-upvc":X(3e6,6e6,`set`),"jendela-kayu":X(9e5,18e5,`set`),"jendela-aluminium":X(8e5,15e5,`set`),"jendela-upvc":X(18e5,35e5,`set`),"pagar-besi":X(45e4,75e4,`m2`),"pagar-bata":X(35e4,55e4,`m2`),"pagar-roster":X(3e5,5e5,`m2`),"pagar-wpc":X(7e5,12e5,`m2`),"pagar-gerbang":X(3e6,8e6,`unit`),"sumur-resapan":X(25e5,45e5,`unit`),biopori:X(15e3,4e4,`titik`),"lampu-led":X(2e4,45e3,`biji`),"charger-portabel":X(3e6,6e6,`unit`),wallbox:X(1e7,18e6,`unit`),genset:X(2e6,45e5,`unit`),powerstation:X(6e6,1e7,`kwh`),"anti-rayap-pra":X(2e4,35e3,`m2`),"anti-rayap-pasca":X(35e3,6e4,`m2`),"bocor-dak":X(85e3,15e4,`m2`),"bocor-dinding":X(6e4,11e4,`m2`),"bocor-kamar-mandi":X(15e4,3e5,`m2`),"bocor-genteng":X(15e4,4e5,`titik`),"servis-ac":X(75e3,15e4,`unit`),"kuras-toren":X(1e5,25e4,`unit`),"sedot-septic":X(4e5,9e5,`unit`),"isi-kasur":X(15e5,6e6,`unit`),"isi-lemari":X(12e5,45e5,`unit`),"isi-sofa":X(2e6,8e6,`unit`),"isi-meja-makan":X(15e5,6e6,`set`),"isi-kulkas":X(25e5,7e6,`unit`),"isi-mesin-cuci":X(2e6,6e6,`unit`),"isi-tv":X(2e6,7e6,`unit`),"isi-gorden":X(3e5,12e5,`set`),"isi-dapur":X(8e5,3e6,`set`),"isi-rice-cooker":X(3e5,12e5,`unit`),"isi-kipas":X(25e4,9e5,`unit`),"rangka-plafon-kayu":X(3e4,5e4,`m2`),"list-plafon":X(15e3,35e3,`m`),"talang-pvc":X(45e3,9e4,`m`),"talang-galvalum":X(6e4,12e4,`m`),bekisting:X(9e4,15e4,`m2`),"buang-puing":X(4e5,8e5,`unit`),vinyl:X(9e4,25e4,`m2`),parket:X(25e4,6e5,`m2`),"jasa-vinyl":X(25e3,45e3,`m2`),"jasa-parket":X(4e4,7e4,`m2`),paving:X(7e4,11e4,`m2`),"grass-block":X(55e3,85e3,`m2`),wiremesh:X(45e3,75e3,`m2`),teralis:X(35e4,65e4,`m2`),rumput:X(25e3,5e4,`m2`),"tanah-urug":X(15e4,3e5,`m3`),"u-ditch":X(18e4,35e4,`m`),"tutup-got":X(1e5,25e4,`m`),"toren-1500":X(19e5,32e5,`unit`),"toren-3000":X(4e6,7e6,`unit`),"pelampung-otomatis":X(15e4,35e4,`unit`),"kabel-pompa":X(12e3,25e3,`m`),"panel-pompa":X(35e4,9e5,`unit`),"pipa-buang":X(15e3,45e3,`m`),"uji-air":X(3e5,75e4,`unit`),biotank:X(26e5,32e5,`m3`),"kloset-duduk":X(9e5,45e5,`unit`),"kloset-jongkok":X(2e5,6e5,`unit`),wastafel:X(35e4,2e6,`set`),"shower-set":X(3e5,25e5,`set`),"floor-drain":X(4e4,15e4,`biji`),keran:X(5e4,4e5,`biji`),slo:X(4e4,15e4,`unit`),"ac-15":X(45e5,65e5,`unit`),"ac-2":X(6e6,9e6,`unit`),"pipa-ac":X(1e5,15e4,`m`),"genset-bensin":X(15e5,25e5,`kva`),"genset-diesel":X(4e6,7e6,`kva`),ats:X(25e5,6e6,`unit`),"cctv-kamera":X(4e5,12e5,`biji`),"cctv-dvr":X(7e5,2e6,`unit`),"panel-mono":X(25e5,35e5,`kwp`),"panel-topcon":X(3e6,42e5,`kwp`),"panel-poli":X(22e5,3e6,`kwp`),"panel-thinfilm":X(26e5,38e5,`kwp`),"inverter-ongrid":X(15e5,3e6,`kwp`),"inverter-hybrid":X(3e6,6e6,`kwp`),"inverter-offgrid":X(2e6,4e6,`kwp`),"baterai-lfp":X(5e6,85e5,`kwh`),"baterai-vrla":X(25e5,4e6,`kwh`),"rangka-surya":X(1e6,2e6,`kwp`),"bos-surya":X(8e5,15e5,`kwp`),"jasa-surya":X(1e6,2e6,`kwp`),"kitchen-hpl":X(25e5,45e5,`m`),"kitchen-duco":X(4e6,7e6,`m`),"kitchen-aluminium":X(18e5,35e5,`m`),"top-granit":X(9e5,18e5,`m`),"lemari-tanam":X(25e5,5e6,`m`),backdrop:X(15e5,35e5,`m`),"partisi-gipsum":X(15e4,25e4,`m2`),arsitek:X(5e4,15e4,`m2`),"desain-interior":X(15e4,4e5,`m2`),pbg:X(1e4,4e4,`m2`),"jasa-pbg":X(3e6,1e7,`unit`),mandor:X(2e5,3e5,`hari`)});Object.freeze(Object.keys(Wy));const Gy=Object.freeze({450:415,"900s":605,900:1352,1300:1444.7,3500:1699.53});Object.freeze([450,900,1300,2200,3500,4400,5500,6600,7700,10600,11e3,13200,16500,22e3]);const Ky=(e,t=!1)=>e<=450?Gy[450]:e<=900?t?Gy[`900s`]:Gy[900]:e<3500?Gy[1300]:Gy[3500];Object.freeze({melon:22e3/3,bright:107e3/5.5,besar:192e3/12}),Object.freeze([4900,9500,12500]);let qy={};const Jy=(e,t,n=qy)=>{let r=n[e],i=Wy[e];return[Math.round((r?.[0]??i.lo)*t),Math.round((r?.[1]??i.hi)*t)]},Yy=(...e)=>[e.reduce((e,t)=>e+t[0],0),e.reduce((e,t)=>e+t[1],0)],Xy=(e,t=1)=>Math.ceil(e/t-1e-9)*t||0,Zy=Object.freeze({"bata-merah":{pieces:70,cementKg:11.5,sandM3:.043,mortarKg:0,weightKgM2:170,heat:3,speed:1},batako:{pieces:12.5,cementKg:6.3,sandM3:.025,mortarKg:0,weightKgM2:120,heat:2,speed:2},hebel:{pieces:8.33,cementKg:0,sandM3:0,mortarKg:3.5,weightKgM2:60,heat:4,speed:3}});function Qy(e,t,n,r={}){let i=Math.max(0,e*t-(r.openingsM2??0)),a=1+(r.waste??.05),o=Zy[n],s=r.plaster??!0,c=Xy(i*o.pieces*a),l=i*o.cementKg,u=i*o.sandM3,d=i*o.mortarKg;s&&n!==`hebel`&&(l+=i*18.98,u+=i*2*.024),s&&n===`hebel`&&(d+=i*2*4);let f=Xy(l*a/50),p=Xy(d*a/40),m=Math.round(u*a*100)/100,h=Xy(i/(n===`hebel`?12:n===`batako`?10:8)+(s?i/10:0),.5),g=Yy(Jy(n,c),Jy(`semen`,f),Jy(`mortar`,p),Jy(`pasir`,m)),_=Yy(Jy(`tukang`,h),Jy(`kenek`,h));return{area:i,pieces:c,cement:f,mortar:p,sand:m,workerDays:h,weightKg:Math.round(i*o.weightKgM2),material:g,labor:_,total:Yy(g,_)}}const $y=Object.freeze({"genteng-tanah":{kg:50,pitch:30,cool:5,quiet:4,life:30,frameId:`rangka-kayu`},"genteng-beton":{kg:45,pitch:25,cool:4,quiet:5,life:40,frameId:`rangka-baja-ringan`},"genteng-metal":{kg:6,pitch:15,cool:2,quiet:2,life:25,frameId:`rangka-baja-ringan`},spandek:{kg:4,pitch:5,cool:1,quiet:1,life:20,frameId:`rangka-baja-ringan`},"dak-beton":{kg:288,pitch:1,cool:2,quiet:5,life:50,frameId:null}});function eb(e,t,n=!1){let r=$y[t],i=t===`dak-beton`?e:e*1.1/Math.cos(r.pitch*Math.PI/180),a=Math.round(i*10)/10,o=Jy(t,a),s=r.frameId?Jy(r.frameId,a):[0,0],c=n&&t!==`dak-beton`?Jy(`glasswool`,a):[0,0];return{area:a,weightKg:Math.round(a*r.kg),cover:o,frame:s,insulation:c,total:Yy(o,s,c),...r}}function tb(e,t,n=12){let r=Math.round(e*t*(n/100)*100)/100,i=Xy(r*7.42*1.05),a=Math.round(r*.499*1.05*100)/100,o=Math.round(r*.776*1.05*100)/100,s=Math.round(r*110),c=Yy(Jy(`semen`,i),Jy(`pasir`,a),Jy(`split`,o),Jy(`besi`,s)),l=Jy(`borongan-jasa`,e*t*.35);return{volume:r,cement:i,sand:a,split:o,steelKg:s,weightKg:Math.round(r*2400),material:c,labor:l,total:Yy(c,l)}}const nb=Object.freeze({hollow:1,"baja-ringan":.95,wf:1.45,stainless:1.8}),rb=Object.freeze({"kanopi-polikarbonat":{light:80,heat:4,quiet:3,life:8},"kanopi-alderon":{light:0,heat:2,quiet:5,life:20},"kanopi-spandek":{light:0,heat:4,quiet:1,life:15},"kanopi-galvalum":{light:0,heat:5,quiet:1,life:20},"kanopi-kaca-bening":{light:88,heat:3,quiet:4,life:25},"kanopi-kaca-gelap":{light:35,heat:2,quiet:4,life:25}});function ib(e,t,n,r,i=!1){let a=Math.round(e*t*10)/10,o=Jy(n,a),s=nb[r],c=i?Math.max(4,Math.ceil(e/3)*2):Math.max(2,Math.ceil(e/3)+1);return{area:a,posts:c,total:[Math.round(o[0]*s+c*35e4),Math.round(o[1]*s+c*65e4)],...rb[n]}}Object.freeze({"pompa-dangkal":300,"pompa-jet":600,"pompa-satelit":750,"pompa-booster":250}),Object.freeze({lampu:{watt:10,hours:8,surge:1},"ac-setengah":{watt:400,hours:8,surge:3},"ac-satu":{watt:780,hours:8,surge:3},"ac-satu-inverter":{watt:650,hours:8,surge:1.2},"ac-dua":{watt:1500,hours:6,surge:3},kulkas:{watt:100,hours:24*.4,surge:3},tv:{watt:90,hours:5,surge:1},pc:{watt:450,hours:6,surge:1},laptop:{watt:65,hours:8,surge:1},"rice-cooker":{watt:395,hours:1.5,surge:1},"magic-hangat":{watt:40,hours:10,surge:1},microwave:{watt:1e3,hours:.3,surge:1.5},setrika:{watt:350,hours:.7,surge:1},"mesin-cuci":{watt:350,hours:1,surge:2},"kompor-induksi":{watt:2e3,hours:1.5,surge:1},"pemanas-listrik":{watt:350,hours:2,surge:1},pompa:{watt:600,hours:.6,surge:3},dispenser:{watt:350,hours:3,surge:1},kipas:{watt:45,hours:8,surge:1},router:{watt:12,hours:24,surge:1}}),Object.freeze([2,4,6,10,16,20,25,32,40,50,63]),Object.freeze([[5e3,.5],[7e3,.75],[9e3,1],[12e3,1.5],[18e3,2],[24e3,2.5],[3e4,3]]);const ab=Object.freeze([Object.freeze({id:`pack-property-purchase-costs`,jurisdiction:`ID`,policyType:`property-purchase`,version:`1.0.0`,effectiveDate:`2026-07-01`,source:`Rentang praktik umum pasar properti Indonesia; ASUMSI yang bisa kamu ubah, bukan tarif resmi.`,lastReviewedAt:`2026-07-27`,expiresReviewAt:`2027-01-27`,values:Object.freeze([Object.freeze({key:`bphtb`,label:`BPHTB (pajak pembeli)`,value:500,unit:`bp`,note:`Umumnya 5% dari NPOP dikurangi NPOPTKP daerah; di sini disederhanakan 5% dari harga.`}),Object.freeze({key:`notaris`,label:`Biaya notaris & PPAT`,value:100,unit:`bp`,note:`Kisaran umum 0,5%–1,5%; dipakai 1%.`}),Object.freeze({key:`provisi-kpr`,label:`Provisi KPR`,value:100,unit:`bp`,note:`Dihitung dari plafon pinjaman, bukan harga rumah.`}),Object.freeze({key:`admin-kpr`,label:`Biaya admin & appraisal KPR`,value:50,unit:`bp`,note:`Kisaran; sebagian bank memakai nominal tetap.`}),Object.freeze({key:`ajb-balik-nama`,label:`AJB & balik nama`,value:100,unit:`bp`})])}),Object.freeze({id:`pack-flpp-eligibility`,jurisdiction:`ID`,policyType:`housing-subsidy`,version:`1.0.0`,effectiveDate:`2026-01-01`,source:`Panduan BP Tapera KPR FLPP (tapera.go.id/kpr-flpp) dan Permen PKP 1/2026 per verifikasi 2026-07-28. Batas berubah-ubah; hasil PANTUR hanya INDIKASI terhadap syarat terpublikasi, bukan persetujuan.`,lastReviewedAt:`2026-07-28`,expiresReviewAt:`2027-01-28`,values:Object.freeze([Object.freeze({key:`zona1-lajang`,label:`Zona 1 — lajang`,value:85e7,unit:`minorPerUnit`}),Object.freeze({key:`zona1-kawin`,label:`Zona 1 — kawin`,value:1e9,unit:`minorPerUnit`}),Object.freeze({key:`zona2-lajang`,label:`Zona 2 — lajang`,value:9e8,unit:`minorPerUnit`}),Object.freeze({key:`zona2-kawin`,label:`Zona 2 — kawin`,value:11e8,unit:`minorPerUnit`}),Object.freeze({key:`zona3-lajang`,label:`Zona 3 — lajang`,value:105e7,unit:`minorPerUnit`}),Object.freeze({key:`zona3-kawin`,label:`Zona 3 — kawin`,value:12e8,unit:`minorPerUnit`}),Object.freeze({key:`zona4-lajang`,label:`Zona 4 (Jabodetabek) — lajang`,value:12e8,unit:`minorPerUnit`}),Object.freeze({key:`zona4-kawin`,label:`Zona 4 (Jabodetabek) — kawin`,value:14e8,unit:`minorPerUnit`})])})]);new Map(ab.map(e=>[e.id,e])),Object.freeze({1:166e6,2:182e6,3:173e6,4:185e6});const ob=(e,t=1)=>Math.ceil(e/t-1e-9)*t||0,sb=e=>Math.round(e*100)/100;function cb(e,t){let n=sb(e*.46799999999999997),r=e*.315,i=t?ob(e/3.5):0,a=e*.03+i*.16+i*.06,o=ob((r*136+a*371)/50*1.05),s=sb((r*.544+e*.03+a*.499)*1.05),c=sb(a*.776*1.05),l=Math.round(e*3.5+i*12),u=ob(r*.75+a*1.5,.5),d=Yy(Jy(`batu-kali`,n),Jy(`semen`,o),Jy(`pasir`,s),Jy(`split`,c),Jy(`besi`,l)),f=Yy(Jy(`tukang`,u),Jy(`kenek`,u*2));return{stoneM3:n,cement:o,sand:s,split:c,steelKg:l,footings:i,days:u,material:d,labor:f,total:Yy(d,f)}}const lb=Object.freeze({gipsum:{price:`plafon-gipsum`,water:1,life:3,neat:5,years:10},pvc:{price:`plafon-pvc`,water:5,life:4,neat:4,years:20},grc:{price:`plafon-grc`,water:4,life:4,neat:3,years:15}});function ub(e,t){let n=lb[t],r=ob(t===`pvc`?e*1.08/.8:e*1.1/2.88),i=Jy(n.price,e*1.08),a=Jy(`rangka-hollow`,e),o=Jy(`jasa-plafon`,e);return{...n,sheets:r,material:i,frame:a,labor:o,total:Yy(i,a,o)}}const db=Object.freeze({kayu:{termite:2,seal:3,life:3,years:15},aluminium:{termite:5,seal:2,life:4,years:20},upvc:{termite:5,seal:5,life:5,years:30}});function fb(e,t,n){let r=Jy(`pintu-${n}`,e),i=Jy(`jendela-${n}`,t);return{...db[n],door:r,window:i,total:Yy(r,i)}}function pb(e,t,n,r){let i=sb(e*t),a=Jy(`pagar-${n}`,i),o=r?Jy(`pagar-gerbang`,1):[0,0];return{area:i,body:a,gate:o,total:Yy(a,o)}}Object.freeze({pijar:60,cfl:14,led:9}),Object.freeze({mobil:{kmPerKwh:6.5,kmPerL:12},motor:{kmPerKwh:30,kmPerL:45}}),Object.freeze({1:.294,2:.397,3:.499}),Object.freeze({1:[.8,1],2:[1,1.3],3:[1.4,1.7],4:[1.9,2.2],5:[2.3,2.7]}),Object.freeze([`kasur`,`lemari`,`sofa`,`meja-makan`,`kulkas`,`mesin-cuci`,`tv`,`gorden`,`dapur`,`rice-cooker`,`kipas`]),Object.freeze([{id:`ac`,every:3,cost:`servis-ac`},{id:`filter`,every:3,cost:`filter-sedimen`},{id:`toren`,every:6,cost:`kuras-toren`},{id:`talang`,every:6,cost:null},{id:`gas`,every:6,cost:null},{id:`atap`,every:12,cost:`bocor-genteng`},{id:`pompa`,every:12,cost:null},{id:`listrik`,every:12,cost:null},{id:`septic`,every:36,cost:`sedot-septic`},{id:`rayap`,every:36,cost:null},{id:`cat`,every:48,cost:null}]);const mb=e=>Math.round(e*10)/10,hb=e=>Math.round(e*100)/100,gb=(e,t=1)=>Math.ceil(e/t-1e-9)*t||0,_b=(e,t)=>[Math.round(e[0]*t),Math.round(e[1]*t)],Z=(e,t,n=Wy[e].unit)=>({key:`i.${e}`,qty:hb(t),unit:n,cost:Jy(e,t),kind:`bahan`}),vb=(e,t,n=1)=>({key:`i.${e}`,qty:hb(t),unit:Wy[e].unit,cost:_b(Jy(e,t),n),kind:`borongan`}),yb=(e,t,n,r,i)=>({key:e,qty:hb(t),unit:n,cost:r,kind:i}),bb=(e,t)=>[...t>0?[{key:`i.tukang`,qty:mb(gb(t,.5)),unit:`oh`,cost:Jy(`tukang`,gb(t,.5)),kind:`upah`}]:[],...e>0?[{key:`i.kenek`,qty:mb(gb(e,.5)),unit:`oh`,cost:Jy(`kenek`,gb(e,.5)),kind:`upah`}]:[]];function xb(e,t=[],n=0){let r=new Map;for(let t of e){if(!(t.qty>0&&(t.cost[0]>0||t.cost[1]>0)))continue;let e=`${t.key}|${t.kind}|${t.unit}`,n=r.get(e);r.set(e,n?{...n,qty:hb(n.qty+t.qty),cost:[n.cost[0]+t.cost[0],n.cost[1]+t.cost[1]]}:t)}let i=[...r.values()],a=e=>Yy(...i.filter(t=>t.kind===e).map(e=>e.cost)),o=a(`bahan`),s=a(`upah`),c=a(`borongan`),l=i.filter(e=>e.key===`i.tukang`).reduce((e,t)=>e+t.qty,0),u=i.filter(e=>e.key===`i.kenek`).reduce((e,t)=>e+t.qty,0),d=gb(Math.max(l,u)+n,.5);return{lines:i,material:o,labor:s,turnkey:c,total:Yy(o,s,c),days:d,stats:t}}const Q=(e,t)=>Number(e[t]??0),Sb=(e,t)=>String(e[t]??``),Cb=(e,t)=>e[t]===!0,$=(e,t,n,r,i,a)=>({id:e,kind:`num`,min:t,max:n,step:r,def:i,unit:a}),wb=(e,t,n=t[0])=>({id:e,kind:`pick`,options:t,def:n}),Tb=(e,t=!1)=>({id:e,kind:`flag`,def:t});function Eb(e,t=120,n=13){return e<=0?[]:[Z(`semen`,gb(e*6.52*1.05)),Z(`pasir`,e*.543*1.05),Z(`split`,e*.764*1.05),Z(`besi`,Math.round(e*t)),Z(`bekisting`,e*n*.35),...bb(e*(1.65+t*.007+n*.52),e*(.275+t*.007+n*.26))]}const Db={gipsum:`plafon-gipsum`,pvc:`plafon-pvc`,grc:`plafon-grc`},Ob={"bata-merah":[.3,.1],batako:[.25,.08],hebel:[.15,.1]},kb=Object.freeze({500:`toren-500`,1e3:`toren-1000`,1500:`toren-1500`,2e3:`toren-2000`,3e3:`toren-3000`}),Ab=(e,t)=>Math.max(0,Math.round((t-e)*(t<=2200?937:969.25))),jb=Object.freeze({"0.5":1,"0.75":1.3,1:1.8,2:1,3:1.6,4:2.2}),Mb=Object.freeze({utara:1,"timur-laut":.98,"barat-laut":.98,timur:.94,barat:.94,tenggara:.9,"barat-daya":.9,selatan:.87,datar:.96}),Nb=Object.freeze({mono:{eff:.21,yield:1},topcon:{eff:.225,yield:1.03},poli:{eff:.17,yield:.96},thinfilm:{eff:.12,yield:.98}}),Pb=[{id:`plafon`,group:`atap`,art:`bahan/gipsum`,knobs:[$(`luas`,2,200,1,24,`m2`),wb(`jenis`,[`gipsum`,`pvc`,`grc`]),wb(`rangka`,[`hollow`,`kayu`]),Tb(`bongkar`,!0),Tb(`cat`,!0)],calc:e=>{let t=Q(e,`luas`),n=Sb(e,`jenis`),r=ub(t,n),i=Cb(e,`cat`)&&n!==`pvc`,a=i?gb(t*2/10,.5):0;return xb([Z(Db[n],t*1.08),Sb(e,`rangka`)===`kayu`?Z(`rangka-plafon-kayu`,t):Z(`rangka-hollow`,t),Z(`list-plafon`,4*Math.sqrt(t)),Z(`cat-menengah`,a),yb(`i.jasa-plafon`,t,`m2`,r.labor,`upah`),...bb((Cb(e,`bongkar`)?t*.1:0)+(i?t*.02:0),i?t*.063:0)],[{key:`st.lembar`,value:r.sheets}])}},{id:`atap`,group:`atap`,art:`bahan/genteng-beton`,knobs:[$(`luas`,6,300,1,36,`m2`),wb(`jenis`,[`genteng-beton`,`genteng-tanah`,`genteng-metal`,`spandek`]),Tb(`rangka`,!0),Tb(`bongkar`,!0),Tb(`insulasi`)],calc:e=>{let t=Sb(e,`jenis`),n=eb(Q(e,`luas`),t,Cb(e,`insulasi`));return xb([yb(`i.${t}`,n.area,`m2`,n.cover,`bahan`),...Cb(e,`rangka`)&&$y[t].frameId?[vb($y[t].frameId,n.area)]:[],...Cb(e,`insulasi`)?[Z(`glasswool`,n.area)]:[],...bb(n.area*.15+(Cb(e,`bongkar`)?n.area*.2:0),n.area*.075)],[{key:`st.luas-miring`,value:n.area,unit:`m2`},{key:`st.berat`,value:n.weightKg,unit:`kg`}])}},{id:`talang`,group:`atap`,art:`air/tong-hujan`,knobs:[$(`panjang`,1,60,1,10,`m`),wb(`jenis`,[`pvc`,`galvalum`])],calc:e=>xb([Z(Sb(e,`jenis`)===`pvc`?`talang-pvc`:`talang-galvalum`,Q(e,`panjang`)),...bb(Q(e,`panjang`)*.1,Q(e,`panjang`)*.1)])},{id:`anti-bocor`,group:`atap`,art:`rawat/bocor`,knobs:[$(`luas`,1,150,1,12,`m2`),wb(`letak`,[`dak`,`dinding`,`kamar-mandi`])],calc:e=>xb([vb(`bocor-${Sb(e,`letak`)}`,Q(e,`luas`))],[],gb(Q(e,`luas`)/20))},{id:`kanopi`,group:`atap`,art:`bahan/polikarbonat`,knobs:[$(`lebar`,1,15,.5,4,`m`),$(`panjang`,1,10,.5,3,`m`),wb(`atap`,[`polikarbonat`,`alderon`,`spandek`,`galvalum`,`kaca-bening`,`kaca-gelap`]),wb(`rangka`,[`hollow`,`baja-ringan`,`wf`,`stainless`])],calc:e=>{let t=ib(Q(e,`lebar`),Q(e,`panjang`),`kanopi-${Sb(e,`atap`)}`,Sb(e,`rangka`));return xb([yb(`i.kanopi-${Sb(e,`atap`)}`,t.area,`m2`,t.total,`borongan`)],[{key:`st.tiang`,value:t.posts},{key:`st.cahaya`,value:t.light,unit:`%`}],gb(t.area/6))}},{id:`dak`,group:`atap`,art:`bahan/dak-beton`,knobs:[$(`panjang`,1,12,.5,2,`m`),$(`lebar`,1,12,.5,2,`m`),$(`tebal`,10,15,1,12,`cm`),$(`tiang`,0,9,1,4,`buah`),$(`tinggi`,0,6,.5,3,`m`)],calc:e=>{let t=tb(Q(e,`panjang`),Q(e,`lebar`),Q(e,`tebal`)),n=Q(e,`panjang`)*Q(e,`lebar`),r=Q(e,`tiang`)*.2*.2*Q(e,`tinggi`);return xb([Z(`semen`,t.cement),Z(`pasir`,t.sand),Z(`split`,t.split),Z(`besi`,t.steelKg),Z(`bekisting`,n),...bb(t.volume*1.65+t.steelKg*.007+n*.52,t.volume*.275+t.steelKg*.007+n*.26),...Eb(r,150)],[{key:`st.beton`,value:hb(t.volume+r),unit:`m3`},{key:`st.kuat`,value:Math.round(n*400/1.04),unit:`l`}],14)}},{id:`tembok`,group:`dinding`,art:`bahan/bata-merah`,knobs:[wb(`letak`,[`belakang`,`samping-kiri`,`samping-kanan`,`depan`,`dalam`]),$(`panjang`,1,40,.5,6,`m`),$(`tinggi`,.5,5,.1,3,`m`),wb(`bahan`,[`bata-merah`,`batako`,`hebel`]),Tb(`plester`,!0),Tb(`struktur`,!0),Tb(`pondasi`,!0),Tb(`cat`,!0)],calc:e=>{let t=Q(e,`panjang`),n=Q(e,`tinggi`),r=Sb(e,`bahan`),i=Qy(t,n,r,{plaster:Cb(e,`plester`)}),[a,o]=Ob[r],s=Math.ceil(t/3)+1,c=Cb(e,`struktur`)?s*.15*.15*n+t*.15*.2+t*.15*.15:0,l=Cb(e,`pondasi`)?cb(t,!1):null,u=Cb(e,`cat`)?i.area*2:0;return xb([Z(r,i.pieces),Z(`semen`,i.cement),Z(`mortar`,i.mortar),Z(`pasir`,i.sand),...bb(i.area*a+(Cb(e,`plester`)?i.area*2*.5:0),i.area*o+(Cb(e,`plester`)?i.area*2*.25:0)),...Eb(c),...l?[Z(`batu-kali`,l.stoneM3),Z(`semen`,l.cement),Z(`pasir`,l.sand),...bb(l.days*2,l.days)]:[],Z(`cat-eksterior`,gb(u*2/10,.5)),...bb(u*.02,u*.063)],[{key:`st.biji`,value:i.pieces},{key:`st.kolom`,value:Cb(e,`struktur`)?s:0},{key:`st.berat`,value:i.weightKg,unit:`kg`}])}},{id:`bongkar`,group:`dinding`,art:`tetes/tukang`,knobs:[wb(`jenis`,[`tembok`,`keramik`,`plafon`,`atap`]),$(`luas`,1,200,1,10,`m2`),Tb(`buang`,!0)],calc:e=>{let t=Q(e,`luas`),n={tembok:.15,keramik:.05,plafon:.02,atap:.03}[Sb(e,`jenis`)]??.1,r={tembok:.35,keramik:.25,plafon:.1,atap:.2}[Sb(e,`jenis`)]??.2,i=t*n*1.3,a=Cb(e,`buang`)?gb(i/6):0;return xb([...bb(t*r,0),yb(`i.buang-puing`,a,`rit`,Jy(`buang-puing`,a),`borongan`)],[{key:`st.puing`,value:mb(i),unit:`m3`}])}},{id:`cat`,group:`dinding`,art:`bahan/cat-tembok`,knobs:[$(`luas`,5,600,5,80,`m2`),wb(`letak`,[`dalam`,`luar`]),wb(`mutu`,[`ekonomi`,`menengah`,`premium`],`menengah`),Tb(`kerok`)],calc:e=>{let t=Q(e,`luas`),n=Sb(e,`letak`)===`luar`?`cat-eksterior`:`cat-${Sb(e,`mutu`)}`,r=gb(t*2/10,.5);return xb([Z(n,r),Z(`cat-ekonomi`,gb(t/12,.5)),Z(`plamir`,Cb(e,`kerok`)?t*.5:0),...bb(t*(.02+(Cb(e,`kerok`)?.04:0)),t*.063)],[{key:`st.liter`,value:r,unit:`l`},{key:`st.galon`,value:gb(r/5)}])}},{id:`keramik-dinding`,group:`dinding`,art:`bahan/keramik`,knobs:[$(`luas`,1,120,1,12,`m2`),wb(`jenis`,[`keramik`,`granit`])],calc:e=>{let t=Q(e,`luas`);return xb([Z(Sb(e,`jenis`),t*1.07),Z(`semen`,gb(t*8/50)),Z(`pasir`,t*.03),...bb(t*.6,t*.3)])}},{id:`pintu-jendela`,group:`dinding`,art:`bahan/kusen-kayu`,knobs:[$(`pintu`,0,20,1,2,`buah`),$(`jendela`,0,30,1,2,`buah`),wb(`bahan`,[`kayu`,`aluminium`,`upvc`])],calc:e=>{let t=fb(Q(e,`pintu`),Q(e,`jendela`),Sb(e,`bahan`));return xb([yb(`i.pintu-${Sb(e,`bahan`)}`,Q(e,`pintu`),`set`,t.door,`borongan`),yb(`i.jendela-${Sb(e,`bahan`)}`,Q(e,`jendela`),`set`,t.window,`borongan`)],[{key:`st.awet`,value:t.years,unit:`th`}],(Q(e,`pintu`)+Q(e,`jendela`))*.5)}},{id:`teralis`,group:`dinding`,art:`bahan/besi-hollow`,knobs:[$(`luas`,.5,60,.5,4,`m2`)],calc:e=>xb([vb(`teralis`,Q(e,`luas`))],[],gb(Q(e,`luas`)/4))},{id:`partisi`,group:`dinding`,art:`bahan/grc`,knobs:[$(`luas`,1,100,1,9,`m2`)],calc:e=>xb([vb(`partisi-gipsum`,Q(e,`luas`))],[],gb(Q(e,`luas`)/8))},{id:`lantai`,group:`lantai`,art:`bahan/granit`,knobs:[$(`luas`,2,400,1,36,`m2`),wb(`jenis`,[`keramik`,`granit`,`vinyl`,`parket`,`ekspos`]),Tb(`bongkar`)],calc:e=>{let t=Q(e,`luas`),n=Sb(e,`jenis`),r=n===`keramik`||n===`granit`?[Z(n,t*1.07),Z(`semen`,gb(t*10/50)),Z(`pasir`,t*.045),...bb(t*.5,t*.25)]:n===`vinyl`?[Z(`vinyl`,t*1.05),Z(`jasa-vinyl`,t,`m2`)].map((e,t)=>t===1?{...e,kind:`upah`}:e):n===`parket`?[Z(`parket`,t*1.05),{...Z(`jasa-parket`,t),kind:`upah`}]:[Z(`semen`,gb(t*9.3/50+t*.06)),Z(`pasir`,t*.035),...bb(t*.3,t*.15)];return Cb(e,`bongkar`)&&r.push(...bb(t*.25,0),yb(`i.buang-puing`,gb(t*.05*1.3/6),`rit`,Jy(`buang-puing`,gb(t*.05*1.3/6)),`borongan`)),xb(r,n===`keramik`||n===`granit`?[{key:`st.dus`,value:gb(t*1.07/1.44)}]:[])}},{id:`carport`,group:`lantai`,art:`bahan/kerikil`,knobs:[$(`luas`,4,120,1,15,`m2`),wb(`jenis`,[`cor`,`paving`,`grass-block`])],calc:e=>{let t=Q(e,`luas`);if(Sb(e,`jenis`)===`cor`){let e=tb(Math.sqrt(t),Math.sqrt(t),10);return xb([Z(`semen`,e.cement),Z(`pasir`,e.sand),Z(`split`,e.split),Z(`wiremesh`,t),...bb(e.volume*1.65+t*.1,e.volume*.275)],[{key:`st.beton`,value:e.volume,unit:`m3`}],7)}return xb([Z(Sb(e,`jenis`),t*1.03),Z(`pasir`,t*.05),...bb(t*.25,t*.1)])}},{id:`pagar`,group:`luar`,art:`bahan/pagar-besi`,knobs:[$(`panjang`,1,40,.5,6,`m`),$(`tinggi`,.8,3,.1,1.6,`m`),wb(`jenis`,[`besi`,`bata`,`roster`,`wpc`]),Tb(`gerbang`,!0)],calc:e=>{let t=pb(Q(e,`panjang`),Q(e,`tinggi`),Sb(e,`jenis`),Cb(e,`gerbang`));return xb([yb(`i.pagar-${Sb(e,`jenis`)}`,t.area,`m2`,t.body,`borongan`),yb(`i.pagar-gerbang`,+!!Cb(e,`gerbang`),`unit`,t.gate,`borongan`)],[{key:`st.luas`,value:t.area,unit:`m2`}],gb(t.area/5))}},{id:`taman`,group:`luar`,art:`air/biopori`,knobs:[$(`luas`,1,200,1,10,`m2`),$(`urug`,0,50,5,10,`cm`)],calc:e=>{let t=Q(e,`luas`),n=t*(Q(e,`urug`)/100);return xb([Z(`rumput`,t),Z(`tanah-urug`,n*1.2),...bb(t*.1+n*.5,0)])}},{id:`saluran`,group:`luar`,art:`air/tong-hujan`,knobs:[$(`panjang`,1,60,1,8,`m`),Tb(`tutup`,!0)],calc:e=>{let t=Q(e,`panjang`);return xb([Z(`u-ditch`,t),Z(`tutup-got`,Cb(e,`tutup`)?t:0),...bb(t*.39,t*.1)],[{key:`st.turun`,value:Math.round(t*1),unit:`cm`}])}},{id:`resapan`,group:`luar`,art:`air/sumur-resapan`,knobs:[$(`sumur`,0,6,1,1,`buah`),$(`biopori`,0,60,1,10,`titik`)],calc:e=>xb([vb(`sumur-resapan`,Q(e,`sumur`)),vb(`biopori`,Q(e,`biopori`))],[],Q(e,`sumur`)*2)},{id:`toren`,group:`air`,art:`air/toren-atas`,knobs:[wb(`ukuran`,Object.keys(kb),`1000`),wb(`dudukan`,[`dak`,`menara`,`lantai`]),$(`pipa`,0,30,1,8,`m`),Tb(`pelampung`,!0)],calc:e=>{let t=Sb(e,`ukuran`),n=Q(e,`pipa`);return xb([Z(kb[t],1),Z(`menara-toren`,+(Sb(e,`dudukan`)===`menara`)),Z(`pipa-pvc`,n*1.3),yb(`i.fitting`,1,`set`,_b(Jy(`pipa-pvc`,n*1.3),.3),`bahan`),Z(`pelampung-otomatis`,+!!Cb(e,`pelampung`)),...bb(1+n*.054,1+n*.09)],[{key:`st.berat-penuh`,value:Math.round(Number(t)*1.04),unit:`kg`},{key:`st.orang`,value:Math.floor(Number(t)/120)}])}},{id:`pompa`,group:`air`,art:`air/pompa-satelit`,knobs:[wb(`jenis`,[`jet`,`satelit`,`dangkal`,`booster`]),$(`kedalaman`,3,120,1,25,`m`),Tb(`bongkar`,!0)],calc:e=>{let t=Sb(e,`jenis`),n=Q(e,`kedalaman`),r=t===`satelit`,i=t===`dangkal`?9:t===`jet`?30:t===`booster`?0:120;return xb([Z(`pompa-${t}`,1),Z(`pipa-pvc`,r?(n+5)*1.8:6),Z(`kabel-pompa`,r?n+10:0),Z(`panel-pompa`,+!!r),...bb(+!!Cb(e,`bongkar`)+(r?2:1),r?2:1)],[{key:`st.jangkau`,value:i,unit:`m`,tone:t!==`booster`&&n>i?`warn`:`good`}])}},{id:`bor`,group:`air`,art:`air/sumur-bor`,knobs:[$(`kedalaman`,6,150,1,30,`m`),wb(`diameter`,[`1.25`,`2`,`3`,`4`],`2`),wb(`cara`,[`mesin`,`manual`]),Tb(`uji`)],calc:e=>{let t=Q(e,`kedalaman`),n={"1.25":1,2:1.2,3:1.6,4:2}[Sb(e,`diameter`)]??1,r=Sb(e,`cara`)===`mesin`||t>30;return xb([yb(r?`i.bor-dalam`:`i.bor-dangkal`,t,`m`,_b(Jy(r?`bor-dalam`:`bor-dangkal`,t),n),`borongan`),yb(`i.pipa-pvc`,t,`m`,_b(Jy(`pipa-pvc`,t),n*1.6),`bahan`),Z(`uji-air`,+!!Cb(e,`uji`))],[{key:`st.pompa-cocok`,value:t<=9?1:t<=30?2:3}],gb(r?t/15:t/8))}},{id:`pipa`,group:`air`,art:`bahan/pipa-pvc`,knobs:[wb(`fungsi`,[`bersih`,`panas`,`buang`]),wb(`diameter`,[`0.5`,`0.75`,`1`,`2`,`3`,`4`],`0.75`),$(`panjang`,1,120,1,15,`m`),wb(`jalur`,[`dinding`,`lantai`,`terbuka`]),$(`titik`,0,20,1,3,`buah`)],calc:e=>{let t=Sb(e,`fungsi`),n=Q(e,`panjang`),r=t===`buang`?`pipa-buang`:t===`panas`?`pipa-ppr`:`pipa-pvc`,i=_b(Jy(r,n*1.1),jb[Sb(e,`diameter`)]??1),a=t===`buang`,o=Sb(e,`jalur`)===`dinding`?[.1,.05]:Sb(e,`jalur`)===`lantai`?[.15,.08]:[0,0];return xb([yb(`i.${r}`,n*1.1,`m`,i,`bahan`),yb(`i.fitting`,1,`set`,_b(i,.3),`bahan`),Z(`keran`,t===`buang`?0:Q(e,`titik`)),...bb(n*((a?.081:.054)+o[0]),n*((a?.135:.09)+o[1]))],a?[{key:`st.turun`,value:Math.round(n*2),unit:`cm`}]:[])}},{id:`filter`,group:`air`,art:`air/filter-tabung`,knobs:[wb(`jenis`,[`sedimen`,`karbon`,`tabung`,`ro`,`uv`])],calc:e=>xb([Z(Sb(e,`jenis`)===`ro`||Sb(e,`jenis`)===`uv`?Sb(e,`jenis`):`filter-${Sb(e,`jenis`)}`,1),...bb(.5,.5)])},{id:`pemanas`,group:`air`,art:`air/pemanas-listrik`,knobs:[wb(`jenis`,[`listrik`,`gas`,`surya`,`heatpump`]),$(`pipa`,0,20,1,5,`m`)],calc:e=>xb([Z(`pemanas-${Sb(e,`jenis`)}`,1),Z(`pipa-ppr`,Q(e,`pipa`)*1.1),...bb(1+Q(e,`pipa`)*.054,1+Q(e,`pipa`)*.09)])},{id:`septic`,group:`sanitasi`,art:`air/septic-bio`,knobs:[wb(`jenis`,[`biotank`,`bata`]),$(`orang`,1,20,1,5,`orang`),Tb(`ukuran`),$(`panjang`,1,4,.1,2,`m`),$(`lebar`,.8,3,.1,1.2,`m`),$(`dalam`,1,3,.1,1.5,`m`)],calc:e=>{let t=Q(e,`orang`),n=Cb(e,`ukuran`)?hb(Q(e,`panjang`)*Q(e,`lebar`)*Q(e,`dalam`)):mb(2+Math.max(0,t-5)*.35),r=Math.max(.8,mb(t*.25)),i=Jy(`septic-bata`,n/2),a=Jy(`biotank`,r),o=Sb(e,`jenis`)===`biotank`,s=(o?r:n)*1.3;return xb(o?[Z(`biotank`,r),Z(`pipa-buang`,6),...bb(s*.75+2,1)]:[yb(`i.septic-bata`,n,`m3`,i,`borongan`),...bb(s*.75,0)],[{key:`st.isi`,value:o?r:n,unit:`m3`},{key:`st.vs-bata`,value:Math.round((i[0]+i[1])/2)},{key:`st.vs-bio`,value:Math.round((a[0]+a[1])/2)},{key:`st.jarak-sumur`,value:10,unit:`m`}],o?0:4)}},{id:`kamar-mandi`,group:`sanitasi`,art:`bahan/keran`,knobs:[$(`luas`,1.5,12,.5,3,`m2`),wb(`kloset`,[`duduk`,`jongkok`]),Tb(`wastafel`,!0),Tb(`shower`,!0),$(`tinggi`,0,3,.1,1.8,`m`)],calc:e=>{let t=Q(e,`luas`),n=4*Math.sqrt(t)*Q(e,`tinggi`),r=(t+n)*1.07;return xb([Z(`keramik`,r),Z(`semen`,gb((t+n)*9/50)),Z(`pasir`,(t+n)*.04),Z(`cat-anti-bocor`,t*1.5+4*Math.sqrt(t)*.3),Z(`kloset-${Sb(e,`kloset`)}`,1),Z(`wastafel`,+!!Cb(e,`wastafel`)),Z(`shower-set`,+!!Cb(e,`shower`)),Z(`floor-drain`,1),Z(`keran`,2),Z(`pipa-pvc`,6),Z(`pipa-buang`,4),...bb((t+n)*.6+2,(t+n)*.3+2)],[{key:`st.keramik`,value:mb(r),unit:`m2`}])}},{id:`daya`,group:`listrik`,art:`listrik/meteran`,knobs:[wb(`dari`,[`450`,`900`,`1300`,`2200`,`3500`,`4400`],`1300`),wb(`ke`,[`900`,`1300`,`2200`,`3500`,`4400`,`5500`,`6600`,`7700`],`2200`),$(`kwh`,50,1500,10,250,`kwh`),Tb(`kabel`)],calc:e=>{let t=Number(Sb(e,`dari`)),n=Math.max(Number(Sb(e,`ke`)),t),r=Ab(t,n),i=Math.round(Q(e,`kwh`)*Ky(t)),a=Math.round(Q(e,`kwh`)*Ky(n));return xb([yb(`i.bp-pln`,n-t,`unit`,[r,r],`borongan`),vb(`slo`,+(n>t)),...Cb(e,`kabel`)?[Z(`kabel-4`,15),Z(`box-mcb`,1),Z(`mcb`,2),...bb(1,1)]:[]],[{key:`st.ampere`,value:mb(n/220)},{key:`st.tagihan`,value:a-i,tone:a>i?`warn`:`good`}])}},{id:`titik`,group:`listrik`,art:`listrik/stopkontak`,knobs:[$(`lampu`,0,60,1,6,`titik`),$(`stopkontak`,0,60,1,6,`titik`),Tb(`box`)],calc:e=>xb([vb(`titik`,Q(e,`lampu`)+Q(e,`stopkontak`)),Z(`box-mcb`,+!!Cb(e,`box`)),Z(`mcb`,Cb(e,`box`)?4:0),...Cb(e,`box`)?bb(.5,1):[]],[],gb((Q(e,`lampu`)+Q(e,`stopkontak`))/8))},{id:`ac`,group:`listrik`,art:`alat/ac`,knobs:[$(`unit`,1,10,1,1,`unit`),wb(`pk`,[`0.5`,`1`,`1.5`,`2`],`1`),Tb(`inverter`,!0),$(`pipa`,3,15,1,4,`m`)],calc:e=>{let t=Q(e,`unit`),n=Sb(e,`pk`);return xb([Z(n===`0.5`?`ac-setengah`:n===`1`?`ac-satu`:n===`1.5`?`ac-15`:`ac-2`,t),Z(`ac-inverter-tambah`,Cb(e,`inverter`)?t:0),vb(`ac-pasang`,t),vb(`pipa-ac`,Math.max(0,Q(e,`pipa`)-3)*t)],[{key:`st.watt`,value:Math.round(Number(n)*780*(Cb(e,`inverter`)?.75:1)*t),unit:`W`}])}},{id:`petir`,group:`listrik`,art:`listrik/petir`,knobs:[wb(`jenis`,[`konvensional`,`elektrostatis`])],calc:e=>xb([vb(`petir-${Sb(e,`jenis`)}`,1)],[],2)},{id:`genset`,group:`listrik`,art:`listrik/genset`,knobs:[$(`kva`,1,15,.5,3,`kVA`),wb(`bbm`,[`bensin`,`diesel`]),Tb(`ats`)],calc:e=>xb([Z(`genset-${Sb(e,`bbm`)}`,Q(e,`kva`)),Z(`ats`,+!!Cb(e,`ats`)),Z(`kabel-4`,10),...bb(1,1)],[{key:`st.watt`,value:Math.round(Q(e,`kva`)*800),unit:`W`},{key:`st.bbm`,value:mb(Q(e,`kva`)*(Sb(e,`bbm`)===`diesel`?.3:.4)),unit:`l/jam`}])},{id:`cctv`,group:`listrik`,art:`listrik/kabel`,knobs:[$(`kamera`,1,16,1,4,`buah`)],calc:e=>xb([Z(`cctv-kamera`,Q(e,`kamera`)),Z(`cctv-dvr`,1),Z(`kabel-15`,Q(e,`kamera`)*15),...bb(Q(e,`kamera`)*.25,Q(e,`kamera`)*.35)])},{id:`surya`,group:`surya`,art:`listrik/panel-surya`,knobs:[$(`kwp`,.5,15,.5,3,`kWp`),wb(`panel`,[`mono`,`topcon`,`poli`,`thinfilm`]),wb(`arah`,Object.keys(Mb)),wb(`sistem`,[`ongrid`,`hybrid`,`offgrid`]),$(`baterai`,0,40,1,5,`kWh`),wb(`aki`,[`lfp`,`vrla`])],calc:e=>{let t=Q(e,`kwp`),n=Sb(e,`sistem`),r=Nb[Sb(e,`panel`)]??Nb.mono,i=n===`ongrid`?0:Q(e,`baterai`),a=Sb(e,`aki`)===`vrla`?i*1.8:i,o=Math.round(t*3.7*30*(Mb[Sb(e,`arah`)]??1)*r.yield),s=Math.round(o*.85*Ky(1300)),c=xb([Z(`panel-${Sb(e,`panel`)}`,t),Z(`inverter-${n}`,t),Z(`baterai-${Sb(e,`aki`)}`,a),Z(`rangka-surya`,t),Z(`bos-surya`,t),{...Z(`jasa-surya`,t),kind:`upah`}],[],gb(t/2)+1),l=(c.total[0]+c.total[1])/2;return{...c,stats:[{key:`st.produksi`,value:o,unit:`kWh`},{key:`st.hemat`,value:s},{key:`st.panel`,value:Math.ceil(t*1e3/550)},{key:`st.atap`,value:Math.round(t/r.eff),unit:`m2`},{key:`st.balik`,value:mb(l/Math.max(1,s)/12),unit:`th`}]}}},{id:`kitchen-set`,group:`dalam`,art:`alat/kompor-induksi`,knobs:[$(`panjang`,1,10,.5,3,`m`),wb(`bahan`,[`hpl`,`duco`,`aluminium`]),Tb(`atas`,!0),Tb(`top`,!0)],calc:e=>{let t=Q(e,`panjang`);return xb([yb(`i.kitchen-${Sb(e,`bahan`)}`,t,`m`,_b(Jy(`kitchen-${Sb(e,`bahan`)}`,t),Cb(e,`atas`)?1.6:1),`borongan`),vb(`top-granit`,Cb(e,`top`)?t:0)],[],gb(t*2)+7)}},{id:`lemari-tanam`,group:`dalam`,art:`alat/lemari`,knobs:[$(`panjang`,.5,8,.5,2,`m`)],calc:e=>xb([vb(`lemari-tanam`,Q(e,`panjang`))],[],gb(Q(e,`panjang`)*2)+5)},{id:`backdrop`,group:`dalam`,art:`alat/tv`,knobs:[$(`panjang`,1,6,.5,2.5,`m`)],calc:e=>xb([vb(`backdrop`,Q(e,`panjang`))],[],gb(Q(e,`panjang`))+4)},{id:`arsitek`,group:`jasa`,art:`tetes/arsitek`,knobs:[$(`luas`,20,600,5,60,`m2`)],calc:e=>xb([vb(`arsitek`,Q(e,`luas`))])},{id:`interior`,group:`jasa`,art:`alat/sofa`,knobs:[$(`luas`,9,400,1,36,`m2`)],calc:e=>xb([vb(`desain-interior`,Q(e,`luas`))])},{id:`pbg`,group:`jasa`,art:`dokumen/izin`,knobs:[$(`luas`,20,600,5,60,`m2`),Tb(`konsultan`)],calc:e=>xb([vb(`pbg`,Q(e,`luas`)),vb(`jasa-pbg`,+!!Cb(e,`konsultan`))])},{id:`mandor`,group:`jasa`,art:`dokumen/kalender`,knobs:[$(`hari`,1,180,1,20,`hari`)],calc:e=>xb([vb(`mandor`,Q(e,`hari`))])}],Fb=Object.freeze(Object.fromEntries(Pb.map(e=>[e.id,e])));function Ib(e,t){let n={};for(let r of e.knobs){let e=t[r.id];r.kind===`num`?n[r.id]=typeof e==`number`&&Number.isFinite(e)?Math.min(r.max,Math.max(r.min,e)):r.def:r.kind===`pick`?n[r.id]=typeof e==`string`&&r.options.includes(e)?e:r.def:n[r.id]=typeof e==`boolean`?e:r.def}return n}var Lb=n({alat:()=>Bb,denah:()=>Hb,nikah:()=>Wb,usaha:()=>Ub});const Rb=()=>W.W/2,zb=e=>e.buang(-300,e.y1+24,W.W+300,e.y1+400),Bb={warna:`#ee6a2c`,slab:`#17b8a6`,pipa:`#fff3dd`,tetes:330,bangun(e){let t=e.kotak(`.pasak`),n=Hl(`.pasak button`,e.el),r=W.mob?4:8.5,i=[],a=0,o=0;for(;a<n.length;){let e=W.mob?o%2?3:4:8;for(let t=0;t<e&&a<n.length;t++)i.push([o,t+(o%2?.5:0),a++]);o++}Math.min(t.w/r,t.h/o*1.02);let s=Math.min(t.w/r*.8,t.h/o-(W.mob?38:44)),c=t.w/r;e.p=i.map(([r,i,a])=>{let l=n[a],u=(i+.5)*c,d=(r+.5)*t.h/o-(W.mob?14:16);Object.assign(l.style,{left:u+`px`,top:d+`px`,width:s+`px`,height:s+`px`});let f={e:l,x:t.x+u,y:t.y+d,r:s*.4,v:0},p=new V(new Nr(s*.44,s*.44,26,36).rotateX(Al/2),mu([`#fff3dd`,`#ffc52e`,`#17b8a6`,`#ff86b3`][a%4]));p.position.set(f.x-Rb(),-f.y,-12),e.D.add(p);let m=()=>{e.p.forEach(e=>e.e.classList.toggle(`on`,e===f)),e.sentuh=W.t+4};return l.onpointerenter=m,l.onclick=()=>{m(),Xu(`tetes`)},l.onfocus=m,f}),e.pusat=[0,t.cy],e.p.forEach(t=>e.padat.push([`r`,t.x,t.y,t.x+.1,t.y,t.r+4])),zb(e),e.keluarX=W.W*(W.mob?.5:.32)}},Vb={cat:[`cat`,{luas:120}],lantai:[`lantai`,{luas:36}],atap:[`atap`,{luas:45}]},Hb={warna:`#1c5cc0`,slab:`#ffc52e`,pipa:`#fff3dd`,riak:.03,bangun(e){let t=e.kotak(`.panggung`);e.k=t,e.pusat=[t.cx-Rb(),t.cy],e.J=Uy();let n=Math.min(t.w/16.5,t.h/9.6);e.s=n,e.J.scale.setScalar(n),e.J.position.set(t.cx-Rb(),-(t.cy+t.h*.04),90),e.D.add(e.J),e.o??={cat:0,lantai:0,atap:0},e.rz??=.5,e.vz=0,zb(e),e.keluarX=W.W*(W.mob?.5:.44);let r=U(`.panggung`,e.el),i=null;r.onpointerdown=t=>{i=t.clientX,r.setPointerCapture(t.pointerId),e.sentuh=W.t},r.onpointermove=t=>{i!=null&&(e.vz=(t.clientX-i)*.012/Math.max(W.dt,.008),e.rz+=(t.clientX-i)*.012,i=t.clientX,e.sentuh=W.t)},r.onpointerup=r.onlostpointercapture=r.onpointercancel=()=>{i=null;e.vz=Ml(e.vz,-1.5,1.5)},r.onkeydown=t=>{if(["ArrowLeft","ArrowRight"].includes(t.key)){t.preventDefault();e.sentuh=W.t;e.rz+=t.key==="ArrowLeft"?-.3:.3}};let a={};for(let e in Vb){let[t,n]=Vb[e],r=Fb[t].calc(Ib(Fb[t],n)).total;a[e]=Math.round((r[0]+r[1])/2e5)*1e5}let o=()=>{let t=Object.keys(a).reduce((t,n)=>t+(e.o[n]?a[n]:0),0);Sy(U(`[data-total]`,e.el),t?Vl(t):`Rp0`)};Hl(`.pilih`,e.el).forEach(t=>{let n=t.dataset.r;Sy(U(`b`,t),Vl(a[n]));let r=r=>{e.o[n]=r,t.setAttribute(`aria-pressed`,!!r),o()};t.onclick=()=>{r(+!e.o[n]),e.auto=1e9,Xu(`sumbat`)},t.p=r}),e.pil=Hl(`.pilih`,e.el)},masuk(e){e.sentuh=-9,e.rz??=.5,e.auto=e.auto>1e8||reducedMotion.matches?Infinity:W.t+4,e.ia=0},tiap(e){let t=e.pernah?9:W.t-e.t0;t>3&&(e.pernah=1),W.t>e.auto&&e.auto<1e8&&(e.auto=W.t+1.6,e.ia<3?e.pil[e.ia++].p(1):e.auto=1e9);let n=Ml((t-.5)/2.2);e.J.atur(n*1.05,e.o,W.dt),W.t-e.sentuh>1.2&&(e.vz=Rl(e.vz,.16,1.5,W.dt),e.rz+=e.vz*W.dt);let r=Fl(Ml((t-.3)/1.8));e.J.rotation.set(Nl(-.12,-.92,r),0,0),e.J.isi.rotation.z=Nl(0,e.rz,r)}},Ub={warna:`#9fe0be`,slab:`#ff6b57`,pipa:`#ffc52e`,tetes:!1,bangun(e){let t=e.kotak(`.kasir`),n=e.kotak(`.untung`);e.pusat=[t.cx-Rb(),t.cy];let r=Hl(`.rak button`,e.el),i={};r.forEach(t=>{let n=e.kotak(t),r=e.kotak(U(`img`,t));(i[Math.round(n.y)]??={x:n.x,x1:n.x1,y:r.y1+8}).x1=Math.max(i[Math.round(n.y)].x1,n.x1)});for(let t of Object.values(i)){let n=new V(new Ar(t.x1-t.x+16,16,120),mu(`#fff3dd`));n.position.set((t.x+t.x1)/2-Rb(),-t.y,-40),e.D.add(n),e.padat.push([`k`,t.x-8,t.y-8,t.x1+8,t.y+8,5])}let a=new V(new Ar(t.w,64,90),mu(`#c9366b`)),o=new V(new Ar(t.w-36,10,4),mu(`#5a1028`));a.position.set(t.cx-Rb(),-(t.y+24),-30),o.position.set(t.cx-Rb(),-(t.y+46),16),e.D.add(a,o),e.padat.push([`k`,t.x,t.y-8,t.x1,t.y+56,8]),e.b=e.gelas(n,{warna:`#fff3dd`,lk:50}),e.pc=e.pancur(n.cx,n.y-80,W.s*2.4,300,2,{buka:!1,jumlah:0});let s=e.kotak(`.hp`);e.padat.push([`k`,s.x,s.y,s.x1,s.y1,40]),zb(e),e.keluarX=W.W*(W.mob?.5:.56);let c=U(`.struk ul`,e.el);e.maks=e.muat(e.b)*.8,e.jual=(t,n)=>{let r=+t.dataset.h,i=+t.dataset.u;c.children.length>=(W.mob?5:6)&&(c.replaceChildren(),e.tot=0,e.un=0);let a=document.createElement(`li`),o=document.createElement(`b`);a.append(t.dataset.n,o),o.textContent=r/1e3+`rb`,c.append(a),e.tot+=r,e.un+=i,Sy(U(`[data-tot]`,e.el),Bl(e.tot)),Sy(U(`[data-untung]`,e.el),Bl(e.un)),e.pc.jumlah=e.pc.keluar+Ml(i/60,24,130),e.pc.buka=!0,n||Xu(`kasir`)},r.forEach(t=>t.onclick=()=>{e.manual=true,e.auto=Infinity,e.jual(t)}),e.bt=r},masuk(e){if(!e.manual){e.tot=0;e.un=0;e.ia=2;U(".struk ul",e.el).replaceChildren()};let t=e.b,n=(t.y1-t.y0)*.42;e.isi([[t.x0,t.y1-n],[t.x1,t.y1-n],[t.x1,t.y1],[t.x0,t.y1]],2),!e.manual&&e.bt.slice(0,2).forEach(t=>e.jual(t,1)),e.auto=e.manual||reducedMotion.matches?Infinity:W.t+1.6},tiap(e){if(W.t>e.auto){e.auto=W.t+1.7;let t=e.bt[[0,1,5,3,2,4][e.ia++%6]];t.firstElementChild.animate([{translate:`0`},{translate:`0 -16px`},{translate:`0`}],320),e.jual(t)}let t=e.b;G.daerah(t.x0-9,t.y0-60,t.x1+9,t.y1+9,e.no,0)>e.maks&&G.daerah(t.x0-9,t.y1-W.s*1.2,t.x1+9,t.y1+20,e.no,1)}},Wb=createWedding(),Gb=j;var Kb=class e extends Ua{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit=`px`}load(e,t,n,r){let i=this,a=new Ka(i.manager);a.setPriority(i.priority),a.setCache(i.cache),a.setPath(i.path),a.setRequestHeader(i.requestHeader),a.setWithCredentials(i.withCredentials),a.load(e,function(n){try{t(i.parse(n))}catch(t){r?r(t):console.error(t),i.manager.itemError(e)}},n,r)}parse(e){let t=this;function n(e,t){if(e.nodeType!==1||(t=m(e,t),t.display===`none`))return;e.hasAttribute(`filter`)&&console.warn(`THREE.SVGLoader: Filters are not supported.`);let i=b(e),a=!1,o=null;switch(e.nodeName){case`path`:e.hasAttribute(`d`)&&(o=r(e));break;case`rect`:o=s(e);break;case`polygon`:o=c(e);break;case`polyline`:o=l(e);break;case`circle`:o=u(e);break;case`ellipse`:o=d(e);break;case`line`:o=f(e);break;case`defs`:case`clipPath`:case`mask`:case`pattern`:case`marker`:a=!0;break;case`use`:let i=(e.getAttributeNS(`http://www.w3.org/1999/xlink`,`href`)||e.getAttribute(`href`)||``).substring(1),p=e.viewportElement.getElementById(i);p?n(p,t):console.warn(`SVGLoader: 'use node' references non-existent node id: `+i);break;default:}if(o){qb.test(t.fill)&&(t.fill=t.color),qb.test(t.stroke)&&(t.stroke=t.color),t.fill!==void 0&&t.fill!==`none`&&!t.fill.startsWith(`url`)&&o.color.setStyle(t.fill,Gb),C(o,ae),k.push(o);let n=Object.assign({},t);n.strokeWidth=t.strokeWidth*ee(ae),o.userData={node:e,style:n,transform:ae.clone(),gradients:A}}let p=e.childNodes;for(let e=0;e<p.length;e++){let r=p[e];a||r.nodeName!==`symbol`&&n(r,t)}i&&(j.pop(),j.length>0?ae.copy(j[j.length-1]):ae.identity())}function r(e){let t=new wo,n=new I,r=new I,i=new I,o=!1,s=e.getAttribute(`d`);if(s===``||s===`none`)return null;let c=s.match(/[a-df-z][^a-df-z]*/gi);for(let e=0,s=c.length;e<s;e++){let s=c[e],l=s.charAt(0),u=s.slice(1).trim();o===!0&&(l!==`M`&&l!==`m`&&l!==`Z`&&l!==`z`&&t.moveTo(i.x,i.y),o=!1);let d;switch(l){case`M`:d=g(u);for(let e=0,a=d.length;e<a;e+=2)n.x=d[e+0],n.y=d[e+1],r.x=n.x,r.y=n.y,e===0?t.moveTo(n.x,n.y):t.lineTo(n.x,n.y),e===0&&i.copy(n);break;case`H`:d=g(u);for(let e=0,i=d.length;e<i;e++)n.x=d[e],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y);break;case`V`:d=g(u);for(let e=0,i=d.length;e<i;e++)n.y=d[e],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y);break;case`L`:d=g(u);for(let e=0,i=d.length;e<i;e+=2)n.x=d[e+0],n.y=d[e+1],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y);break;case`C`:d=g(u);for(let e=0,i=d.length;e<i;e+=6)t.bezierCurveTo(d[e+0],d[e+1],d[e+2],d[e+3],d[e+4],d[e+5]),r.x=d[e+2],r.y=d[e+3],n.x=d[e+4],n.y=d[e+5];break;case`S`:d=g(u);for(let e=0,i=d.length;e<i;e+=4)t.bezierCurveTo(h(n.x,r.x),h(n.y,r.y),d[e+0],d[e+1],d[e+2],d[e+3]),r.x=d[e+0],r.y=d[e+1],n.x=d[e+2],n.y=d[e+3];break;case`Q`:d=g(u);for(let e=0,i=d.length;e<i;e+=4)t.quadraticCurveTo(d[e+0],d[e+1],d[e+2],d[e+3]),r.x=d[e+0],r.y=d[e+1],n.x=d[e+2],n.y=d[e+3];break;case`T`:d=g(u);for(let e=0,i=d.length;e<i;e+=2){let i=h(n.x,r.x),a=h(n.y,r.y);t.quadraticCurveTo(i,a,d[e+0],d[e+1]),r.x=i,r.y=a,n.x=d[e+0],n.y=d[e+1]}break;case`A`:d=g(u,[3,4],7);for(let e=0,i=d.length;e<i;e+=7){if(d[e+5]==n.x&&d[e+6]==n.y)continue;let i=n.clone();n.x=d[e+5],n.y=d[e+6],r.x=n.x,r.y=n.y,a(t,d[e],d[e+1],d[e+2],d[e+3],d[e+4],i,n)}break;case`m`:d=g(u);for(let e=0,a=d.length;e<a;e+=2)n.x+=d[e+0],n.y+=d[e+1],r.x=n.x,r.y=n.y,e===0?t.moveTo(n.x,n.y):t.lineTo(n.x,n.y),e===0&&i.copy(n);break;case`h`:d=g(u);for(let e=0,i=d.length;e<i;e++)n.x+=d[e],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y);break;case`v`:d=g(u);for(let e=0,i=d.length;e<i;e++)n.y+=d[e],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y);break;case`l`:d=g(u);for(let e=0,i=d.length;e<i;e+=2)n.x+=d[e+0],n.y+=d[e+1],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y);break;case`c`:d=g(u);for(let e=0,i=d.length;e<i;e+=6)t.bezierCurveTo(n.x+d[e+0],n.y+d[e+1],n.x+d[e+2],n.y+d[e+3],n.x+d[e+4],n.y+d[e+5]),r.x=n.x+d[e+2],r.y=n.y+d[e+3],n.x+=d[e+4],n.y+=d[e+5];break;case`s`:d=g(u);for(let e=0,i=d.length;e<i;e+=4)t.bezierCurveTo(h(n.x,r.x),h(n.y,r.y),n.x+d[e+0],n.y+d[e+1],n.x+d[e+2],n.y+d[e+3]),r.x=n.x+d[e+0],r.y=n.y+d[e+1],n.x+=d[e+2],n.y+=d[e+3];break;case`q`:d=g(u);for(let e=0,i=d.length;e<i;e+=4)t.quadraticCurveTo(n.x+d[e+0],n.y+d[e+1],n.x+d[e+2],n.y+d[e+3]),r.x=n.x+d[e+0],r.y=n.y+d[e+1],n.x+=d[e+2],n.y+=d[e+3];break;case`t`:d=g(u);for(let e=0,i=d.length;e<i;e+=2){let i=h(n.x,r.x),a=h(n.y,r.y);t.quadraticCurveTo(i,a,n.x+d[e+0],n.y+d[e+1]),r.x=i,r.y=a,n.x+=d[e+0],n.y+=d[e+1]}break;case`a`:d=g(u,[3,4],7);for(let e=0,i=d.length;e<i;e+=7){if(d[e+5]==0&&d[e+6]==0)continue;let i=n.clone();n.x+=d[e+5],n.y+=d[e+6],r.x=n.x,r.y=n.y,a(t,d[e],d[e+1],d[e+2],d[e+3],d[e+4],i,n)}break;case`Z`:case`z`:t.currentPath.autoClose=!0,t.currentPath.curves.length>0&&(n.copy(i),t.currentPath.currentPoint.copy(n),o=!0);break;default:console.warn(s)}}return t}function i(e){if(!(!e.sheet||!e.sheet.cssRules||!e.sheet.cssRules.length))for(let t=0;t<e.sheet.cssRules.length;t++){let n=e.sheet.cssRules[t];if(n.type!==1)continue;let r=n.selectorText.split(/,/gm).filter(Boolean).map(e=>e.trim()),i={};for(let e=0;e<n.style.length;e++){let t=n.style[e];i[t]=n.style.getPropertyValue(t)}for(let e=0;e<r.length;e++)te.set(r[e],Object.assign(te.get(r[e])||{},i))}}function a(e,t,n,r,i,a,s,c){if(t==0||n==0){e.lineTo(c.x,c.y);return}r=r*Math.PI/180,t=Math.abs(t),n=Math.abs(n);let l=(s.x-c.x)/2,u=(s.y-c.y)/2,d=Math.cos(r)*l+Math.sin(r)*u,f=-Math.sin(r)*l+Math.cos(r)*u,p=t*t,m=n*n,h=d*d,g=f*f,_=h/p+g/m;if(_>1){let e=Math.sqrt(_);t=e*t,n=e*n,p=t*t,m=n*n}let v=p*g+m*h,y=(p*m-v)/v,b=Math.sqrt(Math.max(0,y));i===a&&(b=-b);let x=b*t*f/n,S=-b*n*d/t,C=Math.cos(r)*x-Math.sin(r)*S+(s.x+c.x)/2,w=Math.sin(r)*x+Math.cos(r)*S+(s.y+c.y)/2,T=o(1,0,(d-x)/t,(f-S)/n),E=o((d-x)/t,(f-S)/n,(-d-x)/t,(-f-S)/n)%(Math.PI*2);e.currentPath.absellipse(C,w,t,n,T,T+E,a===0,r)}function o(e,t,n,r){let i=e*n+t*r,a=Math.sqrt(e*e+t*t)*Math.sqrt(n*n+r*r),o=Math.acos(Math.max(-1,Math.min(1,i/a)));return e*r-t*n<0&&(o=-o),o}function s(e){let t=y(e.getAttribute(`x`)||0),n=y(e.getAttribute(`y`)||0),r=y(e.getAttribute(`width`)),i=y(e.getAttribute(`height`)),a=Math.min(y(e.getAttribute(`rx`)||e.getAttribute(`ry`)||0),r/2),o=Math.min(y(e.getAttribute(`ry`)||e.getAttribute(`rx`)||0),i/2);if(r<=0||i<=0)return null;let s=.448084975506,c=new wo;return c.moveTo(t+a,n),c.lineTo(t+r-a,n),(a!==0||o!==0)&&c.bezierCurveTo(t+r-a*s,n,t+r,n+o*s,t+r,n+o),c.lineTo(t+r,n+i-o),(a!==0||o!==0)&&c.bezierCurveTo(t+r,n+i-o*s,t+r-a*s,n+i,t+r-a,n+i),c.lineTo(t+a,n+i),(a!==0||o!==0)&&c.bezierCurveTo(t+a*s,n+i,t,n+i-o*s,t,n+i-o),c.lineTo(t,n+o),(a!==0||o!==0)&&c.bezierCurveTo(t,n+o*s,t+a*s,n,t+a,n),c}function c(e){function t(e,t,n){let a=y(t),o=y(n);i===0?r.moveTo(a,o):r.lineTo(a,o),i++}let n=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,r=new wo,i=0;return e.getAttribute(`points`).replace(n,t),r.currentPath.autoClose=!0,r}function l(e){function t(e,t,n){let a=y(t),o=y(n);i===0?r.moveTo(a,o):r.lineTo(a,o),i++}let n=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,r=new wo,i=0;return e.getAttribute(`points`).replace(n,t),r.currentPath.autoClose=!1,r}function u(e){let t=y(e.getAttribute(`cx`)||0),n=y(e.getAttribute(`cy`)||0),r=y(e.getAttribute(`r`)||0);if(r===0)return null;let i=new ui;i.absarc(t,n,r,0,Math.PI*2);let a=new wo;return a.subPaths.push(i),a}function d(e){let t=y(e.getAttribute(`cx`)||0),n=y(e.getAttribute(`cy`)||0),r=y(e.getAttribute(`rx`)||0),i=y(e.getAttribute(`ry`)||0);if(r===0||i===0)return null;let a=new ui;a.absellipse(t,n,r,i,0,Math.PI*2);let o=new wo;return o.subPaths.push(a),o}function f(e){let t=y(e.getAttribute(`x1`)||0),n=y(e.getAttribute(`y1`)||0),r=y(e.getAttribute(`x2`)||0),i=y(e.getAttribute(`y2`)||0),a=new wo;return a.moveTo(t,n),a.lineTo(r,i),a.currentPath.autoClose=!1,a}function p(e){let t=e.querySelectorAll(`linearGradient, radialGradient`),n=[`x1`,`y1`,`x2`,`y2`,`cx`,`cy`,`r`,`fx`,`fy`,`gradientUnits`,`gradientTransform`,`spreadMethod`],r=new Map;for(let e of t){let t=e.getAttribute(`id`);if(!t)continue;let i={type:e.nodeName===`radialGradient`?`radialGradient`:`linearGradient`,attrs:{},stops:null,href:null},a=e.getAttributeNS(`http://www.w3.org/1999/xlink`,`href`)||e.getAttribute(`href`)||``;a.startsWith(`#`)&&(i.href=a.substring(1));for(let t of n)e.hasAttribute(t)&&(i.attrs[t]=e.getAttribute(t));let o=e.querySelectorAll(`stop`);if(o.length>0){i.stops=[];for(let e of o){let t=e.getAttribute(`stop-color`);!t&&e.style&&(t=e.style[`stop-color`]),t||=`#000`;let n=e.getAttribute(`stop-opacity`);(n===null||n===``)&&e.style&&(n=e.style[`stop-opacity`]),n=n===null||n===``||n===void 0?1:Math.max(0,Math.min(1,parseFloat(n)));let r=e.getAttribute(`offset`)||`0`,a=Math.max(0,Math.min(1,parseFloat(r)/(r.trim().endsWith(`%`)?100:1)));i.stops.push({offset:a,color:t,opacity:n})}}r.set(t,i)}function i(e,t){let n=r.get(e);if(!n||t.has(e))return n;if(t.add(e),n.href&&r.has(n.href)){let e=i(n.href,t);if(e){n.stops||=e.stops;for(let t in e.attrs)t in n.attrs||(n.attrs[t]=e.attrs[t])}}return n}for(let e of r.keys())i(e,new Set);for(let[e,t]of r){let n=t.attrs,r=n.gradientUnits===`userSpaceOnUse`?`userSpaceOnUse`:`objectBoundingBox`,i={type:t.type,gradientUnits:r,spreadMethod:n.spreadMethod===`reflect`||n.spreadMethod===`repeat`?n.spreadMethod:`pad`,gradientTransform:null,stops:(t.stops||[]).slice().sort((e,t)=>e.offset-t.offset)};n.gradientTransform&&(i.gradientTransform=new R,S(n.gradientTransform,i.gradientTransform));function a(e){return typeof e==`string`?e.endsWith(`%`)?parseFloat(e)/100:y(e):0}if(t.type===`linearGradient`)i.x1=n.x1===void 0?0:a(n.x1),i.y1=n.y1===void 0?0:a(n.y1),i.x2=n.x2===void 0?+(r===`objectBoundingBox`):a(n.x2),i.y2=n.y2===void 0?0:a(n.y2);else{let e=r===`objectBoundingBox`?.5:0,t=r===`objectBoundingBox`?.5:0;i.cx=n.cx===void 0?e:a(n.cx),i.cy=n.cy===void 0?e:a(n.cy),i.r=n.r===void 0?t:a(n.r),i.fx=n.fx===void 0?i.cx:a(n.fx),i.fy=n.fy===void 0?i.cy:a(n.fy)}A[e]=i}}function m(e,t){t=Object.assign({},t);let n={};if(e.hasAttribute(`class`)){let t=e.getAttribute(`class`).split(/\s/).filter(Boolean).map(e=>e.trim());for(let e=0;e<t.length;e++)n=Object.assign(n,te.get(`.`+t[e]))}e.hasAttribute(`id`)&&(n=Object.assign(n,te.get(`#`+e.getAttribute(`id`))));function r(r,i,a){a===void 0&&(a=function(e){return e}),e.hasAttribute(r)&&(t[i]=a(e.getAttribute(r))),n[r]&&(t[i]=a(n[r])),e.style&&e.style[r]!==``&&(t[i]=a(e.style[r]))}function i(e){return Math.max(0,Math.min(1,y(e)))}function a(e){return Math.max(0,y(e))}return r(`color`,`color`),r(`fill`,`fill`),r(`fill-opacity`,`fillOpacity`,i),r(`fill-rule`,`fillRule`),r(`opacity`,`opacity`,i),r(`stroke`,`stroke`),r(`stroke-opacity`,`strokeOpacity`,i),r(`stroke-width`,`strokeWidth`,a),r(`stroke-linejoin`,`strokeLineJoin`),r(`stroke-linecap`,`strokeLineCap`),r(`stroke-miterlimit`,`strokeMiterLimit`,a),r(`visibility`,`visibility`),r(`display`,`display`),t}function h(e,t){return e-(t-e)}function g(e,t,n){if(typeof e!=`string`)throw TypeError(`Invalid input: `+typeof e);let r={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},i=0,a=!0,o=``,s=``,c=[];function l(e,t,n){let r=SyntaxError(`Unexpected character "`+e+`" at index `+t+`.`);throw r.partial=n,r}function u(){o!==``&&(s===``?c.push(Number(o)):c.push(Number(o)*10**Number(s))),o=``,s=``}let d,f=e.length;for(let p=0;p<f;p++){if(d=e[p],Array.isArray(t)&&t.includes(c.length%n)&&r.FLAGS.test(d)){i=1,o=d,u();continue}if(i===0){if(r.WHITESPACE.test(d))continue;if(r.DIGIT.test(d)||r.SIGN.test(d)){i=1,o=d;continue}if(r.POINT.test(d)){i=2,o=d;continue}r.COMMA.test(d)&&(a&&l(d,p,c),a=!0)}if(i===1){if(r.DIGIT.test(d)){o+=d;continue}if(r.POINT.test(d)){o+=d,i=2;continue}if(r.EXP.test(d)){i=3;continue}r.SIGN.test(d)&&o.length===1&&r.SIGN.test(o[0])&&l(d,p,c)}if(i===2){if(r.DIGIT.test(d)){o+=d;continue}if(r.EXP.test(d)){i=3;continue}r.POINT.test(d)&&o[o.length-1]===`.`&&l(d,p,c)}if(i===3){if(r.DIGIT.test(d)){s+=d;continue}if(r.SIGN.test(d)){if(s===``){s+=d;continue}s.length===1&&r.SIGN.test(s)&&l(d,p,c)}}r.WHITESPACE.test(d)?(u(),i=0,a=!1):r.COMMA.test(d)?(u(),i=0,a=!0):r.SIGN.test(d)?(u(),i=1,o=d):r.POINT.test(d)?(u(),i=2,o=d):l(d,p,c)}return u(),c}let _=[`mm`,`cm`,`in`,`pt`,`pc`,`px`],v={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function y(e){let n=`px`;if(typeof e==`string`||e instanceof String)for(let t=0,r=_.length;t<r;t++){let r=_[t];if(e.endsWith(r)){n=r,e=e.substring(0,e.length-r.length);break}}let r;return n===`px`&&t.defaultUnit!==`px`?r=v.in[t.defaultUnit]/t.defaultDPI:(r=v[n][t.defaultUnit],r<0&&(r=v[n].in*t.defaultDPI)),r*parseFloat(e)}function b(e){if(!(e.hasAttribute(`transform`)||e.nodeName===`use`&&(e.hasAttribute(`x`)||e.hasAttribute(`y`))))return null;let t=x(e);return j.length>0&&t.premultiply(j[j.length-1]),ae.copy(t),j.push(t),t}function x(e){let t=new R;if(e.nodeName===`use`&&(e.hasAttribute(`x`)||e.hasAttribute(`y`))){let n=y(e.getAttribute(`x`)||0),r=y(e.getAttribute(`y`)||0);t.makeTranslation(n,r)}return e.hasAttribute(`transform`)&&S(e.getAttribute(`transform`),t),t}function S(e,t){let n=M,r=e.split(`)`);for(let e=r.length-1;e>=0;e--){let i=r[e].trim();if(i===``)continue;let a=i.indexOf(`(`),o=i.length;if(a>0&&a<o){let r=i.slice(+(e>0&&i[0]===`,`),a).trim(),o=g(i.slice(a+1));switch(n.identity(),r){case`translate`:if(o.length>=1){let e=o[0],t=0;o.length>=2&&(t=o[1]),n.makeTranslation(e,t)}break;case`rotate`:if(o.length>=1){let e=0,t=0,r=0;e=o[0]*Math.PI/180,o.length>=3&&(t=o[1],r=o[2]),N.makeTranslation(-t,-r),ne.makeRotation(e),P.multiplyMatrices(ne,N),N.makeTranslation(t,r),n.multiplyMatrices(N,P)}break;case`scale`:if(o.length>=1){let e=o[0],t=e;o.length>=2&&(t=o[1]),n.makeScale(e,t)}break;case`skewX`:o.length===1&&n.set(1,Math.tan(o[0]*Math.PI/180),0,0,1,0,0,0,1);break;case`skewY`:o.length===1&&n.set(1,0,0,Math.tan(o[0]*Math.PI/180),1,0,0,0,1);break;case`matrix`:o.length===6&&n.set(o[0],o[2],o[4],o[1],o[3],o[5],0,0,1);break}t.premultiply(n)}}return t}function C(e,t){function n(e){ie.set(e.x,e.y,1).applyMatrix3(t),e.set(ie.x,ie.y)}function r(e){let n=e.xRadius,r=e.yRadius,i=Math.cos(e.aRotation),a=Math.sin(e.aRotation),o=new L(n*i,n*a,0),s=new L(-r*a,r*i,0),c=o.applyMatrix3(t),l=s.applyMatrix3(t),u=M.set(c.x,l.x,0,c.y,l.y,0,0,0,1),d=N.copy(u).invert(),f=ne.copy(d).transpose().multiply(d).elements,p=O(f[0],f[1],f[4]),m=Math.sqrt(p.rt1),h=Math.sqrt(p.rt2);if(e.xRadius=1/m,e.yRadius=1/h,e.aRotation=Math.atan2(p.sn,p.cs),!((e.aEndAngle-e.aStartAngle)%(2*Math.PI)<2**-52)){let n=N.set(m,0,0,0,h,0,0,0,1),r=ne.set(p.cs,p.sn,0,-p.sn,p.cs,0,0,0,1),i=n.multiply(r).multiply(u),a=e=>{let{x:t,y:n}=new L(Math.cos(e),Math.sin(e),0).applyMatrix3(i);return Math.atan2(n,t)};e.aStartAngle=a(e.aStartAngle),e.aEndAngle=a(e.aEndAngle),w(t)&&(e.aClockwise=!e.aClockwise)}}function i(e){let n=E(t),r=D(t);e.xRadius*=n,e.yRadius*=r;let i=n>2**-52?Math.atan2(t.elements[1],t.elements[0]):Math.atan2(-t.elements[3],t.elements[4]);e.aRotation+=i,w(t)&&(e.aStartAngle*=-1,e.aEndAngle*=-1,e.aClockwise=!e.aClockwise)}let a=e.subPaths;for(let e=0,o=a.length;e<o;e++){let o=a[e].curves;for(let e=0;e<o.length;e++){let a=o[e];a.isLineCurve?(n(a.v1),n(a.v2)):a.isCubicBezierCurve?(n(a.v0),n(a.v1),n(a.v2),n(a.v3)):a.isQuadraticBezierCurve?(n(a.v0),n(a.v1),n(a.v2)):a.isEllipseCurve&&(re.set(a.aX,a.aY),n(re),a.aX=re.x,a.aY=re.y,T(t)?r(a):i(a))}}}function w(e){let t=e.elements;return t[0]*t[4]-t[1]*t[3]<0}function T(e){let t=e.elements,n=t[0]*t[3]+t[1]*t[4];if(n===0)return!1;let r=E(e),i=D(e);return Math.abs(n/(r*i))>2**-52}function E(e){let t=e.elements;return Math.sqrt(t[0]*t[0]+t[1]*t[1])}function D(e){let t=e.elements;return Math.sqrt(t[3]*t[3]+t[4]*t[4])}function ee(e){let t=e.elements,n=t[0]*t[4]-t[1]*t[3];return Math.sqrt(Math.abs(n))}function O(e,t,n){let r,i,a,o,s,c=e+n,l=e-n,u=Math.sqrt(l*l+4*t*t);return c>0?(r=.5*(c+u),s=1/r,i=e*s*n-t*s*t):c<0?i=.5*(c-u):(r=.5*u,i=-.5*u),a=l>0?l+u:l-u,Math.abs(a)>2*Math.abs(t)?(s=-2*t/a,o=1/Math.sqrt(1+s*s),a=s*o):Math.abs(t)===0?(a=1,o=0):(s=-.5*a/t,a=1/Math.sqrt(1+s*s),o=s*a),l>0&&(s=a,a=-o,o=s),{rt1:r,rt2:i,cs:a,sn:o}}let k=[],te=new Map,A=Object.create(null),j=[],M=new R,N=new R,ne=new R,P=new R,re=new I,ie=new L,ae=new R,oe=new DOMParser().parseFromString(e,`image/svg+xml`);return p(oe),oe.querySelectorAll(`style`).forEach(i),n(oe.documentElement,{color:`#000`,fill:`#000`,fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:`miter`,strokeLineCap:`butt`,strokeMiterLimit:4}),{paths:k,gradients:A,xml:oe.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill===`none`)return null;let n=e.color,r=null,i=Jb.exec(t.fill);i&&(r=Yb(e.userData.gradients&&e.userData.gradients[i[1]],e));let a=new Gn({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:2,depthWrite:!1});return r===null?a.color=n:a.map=r,a}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke===`none`?null:(Jb.test(t.stroke)&&console.warn(`THREE.SVGLoader: Gradient strokes are not supported.`),new Gn({color:new Nt().setStyle(t.stroke,Gb),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:2,depthWrite:!1}))}static createShapes(e){return console.warn(`SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead.`),e.toShapes()}static getStrokeStyle(e,t,n,r,i){return e=e===void 0?1:e,t=t===void 0?`#000`:t,n=n===void 0?`miter`:n,r=r===void 0?`butt`:r,i=i===void 0?4:i,{strokeColor:t,strokeWidth:e,strokeLineJoin:n,strokeLineCap:r,strokeMiterLimit:i}}static pointsToStroke(t,n,r,i){let a=[],o=[],s=[];if(e.pointsToStrokeWithBuffers(t,n,r,i,a,o,s)===0)return null;let c=new Nn;return c.setAttribute(`position`,new yn(a,3)),c.setAttribute(`normal`,new yn(o,3)),c.setAttribute(`uv`,new yn(s,2)),c}static pointsToStrokeWithBuffers(e,t,n,r,i,a,o,s){let c=new I,l=new I,u=new I,d=new I,f=new I,p=new I,m=new I,h=new I,g=new I,_=new I,v=new I,y=new I,b=new I,x=new I,S=new I,C=new I,w=new I;n=n===void 0?12:n,r=r===void 0?.001:r,s=s===void 0?0:s,e=fe(e),(e.length===1||e.length===2&&e[0].distanceTo(e[1])<r)&&(t.strokeLineCap===`round`||t.strokeLineCap===`square`)&&(e=[e[0],new I(e[0].x+r,e[0].y)]);let T=e.length;if(T<2)return 0;let E=e[0].equals(e[T-1]),D,ee=e[0],O,k=t.strokeWidth/2,te=1/(T-1),A=0,j,M,N,ne,P=!1,re=0,ie=s*3,ae=s*2;oe(e[0],e[1],c).multiplyScalar(k),h.copy(e[0]).sub(c),g.copy(e[0]).add(c),_.copy(h),v.copy(g);for(let n=1;n<T;n++){D=e[n],O=n===T-1?E?e[1]:void 0:e[n+1];let r=c;if(oe(ee,D,r),u.copy(r).multiplyScalar(k),y.copy(D).sub(u),b.copy(D).add(u),j=A+te,M=!1,O!==void 0){oe(D,O,l),u.copy(l).multiplyScalar(k),x.copy(D).sub(u),S.copy(D).add(u),N=!0,u.subVectors(O,ee),r.dot(u)<0&&(N=!1),n===1&&(P=N),u.subVectors(O,D),u.normalize();let e=Math.abs(r.dot(u));if(e>2**-52){let n=k/e;u.multiplyScalar(-n),d.subVectors(D,ee),f.copy(d).setLength(n).add(u),C.copy(f).negate();let r=f.length(),i=d.length();d.divideScalar(i),p.subVectors(O,D);let a=p.length();if(p.divideScalar(a),-d.dot(C)<i&&p.dot(C)<a&&(M=!0),w.copy(f).add(D),C.add(D),M){let e=N?g:h,t=(w.x-e.x)*(C.y-e.y)-(w.y-e.y)*(C.x-e.x);(N&&t<0||!N&&t>0)&&C.copy(e)}switch(ne=!1,M?N?(S.copy(C),b.copy(C)):(x.copy(C),y.copy(C)):ce(),t.strokeLineJoin){case`bevel`:le(N,M,j);break;case`round`:ue(N,M),N?se(D,y,x,j,0):se(D,S,b,j,1);break;default:let e=k*t.strokeMiterLimit/r;if(e<1)if(t.strokeLineJoin!==`miter-clip`){le(N,M,j);break}else ue(N,M),N?(p.subVectors(w,y).multiplyScalar(e).add(y),m.subVectors(w,x).multiplyScalar(e).add(x),F(y,j,0),F(p,j,0),F(D,j,.5),F(D,j,.5),F(p,j,0),F(m,j,0),F(D,j,.5),F(m,j,0),F(x,j,0)):(p.subVectors(w,b).multiplyScalar(e).add(b),m.subVectors(w,S).multiplyScalar(e).add(S),F(b,j,1),F(D,j,.5),F(p,j,1),F(D,j,.5),F(m,j,1),F(p,j,1),F(D,j,.5),F(S,j,1),F(m,j,1));else M?(N?(F(g,A,1),F(h,A,0),F(w,j,0),F(g,A,1),F(w,j,0),F(C,j,1)):(F(g,A,1),F(h,A,0),F(w,j,1),F(h,A,0),F(C,j,0),F(w,j,1)),N?x.copy(w):S.copy(w)):N?(F(y,j,0),F(w,j,0),F(D,j,.5),F(D,j,.5),F(w,j,0),F(x,j,0)):(F(b,j,1),F(D,j,.5),F(w,j,1),F(D,j,.5),F(S,j,1),F(w,j,1)),ne=!0;break}}else ce()}else ce();!E&&n===T-1&&de(e[0],_,v,N,!0,A),A=j,ee=D,h.copy(x),g.copy(S)}if(!E)de(D,y,b,N,!1,j);else if(M&&i){let e=w,t=C;P!==N&&(e=C,t=w),N?(ne||P)&&(t.toArray(i,0),t.toArray(i,9),ne&&e.toArray(i,3)):(ne||!P)&&(t.toArray(i,3),t.toArray(i,9),ne&&e.toArray(i,0))}if(i){let e=[new I,new I,new I],t=s*3;for(let n=t;n<ie;n+=9)e[0].set(i[n],i[n+1]),e[1].set(i[n+3],i[n+4]),e[2].set(i[n+6],i[n+7]),Ki.area(e)<0&&(i[n+3]=e[0].x,i[n+4]=e[0].y)}return re;function oe(e,t,n){return n.subVectors(t,e),n.set(-n.y,n.x).normalize()}function F(e,t,n){i&&(i[ie]=e.x,i[ie+1]=e.y,i[ie+2]=0,a&&(a[ie]=0,a[ie+1]=0,a[ie+2]=1),ie+=3,o&&(o[ae]=t,o[ae+1]=n,ae+=2)),re+=3}function se(e,t,r,i,a){c.copy(t).sub(e).normalize(),l.copy(r).sub(e).normalize();let o=Math.PI,s=c.dot(l);Math.abs(s)<1&&(o=Math.abs(Math.acos(s))),o/=n,u.copy(t);for(let t=0,r=n-1;t<r;t++)d.copy(u).rotateAround(e,o),F(u,i,a),F(d,i,a),F(e,i,.5),u.copy(d);F(u,i,a),F(r,i,a),F(e,i,.5)}function ce(){F(g,A,1),F(h,A,0),F(y,j,0),F(g,A,1),F(y,j,0),F(b,j,1)}function le(e,t,n){t?e?(F(g,A,1),F(h,A,0),F(y,j,0),F(g,A,1),F(y,j,0),F(C,j,1),F(y,n,0),F(x,n,0),F(C,n,.5)):(F(g,A,1),F(h,A,0),F(b,j,1),F(h,A,0),F(C,j,0),F(b,j,1),F(b,n,1),F(C,n,0),F(S,n,1)):e?(F(y,n,0),F(x,n,0),F(D,n,.5)):(F(b,n,1),F(D,n,.5),F(S,n,1))}function ue(e,t){t&&(e?(F(g,A,1),F(h,A,0),F(y,j,0),F(g,A,1),F(y,j,0),F(C,j,1),F(y,A,0),F(D,j,.5),F(C,j,1),F(D,j,.5),F(x,A,0),F(C,j,1)):(F(g,A,1),F(h,A,0),F(b,j,1),F(h,A,0),F(C,j,0),F(b,j,1),F(b,A,1),F(C,j,0),F(D,j,.5),F(D,j,.5),F(C,j,0),F(S,A,1)))}function de(e,n,r,a,s,f){switch(t.strokeLineCap){case`round`:s?se(e,r,n,f,.5):se(e,n,r,f,.5);break;case`square`:if(s)c.subVectors(n,e),l.set(c.y,-c.x),u.addVectors(c,l).add(e),d.subVectors(l,c).add(e),a?(u.toArray(i,3),d.toArray(i,0),d.toArray(i,9)):(u.toArray(i,3),o[7]===1?d.toArray(i,9):u.toArray(i,9),d.toArray(i,0));else{c.subVectors(r,e),l.set(c.y,-c.x),u.addVectors(c,l).add(e),d.subVectors(l,c).add(e);let t=i.length;a?(u.toArray(i,t-3),d.toArray(i,t-6),d.toArray(i,t-12)):(d.toArray(i,t-6),u.toArray(i,t-3),d.toArray(i,t-12))}break;default:break}}function fe(e){let t=!1;for(let n=1,i=e.length-1;n<i;n++)if(e[n].distanceTo(e[n+1])<r){t=!0;break}if(!t)return e;let n=[];n.push(e[0]);for(let t=1,i=e.length-1;t<i;t++)e[t].distanceTo(e[t+1])>=r&&n.push(e[t]);return n.push(e[e.length-1]),n}}};const qb=/^\s*currentcolor\s*$/i,Jb=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function Yb(e,t,n=256){if(!e||!Array.isArray(e.stops)||e.stops.length===0)return null;let o=t.userData.transform,s=e.gradientUnits===`objectBoundingBox`,l=null;if(s&&(l=Xb(t,o),l===null))return null;function u(t,n,r){r.set(t,n,1),e.gradientTransform&&r.applyMatrix3(e.gradientTransform),s&&r.set(l.minX+r.x*l.width,l.minY+r.y*l.height,1),o&&r.applyMatrix3(o)}let d=document.createElement(`canvas`),f;if(e.type===`linearGradient`){d.width=n,d.height=1;let t=d.getContext(`2d`),r=t.createLinearGradient(0,0,n,0);Zb(r,e.stops),t.fillStyle=r,t.fillRect(0,0,n,1);let i=new L,a=new L;u(e.x1,e.y1,i),u(e.x2,e.y2,a);let o=a.x-i.x,s=a.y-i.y,c=o*o+s*s||1e-20,l=o/c,p=s/c,m=-(l*i.x+p*i.y);f=new R().set(l,p,m,0,0,.5,0,0,1)}else{let{cx:t,cy:r,fx:i,fy:a,r:c}=e;if(c<=0)return null;d.width=n,d.height=n;let u=d.getContext(`2d`),p=t-c,m=r-c,h=2*c,g=n/h;u.setTransform(g,0,0,g,-p*g,-m*g);let _=u.createRadialGradient(i,a,0,t,r,c);Zb(_,e.stops),u.fillStyle=_,u.fillRect(p,m,h,h);let v=o?o.clone():new R;if(s&&v.multiply(new R().set(l.width,0,l.minX,0,l.height,l.minY,0,0,1)),e.gradientTransform&&v.multiply(e.gradientTransform),v.determinant()===0)return null;f=new R().set(1/h,0,-p/h,0,1/h,-m/h,0,0,1).multiply(v.invert())}let p=new Er(d);p.colorSpace=Gb,p.flipY=!1,p.matrixAutoUpdate=!1,p.matrix=f;let m=e.spreadMethod===`reflect`?a:e.spreadMethod===`repeat`?r:i;return p.wrapS=m,p.wrapT=m,e.type!==`linearGradient`&&(p.generateMipmaps=!1,p.minFilter=c),p}function Xb(e,t){let n=t?t.clone().invert():null,r=new I,i=new Co;for(let t of e.subPaths)for(let e of t.getPoints())r.copy(e),n&&r.applyMatrix3(n),i.expandByPoint(r);return i.isEmpty()?null:{minX:i.min.x,minY:i.min.y,width:i.max.x-i.min.x,height:i.max.y-i.min.y}}function Zb(e,t){let n=new Nt;for(let r of t){let t=r.color;if(r.opacity<1){n.setStyle(r.color,Gb);let e=/rgb\(([^)]+)\)/.exec(n.getStyle(Gb));e&&(t=`rgba(${e[1]},${r.opacity})`)}e.addColorStop(Math.max(0,Math.min(1,r.offset)),t)}}var Qb=n({akhir:()=>px,belajar:()=>cx,berdua:()=>nx,lemari:()=>ax,main:()=>sx,rahasia:()=>ux,tonton:()=>dx,tunas:()=>ix,widget:()=>lx});const $b=()=>W.W/2,ex=e=>e.buang(-300,e.y1+24,W.W+300,e.y1+400),tx=(e,t,n)=>Array.from({length:81},(r,i)=>{let a=.16+(jl-.32)*i/80;return[e+16*Math.sin(a)**3*n,t-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*n]}),nx={warna:`#f05f8b`,slab:`#fff3dd`,pipa:`#2f9bff`,tetes:!1,bangun(e){let t=e.kotak(`.hati`),n=Math.min(t.w/36,t.h/33),r=t.cx,i=t.y+13.5*n;e.pusat=[r-$b(),i],e.dinding(tx(r,i,n),{r:W.mob?8:12,warna:`#fff3dd`}),e.c=[r,i,n];let a=t.y-34,o=W.s;e.a=e.pancur(r-7*n,a,o*2.6,420,0,{vx:30}),e.b=e.pancur(r+7*n,a,o*2.6,420,5,{vx:-30});for(let[i,o]of[[-1,`#1766c9`],[1,`#c92a63`]])e.dinding(Ul([[r+i*(t.w/2+30),a-26],[r+i*7*n,a-26],[r+i*7*n,a+2]],W.mob?16:24),{r:W.mob?11:17,warna:o,hias:!0,z0:-20,z1:24});e.maks=.86*(180*Al/Al)*n*n*1/(.866*o*o),e.q=e.takar(t.x,t.y-60,t.x1,t.y1+30,{buka:!1}),e.q.sasaran=e.maks*.82,ex(e);let s=e.kotak(`.hp`);e.padat.push([`k`,s.x,s.y,s.x1,s.y1,40]),e.keluarX=W.W*(W.mob?.93:.9),e.t2=[[...`ab`]].flat(),U(`.siram.a`,e.el).onclick=()=>{e.pa=W.t+1.1,Xu(`tetes`)},U(`.siram.b`,e.el).onclick=()=>{e.pb=W.t+1.1,Xu(`tetes`)},e.T=[rd(),rd(`#ff9fbd`,{atas:`#ffe3ec`,bawah:`#e8558a`,kaki:`#ff9cb9`})],e.T.forEach((n,i)=>{let a=W.mob?26:46;n.scale.setScalar(a),n.position.set(r+(i?1:-1)*(t.w/2-a*.9)-$b(),-(t.y1-a*1.1),20),n.px=n.position.x+$b(),n.py=-n.position.y,e.D.add(n),e.padat.push([`r`,n.px,n.py,n.px+.1,n.py,a])})},masuk(e){let[t,n,r]=e.c;e.pa=e.pb=0,e.isi(tx(t,n,r*.93).filter(e=>e[1]>n-r*3),e=>e<t?0:5,{maks:e.maks*.7})},tiap(e){let t=e.q.ada,n=W.t%3<1.5;if(e.a.buka=t<e.maks&&(W.t<e.pa||t<e.q.sasaran&&n),e.b.buka=t<e.maks&&(W.t<e.pb||t<e.q.sasaran&&!n),W.t-(e.kr||0)>.12){e.kr=W.t;let[t,n,r]=e.c;G.daerah(t-10,n+15*r,t+10,n+18*r,e.no,1)}e.T.forEach((t,n)=>{t.hidup(W.t+n*1.3,(n?e.b:e.a).buka,W.tetikus,t.px,t.py)})}},rx=(e,t)=>{let n=new di;return n.moveTo(0,0),n.bezierCurveTo(e*.3,t,e*.8,t,e,0),n.bezierCurveTo(e*.8,-t*.8,e*.3,-t*.8,0,0),new Yi(n,{depth:.03,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:14})},ix={warna:`#2f9d58`,slab:`#8447c4`,pipa:`#ffc52e`,tetes:!1,bangun(e){let t=e.kotak(`.pot`);e.k=t;let n=t.h/5.6,r=new Et;e.s=n,r.scale.setScalar(n),r.position.set(t.cx-$b(),-(e.y1-4),0),e.D.add(r),e.pusat=[0,t.cy];let i=(e,t,n=0)=>new L(e,t,n);r.add(new V(new $i([[0,0],[.85,0],[.95,.1],[1.22,1.05],[1.4,1.1],[1.4,1.42],[1.2,1.42],[1.12,1.2],[0,1.2]].map(e=>new I(...e)),48),mu(`#e2703f`)));let a=new V(new ra(1.14,32,10,0,jl,0,Al/2).scale(1,.2,1),mu(`#6b4128`,{roughness:.9}));a.position.y=1.2,r.add(a);let o=new Wr([i(0,1.3),i(.14,2.2,.1),i(-.14,3.2,.2),i(.02,4.3,.3)]);e.jl=o,e.bt=new V(new aa(o,60,.09,9),mu(`#3f8f34`)),r.add(e.bt),e.N=60;let s=rx(1.45,.55),c=mu(`#7bd05a`);e.dn=[[.2,-1],[.34,1],[.5,-1],[.64,1],[.78,-1]].map(([e,t],n)=>{let i=new V(s,c),a=new Et;return i.rotation.y=t<0?Al:0,a.add(i),a.position.copy(o.getPointAt(e)),a.p=e,a.s=t,a.z=1-.09*n,r.add(a),a});let l=new Et,u=new di;u.moveTo(0,0),u.bezierCurveTo(-.42,.45,-.36,1,0,1.1),u.bezierCurveTo(.36,1,.42,.45,0,0);let d=new Yi(u,{depth:.05,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:12}).translate(0,.34,-.1);for(let e=0;e<9;e++){let t=new V(d,mu(e%2?`#ffffff`:`#ffd9e6`));t.rotation.z=e/9*jl,t.position.z=e%2?-.07:0,l.add(t)}l.add(new V(new ra(.46,24,16).scale(1,1,.5),mu(`#ffc52e`))),l.position.copy(o.getPointAt(1)),r.add(l),e.F=l;let f=1.4*n,p=e.y1-1.5*n;e.dinding([[t.cx-f+8,p],[t.cx-.95*n,e.y1-6]],{r:8,maya:!0}),e.dinding([[t.cx+f-8,p],[t.cx+.95*n,e.y1-6]],{r:8,maya:!0}),e.dinding([[t.cx-f+16,p+n*.42],[t.cx+f-16,p+n*.42]],{r:8,maya:!0}),e.buang(t.cx-f+10,p+n*.1,t.cx+f-10,p+n*.4,t=>{e.g=Math.min(1,e.g+t*.0032)}),ex(e),e.keluarX=W.W*(W.mob?.84:.63);{let n=W.mob?13:19,r=t.y+14;e.dinding(Ul([[e.masukX,e.y-20],[e.masukX,r],[t.cx,r],[t.cx,r+38]],W.mob?24:34),{r:n,warna:`#2f9bff`,hias:!0,z0:-24,z1:24}),e.pc=e.pancur(t.cx,r+40,W.s*3,380,0,{buka:!1})}let m=U(`[data-siram]`,e.el);m.onpointerdown=()=>{e.g>=.999&&(e.g=.62),e.siram=W.t+1e6,Xu(`buka`)},m.onpointerup=m.onpointerleave=m.onpointercancel=()=>{e.siram>W.t&&(e.siram=W.t+.5)},m.onclick=t=>{t.detail||(e.g>=.999&&(e.g=.62),e.siram=W.t+2)}},masuk(e){e.g=Math.max(e.g||0,.62),e.g>.99&&(e.g=.62),e.siram=W.t+2.5,e.G2=e.g-.12},tiap(e){e.pc.buka=W.t<e.siram,e.G2=Rl(e.G2,e.g,3,W.dt);let t=e.G2,n=W.t;e.bt.geometry.setDrawRange(0,Math.floor(e.N*Ml(t*1.15))*9*6);let r=Ml(t*1.15);e.dn.forEach((e,t)=>{let i=Fl(Ml((r-e.p)/.22))*e.z;e.scale.setScalar(Math.max(.001,i)),e.rotation.z=e.s*(.35+.07*Math.sin(n*2.2+t*2))});let i=Ll(Math.max(0,(t-.86)/.14)*1.1,1.3,.45);e.F.scale.setScalar(Math.max(.001,t>.86?i:.001)),e.F.rotation.z=.08*Math.sin(n*1.3)}},ax={warna:`#7d45c0`,slab:`#ffc52e`,pipa:`#ff86b3`,tetes:200,bangun(e){let t=e.kotak(`.badan`);e.pusat=[t.cx-$b(),t.cy],e.padat.push([`r`,t.cx,t.cy+t.h*.12,t.cx+.1,t.cy+t.h*.12,t.w*.27]);let n=new V(new Nr(t.w*.36,t.w*.4,40,64),mu(`#ffc52e`));n.position.set(t.cx-$b(),-(t.y+t.h*.865),-30),e.D.add(n),ex(e),e.keluarX=W.W*.5;let r=U(".badan",e.el),i=e.equipped??={};Hl(`.baju button`,e.el).forEach(t=>{t.onclick=()=>{e.auto=Infinity;let n=t.dataset.s,a=i[n];if(a?.i.remove(),a?.e.setAttribute(`aria-pressed`,`false`),a?.e===t){delete i[n];return}let o=new Image(620,620);o.src=`seni/b/${t.dataset.b}.webp`,o.alt=t.getAttribute(`aria-label`),o.className=`pakai`,o.style.zIndex={badan:1,mata:2,kepala:3,tangan:4}[n],r.append(o),i[n]={e:t,i:o},t.setAttribute(`aria-pressed`,`true`),Xu(`baju`),e.auto=1e9}}),e.bj=Hl(`.baju button`,e.el)},masuk(e){e.auto>1e8||reducedMotion.matches||(e.auto=W.t+.1,e.ia=0)},tiap(e){W.t>e.auto&&e.ia<3&&(e.ia++,e.auto,e.bj[[9,0,14][e.ia-1]].click(),e.auto=W.t+(e.ia>1?1.4:.1),e.ia>2&&(e.auto=1e9))}},ox=[`balon`,`congklak`,`dam`,`hoki`,`memori`,`monopoli`,`suit`,`susun`,`tembak`,`tts`,`tuang`,`ular`],sx={warna:`#ffd23f`,slab:`#17b8a6`,pipa:`#ff6b57`,tetes:!1,bangun(e){let t=e.kotak(`.renang`);e.pusat=[0,t.cy],e.k=t,e.dinding([[-40,t.y1],[W.W+40,t.y1]],{r:14,warna:`#ff6b57`});let n=W.mob?Math.min(W.W*.092,46):Math.min(W.W*.036,t.h*.17,66);e.r=n,e.ic=ox.map(t=>e.gambar(`seni/g/${t}.webp`,0,0,n*2.25,{depan:!0,z:12})),e.tk=e.takar(-50,e.y,W.W+50,t.y1,e.pancur(e.masukX,e.y+4,W.s*4,480,6)),ex(e),e.keluarX=W.W*(W.mob?.12:.09)},masuk(e){let t=e.k,n=t.h*.46;e.isi([[8,t.y1-14-n],[W.W-8,t.y1-14-n],[W.W-8,t.y1-14],[8,t.y1-14]],6),e.tk.sasaran=G.daerah(-50,e.y,W.W+50,t.y1,e.no,0),e.bb=ox.map((r,i)=>{let a=W.mob?4:12,o=i*5%12;return e.benda(W.W*(o%a+.5)/a,t.y1-n-e.r*(.1+(o/a|0)*2.05),e.r,{rapat:.34,kurung:[0,t.y,W.W,t.y1-14]})})},pergi(e){e.bb=null},tiap(e){e.bb?.forEach((t,n)=>{if(!t)return;t.va=Rl(G.B[t.q+5],-t.a*2.2,2,W.dt);let r=e.ic[n];r.position.set(t.x-$b(),-t.y,12),r.rotation.z=-t.a})}},cx={warna:`#b8431c`,slab:`#aee0fb`,pipa:`#ffc52e`,tetes:520,bangun(e){let t=e.kotak(`.tangga`),n=t.h/5,r=[`#2f9bff`,`#ffc52e`,`#17b8a6`,`#ff86b3`,`#7d45c0`];e.pusat=[t.cx-$b(),t.cy];for(let i=0;i<5;i++){let a=W.mob?-20:-30,o=t.x+t.w*(.3+.7*(i+.6)/5),s=t.y+i*n,c=s+n;e.padat.push([`k`,a,s+5,o,c+8,8]);let l=new Et,u=(e,t,n,r,i,a)=>{let o=new V(new Ar(e,t,n),mu(a,{roughness:.5}));o.position.set(r-$b(),-i,-60),l.add(o)};u(o-a,n*.15,150,(a+o)/2,s+n*.09,r[i]),u(o-a,n*.15,150,(a+o)/2,c-n*.08,r[i]),u(o-a-16,n*.72,138,(a+o)/2-8,(s+c)/2,`#fff6e2`);for(let e=1;e<4;e++)u(o-a-15,2,139,(a+o)/2-8,s+n*(.2+.15*e),`#e6d6b4`);e.D.add(l)}for(let t of Hl(`.hp`,e.el)){let n=e.kotak(t);e.padat.push([`k`,n.x,n.y,n.x1,n.y1,36])}ex(e),e.keluarX=W.W*.5}},lx={warna:`#0f6f94`,slab:`#ff6b57`,pipa:`#ffc52e`,tetes:520,bangun(e){e.pusat=[0,e.y+e.h/2];for(let t of Hl(`.layar img`,e.el)){let n=e.kotak(t);n.w&&e.padat.push([`k`,n.x,n.y,n.x1,n.y1,22])}ex(e),e.keluarX=W.W*(W.mob?.5:.72)}},ux={warna:`#0a4a47`,slab:`#ffc52e`,pipa:`#ff6b57`,tetes:90,riak:.12,bangun(e){let t=e.kotak(`.kedap`),n=W.mob?11:15,r=t.w/2-n,i=t.h/2-n;e.pusat=[t.cx-$b(),t.cy],e.c=[t.cx,t.cy,r,i],e.P=Ul([[-r,-i],[r,-i],[r,i],[-r,i]],54,!0),e.r=n;let a=new Et,o=new V(bu(yu(e.P,n),-46,16,4),mu(`#ffc52e`));a.add(o);let s=new V(new jr(5,44,6,12),mu(`#ff6b57`));s.position.set(r+n+2,i*.45,-10),a.add(s),e.D.add(a),e.G=a,e.o=[0,0,0],e.v=[0,0,0],e.tj=[0,0],ex(e),e.keluarX=W.W*.5;let c=U(`.kedap`,e.el),l=null;c.onpointerdown=e=>{l=[e.clientX,e.clientY],c.setPointerCapture(e.pointerId)},c.onpointermove=t=>{l&&(e.tj=[Ml(t.clientX-l[0],-Math.min(150,W.W*.24),Math.min(150,W.W*.24)),Ml(t.clientY-l[1],-90,90)])},c.onpointerup=c.onlostpointercapture=c.onpointercancel=()=>{l=null;e.tj=[0,0]},c.onkeydown=t=>{if(t.key==="ArrowLeft"||t.key==="ArrowRight"){t.preventDefault();e.v[0]=t.key==="ArrowLeft"?-700:700}},e.T=rd(),e.D.add(e.T),e.R=W.mob?44:60,e.T.scale.setScalar(e.R)},masuk(e){let[t,n,r,i]=e.c;e.isi([[t-r+16,n+i*.02],[t+r-16,n+i*.02],[t+r-16,n+i-16],[t-r+16,n+i-16]],0),e.tt=e.benda(t,n-i*.35,e.R,{rapat:.42})},pergi(e){e.tt=null},padat(e){let[t,n]=e.c,[r,i,a]=e.o,o=Math.cos(a),s=Math.sin(a),c=e.P,l=null;for(let a of c){let c=[t+r+a[0]*o-a[1]*s,n+i+a[0]*s+a[1]*o];l&&G.ruas(l[0],l[1],c[0],c[1],e.r+2),l=c}},tiap(e){let t=W.t,n=W.dt,r=e.tj[0]||e.tj[1],i=[e.tj[0]+(r?0:Math.sin(t*1.5)*(Math.sin(t*.37)>.2?26:5)),e.tj[1],e.tj[0]*.0016+(r?0:.035*Math.sin(t*1.5+.6))];for(let t=0;t<3;t++){e.v[t]+=((i[t]-e.o[t])*150-e.v[t]*17)*n;let r=t<2?1e3:3;e.v[t]=Ml(e.v[t],-r,r),e.o[t]+=e.v[t]*n}let[a,o]=e.c;e.G.position.set(a+e.o[0]-$b(),-(o+e.o[1]),0),e.G.rotation.z=-e.o[2];let s=e.tt;if(s){let n=s.x-a-e.o[0],r=s.y-o-e.o[1];(Math.abs(n)>e.c[2]||Math.abs(r)>e.c[3])&&(s.x=a+e.o[0],s.y=o+e.o[1],s.vx=s.vy=0),e.T.position.set(s.x-$b(),-s.y,4),e.T.rotation.z=Ml(-s.vx/800,-.5,.5),e.T.hidup(t,s.basah>3,W.tetikus,s.x,s.y)}}},dx={warna:`#ffc52e`,slab:`#e2452f`,pipa:`#17b8a6`,tetes:420,bangun(e){let t=e.kotak(`.tv`),n=W.mob?15:30,r=W.mob?8:14;e.pusat=[t.cx-$b(),t.cy],e.dinding(Ul([[t.x-r,t.y-r],[t.x1+r,t.y-r],[t.x1+r,t.y1+r],[t.x-r,t.y1+r]],W.mob?26:46,!0),{r:n,warna:`#e2452f`,z0:-110,z1:14}),e.padat.push([`k`,t.x,t.y,t.x1,t.y1,10]);for(let i of[-1,1]){let a=t.cx+i*(W.mob?18:34),o=t.y-n-r,s=t.cx+i*(W.mob?60:150),c=o-(W.mob?28:44);e.dinding([[a,o],[s,c]],{r:W.mob?3:5,warna:`#073b38`});let l=new V(new ra(W.mob?8:14,20,14),mu(`#17b8a6`));l.position.set(s-$b(),-c,-22),e.D.add(l),e.dinding([[t.cx+i*t.w*.32,t.y1+n+r],[t.cx+i*t.w*.37,e.y1]],{r:W.mob?9:16,warna:`#073b38`})}ex(e),e.keluarX=W.W*.5;let i=U(`video`,e.el),a=U(`.putar`,e.el),o=Hl(`.versi button`,e.el),s=()=>{i.controls=!0,a.hidden=!0,i.play().catch(()=>{i.paused&&(a.hidden=!1,i.controls=!1)})};a.onclick=s,o.forEach(e=>e.onclick=()=>{e.getAttribute(`aria-pressed`)===`true`&&!i.paused||(o.forEach(t=>t.setAttribute(`aria-pressed`,t===e)),i.getAttribute(`src`)!==e.dataset.v&&(i.src=e.dataset.v),s())}),i.onplay=()=>W.musikDiam?.(!0),i.onpause=()=>W.musikDiam?.(!1),i.onended=()=>{a.hidden=!1,i.controls=!1,i.load()},e.v=i},pergi(e){if(!W.reflow)e.v.pause()}},fx=[[`#074F47`,`M57 113C29 110 10 90 10 57C37 59 57 78 57 113Z`],[`#008676`,`M64 113C64 80 82 54 111 46C111 82 91 106 64 113Z`],[`#32AD7E`,`M57 76C44 45 62 9 110 7C107 31 94 38 80 47C70 54 63 62 57 76Z`],[`#D39331`,`M42 32A15 15 0 1 1 12 32A15 15 0 1 1 42 32Z`]],px={warna:`#bfeaf8`,slab:`#4eb967`,rata:!0,tetes:!1,riak:.06,bangun(e){let t=e.kotak(`.tanah`);e.kotak(`.ajak`),e.k=t;let n=W.W,r=t.y1-20;e.yt=r,e.pusat=[0,r-160];let i=[];for(let e=0;e<=40;e++){let t=-60+(n+120)*e/40,a=(t-n/2)/(n*.5);i.push([t,r+Math.min(90,a*a*(W.mob?60:80))])}for(let t=1;t<i.length;t++)e.padat.push([`r`,i[t-1][0],i[t-1][1]+16,i[t][0],i[t][1]+16,16]);let a=new di([...i.map(e=>new I(e[0]-$b(),-e[1])),new I(n,-(e.y+e.h+80)),new I(-n,-(e.y+e.h+80))]),o=new V(bu(a,-226,26,8),mu(`#2f9d58`,{roughness:.8}));e.D.add(o);let s=new Kb,c=Math.min(t.h/122,n/150)*.92,l=new Et;l.position.set(0,-(r+6),-10),l.scale.set(c,c,c),e.D.add(l),e.u=c,e.dn=fx.map(([e,t],n)=>{let r=s.parse(`<svg><path d="${t}"/></svg>`).paths[0].toShapes()[0],i=new Yi(r,{depth:7,bevelEnabled:!0,bevelThickness:2.4,bevelSize:1.7,bevelOffset:-1.7,bevelSegments:4,curveSegments:22}),a=[57,64,57,27][n],o=[113,113,76,32][n];i.translate(-a,-o,-3.5);let c=new V(i,new _a({color:new Nt(e).multiplyScalar(.3),emissive:e,emissiveIntensity:.72,roughness:.7,side:2,envMapIntensity:.2,toneMapped:!1})),u=new Et;return c.scale.y=-1,u.add(c),u.position.set(a-60,113-o,0),l.add(u),u}),e.pc=e.pancur(e.masukX,e.y+4,W.s*3.6,430,0),e.buang(-300,r+8,n*0+6,e.y1+500),e.buang(n-6,r+8,n+300,e.y1+500),e.buang(-300,e.y+e.h,n+300,e.y+e.h+500),e.keluarX=!1},masuk(e){e.tm=0},tiap(e){e.tm+=W.dt,e.pc.buka=e.tm<3.2||W.t%9<1.1;let t=e.tm-.25;[.55,.3,0,.95].forEach((n,r)=>{let i=Ll(t-n,1.15,.42),a=e.dn[r];a.scale.setScalar(Math.max(.001,Ml(i,0,1.2))),a.rotation.z=(r===3?0:(1-Ml(i,0,1))*[-.9,.9,.5][r])+.018*Math.sin(W.t*1.4+r)*(r<3),r===3&&(a.position.y=81+(1-Ml(i,0,1.15))*-40)})}},mx={...id,...xy,...zy,...Lb,...Qb};
/* Keep the DOM as the source of layout measurements. Off-screen rooms
   must not require creating every preceding mesh just to locate a pipe. */
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const outletRatio = {
  kalender:[.5,.3], arisan:[.92,.6], investasi:[.9,.565], grafik:[.5,.26],
  kpr:[.5,.52], alat:[.5,.32], denah:[.5,.44], usaha:[.5,.56],
  nikah:[.5,.42], berdua:[.93,.9], tunas:[.84,.63], main:[.12,.09], widget:[.5,.72]
};
function inletFor(prev) {
  if (!prev) return null;
  if (prev.dibangun) return prev.keluarX;
  if (prev.el.id==='buka') {
    const buttons = Hl('.bocor button',prev.el);
    return (prev.kotak(buttons[2]).cx + prev.kotak(buttons[3]).cx)/2;
  }
  if (prev.el.id==='kenal' && !W.mob) return (prev.kotak('.kolam').x1+prev.kotak('.hp').x)/2;
  return W.W*(outletRatio[prev.el.id]?.[W.mob?0:1] ?? .5);
}
function releaseRoom(room) {
  const shared = new Set([...Object.values(pu),Eu]);
  const used = new Set();
  for (const group of [room.A,room.D]) {
    group.traverse(node=>{
      if (node.geometry) used.add(node.geometry);
      for (const material of [node.material].flat()) {
        if (!material || shared.has(material)) continue;
        if (material.map?.userData.roomOwned) used.add(material.map);
        used.add(material);
      }
    });
    group.removeFromParent();
  }
  for (const item of used) item.dispose();
  if (room.el.id==='kenal') room.T=null;
  room.A=room.D=room.lubang=null;
}
function renderRatio(limit,touch) {
  const pixels=W.W*W.ch;
  const cap=Math.sqrt((touch?2100000:3600000)/pixels);
  return Math.min(cap, Xl.capabilities.maxTextureSize/Math.max(W.W,W.ch),
    Math.max(Math.min(limit,.72),limit*W.mutu));
}
async function waterBytes() {
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),12000);
  try {
    const response=await fetch('air.wasm?v=2',{signal:controller.signal});
    if(!response.ok) throw Error('air.wasm '+response.status);
    return await response.arrayBuffer();
  } finally {clearTimeout(timer)}
}
function onLost(event) {
  event.preventDefault();
  W.henti=true;
  // Dispose old GL handles during loss, before Three.js installs the next context.
  W.reflow=true;
  try{
    for(const room of W.lantai)room.bongkar();
    for(const target of [tu,nu,ru,iu,au,W.environment])target?.dispose();
    tu=nu=ru=iu=au=null;
    for(const material of [...Object.values(pu),Eu])material.dispose();
  }finally{W.reflow=false}
  clearTimeout(W.lost);
  W.lost=setTimeout(()=>{if(W.henti)enterLite()},1800);
}
function onRestore() {
  clearTimeout(W.lost);
  if(document.documentElement.classList.contains('diam'))return;
  try{
    $l.environment=eu.environment=W.light();
    W.henti=false;
    W.refresh?.(true);
  } catch { enterLite() }
}
function enterLite() {
  W.henti=true;
  document.documentElement.classList.remove('memuat','hidup');
  document.documentElement.classList.add('diam');
  document.body.style.background='';
  if(Uu)Qu(false,false);
}
function bindAudio() {
  const sound=U('.suara'),video=U('video');
  const sync=()=>{
    if (!Gu) return;
    if (!Uu || document.hidden || !video.paused) Gu.pause();
    else Gu.play().catch(err=>{if(err.name!=='AbortError')Qu(false,false)});
  };
  sound.onclick=()=>{
    try {
      Qu(!Uu,true);
      if(Gu) Gu.onerror=()=>Qu(false,false);
      sync();
    } catch { Qu(false,false); sound.disabled=true }
  };
  W.musikDiam=sync;
  document.addEventListener('visibilitychange',sync);
  video.addEventListener('error',sync);
}
function classifyEntry(code,text) {
  const raw=text.toLowerCase();
  const words=raw.split(/[^a-z]+/);
  const match=wy.findIndex(set=>set.some(word=>words.includes(word)));
  if (match>=0) return match;
  if (/ojol|gojek|grab|angkot|taksi|kereta|transjakarta/.test(raw))return 1;
  if (/nonton|bioskop|konser/.test(raw))return 4;
  if (/paket data|wifi|kontrakan|bpjs/.test(raw))return 3;
  const category=code&&X_(code);
  const name=category?[category.code,category.group,category.label].join(' ').toLowerCase():'';
  const i=wy.findIndex(set=>set.some(word=>name.includes(word)));
  return i<0?2:i;
}
function setBucket(bucket) {
  const text=Bl(bucket.n);
  Sy(bucket.rb,text);
  bucket.rb.title=text;
  bucket.rb.style.fontSize='';
  if(bucket.rb.scrollWidth>bucket.rb.clientWidth+1){
    const amount=bucket.n;
    const scale=amount>=1e12?1e12:amount>=1e9?1e9:amount>=1e6?1e6:1e3;
    const unit={1000:'rb',1000000:'jt',1000000000:'M',1000000000000:'T'}[scale];

    bucket.rb.textContent='Rp'+(amount/scale).toLocaleString('id-ID',{maximumFractionDigits:1})+unit;
    bucket.rb.v=bucket.rb.textContent;
  }
  bucket.rb.setAttribute('aria-label',text);
}
function bindEntry(room,form,input) {
  const status=U('[data-kabar]',room.el);
  function stop() {
    room.kt=null;
    room.sentuh=W.t;
    input.placeholder='kopi 25rb';
  }
  function submit(example) {
    stop();
    room.manual=true;
    const success=room.catat(example);
    status.classList.add('pesan');
    if(success) {
      input.removeAttribute('aria-invalid');
      input.value='';
    } else {
      input.setAttribute('aria-invalid','true');
      Sy(status,'Tulis pengeluaran dan nominalnya, misalnya kopi 25rb.');
      input.focus({preventScroll:true});
    }
  }
  form.onsubmit=event=>{event.preventDefault();submit(input.value.trim())};
  input.onfocus=stop;
  input.oninput=()=>{stop();input.removeAttribute('aria-invalid');status.classList.remove('pesan')};
  input.onblur=()=>room.sentuh=W.t;
  U('.kam',room.el).onclick=()=>{
    const draft=input.value;
    submit('belanja mingguan 215.000');
    input.value=draft;
  };
}

/* A petal settles relative to the local waterline. Smooth the small
   particle displacements without snapping between wet/dry rotations. */
function createWedding() {
  return {
    warna:'#7e1c3c',slab:'#ffb1c8',pipa:'#ffc52e',tetes:false,
    bangun(room) {
      const pool=room.kotak('.telaga'),cards=Hl('.und',room.el);
      room.pusat=[room.kotak('.kartu').cx-Rb(),room.kotak('.kartu').cy];
      room.floor=room.y1-14;
      room.waterTop=room.floor-Math.min(86,pool.h*.6);
      room.dinding([[-30,room.floor],[W.W+30,room.floor]],{r:14,warna:'#ffb1c8'});
      room.buang(-300,room.y1+24,W.W+300,room.y1+400);
      room.ur??=[0,1,2];
      const apply=()=>room.ur.forEach((idx,pos)=>{
        cards[idx].dataset.p=pos;
        cards[idx].setAttribute('aria-pressed',pos===0);
      });
      apply();
      room.next=index=>{
        if(index==null || index===room.ur[0]) room.ur.push(room.ur.shift());
        else room.ur=[index,...room.ur.filter(id=>id!==index)];
        apply();
      };
      cards.forEach((card,index)=>card.onclick=()=>{room.auto=Infinity;room.next(index);Xu('kartu')});
      const shape=new ra(1,18,10).scale(1,.19,.66);
      const count=Ml(Math.floor(W.W/58),6,20);
      room.petals=Array.from({length:count},(_,i)=>{
        const mesh=new V(shape,mu(['#ffb7cf','#ff8fb4','#ffe3ec','#fff6f8'][i%4],{side:2}));
        room.D.add(mesh);
        const size=(W.mob?10:14)*(1+.26*Il(i+3));
        mesh.scale.setScalar(size);
        return {mesh,phase:Il(22+i)*6.28,size};
      });
      room.keluarX=W.W*(W.mob?.5:.42);
      room.lubang=[[room.keluarX,0]];
    },
    masuk(room) {
      const top=room.waterTop,bottom=room.floor-14;
      room.isi([[8,top],[W.W-8,top],[W.W-8,bottom],[8,bottom]],15);
      room.auto=room.auto===Infinity||reducedMotion.matches?Infinity:W.t+3.4;
      room.petals.forEach((p,i)=>{
        p.x=(i+.5+Math.sin(i*52)*.23)*W.W/room.petals.length;
        p.y=top-20-Il(i+18)*Math.min(room.h*.65,650);
        p.line=top;p.v=40;p.wet=0;
        p.mesh.position.set(p.x-Rb(),-p.y,6);
      });
    },
    tiap(room) {
      if(W.t>room.auto){room.auto=W.t+3.6;room.next()}
      const count=room.petals.length,spacing=W.W/count;
      for(const p of room.petals){p.high=room.floor;p.second=room.floor;p.n=0}
      // Track the second-highest particle in each lane to reject isolated spray.
      for(let i=0,n=G.jumlah();i<n;i++){
        const y=G.P[2*i+1],x=G.P[2*i];
        if(y<room.waterTop-112||y>room.floor-8||x<0||x>=W.W)continue;
        const p=room.petals[Math.floor(x/spacing)];
        if(p){p.n++; if(y<p.high){p.second=p.high;p.high=y}else if(y<p.second)p.second=y}
      }
      room.petals.forEach((p,i)=>{
        const dt=W.dt,t=W.t+p.phase;
        const target=p.n>=2?p.second-W.s*.62:room.floor-18;
        p.line=Rl(p.line,target,5,dt);
        const wave=Math.sin(t*1.45)*1.65;
        const level=p.line+wave;
        const contact=Ml(1-(level-p.y)/32);
        p.wet=Rl(p.wet,contact,7,dt);
        p.v=Math.min(88,p.v+dt*44);
        p.y+=Ml(level-p.y,-120*dt,p.v*dt);
        const hand=W.tetikus;
        const offset=hand.ada?Ml((p.x-hand.x)/60,-1,1)*Ml(1-Math.hypot(p.x-hand.x,p.y-hand.y)/96)*18:0;
        p.x=Rl(p.x,(i+.5+Math.sin(i*52)*.23)*spacing+Math.sin(t*.82)*Math.min(14,spacing*.22)+offset,4,dt);
        const tilt=1-p.wet;
        p.mesh.position.set(p.x-Rb(),-p.y,6);
        p.mesh.rotation.set(.62+Math.sin(t*1.9)*(.1+.45*tilt),Math.cos(t*1.15)*.4*tilt,Math.sin(t*1.55)*(.16+.61*tilt));
      });
    }
  };
}
async function hx() {
  const fonts=document.fonts?.load('800 80px "Plus Jakarta Sans"').catch(()=>{});
  await Promise.all([_u(U('#air')),Promise.race([fonts,new Promise(resolve=>setTimeout(resolve,2000))])]);
  vu();
  for(const el of Hl('.ruang')) if(mx[el.id]?.warna)new Tu(el,mx[el.id]);
  zu();gx();$u();
  const root=document.documentElement;
  let previous=performance.now(),lastY=-1,awakeUntil=0,frames=0,elapsed=0,stage=0;
  let anchor=null,dirty=false,pending=false,lastDpr=devicePixelRatio;
  const wake=()=>{awakeUntil=performance.now()+3500};
  const remember=()=>{
    const center=scrollY+W.H*.5;
    const room=W.lantai.find(item=>center>=item.y && center<item.y+item.h);
    if(room) anchor={room,progress:(center-room.y)/room.h,atTop:scrollY<2,atBottom:scrollY+innerHeight>=document.body.offsetHeight-2};
  };
  function refresh(force=false) {
    if(root.classList.contains('diam'))return;
    const width=root.clientWidth;
    const keyboard=document.activeElement===U('#tulis') && width===W.W;
    const wideChange=width!==W.W||lastDpr!==devicePixelRatio;
    const changed=wideChange||Math.abs(innerHeight-W.H)>120;
    const moved=W.lantai.some(room=>Math.abs(room.el.offsetTop-room.y)>1.5||Math.abs(room.el.offsetHeight-room.h)>1.5);
    pending=false;
    if(!force&&!moved&&(!changed||keyboard))return;
    W.reflow=true;
    try {
      W.tetikus.pegang=null;W.tetikus.tekan=false;W.tetikus.ada=false;
      W.gx=0;Ou=Au=ju=0;
      lastDpr=devicePixelRatio;
      vu();zu();
      if(anchor && (wideChange||moved) && !keyboard){
        const y=anchor.atTop?0:anchor.atBottom?document.body.offsetHeight:anchor.room.y+anchor.progress*anchor.room.h-innerHeight*.5;
        window.scrollTo(0,Math.max(0,y));
      }
      ku=scrollY;lastY=-1;wake();
    } finally {W.reflow=false}
  }
  W.refresh=refresh;
  const queue=()=>{
    if(W.henti)return;
    pending=true;
    clearTimeout(W.ub);
    W.ub=setTimeout(()=>{dirty=true},110);
  };
  window.addEventListener('resize',queue,{passive:true});
  if(window.ResizeObserver){
    const observer=new ResizeObserver(entries=>{if(entries.some(({target})=>Math.abs(target.offsetHeight-W.lantai.find(room=>room.el===target).h)>1.5))queue()});
    W.lantai.forEach(room=>observer.observe(room.el));
  }
  document.fonts?.addEventListener('loadingdone',queue);
  U('#tulis').addEventListener('blur',queue);
  for(const name of ['pointerdown','pointerup','keydown','input','focusin','pageshow','visibilitychange'])addEventListener(name,wake,{passive:true});
  const coarse=matchMedia('(pointer:coarse)');
  addEventListener('deviceorientation',event=>{
    if(!coarse.matches||reducedMotion.matches||event.gamma==null||document.hidden)return;
    const angle=screen.orientation?.angle??window.orientation??0;
    const tilt=Math.abs(angle)===90?(event.beta??0)*(angle===90?1:-1):event.gamma;
    if(!Number.isFinite(tilt))return;
    const target=Math.abs(tilt)>5?Ml(tilt/160,-.14,.14):0;
    W.gx+=(target-W.gx)*.09;
  });
  reducedMotion.addEventListener?.('change',()=>{W.gx=0;wake()});
  // Downsample only the rendering buffers. Never reset the physics during a frame.
  function adapt(dt){
    if(dt<=0||dt>.5||pending||stage===3)return;
    elapsed+=dt;frames++;
    if(frames<36)return;
    const average=elapsed/frames;
    frames=elapsed=0;
    if(average<.024)return;
    W.mutu=[1,.78,.61,.47][++stage];
    W.hemat=stage>1;
    const ratio=renderRatio(Math.min(devicePixelRatio||1,coarse.matches?1.75:2),coarse.matches);
    if(Math.abs(ratio-W.dpr)<.04 && stage!==2)return;
    W.dpr=ratio;
    Xl.setPixelRatio(ratio);
    tu.dispose();
    tu=gu(W.W*ratio,W.ch*ratio,{depthBuffer:true,samples:W.hemat?0:2,type:m});
  }
  // Prepare at most one adjacent room per idle interval.
  let warming=false;
  function warm(){
    if(warming||pending||!window.requestIdleCallback)return;
    const candidate=W.lantai.find(r=>!r.dibangun && r.y<W.ct+W.ch+W.H && r.y+r.h>W.ct-W.H);
    if(!candidate)return;
    warming=true;
    requestIdleCallback(deadline=>{
      warming=false;
      if(pending||W.henti||document.hidden||candidate.dibangun||deadline.timeRemaining()<5)return;
      try{candidate.bangun()}catch(err){console.error(err);enterLite()}
    });
  }
  function frame(now){
    const dt=(now-previous)/1000;
    previous=now;
    try{
      if(W.henti&&root.classList.contains('diam'))return;
      if(!W.henti&&!document.hidden){
        if(dirty){dirty=false;refresh()}
        if(scrollY!==lastY){lastY=scrollY;wake()}
        if(!pending&&W.W===root.clientWidth)remember()
        if(!reducedMotion.matches||now<awakeUntil||W.tetikus.tekan){
          Mu();Iu(Ml(dt,.004,.034));Lu();adapt(dt);warm();
        }
      }
    }catch(error){console.error(error);enterLite();return}
    requestAnimationFrame(frame);
  }
  window.M=W;window.air=G;
  window.maju=duration=>{Mu();for(let i=0;i<duration*60;i++)Iu(1/60);Lu()};
  wake();remember();frame(performance.now());
  if(!W.henti){root.classList.remove('memuat');root.classList.add('hidup')}
}

// Count debits in whole thousands. Particles still in the pipe are not debits.
function updateSalary(room){
  const budget=ad/1000;
  const count=room.lb.reduce((sum,item)=>sum+item.n,0);
  const scale=budget/Math.max(1,room.fase==='habis'?count:Math.max(room.nPenuh,count));
  let spent=0;
  const amounts=room.lb.map(item=>{
    const amount=Math.floor(item.n*scale);
    spent+=amount;
    return amount;
  });
  if(room.fase==='habis'&&count>0){
    const biggest=amounts.indexOf(Math.max(...amounts));
    amounts[biggest]+=budget-spent;
    spent=budget;
  }
  room.lb.forEach((item,index)=>Sy(item.b,Bl(amounts[index]*1000)));
  Sy(U('[data-sisa]',room.el),Bl(ad-spent*1000));
  const day=Math.floor(room.hari);
  Sy(U('[data-hari]',room.el),room.fase==='isi'?'Baru gajian':
    room.fase==='habis'?'Habis tanggal '+day+'. Coba tutup yang bocor.':
    room.fase==='sisa'?'Tanggal 30, masih ada sisa.':'Sisa gaji tanggal '+day);
}

function gx(){let e=W.tetikus,t=(t,n)=>{e.x=t,e.cy=n,e.y=n+scrollY},n=()=>{let t=null,n=1e9;for(let r of W.lantai)if(r.hidup){for(let i of r.badan)if(!i.mati&&i.seret){let r=Math.hypot(i.x-e.x,i.y-e.y)-i.r;r<16&&r<n&&(n=r,t=i)}}return t};addEventListener(`pointermove`,r=>{!r.isPrimary||r.pointerType===`touch`&&!e.tekan||(t(r.clientX,r.clientY),e.ada=!0,e.jari=r.pointerType===`touch`,e.tekan||(document.body.style.cursor=n()?`grab`:``))},{passive:!0}),addEventListener(`pointerdown`,r=>{if(!r.isPrimary)return;t(r.clientX,r.clientY),e.ada=!0,e.tekan=!0,e.jari=r.pointerType===`touch`,r.target.closest(`button,a,input,[data-seret]`)||(e.pegang=n(),e.pegang&&(document.body.style.cursor=`grabbing`))},{passive:!0});let r=t=>{if(t.isPrimary===false)return;e.tekan=!1,e.pegang=null,document.body.style.cursor=``,t.pointerType===`touch`&&(e.ada=!1)};addEventListener(`pointerup`,r),addEventListener(`pointercancel`,r),document.addEventListener("pointerleave",()=>{r({});e.ada=false}),addEventListener("blur",()=>{r({});e.ada=false}),W.tiap=()=>{let t=e.pegang;if(t&&!t.mati){let n=(e.x-t.x)*12,r=(e.y-t.y)*12,i=Math.min(1,900/(Math.hypot(n,r)||1));t.vx=n*i,t.vy=r*i}}}`WebAssembly`in window?hx().catch(e=>{console.error(e),document.documentElement.classList.add(`diam`)}):document.documentElement.classList.add(`diam`);