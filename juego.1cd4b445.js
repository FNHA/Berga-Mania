(()=>{var dv=Object.defineProperty;var Zp=(n,t)=>{for(var e in t)dv(n,e,{get:t[e],enumerable:!0})};var Nm=0,gd=1,Fm=2;var Sr=1,Pm=2,ba=3,Gi=0,hn=1,_e=2,Er=0,Fs=1,Jn=2,Ad=3,vd=4,Um=5;var Br=100,Om=101,Hm=102,zm=103,Gm=104,km=200,Qm=201,Vm=202,Jm=203,xd=204,Md=205,Wm=206,Km=207,Xm=208,qm=209,Ym=210,jm=211,Zm=212,$m=213,t0=214,ec=0,nc=1,ic=2,Es=3,sc=4,rc=5,ac=6,oc=7,yd=0,e0=1,n0=2,ii=0,bd=1,wd=2,Cd=3,_d=4,Sd=5,Ed=6,Bd=7;var Td=300,us=301,Ps=302,wo=303,Co=304,pa=1e3,Pi=1001,lc=1002,Oe=1003,Fc=1004;var Id=1005;var Je=1006,i0=1007;var hs=1008;var Un=1009,Rd=1010,Dd=1011,wa=1012,Pc=1013,yi=1014,Wn=1015,Ln=1016,Uc=1017,Oc=1018,Tr=1020,Ld=35902,_o=35899,Nd=1021,So=1022,Kn=1023,Oi=1026,ki=1027,Hc=1028,zc=1029,Us=1030,Gc=1031;var kc=1033,Eo=33776,Bo=33777,To=33778,Io=33779,Qc=35840,Vc=35841,Jc=35842,Wc=35843,Kc=36196,Xc=37492,qc=37496,Yc=37488,jc=37489,Ro=37490,Zc=37491,$c=37808,tu=37809,eu=37810,nu=37811,iu=37812,su=37813,ru=37814,au=37815,ou=37816,lu=37817,cu=37818,uu=37819,hu=37820,du=37821,fu=36492,pu=36494,mu=36495,gu=36283,Au=36284,Do=36285,vu=36286;var so=2300,cc=2301,$l=2302,ld=2303,cd=2400,ud=2401,hd=2402;var s0=3200;var Fd=0,r0=1,ds="",fn="srgb",ro="srgb-linear",ao="linear",ve="srgb";var tc=7680;var a0=519,o0=512,l0=513,c0=514,Pd=515,u0=516,h0=517,Ud=518,Od=519,Hd=35044,Ca=35048;var zd="300 es",ei=2e3,ma=2001;function fv(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var pv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pv.Float16Array=Float16Array);function mv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function d0(){let n=oo("canvas");return n.style.display="block",n}var $p={},ga=null;function lo(...n){let t="THREE."+n.shift();ga?ga("log",t,...n):console.log(t,...n)}function f0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function kt(...n){n=f0(n);let t="THREE."+n.shift();if(ga)ga("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=f0(n);let t="THREE."+n.shift();if(ga)ga("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ui(...n){let t=n.join(" ");t in $p||($p[t]=!0,kt(...n))}function p0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var m0={[ec]:ec,[ic]:ac,[sc]:sc,[Es]:rc,[nc]:nc,[ac]:ic,[oc]:oc,[rc]:Es},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uh=Math.PI/180,uc=180/Math.PI;function Ir(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function gv(n,t){return(n%t+t)%t}function Oh(n,t,e){return(1-e)*n+e*t}function xu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Mu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function g0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function A0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var qt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*v;p<0&&(h=-h,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let x=Math.acos(p),_=Math.sin(x);m=Math.sin(m*x)/_,o=Math.sin(o*x)/_,l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+v*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+v*o;let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*d+l*f-c*h,t[e+1]=l*g+u*h+c*d-o*f,t[e+2]=c*g+u*f+o*h-l*d,t[e+3]=u*g-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hh.copy(this).projectOnVector(t),this.sub(Hh)}reflect(t){return this.sub(Hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hh=new k,tm=new Ze,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],v=s[0],p=s[3],m=s[6],x=s[1],_=s[4],b=s[7],S=s[2],M=s[5],A=s[8];return r[0]=a*v+o*x+l*S,r[3]=a*p+o*_+l*M,r[6]=a*m+o*b+l*A,r[1]=c*v+u*x+d*S,r[4]=c*p+u*_+d*M,r[7]=c*m+u*b+d*A,r[2]=h*v+f*x+g*S,r[5]=h*p+f*_+g*M,r[8]=h*m+f*b+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=e*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zh.makeScale(t,e)),this}rotate(t){return Ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zh.makeRotation(-t)),this}translate(t,e){return Ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zh=new Xt,em=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nm=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Av(){let n={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=fa(s.r),s.g=fa(s.g),s.b=fa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ro]:{primaries:t,whitePoint:i,transfer:ao,toXYZ:em,fromXYZ:nm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:em,fromXYZ:nm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}var ue=Av();function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $r,hc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{$r===void 0&&($r=oo("canvas")),$r.width=t.width,$r.height=t.height;let s=$r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=$r}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rs(e[i]/255)*255):e[i]=rs(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vv=0,Aa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=Ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gh(s[a].image)):r.push(Gh(s[a]))}else r=Gh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var xv=0,kh=new k,In=class n extends Hi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=Je,a=hs,o=Kn,l=Un,c=n.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=Ir(),this.name="",this.source=new Aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Td;In.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(f+1)/2,S=(m+1)/2,M=(u+h)/4,A=(d+v)/4,y=(g+p)/4;return _>b&&_>S?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=A/i):b>S?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=y/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=A/r,s=y/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-v)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends Hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Aa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends dc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},co=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fc=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,d,h,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,d,h,f,g,v,p)}set(t,e,i,s,r,a,o,l,c,u,d,h,f,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ta.setFromMatrixColumn(t,0).length(),r=1/ta.setFromMatrixColumn(t,1).length(),a=1/ta.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,g=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,g=c*u,v=c*d;e[0]=h+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,g=c*u,v=c*d;e[0]=h-v*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,g=o*u,v=o*d;e[0]=l*u,e[4]=g*c-f,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=v-h*d,e[8]=g*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+g,e[10]=h-v*d}else if(t.order==="XZY"){let h=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=a*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mv,t,yv)}lookAt(t,e,i){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ws.crossVectors(i,Gn),ws.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ws.crossVectors(i,Gn)),ws.normalize(),wl.crossVectors(Gn,ws),s[0]=ws.x,s[4]=wl.x,s[8]=Gn.x,s[1]=ws.y,s[5]=wl.y,s[9]=Gn.y,s[2]=ws.z,s[6]=wl.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],x=i[3],_=i[7],b=i[11],S=i[15],M=s[0],A=s[4],y=s[8],I=s[12],B=s[1],F=s[5],O=s[9],E=s[13],R=s[2],D=s[6],P=s[10],U=s[14],z=s[3],L=s[7],J=s[11],nt=s[15];return r[0]=a*M+o*B+l*R+c*z,r[4]=a*A+o*F+l*D+c*L,r[8]=a*y+o*O+l*P+c*J,r[12]=a*I+o*E+l*U+c*nt,r[1]=u*M+d*B+h*R+f*z,r[5]=u*A+d*F+h*D+f*L,r[9]=u*y+d*O+h*P+f*J,r[13]=u*I+d*E+h*U+f*nt,r[2]=g*M+v*B+p*R+m*z,r[6]=g*A+v*F+p*D+m*L,r[10]=g*y+v*O+p*P+m*J,r[14]=g*I+v*E+p*U+m*nt,r[3]=x*M+_*B+b*R+S*z,r[7]=x*A+_*F+b*D+S*L,r[11]=x*y+_*O+b*P+S*J,r[15]=x*I+_*E+b*U+S*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15],x=l*f-c*h,_=o*f-c*d,b=o*h-l*d,S=a*f-c*u,M=a*h-l*u,A=a*d-o*u;return e*(v*x-p*_+m*b)-i*(g*x-p*S+m*M)+s*(g*_-v*S+m*A)-r*(g*b-v*M+p*A)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=e*o-i*a,_=e*l-s*a,b=e*c-r*a,S=i*l-s*o,M=i*c-r*o,A=s*c-r*l,y=u*v-d*g,I=u*p-h*g,B=u*m-f*g,F=d*p-h*v,O=d*m-f*v,E=h*m-f*p,R=x*E-_*O+b*F+S*B-M*I+A*y;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/R;return t[0]=(o*E-l*O+c*F)*D,t[1]=(s*O-i*E-r*F)*D,t[2]=(v*A-p*M+m*S)*D,t[3]=(h*M-d*A-f*S)*D,t[4]=(l*B-a*E-c*I)*D,t[5]=(e*E-s*B+r*I)*D,t[6]=(p*b-g*A-m*_)*D,t[7]=(u*A-h*b+f*_)*D,t[8]=(a*O-o*B+c*y)*D,t[9]=(i*B-e*O-r*y)*D,t[10]=(g*M-v*b+m*x)*D,t[11]=(d*b-u*M-f*x)*D,t[12]=(o*I-a*F-l*y)*D,t[13]=(e*F-i*I+s*y)*D,t[14]=(v*_-g*S-p*x)*D,t[15]=(u*S-d*_+h*x)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,v=a*u,p=a*d,m=o*d,x=l*c,_=l*u,b=l*d,S=i.x,M=i.y,A=i.z;return s[0]=(1-(v+m))*S,s[1]=(f+b)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(f-b)*M,s[5]=(1-(h+m))*M,s[6]=(p+x)*M,s[7]=0,s[8]=(g+_)*A,s[9]=(p-x)*A,s[10]=(1-(h+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ta.set(s[0],s[1],s[2]).length(),o=ta.set(s[4],s[5],s[6]).length(),l=ta.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,u=1/o,d=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,e.setFromRotationMatrix(fi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ei,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===ei)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ma)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ei,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),f=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===ei)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ma)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ta=new k,fi=new $t,Mv=new k(0,0,0),yv=new k(1,1,1),ws=new k,wl=new k,Gn=new k,im=new $t,sm=new Ze,Qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return im.makeRotationFromQuaternion(t),this.setFromRotationMatrix(im,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sm.setFromEuler(this),this.setFromQuaternion(sm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bv=0,rm=new k,ea=new Ze,ts=new $t,Cl=new k,ja=new k,wv=new k,Cv=new Ze,am=new k(1,0,0),om=new k(0,1,0),lm=new k(0,0,1),cm={type:"added"},_v={type:"removed"},na={type:"childadded",child:null},Qh={type:"childremoved",child:null},Vh=!0,Jh=!0,Rn=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Qn,i=new Ze,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Xt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Vh,this.matrixWorldAutoUpdate=Jh,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ea.setFromAxisAngle(t,e),this.quaternion.multiply(ea),this}rotateOnWorldAxis(t,e){return ea.setFromAxisAngle(t,e),this.quaternion.premultiply(ea),this}rotateX(t){return this.rotateOnAxis(am,t)}rotateY(t){return this.rotateOnAxis(om,t)}rotateZ(t){return this.rotateOnAxis(lm,t)}translateOnAxis(t,e){return rm.copy(t).applyQuaternion(this.quaternion),this.position.add(rm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(am,t)}translateY(t){return this.translateOnAxis(om,t)}translateZ(t){return this.translateOnAxis(lm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Cl.copy(t):Cl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(ja,Cl,this.up):ts.lookAt(Cl,ja,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),ea.setFromRotationMatrix(ts),this.quaternion.premultiply(ea.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cm),na.child=t,this.dispatchEvent(na),na.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_v),Qh.child=t,this.dispatchEvent(Qh),Qh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cm),na.child=t,this.dispatchEvent(na),na.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,t,wv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,Cv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jh=t}};Rn.DEFAULT_UP=new k(0,1,0);var rn=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sv={type:"move"},va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},v0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},xr={h:0,s:0,l:0};function Wh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=gv(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Wh(a,r,t+1/3),this.g=Wh(a,r,t),this.b=Wh(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let i=v0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=fa(t.r),this.g=fa(t.g),this.b=fa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return ue.workingToColorSpace(bn.copy(this),t),Math.round(he(bn.r*255,0,255))*65536+Math.round(he(bn.g*255,0,255))*256+Math.round(he(bn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(bn.copy(this),e);let i=bn.r,s=bn.g,r=bn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=fn){ue.workingToColorSpace(bn.copy(this),t);let e=bn.r,i=bn.g,s=bn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(xr),pi.s===0&&(pi.h=xr.h),xr.s===0&&(xr.h=pi.h);let i=Oh(pi.h,xr.h,e),s=Oh(pi.s,xr.s,e),r=Oh(pi.l,xr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Bt;Bt.NAMES=v0;var ni=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new k,es=new k,Kh=new k,ns=new k,ia=new k,sa=new k,um=new k,Xh=new k,qh=new k,Yh=new k,jh=new ye,Zh=new ye,$h=new ye,ho=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){mi.subVectors(s,e),es.subVectors(i,e),Kh.subVectors(t,e);let a=mi.dot(mi),o=mi.dot(es),l=mi.dot(Kh),c=es.dot(es),u=es.dot(Kh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return jh.setScalar(0),Zh.setScalar(0),$h.setScalar(0),jh.fromBufferAttribute(t,e),Zh.fromBufferAttribute(t,i),$h.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jh,r.x),a.addScaledVector(Zh,r.y),a.addScaledVector($h,r.z),a}static isFrontFacing(t,e,i,s){return mi.subVectors(i,e),es.subVectors(t,e),mi.cross(es).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),mi.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ia.subVectors(s,i),sa.subVectors(r,i),Xh.subVectors(t,i);let l=ia.dot(Xh),c=sa.dot(Xh);if(l<=0&&c<=0)return e.copy(i);qh.subVectors(t,s);let u=ia.dot(qh),d=sa.dot(qh);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(ia,a);Yh.subVectors(t,r);let f=ia.dot(Yh),g=sa.dot(Yh);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(sa,o);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return um.subVectors(r,s),o=(d-u)/(d-u+(f-g)),e.copy(s).addScaledVector(um,o);let m=1/(p+v+h);return a=v*m,o=h*m,e.copy(i).addScaledVector(ia,a).addScaledVector(sa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_l.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_l.copy(i.boundingBox)),_l.applyMatrix4(t.matrixWorld),this.union(_l)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Za),Sl.subVectors(this.max,Za),ra.subVectors(t.a,Za),aa.subVectors(t.b,Za),oa.subVectors(t.c,Za),!td(Ev,ra,aa,oa,Sl)))return!1;Cs.subVectors(aa,ra),_s.subVectors(oa,aa),Mr.subVectors(ra,oa);let e=[0,-Cs.z,Cs.y,0,-_s.z,_s.y,0,-Mr.z,Mr.y,Cs.z,0,-Cs.x,_s.z,0,-_s.x,Mr.z,0,-Mr.x,-Cs.y,Cs.x,0,-_s.y,_s.x,0,-Mr.y,Mr.x,0];return td(e,ra,aa,oa,Sl)?(El.crossVectors(Cs,_s),e=[El.x,El.y,El.z],td(e,ra,aa,oa,Sl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new k,new k,new k,new k,new k,new k,new k,new k],gi=new k,_l=new zi,ra=new k,aa=new k,oa=new k,Cs=new k,_s=new k,Mr=new k,Za=new k,Sl=new k,El=new k,yr=new k,Ev=[1,0,0,0,1,0,0,0,1];function td(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){yr.fromArray(n,r);let o=s.x*Math.abs(yr.x)+s.y*Math.abs(yr.y)+s.z*Math.abs(yr.z),l=t.dot(yr),c=e.dot(yr),u=i.dot(yr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var je=new k,Bl=new qt,Bv=0,pe=class extends Hi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hd,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?Mu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Bl.fromBufferAttribute(this,e),Bl.applyMatrix3(t),this.setXY(e,Bl.x,Bl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):g0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):A0(t,this.array)}};var fo=class extends pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var po=class extends pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ve=class extends pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tv=new zi,$a=new k,ed=new k,Pn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$a.subVectors(t,this.center);let e=$a.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($a,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ed.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($a.copy(t.center).add(ed)),this.expandByPoint($a.copy(t.center).sub(ed))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Iv=0,ti=new $t,nd=new Rn,la=new k,kn=new zi,to=new zi,Ni=new k,Tl=new k,Il=new k,be=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fv(t)?po:fo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,i){return ti.makeTranslation(t,e,i),this.applyMatrix4(ti),this}scale(t,e,i){return ti.makeScale(t,e,i),this.applyMatrix4(ti),this}lookAt(t){return nd.lookAt(t),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(la).negate(),this.translate(la.x,la.y,la.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Tl.addVectors(this.boundingBox.min,kn.min),Il.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Tl),this.boundingBox.expandByPoint(Il)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];to.setFromBufferAttribute(o),this.morphTargetsRelative?(Tl.addVectors(kn.min,to.min),Il.addVectors(kn.max,to.max),kn.expandByPoint(Tl),kn.expandByPoint(Il)):(kn.expandByPoint(to.min),kn.expandByPoint(to.max))}kn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ni.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ni));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ni.fromBufferAttribute(o,c),l&&(la.fromBufferAttribute(t,c),Ni.add(la)),s=Math.max(s,i.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new k,l[I]=new k;let u=new k,d=new k,h=new k,f=new qt,g=new qt,v=new qt,p=new k,m=new k;function x(I,B,F){c[I]=c[B]=c[F]=1,u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,B),h.fromBufferAttribute(i,F),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,B),v.fromBufferAttribute(r,F),d.sub(u),h.sub(u),g.sub(f),v.sub(f);let O=1/(g.x*v.y-v.x*g.y);isFinite(O)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(O),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(O),o[I].add(p),o[B].add(p),o[F].add(p),l[I].add(m),l[B].add(m),l[F].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,B=_.length;I<B;++I){let F=_[I],O=F.start,E=F.count;for(let R=O,D=Math.min(t.count,O+E);R<D;R+=3)x(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let b=new k,S=new k,M=new k,A=new k;function y(I){M.fromBufferAttribute(s,I),A.copy(M);let B=o[I];b.copy(B),b.sub(M.multiplyScalar(M.dot(B))).normalize(),b.lengthSq()===0&&(Math.abs(A.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(A,b).normalize()),S.crossVectors(A,B);let O=S.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,O)}for(let I=0,B=i.count;I<B;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,d=new k;if(t)for(let h=0,f=t.count;h<f;h+=3){let g=t.getX(h+0),v=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ni.fromBufferAttribute(t,e),Ni.normalize(),t.setXYZ(e,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let m=0;m<u;m++)h[g++]=c[f++]}return new pe(h,u,d)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hd,this.updateRanges=[],this.version=0,this.uuid=Ir()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function hm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ir()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Tn=new k,Bs=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Mu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){lo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){lo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):g0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):A0(t,this.data.array)}},id=new k,Rv=new k,Dv=new Xt,Ai=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=id.subVectors(i,e).cross(Rv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(id),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dv.getNormalMatrix(t),s=this.coplanarPoint(id).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lv=0,as=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=Fs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xd,this.blendDst=Md,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=a0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tc,this.stencilZFail=tc,this.stencilZPass=tc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ai().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ss=new k,sd=new k,Rl=new k,Dl=new k,Ma=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sd.copy(t).add(e).multiplyScalar(.5),Rl.copy(e).sub(t).normalize(),Dl.copy(this.origin).sub(sd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Rl),o=Dl.dot(this.direction),l=-Dl.dot(Rl),c=Dl.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(sd).addScaledVector(Rl,h),f}intersectSphere(t,e){if(t.radius<0)return null;ss.subVectors(t.center,this.origin);let i=ss.dot(this.direction),s=ss.dot(ss)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,g=e.x-a.x,v=e.y-a.y,p=e.z-a.z,m=i.x-a.x,x=i.y-a.y,_=i.z-a.z,b=Math.abs(l),S=Math.abs(c),M=Math.abs(u),A,y,I,B,F,O,E,R,D,P,U,z;if(b>=S&&b>=M?(I=l,O=d,D=g,z=m,l>=0?(A=c,y=u,B=h,F=f,E=v,R=p,P=x,U=_):(A=u,y=c,B=f,F=h,E=p,R=v,P=_,U=x)):S>=M?(I=c,O=h,D=v,z=x,c>=0?(A=u,y=l,B=f,F=d,E=p,R=g,P=_,U=m):(A=l,y=u,B=d,F=f,E=g,R=p,P=m,U=_)):(I=u,O=f,D=p,z=_,u>=0?(A=l,y=c,B=d,F=h,E=g,R=v,P=m,U=x):(A=c,y=l,B=h,F=d,E=v,R=g,P=x,U=m)),I===0)return null;let L=A/I,J=y/I,nt=1/I,rt=B-L*O,Mt=F-J*O,G=E-L*D,V=R-J*D,j=P-L*z,lt=U-J*z,Z=j*V-lt*G,at=rt*lt-Mt*j,yt=G*Mt-V*rt;if(s){if(Z<0||at<0||yt<0)return null}else if((Z<0||at<0||yt<0)&&(Z>0||at>0||yt>0))return null;let ot=Z+at+yt;if(ot===0)return null;let Ot=nt*(Z*O+at*D+yt*z);return(ot>0?Ot<0:Ot>0)?null:this.at(Ot/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dm=new $t,br=new Ma,Ll=new Pn,fm=new k,Nl=new k,Fl=new k,Pl=new k,pm=new k,mm=new k,gm=new k,Ul=new qt,Ol=new qt,Hl=new qt,rd=new ye,zl=new ye,Am=new k,Gl=new k,ee=class extends Rn{constructor(t=new be,e=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){zl.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(rd.fromBufferAttribute(a[c],e),o?zl.addScaledVector(rd,d):zl.addScaledVector(rd.sub(i),d))}i.add(zl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(r),br.copy(t.ray).recast(t.near),!(Ll.containsPoint(br.origin)===!1&&(br.intersectSphere(Ll,fm)===null||br.origin.distanceToSquared(fm)>(t.far-t.near)**2))&&(dm.copy(r).invert(),br.copy(t.ray).applyMatrix4(dm),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,br)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=x,S=_;b<S;b+=3){let M=o.getX(b),A=o.getX(b+1),y=o.getX(b+2);s=kl(this,m,t,i,c,u,d,M,A,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let x=o.getX(p),_=o.getX(p+1),b=o.getX(p+2);s=kl(this,a,t,i,c,u,d,x,_,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=x,S=_;b<S;b+=3){let M=b,A=b+1,y=b+2;s=kl(this,m,t,i,c,u,d,M,A,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let x=p,_=p+1,b=p+2;s=kl(this,a,t,i,c,u,d,x,_,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Nv(n,t,e,i,s,r,a,o){let l;if(t.side===hn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;Gl.copy(o),Gl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Gl);return c<e.near||c>e.far?null:{distance:c,point:Gl.clone(),object:n}}function kl(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Nl),n.getVertexAttribute("position",l,Fl),n.getVertexAttribute("position",c,Pl);let u=Nv(n,t,e,i,Nl,Fl,Pl,Am);if(u){let d=new k;ho.getBarycoord(Am,Nl,Fl,Pl,d),s&&(n.getVertexAttribute("uv",o,Ul),n.getVertexAttribute("uv",l,Ol),n.getVertexAttribute("uv",c,Hl),u.uv=new qt().addScaledVector(Ul,d.x).addScaledVector(Ol,d.y).addScaledVector(Hl,d.z)),r&&(n.getVertexAttribute("uv1",o,Ul),n.getVertexAttribute("uv1",l,Ol),n.getVertexAttribute("uv1",c,Hl),u.uv1=new qt().addScaledVector(Ul,d.x).addScaledVector(Ol,d.y).addScaledVector(Hl,d.z)),a&&(n.getVertexAttribute("normal",o,pm),n.getVertexAttribute("normal",l,mm),n.getVertexAttribute("normal",c,gm),u.normal=new k().addScaledVector(pm,d.x).addScaledVector(mm,d.y).addScaledVector(gm,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};ho.getNormal(Nl,Fl,Pl,h.normal),u.face=h,u.barycoord=d}return u}var mo=class extends In{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Oe,u=Oe,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=class extends pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ca=new $t,vm=new $t,Ql=[],xm=new zi,Fv=new $t,eo=new ee,no=new Pn,Ts=class extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ca),xm.copy(t.boundingBox).applyMatrix4(ca),this.boundingBox.union(xm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ca),no.copy(t.boundingSphere).applyMatrix4(ca),this.boundingSphere.union(no)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(i),t.ray.intersectsSphere(no)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ca),vm.multiplyMatrices(i,ca),eo.matrixWorld=vm,eo.raycast(t,Ql);for(let a=0,o=Ql.length;a<o;a++){let l=Ql[a];l.instanceId=r,l.object=this,e.push(l)}Ql.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new mo(new Float32Array(s*this.count),s,this.count,Hc,Wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wr=new Pn,Pv=new qt(.5,.5),Vl=new k,Is=class{constructor(t=new Ai,e=new Ai,i=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ei,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],x=r[12],_=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-a,f-u,m-g,S-x).normalize(),s[1].setComponents(c+a,f+u,m+g,S+x).normalize(),s[2].setComponents(c+o,f+d,m+v,S+_).normalize(),s[3].setComponents(c-o,f-d,m-v,S-_).normalize(),i)s[4].setComponents(l,h,p,b).normalize(),s[5].setComponents(c-l,f-h,m-p,S-b).normalize();else if(s[4].setComponents(c-l,f-h,m-p,S-b).normalize(),e===ei)s[5].setComponents(c+l,f+h,m+p,S+b).normalize();else if(e===ma)s[5].setComponents(l,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(t){wr.center.set(0,0,0);let e=Pv.distanceTo(t.center);return wr.radius=.7071067811865476+e,wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Vl.x=s.normal.x>0?t.max.x:t.min.x,Vl.y=s.normal.y>0?t.max.y:t.min.y,Vl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mm=new $t,pc=class n{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Mm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Is),i[s].setFromProjectionMatrix(Mm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ya=class extends as{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},mc=new k,gc=new k,ym=new $t,io=new Ma,Jl=new Pn,ad=new k,bm=new k,Ac=class extends Rn{constructor(t=new be,e=new ya){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)mc.fromBufferAttribute(e,s-1),gc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=mc.distanceTo(gc);t.setAttribute("lineDistance",new Ve(i,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(s),Jl.radius+=r,t.ray.intersectsSphere(Jl)===!1)return;ym.copy(s).invert(),io.copy(t.ray).applyMatrix4(ym);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=f,p=g-1;v<p;v+=c){let m=u.getX(v),x=u.getX(v+1),_=Wl(this,t,io,l,m,x,v);_&&e.push(_)}if(this.isLineLoop){let v=u.getX(g-1),p=u.getX(f),m=Wl(this,t,io,l,v,p,g-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,p=g-1;v<p;v+=c){let m=Wl(this,t,io,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=Wl(this,t,io,l,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(mc.fromBufferAttribute(o,s),gc.fromBufferAttribute(o,r),e.distanceSqToSegment(mc,gc,ad,bm)>i)return;ad.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ad);if(!(c<t.near||c>t.far))return{distance:c,point:bm.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var wm=new k,Cm=new k,go=class extends Ac{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)wm.fromBufferAttribute(e,s),Cm.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+wm.distanceTo(Cm);t.setAttribute("lineDistance",new Ve(i,1))}else kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vc=class extends as{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_m=new $t,dd=new Ma,Kl=new Pn,Xl=new k,Ao=class extends Rn{constructor(t=new be,e=new vc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,t.ray.intersectsSphere(Kl)===!1)return;_m.copy(s).invert(),dd.copy(t.ray).applyMatrix4(_m);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,v=f;g<v;g++){let p=c.getX(g);Xl.fromBufferAttribute(d,p),Sm(Xl,p,l,s,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,v=f;g<v;g++)Xl.fromBufferAttribute(d,g),Sm(Xl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sm(n,t,e,i,s,r,a){let o=dd.distanceSqToPoint(n);if(o<e){let l=new k;dd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var vo=class extends In{constructor(t=[],e=us,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cr=class extends In{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends In{constructor(t,e,i=yi,s,r,a,o=Oe,l=Oe,c,u=Oi,d=1){if(u!==Oi&&u!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Aa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xo=class extends ls{constructor(t,e=yi,i=us,s,r,a=Oe,o=Oe,l,c=Oi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mo=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xi=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(d,2));function g(v,p,m,x,_,b,S,M,A,y,I){let B=b/A,F=S/y,O=b/2,E=S/2,R=M/2,D=A+1,P=y+1,U=0,z=0,L=new k;for(let J=0;J<P;J++){let nt=J*F-E;for(let rt=0;rt<D;rt++){let Mt=rt*B-O;L[v]=Mt*x,L[p]=nt*_,L[m]=R,c.push(L.x,L.y,L.z),L[v]=0,L[p]=0,L[m]=M>0?1:-1,u.push(L.x,L.y,L.z),d.push(rt/A),d.push(1-J/y),U+=1}}for(let J=0;J<y;J++)for(let nt=0;nt<A;nt++){let rt=h+nt+D*J,Mt=h+nt+D*(J+1),G=h+(nt+1)+D*(J+1),V=h+(nt+1)+D*J;l.push(rt,Mt,V),l.push(Mt,G,V),z+=6}o.addGroup(f,z,I),f+=z,h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mi=class n extends be{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,v=[],p=i/2,m=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(f,2));function x(){let b=new k,S=new k,M=0,A=(e-t)/i;for(let y=0;y<=r;y++){let I=[],B=y/r,F=B*(e-t)+t;for(let O=0;O<=s;O++){let E=O/s,R=E*l+o,D=Math.sin(R),P=Math.cos(R);S.x=F*D,S.y=-B*i+p,S.z=F*P,d.push(S.x,S.y,S.z),b.set(D,A,P).normalize(),h.push(b.x,b.y,b.z),f.push(E,1-B),I.push(g++)}v.push(I)}for(let y=0;y<s;y++)for(let I=0;I<r;I++){let B=v[I][y],F=v[I+1][y],O=v[I+1][y+1],E=v[I][y+1];(t>0||I!==0)&&(u.push(B,F,E),M+=3),(e>0||I!==r-1)&&(u.push(F,O,E),M+=3)}c.addGroup(m,M,0),m+=M}function _(b){let S=g,M=new qt,A=new k,y=0,I=b===!0?t:e,B=b===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,p*B,0),h.push(0,B,0),f.push(.5,.5),g++;let F=g;for(let O=0;O<=s;O++){let R=O/s*l+o,D=Math.cos(R),P=Math.sin(R);A.x=I*P,A.y=p*B,A.z=I*D,d.push(A.x,A.y,A.z),h.push(0,B,0),M.x=D*.5+.5,M.y=P*.5*B+.5,f.push(M.x,M.y),g++}for(let O=0;O<s;O++){let E=S+O,R=F+O;b===!0?u.push(R,R+1,E):u.push(R+1,R,E),y+=3}c.addGroup(m,y,b===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Dn=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){let x=m*h-a;for(let _=0;_<c;_++){let b=_*d-r;g.push(b,-x,0),v.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let _=x+c*m,b=x+c*(m+1),S=x+1+c*(m+1),M=x+1+c*m;f.push(_,b,M),f.push(b,S,M)}this.setIndex(f),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Rr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Em(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Em(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function wn(n){let t={};for(let e=0;e<n.length;e++){let i=Rr(n[e]);for(let s in i)t[s]=i[s]}return t}function Em(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Uv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var x0={clone:Rr,merge:wn},Ov=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ov,this.fragmentShader=Hv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=Uv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xc=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Mc=class extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yc=class extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ua(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ql(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Rs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bc=class extends Rs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cd,endingEnd:cd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ud:r=t,o=2*e-i;break;case hd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ud:a=t,l=2*i-e;break;case hd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),v=g*g,p=v*g,m=-h*p+2*h*v-h*g,x=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,_=(-1-f)*p+(1.5+f)*v+.5*g,b=f*p-f*v;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+x*a[c+S]+_*a[l+S]+b*a[d+S];return r}},wc=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Cc=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_c=class extends Rs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-e)/(s-e),v=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*g;return r}let h=o*2,f=t-1;for(let g=0;g!==o;++g){let v=a[c+g],p=a[l+g],m=f*h+g*2,x=d[m],_=d[m+1],b=t*h+g*2,S=u[b],M=u[b+1],A=Gv(i,e,x,S,s);r[g]=M0(A,v,_,M,p)}return r}};function M0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function zv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Gv(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=M0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=zv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ua(e,this.TimeBufferType),this.values=ua(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ua(t.times,Array),values:ua(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ql(t.settings)&&(i.settings={inTangents:ua(t.settings.inTangents,Array),outTangents:ua(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _c(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case so:e=this.InterpolantFactoryMethodDiscrete;break;case cc:e=this.InterpolantFactoryMethodLinear;break;case $l:e=this.InterpolantFactoryMethodSmooth;break;case ld:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return cc;case this.InterpolantFactoryMethodSmooth:return $l;case this.InterpolantFactoryMethodBezier:return ld}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ql(this.settings)&&(Bm(this.settings.inTangents,t),Bm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ql(this.settings)&&(Tm(this.settings.inTangents,t),Tm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&mv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$l,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let v=e[d+g];if(v!==e[h+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ql(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Tm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=cc;var Ds=class extends Vn{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=so;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}};Sc.prototype.ValueTypeName="color";var Ec=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}};Ec.prototype.ValueTypeName="number";var Bc=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},yo=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends Vn{constructor(t,e,i){super(t,e,i)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=so;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}};Tc.prototype.ValueTypeName="vector";var Ic=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},y0=new Ic,Rc=class{constructor(t){this.manager=t!==void 0?t:y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dc=class extends Rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var od=new $t,Im=new k,Rm=new k,Lc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Im.setFromMatrixPosition(t.matrixWorld),e.position.copy(Im),Rm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){od.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(od,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ma||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(od)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yl=new k,jl=new Ze,Fi=new k,cs=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yl,jl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,jl,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Yl,jl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,jl,Fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new k,Dm=new qt,Lm=new qt,pn=class extends cs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uc*2*Math.atan(Math.tan(Uh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,Dm,Lm),e.subVectors(Lm,Dm)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _r=class extends cs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fd=class extends Lc{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bo=class extends Dc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new fd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ha=-90,da=1,Ns=class extends Rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(ha,da,t,e);s.layers=this.layers,this.add(s);let r=new pn(ha,da,t,e);r.layers=this.layers,this.add(r);let a=new pn(ha,da,t,e);a.layers=this.layers,this.add(a);let o=new pn(ha,da,t,e);o.layers=this.layers,this.add(o);let l=new pn(ha,da,t,e);l.layers=this.layers,this.add(l);let c=new pn(ha,da,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Nc=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kd="\\[\\]\\.:\\/",kv=new RegExp("["+kd+"]","g"),Qd="[^"+kd+"]",Qv="[^"+kd.replace("\\.","")+"]",Vv=/((?:WC+[\/:])*)/.source.replace("WC",Qd),Jv=/(WCOD+)?/.source.replace("WCOD",Qv),Wv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qd),Kv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qd),Xv=new RegExp("^"+Vv+Jv+Wv+Kv+"$"),qv=["material","materials","bones","map"],Zl=["__proto__","constructor","prototype"],pd=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kv,"")}static parseTrackName(t){let e=Xv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);qv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zl.includes(i)||Zl.includes(e.objectIndex)||Zl.includes(s)||Zl.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=pd;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);var md=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Vd(n,t,e,i){let s=Yv(i);switch(e){case Nd:return n*t;case Hc:return n*t/s.components*s.byteLength;case zc:return n*t/s.components*s.byteLength;case Us:return n*t*2/s.components*s.byteLength;case Gc:return n*t*2/s.components*s.byteLength;case So:return n*t*3/s.components*s.byteLength;case Kn:return n*t*4/s.components*s.byteLength;case kc:return n*t*4/s.components*s.byteLength;case Eo:case Bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case To:case Io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Wc:return Math.max(n,16)*Math.max(t,8)/4;case Qc:case Jc:return Math.max(n,8)*Math.max(t,8)/2;case Kc:case Xc:case Yc:case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qc:case Ro:case Zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case eu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case nu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case iu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case su:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ru:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case au:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ou:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case du:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fu:case pu:case mu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gu:case Au:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Do:case vu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yv(n){switch(n){case Un:case Rd:return{byteLength:1,components:1};case wa:case Dd:case Ln:return{byteLength:2,components:1};case Uc:case Oc:return{byteLength:2,components:4};case yi:case Pc:case Wn:return{byteLength:4,components:1};case Ld:case _o:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Q0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function tx(n){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let g=1;g<h.length;g++){let v=h[f],p=h[g];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,h[f]=p)}h.length=f+1;for(let g=0,v=h.length;g<v;g++){let p=h[g];n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ox=`#ifdef USE_AOMAP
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
#endif`,lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cx=`#define PI 3.141592653589793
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
} // validated`,_x=`vec3 transformedNormal = objectNormal;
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
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gx=`#ifdef USE_GRADIENTMAP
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
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wx=`#ifdef USE_ANISOTROPY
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
#endif`,Kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jx=`PhysicalMaterial material;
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
#endif`,Zx=`uniform sampler2D dfgLUT;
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
}`,$x=`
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
#endif`,t1=`#if defined( RE_IndirectDiffuse )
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
#endif`,e1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,i1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u1=`#if defined( USE_POINTS_UV )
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
#endif`,h1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p1=`#if defined( USE_MORPHCOLORS )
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
#endif`,m1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,w1=`#ifdef USE_NORMALMAP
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
#endif`,C1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H1=`float getShadowMask() {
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
}`,z1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,V1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eM=`uniform sampler2D t2D;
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
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iM=`uniform float backgroundBlurriness;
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
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`#include <common>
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
}`,oM=`#if DEPTH_PACKING == 3200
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
}`,lM=`#define DISTANCE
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
}`,cM=`#define DISTANCE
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
}`,uM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dM=`uniform float scale;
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
}`,fM=`uniform vec3 diffuse;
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
}`,pM=`#include <common>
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
}`,mM=`uniform vec3 diffuse;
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
}`,gM=`#define LAMBERT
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
}`,AM=`#define LAMBERT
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
}`,vM=`#define MATCAP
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
}`,xM=`#define MATCAP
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
}`,MM=`#define NORMAL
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
}`,yM=`#define NORMAL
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
}`,bM=`#define PHONG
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
}`,wM=`#define PHONG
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
}`,CM=`#define STANDARD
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
}`,_M=`#define STANDARD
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
}`,SM=`#define TOON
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
}`,EM=`#define TOON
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
}`,BM=`uniform float size;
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
}`,TM=`uniform vec3 diffuse;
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
}`,IM=`#include <common>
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
}`,RM=`uniform vec3 color;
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
}`,DM=`uniform float rotation;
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
}`,LM=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:ex,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:sx,alphatest_fragment:rx,alphatest_pars_fragment:ax,aomap_fragment:ox,aomap_pars_fragment:lx,batching_pars_vertex:cx,batching_vertex:ux,begin_vertex:hx,beginnormal_vertex:dx,bsdfs:fx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:Ax,clipping_planes_pars_vertex:vx,clipping_planes_vertex:xx,color_fragment:Mx,color_pars_fragment:yx,color_pars_vertex:bx,color_vertex:wx,common:Cx,defaultnormal_vertex:_x,displacementmap_pars_vertex:Sx,displacementmap_vertex:Ex,emissivemap_fragment:Bx,emissivemap_pars_fragment:Tx,colorspace_fragment:Ix,colorspace_pars_fragment:Rx,envmap_fragment:Dx,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Nx,envmap_pars_vertex:Fx,envmap_physical_pars_fragment:Wx,envmap_vertex:Px,fog_vertex:Ux,fog_pars_vertex:Ox,fog_fragment:Hx,fog_pars_fragment:zx,gradientmap_pars_fragment:Gx,lightmap_pars_fragment:kx,lights_lambert_fragment:Qx,lights_lambert_pars_fragment:Vx,lights_pars_begin:Jx,lights_toon_fragment:Kx,lights_toon_pars_fragment:Xx,lights_phong_fragment:qx,lights_phong_pars_fragment:Yx,lights_physical_fragment:jx,lights_physical_pars_fragment:Zx,lights_fragment_begin:$x,lights_fragment_maps:t1,lights_fragment_end:e1,lightprobes_pars_fragment:n1,logdepthbuf_fragment:i1,logdepthbuf_pars_fragment:s1,logdepthbuf_pars_vertex:r1,logdepthbuf_vertex:a1,map_fragment:o1,map_pars_fragment:l1,map_particle_fragment:c1,map_particle_pars_fragment:u1,metalnessmap_fragment:h1,metalnessmap_pars_fragment:d1,morphinstance_vertex:f1,morphcolor_vertex:p1,morphnormal_vertex:m1,morphtarget_pars_vertex:g1,morphtarget_vertex:A1,normal_fragment_begin:v1,normal_fragment_maps:x1,normal_pars_fragment:M1,normal_pars_vertex:y1,normal_vertex:b1,normalmap_pars_fragment:w1,clearcoat_normal_fragment_begin:C1,clearcoat_normal_fragment_maps:_1,clearcoat_pars_fragment:S1,iridescence_pars_fragment:E1,opaque_fragment:B1,packing:T1,premultiplied_alpha_fragment:I1,project_vertex:R1,dithering_fragment:D1,dithering_pars_fragment:L1,roughnessmap_fragment:N1,roughnessmap_pars_fragment:F1,shadowmap_pars_fragment:P1,shadowmap_pars_vertex:U1,shadowmap_vertex:O1,shadowmask_pars_fragment:H1,skinbase_vertex:z1,skinning_pars_vertex:G1,skinning_vertex:k1,skinnormal_vertex:Q1,specularmap_fragment:V1,specularmap_pars_fragment:J1,tonemapping_fragment:W1,tonemapping_pars_fragment:K1,transmission_fragment:X1,transmission_pars_fragment:q1,uv_pars_fragment:Y1,uv_pars_vertex:j1,uv_vertex:Z1,worldpos_vertex:$1,background_vert:tM,background_frag:eM,backgroundCube_vert:nM,backgroundCube_frag:iM,cube_vert:sM,cube_frag:rM,depth_vert:aM,depth_frag:oM,distance_vert:lM,distance_frag:cM,equirect_vert:uM,equirect_frag:hM,linedashed_vert:dM,linedashed_frag:fM,meshbasic_vert:pM,meshbasic_frag:mM,meshlambert_vert:gM,meshlambert_frag:AM,meshmatcap_vert:vM,meshmatcap_frag:xM,meshnormal_vert:MM,meshnormal_frag:yM,meshphong_vert:bM,meshphong_frag:wM,meshphysical_vert:CM,meshphysical_frag:_M,meshtoon_vert:SM,meshtoon_frag:EM,points_vert:BM,points_frag:TM,shadow_vert:IM,shadow_frag:RM,sprite_vert:DM,sprite_frag:LM},Dr=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new vo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xi(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:Rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Er});r.uniforms.tEquirect.value=e;let a=new ee(s,r),o=e.minFilter;return e.minFilter===hs&&(e.minFilter=Je),new Ns(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},wu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new ee(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===us||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=b0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cu(n,t,e){return new Dr(n,{minFilter:hs,generateMipmaps:t,type:Ln,colorSpace:ro,depthBuffer:e})}function Sa(n,t,e){return new xe({name:n,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:hn,blending:Er,depthTest:!1,depthWrite:!1})}function b0(n){return Sa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function w0(n){return Sa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var NM=256,C0=256,FM=512,Kd=class{constructor(t){this._cubeMapGenerator=new wu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(xu(6/r),16),NM),o=Math.min(2*a,C0),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Cu(a,!1,!1),i.texture.minFilter=Je);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=PM());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===us||t.mapping===Ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xu(s),C0),FM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function PM(){return Sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Vi={basic:{uniforms:wn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:wn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:wn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:wn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:wn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Bt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:wn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:wn([St.points,St.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:wn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:wn([St.common,St.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:wn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:wn([St.sprite,St.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:wn([St.common,St.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:wn([St.lights,St.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Vi.physical={uniforms:wn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var yu={r:0,b:0,g:0},UM=new $t,V0=new Xt;V0.set(-1,0,0,0,1,0,0,0,1);function OM(n,t,e,i,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,g=null;function v(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let A=M.mapping;(A===us||A===Ps||A===wo||A===Co)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(S):M=t.get(M)}return M}function p(S){let M=S.background,A=f.get(S);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},f.set(S,A));let y=S.backgroundBlurriness;if(A.texture!==M||A.version!==M.pmremVersion||A.blurriness!==y){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Kd(n)),A.renderTarget=g.fromTexture(M,y,A.renderTarget),A.texture!==M&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),M.addEventListener("dispose",A.onTextureDispose),A.texture=M),A.version=M.pmremVersion,A.blurriness=y}return A.renderTarget.texture}function m(S){let M=!1,A=v(S);A===null?_(a,o):A&&A.isColor&&(_(A,1),M=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(S,M){let A=v(M);A&&A.isCubeTexture?(c===void 0&&(c=new ee(new xi(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Rr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(UM.makeRotationFromEuler(M.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(V0),c.material.toneMapped=ue.getTransfer(A.colorSpace)!==ve,(u!==A||d!==A.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,h=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ee(new Dn(2,2),new xe({name:"BackgroundMaterial",uniforms:Rr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ue.getTransfer(A.colorSpace)!==ve,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,M){S.getRGB(yu,Gd(n)),e.buffers.color.setClear(yu.r,yu.g,yu.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(a,o)},render:m,addToRenderList:x,dispose:b}}function HM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(F,O,E,R,D){let P=!1,U=d(F,R,E,O);r!==U&&(r=U,c(r.object)),P=f(F,R,E,D),P&&g(F,R,E,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,b(F,O,E,R),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function d(F,O,E,R){let D=R.wireframe===!0,P=i[O.id];P===void 0&&(P={},i[O.id]=P);let U=F.isInstancedMesh===!0?F.id:0,z=P[U];z===void 0&&(z={},P[U]=z);let L=z[E.id];L===void 0&&(L={},z[E.id]=L);let J=L[D];return J===void 0&&(J=h(l()),L[D]=J),J}function h(F){let O=[],E=[],R=[];for(let D=0;D<e;D++)O[D]=0,E[D]=0,R[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:E,attributeDivisors:R,object:F,attributes:{},index:null}}function f(F,O,E,R){let D=r.attributes,P=O.attributes,U=0,z=E.getAttributes();for(let L in z)if(z[L].location>=0){let nt=D[L],rt=P[L];if(rt===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(rt=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(rt=F.instanceColor)),nt===void 0||nt.attribute!==rt||rt&&nt.data!==rt.data)return!0;U++}return r.attributesNum!==U||r.index!==R}function g(F,O,E,R){let D={},P=O.attributes,U=0,z=E.getAttributes();for(let L in z)if(z[L].location>=0){let nt=P[L];nt===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(nt=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(nt=F.instanceColor));let rt={};rt.attribute=nt,nt&&nt.data&&(rt.data=nt.data),D[L]=rt,U++}r.attributes=D,r.attributesNum=U,r.index=R}function v(){let F=r.newAttributes;for(let O=0,E=F.length;O<E;O++)F[O]=0}function p(F){m(F,0)}function m(F,O){let E=r.newAttributes,R=r.enabledAttributes,D=r.attributeDivisors;E[F]=1,R[F]===0&&(n.enableVertexAttribArray(F),R[F]=1),D[F]!==O&&(n.vertexAttribDivisor(F,O),D[F]=O)}function x(){let F=r.newAttributes,O=r.enabledAttributes;for(let E=0,R=O.length;E<R;E++)O[E]!==F[E]&&(n.disableVertexAttribArray(E),O[E]=0)}function _(F,O,E,R,D,P,U){U===!0?n.vertexAttribIPointer(F,O,E,D,P):n.vertexAttribPointer(F,O,E,R,D,P)}function b(F,O,E,R){v();let D=R.attributes,P=E.getAttributes(),U=O.defaultAttributeValues;for(let z in P){let L=P[z];if(L.location>=0){let J=D[z];if(J===void 0&&(z==="instanceMatrix"&&F.instanceMatrix&&(J=F.instanceMatrix),z==="instanceColor"&&F.instanceColor&&(J=F.instanceColor)),J!==void 0){let nt=J.normalized,rt=J.itemSize,Mt=t.get(J);if(Mt===void 0)continue;let G=Mt.buffer,V=Mt.type,j=Mt.bytesPerElement,lt=V===n.INT||V===n.UNSIGNED_INT||J.gpuType===Pc;if(J.isInterleavedBufferAttribute){let Z=J.data,at=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,yt=J.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let ot=0;ot<L.locationSize;ot++)m(L.location+ot,Z.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ot=0;ot<L.locationSize;ot++)p(L.location+ot);n.bindBuffer(n.ARRAY_BUFFER,G);for(let ot=0;ot<L.locationSize;ot++)_(L.location+ot,rt/L.locationSize,V,nt,at*j,(yt+rt/L.locationSize*ot)*j,lt)}else{if(J.isInstancedBufferAttribute){for(let Z=0;Z<L.locationSize;Z++)m(L.location+Z,J.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Z=0;Z<L.locationSize;Z++)p(L.location+Z);n.bindBuffer(n.ARRAY_BUFFER,G);for(let Z=0;Z<L.locationSize;Z++)_(L.location+Z,rt/L.locationSize,V,nt,rt*j,rt/L.locationSize*Z*j,lt)}}else if(U!==void 0){let nt=U[z];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(L.location,nt);break;case 3:n.vertexAttrib3fv(L.location,nt);break;case 4:n.vertexAttrib4fv(L.location,nt);break;default:n.vertexAttrib1fv(L.location,nt)}}}}x()}function S(){I();for(let F in i){let O=i[F];for(let E in O){let R=O[E];for(let D in R){let P=R[D];for(let U in P)u(P[U].object),delete P[U];delete R[D]}}delete i[F]}}function M(F){if(i[F.id]===void 0)return;let O=i[F.id];for(let E in O){let R=O[E];for(let D in R){let P=R[D];for(let U in P)u(P[U].object),delete P[U];delete R[D]}}delete i[F.id]}function A(F){for(let O in i){let E=i[O];for(let R in E){let D=E[R];if(D[F.id]===void 0)continue;let P=D[F.id];for(let U in P)u(P[U].object),delete P[U];delete D[F.id]}}}function y(F){for(let O in i){let E=i[O],R=F.isInstancedMesh===!0?F.id:0,D=E[R];if(D!==void 0){for(let P in D){let U=D[P];for(let z in U)u(U[z].object),delete U[z];delete D[P]}delete E[R],Object.keys(E).length===0&&delete i[O]}}}function I(){B(),a=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:B,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function zM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function GM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let y=A===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Un&&A!==Wn&&!y&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(kt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:b,maxSamples:S,samples:M}}function kM(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ai,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let x=r?0:i,_=x*4,b=m.clippingState||null;l.value=b,b=u(g,h,_,f);for(let S=0;S!==_;++S)b[S]=e[S];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,b=f;_!==v;++_,b+=4)a.copy(d[_]).applyMatrix4(x,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var _0=256,QM=3,VM=20,J0=256,W0=16,JM=3,WM=new k,KM=new Bt,_u=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=WM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(KM));let p=new Ns(i,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_0,xu(t))}_fromTexture(t,e){t.mapping===us||t.mapping===Ps?this._setSize(t.image.length===0?_0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Cu(t,!1,!1),i=Math.log2(t)-QM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=XM(),this._integrationMaterial=qM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/W0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-JM)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(J0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=YM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function XM(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${J0}u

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
	`)}function qM(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:W0}},`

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
	`)}function YM(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${VM}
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
	`)}function jM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===wo||f===Co)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new Dr(g.height);return v.fromEquirectangularTexture(n,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===wo||f===Co,v=f===us||f===Ps;if(g||v){let p=e.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new _u(n)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let x=h.image;return g&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new _u(n)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===wo?h.mapping=us:f===Co&&(h.mapping=Ps),h}function l(h){let f=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function ZM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ui("WebGLRenderer: "+i+" extension not supported."),s}}}function $M(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(g){let v=g.attributes;for(let p in v)t.update(v[p],n.ARRAY_BUFFER)}function d(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=v!==null?v.count:p.count-1,_=p.count>=65535?po:fo,b=new _(Math.ceil(x/3)*6,1),S=b.array;if(v!==null){let A=v.array;m=v.version;for(let y=0,I=0;y<x;y+=3){let B=A[y+0],F=A[y+1],O=A[y+2];S[I++]=B,S[I++]=F,S[I++]=F,S[I++]=O,S[I++]=O,S[I++]=B}}else{m=p.version;for(let A=0,y=0;A<x;A+=3){let I=A+0,B=A+1,F=A+2;S[y++]=I,S[y++]=B,S[y++]=B,S[y++]=F,S[y++]=F,S[y++]=I}}b.version=m;let M=r.get(g);M&&t.remove(M),r.set(g,b)}function h(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function ty(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),e.update(h,i,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=h[p];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ey(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ny(n,t,e){let i=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let I=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let b=o.attributes.position.count*_,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*S*4*d),A=new co(M,b,S,d);A.type=Wn,A.needsUpdate=!0;let y=_*4;for(let B=0;B<d;B++){let F=p[B],O=m[B],E=x[B],R=b*S*4*B;for(let D=0;D<F.count;D++){let P=D*y;f===!0&&(s.fromBufferAttribute(F,D),M[R+P+0]=s.x,M[R+P+1]=s.y,M[R+P+2]=s.z,M[R+P+3]=0),g===!0&&(s.fromBufferAttribute(O,D),M[R+P+4]=s.x,M[R+P+5]=s.y,M[R+P+6]=s.z,M[R+P+7]=0),v===!0&&(s.fromBufferAttribute(E,D),M[R+P+8]=s.x,M[R+P+9]=s.y,M[R+P+10]=s.z,M[R+P+11]=E.itemSize===4?s.w:1)}}h={count:d,texture:A,size:new qt(b,S)},i.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function iy(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var sy={[bd]:"LINEAR_TONE_MAPPING",[wd]:"REINHARD_TONE_MAPPING",[Cd]:"CINEON_TONE_MAPPING",[_d]:"ACES_FILMIC_TONE_MAPPING",[Ed]:"AGX_TONE_MAPPING",[Bd]:"NEUTRAL_TONE_MAPPING",[Sd]:"CUSTOM_TONE_MAPPING"};function ry(n,t,e,i,s,r){let a=new $e(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new be;u.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let d=new xc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ee(u,d),f=new _r(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,x=null,_=[],b=!1,S=performance.now();this.setSize=function(M,A){a.setSize(M,A),o!==null&&o.setSize(M,A),l!==null&&l.setSize(M,A);for(let y=0;y<_.length;y++){let I=_[y];I.setSize&&I.setSize(M,A)}},this.setEffects=function(M){_=M,b=_.length>0&&_[0].isRenderPass===!0;let A=a.width,y=a.height;_.length>0&&o===null&&(o=new $e(A,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new $e(A,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&_.some(B=>B.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new ls(A,y),r===!0&&(c.format=ki,c.type=Tr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let B=0;B<_.length;B++){let F=_[B];F.setSize&&F.setSize(A,y),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(M,A){if(p||M.toneMapping===ii&&_.length===0)return!1;if(x=A,A!==null){let y=A.width,I=A.height;(a.width!==y||a.height!==I)&&this.setSize(y,I)}return b===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=ii,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=m,p=!0;let A=performance.now(),y=(A-S)/1e3;S=A;let I=a,B=o;for(let F=0;F<_.length;F++){let O=_[F];O.enabled!==!1&&(O.render(M,B,I,y),O.needsSwap!==!1&&(I=B,B=B===o?l:o))}if(g!==M.outputColorSpace||v!==M.toneMapping){g=M.outputColorSpace,v=M.toneMapping,d.defines={},ue.getTransfer(g)===ve&&(d.defines.SRGB_TRANSFER="");let F=sy[v];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(x),M.render(h,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var K0=new In,X0=new ls(1,1),q0=new xo(1),Y0=new co,j0=new fc,Z0=new vo,S0=[],E0=[],B0=new Float32Array(16),T0=new Float32Array(9),I0=new Float32Array(4);function Ea(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=S0[s];if(r===void 0&&(r=new Float32Array(s),S0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function an(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Eu(n,t){let e=E0[t];e===void 0&&(e=new Int32Array(t),E0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ay(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function uy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,i))return;I0.set(i),n.uniformMatrix2fv(this.addr,!1,I0),on(e,i)}}function hy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,i))return;T0.set(i),n.uniformMatrix3fv(this.addr,!1,T0),on(e,i)}}function dy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,i))return;B0.set(i),n.uniformMatrix4fv(this.addr,!1,B0),on(e,i)}}function fy(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function my(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function gy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function Ay(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function Bu(n){return n.version===0&&(n.compareFunction=Od,n.needsUpdate=!0),n}function yy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Bu(X0):r=K0,e.setTexture2D(t||r,s)}function by(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||j0,s)}function wy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Bu(q0):r=Z0,e.setTextureCube(t||r,s)}function Cy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Y0,s)}function _y(n){switch(n){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return uy;case 35675:return hy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return Ay;case 36294:return vy;case 36295:return xy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Cy}}function Sy(n,t){n.uniform1fv(this.addr,t)}function Ey(n,t){let e=Ea(t,this.size,2);n.uniform2fv(this.addr,e)}function By(n,t){let e=Ea(t,this.size,3);n.uniform3fv(this.addr,e)}function Ty(n,t){let e=Ea(t,this.size,4);n.uniform4fv(this.addr,e)}function Iy(n,t){let e=Ea(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ry(n,t){let e=Ea(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Dy(n,t){let e=Ea(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ly(n,t){n.uniform1iv(this.addr,t)}function Ny(n,t){n.uniform2iv(this.addr,t)}function Fy(n,t){n.uniform3iv(this.addr,t)}function Py(n,t){n.uniform4iv(this.addr,t)}function Uy(n,t){n.uniform1uiv(this.addr,t)}function Oy(n,t){n.uniform2uiv(this.addr,t)}function Hy(n,t){n.uniform3uiv(this.addr,t)}function zy(n,t){n.uniform4uiv(this.addr,t)}function Gy(n,t,e){let i=this.cache,s=t.length,r=Eu(e,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Bu(X0):a=K0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ky(n,t,e){let i=this.cache,s=t.length,r=Eu(e,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||j0,r[a])}function Qy(n,t,e){let i=this.cache,s=t.length,r=Eu(e,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Bu(q0):a=Z0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Vy(n,t,e){let i=this.cache,s=t.length,r=Eu(e,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Y0,r[a])}function Jy(n){switch(n){case 5126:return Sy;case 35664:return Ey;case 35665:return By;case 35666:return Ty;case 35674:return Iy;case 35675:return Ry;case 35676:return Dy;case 5124:case 35670:return Ly;case 35667:case 35671:return Ny;case 35668:case 35672:return Fy;case 35669:case 35673:return Py;case 5125:return Uy;case 36294:return Oy;case 36295:return Hy;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return Vy}}var Xd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_y(e.type)}},qd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jy(e.type)}},Yd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Jd=/(\w+)(\])?(\[|\.)?/g;function R0(n,t){n.seq.push(t),n.map[t.id]=t}function Wy(n,t,e){let i=n.name,s=i.length;for(Jd.lastIndex=0;;){let r=Jd.exec(i),a=Jd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){R0(e,c===void 0?new Xd(o,n,t):new qd(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Yd(o),R0(e,d)),e=d}}}var _a=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Wy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function D0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ky=37297,Xy=0;function qy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var L0=new Xt;function Yy(n){ue._getMatrix(L0,ue.workingColorSpace,n);let t=`mat3( ${L0.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case ao:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function N0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+qy(n.getShaderSource(t),o)}else return r}function jy(n,t){let e=Yy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zy={[bd]:"Linear",[wd]:"Reinhard",[Cd]:"Cineon",[_d]:"ACESFilmic",[Ed]:"AgX",[Bd]:"Neutral",[Sd]:"Custom"};function $y(n,t){let e=Zy[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bu=new k;function tb(){ue.getLuminanceCoefficients(bu);let n=bu.x.toFixed(4),t=bu.y.toFixed(4),e=bu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function nb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ib(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function No(n){return n!==""}function F0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function P0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function jd(n){return n.replace(sb,rb)}function rb(n,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jd(e)}var ab=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U0(n){return n.replace(ab,ob)}function ob(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function O0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var lb={[Sr]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};function cb(n){return lb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ub={[Ps]:"ENVMAP_MODE_REFRACTION"};function hb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ub[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var db={[yd]:"ENVMAP_BLENDING_MULTIPLY",[e0]:"ENVMAP_BLENDING_MIX",[n0]:"ENVMAP_BLENDING_ADD"};function fb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":db[n.combine]||"ENVMAP_BLENDING_NONE"}function pb(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=cb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hb(e),d=fb(e),h=eb(e),f=nb(r),g=s.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(No).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(No).join(`
`),p.length>0&&(p+=`
`)):(v=[O0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),p=[O0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?se.tonemapping_pars_fragment:"",e.toneMapping!==ii?$y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,jy("linearToOutputTexel",e.outputColorSpace),tb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(No).join(`
`)),a=jd(a),a=F0(a,e),a=P0(a,e),o=jd(o),o=F0(o,e),o=P0(o,e),a=U0(a),o=U0(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+v+a,_=m+p+o,b=D0(s,s.VERTEX_SHADER,x),S=D0(s,s.FRAGMENT_SHADER,_);s.attachShader(g,b),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(B){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(b)||"",E=s.getShaderInfoLog(S)||"",R=F.trim(),D=O.trim(),P=E.trim(),U=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,S);else{let L=N0(s,b,"vertex"),J=N0(s,S,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+R+`
`+L+`
`+J)}else R!==""?kt("WebGLProgram: Program Info Log:",R):(D===""||P==="")&&(z=!1);z&&(B.diagnostics={runnable:U,programLog:R,vertexShader:{log:D,prefix:v},fragmentShader:{log:P,prefix:p}})}s.deleteShader(b),s.deleteShader(S),A=new _a(s,g),y=ib(s,g)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Ky)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var mb=0,Zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $d(t),e.set(t,i)),i}},$d=class{constructor(t){this.id=mb++,this.code=t,this.usedTimes=0}};function gb(n){return n===Us||n===Ro||n===Do}function Ab(n,t,e,i,s,r){let a=new uo,o=new Zd,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,y,I,B,F,O){let E=B.fog,R=F.geometry,D=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,P=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,U=t.get(A.envMap||D,P),z=h[A.type],L=i.precision;A.precision!==null&&(L=i.getMaxPrecision(A.precision),L!==A.precision&&kt("WebGLProgram.getParameters:",A.precision,"not supported, using",L,"instead."));let J=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,nt=J!==void 0?J.length:0,rt=0;R.morphAttributes.position!==void 0&&(rt=1),R.morphAttributes.normal!==void 0&&(rt=2),R.morphAttributes.color!==void 0&&(rt=3);let Mt,G,V,j;if(z){let _t=Vi[z];Mt=_t.vertexShader,G=_t.fragmentShader}else{Mt=A.vertexShader,G=A.fragmentShader;let _t=o.getVertexShaderStage(A),ie=o.getFragmentShaderStage(A);o.update(A,_t,ie),V=_t.id,j=ie.id}let lt=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),at=F.isInstancedMesh===!0,yt=F.isBatchedMesh===!0,ot=!!A.map,Ot=!!A.matcap,Wt=!!U,Pt=Wt&&U.isPMREMTexture===!0,Ie=!!A.aoMap,le=!!A.lightMap,gn=!!A.bumpMap&&A.wireframe===!1,Me=!!A.normalMap,cn=!!A.displacementMap,Qe=!!A.emissiveMap,An=!!A.metalnessMap,dn=!!A.roughnessMap,En=A.anisotropy>0,Q=A.clearcoat>0,vn=A.diffuseRoughness>0,Fe=A.dispersion>0,Pe=A.retroreflectivity>0,gt=A.iridescence>0,nn=A.sheen>0,Qt=A.transmission>0,jt=En&&!!A.anisotropyMap,T=Q&&!!A.clearcoatMap,w=Q&&!!A.clearcoatNormalMap,W=Q&&!!A.clearcoatRoughnessMap,ct=vn&&!!A.diffuseRoughnessMap,it=gt&&!!A.iridescenceMap,pt=gt&&!!A.iridescenceThicknessMap,At=nn&&!!A.sheenColorMap,tt=nn&&!!A.sheenRoughnessMap,et=!!A.specularMap,mt=!!A.specularColorMap,It=!!A.specularIntensityMap,N=Qt&&!!A.transmissionMap,$=Qt&&!!A.thicknessMap,ut=!!A.gradientMap,ft=!!A.alphaMap,bt=A.alphaTest>0,Ct=!!A.alphaHash,Vt=!!A.extensions,ht=ii;A.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ht=n.toneMapping);let ne=Pt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ft={shaderID:z,shaderType:A.type,shaderName:A.name,vertexShader:Mt,fragmentShader:G,defines:A.defines,customVertexShaderID:V,customFragmentShaderID:j,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:L,batching:yt,batchingColor:yt&&F._colorsTexture!==null,instancing:at,instancingColor:at&&F.instanceColor!==null,instancingMorph:at&&F.morphTexture!==null,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:ot,matcap:Ot,envMap:Wt,envMapMode:Wt&&U.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?ne.length-1:null,envMapSize:Pt?ne[0].width:null,aoMap:Ie,lightMap:le,bumpMap:gn,normalMap:Me,displacementMap:cn,emissiveMap:Qe,normalMapObjectSpace:Me&&A.normalMapType===r0,normalMapTangentSpace:Me&&A.normalMapType===Fd,packedNormalMap:Me&&A.normalMapType===Fd&&gb(A.normalMap.format),metalnessMap:An,roughnessMap:dn,anisotropy:En,anisotropyMap:jt,clearcoat:Q,clearcoatMap:T,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:vn,diffuseRoughnessMap:ct,dispersion:Fe,retroreflection:Pe,iridescence:gt,iridescenceMap:it,iridescenceThicknessMap:pt,sheen:nn,sheenColorMap:At,sheenRoughnessMap:tt,specularMap:et,specularColorMap:mt,specularIntensityMap:It,transmission:Qt,transmissionMap:N,thicknessMap:$,gradientMap:ut,opaque:A.transparent===!1&&A.blending===Fs&&A.alphaToCoverage===!1,alphaMap:ft,alphaTest:bt,alphaHash:Ct,combine:A.combine,mapUv:ot&&f(A.map.channel),aoMapUv:Ie&&f(A.aoMap.channel),lightMapUv:le&&f(A.lightMap.channel),bumpMapUv:gn&&f(A.bumpMap.channel),normalMapUv:Me&&f(A.normalMap.channel),displacementMapUv:cn&&f(A.displacementMap.channel),emissiveMapUv:Qe&&f(A.emissiveMap.channel),metalnessMapUv:An&&f(A.metalnessMap.channel),roughnessMapUv:dn&&f(A.roughnessMap.channel),anisotropyMapUv:jt&&f(A.anisotropyMap.channel),clearcoatMapUv:T&&f(A.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(A.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(A.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(A.iridescenceThicknessMap.channel),sheenColorMapUv:At&&f(A.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(A.sheenRoughnessMap.channel),specularMapUv:et&&f(A.specularMap.channel),specularColorMapUv:mt&&f(A.specularColorMap.channel),specularIntensityMapUv:It&&f(A.specularIntensityMap.channel),transmissionMapUv:N&&f(A.transmissionMap.channel),thicknessMapUv:$&&f(A.thicknessMap.channel),alphaMapUv:ft&&f(A.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Me||En),vertexNormals:!!R.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!R.attributes.uv&&(ot||ft),fog:!!E,useFog:A.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||R.attributes.normal===void 0&&Me===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Z,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:rt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ht,decodeVideoTexture:ot&&A.map.isVideoTexture===!0&&ue.getTransfer(A.map.colorSpace)===ve,decodeVideoTextureEmissive:Qe&&A.emissiveMap.isVideoTexture===!0&&ue.getTransfer(A.emissiveMap.colorSpace)===ve,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===_e,flipSided:A.side===hn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Vt&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&A.extensions.multiDraw===!0||yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function v(A){let y=[];if(A.shaderID?y.push(A.shaderID):(y.push(A.customVertexShaderID),y.push(A.customFragmentShaderID)),A.defines!==void 0)for(let I in A.defines)y.push(I),y.push(A.defines[I]);return A.isRawShaderMaterial===!1&&(p(y,A),m(y,A)),y.push(A.customProgramCacheKey),y.join()}function p(A,y){A.push(y.precision),A.push(y.outputColorSpace),A.push(y.envMapMode),A.push(y.envMapPMREM),A.push(y.envMapMaxLod),A.push(y.envMapSize),A.push(y.mapUv),A.push(y.alphaMapUv),A.push(y.lightMapUv),A.push(y.aoMapUv),A.push(y.bumpMapUv),A.push(y.normalMapUv),A.push(y.displacementMapUv),A.push(y.emissiveMapUv),A.push(y.metalnessMapUv),A.push(y.roughnessMapUv),A.push(y.anisotropyMapUv),A.push(y.clearcoatMapUv),A.push(y.clearcoatNormalMapUv),A.push(y.clearcoatRoughnessMapUv),A.push(y.diffuseRoughnessMapUv),A.push(y.iridescenceMapUv),A.push(y.iridescenceThicknessMapUv),A.push(y.sheenColorMapUv),A.push(y.sheenRoughnessMapUv),A.push(y.specularMapUv),A.push(y.specularColorMapUv),A.push(y.specularIntensityMapUv),A.push(y.transmissionMapUv),A.push(y.thicknessMapUv),A.push(y.combine),A.push(y.fogExp2),A.push(y.sizeAttenuation),A.push(y.morphTargetsCount),A.push(y.numSunLights),A.push(y.numDirLights),A.push(y.numPointLights),A.push(y.numSpotLights),A.push(y.numSpotLightMaps),A.push(y.numHemiLights),A.push(y.numRectAreaLights),A.push(y.numSunLightShadows),A.push(y.numDirLightShadows),A.push(y.numPointLightShadows),A.push(y.numSpotLightShadows),A.push(y.numSpotLightShadowsWithMaps),A.push(y.numLightProbeGrids),A.push(y.shadowMapType),A.push(y.toneMapping),A.push(y.numClippingPlanes),A.push(y.numClipIntersection),A.push(y.depthPacking)}function m(A,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),A.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),A.push(a.mask)}function x(A){let y=h[A.type],I;if(y){let B=Vi[y];I=x0.clone(B.uniforms)}else I=A.uniforms;return I}function _(A,y){let I=u.get(y);return I!==void 0?++I.usedTimes:(I=new pb(n,y,A,s),c.push(I),u.set(y,I)),I}function b(A){if(--A.usedTimes===0){let y=c.indexOf(A);c[y]=c[c.length-1],c.pop(),u.delete(A.cacheKey),A.destroy()}}function S(A){o.remove(A)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:M}}function vb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function xb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function H0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function z0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,v,p,m){let x=n[t];return x===void 0?(x={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:m},n[t]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=g,x.materialVariant=a(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=p,x.group=m),t++,x}function l(h,f,g,v,p,m,x){x.reversedDepth===!0&&(p=-p);let _=o(h,f,g,v,p,m);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):e.push(_)}function c(h,f,g,v,p,m){let x=o(h,f,g,v,p,m);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function u(h,f){e.length>1&&e.sort(h||xb),i.length>1&&i.sort(f||H0),s.length>1&&s.sort(f||H0)}function d(){for(let h=t,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Mb(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new z0,n.set(i,[a])):s>=r.length?(a=new z0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function yb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Bt};break;case"SpotLight":e={position:new k,direction:new k,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function bb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var wb=0;function Cb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _b(n){let t=new yb,e=bb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new $t,a=new $t;function o(c){let u=0,d=0,h=0,f=0,g=0,v=0,p=0,m=0,x=0,_=0,b=0,S=0,M=0,A=0,y=0,I=0;c.sort(Cb);for(let F=0,O=c.length;F<O;F++){let E=c[F],R=E.color,D=E.intensity,P=E.distance,U=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Us?U=E.shadow.map.texture:U=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=R.r*D,d+=R.g*D,h+=R.b*D;else if(E.isSunLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let L=E.shadow,J=e.get(E);J.shadowIntensity=L.intensity,J.shadowBias=L.bias,J.shadowNormalBias=L.normalBias,J.shadowRadius=L.radius,J.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=U;let nt=L.getViewportCount();for(let rt=0;rt<nt;rt++)i.sunShadowMatrix[v+rt]=L.getMatrix(rt),i.sunShadowCascade[v+rt]=L._cascadeData[rt];v+=nt,g++}i.sun[f]=z,f++}else if(E.isDirectionalLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let L=E.shadow,J=e.get(E);J.shadowIntensity=L.intensity,J.shadowBias=L.bias,J.shadowNormalBias=L.normalBias,J.shadowRadius=L.radius,J.shadowMapSize=L.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=E.shadow.matrix,S++}i.directional[p]=z,p++}else if(E.isSpotLight){let z=t.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(R).multiplyScalar(D),z.distance=P,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,i.spot[x]=z;let L=E.shadow;if(E.map&&(i.spotLightMap[y]=E.map,y++,L.updateMatrices(E),E.castShadow&&I++),i.spotLightMatrix[x]=L.matrix,E.castShadow){let J=e.get(E);J.shadowIntensity=L.intensity,J.shadowBias=L.bias,J.shadowNormalBias=L.normalBias,J.shadowRadius=L.radius,J.shadowMapSize=L.mapSize,i.spotShadow[x]=J,i.spotShadowMap[x]=U,A++}x++}else if(E.isRectAreaLight){let z=t.get(E);z.color.copy(R).multiplyScalar(D),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),i.rectArea[_]=z,_++}else if(E.isPointLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let L=E.shadow,J=e.get(E);J.shadowIntensity=L.intensity,J.shadowBias=L.bias,J.shadowNormalBias=L.normalBias,J.shadowRadius=L.radius,J.shadowMapSize=L.mapSize,J.shadowCameraNear=L.camera.near,J.shadowCameraFar=L.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=E.shadow.matrix,M++}i.point[m]=z,m++}else if(E.isHemisphereLight){let z=t.get(E);z.skyColor.copy(E.color).multiplyScalar(D),z.groundColor.copy(E.groundColor).multiplyScalar(D),i.hemi[b]=z,b++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let B=i.hash;(B.sunLength!==f||B.directionalLength!==p||B.pointLength!==m||B.spotLength!==x||B.rectAreaLength!==_||B.hemiLength!==b||B.numSunShadows!==g||B.numDirectionalShadows!==S||B.numPointShadows!==M||B.numSpotShadows!==A||B.numSpotMaps!==y)&&(i.sun.length=f,i.directional.length=p,i.spot.length=x,i.rectArea.length=_,i.point.length=m,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+y-I,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=I,B.sunLength=f,B.directionalLength=p,B.pointLength=m,B.spotLength=x,B.rectAreaLength=_,B.hemiLength=b,B.numSunShadows=g,B.numDirectionalShadows=S,B.numPointShadows=M,B.numSpotShadows=A,B.numSpotMaps=y,i.version=wb++)}function l(c,u){let d=0,h=0,f=0,g=0,v=0,p=0,m=u.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let b=c[x];if(b.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let S=i.directional[h];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(b.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function G0(n){let t=new _b(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Sb(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new G0(n),t.set(s,[o])):r>=a.length?(o=new G0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bb=`uniform sampler2D shadow_pass;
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
}`,Tb=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Ib=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],k0=new $t,Lo=new k,Wd=new k;function Rb(n,t,e){let i=new Is,s=new qt,r=new qt,a=new ye,o=new Mc,l=new yc,c={},u=e.maxTextureSize,d={[Gi]:hn,[hn]:Gi,[_e]:_e},h=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Eb,fragmentShader:Bb}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ee(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let m=this.type;this.render=function(M,A,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Pm&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let I=n.getRenderTarget(),B=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Er),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let E=m!==this.type;E&&A.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(D=>D.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,D=M.length;R<D;R++){let P=M[R],U=P.shadow;if(U===void 0){kt("WebGLShadowMap:",P,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let z=U.getFrameExtents();s.multiply(z),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,U.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=L,U.map===null||E===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ba){if(P.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new $e(s.x,s.y,{format:Us,type:Ln,minFilter:Je,magFilter:Je,generateMipmaps:!1}),U.map.texture.name=P.name+".shadowMap",U.map.depthTexture=new ls(s.x,s.y,Wn),U.map.depthTexture.name=P.name+".shadowMapDepth",U.map.depthTexture.format=Oi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Oe,U.map.depthTexture.magFilter=Oe}else P.isPointLight?(U.map=new Dr(s.x),U.map.depthTexture=new xo(s.x,yi)):(U.map=new $e(s.x,s.y),U.map.depthTexture=new ls(s.x,s.y,yi)),U.map.depthTexture.name=P.name+".shadowMap",U.map.depthTexture.format=Oi,this.type===Sr?(U.map.depthTexture.compareFunction=L?Ud:Pd,U.map.depthTexture.minFilter=Je,U.map.depthTexture.magFilter=Je):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Oe,U.map.depthTexture.magFilter=Oe);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let J=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();P.isPointLight!==!0&&U.updateMatrices(P,y);let nt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let rt=0;rt<J;rt++){let Mt=U.getCamera(rt);if(P.isPointLight){let G=U.camera,V=U.matrix,j=P.distance||G.far;j!==G.far&&(G.far=j,G.updateProjectionMatrix()),Lo.setFromMatrixPosition(P.matrixWorld),G.position.copy(Lo),Wd.copy(G.position),Wd.add(Tb[rt]),G.up.copy(Ib[rt]),G.lookAt(Wd),G.updateMatrixWorld(),V.makeTranslation(-Lo.x,-Lo.y,-Lo.z),k0.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),U._frustum.setFromProjectionMatrix(k0,G.coordinateSystem,G.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,rt),n.clear();else{rt===0&&(n.setRenderTarget(U.map),n.clear());let G=U.getViewport(rt);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),O.viewport(a)}i=U.getFrustum(rt),b(A,y,Mt,P,nt,this.type)}U.isPointLightShadow!==!0&&this.type===ba&&x(U,y),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(I,B,F)};function x(M,A){let y=t.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new $e(s.x,s.y,{format:Us,type:Ln}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(A,null,y,h,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(A,null,y,f,v,null)}function _(M,A,y,I){let B=null,F=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)B=F;else if(B=y.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let O=B.uuid,E=A.uuid,R=c[O];R===void 0&&(R={},c[O]=R);let D=R[E];D===void 0&&(D=B.clone(),R[E]=D,A.addEventListener("dispose",S)),B=D}if(B.visible=A.visible,B.wireframe=A.wireframe,I===ba?B.side=A.shadowSide!==null?A.shadowSide:A.side:B.side=A.shadowSide!==null?A.shadowSide:d[A.side],B.alphaMap=A.alphaMap,B.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,B.map=A.map,B.clipShadows=A.clipShadows,B.clippingPlanes=A.clippingPlanes,B.clipIntersection=A.clipIntersection,B.displacementMap=A.displacementMap,B.displacementScale=A.displacementScale,B.displacementBias=A.displacementBias,B.wireframeLinewidth=A.wireframeLinewidth,B.linewidth=A.linewidth,y.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let O=n.properties.get(B);O.light=y}return B}function b(M,A,y,I,B,F){if(M.visible===!1)return;if(M.layers.test(B)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===ba)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let R=t.update(M),D=M.material;if(Array.isArray(D)){let P=R.groups;for(let U=0,z=P.length;U<z;U++){let L=P[U],J=D[L.materialIndex];if(J&&J.visible){let nt=_(M,J,I,F);M.onBeforeShadow(n,M,A,y,R,nt,L),n.renderBufferDirect(y,null,R,nt,M,L),M.onAfterShadow(n,M,A,y,R,nt,L)}}}else if(D.visible){let P=_(M,D,I,F);M.onBeforeShadow(n,M,A,y,R,P,null),n.renderBufferDirect(y,null,R,P,M,null),M.onAfterShadow(n,M,A,y,R,P,null)}}let E=M.children;for(let R=0,D=E.length;R<D;R++)b(E[R],A,y,I,B,F)}function S(M){M.target.removeEventListener("dispose",S);for(let y in c){let I=c[y],B=M.target.uuid;B in I&&(I[B].dispose(),delete I[B])}}}function Db(n,t){function e(){let N=!1,$=new ye,ut=null,ft=new ye(0,0,0,0);return{setMask:function(bt){ut!==bt&&!N&&(n.colorMask(bt,bt,bt,bt),ut=bt)},setLocked:function(bt){N=bt},setClear:function(bt,Ct,Vt,ht,ne){ne===!0&&(bt*=ht,Ct*=ht,Vt*=ht),$.set(bt,Ct,Vt,ht),ft.equals($)===!1&&(n.clearColor(bt,Ct,Vt,ht),ft.copy($))},reset:function(){N=!1,ut=null,ft.set(-1,0,0,0)}}}function i(){let N=!1,$=!1,ut=null,ft=null,bt=null;return{setReversed:function(Ct){if($!==Ct){let Vt=t.get("EXT_clip_control");Ct?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),$=Ct;let ht=bt;bt=null,this.setClear(ht)}},getReversed:function(){return $},setTest:function(Ct){Ct?Z(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(Ct){ut!==Ct&&!N&&(n.depthMask(Ct),ut=Ct)},setFunc:function(Ct){if($&&(Ct=m0[Ct]),ft!==Ct){switch(Ct){case ec:n.depthFunc(n.NEVER);break;case nc:n.depthFunc(n.ALWAYS);break;case ic:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case sc:n.depthFunc(n.EQUAL);break;case rc:n.depthFunc(n.GEQUAL);break;case ac:n.depthFunc(n.GREATER);break;case oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=Ct}},setLocked:function(Ct){N=Ct},setClear:function(Ct){bt!==Ct&&(bt=Ct,$&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){N=!1,ut=null,ft=null,bt=null,$=!1}}}function s(){let N=!1,$=null,ut=null,ft=null,bt=null,Ct=null,Vt=null,ht=null,ne=null;return{setTest:function(Ft){N||(Ft?Z(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(Ft){$!==Ft&&!N&&(n.stencilMask(Ft),$=Ft)},setFunc:function(Ft,_t,ie){(ut!==Ft||ft!==_t||bt!==ie)&&(n.stencilFunc(Ft,_t,ie),ut=Ft,ft=_t,bt=ie)},setOp:function(Ft,_t,ie){(Ct!==Ft||Vt!==_t||ht!==ie)&&(n.stencilOp(Ft,_t,ie),Ct=Ft,Vt=_t,ht=ie)},setLocked:function(Ft){N=Ft},setClear:function(Ft){ne!==Ft&&(n.clearStencil(Ft),ne=Ft)},reset:function(){N=!1,$=null,ut=null,ft=null,bt=null,Ct=null,Vt=null,ht=null,ne=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],v=null,p=!1,m=null,x=null,_=null,b=null,S=null,M=null,A=null,y=new Bt(0,0,0),I=0,B=!1,F=null,O=null,E=null,R=null,D=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(L)[1]),U=z>=1):L.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),U=z>=2);let J=null,nt={},rt=n.getParameter(n.SCISSOR_BOX),Mt=n.getParameter(n.VIEWPORT),G=new ye().fromArray(rt),V=new ye().fromArray(Mt);function j(N,$,ut,ft){let bt=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(N,Ct),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<ut;Vt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D($+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return Ct}let lt={};lt[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),lt[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),lt[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),a.setFunc(Es),Me(!1),cn(gd),Z(n.CULL_FACE),le(Er);function Z(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function at(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function yt(N,$){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===$&&h[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),h[n.DRAW_FRAMEBUFFER]=$,h[n.READ_FRAMEBUFFER]=$,!0):h[N]===$?!1:(n.bindFramebuffer(N,$),h[N]=$,!0)}function ot(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function Ot(N,$){let ut=g,ft=!1;if(N){ut=f.get($),ut===void 0&&(ut=[],f.set($,ut));let bt=N.textures;if(ut.length!==bt.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,Vt=bt.length;Ct<Vt;Ct++)ut[Ct]=n.COLOR_ATTACHMENT0+Ct;ut.length=bt.length,ft=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,ft=!0);ft&&n.drawBuffers(ut)}function Wt(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let Pt={[Br]:n.FUNC_ADD,[Om]:n.FUNC_SUBTRACT,[Hm]:n.FUNC_REVERSE_SUBTRACT};Pt[zm]=n.MIN,Pt[Gm]=n.MAX;let Ie={[km]:n.ZERO,[Qm]:n.ONE,[Vm]:n.SRC_COLOR,[xd]:n.SRC_ALPHA,[Ym]:n.SRC_ALPHA_SATURATE,[Xm]:n.DST_COLOR,[Wm]:n.DST_ALPHA,[Jm]:n.ONE_MINUS_SRC_COLOR,[Md]:n.ONE_MINUS_SRC_ALPHA,[qm]:n.ONE_MINUS_DST_COLOR,[Km]:n.ONE_MINUS_DST_ALPHA,[jm]:n.CONSTANT_COLOR,[Zm]:n.ONE_MINUS_CONSTANT_COLOR,[$m]:n.CONSTANT_ALPHA,[t0]:n.ONE_MINUS_CONSTANT_ALPHA};function le(N,$,ut,ft,bt,Ct,Vt,ht,ne,Ft){if(N===Er){p===!0&&(at(n.BLEND),p=!1);return}if(p===!1&&(Z(n.BLEND),p=!0),N!==Um){if(N!==m||Ft!==B){if((x!==Br||S!==Br)&&(n.blendEquation(n.FUNC_ADD),x=Br,S=Br),Ft)switch(N){case Fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFunc(n.ONE,n.ONE);break;case Ad:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",N);break}else switch(N){case Fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ad:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vd:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",N);break}_=null,b=null,M=null,A=null,y.set(0,0,0),I=0,m=N,B=Ft}return}bt=bt||$,Ct=Ct||ut,Vt=Vt||ft,($!==x||bt!==S)&&(n.blendEquationSeparate(Pt[$],Pt[bt]),x=$,S=bt),(ut!==_||ft!==b||Ct!==M||Vt!==A)&&(n.blendFuncSeparate(Ie[ut],Ie[ft],Ie[Ct],Ie[Vt]),_=ut,b=ft,M=Ct,A=Vt),(ht.equals(y)===!1||ne!==I)&&(n.blendColor(ht.r,ht.g,ht.b,ne),y.copy(ht),I=ne),m=N,B=!1}function gn(N,$){N.side===_e?at(n.CULL_FACE):Z(n.CULL_FACE);let ut=N.side===hn;$&&(ut=!ut),Me(ut),N.blending===Fs&&N.transparent===!1?le(Er):le(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ft=N.stencilWrite;o.setTest(ft),ft&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),An(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(N){F!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),F=N)}function cn(N){N!==Nm?(Z(n.CULL_FACE),N!==O&&(N===gd?n.cullFace(n.BACK):N===Fm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),O=N}function Qe(N){N!==E&&(U&&n.lineWidth(N),E=N)}function An(N,$,ut){N?(Z(n.POLYGON_OFFSET_FILL),(R!==$||D!==ut)&&(R=$,D=ut,a.getReversed()&&($=-$,ut=-ut),n.polygonOffset($,ut))):at(n.POLYGON_OFFSET_FILL)}function dn(N){N?Z(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function En(N){N===void 0&&(N=n.TEXTURE0+P-1),J!==N&&(n.activeTexture(N),J=N)}function Q(N,$,ut){ut===void 0&&(J===null?ut=n.TEXTURE0+P-1:ut=J);let ft=nt[ut];ft===void 0&&(ft={type:void 0,texture:void 0},nt[ut]=ft),(ft.type!==N||ft.texture!==$)&&(J!==ut&&(n.activeTexture(ut),J=ut),n.bindTexture(N,$||lt[N]),ft.type=N,ft.texture=$)}function vn(){let N=nt[J];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Fe(){try{n.compressedTexImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function Pe(){try{n.compressedTexImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function gt(){try{n.texSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function nn(){try{n.texSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function jt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function T(){try{n.texStorage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function w(){try{n.texStorage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function W(){try{n.texImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function ct(){try{n.texImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function it(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function pt(N,$){d[N]!==$&&(n.pixelStorei(N,$),d[N]=$)}function At(N){G.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),G.copy(N))}function tt(N){V.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),V.copy(N))}function et(N,$){let ut=c.get($);ut===void 0&&(ut=new WeakMap,c.set($,ut));let ft=ut.get(N);ft===void 0&&(ft=n.getUniformBlockIndex($,N.name),n.uniformBlockBinding($,ft,ft),ut.set(N,ft))}function mt(N,$,ut){let bt=c.get($).get(N);l[bt]!==ut&&(n.bindBufferBase(n.UNIFORM_BUFFER,bt,ut),l[bt]=ut)}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,nt={},h={},l={},f=new WeakMap,g=[],v=null,p=!1,m=null,x=null,_=null,b=null,S=null,M=null,A=null,y=new Bt(0,0,0),I=0,B=!1,F=null,O=null,E=null,R=null,D=null,G.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:at,bindFramebuffer:yt,getBoundFramebuffer:ot,drawBuffers:Ot,useProgram:Wt,setBlending:le,setMaterial:gn,setFlipSided:Me,setCullFace:cn,setLineWidth:Qe,setPolygonOffset:An,setScissorTest:dn,activeTexture:En,bindTexture:Q,unbindTexture:vn,compressedTexImage2D:Fe,compressedTexImage3D:Pe,texImage2D:W,texImage3D:ct,pixelStorei:pt,getParameter:it,updateUBOMapping:et,uniformBlockBinding:mt,texStorage2D:T,texStorage3D:w,texSubImage2D:gt,texSubImage3D:nn,compressedTexSubImage2D:Qt,compressedTexSubImage3D:jt,scissor:At,viewport:tt,reset:It}}function Lb(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,v=new FinalizationRegistry(T=>g.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,w){return p?new OffscreenCanvas(T,w):oo("canvas")}function x(T,w,W){let ct=1,it=jt(T);if((it.width>W||it.height>W)&&(ct=W/Math.max(it.width,it.height)),ct<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let pt=Math.floor(ct*it.width),At=Math.floor(ct*it.height);h===void 0&&(h=m(pt,At));let tt=w?m(pt,At):h;return tt.width=pt,tt.height=At,tt.getContext("2d").drawImage(T,0,0,pt,At),kt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+pt+"x"+At+")."),tt}else return"data"in T&&kt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),T;return T}function _(T){return T.type===Wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function b(T){n.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(T,w,W,ct,it,pt=!1){if(T!==null){if(n[T]!==void 0)return n[T];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let At;ct&&(At=t.get("EXT_texture_norm16"),At||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===n.RED&&(W===n.FLOAT&&(tt=n.R32F),W===n.HALF_FLOAT&&(tt=n.R16F),W===n.UNSIGNED_BYTE&&(tt=n.R8),W===n.UNSIGNED_SHORT&&At&&(tt=At.R16_EXT),W===n.SHORT&&At&&(tt=At.R16_SNORM_EXT)),w===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.R8UI),W===n.UNSIGNED_SHORT&&(tt=n.R16UI),W===n.UNSIGNED_INT&&(tt=n.R32UI),W===n.BYTE&&(tt=n.R8I),W===n.SHORT&&(tt=n.R16I),W===n.INT&&(tt=n.R32I)),w===n.RG&&(W===n.FLOAT&&(tt=n.RG32F),W===n.HALF_FLOAT&&(tt=n.RG16F),W===n.UNSIGNED_BYTE&&(tt=n.RG8),W===n.UNSIGNED_SHORT&&At&&(tt=At.RG16_EXT),W===n.SHORT&&At&&(tt=At.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RG8UI),W===n.UNSIGNED_SHORT&&(tt=n.RG16UI),W===n.UNSIGNED_INT&&(tt=n.RG32UI),W===n.BYTE&&(tt=n.RG8I),W===n.SHORT&&(tt=n.RG16I),W===n.INT&&(tt=n.RG32I)),w===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),W===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),W===n.UNSIGNED_INT&&(tt=n.RGB32UI),W===n.BYTE&&(tt=n.RGB8I),W===n.SHORT&&(tt=n.RGB16I),W===n.INT&&(tt=n.RGB32I)),w===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),W===n.UNSIGNED_INT&&(tt=n.RGBA32UI),W===n.BYTE&&(tt=n.RGBA8I),W===n.SHORT&&(tt=n.RGBA16I),W===n.INT&&(tt=n.RGBA32I)),w===n.RGB&&(W===n.UNSIGNED_SHORT&&At&&(tt=At.RGB16_EXT),W===n.SHORT&&At&&(tt=At.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),w===n.RGBA){let et=pt?ao:ue.getTransfer(it);W===n.FLOAT&&(tt=n.RGBA32F),W===n.HALF_FLOAT&&(tt=n.RGBA16F),W===n.UNSIGNED_BYTE&&(tt=et===ve?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&At&&(tt=At.RGBA16_EXT),W===n.SHORT&&At&&(tt=At.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function A(T,w){let W;return T?w===null||w===yi||w===Tr?W=n.DEPTH24_STENCIL8:w===Wn?W=n.DEPTH32F_STENCIL8:w===wa&&(W=n.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===yi||w===Tr?W=n.DEPTH_COMPONENT24:w===Wn?W=n.DEPTH_COMPONENT32F:w===wa&&(W=n.DEPTH_COMPONENT16),W}function y(T,w){return _(T)===!0||T.isFramebufferTexture&&T.minFilter!==Oe&&T.minFilter!==Je?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function I(T){let w=new WeakRef(T);i.get(T).__ref=w,g.add(w),v.register(T,w,w)}function B(T){let w=i.get(T).__ref;w!==void 0&&(g.delete(w),v.unregister(w))}function F(T){E(T.target)}function O(T){R(T.target)}function E(T){T.removeEventListener("dispose",F),B(T),P(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function R(T){T.removeEventListener("dispose",O),B(T),z(T)}function D(){for(let T of g){let w=T.deref();w!==void 0&&(w.isRenderTarget===!0?R(w):E(w))}g.clear(),d.clear()}function P(T){let w=i.get(T);if(w.__webglInit===void 0)return;let W=T.source,ct=f.get(W);if(ct){let it=ct[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&U(T),Object.keys(ct).length===0&&f.delete(W)}i.remove(T)}function U(T){let w=i.get(T);n.deleteTexture(w.__webglTexture);let W=T.source,ct=f.get(W);delete ct[w.__cacheKey],a.memory.textures--}function z(T){let w=i.get(T);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=T.depthTexture;if(W&&W.renderTarget===T&&E(W),T.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let pt=0;pt<w.__webglFramebuffer[it].length;pt++)n.deleteFramebuffer(w.__webglFramebuffer[it][pt]);else n.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)n.deleteFramebuffer(w.__webglFramebuffer[it]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ct=T.textures;for(let it=0,pt=ct.length;it<pt;it++){let At=i.get(ct[it]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),a.memory.textures--),i.remove(ct[it])}i.remove(T)}let L=0;function J(){L=0}function nt(){return L}function rt(T){L=T}function Mt(){let T=L;return T>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function G(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.mipmapsAutoUpdate),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function V(T,w){let W=i.get(T);if(T.isVideoTexture&&nn(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&W.__version!==T.version){let ct=T.image;if(ct===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{le(W,T,w);return}}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+w)}function j(T,w){let W=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){le(W,T,w);return}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+w)}function lt(T,w){let W=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){le(W,T,w);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+w)}function Z(T,w){let W=i.get(T);if(T.version>0&&W.__version!==T.version){gn(W,T,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+w)}let at={[pa]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[lc]:n.MIRRORED_REPEAT},yt={[Oe]:n.NEAREST,[Fc]:n.NEAREST_MIPMAP_NEAREST,[Id]:n.NEAREST_MIPMAP_LINEAR,[Je]:n.LINEAR,[i0]:n.LINEAR_MIPMAP_NEAREST,[hs]:n.LINEAR_MIPMAP_LINEAR},ot={[o0]:n.NEVER,[Od]:n.ALWAYS,[l0]:n.LESS,[Pd]:n.LEQUAL,[c0]:n.EQUAL,[Ud]:n.GEQUAL,[u0]:n.GREATER,[h0]:n.NOTEQUAL};function Ot(T,w){let W=w.magFilter,ct=w.minFilter;if(w.type===Wn&&w.format!==Oi&&w.format!==ki&&t.has("OES_texture_float_linear")===!1&&((W!==Oe||ct!==Oe&&ct!==Fc)&&Ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Oe,ct=ct!==Oe&&ct!==Je&&w.mipmaps.length>0?Fc:Oe),n.texParameteri(T,n.TEXTURE_WRAP_S,at[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,at[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,at[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,yt[W]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,yt[ct]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ot[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Oe||w.minFilter!==Id&&w.minFilter!==hs||w.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Wt(T,w){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",F),I(w));let ct=w.source,it=f.get(ct);it===void 0&&(it={},f.set(ct,it));let pt=G(w);if(pt!==T.__cacheKey){it[pt]===void 0&&(it[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[pt].usedTimes++;let At=it[T.__cacheKey];At!==void 0&&(it[T.__cacheKey].usedTimes--,At.usedTimes===0&&U(w)),T.__cacheKey=pt,T.__webglTexture=it[pt].texture}return W}function Pt(T,w,W){return Math.floor(Math.floor(T/W)/w)}function Ie(T,w,W,ct){let pt=T.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,W,ct,w.data);else{pt.sort((It,N)=>It.start-N.start);let At=0;for(let It=1;It<pt.length;It++){let N=pt[At],$=pt[It],ut=N.start+N.count,ft=Pt($.start,w.width,4),bt=Pt(N.start,w.width,4);$.start<=ut+1&&ft===bt&&Pt($.start+$.count-1,w.width,4)===ft?N.count=Math.max(N.count,$.start+$.count-N.start):(++At,pt[At]=$)}pt.length=At+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let It=0,N=pt.length;It<N;It++){let $=pt[It],ut=Math.floor($.start/4),ft=Math.ceil($.count/4),bt=ut%w.width,Ct=Math.floor(ut/w.width),Vt=ft,ht=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(n.TEXTURE_2D,0,bt,Ct,Vt,ht,W,ct,w.data)}T.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function le(T,w,W){let ct=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=n.TEXTURE_3D);let it=Wt(T,w),pt=w.source;e.bindTexture(ct,T.__webglTexture,n.TEXTURE0+W);let At=i.get(pt);if(pt.version!==At.__version||it===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ht=ue.getPrimaries(ue.workingColorSpace),ne=w.colorSpace===ds?null:ue.getPrimaries(w.colorSpace),Ft=w.colorSpace===ds||ht===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let et=x(w.image,!1,s.maxTextureSize);et=Qt(w,et);let mt=r.convert(w.format,w.colorSpace),It=r.convert(w.type),N=M(w.internalFormat,mt,It,w.normalized,w.colorSpace,w.isVideoTexture);Ot(ct,w);let $,ut=w.mipmaps,ft=w.isVideoTexture!==!0,bt=At.__version===void 0||it===!0,Ct=pt.dataReady,Vt=y(w,et);if(w.isDepthTexture)N=A(w.format===ki,w.type),bt&&(ft?e.texStorage2D(n.TEXTURE_2D,1,N,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,N,et.width,et.height,0,mt,It,null));else if(w.isDataTexture)if(ut.length>0){ft&&bt&&e.texStorage2D(n.TEXTURE_2D,Vt,N,ut[0].width,ut[0].height);for(let ht=0,ne=ut.length;ht<ne;ht++)$=ut[ht],ft?Ct&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,$.width,$.height,mt,It,$.data):e.texImage2D(n.TEXTURE_2D,ht,N,$.width,$.height,0,mt,It,$.data);w.generateMipmaps=!1}else ft?(bt&&e.texStorage2D(n.TEXTURE_2D,Vt,N,et.width,et.height),Ct&&Ie(w,et,mt,It)):e.texImage2D(n.TEXTURE_2D,0,N,et.width,et.height,0,mt,It,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,N,ut[0].width,ut[0].height,et.depth);for(let ht=0,ne=ut.length;ht<ne;ht++)if($=ut[ht],w.format!==Kn)if(mt!==null)if(ft){if(Ct)if(w.layerUpdates.size>0){let Ft=Vd($.width,$.height,w.format,w.type);for(let _t of w.layerUpdates){let ie=$.data.subarray(_t*Ft/$.data.BYTES_PER_ELEMENT,(_t+1)*Ft/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,_t,$.width,$.height,1,mt,ie)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,$.width,$.height,et.depth,mt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,N,$.width,$.height,et.depth,0,$.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,$.width,$.height,et.depth,mt,It,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,N,$.width,$.height,et.depth,0,mt,It,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&bt&&e.texStorage2D(n.TEXTURE_2D,Vt,N,ut[0].width,ut[0].height);for(let ht=0,ne=ut.length;ht<ne;ht++)$=ut[ht],w.format!==Kn?mt!==null?ft?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,$.width,$.height,mt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,N,$.width,$.height,0,$.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Ct&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,$.width,$.height,mt,It,$.data):e.texImage2D(n.TEXTURE_2D,ht,N,$.width,$.height,0,mt,It,$.data)}else if(w.isDataArrayTexture)if(ft){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,N,et.width,et.height,et.depth),Ct)if(w.layerUpdates.size>0){let ht=Vd(et.width,et.height,w.format,w.type);for(let ne of w.layerUpdates){let Ft=et.data.subarray(ne*ht/et.data.BYTES_PER_ELEMENT,(ne+1)*ht/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,et.width,et.height,1,mt,It,Ft)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,It,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,et.width,et.height,et.depth,0,mt,It,et.data);else if(w.isData3DTexture)ft?(bt&&e.texStorage3D(n.TEXTURE_3D,Vt,N,et.width,et.height,et.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,It,et.data)):e.texImage3D(n.TEXTURE_3D,0,N,et.width,et.height,et.depth,0,mt,It,et.data);else if(w.isFramebufferTexture){if(bt)if(ft)e.texStorage2D(n.TEXTURE_2D,Vt,N,et.width,et.height);else{let ht=et.width,ne=et.height;for(let Ft=0;Ft<Vt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,N,ht,ne,0,mt,It,null),ht>>=1,ne>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ht=n.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ht){ht.appendChild(et),d.add(w),ht.onpaint=ie=>{let Ye=ie.changedElements;for(let hi of d)Ye.includes(hi.image)&&(hi.needsUpdate=!0)},ht.requestPaint();return}let ne;try{ne=ht.getElementImageDefaultSize(et)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;ht.requestPaint();return}let Ft=Math.ceil(ne.width),_t=Math.ceil(ne.height);if(Ft===0||_t===0)return;(bt||T.__width!==Ft||T.__height!==_t)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,_t,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=Ft,T.__height=_t),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,et,{width:Ft,height:_t}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ft&&bt){let ht=jt(ut[0]);e.texStorage2D(n.TEXTURE_2D,Vt,N,ht.width,ht.height)}for(let ht=0,ne=ut.length;ht<ne;ht++)$=ut[ht],ft?Ct&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,mt,It,$):e.texImage2D(n.TEXTURE_2D,ht,N,mt,It,$);w.generateMipmaps=!1}else if(ft){if(bt){let ht=jt(et);e.texStorage2D(n.TEXTURE_2D,Vt,N,ht.width,ht.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,It,et)}else e.texImage2D(n.TEXTURE_2D,0,N,mt,It,et);_(w)&&w.mipmapsAutoUpdate===!0&&b(ct),At.__version=pt.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function gn(T,w,W){if(w.image.length!==6)return;let ct=Wt(T,w),it=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+W);let pt=i.get(it);if(it.version!==pt.__version||ct===!0){e.activeTexture(n.TEXTURE0+W);let At=ue.getPrimaries(ue.workingColorSpace),tt=w.colorSpace===ds?null:ue.getPrimaries(w.colorSpace),et=w.colorSpace===ds||At===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let mt=w.isCompressedTexture||w.image[0].isCompressedTexture,It=w.image[0]&&w.image[0].isDataTexture,N=[];for(let _t=0;_t<6;_t++)!mt&&!It?N[_t]=x(w.image[_t],!0,s.maxCubemapSize):N[_t]=It?w.image[_t].image:w.image[_t],N[_t]=Qt(w,N[_t]);let $=N[0],ut=r.convert(w.format,w.colorSpace),ft=r.convert(w.type),bt=M(w.internalFormat,ut,ft,w.normalized,w.colorSpace),Ct=w.isVideoTexture!==!0,Vt=pt.__version===void 0||ct===!0,ht=it.dataReady,ne=y(w,$);Ot(n.TEXTURE_CUBE_MAP,w);let Ft;if(w.isDepthTexture){if(bt=A(w.format===ki,w.type),Vt)if(Ct)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,bt,$.width,$.height);else for(let _t=0;_t<6;_t++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,bt,$.width,$.height,0,ut,ft,null)}else if(mt){Ct&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,bt,$.width,$.height);for(let _t=0;_t<6;_t++){Ft=N[_t].mipmaps;for(let ie=0;ie<Ft.length;ie++){let Ye=Ft[ie];w.format!==Kn?ut!==null?Ct?ht&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie,0,0,Ye.width,Ye.height,ut,Ye.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie,bt,Ye.width,Ye.height,0,Ye.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie,0,0,Ye.width,Ye.height,ut,ft,Ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie,bt,Ye.width,Ye.height,0,ut,ft,Ye.data)}}}else{if(Ft=w.mipmaps,Ct&&Vt){Ft.length>0&&ne++;let _t=jt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,bt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(It){Ct?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,N[_t].width,N[_t].height,ut,ft,N[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,bt,N[_t].width,N[_t].height,0,ut,ft,N[_t].data);for(let ie=0;ie<Ft.length;ie++){let hi=Ft[ie].image[_t].image;Ct?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie+1,0,0,hi.width,hi.height,ut,ft,hi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie+1,bt,hi.width,hi.height,0,ut,ft,hi.data)}}else{Ct?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ut,ft,N[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,bt,ut,ft,N[_t]);for(let ie=0;ie<Ft.length;ie++){let Ye=Ft[ie];Ct?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie+1,0,0,ut,ft,Ye.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie+1,bt,ut,ft,Ye.image[_t])}}}_(w)&&w.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),pt.__version=it.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Me(T,w,W,ct,it,pt){let At=r.convert(W.format,W.colorSpace),tt=r.convert(W.type),et=M(W.internalFormat,At,tt,W.normalized,W.colorSpace),mt=i.get(w),It=i.get(W);if(It.__renderTarget=w,!mt.__hasExternalTextures){let N=Math.max(1,w.width>>pt),$=Math.max(1,w.height>>pt);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,pt,et,N,$,w.depth,0,At,tt,null):e.texImage2D(it,pt,et,N,$,0,At,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),gt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,it,It.__webglTexture,0,Pe(w)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,it,It.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function cn(T,w,W){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let ct=w.depthTexture,it=ct&&ct.isDepthTexture?ct.type:null,pt=A(w.stencilBuffer,it),At=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(w),pt,w.width,w.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(w),pt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,T)}else{let ct=w.textures;for(let it=0;it<ct.length;it++){let pt=ct[it],At=r.convert(pt.format,pt.colorSpace),tt=r.convert(pt.type),et=M(pt.internalFormat,At,tt,pt.normalized,pt.colorSpace);gt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(w),et,w.width,w.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(w),et,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,et,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qe(T,w,W){let ct=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(w.depthTexture);it.__renderTarget=w;let pt=ct?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||pt.width!==w.width||pt.height!==w.height)&&(pt.width=w.width,pt.height=w.height,w.depthTexture.needsUpdate=!0),ct?Z(w.depthTexture,0):V(w.depthTexture,0);let At=it.__webglTexture,tt=Pe(w),et=ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,mt=w.depthTexture.format===ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Oi)gt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,et,At,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,mt,et,At,0);else if(w.depthTexture.format===ki)gt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,et,At,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,mt,et,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(T){let w=i.get(T),W=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let ct=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ct){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ct.removeEventListener("dispose",it)};ct.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=ct}if(T.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let ct=0;ct<6;ct++)Qe(w.__webglFramebuffer[ct],T,ct);else T.texture.mipmaps.length>0?Qe(w.__webglFramebuffer[0],T,0):Qe(w.__webglFramebuffer,T,0);else if(W){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]===void 0)w.__webglDepthbuffer[ct]=n.createRenderbuffer(),cn(w.__webglDepthbuffer[ct],T,!1);else{let it=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,pt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),cn(w.__webglDepthbuffer,T,!1);else{let it=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function dn(T,w,W){let ct=i.get(T);w!==void 0&&Me(ct.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&An(T)}function En(T){let w=T.texture,W=i.get(T),ct=i.get(w);T.addEventListener("dispose",O),I(T);let it=T.textures,pt=T.isWebGLCubeRenderTarget===!0,At=it.length>1;if(At||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=w.version,a.memory.textures++),pt){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let et=0;et<w.mipmaps.length;et++)W.__webglFramebuffer[tt][et]=n.createFramebuffer()}else W.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)W.__webglFramebuffer[tt]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(At)for(let tt=0,et=it.length;tt<et;tt++){let mt=i.get(it[tt]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&gt(T)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let et=it[tt];W.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);let mt=r.convert(et.format,et.colorSpace),It=r.convert(et.type),N=M(et.internalFormat,mt,It,et.normalized,et.colorSpace,T.isXRRenderTarget===!0),$=Pe(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,N,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),cn(W.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),Ot(n.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)Me(W.__webglFramebuffer[tt][et],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else Me(W.__webglFramebuffer[tt],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);_(w)?b(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(At){for(let tt=0,et=it.length;tt<et;tt++){let mt=it[tt],It=i.get(mt),N=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(N=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,It.__webglTexture),Ot(N,mt),Me(W.__webglFramebuffer,T,mt,n.COLOR_ATTACHMENT0+tt,N,0),_(mt)&&b(N)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(tt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,ct.__webglTexture),Ot(tt,w),w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)Me(W.__webglFramebuffer[et],T,w,n.COLOR_ATTACHMENT0,tt,et);else Me(W.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,tt,0);_(w)?b(tt):w.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&An(T)}function Q(T){let w=T.textures;for(let W=0,ct=w.length;W<ct;W++){let it=w[W];if(_(it)&&it.mipmapsAutoUpdate===!0){let pt=S(T),At=i.get(it).__webglTexture;e.bindTexture(pt,At),b(pt),e.unbindTexture()}}}let vn=[];function Fe(T){if(T.samples>0){if(gt(T)===!1){let w=T.textures,W=T.width,ct=T.height,it=n.COLOR_BUFFER_BIT,pt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(T),tt=w.length>1;if(tt)for(let mt=0;mt<w.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let mt=0;mt<w.length;mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[mt]);let It=i.get(w[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,It,0)}n.blitFramebuffer(0,0,W,ct,0,0,W,ct,it,n.NEAREST),l===!0&&(vn.length=0,vn.push(n.COLOR_ATTACHMENT0+mt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&vn.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let mt=0;mt<w.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,At.__webglColorRenderbuffer[mt]);let It=i.get(w[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Pe(T){return Math.min(s.maxSamples,T.samples)}function gt(T){let w=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function nn(T){let w=a.render.frame;u.get(T)!==w&&(u.set(T,w),T.update())}function Qt(T,w){let W=T.colorSpace,ct=T.format,it=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==ro&&W!==ds&&(ue.getTransfer(W)===ve?(ct!==Kn||it!==Un)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",W)),w}function jt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Mt,this.resetTextureUnits=J,this.getTextureUnits=nt,this.setTextureUnits=rt,this.setTexture2D=V,this.setTexture2DArray=j,this.setTexture3D=lt,this.setTextureCube=Z,this.rebindTextures=dn,this.setupRenderTarget=En,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=gt,this.dispose=D}function Nb(n,t){function e(i,s=ds){let r,a=ue.getTransfer(s);if(i===Un)return n.UNSIGNED_BYTE;if(i===Uc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ld)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_o)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rd)return n.BYTE;if(i===Dd)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===Pc)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===Ln)return n.HALF_FLOAT;if(i===Nd)return n.ALPHA;if(i===So)return n.RGB;if(i===Kn)return n.RGBA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===ki)return n.DEPTH_STENCIL;if(i===Hc)return n.RED;if(i===zc)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===Gc)return n.RG_INTEGER;if(i===kc)return n.RGBA_INTEGER;if(i===Eo||i===Bo||i===To||i===Io)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qc||i===Vc||i===Jc||i===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kc||i===Xc||i===qc||i===Yc||i===jc||i===Ro||i===Zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kc||i===Xc)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yc)return r.COMPRESSED_R11_EAC;if(i===jc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ro)return r.COMPRESSED_RG11_EAC;if(i===Zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$c||i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===au||i===ou||i===lu||i===cu||i===uu||i===hu||i===du)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$c)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tu)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eu)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nu)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===iu)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===su)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ru)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===au)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ou)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lu)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cu)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uu)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hu)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===du)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fu||i===pu||i===mu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fu)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gu||i===Au||i===Do||i===vu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===gu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pb=`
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

}`,tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xe({vertexShader:Fb,fragmentShader:Pb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ef=class extends Hi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new tf,m={},x=e.getContextAttributes(),_=null,b=null,S=[],M=[],A=new qt,y=null,I=null,B=new pn;B.viewport=new ye;let F=new pn;F.viewport=new ye;let O=[B,F],E=new Nc,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let V=S[G];return V===void 0&&(V=new va,S[G]=V),V.getTargetRaySpace()},this.getControllerGrip=function(G){let V=S[G];return V===void 0&&(V=new va,S[G]=V),V.getGripSpace()},this.getHand=function(G){let V=S[G];return V===void 0&&(V=new va,S[G]=V),V.getHandSpace()};function P(G){let V=M.indexOf(G.inputSource);if(V===-1)return;let j=S[V];j!==void 0&&(j.update(G.inputSource,G.frame,c||a),j.dispatchEvent({type:G.type,data:G.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let G=0;G<S.length;G++){let V=M[G];V!==null&&(M[G]=null,S[G].disconnect(V))}R=null,D=null,p.reset();for(let G in m)delete m[G];if(t.setRenderTarget(_),f=null,h=null,d=null,s=null,b=null,Mt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(A.width,A.height,!1),I!==null){let G=I.camera;G.fov=I.fov,G.zoom=I.zoom,G.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,lt=null,Z=null;x.depth&&(Z=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=x.stencil?ki:Oi,lt=x.stencil?Tr:yi);let at={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(at),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new $e(h.textureWidth,h.textureHeight,{format:Kn,type:Un,depthTexture:new ls(h.textureWidth,h.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let j={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new $e(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Mt.setContext(s),Mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(G){for(let V=0;V<G.removed.length;V++){let j=G.removed[V],lt=M.indexOf(j);lt>=0&&(M[lt]=null,S[lt].disconnect(j))}for(let V=0;V<G.added.length;V++){let j=G.added[V],lt=M.indexOf(j);if(lt===-1){for(let at=0;at<S.length;at++)if(at>=M.length){M.push(j),lt=at;break}else if(M[at]===null){M[at]=j,lt=at;break}if(lt===-1)break}let Z=S[lt];Z&&Z.connect(j)}}function L(G,V){V===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(V.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let V=G.near,j=G.far;p.texture!==null&&(p.depthNear>0&&(V=p.depthNear),p.depthFar>0&&(j=p.depthFar)),E.near=F.near=B.near=V,E.far=F.far=B.far=j,(R!==E.near||D!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,D=E.far),E.layers.mask=G.layers.mask|6,B.layers.mask=E.layers.mask&-5,F.layers.mask=E.layers.mask&-3;let lt=G.parent,Z=E.cameras;L(E,lt);for(let at=0;at<Z.length;at++)L(Z[at],lt);E.projectionMatrix.copy(B.projectionMatrix),E.projectionMatrixInverse.copy(B.projectionMatrixInverse),I===null&&G.isPerspectiveCamera&&(I={camera:G,fov:G.fov,zoom:G.zoom}),J(G,E,lt)};function J(G,V,j){j===null?G.matrix.copy(V.matrixWorld):(G.matrix.copy(j.matrixWorld),G.matrix.invert(),G.matrix.multiply(V.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(V.projectionMatrix),G.projectionMatrixInverse.copy(V.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=uc*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(G){l=G,h!==null&&(h.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(E)},this.getCameraTexture=function(G){return m[G]};let nt=null;function rt(G,V){if(u=V.getViewerPose(c||a),g=V,u!==null){let j=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let lt=!1;j.length!==E.cameras.length&&(E.cameras.length=0,lt=!0);for(let ot=0;ot<j.length;ot++){let Ot=j[ot],Wt=null;if(f!==null)Wt=f.getViewport(Ot);else{let Ie=d.getViewSubImage(h,Ot);Wt=Ie.viewport,ot===0&&(t.setRenderTargetTextures(b,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(b))}let Pt=O[ot];Pt===void 0&&(Pt=new pn,Pt.layers.enable(ot),Pt.viewport=new ye,O[ot]=Pt),Pt.matrix.fromArray(Ot.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Ot.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),ot===0&&(E.matrix.copy(Pt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),lt===!0&&E.cameras.push(Pt)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let ot=d.getDepthInformation(j[0]);ot&&ot.isValid&&ot.texture&&p.init(ot,s.renderState)}if(Z&&Z.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let ot=0;ot<j.length;ot++){let Ot=j[ot].camera;if(Ot){let Wt=m[Ot];Wt||(Wt=new Mo,m[Ot]=Wt);let Pt=d.getCameraImage(Ot);Wt.sourceTexture=Pt}}}}for(let j=0;j<S.length;j++){let lt=M[j],Z=S[j];lt!==null&&Z!==void 0&&Z.update(lt,V,c||a)}nt&&nt(G,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),g=null}let Mt=new Q0;Mt.setAnimationLoop(rt),this.setAnimationLoop=function(G){nt=G},this.dispose=function(){}}},Ub=new $t,$0=new Xt;$0.set(-1,0,0,0,1,0,0,0,1);function Ob(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Gd(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,_,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===hn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===hn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),_=x.envMap,b=x.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply($0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hb(n,t,e,i){let s={},r={};function a(x,_){let b=_.program;i.uniformBlockBinding(x,b,s[x.id])}function o(x,_){let b=s[x.id];b===void 0&&(g(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",p));let S=_.program;i.updateUBOMapping(x,S);let M=t.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function l(x){let _=n.createBuffer(),b=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],b=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,A=b.length;M<A;M++){let y=b[M];if(Array.isArray(y))for(let I=0,B=y.length;I<B;I++)u(y[I],M,I,S);else u(y,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,_,b,S){if(h(x,_,b,S)===!0){let M=x.__offset,A=x.value;if(Array.isArray(A)){let y=0;for(let I=0;I<A.length;I++){let B=A[I],F=v(B,!0);d(B,x.__data,y),y+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(A,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,x.__data)}}function d(x,_,b){typeof x=="number"||typeof x=="boolean"?_[b]=x:x.isMatrix3?(_[b]=x.elements[0],_[b+1]=x.elements[1],_[b+2]=x.elements[2],_[b+3]=0,_[b+4]=x.elements[3],_[b+5]=x.elements[4],_[b+6]=x.elements[5],_[b+7]=0,_[b+8]=x.elements[6],_[b+9]=x.elements[7],_[b+10]=x.elements[8],_[b+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-b),b):x.toArray(_,b)}function h(x,_,b,S){let M=x.value,A=_+"_"+b;if(Array.isArray(M)){S[A]===void 0&&(S[A]=[]);let y=S[A],I=!1;for(let B=0;B<M.length;B++)f(M[B],y,B)===!0&&(I=!0);return I}return f(M,S,A)}function f(x,_,b){if(_[b]===void 0)return typeof x=="number"||typeof x=="boolean"?_[b]=x:ArrayBuffer.isView(x)?_[b]=x.slice():_[b]=x.clone(),!0;{let S=_[b];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return _[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function g(x){let _=x.uniforms,b=0,S=16;for(let A=0,y=_.length;A<y;A++){let I=Array.isArray(_[A])?_[A]:[_[A]];for(let B=0,F=I.length;B<F;B++){let O=I[B],E=Array.isArray(O.value)?O.value:[O.value],R=Array.isArray(_[A])||Array.isArray(O.value),D=b;for(let U=0,z=E.length;U<z;U++){let L=E[U],J=v(L,R),nt=b%S,rt=nt%J.boundary,Mt=nt+rt;b+=rt,Mt!==0&&S-Mt<J.storage&&(b+=S-Mt),U===0&&(D=b),b+=J.storage}let P=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new P((b-D)/Float32Array.BYTES_PER_ELEMENT),O.__offset=D}}let M=b%S;return M>0&&(b+=S-M),x.__size=b,x.__cache={},this}function v(x,_){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(x){let _=x.target;_.removeEventListener("dispose",p),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var zb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function Gb(){return Qi===null&&(Qi=new mo(zb,16,16,Us,Ln),Qi.name="DFG_LUT",Qi.minFilter=Je,Qi.magFilter=Je,Qi.wrapS=Pi,Qi.wrapT=Pi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var Su=class{constructor(t={}){let{canvas:e=d0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Un}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=f,p=new Set([kc,Gc,zc]),m=new Set([Un,yi,wa,Tr,Uc,Oc]),x=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,A=[],y=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,F=!1,O=null,E=null,R=null,D=null;this._outputColorSpace=fn;let P=0,U=0,z=null,L=-1,J=null,nt=new ye,rt=new ye,Mt=null,G=new Bt(0),V=0,j=e.width,lt=e.height,Z=1,at=null,yt=null,ot=new ye(0,0,j,lt),Ot=new ye(0,0,j,lt),Wt=!1,Pt=new Is,Ie=new pc,le=!1,gn=!1,Me=new $t,cn=new k,Qe=new ye,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dn=!1;function En(){return z===null?Z:1}let Q=i;function vn(C,H){return e.getContext(C,H)}let Fe,Pe,gt,nn,Qt,jt,T,w,W,ct,it,pt,At,tt,et,mt,It,N,$,ut,ft,bt,Ct;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",_t,!1),Q===null){let H="webgl2";if(Q=vn(H,C),Q===null)throw vn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(C){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Jt("WebGLRenderer: "+C.message),C}function Vt(){Fe=new ZM(Q),Fe.init(),ft=new Nb(Q,Fe),Pe=new GM(Q,Fe,t,ft),gt=new Db(Q,Fe),Pe.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),E=Q.createFramebuffer(),R=Q.createFramebuffer(),D=Q.createFramebuffer(),nn=new ey(Q),Qt=new vb,jt=new Lb(Q,Fe,gt,Qt,Pe,ft,nn),T=new jM(B),w=new tx(Q),bt=new HM(Q,w),W=new $M(Q,w,nn,bt),ct=new iy(Q,W,w,bt,nn),N=new ny(Q,Pe,jt),et=new kM(Qt),it=new Ab(B,T,Fe,Pe,bt,et),pt=new Ob(B,Qt),At=new Mb,tt=new Sb(Fe),It=new OM(B,T,gt,ct,g,l),mt=new Rb(B,ct,Pe),Ct=new Hb(Q,nn,Pe,gt),$=new zM(Q,Fe,nn),ut=new ty(Q,Fe,nn),nn.programs=it.programs,B.capabilities=Pe,B.extensions=Fe,B.properties=Qt,B.renderLists=At,B.shadowMap=mt,B.state=gt,B.info=nn}v!==Un&&(I=new ry(v,e.width,e.height,o,s,r));let ht=new ef(B,Q);this.xr=ht,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let C=Fe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Fe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C===void 0||C===Z||(Z=C,this.setSize(j,lt,!1))},this.getSize=function(C){return C.set(j,lt)},this.setSize=function(C,H,q=!0){if(ht.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,lt=H,e.width=Math.floor(C*Z),e.height=Math.floor(H*Z),q===!0&&(e.style.width=C+"px",e.style.height=H+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(j*Z,lt*Z).floor()},this.setDrawingBufferSize=function(C,H,q){j=C,lt=H,Z=q,e.width=Math.floor(C*q),e.height=Math.floor(H*q),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(v===Un){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(nt)},this.getViewport=function(C){return C.copy(ot)},this.setViewport=function(C,H,q,K){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,H,q,K),gt.viewport(nt.copy(ot).multiplyScalar(En()).round())},this.getScissor=function(C){return C.copy(Ot)},this.setScissor=function(C,H,q,K){C.isVector4?Ot.set(C.x,C.y,C.z,C.w):Ot.set(C,H,q,K),gt.scissor(rt.copy(Ot).multiplyScalar(En()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(C){gt.setScissorTest(Wt=C)},this.setOpaqueSort=function(C){at=C},this.setTransparentSort=function(C){yt=C},this.getClearColor=function(C){return C.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,q=!0){let K=0;if(C){let X=!1;if(z!==null){let vt=z.texture.format;X=p.has(vt)}if(X){let vt=z.texture.type,Rt=m.has(vt),xt=It.getClearColor(),Et=It.getClearAlpha(),Ht=xt.r,Kt=xt.g,ce=xt.b;Rt?(x[0]=Ht,x[1]=Kt,x[2]=ce,x[3]=Et,Q.clearBufferuiv(Q.COLOR,0,x)):(_[0]=Ht,_[1]=Kt,_[2]=ce,_[3]=Et,Q.clearBufferiv(Q.COLOR,0,_))}else K|=Q.COLOR_BUFFER_BIT}H&&(K|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(K|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&Q.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),I!==null&&I.dispose(),It.dispose(),At.dispose(),tt.dispose(),jt.dispose(),Qt.dispose(),T.dispose(),ct.dispose(),W.dispose(),bt.dispose(),Ct.dispose(),it.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",kp),ht.removeEventListener("sessionend",Qp),gr.stop()};function ne(C){C.preventDefault(),lo("WebGLRenderer: Context Lost."),F=!0}function Ft(){lo("WebGLRenderer: Context Restored."),F=!1;let C=nn.autoReset,H=mt.enabled,q=mt.autoUpdate,K=mt.needsUpdate,X=mt.type;Vt(),nn.autoReset=C,mt.enabled=H,mt.autoUpdate=q,mt.needsUpdate=K,mt.type=X}function _t(C){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ie(C){let H=C.target;H.removeEventListener("dispose",ie),Ye(H)}function Ye(C){hi(C),Qt.remove(C)}function hi(C){let H=Qt.get(C).programs;H!==void 0&&(H.forEach(function(q){it.releaseProgram(q)}),(C.isShaderMaterial||C.isNodeMaterial)&&it.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,q,K,X,vt){H===null&&(H=An);let Rt=X.isMesh&&X.matrixWorld.determinantAffine()<0,xt=cv(C,H,q,K,X);gt.setMaterial(K,Rt);let Et=q.index,Ht=1;if(K.wireframe===!0){if(Et=W.getWireframeAttribute(q),Et===void 0)return;Ht=2}let Kt=q.drawRange,ce=q.attributes.position,Nt=Kt.start*Ht,oe=(Kt.start+Kt.count)*Ht;vt!==null&&(Nt=Math.max(Nt,vt.start*Ht),oe=Math.min(oe,(vt.start+vt.count)*Ht)),Et!==null?(Nt=Math.max(Nt,0),oe=Math.min(oe,Et.count)):ce!=null&&(Nt=Math.max(Nt,0),oe=Math.min(oe,ce.count));let ze=oe-Nt;if(ze<0||ze===1/0)return;bt.setup(X,K,xt,q,Et);let Te,Ce=$;if(Et!==null&&(Te=w.get(Et),Ce=ut,Ce.setIndex(Te)),X.isMesh)K.wireframe===!0?(gt.setLineWidth(K.wireframeLinewidth*En()),Ce.setMode(Q.LINES)):Ce.setMode(Q.TRIANGLES);else if(X.isLine){let xn=K.linewidth;xn===void 0&&(xn=1),gt.setLineWidth(xn*En()),X.isLineSegments?Ce.setMode(Q.LINES):X.isLineLoop?Ce.setMode(Q.LINE_LOOP):Ce.setMode(Q.LINE_STRIP)}else X.isPoints?Ce.setMode(Q.POINTS):X.isSprite&&Ce.setMode(Q.TRIANGLES);if(X.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))Ce.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let xn=X._multiDrawStarts,Dt=X._multiDrawCounts,Bn=X._multiDrawCount,ge=Et?w.get(Et).bytesPerElement:1,Ar=Qt.get(K).currentProgram.getUniforms();for(let Mn=0;Mn<Bn;Mn++)Ar.setValue(Q,"_gl_DrawID",Mn),Ce.render(xn[Mn]/ge,Dt[Mn])}else if(X.isInstancedMesh)Ce.renderInstances(Nt,ze,X.count);else if(q.isInstancedBufferGeometry){let xn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,xn);Ce.renderInstances(Nt,ze,Dt)}else Ce.render(Nt,ze)};function Gp(C,H,q,K){O!==null&&C.isNodeMaterial&&O.setObject(K,C),le===!0&&et.setState(C,q,!1),C.transparent===!0&&C.side===_e&&C.forceSinglePass===!1?(C.side=hn,C.needsUpdate=!0,Ya(C,H,K),C.side=Gi,C.needsUpdate=!0,Ya(C,H,K),C.side=_e):Ya(C,H,K)}this.compile=function(C,H,q=null){q===null&&(q=C),O!==null&&O.renderStart(C,H,q),M=tt.get(q),M.init(H),y.push(M),q.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),C!==q&&C.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),gn=this.localClippingEnabled,le=et.init(this.clippingPlanes,gn),le===!0&&et.setGlobalState(this.clippingPlanes,H),O!==null&&mt.render(M.state.shadowsArray,q,H);let K=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){let xt=vt[Rt];Gp(xt,q,H,X),K.add(xt)}else Gp(vt,q,H,X),K.add(vt)}),M=y.pop(),O!==null&&O.renderEnd(),K},this.compileAsync=function(C,H,q=null){let K=this.compile(C,H,q);return new Promise(X=>{function vt(){if(K.forEach(function(Rt){let Et=Qt.get(Rt).currentProgram;(Et===void 0||Et.isReady())&&K.delete(Rt)}),K.size===0){X(C);return}setTimeout(vt,10)}Fe.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Fh=null;function ov(C){Fh&&Fh(C)}function kp(){gr.stop()}function Qp(){gr.start()}let gr=new Q0;gr.setAnimationLoop(ov),typeof self<"u"&&gr.setContext(self),this.setAnimationLoop=function(C){Fh=C,ht.setAnimationLoop(C),C===null?gr.stop():gr.start()},ht.addEventListener("sessionstart",kp),ht.addEventListener("sessionend",Qp),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(C,H);let q=ht.enabled===!0&&ht.isPresenting===!0,K=I!==null&&(z===null||q)&&I.begin(B,z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(H),H=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(B,C,H,z),M=tt.get(C,y.length),M.init(H),M.state.textureUnits=jt.getTextureUnits(),y.push(M),Me.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ie.setFromArrayCamera(H):Pt.setFromProjectionMatrix(Me,ei,H.reversedDepth),gn=this.localClippingEnabled,le=et.init(this.clippingPlanes,gn),S=At.get(C,A.length),S.init(),A.push(S),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Rt=B.xr.getDepthSensingMesh();Rt!==null&&Ph(Rt,H,-1/0,B.sortObjects)}Ph(C,H,0,B.sortObjects),S.finish(),O!==null&&O.updateLights(M.state.lightsArray),B.sortObjects===!0&&S.sort(at,yt),dn=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,dn&&It.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),le===!0&&et.beginShadows();let X=M.state.shadowsArray;if(mt.render(X,C,H),le===!0&&et.endShadows(),(K&&I.hasRenderPass())===!1){let Rt=S.opaque,xt=S.transmissive;if(M.setupLights(),H.isArrayCamera){let Et=H.cameras;if(xt.length>0)for(let Ht=0,Kt=Et.length;Ht<Kt;Ht++){let ce=Et[Ht];Jp(Rt,xt,C,ce)}dn&&It.render(C);for(let Ht=0,Kt=Et.length;Ht<Kt;Ht++){let ce=Et[Ht];Vp(S,C,ce,ce.viewport)}}else xt.length>0&&Jp(Rt,xt,C,H),dn&&It.render(C),Vp(S,C,H)}z!==null&&U===0&&(jt.updateMultisampleRenderTarget(z),jt.updateRenderTargetMipmap(z)),K&&I.end(B),C.isScene===!0&&C.onAfterRender(B,C,H),bt.resetDefaultState(),L=-1,J=null,y.pop(),y.length>0?(M=y[y.length-1],jt.setTextureUnits(M.state.textureUnits),le===!0&&et.setGlobalState(B.clippingPlanes,M.state.camera)):M=null,A.pop(),A.length>0?S=A[A.length-1]:S=null,O!==null&&O.renderEnd()};function Ph(C,H,q,K){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let Rt=H.isArrayCamera?Ie:Pt;if(!C.frustumCulled||C.intersectsFrustum(Rt)){K&&Qe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Me);let xt=ct.update(C),Et=C.material;Et.visible&&S.push(C,xt,Et,q,Qe.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let Rt=H.isArrayCamera?Ie:Pt;if(!C.frustumCulled||C.intersectsFrustum(Rt)){let xt=ct.update(C),Et=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Qe.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Qe.copy(xt.boundingSphere.center)),Qe.applyMatrix4(C.matrixWorld).applyMatrix4(Me)),Array.isArray(Et)){let Ht=xt.groups;for(let Kt=0,ce=Ht.length;Kt<ce;Kt++){let Nt=Ht[Kt],oe=Et[Nt.materialIndex];oe&&oe.visible&&S.push(C,xt,oe,q,Qe.z,Nt,H)}}else Et.visible&&S.push(C,xt,Et,q,Qe.z,null,H)}}}let vt=C.children;for(let Rt=0,xt=vt.length;Rt<xt;Rt++)Ph(vt[Rt],H,q,K)}function Vp(C,H,q,K){let{opaque:X,transmissive:vt,transparent:Rt}=C;M.setupLightsView(q),le===!0&&et.setGlobalState(B.clippingPlanes,q),K&&gt.viewport(nt.copy(K)),X.length>0&&yl(X,H,q),vt.length>0&&yl(vt,H,q),Rt.length>0&&yl(Rt,H,q),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Jp(C,H,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[K.id]===void 0){let Nt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[K.id]=new $e(1,1,{generateMipmaps:!0,type:Nt?Ln:Un,minFilter:hs,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let vt=M.state.transmissionRenderTarget[K.id],Rt=K.viewport||nt;vt.setSize(Rt.z*B.transmissionResolutionScale,Rt.w*B.transmissionResolutionScale);let xt=B.getRenderTarget(),Et=B.getActiveCubeFace(),Ht=B.getActiveMipmapLevel();B.setRenderTarget(vt),B.getClearColor(G),V=B.getClearAlpha(),V<1&&B.setClearColor(16777215,.5),B.clear(),dn&&It.render(q);let Kt=B.toneMapping;B.toneMapping=ii;let ce=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),M.setupLightsView(K),le===!0&&et.setGlobalState(B.clippingPlanes,K),yl(C,q,K),jt.updateMultisampleRenderTarget(vt),jt.updateRenderTargetMipmap(vt),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let oe=0,ze=H.length;oe<ze;oe++){let Te=H[oe],{object:Ce,geometry:xn,material:Dt,group:Bn}=Te;if(Dt.side===_e&&Ce.layers.test(K.layers)){let ge=Dt.side;Dt.side=hn,Dt.needsUpdate=!0,Wp(Ce,q,K,xn,Dt,Bn),Dt.side=ge,Dt.needsUpdate=!0,Nt=!0}}Nt===!0&&(jt.updateMultisampleRenderTarget(vt),jt.updateRenderTargetMipmap(vt))}B.setRenderTarget(xt,Et,Ht),B.setClearColor(G,V),ce!==void 0&&(K.viewport=ce),B.toneMapping=Kt}function yl(C,H,q){let K=H.isScene===!0?H.overrideMaterial:null;for(let X=0,vt=C.length;X<vt;X++){let Rt=C[X],{object:xt,geometry:Et,group:Ht}=Rt,Kt=Rt.material;Kt.allowOverride===!0&&K!==null&&(Kt=K),xt.layers.test(q.layers)&&Wp(xt,H,q,Et,Kt,Ht)}}function Wp(C,H,q,K,X,vt){O!==null&&X.isNodeMaterial&&O.setObject(C,X),C.onBeforeRender(B,H,q,K,X,vt),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(B,H,q,K,C,vt),X.transparent===!0&&X.side===_e&&X.forceSinglePass===!1?(X.side=hn,X.needsUpdate=!0,B.renderBufferDirect(q,H,K,X,C,vt),X.side=Gi,X.needsUpdate=!0,B.renderBufferDirect(q,H,K,X,C,vt),X.side=_e):B.renderBufferDirect(q,H,K,X,C,vt),C.onAfterRender(B,H,q,K,X,vt)}function Kp(C){let H=0;for(let q of C)q.texture!==null&&H++;return H}function Ya(C,H,q){H.isScene!==!0&&(H=An);let K=Qt.get(C),X=M.state.lights,vt=M.state.shadowsArray,Rt=X.state.version,xt=it.getParameters(C,X.state,vt,H,q,M.state.lightProbeGridArray),Et=it.getProgramCacheKey(xt),Ht=K.programs;K.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;let Kt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;K.envMap=T.get(C.envMap||K.environment,Kt),K.envMapRotation=K.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Ht===void 0&&(C.addEventListener("dispose",ie),Ht=new Map,K.programs=Ht,K.programVariants=new Map);let ce=Ht.get(Et);if(ce!==void 0){if(K.currentProgram===ce&&K.lightsStateVersion===Rt)return qp(C,xt),ce}else xt.uniforms=it.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,q,xt),C.onBeforeCompile(xt,B),ce=it.acquireProgram(xt,Et),Ht.set(Et,ce),K.uniforms=xt.uniforms;let Nt=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Nt.clippingPlanes=et.uniform),qp(C,xt),K.needsLights=hv(C),K.lightsStateVersion=Rt,K.needsLights&&(Nt.ambientLightColor.value=X.state.ambient,Nt.sunLights.value=X.state.sun,Nt.sunLightShadows.value=X.state.sunShadow,Nt.directionalLights.value=X.state.directional,Nt.directionalLightShadows.value=X.state.directionalShadow,Nt.spotLights.value=X.state.spot,Nt.spotLightShadows.value=X.state.spotShadow,Nt.rectAreaLights.value=X.state.rectArea,Nt.ltc_1.value=X.state.rectAreaLTC1,Nt.ltc_2.value=X.state.rectAreaLTC2,Nt.pointLights.value=X.state.point,Nt.pointLightShadows.value=X.state.pointShadow,Nt.hemisphereLights.value=X.state.hemi,Nt.sunShadowMatrix.value=X.state.sunShadowMatrix,Nt.sunShadowCascade.value=X.state.sunShadowCascade,Nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Nt.spotLightMatrix.value=X.state.spotLightMatrix,Nt.spotLightMap.value=X.state.spotLightMap,Nt.pointShadowMatrix.value=X.state.pointShadowMatrix),K.numLightProbeGrids=Kp(M.state.lightProbeGridArray),K.currentProgram=ce,K.uniformsList=null,ce}function lv(C,H,q,K,X){let vt=Qt.get(C),Rt=vt.currentProgram.id+","+K+","+X,xt=vt.programVariants.get(Rt);return xt===void 0?(xt=Ya(C,H,q),vt.programVariants.set(Rt,xt)):(vt.currentProgram=xt,vt.uniformsList=null,vt.outputColorSpace=K,vt.toneMapping=X),xt}function Xp(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=_a.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function qp(C,H){let q=Qt.get(C);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function cv(C,H,q,K,X){H.isScene!==!0&&(H=An),jt.resetTextureUnits();let vt=H.fog,Rt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,xt=z===null?B.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ue.workingColorSpace,Et=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ht=T.get(K.envMap||Rt,Et),Kt=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ce=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Nt=!!q.morphAttributes.position,oe=!!q.morphAttributes.normal,ze=!!q.morphAttributes.color,Te=ii;K.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Te=B.toneMapping);let Ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xn=Ce!==void 0?Ce.length:0,Dt=Qt.get(K),Bn=M.state.lights;if(le===!0&&(gn===!0||C!==J)){let Re=C===J&&K.id===L;et.setState(K,C,Re)}let ge=!1,Ar=!1;K.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Bn.state.version||X.isBatchedMesh&&Dt.batching===!1||!X.isBatchedMesh&&Dt.batching===!0||X.isBatchedMesh&&Dt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Dt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Dt.instancing===!1||!X.isInstancedMesh&&Dt.instancing===!0||X.isSkinnedMesh&&Dt.skinning===!1||!X.isSkinnedMesh&&Dt.skinning===!0||X.isInstancedMesh&&Dt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Dt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Dt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Dt.instancingMorph===!1&&X.morphTexture!==null||Dt.envMap!==Ht||K.fog===!0&&Dt.fog!==vt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==et.numPlanes||Dt.numIntersection!==et.numIntersection)||Dt.vertexAlphas!==Kt||Dt.vertexTangents!==ce||Dt.morphTargets!==Nt||Dt.morphNormals!==oe||Dt.morphColors!==ze||Dt.morphTargetsCount!==xn||Dt.numLightProbeGrids!==Kp(M.state.lightProbeGridArray)?ge=!0:(Dt.outputColorSpace!==xt||Dt.toneMapping!==Te)&&(Ar=!0):(ge=!0,Dt.__version=K.version);let Mn=Dt.currentProgram;(ge===!0||Ar===!0)&&(Mn=Ar===!0?lv(K,H,X,xt,Te):Ya(K,H,X),O&&K.isNodeMaterial&&O.onUpdateProgram(K,Mn,Dt));let bl=!1,bs=!1,vr=!1,fe=Mn.getUniforms(),un=Dt.uniforms;if(gt.useProgram(Mn.program)&&(bl=!0,bs=!0,vr=!0),K.id!==L&&(L=K.id,bs=!0),bl||J!==C){gt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),fe.setValue(Q,"projectionMatrix",C.projectionMatrix),fe.setValue(Q,"viewMatrix",C.matrixWorldInverse);let sn=fe.map.cameraPosition;sn!==void 0&&sn.setValue(Q,cn.setFromMatrixPosition(C.matrixWorld)),Pe.logarithmicDepthBuffer&&fe.setValue(Q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&fe.setValue(Q,"isOrthographic",C.isOrthographicCamera===!0),J!==C&&(J=C,bs=!0,vr=!0)}if(Dt.needsLights&&(Bn.state.sunShadowMap.length>0&&fe.setValue(Q,"sunShadowMap",Bn.state.sunShadowMap,jt),Bn.state.directionalShadowMap.length>0&&fe.setValue(Q,"directionalShadowMap",Bn.state.directionalShadowMap,jt),Bn.state.spotShadowMap.length>0&&fe.setValue(Q,"spotShadowMap",Bn.state.spotShadowMap,jt),Bn.state.pointShadowMap.length>0&&fe.setValue(Q,"pointShadowMap",Bn.state.pointShadowMap,jt)),X.isSkinnedMesh){fe.setOptional(Q,X,"bindMatrix"),fe.setOptional(Q,X,"bindMatrixInverse");let Re=X.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),fe.setValue(Q,"boneTexture",Re.boneTexture,jt))}X.isBatchedMesh&&(fe.setOptional(Q,X,"batchingTexture"),fe.setValue(Q,"batchingTexture",X._matricesTexture,jt),fe.setOptional(Q,X,"batchingIdTexture"),fe.setValue(Q,"batchingIdTexture",X._indirectTexture,jt),fe.setOptional(Q,X,"batchingColorTexture"),X._colorsTexture!==null&&fe.setValue(Q,"batchingColorTexture",X._colorsTexture,jt));let di=q.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&N.update(X,q,Mn),(bs||Dt.receiveShadow!==X.receiveShadow)&&(Dt.receiveShadow=X.receiveShadow,fe.setValue(Q,"receiveShadow",X.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(un.envMapIntensity.value=H.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Gb()),bs){if(fe.setValue(Q,"toneMappingExposure",B.toneMappingExposure),Dt.needsLights&&uv(un,vr),vt&&K.fog===!0&&pt.refreshFogUniforms(un,vt),pt.refreshMaterialUniforms(un,K,Z,lt,M.state.transmissionRenderTarget[C.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Re=b,sn=0;for(let Li of M.state.lightProbeGridArray)Li.texture!==null&&(Re.textures[sn]=Li.texture,Re.min[sn]=Li.boundingBox.min,Re.max[sn]=Li.boundingBox.max,Re.resolution[sn]=Li.resolution,Re.intensity[sn]=Li.intensity,sn++);for(let Li in Re)Re[Li].length=sn;un.probesSH.value=Re.textures,un.probesMin.value=Re.min,un.probesMax.value=Re.max,un.probesResolution.value=Re.resolution,un.probesIntensity.value=Re.intensity}_a.upload(Q,Xp(Dt),un,jt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(_a.upload(Q,Xp(Dt),un,jt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&fe.setValue(Q,"center",X.center),fe.setValue(Q,"modelViewMatrix",X.modelViewMatrix),fe.setValue(Q,"normalMatrix",X.normalMatrix),fe.setValue(Q,"modelMatrix",X.matrixWorld),K.uniformsGroups!==void 0){let Re=K.uniformsGroups;for(let sn=0,Li=Re.length;sn<Li;sn++){let jp=Re[sn];Ct.update(jp,Mn),Ct.bind(jp,Mn)}}return Mn}function uv(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function hv(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(C,H,q){let K=Qt.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Qt.get(C.texture).__webglTexture=H,Qt.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let q=Qt.get(C);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,q=0){z=C,P=H,U=q;let K=null,X=!1,vt=!1;if(C){let xt=Qt.get(C);if(xt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(Q.FRAMEBUFFER,xt.__webglFramebuffer),nt.copy(C.viewport),rt.copy(C.scissor),Mt=C.scissorTest,gt.viewport(nt),gt.scissor(rt),gt.setScissorTest(Mt),L=-1;return}else if(xt.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(xt.__hasExternalTextures)jt.rebindTextures(C,Qt.get(C.texture).__webglTexture,Qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Kt=C.depthTexture;if(xt.__boundDepthTexture!==Kt){if(Kt!==null&&Qt.has(Kt)&&(C.width!==Kt.image.width||C.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}let Et=C.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(vt=!0);let Ht=Qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ht[H])?K=Ht[H][q]:K=Ht[H],X=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?K=Qt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ht)?K=Ht[q]:K=Ht,nt.copy(C.viewport),rt.copy(C.scissor),Mt=C.scissorTest}else nt.copy(ot).multiplyScalar(Z).round(),rt.copy(Ot).multiplyScalar(Z).round(),Mt=Wt;if(q!==0&&(K=E),gt.bindFramebuffer(Q.FRAMEBUFFER,K)&&gt.drawBuffers(C,K),gt.viewport(nt),gt.scissor(rt),gt.setScissorTest(Mt),X){let xt=Qt.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+H,xt.__webglTexture,q)}else if(vt){let xt=H;for(let Et=0;Et<C.textures.length;Et++){let Ht=Qt.get(C.textures[Et]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Et,Ht.__webglTexture,q,xt)}}else if(C!==null&&q!==0){let xt=Qt.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,xt.__webglTexture,q)}L=-1};function Yp(C){let H=Qt.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=Pe.textureFormatReadable(C.format),H.__typeReadable=Pe.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,q,K,X,vt,Rt,xt=0){if(!(C&&C.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ht=gt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Et);try{let Kt=C.textures[xt],ce=Kt.format,Nt=Kt.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+xt);let oe=Yp(Kt);if(oe.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-K&&q>=0&&q<=C.height-X&&Q.readPixels(H,q,K,X,ft.convert(ce),ft.convert(Nt),vt)}finally{gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(C,H,q,K,X,vt,Rt,xt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(H>=0&&H<=C.width-K&&q>=0&&q<=C.height-X){let Ht=gt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Et);let Kt=C.textures[xt],ce=Kt.format,Nt=Kt.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+xt);let oe=Yp(Kt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ze),Q.bufferData(Q.PIXEL_PACK_BUFFER,vt.byteLength,Q.STREAM_READ),Q.readPixels(H,q,K,X,ft.convert(ce),ft.convert(Nt),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Ht);let Te=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await p0(Q,Te,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ze),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,vt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(ze),Q.deleteSync(Te),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,q=0){let K=Math.pow(2,-q),X=Math.floor(C.image.width*K),vt=Math.floor(C.image.height*K),Rt=H!==null?H.x:0,xt=H!==null?H.y:0;jt.setTexture2D(C,0),gt.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,q,0,0,Rt,xt,X,vt),gt.unbindTexture()},this.copyTextureToTexture=function(C,H,q=null,K=null,X=0,vt=0){let Rt,xt,Et,Ht,Kt,ce,Nt,oe,ze,Te=C.isCompressedTexture?C.mipmaps[vt]:C.image;if(q!==null)Rt=q.max.x-q.min.x,xt=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,Ht=q.min.x,Kt=q.min.y,ce=q.isBox3?q.min.z:0;else{let fe=Math.pow(2,-X);Rt=Math.floor(C.width*fe),xt=Math.floor(C.height*fe),C.isDataArrayTexture?Et=Te.depth:C.isData3DTexture?Et=Math.floor(Te.depth*fe):Et=1,Ht=0,Kt=0,ce=0}K!==null?(Nt=K.x,oe=K.y,ze=K.z):(Nt=0,oe=0,ze=0);let Ce=ft.convert(H.format),xn=ft.convert(H.type),Dt;H.isData3DTexture?(jt.setTexture3D(H,0),Dt=Q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(jt.setTexture2DArray(H,0),Dt=Q.TEXTURE_2D_ARRAY):(jt.setTexture2D(H,0),Dt=Q.TEXTURE_2D),gt.activeTexture(Q.TEXTURE0),gt.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,H.flipY),gt.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),gt.pixelStorei(Q.UNPACK_ALIGNMENT,H.unpackAlignment);let Bn=gt.getParameter(Q.UNPACK_ROW_LENGTH),ge=gt.getParameter(Q.UNPACK_IMAGE_HEIGHT),Ar=gt.getParameter(Q.UNPACK_SKIP_PIXELS),Mn=gt.getParameter(Q.UNPACK_SKIP_ROWS),bl=gt.getParameter(Q.UNPACK_SKIP_IMAGES);gt.pixelStorei(Q.UNPACK_ROW_LENGTH,Te.width),gt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Te.height),gt.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ht),gt.pixelStorei(Q.UNPACK_SKIP_ROWS,Kt),gt.pixelStorei(Q.UNPACK_SKIP_IMAGES,ce);let bs=C.isDataArrayTexture||C.isData3DTexture,vr=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let fe=Qt.get(C),un=Qt.get(H),di=Qt.get(fe.__renderTarget),Re=Qt.get(un.__renderTarget);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,di.__webglFramebuffer),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let sn=0;sn<Et;sn++)bs&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Qt.get(C).__webglTexture,X,ce+sn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Qt.get(H).__webglTexture,vt,ze+sn)),Q.blitFramebuffer(Ht,Kt,Ht+Rt,Kt+xt,Nt,oe,Nt+Rt,oe+xt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||Qt.has(C)){let fe=Qt.get(C),un=Qt.get(H);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,R),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,D);for(let di=0;di<Et;di++)bs?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,fe.__webglTexture,X,ce+di):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,fe.__webglTexture,X),vr?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,un.__webglTexture,vt,ze+di):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,un.__webglTexture,vt),X!==0?Q.blitFramebuffer(Ht,Kt,Ht+Rt,Kt+xt,Nt,oe,Nt+Rt,oe+xt,Q.COLOR_BUFFER_BIT,Q.NEAREST):vr?Q.copyTexSubImage3D(Dt,vt,Nt,oe,ze+di,Ht,Kt,Rt,xt):Q.copyTexSubImage2D(Dt,vt,Nt,oe,Ht,Kt,Rt,xt);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else vr?C.isDataTexture||C.isData3DTexture?Q.texSubImage3D(Dt,vt,Nt,oe,ze,Rt,xt,Et,Ce,xn,Te.data):H.isCompressedArrayTexture?Q.compressedTexSubImage3D(Dt,vt,Nt,oe,ze,Te.width,Te.height,Et,Ce,Te.data):Q.texSubImage3D(Dt,vt,Nt,oe,ze,Rt,xt,Et,Ce,xn,Te):C.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,vt,Nt,oe,Rt,xt,Ce,xn,Te.data):C.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,vt,Nt,oe,Te.width,Te.height,Ce,Te.data):Q.texSubImage2D(Q.TEXTURE_2D,vt,Nt,oe,Rt,xt,Ce,xn,Te);gt.pixelStorei(Q.UNPACK_ROW_LENGTH,Bn),gt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ge),gt.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ar),gt.pixelStorei(Q.UNPACK_SKIP_ROWS,Mn),gt.pixelStorei(Q.UNPACK_SKIP_IMAGES,bl),vt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&Q.generateMipmap(Dt),gt.unbindTexture()},this.initRenderTarget=function(C){Qt.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),gt.unbindTexture()},this.resetState=function(){P=0,U=0,z=null,gt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var nf=Math.PI/180,Tu=n=>n*n*n*(n*(6*n-15)+10),Ba=(n,t,e)=>n<t?t:n>e?e:n,Ji=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],Fo=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Ue=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Ta=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],fs=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},Iu=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function sf(n,t,e,i,s=0){let r=Math.cos(t),a=Math.sin(t),o=1/(n*a),l=e/(o*(1-i)),c=Math.round(l/1.5),u=l/c,d=6,h=x=>Ba(Math.min(x,1-x)/i,0,1),f=[],g=0,v=0,p=0,m=0;for(let x=0;x<c;x++){let _=Math.cos(g),b=Math.sin(g);f.push({p:[v,p,m],u:[-a*b,_,r*b],c:s*o*h(x/c)*r*r/a});for(let S=0;S<d;S++){let M=o*h((x+(S+.5)/d)/c)*u/d,A=g+M/2;g+=M,v+=(r*r+a*a*Math.cos(A))*u/d,p+=a*Math.sin(A)*u/d,m+=r*a*(1-Math.cos(A))*u/d}}return{pts:f,fin:[v,p,m],L:l}}var tg={};function kb(n,t){return tg["O"+n+"_"+t]||=(()=>{let e=.9,i=Math.PI/2;for(let s=0;s<40;s++){let r=(e+i)/2;sf(n,r,2*Math.PI,.2).fin[2]>t?e=r:i=r}return sf(n,(e+i)/2,2*Math.PI,.2)})()}function Qb(n,t,e){return tg["T"+n+"_"+t+"_"+e]||=(()=>{let i=t>1?.2:.3,s=t*2*Math.PI/(n*(1-i)),r=Ba(e*s,.3,.8);return sf(1/(s*r),Math.asin(r),t*2*Math.PI,i,1.4)})()}function Lr(n,t,e=[0,t,0],i=0){let s=[],r=[],a=e,o=i,l=0,c=h=>[Math.sin(h),0,Math.cos(h)],u=h=>[-Math.cos(h),0,Math.sin(h)],d=(h,f)=>s.push({p:h,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,cv:0,pz:l,...f});return n.forEach(([h,f,g,v],p)=>{if(r.push(s.length),l=p,h==="S"||h==="R"||h==="G"||h==="L"){let m=(h==="S"?g:{})||{},x=h==="S"?m.dy||0:g,_=Math.max(3,f),b=n[p-1],S=h==="G"?(2*b[2]/b[1]-x/_)*_/Math.PI:0,M=Math.max(2,Math.round(_/1.5)),A=a,y=c(o);for(let I=0;I<M;I++){let B=I/M,F=h==="R"?x*B*B:h==="L"?x*(2*B-B*B):h==="G"?x*B+Math.sin(Math.PI*B)*S:x*Tu(B);m.baches&&(F+=m.alto*.5*(1-Math.cos(2*Math.PI*m.baches*B))*Tu(Ba(Math.min(B,1-B)*m.baches,0,1))),d(Ji(Ji(A,y,_*B),[0,1,0],F),{gap:h==="G"?1:0,boost:m.turbo||0,rampa:h==="R"||h==="L"?1:0,malla:h==="G"||h==="L"&&_*B<84||h==="R"&&B>.7?1:0})}a=Ji(Ji(A,y,_),[0,1,0],x)}else if(h==="C"){let m=v||{},x=.24,_=g*nf,b=Math.sign(_),S=Math.abs(_)*f/(1-x),M=Math.round(S/1.5),A=S/M,y=6,I=a[1],B=E=>Ba(Math.min(E,1-E)/x,0,1)/f,F=a,O=o;for(let E=0;E<M;E++){let R=E/M;d([F[0],I+(m.dy||0)*Tu(R),F[2]],{boost:m.turbo||0,bank:b*(m.peralte||0)*nf*Tu(Ba(Math.min(R,1-R)/.3,0,1))});for(let D=0;D<y;D++){let P=(E+(D+.5)/y)/M,U=b*B(P)*A/y;O-=U/2,F=Ji(F,c(O),A/y),O-=U/2}}o=O,a=[F[0],I+(m.dy||0),F[2]]}else if(h==="O"||h==="T"){let m=h==="O"?kb(f,Math.abs(g)):Qb(f,Math.abs(g),v),x=Math.sign(g),_=c(o),b=u(o),S=a,M=A=>[_[0]*A[0]+b[0]*A[2]*x,A[1],_[2]*A[0]+b[2]*A[2]*x];for(let A of m.pts)d(Ji(S,M(A.p)),{up:M(A.u),loop:1,...h==="T"?{roll:1,cv:A.c}:{}});a=Ji(Ji(S,_,m.fin[0]),b,m.fin[2]*x)}}),{pts:s,p:a,yaw:o,bordes:r}}function rf(n,t,e,i,s,r,a=10.5+2,o=46){let{pts:l,N:c,length:u}=n,d=a*a;for(let h=0;h<c;h+=2){let f=l[h],g=f.p[0]-t,v=f.p[2]-e;if(g*g+v*v>d)continue;let p=Math.abs(f.s-r);if(n.abierta||(p=Math.min(p,u-p)),p>o&&s>f.p[1]-2.6&&i<f.p[1]+7)return!0}return!1}function Os(n=Iu,t=14){n=n.map(h=>h.map(f=>typeof f=="object"?{...f}:f));let e=n.some(h=>h[2]&&h[2].meta);if(!e){let h=n.findIndex(p=>p[2]&&p[2].x),f=n.findIndex(p=>p[2]&&p[2].y),g=n.findIndex(p=>p[2]&&p[2].cierra),v=n.reduce((p,m)=>p+(m[0]==="C"?m[2]:0),0);if(Math.abs(v)!==360)throw new Error("el circuito gira "+v+"\xB0");if(h>=0&&f>=0){let p=m=>n.slice(0,m).reduce((x,_)=>x-(_[0]==="C"?_[2]*nf:0),0);for(let m=0;m<3;m++){let x=Lr(n,t).p,_=p(h),b=p(f),S=Math.sin(_)*Math.cos(b)-Math.sin(b)*Math.cos(_);n[h][1]+=(-x[0]*Math.cos(b)+x[2]*Math.sin(b))/S,n[f][1]+=(-Math.sin(_)*x[2]+Math.cos(_)*x[0])/S}g>=0&&(n[g][2].dy=(n[g][2].dy||0)+t-Lr(n,t).p[1])}}let{pts:i,p:s,bordes:r}=Lr(n,t),a=i.length,o=e?h=>i[h<0?0:h>=a?a-1:h]:h=>i[(h+a)%a],l=0;i.forEach((h,f)=>{h.t=fs(Fo(o(f+1).p,o(f-1).p));let g=h.up||[0,1,0];if(g=fs(Ji(g,h.t,-Ue(g,h.t))),h.bank){let v=Ta(h.t,g);g=fs(Ji([g[0]*Math.cos(h.bank),g[1]*Math.cos(h.bank),g[2]*Math.cos(h.bank)],v,Math.sin(h.bank)))}h.up=g,h.r=fs(Ta(h.t,g)),h.s=l,h.len=Math.hypot(...Fo(o(f+1).p,h.p))||1.5,l+=h.len}),i.forEach((h,f)=>{let g=o(f-1),v=o(f+1),p=g.len+h.len,m=Fo(v.t,g.t);h.kr=Ue(m,h.r)/p,h.ku=Ue(m,h.up)/p,h.tw=Ue(Fo(v.r,g.r),h.up)/p,h.dcv=(v.cv-g.cv)/p});let c=n.findIndex(h=>h[2]&&h[2].meta),u={pts:i,length:l,N:a,layout:n,bordes:r,abierta:e,y0:t,error:e?0:Math.hypot(...Fo(s,[0,t,0]))};u.s0=e?26:6,u.meta=e?i[r[c]].s:l;let d=Math.max(2,Math.min(4,Math.round((u.meta-u.s0)/850)));u.cps=[];for(let h=1;h<=d;h++){let f=u.s0+(u.meta-u.s0)*h/(d+1),g=i.findIndex(v=>v.s>=f);for(let v=0;v<200;v++){let p=[i[g+v],i[g-v]].find(m=>m&&!m.gap&&!m.loop&&!m.rampa&&!m.malla&&m.s>80&&m.s<u.meta-80&&!rf(u,m.p[0],m.p[2],m.p[1]-1,m.p[1]+14,m.s,25,60));if(p){u.cps.push(p.s);break}}}return u.cps=u.cps.filter((h,f,g)=>!f||h-g[f-1]>120),u}var af=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,cv:0,dcv:0});function eg(n,t,e,i){let{pts:s,N:r}=n,a=s[t],o=s[t+1<r?t+1:n.abierta?r-1:0],l=a.len,c=e*e,u=c*e,d=2*u-3*c+1,h=(u-2*c+e)*l,f=3*c-2*u,g=(u-c)*l,v=1-e,p=i.p,m=i.t,x=i.up,_=i.r;p[0]=a.p[0]*d+a.t[0]*h+o.p[0]*f+o.t[0]*g,p[1]=a.p[1]*d+a.t[1]*h+o.p[1]*f+o.t[1]*g,p[2]=a.p[2]*d+a.t[2]*h+o.p[2]*f+o.t[2]*g;let b=a.t[0]*v+o.t[0]*e,S=a.t[1]*v+o.t[1]*e,M=a.t[2]*v+o.t[2]*e,A=1/(Math.sqrt(b*b+S*S+M*M)||1);m[0]=b*A,m[1]=S*A,m[2]=M*A,b=a.up[0]*v+o.up[0]*e,S=a.up[1]*v+o.up[1]*e,M=a.up[2]*v+o.up[2]*e;let y=b*m[0]+S*m[1]+M*m[2];b-=m[0]*y,S-=m[1]*y,M-=m[2]*y,A=1/(Math.sqrt(b*b+S*S+M*M)||1),x[0]=b*A,x[1]=S*A,x[2]=M*A,_[0]=m[1]*x[2]-m[2]*x[1],_[1]=m[2]*x[0]-m[0]*x[2],_[2]=m[0]*x[1]-m[1]*x[0];let I=i.n;return I[0]=x[0],I[1]=x[1],I[2]=x[2],i.i=t,i.k=e,i.s=a.s+l*e,i.d=i.h=0,i.kr=a.kr*v+o.kr*e,i.ku=a.ku*v+o.ku*e,i.tw=a.tw*v+o.tw*e,i.gap=a.gap,i.boost=a.boost,i.loop=a.loop,i.rampa=a.rampa,i.malla=a.malla,i.roll=a.roll,i.cv=a.cv*v+o.cv*e,i.dcv=a.dcv*v+o.dcv*e,i}function wi(n,t,e=af()){let{pts:i,N:s,length:r}=n;t=n.abierta?Ba(t,0,r-.01):(t%r+r)%r;let a=Math.min(s-1,Math.floor(t/r*s));for(;a>0&&i[a].s>t;)a--;for(;a<s-1&&i[a+1].s<=t;)a++;return eg(n,a,Math.min(1,(t-i[a].s)/i[a].len),e)}function Nr(n,t,e,i=af()){let{pts:s,N:r,abierta:a}=n,o=e|0,l,c,u,d,h,f=0,g=0;for(let A=0;A<80;A++){if(l=s[o],c=s[o+1<r?o+1:a?r-1:0],u=t[0]-c.p[0],d=t[1]-c.p[1],h=t[2]-c.p[2],g=u*c.t[0]+d*c.t[1]+h*c.t[2],g>0){if(a&&o>=r-2){f=1,g=0;break}o=o+1<r?o+1:0;continue}if(u=t[0]-l.p[0],d=t[1]-l.p[1],h=t[2]-l.p[2],f=u*l.t[0]+d*l.t[1]+h*l.t[2],f<0){if(a&&o<=0){f=0,g=-1;break}if(o=o>0?o-1:r-1,A>40)break;continue}break}let v=f/(f-g||1);eg(n,o,v>=0?Math.min(v,1):0,i);let p=t[0]-i.p[0],m=t[1]-i.p[1],x=t[2]-i.p[2],_=i.r,b=i.up,S=i.t;if(i.d=p*_[0]+m*_[1]+x*_[2],i.h=p*b[0]+m*b[1]+x*b[2],i.cv||i.dcv){let A=i.d,y=i.cv*A,I=y*A/2,B=-(A*i.tw+i.dcv*A*A/2+y*i.tw*I)/Math.max(.4,1-i.kr*A-i.ku*I),F=1/Math.sqrt(1+y*y+B*B);i.h=(i.h-I)/Math.sqrt(1+y*y);for(let O=0;O<3;O++)i.n[O]=(b[O]-_[O]*y+S[O]*B)*F;return i}let M=-i.d*i.tw/Math.max(.4,1-i.kr*i.d);if(Math.abs(M)>1e-5){u=b[0]+S[0]*M,d=b[1]+S[1]*M,h=b[2]+S[2]*M;let A=1/Math.sqrt(u*u+d*d+h*h);i.n[0]=u*A,i.n[1]=d*A,i.n[2]=h*A}return i}var Ia=af;var Ru=n=>t=>{let e=n.length-1;if(t<=n[0][0])return n[0][1];if(t>=n[e][0])return n[e][1];for(e=1;t>n[e][0];)e++;let[i,s]=n[e-1],[r,a]=n[e];return s+(a-s)*(t-i)/(r-i)},ng=n=>t=>{let e=n.length-1;for(;e&&t<n[e][0];)e--;return n[e][1]},Ut={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},Vb=Ru(Ut.lado),ig=Ru(Ut.gira),Jb=ng(Ut.motor),Wb=ng(Ut.pared),Kb=Ru(Ut.atras),Xb=Ru(Ut.carga),of=3.6,qb=(n,t)=>n>t?t:n<-t?-t:n,Yb=n=>Xb(1-Math.max(0,Ut.extiende-n/Ut.muelle)/Ut.recorre),Du=n=>2*Ut.palanca*ig(n*of)/(4*Ut.palanca*Ut.palanca*Ut.par*Ut.rigidez)*Math.sin(Math.min(1,n/Ut.despacio)*Math.PI/2),lf=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function jb(n,t,e,i,s,r){let a=(n.reversa?i:e)>.1;if(n.espera>0&&(n.espera-=r),!s||n.espera>0)n.rpm+=(a?6e3:-3e3)*r;else{let o=Math.abs(t)*Ut.rel[1];if(n.modo===2?a&&t<3&&t>-2?n.rpm+=1e4*r:(n.rpm-=4e3*r,n.rpm<=o&&(n.rpm=o,n.modo=0)):(n.embrague=n.traza&&a?Math.min(1.15,n.embrague+(1.15-n.embrague)*.3*r):1,o=!n.reversa==!n.marcha?0:Math.abs(t)*n.embrague*Ut.rel[n.marcha],o<=n.rpm?(n.rpm-=(a?n.traza?3e3:17e3:4e3)*r,n.rpm<o&&(n.modo=0)):(n.rpm+=11500*r,n.rpm>o&&(n.modo=0)),a&&!n.reversa&&!n.modo&&t>-2&&t<3&&(n.modo=2,n.marcha||(n.marcha=1,n.espera=.025))),n.modo<2){let l=c=>{n.marcha=c,n.modo=1,n.espera=.025};n.reversa?n.marcha&&(n.modo=1,n.rpm<1e3&&l(0)):n.marcha?o>Ut.sube[n.marcha]*Ut.rpm?l(n.marcha+1):n.marcha>1&&o<Ut.baja[n.marcha]*Ut.rpm&&l(n.marcha-1):(n.modo=1,n.rpm<1e3&&l(1))}}n.rpm=n.rpm<0?0:n.rpm>Ut.rpm?Ut.rpm:n.rpm}var Hs=[0,0,0];function cf(n,t,e,i,s,r,a,o,l,c=1,u=1){let d=o[0]+o[1]+o[2]+o[3]>0;if(jb(n,t,r,a,d,l),Hs[0]=Hs[1]=Hs[2]=0,!d)return n.traza=0,n.exige=0,n.frenoF=0,Hs;let h=t*of,f=Math.hypot(t,e),g=Vb(h),v=s*Math.asin(1/(Math.abs(t)*Ut.dir1+Ut.dir0)),p=Math.cos(v),m=Math.sin(v),x=0,_=0,b=0,S=0,M=0,A=0,y=0,I=0;for(let z=0;z<4;z++){if(!(o[z]>0)){n.desl[z]=0;continue}let L=z<2,J=L?e*p-t*m:e,nt=-Ut.rigidez*J,rt=g*c*Yb(o[z])*(n.desl[z]?Ut.desliza*(a>.1?Ut.bloquea:1):1),Mt=nt;n.desl[z]=0,Math.abs(nt)>rt&&(n.desl[z]=x=1,Mt=(1-Ut.sobra)*(nt>0?rt:-rt)+Ut.sobra*nt),rt>0&&(M=Math.max(M,Math.abs(nt)/rt)),y+=L?Mt*p:Mt,L&&(A-=Mt*m)}let B=f<.7?0:f<Ut.despacio?Math.sin(f/Ut.despacio*Math.PI/2):1,F=n.reversa?-1:1;for(let z of[Ut.palanca,-Ut.palanca]){let L=-Ut.rigidez*(e+i*z);Math.abs(L)>g&&(_+=2*Math.abs(L),b+=2*g,S=1),I+=2*z*(Ut.par*L+(z>0?F*B*s*ig(h):0))}a>.1&&t<Ut.vReversa&&Math.abs(e)<2&&(n.reversa=1),r>.1&&(t>-.6||Math.abs(e)>2)&&(n.reversa=0),r<.1&&a<.1&&(n.reversa=t>0||Math.abs(t)<2?0:1),t>0&&n.turboT>0&&(n.reversa=0);let O=b?qb((_-b)/b,1):0,E=n.reversa?Kb(h):Jb(h),R=n.modo===1?0:O*Ut.patina+(1-O)*E;A+=(n.turboT>0?Ut.turbo*E:0)*u+(n.reversa?-a:r)*R*u;let D=0,P=Math.abs(t),U=t>0?a:r>.1?r:0;if(U>0&&P>0&&!(n.reversa&&t<=0&&!r)){D=(Ut.freno1*P+Ut.freno0)*U;for(let L of n.desl)L&&(D*=Ut.porRueda);let z=(t>0?Ut.freno:Ut.frenoAtras)*(x?2:1);D>z&&(D=z,S=1,n.desl[0]=n.desl[1]=n.desl[2]=n.desl[3]=1),D=Math.min(D,P/l),A-=Math.sign(t)*D*u}return n.traza=S,n.exige=M,n.frenoF=D,Hs[0]=A,Hs[1]=y,Hs[2]=I*Ut.inercia,Hs}function sg(n,t,e,i){if(t<.001)return 0;let s=0;return(n.reversa?i:e)<.001&&(s+=Ut.suelto0/t+Ut.suelto1),n.paredT>0&&(s+=Wb(t*of)/t),s}var Qs=1/240,cg=30,Zb=25,te={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},zs=(n,t,e)=>n<t?t:n>e?e:n,$b=(n,t,e)=>n+(t-n)*e,Lu=[[1,1],[-1,1],[1,-1],[-1,-1]],ug=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],hg=te.hc+cg/(4*te.k+1);function Fr(n,t=n.s0??6,e=0){let i={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:t,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:lf(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:t,v:30},segT:0,q2:null,T:Ia(),W:Ia()};return Fu(n,i,t,0,e),i}function Fu(n,t,e,i,s){let r=wi(n,e);for(let a=0;a<3;a++)t.p[a]=r.p[a]+r.r[a]*i+r.up[a]*te.hc,t.v[a]=r.t[a]*s,t.w[a]=0;t.f=r.t.slice(),t.u=r.up.slice(),t.l=Ta(t.u,t.f),t.q=tw(t.l,t.u,t.f),t.i=r.i,t.s=e,t.d=i,t.n=r.up.slice(),t.np=null,t.suelo=4,t.air=!1,t.airT=0,t.dr=t.drOn=0,t.boostT=0,t.st=0,t.vel=s,t.fuera=t.volcado=t.parado=0,t.comp=[.06,.06,.06,.06],t.sTot=t.sTot??e,t.q2=r,t.aireG=0,t.e=lf();for(let a of[2,3,4,5])s*Ut.rel[a-1]>Ut.sube[a-1]*Ut.rpm&&(t.e.marcha=a);t.e.rpm=s*Ut.rel[t.e.marcha],t.marcha=t.e.marcha,t.cambio=0}function tw(n,t,e){let i=n[0]+t[1]+e[2],s,r,a,o,l;return i>0?(l=.5/Math.sqrt(i+1),o=.25/l,s=(t[2]-e[1])*l,r=(e[0]-n[2])*l,a=(n[1]-t[0])*l):n[0]>t[1]&&n[0]>e[2]?(l=2*Math.sqrt(1+n[0]-t[1]-e[2]),o=(t[2]-e[1])/l,s=.25*l,r=(t[0]+n[1])/l,a=(e[0]+n[2])/l):t[1]>e[2]?(l=2*Math.sqrt(1+t[1]-n[0]-e[2]),o=(e[0]-n[2])/l,s=(t[0]+n[1])/l,r=.25*l,a=(e[1]+t[2])/l):(l=2*Math.sqrt(1+e[2]-n[0]-t[1]),o=(n[1]-t[0])/l,s=(e[0]+n[2])/l,r=(e[1]+t[2])/l,a=.25*l),[s,r,a,o]}function rg(n){let[t,e,i,s]=n.q;n.l[0]=1-2*(e*e+i*i),n.l[1]=2*(t*e+s*i),n.l[2]=2*(t*i-s*e),n.u[0]=2*(t*e-s*i),n.u[1]=1-2*(t*t+i*i),n.u[2]=2*(e*i+s*t),n.f[0]=2*(t*i+s*e),n.f[1]=2*(e*i-s*t),n.f[2]=1-2*(t*t+e*e)}function ag(n,t,e,i){let[s,r,a,o]=n.q,l=t/2,c=e/2,u=i/2,d=s+l*o+c*a-u*r,h=r+c*o+u*s-l*a,f=a+u*o+l*r-c*s,g=o-l*s-c*r-u*a,v=1/Math.hypot(d,h,f,g);n.q[0]=d*v,n.q[1]=h*v,n.q[2]=f*v,n.q[3]=g*v}function ew(n,t,e,i){let s=(t*n.l[0]+e*n.l[1]+i*n.l[2])/te.Ix,r=(t*n.u[0]+e*n.u[1]+i*n.u[2])/te.Iy,a=(t*n.f[0]+e*n.f[1]+i*n.f[2])/te.Iz;n.w[0]+=s*n.l[0]+r*n.u[0]+a*n.f[0],n.w[1]+=s*n.l[1]+r*n.u[1]+a*n.f[1],n.w[2]+=s*n.l[2]+r*n.u[2]+a*n.f[2]}function ks(n,t,e,i,s,r=1){n.v[0]+=e,n.v[1]+=i,n.v[2]+=s,ew(n,(t[1]*s-t[2]*i)*r,(t[2]*e-t[0]*s)*r,(t[0]*i-t[1]*e)*r)}function Nu(n,t,e){let i=n.w[0]+n.wt[0],s=n.w[1]+n.wt[1],r=n.w[2]+n.wt[2];return(n.v[0]+s*t[2]-r*t[1])*e[0]+(n.v[1]+r*t[0]-i*t[2])*e[1]+(n.v[2]+i*t[1]-s*t[0])*e[2]}function uf(n,t,e){let i=t[1]*e[2]-t[2]*e[1],s=t[2]*e[0]-t[0]*e[2],r=t[0]*e[1]-t[1]*e[0],a=i*n.l[0]+s*n.l[1]+r*n.l[2],o=i*n.u[0]+s*n.u[1]+r*n.u[2],l=i*n.f[0]+s*n.f[1]+r*n.f[2];return 1+a*a/te.Ix+o*o/te.Iy+l*l/te.Iz}var Po=(n,t,e,i)=>[n.l[0]*t+n.u[0]*e+n.f[0]*i,n.l[1]*t+n.u[1]*e+n.f[1]*i,n.l[2]*t+n.u[2]*e+n.f[2]*i],og=(n,t,e)=>n<t?0:n>e?1:1-Math.cos((n-t)/(e-t)*Math.PI/2),Gs=10.5,si=[0,0,0];function Pu(n,t,e,i=Qs){if(t.done)return;Gs=n.half||10.5,t.t+=i,t.hit=0,t.landed=0,t.raspa=Math.max(0,t.raspa-i*8);let s=zs(+e.steer||0,-1,1),r=Ut.volante*i;t.st+=zs(s-t.st,-r,r),t.gas=e.gas,t.brake=e.brake,rg(t);let a=Nr(n,t.p,t.i,t.T);t.i=a.i,t.q2=a,t.h=a.h,t.d=a.d;let o=a.s-t.s;n.abierta||(o<-n.length/2&&(o+=n.length),o>n.length/2&&(o-=n.length)),t.s=a.s,t.sTot+=o;let l=a.n,c=t.suelo>=2;t.n=l;let u=0;if(t.wt[0]=t.wt[1]=t.wt[2]=0,c&&t.np){let _=t.np[1]*l[2]-t.np[2]*l[1],b=t.np[2]*l[0]-t.np[0]*l[2],S=t.np[0]*l[1]-t.np[1]*l[0],M=Ue(t.np,l);if(Math.abs(_)+Math.abs(b)+Math.abs(S)>1e-9&&M>.5){let A=1/(1+M),y=F=>{let O=b*F[2]-S*F[1],E=S*F[0]-_*F[2],R=_*F[1]-b*F[0];return[F[0]+O+A*(b*R-S*E),F[1]+E+A*(S*O-_*R),F[2]+R+A*(_*E-b*O)]},I=y(t.v);u=((I[0]-t.v[0])*l[0]+(I[1]-t.v[1])*l[1]+(I[2]-t.v[2])*l[2])/i,t.v=I,t.w=y(t.w),ag(t,_,b,S),rg(t),t.wt[0]=_/i,t.wt[1]=b/i,t.wt[2]=S/i;let B=-zs(u,-1e9,te.cargaMax)*i;t.v[0]+=l[0]*B,t.v[1]+=l[1]*B,t.v[2]+=l[2]*B}}t.nc=u,t.np=c?[l[0],l[1],l[2]]:null,t.v[1]-=(t.suelo?cg:Zb)*i,t.vel=Math.hypot(t.v[0],t.v[1],t.v[2]);let d=0,h=[],f=t.comp.slice();for(let _=0;_<4;_++){let b=Po(t,Lu[_][0]*te.via,0,Lu[_][1]*te.a);si[0]=t.p[0]+b[0],si[1]=t.p[1]+b[1],si[2]=t.p[2]+b[2];let S=Nr(n,si,t.i,t.W),M=Ue(t.u,S.n),A=-1;if(!S.gap&&Math.abs(S.d)<Gs+.4&&S.h>-.9&&M>.35&&(A=hg-S.h/M),A>0){d++;let y=a.loop?l:S.n,I=Nu(t,b,S.n),B=Math.max(0,te.k*Math.min(A,te.tope)+te.k3*Math.pow(Math.min(A,te.tope),3)*.5-(I<0?te.cb:te.cr)*I);ks(t,b,y[0]*B*i,y[1]*B*i,y[2]*B*i),t.carga[_]+=(B-t.carga[_])*Math.min(1,i*45),A>te.tope&&h.push([b,S.n.slice(),A-te.tope,uf(t,b,S.n),y===l?l.slice():null])}else t.carga[_]*=Math.max(0,1-i*30);t.toca[_]=A>0?1:0,t.comp[_]=zs(A,-.06,te.tope+.02)}let g=t.air;t.suelo=d,t.air=d===0,t.air&&(t.airT+=i),d>=1?iw(t,e,a,i):sw(t,e,i);let v=Math.min(1,sg(t.e,t.vel,e.gas,e.brake)*i);t.v[0]-=t.v[0]*v,t.v[1]-=t.v[1]*v,t.v[2]-=t.v[2]*v,t.e.turboT=Math.max(0,t.e.turboT-i),t.e.paredT=Math.max(0,t.e.paredT-i),t.boostT=t.e.turboT,g&&!t.air&&t.airT>.12&&(t.landed=Math.max(t.landed,-Ue(t.v,l)));let p=-Ue(t.v,l);for(let _=0;_<5&&h.length;_++)for(let[b,S,M,A,y]of h){let I=Nu(t,b,S),B=Math.min(2.5,M*14);if(I<B){let F=(B-I)/A,O=y||S;ks(t,b,O[0]*F,O[1]*F,O[2]*F)}}h.length&&p>6&&(t.landed=Math.max(t.landed,p)),t.air||(t.airT=0),(Ue(t.u,l)<.75||t.air)&&rw(n,t,i),aw(n,t,a,i);let m=Math.hypot(t.w[0],t.w[1],t.w[2]);if(m>9)for(let _=0;_<3;_++)t.w[_]*=9/m;for(let _=0;_<3;_++)t.p[_]+=t.v[_]*i;ag(t,t.w[0]*i,t.w[1]*i,t.w[2]*i),ow(n,t,e,a,i);let x=n.meta??n.length;t.sTot>=x&&(t.done=!0,t.t-=(t.sTot-x)/Math.max(5,Ue(t.v,a.t)))}var nw=(n,t,e)=>{n.w[0]-=t[0]*e,n.w[1]-=t[1]*e,n.w[2]-=t[2]*e},lg=[0,0,0,0];function iw(n,t,e,i){let s=e.n,r=n.e,a=Ue(n.f,s),o=fs([n.f[0]-s[0]*a,n.f[1]-s[1]*a,n.f[2]-s[2]*a]),l=Ta(o,s),c=Ue(n.v,o),u=Ue(n.v,l),d=-Ue(n.w,s),h=Math.hypot(c,u),f=t.brake>.1;e.boost&&Math.abs(e.d)<6&&c>0&&(r.turboT=Ut.turboT);for(let I=0;I<4;I++)lg[I]=n.toca[I]?Math.max(.01,n.carga[I]):0;let g=Math.abs(n.u[1]),v=cf(r,c,u,d,n.st,t.gas,t.brake,lg,i,og(g,.3,.7),og(g,.4,.7)),p=v[0],m=v[1],x=v[2],_=Du(h);n.amax=Math.max(8,h*_);let b=-te.bajaD,S=-te.bajaF,M=p*i,A=m*i;ks(n,[s[0]*S,s[1]*S,s[2]*S],o[0]*M,o[1]*M,o[2]*M),ks(n,[s[0]*b,s[1]*b,s[2]*b],l[0]*A,l[1]*A,l[2]*A),nw(n,s,x*i);let y=r.desl[0]+r.desl[1]+r.desl[2]+r.desl[3]>1&&h>8?zs(Math.abs(u)/7,0,1):0;n.frenoD=f?n.frenoD+i:0,n.beta=h>3?Math.atan2(u,c):0,n.giro=n.aireG=d,n.dr+=(y-n.dr)*Math.min(1,i*14),n.drOn=y>.15?1:0,n.patina[0]=n.patina[1]=r.exige,n.delta+=(n.st*$b(.46,.17,Math.min(1,h/60))-n.delta)*Math.min(1,i*30),n.marcha=Math.max(1,r.marcha),n.cambio=r.modo===1?1:0,n.rpm=r.rpm/Ut.rpm}function sw(n,t,e){let i=n.e;cf(i,n.vel,0,0,0,t.gas,t.brake,[0,0,0,0],e),n.marcha=Math.max(1,i.marcha),n.cambio=0,n.rpm=i.rpm/Ut.rpm;let s=Ue(n.w,n.l),r=-Ue(n.w,n.u),a=Ue(n.w,n.f),o=1,l=n.st;l*n.aireG>1e-4&&Math.abs(r)<3.14?r=n.aireG:(Math.abs(l)>.01&&Math.abs(n.aireG)>.001&&(o=3),n.aireG=r),t.brake>.01&&s>0&&(s=0);let c=o*(te.aire1+te.aire2*Math.hypot(s,r,a))*e;s-=s*c/te.Ix,r-=l*n.aireG>1e-4&&o===1?0:r*c/te.Iy,a-=a*c/te.Iz;for(let u=0;u<3;u++)n.w[u]=n.l[u]*s-n.u[u]*r+n.f[u]*a,n.v[u]*=1-te.aireV*e;n.frenoD=t.brake>.1?n.frenoD+e:0,n.giro=r,n.dr=Math.max(0,n.dr-e*2),n.drOn=0,n.patina[0]=n.patina[1]=0,n.beta=0}function rw(n,t,e){for(let[i,s]of ug)for(let r of[-.28,.55]){let a=Po(t,i*.85,r,s);si[0]=t.p[0]+a[0],si[1]=t.p[1]+a[1],si[2]=t.p[2]+a[2];let o=Nr(n,si,t.i,t.W);if(o.gap||o.h>0||o.h<-1.1||Math.abs(o.d)>Gs+.3)continue;let l=Nu(t,a,o.n),c=Math.min(3,-o.h*12);if(l>=c)continue;let u=(c-l)/uf(t,a,o.n);ks(t,a,o.n[0]*u,o.n[1]*u,o.n[2]*u,te.giroGolpe);let d=[t.v[0]-o.n[0]*l,t.v[1]-o.n[1]*l,t.v[2]-o.n[2]*l],h=Math.hypot(...d)||1,f=-Math.min(te.roceGolpe*u,h*.3)/h;ks(t,a,d[0]*f,d[1]*f,d[2]*f,te.giroGolpe),t.landed=Math.max(t.landed,-l),t.raspa=Math.max(t.raspa,.5)}}function aw(n,t,e,i){if(e.gap&&!e.malla||Math.abs(e.d)<Gs-2.9||Math.abs(e.d)>Gs+.6)return;let s=Gs-.05;for(let r=0;r<2;r++)for(let[a,o]of ug){let l=Po(t,a,-.1,o);si[0]=t.p[0]+l[0],si[1]=t.p[1]+l[1],si[2]=t.p[2]+l[2];let c=Nr(n,si,t.i,t.W),u=Math.abs(c.d)-s;if(u<=0||u>2.6||c.gap&&!c.malla||c.h<(c.malla?-2:-.8)||c.h>(c.malla?7.5:2.6))continue;let d=-Math.sign(c.d),h=[c.r[0]*d,c.r[1]*d,c.r[2]*d],f=Nu(t,l,h);if(!r){let g=Math.min(u,.5)*.25;for(let v=0;v<3;v++)t.p[v]+=h[v]*g}if(f<0){if(c.malla&&t.air){t.raspa=1,t.raspaLado=Math.sign(c.d);for(let m=0;m<3;m++)t.v[m]-=h[m]*f,t.w[m]*=.8;continue}let g=-f/uf(t,l,h);ks(t,l,h[0]*g,h[1]*g,h[2]*g,te.giroGolpe);let v=Ue(t.v,c.t),p=-Math.sign(v)*Math.min(Math.abs(v),te.roceGolpe*g);ks(t,l,c.t[0]*p,c.t[1]*p,c.t[2]*p,te.giroGolpe),c.malla||(t.e.paredT=Ut.paredT),-f>1.2&&(t.hit=Math.max(t.hit,-f)),t.raspa=1,t.raspaLado=Math.sign(c.d)}}}function ow(n,t,e,i,s){t.suelo===4&&!i.loop&&!i.gap&&!i.rampa&&Math.abs(t.d)<Gs-1.5&&t.v[0]*i.t[0]+t.v[1]*i.t[1]+t.v[2]*i.t[2]>12&&(t.segT+=s,t.segT>.25&&(t.segT=0,t.seguro={s:t.s,v:t.vel})),t.fuera=i.h<-4||Math.abs(i.d)>Gs+9||t.p[1]<-4.3?t.fuera+s:0,t.volcado=!t.air&&t.suelo<3||Ue(t.u,i.n)<.2&&i.h<1.6?t.volcado+s:0,t.parado=t.vel<2.5&&t.t>1.5&&e.gas>.3&&!t.air?t.parado+s:0,(t.fuera>.3||t.volcado>1.3||t.airT>4.5)&&lw(n,t)}function lw(n,t){let e=Math.max(6,t.seguro.s-45),i=wi(n,e).i,s=zs(t.seguro.v*.8,25,62);for(let o=0;o<110;o++){let l=n.pts[n.abierta?Math.min(i+o,n.N-1):(i+o)%n.N];if(l.gap||l.loop){s=Math.max(s,64);break}}let r=t.sTot-t.s,a=e-t.s;n.abierta||(a>n.length/2&&(a-=n.length),a<-n.length/2&&(a+=n.length)),Fu(n,t,e,0,s),t.sTot=r+(e-a)+a,t.fell++}function hf(n,t){let e=Po(n,Lu[t][0]*te.via,-(hg-Math.max(0,n.comp[t])),Lu[t][1]*te.a);return[n.p[0]+e[0],n.p[1]+e[1],n.p[2]+e[2]]}var df=(n,t,e,i)=>{let s=Po(n,t,e,i);return[n.p[0]+s[0],n.p[1]+s[1],n.p[2]+s[2]]};function Ra(n,t=()=>0,e=1){let i=n.N,s=n.abierta?l=>l<0?0:l>=i?i-1:l:l=>(l+i)%i,r=n.pts.map(l=>{let c=t(l.s);return[l.p[0]+l.r[0]*c,l.p[1]+l.r[1]*c,l.p[2]+l.r[2]*c]}),a=n.pts.map((l,c)=>{let d=r[s(c-5)],h=r[c],f=r[s(c+5)],g=fs([h[0]-d[0],h[1]-d[1],h[2]-d[2]]),v=fs([f[0]-h[0],f[1]-h[1],f[2]-h[2]]),p=(Math.hypot(h[0]-d[0],h[1]-d[1],h[2]-d[2])+Math.hypot(f[0]-h[0],f[1]-h[1],f[2]-h[2]))/2;return Ue([v[0]-g[0],v[1]-g[1],v[2]-g[2]],l.r)/p}),o=n.pts.map((l,c)=>{let u=Math.abs(a[c]);if(l.loop||l.gap||u<1e-4)return 150;let d=14;for(;d<150&&d*u<Du(d)*e*.97;)d++;return d});for(let l=0;l<2;l++)for(let c=i-1;c>=0;c--){let u=o[s(c+1)];o[c]=Math.min(o[c],Math.sqrt(u*u+80*n.pts[c].len))}return{d:n.pts.map(l=>t(l.s)),kap:a,vm:o}}function Da(n,t,e){let i=Math.max(t.vel,8),s=6+i*.2,r=wi(n,t.s+s),a=r.i,o=e?e.d[a]:0,l=[r.p[0]+r.r[0]*o-t.p[0],r.p[1]+r.r[1]*o-t.p[1],r.p[2]+r.r[2]*o-t.p[2]],c=t.q2,u=Ta(fs(t.v[0]||t.v[1]||t.v[2]?t.v:t.f),c.n),d=Math.hypot(...l)||1,h=Ue(l,u);if(c.loop||r.loop){let p=Math.atan2(Ue(t.v,c.r),Ue(t.v,c.t));d=s,h=(o-t.d)*Math.cos(p)-s*Math.sin(p)+c.kr*s*s/2}let f=2*i*zs(h/d,-1,1)/d,g=zs((f+(f-t.giro)*.7)/Math.max(.3,Du(i)),-1,1),v=t.vel-(e?e.vm[Math.min(n.N-1,t.i+2)]:200);return{steer:Math.abs(g)<.015?0:g,gas:v>.8?0:1,brake:v>3?1:0,digital:!1}}var Ws={salida:"Salida",recta:"Recta",turbo:"Turbo",rapida:"Curva r\xE1pida",curva:"Curva",media:"Curva",horquilla:"Horquilla",bol:"Peralte",espiral:"Espiral",chicane:"Chicane",eses:"Eses",cuesta:"Cuesta",cresta:"Cresta",baches:"Baches",salto:"Salto",gran:"Gran salto",looping:"Looping",tirabuzon:"Tirabuz\xF3n",meta:"Meta"},Uo={looping:350,tirabuzon:270,espiral:620,salto:320,gran:390,bol:430,chicane:260,eses:260,horquilla:260,cresta:190,baches:125,cuesta:115,turbo:80},Vs={rot:"Lado",def:1,op:[[-1,"Izquierda"],[1,"Derecha"]]},La=(n,t,e,i)=>{let s=[];for(let r=n;r<=t;r+=e)s.push([r,i(r)]);return s},cw=(n,t=80)=>Math.max(60,Math.round(Math.sqrt(Math.abs(n)*5.77*t*t/22.5)/5)*5),uw={48:6,70:9,110:14},Ks={recta:{aj:{largo:{rot:"Largo",def:60,op:La(20,200,20,n=>n+" m")}},z:n=>[["S",n.largo]]},turbo:{aj:{},z:()=>[["S",36,{turbo:1}],["S",34]]},curva:{aj:{lado:Vs,grados:{rot:"Giro",def:90,op:La(15,180,15,n=>n+"\xB0")},radio:{rot:"Radio",def:70,op:[[48,"Cerrada"],[70,"Normal"],[110,"Abierta"]]}},z:n=>[["C",n.radio,n.lado*n.grados,{peralte:uw[n.radio]}],["S",20]]},horquilla:{aj:{lado:Vs},z:n=>[["S",40],["C",48,n.lado*180,{peralte:8}],["S",24]]},bol:{aj:{lado:Vs,grados:{rot:"Giro",def:180,op:La(90,270,30,n=>n+"\xB0")},alto:{rot:"Desnivel",def:0,op:La(-14,14,7,n=>n?(n>0?"Sube ":"Baja ")+Math.abs(n)+" m":"Llano")}},z:n=>[["S",30],["C",78,n.lado*n.grados,{peralte:34,dy:n.alto}],["S",24]]},espiral:{aj:{lado:Vs,vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[1.5,"1 y media"],[2,"2"]]},sube:{rot:"Sentido",def:1,op:[[1,"Sube"],[-1,"Baja"]]}},z:n=>[["S",30],["C",62,n.lado*n.vueltas*360,{peralte:16,dy:n.sube*n.vueltas*14}],["S",30]]},chicane:{aj:{lado:Vs,grados:{rot:"Quiebro",def:45,op:[[30,"Suave"],[45,"Normal"],[60,"Fuerte"]]}},z:n=>[["C",82,n.lado*n.grados,{peralte:7}],["C",82,-n.lado*n.grados,{peralte:7}],["S",24]]},eses:{aj:{lado:Vs},z:n=>[["C",70,n.lado*34,{peralte:6}],["C",70,-n.lado*68,{peralte:8}],["C",70,n.lado*34,{peralte:6}],["S",24]]},cuesta:{aj:{alto:{rot:"Desnivel",def:8,op:La(-20,20,4,n=>(n>0?"Sube ":"Baja ")+Math.abs(n)+" m").filter(n=>n[0])}},z:n=>[["S",cw(n.alto),{dy:n.alto}]]},cresta:{aj:{tam:{rot:"Tama\xF1o",def:2,op:[[1,"Suave"],[2,"Normal"],[3,"Fuerte"]]}},z:n=>{let t=[0,70,64,58][n.tam],e=[0,3.4,4,4.6][n.tam];return[["S",t,{dy:e}],["S",t+14,{dy:-e}],["S",34]]}},baches:{aj:{veces:{rot:"Cu\xE1ntos",def:4,op:La(2,7,1,String)}},z:n=>[["S",n.veces*20,{baches:n.veces,alto:.8}],["S",26]]},salto:{aj:{tam:{rot:"Tama\xF1o",def:2,op:[[1,"Corto"],[2,"Normal"],[3,"Largo"]]}},z:n=>{let t=n.tam;return[["S",36,{turbo:1}],["S",30],["R",40,[0,.9,1.1,1.3][t]],["G",[0,20,26,32][t],-[0,1.2,1.5,1.8][t]],["L",110,-[0,3.8,4.6,5.2][t]],["S",54]]}},gran:{aj:{tam:{rot:"Tama\xF1o",def:1,op:[[1,"Grande"],[2,"Enorme"]]}},z:n=>[["S",36,{turbo:1}],["S",34],["R",44,[0,1.5,1.8][n.tam]],["G",[0,42,54][n.tam],-[0,6,8][n.tam]],["L",130,-[0,5.4,6.4][n.tam]],["S",76]]},looping:{aj:{lado:{...Vs,rot:"Sale por la"},radio:{rot:"Tama\xF1o",def:26,op:[[24,"Peque\xF1o"],[26,"Normal"],[29,"Grande"]]}},z:n=>[["S",34,{turbo:1}],["S",20],["O",n.radio,n.lado*27],["S",96]]},tirabuzon:{aj:{lado:{...Vs,rot:"Gira a la"},vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[2,"2"]]}},z:n=>[["S",34,{turbo:1}],["S",20],["T",n.vueltas>1?250:140,n.lado*n.vueltas,9],["S",44]]}},Oo=(n,t={})=>{let e={k:n};for(let[i,s]of Object.entries(Ks[n].aj))e[i]=s.op.some(r=>r[0]===t[i])?t[i]:s.def;return e},hw=n=>n.z?n.lado===-1?n.z.map(([t,e,i,s])=>t==="C"||t==="T"?[t,e,-i,s]:t==="O"?[t,e,-i]:[t,e,i,s]):n.z:Ks[n.k].z(n),mf=n=>n.z?n.z.some(t=>/[COT]/.test(t[0]))?{lado:{rot:"Espejo",def:1,op:[[1,"No"],[-1,"S\xED"]]}}:{}:Ks[n.k].aj;function dg(n){let t=[["S",60,{salida:1}]],e=[["salida",0,1]];for(let s of n){let r=hw(s);e.push([s.k,t.length,r.length]),t.push(...r.map(a=>a.map(o=>o&&typeof o=="object"?{...o}:o)))}e.push(["meta",t.length,2]),t.push(["S",60],["S",210,{meta:1}]);let i=0;for(let s of Lr(t,0).pts)i=Math.min(i,s.p[1]-(s.roll?5:0));return{layout:t,plan:e,y0:Math.round(Math.max(14,10-i)*10)/10}}var Ho=n=>n.piezas?n.piezas.map(t=>({...t})):n.plan.filter(t=>t[0]!=="salida"&&t[0]!=="meta").map(([t,e,i])=>({k:t,z:n.layout.slice(e,e+i),lado:1})),Js={lejos:1040,alto:74,largo:4600,piezas:40},pf=(n,t)=>9.5+(n.roll||t.roll?9:0);function fg(n,t){for(let e=0;e<t.length;e+=3){let i=t[e];for(let s=0;s<n.length-45+e&&!(s>=n.length);s+=3){let r=n[s],a=r.p[0]-i.p[0],o=r.p[2]-i.p[2];if(a*a+o*o<676&&Math.abs(r.p[1]-i.p[1])<pf(r,i))return!0}}for(let e=0;e<t.length;e+=3)for(let i=e+60;i<t.length;i+=3){let s=t[e],r=t[i],a=Math.hypot(s.p[0]-r.p[0],s.p[2]-r.p[2]);if(a<24.5&&Math.abs(s.p[1]-r.p[1])<pf(s,r)&&!(s.loop&&r.loop&&a>20))return!0}return!1}function pg(n,t,e){let i=new Int16Array(n.length);if(t.forEach(([,s,r],a)=>{let o=s+r<e.length?e[s+r]:n.length;for(let l=e[s];l<o;l++)i[l]=a}),n.length*1.5>Js.largo)return{que:"largo"};for(let s=0;s<n.length;s+=2){let r=n[s];if(Math.abs(r.p[0])>Js.lejos||Math.abs(r.p[2])>Js.lejos)return{que:"lejos",a:i[s]};if(r.p[1]>Js.alto&&!r.loop)return{que:"alto",a:i[s]}}for(let s=45;s<n.length;s+=3){let r=n[s];for(let a=0;a<s-45;a+=3){let o=n[a],l=o.p[0]-r.p[0],c=o.p[2]-r.p[2],u=l*l+c*c;if(u<610&&Math.abs(o.p[1]-r.p[1])<pf(o,r)&&!(o.loop&&r.loop&&i[a]===i[s]&&u>400))return{que:"cruce",a:i[s],b:i[a],i:s,j:a}}}return null}var dw=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},_i=["desierto","valle","costa","noche"],mg={desierto:[["Barranco","Ca\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\xE1mpago","sin Frenos","del B\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\xFAnel"],["de Ne\xF3n","del Gato","de la Luna","del V\xE9rtigo","sin Sem\xE1foros","de Medianoche","de los Focos","del Eclipse"]]};var zo=(n,t=Math.random)=>{let[e,i]=mg[n]||mg.valle;return e[Math.floor(t()*e.length)]+" "+i[Math.floor(t()*i.length)]};function fw(n,t){let e=(l,c)=>l+n()*(c-l),i=(l,c,u=1)=>Math.round(e(l,c)/u)*u,s=n()<.5?-1:1,r=(l,c)=>["S",i(l[0],l[1],2),c],a=(l,c,u=.75)=>u*30*l*l/(5.77*c*c),o=t.y;return{recta:()=>[r([40,90])],turbo:()=>[["S",36,{turbo:1}],r([30,60])],rapida:()=>[["C",i(92,130,2),s*i(35,100,5),{peralte:i(8,20)}],r([16,40])],chicane:()=>{let l=i(74,96,2),c=i(35,60,5);return[["C",l,s*c,{peralte:i(5,10)}],["C",l,-s*c,{peralte:i(5,10)}],r([20,40])]},media:()=>[r([36,60]),["C",i(60,80,2),s*i(60,130,5),{peralte:i(5,14)}],r([20,40])],horquilla:()=>[r([56,80]),["C",i(44,54,2),s*i(120,180,5),{peralte:i(5,12)}],r([24,44])],bol:()=>{let l=i(160,270,10),c=o>24?-1:o<19?1:s,u=i(68,88,2);return[r([30,50]),["C",u,s*l,{peralte:i(28,38),dy:c*i(9,13)}],r([24,44])]},cuesta:()=>{let l=i(90,140,5),c=Math.min(12,a(l,88)),u=(o>30?-1:o<16?1:s)*e(.6,1)*c;return[["S",l,{dy:Math.round(u*10)/10}]]},cresta:()=>{let l=i(56,70,2),c=e(3.2,4.6);return[["S",l,{dy:Math.round(c*10)/10}],["S",l+14,{dy:-Math.round(c*10)/10}],r([30,50])]},salto:()=>[["S",36,{turbo:1}],r([26,40]),["R",40,i(9,13)/10],["G",i(22,30,2),-i(12,18)/10],["L",i(100,114,2),-i(38,52)/10],r([50,70])],gran:()=>[["S",36,{turbo:1}],r([26,36]),["R",44,i(14,18)/10],["G",i(40,52,2),-i(50,80)/10],["L",130,-i(50,64)/10],r([70,90])],looping:()=>[["S",34,{turbo:1}],r([14,26]),["O",i(24,28),s*27],r([90,110])],tirabuzon:()=>[["S",34,{turbo:1}],r([16,26]),["T",i(134,150,2),s,i(8,10)],r([40,60])],espiral:()=>{let l=n()<.3?1.5:1,c=o>27?-1:1;return[r([30,44]),["C",i(58,70,2),s*l*360,{peralte:i(12,20),dy:c*l*14}],r([26,44])]},baches:()=>{let l=i(3,5);return[["S",l*20,{baches:l,alto:i(6,9)/10}],r([24,40])]},eses:()=>{let l=i(62,78,2),c=i(28,42,2);return[["C",l,s*c,{peralte:6}],["C",l,-s*2*c,{peralte:8}],["C",l,s*c,{peralte:6}],r([20,40])]}}}var pw={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:12,gran:9,looping:9,tirabuzon:9,espiral:4,baches:5,eses:8},mw={looping:1,tirabuzon:1,espiral:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2,cuesta:2,media:3,rapida:3,chicane:2,eses:2},Ag={...Uo,recta:65,rapida:170,media:215},gg={recta:[.15,1,"n"],turbo:[.35,1,"n"],rapida:[.45,1,"c"],media:[.42,0,"c"],horquilla:[.5,-1,"c"],bol:[.65,0,"c"],espiral:[.7,0,"c"],chicane:[.5,0,"z"],eses:[.5,0,"z"],cuesta:[.3,1,"r"],cresta:[.55,1,"a"],baches:[.4,0,"r"],salto:[.75,1,"a"],gran:[.95,1,"a"],looping:[.9,1,"g"],tirabuzon:[1,1,"g"]},Wi=/looping|tirabuzon|gran|salto/,Uu=/horquilla|media|bol|espiral|chicane|eses/,gw=n=>.42+.26*Math.exp(-(((n-.16)/.1)**2))+.5*Math.exp(-(((n-.78)/.14)**2));function gf(n){let t=0,e=n.length;for(let i=0;i<e;i++){let s=n[i],[r,,a]=gg[s],o=(i+.5)/e,l=n[i-1];if(t+=3*(r-gw(o))**2,l){let[,c,u]=gg[l];l===s?t+=6:a===u&&a!=="n"?t+=a==="c"?1:2.6:a==="n"&&u==="n"&&(t+=2.5),Wi.test(s)&&Wi.test(l)&&(t+=4),/looping|tirabuzon|gran/.test(s)&&c>0&&(t-=.7),c<0&&!/turbo|salto|gran|looping|tirabuzon/.test(s)&&(t+=.6),Wi.test(l)&&Uu.test(s)&&(t-=.6),/cresta|baches/.test(l)&&Wi.test(s)&&(t+=2),/salto|gran/.test(l)&&/chicane|eses/.test(s)&&(t+=.8),l==="turbo"&&Wi.test(s)&&(t+=1.6)}for(let c=i-2;c>=0&&c>i-5;c--)n[c]===s&&(t+=Wi.test(s)?2.4/(i-c):1/(i-c))}return Uu.test(n.slice(0,3).join())||(t+=1),t}function Aw(n,t,e,i){let s=[],r={},a=h=>{s.push(h),r[h]=(r[h]||0)+1,o+=Ag[h]},o=420;for(let h in e)for(let f=0;f<e[h];f++)a(h);let l=s.length,c=()=>s.filter(h=>Wi.test(h)).length,u=()=>s.filter(h=>Uu.test(h)||h==="rapida").length;t=Math.max(t,o+l*70);for(let h=0;h<60&&(o<t-60||s.length<2*Math.max(0,...Object.values(e))+(l?1:0)||u()<3||u()<s.length*.34);h++){let f=u()<s.length*.34||u()<3,g=Object.entries(pw).filter(([m])=>!e[m]&&(r[m]||0)<mw[m]+(l>5?2:0)&&(i!=="curvas"||/recta|turbo|rapida|media|cuesta/.test(m))&&!(f&&!(Uu.test(m)||m==="rapida"))&&!(Wi.test(m)&&c()>=3)&&!(m==="espiral"&&r.bol));if(!g.length)break;let v=n()*g.reduce((m,x)=>m+x[1],0),p=g[0][0];for(let m of g)if(v-=m[1],v<=0){p=m[0];break}a(p)}let d=()=>s.filter(h=>Wi.test(h)).length;for(let h=0;!l&&i!=="curvas"&&d()<1+(t>1750)&&h<20;h++){let f=["salto","looping","gran","tirabuzon"][Math.floor(n()*4)];if(!r[f]&&!(e[f]<0)){let g=s.findIndex(v=>/media|rapida|cuesta|recta/.test(v));g>=0&&s.splice(g,1),a(f)}}return s}function vw(n,t){let e=null,i=1e9;for(let s=0;s<3;s++){let r=[...t];for(let o=r.length-1;o>0;o--){let l=Math.floor(n()*(o+1));[r[o],r[l]]=[r[l],r[o]]}let a=gf(r);for(let o=0;o<260;o++){let l=Math.floor(n()*r.length),c=Math.floor(n()*r.length);if(r[l]===r[c])continue;[r[l],r[c]]=[r[c],r[l]];let u=gf(r);u<=a?a=u:[r[l],r[c]]=[r[c],r[l]]}a<i&&(i=a,e=r)}return[e,i]}function xw(n,t=1500,{pide:e={},resto:i="sorpresa"}={}){let s=13+n()*13,r=[],a=[],o=[],l=[],c=[0,s,0],u=0,d=(x,_)=>{let b=Lr(_,0,c,u);if(b.pts.some(S=>S.p[1]<(S.roll?11:7)||S.p[1]>46&&!S.loop||Math.abs(S.p[0])>620||Math.abs(S.p[2])>620)||fg(a,b.pts))return!1;l.push([a.length,r.length,c,u]);for(let S of b.pts)a.push(S);return c=b.p,u=b.yaw,o.push([x,r.length,_.length]),r.push(..._),!0},h=()=>{let[x,_,b,S]=l.pop();a.length=x,r.length=_,c=b,u=S,o.pop()},[f,g]=vw(n,Aw(n,t,e,i));d("salida",[["S",60,{salida:1}]]),Wi.test(f[0])||f[0]==="turbo"||e.turbo<0?d("recta",[["S",60]]):d("turbo",[["S",36,{turbo:1}],["S",40]]);let v=0,p=0,m=l.length;for(;v<=f.length;){let x=!1;for(let _=0;_<9&&!x;_++)x=v<f.length?d(f[v],fw(n,{y:c[1]})[f[v]]()):_?!1:d("meta",[["S",60],["S",210,{meta:1}]]);if(x){v++;continue}if(++p>26)return null;if(v<f.length-1&&n()<.4){let _=-1,b=1e9;for(let S=v+1;S<f.length;S++){if(f[S]===f[v])continue;let M=[...f];[M[v],M[S]]=[M[S],M[v]];let A=gf(M)+n()*2;A<b&&(b=A,_=S)}if(_>0&&b<g+6){[f[v],f[_]]=[f[_],f[v]];continue}}for(let _=1+Math.floor(n()*3);_>0&&l.length>m;_--)h(),v--}return{layout:r,y0:Math.round(s*10)/10,plan:o,orden:f}}function vf(n,t=2.4){let e=10.5-t,i=n.N,s=n.length,r=null,a=null,o=0,l=c=>{if(!a)return 0;let u=a.length,d=Math.max(0,Math.min(u-1.001,c/s*i/o)),h=Math.floor(d),f=d-h,g=_=>a[_<0?0:_>=u?u-1:_],v=g(h-1),p=g(h),m=g(h+1),x=g(h+2);return Math.max(-e,Math.min(e,.5*(2*p+(m-v)*f+(2*v-5*p+4*m-x)*f*f+(3*p-v-3*m+x)*f*f*f)))};for(let[c,u]of[[32,150],[16,120],[8,60]]){let d=Math.ceil(i/c),h=new Float64Array(d),f=[];for(let p=0;p<d;p++){let m=n.pts[Math.min(i-1,p*c)];f.push(m),h[p]=l(m.s)}a=h,o=c,r=f;let g=n.abierta?p=>p<0?0:p>=d?d-1:p:p=>(p+d)%d,v=f.map((p,m)=>[p.p[0]+p.r[0]*h[m],p.p[1]+p.r[1]*h[m],p.p[2]+p.r[2]*h[m]]);for(let p=0;p<u;p++)for(let m=0;m<d;m++){let x=f[m],_=0;if(!(x.loop||x.gap||x.malla)){let b=v[g(m-2)],S=v[g(m-1)],M=v[g(m+1)],A=v[g(m+2)];for(let y=0;y<3;y++)_+=((4*(S[y]+M[y])-b[y]-A[y])/6-x.p[y])*x.r[y];_=h[m]+(_-h[m])*1.25,_=_<-e?-e:_>e?e:_}h[m]=_;for(let b=0;b<3;b++)v[m][b]=x.p[b]+x.r[b]*_}}return l}function Af(n,t,{gas:e=1,graba:i=0,max:s=75}={}){let r=Fr(n),a=[],o=[],l=0,c=0,u=0,d=-9,h=null;for(;!r.done&&r.t<s;){let f=Da(n,r,t);f.gas*=e;let g=r.s,v=r.fell;if(Pu(n,r,f),r.fell!==v&&h==null&&(h=g),r.hit>2&&r.t-d>.3&&(c++,d=r.t,u=Math.max(u,r.hit)),o.length<n.cps.length&&r.sTot>=n.cps[o.length]&&o.push(Math.round(r.t*1e3)/1e3),i&&(l+=Qs,l>=1/30&&(l-=1/30,a.push([Math.round(r.p[0]*100)/100,Math.round(r.p[1]*100)/100,Math.round(r.p[2]*100)/100,...r.q.map(p=>Math.round(p*1e3)/1e3)]))),r.fell>2)break}return{t:r.done?Math.round(r.t*1e3)/1e3:99,golpes:c,peor:u,caidas:r.fell,cae:h,cp:o,ghost:a}}function xf(n){let t=vf(n,3),e=null,i=null;for(let[o,l]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(e&&l<1)break;let c=Ra(n,d=>t(d)*o,l),u=Af(n,c,{max:e?e.t:75});u.caidas||u.golpes||e&&u.t>=e.t||(e=u,i=[o,l])}let[s,r]=i||[0,.8],a=Af(n,Ra(n,o=>t(o)*s,r),{graba:1});return{t:a.t,cp:a.cp,ghost:a.ghost,golpes:a.golpes,caidas:a.caidas,cae:a.cae,f:s,k:r}}var vg=n=>[["\u{1F48E}",n],["\u{1F947}",Math.ceil(n*10.6)/10],["\u{1F948}",Math.ceil(n*11.7)/10],["\u{1F949}",Math.ceil(n*13.5)/10]];function*xg(n,{tema:t,largo:e,pide:i={},resto:s}={}){let r=dw(n),a=Object.values(i).reduce((u,d)=>u+Math.max(0,d),0),o=Object.entries(i).reduce((u,[d,h])=>u+Math.max(0,h)*Ag[d],0),l=Math.max(35,12+o/40);t||=_i[Math.floor(r()*_i.length)];let c=zo(t,r);for(let u=0;u<500;u++){let d=xw(r,e||(s==="curvas"?1750:1500)+r()*(a?300:750),{pide:i,resto:s});if(yield u,!d)continue;let h=Os(d.layout,d.y0),f=Af(h,Ra(h,()=>0,.72),{gas:.8,max:l*1.75});if(yield u,f.caidas||f.golpes>1||f.t>l*1.72)continue;let g=xf(h);if(!(g.caidas||g.golpes||g.t<(a||s==="curvas"?18:21)||g.t>l))return{semilla:n,nombre:c,tema:t,layout:d.layout,y0:d.y0,plan:d.plan,casa:g,intentos:u+1}}return null}var Hu={};Zp(Hu,{aEnlace:()=>_f,borraMapa:()=>Cf,borraRecord:()=>bf,borrador:()=>qs,conRosca:()=>Go,deEnlace:()=>Sf,desempaca:()=>wg,empaca:()=>bg,firma:()=>On,guardaMapa:()=>Pr,leeRecord:()=>ko,limpiaPiezas:()=>Ou,mapa:()=>wf,mapas:()=>Si,ponRecord:()=>yf});var Mf=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},Na=(n,t)=>{try{return localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}},Fa=n=>{try{localStorage.removeItem(n)}catch{}},Mw=24,Go=n=>n.some(t=>t[0]==="O"||t[0]==="T"),On=n=>"ca.record."+(()=>{let t=7;for(let e of JSON.stringify(Go(n)?[n,te,"sin gu\xEDa"]:[n,te]))t=t*31+e.charCodeAt(0)|0;return(t>>>0).toString(36)})();function bg(n){if(!n||!n.length)return"";let t=new Int16Array(n.length*7);n.forEach((s,r)=>{for(let a=0;a<7;a++)t[r*7+a]=Math.max(-32767,Math.min(32767,Math.round(s[a]*(a<3?30:32767))))});let e=new Uint8Array(t.buffer),i="";for(let s=0;s<e.length;s+=8192)i+=String.fromCharCode(...e.subarray(s,s+8192));return btoa(i)}function wg(n){if(!n)return null;if(Array.isArray(n))return n;try{let t=Uint8Array.from(atob(n),s=>s.charCodeAt(0)),e=new Int16Array(t.buffer,0,t.length>>1),i=[];for(let s=0;s+6<e.length;s+=7)i.push([e[s]/30,e[s+1]/30,e[s+2]/30,e[s+3]/32767,e[s+4]/32767,e[s+5]/32767,e[s+6]/32767]);return i}catch{return null}}function ko(n,t=!0){let e=Mf(n,null);return!e||!(e.t>0)?null:{t:e.t,name:String(e.name||""),cp:e.cp,cuando:e.cuando||0,ghost:t?wg(e.g??e.ghost):null}}function yf(n,t){let e={t:t.t,name:t.name,cp:t.cp,cuando:Date.now(),g:bg(t.ghost)};for(let i=0;i<6;i++){if(Na(n,e))return!0;if(!bw(n))break}return Na(n,{...e,g:""})}var bf=n=>Fa(n),Si=()=>{let n=Mf("ca.mapas",[]);return Array.isArray(n)?n.filter(t=>t&&t.id&&Array.isArray(t.layout)&&t.casa?.t>0):[]},wf=n=>Si().find(t=>t.id===n)||null,yw=()=>Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);function Pr(n,t){let e=Si(),i=e.findIndex(l=>n.id?l.id===n.id:On(l.layout)===On(n.layout)),s=i>=0?e[i]:null,r=n.casa,a={id:s?.id||n.id||yw(),nombre:n.nombre,tema:n.tema,semilla:n.semilla||1,layout:n.layout,y0:n.y0,plan:n.plan,...n.piezas?{piezas:n.piezas}:{},casa:{v:2,t:r.t,cp:r.cp,f:r.f,k:r.k,...r.humano?{humano:1}:{}},como:s&&s.como!=="azar"&&t==="azar"?s.como:t,cuando:Date.now()};s&&e.splice(i,1),e.unshift(a);let o=e.filter(l=>l.como==="azar");for(let l of o.slice(Mw))e.splice(e.indexOf(l),1),Fa(On(l.layout));for(let l=0;l<6;l++){if(Na("ca.mapas",e))return a.id;let c=e.filter(u=>u.como==="azar"&&u!==a).pop();if(!c)return null;e.splice(e.indexOf(c),1),Fa(On(c.layout))}return null}function Cf(n){let t=Si(),e=t.find(i=>i.id===n);e&&(Fa(On(e.layout)),Na("ca.mapas",t.filter(i=>i!==e)))}function bw(n){let t=Si(),e=t.filter(i=>i.como==="azar"&&On(i.layout)!==n).pop();return e?(Fa(On(e.layout)),Na("ca.mapas",t.filter(i=>i!==e)),!0):!1}var qs=n=>n===void 0?Mf("ca.borrador",null):n?Na("ca.borrador",n):Fa("ca.borrador"),ww=n=>btoa(String.fromCharCode(...new TextEncoder().encode(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Cw=n=>new TextDecoder().decode(Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0))),_f=n=>ww(JSON.stringify({v:1,n:n.nombre,t:n.tema,s:n.semilla||1,p:n.piezas,...n.casa?.humano?{h:n.casa.t}:{}})),Xs=(n,t,e)=>typeof n=="number"&&isFinite(n)&&n>=t&&n<=e,Mg={S:[3,260],R:[20,80],G:[8,70],L:[40,200],C:[36,160],O:[20,34],T:[90,320]},yg={turbo:[0,1],dy:[-46,46],baches:[0,9],alto:[0,2],peralte:[0,45]};function _w(n){if(!Array.isArray(n)||!Mg[n[0]]||!Xs(n[1],...Mg[n[0]]))return null;let t=n[0],e=i=>{let s={};if(i&&typeof i=="object")for(let r in yg)Xs(i[r],...yg[r])&&i[r]&&(s[r]=i[r]);return s};return t==="S"?["S",n[1],e(n[2])]:t==="C"?Xs(n[2],-760,760)?["C",n[1],n[2],e(n[3])]:null:t==="T"?Xs(n[2],-2,2)&&n[2]&&Xs(n[3],6,12)?["T",n[1],n[2],n[3]]:null:t==="O"?Math.abs(n[2])===27?["O",n[1],n[2]]:null:Xs(n[2],-12,4)?[t,n[1],n[2]]:null}function Ou(n){if(!Array.isArray(n)||!n.length||n.length>Js.piezas)return null;let t=[];for(let e of n){if(!e||!Object.hasOwn(Ks,e.k)&&!/^(rapida|media)$/.test(e.k))return null;if(e.z){let i=Array.isArray(e.z)&&e.z.length<9?e.z.map(_w):[null];if(i.includes(null))return null;t.push({k:e.k,z:i,lado:e.lado===-1?-1:1})}else if(Ks[e.k])t.push(Oo(e.k,e));else return null}return t}function Sf(n){try{let t=JSON.parse(Cw(n)),e=Ou(t.p);return e?{nombre:String(t.n||"Mapa").slice(0,24),tema:_i.includes(t.t)?t.t:"valle",semilla:Xs(t.s,1,2**31)?Math.floor(t.s):1,piezas:e,humano:Xs(t.h,5,300)?{t:t.h,cp:null}:null}:null}catch{return null}}var Cg=`(()=>{var ft=Math.PI/180,ot=t=>t*t*t*(t*(6*t-15)+10),U=(t,a,r)=>t<a?a:t>r?r:t,O=(t,a,r=1)=>[t[0]+a[0]*r,t[1]+a[1]*r,t[2]+a[2]*r],tt=(t,a)=>[t[0]-a[0],t[1]-a[1],t[2]-a[2]],G=(t,a)=>t[0]*a[0]+t[1]*a[1]+t[2]*a[2],Q=(t,a)=>[t[1]*a[2]-t[2]*a[1],t[2]*a[0]-t[0]*a[2],t[0]*a[1]-t[1]*a[0]],q=t=>{let a=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/a,t[1]/a,t[2]/a]},Xt=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function dt(t,a,r,e,i=0){let o=Math.cos(a),s=Math.sin(a),p=1/(t*s),n=r/(p*(1-e)),h=Math.round(n/1.5),u=n/h,m=6,l=S=>U(Math.min(S,1-S)/e,0,1),f=[],c=0,M=0,g=0,d=0;for(let S=0;S<h;S++){let b=Math.cos(c),v=Math.sin(c);f.push({p:[M,g,d],u:[-s*v,b,o*v],c:i*p*l(S/h)*o*o/s});for(let x=0;x<m;x++){let z=p*l((S+(x+.5)/m)/h)*u/m,w=c+z/2;c+=z,M+=(o*o+s*s*Math.cos(w))*u/m,g+=s*Math.sin(w)*u/m,d+=o*s*(1-Math.cos(w))*u/m}}return{pts:f,fin:[M,g,d],L:n}}var Ct={};function Yt(t,a){return Ct["O"+t+"_"+a]||=(()=>{let r=.9,e=Math.PI/2;for(let i=0;i<40;i++){let o=(r+e)/2;dt(t,o,2*Math.PI,.2).fin[2]>a?r=o:e=o}return dt(t,(r+e)/2,2*Math.PI,.2)})()}function Jt(t,a,r){return Ct["T"+t+"_"+a+"_"+r]||=(()=>{let e=a>1?.2:.3,i=a*2*Math.PI/(t*(1-e)),o=U(r*i,.3,.8);return dt(1/(i*o),Math.asin(o),a*2*Math.PI,e,1.4)})()}function _(t,a,r=[0,a,0],e=0){let i=[],o=[],s=r,p=e,n=0,h=l=>[Math.sin(l),0,Math.cos(l)],u=l=>[-Math.cos(l),0,Math.sin(l)],m=(l,f)=>i.push({p:l,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,cv:0,pz:n,...f});return t.forEach(([l,f,c,M],g)=>{if(o.push(i.length),n=g,l==="S"||l==="R"||l==="G"||l==="L"){let d=(l==="S"?c:{})||{},S=l==="S"?d.dy||0:c,b=Math.max(3,f),v=t[g-1],x=l==="G"?(2*v[2]/v[1]-S/b)*b/Math.PI:0,z=Math.max(2,Math.round(b/1.5)),w=s,C=h(p);for(let y=0;y<z;y++){let I=y/z,E=l==="R"?S*I*I:l==="L"?S*(2*I-I*I):l==="G"?S*I+Math.sin(Math.PI*I)*x:S*ot(I);d.baches&&(E+=d.alto*.5*(1-Math.cos(2*Math.PI*d.baches*I))*ot(U(Math.min(I,1-I)*d.baches,0,1))),m(O(O(w,C,b*I),[0,1,0],E),{gap:l==="G"?1:0,boost:d.turbo||0,rampa:l==="R"||l==="L"?1:0,malla:l==="G"||l==="L"&&b*I<84||l==="R"&&I>.7?1:0})}s=O(O(w,C,b),[0,1,0],S)}else if(l==="C"){let d=M||{},S=.24,b=c*ft,v=Math.sign(b),x=Math.abs(b)*f/(1-S),z=Math.round(x/1.5),w=x/z,C=6,y=s[1],I=F=>U(Math.min(F,1-F)/S,0,1)/f,E=s,L=p;for(let F=0;F<z;F++){let D=F/z;m([E[0],y+(d.dy||0)*ot(D),E[2]],{boost:d.turbo||0,bank:v*(d.peralte||0)*ft*ot(U(Math.min(D,1-D)/.3,0,1))});for(let R=0;R<C;R++){let X=(F+(R+.5)/C)/z,Y=v*I(X)*w/C;L-=Y/2,E=O(E,h(L),w/C),L-=Y/2}}p=L,s=[E[0],y+(d.dy||0),E[2]]}else if(l==="O"||l==="T"){let d=l==="O"?Yt(f,Math.abs(c)):Jt(f,Math.abs(c),M),S=Math.sign(c),b=h(p),v=u(p),x=s,z=w=>[b[0]*w[0]+v[0]*w[2]*S,w[1],b[2]*w[0]+v[2]*w[2]*S];for(let w of d.pts)m(O(x,z(w.p)),{up:z(w.u),loop:1,...l==="T"?{roll:1,cv:w.c}:{}});s=O(O(x,b,d.fin[0]),v,d.fin[2]*S)}}),{pts:i,p:s,yaw:p,bordes:o}}function $t(t,a,r,e,i,o,s=10.5+2,p=46){let{pts:n,N:h,length:u}=t,m=s*s;for(let l=0;l<h;l+=2){let f=n[l],c=f.p[0]-a,M=f.p[2]-r;if(c*c+M*M>m)continue;let g=Math.abs(f.s-o);if(t.abierta||(g=Math.min(g,u-g)),g>p&&i>f.p[1]-2.6&&e<f.p[1]+7)return!0}return!1}function rt(t=Xt,a=14){t=t.map(l=>l.map(f=>typeof f=="object"?{...f}:f));let r=t.some(l=>l[2]&&l[2].meta);if(!r){let l=t.findIndex(g=>g[2]&&g[2].x),f=t.findIndex(g=>g[2]&&g[2].y),c=t.findIndex(g=>g[2]&&g[2].cierra),M=t.reduce((g,d)=>g+(d[0]==="C"?d[2]:0),0);if(Math.abs(M)!==360)throw new Error("el circuito gira "+M+"\\xB0");if(l>=0&&f>=0){let g=d=>t.slice(0,d).reduce((S,b)=>S-(b[0]==="C"?b[2]*ft:0),0);for(let d=0;d<3;d++){let S=_(t,a).p,b=g(l),v=g(f),x=Math.sin(b)*Math.cos(v)-Math.sin(v)*Math.cos(b);t[l][1]+=(-S[0]*Math.cos(v)+S[2]*Math.sin(v))/x,t[f][1]+=(-Math.sin(b)*S[2]+Math.cos(b)*S[0])/x}c>=0&&(t[c][2].dy=(t[c][2].dy||0)+a-_(t,a).p[1])}}let{pts:e,p:i,bordes:o}=_(t,a),s=e.length,p=r?l=>e[l<0?0:l>=s?s-1:l]:l=>e[(l+s)%s],n=0;e.forEach((l,f)=>{l.t=q(tt(p(f+1).p,p(f-1).p));let c=l.up||[0,1,0];if(c=q(O(c,l.t,-G(c,l.t))),l.bank){let M=Q(l.t,c);c=q(O([c[0]*Math.cos(l.bank),c[1]*Math.cos(l.bank),c[2]*Math.cos(l.bank)],M,Math.sin(l.bank)))}l.up=c,l.r=q(Q(l.t,c)),l.s=n,l.len=Math.hypot(...tt(p(f+1).p,l.p))||1.5,n+=l.len}),e.forEach((l,f)=>{let c=p(f-1),M=p(f+1),g=c.len+l.len,d=tt(M.t,c.t);l.kr=G(d,l.r)/g,l.ku=G(d,l.up)/g,l.tw=G(tt(M.r,c.r),l.up)/g,l.dcv=(M.cv-c.cv)/g});let h=t.findIndex(l=>l[2]&&l[2].meta),u={pts:e,length:n,N:s,layout:t,bordes:o,abierta:r,y0:a,error:r?0:Math.hypot(...tt(i,[0,a,0]))};u.s0=r?26:6,u.meta=r?e[o[h]].s:n;let m=Math.max(2,Math.min(4,Math.round((u.meta-u.s0)/850)));u.cps=[];for(let l=1;l<=m;l++){let f=u.s0+(u.meta-u.s0)*l/(m+1),c=e.findIndex(M=>M.s>=f);for(let M=0;M<200;M++){let g=[e[c+M],e[c-M]].find(d=>d&&!d.gap&&!d.loop&&!d.rampa&&!d.malla&&d.s>80&&d.s<u.meta-80&&!$t(u,d.p[0],d.p[2],d.p[1]-1,d.p[1]+14,d.s,25,60));if(g){u.cps.push(g.s);break}}}return u.cps=u.cps.filter((l,f,c)=>!f||l-c[f-1]>120),u}var mt=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,cv:0,dcv:0});function Tt(t,a,r,e){let{pts:i,N:o}=t,s=i[a],p=i[a+1<o?a+1:t.abierta?o-1:0],n=s.len,h=r*r,u=h*r,m=2*u-3*h+1,l=(u-2*h+r)*n,f=3*h-2*u,c=(u-h)*n,M=1-r,g=e.p,d=e.t,S=e.up,b=e.r;g[0]=s.p[0]*m+s.t[0]*l+p.p[0]*f+p.t[0]*c,g[1]=s.p[1]*m+s.t[1]*l+p.p[1]*f+p.t[1]*c,g[2]=s.p[2]*m+s.t[2]*l+p.p[2]*f+p.t[2]*c;let v=s.t[0]*M+p.t[0]*r,x=s.t[1]*M+p.t[1]*r,z=s.t[2]*M+p.t[2]*r,w=1/(Math.sqrt(v*v+x*x+z*z)||1);d[0]=v*w,d[1]=x*w,d[2]=z*w,v=s.up[0]*M+p.up[0]*r,x=s.up[1]*M+p.up[1]*r,z=s.up[2]*M+p.up[2]*r;let C=v*d[0]+x*d[1]+z*d[2];v-=d[0]*C,x-=d[1]*C,z-=d[2]*C,w=1/(Math.sqrt(v*v+x*x+z*z)||1),S[0]=v*w,S[1]=x*w,S[2]=z*w,b[0]=d[1]*S[2]-d[2]*S[1],b[1]=d[2]*S[0]-d[0]*S[2],b[2]=d[0]*S[1]-d[1]*S[0];let y=e.n;return y[0]=S[0],y[1]=S[1],y[2]=S[2],e.i=a,e.k=r,e.s=s.s+n*r,e.d=e.h=0,e.kr=s.kr*M+p.kr*r,e.ku=s.ku*M+p.ku*r,e.tw=s.tw*M+p.tw*r,e.gap=s.gap,e.boost=s.boost,e.loop=s.loop,e.rampa=s.rampa,e.malla=s.malla,e.roll=s.roll,e.cv=s.cv*M+p.cv*r,e.dcv=s.dcv*M+p.dcv*r,e}function nt(t,a,r=mt()){let{pts:e,N:i,length:o}=t;a=t.abierta?U(a,0,o-.01):(a%o+o)%o;let s=Math.min(i-1,Math.floor(a/o*i));for(;s>0&&e[s].s>a;)s--;for(;s<i-1&&e[s+1].s<=a;)s++;return Tt(t,s,Math.min(1,(a-e[s].s)/e[s].len),r)}function at(t,a,r,e=mt()){let{pts:i,N:o,abierta:s}=t,p=r|0,n,h,u,m,l,f=0,c=0;for(let w=0;w<80;w++){if(n=i[p],h=i[p+1<o?p+1:s?o-1:0],u=a[0]-h.p[0],m=a[1]-h.p[1],l=a[2]-h.p[2],c=u*h.t[0]+m*h.t[1]+l*h.t[2],c>0){if(s&&p>=o-2){f=1,c=0;break}p=p+1<o?p+1:0;continue}if(u=a[0]-n.p[0],m=a[1]-n.p[1],l=a[2]-n.p[2],f=u*n.t[0]+m*n.t[1]+l*n.t[2],f<0){if(s&&p<=0){f=0,c=-1;break}if(p=p>0?p-1:o-1,w>40)break;continue}break}let M=f/(f-c||1);Tt(t,p,M>=0?Math.min(M,1):0,e);let g=a[0]-e.p[0],d=a[1]-e.p[1],S=a[2]-e.p[2],b=e.r,v=e.up,x=e.t;if(e.d=g*b[0]+d*b[1]+S*b[2],e.h=g*v[0]+d*v[1]+S*v[2],e.cv||e.dcv){let w=e.d,C=e.cv*w,y=C*w/2,I=-(w*e.tw+e.dcv*w*w/2+C*e.tw*y)/Math.max(.4,1-e.kr*w-e.ku*y),E=1/Math.sqrt(1+C*C+I*I);e.h=(e.h-y)/Math.sqrt(1+C*C);for(let L=0;L<3;L++)e.n[L]=(v[L]-b[L]*C+x[L]*I)*E;return e}let z=-e.d*e.tw/Math.max(.4,1-e.kr*e.d);if(Math.abs(z)>1e-5){u=v[0]+x[0]*z,m=v[1]+x[1]*z,l=v[2]+x[2]*z;let w=1/Math.sqrt(u*u+m*m+l*l);e.n[0]=u*w,e.n[1]=m*w,e.n[2]=l*w}return e}var ct=mt;var st=t=>a=>{let r=t.length-1;if(a<=t[0][0])return t[0][1];if(a>=t[r][0])return t[r][1];for(r=1;a>t[r][0];)r++;let[e,i]=t[r-1],[o,s]=t[r];return i+(s-i)*(a-e)/(o-e)},yt=t=>a=>{let r=t.length-1;for(;r&&a<t[r][0];)r--;return t[r][1]},j={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},ta=st(j.lado),It=st(j.gira),aa=yt(j.motor),ea=yt(j.pared),oa=st(j.atras),ra=st(j.carga),Mt=3.6,na=(t,a)=>t>a?a:t<-a?-a:t,sa=t=>ra(1-Math.max(0,j.extiende-t/j.muelle)/j.recorre),lt=t=>2*j.palanca*It(t*Mt)/(4*j.palanca*j.palanca*j.par*j.rigidez)*Math.sin(Math.min(1,t/j.despacio)*Math.PI/2),bt=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function la(t,a,r,e,i,o){let s=(t.reversa?e:r)>.1;if(t.espera>0&&(t.espera-=o),!i||t.espera>0)t.rpm+=(s?6e3:-3e3)*o;else{let p=Math.abs(a)*j.rel[1];if(t.modo===2?s&&a<3&&a>-2?t.rpm+=1e4*o:(t.rpm-=4e3*o,t.rpm<=p&&(t.rpm=p,t.modo=0)):(t.embrague=t.traza&&s?Math.min(1.15,t.embrague+(1.15-t.embrague)*.3*o):1,p=!t.reversa==!t.marcha?0:Math.abs(a)*t.embrague*j.rel[t.marcha],p<=t.rpm?(t.rpm-=(s?t.traza?3e3:17e3:4e3)*o,t.rpm<p&&(t.modo=0)):(t.rpm+=11500*o,t.rpm>p&&(t.modo=0)),s&&!t.reversa&&!t.modo&&a>-2&&a<3&&(t.modo=2,t.marcha||(t.marcha=1,t.espera=.025))),t.modo<2){let n=h=>{t.marcha=h,t.modo=1,t.espera=.025};t.reversa?t.marcha&&(t.modo=1,t.rpm<1e3&&n(0)):t.marcha?p>j.sube[t.marcha]*j.rpm?n(t.marcha+1):t.marcha>1&&p<j.baja[t.marcha]*j.rpm&&n(t.marcha-1):(t.modo=1,t.rpm<1e3&&n(1))}}t.rpm=t.rpm<0?0:t.rpm>j.rpm?j.rpm:t.rpm}var B=[0,0,0];function gt(t,a,r,e,i,o,s,p,n,h=1,u=1){let m=p[0]+p[1]+p[2]+p[3]>0;if(la(t,a,o,s,m,n),B[0]=B[1]=B[2]=0,!m)return t.traza=0,t.exige=0,t.frenoF=0,B;let l=a*Mt,f=Math.hypot(a,r),c=ta(l),M=i*Math.asin(1/(Math.abs(a)*j.dir1+j.dir0)),g=Math.cos(M),d=Math.sin(M),S=0,b=0,v=0,x=0,z=0,w=0,C=0,y=0;for(let A=0;A<4;A++){if(!(p[A]>0)){t.desl[A]=0;continue}let k=A<2,Zt=k?r*g-a*d:r,J=-j.rigidez*Zt,$=c*h*sa(p[A])*(t.desl[A]?j.desliza*(s>.1?j.bloquea:1):1),et=J;t.desl[A]=0,Math.abs(J)>$&&(t.desl[A]=S=1,et=(1-j.sobra)*(J>0?$:-$)+j.sobra*J),$>0&&(z=Math.max(z,Math.abs(J)/$)),C+=k?et*g:et,k&&(w-=et*d)}let I=f<.7?0:f<j.despacio?Math.sin(f/j.despacio*Math.PI/2):1,E=t.reversa?-1:1;for(let A of[j.palanca,-j.palanca]){let k=-j.rigidez*(r+e*A);Math.abs(k)>c&&(b+=2*Math.abs(k),v+=2*c,x=1),y+=2*A*(j.par*k+(A>0?E*I*i*It(l):0))}s>.1&&a<j.vReversa&&Math.abs(r)<2&&(t.reversa=1),o>.1&&(a>-.6||Math.abs(r)>2)&&(t.reversa=0),o<.1&&s<.1&&(t.reversa=a>0||Math.abs(a)<2?0:1),a>0&&t.turboT>0&&(t.reversa=0);let L=v?na((b-v)/v,1):0,F=t.reversa?oa(l):aa(l),D=t.modo===1?0:L*j.patina+(1-L)*F;w+=(t.turboT>0?j.turbo*F:0)*u+(t.reversa?-s:o)*D*u;let R=0,X=Math.abs(a),Y=a>0?s:o>.1?o:0;if(Y>0&&X>0&&!(t.reversa&&a<=0&&!o)){R=(j.freno1*X+j.freno0)*Y;for(let k of t.desl)k&&(R*=j.porRueda);let A=(a>0?j.freno:j.frenoAtras)*(S?2:1);R>A&&(R=A,x=1,t.desl[0]=t.desl[1]=t.desl[2]=t.desl[3]=1),R=Math.min(R,X/n),w-=Math.sign(a)*R*u}return t.traza=x,t.exige=z,t.frenoF=R,B[0]=w,B[1]=C,B[2]=y*j.inercia,B}function Et(t,a,r,e){if(a<.001)return 0;let i=0;return(t.reversa?e:r)<.001&&(i+=j.suelto0/a+j.suelto1),t.paredT>0&&(i+=ea(a*Mt)/a),i}var vt=1/240,Nt=30,ia=25,T={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},H=(t,a,r)=>t<a?a:t>r?r:t,pa=(t,a,r)=>t+(a-t)*r,Gt=[[1,1],[-1,1],[1,-1],[-1,-1]],Ot=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],ha=T.hc+Nt/(4*T.k+1);function Pt(t,a=t.s0??6,r=0){let e={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:a,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:bt(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:a,v:30},segT:0,q2:null,T:ct(),W:ct()};return Dt(t,e,a,0,r),e}function Dt(t,a,r,e,i){let o=nt(t,r);for(let s=0;s<3;s++)a.p[s]=o.p[s]+o.r[s]*e+o.up[s]*T.hc,a.v[s]=o.t[s]*i,a.w[s]=0;a.f=o.t.slice(),a.u=o.up.slice(),a.l=Q(a.u,a.f),a.q=ua(a.l,a.u,a.f),a.i=o.i,a.s=r,a.d=e,a.n=o.up.slice(),a.np=null,a.suelo=4,a.air=!1,a.airT=0,a.dr=a.drOn=0,a.boostT=0,a.st=0,a.vel=i,a.fuera=a.volcado=a.parado=0,a.comp=[.06,.06,.06,.06],a.sTot=a.sTot??r,a.q2=o,a.aireG=0,a.e=bt();for(let s of[2,3,4,5])i*j.rel[s-1]>j.sube[s-1]*j.rpm&&(a.e.marcha=s);a.e.rpm=i*j.rel[a.e.marcha],a.marcha=a.e.marcha,a.cambio=0}function ua(t,a,r){let e=t[0]+a[1]+r[2],i,o,s,p,n;return e>0?(n=.5/Math.sqrt(e+1),p=.25/n,i=(a[2]-r[1])*n,o=(r[0]-t[2])*n,s=(t[1]-a[0])*n):t[0]>a[1]&&t[0]>r[2]?(n=2*Math.sqrt(1+t[0]-a[1]-r[2]),p=(a[2]-r[1])/n,i=.25*n,o=(a[0]+t[1])/n,s=(r[0]+t[2])/n):a[1]>r[2]?(n=2*Math.sqrt(1+a[1]-t[0]-r[2]),p=(r[0]-t[2])/n,i=(a[0]+t[1])/n,o=.25*n,s=(r[1]+a[2])/n):(n=2*Math.sqrt(1+r[2]-t[0]-a[1]),p=(t[1]-a[0])/n,i=(r[0]+t[2])/n,o=(r[1]+a[2])/n,s=.25*n),[i,o,s,p]}function Lt(t){let[a,r,e,i]=t.q;t.l[0]=1-2*(r*r+e*e),t.l[1]=2*(a*r+i*e),t.l[2]=2*(a*e-i*r),t.u[0]=2*(a*r-i*e),t.u[1]=1-2*(a*a+e*e),t.u[2]=2*(r*e+i*a),t.f[0]=2*(a*e+i*r),t.f[1]=2*(r*e-i*a),t.f[2]=1-2*(a*a+r*r)}function At(t,a,r,e){let[i,o,s,p]=t.q,n=a/2,h=r/2,u=e/2,m=i+n*p+h*s-u*o,l=o+h*p+u*i-n*s,f=s+u*p+n*o-h*i,c=p-n*i-h*o-u*s,M=1/Math.hypot(m,l,f,c);t.q[0]=m*M,t.q[1]=l*M,t.q[2]=f*M,t.q[3]=c*M}function fa(t,a,r,e){let i=(a*t.l[0]+r*t.l[1]+e*t.l[2])/T.Ix,o=(a*t.u[0]+r*t.u[1]+e*t.u[2])/T.Iy,s=(a*t.f[0]+r*t.f[1]+e*t.f[2])/T.Iz;t.w[0]+=i*t.l[0]+o*t.u[0]+s*t.f[0],t.w[1]+=i*t.l[1]+o*t.u[1]+s*t.f[1],t.w[2]+=i*t.l[2]+o*t.u[2]+s*t.f[2]}function K(t,a,r,e,i,o=1){t.v[0]+=r,t.v[1]+=e,t.v[2]+=i,fa(t,(a[1]*i-a[2]*e)*o,(a[2]*r-a[0]*i)*o,(a[0]*e-a[1]*r)*o)}function it(t,a,r){let e=t.w[0]+t.wt[0],i=t.w[1]+t.wt[1],o=t.w[2]+t.wt[2];return(t.v[0]+i*a[2]-o*a[1])*r[0]+(t.v[1]+o*a[0]-e*a[2])*r[1]+(t.v[2]+e*a[1]-i*a[0])*r[2]}function xt(t,a,r){let e=a[1]*r[2]-a[2]*r[1],i=a[2]*r[0]-a[0]*r[2],o=a[0]*r[1]-a[1]*r[0],s=e*t.l[0]+i*t.l[1]+o*t.l[2],p=e*t.u[0]+i*t.u[1]+o*t.u[2],n=e*t.f[0]+i*t.f[1]+o*t.f[2];return 1+s*s/T.Ix+p*p/T.Iy+n*n/T.Iz}var St=(t,a,r,e)=>[t.l[0]*a+t.u[0]*r+t.f[0]*e,t.l[1]*a+t.u[1]*r+t.f[1]*e,t.l[2]*a+t.u[2]*r+t.f[2]*e],Ft=(t,a,r)=>t<a?0:t>r?1:1-Math.cos((t-a)/(r-a)*Math.PI/2),W=10.5,N=[0,0,0];function kt(t,a,r,e=vt){if(a.done)return;W=t.half||10.5,a.t+=e,a.hit=0,a.landed=0,a.raspa=Math.max(0,a.raspa-e*8);let i=H(+r.steer||0,-1,1),o=j.volante*e;a.st+=H(i-a.st,-o,o),a.gas=r.gas,a.brake=r.brake,Lt(a);let s=at(t,a.p,a.i,a.T);a.i=s.i,a.q2=s,a.h=s.h,a.d=s.d;let p=s.s-a.s;t.abierta||(p<-t.length/2&&(p+=t.length),p>t.length/2&&(p-=t.length)),a.s=s.s,a.sTot+=p;let n=s.n,h=a.suelo>=2;a.n=n;let u=0;if(a.wt[0]=a.wt[1]=a.wt[2]=0,h&&a.np){let b=a.np[1]*n[2]-a.np[2]*n[1],v=a.np[2]*n[0]-a.np[0]*n[2],x=a.np[0]*n[1]-a.np[1]*n[0],z=G(a.np,n);if(Math.abs(b)+Math.abs(v)+Math.abs(x)>1e-9&&z>.5){let w=1/(1+z),C=E=>{let L=v*E[2]-x*E[1],F=x*E[0]-b*E[2],D=b*E[1]-v*E[0];return[E[0]+L+w*(v*D-x*F),E[1]+F+w*(x*L-b*D),E[2]+D+w*(b*F-v*L)]},y=C(a.v);u=((y[0]-a.v[0])*n[0]+(y[1]-a.v[1])*n[1]+(y[2]-a.v[2])*n[2])/e,a.v=y,a.w=C(a.w),At(a,b,v,x),Lt(a),a.wt[0]=b/e,a.wt[1]=v/e,a.wt[2]=x/e;let I=-H(u,-1e9,T.cargaMax)*e;a.v[0]+=n[0]*I,a.v[1]+=n[1]*I,a.v[2]+=n[2]*I}}a.nc=u,a.np=h?[n[0],n[1],n[2]]:null,a.v[1]-=(a.suelo?Nt:ia)*e,a.vel=Math.hypot(a.v[0],a.v[1],a.v[2]);let m=0,l=[],f=a.comp.slice();for(let b=0;b<4;b++){let v=St(a,Gt[b][0]*T.via,0,Gt[b][1]*T.a);N[0]=a.p[0]+v[0],N[1]=a.p[1]+v[1],N[2]=a.p[2]+v[2];let x=at(t,N,a.i,a.W),z=G(a.u,x.n),w=-1;if(!x.gap&&Math.abs(x.d)<W+.4&&x.h>-.9&&z>.35&&(w=ha-x.h/z),w>0){m++;let C=s.loop?n:x.n,y=it(a,v,x.n),I=Math.max(0,T.k*Math.min(w,T.tope)+T.k3*Math.pow(Math.min(w,T.tope),3)*.5-(y<0?T.cb:T.cr)*y);K(a,v,C[0]*I*e,C[1]*I*e,C[2]*I*e),a.carga[b]+=(I-a.carga[b])*Math.min(1,e*45),w>T.tope&&l.push([v,x.n.slice(),w-T.tope,xt(a,v,x.n),C===n?n.slice():null])}else a.carga[b]*=Math.max(0,1-e*30);a.toca[b]=w>0?1:0,a.comp[b]=H(w,-.06,T.tope+.02)}let c=a.air;a.suelo=m,a.air=m===0,a.air&&(a.airT+=e),m>=1?ma(a,r,s,e):ca(a,r,e);let M=Math.min(1,Et(a.e,a.vel,r.gas,r.brake)*e);a.v[0]-=a.v[0]*M,a.v[1]-=a.v[1]*M,a.v[2]-=a.v[2]*M,a.e.turboT=Math.max(0,a.e.turboT-e),a.e.paredT=Math.max(0,a.e.paredT-e),a.boostT=a.e.turboT,c&&!a.air&&a.airT>.12&&(a.landed=Math.max(a.landed,-G(a.v,n)));let g=-G(a.v,n);for(let b=0;b<5&&l.length;b++)for(let[v,x,z,w,C]of l){let y=it(a,v,x),I=Math.min(2.5,z*14);if(y<I){let E=(I-y)/w,L=C||x;K(a,v,L[0]*E,L[1]*E,L[2]*E)}}l.length&&g>6&&(a.landed=Math.max(a.landed,g)),a.air||(a.airT=0),(G(a.u,n)<.75||a.air)&&Ma(t,a,e),ba(t,a,s,e);let d=Math.hypot(a.w[0],a.w[1],a.w[2]);if(d>9)for(let b=0;b<3;b++)a.w[b]*=9/d;for(let b=0;b<3;b++)a.p[b]+=a.v[b]*e;At(a,a.w[0]*e,a.w[1]*e,a.w[2]*e),ga(t,a,r,s,e);let S=t.meta??t.length;a.sTot>=S&&(a.done=!0,a.t-=(a.sTot-S)/Math.max(5,G(a.v,s.t)))}var da=(t,a,r)=>{t.w[0]-=a[0]*r,t.w[1]-=a[1]*r,t.w[2]-=a[2]*r},Rt=[0,0,0,0];function ma(t,a,r,e){let i=r.n,o=t.e,s=G(t.f,i),p=q([t.f[0]-i[0]*s,t.f[1]-i[1]*s,t.f[2]-i[2]*s]),n=Q(p,i),h=G(t.v,p),u=G(t.v,n),m=-G(t.w,i),l=Math.hypot(h,u),f=a.brake>.1;r.boost&&Math.abs(r.d)<6&&h>0&&(o.turboT=j.turboT);for(let y=0;y<4;y++)Rt[y]=t.toca[y]?Math.max(.01,t.carga[y]):0;let c=Math.abs(t.u[1]),M=gt(o,h,u,m,t.st,a.gas,a.brake,Rt,e,Ft(c,.3,.7),Ft(c,.4,.7)),g=M[0],d=M[1],S=M[2],b=lt(l);t.amax=Math.max(8,l*b);let v=-T.bajaD,x=-T.bajaF,z=g*e,w=d*e;K(t,[i[0]*x,i[1]*x,i[2]*x],p[0]*z,p[1]*z,p[2]*z),K(t,[i[0]*v,i[1]*v,i[2]*v],n[0]*w,n[1]*w,n[2]*w),da(t,i,S*e);let C=o.desl[0]+o.desl[1]+o.desl[2]+o.desl[3]>1&&l>8?H(Math.abs(u)/7,0,1):0;t.frenoD=f?t.frenoD+e:0,t.beta=l>3?Math.atan2(u,h):0,t.giro=t.aireG=m,t.dr+=(C-t.dr)*Math.min(1,e*14),t.drOn=C>.15?1:0,t.patina[0]=t.patina[1]=o.exige,t.delta+=(t.st*pa(.46,.17,Math.min(1,l/60))-t.delta)*Math.min(1,e*30),t.marcha=Math.max(1,o.marcha),t.cambio=o.modo===1?1:0,t.rpm=o.rpm/j.rpm}function ca(t,a,r){let e=t.e;gt(e,t.vel,0,0,0,a.gas,a.brake,[0,0,0,0],r),t.marcha=Math.max(1,e.marcha),t.cambio=0,t.rpm=e.rpm/j.rpm;let i=G(t.w,t.l),o=-G(t.w,t.u),s=G(t.w,t.f),p=1,n=t.st;n*t.aireG>1e-4&&Math.abs(o)<3.14?o=t.aireG:(Math.abs(n)>.01&&Math.abs(t.aireG)>.001&&(p=3),t.aireG=o),a.brake>.01&&i>0&&(i=0);let h=p*(T.aire1+T.aire2*Math.hypot(i,o,s))*r;i-=i*h/T.Ix,o-=n*t.aireG>1e-4&&p===1?0:o*h/T.Iy,s-=s*h/T.Iz;for(let u=0;u<3;u++)t.w[u]=t.l[u]*i-t.u[u]*o+t.f[u]*s,t.v[u]*=1-T.aireV*r;t.frenoD=a.brake>.1?t.frenoD+r:0,t.giro=o,t.dr=Math.max(0,t.dr-r*2),t.drOn=0,t.patina[0]=t.patina[1]=0,t.beta=0}function Ma(t,a,r){for(let[e,i]of Ot)for(let o of[-.28,.55]){let s=St(a,e*.85,o,i);N[0]=a.p[0]+s[0],N[1]=a.p[1]+s[1],N[2]=a.p[2]+s[2];let p=at(t,N,a.i,a.W);if(p.gap||p.h>0||p.h<-1.1||Math.abs(p.d)>W+.3)continue;let n=it(a,s,p.n),h=Math.min(3,-p.h*12);if(n>=h)continue;let u=(h-n)/xt(a,s,p.n);K(a,s,p.n[0]*u,p.n[1]*u,p.n[2]*u,T.giroGolpe);let m=[a.v[0]-p.n[0]*n,a.v[1]-p.n[1]*n,a.v[2]-p.n[2]*n],l=Math.hypot(...m)||1,f=-Math.min(T.roceGolpe*u,l*.3)/l;K(a,s,m[0]*f,m[1]*f,m[2]*f,T.giroGolpe),a.landed=Math.max(a.landed,-n),a.raspa=Math.max(a.raspa,.5)}}function ba(t,a,r,e){if(r.gap&&!r.malla||Math.abs(r.d)<W-2.9||Math.abs(r.d)>W+.6)return;let i=W-.05;for(let o=0;o<2;o++)for(let[s,p]of Ot){let n=St(a,s,-.1,p);N[0]=a.p[0]+n[0],N[1]=a.p[1]+n[1],N[2]=a.p[2]+n[2];let h=at(t,N,a.i,a.W),u=Math.abs(h.d)-i;if(u<=0||u>2.6||h.gap&&!h.malla||h.h<(h.malla?-2:-.8)||h.h>(h.malla?7.5:2.6))continue;let m=-Math.sign(h.d),l=[h.r[0]*m,h.r[1]*m,h.r[2]*m],f=it(a,n,l);if(!o){let c=Math.min(u,.5)*.25;for(let M=0;M<3;M++)a.p[M]+=l[M]*c}if(f<0){if(h.malla&&a.air){a.raspa=1,a.raspaLado=Math.sign(h.d);for(let d=0;d<3;d++)a.v[d]-=l[d]*f,a.w[d]*=.8;continue}let c=-f/xt(a,n,l);K(a,n,l[0]*c,l[1]*c,l[2]*c,T.giroGolpe);let M=G(a.v,h.t),g=-Math.sign(M)*Math.min(Math.abs(M),T.roceGolpe*c);K(a,n,h.t[0]*g,h.t[1]*g,h.t[2]*g,T.giroGolpe),h.malla||(a.e.paredT=j.paredT),-f>1.2&&(a.hit=Math.max(a.hit,-f)),a.raspa=1,a.raspaLado=Math.sign(h.d)}}}function ga(t,a,r,e,i){a.suelo===4&&!e.loop&&!e.gap&&!e.rampa&&Math.abs(a.d)<W-1.5&&a.v[0]*e.t[0]+a.v[1]*e.t[1]+a.v[2]*e.t[2]>12&&(a.segT+=i,a.segT>.25&&(a.segT=0,a.seguro={s:a.s,v:a.vel})),a.fuera=e.h<-4||Math.abs(e.d)>W+9||a.p[1]<-4.3?a.fuera+i:0,a.volcado=!a.air&&a.suelo<3||G(a.u,e.n)<.2&&e.h<1.6?a.volcado+i:0,a.parado=a.vel<2.5&&a.t>1.5&&r.gas>.3&&!a.air?a.parado+i:0,(a.fuera>.3||a.volcado>1.3||a.airT>4.5)&&va(t,a)}function va(t,a){let r=Math.max(6,a.seguro.s-45),e=nt(t,r).i,i=H(a.seguro.v*.8,25,62);for(let p=0;p<110;p++){let n=t.pts[t.abierta?Math.min(e+p,t.N-1):(e+p)%t.N];if(n.gap||n.loop){i=Math.max(i,64);break}}let o=a.sTot-a.s,s=r-a.s;t.abierta||(s>t.length/2&&(s-=t.length),s<-t.length/2&&(s+=t.length)),Dt(t,a,r,0,i),a.sTot=o+(r-s)+s,a.fell++}function ht(t,a=()=>0,r=1){let e=t.N,i=t.abierta?n=>n<0?0:n>=e?e-1:n:n=>(n+e)%e,o=t.pts.map(n=>{let h=a(n.s);return[n.p[0]+n.r[0]*h,n.p[1]+n.r[1]*h,n.p[2]+n.r[2]*h]}),s=t.pts.map((n,h)=>{let m=o[i(h-5)],l=o[h],f=o[i(h+5)],c=q([l[0]-m[0],l[1]-m[1],l[2]-m[2]]),M=q([f[0]-l[0],f[1]-l[1],f[2]-l[2]]),g=(Math.hypot(l[0]-m[0],l[1]-m[1],l[2]-m[2])+Math.hypot(f[0]-l[0],f[1]-l[1],f[2]-l[2]))/2;return G([M[0]-c[0],M[1]-c[1],M[2]-c[2]],n.r)/g}),p=t.pts.map((n,h)=>{let u=Math.abs(s[h]);if(n.loop||n.gap||u<1e-4)return 150;let m=14;for(;m<150&&m*u<lt(m)*r*.97;)m++;return m});for(let n=0;n<2;n++)for(let h=e-1;h>=0;h--){let u=p[i(h+1)];p[h]=Math.min(p[h],Math.sqrt(u*u+80*t.pts[h].len))}return{d:t.pts.map(n=>a(n.s)),kap:s,vm:p}}function qt(t,a,r){let e=Math.max(a.vel,8),i=6+e*.2,o=nt(t,a.s+i),s=o.i,p=r?r.d[s]:0,n=[o.p[0]+o.r[0]*p-a.p[0],o.p[1]+o.r[1]*p-a.p[1],o.p[2]+o.r[2]*p-a.p[2]],h=a.q2,u=Q(q(a.v[0]||a.v[1]||a.v[2]?a.v:a.f),h.n),m=Math.hypot(...n)||1,l=G(n,u);if(h.loop||o.loop){let g=Math.atan2(G(a.v,h.r),G(a.v,h.t));m=i,l=(p-a.d)*Math.cos(g)-i*Math.sin(g)+h.kr*i*i/2}let f=2*e*H(l/m,-1,1)/m,c=H((f+(f-a.giro)*.7)/Math.max(.3,lt(e)),-1,1),M=a.vel-(r?r.vm[Math.min(t.N-1,a.i+2)]:200);return{steer:Math.abs(c)<.015?0:c,gas:M>.8?0:1,brake:M>3?1:0,digital:!1}}var Ht={looping:350,tirabuzon:270,espiral:620,salto:320,gran:390,bol:430,chicane:260,eses:260,horquilla:260,cresta:190,baches:125,cuesta:115,turbo:80},V={rot:"Lado",def:1,op:[[-1,"Izquierda"],[1,"Derecha"]]},Z=(t,a,r,e)=>{let i=[];for(let o=t;o<=a;o+=r)i.push([o,e(o)]);return i},Sa=(t,a=80)=>Math.max(60,Math.round(Math.sqrt(Math.abs(t)*5.77*a*a/22.5)/5)*5),wa={48:6,70:9,110:14},ka={recta:{aj:{largo:{rot:"Largo",def:60,op:Z(20,200,20,t=>t+" m")}},z:t=>[["S",t.largo]]},turbo:{aj:{},z:()=>[["S",36,{turbo:1}],["S",34]]},curva:{aj:{lado:V,grados:{rot:"Giro",def:90,op:Z(15,180,15,t=>t+"\\xB0")},radio:{rot:"Radio",def:70,op:[[48,"Cerrada"],[70,"Normal"],[110,"Abierta"]]}},z:t=>[["C",t.radio,t.lado*t.grados,{peralte:wa[t.radio]}],["S",20]]},horquilla:{aj:{lado:V},z:t=>[["S",40],["C",48,t.lado*180,{peralte:8}],["S",24]]},bol:{aj:{lado:V,grados:{rot:"Giro",def:180,op:Z(90,270,30,t=>t+"\\xB0")},alto:{rot:"Desnivel",def:0,op:Z(-14,14,7,t=>t?(t>0?"Sube ":"Baja ")+Math.abs(t)+" m":"Llano")}},z:t=>[["S",30],["C",78,t.lado*t.grados,{peralte:34,dy:t.alto}],["S",24]]},espiral:{aj:{lado:V,vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[1.5,"1 y media"],[2,"2"]]},sube:{rot:"Sentido",def:1,op:[[1,"Sube"],[-1,"Baja"]]}},z:t=>[["S",30],["C",62,t.lado*t.vueltas*360,{peralte:16,dy:t.sube*t.vueltas*14}],["S",30]]},chicane:{aj:{lado:V,grados:{rot:"Quiebro",def:45,op:[[30,"Suave"],[45,"Normal"],[60,"Fuerte"]]}},z:t=>[["C",82,t.lado*t.grados,{peralte:7}],["C",82,-t.lado*t.grados,{peralte:7}],["S",24]]},eses:{aj:{lado:V},z:t=>[["C",70,t.lado*34,{peralte:6}],["C",70,-t.lado*68,{peralte:8}],["C",70,t.lado*34,{peralte:6}],["S",24]]},cuesta:{aj:{alto:{rot:"Desnivel",def:8,op:Z(-20,20,4,t=>(t>0?"Sube ":"Baja ")+Math.abs(t)+" m").filter(t=>t[0])}},z:t=>[["S",Sa(t.alto),{dy:t.alto}]]},cresta:{aj:{tam:{rot:"Tama\\xF1o",def:2,op:[[1,"Suave"],[2,"Normal"],[3,"Fuerte"]]}},z:t=>{let a=[0,70,64,58][t.tam],r=[0,3.4,4,4.6][t.tam];return[["S",a,{dy:r}],["S",a+14,{dy:-r}],["S",34]]}},baches:{aj:{veces:{rot:"Cu\\xE1ntos",def:4,op:Z(2,7,1,String)}},z:t=>[["S",t.veces*20,{baches:t.veces,alto:.8}],["S",26]]},salto:{aj:{tam:{rot:"Tama\\xF1o",def:2,op:[[1,"Corto"],[2,"Normal"],[3,"Largo"]]}},z:t=>{let a=t.tam;return[["S",36,{turbo:1}],["S",30],["R",40,[0,.9,1.1,1.3][a]],["G",[0,20,26,32][a],-[0,1.2,1.5,1.8][a]],["L",110,-[0,3.8,4.6,5.2][a]],["S",54]]}},gran:{aj:{tam:{rot:"Tama\\xF1o",def:1,op:[[1,"Grande"],[2,"Enorme"]]}},z:t=>[["S",36,{turbo:1}],["S",34],["R",44,[0,1.5,1.8][t.tam]],["G",[0,42,54][t.tam],-[0,6,8][t.tam]],["L",130,-[0,5.4,6.4][t.tam]],["S",76]]},looping:{aj:{lado:{...V,rot:"Sale por la"},radio:{rot:"Tama\\xF1o",def:26,op:[[24,"Peque\\xF1o"],[26,"Normal"],[29,"Grande"]]}},z:t=>[["S",34,{turbo:1}],["S",20],["O",t.radio,t.lado*27],["S",96]]},tirabuzon:{aj:{lado:{...V,rot:"Gira a la"},vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[2,"2"]]}},z:t=>[["S",34,{turbo:1}],["S",20],["T",t.vueltas>1?250:140,t.lado*t.vueltas,9],["S",44]]}};var Bt=(t,a)=>9.5+(t.roll||a.roll?9:0);function Wt(t,a){for(let r=0;r<a.length;r+=3){let e=a[r];for(let i=0;i<t.length-45+r&&!(i>=t.length);i+=3){let o=t[i],s=o.p[0]-e.p[0],p=o.p[2]-e.p[2];if(s*s+p*p<676&&Math.abs(o.p[1]-e.p[1])<Bt(o,e))return!0}}for(let r=0;r<a.length;r+=3)for(let e=r+60;e<a.length;e+=3){let i=a[r],o=a[e],s=Math.hypot(i.p[0]-o.p[0],i.p[2]-o.p[2]);if(s<24.5&&Math.abs(i.p[1]-o.p[1])<Bt(i,o)&&!(i.loop&&o.loop&&s>20))return!0}return!1}var ja=t=>()=>{t=t+1831565813|0;let a=Math.imul(t^t>>>15,1|t);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296},Kt=["desierto","valle","costa","noche"],Vt={desierto:[["Barranco","Ca\\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\\xE1mpago","sin Frenos","del B\\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\\xFAnel"],["de Ne\\xF3n","del Gato","de la Luna","del V\\xE9rtigo","sin Sem\\xE1foros","de Medianoche","de los Focos","del Eclipse"]]};var za=(t,a=Math.random)=>{let[r,e]=Vt[t]||Vt.valle;return r[Math.floor(a()*r.length)]+" "+e[Math.floor(a()*e.length)]};function Ca(t,a){let r=(n,h)=>n+t()*(h-n),e=(n,h,u=1)=>Math.round(r(n,h)/u)*u,i=t()<.5?-1:1,o=(n,h)=>["S",e(n[0],n[1],2),h],s=(n,h,u=.75)=>u*30*n*n/(5.77*h*h),p=a.y;return{recta:()=>[o([40,90])],turbo:()=>[["S",36,{turbo:1}],o([30,60])],rapida:()=>[["C",e(92,130,2),i*e(35,100,5),{peralte:e(8,20)}],o([16,40])],chicane:()=>{let n=e(74,96,2),h=e(35,60,5);return[["C",n,i*h,{peralte:e(5,10)}],["C",n,-i*h,{peralte:e(5,10)}],o([20,40])]},media:()=>[o([36,60]),["C",e(60,80,2),i*e(60,130,5),{peralte:e(5,14)}],o([20,40])],horquilla:()=>[o([56,80]),["C",e(44,54,2),i*e(120,180,5),{peralte:e(5,12)}],o([24,44])],bol:()=>{let n=e(160,270,10),h=p>24?-1:p<19?1:i,u=e(68,88,2);return[o([30,50]),["C",u,i*n,{peralte:e(28,38),dy:h*e(9,13)}],o([24,44])]},cuesta:()=>{let n=e(90,140,5),h=Math.min(12,s(n,88)),u=(p>30?-1:p<16?1:i)*r(.6,1)*h;return[["S",n,{dy:Math.round(u*10)/10}]]},cresta:()=>{let n=e(56,70,2),h=r(3.2,4.6);return[["S",n,{dy:Math.round(h*10)/10}],["S",n+14,{dy:-Math.round(h*10)/10}],o([30,50])]},salto:()=>[["S",36,{turbo:1}],o([26,40]),["R",40,e(9,13)/10],["G",e(22,30,2),-e(12,18)/10],["L",e(100,114,2),-e(38,52)/10],o([50,70])],gran:()=>[["S",36,{turbo:1}],o([26,36]),["R",44,e(14,18)/10],["G",e(40,52,2),-e(50,80)/10],["L",130,-e(50,64)/10],o([70,90])],looping:()=>[["S",34,{turbo:1}],o([14,26]),["O",e(24,28),i*27],o([90,110])],tirabuzon:()=>[["S",34,{turbo:1}],o([16,26]),["T",e(134,150,2),i,e(8,10)],o([40,60])],espiral:()=>{let n=t()<.3?1.5:1,h=p>27?-1:1;return[o([30,44]),["C",e(58,70,2),i*n*360,{peralte:e(12,20),dy:h*n*14}],o([26,44])]},baches:()=>{let n=e(3,5);return[["S",n*20,{baches:n,alto:e(6,9)/10}],o([24,40])]},eses:()=>{let n=e(62,78,2),h=e(28,42,2);return[["C",n,i*h,{peralte:6}],["C",n,-i*2*h,{peralte:8}],["C",n,i*h,{peralte:6}],o([20,40])]}}}var Ta={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:12,gran:9,looping:9,tirabuzon:9,espiral:4,baches:5,eses:8},ya={looping:1,tirabuzon:1,espiral:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2,cuesta:2,media:3,rapida:3,chicane:2,eses:2},_t={...Ht,recta:65,rapida:170,media:215},Ut={recta:[.15,1,"n"],turbo:[.35,1,"n"],rapida:[.45,1,"c"],media:[.42,0,"c"],horquilla:[.5,-1,"c"],bol:[.65,0,"c"],espiral:[.7,0,"c"],chicane:[.5,0,"z"],eses:[.5,0,"z"],cuesta:[.3,1,"r"],cresta:[.55,1,"a"],baches:[.4,0,"r"],salto:[.75,1,"a"],gran:[.95,1,"a"],looping:[.9,1,"g"],tirabuzon:[1,1,"g"]},P=/looping|tirabuzon|gran|salto/,ut=/horquilla|media|bol|espiral|chicane|eses/,Ia=t=>.42+.26*Math.exp(-(((t-.16)/.1)**2))+.5*Math.exp(-(((t-.78)/.14)**2));function wt(t){let a=0,r=t.length;for(let e=0;e<r;e++){let i=t[e],[o,,s]=Ut[i],p=(e+.5)/r,n=t[e-1];if(a+=3*(o-Ia(p))**2,n){let[,h,u]=Ut[n];n===i?a+=6:s===u&&s!=="n"?a+=s==="c"?1:2.6:s==="n"&&u==="n"&&(a+=2.5),P.test(i)&&P.test(n)&&(a+=4),/looping|tirabuzon|gran/.test(i)&&h>0&&(a-=.7),h<0&&!/turbo|salto|gran|looping|tirabuzon/.test(i)&&(a+=.6),P.test(n)&&ut.test(i)&&(a-=.6),/cresta|baches/.test(n)&&P.test(i)&&(a+=2),/salto|gran/.test(n)&&/chicane|eses/.test(i)&&(a+=.8),n==="turbo"&&P.test(i)&&(a+=1.6)}for(let h=e-2;h>=0&&h>e-5;h--)t[h]===i&&(a+=P.test(i)?2.4/(e-h):1/(e-h))}return ut.test(t.slice(0,3).join())||(a+=1),a}function Ea(t,a,r,e){let i=[],o={},s=l=>{i.push(l),o[l]=(o[l]||0)+1,p+=_t[l]},p=420;for(let l in r)for(let f=0;f<r[l];f++)s(l);let n=i.length,h=()=>i.filter(l=>P.test(l)).length,u=()=>i.filter(l=>ut.test(l)||l==="rapida").length;a=Math.max(a,p+n*70);for(let l=0;l<60&&(p<a-60||i.length<2*Math.max(0,...Object.values(r))+(n?1:0)||u()<3||u()<i.length*.34);l++){let f=u()<i.length*.34||u()<3,c=Object.entries(Ta).filter(([d])=>!r[d]&&(o[d]||0)<ya[d]+(n>5?2:0)&&(e!=="curvas"||/recta|turbo|rapida|media|cuesta/.test(d))&&!(f&&!(ut.test(d)||d==="rapida"))&&!(P.test(d)&&h()>=3)&&!(d==="espiral"&&o.bol));if(!c.length)break;let M=t()*c.reduce((d,S)=>d+S[1],0),g=c[0][0];for(let d of c)if(M-=d[1],M<=0){g=d[0];break}s(g)}let m=()=>i.filter(l=>P.test(l)).length;for(let l=0;!n&&e!=="curvas"&&m()<1+(a>1750)&&l<20;l++){let f=["salto","looping","gran","tirabuzon"][Math.floor(t()*4)];if(!o[f]&&!(r[f]<0)){let c=i.findIndex(M=>/media|rapida|cuesta|recta/.test(M));c>=0&&i.splice(c,1),s(f)}}return i}function Ga(t,a){let r=null,e=1e9;for(let i=0;i<3;i++){let o=[...a];for(let p=o.length-1;p>0;p--){let n=Math.floor(t()*(p+1));[o[p],o[n]]=[o[n],o[p]]}let s=wt(o);for(let p=0;p<260;p++){let n=Math.floor(t()*o.length),h=Math.floor(t()*o.length);if(o[n]===o[h])continue;[o[n],o[h]]=[o[h],o[n]];let u=wt(o);u<=s?s=u:[o[n],o[h]]=[o[h],o[n]]}s<e&&(e=s,r=o)}return[r,e]}function La(t,a=1500,{pide:r={},resto:e="sorpresa"}={}){let i=13+t()*13,o=[],s=[],p=[],n=[],h=[0,i,0],u=0,m=(S,b)=>{let v=_(b,0,h,u);if(v.pts.some(x=>x.p[1]<(x.roll?11:7)||x.p[1]>46&&!x.loop||Math.abs(x.p[0])>620||Math.abs(x.p[2])>620)||Wt(s,v.pts))return!1;n.push([s.length,o.length,h,u]);for(let x of v.pts)s.push(x);return h=v.p,u=v.yaw,p.push([S,o.length,b.length]),o.push(...b),!0},l=()=>{let[S,b,v,x]=n.pop();s.length=S,o.length=b,h=v,u=x,p.pop()},[f,c]=Ga(t,Ea(t,a,r,e));m("salida",[["S",60,{salida:1}]]),P.test(f[0])||f[0]==="turbo"||r.turbo<0?m("recta",[["S",60]]):m("turbo",[["S",36,{turbo:1}],["S",40]]);let M=0,g=0,d=n.length;for(;M<=f.length;){let S=!1;for(let b=0;b<9&&!S;b++)S=M<f.length?m(f[M],Ca(t,{y:h[1]})[f[M]]()):b?!1:m("meta",[["S",60],["S",210,{meta:1}]]);if(S){M++;continue}if(++g>26)return null;if(M<f.length-1&&t()<.4){let b=-1,v=1e9;for(let x=M+1;x<f.length;x++){if(f[x]===f[M])continue;let z=[...f];[z[M],z[x]]=[z[x],z[M]];let w=wt(z)+t()*2;w<v&&(v=w,b=x)}if(b>0&&v<c+6){[f[M],f[b]]=[f[b],f[M]];continue}}for(let b=1+Math.floor(t()*3);b>0&&n.length>d;b--)l(),M--}return{layout:o,y0:Math.round(i*10)/10,plan:p,orden:f}}function Aa(t,a=2.4){let r=10.5-a,e=t.N,i=t.length,o=null,s=null,p=0,n=h=>{if(!s)return 0;let u=s.length,m=Math.max(0,Math.min(u-1.001,h/i*e/p)),l=Math.floor(m),f=m-l,c=b=>s[b<0?0:b>=u?u-1:b],M=c(l-1),g=c(l),d=c(l+1),S=c(l+2);return Math.max(-r,Math.min(r,.5*(2*g+(d-M)*f+(2*M-5*g+4*d-S)*f*f+(3*g-M-3*d+S)*f*f*f)))};for(let[h,u]of[[32,150],[16,120],[8,60]]){let m=Math.ceil(e/h),l=new Float64Array(m),f=[];for(let g=0;g<m;g++){let d=t.pts[Math.min(e-1,g*h)];f.push(d),l[g]=n(d.s)}s=l,p=h,o=f;let c=t.abierta?g=>g<0?0:g>=m?m-1:g:g=>(g+m)%m,M=f.map((g,d)=>[g.p[0]+g.r[0]*l[d],g.p[1]+g.r[1]*l[d],g.p[2]+g.r[2]*l[d]]);for(let g=0;g<u;g++)for(let d=0;d<m;d++){let S=f[d],b=0;if(!(S.loop||S.gap||S.malla)){let v=M[c(d-2)],x=M[c(d-1)],z=M[c(d+1)],w=M[c(d+2)];for(let C=0;C<3;C++)b+=((4*(x[C]+z[C])-v[C]-w[C])/6-S.p[C])*S.r[C];b=l[d]+(b-l[d])*1.25,b=b<-r?-r:b>r?r:b}l[d]=b;for(let v=0;v<3;v++)M[d][v]=S.p[v]+S.r[v]*b}}return n}function jt(t,a,{gas:r=1,graba:e=0,max:i=75}={}){let o=Pt(t),s=[],p=[],n=0,h=0,u=0,m=-9,l=null;for(;!o.done&&o.t<i;){let f=qt(t,o,a);f.gas*=r;let c=o.s,M=o.fell;if(kt(t,o,f),o.fell!==M&&l==null&&(l=c),o.hit>2&&o.t-m>.3&&(h++,m=o.t,u=Math.max(u,o.hit)),p.length<t.cps.length&&o.sTot>=t.cps[p.length]&&p.push(Math.round(o.t*1e3)/1e3),e&&(n+=vt,n>=1/30&&(n-=1/30,s.push([Math.round(o.p[0]*100)/100,Math.round(o.p[1]*100)/100,Math.round(o.p[2]*100)/100,...o.q.map(g=>Math.round(g*1e3)/1e3)]))),o.fell>2)break}return{t:o.done?Math.round(o.t*1e3)/1e3:99,golpes:h,peor:u,caidas:o.fell,cae:l,cp:p,ghost:s}}function zt(t){let a=Aa(t,3),r=null,e=null;for(let[p,n]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(r&&n<1)break;let h=ht(t,m=>a(m)*p,n),u=jt(t,h,{max:r?r.t:75});u.caidas||u.golpes||r&&u.t>=r.t||(r=u,e=[p,n])}let[i,o]=e||[0,.8],s=jt(t,ht(t,p=>a(p)*i,o),{graba:1});return{t:s.t,cp:s.cp,ghost:s.ghost,golpes:s.golpes,caidas:s.caidas,cae:s.cae,f:i,k:o}}function*Fa(t,{tema:a,largo:r,pide:e={},resto:i}={}){let o=ja(t),s=Object.values(e).reduce((u,m)=>u+Math.max(0,m),0),p=Object.entries(e).reduce((u,[m,l])=>u+Math.max(0,l)*_t[m],0),n=Math.max(35,12+p/40);a||=Kt[Math.floor(o()*Kt.length)];let h=za(a,o);for(let u=0;u<500;u++){let m=La(o,r||(i==="curvas"?1750:1500)+o()*(s?300:750),{pide:e,resto:i});if(yield u,!m)continue;let l=rt(m.layout,m.y0),f=jt(l,ht(l,()=>0,.72),{gas:.8,max:n*1.75});if(yield u,f.caidas||f.golpes>1||f.t>n*1.72)continue;let c=zt(l);if(!(c.caidas||c.golpes||c.t<(s||i==="curvas"?18:21)||c.t>n))return{semilla:t,nombre:h,tema:a,layout:m.layout,y0:m.y0,plan:m.plan,casa:c,intentos:u+1}}return null}function Qt(t,a){let r=Fa(t,a);for(let e;;)if(e=r.next(),e.done)return e.value}self.onmessage=t=>{let{id:a,que:r,semilla:e,op:i,layout:o,y0:s}=t.data,p=null;try{p=r==="genera"?Qt(e,i):zt(rt(o,s))}catch(n){p={error:String(n)}}self.postMessage({id:a,r:p})};})();
`;var Ys=null,Ew=0,Pa=new Map,_g=()=>new Promise(n=>setTimeout(n,0));function Bw(){if(Ys!==null)return Ys;try{Ys=new Worker(URL.createObjectURL(new Blob([Cg],{type:"text/javascript"}))),Ys.onmessage=n=>{let t=Pa.get(n.data.id);Pa.delete(n.data.id),t?.(n.data.r)},Ys.onerror=()=>{Ys=!1;for(let[n,t]of Pa)Pa.delete(n),t({error:1})}}catch{Ys=!1}return Ys}var Sg=n=>{let t=Bw();return t?new Promise(e=>{let i=++Ew,s=setTimeout(()=>{Pa.delete(i)&&e({error:1})},25e3);Pa.set(i,r=>{clearTimeout(s),e(r)}),t.postMessage({id:i,...n})}):Promise.resolve({error:1})};async function Ef(n,t,e={}){let i=await Sg({que:"genera",semilla:n,op:{tema:t,...e}});if(i===null||i&&!i.error)return i;let s=xg(n,{tema:t,...e});for(let r,a=performance.now();;){if(r=s.next(),r.done)return r.value;performance.now()-a>10&&(await _g(),a=performance.now())}}async function Ua(n,t){let e=await Sg({que:"casa",layout:n,y0:t});return e&&!e.error?e:(await _g(),xf(Os(n,t)))}var js=()=>({value:new Bt}),zt={uSol:{value:new k(0,1,0)},uLuz:js(),uAlto:js(),uBajo:js(),uNiebla:js(),uNieblaSol:js(),uNieblaK:{value:.001},uCenit:js(),uHoriz:js(),uSombra:{value:null},uMSombra:{value:new $t},uTexel:{value:1/2048},uSombraK:{value:0},uCoche:{value:null},uMCoche:{value:new $t},uCocheN:{value:0},uMSuelo:{value:new $t},uObra:{value:1e9},uT:{value:0},uFaro:{value:0},uCielo:{value:null},uCieloK:{value:1},uPiso:js(),uTaps:{value:1},uNorte:{value:new k(0,1,0)}},Eg=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*nz(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}`;function tn(n={}){let t={},e={...zt,uColor:{value:new Bt(n.color??16777215)}};n.map&&(t.MAPA=1,e.uMap={value:n.map}),n.mapaMundo&&(t.MUNDO=n.mapaMundo.toFixed(5)),n.brillo&&(t.BRILLO=1,e.uBrillo={value:new k(...n.brillo)}),n.emite&&(t.EMITE=1,e.uEmite={value:n.emite});for(let[s,r]of[["plano","PLANO"],["col","COLOR"],["obra","OBRA"],["coche","COCHE"],["sinSombra","SINSOMBRA"],["agua","AGUA"],["solo","SOLO"],["suave","SUAVE"]])n[s]&&(t[r]=1);return n.viento!==void 0&&(t.VIENTO=n.viento.toFixed(3)),n.mueve&&(t.MUEVE=1,e.uMueve=n.mueve),new xe({defines:t,uniforms:e,side:n.doble?_e:Gi,transparent:!!n.transparente,depthWrite:!n.transparente,polygonOffset:!!n.encima,polygonOffsetFactor:-(n.encima||0),polygonOffsetUnits:-(n.encima||0),blending:n.suma?Jn:Fs,vertexShader:`
    #ifdef COLOR
    attribute vec3 color;
    #endif
    #ifdef OBRA
    attribute vec4 obra;uniform highp float uObra;
    #endif
    uniform mat4 uMSombra,uMCoche,uMSuelo;uniform float uT;
    #ifdef MUEVE
    uniform vec2 uMueve;
    #endif
    varying vec3 vW,vN,vC,vS;varying vec2 vU;
    #ifdef COCHE
    varying vec3 vK,vJ;
    #endif
    void main(){
      vec3 p=position,n=normal;vec3 c=vec3(1.);
      #ifdef USE_INSTANCING
      p=(instanceMatrix*vec4(p,1.)).xyz;{mat3 M=mat3(instanceMatrix);n=M*(n/vec3(dot(M[0],M[0]),dot(M[1],M[1]),dot(M[2],M[2])));}
      #ifdef USE_INSTANCING_COLOR
      c*=instanceColor;
      #endif
      #else
      p=(modelMatrix*vec4(p,1.)).xyz;n=mat3(modelMatrix)*n;
      #endif
      #ifdef COLOR
      c*=color;
      #endif
      #ifdef VIENTO
      {float a=max(position.y-VIENTO,0.);p.xz+=vec2(sin(uT*1.7+p.x*.13+p.z*.21),cos(uT*1.3+p.x*.17))*a*a*.012;}
      #endif
      #ifdef OBRA
      {float k=clamp((uObra-obra.w)/70.,0.,1.),e=1.-pow(1.-k,3.),a=(1.-e)*.9;vec3 q=p-obra.xyz;q.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz;p=obra.xyz+q*mix(.55,1.,e);p.y+=(1.-e)*34.-sin(k*3.1416)*1.2*step(.6,k);if(k<=0.)p=vec3(0.,-9999.,0.);}
      #endif
      vW=p;vN=n;vC=c;vU=uv;
      #ifdef MUEVE
      vU+=uMueve*uT;
      #endif
      vec3 nn=normalize(n);vS=(uMSombra*vec4(p+nn*.22,1.)).xyz;
      #ifdef COCHE
      vK=(uMCoche*vec4(p,1.)).xyz;vJ=(uMSuelo*vec4(p,1.)).xyz;
      #endif
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    precision highp sampler2DShadow;
    uniform vec3 uColor,uSol,uLuz,uAlto,uBajo,uNiebla,uNieblaSol,uCenit,uHoriz;uniform float uNieblaK,uTexel,uSombraK,uT,uTaps;uniform highp float uObra;uniform sampler2DShadow uSombra;
    #ifdef MAPA
    uniform sampler2D uMap;
    #endif
    #ifdef BRILLO
    uniform vec3 uBrillo;
    #endif
    #ifdef EMITE
    uniform float uEmite;
    #endif
    #ifdef COCHE
    uniform sampler2D uCoche;uniform float uCocheN,uFaro;varying vec3 vK,vJ;
    #endif
    varying vec3 vW,vN,vC,vS;varying vec2 vU;
    ${n.agua||n.suelo?Eg:"float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}"}
    vec3 cieloDe(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHoriz,uCenit,1.-exp(-h*3.2));return c+uNieblaSol*pow(max(dot(d,uSol),0.),24.)*.5;}
    float sombra(){
      #ifdef SINSOMBRA
      return 1.;
      #else
      if(uSombraK<=0.||vS.x<0.||vS.x>1.||vS.y<0.||vS.y>1.||vS.z>1.)return 1.;
      float z=vS.z-.0004;
      float s;if(uTaps>.5){float a=h21(gl_FragCoord.xy)*6.283;vec2 r=vec2(cos(a),sin(a))*uTexel*1.15,q=vec2(-r.y,r.x);
      s=(texture(uSombra,vec3(vS.xy+r,z))+texture(uSombra,vec3(vS.xy-r,z))+texture(uSombra,vec3(vS.xy+q,z))+texture(uSombra,vec3(vS.xy-q,z)))*.25;}else s=texture(uSombra,vec3(vS.xy,z));
      return mix(1.,s,uSombraK);
      #endif
    }
    void main(){
      vec4 b=vec4(uColor*vC,1.);
      vec3 V=cameraPosition-vW;float dist=length(V);V/=dist;
      #ifdef MAPA
      #ifdef MUNDO
      vec4 tx=texture2D(uMap,vW.xz*MUNDO);
      #else
      vec4 tx=texture2D(uMap,vU);
      #endif
      ${n.transparente?"b*=tx;":"b.rgb*=tx.rgb;"}
      #endif
      ${n.pinta||""}
      vec3 c;
      #ifdef SOLO
      c=b.rgb*uEmite;
      #else
      #ifdef PLANO
      vec3 N=normalize(cross(dFdx(vW),dFdy(vW)));
      #else
      vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;
      #endif
      #ifdef AGUA
      {vec2 q=vW.xz*.05;float e=.35;float n0=fbm(q+uT*.06),nx=fbm(q+vec2(e,0.)+uT*.06),ny=fbm(q+vec2(0.,e)+uT*.06);float l=1./(1.+dist*.004);N=normalize(vec3((n0-nx)*2.2*l,1.,(n0-ny)*2.2*l));}
      #endif
      float nl=dot(N,uSol),s=nl>0.?sombra():0.;
      #ifdef SUAVE
      nl=nl*.6+.4;
      #endif
      #ifdef COCHE
      float oc=0.;if(uCocheN>0.){vec3 k=vK;if(k.x>0.&&k.x<1.&&k.y>0.&&k.y<1.&&k.z>0.){float o=texture2D(uCoche,k.xy).r*uCocheN*(1.-smoothstep(.55,1.,k.z));s*=1.-o;}
      vec2 j=max(abs(vJ.xz)-vec2(.62,1.55),0.);oc=exp(-dot(j,j)*5.5)*(1.-smoothstep(.35,2.6,-vJ.y))*step(vJ.y,.6)*uCocheN;}
      #endif
      vec3 amb=mix(uBajo,uAlto,N.y*.5+.5);
      #ifdef COCHE
      amb*=1.-.82*oc;s*=1.-.6*oc;
      #endif
      #if defined(COCHE)&&defined(BRILLO)
      amb*=.55+.45*min(1.,s+.55);
      #endif
      c=b.rgb*(amb+uLuz*max(nl,0.)*s);
      #ifdef COCHE
      if(uFaro>0.&&vJ.z>1.8){float z=vJ.z-1.8,a=.55+z*.17,x=(abs(vJ.x)-.62)/a;c+=b.rgb*vec3(1.,.93,.80)*uFaro*exp(-x*x*1.6)*smoothstep(.2,4.5,z)*exp(-z*.055)*(1.-smoothstep(1.2,4.,abs(vJ.y)));}
      #endif
      #ifdef BRILLO
      {vec3 H=normalize(V+uSol);float nh=max(dot(N,H),0.),bl=uBrillo.y;
      #ifdef MAPA
      bl*=.4+1.2*tx.g;
      #endif
      c+=uLuz*pow(nh,uBrillo.x)*bl*s*max(nl,0.);float f=pow(1.-max(dot(N,V),0.),5.)*uBrillo.z;c=mix(c,cieloDe(reflect(-V,N)),min(f,.92));}
      #endif
      #ifdef EMITE
      c+=b.rgb*uEmite;
      #endif
      #endif
      #ifndef SINNIEBLA
      float ni=1.-exp(-pow(dist*uNieblaK,1.35));float so=pow(max(dot(-V,uSol),0.),6.);c=mix(c,mix(uNiebla,uNieblaSol,so*.75),ni);
      #endif
      gl_FragColor=vec4(c,b.a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})}var Oa={aniso:8,tex:new Set};function Bg(n,t){if(Oa.aniso===n)return;Oa.aniso=n;let e=t.getContext(),i=e.getExtension("EXT_texture_filter_anisotropic"),s=i?e.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT):1;for(let r of Oa.tex){r.anisotropy=Math.min(n,r.userData.tope);let a=t.properties.get(r).__webglTexture;a&&i&&(t.state.bindTexture(e.TEXTURE_2D,a),e.texParameterf(e.TEXTURE_2D,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s,r.anisotropy)))}t.state.unbindTexture()}function ri(n,t,e,{srgb:i=!0,rep:s=!0,aniso:r=8}={}){let a=document.createElement("canvas");a.width=n,a.height=t,e(a.getContext("2d",{willReadFrequently:!1}),n,t);let o=new Cr(a);return s&&(o.wrapS=o.wrapT=pa),i&&(o.colorSpace=fn),o.userData.tope=r,o.anisotropy=Math.min(r,Oa.aniso),r>1&&(Oa.tex.add(o),o.addEventListener("dispose",()=>Oa.tex.delete(o))),o}var Tw=`
uniform vec3 uSol,cenit,medio,horiz,halo,nubeC,nubeS,monteC;uniform float cubre,estrellas,monte,altoNube;varying vec3 vD;${Eg}
float monta(float a,float k){return fbm(vec2(a*3.2+k*7.,k))*.6+fbm(vec2(a*9.+k*3.,k+4.))*.22;}
void main(){vec3 d=normalize(vD);float h=max(d.y,0.),s=max(dot(d,uSol),0.);
 vec3 c=mix(horiz,medio,smoothstep(0.,.22,h));c=mix(c,cenit,smoothstep(.12,.95,h));
 if(estrellas>0.){vec2 q=d.xz/(d.y+.35)*90.;vec2 i=floor(q);float r=h21(i);vec2 f=fract(q)-.5-(vec2(h21(i+3.),h21(i+8.))-.5)*.7;c+=vec3(.8,.9,1.)*(1.-smoothstep(.0,.12,length(f)))*step(.93,r)*smoothstep(.02,.3,h)*estrellas*(.4+2.*h21(i+5.));
   float v=fbm(d.xz/(d.y+.3)*2.+3.);c+=vec3(.10,.07,.22)*smoothstep(.45,.8,v)*estrellas*.6;}
 c+=halo*(pow(s,6.)*.30+pow(s,40.)*.55);
 // dos capas de nubes con la cara del sol clara y la panza oscura
 if(cubre>0.&&d.y>.0){vec2 p=d.xz/(h+.16)*1.25;float w=fbm(p*.5+7.)*.9;float n=fbm(p*1.5+w),lu=fbm((p-uSol.xz*.16)*1.5+w);float m=smoothstep(1.-cubre,1.-cubre+.26,n)*smoothstep(.015,.16,h);
   float l=clamp((n-lu)*3.2+.62,0.,1.);vec3 nu=mix(nubeS,nubeC,l)+halo*pow(s,5.)*.35*(1.-m*.6);c=mix(c,nu,m*.94);
   float ci=fbm(vec2(p.x*.6,p.y*3.)*1.3+20.);c=mix(c,nubeC,smoothstep(.55,.95,ci)*.28*smoothstep(.1,.5,h));}
 c+=halo*smoothstep(.9994,.9998,s)*14.;
 // montes lejanos, m\xE1s claros cuanto m\xE1s lejos
 float a=atan(d.x,d.z);for(int i=0;i<3;i++){float k=float(i),t=monte*(.62-.17*k)*(monta(a,k+1.)-.10);if(d.y<t){c=mix(horiz,monteC,.30+.24*k);c=mix(c,halo,pow(s,5.)*.25);}}
 if(d.y<0.)c=mix(c,mix(horiz,monteC,.6),smoothstep(0.,.12,-d.y));
 gl_FragColor=vec4(c,1.);}`,zu=class{constructor(t,e=768){this.r=t,this.rt=new Dr(e,{type:Ln,generateMipmaps:!0,minFilter:hs}),this.cam=new Ns(.1,10,this.rt);let i=s=>({value:new k});this.m=new xe({side:hn,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uSol:zt.uSol,cenit:i(),medio:i(),horiz:i(),halo:i(),nubeC:i(),nubeS:i(),monteC:i(),cubre:{value:.5},estrellas:{value:0},monte:{value:.1},altoNube:{value:1}},vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Tw}),this.es=new ni,this.es.add(new ee(new xi(2,2,2),this.m)),this.malla=new ee(new xi(2,2,2),new xe({side:hn,depthWrite:!1,depthFunc:Es,uniforms:{t:{value:this.rt.texture}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform samplerCube t;varying vec3 d;void main(){gl_FragColor=vec4(textureCube(t,vec3(-d.x,d.yz)).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.malla.frustumCulled=!1,this.malla.renderOrder=40}pon(t){let e=this.m.uniforms;for(let i of["cenit","medio","horiz","halo","monteC"])e[i].value.set(...t[i]);e.nubeC.value.set(...t.nubes[1]),e.nubeS.value.set(...t.nubes[2]),e.cubre.value=t.nubes[0],e.estrellas.value=t.estrellas||0,e.monte.value=t.monte,this.cam.update(this.r,this.es),zt.uCielo.value=this.rt.texture}},Gu=class{constructor(t,e){let i={minFilter:Je,magFilter:Je,depthBuffer:!1,generateMipmaps:!1};this.r=t,this.a=new $e(128,128,i),this.b=new $e(128,128,i),this.cam=new _r(-4.2,4.2,4.2,-4.2,0,30),this.es=new ni,this.obj=new ee(e,new vi({color:16777215,side:_e,toneMapped:!1})),this.es.add(this.obj),this.es.background=new Bt(0),this.q=new ni,this.qm=new xe({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:new qt}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){float s=texture2D(t,v).r*.25+(texture2D(t,v+d*1.4).r+texture2D(t,v-d*1.4).r)*.24+(texture2D(t,v+d*3.2).r+texture2D(t,v-d*3.2).r)*.135;gl_FragColor=vec4(s);}"}),this.q.add(new ee(new Dn(2,2),this.qm)),this.qc=new cs,zt.uCoche.value=this.a.texture,this.B=new $t().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}pinta(t,e){let i=this.cam,s=zt.uSol.value;i.position.copy(t).addScaledVector(s,3),i.up.set(Math.abs(s.y)>.95?1:0,Math.abs(s.y)>.95?0:1,0),i.lookAt(t),i.updateMatrixWorld(),this.obj.position.copy(t),this.obj.quaternion.copy(e),zt.uMSuelo.value.compose(t,e,new k(1,1,1)).invert(),zt.uCocheN.value=1,zt.uMCoche.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).premultiply(this.B);let r=this.r,a=this.qm.uniforms,o=r.getRenderTarget();r.setRenderTarget(this.a),r.render(this.es,i);for(let[l,c,u,d]of[[this.a,this.b,1/128,0],[this.b,this.a,0,1/128]])a.t.value=l.texture,a.d.value.set(u,d),r.setRenderTarget(c),r.render(this.q,this.qc);r.setRenderTarget(o)}};var ps=new Bt,ku=new k,Qu=new k,Tg=new Xt,We=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.o=[],this.i=[]}get cuenta(){return this.p.length/3}vert(t,e,i,s,r,a,o,l,c,u,d,h){return this.p.push(t,e,i),this.n.push(s,r,a),this.u.push(o,l),this.c.push(c,u,d),h&&this.o.push(h[0],h[1],h[2],h[3]),this.p.length/3-1}mete(t,e,i,s){let r=t.attributes.position,a=t.attributes.normal,o=t.attributes.uv,l=t.attributes.color,c=this.cuenta;i!=null&&ps.set(i),Tg.getNormalMatrix(e);for(let u=0;u<r.count;u++){ku.fromBufferAttribute(r,u).applyMatrix4(e),Qu.fromBufferAttribute(a,u).applyMatrix3(Tg).normalize();let d=l&&i==null;this.vert(ku.x,ku.y,ku.z,Qu.x,Qu.y,Qu.z,o?o.getX(u):0,o?o.getY(u):0,d?l.getX(u):ps.r,d?l.getY(u):ps.g,d?l.getZ(u):ps.b,s)}if(t.index)for(let u=0;u<t.index.count;u++)this.i.push(c+t.index.getX(u));else for(let u=0;u<r.count;u++)this.i.push(c+u);return this}geo(){let t=new be,e=(i,s)=>new pe(new Float32Array(i),s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("color",e(this.c,3)),this.o.length&&t.setAttribute("obra",e(this.o,4)),t.setIndex(new pe(this.cuenta>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),t}},jB=new $t,Iw=new Ze,Rw=new Qn,Dw=new k,Lw=new k,Se=(n,t,e,i=0,s=0,r=0,a=1,o=a,l=a)=>new $t().compose(Dw.set(n,t,e),Iw.setFromEuler(Rw.set(i,s,r)),Lw.set(a,o,l)),mn=(n,t,e)=>new xi(n,t,e);function Bf(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3);for(let s=0;s<e.count;s++)ps.set(t(e.getX(s),e.getY(s),e.getZ(s))),i.set([ps.r,ps.g,ps.b],s*3);return n.setAttribute("color",new pe(i,3)),n}function Zs(n,t,e,i){let s=new Ts(n,t,Math.max(1,e.length));if(s.count=e.length,e.forEach((r,a)=>{s.setMatrixAt(a,r.m),r.c!==void 0&&s.setColorAt(a,ps.set(r.c))}),s.instanceMatrix.needsUpdate=!0,i){let r=new Float32Array(Math.max(1,e.length)*4);e.forEach((a,o)=>r.set(a.o,o*4)),n.setAttribute("obra",new os(r,4))}return s.frustumCulled=!1,s}var $s=n=>new k(n[0],n[1],n[2]),ms=16,Qo=new Bt,Nw=n=>()=>(n=n*16807%2147483647)/2147483647,Vo=n=>new $t().makeBasis($s(n.r),$s(n.up),$s(n.t).negate()).setPosition($s(n.p));function Fw(n){let t=Nw(77);return ri(1024,1024,(e,i,s)=>{e.fillStyle=n,e.fillRect(0,0,i,s);for(let o=0;o<80;o++){let l=t()*i,c=t()*s,u=40+t()*170,d=t()<.55?"rgba(14,14,20,.15)":"rgba(136,134,130,.09)";for(let h of[-s,0,s]){let f=e.createRadialGradient(l,c+h,0,l,c+h,u);f.addColorStop(0,d),f.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=f,e.fillRect(l-u,c+h-u,u*2,u*2)}}let r=e.getImageData(0,0,i,s),a=r.data;for(let o=0;o<a.length;o+=4){let l=(t()-.5)*24+(t()<.025?26:0)-(t()<.02?20:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}e.putImageData(r,0,0);for(let[o,l,c]of[[.29,.1,.26],[.41,.08,.34],[.59,.08,.34],[.71,.1,.26]]){let u=e.createLinearGradient((o-l)*i,0,(o+l)*i,0);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.5,`rgba(5,5,9,${c})`),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.fillRect((o-l)*i,0,2*l*i,s)}for(let o of[0,.5])e.strokeStyle="rgba(6,6,10,.6)",e.lineWidth=4,e.beginPath(),e.moveTo(0,s*o+2),e.lineTo(i,s*o+2),e.stroke(),e.strokeStyle="rgba(180,180,186,.14)",e.lineWidth=2,e.beginPath(),e.moveTo(0,s*o+6),e.lineTo(i,s*o+6),e.stroke();for(let o=0;o<7;o++){e.strokeStyle="rgba(8,8,12,.4)",e.lineWidth=1.5,e.beginPath();let l=t()*i,c=t()*s;e.moveTo(l,c);for(let u=0;u<9;u++)e.lineTo(l+=(t()-.5)*60,c+=t()*34);e.stroke()}e.fillStyle="#f2f4f7",e.fillRect(47,0,15,s),e.fillRect(i-62,0,15,s),e.fillStyle="rgba(242,244,247,.92)",e.fillRect(i/2-6,0,12,s*.25),e.fillRect(i/2-6,s*.5,12,s*.25),e.globalCompositeOperation="source-atop";for(let o=0;o<900;o++){e.fillStyle=`rgba(60,62,68,${t()*.5})`;let l=[47,i-62,i/2-6][o%3];e.fillRect(l+t()*13,t()*s,1+t()*3,1+t()*5)}},{aniso:16})}var Pw=n=>ri(256,32,(t,e,i)=>{for(let r=0;r<2;r++)t.fillStyle=n.borde[r],t.fillRect(r*e/2,0,e/2,i);let s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"rgba(0,0,0,.22)"),s.addColorStop(.3,"rgba(255,255,255,.10)"),s.addColorStop(1,"rgba(0,0,0,.16)"),t.fillStyle=s,t.fillRect(0,0,e,i)}),Uw=n=>ri(2048,128,(t,e,i)=>{let r=e/16,[a,o,l]=n.chapa;t.fillStyle=a,t.fillRect(0,0,e,i);for(let u=0;u<16;u++){let d=u*r;u%8===2||u%8===3?(t.fillStyle=o,t.fillRect(d,0,r,i)):u%8===6&&(t.fillStyle=l,t.fillRect(d,0,r,i))}t.fillStyle="#fff";for(let u of[2,10])for(let d=0;d<4;d++){let h=u*r+26+d*r*.47;t.beginPath(),t.moveTo(h,i*.24),t.lineTo(h+22,i*.24),t.lineTo(h+44,i*.5),t.lineTo(h+22,i*.76),t.lineTo(h,i*.76),t.lineTo(h+22,i*.5),t.fill()}t.fillStyle=l,t.fillRect(0,i*.86,e,i*.14),t.fillStyle=o,t.fillRect(0,i*.8,e,i*.05);for(let u=0;u<16;u++){let d=u*r;t.fillStyle="rgba(0,0,0,.42)",t.fillRect(d,0,3,i),t.fillStyle="rgba(255,255,255,.4)",t.fillRect(d+3,0,2,i),t.fillStyle="rgba(0,0,0,.35)";for(let h of[12,i-30])for(let f of[10,r-10])t.fillRect(d+f,h,4,4)}let c=t.createLinearGradient(0,0,0,i);c.addColorStop(0,"rgba(255,255,255,.16)"),c.addColorStop(.5,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(20,14,10,.42)"),t.fillStyle=c,t.fillRect(0,0,e,i)},{aniso:16}),Ow=()=>ri(256,256,(n,t,e)=>{n.clearRect(0,0,t,e),n.lineJoin="miter";for(let i of[64,192])n.strokeStyle="rgba(255,255,255,.95)",n.lineWidth=26,n.beginPath(),n.moveTo(14,i+40),n.lineTo(128,i-34),n.lineTo(242,i+40),n.stroke()}),Hw=()=>ri(128,128,(n,t,e)=>{n.clearRect(0,0,t,e),n.strokeStyle="rgba(214,224,240,.9)",n.lineWidth=6,n.beginPath(),n.moveTo(0,0),n.lineTo(t,e),n.moveTo(t,0),n.lineTo(0,e),n.stroke()}),zw=()=>ri(256,256,(n,t,e)=>{n.fillStyle="#0d1016",n.fillRect(0,0,t,e),n.strokeStyle="#ffd21a",n.lineWidth=44,n.lineJoin="miter";for(let i of[66,152])n.beginPath(),n.moveTo(i-26,36),n.lineTo(i+50,128),n.lineTo(i-26,220),n.stroke();n.lineWidth=9,n.strokeRect(7,7,t-14,e-14)},{rep:!1});function Tf(n,t,e){return ri(1024,160,(i,s,r)=>{let a=i.createLinearGradient(0,0,s,0);if(a.addColorStop(0,t[0]),a.addColorStop(1,t[1]),i.fillStyle=a,i.fillRect(0,0,s,r),e)for(let o=0;o<8;o++)for(let l=0;l<4;l++)i.fillStyle=(o+l)%2?"#fff":"#101218",i.fillRect(o*20,l*40,20,40),i.fillRect(s-160+o*20,l*40,20,40);i.fillStyle="rgba(255,255,255,.18)";for(let o=0;o<5;o++)i.beginPath(),i.moveTo(170+o*24,0),i.lineTo(186+o*24,0),i.lineTo(106+o*24+40,r),i.lineTo(90+o*24+40,r),i.fill();i.fillStyle="#fff",i.font='italic 900 112px "Arial Black",Arial,sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(n,s/2,r/2+8,s-360)},{rep:!1})}var Gw={},Vu=(n,t)=>Gw[n]||=t();function Ig(n,t,e){let i=new rn,{pts:s,N:r}=n,a=[],o=!n.abierta,l=[Pw(t),Uw(t)],c=Vu("asf"+t.asfalto,()=>Fw(t.asfalto)),u=E=>s[o?E%r:Math.min(E,r-1)],d=E=>E>=r?n.length:s[E].s,h=Math.ceil((o?r:r-1)/ms),f=[];for(let E=0;E<h;E++){let R=u(Math.min(r-1,E*ms+ms/2));f.push([R.p[0],R.p[1],R.p[2],d(E*ms)])}let g=Array.from({length:h},(E,R)=>{for(let D=R*ms;D<=(R+1)*ms&&D<r;D++)if(s[D].cv>.001)return!0;return!1}),v=E=>f[Math.min(h-1,Math.floor(E/ms))],p=(E,R,D,{vl:P=12,color:U,si:z,tumbada:L,partes:J=1,v0:nt=0,v1:rt=1}={})=>{let Mt=D[0]-R[0],G=D[1]-R[1],V=Math.hypot(Mt,G)||1,j=-G/V,lt=Mt/V;for(let Z=0;Z<h;Z++){let at=Z*ms,yt=Math.min(at+ms,o?r:r-1),ot=E.cuenta,Ot=Math.abs(Mt)>5&&g[Z]?12:J;for(let Wt=at;Wt<=yt;Wt++){let Pt=u(Wt),Ie=d(Wt),le=null;U&&(le=U(Ie,Qo));for(let gn=0;gn<=Ot;gn++){let Me=gn/Ot,cn=R[0]+Mt*Me,Qe=R[1]+G*Me+Pt.cv*cn*cn/2,An=nt+(rt-nt)*Me,dn=Pt.cv*cn,En=1/Math.sqrt(1+dn*dn),Q=(j-lt*dn)*En,vn=(lt+j*dn)*En;E.vert(Pt.p[0]+Pt.r[0]*cn+Pt.up[0]*Qe,Pt.p[1]+Pt.r[1]*cn+Pt.up[1]*Qe,Pt.p[2]+Pt.r[2]*cn+Pt.up[2]*Qe,Pt.r[0]*Q+Pt.up[0]*vn,Pt.r[1]*Q+Pt.up[1]*vn,Pt.r[2]*Q+Pt.up[2]*vn,L?Ie/P:An,L?An:Ie/P,le?le.r:1,le?le.g:1,le?le.b:1,f[Z])}}for(let Wt=at;Wt<yt;Wt++){let Pt=u(Wt);if(!(Pt.gap||z&&!z(Pt)))for(let Ie=0;Ie<Ot;Ie++){let le=ot+(Wt-at)*(Ot+1)+Ie;E.i.push(le,le+1,le+Ot+1,le+1,le+Ot+2,le+Ot+1)}}}},m=(E,R,D={})=>{if(!E.i.length)return null;let P=new ee(E.geo(),R);return P.frustumCulled=!1,P.castShadow=!!D.sombra,P.renderOrder=D.orden||0,i.add(P),P},x=10.5,_={doble:!0,obra:!0};{let E=new We;p(E,[-x,0],[x,0],{vl:24,partes:2}),m(E,tn({..._,map:c,coche:!0,brillo:[26,.16,.16]}))}{let E=new We;for(let R of[-1,1])p(E,R<0?[-x,.07]:[x-1,.035],R<0?[-x+1,.035]:[x,.07],{vl:6,tumbada:!0});m(E,tn({..._,map:l[0],coche:!0,brillo:[50,.5,.25],encima:1}))}{let E=new We;p(E,[-x-.35,1.15],[-x,0],{vl:32,tumbada:!0,v0:1,v1:0}),p(E,[x,0],[x+.35,1.15],{vl:32,tumbada:!0}),m(E,tn({..._,map:l[1],coche:!0,brillo:[60,.35,.12]}))}{let E=new We,R=new Bt(t.chapa[2]),D=new Bt(t.chapa[1]),P=new Bt(10133676),U=z=>(L,J)=>J.copy(z);for(let z of[-1,1]){let L=(J,nt,rt)=>z>0?p(E,J,nt,{color:U(rt)}):p(E,[-nt[0],nt[1]],[-J[0],J[1]],{color:U(rt)});L([x+.35,1.15],[x+.75,1.12],P),L([x+.75,1.12],[x+.95,-.35],R),L([x+.95,-.35],[x+1,-.62],D),L([x+1,-.62],[x+.7,-1.35],R)}p(E,[x+.7,-1.35],[-x-.7,-1.35],{color:U(new Bt(4869720))}),m(E,tn({..._,col:!0,brillo:[40,.5,.3]}),{sombra:!0})}{let E=new We,R=t.neon.map(D=>new Bt(D));for(let D of[-1,1]){let P=R[D<0?0:2],U=R[D<0?1:3],z=(L,J)=>J.copy(P).lerp(U,.5+.5*Math.sin(L/90));D>0?(p(E,[x+.3,1.13],[x+.42,1.36],{color:z}),p(E,[x+.42,1.36],[x+.62,1.13],{color:z})):(p(E,[-x-.42,1.36],[-x-.3,1.13],{color:z}),p(E,[-x-.62,1.13],[-x-.42,1.36],{color:z}))}m(E,tn({..._,col:!0,solo:!0,emite:1.9}))}let b={value:new qt(0,-2.4)};{let E=new We;p(E,[-5.4,.05],[5.4,.05],{si:P=>P.boost}),m(E,tn({..._,color:1840914,coche:!0,brillo:[30,.2,.1],encima:2}));let R=new We;p(R,[-4.7,.07],[4.7,.07],{vl:9,si:P=>P.boost}),m(R,tn({..._,map:Vu("turbo",Ow),color:16751112,solo:!0,emite:1.75,transparente:!0,encima:4,mueve:b}),{orden:2});let D=new We;for(let P of[-1,1])p(D,P<0?[-5.7,.07]:[5.35,.07],P<0?[-5.35,.07]:[5.7,.07],{si:U=>U.boost,color:(U,z)=>z.set(16765040)});m(D,tn({..._,col:!0,solo:!0,emite:1.7,encima:3}))}{let E=new We,R=new We,D=P=>P.malla;for(let P of[-1,1]){let U=P*(x+.4);p(E,[U,1.2],[U,7.6],{vl:1.6,si:D,v1:4}),p(R,[U-.12,7.6],[U+.12,7.8],{si:D,color:(z,L)=>L.set(t.chapa[1])})}for(let[P,U]of[[E,[[1.2,0],[7.6,4]]],[R,[[7.6,0],[7.8,1]]]])for(let z of[-1,1])for(let L=0;L<r-1;L++)if(s[L].gap&&s[L].malla){let J=P.cuenta,nt=v(L);for(let rt of[s[L],u(L+1)])for(let[Mt,G]of U){let V=z*(x+.4)+(P===R?G?.12:-.12:0);Qo.set(t.chapa[1]),P.vert(rt.p[0]+rt.r[0]*V+rt.up[0]*Mt,rt.p[1]+rt.r[1]*V+rt.up[1]*Mt,rt.p[2]+rt.r[2]*V+rt.up[2]*Mt,-z*rt.r[0],-z*rt.r[1],-z*rt.r[2],G,rt.s/1.6,Qo.r,Qo.g,Qo.b,nt)}z<0?P.i.push(J,J+2,J+1,J+1,J+2,J+3):P.i.push(J,J+1,J+2,J+1,J+3,J+2)}m(E,tn({..._,map:Vu("malla",Hw),transparente:!0,sinSombra:!0}),{orden:3}),m(R,tn({..._,col:!0}))}let S=tn({obra:!0,col:!0,brillo:[36,.5,.3]}),M=[],A=[],y=[];{let E=new We,R=5988460;E.mete(mn(22.6,.42,.6),Se(0,-1.62,0),R);for(let P of[-1,1])E.mete(mn(.34,1.5,.5),Se(P*11.45,-.95,0,0,0,P*.16),t.chapa[1]),E.mete(mn(4.2,.26,.4),Se(P*9.2,-2.05,0,0,0,P*.22),R);for(let P=5;P<r-1;P+=7){let U=s[P];if(U.gap||U.cv>.004)continue;let z=v(P);A.push({m:Vo(U),o:[z[0],z[1],z[2],z[3]+14]})}let D=Zs(E.geo(),S,A,!0);D.castShadow=!0,i.add(D)}{let E=new We;E.mete(new Mi(.85,1.15,1,10,1,!0),Se(0,.5,0),11841963);let R=new We;R.mete(mn(13,.8,1.7),Se(0,-.4,0),11052447),R.mete(mn(9,.7,1.5),Se(0,-1.1,0),10065551);let D=[];for(let z=10;z<r-1;z+=20){let L=s[z];if(L.gap||L.loop||L.up[1]<.72)continue;let J=v(z),nt=[J[0],J[1],J[2],J[3]+26],rt=0;for(let Mt of[-4.6,4.6]){let G=L.p[0]+L.r[0]*Mt,V=L.p[1]+L.r[1]*Mt-L.up[1]*2.6,j=L.p[2]+L.r[2]*Mt,lt=e(G,j);V-lt<1.2||s.some((Z,at)=>at%3===0&&Math.abs(at-z)>24&&Z.p[1]<V&&Math.hypot(Z.p[0]-G,Z.p[2]-j)<13.5)||(rt=1,M.push({m:Se(G,lt-1.5,j,0,0,0,1,V-lt+1.5,1),o:nt}))}rt&&D.push({m:Vo(L).multiply(Se(0,-1.9,0)),o:nt})}let P=Zs(E.geo(),S,M,!0),U=Zs(R.geo(),S,D,!0);P.castShadow=U.castShadow=!0,i.add(P,U)}{let E=-99;for(let[P,U]of s.entries()){let z=Math.abs(U.kr);if(z<1/97||U.loop||U.s-E<(z>1/70?11:16))continue;E=U.s;let L=-Math.sign(U.kr);if(rf(n,U.p[0]+U.r[0]*L*(x+1.7),U.p[2]+U.r[2]*L*(x+1.7),U.p[1]-1,U.p[1]+5,U.s))continue;let J=$s(U.up),nt=$s(U.r),rt=$s(U.t).negate().addScaledVector(nt,-L*.75).normalize(),Mt=new k().crossVectors(J,rt).normalize(),G=Math.sign(Mt.dot(nt))*-L,V=$s(U.p).addScaledVector(nt,L*(x+1.7)).addScaledVector(J,2.95),j=v(P),lt=[j[0],j[1],j[2],j[3]+30];y.push({p:V,x:Mt,up:J,z:rt,sg:G,w:lt})}let R=new Dn(3.1,3.1),D=new We;D.mete(mn(3.3,3.3,.16),Se(0,0,-.1),1711914);for(let P of[-1,1])D.mete(mn(.18,2.4,.18),Se(P*1.1,-2.6,-.1),3817807);i.add(Zs(R,tn({obra:!0,map:Vu("flecha",zw),emite:t.faros?.95:.35,doble:!0}),y.map(P=>({m:new $t().makeBasis(P.sg>0?P.x:P.x.clone().negate(),P.sg>0?P.up:P.up.clone().negate(),P.z).setPosition(P.p),o:P.w})),!0),Zs(D.geo(),S,y.map(P=>({m:new $t().makeBasis(P.x,P.up,P.z).setPosition(P.p),o:P.w})),!0))}let I=new We,B=new We,F=[],O=(E,R,D,P,U)=>{let z=wi(n,E),L=Vo(z),J=v(z.i),nt=[J[0],J[1],J[2],J[3]+40];for(let V of[-1,1])B.mete(mn(1.5,12.4,1.5),L.clone().multiply(Se(V*(x+2),4.6,0)),2106927,nt),B.mete(mn(2.2,.6,2.2),L.clone().multiply(Se(V*(x+2),10.6,0)),D[0],nt),I.mete(mn(.3,8.6,.3),L.clone().multiply(Se(V*(x+1.1),5,.7)),P,nt);B.mete(mn(x*2+5.6,3.1,1.5),L.clone().multiply(Se(0,11.9,0)),2106927,nt),B.mete(mn(x*2+6.2,.35,1.9),L.clone().multiply(Se(0,13.6,0)),D[0],nt),I.mete(mn(x*2+2.4,.26,.3),L.clone().multiply(Se(0,10.15,.7)),P,nt);let rt=Tf(R,D,U);l.push(rt);let Mt=new Dn(x*2+2,(x*2+2)*160/1024),G=new Float32Array(16);for(let V=0;V<4;V++)G.set(nt,V*4);Mt.applyMatrix4(L.clone().multiply(Se(0,11.9,.8))),Mt.setAttribute("obra",new pe(G,4)),F.push(new ee(Mt,tn({obra:!0,map:rt,solo:!0,emite:t.faros?1.25:1.05})))};return O(n.s0+3,"SALIDA",["#c4162a","#ff6a1a"],16777215,!0),n.cps.forEach((E,R)=>O(E,"CONTROL "+(R+1),["#0b4f8a","#12a5d8"],3528447)),n.abierta&&O(n.meta,"META",["#141824","#3a4258"],16777215,!0),m(B,tn({obra:!0,col:!0,brillo:[36,.5,.3]}),{sombra:!0}),m(I,tn({obra:!0,col:!0,solo:!0,emite:2.2})),i.add(...F),F.forEach(E=>E.frustumCulled=!1),{grupo:i,suelta(){i.traverse(E=>{E.isMesh&&(E.geometry.dispose(),E.material.dispose(),E.dispose?.())}),l.forEach(E=>E.dispose())}}}var Ju={e:2.7,p:"XxpYLFKyoBlILPmxixc9LJux9BpeLHiygByhK3WvbRF9KzGuRBUqLCSx7xEVLKSwhBEXLI+wGxEuLJ2woBBXLKmw7w+rLAqx3AzvLTOyugr4LSGy4Qv5LTeywQn4LROycQHpLbKxMwf3LfaxAADwLcSxbvfjLcixOvruLdOxQ/XwLQqyLfP3LUqym/P7LUayvOoqLCSxEe4VLKSwLe4WK2utNtOCLUu+MtxOLsy50N0sLke4QNtMLuS6M9lKLnm9ZNUoLgHHGdVDLqrJPdUiLqzJ8dQ5LnDM9tQdLpjJ1dQsLkXPidTiLXvbnNT5LUPYwNQdLinSYtSzLV/hydUqLojEZ9b/LVfCxtBYLcTFNtSFLe/lWtM0LdDlCdEILF7lTdLCLKTlTc3lKTXPYtCRKzLl3tIDLb3lKM36JybWU81cJ7DjVc2RJ8Djes0CKOPjLs98Ksvkws8LKwHlVc0WLBLFL89OLFO9PM4PLFzHAQ+3JqOn5xxvKFWq1hrkIzanlCWKJ/6rRSCYKwauXh6tK8ytRCC/LKqvUh9sLWOxECSvLL6x+iWQLfS1di3FKS2zGSE8Lmi3px8+LoG2yyNULu+5NyoqLojEeStsLci72SZFLl69xiVJLha8wCRMLuS60ycVLuK+MCr6LYnEnCooLgHHCisdLpjJ6Co+LqTJpTJZLMW+uiqHJ4Kuqi/QKru2Oi9YLcTFtzJXLOzB5CTHJKCpWzINJB6ueDISJs+vmTIwKeWzszLlKTXPHDJhKR/ZpywzLeblni+RKzLlPjALKwHloitlLaTlpythLe7l4Ct6LQLmuyuPLaTlnCtsLenkrCuhLYnjkit4LYjjniuzLV/huCuZLYjjiyvKLZvedyviLXvbRivSLUPYZCv5LUPYwyoiLqzJQCsdLinSKyssLkXPsy3CLLnlIy0DLdPl+C4ILHPlAACUKsSqAxE0KeupxA0MJZGmPPIMJZGm//C3JqOn6fDFK2+s2fH9LIOugQ1dLYuv3w5vLH+tFPCyLByxfu4bLJ+weuhBLKqxCOVbLGmybOZRLCKymORqLKOyB+TNKyuwKuSFLOay++IHLfazh+4HKcmppOLDKZarruBsLWOxYOAwLma2D+AvLte2g91yLXyyVtDQKru2odgRLCizvNC8Kf6zbNqKJ/6rdM3GJ7yxA9kdJZ+qZ95YJIqopc0NJB6u880mH3KrvN+/LKqvwxwjKjKsaBtqLKOy1huFLOayBR0HLfaz8R8vLte2nzJMK+y48uLbIc+mouGtK8yte811LMvBYc36K8O7Ys1bKkq2I8uHJkTEfszCJza1MMurJAK6Msu2JfG9QMuVHpqxZMvYHHWwOsvGJCnIEMugIXq0e8wMGeTfjcwsGe3fnMzsGR3elsxuGf3fQMzVGOHfVczmGOXfFMy0GNnf58uOGNHfhsu4GAzVkssnGKrfq8tSGLbfRcvSHyPQM808JL/iR839JPTizMypIMbhscxAH2fhGCsxLmzMMCTNMzLf9SP6Mynf7yMINFHhrCNDNEPjkiR4Mwfd4yQwM+HaaCb0MXDVvSpWLnnIsCfDLznD4yfOMC/ROiHGLzC55SAeMNW6YB+pMuHKzB7hM53TxR4zNEvWZR4aNeXgjh64NKTbZB60NJXbWR4/NTfjQB5bNTblQB5yNdrmQh6CNSToSx6ZNf7pRh6ONRPpSB6VNavpqh6gNRzqTh6bNSLqVx5rNS/qbh+1NRbqgSGyNdzp9x/CNQfqgyHiNcrpryHdNdHpFyKhNaXp9CLtNG7p1SLING/pISPGNFzpESPUNFXpJCPENE3pFiPONOXoDCOYNFTpTCOdNH/nfSNvNPXkASNgNE3akx5HNO3Y0NvNMzLfEdwINFHhVNxDNEPjp9wINCDYHdjOMC/RmNn0MXDVUNjDLznD1N7QLz25XdiILxjDwt6ZL1S5697aL1C5oOCpMuHKreFyNdnmm+EaNeXgcuG4NKTbm+G8NFXep+E/NTfjwOFbNTblh+GdNSDqvuGCNSToouGbNSLquOGVNavpCeDBNffpVuGgNRzqfd7iNcrptd7gNdLpUd7cNcHp6d2hNaXpz9y2NFfoNN0PNXzpqd1wNZHpC93sNF/p39zGNFzpldx9NPbkbtt4MwfdQ9VWLnnINOHhM53TO+EzNEvWM+F8NPvY6yUdMi7XoCpALuzI9yd7L6PDPiGZL1S5XB95MujKZR68NFXeFdodMi7X7dySNEfpidVLLgbIEN2wNGXpXd6uNdTpneFrNTLqeOAEMtzHbeFHNO3YqzHtGc2pfjMsEgutQzFlFTepwTMvFdWtEzOVEKiscDNPERmtrDCTEHyppCc2Eaan9jGAEAWrOjOVEOSsWzPREA6tkSVEHVenDTImH3KrnDTYHHWwzTTpJfe/3TSHJkTExjTGJCnIijTsGPvUzzRBGbzUrzTDGGjVgjMXGXvfVzRxGHLZNjR2GJjfYjRCGH7fcDQkGJbfZDQ8GLHfbjQnGKrfRDRkGMjfMDR5GMzfAzShGNXfxzPRGMXf1TPFGN3fkzP9GNPfmTP2GOrfdDMrGfnfcTMyGcLfajNtGQngZzNyGa7fajPXGSLgazN7GkrgbDNnG4LgaTONHMrgzTI+JNLiNDOqINfhRDMOISraUDNBH3fhuTL+JAjjrjKGJS/jhzIBKPPjrDKPJ8/jnzLIJ9DjrTJaJ7/j0jB7Kt7k0DTRIx249DSDIZi0uzTSHyPQYTPcHR3h1TPKGI7fKRbUIfulHA6FHZukXv65H62kXPQ4Im+lC/mcGRWk5PGFHZukZuJdG7Wlb9pEHVenVc7tGc2p7c6fEzWpH9l7GCKnddybE6Cmpt9xFf+lKdvOEu2mUNm0EWSnFNC9EEqpWthVEaGn19heEbmn4t7+FCSm9/cjFiSkPPVCFjOk9O48FnSkLew9Fp6klvNHFkCk3eT9FUKlqODPFdOlWumVGMmk6OYMFgulaOksFtKkXvgSFiOkAAABFEGknfwQFEKkWgMnFD+kVSU7IpOoxTSAHrqxeB1rHeylrBtTGEilIiESFSSmiyObE6Cm1yTOEu2mriaVEWinWiBxFf+lWB/PFdOlIxv9FUKlCQgjFiSkogcSFiOkagxHFkCk0xM9Fp6kDBE8FnSkmBYsFtKkGBkMFgulpjI7JmTjpzLWJpXjXzJTKADkI8+PEJepbcwrEjStCs6AEAWrxsyVEOSs4cyBEBqtl8zYGRbglcx8Gj3glcxnG3Xgl8yOHLvgn8zcHR3hWc3ZJofjsjQTIBazKjOLECqtwDRdIhzNUydOEcenyh+0FRemshzyFaOlwwpEFmOkTwf3FVSk/ADtE3SkBP/tE3SkKvuHFGmk+PcmFlWksODSFQOmrd90FS+mFdThEMyoo86OEHuq9cx9EPusPMuAIZy0NMvoJQfCQMtdIhzN0QzJLVqyAADDLdSxfBHtK6uwaxs7LK2yL/PJLVqyhO7tK6uwleQ7LK2yOtkaLn69cTK3J9/jnTI5JNLi9TGsKDnkRTMcGfrfgC9qK0Xl4zN8GNPfDjRWGMrf4MtDGMbfXtRlLaTlWdRhLe7lUc9aKt3khM2IJ8/jgs2CJS7joczuGPDftSvqKq4ltSv6KlQnfivrKisp4ilgKjgyoijTKzwtvSkzKlUyciZ7LsgjOyeBLVUngR+aNdr/NiLENQn+pSEnNoz3MCH3M1sMziJEMr8U4CVeMccVjiCtNAwIqSHuNdvreyEFNmntgyHhNS3qSiHgNTXq3CHFNQbqFiKfNfbpHiPDNKTpyiIMNb3p6CL6NBrvGSPJNHfqHiPHNHLr0yIONTb0tSIsNRn3MiOcNDn9IiOuNEX9fyNENLoAWiYKMTsQhyX5MTwMFigVL8cXBCgmL9oXhiVyL0MgsiNZMbsYINpeMccVttkaMUwQ6tcVL8cXVtQGKy0n693PNSH+iNoIMkwMwNyONC/9B93fNAf6Ht0ANTL0BN3mNAntCN3sNBbv4NzCNLXpfd7hNS3qhd4FNmnttt7gNTXqCd/YNT7qhuHZNU3yy+GZNY7qoeGZNYnqU+HkNTb1IuHkNXn46+DONRH8jtl7LsgjCNiZLI4qxdiBLVUnZ9fPK1gtWNZBKjEyHtZgKjgyUdTyKn8lbN06Nc7p692fNQnqJN7GNRnqjuCZNeT/BuGmNWPqb9p0LzIgQtxbMawYJt1GMq8Uwt74M0wMaTQBJlRCcTQ0JXc/LTRMJhJCVzQeJjxC4jOUJuFBdzP0JoJBejLMJ6VA+TJhJxRBlTCsKNw+ezF0KMg/ujFZKP8/kixnKZw6ZS1UKQs1KCqIKQg4vymTKZs3/yvnKiMmtSqRKpYu+zNGGKItgTQgHMg0dzRDGBozfjR5Hw43pjLDI6Y1fzQgIuc5cTFyJzQ6DDIjKEVAlS4jKbs8eTAqKIkxyDGuJjcxuzE4J4ArXDJVJXYshzCKKGAqRTPFIS0uljPZHmEvMS7eKTwolzPhHkIvnDOaHlsvnTOeHk8vpTMpHjovmjOPHoUvoTNZHlIvpDMjHlYvrDPRHSMv7DPqGQ4uBDRlFhYt2zNMG3MuJjM9Cmoq5zLTCE0q7jL0CDIqqDJ4Bw8qkTIABwMqljIaB/4pFjJdBTQrhTLJBiMqdDJ7BmEqSTKLBUswLjJHBUQwbzP5C54q+jMyEu4rBTRYFIEsyDNqHMMuqjPKHVYvtzNBHf0usTNKHZkvUDQPFOsxsTPnDf0q5DLUCHUw+zPaEX0xljEaJ2crbTBiKEUqCCylKism8zF2BZkrVjLUBiQqZzIkB/4pADJbBVUwf8zyDfMqO8yLDycxsMsRFMgxictDGBozN8xjFEoskcz5C54q9MynIakzf8sgHMg0gst5Hw03gcsgIuc5j8s0JXc/HsyUJuFBhs3MJ6VAJc6jJgE5l8sBJlRCxcv1JWVCYs4yKAVA9M0jKEVARs5ZKP8/wM6DKI8/a8+sKNw+OMxoHM8uY8yeHk8vW8wmHkYvvMzDITwuA82FI2gtaczeHk8vQ843J2krJM/NJ703m9JUKQs1a9EjKbs81NWJKe83atNnKYM6PNaVKYE3vNZ7Kf82S9WRKpYuzNHeKSEoAdTnKiMmd8+JKEcqFMzqGRsuJcxLG4AuScw+HQovVMzOHTAv2s13BT0r2808BVYw0s1HBUQwHM3UCHUwe83JBiMqt82LBUswmc0kB/4pEs30CDIqTDT6I+88TzTeIHM4UDQcHM40ODQ0FnYyCDQxJilCnjEyKAVAlC0dKbU7RCl7Kf82bzN5HkkvFTO9ISou0zNkFgst+DJQCl8qsssjI3E7sctyHxU3sMscHM404MsSFOwxbNIdKbU7D9S3Khgmkcx5HkkvNcxEGJUtMs16I2Utas4aJ2crk89iKEUqxx7lNTD1ix7aNUvyJB/PNQr8dh7KNcjvah65Nb3tZB6rNTnsbh+yNWnqXx6cNcDqYB6hNUTrXx6ZNYnq+h6mNWPq9yDXNSzqoSsCK0EleiMCNJ4AyCLSNAP32CLINBbvDiORNLLp7SKtNKjpoCGrNRTqWB5oNX/qWh6INcDtch9pNeD/fiB7NBMIrCMqMbEYXNuwMjsI4txsNC798tyRNLLpvdS6Khwq6uCeNQ/8ruFpNY7qgt97NBMIats5MIYcgN6wNR3qBSbrKKJC/RxGKIhI0jA8KfxGNimIKQI4XSfiKOs9ZRcbJ35NfRhsJwxLIBhVJ9hLmhhyJ/xKBRsQKMFJUhYNJslasi82KJdOsSb1JuZVVhyUIeplYyaWIt5hniQjJC1fWB2HH+RoPiSvIHZlVRmSHnBq6yJyIENmWR/PHxNoTB1eH/No5BSEHetrVxReHRhsnBRWHQVsZRWkHcJrJxR5HQtsSRbbHXhroRctHgZr9BJyI+5iLw/qHxppdg27Gl9uNxQvHSNsaBQ5HRNsuBQ2He5rCfPQGmNuAAAvFZByAADmF+5w/+7HFa9xrPRZFEhy+fzgD5ZxkvTnHEpsMg08H1tpARZlFSZxRRF3FNNxbQ8rG5JtCRb8GXJtYfTpCvpv6RjrDkhv5A15Ctxv0xOVCUBvDQ/RCElwLhCaCEhwdRHOCA9wyxLOCOZviBYCDPFuwRimDKZuexebDO9uRRdoDOpuqhmfCxpuWBkLDExupCDeBiZtUhpgCq5tHB3nBoFudR2oBlJuvh2yBkNu/h2yBi1uWR6yBg5u3x6yBt1tViCKCrhrniFFEwptrh6rFZtu0RuIFiVv3iGPFzxsswCRH09o8Pv6IIllYfF7IQtlO/CzIP1nLew4HUFsWut0Hf9rqOKHH+RoUOtLHftrIOs9Hd1rM+tSHbZr0uovHalrN+kXHY5q9eYNHQZp8ecNHcNpZucMHXVpS+YZHepoVOotHOpqgOoKHVtrguUWHZZoG+nCGnVsQeSQFaxv0enzE/1wS+xcDitwXetXCu9u8/DRCElwcu3MCPBv0u+aCEhwNe3OCOZv2ug+DORuKekUDOdueOkCDPFuKuWZCbltHOYRC8RtaOTkCP1t4eMvCCxuQuKyBkNuruKpBl5uAuKyBi1up+GyBg5uIeGyBt1t1NyqBvNr5NxAC3BqotdmCvdmHtr6FOVqQNaYFUpnsNheFrtpFtcuGlhmkNHyGrdeidQFITtewtZNIIRgvdnKGDxpQdy8GglpwtvrHiZkRN1OHgdlc9yqHn1kVdsjH/djd9zZHpNkY92KHvtkft5BHoBlieNeHblnluQuHTNopOQ9HS9o79zHFZtsqQ7PI6BdOQqCIR5kpANIIABnXwxjI9peWgbRIp9giQo0I19fiAtOIxRfegkhI5dfEQ16I5xeqA2TI1ReKw6wI/5dpA7RI5RdFQ/4IxddjQ8fJJNcaRB9JDpb9A9NJOpb7xKDJcNWfRHtJHNZ2xSiJclY6xCxJG1aoBQqJltTxRPXJRlVLBa2JhNQcBV0JqZRewgRI8lfpwcFI/BfFAf9Igpgvgb/IgpgNgYBIy1ghgYAIxJg4AUNIztgDQYGIzNgqwUWI0Rg/gM2I5xgbAUgI09gpgQ4I2lgNQNMI4NgOgJRI41gJAFTI5NgAABTI5Zg2/5YI4VgxP1WI35gyPxSI3RghvttIYBkVvs9I1pgkPolI0BgUPobIzVgVfoWI0RgHPoTIytg7vkLIyNgQvn/IgpgoPkCIxhg5/gCI/pfVfgKI+BfgvcWI7hfg/YmI4dfdvU5I09fePROIxRfofNjI9peWPKTI1Re7/J6I5xe1fGwI/5dXPHRI5RdV/HPI6Bd6/D4Ixddc/AfJJNcDPBNJOpbl+99JDpb8e6XJAFbFe+xJG1aEe2DJcNWg+7tJHNZO+zXJRlVYOsqJltTZOpzJgZSkOp0JqZR1Om2JhNQqegYJ35N8edSJ95LludoJxxL8ucDJ2VVxfkGIx1gqwOdIFdmrukNJsla1O1xIjNllOt2JGtggALpH7dnWv+rHyVoiydoIeFiICXQIN1kwyXoIGVkyiYeIZRjwCYRIZpjDic2IVljJCraIS9gtRb3HIdqLBn8HC1pmhgMHXVpDxj6HL1ptRkZHepogBw6HdhnXBs9HS9ogxxQHcBngyFcHoZl6x6vHXtmjSEgHo1lnSKKHvtkViDUHTJmqCJfHv1khyPIHopkMyT7HjVk5CfJH7BhqyQjH/djDCaWHrRj+yz1IStczidCG3Vm0yOqGxholSfjGENogCTTFc9rjSiQFbJoLydwCvdnbOedDHpuvOVHED1vauaOCxxu4d8tEBdtcSPuHm5kcSW3H4JjRSV2H7xjjCWeH6FjGCb9H3JjsSafIGdjtiYDIVpjyibPIG9j1ibzIHtjftEhKfI8zM4YKRpFp9NkKa06otD3KN09ytaIKQI4qNaUKXU3+9nrKKJCodm2KIs/a88jKUJJA+NGKIhInN1HKEpEZOdwJ89K8uTgJ8FJA9AlKINOkdsWJcNc3dkEIgJj69X4ISFg1N40Iihkp+DPHxNoHtOHIiNcm9dSIRZiINnTIF1j4tgkIUljzthgISljKtnzIHtjFdkcIXZjQNkRIZpjPtroIGVkwtuvIHZltOJeH/Noq+aSHnBqFd1yIENm4NrQIN1kcc+wKCk/js6BKBhADM+YKIE/VegjHgNrq+nPHXVrk+qXHcJrgjDgJqtQ3S7qI0RXXCxjKZo6Xi/3KN09hS4gKd88ZCJHKEpEeCmJKdg3WCmUKXU3kTCtKBY/DjDNKIU+aTLgJ99AKjRbJmtCbTMBJ7pBbDQEJrFCVTQqJoVCaDQQJq9CbjQaJnRDbDRFJs1EZDRnJs9FbTRLJtVFaTRVJiJHHjRMJrNKbjT+JbVINDQQJVNMSjSyIzZQ1TMgHXtX8DP7HOdWJjRzIYRTNzMPFmZaMTPtFcRZuTLLD6taiDJIDsZaUTJcDtVaayuZBkZjkisJBwpjHStaBsJjOCskBnhjTytWBmljOysxBnxj6ic9Bk9ooB+xBpNtLCOqBvNrwCVrBkhqqSqfCHJkpC1gC5tgKi7fC/1fFyx0CEtiVicTIQ9jAyoIGc5lWy+rGrVd3S2tFdJgSi68H+NbkzEEDv9b6TC4DbpcbzF/KAVAqTFpKDxAtwjQCKZw9wXOCLxwBwOmCNlwCfrOCLxw+fzLCMlwAACRCLFwSffQCKZwAADKCM1wMylpKWU3DhvgJ8FJpxhBJ9FKGA/JIwtdDg1PI4FefgjoIqpfMwbZIgxgFQUEIzpgBgQcI1dg+vscI1dg6/oEIzpgRPnRIvpfdvULI0Bf6PDJIwtd5RQuHdFrKhUjHaJrzRRSHbZrhBgRHUtpxiG1Bmxs6RzcBmButxiTDG5u9hY7DLluahKbCNRvVhCbCA5wlu2bCNRv5OhMDLdu9uK9BlFu7NyoBsNrW9p6BiNqFtg9Bk9oONhLBi9o/dQvBnFj19QvBpxjutQ0Bmpjl9NzCZVhYtQJB/Vi2tNyCDRiTNJXC4Ng/dHjC+FfFc+cDbVcr81cDtVabc4EDv9bbs2IDr1aAysvBnFj/St1CBli3dEtFzpgCNmDBldpJ83MEvFao8y/F0dZQMz7HORWSsx0G3ZYO8zDIfxTA8xHISBTyMuoIu5R4stMJrNK1stbJC5Oksv+JbVInMtnJs9Fkss3JiJHk8tLJtVFlMtFJs1EqsssJpVCk8swJgRElMsEJrFC1stbJmtCk8wFJ8tBmM3kJ/BAV85sKE5AO9GJItZYDswcJJFQetchKdE6zdZpKWU3O+dGJ7tKk+9OJDBbrtpvH6xjZdqYH5Bj1tn8H2FjqtkyIGZj1zOIHshVDjR0IplRPjQ1Js5EkDFAKENAGSSqIFRlwcsvJiJHwss1Js5E0ssOJopCcM5AKENAT9kSIWVjleNDHZNnHttrH7ljks1uB8kpjc2FB9ApYs1kB8kpX814B58pYMx4DDYkjs2CB58plsxeDB0kyMu8EVkZussKGAvgucsGGCXgjcsbGBfgRc40Jygre8x6H9cu68tAItEfQMxJJScHZsyPHgsvbsz0HgEveM+HKB0qcM4bJz0rqs1YJUssVc2qB8wpTM3aB9MpsMvGFWAGf8uqFrYBsMubF7D2lcsuGA3gHNRzLUjmVNMsLUbmHNRyLWPm0dPoLHH3OtSALd7mstOyLAH9SdK7LP3liNP0K4QNmdN2LJoCttBUKf0oKs90KiLli82wJyPkT82EJzPkV815JtXjEs1AI97iMc1CJCbjVM3cJZzjkMyHHB3hlMs6F1386swGChoqucwvC0EqgcymDHgqTcxdDsUqKMxFECsrDcxNGFUtGszzGc0tYMw6HvkuK8xYGzEuqtJEKgInRNOBKmwmrNOtKg0m/tPrKrEl4dPTKtUljsx0Gp3gOMzKGDLgj8xlGVzgG8y0GCzg18t8GBzgHNTNKkYl+NOmKvMlmM9jKBsqU9RYLWvmRdRRLU3mfcxdDtMqf818JXHjfNBkK4nls8wRGTvgyMjKLT4O98jGLdYOQMnDLYwPNc67LQAXdtKqLfIb1dLBLRMcT9CyL4AWitNIL9EYbNALMPITcNEDMPwUFM/8L48Sjc3WL/0Q+stYL6YRC8yeL3EPt8pcL04O4cn2LjoNQsmvLq8Mq8gNLmEMychALmwMxcgiLk4MnMj7LYAMl8jyLbgMoMjkLWMNodMNL40ZJ9LqL7YVF9O9LSocrdMdLn8bStO7LTYco9PhLewbddOpLUocstNnLu8asdOxLkQawNMzL2oYmdNmL9EXwNNLL/cXuNNHL5gXudNSL50Xo9NdL1cXftNvLxcXptLALyIWR9N+L8UWANOcL3wWu9NKL5UXWyxHLJkC5CvNKkYlAizrKrEleCz0K4QNIizPKvclTiyyLAH9titTLVDmty27LP3lPSzjLHb30it5LdvmxSuCLWvmqywtLSrmLDL8J8gMszBTKiLlijCHKAQquzE0JykrTS9UKeIouSyAKoomUy1DKiAnaDBjKBsq8Cu5KtMlhDN2H+ouaTOHHhwvkjPvHhQvUiysKiwmEzQNI3Uc4zPkJCkMwjOLH0kr8zNNGFUtnDNuHgUv1TNYGzEu5jPzGc0t2DNFECsrRzMvC0EqFjMGChoqHTMrCvYp8jIzCf8puzIACOUpwTIiCMwp2TKoCO0ptDLaB9MpnTJgB8QpqzKqB80poTJ4B58pqTKdB4EpkjR2Fl4GUDTGFWAGbTQMF178dTT6F53hUDSbF7D2czQZGDrgazQqGFDgbDQpGDjgZDQ3GDXgaTQyGATgOjRsGBjgKTR6GEngADSgGCXgyDPKGDPg0DPCGF3gljPzGHTgqTPkGCngcTNlGVzgVTM9H/DhcjN0Gp3gcDOHHB3h7jJAI97izzJCJCbjvDL8JFrjrDLcJZzjsTJ+JZbjqTJ8Jr7jtjPJITEQsDKGJxPkfzToGuwKajNeDB0ksjNkDpwqSzSWEusWfzOmDHgqszNdDsUqmTOKHh8vpjKMCLwowDIRCTwocjKCB58pbjJsB7MpODS8EVkZYzRCFB4RRjQCGK7gSTTmFw3gczKFB9ApyjNrFt0sgzNdDtMqdTKwJyPkjDL3JEzjTTMRGTvg7zNvGBLgEjRPGAvg5zb3LQQPzTaNLiEOyzG7LQAXBjRYL6YRvjavLq8MVTcNLmEMOzciLk8MHzb2LjoNSTVcL04O8DOXL2EPlC8LMPITnC5OL3EYwDbDLYwPkC4DMPwUdixIL9EYmiw5LmwbsyykLU4ckC3FLdQbVzDCLboYCTfGLdYOODfKLT4OaTfyLbgMZDf7LYEMiyypLUocXSzhLewbUywdLn8bUSxkLusaTyyxLkQaTSzyLpcZPCxBL/YXQCwzL2oYZyxmL9EXRyxSL50XYSxPL1UXXCxVL0gXgixvLxcXAC2cL3wWuSx+L8UWWi3ALyIW2C3iL6IVVB7INaXvmx7lNZ/26R7WNRn7ix8iNQoDPR6gNUXrOR6bNcPqNh5oNZDqKh6YNX/qjB9tNQUCjh9TNQ8DFx06Ne4DvB1kNbEDXR1oNdQDGx1qNfMDzxxfNZ8EohwrNawGWhzrNFgHlhwiNf8GgRwdNTUH6BsWNeMHUBnuNO4I0xcfNYwJ/xMeNd0KqQ8cNQcMNgvsNNcMcg0cNXwMNwscNd4MvAYeNW4Nwf3wNLQNPwIgNbsNwf0gNbsNRPkeNW4Nj/LsNHYMyfQcNd4MjvIcNXwMV/AcNQcMAeweNd0KpuPrNFgHLegfNYwJ3OMbNYgHoxm/NeTqyRf2NeT/CR6ZNZDqTA1TNmbzi+BTNRsDF+HWNRn7deAiNQoDZeG1NZ/2P+HiNe74ZeHlNZ/2yuFoNZDq+OGYNX7qL+KZNYTq8uOoNbHqXubANffq5eneNSHrGu7NNV/r8+vwNVPrSvAKNnbrvPQdNp7rOvkpNszrhQT7NcPrxgYoNrnrRAsdNp7rtg8KNnbrGxbeNSHr5eJqNfMDL+z2NRICcwQfNjYDf+MdNTUHXuMrNawGauMiNf8G6eI6Ne4DQNQPBkFi39MNBolhUtIuBp5ex9QZBktjozBPDn/XlDI/Em7kKzIZEWTl8zCYDWLo2DALDhXoBDHeDPnoUTHUC9XppDFMCg3r1jFPChTrXjK2CNTpsTEkChnr7TEJCvzq+jHhCc7qETKcCZfqLzJDCV7qTjJOCHnpcjJ7CKnpfDJeCHjpgDJPCDjpgTJJCNrodzJhCGHoeTJRCJ/nbzJVCIPlYDJbCGjiUjJfCIXegTFCC3rVVDJbCADXSDFLDKHVbjEBEOLVGDLkEfzVOTFJD/vVtzHlEOjVbDOvFGXizTPKFYzhHDSxFszgbjS1F/LfdjTwF6vfCDR0FynVqDSpGAzVUzJTCGXcUjJWCFPaUDJrCArWVjJiCDvVUTJtCH3VUzJyCBrVYcuNGDjV6M3kEfzVXc9PDn/Xksu4F97fWMupGAzVv84PENfVTM7kEPnVmM7+D/LVv85JD+DV3s7DDgHW7c7WDffVCM8uDbfVuM5LDKHVhM4/C5vV3M1jCBnVuM2TCBrVrs1wCDnVqs1fCHzVrs1fCIXe/M7eDPnohM1bCDXpiM1qCHPpks2HCKPpI848Chrr5MuxFrng1c0ZEWTlDs+ZDUvoejS4GAzVQTEPENfV+DAuDbfVJDJjCBnVJjJCCGXcJzJNCAjWPM88DaroWM5AChXru81rCKrphzJDCMvpQzIOCaPqFTLZCUzx8TEECnzrBDL1Cdbu7jELCknrVjJBCTv+JzK+Cdf0WTOTBRX2cDOeBS3pdjJ2CP/pITJxCdHqcjNmBQPnajNlBZnkcTNRBUHpcjNnBa7vdDNWBUjrajN4BXryvTIrBn8I5TIDBrUDPDO4BU36kTI7BjwNhzIuBjkNaDI3BuIRUTI1BmgWSDIhBmoWPjILBroaNDL4BcQaKjLDBcEeIjI+BaUmPDJmBVwodjIcCF0NZDIECWgDazLGCIIIazKLCGUNYzIhCBMWWDKPBzUibDJkB3EkdDJHB0kldzJaBzAlgjJPBwImmTIyBzwojDJEB80mmjIrB8comjIvB28olzIhB4IpmTImByspTjLhBZMqODKgBcYqJTJLBZApITIwBTcoCDJBBdwqEzI6BRgqazIjCHPVaTIgCPrWbjIiCA7VZzIeCHXYgDIRCKjjZzIbCFHaaDIZCF3cbDIXCGzekTIkCJTpljIUCEvpUjNGBVTYUzNGBbTWSzNRBQnVSTNSBb/USDNTBZ7UYTNnBQ3iTzMuBUrpRzNABdfcTjNDBW3fRzM+BWzakDN9BVLrLDOnBSD2SzNTBYry4zFqBV8rCTJMBV8rCDKyBUQiIjJABmsWysxXBhHpjsxmBQPnlsx4BXryq8xLBWrfj8xRBUHpjMxWBUjrjsxnBZ7vxMy4BU366szkBen+Ps08BoEIp8yTBRX2G80DBrUDec0uBjkNb807BjwNmM03BuIRqM1SBmQWuM0hBmoWws0LBroazM34BcQa1s3DBcEe3s0+BaUmnc0hCBMWqM2PBzUils2YCGYNGM4cClXrqM3LCDfq783mCUnxn80RCWgDrs1PCTn+rcxGBbTWrsxGBVTYlM0jCC3Vec1DCMvpb80kCJTpas0UCEvpns0oCFHat8xSBb/UuMxTBZ7UusxDBaDVAc4+BSQr981MBV8r7c06BRgq480vBZ8oqMxHBQriucxABdfctcxTBYryw81QBt8R+M3lBdEeHc5qBV8rccx+BVLrrMwqBUnpQDNsBZvkJjN2BanUQDISCA3VVTI/CMLpujELCk3rLTKKBxQjwMxsBZvk2sx2BanUwM0SCA3Voc0gCI7pR84RClXr3c1DCTr+fxwbEfilcwvkEOekUQmxC2mmnx+RFeClPeCxFeOlzMycDx2ttcxjEBKt+M3jB2Kuc87cB9Sty9gFCBOqatDfByisvc/IB7usY9pkDG2oQ+YLDyimNDOcDx2tKDNQEN6sIzMREEKteDI1CuWtCTIgCCuuPi/5BzSsDydECOyp4ibmCLepqyaBCX+pnSVkDG2o2CTjDeOnjiQQDsynoCM0Dp+nBCM4DoenaCI1DnGnXhkPCq6npAsnCu+mTQnuDLWmJQkTEZSlgSETDlqnbiD2C9entR0tCCaoYx+VCGSoPx80CGao3xZDCFSnEBRFCCGnHxFGCPimQw5ICNmmrAtKCMSmVPRKCMSmIOlXCFGnweA0CGaojuCUCGeoxvEmCgSn8OtdCB6n4e5iCPSmvfFnCNWmOODfCXCorB9pCa+or/axC2mms/buDLWmjfTkEOek2/YTEZSlyt9FCwuoNScFCBOqxzHNBxuu9THjBz2uCDLpB1Wud94HDl6nlt0oDnWnYNw0Dp+netsEDs6nMdvZDeSnrdoXDS6oCzJ+CFyuKScXCECqhAVSCNmmDRRMCFGnDx8uCJKoVvRRCPSmJelKCISnw+AzCJeogiEUDoynXB9uCJWofyQQDvynrdhOEcenH878B3Cu3CbHCPGpwtD5BzSs19gXCECqft4UDoynONvlDROoVOBpCa+o6jApBjZbRy8jBvFchjAjBqBbYzFHBp9aTDE7Br5a2ysgBjZiISwNBolhOSsZBktjudAjBvFces8jBqBbDNAjBjRcnc5HBp9aFs8pBjZbtM47Br5aUDF6BotaYi4vBqldsM56BotaiQ9uCG1wwQ9uCGhw+Q2zBj9xxRJ7CNhvWg9hCHdwGA9WCIJwww45CJZw5gU0CARx+vwzCBBxE/rnBqZxGvo0CARx2/BCCIpwtvMbCNFw2OzeBsZwlvBPCH9wP/BuCGhwkurfBm5wzwqxBm5x/vGpBi9xy+reBndwNRXeBndwbhXfBm5wZxXgBj5wChW4BnZwqBS4BoVw7QWrBpBxcRKoBr1waROqBqFwBwOqBplxAACpBpxx+fykBoxxE/qlBoNxLvWoBmBxj+2oBr1wl+yqBqFwm+zSBoZw0evSBmpwWOu4BoVw5erTBkZw4OquBmVwsOrSBj5wquqzBmNwlerVBj5wcBW4BmZwUBXSBj5wGxXTBkZwLxTSBmpwZRPSBoZwbRLSBqRwAA7RBhRxLQ/SBv5wmAzRBi1x0ArRBkZxkAjRBl5x7AXMBm1xBwPMBndx+fzSBnpxFPrMBm1xcffMBlxxMPXRBkZxaPPRBi1xAPLRBhRx0/DSBv5wr+3OBqhwZA0xCH5whfc0CLxw+O+JCB9wIRhRJ1lLMBhTJy5LJBhPJxNLDhIwJSlY1BKAJapWghQiJkZTSBB3JEBbZg8bJJNc0w9HJPVb/Q70Ixxdjwo+Iz5fuAcQI85fiQgcI6ZfbwYHIwhgGARWI0pgRAJkI2FgQQNaI2RgKQFlI2hgv/xaI2RgvfxfI1dg6PtWI0pggvorIzBgjfkMI/tfCPvxJMVaZvkKI/RfRfH0Iw5dRPgUI8BfcPVDIzBfdPcgI5hfDPH2IxVdpfAcJItcOPBIJO1b++0yJRtYieshJj1TNe2AJZ5WlvzSJuJQ3fnCJrFQn/zMJmhRQP7TJvNQvwHWJgxRIAbEJs9QPAlMJkxQsAemJqhQBAl9Jn5QOwl2JnVQlgluJmdQQApxJiNQIhcHJ55NoRbdJr5OjQccJDdcBRapJhRQIgRkJQVZTPinJpBQvvZ7JlVQ9vaBJl1QwPVxJiNQvOpqJpJRh+glJ7xMa+nbJrtO0OdTJy5L3OdPJxNLwAGjJvlQAvZAJilQLhggJxVL0ucgJxVLm+66JF5Zkc1yB54p+cx1E8HjLszHFebhOM+eDajo0M0WEb3lMM4PEJrmCM+WDaboHc5uDbf9Q86iCirrWs5UCpvrNM54CmHrJ85YCubrG85DCjvt6c1yCTj+us1+CTj+qs1ACWsDoc0CCYsIpM24B7Ui1M3CB7gip8twEz0Uh8vlFw/g28uVDwYebc2QB6smucyzCkMmC8yeDwce6My+CkQm2dSYLQjn1ddqMKXo1NdpMPro2dSXLYznq9eGMHLoltTeLQHn2dPELMkX3NPnLMwX4NOhLJ8X3dNFLc4X/dNFLbwXy9PzLa0Xs9IpLH0WatHQK20VFdIELBMW1NGvK7kVetC4K4QUsc6WK7cSBdQKLsQXktP7LjsZCdSiLNsXbNPALIsbC9M9K84YW9NwK6IZ4tKmK4sabtO1LgwXFNLLL24VxdJDL/kVd9GhL/kWJs+IL18SF87DL/ERWctBL68OJc5vL1sR3cxBLw8QPtMLK/4a7s2ULxgTAsmxLXEMU8kQLdYMXMrwKwAOJ8rAK9kPXNCXKzIZws2hLWcWIM9TK2oW+c/LKs8XudKdLQockdC9KkwZyM+GKaAZedDBKT0bHdBeKkAW7s+TKRAW6NAcK0EWaNDmKcsVDtGBK3QZRMxWKxcQq81WK4cRG9P1K3sXoNIPKy0Zn9LxKi0b9dAwKm0aC9FcKogXacllLuUMUNNAK5gZbzJyB54pHzR4D+8dVzQrF6TjfDEuD1fnnjJmB+oovzIZCNIoQDOZCjYmazNxCxElXDIyCJQZszLYB9QonjJoB8IoJjLLB9wheTTqFx3gIDStFibh0jPHFebhcTOrFNLiBzN0E9XjMTIVEdDlyDCeDajo0DEPEJrmOTF8Duzn+DCWDaboDDH6DWnoCDHgDDvppjFUCpvrKDFnDKDpfjFaC4TqozHsCuTqvTGiCirrzDF4CmHr2TFYCubr0DFvCqDr5TFDCjvt8TExCsTuAjIVCjzxLzL7CIsIFTL6Ccn0VjJACWsDXzICCYsIYjKQCP0RYjLVCHINuDG1CnrrQjOVCyIlJyuYLQjnJyuXLYznOiheMAbpTSgrMFroMChDMK7oaiveLQHnbSvbLZLnIyxFLc4XJyzELMkXICyhLKAXKCyiLbYXeCyLLHwXTS0pLH0WUDJ/K3wRSS+9K78Uhi+4K4QU8CscLi8Y4Sy0LLob9yuiLNsXpSxwK6IZ6StALeoXkiy1LgwXciwdL0IXbiz7LjsZ7C3LL24ViS6hL/kWYS3xKi0bby3ZK2wawiwLK/4azzQ5L/sP3DG4L4cRxy6cLbQauS8DKxQZBzDLKs8X+zCBKwEX2TXAK9kPrTYQLdYM/jaxLXEM4y9eKkAWODCGKaAZEjCTKRAWmC/mKcsVby+9KkwZhy/BKT0bvDNWKxcQvy8tK8sULC6vK7kVTC+kKmYWDy9CKogX0S35K/0V9Sw9K84YpDXwKwEOKDcBLnIMIzNBLw8Q2zFvL1sR2jCIL18Sgi+VL6oTYC0PKy0ZCy8wKm0aaTKJK5URZdnMLUEmKNwTMUQaLdzkMDoalt6XM5oOWN8wNBkKFOAcNekEVeAZNU4DYOBGNXgDXOBKNUoDrOBLNW8DSuFRNZ8DNOMmNccG/eJXNcUE8OJeNXIEgeJhNfYD6eIzNTAEVuMZNU8HGOQWNeMHrOTnNDAIduUXNawIouYbNSAJ9ukdNWMKI+4bNa0LVfDrNDEMi/IbNa0MmwRBNKUTxvQcNQ8Nwf3xNOUNBPcdNV8NQvkfNZ8NgfsgNc4NAAAhNfYN+wjtNFkNfwQgNc4NvgYfNZ8N/AgdNV8NOgscNQ8NdQ0bNa0M3REbNa0LCBbtNF0KChYdNWMKXhkbNSAJihoXNawIqhwZNU8HzBwmNccGFx0zNTAE1xwyNVAG+BxZNbwEgSCMNAQJBR1gNWkEfx1hNfYDRR5YNbMDkx8bNUYDsR5TNZEDUR9NNV8DlR9LNUsDmh9KNVgDwB9ANbQDDSD/NNcF2SD7M1YLaiGXM5oOvSToLz4ekiYNLggmKSnMKhMxVCjNKkkzoSeoKuk0VCTOKQc7yx28KIJCbR9IKXFArB4oKTtBzR3sKIxCWR2gKAhELB11KN5EuBzZJ4RH2hwSKNdGvhwIKF9HsRwJKH9Hzxv2JyNI5xZHJ7FKeOdvJ6ZJCfHXJmdNDP2hJoVPvOY1M88Ul/EjMkIdPQcGMg8fABmwM1wS9AKiJoVPZtZOKs8yp9k+KbY9891nKGJDkCtwLf3llyuoLQ7m4yoTLlXmRiv0LTfmryqKLnzmQirxLq3mPCNxNG/pdCiDMGrnfSvdLZPb9Sa7MQDoOSZSMkvoviouLsjJiiXdMpLoaCTBMwzpBStELojMhiNzNGfptyozLqPJaiOJNCTpNCN3NCvpGSkMMDrg/CP+M3rhtyM9NObjPCNvNJ/obCOENJjniSNoNP3lQtUuLsjJSdUzLqPJBNz+M3rhZ9wWNOfjldxCNP7lzNx3NCvpmNyLNF7pzNx3NGPptNxkNG/pC9m7MQDocNRwLf3ljNeDMFXnu9T1LSHmadSoLQ7mg9TdLZPbLh6bNTHq0B2cNUTqIx5qNTnq3RykNV3qDxyrNXHqMx6NNRPppRnCNaTqMB6CNSHoLB5xNdXmABjRNcLq6BHRNR/rLB5aNS7lMR49NS7jEBTyNQDrPB4YNdng6REBNhzruA8ONjbrRgsgNl7rhQQvNoHrmR4vNDrWGO7RNR/rQwIxNoXrAAAyNofrjR80MtXHvf0xNoXr0h+6McnEe/svNoHrFiBIMf3B+fYnNm3rDCGsL1m5uvQgNl7rSPAONjbr/iD8Lwy6F+4BNhzr8OvyNQDrGSHRLyy5AOjRNcLq3eFqNTnq8eOrNXHqFSGnL+G4I+OkNV3q3eGbNTfq0OGCNSHo1OFaNS7lz+E9NS7jxOEYNdngnOG0NJXbZ+EvNDrWFfSaNIjWc+A0MtXHLuC6McnE6t9IMf3B9N6sL1m5uOGUL3u3597RLyy5A9+HL/y4+N7TLyW5KArXMoXIYSDdL/O4CCHTLyW5DSG9L/W4byC1L4W4YSCCL5C4qBteL3K2SB6UL3u37RklLwq21hUdL960ARhfL5e1wgXZLviyMw4EL7qz5BD2LvizmgiuLiyz4gLVLuGyAADELsqyHv2iLvKyHv3FLtGyPvrZLviy0PHDLryzHO/2LvizzfEEL7qzKuodL960WOReL3K2n9+CL5C4Pd+1L7W4/+dfL5e1lPQGL4KzAAD+Lh2zbAsGL4KzDvitMevA4BAxL0e0ywvpNKXZLNJZL8AVe9FoLwoVR8ytK0QQY8oILEcOF8nsLa4MrtH4K74VjdJpLJEWCdIoLBQW09NJLb4XntBpLygUUdBoL9kTCM9wL4cSwdyONOPr2dyiNPjr8NyGNPjrwNvAM3zrJ92xNH/3ONtUM0Xr5NlEMrvqZdX5K9QhLdyLMzUDy9xCNOH9sdm7MJYQ+dx4NIj72NNdK9wXxNOWLOr9wtM8LEoDBdT7LEX0M9RXLYroOtRcLVToTtQ9LVPoUtRsLVDomtSpLXzoy9SkLXnoW9VkLtroxdXKLv7oStZDL0npnNdlMMzpKyxhLb0XUiy5LK0Xci1JLJcWSTG5K78S4TTJKxEPhzC4K4UT6TbsLa4M+DBYL4sSgDTMLgQPVzBkLy4T9C9nL5ITLS5zL2IVKSx3LbsXfCyXLWIX5SzTLBMXwC/IK08UIiOmNArsMCObNO3rKCNyNOPrCyOKNArs1iMVNKfrOSOTNALsQCTAM33ryCRUM0XrTShKMMzpHCZEMrvqFCO0NHTtoycGMRzqDyO5NCfuByPANBDvGCnNL47p3Cr8LaXotilELzvp9iLPNGbxOyrKLv/opSplLszoTyu/LXnoZSupLW7oXit+LWXoiCuJLV3omStOLVDovCtiLU7otys6LWXotCtnLW/onSt3LXjoLSvfLa7o3CaoMY/qaCXVMhLrNiOWNEvs7COlMzYDICOTNIn7TiNcNOL9iiuGLafojiuALUvptytjLdLouis4LYro0itRLTDp1ytLLfDp3ys/LUHrzyssLWXwEizwLEz0KCxdK9wXPCyWLOr9FixfK74bNixmLD4DFiwsKycfsSviKksljysCK/QkZyspK3ckmyr5K9QhDifiL/IT3iU7MXwO/yviKxsTDSytLM79iit8LVnrpytLLWLw0SsWLTf0TtGRP5efTtHmPvGkrN8sPhmjTtH3PgOpTtGUP8msROOMPsmsTtGGQGqvrN8bQBqwTtGQQU+vovEHQAywTtFTQVGwovF2PQOpc+pDPpefOfV3PRmjAAD2PVaf0fhaPxqwxwqjPf6qXg6JPkquXg50PtakxwrBP1GwvByAQAyw9hF9PfGkjRVQPlafvBwtPv6qVCAsPhmjsi5TQVGwsi71P9aksi6gP5Wfsi7mPvGksi6UP8msFxaaQYSwUxalPVmyUxZ6OjKzUxZ+RMysUxbyQN6nUxZLQTOkUxbKRKCobBaQLKC0UxaoQYiqUxZtQPKsUxYHPmKuUxb7O7yubBaQLJ6rShXqNs6zShWlPVmyShWYQpavShXmRFCpShUQRMCmShVLQTOkShV+RMysShXyQN6nMRWQLKC0ShV+QWWrShXxPgSuShX7O7yuMRWQLJ6rUxavQzimShWTQZSpturyQN6ntupLQTOkeup2REuntup6OjKzturMLNe0z+qQLKC0tuqAQ5yutuqMQXCwturtRLmqtup+QWWrturxPgSutuqqOaSuz+qQLJ6rrenqNs6zremMQXCwrel+RMysremvQzimrelLQTOkremlQRGqlOmQLKC0rekWQTGsrenxPgSurenbOr2ulOmQLJ6rremQLAS9remlPVmyeuqWRNWsrenyRAOqrenyQN6nuS98BRpi5DR8BbFSHMt8BbFSHMt8BQdd4Qh8BYF31xQ3BTB2dih8BdVrWeJ8BV9zy/J8BTB3HNF8BRNj/dZ8BT5rHMt5BLFS5DR5BLFS5DR5BAddHMt5BAddxSJ5BHxwLhh5BFB1pwZ5BJx37915BPJwsth5BO5sHNF5BBNjiyl5BKBqA/a+BI13A+d5BBZ1Ei55BCtkADU3BRNdBit8Ba1ozCR8BQVvdR43BR5zQg95BPd2Lut8BRR24jQOBQBY9DT1CaZY9DQCCdBe4jQcBd5hQzQqCeheQzQlCoFYQzQOBQBYQzQcBd5h9SuRD1FqSzS5D1xpVDNqEeFe9SwvEhlaVDPeEMpeSzQtD0Zp9SsGDztq9SykEQNa9Su6FWtoSzTrFXhnVDMHGBBd9Sz9GFFYVDN8F/RcWjR/FW9n9SsvFU9o9SxyGDVYOzDUBakwUzXUBbcr8DfUBejZNi/UBfbW8DfjBOjZUzXjBLcrOzDjBKkwNi/jBPbW1csOBQBY58v1CaZY58sCCdBe1cscBd5hNssqCeheNsslCoFYNssOBQBYJMs3Bahhtcu5D1xpC9SRD1FqrMxqEeFeC9MvEhlatcstD0ZprMzeEMpeC9QGDztq99KPESxatcvrFXhnC9S6FWtorMwHGBBdC9P9GFFYpst/FW9nrMx8F/RcC9QvFU9oC9NyGDVYrcrUBbcrxc/UBakwEMjUBejZytDUBfbWrcrjBLcrEMjjBOjZxc/jBKkwytDjBPbWbQC+BOS4WwAABpihWwBqCbGdbQClD9GeWwBKEN+npf9qCbGdpf8ABpihpf+qBB65pf9KEN+nk/+lD9Gez//fD52ezgu+BOS4vAsABpihvAtqCbGdzgulD9GevAtKEN+nBQtqCbGdBQsABpih8wq+BOS4BQtKEN+n8wqlD9GeMAvfD52eDfW+BOS4+/QABpih+/RqCbGdDfWlD9Ge+/RKEN+nRPRqCbGdRPQABpihMvS+BOS4RPRKEN+nMvSlD9Geb/TfD52eIRi+BOS4DxgABpihDxhqCbGdIRilD9GeDxhKEN+nWRdqCbGdWRcABpihRxe+BOS4WRdKEN+nRxelD9GegxffD52euei+BOS4p+gABpihp+hqCbGdueilD9Gep+hKEN+n8edqCbGd8ecABpih3+e+BOS48edKEN+n3+elD9GeG+jfD52edSS+BOS4YyQABpihYyRqCbGddSSlD9GeYyRKEN+nrCNqCbGdrCMABpihmiO+BOS4rCNKEN+nmiOlD9Ge1yPfD52eZty+BOS4VNwABpihVNxqCbGdZtylD9GeVNxKEN+nndtqCbGdndsABpihi9u+BOS4ndtKEN+ni9ulD9GeyNvfD52eBdc0Bgu65dkVDMGfGyYVDMGf+yg0Bgu6GybYDO2f5dnYDO2fBdf3Bje6+yj3Bje61QapObsB1QZ6M44AHAcYNd7d1Qa7ORnx5PgYNd7dK/l6M44AK/mpObsBK/luOgH7K/ndOKnr1QZ6MzPdK/l6MzPdKgbhOQ4C1vmeOjX91QZoOrD41vmNOjz2KgYBOg/xKgYFOATm1QaeNTPdK/meNTPdTtEIRk+gTtH0RfKf5tTTRU+gTtGrRRygfdihRU+gROMERUigTtFDRDKeFdx0RU+grN9LRU+gTtEzQ7mbc+rqRE+g2+bqQomdROMmRU+g2+YGRU+g0fifQQqbOfWpQ1yfCu7SRE+govG/RE+gAACIRPKfOfWwRE+g0filRE+gaPyeRE+gAACcRE+gjRUlQzKeLweDREigmAOeRE+g9hH9QbmbLwelRE+gxwqwRE+gjRXWRPKfXg6/RE+g9hHSRE+gJRnkREigjRXqRE+gJRkGRU+gvBwmRU+gsi4hQ0absi6rRRygVCBLRU+g6yN0RU+ggyehRU+gsi6iRNGeGivTRU+gsi4IRk+gIi/KNmqZIi9NRXOYIi9ESOibIi8NPnWyIi/KNpWuIi/VRouuIi9oQ3WyQi5ESOibQi5NRXOYQi7KNmqZQi7KNpWuQi4NPnWyQi5oQ3WyQi7VRouuvtHKNmqZvtFNRXOYvtFESOibvtENPnWyvtHKNpWuvtHVRouuvtFoQ3Wy3tBESOib3tBNRXOY3tDKNmqZ3tDKNpWu3tANPnWy3tBoQ3Wy3tDVRouuijcMBQPYijdoDgjYijfzDOreijccBbfk6zbzDOre6zZoDgjY6zYMBQPY6zYcBbfkFckMBQPYFcloDgjYFcnzDOreFckcBbfkdsjzDOredshoDgjYdsgMBQPYdsgcBbfkHCfHETlYVTXHETlYHCfbFydXVTXbFydXHCc0HRBUVTU0HRBUHCcsIVVPVTUsIVVPHCdJI4hJVTVJI4hJHCdJI1xDVTVJI1xDHCcsIY49VTUsIY49HCc0HdQ4VTU0HdQ4HCfbF701VTXbF701HCfHEas0VTXHEas0HCeyC701VTWyC701HCdaBtQ4VTVaBtQ4HCdiAo49VTViAo49HCdFAFxDVTVFAFxDHCdFAIhJVTVFAIhJHCdiAlVPVTViAlVPHCdaBhBUVTVaBhBUHCeyCydXVTWyCydXHCfHETlYVTXHETlYHCfHETlYHCfbFydXHCfHEXJGHCc0HRBUHCfHEXJGHCcsIVVPHCfHEXJGHCdJI4hJHCfHEXJGHCdJI1xDHCfHEXJGHCcsIY49HCfHEXJGHCc0HdQ4HCfHEXJGHCfbF701HCfHEXJGHCfHEas0HCfHEXJGHCeyC701HCfHEXJGHCdaBtQ4HCfHEXJGHCdiAo49HCfHEXJGHCdFAFxDHCfHEXJGHCdFAIhJHCfHEXJGHCdiAlVPHCfHEXJGHCdaBhBUHCfHEXJGHCeyCydXHCfHEXJGHCfHETlYHCfHEXJGVTXbFydXVTXHETlYVTXHEXJGVTU0HRBUVTXHEXJGVTUsIVVPVTXHEXJGVTVJI4hJVTXHEXJGVTVJI1xDVTXHEXJGVTUsIY49VTXHEXJGVTU0HdQ4VTXHEXJGVTXbF701VTXHEXJGVTXHEas0VTXHEXJGVTWyC701VTXHEXJGVTVaBtQ4VTXHEXJGVTViAo49VTXHEXJGVTVFAFxDVTXHEXJGVTVFAIhJVTXHEXJGVTViAlVPVTXHEXJGVTVaBhBUVTXHEXJGVTWyCydXVTXHEXJGVTXHETlYVTXHEXJGq8rHETlY5NjHETlYq8rbFydX5NjbFydXq8o0HRBU5Ng0HRBUq8osIVVP5NgsIVVPq8pJI4hJ5NhJI4hJq8pJI1xD5NhJI1xDq8osIY495NgsIY49q8o0HdQ45Ng0HdQ4q8rbF7015NjbF701q8rHEas05NjHEas0q8qyC7015NiyC701q8paBtQ45NhaBtQ4q8piAo495NhiAo49q8pFAFxD5NhFAFxDq8pFAIhJ5NhFAIhJq8piAlVP5NhiAlVPq8paBhBU5NhaBhBUq8qyCydX5NiyCydXq8rHETlY5NjHETlYq8rHETlYq8rbFydXq8rHEXJGq8o0HRBUq8rHEXJGq8osIVVPq8rHEXJGq8pJI4hJq8rHEXJGq8pJI1xDq8rHEXJGq8osIY49q8rHEXJGq8o0HdQ4q8rHEXJGq8rbF701q8rHEXJGq8rHEas0q8rHEXJGq8qyC701q8rHEXJGq8paBtQ4q8rHEXJGq8piAo49q8rHEXJGq8pFAFxDq8rHEXJGq8pFAIhJq8rHEXJGq8piAlVPq8rHEXJGq8paBhBUq8rHEXJGq8qyCydXq8rHEXJGq8rHETlYq8rHEXJG5NjbFydX5NjHETlY5NjHEXJG5Ng0HRBU5NjHEXJG5NgsIVVP5NjHEXJG5NhJI4hJ5NjHEXJG5NhJI1xD5NjHEXJG5NgsIY495NjHEXJG5Ng0HdQ45NjHEXJG5NjbF7015NjHEXJG5NjHEas05NjHEXJG5NiyC7015NjHEXJG5NhaBtQ45NjHEXJG5NhiAo495NjHEXJG5NhFAFxD5NjHEXJG5NhFAIhJ5NjHEXJG5NhiAlVP5NjHEXJG5NhaBhBU5NjHEXJG5NiyCydX5NjHEXJG5NjHETlY5NjHEXJGgSTHEXzTCzbHEXzTgSTbF2rSCzbbF2rSgSQ0HVTPCzY0HVTPgSQsIZnKCzYsIZnKgSRJI8zECzZJI8zEgSRJI5++CzZJI5++gSQsIdK4CzYsIdK4gSQ0HRe0CzY0HRe0gSTbFwGxCzbbFwGxgSTHEe6vCzbHEe6vgSSyCwGxCzayCwGxgSRaBhe0CzZaBhe0gSRiAtK4CzZiAtK4gSRFAJ++CzZFAJ++gSRFAMzECzZFAMzEgSRiApnKCzZiApnKgSRaBlTPCzZaBlTPgSSyC2rSCzayC2rSgSTHEXzTCzbHEXzTgSTHEXzTgSTbF2rSgSTHEbXBgSQ0HVTPgSTHEbXBgSQsIZnKgSTHEbXBgSRJI8zEgSTHEbXBgSRJI5++gSTHEbXBgSQsIdK4gSTHEbXBgSQ0HRe0gSTHEbXBgSTbFwGxgSTHEbXBgSTHEe6vgSTHEbXBgSSyCwGxgSTHEbXBgSRaBhe0gSTHEbXBgSRiAtK4gSTHEbXBgSRFAJ++gSTHEbXBgSRFAMzEgSTHEbXBgSRiApnKgSTHEbXBgSRaBlTPgSTHEbXBgSSyC2rSgSTHEbXBgSTHEXzTgSTHEbXBCzbbF2rSCzbHEXzTCzbHEbXBCzY0HVTPCzbHEbXBCzYsIZnKCzbHEbXBCzZJI8zECzbHEbXBCzZJI5++CzbHEbXBCzYsIdK4CzbHEbXBCzY0HRe0CzbHEbXBCzbbFwGxCzbHEbXBCzbHEe6vCzbHEbXBCzayCwGxCzbHEbXBCzZaBhe0CzbHEbXBCzZiAtK4CzbHEbXBCzZFAJ++CzbHEbXBCzZFAMzECzbHEbXBCzZiApnKCzbHEbXBCzZaBlTPCzbHEbXBCzayC2rSCzbHEbXBCzbHEXzTCzbHEbXB9cnHEXzTf9vHEXzT9cnbF2rSf9vbF2rS9ck0HVTPf9s0HVTP9cksIZnKf9ssIZnK9clJI8zEf9tJI8zE9clJI5++f9tJI5++9cksIdK4f9ssIdK49ck0HRe0f9s0HRe09cnbFwGxf9vbFwGx9cnHEe6vf9vHEe6v9cmyCwGxf9uyCwGx9claBhe0f9taBhe09cliAtK4f9tiAtK49clFAJ++f9tFAJ++9clFAMzEf9tFAMzE9cliApnKf9tiApnK9claBlTPf9taBlTP9cmyC2rSf9uyC2rS9cnHEXzTf9vHEXzT9cnHEXzT9cnbF2rS9cnHEbXB9ck0HVTP9cnHEbXB9cksIZnK9cnHEbXB9clJI8zE9cnHEbXB9clJI5++9cnHEbXB9cksIdK49cnHEbXB9ck0HRe09cnHEbXB9cnbFwGx9cnHEbXB9cnHEe6v9cnHEbXB9cmyCwGx9cnHEbXB9claBhe09cnHEbXB9cliAtK49cnHEbXB9clFAJ++9cnHEbXB9clFAMzE9cnHEbXB9cliApnK9cnHEbXB9claBlTP9cnHEbXB9cmyC2rS9cnHEbXB9cnHEXzT9cnHEbXBf9vbF2rSf9vHEXzTf9vHEbXBf9s0HVTPf9vHEbXBf9ssIZnKf9vHEbXBf9tJI8zEf9vHEbXBf9tJI5++f9vHEbXBf9ssIdK4f9vHEbXBf9s0HRe0f9vHEbXBf9vbFwGxf9vHEbXBf9vHEe6vf9vHEbXBf9uyCwGxf9vHEbXBf9taBhe0f9vHEbXBf9tiAtK4f9vHEbXBf9tFAJ++f9vHEbXBf9tFAMzEf9vHEbXBf9tiApnKf9vHEbXBf9taBlTPf9vHEbXBf9uyC2rSf9vHEbXBf9vHEXzTf9vHEbXB",i:"AAABAAIAAQAAAAMABAABAAMAAgABAAUABQAGAAIABgAFAAcABQAIAAcACAAFAAkACgALAAkADAALAAoADQAOAAwADwAQABEAEgAQABMAEwAUABIAFAATABUAFgAVABMAFgAXABUAGAAZABoAGwAcAB0AGwAeABwAHgAbAB8AIAAhACIAIQAjACIAIAAkACEAIwAhACQAJAAlACMAJgAnACgAKAApACYAJAAoACUAKgAkACAAKgArABsAHwAbACsAJAAqABsAGwAsACQAKAAkACwAKAAtACkALAAtACgALAAuAC0ALwAwACwAMQAyAC8ALAAzAC4AMwAsADAANAA1ADYANgA3ADQANAA3ADgAMQA4ADkAMgAxADkALwAsADEALAAbADoAOwA6ABsAOgA8ACwALAA8ADEANAA4ADEAPQA+AD8AQAA+AEEAPgBCAEEAQwBBAEIAQgBEAEMAQQBDAEUAQABBAEUARABFAEMARABGAEUARgBHAEUASABEAEkASABGAEQARgBIAEoASwBMAEYATQBLAEYATQBGAE4ATgBGAE8ASwBNAFAAUABRAEsAUgBLAFEAUgBTAEsAUwBSAFQARgBMAFUARQBHAFYARgBXAEcAVQBXAEYASwBYAEwATABZAFUARQBWAEAAWgBAAFYAVgBbAFoAWwBWAFwAXABWAF0AXgBZAFgAWABfAF4AYABhAFgAYQBiAFgAYwBkAGUAZQBmAGMAZwBjAGYAZwBoAGkAaABqAGkAawBoAGcAZwBmAGsAaABrAGoAagBsAGkAbABtAGkAbgBpAG0AbQBvAG4AcABuAG8AbwBxAHAAcQByAHAAcgBxAFMAcQBvAG0AbQBsAHEAbABqAGsAZQBsAGsAZgBlAGsAYABsAGUAWABLAFMAWABTAHEAcQBsAFgAbABgAFgAYABzAGEAYAB0AHMAcwB1AGEAdgB3AD0AeAB5AD0AeQB6AD0AdgA9AHoAegB7AHYAdgB8AH0AdgB+AHcAfQB+AHYAfQB8ABAAfAB2AHsAfAATABAAfAAWABMAfAB/ABYAgAB/AHwAgAAaABkAgQAYABoAGgCCAIEAgwCBAIIAhACCAIUAhQCGAIQAhwCGAIUAggAaAIUAgAB8ABoAfAB7ABoAGgB7AIgAGgCJAIUAigCLAIcAigCMAIsAjQCMAIoAjACNAB0AHQCNABsAOwAbAI0AjQCOADsAjgCPAJAAjwCOAI0AkQCQAI8AkgCQAJEAkgCRAJMAlACVAJMAlQCUAJYAkwCRAJQAjwCXAJEAjQCXAI8AdwCYAD4APQB3AD4AAQCYAAUACQB+AAoACgB+AAwABQB+AAkABQB3AH4ADAB+AH0AfQAQAAwADAAPAA0AEAAPAAwAdwAFAJgAAQAEAJgABAADAJkABACZAJoAmwCcAEkASABJAJwABACaAJsAVQCdAFcARwBXAJ0AnQBdAEcAVgBHAF0ATABYAFkATQBOAFAATgBPAFAASABQAE8ATwBKAEgASgBPAEYARACbAEkAmwBEAAQAQgAEAEQAmAAEAEIAQgA+AJgAngCUAHoAiQB6AJQAkQCJAJQAlwCJAJEAjQCKAJcAlwCKAJ8AlwCfAIkAhQCKAIcAigCFAJ8AiQCfAIUAiAB6AIkAiQAaAIgAegCIAHsAeQCeAHoAkgCTAJUAPAA6ADEAOwCgADoAOwChAKAAjgChADsANAAxADoAjgCiAKEAkACiAI4AogCQAJIAOgCgAKEAOgCjADQAogCkAKEApACiAJIApQChAKQAoQClAKYApgA6AKEAOgCmAKMAlQCnAJIApwCVAJYAlgCoAKcAowCmAKkANACjAKkApACqAKUAqgCkAJIAqgCSAKcAqwCsAK0ArgCtAKwAqwCvALAAqwCxAK8AsQCrALIAswC0ALUAswC1AKsAsgCrALUAswCtALYANACpALYANAC3ALgAtwA0ALkANAC6ALkArQCzAKsArQA0ALYAVABSAFEAUQBwAFQAuwBUAHAAcgC7AHAAvAC9AL4AvwC+AL0AvADAAL0AwQC9AMAAwgDBAMAAwwDEAMUAxgDHAMgAyADJAMoAywDMAM0AzADLAM4AzwDQANEA0gDPANEA0wDUANEA0gDRANQA1QDSANYA1QDWANcA2ADVANcA1wDZANgA2gDYANkA2wDaANkA3ADbANkA3QDcANkA3gDdANkA2QDfAN4A4ADeAN8A3gDgAOEA4gDhAOAA3gDhAOMA4ADkAOIA4QDiAOMA4wDiAOUA5QDeAOMA3gDlAOYAvwC9AOYA5gDdAN4A3QDmAL0A2wDSANoA2gDSANgA1QDYANIA2wDPANIA2wDOAM8A2wDMAM4AygDnAMgAxgDIAOcA5wDEAMYA5wDCAMQAxADCAMUA5wDdAL0A3QDnANwA6ADMANsA6ADnAMoA5wDoANsA5wDbANwAvQDBAOcAwQDCAOcA6QDqAOsA7ADtAO4A7wDtAOwA7wDwAPEA8gDxAPAA7ADzAPAA8wDsAPQA9QD2APcA+AD3APYA9QD5APYA+gD5APUA9QD7APwA/AD9AP4A/wAAAfsA9QD/APsAAQECAf8A7AADAQEBAwHsAAQBBQEGAQcBCAEGAQkBBQEJAQYBBQEHAQoBBwHrAAoB6QDrAAcBBAHsAAcB7ADpAAcB7AALAekA7ADuAAsB7QDvAAwB/wD1AAEB7AABAfUA8ADvAOwA7AANAfQADQHsAA4B7AAPAQ4B9wDsAPUA7AD3AA8B/QD8APsAxQDCABABwgDAABABvgAQAcAAwAC8AL4AwwDFABEBvgC/AOUAvwDmAOUA5QDiAOQAwwASAcQAEgETAcQAxgDEABMBxwDGABMByADHABMBEwEUAcgAyQDIABQBFAHoAMkAygDJAOgAzQDMAOgA6AAVAc0AywDNABUBzgDLABUBzwDOABUBFQHXAM8A0ADPANcA0QDQANcA0wDRANcA1ADTANcA0gDUANcA1gDSANcA7QAWAe4ACwHuABYB6QALARYB6gDpABYB6gAXAesACgHrABcBBQEKARcBCQEFARcB8QAYAQwBCQEZAQgBDAHvAPEABgEIARkBBwEGARkBBAEHARkBGQEaAQQBAwEEARoBAQEDARoBAgEBARoB/wACARoBGgEbAf8AAAH/ABsB+wAAARsB/QD7ABsB8ADzAPIAHAHyAPMA8wD0ABwBHQEcAfQA9AANAR0BDQEOAR0BDgEPAR0BDwH3AB0B+AAdAfcA9gD5APgAGwH4APkA+QD6ABsB+gD1ABsB9QD8ABsB/AD+ABsB/gD9ABsBHgEfASABHgEhAR8BHwEiASABIwEfASEBJAEgASIBIAEkASUBIgEmASQBIgEfASMBIwEnASIBJwEjASgBIAEpAR4BHgEqASsBKwEhAR4BLAEtAS4BLwEwATEBMAEyATEBMwExATQBNQE2ATMBMwE0ATUBNgE1ATcBNwE4ATYBOQE3ATUBNQE6ATkBNQE0AToBOwE6ATwBPAE6ATQBOwE8AT0BPAE+AT0BPwE9AT4BQAE/AT4BPgFBAUABQgFAAUEBQgFDAUQBRQFEAUMBRgFFAUMBRwFGAUMBSAFJAUoBSwFKAUkBTAFIAUoBSgFNAUwBTgFPAVABUAFPAVEBUgFfAGIAYgBfAFgAWQBeAC0BVQBZAC0BVQBTAZ0AnQBTAV0AVAFdAFMBLQEsAVUAUwFVACwBVQEuAV4ALQFeAC4BXgBKAVUBVQFKATABSgEyATABMQEyATQBQwEyAUoBMgFDAUEBQQE+ATIBQQFDAUIBVgFHAUMBQwFLAVYBVwE+ATwBMgE+AVcBNAEyAVcBNAFXATwBeAA9AD8AeAA/AFgBWAFZAXgAWQFaAXgAeQB4AFsBWwF4AFoBXAFaAVkBWwFaAV0BXAFdAVoBeQBbAZ4AWwFdAZ4AXgGeAF0BngBfAZQAlABfAZYAXwFgAZYAYAFfAWEBYgFhAV8BYQFiAWMBXgFiAV8BYgFkAWMBZAFiAV4BZQFmAWMBYQFjAWYBYQFmAWcBZgFoAWcBZgFpAWgBagFjAWQBXAFrAWwBbQFuAW8BcAFxAV4BcAFyAXMBcwFyAXQBdQFrAVwBcgFuAXQBbgFyAW8BXAFsAW8BbwFyAVwBdgF3AXgBXAF4AXcBdwF1AVwBXQFcAXIBcgFeAV0BcgFwAV4BXwGeAF4BZAFeAXEBKgEpAXkBKgF5AVoAKgFaAFsAKgEeASkBXABdAFQBWwBcAFQBWwArASoBKwFbAHoBVAF6AVsAewE/AHkBeQEpAXsBfAF7ASkBWQFYAXsBPwB7AVgBWgA/AD4AWgB5AT8APgBAAFoAIAF8ASkBfAEgAX0BJQF9ASABJQF+AX0BfgElAX8BfwElAYABgQF8AX0BfAGBAYIBggGDAXwBhAGFAVwBXAGGAYQBhgGHAYgBiQF8AYoBfAGDAYoBiQGHAXwBfAGGAXsBWQF7AYYBhgFcAVkBhgF8AYcBQwFKAUsBiwFNAUoBiwFKAV4AiwFQAYwBUQGMAVABjQFfAFIBjQFOAV4AXwCNAV4AXgBOAVABXgBQAYsBeAFcAYUBZwGOAWEBUwBUALsAuwByAFMAYAGPAagAYQGPAWABqACWAGABjgGQAWEBkQFhAZABYQGRAY8BkQGSAY8BrQCuAJMBrQCUATQArQCTAZQBNACUAZUBlgE0AJUBNACWAZcBNACXAboAuACYATQANACYATUAKwF6AZkBegFUAZkBIQGaASMBUwGZAVQBKAEjAZoBJwEoAZoBIgEnAZoBJgEiAZoBLgFVAZsBJgGcASQBJQEkAZwBgAElAZwBfwGAAZwBfgF/AZwBfQF+AZwBgQF9AZwBnAGdAYEBggGBAZ0BnQGeAYIBgwGCAZ4BigGDAZ4BhwGJAYoBiAGfAYYBhAGGAZ8BnwGFAYQBeAGFAaABdgF4AaEBoQGiAXYBdwF2AaIBdQF3AaMBdQGkAWsBbAFrAaQBbwFsAaQBbQFvAaQBdAFuAW0BbQFzAXQBcwGlAXABcQFwAaUBpQGmAXEBZAFxAaYBagFkAaYBYwFqAaYBZQFjAaYBZgFlAaYBpgFpAWYBaQGnAWgBZwFoAacBjgFnAacBpwGoAY4BkAGOAagBkAGpAZEBqQGSAZEBkgGoAI8BqACqAacAqgCnAKoBqgGlAKoAqQCmAKsBtgCpAKwBMwEvATEBOAEzATYBDAAOAK0BDgANAK4BDQAPAK4BCwAMAK0BDwARAK4BrQGvAQsACQALAK8BCAAJAK8BEQAQAK4BBwAIAK8BEAASAK4BBgAHAK8BEgAUAK4BrwGwAQYAAgAGALABAAACALABFAAVAK4BFQAXAK4BAwAAALABmQADALABmgCZALABFwAWALEBmwCaALABFgB/ALEBsgGxAX8AfwCAALIBgAAZALIBGQAYALIBGACBALIBgQCDALIBswGyAYMAgwCCALMBggCEALMBhACGALMBhwCzAYYAhwCLAIwAHQAcALQBHAAeALQBHgAfALQBKwC0AR8AKgAgACsATQGLAbUBiwGMAbUBTAFNAbUBjAFRAbUBUQFPAbUBTAG2AUgBSQFIAbYBTgG1AU8BTgGNAbcBSwFJAbYBtgG4AUsBVgFLAbgBjQFSAbcBRwFWAbgBuQG3AVIBRgFHAbgBRQFGAbgBUgFiALkBRAFFAbgBYgBhALkBQgFEAbgBYQB1ALkBQAFCAbgBPwFAAbgBdQBzALkBZAC5AXMAcwB0AGQAPQE/AbgBdABgAGQAYABlAGQAOwE9AbgBuAG6ATsBOgE7AboBugG7AToBOQE6AbsBNwE5AbsBOAE3AbsBtAC8AbUAIgArACAAKQAtAL0BvgG9AS0ALQAuAL4BLgAzAL4BMwAwAL4BvwG+ATAAMAAvAL8BLwAyAL8BMgA5AL8BOQA4AL8BOAA3AL8BwAG/ATcANwA2AMABNgA1AMABNQCYAcABwQHAAZgBmAG4AMEBuAC3AMEBtwC5AMEBwgHBAbkAuQC6AMIBugCXAcIBlwGWAcIBlgGVAcIBlQGUAcIBlAGTAcIBkwGuAMIBrgCsAMIBrACrAMIBqwCwAMIBsACvALwBrwCxALwBsQCyALwBsgC1ALwBJgApAL0BJwAmAL0BKAAnAL0BJQAoAL0BvQEiACUAIwAlACIAwwHEAcUBxgHHAcgBxgHJAccBygHHAckBywHMAc0BzgHPAdABzgHMAdEB0QHMAcsB0AHMAc4B0gHTAc0B1AHVAdIB1gHUAdIB1wHYAdkB2gHbAdgB3AHbAdoBzAHaAdgBzAHdAdoB3QHMAd4B3wHdAeAB3QHeAeAB3wHgAeEB4gHjAcwB5AHiAeUB4QHMAeMB5QHiAcwB5AHlAcQBxAHDAeQBxQHQAcYBxAHQAcUBzAHQAeUBxAHlAdAB0AHJAcYB5gHJAdABzwHnAeYBzwHmAdAB6AHpAeoB6AHqAesB6QHoAewB7QHpAewB7AHuAe0B7wHuAewB8AHxAfIB8QHzAfIB9AH1AfYB9QH3AfYB+AH5AfoB+AH7AfwB/QH8AewB+wHsAfwB/gH/AQAC/wEBAgICAQIDAgIC6wHqAQQC8AHvAewB8wHxAQUC8AEFAvEB7AEFAvABAwL/AesB6wH/Af4B/gHoAesB7AEGAgUC7AH1AQYCBwIGAvUB/QHsAQgC+wH4AfUB9QHsAfsB9QH0AQcC9wH1AfgB+AEJAvcB+AH6AQkC/wEDAgECCgLoAf4BCwLoAQoC6AELAgwCDQLsAegB6AEMAg0C7AENAggCDgIPAhACEQIQAg4CEgIOAhACDgIQAhECEwIUAhUCFgIXAhgCGQIaAhsCHAIbAhoCHQIeAhwCGgIdAhwCHQLFAR4CHwIgAiECIAIfAiICIgIjAiQCJQIPAiQCDwIlAhMCJAIjAiUCEwIQAg8CEAITAhICJgIUAhMCJgIlAhgCEwIlAiYCFgIYAiUCGQInAhoCGgInAigCFgIoAicCIwIpAiUCJQIpAhYCKAIWAikCKQIqAigCKwIqAikCKgIsAigCGgIoAiwCKQIjAisCLQIrAiMCLgItAiMCLAIvAhoCMAIxAjICLQIuAjACMQIwAi4CMwIyAjECLgI0AjECMQI1AjMCNQIxAjQCNQI2AjMCNwIzAjYCOAIfAjkCOgIfAjgCOwI8Aj0CPgI/AkACQQJCAj8CPwJDAkECQwI/Aj4CQwI+AjwCQQJDAkQCRAJFAkECQwJGAkQCQwI8AkYCPAI+Aj0CPAI7AkYCRwJIAjkCOgJJAkoCHwI6AkoCSQJLAkoCSwI3AkoCNgJKAjcCNAJKAjYCNgI1AjQCIwI0AjUCNQI0AiMCNAIuAiMCIwJKAjQCTAJKAiMCTAIfAkoCTAIjAh8CIgIfAiMCHwJNAjkCRgJOAk8CTgJHAk0COQJNAkcCTQJQAk4CRAJGAk8CTgJQAk8CIQJNAh8CHQIaAi8CUQJSAiwCLwIsAlICHQIvAlICUgJTAh0CVAJVAkECQgJBAlUCVQJWAkICPwJCAlYCVwJUAkECQQJFAlcCWAJZAloCWwJcAloCWAJaAlwCXQJZAlgCXgJbAl8CXwJgAl4CYQJeAmACYgJeAmECYgJjAmQCZAJlAmICYwJmAmcCYgJmAmMCZwJoAmMCZAJjAmgCaQJkAmgCagJpAmgCawJqAmgCagJrAmwCagJsAmUCZQJpAmoCZQJkAmkCXgJiAmUCWwJeAm0CXgJuAm8CcAJeAnECcAJyAl4CbgJeAnICZQJzAnECcQJeAmUCdAJzAmUCcwJ0AnUCdAJ2AnUCdwJ1AngCdwJ5AnUCegJ7AnkCfAJ7An0CewJ8AnUCdQJ8An4CdQJ+AnMCeQJ7AnUCWwJ/AlwCbQKAAlsCfwJbAoACXgKBAm0CgQJeAoICbwKCAl4CbAJ0AmUCdAJsAnYCdQJ2AngCgwKEAoUChgKHAogCWQKHAoYChwJZAl0CiQKDAocCigKHAl0CiAKHAoMCgwKFAogCJAIPAosCiwKMAiQCDgKLAg8CIgIkAowCjAKNAiICIAIiAo0CjQKOAiACIQIgAo4CTQIhAo4CjgJQAk0CDgISAo8CkAKPAhICEgITApACTwJQAlcCEwIVApACFQIUApACRAJPAlcCFAImApACJgIYApACGAIXApACRQJEAlcCkQKQAhcCFwIWApECFgInApECJwIZApECGQIbApECkgKRAhsCGwIcApICHAIeApICHgLFAVMCxQEdAlMCMgIzApMCMAIyApMCMwI3ApMCNwJLApMCSwJJApMCkwKUAjACLQIwApQCSQI6ApMClQKTAjoCKwItApQCOgI4ApUCOAI5ApUCKwJRAioCLAIqAlECOQJIApUCSAJHApUCRwJOApUClgKVAk4CTgJGApYCRgI7ApYCPAKWAjsCOwI9AjwCVgI8Aj0CPQI+AlYCPgJAAlYCQAI/AlYCYgJhApcClwJmAmICmAKXAmECYQJgApgCmQKYAmACYAJfApkCmgKZAl8CXwJbApoCWwJaApoCWQKaAloCWQKGAoQChgKIAoQCiAKFAoQCaAKbAmsCbAJrApsCdgJsApsCeAJ2ApsCdwJ4ApsCmwJ6AncCeQJ3AnoCewKcAn0CbwJuAp0CggJvAp0CbgJyAp0CgQKCAp0CcgJwAp0CbQKBAp0CgAJtAp0CnQKeAoACnwKdAnACfwKAAp4CcAJxAp8CoAKfAnECcQJzAqACXAJ/Ap4CoQKgAnMCWAJcAp4CcwJ+AqECfgJ8AqECnAKhAnwCfAJ9ApwCigJdAlgCWAKJAooChwKKAokC4AHMAeEBzAHgAd4BzQHMAdIB0gHMAdgB1wHWAdIB0gHYAdcBogKjAqQCzQGiAqQCogLNAaMCzQGkAssB0wGlAs0BpQLTAdIBowLNAaUCpgKlAqcCqAKnAqUCqQKqAqcCqAKpAqcCqQKoAqsCrAKrAqgCrQKoAqUCrQLSAdUB0gGtAqUC5AHDAa4C5AGvAuIB4wHiAa8C4QHjAa8C3wHhAa8CrwKwAt8B3QHfAbAC2gHdAbACsAKxAtoB3AHaAbEC2AHbAdwB3AGyAtgBsgKzAtgB2QHYAbMC1wHZAbMC1gHXAbMCswK0AtYB1AHWAbQC1QHUAbQCrQLVAbQCtAK1Aq0CqAKtArUCrAKoArUCqwKsArUCpAKjArYCtgK3AqQCywGkArcCowKlArYCpQKmArYC0QHLAbcCpgKnArYCtwK4AtEBtQK2AqcCzgHRAbgCpwKqArUCqgKpArUCuAK5As4BzwHOAbkCqQKrArUC5wHPAbkC5gHnAbkCyQHmAbkCygHJAbkCuQLIAcoBxwHKAcgB6gHpAboC6QHtAboCuwK6Au0B7QHuAbsC7gHvAbsC7wHwAbsCvAK7AvAB8AHyAbwCBAK9AusB8gHzAbwCAwLrAb0CvgK/AvwB+AH8Ab8C/AH9Ab4C/QEIAr4CwAK+AggC+QH4Ab8CCAINAsACwQLAAg0CDQIMAsEC+gH5Ab8CDAILAsECCQL6Ab8CCwIKAsECCgL+AcEC/gEAAsECAgLBAgACAAL/AQIC9wEJAr8CvwLCAvcB9gH3AcIC9AH2AcICBwL0AcICBgIHAsICBQIGAsICwgK8AgUC8wEFArwCwwLEAsUCxgLHAsMCyALJAsoCyALLAskCxALMAsUCxQLNAs4CxQLMAs0CzQLPAs4C0ALRAtIC0wLUAtEC0QLQAtMC0ALVAtMC1ALTAtYC1gLTAtcC1wLTAtgC2ALTAtUC2QLaAtsC3ALdAtkC3QLcAt4C3QLaAtkC3gLfAt0C3QLfAtUC4ALQAtIC4QLVAtAC0gLPAuACzQLgAs8C4QLQAuAC1QLhAt0C4QLiAt0C2gLdAuMC4wLkAtoC5ALlAtsC2wLaAuQC5gLnAugC5gLpAucC6QLqAucC6wLnAuoC5gLoAuIC7ALmAuIC5wLiAugC7ALiAu0C5wLuAuIC7gLnAu8C8ALiAu4C7gLxAvAC6wLvAucC6gLyAusC7wLzAu4C7wL0AvMC9ALvAusC9QL2AvcC9wL4AvUC9QL4AvkC9QL6AvQC9AL6AvMC+wLzAvwC8wL9AvwC+wL8Av0C/gL/AvsCAAMBAwIDAgMDAwQDBAMFAwIDBgMAAwUDAAMGAwcDAgMFAwADCAP+AgED8wL7Av8C/gLzAv8CCAPzAv4C8wIIAwkDCgPuAvMCCQMKA/MC7gIKAwsDDAMLAwoD4gLwAt0C4gLhAu0CDQPsAu0C7AIOAw8DDwMQA+wCEAMRA+wCEgMQAxMDEQMSAxQDFQMUAxIDEgMWAxUDFwMVAxYDGAMXAxYDFgMZAxgDGgMYAxkDGwMaAxkDHAMbAxkDHQMYAxoDGwMdAxoDHgMUAxUDHAMfAxsDHQMbAx8DHQPmAhEDIAPmAh0DIQPmAiADIQPpAuYCIgPpAiED6gLpAiIDIwPqAiID8gIjAyQDJAMlA/ICJgMnAyUDKAMlAyQDKQMqAysDLAMtAy4DLAMuAy8DMAMxAy8DMgMwAy8DMwMyAy8DNAMzAy8DNQM0Ay8DNQM2AzcDNgM4AzcDOQM3AzgDOAM6AzkDOQM7AzwDPAM7Az0DPgM9AzsDOgM7AzkDPwM7AzoDOwM/A0ADQAM+AzsDPgNAA0EDQgNBA0ADQgNDA0EDRANBA0MDQwNFA0QDRQNDA0YDQgNGA0MDQgNHA0YDRwNCAx0DSANHAx0DSANJA0oDSQMfAxwDSQNIAx0DSQMdAx8DIAMdA0IDIANAAyEDQANLAyEDIANCA0AD7QLhAuAC4AJMA+0CTANNA+0C7QJNA04DTwNQA00DUANPA1EDTwNSA1EDUQNTA1ADTwNNA1QDVQNUA00DVgNVA00DVgNMA1cDWANXA0wDTANWA00DWQNaA1sDXANdA14DXwNeA10DXANgA2EDXgPIAmIDYgNjA14DYwNgA14DXANeA2ADXgNfA1oDTANZA1gDTANeA1kDWgNZA14D4AJeA0wDzQJeA+ACzQLMAl4DUANOA00DUwNkA1ADZANlA1ADZQNmA1ADZgNnA1ADaANnA2kDZwNoA1ADagNoA2sDagNsA20DbANuA20DagNtA1ADbgNvA20DcANtA28DcQNtA3ADcgNtA3EDcwN0A3UDdgN3A3UDdwN2A3gDdwN4A3kDegN7A3kDewN6A3wDdwN5A3sDewN9A3cDfQN7A3wDfgN3A38DdwN+A4ADgQN3A4ADdwOBA4IDdwOCA4MDdwODA4QDhAOFA3cDdwOFA4YDhwMPA4gDDwOHA4kDiAMPA4YDigOLA4kDiwOKA4wDDwOJA4sDiwOMA40DjgOPA40DjwOQA40DkAOPA5EDkgOQA5MDkwOQA5EDkAOSA5QDkAOUA5UDlQOWA5ADlgOVA5cDlgOXA5gDlgOYA5kDmgObA5kDkAOWA5wDjQOQA5wDDwOLA40DdwOdA38DfQOdA3cDcwN1A3cDbQNyA3MDdwOeA3MDDwN3A4YDdwMPAw4DDwONA5wDDwOcA58DEAMPA6ADoAMPA6EDnwOhAw8DUANoA2oDUAOeA04DngNQA20D7QKiAw0DTgOiA+0CogNOA54DowPsAg0D7AKjAw4DowMNA6ID1AKkA9EC1AKlA6YDpgOkA9QCpAOmA6cDpwOmA6gDpwOpA6QD0QKkA6oD8QLuAgsDqwPwAqwDrAOtA64DrwOtA6wDqwOsA64DsAOxA68DsQOwA7IDsgOzA7QDswOyA7UDtgOzA7UDsgO3A7UDtQO4A7YDuQO2A7gDugO5A7gDuAO7A7oDvAO6A7sDuAO9A7sDvgO7A70DvwO+A70DvQPAA78DwQO/A8ADwAMMA8EDwgPDA8EDDAPCA8EDCQPEA8IDCQMIA8QDwgMKAwkDwgMMAwoDDAPAAwsDCwPAA/ECtwO9A7gDvQO3A8ADtwO4A7UDtwOyA7ADrAOwA68D8QLAA/ACtwPwAsADsAPwArcDrAPwArAD3QLwAuMCyAJeA8sCzALLAl4D8wL6Av0CngNtA3MDowOiA54DngN3Aw4DowOeAw4DIwMrAyQDKwMjAykDxQMpA8YDxQPGA8cDNgMtA8cDNgM1Ay8DNgMuAy0DLgM2Ay8DEQPmAuwCEgMRAxADOgM4A0sDPwM6A0sDQAM/A0sDNgPHA8gDyAPHA8YDyANLAzYDNgNLAzgDIQPIA8YDyAMhA0sDxgMiAyEDxgMjAyID6gIjA/ICIwPGAykDJgMlAygDswO2A7QDyQO0A7YDygPJA7wDvAPLA8oDywPMA8oDzAPNA8oDzQPOA8oDzwPKA84DzgPQA88D0APRA88D0gPTA9QD1QPTA9ID1gPXA9QD1gPUA9gD2QPWA9gD2gPYA9QDnAPbA9oDnAPaA58D2APaA9sD3APYA9sDmQObA90D3QOcA5kDlgOZA5wDnAPdA94DnAPeA9sD3wOfA9oD4AOfA98D3wPhA+AD3wPiA+ED4QPjA+AD4APjA6ED4AOhA58D5APjA+ED4wPkAxMDPQPiA+UDPQPmA+ID5wPoA+YD4gPpA+ED6QPiA+YD5gPoA+kD6APnA+oD6APrA+kD6gPrA+gD6wPsA+kD6gPsA+sD7APtA+kD7QPuA+kD4QPpA+4D4QPuA+QDEwPvA/ADoAOhA+MD4wMQA6ADEAPjAxMDEgMTA/AD7wMTA+QD8QPkA+4D7gPtA/ID1APTA9oD0wPVA/MD9APzA/UD8wP0A9MD9gP3A/gD+APwA/YD8AP4AxIDHgMRAxQDzgLPAtIC+QPSAtEC0gL5A84C0QKqA/kDqgP6A/kDwwLFAsYCxgLFAvsDxQL8A/sD+wP8A/0DwwLHAv4D/wPGAvsD/wMABMYC+wMABP8D/AMBBAIEAwQEBAUEBgQHBAgEBAQIBAcECAQJBAYECQQIBAoEBAQKBAgECwQMBAoEDAQLBA0ECgQEBAsEDQQLBA4EDgQPBA0EEAQPBBEEDgQRBA8EEgQTBBQEEwQSBBUEFQQWBBMEFQQXBBYEFwQVBBgEGAQZBBcEGgQbBBwEHQQeBB8EGgQfBB4EHwQaBBwEHQQfBBwEIAQdBBwEAAMhBCIEAAMHAyEECAMBAwADxAMIAyMEIwQIAwADIwQAAyIEIwQgBMQDJATEAyAEJQQmBCQEJAQnBCUEJAQgBCcEJwQgBBwEGwQnBBwEuwOqA6QDpAMoBLsD0AO7AygEpAOpAygE0QMoBKkDqQOnA9ED0AMoBNEDuwO+A6oDvwMpBCoEvwPBAykEKQTBA8MDKwQpBMMDvwMqBL4DwwPCA8QDxAMkBMMDJAQmBMMDwwMmBCsEKQQrBCoEvgMqBCwE+gMsBBQEDgTOAvkDDgTFAs4CxQIOBAsE+QMRBA4EEQT5AxQE+gMUBPkDLAQSBBQEEgQsBCoEKgQVBBIEFQQqBCsELQQrBCYELQQYBCsEKwQYBBUELgQtBCYEBATFAgsELwQBBPwDxQIvBPwDLwTFAjAEAwQwBMUCxQIEBAME+gO+AywEqgO+A/oDpwOoA9ED9ALrAvIC9QL0AvYC9gL0AjEEMgQxBPQCMwQyBPQCJQM0BDUEJQM2BDcEJQM3BDQEOAQlAzUE8gIlAzgEOAQzBPIC9ALyAjMEOQTHAsYCxgIABDkEwwL+A8QCzALEAv4D/gM6BMwCOgQ7BMwCywLMAjsEyQLLAjsEygLJAjsEyALKAjsEYgPIAjsEOwRfA2IDYwNiA18DYANjA18DYQNgA18DXANhA18DXQNcA18DWwNaA18DWQNbA18DWQM8BFgDVwNYAzwEVgNXAzwEPAQ9BFYDVQNWAz0EVANVAz0ETwNUAz0EUgNPAz0EPQQ+BFIDUQNSAz4EUwNRAz4EZANTAz4EZQNkAz4EPgQ/BGUDZgNlAz8EZwNmAz8EaQNnAz8EaANpAz8EawNoAz8EagNrAz8EbANqAz8EbgNsAz8EPwRABG4DbwNuA0AEQARBBG8DcANvA0EEcQNwA0EEcgNxA0EEcwNyA0EEdANzA0EEdQN0A0EEdgN1A0EEQQRCBHYDeAN2A0IEQgRDBHgDeQN4A0MEegN5A0MEfAN6A0MEfQN8A0MEnQN9A0MEfwOdA0MEQwREBH8DfgN/A0QEgAN+A0QEgQOAA0QERARFBIEDggOBA0UEgwOCA0UEhAODA0UEhQOEA0UEhgOFA0UEiAOGA0UEhwOIA0UEiQOHA0UERQRGBIkD5AJHBOUCSARHBOQCRwRIBEkE5QJHBEkESQTbAuUCSgRJBEgESASrA0oEqwOuA0oErgOtA0oE8ALkAuMCqwPkAvAC5AKrA0gEuwPQA84DuwPOA80DzQPMA7sDuwPMA8sDywO8A7sDuQO6A7wDvAPJA7kDtgO5A8kDIQQHA0sEBwMGA0sEBgMFA0sETARLBAUDBQMEA0wEBAMDA0wEAwMCA0wEAQNMBAIDAQP+Ak0E/gL7Ak0E+wL9Ak0ETgRNBP0C/QL6Ak4E9QJOBPoCTwT1AvkC+QL4Ak8EUARPBPgC+AL3AlAE9wL2AlAE9gIxBFAEMQQyBFAENgRQBDIEMgQzBDYEMwQ4BDYEOAQ1BDYENQQ0BDYENAQ3BDYENgQlA1EEJQMnA1EEJwMmA1EEJgMoA1EEJANRBCgDJAMrA1IEKwMqA1IEKgMpA1IExQNSBCkDLQPFA8cDUwQsAy8DLwMxA1MEMQMwA1MEMAMyA1MEMgMzA1MEMwM0A1MEVARTBDQDNAM1A1QEVQRUBDUDVQRWBFcEWARXBFYEVgRZBFgEWQRaBFgEWwRYBFoEWgRcBFsEXARdBFsEXQReBFsEXwRbBF4EXgRgBF8EYQRfBGAEYARiBGEEYgRjBGEEIgQhBEsEIwQiBEsEIwRkBCAEHQQgBGQEHgQdBGQEZARlBB4EGgQeBGUEGwQaBGUEJwQbBGUEJQQnBGUEJgQlBGUEJgQtBC4EGAQtBBkEOQM8A2YENwM5A14EZgReBDkDNwNnBDUDNQNnBFUEVgRVBGcEVgRaBFkEYgRgBF4EaARjBGIEaQRjBGgEagRpBGsEawRpBGgEawRsBGoEbQRqBGwEbARuBG0EbgRvBHAEcQRwBG8EbwRyBHEEcwRxBHIEcwRyBHQEdQR0BHIEcgR2BHUEdwR1BHYEeAR3BHYEeQR2BNMD0wN6BHkE0wN7BHoEewTTA3wEfQTfA34EfgRsBH0EPAPlA30E5QPfA30E3wPlA+ID5QM8Az0DcgTTA3YE9AN8BNMD0wNvBNoDbwTTA3IE3wPaA28EbwR+BN8DfQRsBDwDbARrBDwDbAR+BG4EbwRuBH4EawRoBDwDZgQ8A2gEYgReBGgEXgRmBGgENwNWBGcEXgRdBDcDVgQ3A10EXARWBF0EVgRcBFoE2QPYA9wD3APbA94D1gPZA38EfwSABNYD1wPWA4AEgQTeA90D3QObA4EEmwOaA4EEkQOBBJoDmgOZA5EDmQOYA5EDmAOXA5EDlwOVA5EDlQOUA5EDlAOSA5EDkgOTA5EDkQOPA4IEjwOOA4IEjQOCBI4DjQOMA0YEjAOKA0YEigOJA0YEEQMeAx0DPgPmAz0DgwQ+A0EDQQNEA4MEgwSEBD4DhQQ+A4QEhQSGBOcD5wM+A4UE5gM+A+cDHQMeAxgDGAMeAxcDHgMVAxcDFAMVAx4DHgMVAxQDFgSHBBMEFAQTBIcEhwSIBBQEEQQUBIgEEAQRBIgEDAQNBA8EDASJBAoECQQKBIkEBAQHBAYEBQQEBAYEAwQFBAYEBgSKBAMEMAQDBIoELwQwBIoEigSRAi8EAQQvBJECAgQBBJEC/AMCBJEC/QP8A5EC+wP9A5ECkQI5BPsDAAT7AzkE1gLXAtgC2AKLBNYC2ALVAkkE1ALWAosE1QLfAkkEpQPUAosE3wLeAkkEpgOlA4sE3gLcAkkE3ALZAkkE2wJJBNkCqAPPA9EDsQOyA7QDsQNKBK8DrQOvA0oEYwRpBGEEcARtBG4EcQRzBIwEdASMBHMEdAR1BI0EdwSNBHUEeAR2BI4EdgR5BI4EeQR6BI4EjwSOBHoEegR7BI8EewR8BI8EfAT0A48EmwKPBPQD9AP1A5sC9QPzA5sC8wPVA5sC1QPSA5sC0gPUA5sCgASbAtQD1APXA4AE7wPkA+0D5APxA+0D7wMWA/AD9gPwAxYD8QPuA+0D9wP2AxYD7gPyA+0D+AP3AxYDEgP4AxYD7APqA5AE6gPnA5AERwNIA5EERgNHA5EESgORBEgDRQNGA5EESgNJAxkDRQOSBEQDSQMcAxkDgwREA5IEhASDBJIEhQSEBJIEhgSFBJIEhgSQBOcDkwSUBJUElgSXBJgEmQSYBJcEmgSZBJcElQSWBJgEmASTBJUEmwScBJ0EcAJxAp4EcAKeBJ8EoASfBJ4EoQSgBJ4EoASiBJ8EogSjBJ8EoAKeBHECpASeBKUEpgSlBJ4EngSgAqYEnwKmBKACoAJxAp8CnQKfAnECcQJwAp0CcAKfBJ0CnwSjBJ0CowSiBJ0CpwSVBKgElgSVBKcEpwSoBJYEqASXBJYEqQSqBJwEqwScBKoEnASsBJ0ErQSuBK8ErgSwBK8ErwSwBLEEsgSwBLMEtAS1BLMEtQSyBLMEtASzBLYEswSwBK4EtgSzBKQEpASzBLcEuAShBLcEngS3BKEEuQShBLgEoQS5BKAEmgRcAqAEugSgBLkEuwSgBLoEvAS7BLoEugS9BLwEvgSrBLsEvwSgBLsEuwSrBL8EvwSqBKAEqQSgBKoEmgSgBKkEqATABJcEwQSXBMAElwTBBMIEwwSXBMIElwTDBMQEXALFBKAEoATFBMYEmgSXBFwCxARcApcExwSiBKAExwSgBMgEoATGBMgEpAS3BJ4EtAS2BMkEygTLBMwEzAS0BMoEyQTKBLQEzQTMBMsEqgS/BKsEzgSrBL4EqwTPBJwEzwSrBNAEzgTQBKsE0QScBM8EnATRBNIE0gSsBJwEtATMBNMEtQS0BNMEzATNBNQEzQTLBNQEywTKBNQE1QTUBMoEygTJBNUEyQS2BNUEtgSkBNUEpQTVBKQEsASyBLUEsQSwBLUEtQTWBLEErwSxBNYE1gTXBK0ErQSvBNYEXAKdAscEogTHBJ0CxwTIBFwCyATGBFwCxgTFBFwCXALEBNgExATDBNgEwwTCBNgEwgTBBNgEwQTABNgElATYBMAEwASoBJQEqASVBJQEugS5BLgEvQS6BLgEuATZBL0EvAS9BNkEuwS8BNkE2gS4BLcEtwSzBNoE2QTbBLsEvgS7BNsE1wTaBLMEzgS+BNsEswSuBNcE0ATOBNsErgStBNcEzwTQBNsE2wSbBM8E0QTPBJsE0gTRBJsErATSBJsEnQSsBJsE3ATdBN4E3wTgBOEE4gTfBOEE4QTjBOIE5ATiBOME4wTlBOQE4gTkBOYE5wToBOYE6ATnBOkE4gTmBOgE6ATpBOoE6QTrBOoE3wToBN4E6gTeBOgE3wTiBOgE6gTrBOwE7QTuBO8E8ATuBO0E8QTyBPAE3ATwBPIE3ATuBPAE3gTqBNwE3ATsBO4E7ATcBOoE4wThBPME4wT0BOUE9QT2BOEE9QThBOAE9gT1BPcE8wThBPYE+AT3BPkE+AT2BPcE8wT2BPoE+gT7BPME8wT8BOME4wT8BP0E/AT+BP0E/gT/BAAFAAX9BP4E/QQABQEFAQUABf8E/QQBBQIFAwUCBQQFBAUFBQMF9ATjBAMF4wQCBQMF/QQCBeME9QTgBOEE9wT1BOEE4QT5BPcE7gTsBOsE7wTuBOsE5QT0BAMFAgUBBf8EBgX+BP8EAQUGBf8EBwUIBQkFCQUKBQcFCwUKBQkFBwUMBQ0FBwUKBQwFDgUMBQoFDAUPBQ0FDwUQBQ0FEAURBQ0FEgURBRAFEwUUBRUFDgUVBRQFCgUVBQ4FFQUWBRMFFwUYBRkFFQUXBRoFGwUaBRcFFwUZBRsFFgUVBRoFKwIWBRoFKwKUAhwFMAIcBZQCHAUwApQClAIdBRwFHgUcBR0FDAUOBRIFDwUMBRIFDwUSBRAFGAUKBQsFFQUKBRcFFwUKBRgFCwUJBRsFHwULBRsFGAUfBRsFGQUYBRsFGAULBR8FKwIgBSEFFgUrAiEFKwIiBSAFIwUkBSUFJQUmBSMFIwUiBSQFOQInBSMFKAUpBSoFKgUpBSsFLAUtBS4FLgUtBSsFLwUwBTEFMQUwBTIFMQUyBTMFLwUxBTMFLAUvBTMFNAU1BTYFNQU3BTYFNgU3BTgFNwU5BToFOQU7BToFPAU6BTsFOQU8BTsFOQU9BTwFPQU+BTwFPgU6BTwFOgU+BT8FNwU6BT8FQAU/BT4FQAVBBUIFQwVCBUEFQAVCBTcFPwVABTcFQgU4BTcFOAVCBUMFQwVBBUQFRQVDBUQFRgVDBUUFRQVHBUYFRgVHBUgFSAVJBUYFSQVKBUYFSwVGBUoFSwVMBU0FTgVNBUwFRgVLBU0FTQVPBUYFTQVOBVAFUAVPBU0FTwVRBUYFUQU4BUYFRgU4BUMFOAVRBTQFNAU2BTgFMwVSBSoFUwUqBVIFUQVUBTQFUwVSBVQFLAUzBS0FKgUrBS0FLQUzBSoFVAUjBVMFUwUjBScFKgVTBSgFUwVVBSgFVQVTBVYFJwVWBVMFIgUrAhwFIgUcBR4FHgVXBSIFVwUkBSIFUAUiBU8FUAUhBSIFTwUiBVEFIgUjBVEFUQUjBVQFIQUgBSIFEwUhBVAFIQUTBRYFEwVQBRQFWAVZBTMFWgVYBTMFUgUzBVkFMwUyBVoFWwVaBTIFMgUwBVsFVAVSBVwFXAVdBVQFNAVUBV0FNQU0BV0FNQVeBTcFOQU3BV4FXgU6BTkFOgU7BTkFOwVfBTkFYAVbBTAFJQUkBR0FJgUlBR0FJAVXBR0FHQVhBSYFIwUmBWEFVwUeBR0FOQIjBWEFJwU5AmEFYQViBScFVgUnBWIFVQVWBWIFKAVVBWIFKQUoBWIFKwUpBWIFYgVgBSsFLgUrBWAFLAUuBWAFLwUsBWAFMAUvBWAFUAVOBWMFTgVMBWMFZAVjBUwFFAVQBWMFTAVLBWQFSwVKBWQFSgVJBWQFZQVkBUkFSQVIBWUFFAUNBQ4FSAVHBWUFEgUOBQ0FRwVFBWUFEQUSBQ0FRQVEBWUFRAVBBWYFQQVABWYFQAU+BWYFZwVmBT4FXwVnBT4FPgU9BV8FPQU5BV8FaAVpBWoFawVqBWkFbAVpBW0FbAVtBW4FbAVvBWkFcAVpBW8FbwVxBXAFcAVxBXIFcAVyBWsFawVpBXAFcwVqBWsFagV0BWgFcgV1BXMFcwVrBXIFdgVzBXUFcwV3BXgFcwV4BXkFeQV6BXMFagVzBXoFdAV7BWgFewV8BWgFaAV8BX0FfQVpBWgFaQV9BW0FbQV9BX4FdwV/BXgFgAV/BXcFdwWBBYAFdwWCBYEFggV3BYMFhAWDBXcFhQWGBXYFdgWHBYUFhQWIBYkFigWJBYgFiAWLBYoFiwWMBY0FjgWMBYsFhwV2BYsFjgWLBXYFjwWOBXYFdQWPBXYFcwV2BXcFdgWEBXcFhAV2BYYFiwWIBYcFiAWFBYcFbwVsBW4FjgWPBXUFiwWJBYoFkAWRBbYCpgKQBbYCpwKmArYCkQWSBbYCkwW2ApIFlAWnArYClQWUBbYCtgKWBZUFlwWVBZYFkgWYBZMFmAWZBZMFmgWTBZkFmQWbBZoFmwWcBZoFnAWdBZoFnQWeBZoFngWfBZoFoAWaBZ8FnwWhBaAFoQWiBaAFogWjBaAFpAWgBaMFowWlBaQFpQWmBaQFpgWnBaQFqAWkBacFpwWpBagFqQWqBagFqgWrBagFrAWoBasFqwWtBawFrQWuBawFrgWvBawFsAWsBa8FrwWxBbAFsQWyBbAFsgWzBbAFswW0BbAFtQWwBbQFtAW2BbUFtgW3BbUFkAW4BZEFkgWRBbkFmwWZBZgFnAWYBZIFkAWmAqcCkAW6BbgFuwWRBbgFkgW5BZwFnAWbBZgFuQWdBZwFnQW5BZ4FuQWhBZ4FngWhBZ8FpwWqBakFqwWuBa0FswWxBa8FswWyBbEFvAW9Bb4FvwW+Bb0FvQXABb8FwAXBBb8FwgW/BcEFwQX5AcIF+QHDBcIFwwXEBcIFwwX5AcQFxAXFBcIFxQXGBcIFxgXHBcIFyAXCBccFyQXHBcYFxwXJBcgFyQXKBcgFygXLBcgFywXKBcwFywXMBcgFzQXIBcwFzAXOBc0FzgXMBbsFzgXPBc0FzwXQBc0F0AXRBc0FlgXNBdEF0QW4BZYFuAW6BZYFugWXBZYFlwW6BZUFlQW6BZAFlAWVBZAFkAWnApQFuwXPBc4FzAXKBbsFxQXBBcYFxQXEBfkBxQX5AcEFvAXSBb0FwAW9BdMFxgXBBckFwQXABckFyQXABcoFwAXTBcoF1AXKBdMFygXUBbsFrwXUBdMF0AXPBbsFuwXRBdAFkQW7BdQF0QW7BbgFuQWRBdQFuQXUBasFqwXUBa4F1AWvBa4FswWvBdMF0gXTBb0F0gW0BdMF0wW0BbMFtAW3BbYF0gW3BbQF0gXVBbcF1QXSBdYF1gXXBdUFowWiBaEFoQWlBaMFpQWnBaYFqwWqBacFqwWnBbkFuQWlBaEFuQWnBaUF0gW8Bb4FvgXYBdIF1gXSBdgF2AW1BdYF1wXWBbUF1QXXBbUFtwXVBbUF2QXaBdsF3AXZBdsF2wVYBNwFWgTcBVgEWARbBFoEXgRaBFsE3QXeBd8F4AXfBeEF4AXdBd8F4gXdBeAF4gXgBeEF4wXiBeQF4wXlBeYF5QXjBeQF5AXnBeUF6AXlBecF5QXoBekF6QXoBecF6gXpBecF6wXqBecF5gXrBecF5wXsBeYF7QXmBewF5gXqBesF5gXpBeoF5gXlBekF7QXuBe8F5gXtBfAF7wXwBe0F8AXxBeYF8QXyBeYF8gXzBeYF9AXmBfMF5gX0BeMF4wX1BeIF9QXjBfQF3QXiBfYF4gX1BfYF9wX2BfUF+AXdBfYF+QX6Bd0F3QX7BfkF+wXdBfgF/AX6BfkF3gXdBfoF3wXeBeEFOAHhBd4F3gX9BTgB/QX+BTgB/gX/BTgB/wX+Bf0FAAb/Bf0F/wUABjgBAAYBBjgBAQY2ATgBAQYzATYBAAYzAQEGMwEABgIGAgYABv0FAgYDBjMB+gUCBv0F/QXeBfoF9QUEBgUG9QUFBvcFBgYHBggG9gX3BQYGBgYIBvYFCAYHBgkGCQb2BQgGCgYLBgwGCgYNBrQAtAAOBgoGswAPBg4GCwYOBg8GDgYLBgoGCwYQBgwGEAYLBg8GEQYMBhAGEQYQBg8GEgYRBg8GEQYSBhMGFAYSBg8GFAYTBhIGDwYVBhQGFgYUBhUGFwYWBhUGFQYYBhcGGQYXBhgGGQYaBhsGGgYZBhgGGwYcBh0GHgYfBiAGIAYhBh4GHQYXBhsGGwYXBhkGFwYUBhYGFwYMBhQGFwYdBgwGFAYMBhMGEQYTBgwGCgYiBg0GDAYjBiIGDAYdBiQGHQYcBiEGDAYkBiMGCgYMBiIGIQYcBh4GMwEDBiUGMwE4ATYBAwYCBiUGJgYCBvoF+gX8BSYG/AX5BSYG+QX7BSYGJwYmBvsF+wX4BScG+AX2BScGKAYnBvYF9gUJBigG9QUpBgQG7AX1BfQFBQYEBikG9AXzBewF9wUFBikG8wXyBewFBgb3BSkGKQYqBgYGBwYGBioG8gXxBewFKgYIBgcG8QXwBewF8AXvBewFBwYoBgkG7wXuBewF7gXtBewFDga0ALMADQYiBisGIgYjBisGIwYkBisGJAYdBisGHQYhBiwGIQYgBiwGLQYsBiAGIAYfBi0GHwYeBi0GHAYtBh4GLgYvBjAGMQYyBi8GMgYxBjMGLwYyBjAGNAYwBjUGMAY2BjcGNgYwBjQGLgYwBjcGLwYuBjgGLwY5BjEGOQYzBjEGNwY6BjsGNwY8BjoGNwY9BjwGPgY8Bj0GNwY/Bj0GPwY3BjYGQAZBBkIGQQZABkMGQwZEBkEGRAZDBkUGRgZHBkUGRwZGBkgGSAZJBkcGSAZKBkkGSgZIBksGTAZLBkgGRQZNBkYGTQZFBkMGRgZNBkgGQwZABk0GTQZABkIGNgY0BkIGQgY0Bk0GNAZOBk0GTQZOBk8GTwZQBk0GUAZRBk0GUgZTBlQGUwZVBlQGVgZUBlUGVwZYBlYGWAZXBlkGWQZXBloGWwZAAkICQgJDAlsGXAZdBlkGQwJcBlsGXQZMBlkGTAZYBlkGVAZWBlgGTAZdBl4GQwJdBlwGXgZfBkwGVAZYBkwGUgZUBkwGTAZgBksGUgZMBlEGTAZIBk0GUQZMBk0GXwZeBmEGTAZfBmAGYAZfBmIGXwZhBmIGXgZBAmEGQQJeBl0GQQJdBkMCYwZkBmUGZgZlBmQGZwZoBmkGaQZqBmcGawYuBjcGNwZsBmsGbQZuBm8GbwZwBm0GcQZtBnAGcgZtBjcGcQZmBmgGcQZlBmYGNwY7BnIGcwY7BjoGOwZzBnIGdAZyBnUGcgZ0BnYGdgZtBnIGcQY3Bm0GcQZoBjcGZwZsBjcGZwY3BmgGOgY8BnMGdwZzBjwGPwY2BngGNgZCBngGQQZ4BkIGeAZ5Bj8GPQY/BnkGYgZhBnoGYAZiBnoGYQZBAnoGQQJ7BnoGSwZgBnoGSwZ8BkoGSQZKBnwGfAZ9BkkGRwZJBn0GRQZHBn0GRAZFBn0GPgY9BncGPAY+BncGfgZ/BoAGgQZ/Bn4GggaDBn8GgAZ/BoMGgwaEBoAGhQaGBoAGhwaABoYGiAaFBoAGhwaGBokGiQaKBocGiwaHBooGjAaLBooGiwaMBo0GjQaHBosGjAaOBo0GjwaNBo4GjgaQBo8GkQaPBpAGkgaPBpEGkgaNBo8GkgaTBo0GkwaSBpQGkwaHBo0GhwaTBpUGlgaXBpgGgAaYBpcGhwaZBpoGhwaVBpkGgAaHBpoGmgaYBoAGgAaXBn4GmwaBBn4GnAaBBpsGfgadBpsGngafBn4GfgafBqAGfgagBqEGogabBqMGmwadBqMGogakBpsGoQadBn4GpQamBoMCgwKnBqUGgwKSBqcGhwKSBoMCkgaHApQGqAanBpIGfwaBBqkGgQacBqoGfgaXBp4GiAaABqsGhAarBoAGhQaIBqsGhgaFBqsGiQaGBqsGigasBowGjgaMBqwGrAatBo4GkAaOBq0GkQaQBq0GkgaRBq0GkgauBqgGpwaoBq4GpQanBq4GpwalBq4GpQanBq4GpgalBq4GhAaDBq8GsAavBoMGcgZzBrEGdQZyBrEGsQZ0BnUGbgZtBnYGdgayBm4GbwZuBrIGcAZvBrIGcQZwBrIGZQZxBrIGsgazBmUGYwZlBrMGZAZjBrMGZgZkBrMGaAZmBrMGaQZoBrMGagZpBrMGZwZqBrMGswa0BmcGbAZnBrQGawZsBrQGLgZrBrQGOAYuBrQGLwY4BrQGOQYvBrQGtAa1BjkGMwY5BrUGUQZQBjUGUgZRBjUGUAZPBjUGUwZSBrYGVQZTBrYGtgZWAlUGVgZVBlYCVwZWBlYCWgZXBlYCWQZaBlYCXAZZBlYCWwZcBlYCQAJbBlYCTwZOBjUGTgY0BjUGNQYwBrUGMAYyBrUGMgYzBrUGewZBAnoGVQJ6BkECQQJDAlUCQwJCAlUCVgJVAkICQgJAAlYCggZ/BrcGtwawBoIGgwaCBrAGfwapBrcGqga3BqkGqQaBBqoGqgacBqQGnAabBqQGpAaiBrgGogajBrgGowadBrgGuQa4Bp0GnQahBrkGoQagBrkGuga5BqAGoAafBroGnwaeBroGlwa6Bp4GuwaXBpYGlgaYBrsGvAa7BpgGmAaaBrwGmgaZBrwGmQaVBrwGlQaTBrwGlAa8BpMGlAaHAokCgwKmBq4GgwKJAocCiAG9Br4Gvwa+Br0GvgaEAYgBigG9BogBiAGEAYYBgwG9BooBwAa9BoMBhwGJAYgBigGIAYkBdQFsAWsBagFxAXABagHBBnEBjgFnAWgBkAGOAcIGwgaRAZABkQHCBsMGxAaOAcUGjgHEBsIGxgbHBo4ByAbFBo4BxwbIBo4BjgHJBsYGyQaOAWgBygZoAWoBywYmAcwGJgEnAcwGzQbMBicBzQbLBswGywbOBiQBJAEmAcsGJAHOBs8G0AYkAc8GJAHQBtEGJAHRBtIGJAHSBtMG1AYkAdMGJAHVBpwB1AbVBiQB1QbWBpwB1wacAdYGvQbXBtgG2AbZBr0GvQacAdcGfQGcAcAGggHABoMBwAacAb0G2ga/Br0GvwbaBtsGvga/BtwG3AbdBr4G3gbfBr0G4AbhBuIG4AbaBuEG2gbgBuMG2gbjBuQG5AblBtoG5gbbBuUG2wbmBucG5wboBtsG6QbqBusG6QbsBu0G7gbtBuwG7wbuBuwG7AboBu8G8AbsBukG8QbhBtoG2wbaBuUG2wboBuwGvQbxBtoG8Qa9Bt8GvQbZBt4G8gbzBtwG3Aa/BvIGvwbbBvIG7AbyBtsGvgZ2AXgBdgG+BncB9Aa+BvUGvgb0BncB9AZ1AXcBbAF1AW8B9AZvAXUBbgFtAcoGygZ0AW4BdAHKBnMBbQFvAfQG9QbcBvMG3Ab1Bt0GvgbdBvUG9Ab1BvMG9AbKBm0Bygb0BvIGcwHKBnAB8wbyBvQGygbyBvAG9gbKBvAG8AbyBuwGeAGFAb4GvgaFAYQB9wbRBtAG+AbQBvkG0AbPBvkGzgb6Bs8G+QbPBvoG9gb7BsoGygb7BvwG/QZoAcoGaAH9Bv4Gygb8Bv0G/wZoAf4GaAH/BgAHyQZoAQAHcAHKBmoB6wbwBukG+Qb6BgEH+gbOBgEH+QbQBvgGzQYBB84GzgbLBs0G0AYCB/cG6AbnBgMH5wbmBgMHBAcDB+YG5gblBgQH5QbkBgQH5AbjBgQHBQcEB+MG4wbgBgUHAwcGB+gG7wboBgYH4AbiBgUH7gbvBgYH7QbuBgYHBgcHB+0G6QbtBgcHBwcIB+kG6gbpBggHCQfxBt8G3wbeBgkH8QYKB+EG4gbhBgoHCgcFB+IG3gbZBgkH2QbYBgkHCwcJB9gG2AbXBgsH1wbWBgsH1gbVBgsHnQGcAX0BfQHABp0BwAaCAZ0BngGdAYIBggGDAZ4BigGeAYMBhwGKAYkBnwGIAYYBhgGEAZ8BhQGfAYQBhQF4AaABeAF2AaEBogGhAXYBdgF3AaIBdwF1AaMBdQFrAaQBawFsAaQBbAFvAaQBbQGkAW8BcwFtAW4BbgF0AXMBcwFwAaUBcAFxAaUBcQHBBqUBpgGlAcEGwQZqAaYBDAemAWoBagFoAQwHpwEMB2gBJwEmAZoBzQYnAZoBnAEmASQBDQfDBsQGwgbEBsMGkQHDBpIBkgGpAZEBkAGRAakBqQGoAZABjgGQAagBZwGOAagBqAGnAWcBaAFnAacB1QbUBgsHDgcLB9QG1AbTBg4H0wbSBg4H0gbRBg4HAgcOB9EG0Qb3BgIHxAbFBg0HDwcNB8UGxQbIBg8HyAbHBg8HxwbGBg8HEAcPB8YG/Ab7BhEH/Qb8BhEHEQcSB/0G/gb9BhIH/wb+BhIHAAf/BhIHyQYABxIHxgbJBhIHEgcQB8YG9gbwBhMH8AbrBhMHEwcRB/YG+wb2BhEHCAcTB+sG6wbqBggHFAcVBxYHFAcXBxUHFAcYBxcHFQcZBxoHGgcZB2QEGQcbB2QEGgQeBBsHLQRlBBUHLQQlBGUEJgQlBC4ELQQXBxgEFwctBBUHGQcVB2UEGQdlBBoEGwcZBxoEJQQtBC4EHAfbBdoFHQceBx8HHwcgBx0HHwchByAHHwdiBGMEYgQfB2AE2gVaBBwHWgTaBdkF2QXcBVoEYAQfBx4HYAQeBxwHWgRgBBwHYARaBF4EGAQXByIHIgcZBBgEFwcYByIHIwciBxgHGAcUByMHFAcWByMHFQcaB2QEZAQjBxUHFgcVByMHLQQYBBkELQQmBC4EJgRlBCUEHgQaBGUEZQRkBB4EGwceBGQEYQQkB2MEHwdjBCQHIQcfByQHIAchByQHHQcgByQHHgcdByQHHAceByQH2wUcByQHYwRiBGEEYgRgBGEEXwRhBGAEYAReBF8EWwRfBF4E+AL3AiUHJQcmB/gCJgcnB/gCJwcoB/gCJgclBykHKQcnByYHJwcpByoHJwcqBysHLActBy4HLwctBzAHLgctBy8HMAcxBy8HLwcxBy4HMAcyBzEHMwcyBzAHNAcnAyYDNAcyBzMHNQcyBzQHKwcsBycHNgcnBywHNgcsBy4HMgc3By4HMgc1BzgHNAcmAzUHMgcuBzEHOQc6BygHOwcoBzoHKAc8BzkHPAcoBz0HJwc9BygHLgc+BzYHJwc/B0AHJwdABz0HLgdBBz4HLgdCB0EHQwdCBy4HRAdDBy4HRQdEBy4HRgc3BzIHRgdHB0gHSQdIB0cHRwdGBzIHSgdHBzIHRwdKB0kHSwdJB0oHSgdMB0sHTQdLB0wHTAdOB00HTAc4B04HTwdNB04HOAc1B04HTgc1B08HUAc6BzkHUQc7B1AHUgdRB1AHUAc5BzwHUAc8B1IHPAc9B1IHUwdSBz0HVAdTBz0HPQdAB1QHVQdUB0AHMgc4B0wHTAdKBzIHNwdFBy4HOgdQBzsHVgdXBycHPwcnB1cHVwdVBz8HQAc/B1UHWAdWBycHWQdYBycHJwc2B1kHWgdZBzYHWwdaBzYHNgc+B1sHXAdbBz4HPgdBB1wHXQdcB0EHQQdCB10HQgdDB10HXgddB0MHQwdEB14HXwdeB0QHYAdfB0QHRAdFB2AHYQdgB0UHRQc3B2EHYgdhBzcHYwdiBzcHZAdjBzcHNwdGB2QHSAdkB0YH9wL4AigHKAdQBPcCJQf3AlAEKQclB1AEKgcpB1AEUARlByoHKwcqB2UHLAcrB2UHZQdmBywHLQcsB2YHMActB2YHZgdnBzAHMwcwB2cHNAczB2cHJwM0B2cHJgMnA2cHZwdRBCYDNQcmA1EEUQRPBzUHaAdpB2oHawdsB20HawduB18DbgdvB3AHbwdXA3EHVANVA1cDTwNyB1IDcwd0B3IHawNoA3UHdQdqA2sDbANrA2oDbANqA3UHbAN2B28Ddwd4B3YHdgd5B3cHegd7B3wHewd4A3wHfAN9B3gDfAN6A30HfQN8A34HfgedA30DfweAB34HgAd/B34DgQeCB34DggeBB4MHgweEB4IHhQODB4YDgweBB4YDiAOGA4cDhwOGA4EHhwOBB4oDgQeFB4oDhQeBB4YHhweGB4EHkQOHB4gHiQeKB4gHiweMB40HiweNB44HjQePB44HjweNB5AHkQeSB5MHlAeVB5YHageWB20HageXB2gHmAeXB2oHbQeWB5kHlgeVB5kHbQeZB24HbQeYB2oHbQeaB5gHbQduB2sHbwdUA1cDVANyB08DVANzB3IHdQdnA3MHcwdUA28HcwdvB5kHdQdzB5kHbAN1B5kHdgdsA5kHmQebB3YHeQd2B5sHewd6B3kHewd/B3gDfwd7B3kHfwd+B3wDfgN/B4EHhweBB38HnAedB38HnQecB54HnQefB38HfweIB4cHnweIB38HoAeJB6EHogegB6EHowehB6QHoQeJB6QHiAefB4kHiQefB6QHkweUB5EHkQelB5IHkAeSB6UHlAeWB5EHjweQB6UHjgePB6UHiweOB6UHjAeLB6UHpQemB4wHpweRB5YHnAeMB6YHngecB6YHlgdqB6cHnQeeB6YHnwedB6YHpgeoB58HpAefB6gHowekB6gHagdpB6cHmweQB40HkAebB5IHkgebB5kHmQeTB5IHmQeUB5MHmQeVB5QHbwduB5kHmweNB38HjQecB38HnAeNB4wHfwd8A3gDeQebB38HawNsA0AEaANrA0AEbANvA0AEQQRABG8DdQdoA0AEQAQ+BHUHZwN1Bz4EbwN2B0EEeAdBBHYHcwdnAz4EeAd3B3oHdwd5B3oHdAdzBz4Ecgd0Bz4EUgNyBz4ETwNSAz4Eegd8B0IEPgQ9BE8DVANPAz0EfAd4A0IEQwRCBHgDVQNUAz0EfQdDBHgDVwNVAz0EPQQ8BFcDcQdXAzwEegN8A30HbwdxBzwEfAN9A30HRAR9B30DcAdvBzwEfQOdA0QEbgdwBzwEnQN+B0QEXwNuBzwEfgeAB0QEawdfAzwEgAd+A0QEfgOCB0QEbAdrBzwEbQdsBzwEggeEB0QERQREBIQHPASnB20HhAeDB0UEmgdtB6cHgweFA0UEmAeaB6cHhQOGA0UElweYB6cHhgOIA0UEiAOHA0UERgRFBIcDhwOKA0YEigOFB0YEhQeGB0YEhgeHB0YEqQdGBIcHhweRA6kHkQOIB6kHaAeXB6cHaQdoB6cHoQejB6gHogehB6gHoAeiB6gHqAepB6AHiQegB6kHigeJB6kHiAeKB6kHqgeYBJYEqwesB5sEmwStB6sHrgerB60HrweuB60HsAevB60HsAexB68HsgewB60HrQezB7IHtAeyB7MHtQe0B7MHtge1B7MHswe3B7YHuAe2B7cHuQe4B7cHuge5B7cHuwe6B7cHtwe8B7sHvQepBJoEsge1B7YHtAe1B7IHtge4B7IHugexB7kHsQe6B7sHuQexB7gHsge4B7AHsAe4B7EHrwexB64HqweuB7EHsQesB6sHrAexB74HqQS+B7EHnQS+B6kEmgSpBL8HwAeWBMEHwAfBB7sHvwe7B8EHvwexB7sHsQe/B6kErAe+B5sEwge9B5oEmgS/B8IHnQSpBJwEvwfBB8IHwwfCB8EHmATDB8EHwQeWBJgEvgedBJwEnASbBL4HwAe7B7wHvAeqB8AHlgTAB6oHxAfFB8YHxgfHB8QHxQfIB8YHyAfFB8QHxwfGB8kHxAfJB8gHyAfJB8YHyQfEB8cHygfLB8wHywfNB8wHzgfMB80HzwfOB80H0AfKB8wH0QfSB9MH1AfRB9MH1QfUB9MH9wTWB9cH1gfOB88HzgfWB9gH2AfMB84H2AfZB9oH2wfaB9wH2gfZB9wH2Af3BNkH9wTYB9YH1wfWB90HzwfdB9YH1wfdB94H3gfdB98H3gfgB9cH3gffB+EH4QfiB94H4gfhB+MH5AfjB+EH4wfkB+UH5gfbB9wH8ATcBOwE7gTwBOwE5wfsBN4E3ATeBOwE5wfjB+wE7ATjB+4E7wTwBO4E6AfwBO8E8AToB+kH6QfqB/AE3ATwBOoH6gfrB9wE3gTcBOsH6wfsB+0H6wfuB+wH7gfvB+wH7QfeBOsH3gTtB+cH7QfwB+cH5wfgB+IH4AfnB/AH7AfcB/AH8AftB+wH7wfxB+wH8QfyB/MH7wf0B/EH8gfxB/QH9Af1B/IH9gf0B+8H9Af3B/UH4AfwB/cE4Af3BNcH3AfsB/gH8Qf4B+wH9wTwB9wH3AfZB/cE+QfuB+sH9gfvB+4H9gfuB/kH0wf2B/kH6wfqB/kH+Qf6B9MH0wf4B/EH8Qf2B9MH0wfSB9AH0wfcB/gH0wfQB8wHzAf7B9MH+wfcB9MH/AfcB/sHzAfYB/sH/Af7B9gH2AfaB/wH3gfiB+AH5wfiB+MH7gTjB+8E/QfcB/wH8QfzB/4H/wf2B/4H/gf2B/EH3Af9B+YH9gf/B/cH9gf3B/QH5QcACOMH7wTjBwAI6AfvBAAI6gfpB+gH+gf5B+oH0wf6B+oH6gfVB9MH5gcBCNsH2gfbBwEIWAVaBTMFMgUzBVoFWgUCCDIFVAUDCDUFBAg1BQUIMwUyBQYIBggzBQcIBwgzBQYIBwgICDMFAwgJCAgICAgKCAMICwgHCDMFCwgzBQYICwgGCAwIBwgLCAwIBwgMCAgICAgMCAoIAggNCAwIDAgGCAIIBggyBQIINQUOCDcFDgg1BQQIDwgOCAQIBAgQCA8IEAgECBEIEggRCAQIEwgSCAQIEggTCBQIEQgSCBQIFAhfBREIEwgVCBQIFQgTCAQIFQgFCBQIBAgFCBUIBQgWCBQIFggXCBQIFwgWCBgIGAgWCAUIFwgZCBQIGggUCBkIGQgbCBoIGwgcCBoIHAgdCBoIHQgeCBoIHggfCBoIHwggCBoIIQggCB8IIAgiCBoIIggjCBoIIwgkCBoIJQgaCCQIIgggCCQIJggnCCQIJAgnCCUIJwgoCCUIKAgpCCUIKAgqCCkIDQglCCkIKQgKCA0ICggMCA0IKAgnCCoIJwgmCCoIGwgZCCYIKggmCBkIKggZCAoIKQgqCAoICggYCAMIAwgYCDUFBQg1BRgIGwgdCBwIHQgbCCsIKwgeCB0IGwgmCCsIKwgfCB4IHwgrCCEIIQgrCCAIJAggCCsIJggkCCsIGQgXCBgIGAgKCBkIOQU3BQ4IDggPCF8FDwgQCF8FEAgRCF8FIwgiCCQIVAUsCAMIXgU1BTcFCQgDCCwICAgJCCwILAhZBQgINwU5BV4FOwVeBTkFMwUICFkFXwU7BTkFOQUOCF8FWQVYBTMFLQguCC8ILwgwCC0ILwgxCDAIMAgyCC0IMwgyCDAILwgzCDAILwgwCDEIMwgvCC4IMggzCC4ILggtCDIINAg1CDYINgg3CDQINQg4CDYIOQg2CDgIOgg7CDwIPQg+CHgFPQg/CD4IPgg/CEAIPwhBCDYINwg2CEEIPwg9CEEIQQg9CDcIQgg3CD0IPQhDCEIIQwg9CEQIQghDCEUIeAVECD0IeAVGCEQIRAhGCEMIRQhDCEYIQAhHCEgIRwhACEkIaAV7BX0FSgh6BWgFSghoBWwFSwhKCGwFRghKCEsISwhFCEYIRgh4BXoFTAh6BXgFTQh6BUwITghPCE0ITwh6BU0IegVPCFAIUAhoBXoFUAh7BWgFewVQCH0FfQVQCFEIUQhSCH0FUghuBX0FaAV9BW4FbgVtBWgFbAVoBW0FbQVuBWwFegVKCEYIUwhNCFQIVAhVCFMIVQhWCFMIUwhOCE0ITQhXCFgIVAhNCFgITwhZCFAIWQhPCFoITwhOCFoIWghOCFMIWQhaCFsIOwg6CFsIWwhaCFMIeAVICE0ISAh4BT4IPghACEgIXAhdCFcIVwhNCFsIVwhbCFwIUwhcCFsIXgg7CFsIOQheCFsISAhbCE0INgg5CFsINghbCEgINghICF8INghACD8IQAg2CF8IWwg6CFkIWQhgCFAIYAhRCFAITAh4BU0IYQhiCGwFSwhsBWIIYghjCEsIYwhkCEsIZAhlCEsIRQhLCGUIbAVuBWEIXwhICEcIRwhmCF8IZwhYCFcIXQhnCFcIXQhcCFYIXAhTCFYIUghhCG4FZQhCCEUIUghRCGAIYAhZCGgIWQg6CGgIPAhoCDoIXwhJCEAIaQhqCGsIaghsCGsIbQhrCGwIbQhuCG8IbghwCG8IcAhxCG8IcQhwCHIIcAhuCHMIbghtCHQIbgh0CHMIcwh0CHUIdQh2CHMIcQhyCG8IcghwCHMIcghzCG8Icwh3CG8IeAhvCHcIdwjSBXgI0gV2CHgIdgh1CHgI0gV3CHYItQV4CHUIdQh0CLUFdAh5CLUFdAhtCHkIeQjVBbUFegh5CG0IeQh6CNUF1QV6CLUFewi1BXoIegi3BXsItwV8CHsItwV6CHwIfAh9CHsIfQh+CHsIfgh/CHsIgAh7CH8IfwiBCIAIggiBCH8IgQiDCIAIhAiACIMIgwiFCIQIhQiGCIQIhgiHCIQIhwiICIQIiQiECIgIiAiKCIkIigiLCIkIiwiMCIkIjAiNCIkIjQiOCIkIjgiPCIkIkAiJCI8IjwiRCJAIkQiSCJAIkgiTCJAIoAWQCJMIkwijBaAFowWUCKAFlAiVCKAFlgigBZUIlQiXCJYIlwiYCJYIlwiZCJgImAiaCJYImgidBZYInQWbCJYInQWaCJsImwicCJYInQiWCJwInAieCJ0IngifCJ0InwigCJ0InwihCKAIoAihCJ0IoQiiCJ0IogijCJ0IpAidCKMIowiZCKQImQilCKQIpgikCKUIpQinCKYIqAimCKcIqQiqCKgIqwioCKoIrAirCK0IrQiuCKwIrgivCKwIrwiwCKwIsAixCKwIsgisCLEIsQizCLIIswi0CLIItAi1CLIItQi0CLMItQi2CLIIswi2CLUItwiyCLYItgizCLcIuAi5CLoIuwhsCGoIbAi7CG0IuwhqCGkIaQi4CLsIvAi7CLgIvAiCCLsIuwh9CHwIuwh8CG0Iggi8CL0IeghtCHwIfgh9CLsIuwh/CH4Ifwi7CIIIggiDCIEIgwiCCIUIhgiFCIIIggiHCIYIhwiCCIgIigiCCIsIjAiLCIIIiAiCCIoIjQiMCIIIggiOCI0IkQiPCL4IkgiRCL4ImQijBZMImQiUCKMFlAiZCJUIlQiZCJcImQiaCJgImQifCJoImgifCJsImwieCJwImwifCJ4InwiiCKEIowiiCJ8InwiZCKMIqQioCKcIqQirCKoIsAivCL0IsQiwCL0IvQivCK4IvQiuCK0IqQinCKsIvQitCKsIvgirCKcIvQizCLEIqwi+CL0IpwilCL4ImQiTCKUIvgilCJMItwizCL0Ivwi3CLoIuAi6CLwIugi9CLwIugi3CL0IvgiCCL0Iggi+CI4Ijgi+CI8IkwiSCL4IaQjACMEIwghpCMEIaQjCCLgIcwh2CHcIwwjECMUIxAjDCGUAxAjGCMUIZgBlAMMIxAhlAGYAwwhjAGYAxgjECGgAZgBoAMQIxgjHCMUIYwBpAGYAxwjICMUIaABmAGkAyQjFCMgIyAjKCMkIywhoAGkAaQBuAMsIygjMCMkIbwDLCG4AzAjNCMkIbgDOCG8AzQjPCMkIzwjQCMkI0QhvAM4IVADRCM4I0AjSCMkIzgjTCFQA0wjOCFQAyQjSCNQI1AjVCMkI0gjQCNQIzwjUCNAI1AjPCM0I1gjNCMwIygjWCMwIxwjGCGgAxwhoANYI1ghoAMsIwgBUAM4IzggQAcIAwgAQAdcI2AjXCBAB2QjaCNsI1AjZCNUI2QjUCNoI2AjbCNoI2AjaCNQIzQjWCNQIyAjWCMoIxwjWCMgIbwDWCMsIbwDRCNYI1AjWCNcI1wjYCNQIwgDXCFQAVADWCNEI1ghUANcIJwAhANwI3QjcCCEA3AjdCCEAIQDuANwIFgHcCO4A7gDeCBYB3wgWAd4I4AjfCN4I4QjgCOII3gjiCOAI4wjhCOII4wjiCOQI4gjlCOQI5gjkCOUIJwDnCOUI5QjnCOYI5wjoCOYI6AjpCOYILQDmCOkI5ggtAL0BLQDqCL0B3Ai9AeoI6ggtAOkI6ggnANwI6gjpCOgIJwDoCOcIJwDqCOgIJwDuACEAJwDlCOIIJwDiCN4IJwDeCO4A6wjsCO0I7AjuCO0I7gjvCO0I8AjrCO0I7wjxCO0I8gjwCO0I8wjyCO0I8Qj0CO0I9QjtCPQI9gjzCO0I7QgVAfYI9wj2CBUB9Aj4CPUI+Qj3CBUB+Aj6CPUIzQD5CBUB+gj7CPUIFQHoAM0A+wj8CPUI/Aj9CPUIyQD+COgAyADJAOgA6AAUAcgA/wj1CP0I/QgACf8IAAkBCf8IAgnIABQBAQkDCf8IBAkCCRQBAwkFCf8IBgkECRQBBQkHCf8IFAEICQYJBwkJCf8IxwAGCQgJCQkKCf8ICwnHAAgJCgkMCf8IDAkNCf8IDgkLCQgJDQkPCf8IEAn/CA8JDwkRCRAJEgkOCQgJEQkTCRAJEwkUCRAJFAkVCRAJFQkWCRAJ+AAQCRYJFgkXCfgAFwkYCfgAHQH4ABkJGQkPAR0BDwEaCR0BGwn4ABgJGgkNAR0BHAEdAQ0B+AAbCRkJDQH0ABwB9AAcCRwBHAkdCRwBHQkeCRwBHwkcAR4JHgnzAB8JHgkgCfMA8wAhCR8JIgkfCSEJ8wAjCSEJIgkhCSMJIAkeCR0JHQkcCSAJGgkPARkJGwkYCRcJGQkbCRoJEwkWCRUJEwkVCRQJFgkTCREJDQkRCQ8JBwkKCQkJ/Aj7CPoI7wj4CPQI9AjxCO8I7wjuCPII7AjyCO4I7AjrCPAI8gjsCPAI7wjzCPYI8gjzCO8IAgkECSQJBAkGCSQJJQkGCccAJAkGCSUJJQnHAAsJDgkmCQsJJQkLCSYJDgknCSYJDgkSCScJKAknCRIJEgkpCSgJJwkoCSYJJQkmCSgJKgkoCSkJKgkrCSgJKQksCSoJLQkqCSwJKgktCS4JLwkwCTEJLwkxCS0JLQkyCS8JMwkvCTIJNAkzCTIJMgk1CTQJNgk0CTUJNwk2CTUJNQk4CTcJOQk3CTgJOQk6CTcJOwk5CTgJIAk8CTsJOwk9CSAJPgkgCT0JIgk+CT0JIgkjCT4J8wA+CSMJ8wAgCT4JPAkgCT8JPwk7CTwJPwk5CTsJOQk/CToJOgk/CUAJQAk3CToJQQk2CTcJNwlACUEJQQk0CTYJMwk0CUEJLwkzCUEJQQlCCS8JIAkcCfQAFwkWCRsJQwn0AA0B9ABDCSAJGgkbCQ0BGwlDCQ0BQAk/CUEJQwlBCT8JMAkvCUIJQglECTAJLQkxCTAJMAkuCS0JLgkwCUQJQQlECUIJQQlDCUQJPwkgCUMJLgkrCSoJKwkuCUQJKwklCSgJRAklCSsJJQlECSQJRAlDCSQJJAlDCRsJFgkNCRsJAwlFCRsJGwlFCSQJyQAkCUUJJAnIAAIJzQBFCfkI9wj5CEUJ6ABFCc0A7wj2CPcI/QgBCQAJRQkBCf0IAwkBCUUJBwkFCQMJCgkHCQwJDQkMCQcJGwkNCQcJGwkHCQMJyQBFCf4IJAnJAMgA6AD+CEUJ9wj4CO8I/AhFCf0I/Aj6CEUJ+gj3CEUJ+gj4CPcIEQkNCRYJRgnPB0cJSAlJCUoJ0QfUB0sJSAnUB9UHTAlLCdQHTAlNCUsJywfKB04JTAlOCcoHTglMCc8H3QfPB0YJTwlHCVAJSglRCUgJ1AdICVEJUQlMCdQHUQlQCUwJzwdQCUcJUAnPB0wJUglTCVQJVQlSCVQJUwlWCVQJVwlVCVQJWAlXCVQJ0wRZCQQCWglbCVwJWwldCVYJ0wQEAl4JWQlcCQQCXgkEAlwJXglfCWAJYQlfCV4JXwlhCWAJYQliCWAJYgljCWQJYwllCWQJZAllCWMJZQlkCWYJZQlmCWQJZwlkCWYJZgloCWcJaAlpCWcJaQlqCWcJaglrCWcJVAlnCWsJawlYCVQJWAlrCVcJUglVCVMJUwlVCVcJVwlWCVMJVglrCVsJVglXCWsJawlqCVsJWwlqCWkJYQlbCWkJaAlhCWkJYglkCWMJYglmCWQJZgliCWEJaAlmCWEJYQleCVsJXAlbCV4JNQhsCTQIbQluCTgIaAhvCXAJaAhxCW8JcglwCW8JbwlzCXIJcglzCXQJbwl1CXMJdgl1CW8JNwhCCHcJeAk3CGwJNwh5CWwJNwh3CXkJdwl6CXkJegl3CW4JbAl5CXoJNAhsCXoJNQg0CHoJegltCTUIbgltCXoJXghuCXcJdwk7CF4IOwh3CTwIewk8CHcJdwlxCXsJdwlvCXEJdglvCXcJfAl9CX4Jfgl/CXwJfQmACX4JfAmBCX0JgAmCCX4JggmDCX4JhAl+CYMJgwmFCYQJhgl8CX8JfwmxAoYJhQmHCYQJiAmGCbECiQmICbEChAmKCYsJigmMCYsJjQmJCbECjAmOCYsJjgmPCYsJjwmQCYsJkAmRCZIJkQmTCZIJlAmSCZMJkwmVCZQJlgmUCZUJlQmTCZQJlQmUCZcJlwmWCZUJmAmXCZQJlAmTCZgJkgmYCZMJkQmSCZMJmQmSCZEJkQmQCZkJjwmZCZAJigmOCYwJmgmKCYQJhAmHCZoJhwmFCZoJmgmFCZsJhQmDCZsJfQmCCYAJfAmcCYEJfQmBCZwJnAl8CYYJnAmGCYgJnQmeCZ8JjQmICYkJmwmcCYgJfQmcCYIJgwmCCZwJnAmbCYMJigmPCY4JmQmgCZIJmAmSCaAJmQmhCaAJlwmYCaAJlwmgCaEJlgmXCaIJoQmiCZcJlgmiCaMJogmkCaMJoQmkCaIJpAmlCaMJpQmmCaMJoQmlCaQJoQmmCaUJpgmhCacJpgmoCaMJqAmmCacJqQmjCagJqAmqCakJqgmrCakJqgmsCasJqQmtCQgFqwmtCakJCAWuAq4JrwmuCa4CCAWvCa4CrwkIBbAJsQmwCbIJsgmdCbMJnQmyCbQJngmdCYoJnQm0CYoJsAkIBbIJtAmyCQgFtQmKCbQJjQmeCYoJjQmbCYgJmwmNCZoJmgmNCYoJjwmKCZkJqwm0CQgFqwkIBa0JtQm0CawJtAmrCawJoQmZCbYJoQm3CacJtwmhCbYJuAmnCbcJtQmnCbgJpwm1CagJqgmoCbUJrAmqCbUJtwm1CbgJmQm3CbYJmQm1CbcJmQmKCbUJuQm6CbsJvAm9Cb4Jugm8CbsJvwnACb0JwQm5CcIJwwnACb8JvQnACb4JvgnECbwJwwnBCcAJuQnFCcIJuQm7CcUJwQnCCcAJuwnGCcUJuwm8CcYJvAnECcYJxQnHCcIJxQnGCccJwAnICb4JxAm+CckJvgnICcoJwgnHCcsJvgnKCckJwAnCCcwJwgnLCc0JxAnOCcYJxAnJCc4JwAnMCcgJwgnNCcwJyAnMCcoJxwnGCc8JxwnPCcsJxgnOCc8JygnQCckJzwnOCdEJyQnQCc4JzAnNCdIJywnTCc0JywnPCdMJzgnQCdEJzwnUCdMJzwnRCdQJ0AnVCdEJygnWCdAJzAnSCcoJ0QnVCdQJ0AnWCdUJygnSCdYJzQnTCdIJuQnBCcMJuQm8CboJuQm9CbwJuQm/Cb0JuQnDCb8J0gnTCdQJ0gnUCdUJ0gnVCdYJ1wnYCdkJ2gnXCdkJ2wncCd0J2gnZCd4J2wndCdoJ3wnbCdoJ4AnfCdoJ4QngCdoJ4QnaCd4J4gnhCd4J4wniCd4J5AnlCeYJ5wnoCekJ5AnmCeoJ5wnpCesJ7AnkCeoJ6gnnCesJ6gnrCe0J6gntCe4J6gnuCe8J7AnqCe8J7AnvCfAJ3gnZCewJ2QnkCewJ2QnYCeQJ2AnlCeQJ2AnXCeUJ1wnmCeUJ1wnaCeYJ2gnqCeYJ2gndCeoJ3QnnCeoJ3QnoCecJ3QnxCegJ3QncCfEJ8QncCegJ3AnpCegJ3AnbCekJ2wnrCekJ2wnyCesJ2wnfCfIJ8gntCesJ3wntCfIJ3wngCe0J4AnuCe0J4AnhCe4J4QniCe4J4gnvCe4J4gnjCe8J4wnwCe8J4wneCfAJ3gnsCfAJ8wn0CfUJ9gn3CfgJ+Qn6CfYJ9Qn7CfkJ+Qn2CfgJ8wn1CfkJ/AnzCfkJ/Qn8CfkJ/Qn5CfgJ/gn9CfgJ/wn+CfgJAAoBCgIKAwoECgUKBgoACgIKAgoDCgUKAgoFCgcKAgoHCggKBgoCCggKBgoICgkKBgoJCgoK+An3CQsK9wkGCgsK9wkACgYK9wn2CQAK9gkMCgAKDAoBCgAK9gn6CQwK+gkBCgwK+gn5CQEK+QkCCgEK+QkNCgIK+Qn7CQ0KDQr7CQIK+wkOCgIKDgoDCgIK+wn1CQ4K9QkDCg4K9Qn0CQMK9AkECgMK9AnzCQQK8wkPCgQKDwoFCgQK8wn8CQ8K/AkFCg8K/AkHCgUK/An9CQcK/QkICgcK/Qn+CQgK/gkJCggK/gn/CQkK/wkKCgkK/wn4CQoK+AkLCgoKCwoGCgoKEAoRChIKEAoSChMKFAoVChYKFwoYChQKGQoaChcKEAoTChkKFwoUChYKGQoXChYKGQoWChAKGwocCh0KHgobCh0KHwogCiEKIgojCiQKJQofCiEKIQomCicKJwoiCiQKJQohCicKJQonCiQKKAolCiQKJAoeCh0KHQooCiQKEgoRChsKEQocChsKEAopChEKEQopChwKKQodChwKKQoQCh0KHQoQCigKEAoqCigKKgolCigKEAoWCioKKgoWCiUKFgorCiUKKwofCiUKFgosCisKKwosCh8KLAogCh8KLAoVCiAKFgoVCiwKFQotCiAKLQohCiAKFQoUCi0KFAohCi0KFAomCiEKFAoYCiYKGAouCiYKGAoXCi4KLgonCiYKLgoXCicKFwoiCicKFwoaCiIKGgojCiIKGgokCiMKGgoZCiQKGQoTCiQKEwoeCiQKEwoSCh4KEgobCh4KLwowCjEKMQoyCi8KMwo0CjUKNQo2CjMKLwoyCjUKMgo2CjUKMQozCjIKMgozCjYKMQowCjMKMAo0CjMKMAovCjQKLwo1CjQKNwo4CjkKOQo6CjcKOwo8Cj0KPQo+CjsKNwo6Cj0KOgo+Cj0KOgo5Cj4KOQo7Cj4KOQo4CjsKOAo8CjsKOAo3CjwKNwo9CjwKPwpACkEKQQpCCj8KQwpECkUKRQpGCkMKPwpCCkUKQgpGCkUKQgpBCkYKQQpDCkYKQQpACkMKQApECkMKQAo/CkQKPwpFCkQKRwpICkkKSQpKCkcKSwpMCk0KTQpOCksKRwpKCk0KSgpOCk0KSgpJCk4KSQpLCk4KSQpICksKSApMCksKSApHCkwKRwpNCkwKTwpQClEKUQpSCk8KUwpUClUKVQpWClMKTwpSClUKUgpWClUKUgpRClYKUQpTClYKUQpQClMKUApUClMKUApPClQKTwpVClQKVwpYClkKWgpZClgKWwpcCl0KXgpdClwKWgpYCl0KXgpaCl0KXApZCloKXApaCl4KVwpZClwKWwpXClwKXQpYClcKXQpXClsKXwpgCmEKYgphCmAKYwpkCmUKZgplCmQKZgpiCmAKZgpgCmUKYQpiCmYKZAphCmYKXwphCmQKYwpfCmQKYApfCmMKZQpgCmMKZwpoCmkKagppCmgKawpsCm0KbgptCmwKagpoCm0KbgpqCm0KaQpqCm4KbAppCm4KZwppCmwKawpnCmwKaApnCmsKbQpoCmsKbwpwCnEKcgpzCm8KbwpxCnIKdAp1CnYKdgp3CngKeAp0CnYKbwpzCnYKcwp3CnYKcgp5CnMKcwp5CncKeQp4CncKcgpxCnkKcQp0CnkKeQp0CngKcQpwCnQKcAp1CnQKcApvCnUKbwp2CnUKegp7CnwKfQp+CnoKegp8Cn0KfwqACoEKgQqCCoMKgwp/CoEKegp+CoEKfgqCCoEKfQqECn4KfgqECoIKhAqDCoIKfQp8CoQKfAp/CoQKhAp/CoMKfAp7Cn8KewqACn8Kewp6CoAKegqBCoAKhQqGCocKiAqJCoUKhQqHCogKigqLCowKjAqNCo4KjgqKCowKhQqJCowKiQqNCowKiAqPCokKiQqPCo0KjwqOCo0KiAqHCo8KhwqKCo8KjwqKCo4KhwqGCooKhgqLCooKhgqFCosKhQqMCosKkAqRCpIKkwqUCpAKkAqSCpMKlQqWCpcKlwqYCpkKmQqVCpcKkAqUCpcKlAqYCpcKkwqaCpQKlAqaCpgKmgqZCpgKkwqSCpoKkgqVCpoKmgqVCpkKkgqRCpUKkQqWCpUKkQqQCpYKkAqXCpYKmwqcCp0KngqfCpsKmwqdCp4KoAqhCqIKogqjCqQKpAqgCqIKmwqfCqIKnwqjCqIKngqlCp8KnwqlCqMKpQqkCqMKngqdCqUKnQqgCqUKpQqgCqQKnQqcCqAKnAqhCqAKnAqbCqEKmwqiCqEKpgqnCqgKqQqqCqYKpgqoCqkKqwqsCq0KrQquCq8KrwqrCq0KpgqqCq0KqgquCq0KqQqwCqoKqgqwCq4KsAqvCq4KqQqoCrAKqAqrCrAKsAqrCq8KqAqnCqsKpwqsCqsKpwqmCqwKpgqtCqwKsQqyCrMKtAq1CrEKsQqzCrQKtgq3CrgKuAq5CroKugq2CrgKsQq1CrgKtQq5CrgKtAq7CrUKtQq7CrkKuwq6CrkKtAqzCrsKswq2CrsKuwq2CroKswqyCrYKsgq3CrYKsgqxCrcKsQq4CrcKvAq9Cr4Kvgq/CrwKwArBCsIKwgrDCsAKvAq/CsIKvwrDCsIKvwq+CsMKvgrACsMKvgq9CsAKvQrBCsAKvQq8CsEKvArCCsEKxArFCsYKxwrECsYKyArJCsoKyArKCssKyArLCswKxgrFCs0KzQrFCs4KxQrJCs4KzgrJCsgKxArPCsUKxQrPCskKzwrKCskKzwrQCsoKxArRCs8K0ArLCsoKxArHCtEKzwrRCtAK0QrSCtAK0ArSCssK0QrTCtIK0QrHCtMK0grMCssK0wrMCtIKxwrUCtMK0wrUCswKxwrVCtQKxwrGCtUK1ArWCswK1ArVCtYK1grICswKxgrNCtUK1QrNCtYKzQrOCtYK1grOCsgK1wrYCtkK1wrZCtoK2QrYCtsK2grcCt0K2grbCtwK2grZCtsK2wrYCt4K2ArfCt4K2ArgCuEK3QriCuAK3QrcCuIK2wreCtwK3grfCtwK3wrhCuMK3wrYCuEK3wrjCtwK4wrhCuQK4wrkCtwK4ArlCuEK3ArhCuYK3ArkCuEK4AriCuUK4grcCuYK4QrnCuYK5wrhCugK4QrpCugK5wroCuYK6ArpCuoK5groCuoK6grpCusK4QrlCukK4grmCuUK6grrCuYK6wrpCuwK6wrsCuYK7ArpCu0K5gruCuUK5grsCu8K7ArtCu8K7QrpCvAK5QrxCukK7QrwCu8K8ArpCvIK5QruCvEK8AryCu8K8grpCvMK6Qr0CvMK5grvCu4K7wryCvMK8wr0CvUK8wr1Cu8K9Qr0CvYK7wr3Cu4K9Qr2Cu8K9gr0CvgK6QrxCvQK7wr4CvcK7wr2CvgK+Ar0CvkK+Ar5CvcK+Qr0CvoK9ArxCvsK9wr8Cu4K+Qr6CvcK+gr0Cv0K9wr9CvwK9wr6Cv0K/Qr0Cv4K/Qr+CvwK/gr0Cv8K7goAC/EK7gr8CgAL/gr/CvwK/wr0CgEL9AoCCwEL9Ar7CgIL8QoAC/sK/woBC/wKAQsCC/wK4ArYCtcK4AraCt0K4ArXCtoK+woAC/wK+wr8CgILAwsECwULBgsHCwMLCAsJCwYLAwsFCwgLCAsGCwMLCgsLCwwLDAsNCw4LDgsPCxALEAsKCwwLDAsOCxALAwsHCwwLBwsNCwwLBwsGCw0LBgsOCw0LBgsJCw4LCQsPCw4LCQsICw8LCAsQCw8LCAsFCxALBQsKCxALBQsECwoLBAsLCwoLBAsDCwsLAwsMCwsLEQsSCxMLFAsVCxELFgsXCxQLEQsTCxYLFgsUCxELGAsZCxoLGgsbCxwLHAsdCx4LHgsYCxoLGgscCx4LEQsVCxoLFQsbCxoLFQsUCxsLFAscCxsLFAsXCxwLFwsdCxwLFwsWCx0LFgseCx0LFgsTCx4LEwsYCx4LEwsSCxgLEgsZCxgLEgsRCxkLEQsaCxkLHwsgCyELIQsiCx8LIwskCyULJQsmCyMLHwsiCyULIgsmCyULIgshCyYLIQsjCyYLIQsgCyMLIAskCyMLIAsfCyQLHwslCyQLJwsoCykLKQsqCycLKwssCy0LLQsuCysLJwsqCy0LKgsuCy0LKgspCy4LKQsrCy4LKQsoCysLKAssCysLKAsnCywLJwstCywLLwswCzELMAsyCzELMQsyCzMLMgs0CzMLMws0CzULNAs2CzULNQs2CzcLNgs4CzcLNws4CzkLOAs6CzkLOQs6CzsLOgs8CzsLOws8Cz0LPAs+Cz0LPQs+Cz8LPgtACz8LPwtAC0ELQAtCC0ELQQtCC0MLQgtEC0MLQwtEC0ULRAtGC0ULRQtGC0cLRgtIC0cLRwtIC0kLSAtKC0kLSQtKC0sLSgtMC0sLSwtMC00LTAtOC00LTQtOC08LTgtQC08LTwtQC1ELUAtSC1ELUQtSC1MLUgtUC1MLVQtWC1cLVgtYC1kLWAtaC1sLWgtcC10LXAteC18LXgtgC2ELYAtiC2MLYgtkC2ULZAtmC2cLZgtoC2kLaAtqC2sLagtsC20LbAtuC28LbgtwC3ELcAtyC3MLcgt0C3ULdAt2C3cLdgt4C3kLegt7C3wLfQt6C34Lfwt9C4ALgQt/C4ILgwuBC4QLhQuDC4YLhwuFC4gLiQuHC4oLiwuJC4wLjQuLC44LjwuNC5ALkQuPC5ILkwuRC5QLlQuTC5YLlwuVC5gLmQuXC5oLmwuZC5wLnQubC54LnwugC6ELoAuiC6ELoQuiC6MLogukC6MLowukC6ULpAumC6ULpQumC6cLpguoC6cLpwuoC6kLqAuqC6kLqQuqC6sLqgusC6sLqwusC60LrAuuC60LrQuuC68LrguwC68LrwuwC7ELsAuyC7ELsQuyC7MLsgu0C7MLswu0C7ULtAu2C7ULtQu2C7cLtgu4C7cLtwu4C7kLuAu6C7kLuQu6C7sLugu8C7sLuwu8C70LvAu+C70LvQu+C78LvgvAC78LvwvAC8ELwAvCC8ELwQvCC8MLwgvEC8MLxQvGC8cLxgvIC8kLyAvKC8sLygvMC80LzAvOC88LzgvQC9EL0AvSC9ML0gvUC9UL1AvWC9cL1gvYC9kL2AvaC9sL2gvcC90L3AveC98L3gvgC+EL4AviC+ML4gvkC+UL5AvmC+cL5gvoC+kL6gvrC+wL7QvqC+4L7wvtC/AL8QvvC/IL8wvxC/QL9QvzC/YL9wv1C/gL+Qv3C/oL+wv5C/wL/Qv7C/4L/wv9CwAMAQz/CwIMAwwBDAQMBQwDDAYMBwwFDAgMCQwHDAoMCwwJDAwMDQwLDA4MDwwQDBEMEAwSDBEMEQwSDBMMEgwUDBMMEwwUDBUMFAwWDBUMFQwWDBcMFgwYDBcMFwwYDBkMGAwaDBkMGQwaDBsMGgwcDBsMGwwcDB0MHAweDB0MHQweDB8MHgwgDB8MHwwgDCEMIAwiDCEMIQwiDCMMIgwkDCMMIwwkDCUMJAwmDCUMJQwmDCcMJgwoDCcMJwwoDCkMKAwqDCkMKQwqDCsMKgwsDCsMKwwsDC0MLAwuDC0MLQwuDC8MLgwwDC8MLwwwDDEMMAwyDDEMMQwyDDMMMgw0DDMMNQw2DDcMNgw4DDkMOAw6DDsMOgw8DD0MPAw+DD8MPgxADEEMQAxCDEMMQgxEDEUMRAxGDEcMRgxIDEkMSAxKDEsMSgxMDE0MTAxODE8MTgxQDFEMUAxSDFMMUgxUDFUMVAxWDFcMVgxYDFkMWgxbDFwMXQxaDF4MXwxdDGAMYQxfDGIMYwxhDGQMZQxjDGYMZwxlDGgMaQxnDGoMawxpDGwMbQxrDG4MbwxtDHAMcQxvDHIMcwxxDHQMdQxzDHYMdwx1DHgMeQx3DHoMewx5DHwMfQx7DH4MfwyADIEMgAyCDIEMgQyCDIMMggyEDIMMgwyEDIUMhAyGDIUMhQyGDIcMhgyIDIcMhwyIDIkMiAyKDIkMiQyKDIsMigyMDIsMiwyMDI0MjAyODI0MjQyODI8MjgyQDI8MjwyQDJEMkAySDJEMkQySDJMMkgyUDJMMkwyUDJUMlAyWDJUMlQyWDJcMlgyYDJcMlwyYDJkMmAyaDJkMmQyaDJsMmgycDJsMmwycDJ0MnAyeDJ0MnQyeDJ8MngygDJ8MnwygDKEMoAyiDKEMoQyiDKMMogykDKMMpQymDKcMpgyoDKkMqAyqDKsMqgysDK0MrAyuDK8MrgywDLEMsAyyDLMMsgy0DLUMtAy2DLcMtgy4DLkMuAy6DLsMugy8DL0MvAy+DL8MvgzADMEMwAzCDMMMwgzEDMUMxAzGDMcMxgzIDMkMygzLDMwMzQzKDM4MzwzNDNAM0QzPDNIM0wzRDNQM1QzTDNYM1wzVDNgM2QzXDNoM2wzZDNwM3QzbDN4M3wzdDOAM4QzfDOIM4wzhDOQM5QzjDOYM5wzlDOgM6QznDOoM6wzpDOwM7QzrDO4M"};var tr;function If(){if(tr)return tr;let n=i=>Uint8Array.from(atob(i),s=>s.charCodeAt(0)).buffer,t=new Int16Array(n(Ju.p)),e=new Float32Array(t.length);for(let i=0;i<e.length;i++)e[i]=t[i]/32767*Ju.e;for(let i=0;i<e.length;i+=3)e[i+1]-=.46,e[i+2]+=-.086;return tr=new be,tr.setAttribute("position",new pe(e,3)),tr.setIndex(new pe(new Uint16Array(n(Ju.i)),1)),tr.computeVertexNormals(),tr.computeBoundingSphere(),tr}function Ku(n){let t=If(),e=new rn,i=new xe({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{c:{value:new Bt(.35,.85,1.2)},a:{value:1}},vertexShader:"varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=pow(1.-abs(dot(n,normalize(p.xyz))),1.6);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float f;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c*(.40+1.7*f),(.25+.60*f)*a);}"}),s=new ee(t,new vi({colorWrite:!1})),r=new ee(t,i);return s.renderOrder=43,s.material.transparent=!0,r.renderOrder=44,e.add(s,r),n&&e.add(n.root),{root:e,color(a,o){i.uniforms.c.value.set(a).multiplyScalar(1.25),n?.uniforms.c.value.set(a).multiplyScalar(1.15),n?.dorsal(o)},pinta(a,o){i.uniforms.a.value=a,n&&(n.uniforms.a.value=a,n.root.visible=o,s.visible=r.visible=!o)}}}var Rf=(n,t,e)=>n<t?t:n>e?e:n,kw=(n,t)=>1-Math.exp(-n*t),Ki=(n,t,e)=>n+(t-n)*e,er=7,Qw={vertexShader:"attribute vec4 d;varying vec4 q;varying vec2 u;varying float nz;void main(){q=d;u=uv;vec4 p=modelViewMatrix*vec4(position,1.);nz=abs(dot(normalize(normalMatrix*normalize(normal)),normalize(p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 q;varying vec2 u;varying float nz;uniform float t;
  float l(float x,float w){return 1.-smoothstep(0.,1.,abs(x)/(w*fwidth(x)+1e-5));}
  void main(){float x=abs(u.x),s=u.y;if(q.y>.5&&fract(s/6.)>.35&&x<.97)discard; // el hueco del salto se ve a trozos
    vec3 c=mix(vec3(.012,.045,.10),vec3(.030,.13,.27),q.x);float le=1.-smoothstep(.06,.26,fwidth(s/12.)),rej=max(l(fract(s/12.+.5)-.5,1.1),l(fract(u.x*2.+.5)-.5,1.))*.5*le;vec3 li=vec3(.10,.55,.95);
    if(q.z>.5){c=vec3(.30,.19,.02);li=vec3(1.5,.95,.12);} if(q.z>1.5){float p=.6+.4*sin(t*7.);c=vec3(.42,.03,.03)*p;li=vec3(1.9,.18,.12)*p;}
    c+=li*rej*.5+li*smoothstep(.90,.985,x)*1.5;
    float f=fract((s-t*26.)/24.+x*.42),k=step(x,.42)*smoothstep(.0,.03,f)*(1.-smoothstep(.13,.16,f));c+=(q.w>.5?vec3(2.2,1.,.08):li*.75)*k*(q.w>.5?1.:.5);
    gl_FragColor=vec4(c*(.55+.6*nz),1.);}`},Vw={vertexShader:"attribute vec2 d;varying vec2 q;varying float s;void main(){q=d;s=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;varying float s;void main(){vec3 c=q.y>1.5?vec3(1.1,.12,.1):q.y>.5?vec3(1.,.66,.1):vec3(.08,.42,.8);float r=.35+.65*step(.82,fract(s/6.));gl_FragColor=vec4(c*r*(.05+.30*q.x*q.x),1.);}"},Jw={vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform vec2 ce;float g(vec2 p,float e,float a){vec2 q=abs(fract(p/e-.5)-.5)/(fwidth(p/e)*a);return 1.-min(min(q.x,q.y),1.);}
  void main(){float d=length(w.xz-ce);float f=exp(-d*d/900000.);vec3 c=vec3(.004,.010,.022)+vec3(.03,.14,.26)*(g(w.xz,20.,1.)*.22+g(w.xz,100.,1.3)*.6)*f;gl_FragColor=vec4(c,1.);}`},Xu=class{constructor(){let t=this.es=new ni;t.background=new Bt(.004,.01,.022),this.cam=new pn(44,1,2,6e3),this.az=.7,this.el=.86,this.zoom=1,this.c=new k,this.m=new k,this.dist=500,this.snap=!0,this.radio=200,this.sel=new k,this.t={value:0},this.reloj=0,this.sue=new xe({...Jw,uniforms:{ce:{value:new qt}},toneMapped:!1});let e=new ee(new Dn(9e3,9e3).rotateX(-Math.PI/2),this.sue);e.frustumCulled=!1,e.renderOrder=-2,t.add(e),this.mP=new xe({...Qw,uniforms:{t:this.t},side:_e,toneMapped:!1}),this.mF=new xe({...Vw,side:_e,transparent:!0,depthWrite:!1,blending:Jn,toneMapped:!1}),this.mA=new vi({vertexColors:!0,toneMapped:!1}),this.g=new rn,t.add(this.g),this.car=Ku(),this.car.color("#8cff2e"),this.car.root.visible=!1,this.car.root.scale.setScalar(2.6),t.add(this.car.root),this.vuelta=null}pon(t,e,i,s=[]){this.suelta();let{pts:r,N:a}=t,o=10.5,l=[],c=[],u=[],d=[],h=[],f=[],g=[],v=[],p=[],m=1e9,x=-1e9,_=1e9,b=-1e9,S=0,M=[0,0,0,0];for(let R=0;R<a;R++){let D=r[R],P=e[R],U=s.includes(P)?2:P===i?1:0;m=Math.min(m,D.p[0]),x=Math.max(x,D.p[0]),_=Math.min(_,D.p[2]),b=Math.max(b,D.p[2]),S=Math.max(S,D.p[1]),P===i&&(M[0]+=D.p[0],M[1]+=D.p[1],M[2]+=D.p[2],M[3]++);for(let z=0;z<er;z++){let L=z/(er-1)*2-1,J=o*L,nt=D.cv*J*J/2,rt=D.cv*J;if(l.push(D.p[0]+D.r[0]*J+D.up[0]*nt,D.p[1]+D.r[1]*J+D.up[1]*nt,D.p[2]+D.r[2]*J+D.up[2]*nt),c.push(D.up[0]-D.r[0]*rt,D.up[1]-D.r[1]*rt,D.up[2]-D.r[2]*rt),u.push(L,D.s),d.push(P%2,D.gap,U,D.boost),z===0||z===er-1){let Mt=l.length;f.push(l[Mt-3],l[Mt-2],l[Mt-1],l[Mt-3],0,l[Mt-1]),g.push(0,D.s,0,D.s),v.push(1,U,0,U)}}if(R<a-1){let z=R*4;for(let L=0;L<er-1;L++){let J=R*er+L;h.push(J,J+1,J+er,J+1,J+er+1,J+er)}if(!D.loop&&!D.gap&&!r[R+1].loop)for(let L of[0,2])p.push(z+L,z+L+1,z+4+L,z+L+1,z+5+L,z+4+L)}}let A=(R,D)=>new Ve(R,D),y=new be;y.setAttribute("position",A(l,3)),y.setAttribute("normal",A(c,3)),y.setAttribute("uv",A(u,2)),y.setAttribute("d",A(d,4)),y.setIndex(h);let I=new be;I.setAttribute("position",A(f,3)),I.setAttribute("uv",A(g,2)),I.setAttribute("d",A(v,2)),I.setIndex(p);let B=new ee(y,this.mP),F=new ee(I,this.mF);B.frustumCulled=F.frustumCulled=!1,F.renderOrder=2,this.g.add(B,F);let O=new We;for(let[R,D,P]of[[t.s0+3,2883434,"SALIDA"],[t.meta,16726862,"META"]]){let U=Vo(wi(t,R));for(let J of[-1,1])O.mete(mn(2,18,2),U.clone().multiply(Se(J*(o+2),9,0)),D);O.mete(mn(o*2+8,2,2),U.clone().multiply(Se(0,24,0)),D),this.tex||={};let z=this.tex[P]||=Tf(P,P==="META"?["#5a0d18","#a01424"]:["#0b4a22","#128a3a"],!0),L=new ee(new Dn(36,5.6),this.tex[P+"m"]||=new vi({map:z,side:_e,toneMapped:!1}));L.applyMatrix4(U.clone().multiply(Se(0,20.5,0))),this.g.add(L)}let E=new ee(O.geo(),this.mA);E.frustumCulled=!1,this.g.add(E),this.tr=t,this.de=e,this.radio=Math.max(110,Math.hypot(x-m,b-_)/2+30),this.c.set((m+x)/2,Math.min(30,S/2),(_+b)/2),M[3]&&this.sel.set(M[0]/M[3],M[1]/M[3],M[2]/M[3]),this.sue.uniforms.ce.value.set(this.c.x,this.c.z)}suelta(){for(let t of[...this.g.children])this.g.remove(t),t.geometry.dispose()}corre(t){this.vuelta=t&&t.length>9?t:null,this.reloj=0,this.car.root.visible=!!this.vuelta}gira(t,e){this.az-=t*.006,this.el=Rf(this.el+e*.005,.25,1.5)}acerca(t){this.zoom=Rf(this.zoom*t,.22,1.7)}toca(t,e){if(!this.tr)return-1;let i=new k,s=innerWidth,r=innerHeight,a=Math.max(34,Math.min(s,r)*.06),o=a*a,l=-1;for(let c=0;c<this.tr.N;c+=4){if(i.set(...this.tr.pts[c].p).project(this.cam),i.z>1)continue;let u=(i.x*.5+.5)*s-t,d=(.5-i.y*.5)*r-e,h=u*u+d*d;h<o&&(o=h,l=this.de[c])}return l}paso(t,e){this.t.value+=t;let i=innerWidth,s=innerHeight,r=this.cam,a=s>i;r.aspect=i/s;let o=a?1:1-e*.8,l=Math.tan(r.fov*Math.PI/360)*Math.min(1,r.aspect*o)*(a?.55:1),c=Rf((1-this.zoom)*1.3,.08,1),u=this.radio/l*.98*this.zoom,d=this.snap?1:kw(t,4.5);this.m.x=Ki(this.m.x,Ki(this.c.x,this.sel.x,c),d),this.m.y=Ki(this.m.y,Ki(this.c.y,this.sel.y,c),d),this.m.z=Ki(this.m.z,Ki(this.c.z,this.sel.z,c),d),this.dist=Ki(this.dist,u,d),this.snap=!1;let h=this.el;r.position.set(this.m.x+Math.cos(this.az)*Math.cos(h)*this.dist,Math.max(8,this.m.y+Math.sin(h)*this.dist),this.m.z+Math.sin(this.az)*Math.cos(h)*this.dist),r.lookAt(this.m),r.setViewOffset(i,s,a?0:-i*e/2,a?s*.25:0,i,s),r.updateProjectionMatrix();let f=this.vuelta;if(f){this.reloj=(this.reloj+t*30)%(f.length+40);let g=Math.min(f.length-2,Math.floor(this.reloj)),v=Math.min(1,this.reloj-g),p=f[g],m=f[g+1],x=this.car.root;x.position.set(Ki(p[0],m[0],v),Ki(p[1],m[1],v),Ki(p[2],m[2],v)),x.quaternion.set(p[3],p[4],p[5],p[6]),x.translateY(1)}}};var qu=Object.keys(Ks),Rg=(n,t,e)=>n<t?t:n>e?e:n,Df=n=>JSON.parse(JSON.stringify(n)),Yu=class{constructor(t){this.avisa=t,this.plano=null,this.m=null,this.sel=0,this.hist=[],this.n=0}abre(t){this.plano||=new Xu,this.m={semilla:1+Math.floor(Math.random()*1e6),nombre:"",tema:"valle",...Df(t)},this.m.nombre||=zo(this.m.tema),this.sel=Math.max(0,this.m.piezas.length-1),this.hist=[],this.guardado=!!t.id,this.plano.snap=!0,this.plano.zoom=1,this.humano=t.humano||null,this.rehace(!0)}get p(){return this.m.piezas[this.sel]}rehace(t){let e=++this.n,i=this.c=dg(this.m.piezas),s=this.tr=Os(i.layout,i.y0),r=this.de=new Int16Array(s.N);i.plan.forEach(([,a,o],l)=>{let c=a+o<s.bordes.length?s.bordes[a+o]:s.N;for(let u=s.bordes[a];u<c;u++)r[u]=l}),this.mal=pg(s.pts,i.plan,s.bordes),t||(this.humano=null,this.guardado=!1),this.casa=null,this.pinta(),this.plano.corre(null),qs({...this.m,humano:this.humano}),clearTimeout(this.reloj),!this.mal&&this.m.piezas.length&&(this.reloj=setTimeout(async()=>{let a=await Ua(i.layout,i.y0);e===this.n&&(this.casa=a,!a.caidas&&a.t<99&&this.plano.corre(a.ghost),this.avisa())},260))}pinta(){let t=this.mal;this.plano.pon(this.tr,this.de,this.m.piezas.length?this.sel+1:-1,t?[t.a,t.b].filter(e=>e!==void 0):[])}apunta(){this.hist.push([Df(this.m.piezas),this.sel]),this.hist.length>80&&this.hist.shift()}deshace(){let t=this.hist.pop();return t?([this.m.piezas,this.sel]=t,this.rehace(),!0):!1}elige(t){let e=this.m.piezas.length;e&&(this.sel=(this.sel+t+e)%e,this.pinta())}ve(t){return t<1||t>this.m.piezas.length||t-1===this.sel?!1:(this.sel=t-1,this.pinta(),!0)}anade(){let t=this.m.piezas;if(t.length>=Js.piezas)return!1;this.apunta();let e=this.p,i=e&&/curva|horquilla|bol|media|rapida|chicane|eses|espiral/.test(e.k)?"recta":"curva",s=Oo(i);return this.sel=t.length?this.sel+1:0,t.splice(this.sel,0,s),this.rehace(),!0}quita(){let t=this.m.piezas;return t.length?(this.apunta(),t.splice(this.sel,1),this.sel=Rg(this.sel,0,Math.max(0,t.length-1)),this.rehace(),!0):!1}mueve(t){let e=this.m.piezas,i=this.sel,s=i+t;return s<0||s>=e.length?!1:(this.apunta(),[e[i],e[s]]=[e[s],e[i]],this.sel=s,this.rehace(),!0)}tipo(t){let e=this.p;if(!e)return;this.apunta();let i=qu.indexOf(e.k),s=qu[(Math.max(0,i)+(i<0?0:t)+qu.length)%qu.length];this.m.piezas[this.sel]=Oo(s,e),this.rehace()}ajusta(t,e){let i=mf(this.p)[t].op,s=i.findIndex(a=>a[0]===this.p[t]),r=i.length===2?1-s:Rg(s+e,0,i.length-1);s!==r&&(this.apunta(),this.p[t]=i[r][0],this.rehace())}filas(){let t=this.m.piezas,e=this.p;return e?[["ez","Pieza",`${this.sel+1} de ${t.length}`],["et","Tipo",Ws[e.k]],...Object.entries(mf(e)).map(([i,s])=>["ea:"+i,s.rot,s.op.find(r=>r[0]===e[i])?.[1]??""])]:[]}nombra(t){let e=this.m.piezas.length;return t===0?"la salida":t===e+1?"la recta de meta":`la pieza ${t} (${Ws[this.m.piezas[t-1].k]})`}estado(){let t=this.mal,e=this.casa,i=s=>s[0].toUpperCase()+s.slice(1);if(!this.m.piezas.length)return["","A\xF1ade la primera pieza. La salida y la meta ya est\xE1n puestas."];if(t)return["ma",t.que==="cruce"?`${i(this.nombra(t.a))} choca con ${this.nombra(t.b)}. Cambia el giro o pasa por encima con una cuesta o una espiral.`:t.que==="lejos"?`${i(this.nombra(t.a))} se va demasiado lejos. Gira hacia dentro.`:t.que==="alto"?`${i(this.nombra(t.a))} queda demasiado alta. Baja con una cuesta.`:"El mapa es demasiado largo. Quita alguna pieza."];if(this.humano)return["bi",`\u2713 Listo: lo has acabado en ${this.humano.t.toFixed(3)} s`];if(!e)return["","El piloto lo est\xE1 probando\u2026"];if(!this.vale()){let s=-1;if(e.cae!=null){let r=this.tr.pts.findIndex(a=>a.s>=e.cae);s=this.de[Math.max(0,r)]}return["ma",`El piloto no lo acaba limpio${s>=0?": se cae en "+this.nombra(s):""}. Dale m\xE1s carrerilla o un turbo antes, o ac\xE1balo t\xFA al probarlo.`]}return["bi",`\u2713 Se puede correr. Vuelta de unos ${Math.round(e.t)} s`]}vale(){return!this.mal&&this.m.piezas.length>0&&(!!this.humano||!!this.casa&&!this.casa.caidas&&this.casa.t<99)}mapa(){let{layout:t,plan:e,y0:i}=this.c,s=this.casa&&!this.casa.caidas&&this.casa.t<99?this.casa:this.humano?{t:this.humano.t,cp:this.humano.cp,f:.5,k:.9,humano:1}:{t:99,cp:null,f:0,k:.8};return{...this.m,piezas:Df(this.m.piezas),layout:t,plan:e,y0:i,casa:{t:s.t,cp:s.cp,f:s.f,k:s.k,...s.humano?{humano:1}:{}}}}acabado(t,e){(!this.humano||t<this.humano.t)&&(this.humano={t,cp:e}),qs({...this.m,humano:this.humano})}guarda(){if(!this.vale())return null;let t=Pr(this.mapa(),"mano");return t&&(this.m.id=t,this.guardado=!0,qs(null)),t}};var Or=[{nombre:"Ca\xF1\xF3n Rojo",tema:"desierto",semilla:3,clasico:1},{nombre:"Muelle de Sal",tema:"costa",semilla:1034,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",30,null],["R",40,1.3],["G",28,-1.4],["L",112,-4.1],["S",68,null],["C",122,-95,{peralte:10}],["S",32,null],["S",34,null],["C",76,-200,{peralte:36,dy:-13}],["S",38,null],["C",78,42,{peralte:6}],["C",78,-84,{peralte:8}],["C",78,42,{peralte:6}],["S",30,null],["C",124,45,{peralte:15}],["S",26,null],["S",48,null],["C",76,95,{peralte:11}],["S",26,null],["S",66,{dy:4.4}],["S",80,{dy:-4.4}],["S",50,null],["S",34,{turbo:1}],["S",22,null],["O",26,-27],["S",94,null],["S",60],["S",210,{meta:1}]],y0:25.2,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["rapida",9,2],["bol",11,3],["eses",14,4],["rapida",18,2],["media",20,3],["cresta",23,3],["looping",26,4],["meta",30,2]],t:27.43},{nombre:"Autopista de la Luna",tema:"noche",semilla:1251,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,null],["C",72,-250,{peralte:33,dy:-12}],["S",44,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",58,{dy:3.6}],["S",72,{dy:-3.6}],["S",38,null],["C",78,32,{peralte:6}],["C",78,-64,{peralte:8}],["C",78,32,{peralte:6}],["S",36,null],["S",42,null],["C",68,120,{peralte:12}],["S",30,null],["C",102,70,{peralte:16}],["S",18,null],["S",60,null],["C",50,-155,{peralte:11}],["S",26,null],["S",60],["S",210,{meta:1}]],y0:19.1,plan:[["salida",0,1],["turbo",1,2],["bol",3,3],["baches",6,2],["cresta",8,3],["eses",11,4],["media",15,3],["rapida",18,2],["horquilla",20,3],["meta",23,2]],t:25.31},{nombre:"Ladera del Oso",tema:"valle",semilla:1141,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["C",118,45,{peralte:15}],["S",18,null],["S",34,{turbo:1}],["S",20,null],["O",28,-27],["S",100,null],["S",60,null],["C",50,145,{peralte:5}],["S",34,null],["S",58,{dy:4}],["S",72,{dy:-4}],["S",48,null],["S",38,null],["C",86,180,{peralte:36,dy:11}],["S",26,null],["C",80,40,{peralte:6}],["C",80,-40,{peralte:9}],["S",22,null],["S",48,null],["C",68,65,{peralte:5}],["S",22,null],["S",36,{turbo:1}],["S",46,null],["S",60],["S",210,{meta:1}]],y0:17.8,plan:[["salida",0,1],["turbo",1,2],["rapida",3,2],["looping",5,4],["horquilla",9,3],["cresta",12,3],["bol",15,3],["chicane",18,3],["media",21,3],["turbo",24,2],["meta",26,2]],t:24.5},{nombre:"Paso del Trueno",tema:"desierto",semilla:1220,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",110,{dy:5.1}],["S",80,{baches:4,alto:.9}],["S",34,null],["S",76,null],["C",48,-125,{peralte:7}],["S",34,null],["S",36,{turbo:1}],["S",30,null],["R",40,1.1],["G",26,-1.2],["L",110,-5.2],["S",60,null],["S",38,null],["C",68,-60,{peralte:5}],["S",32,null],["S",34,{turbo:1}],["S",20,null],["O",25,-27],["S",108,null],["S",38,null],["C",84,-190,{peralte:32,dy:10}],["S",36,null],["S",60,null],["C",70,120,{peralte:12}],["S",38,null],["S",60],["S",210,{meta:1}]],y0:14.4,plan:[["salida",0,1],["recta",1,2],["cuesta",3,1],["baches",4,2],["horquilla",6,3],["salto",9,6],["media",15,3],["looping",18,4],["bol",22,3],["media",25,3],["meta",28,2]],t:26.19},{nombre:"Faro del Pirata",tema:"costa",semilla:1066,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",46,null],["C",86,-210,{peralte:29,dy:-9}],["S",42,null],["S",34,{turbo:1}],["S",24,null],["O",25,-27],["S",90,null],["C",92,40,{peralte:5}],["C",92,-40,{peralte:9}],["S",30,null],["S",58,null],["C",50,170,{peralte:8}],["S",44,null],["S",36,{turbo:1}],["S",34,null],["R",40,1.3],["G",26,-1.6],["L",110,-4.6],["S",56,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",54,null],["C",70,-120,{peralte:13}],["S",22,null],["S",60],["S",210,{meta:1}]],y0:21.6,plan:[["salida",0,1],["recta",1,2],["bol",3,3],["looping",6,4],["chicane",10,3],["horquilla",13,3],["salto",16,6],["baches",22,2],["media",24,3],["meta",27,2]],t:26.14},{nombre:"Terraza del Eclipse",tema:"noche",semilla:1111,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",34,{turbo:1}],["S",18,null],["O",25,-27],["S",106,null],["S",62,null],["C",50,-130,{peralte:10}],["S",26,null],["S",36,{turbo:1}],["S",32,null],["R",40,1.2],["G",30,-1.2],["L",102,-4.2],["S",58,null],["S",32,null],["C",74,-170,{peralte:37,dy:12}],["S",26,null],["S",140,{dy:7.2}],["S",80,{baches:4,alto:.6}],["S",38,null],["C",100,-50,{peralte:12}],["S",36,null],["S",56,null],["C",80,-130,{peralte:9}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:16.1,plan:[["salida",0,1],["recta",1,2],["looping",3,4],["horquilla",7,3],["salto",10,6],["bol",16,3],["cuesta",19,1],["baches",20,2],["rapida",22,2],["media",24,3],["meta",27,2]],t:25.28},{nombre:"Molino del Rel\xE1mpago",tema:"valle",semilla:1269,layout:[["S",60,{salida:1}],["S",60],["C",64,-40,{peralte:6}],["C",64,80,{peralte:8}],["C",64,-40,{peralte:6}],["S",40,null],["S",48,null],["C",70,-190,{peralte:38,dy:-11}],["S",28,null],["S",66,{dy:4.3}],["S",80,{dy:-4.3}],["S",50,null],["S",60,null],["C",44,-135,{peralte:8}],["S",34,null],["S",60,{baches:3,alto:.9}],["S",26,null],["S",34,{turbo:1}],["S",16,null],["O",28,-27],["S",108,null],["S",78,null],["C",52,160,{peralte:6}],["S",32,null],["S",130,{dy:5.5}],["S",60],["S",210,{meta:1}]],y0:19.9,plan:[["salida",0,1],["turbo",1,1],["eses",2,4],["bol",6,3],["cresta",9,3],["horquilla",12,3],["baches",15,2],["looping",17,4],["horquilla",21,3],["cuesta",24,1],["meta",25,2]],t:29.76},{nombre:"Ca\xF1ada del Coyote",tema:"desierto",semilla:1272,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",28,null],["R",40,1.1],["G",24,-1.5],["L",112,-4.1],["S",56,null],["S",44,null],["C",70,65,{peralte:10}],["S",26,null],["S",80,null],["C",48,145,{peralte:7}],["S",38,null],["C",74,-30,{peralte:6}],["C",74,60,{peralte:8}],["C",74,-30,{peralte:6}],["S",26,null],["S",44,null],["C",74,-100,{peralte:12}],["S",38,null],["S",36,{turbo:1}],["S",38,null],["S",36,null],["C",78,250,{peralte:29,dy:12}],["S",34,null],["C",92,-55,{peralte:7}],["C",92,55,{peralte:7}],["S",28,null],["S",60],["S",210,{meta:1}]],y0:23.3,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["media",9,3],["horquilla",12,3],["eses",15,4],["media",19,3],["turbo",22,2],["bol",24,3],["chicane",27,3],["meta",30,2]],t:27.84},{nombre:"Bah\xEDa del Pulpo",tema:"costa",semilla:1222,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",40,null],["S",74,null],["C",46,-170,{peralte:6}],["S",38,null],["S",34,{turbo:1}],["S",16,null],["O",24,-27],["S",100,null],["C",80,35,{peralte:9}],["C",80,-35,{peralte:6}],["S",22,null],["S",56,{dy:3.4}],["S",70,{dy:-3.4}],["S",32,null],["S",100,{baches:5,alto:.6}],["S",28,null],["S",54,null],["C",72,-120,{peralte:6}],["S",30,null],["C",64,38,{peralte:6}],["C",64,-76,{peralte:8}],["C",64,38,{peralte:6}],["S",26,null],["S",36,{turbo:1}],["S",40,null],["S",40,null],["C",72,250,{peralte:37,dy:-11}],["S",36,null],["S",60],["S",210,{meta:1}]],y0:25.6,plan:[["salida",0,1],["recta",1,1],["turbo",2,2],["horquilla",4,3],["looping",7,4],["chicane",11,3],["cresta",14,3],["baches",17,2],["media",19,3],["eses",22,4],["turbo",26,2],["bol",28,3],["meta",31,2]],t:33.28},{nombre:"Azotea de Ne\xF3n",tema:"noche",semilla:1199,layout:[["S",60,{salida:1}],["S",60],["S",30,null],["C",70,-260,{peralte:37,dy:13}],["S",28,null],["S",46,null],["S",34,{turbo:1}],["S",26,null],["O",24,27],["S",104,null],["C",88,-55,{peralte:6}],["C",88,55,{peralte:5}],["S",28,null],["S",66,null],["C",44,-170,{peralte:5}],["S",28,null],["S",56,null],["C",60,-70,{peralte:14}],["S",30,null],["C",98,60,{peralte:13}],["S",36,null],["S",115,{dy:5.6}],["S",64,null],["C",52,120,{peralte:10}],["S",44,null],["S",60],["S",210,{meta:1}]],y0:16,plan:[["salida",0,1],["turbo",1,1],["bol",2,3],["recta",5,1],["looping",6,4],["chicane",10,3],["horquilla",13,3],["media",16,3],["rapida",19,2],["cuesta",21,1],["horquilla",22,3],["meta",25,2]],t:30.89},{nombre:"Pradera del B\xFAho",tema:"valle",semilla:1061,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",34,null],["R",44,1.7],["G",48,-6.1],["L",130,-5],["S",70,null],["S",76,null],["C",44,-120,{peralte:6}],["S",34,null],["C",66,-32,{peralte:6}],["C",66,64,{peralte:8}],["C",66,-32,{peralte:6}],["S",36,null],["S",80,{baches:4,alto:.8}],["S",38,null],["S",56,null],["C",72,-80,{peralte:9}],["S",38,null],["S",36,{turbo:1}],["S",50,null],["S",38,null],["C",82,260,{peralte:35,dy:11}],["S",32,null],["S",62,{dy:3.3}],["S",76,{dy:-3.3}],["S",34,null],["S",34,null],["C",70,-270,{peralte:38,dy:-12}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:24.3,plan:[["salida",0,1],["turbo",1,1],["gran",2,6],["horquilla",8,3],["eses",11,4],["baches",15,2],["media",17,3],["turbo",20,2],["bol",22,3],["cresta",25,3],["bol",28,3],["meta",31,2]],t:33.06}];var Kw=[10,6,4,3,2,1];function Lf(n,{mapas:t=3,gasolina:e=120,modo:i="azar"}={}){return{v:1,mapas:t,gasolina:e,modo:i,n:0,jug:n.map((s,r)=>({nombre:s,num:r+1,puntos:0,victorias:0,oro:0,suma:0})),m:null}}function Nf(n){let t=n.m?n.m.j.some(e=>e.best!=null)?Hr(n):n.m.orden:n.jug.map((e,i)=>i);return n.n++,n.m={orden:t,cur:-1,lider:-1,listo:!1,j:n.jug.map(()=>({fuel:n.gasolina,best:null,cp:null,vueltas:0,salidas:0,salto:0}))},n.m}var Xw=(n,t,e)=>n.j[t].fuel>0&&(e||t!==n.lider);function Jo(n){let t=n.m,e=t.orden.length===1,i=r=>t.j[r].best??1/0,s=-1;for(let r of t.orden)Xw(t,r,e)&&(s<0||i(r)>i(s)||i(r)===i(s)&&r===t.cur)&&(s=r);return s<0?t.listo=!0:t.cur=s,s}var Ff=(n,t)=>{let e=Hr(n),i=n.m.j[t].best??1/0;return e.slice(0,e.indexOf(t)).filter(s=>n.m.j[s].best!=null&&n.m.j[s].best<=i).pop()??-1},Dg=n=>{n.m.j[n.m.cur].salidas++};function Lg(n,t,e){let i=n.m,s=i.cur,r=i.j[s],a=i.lider,o=a>=0?i.j[a].best:null,l=r.best;r.vueltas++;let c=l==null||t<l;c&&(r.best=t,r.cp=e);let u=o==null||t<o;return u&&(i.lider=s),{t,antes:l,mejora:c,lider:u,eraLider:a===s,ref:o,dif:o==null?null:Math.round((t-o)*1e3)/1e3,puesto:qw(n,s)}}function Pf(n){n.m.j[n.m.cur].fuel=0}var Hr=n=>n.jug.map((t,e)=>e).sort((t,e)=>(n.m.j[t].best??1e9)-(n.m.j[e].best??1e9)||(t===n.m.lider?-1:e===n.m.lider?1:0)||t-e),qw=(n,t)=>Hr(n).indexOf(t)+1;function Ng(n,t=0){if(n.m.cerrado)return Hr(n);n.m.cerrado=!0;let e=Hr(n);return e.forEach((i,s)=>{let r=n.jug[i],a=n.m.j[i].best;r.ult=0,a!=null&&(r.ult=Kw[s]??1,r.puntos+=r.ult,r.suma+=a,s===0&&r.victorias++,t&&a<=t&&r.oro++)}),e}var Fg=n=>n.jug.map((t,e)=>e).sort((t,e)=>n.jug[e].puntos-n.jug[t].puntos||n.jug[e].victorias-n.jug[t].victorias||n.jug[e].oro-n.jug[t].oro||n.jug[t].suma-n.jug[e].suma||t-e),Wo=n=>n.n<n.mapas;var nr={desierto:{nombre:"Desierto",sol:[-.5,.58,.52],luz:[2.05,1.62,1.14],alto:[.27,.38,.62],bajo:[.42,.24,.14],cenit:[.018,.1,.46],medio:[.075,.31,.86],horiz:[.7,.72,.72],halo:[1,.72,.4],nubes:[.5,[1.05,1.02,.98],[.52,.56,.72]],monteC:[.6,.34,.26],monte:.12,niebla:[.74,.66,.6],nieblaSol:[1.1,.82,.54],nieblaK:5e-4,expo:.92,suelo:[12608826,14256722,9388584],borde:["#d8232a","#f6f3ee"],chapa:["#e9e4da","#c3142b","#20304f"],neon:[1689855,10116351,16738842,16761370],arco:16756768,asfalto:"#706a66",polvo:[.86,.6,.42],amplitud:7},valle:{nombre:"Valle",sol:[.56,.55,.42],luz:[1.95,1.68,1.22],alto:[.25,.38,.58],bajo:[.2,.25,.12],cenit:[.022,.13,.48],medio:[.11,.38,.88],horiz:[.66,.78,.88],halo:[1,.84,.56],nubes:[.56,[1.05,1.04,1.02],[.55,.61,.74]],monteC:[.24,.38,.42],monte:.17,niebla:[.6,.74,.86],nieblaSol:[1,.9,.72],nieblaK:5e-4,expo:.92,suelo:[6262580,8826179,7035450],borde:["#f5a21a","#f7f5ee"],chapa:["#eef0ea","#1f7a3d","#24302a"],neon:[9240378,3137728,16765466,16742954],arco:9240378,asfalto:"#66686c",polvo:[.62,.56,.42],amplitud:15},costa:{nombre:"Costa",sol:[.35,.68,-.48],luz:[2.05,1.8,1.38],alto:[.3,.45,.68],bajo:[.42,.39,.3],cenit:[.014,.15,.55],medio:[.075,.42,.94],horiz:[.62,.86,.98],halo:[1,.9,.66],nubes:[.44,[1.08,1.07,1.05],[.6,.7,.84]],monteC:[.36,.54,.66],monte:.055,niebla:[.6,.82,.95],nieblaSol:[1.05,1,.84],nieblaK:42e-5,expo:.92,suelo:[15785134,14861450,6199880],borde:["#ff5a3c","#fffaf0"],chapa:["#f7f7f2","#0f8fb8","#ff7a4a"],neon:[2156287,3832831,16736168,16762938],arco:16736168,asfalto:"#6e7076",polvo:[.95,.86,.68],amplitud:8,agua:-3.4},noche:{nombre:"Noche",sol:[-.42,.52,-.6],luz:[.52,.68,1.2],alto:[.18,.22,.46],bajo:[.12,.09,.17],cenit:[.004,.006,.03],medio:[.018,.022,.085],horiz:[.16,.085,.2],halo:[.42,.52,.85],nubes:[.34,[.1,.11,.2],[.03,.034,.075]],monteC:[.05,.035,.085],monte:.06,estrellas:1,niebla:[.105,.062,.145],nieblaSol:[.17,.16,.3],nieblaK:8e-4,expo:1.3,suelo:[2898476,3819062,2763830],borde:["#ff2d78","#e8ecff"],chapa:["#c9d0e8","#4a1f8a","#141a34"],neon:[1630463,4877311,16723354,11820287],arco:1630463,asfalto:"#565a68",polvo:[.4,.4,.52],amplitud:3,faros:1}};var zr=(n,t,e)=>n+(t-n)*e,Uf=(n,t=0,e=1)=>n<t?t:n>e?e:n,Nn=(n,t,e)=>(e=Uf((e-n)/(t-n)),e*e*(3-2*e)),ju=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},jw=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return zr(zr(ju(e,i),ju(e+1,i),a),zr(ju(e,i+1),ju(e+1,i+1),a),o)},Ko=(n,t,e=4)=>{let i=0,s=.5;for(let r=0;r<e;r++)i+=s*jw(n,t),n=n*2.03+17,t=t*2.03+9,s*=.5;return i},Ug={},Zu=(n,t)=>Ug[n]||=t(),Zw=()=>ri(512,512,(n,t,e)=>{let i=11,s=()=>(i=i*16807%2147483647)/2147483647;n.fillStyle="#c4c4c4",n.fillRect(0,0,t,e);for(let o=0;o<420;o++){let l=s()*t,c=s()*e,u=8+s()*46,d=s()<.5?"rgba(60,60,60,.16)":"rgba(255,255,255,.18)";for(let h of[-t,0,t])for(let f of[-e,0,e]){if(l+h<-u||l+h>t+u||c+f<-u||c+f>e+u)continue;let g=n.createRadialGradient(l+h,c+f,0,l+h,c+f,u);g.addColorStop(0,d),g.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=g,n.fillRect(l+h-u,c+f-u,2*u,2*u)}}let r=n.getImageData(0,0,t,e),a=r.data;for(let o=0;o<a.length;o+=4){let l=(s()-.5)*46+(s()<.02?-50:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}n.putImageData(r,0,0)},{srgb:!1});function Og(n,t,e,i){let{pts:s,N:r}=n,a=i%997*.37,o=i%787*.53,l=1e9,c=-1e9,u=1e9,d=-1e9;for(let G of s)l=Math.min(l,G.p[0]),c=Math.max(c,G.p[0]),u=Math.min(u,G.p[2]),d=Math.max(d,G.p[2]);let h=(l+c)/2,f=(u+d)/2,g=(c-l)/2+150,v=(d-u)/2+150,p=150,m=2300,x=(G,V)=>{let j=Math.abs(G);return Math.sign(G)*(j<.72?j/.72*V:V+(m-V)*Math.pow((j-.72)/.28,2.1))},_=(G,V)=>{let j=t.amplitud,lt=Ko(G*.0075+a,V*.0075+o),Z=Ko(G*.0021+o,V*.0021+a,3),at=Math.hypot((G-h)/g,(V-f)/v),yt=Nn(1.05,3.2,at);if(e==="costa"){let ot=Z*2.2-.62-.22*at*at;return zr(-9,5+j*lt,Nn(-.1,.42,ot))-yt*6}return e==="valle"?-5+j*(lt*1.5-.3)+yt*120*Math.pow(Z+.12,1.6)*1.5:e==="noche"?-5+j*lt*.5+yt*70*Math.pow(Z+.12,1.6)*1.5:-5+j*(lt-.2)+yt*40*Nn(.45,.8,Z)+12*Nn(.6,.72,Z)*(1-yt)},b=[];for(let G=0;G<r;G+=4){let V=s[G];(!V.loop||V.roll||V.up[1]>.4&&V.p[1]<n.y0+60)&&b.push(V.p[0],V.p[2],V.p[1]-2.4-Math.abs(V.r[1])*11-(V.gap||V.malla?3.5:0))}let S=(G,V)=>{let j=1e9,lt=1e9;for(let Z=0;Z<b.length;Z+=3){let at=b[Z]-G,yt=b[Z+1]-V,ot=at*at+yt*yt;if(ot>9e4)continue;let Ot=Math.sqrt(ot),Wt=b[Z+2]+Math.max(0,Ot-19)*.55;Wt<j&&(j=Wt),Ot<lt&&(lt=Ot)}return[j,lt]},M=new Float32Array((p+1)*(p+1)),A=new Float32Array(M.length),y=new Float32Array(p+1),I=new Float32Array(p+1);for(let G=0;G<=p;G++)y[G]=h+x(G/p*2-1,g),I[G]=f+x(G/p*2-1,v);for(let G=0;G<=p;G++)for(let V=0;V<=p;V++){let j=G*(p+1)+V,lt=y[V],Z=I[G],at=_(lt,Z),[yt,ot]=S(lt,Z);if(ot<300){let Ot=e==="costa"&&at<-3||e==="noche"?0:10*Nn(70,14,ot);at=Math.min(yt,at+Ot)}M[j]=at,A[j]=ot}let B=(G,V)=>{let j=0,lt=p;for(;lt-j>1;){let Z=j+lt>>1;G[Z]>V?lt=Z:j=Z}return j},F=G=>(V,j)=>{let lt=B(y,V),Z=B(I,j),at=Uf((V-y[lt])/(y[lt+1]-y[lt])),yt=Uf((j-I[Z])/(I[Z+1]-I[Z])),ot=Z*(p+1)+lt;return zr(zr(G[ot],G[ot+1],at),zr(G[ot+p+1],G[ot+p+2],at),yt)},O=F(M),E=F(A),R=new be,D=new Float32Array(M.length*3),P=new Float32Array(M.length*3),U=t.suelo.map(G=>new Bt(G)),z=new Bt,L=new Bt,J=new Bt(4160056),nt=[];for(let G=0;G<=p;G++)for(let V=0;V<=p;V++){let j=G*(p+1)+V;D.set([y[V],M[j],I[G]],j*3)}for(let G=0;G<p;G++)for(let V=0;V<p;V++){let j=G*(p+1)+V;(V+G)%2?nt.push(j,j+p+1,j+1,j+1,j+p+1,j+p+2):nt.push(j,j+p+1,j+p+2,j,j+p+2,j+1)}R.setAttribute("position",new pe(D,3)),R.setIndex(new pe(new Uint32Array(nt),1)),R.computeVertexNormals();let rt=R.attributes.normal;for(let G=0;G<M.length;G++){let V=D[G*3],j=D[G*3+1],lt=D[G*3+2],Z=Ko(V*.02+5,lt*.02+3,3),at=1-rt.getY(G);z.copy(U[0]).lerp(U[1],Nn(.35,.62,Z)),e==="costa"?(z.lerp(L.copy(U[2]).lerp(J,Nn(.42,.66,Ko(V*.011+40,lt*.011,3))),Nn(1.2,4.5,j)*Nn(.25,.5,Z+.15)),j<-2.2&&z.lerp(new Bt(8370600),Nn(-2.2,-7,j))):z.lerp(U[2],e==="valle"?Nn(.16,.36,at):Nn(.1,.34,at)),e==="valle"&&(z.lerp(new Bt(3959349),Nn(.5,.7,Ko(V*.006+9,lt*.006,3))*.7),j>60&&z.lerp(new Bt(9080716),Nn(60,110,j)));let yt=Nn(34,12,A[G]);e!=="costa"&&z.lerp(new Bt(e==="desierto"?11561540:e==="valle"?10127970:3816776),yt*.45),P.set([z.r,z.g,z.b],G*3)}R.setAttribute("color",new pe(P,3)),R.setAttribute("uv",new pe(new Float32Array(M.length*2),2));let Mt=new ee(R,tn({col:!0,map:Zu("suelo",Zw),mapaMundo:1/26,pinta:"b.rgb*=.55+.62*texture2D(uMap,vW.xz*.0061+.37).g;b.rgb*=1.34;"}));return Mt.frustumCulled=!1,Mt.castShadow=!0,Mt.renderOrder=5,{malla:Mt,alto:O,lejos:E,cx:h,cz:f,rx:g,rz:v}}var Ha=(n,t,e)=>Math.sin(n*2.1+e*1.3)*.5+Math.sin(e*3.7-t*2.2)*.3+Math.sin(n*5.3+t*4.1)*.2;function Pg(n,t){let e=new Mi(t?.86:.7,1,1,30,11),i=[9057568,12145197,13988671,10240295,15112796,12738618].map(a=>new Bt(a)),s=e.attributes.position,r=new Float32Array(s.count*3);for(let a=0;a<s.count;a++){let o=s.getX(a),l=s.getY(a),c=s.getZ(a),u=Math.atan2(c,o),d=l+.5,h=Math.hypot(o,c),f=1+.17*Ha(Math.cos(u)*2+n,d*1.2,Math.sin(u)*2)+.06*Ha(Math.cos(u)*8,d*6+n,Math.sin(u)*8)+(.055*(Math.floor(d*5+.3)%2)-.02)+.24*Math.pow(1-d,4);h>.01&&(o*=f,c*=f),s.setXYZ(a,o,d+(h<.5?.02:0)+.02*Ha(o*3,n,c*3),c);let g=i[Math.floor((d*8+n*3+.35*Ha(u,d*3,n))%6+6)%6];r.set([g.r,g.g,g.b],a*3)}return e.setAttribute("color",new pe(r,3)),e.computeVertexNormals(),e}function $w(n){let t=new Mi(.03,1,1,22,9),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getZ(i),a=e.getY(i)+.5,o=Math.atan2(r,s),l=1+.34*Ha(Math.cos(o)*2+n,a*1.5,Math.sin(o)*2)*(1-a*.6);e.setXYZ(i,s*l,a+.05*Ha(s*4,n,r*4)*(1-a),r*l)}return t.computeVertexNormals(),t}function Hg(n,t,e,i,s){let r=new rn,{alto:a,lejos:o,cx:l,cz:c,rx:u,rz:d}=s,h=(i*7919+131)%2147483647||7,f=()=>(h=h*16807%2147483647)/2147483647,g=(_,b)=>_+f()*(b-_),v=(_,b,S={})=>{let M=[];for(let A=0;A<_*14&&M.length<_;A++){let y=S.lejos||1,I=l+(f()*2-1)*u*y,B=c+(f()*2-1)*d*y,F=o(I,B);if(F<b||S.max&&F>S.max)continue;let O=a(I,B);S.min!==void 0&&O<S.min||S.tope!==void 0&&O>S.tope||S.si&&!S.si(I,B)||M.push([I,O,B,F])}return M},p=(_,b,S,M=!0)=>{let A=Zs(_,b,S,!1);A.castShadow=M,A.renderOrder=1,r.add(A)},m=()=>new Bt(1,1,1).multiplyScalar(g(.74,1.14)),x=()=>tn({col:!0,plano:!0});if(e==="desierto"){let _=x(),b=[0,1,2,3,4].map(A=>Zu("mesa"+A,()=>Pg(A*1.7+.4,A>2))),S=[[],[],[],[],[]],M=[];for(let[A,y,I,B]of v(60,34,{lejos:1.25})){let F=Math.min(g(13,46),(B-17)/1.35),O=g(18,70)*(.6+F/60);F<9||M.some(E=>Math.hypot(E[0]-A,E[1]-I)<E[2]+F*.7)||(M.push([A,I,F]),S[Math.floor(f()*5)].push({m:Se(A,y-3,I,0,f()*6.28,0,F,O,F),c:m()}))}for(let A=0;A<40;A++){let y=A/40*6.283+f()*.1,I=g(780,1700),B=l+Math.cos(y)*(I+u*.4),F=c+Math.sin(y)*(I+d*.4),O=g(70,210);S[A%5].push({m:Se(B,a(B,F)-6,F,0,f()*6.28,0,O,g(90,240),O),c:m()})}b.forEach((A,y)=>p(A,_,S[y]))}else if(e==="costa"){let _=new ee(new Dn(5200,5200).rotateX(-Math.PI/2),tn({agua:!0,color:1019816,brillo:[220,2.4,.95],transparente:!1,pinta:"float ho=clamp(length(vW.xz-cameraPosition.xz)*.0012,0.,1.);b.rgb=mix(vec3(.05,.52,.54),vec3(.01,.17,.34),ho);"}));_.position.set(l,t.agua,c),_.frustumCulled=!1,_.renderOrder=6,r.add(_);let b=[];for(let S=0;S<16;S++){let M=f()*6.283,A=g(900,1900);b.push({m:Se(l+Math.cos(M)*A,t.agua-4,c+Math.sin(M)*A,0,f()*6,0,g(60,190),g(26,90),g(60,150)),c:m()})}p(Zu("isla",()=>Bf(Pg(2.2,!1),(S,M)=>M<.12?15325614:M<.5?6265424:4161349)),x(),b,!1)}else{let _=e==="noche",b=[];for(let S=0;S<46;S++){let M=S/46*6.283+f()*.12,A=g(900,1900),y=l+Math.cos(M)*(A+u*.4),I=c+Math.sin(M)*(A+d*.4),B=g(130,330);b.push({m:Se(y,a(y,I)-12,I,0,f()*6.28,0,B,g(110,330),B),c:m()})}p(Zu("monte"+e,()=>Bf($w(3.1),(S,M)=>_?M>.72?9278392:M>.4?4869740:3225674:M>.74?15922680:M>.42?8226692:5209922)),x(),b,!1)}return{grupo:r,suelta(){r.traverse(_=>{_.isMesh&&(Object.values(Ug).includes(_.geometry)||_.geometry.dispose(),_.material.dispose(),_.dispose?.())})}}}var $u=k,tC="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",th=(n,t,e={})=>new xe({vertexShader:tC,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...e}),Xo=[{dpr:1,ms:0,som:2048,brillo:0,taps:0,af:2},{dpr:1.25,ms:2,som:2048,brillo:1,taps:4,af:4},{dpr:1.5,ms:4,som:4096,brillo:1,taps:6,af:6},{dpr:2,ms:4,som:4096,brillo:1,taps:10,af:16}],eh=class{constructor(t,e){let i=this.r=new Su({canvas:t,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});this.gl=i.getContext(),i.toneMapping=ii,i.shadowMap.enabled=!0,i.shadowMap.type=Sr,i.info.autoReset=!1,i.sortObjects=!0,this.es=new ni,this.es.matrixWorldAutoUpdate=!0,this.sol=new bo(16777215,3),this.sol.castShadow=!0,this.sol.shadow.autoUpdate=!1,this.es.add(this.sol,this.sol.target),this.cielo=new zu(i,768),this.es.add(this.cielo.malla),this.somCoche=new Gu(i,e),this.fmt=this.formato(),this.q=new ni;let s=new be;s.setAttribute("position",new Ve([-1,-1,0,3,-1,0,-1,3,0],3)),this.tri=new ee(s),this.tri.frustumCulled=!1,this.q.add(this.tri),this.qc=new cs,this.escala=1,this.nivel=-1,this.w=this.h=1,this.bl=[];let r=()=>({value:null}),a=()=>({value:new qt});this.mPre=th(`uniform sampler2D t;uniform vec2 px,k;varying vec2 v;vec3 s(vec2 o){return min(texture2D(t,min(v*k+o*px,k-px)).rgb,vec3(24.));}
      void main(){vec3 a=s(vec2(-1.,-1.)),b=s(vec2(1.,-1.)),c=s(vec2(-1.,1.)),d=s(vec2(1.,1.));vec4 w=1./(1.+vec4(max(a.r,max(a.g,a.b)),max(b.r,max(b.g,b.b)),max(c.r,max(c.g,c.b)),max(d.r,max(d.g,d.b))));vec3 e=(a*w.x+b*w.y+c*w.z+d*w.w)/(w.x+w.y+w.z+w.w);float m=max(e.r,max(e.g,e.b)),sa=1.-min(e.r,min(e.g,e.b))/max(m,.001);gl_FragColor=vec4(e*smoothstep(.95,2.1,m)*mix(.16,1.,smoothstep(.12,.6,sa))+e*smoothstep(5.,9.,m)*.6,1.);}`,{t:r(),px:a(),k:a()}),this.mBaja=th("uniform sampler2D t;uniform vec2 px;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c*.125,1.);}",{t:r(),px:a()}),this.mSube=th("uniform sampler2D t;uniform vec2 px;uniform float f;varying vec2 v;void main(){vec3 c=texture2D(t,v+vec2(-px.x*2.,0.)).rgb+texture2D(t,v+vec2(px.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,px.y*2.)).rgb+texture2D(t,v-vec2(0.,px.y*2.)).rgb+(texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb)*2.;gl_FragColor=vec4(c*.08333*f,1.);}",{t:r(),px:a(),f:{value:1}},{blending:Jn,transparent:!0}),this.fin={t:r(),b:r(),px:a(),k:a(),ct:{value:new qt(.5,.47)},vel:{value:0},turbo:{value:0},tm:{value:0},expo:{value:1},brillo:{value:.55},nit:{value:0},asp:{value:1},velo:{value:0},golpe:{value:0}},this.mFins=Xo.map(o=>th(`uniform sampler2D t,b;uniform vec2 px,k,ct;uniform float vel,turbo,tm,expo,brillo,nit,asp,velo,golpe;varying vec2 v;
      float h(float n){return fract(sin(n*91.3458)*47453.5453);}float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      vec3 s(vec2 u){return texture2D(t,clamp(u,vec2(0.),vec2(1.)-px/k)*k).rgb;}
      void main(){vec2 d=v-ct;float r=length(d*vec2(asp,1.));vec3 c;float ru=h2(gl_FragCoord.xy+fract(tm)*61.);
      #if TAPS>0
      float a=vel*smoothstep(.20,.95,r)*.075;
      if(a>.0025){c=vec3(0.);for(int i=0;i<TAPS;i++)c+=s(ct+d*(1.-a*(float(i)+ru)/float(TAPS)));c/=float(TAPS);}else
      #endif
      {c=s(v);if(nit>0.){vec3 n=s(v+vec2(px.x,0.)/k),o=s(v-vec2(px.x,0.)/k),e=s(v+vec2(0.,px.y)/k),f=s(v-vec2(0.,px.y)/k);vec3 mi=min(c,min(min(n,o),min(e,f))),ma=max(c,max(max(n,o),max(e,f)));c=clamp(c+(c*4.-n-o-e-f)*nit,mi,ma);}}
      #ifdef BRILLO
      c+=texture2D(b,v).rgb*brillo;
      #endif
      if(turbo>.01){float an=atan(d.y,d.x*asp)*32.,id=floor(an),l=step(.84,h(id+floor(tm*20.)))*(1.-smoothstep(.0,.5,abs(fract(an)-.5)))*smoothstep(.42,1.,r);c+=vec3(.75,.88,1.)*l*turbo*.6;}
      c*=1.-.30*smoothstep(.55,1.25,r);c*=expo;float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.14),0.);
      c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(.41667))-.055,step(.0031308,c));
      c=mix(c,vec3(1.),golpe);c*=1.-velo;gl_FragColor=vec4(c+(ru-.5)/255.,1.);}`,this.fin,{defines:{TAPS:o.taps,...o.brillo?{BRILLO:1}:{}}})),this.reloj=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.pend=[],this.gpu=0}formato(){let t=this.r,e=this.gl;for(let i of[{format:So,type:_o},{format:Kn,type:Ln}])try{for(;e.getError(););let s=new $e(8,8,{...i,samples:4,depthBuffer:!0});t.setRenderTarget(s);let r=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&!e.getError();if(t.setRenderTarget(null),s.dispose(),r)return i}catch{t.setRenderTarget(null)}return{}}calidad(t,e){if(t!==this.nivel){this.nivel=t;let i=Xo[t];zt.uTaps.value=t>1?1:0,Bg(i.af,this.r),this.mFin=this.mFins[t],this.tam()}e||this.alDia()}alDia(){let t=Xo[this.nivel],e=this.sol.shadow;e.mapSize.x!==t.som&&(e.mapSize.set(t.som,t.som),e.map?.dispose(),e.map=null,this.sombra())}tam(){let t=innerWidth,e=innerHeight,i=Xo[Math.max(0,this.nivel)],s=Math.min(devicePixelRatio||1,i.dpr);s=Math.min(s,Math.sqrt([16e5,24e5,38e5,84e5][Math.max(0,this.nivel)]/(t*e)));let r=Math.max(2,Math.round(t*s)),a=Math.max(2,Math.round(e*s));this.r.setPixelRatio(1),this.r.setSize(r,a,!1);let o=this.r.domElement.style;o.width=t+"px",o.height=e+"px",this.w=r,this.h=a,this.rt?.dispose();for(let c of this.bl)c.dispose();let l={...this.fmt,minFilter:Je,magFilter:Je,generateMipmaps:!1};if(this.rt=new $e(r,a,{...l,samples:i.ms,depthBuffer:!0,stencilBuffer:!1}),this.bl=[],i.brillo)for(let c=0,u=r>>2,d=a>>2;c<5&&u>4&&d>4;c++,u>>=1,d>>=1)this.bl.push(new $e(u,d,{...l,depthBuffer:!1}));this.aspecto=t/e}async pon(t,e,i=1,s){let r=nr[e],a=this.turno=(this.turno||0)+1,o=async()=>(await s?.(),this.turno===a),l=Og(t,r,e,i);if(!await o())return l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let c=Ig(t,r,l.alto);if(!await o())return c.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let u=Hg(t,r,e,i,l);if(!await o())return c.suelta(),u.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;this.quita(),this.mapa={tr:t,T:r,tema:e,terr:l,pista:c,deco:u},this.es.add(c.grupo,u.grupo,l.malla);for(let d of[c.grupo,u.grupo])d.traverse(h=>{h.matrixAutoUpdate=!1});if(l.malla.matrixAutoUpdate=!1,this.tema!==e){this.tema=e;let d=(h,f)=>h.value.setRGB(...f);zt.uSol.value.set(...r.sol).normalize(),d(zt.uLuz,r.luz),d(zt.uAlto,r.alto),d(zt.uBajo,r.bajo),d(zt.uNiebla,r.niebla),d(zt.uNieblaSol,r.nieblaSol),d(zt.uCenit,r.cenit),d(zt.uHoriz,r.horiz),zt.uNieblaK.value=r.nieblaK,this.fin.expo.value=r.expo,zt.uFaro.value=r.faros?3.2:0,this.cielo.pon(r),zt.uCieloK.value=r.faros?1.8:1,zt.uPiso.value.set(r.asfalto).multiplyScalar(r.faros?.55:1.35)}return this.encaja(t),this.sombra(),!0}quita(){let t=this.mapa;t&&(this.es.remove(t.pista.grupo,t.deco.grupo,t.terr.malla),t.pista.suelta(),t.deco.suelta(),t.terr.malla.geometry.dispose(),t.terr.malla.material.dispose(),this.mapa=null)}encaja(t){let e=zt.uSol.value,i=new $u().crossVectors(new $u(0,1,0),e).normalize(),s=new $u().crossVectors(e,i),r=[1e9,-1e9,1e9,-1e9,1e9,-1e9],a=new $u;for(let h=0;h<t.N;h+=6)a.set(...t.pts[h].p),[a.dot(i),a.dot(s),a.dot(e)].forEach((f,g)=>{r[g*2]=Math.min(r[g*2],f),r[g*2+1]=Math.max(r[g*2+1],f)});let o=34,l=i.clone().multiplyScalar((r[0]+r[1])/2).addScaledVector(s,(r[2]+r[3])/2).addScaledVector(e,r[5]),c=this.sol.shadow.camera,u=(r[1]-r[0])/2+o,d=(r[3]-r[2])/2+o;c.left=-u,c.right=u,c.top=d,c.bottom=-d,c.near=1,c.far=260+r[5]-r[4]+160,this.sol.position.copy(l).addScaledVector(e,260),this.sol.target.position.copy(l),c.updateProjectionMatrix(),this.sol.updateMatrixWorld(),this.sol.target.updateMatrixWorld()}sombra(){this.pideSombra=1}pintaSombra(t){if(this.pideSombra=0,!this.mapa)return;let e=this.r,i=zt.uSombraK.value,s=zt.uObra.value,r=[];zt.uSombraK.value=0,zt.uObra.value=1e9,this.sol.shadow.needsUpdate=!0,e.shadowMap.needsUpdate=!0,this.es.traverse(l=>{l.visible||(r.push(l),l.visible=!0)});let a=this.rt;if(a.viewport.set(0,0,4,4),a.scissor.set(0,0,4,4),a.scissorTest=!0,e.setRenderTarget(a),e.render(this.es,t),!this.probados){this.probados=1;for(let l of this.mFins)this.pasa(l,null)}e.setRenderTarget(null);for(let l of r)l.visible=!1;let o=this.sol.shadow;zt.uSombra.value=o.map.depthTexture,zt.uMSombra.value=o.matrix,zt.uTexel.value=1/o.mapSize.x,zt.uSombraK.value=i,zt.uObra.value=s}async calienta(t){let e=this.r;try{e.setRenderTarget(this.rt);let i=e.compileAsync(this.es,t);e.setRenderTarget(null),await Promise.race([i,new Promise(s=>setTimeout(s,3e3))])}catch{e.setRenderTarget(null)}}pasa(t,e){let i=this.r;this.tri.material=t,i.setRenderTarget(e),i.render(this.q,this.qc)}dibuja(t,e){let i=this.r,s=this.gl,r=Xo[this.nivel];i.info.reset(),this.pideSombra&&!e.escena&&this.pintaSombra(t),zt.uT.value=e.t%1e3;let a=null;this.reloj&&!this.mide&&(this.recoge(),this.pend.length<4&&(a=s.createQuery(),s.beginQuery(this.reloj.TIME_ELAPSED_EXT,a))),e.coche&&this.somCoche.pinta(e.coche.position,e.coche.quaternion);let o=Math.max(2,Math.round(this.w*this.escala)),l=Math.max(2,Math.round(this.h*this.escala)),c=this.rt;c.viewport.set(0,0,o,l),c.scissor.set(0,0,o,l),c.scissorTest=!0,i.setRenderTarget(c),i.render(e.escena||this.es,t);let u=this.fin,d=this.bl;if(u.k.value.set(o/this.w,l/this.h),u.px.value.set(1/this.w,1/this.h),d.length){let h=this.mPre.uniforms;h.t.value=c.texture,h.k.value.copy(u.k.value),h.px.value.copy(u.px.value),this.pasa(this.mPre,d[0]);let f=this.mBaja.uniforms,g=this.mSube.uniforms;for(let v=1;v<d.length;v++)f.t.value=d[v-1].texture,f.px.value.set(.5/d[v].width,.5/d[v].height),this.pasa(this.mBaja,d[v]);i.autoClear=!1;for(let v=d.length-1;v>0;v--)g.t.value=d[v].texture,g.px.value.set(.5/d[v].width,.5/d[v].height),g.f.value=.85,this.pasa(this.mSube,d[v-1]);i.autoClear=!0,u.b.value=d[0].texture}u.t.value=c.texture,u.vel.value=e.vel||0,u.turbo.value=e.turbo||0,u.velo.value=e.velo||0,u.expo.value=e.escena?1.15:this.mapa?.T.expo??1,u.golpe.value=e.golpe||0,u.tm.value=e.t%100,u.asp.value=Math.min(1.8,this.aspecto),u.nit.value=this.escala<.97?.16:.09,this.pasa(this.mFin,null),a&&(s.endQuery(this.reloj.TIME_ELAPSED_EXT),this.pend.push(a))}recoge(){let t=this.gl;for(;this.pend.length;){let e=this.pend[0];if(!t.getQueryParameter(e,t.QUERY_RESULT_AVAILABLE))break;if(!t.getParameter(this.reloj.GPU_DISJOINT_EXT)){let i=t.getQueryParameter(e,t.QUERY_RESULT)/1e6;i>0&&i<400&&(this.gpu=this.gpu?this.gpu+(Math.min(i,this.gpu*1.6+1.5)-this.gpu)*.15:Math.min(i,30))}t.deleteQuery(e),this.pend.shift()}}};var Xi=()=>new k,Of=(n,t,e)=>n<t?t:n>e?e:n,nh=(n,t,e)=>n+(t-n)*e,Xn=(n,t)=>1-Math.exp(-n*t),ai=Xi(),qn=Xi(),oi=Xi(),He=Xi(),ih=Xi(),Cn=Xi(),ir=Xi(),Hf=Xi(),eC=Ia(),zg=Ia(),Gg=[0,0,0],sh=class{constructor(){this.c=new pn(62,1,.4,5200),this.d=new k(0,0,1),this.u=new k(0,1,0),this.p=Xi(),this.m=Xi(),this.dist=6.3,this.lat=0,this.modo=0,this.fov=0,this.snap=!0,this.sac=0,this.t=0,this.ac=0,this.v0=0}aspecto(t){this.c.aspect=t,this.c.updateProjectionMatrix()}sacude(t){this.sac=Math.max(this.sac,t)}abre(t,e){let i=this.c;this.snap||!e?this.fov=t:this.fov+=(t-this.fov)*Xn(e,5),Math.abs(i.fov-this.fov)>.02&&(i.fov=this.fov,i.updateProjectionMatrix())}lado(t){let e=this.c,i=innerWidth,s=innerHeight,r=e.aspect<1;t?e.setViewOffset(i,s,r?0:-i*.2*t,r?s*.2*t:0,i,s):e.view?.enabled&&e.clearViewOffset()}carrera(t,e,i,s,r,a){let o=this.c,l=o.aspect<1,c=s.q2,u=Math.min(1,s.vel/91),d=s.air?1:0;this.t+=t,ir.set(c.n[0],c.n[1],c.n[2]),t>0&&(this.ac+=((s.vel-this.v0)/t-this.ac)*Xn(t,8),this.v0=s.vel),ai.set(0,0,1).applyQuaternion(i),qn.set(0,1,0).applyQuaternion(i),this.sac=Math.max(0,this.sac-t*2.6);let h=this.sac*this.sac*.22+u*u*.005+a*.016;if(this.modo===1){o.position.copy(e).addScaledVector(qn,.52).addScaledVector(ai,.62),o.up.copy(qn),Cn.copy(o.position).addScaledVector(ai,10).addScaledVector(qn,-.35),o.position.addScaledVector(qn,Math.sin(this.t*83)*h*.35),o.lookAt(Cn),this.abre((l?84:68)+13*Math.pow(u,1.6)+a*6,t),this.snap=!1,this.d.copy(ai),this.u.copy(qn);return}d?(qn.multiplyScalar(.45),qn.y+=.55,qn.normalize()):qn.copy(ir);let f=s.vel<6?0:d?.85:.78*s.dr;f&&(Hf.set(s.v[0],s.v[1],s.v[2]).normalize(),Hf.dot(ai)>.2&&ai.lerp(Hf,f).normalize()),oi.crossVectors(ai,qn).normalize(),this.snap?(this.d.copy(ai),this.u.copy(qn),this.dist=6.3,this.lat=this.ac=0,this.v0=s.vel):(this.d.lerp(ai,Xn(t,c.loop?16:nh(9,13,u))).normalize(),this.u.lerp(qn,Xn(t,d?2.2:c.loop?14:7)).normalize()),this.dist+=((l?9.6:6.1)+Of(this.ac*.022,-.55,.8)+a*.9-this.dist)*Xn(t,4),ih.copy(e),d||ih.addScaledVector(ir,-(s.h-.46)*.8),this.lat+=((d?0:Of(s.giro*s.vel*4e-4,-.025,.025))-this.lat)*Xn(t,4),He.copy(ih).addScaledVector(this.d,-this.dist).addScaledVector(this.u,l?3.3:2),He.toArray(Gg);let g=Nr(r,Gg,s.i,eC);if(!g.gap&&Math.abs(g.d)<15&&g.h>-6){g.h<1&&(He.x+=g.up[0]*(1-g.h),He.y+=g.up[1]*(1-g.h),He.z+=g.up[2]*(1-g.h));let v=Math.abs(g.d)-(10.5-.5);if(v>0&&g.h<4&&!d){let p=-v*Math.sign(g.d);He.x+=g.r[0]*p,He.y+=g.r[1]*p,He.z+=g.r[2]*p}}He.addScaledVector(oi,Math.sin(this.t*71)*h).addScaledVector(this.u,Math.sin(this.t*83+1)*h),o.position.copy(He),o.up.copy(this.u).addScaledVector(oi,this.lat),o.lookAt(Cn.copy(ih).addScaledVector(this.d,7).addScaledVector(this.u,l?.9:.8)),this.abre((l?70:54)+15*Math.pow(u,1.6)+a*7,t),this.snap=!1}escaparate(t,e,i,s,r){let a=this.c,o=a.aspect<1,l=r*.32+2.4,c=o?9.5:6.4,u=s.q2.n;ir.set(u[0],u[1],u[2]),ai.set(0,0,1).applyQuaternion(i),oi.crossVectors(ai,ir),a.position.copy(e).addScaledVector(oi,Math.sin(l)*c).addScaledVector(ai,Math.cos(l)*c).addScaledVector(ir,1.15+.5*Math.sin(r*.21)),a.up.copy(ir),a.lookAt(Cn.copy(e).addScaledVector(ir,.1)),this.snap=!0,this.abre(o?52:40,0),this.snap=!0}dron(t,e,i,s,{alto:r=30,atras:a=62,lado:o=26,mira:l=26,fov:c=58}={}){let u=wi(e,Math.max(0,i-a),zg),d=Math.sin(s*.35)*o;He.set(u.p[0]+u.r[0]*d,Math.max(u.p[1],6)+r,u.p[2]+u.r[2]*d);let h=wi(e,Math.min(e.length-1,i+l),zg);Cn.set(h.p[0],Math.min(h.p[1],40)*.8+4,h.p[2]),this.snap?(this.p.copy(He),this.m.copy(Cn)):(this.p.lerp(He,Xn(t,2.1)),this.m.lerp(Cn,Xn(t,3))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?c+22:c,t),this.snap=!1}obra(t,e,i,s){if(!e.lisa){let o=e.N,l=34,c=e.lisa=new Float32Array(o*3);for(let u=0;u<3;u++){let d=0,h=f=>e.pts[f<0?0:f>=o?o-1:f].p[u];for(let f=-l;f<=l;f++)d+=h(f);for(let f=0;f<o;f++)c[f*3+u]=d/(2*l+1),d+=h(f+l+1)-h(f-l)}}this.snap?this.so=i:this.so+=(i-this.so)*Xn(t,3.4);let r=e.lisa,a=(o,l)=>{o=Of(o/e.length*e.N,0,e.N-1.01);let c=Math.floor(o),u=o-c;return l.set(nh(r[c*3],r[c*3+3],u),nh(r[c*3+1],r[c*3+4],u),nh(r[c*3+2],r[c*3+5],u))};a(this.so-12,He),a(this.so+74,Cn),oi.copy(Cn).sub(He),oi.set(-oi.z,0,oi.x),oi.lengthSq()>1&&oi.normalize(),He.addScaledVector(oi,Math.sin(s*.5)*20),He.y=Math.max(He.y,8)+29+5*Math.sin(s*.37),Cn.y=Cn.y*.85+5,this.snap?(this.p.copy(He),this.m.copy(Cn)):(this.p.lerp(He,Xn(t,6)),this.m.lerp(Cn,Xn(t,7))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?82:60,t),this.snap=!1}general(t,e,i){let[s,r,a,o]=e,l=(s+r)/2,c=(a+o)/2,u=Math.max(r-s,o-a)*(this.c.aspect<1?.95:.56)+70,d=i*.1+1;He.set(l+Math.cos(d)*u,u*.52+20,c+Math.sin(d)*u),Cn.set(l,6,c),this.snap?(this.p.copy(He),this.m.copy(Cn)):(this.p.lerp(He,Xn(t,1.6)),this.m.lerp(Cn,Xn(t,1.8))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(56,t),this.snap=!1}},kg=n=>{let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let r of n.pts)t=Math.min(t,r.p[0]),e=Math.max(e,r.p[0]),i=Math.min(i,r.p[2]),s=Math.max(s,r.p[2]);return[t,e,i,s]};var qo=(n,t,e)=>n<t?t:n>e?e:n;var rh=class{constructor(){this.T=1/60,this.ref=1/50,this.h=new Float64Array(60),this.o=new Float64Array(60),this.n=0,this.deuda=0,this.fps=60,this.lentos=this.total=0,this.t=0,this.techo=1,this.techoT=0,this.bien=this.mal=this.holgado=0,this.media0=0,this.rendido=!1}medio(t,e,i){let s=0,r=0;for(let a=0;a<e;a++)t[a]>i*.8&&t[a]<i*1.2&&(s+=t[a],r++);return r>e*.1?s/r:0}suaviza(t){if(!(t>0))return 0;if(t>.12)return this.deuda=0,.05;if(this.h[this.n++%60]=t,this.n>=24&&this.n%15===0){let a=Math.min(60,this.n),o=this.o.subarray(0,a);o.set(this.h.subarray(0,a)),o.sort();let l=this.medio(o,a,o[a>>1]),c=this.medio(o,a,o[Math.floor(a*.1)]);l&&(this.T=qo(l,1/250,1/20)),c&&c<this.ref&&(this.ref=Math.max(c,1/250))}let e=this.T,i=Math.max(1,Math.round(t/e));if(Math.abs(t-i*e)>e*.3)return this.deuda=0,t;let s=i*e;this.deuda+=t-s;let r=qo(this.deuda,-.02*e,.02*e);return this.deuda-=r,s+r}vigila(t,e,i){if(!(t>0)||t>.25)return 0;let s=qo(this.ref,1/75,1/50);if(this.t+=t,this.total++,t>s*1.45&&this.lentos++,this.techoT-=t,this.t<.5)return 0;let r=this.t/this.total,a=this.lentos/this.total,o=e.gpu;if(this.fps=1/r,this.t=this.lentos=this.total=0,this.rendido)return 0;let l=e.escala;if(o){let u=o/(s*800);u>1.04||a>.12&&u>.85?l*=qo(Math.sqrt(1/Math.max(u,1.06)),.82,.97):u<.82&&a<.05&&(l*=1.03)}else a>.08?(l>.97&&(this.media0=r),l-=a>.5?.13:.06,this.techo=Math.max(.6,l+.02),this.techoT=40,this.bien=0):++this.bien>6&&a===0&&(l+=.03,this.bien=0);this.techoT<0&&(this.techo=1),e.escala=qo(l,.6,o?1:this.techo);let c=e.escala<=.6+.001&&(o?o>s*900:a>.1);return this.mal=c?this.mal+1:0,this.holgado=o&&e.escala>=.999&&o<s*420&&a<.03?this.holgado+1:0,this.mal>(i?2:6)?(this.mal=0,!o&&e.nivel===0&&r>this.media0*.9?(this.rendido=!0,e.escala=1,2):-1):i&&this.holgado>12?(this.holgado=0,1):0}};var Qg=[[.975,1.486,.3],[-.975,1.486,.3],[.955,-1.314,.37],[-.955,-1.314,.37]],zf=[[14684202,.45,.32,1,.03],[723983,.3,.4,.9,.12],[1382172,.4,.42,.9,.1],[526603,.2,.72,0,1],[263690,0,.05,1,0],[16777215,.05,.35,1,.06],[11901574,1,.3,0,1],[658190,.2,.35,1,.08],[10133933,1,.27,0,1],[15988218,1,.18,0,1],[9146262,1,.45,0,1],[16761856,.1,.35,1,.1],[1381914,0,.82,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1]],nC=`
attribute float pid;attribute float ao;uniform mat4 uMSombra;varying vec3 vN,vW,vP,vL,vS;varying float vA;flat varying int vI;
#ifdef RUEDA
attribute float giro;
#endif
#ifdef DIBUJO
varying vec2 vU;
#endif
void main(){vec3 p=position*ESC,n=normal;vI=int(pid+.5);vA=ao;vP=p;vL=n;
#ifdef RUEDA
if(vI!=11){float c=cos(giro),s=sin(giro);p.yz=mat2(c,s,-s,c)*p.yz;n.yz=mat2(c,s,-s,c)*n.yz;}
p=(instanceMatrix*vec4(p,1.)).xyz;{mat3 M=mat3(instanceMatrix);n=M*(n/vec3(dot(M[0],M[0]),dot(M[1],M[1]),dot(M[2],M[2])));}
#endif
#ifdef DIBUJO
vU=uv;
#endif
vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=mat3(modelMatrix)*n;vS=(uMSombra*vec4(vW+normalize(vN)*.12,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,iC=`
precision highp sampler2DShadow;
uniform samplerCube uCielo;uniform float uCieloK,uSombraK,uTexel;uniform sampler2DShadow uSombra;uniform vec3 uSol,uLuz,uPiso,uNorte,uAc,uCol[18],uEmi[18];uniform vec4 uMat[18];
varying vec3 vN,vW,vP,vL,vS;varying float vA;flat varying int vI;
#ifdef DIBUJO
uniform sampler2D uMap;varying vec2 vU;
#endif
float ln(float d){return clamp(.5-d/max(fwidth(d),1e-5),0.,1.);}
vec3 cie(vec3 d,float l){vec3 c=textureLod(uCielo,vec3(-d.x,d.yz),l).rgb*uCieloK;return mix(c,uPiso,smoothstep(.10+l*.03,-.10-l*.03+.0001,dot(d,uNorte)));}
float ggx(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(3.1416*d*d);}
void main(){
 if(vI>12){gl_FragColor=vec4(uEmi[vI],1.);return;}
 vec3 N=normalize(vN),V=normalize(cameraPosition-vW),c=uCol[vI];vec4 m=uMat[vI];if(!gl_FrontFacing)N=-N;float al=1.;
 #ifdef DIBUJO
 vec4 tx=texture2D(uMap,vU);if(tx.a<.02)discard;c=tx.rgb;al=tx.a;m=vec4(0.,.4,1.,.06);
 #else
 if(vI==0){float a=abs(vP.x),fr=ln(abs(a-.21)-.10)*smoothstep(.62,.66,vP.y)*step(.12,vL.y+step(vP.z,-1.5)*.4),t=vP.z*.86+vP.y*.62,lat=smoothstep(.55,.62,abs(vL.x)),z=(t+.98)/.17,b=ln(abs(fract(z)-.5)-.27)*step(0.,z)*step(z,3.)*ln(vP.y-.885);float k=max(fr,lat*b);c=mix(c,uAc,k);m.x*=1.-k*.8;}
 else if(vI<3){vec2 q=(abs(vL.y)>.6?vP.xz:abs(vL.x)>.6?vP.zy:vP.xy)*115.;float w=max(fwidth(q.x),fwidth(q.y));vec2 e=floor(q);float h=mod(e.x+e.y,4.)<2.?fract(q.x):fract(q.y);c*=1.+(smoothstep(0.,.5,h)*(1.-smoothstep(.5,1.,h))*2.2-.6)*(1.-smoothstep(.35,.9,w));}
 else if(vI==7){vec2 q=vP.xy*46.;q.x*=1.1547;q.y+=mod(floor(q.x),2.)*.5;q=abs(fract(q)-.5);float e=abs(max(q.x*1.5+q.y,q.y*2.)-1.);c*=mix(.35,1.6,1.-smoothstep(.0,.22,e));}
 #ifdef RUEDA
 else if(vI==12){float r=length(vP.yz),x=abs(vP.x),e=1.-smoothstep(.0,.0015+fwidth(r),abs(r-.326)-.0065);c=mix(c,vec3(1.,.75,0.),e*step(.12,x)*.95);if(r>.36){float s=1.-smoothstep(.0,.004+fwidth(x),abs(mod(x,.075)-.0375)-.004);c*=1.-.7*s*step(x,.13);}}
 #endif
 #endif
 float nv=max(abs(dot(N,V)),.02),nl=max(dot(N,uSol),0.),s=1.;
 if(uSombraK>0.&&vS.x>0.&&vS.x<1.&&vS.y>0.&&vS.y<1.){float z=vS.z-.0004;s=mix(1.,(texture(uSombra,vec3(vS.xy+vec2(uTexel,0.),z))+texture(uSombra,vec3(vS.xy-vec2(uTexel,0.),z)))*.5,uSombraK);}
 vec3 L=uLuz*nl*s*mix(1.,vA,.35),H=normalize(V+uSol),R=reflect(-V,N),f0=mix(vec3(.04),c,m.x),df=c*(1.-m.x);float nh=max(dot(N,H),0.),vh=max(dot(V,H),0.);
 vec4 r=m.y*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a4=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;vec2 ab=vec2(-1.04,1.04)*a4+r.zw;float a=m.y*m.y,lo=max(0.,log2(1000.*a));
 vec3 col=df*(cie(N,8.3)*vA+L)+cie(R,lo)*(f0*ab.x+ab.y)*mix(vA,1.,.12)+L*ggx(nh,max(a,.02))*(f0+(1.-f0)*pow(1.-vh,5.))*.25/mix(1.,nv*.5+.5,m.y);
 if(m.z>0.){float f=(.04+.96*pow(1.-nv,5.))*m.z,g=smoothstep(.05,.75,vA);col=col*(1.-f)+cie(R,max(0.,log2(1.+1000.*m.w*m.w)))*f*g+L*min(ggx(nh,.02),60.)*(.04+.96*pow(1.-vh,5.))*.25*m.z;}
 col+=uEmi[vI];gl_FragColor=vec4(col,al);}`;function kf(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Cr(i);return s.colorSpace=fn,s.anisotropy=4,s}var Gr;function Vg(){if(Gr)return Gr;Gr={};let n=window.COCHE,t=Uint8Array.from(atob(n.d),e=>e.charCodeAt(0)).buffer;window.COCHE=null;for(let e of["cuerpo","rueda","rotulo","dorsal"]){let i=n.c[e],s=new xa(new Int16Array(t,i.p,i.v*4),4),r=new xa(new Int8Array(t,i.n,i.v*4),4),a=i.b===2?Uint16Array:Uint32Array,o=i.u===void 0?null:new pe(new Float32Array(t,i.u,i.v*2),2),l=[new Bs(s,3,0,!0),new Bs(s,1,3,!1),new Bs(r,3,0,!0),new Bs(r,1,3,!0)];Gr[e]=[[i.x,i.i,i.ci],[i.y,i.l,i.cl]].map(([c,u,d])=>{let h=new be;return h.setAttribute("position",l[0]),h.setAttribute("pid",l[1]),h.setAttribute("normal",l[2]),h.setAttribute("ao",l[3]),o&&h.setAttribute("uv",o),h.setIndex(new pe(new a(t,c,u),1)),d&&(h.addGroup(0,d,0),h.addGroup(d,u-d,1)),h.boundingSphere=new Pn(new k,4),h})}return Gr.e=n.c.e,Gr.w=n.c.w,Gr}var sC=`
attribute float pid;attribute float ao;varying vec3 vN,vV;varying float vA;flat varying int vI;
#ifdef DIBUJO
varying vec2 vU;
#endif
void main(){vec3 p=position*ESC,n=normal;vI=int(pid+.5);vA=ao;
#ifdef RUEDA
p=(instanceMatrix*vec4(p,1.)).xyz;{mat3 M=mat3(instanceMatrix);n=M*(n/vec3(dot(M[0],M[0]),dot(M[1],M[1]),dot(M[2],M[2])));}
#endif
#ifdef DIBUJO
vU=uv;
#endif
vec4 w=modelViewMatrix*vec4(p,1.);vV=w.xyz;vN=normalMatrix*n;gl_Position=projectionMatrix*w;}`,rC=`
uniform vec3 c;uniform float a;varying vec3 vN,vV;varying float vA;flat varying int vI;
#ifdef DIBUJO
uniform sampler2D uMap;varying vec2 vU;
#endif
void main(){
#ifdef DIBUJO
 vec4 tx=texture2D(uMap,vU);if(tx.a<.5)discard;gl_FragColor=vec4(mix(c*.12,vec3(1.15),tx.r),.92*a);
#else
 if(vI>12){gl_FragColor=vec4(mix(c,vec3(1.),.6)*2.2,.9*a);return;}
 vec3 N=normalize(vN),V=normalize(-vV),L=normalize(vec3(.35,.8,.5));if(!gl_FrontFacing)N=-N;
 float f=pow(1.-clamp(abs(dot(N,V)),0.,1.),2.2),d=.30+.70*max(dot(N,L),0.),h=pow(max(dot(reflect(-V,N),L),0.),22.);
 float k=vI==0?1.:vI<3?.24:vI==3?.15:vI==4?.06:vI==7?.12:vI==12?.14:.8;
 vec3 base=(vI==5||(vI>7&&vI<11))?mix(c,vec3(1.),.55):c;
 gl_FragColor=vec4(base*k*d*mix(.45,1.,vA)*1.15+c*f*1.25+vec3(h*.55),min(1.,.55+.35*f+.3*h)*a);
#endif
}`;function Jg(){let n=Vg(),t=new rn,e={c:{value:new Bt},a:{value:1}},i={value:null};t.position.set(0,-.46,-.086);let s=(g,v)=>new xe({vertexShader:sC,fragmentShader:rC,uniforms:{...e,uMap:i},defines:{ESC:n.e.toFixed(4),...g},transparent:!0,depthWrite:!1,toneMapped:!1,...v}),r=(g,v)=>(g.renderOrder=v,g.frustumCulled=!1,t.add(g),g),a=new $t,o=new Ze,l=new Qn,c=new k,u=new k,d=(g,v)=>{let p=new Ts(n.rueda[1],g,4);return Qg.forEach(([m,x,_],b)=>p.setMatrixAt(b,a.compose(c.set(m,.375,x),o.setFromEuler(l.set(0,m<0?Math.PI:0,0)),u.set(_/n.w,1,1)))),r(p,v)};r(new ee(n.cuerpo[1],s({},{colorWrite:!1,depthWrite:!0,side:_e})),43),d(s({RUEDA:1},{colorWrite:!1,depthWrite:!0,side:_e}),43),r(new ee(n.cuerpo[1],s({},{side:_e})),44),d(s({RUEDA:1},{side:_e}),44);let h=r(new ee(n.dorsal[1],s({DIBUJO:1})),45),f=null;return{root:t,uniforms:e,dorsal(g){g!==f&&(f=g,h.visible=!!g,g&&(i.value?.dispose(),i.value=kf(256,256,v=>{v.fillStyle="#fff",v.beginPath(),v.arc(128,128,122,0,7),v.fill(),v.lineWidth=10,v.strokeStyle="#111",v.beginPath(),v.arc(128,128,110,0,7),v.stroke(),v.fillStyle="#111",v.font='italic 900 160px Titulos,"Arial Black",Arial,sans-serif',v.textAlign="center",v.textBaseline="middle",v.fillText(String(g),124,138,190)})))}}}function Wg(){let n=Vg(),t=new rn,e=new rn;e.position.set(0,-.46,-.086),t.add(e);let i={value:new Bt(1,1,1)},s={value:zf.map(E=>new Bt(E[0]))},r={value:zf.map(E=>new ye(E[1],E[2],E[3],E[4]))},a={value:zf.map(()=>new Bt(0,0,0))},o=a.value,l=(E={},R={},D={})=>new xe({vertexShader:nC,fragmentShader:iC,uniforms:{...zt,uAc:i,uCol:s,uMat:r,uEmi:a,...D},defines:{ESC:n.e.toFixed(4),...E},...R}),c=(E,R,D=-1,P=e)=>{let U=new ee(E[1],R);return U.renderOrder=D,U.frustumCulled=!1,U.geos=E,P.add(U),U},u=c(n.cuerpo,[l(),l({},{side:_e})]),d={value:kf(1024,152,(E,R,D)=>{E.clearRect(0,0,R,D),E.fillStyle="#fff",E.font='italic 900 132px Titulos,"Arial Black",Arial,sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText("BERGA-MANIA",R/2,D/2+8,R-20)})},h={value:null},f={transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2},g=c(n.rotulo,l({DIBUJO:1},f,{uMap:d}),1),v=c(n.dorsal,l({DIBUJO:1},f,{uMap:h}),1),p=new os(new Float32Array(4),1).setUsage(Ca);for(let E of n.rueda)E.setAttribute("giro",p);let m=new Ts(n.rueda[1],l({RUEDA:1},{side:_e}),4);m.geos=n.rueda,m.renderOrder=-1,m.frustumCulled=!1,m.instanceMatrix.setUsage(Ca),e.add(m);let x=new xe({transparent:!0,depthWrite:!1,blending:Jn,side:_e,toneMapped:!1,uniforms:{k:{value:0},t:{value:0}},vertexShader:"varying vec2 v;uniform float k,t;void main(){v=uv;vec3 p=position;p.xy*=1.+.25*sin(t*70.+p.z*9.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;uniform float k;void main(){float a=pow(clamp(1.-v.y,0.,1.),1.4);vec3 c=mix(vec3(1.,.32,.05),vec3(.25,.55,1.),1.-smoothstep(.0,.35,v.y));gl_FragColor=vec4(c*a*k*3.2,1.);}"}),_=[-1,1].map(E=>{let R=new Mi(.012,.062,1,12,6,!0);R.translate(0,.5,0),R.rotateX(-Math.PI/2);let D=new ee(R,x);return D.position.set(E*.115,.405,-2.06),D.visible=!1,D.renderOrder=46,e.add(D),D}),b=new $t,S=new Ze,M=new Qn,A=new k,y=new k,I=[0,0,0,0],B=[u,g,v,m],F=!1;o[16].setRGB(.87,.92,1).multiplyScalar(4);let O={root:t,body:e,detalle(E){if(E!==F){F=E;for(let R of B)R.geometry=R.geos[E?0:1]}},viste(E,R,D){let P=new Bt(E),U=.3*P.r+.59*P.g+.11*P.b,z=D?new Bt(D):U>.42?new Bt(789777):new Bt(16053492);s.value[0].copy(P),i.value.copy(z),s.value[5].copy(z),h.value?.dispose(),h.value=kf(256,256,(L,J,nt)=>{L.clearRect(0,0,J,nt),L.fillStyle="#fff",L.beginPath(),L.arc(128,128,122,0,7),L.fill(),L.lineWidth=10,L.strokeStyle="#111",L.beginPath(),L.arc(128,128,110,0,7),L.stroke(),L.fillStyle="#111",L.font='italic 900 160px Titulos,"Arial Black",Arial,sans-serif',L.textAlign="center",L.textBaseline="middle",L.fillText(String(R),124,138,190)})},calor:0,mueve(E,R,D){let P=0;for(let L=0;L<4;L++){let J=(E.comp?.[L]??.06)-.06,nt=Math.max(-.075,Math.min(.045,J)),[rt,Mt,G]=Qg[L],V=Math.sign(rt);P+=(J-nt)/4,I[L]=(I[L]+(L<2?E.vel:E.brake>.3&&E.dr>.4?E.vel*.25:E.vel*(1+(E.dr||0)*.5))*R/.375)%6.28318,p.array[L]=I[L]*V,m.setMatrixAt(L,b.compose(A.set(rt,.375+nt,Mt),S.setFromEuler(M.set(0,(L<2?-E.delta:0)+(V<0?Math.PI:0),0)),y.set(G/n.w,1,1)))}p.needsUpdate=m.instanceMatrix.needsUpdate=!0,e.position.y=-.46+Math.max(-.02,Math.min(.12,P)),this.calor=Math.max(0,Math.min(1,this.calor+(E.brake*Math.min(1,E.vel/40)*1.6-.55)*R)),o[10].setRGB(1,.07,.005).multiplyScalar(this.calor*this.calor*5);let U=E.brake>.1?1:0,z=E.boost||0;o[13].setRGB(1,.07,.03).multiplyScalar(1.3+U*4.2),o[14].setRGB(1,.1,.05).multiplyScalar(.1+U*3.4),o[15].setRGB(1,.07,.03).multiplyScalar(.7+U*3),o[17].setRGB(1,.4,.1).multiplyScalar(z*5),x.uniforms.k.value=z,x.uniforms.t.value=D%100;for(let L of _)L.visible=z>.02,L.scale.set(1,1,(.35+.75*z)*(1+.22*Math.sin(D*91+L.position.x*9)))}};return O.viste("#e0102a",1),O}var Ei=()=>new k,Ke=Math.random;function aC(){let n=9,t=()=>(n=n*16807%2147483647)/2147483647,e=128;return ri(e*2,e*2,(i,s,r)=>{let a=i.createImageData(s,r),o=Array.from({length:4096},t),l=(c,u)=>{let d=Math.floor(c),h=Math.floor(u),f=c-d,g=u-h,v=f*f*(3-2*f),p=g*g*(3-2*g),m=(x,_)=>o[(x&63)+(_&63)*64];return(m(d,h)*(1-v)+m(d+1,h)*v)*(1-p)+(m(d,h+1)*(1-v)+m(d+1,h+1)*v)*p};for(let c=0;c<4;c++)for(let u=0;u<e;u++)for(let d=0;d<e;d++){let h=(d+.5)/e-.5,f=(u+.5)/e-.5,g=Math.hypot(h,f),v=l(h*6+c*13+20,f*6+20)*.5+l(h*13+c*7+20,f*13+30)*.3+l(h*27+40,f*27+c*11+20)*.2,p=Math.max(0,Math.min(1,(.47-g-(v-.5)*.34)/.3))*Math.max(0,Math.min(1,(.485-g)/.12)),m=(((c>>1)*e+u)*s+(c&1)*e+d)*4,x=255*Math.min(1,.62+.5*v-f*.42);a.data[m]=a.data[m+1]=a.data[m+2]=x,a.data[m+3]=255*p*p*(3-2*p)}i.putImageData(a,0,0)},{srgb:!1,rep:!1,aniso:1})}function Kg(n){let e=new Float32Array(900),i=new Float32Array(300*4),s=new Float32Array(300*3),r=Array.from({length:300},()=>({v:0,vida:1,p:Ei(),d:Ei(),s0:1,s1:3,a:.5,r:0,g:0})),a=Ca,o=(V,j)=>new pe(V,j).setUsage(a),l=new Pn(Ei(),1e9),c=0,u=0,d=new be;d.setAttribute("position",o(e,3)),d.setAttribute("dat",o(i,4)),d.setAttribute("col",o(s,3)),d.boundingSphere=l;let h=new xe({transparent:!0,depthWrite:!1,uniforms:{t:{value:aC()},luz:{value:1},alto:{value:800},tope:{value:512}},vertexShader:"attribute vec4 dat;attribute vec3 col;varying vec4 k;varying vec2 q;varying vec3 c;uniform float alto,tope,luz;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float a=dat.y*smoothstep(1.4,5.,-p.z);k=vec4(sin(dat.z),cos(dat.z),a,0.);q=vec2(mod(dat.w,2.),floor(dat.w*.5));c=col*luz;gl_Position=a<.004?vec4(2.,2.,2.,1.):projectionMatrix*p;gl_PointSize=min(tope,dat.x*alto*projectionMatrix[1][1]/-p.z);}",fragmentShader:"uniform sampler2D t;varying vec4 k;varying vec2 q;varying vec3 c;void main(){vec2 u=gl_PointCoord-.5;u=mat2(k.y,k.x,-k.x,k.y)*u;if(max(abs(u.x),abs(u.y))>.5)discard;vec4 x=texture2D(t,(u+.5+q)*.5);gl_FragColor=vec4(c*x.rgb,x.a*k.z);}"}),f=new Ao(d,h);f.renderOrder=50,f.frustumCulled=!1,n.add(f);let g=(V,j,lt,Z,at,yt,ot)=>{let Ot=r[c];Ot.p.copy(V),Ot.d.copy(j),Ot.s0=lt,Ot.s1=Z,Ot.vida=Ot.v=at,Ot.a=yt,Ot.r=Ke()*6.3,Ot.g=(Ke()-.5)*1.4,s[c*3]=ot[0],s[c*3+1]=ot[1],s[c*3+2]=ot[2],i[c*4+3]=Math.floor(Ke()*4),c=(c+1)%300,u=1},v=220,p=new Float32Array(v*6),m=new Float32Array(v*6),x=Array.from({length:v},()=>({v:0,vida:1,p:Ei(),d:Ei()})),_=0,b=0,S=new be;S.setAttribute("position",o(p,3)),S.setAttribute("color",o(m,3)),S.boundingSphere=l;let M=new go(S,new ya({vertexColors:!0,transparent:!0,blending:Jn,depthWrite:!1,toneMapped:!1}));M.frustumCulled=!1,M.renderOrder=51,n.add(M);let A=420,y=new Float32Array(A*48),I=new Float32Array(A*16),B=new Uint32Array(A*24),F=[0,1,2,3].map(V=>({n:0,on:0,a:Ei(),b:Ei(),f:0,base:V*A}));for(let V=0;V<A*4;V++)B.set([V*4,V*4+1,V*4+2,V*4+1,V*4+3,V*4+2],V*6);let O=new be,E=o(y,3),R=o(I,1);O.setAttribute("position",E),O.setAttribute("al",R),O.setIndex(new pe(B,1)),O.boundingSphere=l;let D=new ee(O,new xe({transparent:!0,depthWrite:!1,side:_e,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.010,.010,.013,a);}"}));D.frustumCulled=!1,D.renderOrder=42,n.add(D);let P=Ei(),U=Ei(),z=Ei(),L=Ei(),J=[.82,.81,.8],nt=[.86,.62,.45],rt=0,Mt=1;return R.onUpload(()=>{Mt=0}),{tema(V){h.uniforms.luz.value=V.faros?.3:1,nt=V.polvo.map(j=>j*j)},limpia(){for(let V of r)V.v=0;for(let V of x)V.v=0;u=b=1,rt&&(I.fill(0),R.clearUpdateRanges(),R.needsUpdate=!0,Mt=1,rt=0);for(let V of F)V.on=0},marca(V,j,lt,Z,at,yt){let ot=F[V];if(at<.05){ot.on=0;return}z.copy(j).addScaledVector(Z,yt).addScaledVector(lt,.02),L.copy(j).addScaledVector(Z,-yt).addScaledVector(lt,.02);let Ot=ot.a.distanceToSquared(z);if(!ot.on||Ot>60){ot.on=1,ot.a.copy(z),ot.b.copy(L),ot.f=at;return}if(Ot<.5)return;let Wt=(ot.base+ot.n)*4;ot.n=(ot.n+1)%A,ot.a.toArray(y,Wt*3),ot.b.toArray(y,Wt*3+3),z.toArray(y,Wt*3+6),L.toArray(y,Wt*3+9),I[Wt]=I[Wt+1]=ot.f*.62,I[Wt+2]=I[Wt+3]=at*.62,ot.a.copy(z),ot.b.copy(L),ot.f=at,E.addUpdateRange(Wt*3,12),Mt||R.addUpdateRange(Wt,4),E.needsUpdate=R.needsUpdate=!0,rt=1},humo(V,j,lt,Z,at){P.copy(j).multiplyScalar(.16+Ke()*.12).addScaledVector(lt,.8+Ke()*1.6),P.x+=(Ke()-.5)*2.2,P.z+=(Ke()-.5)*2.2,g(U.copy(V).addScaledVector(lt,.18),P,.5+Ke()*.35,2.6+Ke()*2.4*Z,.55+Ke()*.7,.34*Z,at?nt:J)},golpe(V,j,lt,Z){for(let at=0;at<12*Z;at++)P.set(Ke()-.5,Ke()*.25,Ke()-.5).multiplyScalar(9*Z).addScaledVector(lt,.25+Ke()*.2).addScaledVector(j,1),g(V,P,.5,2.4+2*Z,.5+Ke()*.5,.3,nt)},chispa(V,j,lt,Z){let at=Math.ceil(9*Z);b=1;for(let yt=0;yt<at;yt++){let ot=x[_];_=(_+1)%v,ot.p.copy(V),ot.d.copy(lt).multiplyScalar(.45+Ke()*.45).addScaledVector(j,2+Ke()*7),ot.d.y+=Ke()*6,ot.d.x+=(Ke()-.5)*6,ot.d.z+=(Ke()-.5)*6,ot.v=ot.vida=.18+Ke()*.4}},paso(V,j){if(h.uniforms.alto.value=j*.5,h.uniforms.tope.value=Math.min(1e3,j*.6),u){let lt=0,Z=Math.exp(-2.4*V);for(let at=0;at<300;at++){let yt=r[at];if(yt.v<=0){i[at*4+1]=0;continue}lt++,yt.v-=V;let ot=1-Math.max(0,yt.v)/yt.vida;yt.d.multiplyScalar(Z),yt.d.y+=.9*V,yt.p.addScaledVector(yt.d,V),yt.r+=yt.g*V,e[at*3]=yt.p.x,e[at*3+1]=yt.p.y,e[at*3+2]=yt.p.z,i[at*4]=yt.s0+(yt.s1-yt.s0)*Math.sqrt(ot),i[at*4+1]=yt.v>0?yt.a*Math.min(1,ot*7)*(1-ot)*(1-ot*.3):0,i[at*4+2]=yt.r}d.attributes.position.needsUpdate=d.attributes.dat.needsUpdate=d.attributes.col.needsUpdate=!0,u=lt}if(f.visible=u>0,b){let lt=0;for(let Z=0;Z<v;Z++){let at=x[Z],yt=Z*6;if(at.v<=0){m[yt]=m[yt+1]=m[yt+2]=0;continue}lt++,at.v-=V,at.d.y-=22*V,at.p.addScaledVector(at.d,V);let ot=Math.max(0,at.v/at.vida);p[yt]=at.p.x,p[yt+1]=at.p.y,p[yt+2]=at.p.z,p[yt+3]=at.p.x-at.d.x*.022,p[yt+4]=at.p.y-at.d.y*.022,p[yt+5]=at.p.z-at.d.z*.022,m[yt]=5*ot,m[yt+1]=2.6*ot*ot,m[yt+2]=.7*ot*ot*ot}S.attributes.position.needsUpdate=S.attributes.color.needsUpdate=!0,b=lt}M.visible=b>0,D.visible=rt>0}}}var de={steer:0,gas:0,brake:0,digital:!0,visto:!1,sin:!1,nombre:"",pad:null,m:null},Hn=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,Qr=(n,t,e)=>n<t?t:n>e?e:n,qi=[],za={},sr={x:0,b:0},Jf=n=>qi.push(n),we=(n,t)=>{let e=n.buttons[t];return e===void 0?0:typeof e=="number"?e:e.value||(e.pressed?1:0)},li=(n,t)=>n.axes[t]||0,Xg={},ah=(n,t,e)=>{let i=li(n,t),s=n.index+":"+t;return Math.abs(i)>.02&&(Xg[s]=1),Math.max(we(n,e),Xg[s]?(i+1)/2:0)};function Qf(n){let t=/054c|sony|playstation|dualshock|dualsense|^wireless controller/i.test(n.id||"");if(n.mapping!=="standard"&&t&&n.axes.length>=10){let e=li(n,9),i=e>1.05||e<-1.05||e===0?-1:Math.round((e+1)*3.5),s=(...r)=>r.includes(i)?1:0;return{x:li(n,0),y:li(n,1),gas:ah(n,4,7),freno:ah(n,3,6),equis:we(n,1),o:we(n,2),cuadrado:we(n,0),triangulo:we(n,3),l1:we(n,4),r1:we(n,5),opciones:we(n,9),arriba:s(0,1,7),der:s(1,2,3),abajo:s(3,4,5),izq:s(5,6,7)}}return n.mapping!=="standard"&&t&&n.axes.length>=6?{x:li(n,0),y:li(n,1),gas:ah(n,5,7),freno:ah(n,2,6),equis:we(n,0),o:we(n,1),cuadrado:we(n,3),triangulo:we(n,2),l1:we(n,4),r1:we(n,5),opciones:we(n,9),arriba:li(n,7)<-.5?1:0,abajo:li(n,7)>.5?1:0,izq:li(n,6)<-.5?1:0,der:li(n,6)>.5?1:0}:{x:li(n,0),y:li(n,1),gas:we(n,7),freno:we(n,6),equis:we(n,0),o:we(n,1),cuadrado:we(n,2),triangulo:we(n,3),l1:we(n,4),r1:we(n,5),opciones:we(n,9),arriba:we(n,12),abajo:we(n,13),izq:we(n,14),der:we(n,15)}}var Vf=n=>Math.abs(n.x)>.3||Math.abs(n.y)>.3||n.gas>.2||n.freno>.2||n.equis||n.o||n.cuadrado||n.triangulo||n.opciones||n.arriba||n.abajo||n.izq||n.der||n.r1||n.l1,kr=-1,oC={},Yo={};function lC(){if(de.sin)return[];try{let n=navigator.getGamepads?navigator.getGamepads():[],t=[];for(let e of n)e&&e.connected!==!1&&e.buttons.length>5&&t.push(e);return t}catch{return de.sin=!0,qi.push("sinmando"),[]}}var cC=[["equis","ok"],["o","o"],["cuadrado","cuadrado"],["triangulo","triangulo"],["opciones","pausa"],["r1","r1"],["l1","l1"]],uC=["arriba","abajo","izq","der"];typeof addEventListener<"u"&&(addEventListener("gamepadconnected",n=>{qi.push("conectado"),de.nombre=n.gamepad.id}),addEventListener("gamepaddisconnected",n=>{n.gamepad.index===kr&&(kr=-1,qi.push("desconectado"))}),addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"){(n.code==="Enter"||n.code==="Escape")&&n.target.blur();return}if(n.ctrlKey||n.metaKey||n.altKey)return;let t=n.code;/^(Arrow|Space|Backspace|Tab$)/.test(t)&&n.preventDefault(),n.repeat||(za[t]=1);let e={ArrowUp:"arriba",ArrowDown:"abajo",ArrowLeft:"izq",ArrowRight:"der",KeyW:"arriba",KeyS:"abajo",KeyA:"izq",KeyD:"der"}[t]||!n.repeat&&{Enter:"enter",NumpadEnter:"enter",Space:"espacio",KeyR:"reinicia",Delete:"reinicia",Backspace:"borra",Escape:"escape",KeyP:"pausa",KeyC:"camara",KeyM:"mudo",KeyF:"pantalla",KeyQ:"antes",KeyE:"despues",KeyN:"anade",KeyZ:"deshace"}[t];e&&qi.push(e)}),addEventListener("keyup",n=>{za[n.code]=0}),addEventListener("blur",()=>{for(let n in za)za[n]=0}));function qg(n,t,e,i){let s=null,r=l=>{let c=n.getBoundingClientRect(),u=l.clientX-c.left-c.width/2;sr.x=Math.abs(u)<8?0:Qr(Math.sign(u)*(Math.abs(u)-8)/38,-1,1),t.style.transform=`translateX(${Qr(u,-c.width*.34,c.width*.34)}px)`,n.classList.add("on")},a=l=>{l.pointerId===s&&(s=null,sr.x=0,t.style.transform="",n.classList.remove("on"))},o=["pointerup","pointercancel","lostpointercapture"];n.addEventListener("pointerdown",l=>{l.preventDefault(),s=l.pointerId,n.setPointerCapture(s),i(),r(l)}),n.addEventListener("pointermove",l=>{l.pointerId===s&&r(l)});for(let l of o)n.addEventListener(l,a);e.addEventListener("pointerdown",l=>{l.preventDefault(),e.setPointerCapture(l.pointerId),sr.b=1,e.classList.add("on")});for(let l of o)e.addEventListener(l,()=>{sr.b=0,e.classList.remove("on")})}var jo=(n,t)=>za[n]||za[t]?1:0;function Yg(n){let t=jo("ArrowRight","KeyD")-jo("ArrowLeft","KeyA"),e=!0,i=jo("ArrowUp","KeyW"),s=Math.max(jo("ArrowDown","KeyS"),jo("Space"),sr.b);sr.x&&(t=sr.x,e=!1),Hn&&!i&&(i=sr.b?0:1);let r=lC(),a=null,o=null;if(de.pad=de.m=null,r.length){for(let v of r){let p=Qf(v);Vf(p)&&(kr<0||v.index!==kr&&!r.some(m=>m.index===kr&&Vf(Qf(m))))&&(kr=v.index),v.index===kr&&(a=v,o=p)}o||(a=r[0],o=Qf(a)),de.pad=a,de.m=o,de.nombre=a.id,Vf(o)&&(de.visto=!0);let l=.08,c=Math.abs(o.x);c>l&&(t=Math.sign(o.x)*Math.min(1,(c-l)/(.8-l)),e=!1),(o.izq||o.der)&&(t=(o.der?1:0)-(o.izq?1:0),e=!0);let u=v=>v<.06?0:Math.min(1,(v-.06)/.7),d=u(o.gas),h=u(o.freno);Hn&&(d||h||c>l)&&(i=0),i=Math.max(i,d),s=Math.max(s,h);let f=oC[a.index]||={};for(let[v,p]of cC){let m=o[v]>.5;m&&!f[v]&&qi.push(p),f[v]=m}let g={arriba:o.arriba||o.y<-.6,abajo:o.abajo||o.y>.6,izq:o.izq||o.x<-.6,der:o.der||o.x>.6};for(let v of uC){if(!g[v]){Yo[v]=0;continue}let p=Yo[v]||0;p?(Yo[v]=p-n)<=0&&(qi.push(v),Yo[v]=.11):(qi.push(v),Yo[v]=.42)}}return de.steer=Qr(t,-1,1),de.gas=Qr(i,0,1),de.brake=Qr(s,0,1),de.digital=e,qi.length?qi.splice(0):hC}var hC=[];function jg(n,t){try{de.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:Qr(n,0,1),weakMagnitude:Qr(n*.7,0,1)})?.catch?.(()=>{})}catch{}}var Zg=()=>/054c|sony|playstation|dualshock|dualsense|wireless controller/i.test(de.nombre),Yi=()=>/045e|xbox|xinput/i.test(de.nombre);var lp={};Zp(lp,{_estado:()=>op,ambiente:()=>rp,beep:()=>ln,burst:()=>Zi,cae:()=>jf,cambia:()=>Zf,control:()=>ip,creditos:()=>qf,elige:()=>tp,engine:()=>As,fanfare:()=>sA,golpe:()=>Yf,llega:()=>sp,musica:()=>uh,pasa:()=>ka,reg:()=>Jr,reinicia:()=>ch,remate:()=>np,tic:()=>ep,toggleMute:()=>ap,turbo:()=>$f,unlock:()=>rr,victoria:()=>el});var Ee,oh,Zo=!1,Xf,tl,lh=!1,Zt=null,jn=(n,t=oh)=>{let e=Ee.createGain();return e.gain.value=n,e.connect(t),e},nA=(n,t,e)=>{let i=Ee.createOscillator();return i.type=n,i.frequency.value=t,i.connect(e),i.start(),i},Wf;function $o(n=1){let t=Ee.createBufferSource();return t.buffer=Wf,t.loop=!0,t.playbackRate.value=n,t.start(0,Math.random()),t}var ji=(n,t,e,i)=>{let s=Ee.createBiquadFilter();return s.type=n,s.frequency.value=t,s.Q.value=e,s.connect(i),s},qf=" Neum\xE1ticos y golpes: grabaciones libres (CC0) de Landeplage y Kenney; motor y m\xFAsica, hechos para el juego.",Jr={l:null,t:0},gs=(n,...t)=>Jr.l?(Jr.l.push([Jr.t,n,...t]),!0):!1;function rr(){if(Jr.l)return;if(Ee){Ee.state!=="running"&&Ee.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ee=new n({latencyHint:"interactive"});let t=Ee.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,t.connect(Ee.destination),oh=jn(Zo?0:.8,t),Wf=Ee.createBuffer(1,Ee.sampleRate*2,Ee.sampleRate);let e=Wf.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;fC();let i=window.SONIDO;if(i){tl=i.i;let s=Uint8Array.from(atob(i.d),r=>r.charCodeAt(0)).buffer;new Promise((r,a)=>{Ee.decodeAudioData(s,r,a)?.then?.(r,a)}).then(r=>{Xf=r,dC()}).catch(()=>{})}}var $g=(n,t)=>{let e=Ee.createBufferSource(),[i,s]=tl[n];return e.buffer=Xf,e.loop=!0,e.loopStart=i,e.loopEnd=i+s,e.connect(t),e.start(0,i+Math.random()*s),e};function dC(){let n=jn(0),t=ji("lowpass",9e3,.3,n),e=ji("peaking",180,.8,t);e.gain.value=3,Zt={sal:n,tono:t,on:[],off:[],rpm:1300,gas:0};for(let i in tl)if(/^[ab]\d/.test(i)){let s=jn(0,e);(i[0]==="a"?Zt.on:Zt.off).push({r:+i.slice(1),g:s,s:$g(i,s)})}Zt.on.sort((i,s)=>i.r-s.r),Zt.off.sort((i,s)=>i.r-s.r),Zt.goma=jn(0),Zt.gomaF=ji("bandpass",1300,.5,Zt.goma),Zt.gomaS=$g("goma",Zt.gomaF),Zt.gomaS.connect(Zt.goma),Zt.viento=jn(0),$o(.5).connect(Zt.vientoF=ji("bandpass",500,.5,Zt.viento)),Zt.muro=jn(0);{let i=ji("bandpass",1900,.7,Zt.muro);$o(.8).connect(i);let s=ji("bandpass",620,2.5,Zt.muro);$o(.33).connect(s)}Zt.rodar=jn(0),$o(.22).connect(ji("lowpass",260,.4,Zt.rodar)),lh=!0}var Vr=(n,t,e)=>n<t?t:n>e?e:n;function As(n){if(gs("engine",n)||!lh)return;let t=Ee.currentTime,e=(o,l,c=.04)=>o.setTargetAtTime(l,t,c);if(!n){e(Zt.sal.gain,0,.09);for(let o of[Zt.goma,Zt.viento,Zt.muro,Zt.rodar])e(o.gain,0,.06);return}let s=1300+(n.parado?n.gas?.62+.05*Math.sin(t*31):.05:Vr(n.rpm||0,0,1))*7600;n.v<3&&!n.parado&&(s=Math.max(s,1300+2600*n.gas)),Zt.rpm+=(s-Zt.rpm)*.35,Zt.gas+=((n.cambio>0?.12:n.gas)-Zt.gas)*.3,s=Zt.rpm;for(let[o,l]of[[Zt.on,Math.sqrt(Zt.gas)],[Zt.off,Math.sqrt(1-Zt.gas)*.75]])for(let c=0;c<o.length;c++){let u=o[c],d=o[c+1],h=o[c-1],f=0;s>=u.r&&(!d||s<d.r)?f=d?Math.cos((s-u.r)/(d.r-u.r)*Math.PI/2):1:s<u.r&&(!h||s>=h.r)&&(f=h?Math.sin((s-h.r)/(u.r-h.r)*Math.PI/2):1),e(u.g.gain,f*l,.025),e(u.s.playbackRate,Vr(s/u.r,.5,2),.025)}e(Zt.sal.gain,.34+.22*Zt.gas+.08*s/9e3),e(Zt.tono.frequency,3200+7e3*Zt.gas);let r=Vr(n.chirria||0,0,1);e(Zt.goma.gain,r>.12?.16+.36*r:0,.05),e(Zt.gomaS.playbackRate,.82+.16*r+.12*Vr(n.v/80,0,1),.08);let a=Vr(n.v/95,0,1.2);e(Zt.viento.gain,a*a*.3+(n.aire?.06:0),.1),e(Zt.vientoF.frequency,350+900*a,.1),e(Zt.rodar.gain,n.aire?0:a*.3,.06),e(Zt.muro.gain,n.raspa>.5&&n.v>5?.28+.25*a:0,.03)}var iA=(n,t,e=1)=>{if(!lh)return;let i=Ee.createBufferSource();i.buffer=Xf,i.playbackRate.value=e,i.connect(jn(t)),i.start(0,tl[n][0],tl[n][1])},Yf=n=>{gs("golpe",n)||(iA("golpe",.5+.7*n,1.15-.4*n),Zi(700,.18,.25*n,200))},jf=n=>{gs("cae",n)||(iA("golpe",.35+.6*n,.62),Zi(140,.22,.32*n,60))},Zf=()=>{gs("cambia")||Zi(260,.09,.16,900)},$f=()=>{if(!gs("turbo")&&(Zi(420,1,.42,3600),Ee)){let n=Ee.currentTime,t=jn(0),e=nA("sawtooth",90,ji("lowpass",900,2,t));t.gain.setValueAtTime(1e-4,n),t.gain.exponentialRampToValueAtTime(.16,n+.06),t.gain.exponentialRampToValueAtTime(.001,n+.8),e.frequency.exponentialRampToValueAtTime(320,n+.5),e.stop(n+.9)}};function ln(n=660,t=.15,e="square",i=.18,s=0){if(gs("beep",n,t,e,i,s)||!Ee)return;let r=Ee.currentTime+s,a=jn(0),o=nA(e,n,a);a.gain.setValueAtTime(i,r),a.gain.exponentialRampToValueAtTime(.001,r+t),o.stop(r+t+.05)}function Zi(n,t,e,i=0){if(!Ee)return;let s=Ee.currentTime,r=jn(e),a=ji("bandpass",n,1,r),o=$o();i&&a.frequency.exponentialRampToValueAtTime(i,s+t),o.connect(a),r.gain.exponentialRampToValueAtTime(.001,s+t),o.stop(s+t+.05)}var ka=()=>ln(620,.05,"triangle",.1),tp=()=>{ln(520,.06,"triangle",.14),ln(780,.09,"triangle",.14,.05)},ch=()=>{gs("reinicia")||Zi(1800,.16,.22,420)},ep=n=>{if(gs("tic",n))return;let t=[0,2,4,7,9][n%5]+12*Math.floor(n/5%2),e=294*Math.pow(2,t/12);ln(e,.16,"triangle",.2),ln(e*2,.08,"square",.035),Zi(240,.12,.3,90)},np=()=>{[294,370,440,587].forEach((n,t)=>ln(n,.5,"triangle",.16,t*.05)),Zi(160,.3,.35,60)},ip=(n,t)=>{let e=587*Math.pow(2,n*2/12);ln(e,.1,"triangle",.22),ln(e*(t?1.5:.75),.2,"triangle",.22,.09)},sp=()=>{ln(523,.16,"triangle",.22),ln(440,.26,"triangle",.2,.13)},el=()=>sA(),sA=()=>[523,659,784,1047].forEach((n,t)=>ln(n,.35,"triangle",.25,t*.11)),Yn=null,tA=!1,rA=!0,Kf=0,Ga=(n,t,e)=>(e=Vr((e-n)/(t-n),0,1),e*e*(3-2*e));function fC(){if(window.MUSICA)return eA();if(tA||!window.MUSICA_URL)return;tA=!0;let n=document.createElement("script");n.src=window.MUSICA_URL,n.onload=()=>eA(),document.head.append(n)}async function eA(){if(Yn||!Ee)return;let n=Ee,t=window.MUSICA,e=jn(0),i=ji("lowpass",500,.7,e);Yn={bus:e,f:i,g:{},listo:!1};try{let s=await Promise.all(Object.entries(t.c).map(async([a,o])=>{let l=Uint8Array.from(atob(o.d),c=>c.charCodeAt(0)).buffer;return[a,o.l,await new Promise((c,u)=>{n.decodeAudioData(l,c,u)?.then?.(c,u)})]})),r=n.currentTime+.08;for(let[a,o,l]of s){let c=n.createBufferSource(),u=jn(0,i);c.buffer=l,c.loop=!0,c.loopStart=t.m,c.loopEnd=t.m+o,c.connect(u),c.start(r,t.m),Yn.g[a]=u}Yn.listo=!0,window.MUSICA=null}catch{Yn={listo:!1}}}function uh(n){rA=n,Kf=0}function rp(n){if(gs("ambiente",{...n})||!Yn?.listo)return;let t=Ee.currentTime;if(t-Kf<.06)return;Kf=t;let e=0,i=0,s=0,r=0,a=900,o=.2,l=n.v/91;n.state==="run"?(e=.95,i=Ga(.03,.3,l),s=Ga(.28,.66,l)*.85,r=Ga(.6,.86,l)*(n.delante?1:.55),a=420*Math.pow(42,Ga(0,.5,l)),o=.25+.05*n.turbo):n.state==="result"?(e=.95,i=1,s=.9,r=n.delante?1:0,a=n.delante?16e3:900,o=.26):n.state==="count"?(i=.5,s=.7,a=700,o=.2):n.state==="obra"?(e=Ga(.05,.25,n.obra),i=Ga(.3,.5,n.obra),s=.8,a=700*Math.pow(18,n.obra),o=.25):n.state==="final"?(e=.9,i=1,s=.9,r=1,a=16e3,o=.26):n.state==="menu"?(i=.55,s=.95,a=2200,o=.22):(i=.5,s=.8,a=1100,o=.2),n.paused&&(o*=.45,a=500),(!n.on||!rA)&&(o=0);let c=(d,h,f)=>d.setTargetAtTime(h,t,f),u=n.state==="run"?.22:.5;c(Yn.g.bateria.gain,e,.08),c(Yn.g.bajo.gain,i,u),c(Yn.g.acordes.gain,s,u),c(Yn.g.melodia.gain,r,u),c(Yn.f.frequency,Vr(a,80,18e3),n.state==="run"?.12:.35),c(Yn.bus.gain,o,.25)}function ap(){return Zo=!Zo,oh&&(oh.gain.value=Zo?0:.8),Zo}var op=()=>({ac:Ee?.state,listo:lh,rpm:Zt?.rpm,musica:!!Yn?.listo});var Tt=n=>document.querySelector(n),Ii=(n,t,e)=>n<t?t:n>e?e:n,cp=(n,t,e)=>n+(t-n)*e,Dp=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},ml=(n,t)=>{try{return localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}},Xe=n=>n==null?"--.---":n.toFixed(3),me=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),bA=n=>(n<=0?"\u2212":"+")+Math.abs(n).toFixed(3),pC=["#d4001c","#0a4dff","#ffc000","#12b83a","#7a1fe0","#ff5a00","#00b8c4","#f0308c"],wA=["#ff3b50","#3f7dff","#f2b200","#22c24a","#9a5cff","#ff7a1f","#12c4d2","#ff5cab"],Sh=n=>pC[(n-1)%8],Ri=n=>wA[(n-1)%8],dt=Object.assign({names:["Jugador 1","Jugador 2"],fuel:120,maps:3,modo:"azar",tema:"todos",circ:0,quality:"auto",music:!0,sombra:"todos",sv:0,pide:{},resto:"sorpresa",mio:""},Dp("ca.cfg",{}));dt.sv!==2&&(dt.sombra="todos",dt.sv=2);(!Array.isArray(dt.names)||!dt.names.length)&&(dt.names=["Jugador 1","Jugador 2"]);(!dt.pide||typeof dt.pide!="object")&&(dt.pide={});var Mh=()=>ml("ca.cfg",dt),yh=(document.querySelector('script[src*="juego."]')?.getAttribute("src").match(/juego\.([0-9a-f]{8})\.js/)||[])[1]||"",ae=new eh(Tt("#c"),If()),Ge=new sh,Qa=new rh,Bi=Wg(),qr=[],Ms=Kg(ae.es);ae.es.add(Bi.root);var mC=n=>{if(!qr[n]){let t=qr[n]=Ku(Jg());t.root.visible=!1,ae.es.add(t.root)}return qr[n]},gC={ultra:3,alta:2,media:1,baja:0},al=(()=>{try{let n=ae.gl.getExtension("WEBGL_debug_renderer_info");return String(ae.gl.getParameter(n?n.UNMASKED_RENDERER_WEBGL:ae.gl.RENDERER))}catch{return""}})(),CA=()=>/swiftshader|llvmpipe|basic render/i.test(al)?0:Hn?/Adreno.* [3-5]\d\d|Mali-[T4]|Mali-G[35]|PowerVR/i.test(al)?1:2:/RTX|GTX|Radeon RX|Radeon Pro|Apple M|Intel.*Arc/i.test(al)?3:/Intel.*(U?HD) Graphics/i.test(al)?1:2;function Lp(){let n=dt.quality==="auto"?Dp("ca.cal",CA()):gC[dt.quality]??2;ae.escala=1,Qa.techo=1,ae.calidad(n),_A()}function _A(){ae.tam(),Ge.aspecto(innerWidth/innerHeight)}addEventListener("resize",()=>{_A(),pl(0,1)});var wt="carga",Y=null,Yt=null,re=null,st=null,Cp=null,SA=null,ol=0,Va=[],mh=0,or=0,gl=[],vs=null,qe=!1,Be=0,ke=null,Fn=null,EA=0,Ae=null,en=0,gh=1,ui=0,ll=0,Al={p:new k,q:new Ze},Ja={p:new k,q:new Ze},nl=new k,hh=new Ze,AC=new Ze,ci={steer:0,gas:0,brake:0,digital:!0},_p=n=>{n.p.fromArray(st.p),n.q.fromArray(st.q)},Xa=()=>{_p(Ja),_p(Al),Ge.snap=!0,Ms.limpia(),ur=0},jr=()=>Y.m.j[Y.m.cur],vl=()=>Y.jug[Y.m.cur],vC=()=>new Promise(n=>setTimeout(n,0));async function BA(n){let t=Or[n%Or.length],e={...t,clave:"f"+n%Or.length,fijo:n%Or.length,layout:t.layout||Iu,y0:t.y0||14};return e.casa=await Ua(e.layout,e.y0),e}var Yr=n=>n==="mios"?Si().map(t=>({clave:"m"+t.id,nombre:t.nombre,tema:t.tema,como:t.como,m:t})):Or.map((t,e)=>({clave:"f"+e,nombre:t.nombre,tema:t.tema,como:"fijo",m:{layout:t.layout||Iu}}));async function Eh(n){if(n?.[0]==="m"){let t=wf(n.slice(1));if(t){if(t.casa.v!==2&&Go(t.layout)){let e=await Ua(t.layout,t.y0);e.t<99&&!e.caidas&&(t.casa={...e,ghost:null},Pr(t,t.como))}return{...t,clave:n}}}return BA(+n?.slice(1)||0)}async function mr(n){let t=Os(n.layout,n.y0);if(!await ae.pon(t,n.tema,n.semilla||1,vC))return!1;re=t,Yt=n,SA=kg(re);let e=vf(re,3),i=n.casa||{};return Cp=Ra(re,s=>e(s)*(i.f??.5),i.k??.96),Ms.tema(nr[n.tema]),st=Fr(re),Xa(),n.oro=vg(n.casa.t),n.firma=On(n.layout),Ae=ko(n.firma),await ae.calienta(Ge.c),!0}function Bh(){if(Y?.m?.lider>=0){let n=Y.jug[Y.m.lider];return{t:Y.m.j[Y.m.lider].best,nombre:n.nombre,cp:Y.m.j[Y.m.lider].cp}}return Ae?{t:Ae.t,nombre:"\u{1F3C6} "+Ae.name,cp:Ae.cp}:Yt.casa.t<99?{t:Yt.casa.t,nombre:"la casa",cp:Yt.casa.cp}:{t:null,nombre:"nadie",cp:null}}var il=[];function TA(){il.length=0;let n=Y?.m,t=dt.sombra,e=(i,s)=>s&&i!==n.cur&&il.push([s,Ri(Y.jug[i].num),Y.jug[i].num]);return n&&t==="todos"?n.j.forEach((i,s)=>e(s,i.ghost||s===n.lider&&n.ghost)):(n?.lider>=0&&/lider|dos/.test(t)&&e(n.lider,n.ghost),Ae?.ghost&&/record|dos/.test(t)&&!(il.length&&Ae.t===n.j[n.lider].best)&&il.push([Ae.ghost,"#ffd35a",0])),il}var zn=0,hl=!1,Sp=null,Th=!1,hr=()=>[...document.querySelectorAll("#over .nav")];function Ne(n,t="",e=null){let i=Tt("#over");i.className=t,i.innerHTML=n?`<div class="card">${n}</div>`:"",i.style.display=n?"flex":"none",Sp=e,Th=!1,IA();let s=hr(),r=s.findIndex(a=>a.classList.contains("big"));zn=Math.max(0,r),dr()}var Ih=()=>Tt("#over").style.display==="flex",IA=()=>{Tt("#touch").style.display=Hn&&!Ih()&&/run|count|result/.test(wt)?"block":"none"};function dr(){let n=hr();n.length&&(zn=(zn+n.length)%n.length,n.forEach((t,e)=>t.classList.toggle("foc",hl&&e===zn)),hl&&n[zn].scrollIntoView({block:"nearest"}))}var Lt=(n,t,e)=>`<button class="nav${e?" big":""}" data-a="${n}"><span>${t}</span></button>`;var Di=n=>{Tt("#hud").style.display=n?"block":"none",IA()},aA=[["auto","Auto"],["ultra","Ultra"],["alta","Altos"],["media","Medios"],["baja","Ligeros"]],up=[60,90,120,180,300],xC=["todos",..._i],sl=(n,t,e)=>n[(Math.max(0,n.indexOf(t))+e+n.length)%n.length],MC=n=>n<60?n+" s":(n/60).toString().replace(".",",")+" min",yC=()=>Object.values(dt.pide).reduce((n,t)=>n+Math.max(0,t),0),RA=n=>420+Object.entries(n).reduce((t,[e,i])=>t+Math.max(0,i)*(Uo[e]+100),0),bC=()=>Math.round(Math.max(1950,RA(dt.pide))/80),wC=()=>{let n=yC();return n?n+(n===1?" elegida":" elegidas"):Object.values(dt.pide).some(t=>t<0)||dt.resto==="curvas"?"A medida":"Sorpresa"},hp=[["todos","Todos los coches"],["lider","Quien va primero"],["record","R\xE9cord hist\xF3rico"],["dos","Las dos"],["no","Ninguna"]],DA={azar:"Al azar \u{1F3B2}",fijos:"Los 12",mios:"Los m\xEDos \u2B50"},CC=(n,t,e)=>((n+t)%e+e)%e,_C={jug:["Jugadores",()=>dt.names.length,n=>{let t=Ii(dt.names.length+n,1,16);for(;dt.names.length<t;)dt.names.push("Jugador "+(dt.names.length+1));dt.names.length=t}],maps:["Mapas",()=>dt.maps,n=>{dt.maps=Ii(dt.maps+n,1,12)}],modo:["Tipo de mapas",()=>DA[dt.modo],n=>{dt.modo=sl(Si().length?["azar","fijos","mios"]:["azar","fijos"],dt.modo,n),lA()},()=>UA()],sitio:[()=>dt.modo==="azar"?"Paisaje":"Empezar en",()=>dt.modo==="azar"?dt.tema==="todos"?"Todos":nr[dt.tema].nombre:xl().nombre,n=>{if(dt.modo==="azar")dt.tema=sl(xC,dt.tema,n);else{let t=Yr(dt.modo),e=CC(t.findIndex(i=>i.clave===xl().clave),n,t.length);dt.modo==="mios"?dt.mio=t[e].clave:dt.circ=e}lA()}],fuel:["Gasolina por mapa",()=>MC(dt.fuel),n=>{dt.fuel=up[Ii(Math.max(0,up.indexOf(dt.fuel))+n,0,up.length-1)]}],cal:["Gr\xE1ficos",()=>aA.find(n=>n[0]===dt.quality)?.[1]||"Auto",n=>{dt.quality=sl(aA.map(t=>t[0]),dt.quality,n),Lp()}],sombra:["Sombra",()=>hp.find(n=>n[0]===dt.sombra)?.[1]||hp[0][1],n=>{dt.sombra=sl(hp.map(t=>t[0]),dt.sombra,n)}],musica:["M\xFAsica",()=>dt.music?"S\xED":"No",()=>{dt.music=!dt.music,uh(dt.music)}],resto:["Lo dem\xE1s",()=>dt.resto==="curvas"?"Solo curvas":"Sorpresa",()=>{dt.resto=dt.resto==="curvas"?"sorpresa":"curvas"}],ez:["Pieza",()=>"",n=>Gt.elige(n),()=>fr()],et:["Tipo",()=>"",n=>Gt.tipo(n),()=>fr()],etema:["Paisaje",()=>nr[Gt.m.tema].nombre,n=>{Gt.m.tema=sl(_i,Gt.m.tema,n),Gt.guardado=!1}],enom:["Otro nombre",()=>"\u{1F3B2}",()=>{Gt.m.nombre=zo(Gt.m.tema),Gt.guardado=!1;let n=Tt("#enom");n&&(n.value=Gt.m.nombre)}]};function xl(){let n=Yr(dt.modo);return dt.modo==="mios"?n.find(t=>t.clave===dt.mio)||n[0]:n[dt.circ%n.length]}(dt.modo==="mios"&&!Si().length||!DA[dt.modo])&&(dt.modo="azar");var SC=n=>n>0?String(n):n<0?"Ninguna":"Da igual";function Ep(n){if(n.startsWith("p:")){let t=n.slice(2);return[Ws[t],()=>SC(dt.pide[t]||0),e=>{let i=Ii((dt.pide[t]||0)+e,-1,3),s={...dt.pide,[t]:i};if(e>0&&RA(s)>5400)return Le("No cabe m\xE1s","#ffc21a",1500,"La vuelta pasar\xEDa de un minuto");i?dt.pide[t]=i:delete dt.pide[t];let r=Tt("#dura");r&&(r.textContent=LA())}]}return n.startsWith("ea:")?["",()=>"",t=>Gt.ajusta(n.slice(3),t),()=>fr()]:_C[n]}var LA=()=>`Vuelta de unos ${bC()} s.`,NA=n=>typeof n[0]=="function"?n[0]():n[0],FA=(n,t,e)=>`<div class="nav fila" data-f="${n}"><span>${t}</span><button data-d="-1" tabindex="-1">\u25C0</button><b>${me(e)}</b><button data-d="1" tabindex="-1">\u25B6</button></div>`,Zn=n=>{let t=Ep(n);return FA(n,NA(t),t[1]())},PA=(n,t,e)=>`<button class="nav fila" data-a="${n}"><span>${t}</span><b>${me(e)}</b></button>`;function Wa(n){let t=hr()[zn],e=t?.dataset.f||t?.dataset.a,i=Tt("#over .card")?.scrollTop||0;n();let s=hr().findIndex(a=>(a.dataset.f||a.dataset.a)===e),r=Tt("#over .card");s>=0&&(zn=s),r&&(r.scrollTop=i),dr()}function Bp(n,t){let e=Ep(n);if(e[2](t),Mh(),ka(),e[3])return Wa(e[3]);for(let i of document.querySelectorAll("#over [data-f]")){let s=Ep(i.dataset.f);i.firstChild.textContent=NA(s),i.querySelector("b").textContent=s[1]()}}var oA=0;function lA(){clearTimeout(oA),dt.modo!=="azar"&&(oA=setTimeout(async()=>{let n=Be,t=xl().clave;if(wt!=="menu"||Yt?.clave===t)return;let e=await Eh(t);n===Be&&wt==="menu"&&await mr(e)&&Rh()},450))}var Np=()=>{let n=Dp("ca.partida",null);return n&&n.v===1&&(n.sin||!Go(n.mapa?.layout||[]))&&n.fis===te.ver&&Date.now()-n.cuando<12*36e5&&n.P?.m&&!n.P.m.cerrado?n:null};function ys(){Be++,wt="menu",Y=null,Di(!1),$i(!1),qe=!1,Fn=null,zt.uObra.value=1e9,zt.uSombraK.value=1;let n=Np();Rh(),UA()}function UA(){let n=Np();Ne(`<div><h1>BERGA<b>-MANIA</b></h1><p class="sub">Un solo mando y un dep\xF3sito para cada uno. Quien va ganando descansa; los dem\xE1s gastan gasolina para batirle.</p><p class="sub" id="turn">\u{1F4F1}\u21BB Gira el m\xF3vil para jugar en horizontal</p>
  ${Lt("start","\u25B6 CORRER",1)}${n?Lt("sigue",`\u21A9 Seguir la partida (mapa ${n.P.n} de ${n.P.mapas})`):""}</div><div>${Zn("jug")}${Zn("maps")}${Zn("modo")}${Zn("sitio")}${dt.modo==="azar"?PA("piezas","Piezas",wC()+" \u203A"):""}${Zn("fuel")}</div>
  <div><div class="dosb">${Lt("crear","\u{1F6E0} Crear mapa")}${Lt("circuitos","\u{1F3C6} R\xE9cords")}</div><div class="dosb">${Lt("nombres","\u270E Nombres")}${Lt("ayuda","\u{1F3AE} Reglas")}${Lt("opciones","\u2699 Opciones")}</div>
  <p class="mini">${yh?"versi\xF3n "+yh:""}${de.sin?" \xB7 Aqu\xED dentro el navegador no deja usar el mando; en la p\xE1gina web s\xED.":""}</p></div>`,"ini")}function EC(){Ne(`<h2>Opciones</h2>${Zn("sombra")}<p class="mini">Ves la \xFAltima vuelta de cada rival, con su color y su n\xFAmero; la tuya no. La del r\xE9cord hist\xF3rico, si la eliges, sale desde el principio.</p>${Zn("cal")}${Zn("musica")}<div class="dosb">${Lt("mute","\u{1F50A} Sonido")}${document.fullscreenEnabled&&!document.fullscreenElement?Lt("pantalla","\u26F6 Pantalla completa"):""}</div>${Lt("volver","Listo",1)}`,"lado","volver")}var BC="menu";function cA(){wt!=="obra"&&(BC="menu");let n=wt==="obra";Ne(`<h2>Piezas del mapa</h2><p class="sub">Elige cu\xE1ntas quieres de cada una y el juego las coloca en el orden que mejor se corre. <b id="dura">${LA()}</b></p><div class="rej">${Object.keys(Uo).map(t=>Zn("p:"+t)).join("")}${Zn("resto")}</div><div class="dosb">${Lt("piezas0","Quitar todo")}${Lt(n?"otro":"menu",n?"\u{1F3B2} Construir":"Listo",1)}</div>`,"lado ancho",n?"ficha":"menu")}var TC=n=>n?new Date(n).toLocaleDateString("es-ES",{day:"numeric",month:"short",year:"numeric"}):"";function uA(){let n=s=>{let r=ko(On(s.m.layout),!1);return PA("circ:"+s.clave,me(s.nombre),r?`${Xe(r.t)} \xB7 ${r.name}`:"sin r\xE9cord")},t=Yr("mios"),e=(s,r)=>r.length?`<h3>${s}</h3>${r.map(n).join("")}`:"";Ne(`<h2>Circuitos y r\xE9cords</h2><p class="sub">Entra en uno para correrlo, retocarlo o compartirlo. Se guarda todo en este navegador.</p>${e("Hechos a mano",t.filter(s=>s.como==="mano"))}${e("Al azar, guardados",t.filter(s=>s.como==="fav"))}${e("Los 12 del juego",Yr("fijos"))}${e("Al azar, los \xFAltimos corridos",t.filter(s=>s.como==="azar"))}${Lt("menu","Volver",1)}`,"lado ancho","menu"),zn=0;let i=Tt("#over .card");i&&(i.scrollTop=0),dr()}var lr=null;async function IC(n){let t=++Be;lr={clave:n,...Yr(n[0]==="m"?"mios":"fijos").find(i=>i.clave===n)},Tp();let e=await Eh(n);t!==Be||wt!=="menu"||Yt?.clave!==n&&!await mr(e)||t!==Be||wt!=="menu"||(lr.lista=!0,Rh(),Wa(Tp))}function Tp(){let n=lr,t=n.lista,e=ko(On(n.m.layout),!1),i=n.clave[0]==="m",s=t&&Yt.plan;Ne(`<p class="sub">${nr[n.tema].nombre}${t?` \xB7 ${Math.round(re.meta-re.s0)} m`:""}</p><h2>${me(n.nombre)}</h2>${e?`<p>\u{1F3C6} <b>${Xe(e.t)}</b> de <b>${me(e.name)}</b>${e.cuando?`, el ${TC(e.cuando)}`:""}</p>`:"<p>Todav\xEDa no tiene r\xE9cord.</p>"}${t?`<div class="med">${Yt.oro.map(([r,a])=>`<span>${r} ${Xe(a)}</span>`).join("")}</div>${s?`<p class="mini">${OA(Yt)}</p>`:""}`:""}
  ${Lt("corre","\u25B6 Correr aqu\xED",1)}${s?`<div class="dosb">${Lt("retoca",i&&n.como==="mano"?"\u{1F6E0} Editar":"\u{1F6E0} Editar una copia")}${Lt("comparte","\u{1F517} Compartir")}</div>`:""}<div class="dosb">${e?Lt("brec","Borrar r\xE9cord"):""}${i?Lt("bmapa","Borrar mapa"):""}</div>${Lt("circuitos","Volver")}`,"lado","circuitos")}var OA=n=>(n.plan||[]).map(t=>t[0]).filter(t=>!/salida|meta|recta/.test(t)).map(t=>Ws[t]).join(" \u2192 "),dh=["",0];function hA(n){if(dh[0]===n&&en-dh[1]<4)return dh=["",0],!0;dh=[n,en];let t=Tt(`[data-a="${n}"] span`);return t&&(t.textContent="\xBFSeguro? Pulsa otra vez"),!1}async function RC(n){let t="https://fnha.github.io/Berga-Mania/#mapa="+_f({...n,piezas:Ho(n)});try{if(Hn&&navigator.share){await navigator.share({title:"Berga-Mania: "+n.nombre,url:t});return}await navigator.clipboard.writeText(t),Le("\u{1F517} Enlace copiado","#8cff2e",2400,"\xC1brelo en la tele o en el m\xF3vil y el mapa aparece all\xED")}catch(e){if(e?.name==="AbortError")return;let i=Tt("#over .card");if(!i||Tt("#enl"))return;let s=document.createElement("input");s.id="enl",s.readOnly=!0,s.value=t,i.append(s),s.select()}}var Gt=null,DC=()=>innerHeight>innerWidth?0:Math.min(.55,(Tt("#over .card")?.getBoundingClientRect().right||0)/innerWidth);function LC(){let n=qs(),t=n&&Ou(n.piezas);Ne(`<h2>Crear un mapa</h2><p class="sub">Se hace encadenando piezas, de la salida a la meta. Lo ves crecer en el plano y lo pruebas cuando quieras.</p>${t?Lt("ebor",`\u21A9 Seguir con \xAB${me(n.nombre||"mi mapa")}\xBB`,1):""}${Lt("enuevo","\u271A Empezar de cero",!t)}${Lt("eazar","\u{1F3B2} Partir de uno al azar y retocarlo")}${Lt("circuitos","\u{1F3C6} Editar uno guardado")}${Lt("menu","Volver")}`,"lado","menu")}function dl(n){Be++,Gt||=new Yu(()=>{wt==="editor"&&Tt("#edi")&&HA()}),Y=null,wt="editor",qe=!1,Di(!1),$n(),$i(!1),ui=0,Gt.abre(n),fr()}function dA(){Be++,Y=null,wt="editor",qe=!1,Di(!1),$n(),$i(!1),ui=0,Gt.pinta(),Gt.plano.snap=!0,fr()}function HA(){let[n,t]=Gt.estado(),e=Tt("#edi");e.className="aviso "+n,e.textContent=t}function fr(){let n=Gt.filas(),t=Gt.m.piezas.length,e=de.visto,i=Yi();Ne(`<p class="sub">\u{1F6E0} ${me(Gt.m.nombre)} \xB7 ${Math.round(Gt.tr.meta-Gt.tr.s0)} m</p>${n.map(([s,r,a])=>FA(s,r,a)).join("")}
  <div class="dosb">${Lt("emas","\u2795 A\xF1adir")}${t?Lt("emenos","\u{1F5D1} Quitar"):""}${Gt.hist.length?Lt("edes","\u21B6 Deshacer"):""}</div><p id="edi"></p>
  <div class="dosb">${t&&!Gt.mal?Lt("eprueba","\u25B6 Probar",1):""}${Lt("eguarda","\u{1F4BE} Guardar")}${Lt("esal","Salir")}</div>${e?`<p class="mini">${i?"LB RB":"L1 R1"} cambia de pieza \xB7 ${i?"Y":"\u25B3"} a\xF1ade detr\xE1s \xB7 ${i?"X":"\u25A2"} quita</p>`:Hn?'<p class="mini">Toca una pieza para elegirla. Arrastra para girar y pellizca para acercar.</p>':'<p class="mini">Q y E cambian de pieza \xB7 N a\xF1ade \xB7 Supr quita \xB7 Z deshace \xB7 arrastra para girar y rueda para acercar</p>'}`,"lado ed","esal"),zn=0,HA(),dr()}function fl(n,t){let e=t||hr()[zn]?.dataset.f||hr()[zn]?.dataset.a;n(),ka(),fr();let i=hr().findIndex(s=>(s.dataset.f||s.dataset.a)===e);zn=Math.max(0,i),dr()}function fA(){let n=Gt.vale();Ne(`<h2>Guardar el mapa</h2><input id="enom" maxlength="24" value="${me(Gt.m.nombre)}">${Zn("enom")}${Zn("etema")}${n?"":`<p class="aviso ma">${Gt.mal?"As\xED todav\xEDa no se puede correr: arregla primero lo que marca en rojo.":"Antes hay que saber que se puede acabar. El piloto no puede, as\xED que ac\xE1balo t\xFA una vez en \xABProbar\xBB."}</p>`}${n?Lt("eok","\u{1F4BE} Guardar en \xABLos m\xEDos\xBB",1):""}${Lt("evuelve","Volver al editor",!n)}`,"lado ed","evuelve")}function NC(){let n=Gt.guarda();if(!n)return Le("No se ha podido guardar","#ff6b5e",2600,"El navegador no deja guardar m\xE1s cosas");let t=Gt.mapa();Ne(`<p class="sub">\u2713 Guardado en \xABLos m\xEDos\xBB</p><h2>${me(t.nombre)}</h2><p>Los r\xE9cords de este circuito se guardan desde ahora con el nombre de quien los haga.</p>${Lt("corre:m"+n,"\u25B6 Correr con todos",1)}${Lt("comparte","\u{1F517} Compartir")}${Lt("evuelve","Seguir editando")}${Lt("menu","Men\xFA")}`,"lado ed","evuelve")}async function FC(){let n=++Be;Le("Buscando un trazado\u2026","#fff",2e4);let t=await kA(Math.floor(Math.random()*2**31),QA());$n(),!(n!==Be||!t)&&dl({nombre:t.nombre,tema:t.tema,semilla:t.semilla,piezas:Ho(t)})}async function PC(){if(Gt.mal||!Gt.m.piezas.length)return;let n=++Be,t=Gt.mapa();if(Ne(""),Yt?.clave==="prueba"&&Yt.vez===Gt.n)return pA();$n(),wt="obra",ke={fase:"busca",t:0},ui=1,gh=1,Tt("#obrat").textContent="Montando el mapa",Tt("#pieza").textContent=t.nombre,Tt("#obrab").style.visibility="hidden",$i(!0),await Ml(60),!(n!==Be||!await mr({...t,clave:"prueba",vez:Gt.n})||n!==Be)&&pA()}function pA(){Y=Lf(["Probando"],{mapas:1,gasolina:9999}),Y.prueba=1,Nf(Y),Jo(Y),zt.uObra.value=1e9,zt.uSombraK.value=1,$i(!1),ui=0,Zr(),Op(),Lh(1.6)}function UC(n){Gt.acabado(n,gl),wt="podio",Di(!1),$n(),Zr();let t=Yt.casa.t;Ne(`<p class="sub">Prueba de \xAB${me(Yt.nombre)}\xBB</p><h2>${Xe(n)}</h2><p>${t<99?`El piloto hace ${Xe(t)}.`:"Con esto el mapa queda validado: ya se puede guardar."}</p>${Lt("eprueba","\u21BB Otra vuelta",1)}${Lt("evuelve","\u{1F6E0} Volver al editor")}${Lt("eguarda2","\u{1F4BE} Guardar")}`,"lado","evuelve")}async function OC(){let n=/^#mapa=([\w-]+)$/.exec(location.hash),t=n&&Sf(n[1]);if(n){try{history.replaceState(null,"",location.pathname+location.search)}catch{}if(!t)return Le("Ese enlace no trae ning\xFAn mapa","#ffc21a",3500);dl(t),Le("\u{1F517} Mapa recibido","#8cff2e",3200,t.nombre)}}function Rh(){re&&(st=Fr(re),Xa(),Bi.viste(Sh(1+Math.floor(Math.random()*8)),1+Math.floor(Math.random()*16)))}function HC(){Ne(`<h2>Nombres</h2><div id="names">${dt.names.map((n,t)=>`<input maxlength="14" value="${me(n)}" data-i="${t}" style="border-left-color:${Ri(t+1)}">`).join("")}</div>${Lt("menu","Listo",1)}`,"lado","menu")}function zA(){let n=(e,i,s,r)=>`<tr><td>${e}</td><td>${i}</td><td>${s}</td><td>${r}</td></tr>`,t=Yi();Ne(`<h2>Mando y reglas</h2><table class="mandos"><tr><td></td><td>${t?"Mando de Xbox":"Mando de PS4"}</td><td>Teclado</td><td>M\xF3vil</td></tr>
  ${n("Acelerar",t?"RT":"R2","\u2191","Solo")}${n("Frenar",t?"LT":"L2","\u2193 o espacio","FRENO")}${n("Girar","Palanca izquierda o cruceta","\u2190 \u2192","Barra \u25C0 \u25B6")}${n("Reiniciar vuelta",t?"B":"\u25CB","R","\u21BA")}${n("Volver al \xFAltimo control",t?"X o Y":"\u25B3 o \u25A2","Intro","En la pausa")}${n("C\xE1mara",t?"RB":"R1","C","En la pausa")}${n("Pausa",t?"Men\xFA":"OPTIONS","Esc","\u275A\u275A")}</table>
  <ul class="lista"><li>Al reiniciar sigues t\xFA, con la gasolina que te queda. Al empezar, cada uno corre una vez; despu\xE9s corre siempre el \xFAltimo, hasta que adelanta a alguien o se queda sin gasolina.</li><li>Si te quedas sin gasolina a media vuelta, la terminas y cuenta, pero ya no corres m\xE1s en ese mapa.</li><li>El que va primero descansa. El mapa acaba cuando nadie puede retarle.</li><li>Puntos por mapa: 10, 6, 4, 3, 2 y 1.</li><li>Ves la \xFAltima vuelta de cada rival como sombra, con su color y su n\xFAmero; la tuya no. En Opciones puedes dejar solo la del primero o ver la del r\xE9cord hist\xF3rico.</li><li>En la pausa puedes pasar al siguiente circuito: valen los tiempos hechos.</li><li>Frena recto, antes de la curva. A m\xE1s de 210 km/h, si giras y frenas, el coche derrapa mientras lo pisas.</li><li>No hay ayudas: al looping y al tirabuz\xF3n hay que llegar lanzado y recto. Si te quedas contra un muro, sal marcha atr\xE1s con el freno.</li><li>Sal recto en los saltos: en el aire sigue girando. Los muros te frenan medio segundo.</li></ul>
  <div class="dosb">${Lt("prueba","Probar el mando")}${Lt("volver","Volver",1)}</div>
  <p class="mini">Coche: adaptado de <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">\xABCar Concept\xBB</a> de Eric Chadwick (Darmstadt Graphics Group), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, sobre un modelo libre de Unity Fan; pintura y kit de carreras propios. Letra: Barlow, de Jeremy Tribby (licencia OFL).${qf||""}</p>`,"lado ancho","volver")}function zC(){Ne(`<h2>Probar el mando</h2><p class="sub" id="pn"></p><div id="prueba"><div>${Yi()?"RT":"R2"} \xB7 Acelerar<div class="ba"><i id="pg"></i></div></div><div>${Yi()?"LT":"L2"} \xB7 Frenar<div class="ba"><i id="pf"></i></div></div><div>Girar<div class="ba ej"><i id="px" style="height:100%"></i></div></div><div id="pb">${[["equis","\u2715"],["o","\u25CB Reiniciar"],["cuadrado","\u25A2"],["triangulo","\u25B3 Control"],["r1","R1"],["opciones","OPTIONS"]].map(n=>`<span class="bot" data-b="${n[0]}">${n[1]}</span>`).join("")}</div></div>
  <p class="sub">Pulsa y mira si se mueve lo que toca. Para salir, mant\xE9n \u25CB un segundo.</p>${Lt("ayuda","Volver",1)}`,"lado","ayuda"),Th=!0,cl=0}var cl=0;function GC(n){let t=de.m,e=(a,o)=>{let l=Tt(a);l&&(l.style.transform=o)},i=Tt("#pn"),s=t?Zg()?"Mando de PlayStation detectado":Yi()?"Mando de Xbox detectado":"Mando detectado: "+de.nombre.slice(0,40):de.sin?"Aqu\xED dentro el navegador no deja usar el mando.":"No llega ning\xFAn mando. Con\xE9ctalo por Bluetooth y pulsa un bot\xF3n.";i&&i.textContent!==s&&(i.textContent=s),e("#pg",`scaleX(${de.gas.toFixed(3)})`),e("#pf",`scaleX(${de.brake.toFixed(3)})`);let r=Tt("#px");if(r&&(r.style.left=50+de.steer*47+"%"),t)for(let a of document.querySelectorAll("[data-b]"))a.classList.toggle("on",t[a.dataset.b]>.5);cl=t&&t.o>.5?cl+n:0,cl>1&&(cl=0,zA())}function Le(n,t="#fff",e=1500,i=""){let s=Tt("#pop");s.innerHTML=me(n)+(i?`<small>${me(i)}</small>`:""),s.style.color=t,s.className="show",clearTimeout(Le.t),Le.t=setTimeout(()=>{s.className=""},e)}function Ip(n,t,e,i=1900){let s=Tt("#parcial");s.innerHTML=`<small>${me(n)}</small>${me(t)}`,s.style.color=e,s.className="show",clearTimeout(Ip.t),Ip.t=setTimeout(()=>{s.className=""},i)}var bh=(n,t)=>{n.textContent=t,n.className="",n.offsetWidth,n.className="bum"},$n=()=>{Tt("#pop").className="",Tt("#parcial").className="",Tt("#count").textContent=""},$i=n=>{Tt("#obra").style.display=n?"block":"none"};function kC(){for(let n=0;n<70;n++){let t=document.createElement("div");t.className="conf",t.style.cssText=`left:${Math.random()*100}vw;background:${wA[n%8]};--x:${(Math.random()-.5)*30}vw;--g:${Math.random()*1400-700}deg;animation-duration:${2.6+Math.random()*2.6}s;animation-delay:${Math.random()*.9}s`,t.addEventListener("animationend",()=>t.remove()),document.body.append(t)}}var dp=null;async function Fp(){try{(!dp||dp.released)&&(dp=await navigator.wakeLock?.request("screen"))}catch{}}async function Dh(n){try{document.fullscreenElement||await document.documentElement.requestFullscreen({navigationUI:"hide"}),Hn&&await screen.orientation?.lock?.("landscape")}catch{}!n&&wt==="menu"&&ys()}document.addEventListener("fullscreenchange",()=>{wt==="menu"&&Ih()&&Tt(".ini")&&ys()});function mA(n){rr(),Fp(),Hn&&Dh(1);let t=typeof n=="string"&&n,e=t?t[0]==="m"?"mios":"fijos":dt.modo;Y=Lf(dt.names.map((i,s)=>i.trim()||"Jugador "+(s+1)),{mapas:t?1:dt.maps,gasolina:dt.fuel,modo:e}),Y.tema=dt.tema,e!=="azar"&&(Y.lista=Yr(e).map(i=>i.clave),Y.circ=Math.max(0,Y.lista.indexOf(t||xl().clave))),Pp(),setTimeout(()=>{let i=op().ac;i&&i!=="running"&&Le("\u{1F507} Pulsa una tecla del ordenador","#ffc21a",4500,"El navegador la pide una vez para dejar sonar el juego")},1500)}function Pp(){Nf(Y),Di(!1),$n(),Y.modo==="azar"?Up():JC()}var GA=()=>Y.m.j.some(n=>n.best!=null);function QC(){if(qe=!1,As(null),GA())return XA();Y.n--,Y.modo==="azar"?Y.vistos?.pop():Y.circ++,Pp()}async function kA(n,t){for(let e=0;e<3;e++){let i=await Ef(n+e,t,{pide:{...dt.pide},resto:dt.resto});if(i)return i}return Le("No ha cabido todo lo pedido","#ffc21a",3e3,"Este mapa sale sin elegir piezas"),Ef(n,t)}var QA=()=>dt.tema!=="todos"?dt.tema:_i[Math.floor(Math.random()*_i.length)],VC=()=>{if(Y.tema!=="todos")return Y.tema;let n=_i.filter(t=>!(Y.vistos||[]).includes(t));return n.length||(Y.vistos=Y.vistos.slice(-1),n=_i.filter(t=>!Y.vistos.includes(t))),n[Math.floor(Math.random()*n.length)]};async function Up(n=VC(),t=Math.floor(Math.random()*2**31)){let e=++Be;wt="obra",Ne(""),Di(!1),$n(),ke={fase:"busca",t:0},$i(!0),Tt("#obrat").textContent=`Mapa ${Y.n} de ${Y.mapas}`,Tt("#pieza").textContent="Buscando un trazado\u2026",Tt("#obrab").style.visibility="hidden",Ge.snap=!1;let i=await kA(t,n);if(e!==Be||!i||(ui=1,await Ml(260),e!==Be)||!await mr(i)||e!==Be)return;Y.vistos=[...Y.vistos||[],i.tema],zt.uObra.value=0,zt.uSombraK.value=0;let s=i.plan.map(([r,a,o])=>[r,re.pts[re.bordes[a]].s,a+o<re.bordes.length?re.pts[re.bordes[a+o]].s:re.length]);await Ml(60),e===Be&&(ke={fase:"sube",i:-1,t:0,dur:0,a:0,b:0,s:0,tramos:s},Ge.snap=!0,ui=0,Tt("#obrat").textContent=`Construyendo \xAB${i.nombre}\xBB`,Tt("#obrab").style.visibility="visible")}var Ml=n=>new Promise(t=>setTimeout(t,VA?0:n)),VA=!1;async function JC(){let n=++Be;wt="obra",Ne(""),Di(!1),$n(),ke={fase:"busca",t:0},Y.lista||=Yr("fijos").map(e=>e.clave);let t=Y.lista[(Y.circ+Y.n-1)%Y.lista.length];if(Yt?.clave!==t){$i(!0),Tt("#obrat").textContent=`Mapa ${Y.n} de ${Y.mapas}`;let e=await Eh(t);if(n!==Be||(Tt("#pieza").textContent=e.nombre,Tt("#obrab").style.visibility="hidden",n!==Be)||(ui=1,await Ml(260),n!==Be||!await mr(e)||n!==Be))return}zt.uObra.value=1e9,zt.uSombraK.value=1,$i(!1),ke={fase:"paseo",t:0,s:60},Ge.snap=!0,ui=0,wh()}function WC(n){let t=ke;if(t.t+=n,t.fase==="sube"){for(;t.t>=t.dur;){if(t.t-=t.dur,++t.i>=t.tramos.length){t.fase="remata",t.t=0,np();break}let[e,i,s]=t.tramos[t.i];t.a=i,t.b=s,t.dur=.32+(s-i)/430,bh(Tt("#pieza"),Ws[e]||e),ep(t.i)}if(t.fase==="sube"){let e=t.t/t.dur,i=1-(1-e)*(1-e);t.s=t.a+(t.b-t.a)*i,zt.uObra.value=t.s+40,Tt("#obrab i").style.transform=`scaleX(${(t.s/re.length).toFixed(3)})`}}else t.fase==="remata"?(zt.uObra.value=re.length+40+t.t*160,zt.uSombraK.value=Ii((t.t-.15)/.8,0,1),t.t>.95&&(zt.uObra.value=1e9,zt.uSombraK.value=1,t.fase="lista",t.t=0,$i(!1),wh(!0))):t.fase==="paseo"&&(t.s=60+t.t*95%Math.max(200,re.length-160))}function KC(){ke?.fase==="sube"&&(ke.i=ke.tramos.length-1,ke.t=ke.dur)}function wh(){let n=Y.modo==="azar",t=OA(Yt),e=Yt.clave?.[0]==="m"||Si().some(i=>i.como!=="azar"&&On(i.layout)===Yt.firma);Ne(`<p class="sub">Mapa ${Y.n} de ${Y.mapas} \xB7 ${nr[Yt.tema].nombre}</p><h2>${me(Yt.nombre)}</h2><p>${Math.round(re.meta-re.s0)} m</p>${t?`<p class="mini">${t}</p>`:""}<div class="med">${Yt.oro.map(([i,s])=>`<span>${i} ${Xe(s)}</span>`).join("")}</div>${Ae?`<p>\u{1F3C6} R\xE9cord: <b>${Xe(Ae.t)}</b> de <b>${me(Ae.name)}</b></p>`:""}${n?"<h3>\xBFOs gusta?</h3>":""}${Lt("turno","\u25B6 A CORRER",1)}${n?`${Lt("otro","\u{1F3B2} Otro mapa")}<div class="dosb">${Lt("piezas","\u{1F9E9} Elegir piezas")}${Lt("fav",e?"\u2B50 Guardado":"\u2606 Guardar mapa")}</div>`:Lt("salta","\u23ED Siguiente circuito")}`,"lado")}function Zr(){st=Fr(re),Va=[],mh=0,or=0,gl=[],vs=null,zp=0,Xa()}var Op=()=>Bi.viste(Sh(vl().num),vl().num);function qa(){let n=Y.m.cur,t=Jo(Y);if(Fn=null,t<0)return XA();if(qA(),Y.prueba||t===n&&Y.m.j[t].salidas)return Zr(),Op(),Lh(1.2);JA()}function JA(){wt="ready",$i(!1),zt.uObra.value=1e9,zt.uSombraK.value=1,Zr(),Op(),Di(!1),$n();let n=vl(),t=jr(),e=Bh(),i=Y.jug.length===1,s=Ff(Y,Y.m.cur);Tt("#quien").style.setProperty("--jug",Ri(n.num)),Ne(`<p class="sub">${i?"Al volante":"Pasa el mando a"}</p><h2 style="color:${Ri(n.num)}">${me(n.nombre)}</h2><p>\u26FD ${t.salidas?"Te quedan":"Tienes"} <b>${Math.ceil(t.fuel)} s</b> de gasolina</p><p>A batir: <b>${Xe(e.t)}</b> de ${me(e.nombre)}</p>${s>=0&&s!==Y.m.lider?`<p>Para soltar el mando, adelanta a <b>${me(Y.jug[s].nombre)}</b> (${Xe(Y.m.j[s].best)})</p>`:""}${Ae&&Y.m.lider>=0?`<p class="sub">\u{1F3C6} R\xE9cord: ${Xe(Ae.t)} de ${me(Ae.name)}</p>`:""}${Y.n===1&&!t.salidas?`<p class="mini">${de.visto?Yi()?"RT acelera \xB7 LT frena \xB7 B reinicia la vuelta":"R2 acelera \xB7 L2 frena \xB7 \u25CB reinicia la vuelta":Hn?"El gas va solo \xB7 FRENO frena \xB7 \u21BA reinicia la vuelta":"\u2191 acelera \xB7 \u2193 frena \xB7 R reinicia la vuelta"}</p>`:""}${Lt("go",(de.visto?Yi()?"A ":"\u2715 ":"")+"SALIR",1)}`,"lado")}function Lh(n=2.4){rr(),Dg(Y),wt="count",ol=n,qe=!1,Ne(""),Di(!0),$n(),i_(),n>2&&(bh(Tt("#count"),"3"),ln(440,.16))}var gA=0,fh=-9,fp=-9;function Hp(n){if(wt==="result"&&Fn){Fn.sigue&&qa();return}if(wt==="run"){if(jr().fuel<=0)return n||en-fp<2.5?(fp=-9,KA("seca")):(fp=en,Le("\u26FD Es tu \xFAltima vuelta","#ffc21a",2300,"Reinicia otra vez para dejarla sin acabar"));EA++,Zr(),ch(),Lh(1)}}function WA(){if(wt!=="run"||st.done)return;if(!vs)return Hp();let n=st.t,t=st.fell;Fu(re,st,vs.s,vs.d,vs.v),st.t=n,st.fell=t,st.sTot=vs.s,st.seguro={s:vs.s,v:vs.v},Xa(),ch()}function KA(n){let t=vl(),e=jr();if(As(null),Y.prueba)return UC(Math.round(st.t*1e3)/1e3);Fn={t:0,como:n};let i;if(Tt("#parcial").className="",n==="vuelta"){let s=Math.round(st.t*1e3)/1e3,r=Bh(),a=Yt.oro.findIndex(g=>s<=g[1]),o=e.best==null?9:Yt.oro.findIndex(g=>e.best<=g[1]),l=Lg(Y,s,gl),c=Jo({jug:Y.jug,m:{...Y.m}}),u=Ff(Y,Y.m.cur);l.lider&&(Y.m.ghost=Va),e.ghost=Va;let d="",h="#fff",f=Xe(s);if(st.t=s,(!Ae||s<Ae.t)&&(d=Ae?`\u{1F3C6} \xA1R\xE9cord del circuito! El anterior: ${Xe(Ae.t)} de ${Ae.name}`:"\u{1F3C6} Primer r\xE9cord del circuito",Ae&&(h="#ffd35a"),Ae={t:s,name:t.nombre,ghost:Va,cp:gl,cuando:Date.now()},XC()),l.lider){h="#8cff2e",f=(Y.jug.length>1?"\u{1F451} ":"")+f;let g=Y.jug.length>1?"Vas primero":"Tu mejor vuelta";d=d||(l.ref!=null?`${g}: ${bA(l.dif)}`:g)}else l.dif!=null&&(h="#ff6b5e",d=`Te faltan ${l.dif===0?"0.001":l.dif.toFixed(3)} s para ganar a ${Y.jug[Y.m.lider].nombre}`,Y.jug.length===1?d=`A ${l.dif.toFixed(3)} s de tu mejor vuelta`:c===Y.m.cur&&u>=0?d=`Sigues t\xFA: te faltan ${Math.max(.001,e.best-Y.m.j[u].best).toFixed(3)} s para adelantar a ${Y.jug[u].nombre}`:c>=0&&Y.m.j[c].best!=null&&(d="Ya no vas el \xFAltimo"));a>=0&&(o<0||a<o)&&(d+=` \xB7 ${Yt.oro[a][0]} ${["Diamante","Oro","Plata","Bronce"][a]}`),e.fuel<=0&&(d+=" \xB7 \u26FD Ya no corres m\xE1s"),Le(f,h,2600,d),l.lider?el():sp(),ll=.35,Fn.x=l}else Pf(Y),Le("\u26FD Sin gasolina","#ff6b5e",2300,e.best!=null?"Tu mejor: "+Xe(e.best):"La vuelta a medias no cuenta"),ln(160,.6,"sawtooth",.25);wt="result",i=Jo({jug:Y.jug,m:{...Y.m}}),Fn.sigue=i===Y.m.cur,Fn.dura=Fn.sigue?2.3:2.7,nv(),Nh(1)}function XC(){Yt.clave?.[0]!=="f"&&Yt.clave?.[0]!=="m"&&Pr(Yt,"azar"),yf(Yt.firma,Ae)||Le("El r\xE9cord no se ha podido guardar","#ffc21a",2500,"El navegador no deja guardar m\xE1s cosas"),$A()}function XA(){let n=Ng(Y,Yt.oro[1][1]),t=n[0];wt="podio",Di(!1),$n(),qA(1),Zr();let e=Y.m.j[t].best!=null,i=Y.jug.length===1;e&&(Bi.viste(Sh(Y.jug[t].num),Y.jug[t].num),el());let s=r=>r==null?"":Yt.oro.find(a=>r<=a[1])?.[0]||"";Ne(`<p class="sub">Mapa ${Y.n} de ${Y.mapas} \xB7 ${me(Yt.nombre)}</p><h2 style="color:${e?Ri(Y.jug[t].num):"#fff"}">${e?(i?"":"\u{1F3C1} ")+me(Y.jug[t].nombre):"Nadie ha acabado"}</h2><table>${n.map((r,a)=>{let o=Y.jug[r],l=Y.m.j[r];return`<tr><td>${a+1}</td><td style="color:${Ri(o.num)}">${me(o.nombre)}</td><td>${Xe(l.best)} ${s(l.best)}</td><td>${ev(l.best,Y.m.j[n[0]].best)}</td>${i?"":`<td>+${o.ult}</td><td><b>${o.puntos}</b></td>`}</tr>`}).join("")}</table>${Ae?`<p>\u{1F3C6} R\xE9cord del circuito: <b>${Xe(Ae.t)}</b> de <b>${me(Ae.name)}</b></p>`:""}${Lt(Wo(Y)?"sigmapa":"final",Wo(Y)?"Siguiente mapa \u25B6":i?"Terminar \u25B6":"Ver el podio \u25B6",1)}`,"lado")}function qC(){let n=Fg(Y),t=n.map(r=>Y.jug[r]),e=t.length===1;wt="final",Di(!1),$n();try{localStorage.removeItem("ca.partida")}catch{}Zr();let i=t[0];i.puntos&&(Bi.viste(Sh(i.num),i.num),el(),kC());let s=(r,a)=>t[r]?`<div><b>${me(t[r].nombre)}</b><i style="--c:${Ri(t[r].num)};height:${a}%">${r+1}</i></div>`:"<div></div>";Ne(`<p class="sub">Final \xB7 ${Y.mapas} ${Y.mapas===1?"mapa":"mapas"}</p><h2 style="color:${Ri(i.num)}">${i.puntos?(e?"":"\u{1F3C6} ")+me(i.nombre):"Sin ganador"}</h2>${e?"":`<div class="podio">${s(1,58)}${s(0,78)}${s(2,42)}</div>`}<table>${t.map((r,a)=>`<tr><td>${a+1}</td><td style="color:${Ri(r.num)}">${me(r.nombre)}</td><td>${r.victorias} ${r.victorias===1?"mapa":"mapas"}</td><td><b>${r.puntos}</b> puntos</td></tr>`).join("")}</table>${Lt("start","Revancha",1)}${Lt("menu","Men\xFA")}`,"lado","menu")}function qA(n){if(!Y?.m||Y.prueba||n&&!Wo(Y))return;let{casa:t,oro:e,firma:i,...s}=Yt,r={v:1,sin:1,fis:te.ver,cuando:Date.now(),P:Y,mapa:{...s,casa:{t:t.t,cp:t.cp,f:t.f,k:t.k,humano:t.humano}}};ml("ca.partida",r)||ml("ca.partida",{...r,P:{...Y,m:{...Y.m,ghost:null,j:Y.m.j.map(a=>({...a,ghost:null}))}}})}async function YC(){let n=Np();if(!n)return ys();rr(),Fp(),Hn&&Dh(1);let t=++Be;Y=n.P,Ne(""),wt="obra",ke={fase:"busca",t:0},ui=1;let e=n.mapa;e.fijo!==void 0&&(e.clave||="f"+e.fijo),e.casa?.k>0||(e.casa=await Ua(e.layout,e.y0)),t===Be&&(await Ml(200),!(!await mr(e)||t!==Be)&&(ui=0,Y.m.cur>=0&&Y.m.j[Y.m.cur].fuel>0&&Y.m.cur!==Y.m.lider||Y.jug.length===1&&Y.m.j[0].fuel>0?JA():qa()))}function Ch(){if(qe||wt!=="run"&&wt!=="count")return;qe=!0,As(null);let n=Yi(),t=(i,s,r)=>Lt(i,s+(r&&de.visto?` <small>${r}</small>`:"")),e=!GA()||Wo(Y);Ne(`<h2>Pausa</h2>${Lt("resume","Seguir",1)}${t("retry","Reiniciar vuelta",n?"B":"\u25CB")}${t("control","Volver al \xFAltimo control",n?"Y":"\u25B3")}${Y.prueba?Lt("evuelve","\u{1F6E0} Volver al editor"):`${Y.jug.length>1?Lt("pasa","\u{1F3F3} Rendirse en este mapa"):""}${Lt("salta",e?"\u23ED Siguiente circuito":"\u{1F3C1} Acabar la partida")}${Zn("sombra")}`}<div class="dosb">${Lt("camara","\u{1F4F7} C\xE1mara")}${Lt("mute","\u{1F50A} Sonido")}${Lt("musica","\u{1F3B5} M\xFAsica")}</div><div class="dosb">${Lt("ayuda","\u{1F3AE} Mando y reglas")}${Lt("menu","Salir al men\xFA")}</div>`,"lado","resume")}function Ah(){qe=!1,Ne(""),ul=0}function jC(){qe=!1,As(null),Pf(Y),Ne(""),qa()}function Ti(n){rr();let t;[n,t]=n.split(/:(.*)/),n!=="ayuda"&&n!=="camara"&&tp(),{start:()=>mA(),sigue:YC,opciones:EC,piezas:cA,circuitos:uA,circ:()=>IC(t),corre:()=>mA(t||lr.clave),salta:QC,ficha:wh,piezas0:()=>{dt.pide={},dt.resto="sorpresa",Mh(),Wa(cA)},fav:()=>{Pr(Yt,"fav"),Le("\u2B50 Mapa guardado","#8cff2e",1800,"Est\xE1 en \xABLos m\xEDos\xBB"),Wa(wh)},retoca:()=>dl({...lr.como==="mano"?{id:lr.m.id}:{},nombre:Yt.nombre,tema:Yt.tema,semilla:Yt.semilla,piezas:Ho(Yt),humano:Yt.casa.humano?{t:Yt.casa.t,cp:Yt.casa.cp}:null}),comparte:()=>RC(wt==="editor"?Gt.mapa():Yt),brec:()=>{hA("brec")&&(bf(On(lr.m.layout)),Ae=null,Wa(Tp))},bmapa:()=>{hA("bmapa")&&(Cf(lr.clave.slice(1)),dt.modo==="mios"&&!Si().length&&(dt.modo="azar"),uA())},crear:LC,ebor:()=>dl(qs()),enuevo:()=>dl({piezas:[{k:"curva",lado:1,grados:90,radio:70}],tema:QA()}),eazar:FC,emas:()=>fl(()=>Gt.anade()||Le("No caben m\xE1s piezas","#ffc21a"),"et"),emenos:()=>fl(()=>Gt.quita()),edes:()=>fl(()=>Gt.deshace()),eprueba:PC,eguarda:fA,eguarda2:()=>{dA(),fA()},eok:NC,evuelve:()=>{wt==="editor"?fr():dA()},esal:()=>{$n(),ys()},nombres:HC,ayuda:zA,prueba:zC,menu:ys,final:qC,turno:qa,go:()=>Lh(2.4),otro:()=>{Y.vistos?.pop(),Up()},sigmapa:Pp,resume:Ah,retry:()=>{Ah(),wt==="run"&&Hp(!0)},control:()=>{Ah(),WA()},pasa:jC,pantalla:()=>Dh(),volver:()=>{qe?(qe=!1,Ch()):ys()},camara:()=>{Ge.modo^=1,Le(Ge.modo?"C\xE1mara en el cap\xF3":"C\xE1mara de detr\xE1s","#fff",900)},mute:()=>Le(ap()?"Sonido apagado":"Sonido encendido"),musica:()=>{dt.music=!dt.music,Mh(),uh(dt.music),Le(dt.music?"M\xFAsica encendida":"M\xFAsica apagada")}}[n]?.()}Tt("#over").addEventListener("click",n=>{let t=n.target.closest("[data-f]");if(t){Bp(t.dataset.f,+(n.target.closest("[data-d]")?.dataset.d||1));return}let e=n.target.closest("[data-a]");e&&Ti(e.dataset.a)});Tt("#over").addEventListener("input",n=>{if(n.target.id==="enom"){Gt.m.nombre=n.target.value.trim()||Gt.m.nombre,Gt.guardado=!1;return}n.target.dataset.i!=null&&(dt.names[+n.target.dataset.i]=n.target.value,Mh())});{let n=new Map,t=Tt("#c"),e=0,i=0,s=()=>wt==="editor"&&Gt?.plano,r=a=>{if(!(!n.delete(a.pointerId)||!s())&&a.type==="pointerup"&&!n.size&&e<9&&Tt("#edi")){let o=Gt.plano.toca(a.clientX,a.clientY);Gt.ve(o)&&(ka(),Wa(fr))}};t.addEventListener("pointerdown",a=>{if(s()){rr(),n.size||(e=0),n.set(a.pointerId,[a.clientX,a.clientY]),i=0;try{t.setPointerCapture(a.pointerId)}catch{}}}),t.addEventListener("pointermove",a=>{let o=n.get(a.pointerId);if(!o||!s())return;let l=a.clientX-o[0],c=a.clientY-o[1];if(e+=Math.abs(l)+Math.abs(c),o[0]=a.clientX,o[1]=a.clientY,n.size===1)e>8&&Gt.plano.gira(l,c);else if(n.size===2){let[u,d]=[...n.values()],h=Math.hypot(u[0]-d[0],u[1]-d[1]);i&&Gt.plano.acerca(i/h),i=h}});for(let a of["pointerup","pointercancel"])t.addEventListener(a,r);t.addEventListener("wheel",a=>{s()&&(a.preventDefault(),Gt.plano.acerca(Math.exp(a.deltaY*.0012)))},{passive:!1})}var ZC={triangulo:"control",cuadrado:"control",l1:"camara",r1:"camara"},pr={l1:()=>fl(()=>Gt.elige(-1)),r1:()=>fl(()=>Gt.elige(1)),triangulo:()=>Ti("emas"),cuadrado:()=>Ti("emenos"),reinicia:()=>Ti("emenos"),deshace:()=>Ti("edes")};pr.antes=pr.l1;pr.despues=pr.r1;pr.anade=pr.triangulo;function YA(n){if(wt==="editor"&&Tt("#edi")&&pr[n])return pr[n]();if(n=ZC[n]||n,n==="sinmando"){wt==="menu"&&ys();return}if(n==="conectado"){Le("\u{1F3AE} Mando conectado","#8cff2e"),hl=!0,dr();return}if(n==="desconectado")return Le("\u{1F3AE} Mando desconectado","#ffc21a"),Ch();if(n==="mudo")return Ti("mute");if(n==="pantalla")return Dh();if(Ih()){if(Th){(n==="escape"||n==="enter")&&Ti("ayuda");return}let t=hr(),e=t[zn];if(/^(arriba|abajo|izq|der)$/.test(n))return hl=!0,/izq|der/.test(n)&&e?.dataset.f?Bp(e.dataset.f,n==="der"?1:-1):(zn+=/arriba|izq/.test(n)?-1:1,ka()),dr();if(/^(ok|enter|espacio)$/.test(n)){let i=hl||n==="ok"?e:t.find(s=>s.classList.contains("big"));return i?i.dataset.f?(Bp(i.dataset.f,1),dr()):Ti(i.dataset.a):void 0}if(/^(o|escape|borra)$/.test(n)){Sp&&Ti(Sp);return}n==="pausa"&&(qe?Ah():t.find(i=>i.classList.contains("big"))?.click());return}if(wt==="obra"){/^(ok|enter|espacio|o)$/.test(n)&&KC();return}if(wt==="result"){Fn.t>.55&&/^(ok|enter|espacio|o|reinicia|borra)$/.test(n)&&qa();return}/^(o|reinicia|borra)$/.test(n)?Hp():/^(control|enter)$/.test(n)?WA():/^(pausa|escape)$/.test(n)?Ch():n==="camara"&&Ti("camara")}qg(Tt("#vol"),Tt("#pomo"),Tt("#tb"),()=>rr());Tt("#tx").addEventListener("click",()=>Jf("reinicia"));Tt("#tp").addEventListener("click",()=>Jf("pausa"));document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("visibilitychange",()=>{document.hidden?Ch():Y&&Fp()});async function jA(){if(!(!yh||!/^https?:$/.test(location.protocol)||wt!=="menu"))try{let n=(await(await fetch("version.json?"+Date.now(),{cache:"no-store"})).json()).juego;if(!/^[0-9a-f]{8}$/.test(n)||n===yh||sessionStorage.getItem("ca.ver")===n||wt!=="menu")return;sessionStorage.setItem("ca.ver",n);let t=new URL(location.href);t.searchParams.set("v",n),location.replace(t)}catch{}}setTimeout(jA,1500);setInterval(jA,6e4);var Ka=!1,ur=0,zp=0,vh=0,pp=!1,mp=1,gp=0,Ap=0,vp=0,cr={steer:0,gas:1,brake:0};var Sn={hit:0,lado:0,cae:0},xp={steer:0,gas:0,brake:.35,digital:!1};function AA(){let n=st.p,t=st.q,e=Math.round;Va.push([e(n[0]*100)/100,e(n[1]*100)/100,e(n[2]*100)/100,e(t[0]*1e3)/1e3,e(t[1]*1e3)/1e3,e(t[2]*1e3)/1e3,e(t[3]*1e3)/1e3])}function Mp(n,t){let e=st.fell;Pu(re,st,n,t),st.hit>Sn.hit&&(Sn.hit=st.hit,Sn.lado=st.raspaLado),st.landed>Sn.cae&&(Sn.cae=st.landed),st.fell!==e&&(Xa(),wt==="run"&&st.fell!==e&&Zi(900,.3,.25,200))}function $C(n){if(wt==="count"){let t=Math.ceil(ol/.8);ol-=n;let e=Math.ceil(ol/.8);ol<=0?(wt="run",bh(Tt("#count"),""),ln(880,.45),Le("\xA1YA!","#8cff2e",550)):e!==t&&e>0&&(bh(Tt("#count"),e),ln(440,.16))}else if(wt==="run"){let t=jr();if(Ka&&(cr=Da(re,st,Cp)),!Va.length){let e=Ka?cr:ci;if(!(e.gas>.1||e.brake>.1))return;AA()}if(Mp(Ka?cr:ci,n),t.fuel>0&&(t.fuel-=n)<=0&&(t.fuel=0,Le("\u26FD Sin gasolina","#ffc21a",2300,"Acaba esta vuelta: es la \xFAltima"),ln(160,.6,"sawtooth",.25)),mh+=n,mh>=1/30&&(mh-=1/30,AA()),or<re.cps.length&&st.sTot>=re.cps[or]){let e=Bh(),i=Math.round(st.t*1e3)/1e3,s=e.cp&&e.cp.length===re.cps.length?e.cp[or]:null,r=s==null?null:i-s;r!=null&&(zp=r),gl.push(i),vs={s:re.cps[or],d:Ii(st.d,-6,6),v:Math.max(18,st.vel)},Ip("CONTROL "+(or+1),r==null?Xe(i):bA(r),r==null?"#fff":r<=0?"#8cff2e":"#ff6b5e"),ip(or,r==null||r<=0),or++}st.parado>1.1&&en-fh>6&&(fh=en,Le("Marcha atr\xE1s","#ffc21a",2600,(de.visto?Yi()?"Mant\xE9n LT, o pulsa Y":"Mant\xE9n L2, o pulsa \u25B3":Hn?"Mant\xE9n FRENO, o ve al \xFAltimo control desde la pausa":"Mant\xE9n \u2193, o pulsa Intro")+(Hn&&!de.visto?"":" para volver al \xFAltimo control"))),st.vel>6&&!st.air&&st.f[0]*st.q2.t[0]+st.f[1]*st.q2.t[1]+st.f[2]*st.q2.t[2]<-.4&&st.v[0]*st.q2.t[0]+st.v[1]*st.q2.t[1]+st.v[2]*st.q2.t[2]<-4?(gA+=n)>.7&&en-fh>3&&(fh=en,Le("\u21BB Vas al rev\xE9s","#ffc21a",1800)):gA=0,st.done&&KA("vuelta")}else if(wt==="result"){if(st.vel>.5){st.done=!1;let t=st.t,e=st.sTot;st.sTot=0;let i=Da(re,st);xp.steer=i.steer,xp.brake=st.vel>14?.35:0,Mp(xp,n),st.t=t,st.sTot=e}}else wt==="menu"&&(cr=Da(re,st,Cp),Mp(cr,n),(st.done||st.parado>3||st.t>150)&&(st=Fr(re),Xa()))}function ZA(n){if(!(qe||!re)){if(wt==="obra"&&WC(n),wt==="result"&&(Fn.t+=n,Fn.t>Fn.dura))return qa();if(/run|count|result|menu/.test(wt)){for(xh+=n;xh>=Qs;)Al.p.copy(Ja.p),Al.q.copy(Ja.q),$C(Qs),_p(Ja),xh-=Qs;t_(n)}}}var Wr=new k,rl=new k,yp=new k,Kr=new k,bp=[0,0,0,0],vA=0;function ph(n,t){if(wt==="run"&&(jg(n,t),Hn&&n>.3&&en-vA>.12)){vA=en;try{navigator.vibrate?.(Math.min(60,t*n*.4))}catch{}}}function t_(n){if(gp-=n,Ap-=n,vp-=n,Wr.fromArray(st.n),rl.fromArray(st.v),Sn.hit>2?(Ge.sacude(Math.min(1.2,Sn.hit/22)),gp<=0&&(Yf(Math.min(1,Sn.hit/25)),gp=.18,ph(Math.min(1,Sn.hit/18),90+Sn.hit*6)),Ms.chispa(Kr.fromArray(df(st,-Sn.lado*1.05,-.05,1.8)),Wr,rl,Math.min(3,Sn.hit/6))):st.raspa>.8&&st.vel>15&&vp<=0&&(vp=.03,Ms.chispa(Kr.fromArray(df(st,-st.raspaLado*1.05,-.1+Math.random()*.3,Math.random()*3.6-1.8)),Wr,rl,.5),ph(.22,40)),Sn.cae>4){let a=Math.min(1,Sn.cae/24);if(Ge.sacude(a*.9),jf(a),ph(a,160),a>.3)for(let o=0;o<4;o++)Ms.golpe(Kr.fromArray(hf(st,o)),Wr,rl,a)}Sn.hit=Sn.cae=0,st.boostT>0&&!pp&&($f(),ph(.35,260)),pp=st.boostT>0,ur=pp?1:Math.max(0,ur-n*2.2),st.marcha!==mp&&(st.marcha>mp&&st.gas>.5&&(vh=1,Zf()),mp=st.marcha),vh=Math.max(0,vh-n*7);let t=Ii((st.dr-.15)*1.2,0,1)*Ii(st.vel/25,0,1),e=st.gas>.6&&st.vel<9&&wt==="run"?1-st.vel/9:0,i=st.brake>.1&&st.vel>8?.5:0,s=0;for(let a=0;a<4;a++)bp[a]=st.toca[a]?Math.max(st.e.desl[a]?Math.max(t*(a<2?.6:1),i,.16):0,a>1?e*.8:0):0,s=Math.max(s,bp[a]);st.chirria=st.air?0:s*1.15;let r=Ap<=0;s>.05&&yp.fromArray(st.l);for(let a=0;a<4;a++){let o=bp[a];if(o<.05){Ms.marca(a,Kr,Wr,yp,0,0);continue}Kr.fromArray(hf(st,a)),Ms.marca(a,Kr,Wr,yp,o,a<2?.13:.16),r&&o>.22&&Ms.humo(Kr,rl,Wr,Math.min(1,o*1.1))}r&&(Ap=1/48)}var e_=[],Xr={comp:null,delta:0,vel:0,brake:0,boost:0,dr:0},_n={vel:0,turbo:0,velo:0,golpe:0,t:0,coche:null};function pl(n,t){if(wt==="editor")return en+=n,Gt.plano.paso(n,DC()),_n.vel=_n.turbo=_n.velo=_n.golpe=0,_n.coche=null,_n.t=en,_n.escena=Gt.plano.es,ae.dibuja(Gt.plano.cam,_n);if(_n.escena=null,!re)return;en+=n,gh+=Ii(ui-gh,-n*4.2,n*4.2),ll=Math.max(0,ll-n*1.6);let e=wt==="run"||wt==="menu",i=wt==="obra";nl.lerpVectors(Al.p,Ja.p,t),hh.slerpQuaternions(Al.q,Ja.q,t),Bi.root.position.copy(nl),Bi.root.quaternion.copy(hh),i?(ke.fase==="sube"||ke.fase==="remata"?Ge.obra(n,re,Math.min(ke.s,re.length-60),en):ke.fase==="paseo"?Ge.dron(n,re,ke.s,en,{alto:24,atras:70}):Ge.general(n,SA,en),Ge.lado(Ih()&&innerWidth>innerHeight?.55:0)):/ready|podio|final/.test(wt)?(Ge.escaparate(n,nl,hh,st,en),Ge.lado(1)):(Ge.carrera(n,nl,hh,st,re,ur),Ge.lado(wt==="menu"?.75:0));let s=!i&&!(Ge.modo===1&&/run|count|result/.test(wt));Bi.root.visible=s,Bi.detalle(/ready|podio|final/.test(wt)),zt.uNorte.value.fromArray(st.q2.n),s&&(Xr.comp=st.comp,Xr.delta=wt==="ready"?Math.sin(en*.8)*.35:st.delta,Xr.vel=e||wt==="result"?st.vel:0,Xr.brake=wt==="menu"?cr.brake:wt==="result"?.4:wt==="run"?Ka?cr.brake:ci.brake:0,Xr.boost=Math.max(ur,vh*.45),Xr.dr=st.dr,Bi.mueve(Xr,n,en));let r=wt==="run"?TA():e_,a=Math.floor(st.t*30),o=0;for(let c=0;c<Math.max(r.length,qr.length);c++){let u=r[c],d=u&&u[0];if(!d||a>=d.length){qr[c]&&(qr[c].root.visible=!1);continue}let h=mC(c),f=d[a],g=d[Math.min(d.length-1,a+1)],v=st.t*30-a;h.root.visible=!0,h.root.position.set(cp(f[0],g[0],v),cp(f[1],g[1],v),cp(f[2],g[2],v)),h.root.quaternion.set(f[3],f[4],f[5],f[6]).slerp(AC.set(g[3],g[4],g[5],g[6]),v);let p=o<6&&h.root.position.distanceTo(Ge.c.position)<70;p&&o++,h.pinta(Ii((h.root.position.distanceTo(nl)-2)/7,.1,1),p),(h.col!==u[1]||h.num!==u[2])&&h.color(h.col=u[1],h.num=u[2])}Ms.paso(qe?0:n,ae.h);let l=st.vel/91;_n.vel=e?Math.max(0,l-.42)*.95+ur*.45:0,_n.turbo=e?ur:0,_n.velo=gh,_n.golpe=ll*ll,_n.t=en,_n.coche=s?Bi.root:null,s||(zt.uCocheN.value=0),ae.dibuja(Ge.c,_n)}var $A=()=>{Tt("#meds").style.display=Tt("#rivalt").style.display=Y?.prueba&&Yt.casa.t>=99?"none":"";let n=Tt("#recor");n.style.display=Ae&&!Y?.prueba&&Y?.m?.lider>=0?"":"none",Ae&&(n.firstChild.innerHTML=`\u{1F3C6} ${Xe(Ae.t)} <small>${me(Ae.name)}</small>`)},_h={},wp=(n,t)=>{_h[n]!==t&&(_h[n]=t,Tt(n).textContent=t)},n_=(n,t)=>{let e=n+"~";_h[e]!==t&&(_h[e]=t,Tt(n).style.transform=t)};function i_(){let n=vl(),t=Bh();Tt("#hud").style.setProperty("--jug",Ri(n.num)),Tt("#nom").textContent=n.nombre,Tt("#mapa div").innerHTML=`<small>${Y.prueba?"Prueba":`Mapa ${Y.n} de ${Y.mapas}`}</small>${me(Yt.nombre)}`,$A(),Tt("#rivalt div").innerHTML=`<small>A batir</small> ${Xe(t.t)} <small>${me(t.nombre)}</small>`;let e=jr().best,i=e==null?4:Yt.oro.findIndex(r=>e<=r[1]),s=Yt.oro.slice(0,i<0?4:i).slice(-2);Tt("#meds div").textContent=s.length?s.map(r=>r[0]+" "+Xe(r[1])).join("  "):"\u{1F48E} \xA1Todas las medallas!",nv(),Nh(1)}var tv=n=>n<=0?"":n<10?"low":n/Y.gasolina<.35?"med":"",xs=null,ev=(n,t)=>n==null||n===t?"":`<s>+${(n-t).toFixed(3)}</s>`;function nv(){if(Y.prueba){Tt("#tabla").innerHTML="",xs=null;return}let n=Hr(Y),t=Y.m.j[n[0]].best,e=Y.m.cur,i=innerHeight<520||innerHeight>innerWidth?4:8,s=n;n.length>i&&(s=n.indexOf(e)<i?n.slice(0,i):[...n.slice(0,i-1),e]),Tt("#tabla").innerHTML=s.map(r=>{let a=Y.jug[r],o=Y.m.j[r];return`<div class="tf${r===e?" yo":""}${o.fuel<=0?" no":""}"><div><span>${o.best==null?"\xB7":n.indexOf(r)+1}</span><em style="color:${Ri(a.num)}">${r===Y.m.lider?"\u{1F451} ":""}${me(a.nombre)}</em>${ev(o.best,t)}<b>${Xe(o.best)}</b></div><u class="${tv(o.fuel)}"><i data-g="${r}" style="transform:scaleX(${(o.fuel/Y.gasolina).toFixed(4)})"></i></u></div>`}).join(""),xs=Tt(`[data-g="${e}"]`)}function Nh(){if(!Y?.m||Y.m.cur<0||!/run|count|result/.test(wt))return;let n=jr();if(wp("#time",Xe(wt==="count"?0:st.t)),wp("#kmh",String(Math.round(st.vel*3.6))),wp("#mar",wt!=="count"&&st.vel>2?st.marcha+"\xAA":"N"),n_("#rpm i",`scaleX(${Ii(wt==="count"?ci.gas*.6:st.rpm,.04,1).toFixed(2)})`),xs){let t=`scaleX(${(n.fuel/Y.gasolina).toFixed(4)})`,e=tv(n.fuel);xs.k!==t&&(xs.style.transform=xs.k=t),xs.c!==e&&(xs.parentNode.className=xs.c=e)}}function iv(){wt==="run"&&!qe?As({v:st.vel,gas:Ka?cr.gas:ci.gas,marcha:st.marcha,aire:st.air,chirria:st.chirria||0,raspa:st.raspa,cambio:st.cambio,turbo:st.boostT,rpm:st.rpm}):wt==="count"&&!qe?As({v:0,gas:ci.gas,marcha:1,aire:!1,chirria:0,raspa:0,parado:!0}):As(null),ar.state=wt==="editor"?"menu":wt,ar.paused=qe,ar.v=wt==="run"?st.vel:0,ar.turbo=ur,ar.on=dt.music,ar.obra=ke&&wt==="obra"?ke.fase==="sube"?ke.s/re.length:ke.fase==="busca"?0:1:0,ar.delante=wt==="result"?!!Fn?.x?.lider:zp<=0,rp(ar)}var ar={},ul=0,xh=0,sv=!1,xA=0,s_=/[?&]diag/.test(location.search),MA=0;function rv(n){requestAnimationFrame(rv),av++;let t=performance.now();if(sv){ul=n;return}let e=ul?(n-ul)/1e3:1/60;ul=n;let i=Yg(Math.min(.1,e));ci.steer=de.steer,ci.gas=de.gas,ci.brake=de.brake,ci.digital=de.digital;for(let r=0;r<i.length;r++)YA(i[r]);if(Th&&GC(Math.min(.1,e)),!re)return;let s=Qa.suaviza(e);if(dt.quality==="auto"&&!document.hidden&&e<.25){let r=Qa.vigila(e,ae,wt!=="run"),a=/run|count/.test(wt);r===2?(ae.calidad(CA(),a),ml("ca.cal",ae.nivel)):r&&ae.nivel+r>=0&&ae.nivel+r<=3&&(r<0||!yA)&&(r>0&&(yA=!0),ae.escala=1,ae.calidad(ae.nivel+r,a),ml("ca.cal",ae.nivel)),a||ae.alDia()}if(ZA(s),wt==="run"&&!qe){let r=jr().fuel;r>0&&r<10&&(xA-=s)<=0&&(ln(990,.08,"square",.1),xA=Math.max(.25,r/10))}iv(),Nh(),pl(qe?0:s,qe?1:xh/Qs),Rp=performance.now()-t,s_&&(MA+=e)>.5&&(MA=0,Tt("#diag").textContent=`${Qa.fps.toFixed(0)} fps \xB7 refresco ${(1/Qa.T).toFixed(0)} Hz \xB7 gr\xE1fica ${ae.gpu?ae.gpu.toFixed(1)+" ms":"sin medir"} \xB7 procesador ${Rp.toFixed(1)} ms
calidad ${ae.nivel} \xB7 nitidez ${ae.escala.toFixed(2)} \xB7 ${ae.w}\xD7${ae.h}
${ae.r.info.render.calls} dibujos \xB7 ${(ae.r.info.render.triangles/1e3).toFixed(0)}k tri\xE1ngulos
${al.slice(0,70)}`)}var yA=!1,av=0,Rp=0;async function r_(){Lp();let n=await Eh(dt.modo==="azar"?"f"+Math.floor(Math.random()*Or.length):xl().clave);await mr(n),ui=0,ys(),OC(),requestAnimationFrame(rv)}window.__ca={get quienes(){return TA().map(n=>n[2])},get state(){return wt},get P(){return Y},get car(){return st},get tr(){return re},get mapa(){return Yt},get record(){return Ae},get nivel(){return ae.nivel},get obra(){return ke},get fin(){return Fn},get reinicios(){return EA},get cuadros(){return av},get cpu(){return Rp},get paused(){return qe},get ed(){return Gt},get sombras(){return qr.filter(n=>n.root.visible).length},AR:Hu,action:Ti,suceso:YA,cfg:dt,inp:ci,ent:de,scene:ae.es,cam:Ge,renderer:ae.r,M:ae,U:zt,A:lp,ritmo:Qa,menu:ys,stop(n=!0){sv=n},auto(n){Ka=n},quality(n){dt.quality=n,Lp()},manda(n){Object.assign(ci,n)},prisa(n=!0){VA=n},async mapaFijo(n){Be++;let t=await BA(n);return await mr(t),wt==="menu"&&Rh(),t.nombre},async azar(n,t){return await Up(n,t),Yt.nombre},dibuja:()=>pl(1/60,1),run(n,t=!0){let e=Math.max(1,Math.round(n*60));for(let i=0;i<e;i++)if(Jr.t+=1/60,ZA(1/60),iv(),e-i<150){let s=ae.dibuja;ae.dibuja=()=>{},pl(1/60,1),ae.dibuja=s}Nh(1),t&&pl(1/60,1)}};r_().catch(n=>{let t=Tt("#over .sub");throw t&&(t.textContent="El juego no ha podido arrancar ("+(n?.message||"error")+"). Recarga la p\xE1gina."),n});})();
