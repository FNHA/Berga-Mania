(()=>{var tx=Object.defineProperty;var Xp=(n,t)=>{for(var e in t)tx(n,e,{get:t[e],enumerable:!0})};var Im=0,dd=1,Rm=2;var Cr=1,Dm=2,xa=3,Ji=0,cn=1,Ue=2,_r=0,Ns=1,kn=2,fd=3,pd=4,Lm=5;var Sr=100,Nm=101,Fm=102,Pm=103,Um=104,Om=200,Hm=201,zm=202,Gm=203,md=204,gd=205,km=206,Qm=207,Vm=208,Jm=209,Wm=210,Km=211,Xm=212,qm=213,Ym=214,nc=0,ic=1,sc=2,Es=3,rc=4,ac=5,oc=6,lc=7,Ad=0,jm=1,Zm=2,si=0,xd=1,vd=2,Md=3,yd=4,bd=5,wd=6,Cd=7;var _d=300,ds=301,Fs=302,vo=303,Mo=304,ua=1e3,zi=1001,cc=1002,Pe=1003,Pc=1004;var Sd=1005;var Qe=1006,$m=1007;var fs=1008;var Nn=1009,Ed=1010,Bd=1011,va=1012,Uc=1013,bi=1014,Qn=1015,Tn=1016,Oc=1017,Hc=1018,Er=1020,Td=35902,yo=35899,Id=1021,bo=1022,Vn=1023,ki=1026,Wi=1027,zc=1028,Gc=1029,Ps=1030,kc=1031;var Qc=1033,wo=33776,Co=33777,_o=33778,So=33779,Vc=35840,Jc=35841,Wc=35842,Kc=35843,Xc=36196,qc=37492,Yc=37496,jc=37488,Zc=37489,Eo=37490,$c=37491,tu=37808,eu=37809,nu=37810,iu=37811,su=37812,ru=37813,au=37814,ou=37815,lu=37816,cu=37817,uu=37818,hu=37819,du=37820,fu=37821,pu=36492,mu=36494,gu=36495,Au=36283,xu=36284,Bo=36285,vu=36286;var to=2300,uc=2301,tc=2302,sd=2303,rd=2400,ad=2401,od=2402;var t0=3200;var Rd=0,e0=1,ps="",hn="srgb",eo="srgb-linear",no="linear",Ae="srgb";var ec=7680;var n0=519,i0=512,s0=513,r0=514,Dd=515,a0=516,o0=517,Ld=518,Nd=519,Fd=35044,Ma=35048;var Pd="300 es",ei=2e3,ha=2001;function ex(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var nx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nx.Float16Array=Float16Array);function ix(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function l0(){let n=io("canvas");return n.style.display="block",n}var qp={},da=null;function so(...n){let t="THREE."+n.shift();da?da("log",t,...n):console.log(t,...n)}function c0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function kt(...n){n=c0(n);let t="THREE."+n.shift();if(da)da("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=c0(n);let t="THREE."+n.shift();if(da)da("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Gi(...n){let t=n.join(" ");t in qp||(qp[t]=!0,kt(...n))}function u0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var h0={[nc]:nc,[sc]:oc,[rc]:rc,[Es]:ac,[ic]:ic,[oc]:sc,[lc]:lc,[ac]:Es},Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lh=Math.PI/180,hc=180/Math.PI;function Br(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function sx(n,t){return(n%t+t)%t}function Nh(n,t,e){return(1-e)*n+e*t}function Mu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function yu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function d0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function f0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==p||u!==g){let m=l*h+c*p+u*g+d*x;m<0&&(h=-h,p=-p,g=-g,x=-x,m=-m);let f=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);f=Math.sin(f*y)/S,o=Math.sin(o*y)/S,l=l*f+h*o,c=c*f+p*o,u=u*f+g*o,d=d*f+x*o}else{l=l*f+h*o,c=c*f+p*o,u=u*f+g*o,d=d*f+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+u*d+l*p-c*h,t[e+1]=l*g+u*h+c*d-o*p,t[e+2]=c*g+u*p+o*h-l*d,t[e+3]=u*g-o*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fh.copy(this).projectOnVector(t),this.sub(Fh)}reflect(t){return this.sub(Fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fh=new k,Yp=new en,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],g=i[8],x=s[0],m=s[3],f=s[6],y=s[1],S=s[4],M=s[7],_=s[2],v=s[5],A=s[8];return r[0]=a*x+o*y+l*_,r[3]=a*m+o*S+l*v,r[6]=a*f+o*M+l*A,r[1]=c*x+u*y+d*_,r[4]=c*m+u*S+d*v,r[7]=c*f+u*M+d*A,r[2]=h*x+p*y+g*_,r[5]=h*m+p*S+g*v,r[8]=h*f+p*M+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,p=c*r-a*l,g=e*d+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ph.makeScale(t,e)),this}rotate(t){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ph.makeRotation(-t)),this}translate(t,e){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ph=new Kt,jp=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zp=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rx(){let n={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=ca(s.r),s.g=ca(s.g),s.b=ca(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[eo]:{primaries:t,whitePoint:i,transfer:no,toXYZ:jp,fromXYZ:Zp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:jp,fromXYZ:Zp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var ce=rx();function os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ca(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qr,dc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qr===void 0&&(qr=io("canvas")),qr.width=t.width,qr.height=t.height;let s=qr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=qr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(os(e[i]/255)*255):e[i]=os(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ax=0,fa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uh(s[a].image)):r.push(Uh(s[a]))}else r=Uh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Uh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var ox=0,Oh=new k,Sn=class n extends Qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zi,s=zi,r=Qe,a=fs,o=Vn,l=Nn,c=n.DEFAULT_ANISOTROPY,u=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Br(),this.name="",this.source=new fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oh).x}get height(){return this.source.getSize(Oh).y}get depth(){return this.source.getSize(Oh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_d)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ua:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ua:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=_d;Sn.DEFAULT_ANISOTROPY=1;var Me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(p+1)/2,_=(f+1)/2,v=(u+h)/4,A=(d+x)/4,b=(g+m)/4;return S>M&&S>_?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=v/i,r=A/i):M>_?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=v/s,r=b/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=A/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends Qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ro=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,d,h,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,d,h,p,g,x,m)}set(t,e,i,s,r,a,o,l,c,u,d,h,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Yr.setFromMatrixColumn(t,0).length(),r=1/Yr.setFromMatrixColumn(t,1).length(),a=1/Yr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,p=a*d,g=o*u,x=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,p=l*d,g=c*u,x=c*d;e[0]=h+x*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-g,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,p=l*d,g=c*u,x=c*d;e[0]=h-x*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,p=a*d,g=o*u,x=o*d;e[0]=l*u,e[4]=g*c-p,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-h*d,e[8]=g*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*d+g,e[10]=h-x*d}else if(t.order==="XZY"){let h=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=a*u,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lx,t,cx)}lookAt(t,e,i){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ws.crossVectors(i,Hn),ws.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ws.crossVectors(i,Hn)),ws.normalize(),Cl.crossVectors(Hn,ws),s[0]=ws.x,s[4]=Cl.x,s[8]=Hn.x,s[1]=ws.y,s[5]=Cl.y,s[9]=Hn.y,s[2]=ws.z,s[6]=Cl.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],y=i[3],S=i[7],M=i[11],_=i[15],v=s[0],A=s[4],b=s[8],D=s[12],B=s[1],F=s[5],I=s[9],E=s[13],L=s[2],R=s[6],O=s[10],U=s[14],H=s[3],N=s[7],K=s[11],tt=s[15];return r[0]=a*v+o*B+l*L+c*H,r[4]=a*A+o*F+l*R+c*N,r[8]=a*b+o*I+l*O+c*K,r[12]=a*D+o*E+l*U+c*tt,r[1]=u*v+d*B+h*L+p*H,r[5]=u*A+d*F+h*R+p*N,r[9]=u*b+d*I+h*O+p*K,r[13]=u*D+d*E+h*U+p*tt,r[2]=g*v+x*B+m*L+f*H,r[6]=g*A+x*F+m*R+f*N,r[10]=g*b+x*I+m*O+f*K,r[14]=g*D+x*E+m*U+f*tt,r[3]=y*v+S*B+M*L+_*H,r[7]=y*A+S*F+M*R+_*N,r[11]=y*b+S*I+M*O+_*K,r[15]=y*D+S*E+M*U+_*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15],y=l*p-c*h,S=o*p-c*d,M=o*h-l*d,_=a*p-c*u,v=a*h-l*u,A=a*d-o*u;return e*(x*y-m*S+f*M)-i*(g*y-m*_+f*v)+s*(g*S-x*_+f*A)-r*(g*M-x*v+m*A)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],y=e*o-i*a,S=e*l-s*a,M=e*c-r*a,_=i*l-s*o,v=i*c-r*o,A=s*c-r*l,b=u*x-d*g,D=u*m-h*g,B=u*f-p*g,F=d*m-h*x,I=d*f-p*x,E=h*f-p*m,L=y*E-S*I+M*F+_*B-v*D+A*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/L;return t[0]=(o*E-l*I+c*F)*R,t[1]=(s*I-i*E-r*F)*R,t[2]=(x*A-m*v+f*_)*R,t[3]=(h*v-d*A-p*_)*R,t[4]=(l*B-a*E-c*D)*R,t[5]=(e*E-s*B+r*D)*R,t[6]=(m*M-g*A-f*S)*R,t[7]=(u*A-h*M+p*S)*R,t[8]=(a*I-o*B+c*b)*R,t[9]=(i*B-e*I-r*b)*R,t[10]=(g*v-x*M+f*y)*R,t[11]=(d*M-u*v-p*y)*R,t[12]=(o*D-a*F-l*b)*R,t[13]=(e*F-i*D+s*b)*R,t[14]=(x*S-g*_-m*y)*R,t[15]=(u*_-d*S+h*y)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,p=r*u,g=r*d,x=a*u,m=a*d,f=o*d,y=l*c,S=l*u,M=l*d,_=i.x,v=i.y,A=i.z;return s[0]=(1-(x+f))*_,s[1]=(p+M)*_,s[2]=(g-S)*_,s[3]=0,s[4]=(p-M)*v,s[5]=(1-(h+f))*v,s[6]=(m+y)*v,s[7]=0,s[8]=(g+S)*A,s[9]=(m-y)*A,s[10]=(1-(h+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Yr.set(s[0],s[1],s[2]).length(),o=Yr.set(s[4],s[5],s[6]).length(),l=Yr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,u=1/o,d=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,e.setFromRotationMatrix(pi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ei,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),p=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===ei)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ha)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ei,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),p=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===ei)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ha)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Yr=new k,pi=new $t,lx=new k(0,0,0),cx=new k(1,1,1),ws=new k,Cl=new k,Hn=new k,$p=new $t,tm=new en,ni=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $p.makeRotationFromQuaternion(t),this.setFromRotationMatrix($p,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tm.setFromEuler(this),this.setFromQuaternion(tm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ux=0,em=new k,jr=new en,ns=new $t,_l=new k,Ka=new k,hx=new k,dx=new en,nm=new k(1,0,0),im=new k(0,1,0),sm=new k(0,0,1),rm={type:"added"},fx={type:"removed"},Zr={type:"childadded",child:null},Hh={type:"childremoved",child:null},zh=!0,Gh=!0,En=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new ni,i=new en,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Kt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=zh,this.matrixWorldAutoUpdate=Gh,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(nm,t)}rotateY(t){return this.rotateOnAxis(im,t)}rotateZ(t){return this.rotateOnAxis(sm,t)}translateOnAxis(t,e){return em.copy(t).applyQuaternion(this.quaternion),this.position.add(em.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nm,t)}translateY(t){return this.translateOnAxis(im,t)}translateZ(t){return this.translateOnAxis(sm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_l.copy(t):_l.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Ka,_l,this.up):ns.lookAt(_l,Ka,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(ns),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rm),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fx),Hh.child=t,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rm),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,t,hx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gh=t}};En.DEFAULT_UP=new k(0,1,0);var ln=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},px={type:"move"},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(px)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},p0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},gr={h:0,s:0,l:0};function kh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=sx(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=kh(a,r,t+1/3),this.g=kh(a,r,t),this.b=kh(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let i=p0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=ca(t.r),this.g=ca(t.g),this.b=ca(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return ce.workingToColorSpace(xn.copy(this),t),Math.round(ue(xn.r*255,0,255))*65536+Math.round(ue(xn.g*255,0,255))*256+Math.round(ue(xn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(xn.copy(this),e);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=hn){ce.workingToColorSpace(xn.copy(this),t);let e=xn.r,i=xn.g,s=xn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(gr),mi.s===0&&(mi.h=gr.h),gr.s===0&&(gr.h=mi.h);let i=Nh(mi.h,gr.h,e),s=Nh(mi.s,gr.s,e),r=Nh(mi.l,gr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Bt;Bt.NAMES=p0;var ii=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new k,is=new k,Qh=new k,ss=new k,$r=new k,ta=new k,am=new k,Vh=new k,Jh=new k,Wh=new k,Kh=new Me,Xh=new Me,qh=new Me,oo=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),gi.subVectors(t,e),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){gi.subVectors(s,e),is.subVectors(i,e),Qh.subVectors(t,e);let a=gi.dot(gi),o=gi.dot(is),l=gi.dot(Qh),c=is.dot(is),u=is.dot(Qh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(a,ss.y),l.addScaledVector(o,ss.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Kh.setScalar(0),Xh.setScalar(0),qh.setScalar(0),Kh.fromBufferAttribute(t,e),Xh.fromBufferAttribute(t,i),qh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Kh,r.x),a.addScaledVector(Xh,r.y),a.addScaledVector(qh,r.z),a}static isFrontFacing(t,e,i,s){return gi.subVectors(i,e),is.subVectors(t,e),gi.cross(is).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),gi.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;$r.subVectors(s,i),ta.subVectors(r,i),Vh.subVectors(t,i);let l=$r.dot(Vh),c=ta.dot(Vh);if(l<=0&&c<=0)return e.copy(i);Jh.subVectors(t,s);let u=$r.dot(Jh),d=ta.dot(Jh);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector($r,a);Wh.subVectors(t,r);let p=$r.dot(Wh),g=ta.dot(Wh);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ta,o);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return am.subVectors(r,s),o=(d-u)/(d-u+(p-g)),e.copy(s).addScaledVector(am,o);let f=1/(m+x+h);return a=x*f,o=h*f,e.copy(i).addScaledVector($r,a).addScaledVector(ta,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ai):Ai.fromBufferAttribute(r,a),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sl.copy(i.boundingBox)),Sl.applyMatrix4(t.matrixWorld),this.union(Sl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xa),El.subVectors(this.max,Xa),ea.subVectors(t.a,Xa),na.subVectors(t.b,Xa),ia.subVectors(t.c,Xa),!Yh(mx,ea,na,ia,El)))return!1;Cs.subVectors(na,ea),_s.subVectors(ia,na),Ar.subVectors(ea,ia);let e=[0,-Cs.z,Cs.y,0,-_s.z,_s.y,0,-Ar.z,Ar.y,Cs.z,0,-Cs.x,_s.z,0,-_s.x,Ar.z,0,-Ar.x,-Cs.y,Cs.x,0,-_s.y,_s.x,0,-Ar.y,Ar.x,0];return Yh(e,ea,na,ia,El)?(Bl.crossVectors(Cs,_s),e=[Bl.x,Bl.y,Bl.z],Yh(e,ea,na,ia,El)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new k,new k,new k,new k,new k,new k,new k,new k],Ai=new k,Sl=new Vi,ea=new k,na=new k,ia=new k,Cs=new k,_s=new k,Ar=new k,Xa=new k,El=new k,Bl=new k,xr=new k,mx=[1,0,0,0,1,0,0,0,1];function Yh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xr.fromArray(n,r);let o=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),l=t.dot(xr),c=e.dot(xr),u=i.dot(xr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var qe=new k,Tl=new Xt,gx=0,de=class extends Qi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fd,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=t!==void 0?yu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Tl.fromBufferAttribute(this,e),Tl.applyMatrix3(t),this.setXY(e,Tl.x,Tl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):d0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):f0(t,this.array)}};var lo=class extends de{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var co=class extends de{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ke=class extends de{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ax=new Vi,qa=new k,jh=new k,Ln=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ax.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qa.subVectors(t,this.center);let e=qa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(qa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qa.copy(t.center).add(jh)),this.expandByPoint(qa.copy(t.center).sub(jh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xx=0,ti=new $t,Zh=new En,sa=new k,zn=new Vi,Ya=new Vi,Oi=new k,Il=new k,Rl=new k,ye=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ex(t)?co:lo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,i){return ti.makeTranslation(t,e,i),this.applyMatrix4(ti),this}scale(t,e,i){return ti.makeScale(t,e,i),this.applyMatrix4(ti),this}lookAt(t){return Zh.lookAt(t),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sa).negate(),this.translate(sa.x,sa.y,sa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Il.addVectors(this.boundingBox.min,zn.min),Rl.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Il),this.boundingBox.expandByPoint(Rl)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ya.setFromBufferAttribute(o),this.morphTargetsRelative?(Il.addVectors(zn.min,Ya.min),Rl.addVectors(zn.max,Ya.max),zn.expandByPoint(Il),zn.expandByPoint(Rl)):(zn.expandByPoint(Ya.min),zn.expandByPoint(Ya.max))}zn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Oi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Oi.fromBufferAttribute(o,c),l&&(sa.fromBufferAttribute(t,c),Oi.add(sa)),s=Math.max(s,i.distanceToSquared(Oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new de(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new k,l[D]=new k;let u=new k,d=new k,h=new k,p=new Xt,g=new Xt,x=new Xt,m=new k,f=new k;function y(D,B,F){c[D]=c[B]=c[F]=1,u.fromBufferAttribute(i,D),d.fromBufferAttribute(i,B),h.fromBufferAttribute(i,F),p.fromBufferAttribute(r,D),g.fromBufferAttribute(r,B),x.fromBufferAttribute(r,F),d.sub(u),h.sub(u),g.sub(p),x.sub(p);let I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(I),f.copy(h).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(I),o[D].add(m),o[B].add(m),o[F].add(m),l[D].add(f),l[B].add(f),l[F].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,B=S.length;D<B;++D){let F=S[D],I=F.start,E=F.count;for(let L=I,R=Math.min(t.count,I+E);L<R;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new k,_=new k,v=new k,A=new k;function b(D){v.fromBufferAttribute(s,D),A.copy(v);let B=o[D];M.copy(B),M.sub(v.multiplyScalar(v.dot(B))).normalize(),M.lengthSq()===0&&(Math.abs(A.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(A,M).normalize()),_.crossVectors(A,B);let I=_.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,I)}for(let D=0,B=i.count;D<B;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,d=new k;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oi.fromBufferAttribute(t,e),Oi.normalize(),t.setXYZ(e,Oi.x,Oi.y,Oi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let f=0;f<u;f++)h[g++]=c[p++]}return new de(h,u,d)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=t(h,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ma=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fd,this.updateRanges=[],this.version=0,this.uuid=Br()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=om(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=om(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function om(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Br()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var _n=new k,Bs=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?yu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){so("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){so("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):d0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):f0(t,this.data.array)}},$h=new k,vx=new k,Mx=new Kt,xi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$h.subVectors(i,e).cross(vx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta($h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Mx.getNormalMatrix(t),s=this.coplanarPoint($h).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yx=0,ls=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Ns,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=md,this.blendDst=gd,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=n0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ec,this.stencilZFail=ec,this.stencilZPass=ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var as=new k,td=new k,Dl=new k,Ll=new k,ga=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){td.copy(t).add(e).multiplyScalar(.5),Dl.copy(e).sub(t).normalize(),Ll.copy(this.origin).sub(td);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Dl),o=Ll.dot(this.direction),l=-Ll.dot(Dl),c=Ll.lengthSq(),u=Math.abs(1-a*a),d,h,p,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(td).addScaledVector(Dl,h),p}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,p=t.z-a.z,g=e.x-a.x,x=e.y-a.y,m=e.z-a.z,f=i.x-a.x,y=i.y-a.y,S=i.z-a.z,M=Math.abs(l),_=Math.abs(c),v=Math.abs(u),A,b,D,B,F,I,E,L,R,O,U,H;if(M>=_&&M>=v?(D=l,I=d,R=g,H=f,l>=0?(A=c,b=u,B=h,F=p,E=x,L=m,O=y,U=S):(A=u,b=c,B=p,F=h,E=m,L=x,O=S,U=y)):_>=v?(D=c,I=h,R=x,H=y,c>=0?(A=u,b=l,B=p,F=d,E=m,L=g,O=S,U=f):(A=l,b=u,B=d,F=p,E=g,L=m,O=f,U=S)):(D=u,I=p,R=m,H=S,u>=0?(A=l,b=c,B=d,F=h,E=g,L=x,O=f,U=y):(A=c,b=l,B=h,F=d,E=x,L=g,O=y,U=f)),D===0)return null;let N=A/D,K=b/D,tt=1/D,ot=B-N*I,Et=F-K*I,G=E-N*R,V=L-K*R,Y=O-N*H,at=U-K*H,Z=Y*V-at*G,rt=ot*at-Et*Y,bt=G*Et-V*ot;if(s){if(Z<0||rt<0||bt<0)return null}else if((Z<0||rt<0||bt<0)&&(Z>0||rt>0||bt>0))return null;let st=Z+rt+bt;if(st===0)return null;let It=tt*(Z*I+rt*R+bt*H);return(st>0?It<0:It>0)?null:this.at(It/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lm=new $t,vr=new ga,Nl=new Ln,cm=new k,Fl=new k,Pl=new k,Ul=new k,um=new k,hm=new k,dm=new k,Ol=new Xt,Hl=new Xt,zl=new Xt,ed=new Me,Gl=new Me,fm=new k,kl=new k,re=class extends En{constructor(t=new ye,e=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Gl.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(ed.fromBufferAttribute(a[c],e),o?Gl.addScaledVector(ed,d):Gl.addScaledVector(ed.sub(i),d))}i.add(Gl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(r),vr.copy(t.ray).recast(t.near),!(Nl.containsPoint(vr.origin)===!1&&(vr.intersectSphere(Nl,cm)===null||vr.origin.distanceToSquared(cm)>(t.far-t.near)**2))&&(lm.copy(r).invert(),vr.copy(t.ray).applyMatrix4(lm),!(i.boundingBox!==null&&vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,_=S;M<_;M+=3){let v=o.getX(M),A=o.getX(M+1),b=o.getX(M+2);s=Ql(this,f,t,i,c,u,d,v,A,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=Ql(this,a,t,i,c,u,d,y,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,_=S;M<_;M+=3){let v=M,A=M+1,b=M+2;s=Ql(this,f,t,i,c,u,d,v,A,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=m,S=m+1,M=m+2;s=Ql(this,a,t,i,c,u,d,y,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bx(n,t,e,i,s,r,a,o){let l;if(t.side===cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ji,o),l===null)return null;kl.copy(o),kl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(kl);return c<e.near||c>e.far?null:{distance:c,point:kl.clone(),object:n}}function Ql(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Fl),n.getVertexAttribute("position",l,Pl),n.getVertexAttribute("position",c,Ul);let u=bx(n,t,e,i,Fl,Pl,Ul,fm);if(u){let d=new k;oo.getBarycoord(fm,Fl,Pl,Ul,d),s&&(n.getVertexAttribute("uv",o,Ol),n.getVertexAttribute("uv",l,Hl),n.getVertexAttribute("uv",c,zl),u.uv=new Xt().addScaledVector(Ol,d.x).addScaledVector(Hl,d.y).addScaledVector(zl,d.z)),r&&(n.getVertexAttribute("uv1",o,Ol),n.getVertexAttribute("uv1",l,Hl),n.getVertexAttribute("uv1",c,zl),u.uv1=new Xt().addScaledVector(Ol,d.x).addScaledVector(Hl,d.y).addScaledVector(zl,d.z)),a&&(n.getVertexAttribute("normal",o,um),n.getVertexAttribute("normal",l,hm),n.getVertexAttribute("normal",c,dm),u.normal=new k().addScaledVector(um,d.x).addScaledVector(hm,d.y).addScaledVector(dm,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};oo.getNormal(Fl,Pl,Ul,h.normal),u.face=h,u.barycoord=d}return u}var uo=class extends Sn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Pe,u=Pe,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=class extends de{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ra=new $t,pm=new $t,Vl=[],mm=new Vi,wx=new $t,ja=new re,Za=new Ln,yr=class extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ra),mm.copy(t.boundingBox).applyMatrix4(ra),this.boundingBox.union(mm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ra),Za.copy(t.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(Za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ja.geometry=this.geometry,ja.material=this.material,ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(i),t.ray.intersectsSphere(Za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ra),pm.multiplyMatrices(i,ra),ja.matrixWorld=pm,ja.raycast(t,Vl);for(let a=0,o=Vl.length;a<o;a++){let l=Vl[a];l.instanceId=r,l.object=this,e.push(l)}Vl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,zc,Qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Mr=new Ln,Cx=new Xt(.5,.5),Jl=new k,Ts=class{constructor(t=new xi,e=new xi,i=new xi,s=new xi,r=new xi,a=new xi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ei,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],y=r[12],S=r[13],M=r[14],_=r[15];if(s[0].setComponents(c-a,p-u,f-g,_-y).normalize(),s[1].setComponents(c+a,p+u,f+g,_+y).normalize(),s[2].setComponents(c+o,p+d,f+x,_+S).normalize(),s[3].setComponents(c-o,p-d,f-x,_-S).normalize(),i)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,p-h,f-m,_-M).normalize();else if(s[4].setComponents(c-l,p-h,f-m,_-M).normalize(),e===ei)s[5].setComponents(c+l,p+h,f+m,_+M).normalize();else if(e===ha)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(t){Mr.center.set(0,0,0);let e=Cx.distanceTo(t.center);return Mr.radius=.7071067811865476+e,Mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Jl.x=s.normal.x>0?t.max.x:t.min.x,Jl.y=s.normal.y>0?t.max.y:t.min.y,Jl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gm=new $t,mc=class n{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ts),i[s].setFromProjectionMatrix(gm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ts),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Aa=class extends ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},gc=new k,Ac=new k,Am=new $t,$a=new ga,Wl=new Ln,nd=new k,xm=new k,xc=class extends En{constructor(t=new ye,e=new Aa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)gc.fromBufferAttribute(e,s-1),Ac.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=gc.distanceTo(Ac);t.setAttribute("lineDistance",new ke(i,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(s),Wl.radius+=r,t.ray.intersectsSphere(Wl)===!1)return;Am.copy(s).invert(),$a.copy(t.ray).applyMatrix4(Am);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let f=u.getX(x),y=u.getX(x+1),S=Kl(this,t,$a,l,f,y,x);S&&e.push(S)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),f=Kl(this,t,$a,l,x,m,g-1);f&&e.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let f=Kl(this,t,$a,l,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){let x=Kl(this,t,$a,l,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(gc.fromBufferAttribute(o,s),Ac.fromBufferAttribute(o,r),e.distanceSqToSegment(gc,Ac,nd,xm)>i)return;nd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(nd);if(!(c<t.near||c>t.far))return{distance:c,point:xm.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var vm=new k,Mm=new k,ho=class extends xc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)vm.fromBufferAttribute(e,s),Mm.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+vm.distanceTo(Mm);t.setAttribute("lineDistance",new ke(i,1))}else kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vc=class extends ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ym=new $t,ld=new ga,Xl=new Ln,ql=new k,fo=class extends En{constructor(t=new ye,e=new vc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,t.ray.intersectsSphere(Xl)===!1)return;ym.copy(s).invert(),ld.copy(t.ray).applyMatrix4(ym);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=h,x=p;g<x;g++){let m=c.getX(g);ql.fromBufferAttribute(d,m),bm(ql,m,l,s,t,e,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=h,x=p;g<x;g++)ql.fromBufferAttribute(d,g),bm(ql,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bm(n,t,e,i,s,r,a){let o=ld.distanceSqToPoint(n);if(o<e){let l=new k;ld.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var po=class extends Sn{constructor(t=[],e=ds,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},br=class extends Sn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Sn{constructor(t,e,i=bi,s,r,a,o=Pe,l=Pe,c,u=ki,d=1){if(u!==ki&&u!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mo=class extends us{constructor(t,e=bi,i=ds,s,r,a=Pe,o=Pe,l,c=ki){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},go=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mi=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(d,2));function g(x,m,f,y,S,M,_,v,A,b,D){let B=M/A,F=_/b,I=M/2,E=_/2,L=v/2,R=A+1,O=b+1,U=0,H=0,N=new k;for(let K=0;K<O;K++){let tt=K*F-E;for(let ot=0;ot<R;ot++){let Et=ot*B-I;N[x]=Et*y,N[m]=tt*S,N[f]=L,c.push(N.x,N.y,N.z),N[x]=0,N[m]=0,N[f]=v>0?1:-1,u.push(N.x,N.y,N.z),d.push(ot/A),d.push(1-K/b),U+=1}}for(let K=0;K<b;K++)for(let tt=0;tt<A;tt++){let ot=h+tt+R*K,Et=h+tt+R*(K+1),G=h+(tt+1)+R*(K+1),V=h+(tt+1)+R*K;l.push(ot,Et,V),l.push(Et,G,V),H+=6}o.addGroup(p,H,D),p+=H,h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yi=class n extends ye{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],p=[],g=0,x=[],m=i/2,f=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(p,2));function y(){let M=new k,_=new k,v=0,A=(e-t)/i;for(let b=0;b<=r;b++){let D=[],B=b/r,F=B*(e-t)+t;for(let I=0;I<=s;I++){let E=I/s,L=E*l+o,R=Math.sin(L),O=Math.cos(L);_.x=F*R,_.y=-B*i+m,_.z=F*O,d.push(_.x,_.y,_.z),M.set(R,A,O).normalize(),h.push(M.x,M.y,M.z),p.push(E,1-B),D.push(g++)}x.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let B=x[D][b],F=x[D+1][b],I=x[D+1][b+1],E=x[D][b+1];(t>0||D!==0)&&(u.push(B,F,E),v+=3),(e>0||D!==r-1)&&(u.push(F,I,E),v+=3)}c.addGroup(f,v,0),f+=v}function S(M){let _=g,v=new Xt,A=new k,b=0,D=M===!0?t:e,B=M===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*B,0),h.push(0,B,0),p.push(.5,.5),g++;let F=g;for(let I=0;I<=s;I++){let L=I/s*l+o,R=Math.cos(L),O=Math.sin(L);A.x=D*O,A.y=m*B,A.z=D*R,d.push(A.x,A.y,A.z),h.push(0,B,0),v.x=R*.5+.5,v.y=O*.5*B+.5,p.push(v.x,v.y),g++}for(let I=0;I<s;I++){let E=_+I,L=F+I;M===!0?u.push(L,L+1,E):u.push(L+1,L,E),b+=3}c.addGroup(f,b,M===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bn=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<u;f++){let y=f*h-a;for(let S=0;S<c;S++){let M=S*d-r;g.push(M,-y,0),x.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let S=y+c*f,M=y+c*(f+1),_=y+1+c*(f+1),v=y+1+c*f;p.push(S,M,v),p.push(M,_,v)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Tr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(wm(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(wm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=Tr(n[e]);for(let s in i)t[s]=i[s]}return t}function wm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _x(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ud(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var m0={clone:Tr,merge:vn},Sx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sx,this.fragmentShader=Ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=_x(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Mc=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var yc=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bc=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function aa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Yl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Is=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wc=class extends Is{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rd,endingEnd:rd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ad:r=t,o=2*e-i;break;case od:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ad:a=t,l=2*i-e;break;case od:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,f=-h*m+2*h*x-h*g,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,S=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let _=0;_!==o;++_)r[_]=f*a[u+_]+y*a[c+_]+S*a[l+_]+M*a[d+_];return r}},Cc=class extends Is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},_c=class extends Is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sc=class extends Is{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-e)/(s-e),x=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*g;return r}let h=o*2,p=t-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],f=p*h+g*2,y=d[f],S=d[f+1],M=t*h+g*2,_=u[M],v=u[M+1],A=Tx(i,e,y,_,s);r[g]=g0(A,x,S,v,m)}return r}};function g0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Bx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Tx(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=g0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Bx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=aa(e,this.TimeBufferType),this.values=aa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:aa(t.times,Array),values:aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Yl(t.settings)&&(i.settings={inTangents:aa(t.settings.inTangents,Array),outTangents:aa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case to:e=this.InterpolantFactoryMethodDiscrete;break;case uc:e=this.InterpolantFactoryMethodLinear;break;case tc:e=this.InterpolantFactoryMethodSmooth;break;case sd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return uc;case this.InterpolantFactoryMethodSmooth:return tc;case this.InterpolantFactoryMethodBezier:return sd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Yl(this.settings)&&(Cm(this.settings.inTangents,t),Cm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Yl(this.settings)&&(_m(this.settings.inTangents,t),_m(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ix(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,p=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[h+g]||x!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let p=0;p!==i;++p)e[h+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function _m(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=uc;var Rs=class extends Gn{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=to;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};Ec.prototype.ValueTypeName="color";var Bc=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};Bc.prototype.ValueTypeName="number";var Tc=class extends Is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ao=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Gn{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=to;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};Ic.prototype.ValueTypeName="vector";var Rc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},A0=new Rc,Dc=class{constructor(t){this.manager=t!==void 0?t:A0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lc=class extends En{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var id=new $t,Sm=new k,Em=new k,Nc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sm),Em.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Em),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){id.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(id,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ha||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(id)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},jl=new k,Zl=new en,Hi=new k,hs=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jl,Zl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Zl,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(jl,Zl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Zl,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new k,Bm=new Xt,Tm=new Xt,dn=class extends hs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hc*2*Math.atan(Math.tan(Lh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,Bm,Tm),e.subVectors(Tm,Bm)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wr=class extends hs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cd=class extends Nc{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xo=class extends Lc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new cd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var oa=-90,la=1,Ls=class extends En{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(oa,la,t,e);s.layers=this.layers,this.add(s);let r=new dn(oa,la,t,e);r.layers=this.layers,this.add(r);let a=new dn(oa,la,t,e);a.layers=this.layers,this.add(a);let o=new dn(oa,la,t,e);o.layers=this.layers,this.add(o);let l=new dn(oa,la,t,e);l.layers=this.layers,this.add(l);let c=new dn(oa,la,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Fc=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Od="\\[\\]\\.:\\/",Ix=new RegExp("["+Od+"]","g"),Hd="[^"+Od+"]",Rx="[^"+Od.replace("\\.","")+"]",Dx=/((?:WC+[\/:])*)/.source.replace("WC",Hd),Lx=/(WCOD+)?/.source.replace("WCOD",Rx),Nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hd),Fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hd),Px=new RegExp("^"+Dx+Lx+Nx+Fx+"$"),Ux=["material","materials","bones","map"],$l=["__proto__","constructor","prototype"],ud=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ix,"")}static parseTrackName(t){let e=Px.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ux.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if($l.includes(i)||$l.includes(e.objectIndex)||$l.includes(s)||$l.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=ud;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WC=new Float32Array(1);var hd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function zd(n,t,e,i){let s=Ox(i);switch(e){case Id:return n*t;case zc:return n*t/s.components*s.byteLength;case Gc:return n*t/s.components*s.byteLength;case Ps:return n*t*2/s.components*s.byteLength;case kc:return n*t*2/s.components*s.byteLength;case bo:return n*t*3/s.components*s.byteLength;case Vn:return n*t*4/s.components*s.byteLength;case Qc:return n*t*4/s.components*s.byteLength;case wo:case Co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _o:case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jc:case Kc:return Math.max(n,16)*Math.max(t,8)/4;case Vc:case Wc:return Math.max(n,8)*Math.max(t,8)/2;case Xc:case qc:case jc:case Zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yc:case Eo:case $c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case nu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case iu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case su:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ru:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case au:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ou:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case cu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case uu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case du:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case pu:case mu:case gu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Au:case xu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Bo:case vu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ox(n){switch(n){case Nn:case Ed:return{byteLength:1,components:1};case va:case Bd:case Tn:return{byteLength:2,components:1};case Oc:case Hc:return{byteLength:2,components:4};case bi:case Uc:case Qn:return{byteLength:4,components:1};case Td:case yo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function H0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function kx(n){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let p=0;for(let g=1;g<h.length;g++){let x=h[p],m=h[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,h[p]=m)}h.length=p+1;for(let g=0,x=h.length;g<x;g++){let m=h[g];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vx=`#ifdef USE_ALPHAHASH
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
#endif`,Jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qx=`#ifdef USE_AOMAP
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
#endif`,Yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jx=`#ifdef USE_BATCHING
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
#endif`,Zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ev=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nv=`#ifdef USE_IRIDESCENCE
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
#endif`,iv=`#ifdef USE_BUMPMAP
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dv=`#define PI 3.141592653589793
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
} // validated`,fv=`vec3 transformedNormal = objectNormal;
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
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xv="gl_FragColor = linearToOutputTexel( gl_FragColor );",vv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ev=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tv=`#ifdef USE_GRADIENTMAP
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
}`,Iv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nv=`#ifdef USE_ANISOTROPY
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
#endif`,Fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hv=`PhysicalMaterial material;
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
#endif`,zv=`uniform sampler2D dfgLUT;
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
}`,Gv=`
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
#endif`,kv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zv=`#if defined( USE_POINTS_UV )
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
#endif`,$v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n1=`#if defined( USE_MORPHCOLORS )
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
#endif`,i1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`#ifdef USE_MORPHTARGETS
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
#endif`,r1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h1=`#ifdef USE_NORMALMAP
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
#endif`,d1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E1=`float getShadowMask() {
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
}`,B1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,I1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,D1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q1=`uniform sampler2D t2D;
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`uniform float backgroundBlurriness;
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`#include <common>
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
}`,q1=`#if DEPTH_PACKING == 3200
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
}`,Y1=`#define DISTANCE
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
}`,j1=`#define DISTANCE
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`uniform float scale;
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
}`,eM=`uniform vec3 diffuse;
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
}`,nM=`#include <common>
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
}`,iM=`uniform vec3 diffuse;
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
}`,sM=`#define LAMBERT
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
}`,rM=`#define LAMBERT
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
}`,aM=`#define MATCAP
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
}`,oM=`#define MATCAP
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
}`,lM=`#define NORMAL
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
}`,cM=`#define NORMAL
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
}`,uM=`#define PHONG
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
}`,hM=`#define PHONG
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
}`,dM=`#define STANDARD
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
}`,fM=`#define STANDARD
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
}`,pM=`#define TOON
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
}`,mM=`#define TOON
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
}`,gM=`uniform float size;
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
}`,AM=`uniform vec3 diffuse;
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
}`,xM=`#include <common>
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
}`,vM=`uniform vec3 color;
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
}`,MM=`uniform float rotation;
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
}`,yM=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Qx,alphahash_pars_fragment:Vx,alphamap_fragment:Jx,alphamap_pars_fragment:Wx,alphatest_fragment:Kx,alphatest_pars_fragment:Xx,aomap_fragment:qx,aomap_pars_fragment:Yx,batching_pars_vertex:jx,batching_vertex:Zx,begin_vertex:$x,beginnormal_vertex:tv,bsdfs:ev,iridescence_fragment:nv,bumpmap_pars_fragment:iv,clipping_planes_fragment:sv,clipping_planes_pars_fragment:rv,clipping_planes_pars_vertex:av,clipping_planes_vertex:ov,color_fragment:lv,color_pars_fragment:cv,color_pars_vertex:uv,color_vertex:hv,common:dv,defaultnormal_vertex:fv,displacementmap_pars_vertex:pv,displacementmap_vertex:mv,emissivemap_fragment:gv,emissivemap_pars_fragment:Av,colorspace_fragment:xv,colorspace_pars_fragment:vv,envmap_fragment:Mv,envmap_common_pars_fragment:yv,envmap_pars_fragment:bv,envmap_pars_vertex:wv,envmap_physical_pars_fragment:Nv,envmap_vertex:Cv,fog_vertex:_v,fog_pars_vertex:Sv,fog_fragment:Ev,fog_pars_fragment:Bv,gradientmap_pars_fragment:Tv,lightmap_pars_fragment:Iv,lights_lambert_fragment:Rv,lights_lambert_pars_fragment:Dv,lights_pars_begin:Lv,lights_toon_fragment:Fv,lights_toon_pars_fragment:Pv,lights_phong_fragment:Uv,lights_phong_pars_fragment:Ov,lights_physical_fragment:Hv,lights_physical_pars_fragment:zv,lights_fragment_begin:Gv,lights_fragment_maps:kv,lights_fragment_end:Qv,lightprobes_pars_fragment:Vv,logdepthbuf_fragment:Jv,logdepthbuf_pars_fragment:Wv,logdepthbuf_pars_vertex:Kv,logdepthbuf_vertex:Xv,map_fragment:qv,map_pars_fragment:Yv,map_particle_fragment:jv,map_particle_pars_fragment:Zv,metalnessmap_fragment:$v,metalnessmap_pars_fragment:t1,morphinstance_vertex:e1,morphcolor_vertex:n1,morphnormal_vertex:i1,morphtarget_pars_vertex:s1,morphtarget_vertex:r1,normal_fragment_begin:a1,normal_fragment_maps:o1,normal_pars_fragment:l1,normal_pars_vertex:c1,normal_vertex:u1,normalmap_pars_fragment:h1,clearcoat_normal_fragment_begin:d1,clearcoat_normal_fragment_maps:f1,clearcoat_pars_fragment:p1,iridescence_pars_fragment:m1,opaque_fragment:g1,packing:A1,premultiplied_alpha_fragment:x1,project_vertex:v1,dithering_fragment:M1,dithering_pars_fragment:y1,roughnessmap_fragment:b1,roughnessmap_pars_fragment:w1,shadowmap_pars_fragment:C1,shadowmap_pars_vertex:_1,shadowmap_vertex:S1,shadowmask_pars_fragment:E1,skinbase_vertex:B1,skinning_pars_vertex:T1,skinning_vertex:I1,skinnormal_vertex:R1,specularmap_fragment:D1,specularmap_pars_fragment:L1,tonemapping_fragment:N1,tonemapping_pars_fragment:F1,transmission_fragment:P1,transmission_pars_fragment:U1,uv_pars_fragment:O1,uv_pars_vertex:H1,uv_vertex:z1,worldpos_vertex:G1,background_vert:k1,background_frag:Q1,backgroundCube_vert:V1,backgroundCube_frag:J1,cube_vert:W1,cube_frag:K1,depth_vert:X1,depth_frag:q1,distance_vert:Y1,distance_frag:j1,equirect_vert:Z1,equirect_frag:$1,linedashed_vert:tM,linedashed_frag:eM,meshbasic_vert:nM,meshbasic_frag:iM,meshlambert_vert:sM,meshlambert_frag:rM,meshmatcap_vert:aM,meshmatcap_frag:oM,meshnormal_vert:lM,meshnormal_frag:cM,meshphong_vert:uM,meshphong_frag:hM,meshphysical_vert:dM,meshphysical_frag:fM,meshtoon_vert:pM,meshtoon_frag:mM,points_vert:gM,points_frag:AM,shadow_vert:xM,shadow_frag:vM,sprite_vert:MM,sprite_frag:yM},Ir=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:_r});r.uniforms.tEquirect.value=e;let a=new re(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=Qe),new Ls(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Cu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new re(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ds||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=v0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=x0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=v0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _u(n,t,e){return new Ir(n,{minFilter:fs,generateMipmaps:t,type:Tn,colorSpace:eo,depthBuffer:e})}function ba(n,t,e){return new xe({name:n,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:cn,blending:_r,depthTest:!1,depthWrite:!1})}function x0(n){return ba(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function v0(n){return ba(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bM=256,M0=256,wM=512,Qd=class{constructor(t){this._cubeMapGenerator=new Cu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Mu(6/r),16),bM),o=Math.min(2*a,M0),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=_u(a,!1,!1),i.texture.minFilter=Qe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=CM());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ds||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Mu(s),M0),wM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_u(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function CM(){return ba("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Xi={basic:{uniforms:vn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:vn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:vn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:vn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:vn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:vn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:vn([_t.points,_t.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:vn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:vn([_t.common,_t.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:vn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:vn([_t.sprite,_t.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:vn([_t.common,_t.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:vn([_t.lights,_t.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Xi.physical={uniforms:vn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var bu={r:0,b:0,g:0},_M=new $t,z0=new Kt;z0.set(-1,0,0,0,1,0,0,0,1);function SM(n,t,e,i,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,p=new WeakMap,g=null;function x(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let A=v.mapping;(A===ds||A===Fs||A===vo||A===Mo)&&_.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(_):v=t.get(v)}return v}function m(_){let v=_.background,A=p.get(_);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},p.set(_,A));let b=_.backgroundBlurriness;if(A.texture!==v||A.version!==v.pmremVersion||A.blurriness!==b){let D=v.image;if(!(D&&(v.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new Qd(n)),A.renderTarget=g.fromTexture(v,b,A.renderTarget),A.texture!==v&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),v.addEventListener("dispose",A.onTextureDispose),A.texture=v),A.version=v.pmremVersion,A.blurriness=b}return A.renderTarget.texture}function f(_){let v=!1,A=x(_);A===null?S(a,o):A&&A.isColor&&(S(A,1),v=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,v){let A=x(v);A&&A.isCubeTexture?(c===void 0&&(c=new re(new Mi(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Tr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_M.makeRotationFromEuler(v.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(z0),c.material.toneMapped=ce.getTransfer(A.colorSpace)!==Ae,(u!==A||d!==A.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,h=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new re(new Bn(2,2),new xe({name:"BackgroundMaterial",uniforms:Tr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ce.getTransfer(A.colorSpace)!==Ae,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,h=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function S(_,v){_.getRGB(bu,Ud(n)),e.buffers.color.setClear(bu.r,bu.g,bu.b,v,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),o=v,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,S(a,o)},render:f,addToRenderList:y,dispose:M}}function EM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(F,I,E,L,R){let O=!1,U=d(F,L,E,I);r!==U&&(r=U,c(r.object)),O=p(F,L,E,R),O&&g(F,L,E,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(F,I,E,L),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function d(F,I,E,L){let R=L.wireframe===!0,O=i[I.id];O===void 0&&(O={},i[I.id]=O);let U=F.isInstancedMesh===!0?F.id:0,H=O[U];H===void 0&&(H={},O[U]=H);let N=H[E.id];N===void 0&&(N={},H[E.id]=N);let K=N[R];return K===void 0&&(K=h(l()),N[R]=K),K}function h(F){let I=[],E=[],L=[];for(let R=0;R<e;R++)I[R]=0,E[R]=0,L[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:E,attributeDivisors:L,object:F,attributes:{},index:null}}function p(F,I,E,L){let R=r.attributes,O=I.attributes,U=0,H=E.getAttributes();for(let N in H)if(H[N].location>=0){let tt=R[N],ot=O[N];if(ot===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(ot=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(ot=F.instanceColor)),tt===void 0||tt.attribute!==ot||ot&&tt.data!==ot.data)return!0;U++}return r.attributesNum!==U||r.index!==L}function g(F,I,E,L){let R={},O=I.attributes,U=0,H=E.getAttributes();for(let N in H)if(H[N].location>=0){let tt=O[N];tt===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(tt=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(tt=F.instanceColor));let ot={};ot.attribute=tt,tt&&tt.data&&(ot.data=tt.data),R[N]=ot,U++}r.attributes=R,r.attributesNum=U,r.index=L}function x(){let F=r.newAttributes;for(let I=0,E=F.length;I<E;I++)F[I]=0}function m(F){f(F,0)}function f(F,I){let E=r.newAttributes,L=r.enabledAttributes,R=r.attributeDivisors;E[F]=1,L[F]===0&&(n.enableVertexAttribArray(F),L[F]=1),R[F]!==I&&(n.vertexAttribDivisor(F,I),R[F]=I)}function y(){let F=r.newAttributes,I=r.enabledAttributes;for(let E=0,L=I.length;E<L;E++)I[E]!==F[E]&&(n.disableVertexAttribArray(E),I[E]=0)}function S(F,I,E,L,R,O,U){U===!0?n.vertexAttribIPointer(F,I,E,R,O):n.vertexAttribPointer(F,I,E,L,R,O)}function M(F,I,E,L){x();let R=L.attributes,O=E.getAttributes(),U=I.defaultAttributeValues;for(let H in O){let N=O[H];if(N.location>=0){let K=R[H];if(K===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(K=F.instanceColor)),K!==void 0){let tt=K.normalized,ot=K.itemSize,Et=t.get(K);if(Et===void 0)continue;let G=Et.buffer,V=Et.type,Y=Et.bytesPerElement,at=V===n.INT||V===n.UNSIGNED_INT||K.gpuType===Uc;if(K.isInterleavedBufferAttribute){let Z=K.data,rt=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,bt=K.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let st=0;st<N.locationSize;st++)f(N.location+st,Z.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let st=0;st<N.locationSize;st++)m(N.location+st);n.bindBuffer(n.ARRAY_BUFFER,G);for(let st=0;st<N.locationSize;st++)S(N.location+st,ot/N.locationSize,V,tt,rt*Y,(bt+ot/N.locationSize*st)*Y,at)}else{if(K.isInstancedBufferAttribute){for(let Z=0;Z<N.locationSize;Z++)f(N.location+Z,K.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Z=0;Z<N.locationSize;Z++)m(N.location+Z);n.bindBuffer(n.ARRAY_BUFFER,G);for(let Z=0;Z<N.locationSize;Z++)S(N.location+Z,ot/N.locationSize,V,tt,ot*Y,ot/N.locationSize*Z*Y,at)}}else if(U!==void 0){let tt=U[H];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(N.location,tt);break;case 3:n.vertexAttrib3fv(N.location,tt);break;case 4:n.vertexAttrib4fv(N.location,tt);break;default:n.vertexAttrib1fv(N.location,tt)}}}}y()}function _(){D();for(let F in i){let I=i[F];for(let E in I){let L=I[E];for(let R in L){let O=L[R];for(let U in O)u(O[U].object),delete O[U];delete L[R]}}delete i[F]}}function v(F){if(i[F.id]===void 0)return;let I=i[F.id];for(let E in I){let L=I[E];for(let R in L){let O=L[R];for(let U in O)u(O[U].object),delete O[U];delete L[R]}}delete i[F.id]}function A(F){for(let I in i){let E=i[I];for(let L in E){let R=E[L];if(R[F.id]===void 0)continue;let O=R[F.id];for(let U in O)u(O[U].object),delete O[U];delete R[F.id]}}}function b(F){for(let I in i){let E=i[I],L=F.isInstancedMesh===!0?F.id:0,R=E[L];if(R!==void 0){for(let O in R){let U=R[O];for(let H in U)u(U[H].object),delete U[H];delete R[O]}delete E[L],Object.keys(E).length===0&&delete i[I]}}}function D(){B(),a=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:B,dispose:_,releaseStatesOfGeometry:v,releaseStatesOfObject:b,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function BM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function TM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Vn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let b=A===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Nn&&A!==Qn&&!b&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(kt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:_,samples:v}}function IM(n){let t=this,e=null,i=0,s=!1,r=!1,a=new xi,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,S=y*4,M=f.clippingState||null;l.value=M,M=u(g,h,S,p);for(let _=0;_!==S;++_)M[_]=e[_];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,M=p;S!==x;++S,M+=4)a.copy(d[S]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var y0=256,RM=3,DM=20,G0=256,k0=16,LM=3,NM=new k,FM=new Bt,Su=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=NM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(FM));let m=new Ls(i,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=g,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(y0,Mu(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===Fs?this._setSize(t.image.length===0?y0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=_u(t,!1,!1),i=Math.log2(t)-RM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_u(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=PM(),this._integrationMaterial=UM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/k0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-LM)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(G0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=OM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function PM(){return ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${G0}u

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
	`)}function UM(){return ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:k0}},`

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
	`)}function OM(){return ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${DM}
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
	`)}function HM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===vo||p===Mo)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new Ir(g.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===vo||p===Mo,x=p===ds||p===Fs;if(g||x){let m=e.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Su(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return g&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Su(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,p){return p===vo?h.mapping=ds:p===Mo&&(h.mapping=Fs),h}function l(h){let p=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&p++;return p===g}function c(h){let p=h.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function zM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Gi("WebGLRenderer: "+i+" extension not supported."),s}}}function GM(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(g){let x=g.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,S=m.count>=65535?co:lo,M=new S(Math.ceil(y/3)*6,1),_=M.array;if(x!==null){let A=x.array;f=x.version;for(let b=0,D=0;b<y;b+=3){let B=A[b+0],F=A[b+1],I=A[b+2];_[D++]=B,_[D++]=F,_[D++]=F,_[D++]=I,_[D++]=I,_[D++]=B}}else{f=m.version;for(let A=0,b=0;A<y;A+=3){let D=A+0,B=A+1,F=A+2;_[b++]=D,_[b++]=B,_[b++]=B,_[b++]=F,_[b++]=F,_[b++]=D}}M.version=f;let v=r.get(g);v&&t.remove(v),r.set(g,M)}function h(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function kM(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,d*a,p),e.update(h,i,p))}function u(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=h[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function QM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function VM(n,t,e){let i=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let D=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,_=1;M>t.maxTextureSize&&(_=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*_*4*d),A=new ro(v,M,_,d);A.type=Qn,A.needsUpdate=!0;let b=S*4;for(let B=0;B<d;B++){let F=m[B],I=f[B],E=y[B],L=M*_*4*B;for(let R=0;R<F.count;R++){let O=R*b;p===!0&&(s.fromBufferAttribute(F,R),v[L+O+0]=s.x,v[L+O+1]=s.y,v[L+O+2]=s.z,v[L+O+3]=0),g===!0&&(s.fromBufferAttribute(I,R),v[L+O+4]=s.x,v[L+O+5]=s.y,v[L+O+6]=s.z,v[L+O+7]=0),x===!0&&(s.fromBufferAttribute(E,R),v[L+O+8]=s.x,v[L+O+9]=s.y,v[L+O+10]=s.z,v[L+O+11]=E.itemSize===4?s.w:1)}}h={count:d,texture:A,size:new Xt(M,_)},i.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function JM(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var WM={[xd]:"LINEAR_TONE_MAPPING",[vd]:"REINHARD_TONE_MAPPING",[Md]:"CINEON_TONE_MAPPING",[yd]:"ACES_FILMIC_TONE_MAPPING",[wd]:"AGX_TONE_MAPPING",[Cd]:"NEUTRAL_TONE_MAPPING",[bd]:"CUSTOM_TONE_MAPPING"};function KM(n,t,e,i,s,r){let a=new Ye(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ye;u.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ke([0,2,0,0,2,0],2));let d=new Mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new re(u,d),p=new wr(-1,1,1,-1,0,1),g=null,x=null,m=!1,f,y=null,S=[],M=!1,_=performance.now();this.setSize=function(v,A){a.setSize(v,A),o!==null&&o.setSize(v,A),l!==null&&l.setSize(v,A);for(let b=0;b<S.length;b++){let D=S[b];D.setSize&&D.setSize(v,A)}},this.setEffects=function(v){S=v,M=S.length>0&&S[0].isRenderPass===!0;let A=a.width,b=a.height;S.length>0&&o===null&&(o=new Ye(A,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new Ye(A,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&S.some(B=>B.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new us(A,b),r===!0&&(c.format=Wi,c.type=Er)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let B=0;B<S.length;B++){let F=S[B];F.setSize&&F.setSize(A,b),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(v,A){if(m||v.toneMapping===si&&S.length===0)return!1;if(y=A,A!==null){let b=A.width,D=A.height;(a.width!==b||a.height!==D)&&this.setSize(b,D)}return M===!1&&v.setRenderTarget(a),f=v.toneMapping,v.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=f,m=!0;let A=performance.now(),b=(A-_)/1e3;_=A;let D=a,B=o;for(let F=0;F<S.length;F++){let I=S[F];I.enabled!==!1&&(I.render(v,B,D,b),I.needsSwap!==!1&&(D=B,B=B===o?l:o))}if(g!==v.outputColorSpace||x!==v.toneMapping){g=v.outputColorSpace,x=v.toneMapping,d.defines={},ce.getTransfer(g)===Ae&&(d.defines.SRGB_TRANSFER="");let F=WM[x];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,v.setRenderTarget(y),v.render(h,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Q0=new Sn,V0=new us(1,1),J0=new mo(1),W0=new ro,K0=new pc,X0=new po,b0=[],w0=[],C0=new Float32Array(16),_0=new Float32Array(9),S0=new Float32Array(4);function wa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=b0[s];if(r===void 0&&(r=new Float32Array(s),b0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Bu(n,t){let e=w0[t];e===void 0&&(e=new Int32Array(t),w0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function XM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function qM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function YM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function jM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function ZM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;S0.set(i),n.uniformMatrix2fv(this.addr,!1,S0),sn(e,i)}}function $M(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;_0.set(i),n.uniformMatrix3fv(this.addr,!1,_0),sn(e,i)}}function ty(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;C0.set(i),n.uniformMatrix4fv(this.addr,!1,C0),sn(e,i)}}function ey(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function ry(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function Tu(n){return n.version===0&&(n.compareFunction=Nd,n.needsUpdate=!0),n}function cy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Tu(V0):r=Q0,e.setTexture2D(t||r,s)}function uy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||K0,s)}function hy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Tu(J0):r=X0,e.setTextureCube(t||r,s)}function dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||W0,s)}function fy(n){switch(n){case 5126:return XM;case 35664:return qM;case 35665:return YM;case 35666:return jM;case 35674:return ZM;case 35675:return $M;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return dy}}function py(n,t){n.uniform1fv(this.addr,t)}function my(n,t){let e=wa(t,this.size,2);n.uniform2fv(this.addr,e)}function gy(n,t){let e=wa(t,this.size,3);n.uniform3fv(this.addr,e)}function Ay(n,t){let e=wa(t,this.size,4);n.uniform4fv(this.addr,e)}function xy(n,t){let e=wa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function vy(n,t){let e=wa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function My(n,t){let e=wa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function yy(n,t){n.uniform1iv(this.addr,t)}function by(n,t){n.uniform2iv(this.addr,t)}function wy(n,t){n.uniform3iv(this.addr,t)}function Cy(n,t){n.uniform4iv(this.addr,t)}function _y(n,t){n.uniform1uiv(this.addr,t)}function Sy(n,t){n.uniform2uiv(this.addr,t)}function Ey(n,t){n.uniform3uiv(this.addr,t)}function By(n,t){n.uniform4uiv(this.addr,t)}function Ty(n,t,e){let i=this.cache,s=t.length,r=Bu(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Tu(V0):a=Q0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Iy(n,t,e){let i=this.cache,s=t.length,r=Bu(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||K0,r[a])}function Ry(n,t,e){let i=this.cache,s=t.length,r=Bu(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Tu(J0):a=X0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Dy(n,t,e){let i=this.cache,s=t.length,r=Bu(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||W0,r[a])}function Ly(n){switch(n){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return Ay;case 35674:return xy;case 35675:return vy;case 35676:return My;case 5124:case 35670:return yy;case 35667:case 35671:return by;case 35668:case 35672:return wy;case 35669:case 35673:return Cy;case 5125:return _y;case 36294:return Sy;case 36295:return Ey;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Dy}}var Vd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fy(e.type)}},Jd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ly(e.type)}},Wd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Gd=/(\w+)(\])?(\[|\.)?/g;function E0(n,t){n.seq.push(t),n.map[t.id]=t}function Ny(n,t,e){let i=n.name,s=i.length;for(Gd.lastIndex=0;;){let r=Gd.exec(i),a=Gd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){E0(e,c===void 0?new Vd(o,n,t):new Jd(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Wd(o),E0(e,d)),e=d}}}var ya=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ny(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function B0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Fy=37297,Py=0;function Uy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var T0=new Kt;function Oy(n){ce._getMatrix(T0,ce.workingColorSpace,n);let t=`mat3( ${T0.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case no:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function I0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Uy(n.getShaderSource(t),o)}else return r}function Hy(n,t){let e=Oy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zy={[xd]:"Linear",[vd]:"Reinhard",[Md]:"Cineon",[yd]:"ACESFilmic",[wd]:"AgX",[Cd]:"Neutral",[bd]:"Custom"};function Gy(n,t){let e=zy[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wu=new k;function ky(){ce.getLuminanceCoefficients(wu);let n=wu.x.toFixed(4),t=wu.y.toFixed(4),e=wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function Vy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Io(n){return n!==""}function R0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function D0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kd(n){return n.replace(Wy,Ky)}function Ky(n,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kd(e)}var Xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(n){return n.replace(Xy,qy)}function qy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function N0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Yy={[Cr]:"SHADOWMAP_TYPE_PCF",[xa]:"SHADOWMAP_TYPE_VSM"};function jy(n){return Yy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zy={[Fs]:"ENVMAP_MODE_REFRACTION"};function $y(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Zy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tb={[Ad]:"ENVMAP_BLENDING_MULTIPLY",[jm]:"ENVMAP_BLENDING_MIX",[Zm]:"ENVMAP_BLENDING_ADD"};function eb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":tb[n.combine]||"ENVMAP_BLENDING_NONE"}function nb(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=jy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$y(e),d=eb(e),h=Qy(e),p=Vy(r),g=s.createProgram(),x,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Io).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Io).join(`
`),m.length>0&&(m+=`
`)):(x=[N0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),m=[N0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?ie.tonemapping_pars_fragment:"",e.toneMapping!==si?Gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Hy("linearToOutputTexel",e.outputColorSpace),ky(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),a=Kd(a),a=R0(a,e),a=D0(a,e),o=Kd(o),o=R0(o,e),o=D0(o,e),a=L0(a),o=L0(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=f+x+a,S=f+m+o,M=B0(s,s.VERTEX_SHADER,y),_=B0(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,_),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function v(B){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(M)||"",E=s.getShaderInfoLog(_)||"",L=F.trim(),R=I.trim(),O=E.trim(),U=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,_);else{let N=I0(s,M,"vertex"),K=I0(s,_,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+L+`
`+N+`
`+K)}else L!==""?kt("WebGLProgram: Program Info Log:",L):(R===""||O==="")&&(H=!1);H&&(B.diagnostics={runnable:U,programLog:L,vertexShader:{log:R,prefix:x},fragmentShader:{log:O,prefix:m}})}s.deleteShader(M),s.deleteShader(_),A=new ya(s,g),b=Jy(s,g)}let A;this.getUniforms=function(){return A===void 0&&v(this),A};let b;this.getAttributes=function(){return b===void 0&&v(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Fy)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Py++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=_,this}var ib=0,Xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qd(t),e.set(t,i)),i}},qd=class{constructor(t){this.id=ib++,this.code=t,this.usedTimes=0}};function sb(n){return n===Ps||n===Eo||n===Bo}function rb(n,t,e,i,s,r){let a=new ao,o=new Xd,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,b,D,B,F,I){let E=B.fog,L=F.geometry,R=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,O=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,U=t.get(A.envMap||R,O),H=h[A.type],N=i.precision;A.precision!==null&&(N=i.getMaxPrecision(A.precision),N!==A.precision&&kt("WebGLProgram.getParameters:",A.precision,"not supported, using",N,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,tt=K!==void 0?K.length:0,ot=0;L.morphAttributes.position!==void 0&&(ot=1),L.morphAttributes.normal!==void 0&&(ot=2),L.morphAttributes.color!==void 0&&(ot=3);let Et,G,V,Y;if(H){let Ct=Xi[H];Et=Ct.vertexShader,G=Ct.fragmentShader}else{Et=A.vertexShader,G=A.fragmentShader;let Ct=o.getVertexShaderStage(A),ne=o.getFragmentShaderStage(A);o.update(A,Ct,ne),V=Ct.id,Y=ne.id}let at=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),rt=F.isInstancedMesh===!0,bt=F.isBatchedMesh===!0,st=!!A.map,It=!!A.matcap,qt=!!U,Gt=qt&&U.isPMREMTexture===!0,Ge=!!A.aoMap,Ee=!!A.lightMap,pn=!!A.bumpMap&&A.wireframe===!1,ve=!!A.normalMap,Dn=!!A.displacementMap,un=!!A.emissiveMap,On=!!A.metalnessMap,jn=!!A.roughnessMap,Zn=A.anisotropy>0,Q=A.clearcoat>0,$n=A.diffuseRoughness>0,Le=A.dispersion>0,Ne=A.retroreflectivity>0,gt=A.iridescence>0,$e=A.sheen>0,Qt=A.transmission>0,jt=Zn&&!!A.anisotropyMap,T=Q&&!!A.clearcoatMap,w=Q&&!!A.clearcoatNormalMap,J=Q&&!!A.clearcoatRoughnessMap,lt=$n&&!!A.diffuseRoughnessMap,it=gt&&!!A.iridescenceMap,pt=gt&&!!A.iridescenceThicknessMap,At=$e&&!!A.sheenColorMap,et=$e&&!!A.sheenRoughnessMap,nt=!!A.specularMap,mt=!!A.specularColorMap,Rt=!!A.specularIntensityMap,P=Qt&&!!A.transmissionMap,j=Qt&&!!A.thicknessMap,ct=!!A.gradientMap,ft=!!A.alphaMap,Mt=A.alphaTest>0,wt=!!A.alphaHash,Vt=!!A.extensions,ut=si;A.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ut=n.toneMapping);let ee=Gt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Pt={shaderID:H,shaderType:A.type,shaderName:A.name,vertexShader:Et,fragmentShader:G,defines:A.defines,customVertexShaderID:V,customFragmentShaderID:Y,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:N,batching:bt,batchingColor:bt&&F._colorsTexture!==null,instancing:rt,instancingColor:rt&&F.instanceColor!==null,instancingMorph:rt&&F.morphTexture!==null,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:st,matcap:It,envMap:qt,envMapMode:qt&&U.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?ee.length-1:null,envMapSize:Gt?ee[0].width:null,aoMap:Ge,lightMap:Ee,bumpMap:pn,normalMap:ve,displacementMap:Dn,emissiveMap:un,normalMapObjectSpace:ve&&A.normalMapType===e0,normalMapTangentSpace:ve&&A.normalMapType===Rd,packedNormalMap:ve&&A.normalMapType===Rd&&sb(A.normalMap.format),metalnessMap:On,roughnessMap:jn,anisotropy:Zn,anisotropyMap:jt,clearcoat:Q,clearcoatMap:T,clearcoatNormalMap:w,clearcoatRoughnessMap:J,diffuseRoughness:$n,diffuseRoughnessMap:lt,dispersion:Le,retroreflection:Ne,iridescence:gt,iridescenceMap:it,iridescenceThicknessMap:pt,sheen:$e,sheenColorMap:At,sheenRoughnessMap:et,specularMap:nt,specularColorMap:mt,specularIntensityMap:Rt,transmission:Qt,transmissionMap:P,thicknessMap:j,gradientMap:ct,opaque:A.transparent===!1&&A.blending===Ns&&A.alphaToCoverage===!1,alphaMap:ft,alphaTest:Mt,alphaHash:wt,combine:A.combine,mapUv:st&&p(A.map.channel),aoMapUv:Ge&&p(A.aoMap.channel),lightMapUv:Ee&&p(A.lightMap.channel),bumpMapUv:pn&&p(A.bumpMap.channel),normalMapUv:ve&&p(A.normalMap.channel),displacementMapUv:Dn&&p(A.displacementMap.channel),emissiveMapUv:un&&p(A.emissiveMap.channel),metalnessMapUv:On&&p(A.metalnessMap.channel),roughnessMapUv:jn&&p(A.roughnessMap.channel),anisotropyMapUv:jt&&p(A.anisotropyMap.channel),clearcoatMapUv:T&&p(A.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&p(A.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(A.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&p(A.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(A.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(A.sheenRoughnessMap.channel),specularMapUv:nt&&p(A.specularMap.channel),specularColorMapUv:mt&&p(A.specularColorMap.channel),specularIntensityMapUv:Rt&&p(A.specularIntensityMap.channel),transmissionMapUv:P&&p(A.transmissionMap.channel),thicknessMapUv:j&&p(A.thicknessMap.channel),alphaMapUv:ft&&p(A.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ve||Zn),vertexNormals:!!L.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(st||ft),fog:!!E,useFog:A.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||L.attributes.normal===void 0&&ve===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Z,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ot,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:st&&A.map.isVideoTexture===!0&&ce.getTransfer(A.map.colorSpace)===Ae,decodeVideoTextureEmissive:un&&A.emissiveMap.isVideoTexture===!0&&ce.getTransfer(A.emissiveMap.colorSpace)===Ae,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ue,flipSided:A.side===cn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Vt&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&A.extensions.multiDraw===!0||bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function x(A){let b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(let D in A.defines)b.push(D),b.push(A.defines[D]);return A.isRawShaderMaterial===!1&&(m(b,A),f(b,A)),b.push(A.customProgramCacheKey),b.join()}function m(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapPMREM),A.push(b.envMapMaxLod),A.push(b.envMapSize),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.diffuseRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.numSunLights),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numSunLightShadows),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbeGrids),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function f(A,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),A.push(a.mask)}function y(A){let b=h[A.type],D;if(b){let B=Xi[b];D=m0.clone(B.uniforms)}else D=A.uniforms;return D}function S(A,b){let D=u.get(b);return D!==void 0?++D.usedTimes:(D=new nb(n,b,A,s),c.push(D),u.set(b,D)),D}function M(A){if(--A.usedTimes===0){let b=c.indexOf(A);c[b]=c[c.length-1],c.pop(),u.delete(A.cacheKey),A.destroy()}}function _(A){o.remove(A)}function v(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:_,programs:c,dispose:v}}function ab(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ob(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function F0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function P0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,g,x,m,f){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:p,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:f},n[t]=y):(y.id=h.id,y.object=h,y.geometry=p,y.material=g,y.materialVariant=a(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=f),t++,y}function l(h,p,g,x,m,f,y){y.reversedDepth===!0&&(m=-m);let S=o(h,p,g,x,m,f);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(h,p,g,x,m,f){let y=o(h,p,g,x,m,f);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function u(h,p){e.length>1&&e.sort(h||ob),i.length>1&&i.sort(p||F0),s.length>1&&s.sort(p||F0)}function d(){for(let h=t,p=n.length;h<p;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function lb(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new P0,n.set(i,[a])):s>=r.length?(a=new P0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function cb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Bt};break;case"SpotLight":e={position:new k,direction:new k,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function ub(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var hb=0;function db(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fb(n){let t=new cb,e=ub(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new $t,a=new $t;function o(c){let u=0,d=0,h=0,p=0,g=0,x=0,m=0,f=0,y=0,S=0,M=0,_=0,v=0,A=0,b=0,D=0;c.sort(db);for(let F=0,I=c.length;F<I;F++){let E=c[F],L=E.color,R=E.intensity,O=E.distance,U=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Ps?U=E.shadow.map.texture:U=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=L.r*R,d+=L.g*R,h+=L.b*R;else if(E.isSunLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let N=E.shadow,K=e.get(E);K.shadowIntensity=N.intensity,K.shadowBias=N.bias,K.shadowNormalBias=N.normalBias,K.shadowRadius=N.radius,K.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=U;let tt=N.getViewportCount();for(let ot=0;ot<tt;ot++)i.sunShadowMatrix[x+ot]=N.getMatrix(ot),i.sunShadowCascade[x+ot]=N._cascadeData[ot];x+=tt,g++}i.sun[p]=H,p++}else if(E.isDirectionalLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let N=E.shadow,K=e.get(E);K.shadowIntensity=N.intensity,K.shadowBias=N.bias,K.shadowNormalBias=N.normalBias,K.shadowRadius=N.radius,K.shadowMapSize=N.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=E.shadow.matrix,_++}i.directional[m]=H,m++}else if(E.isSpotLight){let H=t.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(L).multiplyScalar(R),H.distance=O,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,i.spot[y]=H;let N=E.shadow;if(E.map&&(i.spotLightMap[b]=E.map,b++,N.updateMatrices(E),E.castShadow&&D++),i.spotLightMatrix[y]=N.matrix,E.castShadow){let K=e.get(E);K.shadowIntensity=N.intensity,K.shadowBias=N.bias,K.shadowNormalBias=N.normalBias,K.shadowRadius=N.radius,K.shadowMapSize=N.mapSize,i.spotShadow[y]=K,i.spotShadowMap[y]=U,A++}y++}else if(E.isRectAreaLight){let H=t.get(E);H.color.copy(L).multiplyScalar(R),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),i.rectArea[S]=H,S++}else if(E.isPointLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){let N=E.shadow,K=e.get(E);K.shadowIntensity=N.intensity,K.shadowBias=N.bias,K.shadowNormalBias=N.normalBias,K.shadowRadius=N.radius,K.shadowMapSize=N.mapSize,K.shadowCameraNear=N.camera.near,K.shadowCameraFar=N.camera.far,i.pointShadow[f]=K,i.pointShadowMap[f]=U,i.pointShadowMatrix[f]=E.shadow.matrix,v++}i.point[f]=H,f++}else if(E.isHemisphereLight){let H=t.get(E);H.skyColor.copy(E.color).multiplyScalar(R),H.groundColor.copy(E.groundColor).multiplyScalar(R),i.hemi[M]=H,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let B=i.hash;(B.sunLength!==p||B.directionalLength!==m||B.pointLength!==f||B.spotLength!==y||B.rectAreaLength!==S||B.hemiLength!==M||B.numSunShadows!==g||B.numDirectionalShadows!==_||B.numPointShadows!==v||B.numSpotShadows!==A||B.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=m,i.spot.length=y,i.rectArea.length=S,i.point.length=f,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,B.sunLength=p,B.directionalLength=m,B.pointLength=f,B.spotLength=y,B.rectAreaLength=S,B.hemiLength=M,B.numSunShadows=g,B.numDirectionalShadows=_,B.numPointShadows=v,B.numSpotShadows=A,B.numSpotMaps=b,i.version=hb++)}function l(c,u){let d=0,h=0,p=0,g=0,x=0,m=0,f=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let _=i.sun[d];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(f),d++}else if(M.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),h++}else if(M.isSpotLight){let _=i.spot[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),g++}else if(M.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function U0(n){let t=new fb(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function pb(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new U0(n),t.set(s,[o])):r>=a.length?(o=new U0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var mb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gb=`uniform sampler2D shadow_pass;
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
}`,Ab=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],xb=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],O0=new $t,To=new k,kd=new k;function vb(n,t,e){let i=new Ts,s=new Xt,r=new Xt,a=new Me,o=new yc,l=new bc,c={},u=e.maxTextureSize,d={[Ji]:cn,[cn]:Ji,[Ue]:Ue},h=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:mb,fragmentShader:gb}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new re(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let f=this.type;this.render=function(v,A,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Dm&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);let D=n.getRenderTarget(),B=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),I=n.state;I.setBlending(_r),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let E=f!==this.type;E&&A.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(R=>R.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,R=v.length;L<R;L++){let O=v[L],U=O.shadow;if(U===void 0){kt("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let H=U.getFrameExtents();s.multiply(H),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,U.mapSize.y=r.y));let N=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=N,U.map===null||E===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===xa){if(O.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ye(s.x,s.y,{format:Ps,type:Tn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new us(s.x,s.y,Qn),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=ki,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Pe,U.map.depthTexture.magFilter=Pe}else O.isPointLight?(U.map=new Ir(s.x),U.map.depthTexture=new mo(s.x,bi)):(U.map=new Ye(s.x,s.y),U.map.depthTexture=new us(s.x,s.y,bi)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=ki,this.type===Cr?(U.map.depthTexture.compareFunction=N?Ld:Dd,U.map.depthTexture.minFilter=Qe,U.map.depthTexture.magFilter=Qe):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Pe,U.map.depthTexture.magFilter=Pe);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let K=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,b);let tt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let ot=0;ot<K;ot++){let Et=U.getCamera(ot);if(O.isPointLight){let G=U.camera,V=U.matrix,Y=O.distance||G.far;Y!==G.far&&(G.far=Y,G.updateProjectionMatrix()),To.setFromMatrixPosition(O.matrixWorld),G.position.copy(To),kd.copy(G.position),kd.add(Ab[ot]),G.up.copy(xb[ot]),G.lookAt(kd),G.updateMatrixWorld(),V.makeTranslation(-To.x,-To.y,-To.z),O0.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),U._frustum.setFromProjectionMatrix(O0,G.coordinateSystem,G.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,ot),n.clear();else{ot===0&&(n.setRenderTarget(U.map),n.clear());let G=U.getViewport(ot);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),I.viewport(a)}i=U.getFrustum(ot),M(A,b,Et,O,tt,this.type)}U.isPointLightShadow!==!0&&this.type===xa&&y(U,b),U.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(D,B,F)};function y(v,A){let b=t.update(x);h.defines.VSM_SAMPLES!==v.blurSamples&&(h.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new Ye(s.x,s.y,{format:Ps,type:Tn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),h.uniforms.shadow_pass.value=v.map.depthTexture,h.uniforms.resolution.value.set(v.map.width,v.map.height),h.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(A,null,b,h,x,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(A,null,b,p,x,null)}function S(v,A,b,D){let B=null,F=b.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(F!==void 0)B=F;else if(B=b.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=B.uuid,E=A.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let R=L[E];R===void 0&&(R=B.clone(),L[E]=R,A.addEventListener("dispose",_)),B=R}if(B.visible=A.visible,B.wireframe=A.wireframe,D===xa?B.side=A.shadowSide!==null?A.shadowSide:A.side:B.side=A.shadowSide!==null?A.shadowSide:d[A.side],B.alphaMap=A.alphaMap,B.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,B.map=A.map,B.clipShadows=A.clipShadows,B.clippingPlanes=A.clippingPlanes,B.clipIntersection=A.clipIntersection,B.displacementMap=A.displacementMap,B.displacementScale=A.displacementScale,B.displacementBias=A.displacementBias,B.wireframeLinewidth=A.wireframeLinewidth,B.linewidth=A.linewidth,b.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let I=n.properties.get(B);I.light=b}return B}function M(v,A,b,D,B,F){if(v.visible===!1)return;if(v.layers.test(B)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&F===xa)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,v.matrixWorld);let L=t.update(v),R=v.material;if(Array.isArray(R)){let O=L.groups;for(let U=0,H=O.length;U<H;U++){let N=O[U],K=R[N.materialIndex];if(K&&K.visible){let tt=S(v,K,D,F);v.onBeforeShadow(n,v,A,b,L,tt,N),n.renderBufferDirect(b,null,L,tt,v,N),v.onAfterShadow(n,v,A,b,L,tt,N)}}}else if(R.visible){let O=S(v,R,D,F);v.onBeforeShadow(n,v,A,b,L,O,null),n.renderBufferDirect(b,null,L,O,v,null),v.onAfterShadow(n,v,A,b,L,O,null)}}let E=v.children;for(let L=0,R=E.length;L<R;L++)M(E[L],A,b,D,B,F)}function _(v){v.target.removeEventListener("dispose",_);for(let b in c){let D=c[b],B=v.target.uuid;B in D&&(D[B].dispose(),delete D[B])}}}function Mb(n,t){function e(){let P=!1,j=new Me,ct=null,ft=new Me(0,0,0,0);return{setMask:function(Mt){ct!==Mt&&!P&&(n.colorMask(Mt,Mt,Mt,Mt),ct=Mt)},setLocked:function(Mt){P=Mt},setClear:function(Mt,wt,Vt,ut,ee){ee===!0&&(Mt*=ut,wt*=ut,Vt*=ut),j.set(Mt,wt,Vt,ut),ft.equals(j)===!1&&(n.clearColor(Mt,wt,Vt,ut),ft.copy(j))},reset:function(){P=!1,ct=null,ft.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,ct=null,ft=null,Mt=null;return{setReversed:function(wt){if(j!==wt){let Vt=t.get("EXT_clip_control");wt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),j=wt;let ut=Mt;Mt=null,this.setClear(ut)}},getReversed:function(){return j},setTest:function(wt){wt?Z(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(wt){ct!==wt&&!P&&(n.depthMask(wt),ct=wt)},setFunc:function(wt){if(j&&(wt=h0[wt]),ft!==wt){switch(wt){case nc:n.depthFunc(n.NEVER);break;case ic:n.depthFunc(n.ALWAYS);break;case sc:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case rc:n.depthFunc(n.EQUAL);break;case ac:n.depthFunc(n.GEQUAL);break;case oc:n.depthFunc(n.GREATER);break;case lc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=wt}},setLocked:function(wt){P=wt},setClear:function(wt){Mt!==wt&&(Mt=wt,j&&(wt=1-wt),n.clearDepth(wt))},reset:function(){P=!1,ct=null,ft=null,Mt=null,j=!1}}}function s(){let P=!1,j=null,ct=null,ft=null,Mt=null,wt=null,Vt=null,ut=null,ee=null;return{setTest:function(Pt){P||(Pt?Z(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(Pt){j!==Pt&&!P&&(n.stencilMask(Pt),j=Pt)},setFunc:function(Pt,Ct,ne){(ct!==Pt||ft!==Ct||Mt!==ne)&&(n.stencilFunc(Pt,Ct,ne),ct=Pt,ft=Ct,Mt=ne)},setOp:function(Pt,Ct,ne){(wt!==Pt||Vt!==Ct||ut!==ne)&&(n.stencilOp(Pt,Ct,ne),wt=Pt,Vt=Ct,ut=ne)},setLocked:function(Pt){P=Pt},setClear:function(Pt){ee!==Pt&&(n.clearStencil(Pt),ee=Pt)},reset:function(){P=!1,j=null,ct=null,ft=null,Mt=null,wt=null,Vt=null,ut=null,ee=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},p=new WeakMap,g=[],x=null,m=!1,f=null,y=null,S=null,M=null,_=null,v=null,A=null,b=new Bt(0,0,0),D=0,B=!1,F=null,I=null,E=null,L=null,R=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(N)[1]),U=H>=1):N.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),U=H>=2);let K=null,tt={},ot=n.getParameter(n.SCISSOR_BOX),Et=n.getParameter(n.VIEWPORT),G=new Me().fromArray(ot),V=new Me().fromArray(Et);function Y(P,j,ct,ft){let Mt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(P,wt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<ct;Vt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(j+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return wt}let at={};at[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),a.setFunc(Es),ve(!1),Dn(dd),Z(n.CULL_FACE),Ee(_r);function Z(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function rt(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function bt(P,j){return P===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===j&&h[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),h[n.DRAW_FRAMEBUFFER]=j,h[n.READ_FRAMEBUFFER]=j,!0):h[P]===j?!1:(n.bindFramebuffer(P,j),h[P]=j,!0)}function st(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),h[P]||null}function It(P,j){let ct=g,ft=!1;if(P){ct=p.get(j),ct===void 0&&(ct=[],p.set(j,ct));let Mt=P.textures;if(ct.length!==Mt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,Vt=Mt.length;wt<Vt;wt++)ct[wt]=n.COLOR_ATTACHMENT0+wt;ct.length=Mt.length,ft=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,ft=!0);ft&&n.drawBuffers(ct)}function qt(P){return x!==P?(n.useProgram(P),x=P,!0):!1}let Gt={[Sr]:n.FUNC_ADD,[Nm]:n.FUNC_SUBTRACT,[Fm]:n.FUNC_REVERSE_SUBTRACT};Gt[Pm]=n.MIN,Gt[Um]=n.MAX;let Ge={[Om]:n.ZERO,[Hm]:n.ONE,[zm]:n.SRC_COLOR,[md]:n.SRC_ALPHA,[Wm]:n.SRC_ALPHA_SATURATE,[Vm]:n.DST_COLOR,[km]:n.DST_ALPHA,[Gm]:n.ONE_MINUS_SRC_COLOR,[gd]:n.ONE_MINUS_SRC_ALPHA,[Jm]:n.ONE_MINUS_DST_COLOR,[Qm]:n.ONE_MINUS_DST_ALPHA,[Km]:n.CONSTANT_COLOR,[Xm]:n.ONE_MINUS_CONSTANT_COLOR,[qm]:n.CONSTANT_ALPHA,[Ym]:n.ONE_MINUS_CONSTANT_ALPHA};function Ee(P,j,ct,ft,Mt,wt,Vt,ut,ee,Pt){if(P===_r){m===!0&&(rt(n.BLEND),m=!1);return}if(m===!1&&(Z(n.BLEND),m=!0),P!==Lm){if(P!==f||Pt!==B){if((y!==Sr||_!==Sr)&&(n.blendEquation(n.FUNC_ADD),y=Sr,_=Sr),Pt)switch(P){case Ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kn:n.blendFunc(n.ONE,n.ONE);break;case fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fd:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pd:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",P);break}S=null,M=null,v=null,A=null,b.set(0,0,0),D=0,f=P,B=Pt}return}Mt=Mt||j,wt=wt||ct,Vt=Vt||ft,(j!==y||Mt!==_)&&(n.blendEquationSeparate(Gt[j],Gt[Mt]),y=j,_=Mt),(ct!==S||ft!==M||wt!==v||Vt!==A)&&(n.blendFuncSeparate(Ge[ct],Ge[ft],Ge[wt],Ge[Vt]),S=ct,M=ft,v=wt,A=Vt),(ut.equals(b)===!1||ee!==D)&&(n.blendColor(ut.r,ut.g,ut.b,ee),b.copy(ut),D=ee),f=P,B=!1}function pn(P,j){P.side===Ue?rt(n.CULL_FACE):Z(n.CULL_FACE);let ct=P.side===cn;j&&(ct=!ct),ve(ct),P.blending===Ns&&P.transparent===!1?Ee(_r):Ee(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ft=P.stencilWrite;o.setTest(ft),ft&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),On(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(P){F!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),F=P)}function Dn(P){P!==Im?(Z(n.CULL_FACE),P!==I&&(P===dd?n.cullFace(n.BACK):P===Rm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),I=P}function un(P){P!==E&&(U&&n.lineWidth(P),E=P)}function On(P,j,ct){P?(Z(n.POLYGON_OFFSET_FILL),(L!==j||R!==ct)&&(L=j,R=ct,a.getReversed()&&(j=-j,ct=-ct),n.polygonOffset(j,ct))):rt(n.POLYGON_OFFSET_FILL)}function jn(P){P?Z(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function Zn(P){P===void 0&&(P=n.TEXTURE0+O-1),K!==P&&(n.activeTexture(P),K=P)}function Q(P,j,ct){ct===void 0&&(K===null?ct=n.TEXTURE0+O-1:ct=K);let ft=tt[ct];ft===void 0&&(ft={type:void 0,texture:void 0},tt[ct]=ft),(ft.type!==P||ft.texture!==j)&&(K!==ct&&(n.activeTexture(ct),K=ct),n.bindTexture(P,j||at[P]),ft.type=P,ft.texture=j)}function $n(){let P=tt[K];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Le(){try{n.compressedTexImage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function Ne(){try{n.compressedTexImage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function gt(){try{n.texSubImage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function $e(){try{n.texSubImage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function jt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function T(){try{n.texStorage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function w(){try{n.texStorage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function J(){try{n.texImage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function lt(){try{n.texImage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function it(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function pt(P,j){d[P]!==j&&(n.pixelStorei(P,j),d[P]=j)}function At(P){G.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),G.copy(P))}function et(P){V.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),V.copy(P))}function nt(P,j){let ct=c.get(j);ct===void 0&&(ct=new WeakMap,c.set(j,ct));let ft=ct.get(P);ft===void 0&&(ft=n.getUniformBlockIndex(j,P.name),n.uniformBlockBinding(j,ft,ft),ct.set(P,ft))}function mt(P,j,ct){let Mt=c.get(j).get(P);l[Mt]!==ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,Mt,ct),l[Mt]=ct)}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},K=null,tt={},h={},l={},p=new WeakMap,g=[],x=null,m=!1,f=null,y=null,S=null,M=null,_=null,v=null,A=null,b=new Bt(0,0,0),D=0,B=!1,F=null,I=null,E=null,L=null,R=null,G.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:rt,bindFramebuffer:bt,getBoundFramebuffer:st,drawBuffers:It,useProgram:qt,setBlending:Ee,setMaterial:pn,setFlipSided:ve,setCullFace:Dn,setLineWidth:un,setPolygonOffset:On,setScissorTest:jn,activeTexture:Zn,bindTexture:Q,unbindTexture:$n,compressedTexImage2D:Le,compressedTexImage3D:Ne,texImage2D:J,texImage3D:lt,pixelStorei:pt,getParameter:it,updateUBOMapping:nt,uniformBlockBinding:mt,texStorage2D:T,texStorage3D:w,texSubImage2D:gt,texSubImage3D:$e,compressedTexSubImage2D:Qt,compressedTexSubImage3D:jt,scissor:At,viewport:et,reset:Rt}}function yb(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,u=new WeakMap,d=new Set,h,p=new WeakMap,g=new Set,x=new FinalizationRegistry(T=>g.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,w){return m?new OffscreenCanvas(T,w):io("canvas")}function y(T,w,J){let lt=1,it=jt(T);if((it.width>J||it.height>J)&&(lt=J/Math.max(it.width,it.height)),lt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let pt=Math.floor(lt*it.width),At=Math.floor(lt*it.height);h===void 0&&(h=f(pt,At));let et=w?f(pt,At):h;return et.width=pt,et.height=At,et.getContext("2d").drawImage(T,0,0,pt,At),kt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+pt+"x"+At+")."),et}else return"data"in T&&kt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),T;return T}function S(T){return T.type===Qn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function M(T){n.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(T,w,J,lt,it,pt=!1){if(T!==null){if(n[T]!==void 0)return n[T];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let At;lt&&(At=t.get("EXT_texture_norm16"),At||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=w;if(w===n.RED&&(J===n.FLOAT&&(et=n.R32F),J===n.HALF_FLOAT&&(et=n.R16F),J===n.UNSIGNED_BYTE&&(et=n.R8),J===n.UNSIGNED_SHORT&&At&&(et=At.R16_EXT),J===n.SHORT&&At&&(et=At.R16_SNORM_EXT)),w===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(et=n.R8UI),J===n.UNSIGNED_SHORT&&(et=n.R16UI),J===n.UNSIGNED_INT&&(et=n.R32UI),J===n.BYTE&&(et=n.R8I),J===n.SHORT&&(et=n.R16I),J===n.INT&&(et=n.R32I)),w===n.RG&&(J===n.FLOAT&&(et=n.RG32F),J===n.HALF_FLOAT&&(et=n.RG16F),J===n.UNSIGNED_BYTE&&(et=n.RG8),J===n.UNSIGNED_SHORT&&At&&(et=At.RG16_EXT),J===n.SHORT&&At&&(et=At.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(et=n.RG8UI),J===n.UNSIGNED_SHORT&&(et=n.RG16UI),J===n.UNSIGNED_INT&&(et=n.RG32UI),J===n.BYTE&&(et=n.RG8I),J===n.SHORT&&(et=n.RG16I),J===n.INT&&(et=n.RG32I)),w===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(et=n.RGB8UI),J===n.UNSIGNED_SHORT&&(et=n.RGB16UI),J===n.UNSIGNED_INT&&(et=n.RGB32UI),J===n.BYTE&&(et=n.RGB8I),J===n.SHORT&&(et=n.RGB16I),J===n.INT&&(et=n.RGB32I)),w===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),J===n.UNSIGNED_INT&&(et=n.RGBA32UI),J===n.BYTE&&(et=n.RGBA8I),J===n.SHORT&&(et=n.RGBA16I),J===n.INT&&(et=n.RGBA32I)),w===n.RGB&&(J===n.UNSIGNED_SHORT&&At&&(et=At.RGB16_EXT),J===n.SHORT&&At&&(et=At.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),w===n.RGBA){let nt=pt?no:ce.getTransfer(it);J===n.FLOAT&&(et=n.RGBA32F),J===n.HALF_FLOAT&&(et=n.RGBA16F),J===n.UNSIGNED_BYTE&&(et=nt===Ae?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&At&&(et=At.RGBA16_EXT),J===n.SHORT&&At&&(et=At.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function A(T,w){let J;return T?w===null||w===bi||w===Er?J=n.DEPTH24_STENCIL8:w===Qn?J=n.DEPTH32F_STENCIL8:w===va&&(J=n.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===bi||w===Er?J=n.DEPTH_COMPONENT24:w===Qn?J=n.DEPTH_COMPONENT32F:w===va&&(J=n.DEPTH_COMPONENT16),J}function b(T,w){return S(T)===!0||T.isFramebufferTexture&&T.minFilter!==Pe&&T.minFilter!==Qe?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function D(T){let w=new WeakRef(T);i.get(T).__ref=w,g.add(w),x.register(T,w,w)}function B(T){let w=i.get(T).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function F(T){E(T.target)}function I(T){L(T.target)}function E(T){T.removeEventListener("dispose",F),B(T),O(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function L(T){T.removeEventListener("dispose",I),B(T),H(T)}function R(){for(let T of g){let w=T.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):E(w))}g.clear(),d.clear()}function O(T){let w=i.get(T);if(w.__webglInit===void 0)return;let J=T.source,lt=p.get(J);if(lt){let it=lt[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&U(T),Object.keys(lt).length===0&&p.delete(J)}i.remove(T)}function U(T){let w=i.get(T);n.deleteTexture(w.__webglTexture);let J=T.source,lt=p.get(J);delete lt[w.__cacheKey],a.memory.textures--}function H(T){let w=i.get(T);w.__depthDisposeCallback&&w.__depthDisposeCallback();let J=T.depthTexture;if(J&&J.renderTarget===T&&E(J),T.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let pt=0;pt<w.__webglFramebuffer[it].length;pt++)n.deleteFramebuffer(w.__webglFramebuffer[it][pt]);else n.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)n.deleteFramebuffer(w.__webglFramebuffer[it]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let lt=T.textures;for(let it=0,pt=lt.length;it<pt;it++){let At=i.get(lt[it]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),a.memory.textures--),i.remove(lt[it])}i.remove(T)}let N=0;function K(){N=0}function tt(){return N}function ot(T){N=T}function Et(){let T=N;return T>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,T}function G(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.mipmapsAutoUpdate),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function V(T,w){let J=i.get(T);if(T.isVideoTexture&&$e(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&J.__version!==T.version){let lt=T.image;if(lt===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(J,T,w);return}}else T.isExternalTexture&&(J.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+w)}function Y(T,w){let J=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&J.__version!==T.version){Ee(J,T,w);return}else T.isExternalTexture&&(J.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+w)}function at(T,w){let J=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&J.__version!==T.version){Ee(J,T,w);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+w)}function Z(T,w){let J=i.get(T);if(T.version>0&&J.__version!==T.version){pn(J,T,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+w)}let rt={[ua]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[cc]:n.MIRRORED_REPEAT},bt={[Pe]:n.NEAREST,[Pc]:n.NEAREST_MIPMAP_NEAREST,[Sd]:n.NEAREST_MIPMAP_LINEAR,[Qe]:n.LINEAR,[$m]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},st={[i0]:n.NEVER,[Nd]:n.ALWAYS,[s0]:n.LESS,[Dd]:n.LEQUAL,[r0]:n.EQUAL,[Ld]:n.GEQUAL,[a0]:n.GREATER,[o0]:n.NOTEQUAL};function It(T,w){let J=w.magFilter,lt=w.minFilter;if(w.type===Qn&&w.format!==ki&&w.format!==Wi&&t.has("OES_texture_float_linear")===!1&&((J!==Pe||lt!==Pe&&lt!==Pc)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Pe,lt=lt!==Pe&&lt!==Qe&&w.mipmaps.length>0?Pc:Pe),n.texParameteri(T,n.TEXTURE_WRAP_S,rt[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,rt[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,rt[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,bt[J]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,bt[lt]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,st[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Pe||w.minFilter!==Sd&&w.minFilter!==fs||w.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function qt(T,w){let J=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",F),D(w));let lt=w.source,it=p.get(lt);it===void 0&&(it={},p.set(lt,it));let pt=G(w);if(pt!==T.__cacheKey){it[pt]===void 0&&(it[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),it[pt].usedTimes++;let At=it[T.__cacheKey];At!==void 0&&(it[T.__cacheKey].usedTimes--,At.usedTimes===0&&U(w)),T.__cacheKey=pt,T.__webglTexture=it[pt].texture}return J}function Gt(T,w,J){return Math.floor(Math.floor(T/J)/w)}function Ge(T,w,J,lt){let pt=T.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,J,lt,w.data);else{pt.sort((Rt,P)=>Rt.start-P.start);let At=0;for(let Rt=1;Rt<pt.length;Rt++){let P=pt[At],j=pt[Rt],ct=P.start+P.count,ft=Gt(j.start,w.width,4),Mt=Gt(P.start,w.width,4);j.start<=ct+1&&ft===Mt&&Gt(j.start+j.count-1,w.width,4)===ft?P.count=Math.max(P.count,j.start+j.count-P.start):(++At,pt[At]=j)}pt.length=At+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Rt=0,P=pt.length;Rt<P;Rt++){let j=pt[Rt],ct=Math.floor(j.start/4),ft=Math.ceil(j.count/4),Mt=ct%w.width,wt=Math.floor(ct/w.width),Vt=ft,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,wt,Vt,ut,J,lt,w.data)}T.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function Ee(T,w,J){let lt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(lt=n.TEXTURE_3D);let it=qt(T,w),pt=w.source;e.bindTexture(lt,T.__webglTexture,n.TEXTURE0+J);let At=i.get(pt);if(pt.version!==At.__version||it===!0){if(e.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ut=ce.getPrimaries(ce.workingColorSpace),ee=w.colorSpace===ps?null:ce.getPrimaries(w.colorSpace),Pt=w.colorSpace===ps||ut===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let nt=y(w.image,!1,s.maxTextureSize);nt=Qt(w,nt);let mt=r.convert(w.format,w.colorSpace),Rt=r.convert(w.type),P=v(w.internalFormat,mt,Rt,w.normalized,w.colorSpace,w.isVideoTexture);It(lt,w);let j,ct=w.mipmaps,ft=w.isVideoTexture!==!0,Mt=At.__version===void 0||it===!0,wt=pt.dataReady,Vt=b(w,nt);if(w.isDepthTexture)P=A(w.format===Wi,w.type),Mt&&(ft?e.texStorage2D(n.TEXTURE_2D,1,P,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,P,nt.width,nt.height,0,mt,Rt,null));else if(w.isDataTexture)if(ct.length>0){ft&&Mt&&e.texStorage2D(n.TEXTURE_2D,Vt,P,ct[0].width,ct[0].height);for(let ut=0,ee=ct.length;ut<ee;ut++)j=ct[ut],ft?wt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,j.width,j.height,mt,Rt,j.data):e.texImage2D(n.TEXTURE_2D,ut,P,j.width,j.height,0,mt,Rt,j.data);w.generateMipmaps=!1}else ft?(Mt&&e.texStorage2D(n.TEXTURE_2D,Vt,P,nt.width,nt.height),wt&&Ge(w,nt,mt,Rt)):e.texImage2D(n.TEXTURE_2D,0,P,nt.width,nt.height,0,mt,Rt,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,P,ct[0].width,ct[0].height,nt.depth);for(let ut=0,ee=ct.length;ut<ee;ut++)if(j=ct[ut],w.format!==Vn)if(mt!==null)if(ft){if(wt)if(w.layerUpdates.size>0){let Pt=zd(j.width,j.height,w.format,w.type);for(let Ct of w.layerUpdates){let ne=j.data.subarray(Ct*Pt/j.data.BYTES_PER_ELEMENT,(Ct+1)*Pt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,Ct,j.width,j.height,1,mt,ne)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,nt.depth,mt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,P,j.width,j.height,nt.depth,0,j.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,nt.depth,mt,Rt,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,P,j.width,j.height,nt.depth,0,mt,Rt,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&Mt&&e.texStorage2D(n.TEXTURE_2D,Vt,P,ct[0].width,ct[0].height);for(let ut=0,ee=ct.length;ut<ee;ut++)j=ct[ut],w.format!==Vn?mt!==null?ft?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,j.width,j.height,mt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,P,j.width,j.height,0,j.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?wt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,j.width,j.height,mt,Rt,j.data):e.texImage2D(n.TEXTURE_2D,ut,P,j.width,j.height,0,mt,Rt,j.data)}else if(w.isDataArrayTexture)if(ft){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,P,nt.width,nt.height,nt.depth),wt)if(w.layerUpdates.size>0){let ut=zd(nt.width,nt.height,w.format,w.type);for(let ee of w.layerUpdates){let Pt=nt.data.subarray(ee*ut/nt.data.BYTES_PER_ELEMENT,(ee+1)*ut/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,nt.width,nt.height,1,mt,Rt,Pt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,Rt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,nt.width,nt.height,nt.depth,0,mt,Rt,nt.data);else if(w.isData3DTexture)ft?(Mt&&e.texStorage3D(n.TEXTURE_3D,Vt,P,nt.width,nt.height,nt.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,Rt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,P,nt.width,nt.height,nt.depth,0,mt,Rt,nt.data);else if(w.isFramebufferTexture){if(Mt)if(ft)e.texStorage2D(n.TEXTURE_2D,Vt,P,nt.width,nt.height);else{let ut=nt.width,ee=nt.height;for(let Pt=0;Pt<Vt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,P,ut,ee,0,mt,Rt,null),ut>>=1,ee>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ut=n.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ut){ut.appendChild(nt),d.add(w),ut.onpaint=ne=>{let Xe=ne.changedElements;for(let di of d)Xe.includes(di.image)&&(di.needsUpdate=!0)},ut.requestPaint();return}let ee;try{ee=ut.getElementImageDefaultSize(nt)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;ut.requestPaint();return}let Pt=Math.ceil(ee.width),Ct=Math.ceil(ee.height);if(Pt===0||Ct===0)return;(Mt||T.__width!==Pt||T.__height!==Ct)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pt,Ct,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=Pt,T.__height=Ct),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,nt,{width:Pt,height:Ct}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ft&&Mt){let ut=jt(ct[0]);e.texStorage2D(n.TEXTURE_2D,Vt,P,ut.width,ut.height)}for(let ut=0,ee=ct.length;ut<ee;ut++)j=ct[ut],ft?wt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,mt,Rt,j):e.texImage2D(n.TEXTURE_2D,ut,P,mt,Rt,j);w.generateMipmaps=!1}else if(ft){if(Mt){let ut=jt(nt);e.texStorage2D(n.TEXTURE_2D,Vt,P,ut.width,ut.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Rt,nt)}else e.texImage2D(n.TEXTURE_2D,0,P,mt,Rt,nt);S(w)&&w.mipmapsAutoUpdate===!0&&M(lt),At.__version=pt.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function pn(T,w,J){if(w.image.length!==6)return;let lt=qt(T,w),it=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+J);let pt=i.get(it);if(it.version!==pt.__version||lt===!0){e.activeTexture(n.TEXTURE0+J);let At=ce.getPrimaries(ce.workingColorSpace),et=w.colorSpace===ps?null:ce.getPrimaries(w.colorSpace),nt=w.colorSpace===ps||At===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let mt=w.isCompressedTexture||w.image[0].isCompressedTexture,Rt=w.image[0]&&w.image[0].isDataTexture,P=[];for(let Ct=0;Ct<6;Ct++)!mt&&!Rt?P[Ct]=y(w.image[Ct],!0,s.maxCubemapSize):P[Ct]=Rt?w.image[Ct].image:w.image[Ct],P[Ct]=Qt(w,P[Ct]);let j=P[0],ct=r.convert(w.format,w.colorSpace),ft=r.convert(w.type),Mt=v(w.internalFormat,ct,ft,w.normalized,w.colorSpace),wt=w.isVideoTexture!==!0,Vt=pt.__version===void 0||lt===!0,ut=it.dataReady,ee=b(w,j);It(n.TEXTURE_CUBE_MAP,w);let Pt;if(w.isDepthTexture){if(Mt=A(w.format===Wi,w.type),Vt)if(wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,j.width,j.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,j.width,j.height,0,ct,ft,null)}else if(mt){wt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,Mt,j.width,j.height);for(let Ct=0;Ct<6;Ct++){Pt=P[Ct].mipmaps;for(let ne=0;ne<Pt.length;ne++){let Xe=Pt[ne];w.format!==Vn?ct!==null?wt?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,0,0,Xe.width,Xe.height,ct,Xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,Mt,Xe.width,Xe.height,0,Xe.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,0,0,Xe.width,Xe.height,ct,ft,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,Mt,Xe.width,Xe.height,0,ct,ft,Xe.data)}}}else{if(Pt=w.mipmaps,wt&&Vt){Pt.length>0&&ee++;let Ct=jt(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,Mt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Rt){wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,P[Ct].width,P[Ct].height,ct,ft,P[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,P[Ct].width,P[Ct].height,0,ct,ft,P[Ct].data);for(let ne=0;ne<Pt.length;ne++){let di=Pt[ne].image[Ct].image;wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,0,0,di.width,di.height,ct,ft,di.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,Mt,di.width,di.height,0,ct,ft,di.data)}}else{wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ct,ft,P[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,ct,ft,P[Ct]);for(let ne=0;ne<Pt.length;ne++){let Xe=Pt[ne];wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,0,0,ct,ft,Xe.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,Mt,ct,ft,Xe.image[Ct])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),pt.__version=it.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function ve(T,w,J,lt,it,pt){let At=r.convert(J.format,J.colorSpace),et=r.convert(J.type),nt=v(J.internalFormat,At,et,J.normalized,J.colorSpace),mt=i.get(w),Rt=i.get(J);if(Rt.__renderTarget=w,!mt.__hasExternalTextures){let P=Math.max(1,w.width>>pt),j=Math.max(1,w.height>>pt);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,pt,nt,P,j,w.depth,0,At,et,null):e.texImage2D(it,pt,nt,P,j,0,At,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),gt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,it,Rt.__webglTexture,0,Ne(w)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,it,Rt.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dn(T,w,J){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let lt=w.depthTexture,it=lt&&lt.isDepthTexture?lt.type:null,pt=A(w.stencilBuffer,it),At=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne(w),pt,w.width,w.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne(w),pt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,T)}else{let lt=w.textures;for(let it=0;it<lt.length;it++){let pt=lt[it],At=r.convert(pt.format,pt.colorSpace),et=r.convert(pt.type),nt=v(pt.internalFormat,At,et,pt.normalized,pt.colorSpace);gt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne(w),nt,w.width,w.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne(w),nt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,nt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function un(T,w,J){let lt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(w.depthTexture);it.__renderTarget=w;let pt=lt?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||pt.width!==w.width||pt.height!==w.height)&&(pt.width=w.width,pt.height=w.height,w.depthTexture.needsUpdate=!0),lt?Z(w.depthTexture,0):V(w.depthTexture,0);let At=it.__webglTexture,et=Ne(w),nt=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,mt=w.depthTexture.format===Wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ki)gt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,nt,At,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,mt,nt,At,0);else if(w.depthTexture.format===Wi)gt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,nt,At,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,mt,nt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function On(T){let w=i.get(T),J=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let lt=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),lt){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,lt.removeEventListener("dispose",it)};lt.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=lt}if(T.depthTexture&&!w.__autoAllocateDepthBuffer)if(J)for(let lt=0;lt<6;lt++)un(w.__webglFramebuffer[lt],T,lt);else T.texture.mipmaps.length>0?un(w.__webglFramebuffer[0],T,0):un(w.__webglFramebuffer,T,0);else if(J){w.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[lt]),w.__webglDepthbuffer[lt]===void 0)w.__webglDepthbuffer[lt]=n.createRenderbuffer(),Dn(w.__webglDepthbuffer[lt],T,!1);else{let it=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,pt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Dn(w.__webglDepthbuffer,T,!1);else{let it=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function jn(T,w,J){let lt=i.get(T);w!==void 0&&ve(lt.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&On(T)}function Zn(T){let w=T.texture,J=i.get(T),lt=i.get(w);T.addEventListener("dispose",I),D(T);let it=T.textures,pt=T.isWebGLCubeRenderTarget===!0,At=it.length>1;if(At||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=w.version,a.memory.textures++),pt){J.__webglFramebuffer=[];for(let et=0;et<6;et++)if(w.mipmaps.length>0){J.__webglFramebuffer[et]=[];for(let nt=0;nt<w.mipmaps.length;nt++)J.__webglFramebuffer[et][nt]=n.createFramebuffer()}else J.__webglFramebuffer[et]=n.createFramebuffer()}else{if(w.mipmaps.length>0){J.__webglFramebuffer=[];for(let et=0;et<w.mipmaps.length;et++)J.__webglFramebuffer[et]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(At)for(let et=0,nt=it.length;et<nt;et++){let mt=i.get(it[et]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&gt(T)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let et=0;et<it.length;et++){let nt=it[et];J.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[et]);let mt=r.convert(nt.format,nt.colorSpace),Rt=r.convert(nt.type),P=v(nt.internalFormat,mt,Rt,nt.normalized,nt.colorSpace,T.isXRRenderTarget===!0),j=Ne(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,P,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,J.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Dn(J.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),It(n.TEXTURE_CUBE_MAP,w);for(let et=0;et<6;et++)if(w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)ve(J.__webglFramebuffer[et][nt],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else ve(J.__webglFramebuffer[et],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);S(w)?M(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(At){for(let et=0,nt=it.length;et<nt;et++){let mt=it[et],Rt=i.get(mt),P=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,Rt.__webglTexture),It(P,mt),ve(J.__webglFramebuffer,T,mt,n.COLOR_ATTACHMENT0+et,P,0),S(mt)&&M(P)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(et=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,lt.__webglTexture),It(et,w),w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)ve(J.__webglFramebuffer[nt],T,w,n.COLOR_ATTACHMENT0,et,nt);else ve(J.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,et,0);S(w)?M(et):w.mipmaps.length>0&&n.texParameteri(et,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&On(T)}function Q(T){let w=T.textures;for(let J=0,lt=w.length;J<lt;J++){let it=w[J];if(S(it)&&it.mipmapsAutoUpdate===!0){let pt=_(T),At=i.get(it).__webglTexture;e.bindTexture(pt,At),M(pt),e.unbindTexture()}}}let $n=[];function Le(T){if(T.samples>0){if(gt(T)===!1){let w=T.textures,J=T.width,lt=T.height,it=n.COLOR_BUFFER_BIT,pt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(T),et=w.length>1;if(et)for(let mt=0;mt<w.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let mt=0;mt<w.length;mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[mt]);let Rt=i.get(w[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Rt,0)}n.blitFramebuffer(0,0,J,lt,0,0,J,lt,it,n.NEAREST),l===!0&&($n.length=0,$n.push(n.COLOR_ATTACHMENT0+mt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&$n.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$n))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let mt=0;mt<w.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,At.__webglColorRenderbuffer[mt]);let Rt=i.get(w[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,Rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ne(T){return Math.min(s.maxSamples,T.samples)}function gt(T){let w=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $e(T){let w=a.render.frame;u.get(T)!==w&&(u.set(T,w),T.update())}function Qt(T,w){let J=T.colorSpace,lt=T.format,it=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||J!==eo&&J!==ps&&(ce.getTransfer(J)===Ae?(lt!==Vn||it!==Nn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",J)),w}function jt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=K,this.getTextureUnits=tt,this.setTextureUnits=ot,this.setTexture2D=V,this.setTexture2DArray=Y,this.setTexture3D=at,this.setTextureCube=Z,this.rebindTextures=jn,this.setupRenderTarget=Zn,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=On,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=gt,this.dispose=R}function bb(n,t){function e(i,s=ps){let r,a=ce.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===Oc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Td)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yo)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ed)return n.BYTE;if(i===Bd)return n.SHORT;if(i===va)return n.UNSIGNED_SHORT;if(i===Uc)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===Tn)return n.HALF_FLOAT;if(i===Id)return n.ALPHA;if(i===bo)return n.RGB;if(i===Vn)return n.RGBA;if(i===ki)return n.DEPTH_COMPONENT;if(i===Wi)return n.DEPTH_STENCIL;if(i===zc)return n.RED;if(i===Gc)return n.RED_INTEGER;if(i===Ps)return n.RG;if(i===kc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===wo||i===Co||i===_o||i===So)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vc||i===Jc||i===Wc||i===Kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xc||i===qc||i===Yc||i===jc||i===Zc||i===Eo||i===$c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xc||i===qc)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jc)return r.COMPRESSED_R11_EAC;if(i===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Eo)return r.COMPRESSED_RG11_EAC;if(i===$c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===au||i===ou||i===lu||i===cu||i===uu||i===hu||i===du||i===fu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tu)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eu)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nu)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===iu)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===su)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ru)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===au)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ou)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lu)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cu)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uu)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hu)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===du)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fu)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pu||i===mu||i===gu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===pu)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Au||i===xu||i===Bo||i===vu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Au)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cb=`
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

}`,Yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xe({vertexShader:wb,fragmentShader:Cb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jd=class extends Qi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Yd,f={},y=e.getContextAttributes(),S=null,M=null,_=[],v=[],A=new Xt,b=null,D=null,B=new dn;B.viewport=new Me;let F=new dn;F.viewport=new Me;let I=[B,F],E=new Fc,L=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let V=_[G];return V===void 0&&(V=new pa,_[G]=V),V.getTargetRaySpace()},this.getControllerGrip=function(G){let V=_[G];return V===void 0&&(V=new pa,_[G]=V),V.getGripSpace()},this.getHand=function(G){let V=_[G];return V===void 0&&(V=new pa,_[G]=V),V.getHandSpace()};function O(G){let V=v.indexOf(G.inputSource);if(V===-1)return;let Y=_[V];Y!==void 0&&(Y.update(G.inputSource,G.frame,c||a),Y.dispatchEvent({type:G.type,data:G.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let G=0;G<_.length;G++){let V=v[G];V!==null&&(v[G]=null,_[G].disconnect(V))}L=null,R=null,m.reset();for(let G in f)delete f[G];if(t.setRenderTarget(S),p=null,h=null,d=null,s=null,M=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),D!==null){let G=D.camera;G.fov=D.fov,G.zoom=D.zoom,G.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,at=null,Z=null;y.depth&&(Z=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=y.stencil?Wi:ki,at=y.stencil?Er:bi);let rt={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(rt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Ye(h.textureWidth,h.textureHeight,{format:Vn,type:Nn,depthTexture:new us(h.textureWidth,h.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Y={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ye(p.framebufferWidth,p.framebufferHeight,{format:Vn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(G){for(let V=0;V<G.removed.length;V++){let Y=G.removed[V],at=v.indexOf(Y);at>=0&&(v[at]=null,_[at].disconnect(Y))}for(let V=0;V<G.added.length;V++){let Y=G.added[V],at=v.indexOf(Y);if(at===-1){for(let rt=0;rt<_.length;rt++)if(rt>=v.length){v.push(Y),at=rt;break}else if(v[rt]===null){v[rt]=Y,at=rt;break}if(at===-1)break}let Z=_[at];Z&&Z.connect(Y)}}function N(G,V){V===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(V.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let V=G.near,Y=G.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),E.near=F.near=B.near=V,E.far=F.far=B.far=Y,(L!==E.near||R!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,R=E.far),E.layers.mask=G.layers.mask|6,B.layers.mask=E.layers.mask&-5,F.layers.mask=E.layers.mask&-3;let at=G.parent,Z=E.cameras;N(E,at);for(let rt=0;rt<Z.length;rt++)N(Z[rt],at);E.projectionMatrix.copy(B.projectionMatrix),E.projectionMatrixInverse.copy(B.projectionMatrixInverse),D===null&&G.isPerspectiveCamera&&(D={camera:G,fov:G.fov,zoom:G.zoom}),K(G,E,at)};function K(G,V,Y){Y===null?G.matrix.copy(V.matrixWorld):(G.matrix.copy(Y.matrixWorld),G.matrix.invert(),G.matrix.multiply(V.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(V.projectionMatrix),G.projectionMatrixInverse.copy(V.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=hc*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(G){l=G,h!==null&&(h.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(G){return f[G]};let tt=null;function ot(G,V){if(u=V.getViewerPose(c||a),g=V,u!==null){let Y=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let at=!1;Y.length!==E.cameras.length&&(E.cameras.length=0,at=!0);for(let st=0;st<Y.length;st++){let It=Y[st],qt=null;if(p!==null)qt=p.getViewport(It);else{let Ge=d.getViewSubImage(h,It);qt=Ge.viewport,st===0&&(t.setRenderTargetTextures(M,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(M))}let Gt=I[st];Gt===void 0&&(Gt=new dn,Gt.layers.enable(st),Gt.viewport=new Me,I[st]=Gt),Gt.matrix.fromArray(It.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(It.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(qt.x,qt.y,qt.width,qt.height),st===0&&(E.matrix.copy(Gt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),at===!0&&E.cameras.push(Gt)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let st=d.getDepthInformation(Y[0]);st&&st.isValid&&st.texture&&m.init(st,s.renderState)}if(Z&&Z.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let st=0;st<Y.length;st++){let It=Y[st].camera;if(It){let qt=f[It];qt||(qt=new go,f[It]=qt);let Gt=d.getCameraImage(It);qt.sourceTexture=Gt}}}}for(let Y=0;Y<_.length;Y++){let at=v[Y],Z=_[Y];at!==null&&Z!==void 0&&Z.update(at,V,c||a)}tt&&tt(G,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),g=null}let Et=new H0;Et.setAnimationLoop(ot),this.setAnimationLoop=function(G){tt=G},this.dispose=function(){}}},_b=new $t,q0=new Kt;q0.set(-1,0,0,0,1,0,0,0,1);function Sb(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Ud(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,S,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===cn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===cn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(q0),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Eb(n,t,e,i){let s={},r={};function a(y,S){let M=S.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,S){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let _=S.program;i.updateUBOMapping(y,_);let v=t.render.frame;r[y.id]!==v&&(c(y),r[y.id]=v)}function l(y){let S=n.createBuffer(),M=y.__size,_=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,_),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],M=y.uniforms,_=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let v=0,A=M.length;v<A;v++){let b=M[v];if(Array.isArray(b))for(let D=0,B=b.length;D<B;D++)u(b[D],v,D,_);else u(b,v,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,S,M,_){if(h(y,S,M,_)===!0){let v=y.__offset,A=y.value;if(Array.isArray(A)){let b=0;for(let D=0;D<A.length;D++){let B=A[D],F=x(B,!0);d(B,y.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(A,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,y.__data)}}function d(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function h(y,S,M,_){let v=y.value,A=S+"_"+M;if(Array.isArray(v)){_[A]===void 0&&(_[A]=[]);let b=_[A],D=!1;for(let B=0;B<v.length;B++)p(v[B],b,B)===!0&&(D=!0);return D}return p(v,_,A)}function p(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let _=S[M];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(_.equals(y)===!1)return _.copy(y),!0}}return!1}function g(y){let S=y.uniforms,M=0,_=16;for(let A=0,b=S.length;A<b;A++){let D=Array.isArray(S[A])?S[A]:[S[A]];for(let B=0,F=D.length;B<F;B++){let I=D[B],E=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(S[A])||Array.isArray(I.value),R=M;for(let U=0,H=E.length;U<H;U++){let N=E[U],K=x(N,L),tt=M%_,ot=tt%K.boundary,Et=tt+ot;M+=ot,Et!==0&&_-Et<K.storage&&(M+=_-Et),U===0&&(R=M),M+=K.storage}let O=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new O((M-R)/Float32Array.BYTES_PER_ELEMENT),I.__offset=R}}let v=M%_;return v>0&&(M+=_-v),y.__size=M,y.__cache={},this}function x(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let S=y.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var Bb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function Tb(){return Ki===null&&(Ki=new uo(Bb,16,16,Ps,Tn),Ki.name="DFG_LUT",Ki.minFilter=Qe,Ki.magFilter=Qe,Ki.wrapS=zi,Ki.wrapT=zi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Eu=class{constructor(t={}){let{canvas:e=l0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Nn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=p,m=new Set([Qc,kc,Gc]),f=new Set([Nn,bi,va,Er,Oc,Hc]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,v=null,A=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,F=!1,I=null,E=null,L=null,R=null;this._outputColorSpace=hn;let O=0,U=0,H=null,N=-1,K=null,tt=new Me,ot=new Me,Et=null,G=new Bt(0),V=0,Y=e.width,at=e.height,Z=1,rt=null,bt=null,st=new Me(0,0,Y,at),It=new Me(0,0,Y,at),qt=!1,Gt=new Ts,Ge=new mc,Ee=!1,pn=!1,ve=new $t,Dn=new k,un=new Me,On={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jn=!1;function Zn(){return H===null?Z:1}let Q=i;function $n(C,z){return e.getContext(C,z)}let Le,Ne,gt,$e,Qt,jt,T,w,J,lt,it,pt,At,et,nt,mt,Rt,P,j,ct,ft,Mt,wt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),Q===null){let z="webgl2";if(Q=$n(z,C),Q===null)throw $n(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(C){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Jt("WebGLRenderer: "+C.message),C}function Vt(){Le=new zM(Q),Le.init(),ft=new bb(Q,Le),Ne=new TM(Q,Le,t,ft),gt=new Mb(Q,Le),Ne.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),E=Q.createFramebuffer(),L=Q.createFramebuffer(),R=Q.createFramebuffer(),$e=new QM(Q),Qt=new ab,jt=new yb(Q,Le,gt,Qt,Ne,ft,$e),T=new HM(B),w=new kx(Q),Mt=new EM(Q,w),J=new GM(Q,w,$e,Mt),lt=new JM(Q,J,w,Mt,$e),P=new VM(Q,Ne,jt),nt=new IM(Qt),it=new rb(B,T,Le,Ne,Mt,nt),pt=new Sb(B,Qt),At=new lb,et=new pb(Le),Rt=new SM(B,T,gt,lt,g,l),mt=new vb(B,lt,Ne),wt=new Eb(Q,$e,Ne,gt),j=new BM(Q,Le,$e),ct=new kM(Q,Le,$e),$e.programs=it.programs,B.capabilities=Ne,B.extensions=Le,B.properties=Qt,B.renderLists=At,B.shadowMap=mt,B.state=gt,B.info=$e}x!==Nn&&(D=new KM(x,e.width,e.height,o,s,r));let ut=new jd(B,Q);this.xr=ut,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let C=Le.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Le.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C===void 0||C===Z||(Z=C,this.setSize(Y,at,!1))},this.getSize=function(C){return C.set(Y,at)},this.setSize=function(C,z,q=!0){if(ut.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=C,at=z,e.width=Math.floor(C*Z),e.height=Math.floor(z*Z),q===!0&&(e.style.width=C+"px",e.style.height=z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(Y*Z,at*Z).floor()},this.setDrawingBufferSize=function(C,z,q){Y=C,at=z,Z=q,e.width=Math.floor(C*q),e.height=Math.floor(z*q),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(x===Nn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(tt)},this.getViewport=function(C){return C.copy(st)},this.setViewport=function(C,z,q,W){C.isVector4?st.set(C.x,C.y,C.z,C.w):st.set(C,z,q,W),gt.viewport(tt.copy(st).multiplyScalar(Zn()).round())},this.getScissor=function(C){return C.copy(It)},this.setScissor=function(C,z,q,W){C.isVector4?It.set(C.x,C.y,C.z,C.w):It.set(C,z,q,W),gt.scissor(ot.copy(It).multiplyScalar(Zn()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(C){gt.setScissorTest(qt=C)},this.setOpaqueSort=function(C){rt=C},this.setTransparentSort=function(C){bt=C},this.getClearColor=function(C){return C.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,q=!0){let W=0;if(C){let X=!1;if(H!==null){let xt=H.texture.format;X=m.has(xt)}if(X){let xt=H.texture.type,Dt=f.has(xt),vt=Rt.getClearColor(),St=Rt.getClearAlpha(),Ot=vt.r,Wt=vt.g,le=vt.b;Dt?(y[0]=Ot,y[1]=Wt,y[2]=le,y[3]=St,Q.clearBufferuiv(Q.COLOR,0,y)):(S[0]=Ot,S[1]=Wt,S[2]=le,S[3]=St,Q.clearBufferiv(Q.COLOR,0,S))}else W|=Q.COLOR_BUFFER_BIT}z&&(W|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&Q.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),D!==null&&D.dispose(),Rt.dispose(),At.dispose(),et.dispose(),jt.dispose(),Qt.dispose(),T.dispose(),lt.dispose(),J.dispose(),Mt.dispose(),wt.dispose(),it.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Op),ut.removeEventListener("sessionend",Hp),fr.stop()};function ee(C){C.preventDefault(),so("WebGLRenderer: Context Lost."),F=!0}function Pt(){so("WebGLRenderer: Context Restored."),F=!1;let C=$e.autoReset,z=mt.enabled,q=mt.autoUpdate,W=mt.needsUpdate,X=mt.type;Vt(),$e.autoReset=C,mt.enabled=z,mt.autoUpdate=q,mt.needsUpdate=W,mt.type=X}function Ct(C){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ne(C){let z=C.target;z.removeEventListener("dispose",ne),Xe(z)}function Xe(C){di(C),Qt.remove(C)}function di(C){let z=Qt.get(C).programs;z!==void 0&&(z.forEach(function(q){it.releaseProgram(q)}),(C.isShaderMaterial||C.isNodeMaterial)&&it.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,q,W,X,xt){z===null&&(z=On);let Dt=X.isMesh&&X.matrixWorld.determinantAffine()<0,vt=jA(C,z,q,W,X);gt.setMaterial(W,Dt);let St=q.index,Ot=1;if(W.wireframe===!0){if(St=J.getWireframeAttribute(q),St===void 0)return;Ot=2}let Wt=q.drawRange,le=q.attributes.position,Ft=Wt.start*Ot,oe=(Wt.start+Wt.count)*Ot;xt!==null&&(Ft=Math.max(Ft,xt.start*Ot),oe=Math.min(oe,(xt.start+xt.count)*Ot)),St!==null?(Ft=Math.max(Ft,0),oe=Math.min(oe,St.count)):le!=null&&(Ft=Math.max(Ft,0),oe=Math.min(oe,le.count));let He=oe-Ft;if(He<0||He===1/0)return;Mt.setup(X,W,vt,q,St);let Be,we=j;if(St!==null&&(Be=w.get(St),we=ct,we.setIndex(Be)),X.isMesh)W.wireframe===!0?(gt.setLineWidth(W.wireframeLinewidth*Zn()),we.setMode(Q.LINES)):we.setMode(Q.TRIANGLES);else if(X.isLine){let mn=W.linewidth;mn===void 0&&(mn=1),gt.setLineWidth(mn*Zn()),X.isLineSegments?we.setMode(Q.LINES):X.isLineLoop?we.setMode(Q.LINE_LOOP):we.setMode(Q.LINE_STRIP)}else X.isPoints?we.setMode(Q.POINTS):X.isSprite&&we.setMode(Q.TRIANGLES);if(X.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))we.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let mn=X._multiDrawStarts,Lt=X._multiDrawCounts,Cn=X._multiDrawCount,pe=St?w.get(St).bytesPerElement:1,pr=Qt.get(W).currentProgram.getUniforms();for(let gn=0;gn<Cn;gn++)pr.setValue(Q,"_gl_DrawID",gn),we.render(mn[gn]/pe,Lt[gn])}else if(X.isInstancedMesh)we.renderInstances(Ft,He,X.count);else if(q.isInstancedBufferGeometry){let mn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Lt=Math.min(q.instanceCount,mn);we.renderInstances(Ft,He,Lt)}else we.render(Ft,He)};function Up(C,z,q,W){I!==null&&C.isNodeMaterial&&I.setObject(W,C),Ee===!0&&nt.setState(C,q,!1),C.transparent===!0&&C.side===Ue&&C.forceSinglePass===!1?(C.side=cn,C.needsUpdate=!0,Wa(C,z,W),C.side=Ji,C.needsUpdate=!0,Wa(C,z,W),C.side=Ue):Wa(C,z,W)}this.compile=function(C,z,q=null){q===null&&(q=C),I!==null&&I.renderStart(C,z,q),v=et.get(q),v.init(z),b.push(v),q.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),C!==q&&C.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights(),I!==null&&I.updateLights(v.state.lightsArray),pn=this.localClippingEnabled,Ee=nt.init(this.clippingPlanes,pn),Ee===!0&&nt.setGlobalState(this.clippingPlanes,z),I!==null&&mt.render(v.state.shadowsArray,q,z);let W=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let Dt=0;Dt<xt.length;Dt++){let vt=xt[Dt];Up(vt,q,z,X),W.add(vt)}else Up(xt,q,z,X),W.add(xt)}),v=b.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(C,z,q=null){let W=this.compile(C,z,q);return new Promise(X=>{function xt(){if(W.forEach(function(Dt){let St=Qt.get(Dt).currentProgram;(St===void 0||St.isReady())&&W.delete(Dt)}),W.size===0){X(C);return}setTimeout(xt,10)}Le.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Rh=null;function qA(C){Rh&&Rh(C)}function Op(){fr.stop()}function Hp(){fr.start()}let fr=new H0;fr.setAnimationLoop(qA),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(C){Rh=C,ut.setAnimationLoop(C),C===null?fr.stop():fr.start()},ut.addEventListener("sessionstart",Op),ut.addEventListener("sessionend",Hp),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;I!==null&&I.renderStart(C,z);let q=ut.enabled===!0&&ut.isPresenting===!0,W=D!==null&&(H===null||q)&&D.begin(B,H);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(z),z=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(B,C,z,H),v=et.get(C,b.length),v.init(z),v.state.textureUnits=jt.getTextureUnits(),b.push(v),ve.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ge.setFromArrayCamera(z):Gt.setFromProjectionMatrix(ve,ei,z.reversedDepth),pn=this.localClippingEnabled,Ee=nt.init(this.clippingPlanes,pn),_=At.get(C,A.length),_.init(),A.push(_),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Dt=B.xr.getDepthSensingMesh();Dt!==null&&Dh(Dt,z,-1/0,B.sortObjects)}Dh(C,z,0,B.sortObjects),_.finish(),I!==null&&I.updateLights(v.state.lightsArray),B.sortObjects===!0&&_.sort(rt,bt),jn=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,jn&&Rt.addToRenderList(_,C),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&nt.beginShadows();let X=v.state.shadowsArray;if(mt.render(X,C,z),Ee===!0&&nt.endShadows(),(W&&D.hasRenderPass())===!1){let Dt=_.opaque,vt=_.transmissive;if(v.setupLights(),z.isArrayCamera){let St=z.cameras;if(vt.length>0)for(let Ot=0,Wt=St.length;Ot<Wt;Ot++){let le=St[Ot];Gp(Dt,vt,C,le)}jn&&Rt.render(C);for(let Ot=0,Wt=St.length;Ot<Wt;Ot++){let le=St[Ot];zp(_,C,le,le.viewport)}}else vt.length>0&&Gp(Dt,vt,C,z),jn&&Rt.render(C),zp(_,C,z)}H!==null&&U===0&&(jt.updateMultisampleRenderTarget(H),jt.updateRenderTargetMipmap(H)),W&&D.end(B),C.isScene===!0&&C.onAfterRender(B,C,z),Mt.resetDefaultState(),N=-1,K=null,b.pop(),b.length>0?(v=b[b.length-1],jt.setTextureUnits(v.state.textureUnits),Ee===!0&&nt.setGlobalState(B.clippingPlanes,v.state.camera)):v=null,A.pop(),A.length>0?_=A[A.length-1]:_=null,I!==null&&I.renderEnd()};function Dh(C,z,q,W){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){let Dt=z.isArrayCamera?Ge:Gt;if(!C.frustumCulled||C.intersectsFrustum(Dt)){W&&un.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ve);let vt=lt.update(C),St=C.material;St.visible&&_.push(C,vt,St,q,un.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){let Dt=z.isArrayCamera?Ge:Gt;if(!C.frustumCulled||C.intersectsFrustum(Dt)){let vt=lt.update(C),St=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),un.copy(C.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),un.copy(vt.boundingSphere.center)),un.applyMatrix4(C.matrixWorld).applyMatrix4(ve)),Array.isArray(St)){let Ot=vt.groups;for(let Wt=0,le=Ot.length;Wt<le;Wt++){let Ft=Ot[Wt],oe=St[Ft.materialIndex];oe&&oe.visible&&_.push(C,vt,oe,q,un.z,Ft,z)}}else St.visible&&_.push(C,vt,St,q,un.z,null,z)}}}let xt=C.children;for(let Dt=0,vt=xt.length;Dt<vt;Dt++)Dh(xt[Dt],z,q,W)}function zp(C,z,q,W){let{opaque:X,transmissive:xt,transparent:Dt}=C;v.setupLightsView(q),Ee===!0&&nt.setGlobalState(B.clippingPlanes,q),W&&gt.viewport(tt.copy(W)),X.length>0&&bl(X,z,q),xt.length>0&&bl(xt,z,q),Dt.length>0&&bl(Dt,z,q),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Gp(C,z,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[W.id]===void 0){let Ft=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[W.id]=new Ye(1,1,{generateMipmaps:!0,type:Ft?Tn:Nn,minFilter:fs,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let xt=v.state.transmissionRenderTarget[W.id],Dt=W.viewport||tt;xt.setSize(Dt.z*B.transmissionResolutionScale,Dt.w*B.transmissionResolutionScale);let vt=B.getRenderTarget(),St=B.getActiveCubeFace(),Ot=B.getActiveMipmapLevel();B.setRenderTarget(xt),B.getClearColor(G),V=B.getClearAlpha(),V<1&&B.setClearColor(16777215,.5),B.clear(),jn&&Rt.render(q);let Wt=B.toneMapping;B.toneMapping=si;let le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),v.setupLightsView(W),Ee===!0&&nt.setGlobalState(B.clippingPlanes,W),bl(C,q,W),jt.updateMultisampleRenderTarget(xt),jt.updateRenderTargetMipmap(xt),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let oe=0,He=z.length;oe<He;oe++){let Be=z[oe],{object:we,geometry:mn,material:Lt,group:Cn}=Be;if(Lt.side===Ue&&we.layers.test(W.layers)){let pe=Lt.side;Lt.side=cn,Lt.needsUpdate=!0,kp(we,q,W,mn,Lt,Cn),Lt.side=pe,Lt.needsUpdate=!0,Ft=!0}}Ft===!0&&(jt.updateMultisampleRenderTarget(xt),jt.updateRenderTargetMipmap(xt))}B.setRenderTarget(vt,St,Ot),B.setClearColor(G,V),le!==void 0&&(W.viewport=le),B.toneMapping=Wt}function bl(C,z,q){let W=z.isScene===!0?z.overrideMaterial:null;for(let X=0,xt=C.length;X<xt;X++){let Dt=C[X],{object:vt,geometry:St,group:Ot}=Dt,Wt=Dt.material;Wt.allowOverride===!0&&W!==null&&(Wt=W),vt.layers.test(q.layers)&&kp(vt,z,q,St,Wt,Ot)}}function kp(C,z,q,W,X,xt){I!==null&&X.isNodeMaterial&&I.setObject(C,X),C.onBeforeRender(B,z,q,W,X,xt),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(B,z,q,W,C,xt),X.transparent===!0&&X.side===Ue&&X.forceSinglePass===!1?(X.side=cn,X.needsUpdate=!0,B.renderBufferDirect(q,z,W,X,C,xt),X.side=Ji,X.needsUpdate=!0,B.renderBufferDirect(q,z,W,X,C,xt),X.side=Ue):B.renderBufferDirect(q,z,W,X,C,xt),C.onAfterRender(B,z,q,W,X,xt)}function Qp(C){let z=0;for(let q of C)q.texture!==null&&z++;return z}function Wa(C,z,q){z.isScene!==!0&&(z=On);let W=Qt.get(C),X=v.state.lights,xt=v.state.shadowsArray,Dt=X.state.version,vt=it.getParameters(C,X.state,xt,z,q,v.state.lightProbeGridArray),St=it.getProgramCacheKey(vt),Ot=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let Wt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=T.get(C.envMap||W.environment,Wt),W.envMapRotation=W.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ot===void 0&&(C.addEventListener("dispose",ne),Ot=new Map,W.programs=Ot,W.programVariants=new Map);let le=Ot.get(St);if(le!==void 0){if(W.currentProgram===le&&W.lightsStateVersion===Dt)return Jp(C,vt),le}else vt.uniforms=it.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,q,vt),C.onBeforeCompile(vt,B),le=it.acquireProgram(vt,St),Ot.set(St,le),W.uniforms=vt.uniforms;let Ft=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ft.clippingPlanes=nt.uniform),Jp(C,vt),W.needsLights=$A(C),W.lightsStateVersion=Dt,W.needsLights&&(Ft.ambientLightColor.value=X.state.ambient,Ft.sunLights.value=X.state.sun,Ft.sunLightShadows.value=X.state.sunShadow,Ft.directionalLights.value=X.state.directional,Ft.directionalLightShadows.value=X.state.directionalShadow,Ft.spotLights.value=X.state.spot,Ft.spotLightShadows.value=X.state.spotShadow,Ft.rectAreaLights.value=X.state.rectArea,Ft.ltc_1.value=X.state.rectAreaLTC1,Ft.ltc_2.value=X.state.rectAreaLTC2,Ft.pointLights.value=X.state.point,Ft.pointLightShadows.value=X.state.pointShadow,Ft.hemisphereLights.value=X.state.hemi,Ft.sunShadowMatrix.value=X.state.sunShadowMatrix,Ft.sunShadowCascade.value=X.state.sunShadowCascade,Ft.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ft.spotLightMatrix.value=X.state.spotLightMatrix,Ft.spotLightMap.value=X.state.spotLightMap,Ft.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Qp(v.state.lightProbeGridArray),W.currentProgram=le,W.uniformsList=null,le}function YA(C,z,q,W,X){let xt=Qt.get(C),Dt=xt.currentProgram.id+","+W+","+X,vt=xt.programVariants.get(Dt);return vt===void 0?(vt=Wa(C,z,q),xt.programVariants.set(Dt,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=W,xt.toneMapping=X),vt}function Vp(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=ya.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Jp(C,z){let q=Qt.get(C);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function jA(C,z,q,W,X){z.isScene!==!0&&(z=On),jt.resetTextureUnits();let xt=z.fog,Dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,vt=H===null?B.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ce.workingColorSpace,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ot=T.get(W.envMap||Dt,St),Wt=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,le=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ft=!!q.morphAttributes.position,oe=!!q.morphAttributes.normal,He=!!q.morphAttributes.color,Be=si;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Be=B.toneMapping);let we=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,mn=we!==void 0?we.length:0,Lt=Qt.get(W),Cn=v.state.lights;if(Ee===!0&&(pn===!0||C!==K)){let Ie=C===K&&W.id===N;nt.setState(W,C,Ie)}let pe=!1,pr=!1;W.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Cn.state.version||X.isBatchedMesh&&Lt.batching===!1||!X.isBatchedMesh&&Lt.batching===!0||X.isBatchedMesh&&Lt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Lt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Lt.instancing===!1||!X.isInstancedMesh&&Lt.instancing===!0||X.isSkinnedMesh&&Lt.skinning===!1||!X.isSkinnedMesh&&Lt.skinning===!0||X.isInstancedMesh&&Lt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Lt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Lt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Lt.instancingMorph===!1&&X.morphTexture!==null||Lt.envMap!==Ot||W.fog===!0&&Lt.fog!==xt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==nt.numPlanes||Lt.numIntersection!==nt.numIntersection)||Lt.vertexAlphas!==Wt||Lt.vertexTangents!==le||Lt.morphTargets!==Ft||Lt.morphNormals!==oe||Lt.morphColors!==He||Lt.morphTargetsCount!==mn||Lt.numLightProbeGrids!==Qp(v.state.lightProbeGridArray)?pe=!0:(Lt.outputColorSpace!==vt||Lt.toneMapping!==Be)&&(pr=!0):(pe=!0,Lt.__version=W.version);let gn=Lt.currentProgram;(pe===!0||pr===!0)&&(gn=pr===!0?YA(W,z,X,vt,Be):Wa(W,z,X),I&&W.isNodeMaterial&&I.onUpdateProgram(W,gn,Lt));let wl=!1,bs=!1,mr=!1,he=gn.getUniforms(),on=Lt.uniforms;if(gt.useProgram(gn.program)&&(wl=!0,bs=!0,mr=!0),W.id!==N&&(N=W.id,bs=!0),wl||K!==C){gt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),he.setValue(Q,"projectionMatrix",C.projectionMatrix),he.setValue(Q,"viewMatrix",C.matrixWorldInverse);let tn=he.map.cameraPosition;tn!==void 0&&tn.setValue(Q,Dn.setFromMatrixPosition(C.matrixWorld)),Ne.logarithmicDepthBuffer&&he.setValue(Q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(Q,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,bs=!0,mr=!0)}if(Lt.needsLights&&(Cn.state.sunShadowMap.length>0&&he.setValue(Q,"sunShadowMap",Cn.state.sunShadowMap,jt),Cn.state.directionalShadowMap.length>0&&he.setValue(Q,"directionalShadowMap",Cn.state.directionalShadowMap,jt),Cn.state.spotShadowMap.length>0&&he.setValue(Q,"spotShadowMap",Cn.state.spotShadowMap,jt),Cn.state.pointShadowMap.length>0&&he.setValue(Q,"pointShadowMap",Cn.state.pointShadowMap,jt)),X.isSkinnedMesh){he.setOptional(Q,X,"bindMatrix"),he.setOptional(Q,X,"bindMatrixInverse");let Ie=X.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),he.setValue(Q,"boneTexture",Ie.boneTexture,jt))}X.isBatchedMesh&&(he.setOptional(Q,X,"batchingTexture"),he.setValue(Q,"batchingTexture",X._matricesTexture,jt),he.setOptional(Q,X,"batchingIdTexture"),he.setValue(Q,"batchingIdTexture",X._indirectTexture,jt),he.setOptional(Q,X,"batchingColorTexture"),X._colorsTexture!==null&&he.setValue(Q,"batchingColorTexture",X._colorsTexture,jt));let fi=q.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&P.update(X,q,gn),(bs||Lt.receiveShadow!==X.receiveShadow)&&(Lt.receiveShadow=X.receiveShadow,he.setValue(Q,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(on.envMapIntensity.value=z.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Tb()),bs){if(he.setValue(Q,"toneMappingExposure",B.toneMappingExposure),Lt.needsLights&&ZA(on,mr),xt&&W.fog===!0&&pt.refreshFogUniforms(on,xt),pt.refreshMaterialUniforms(on,W,Z,at,v.state.transmissionRenderTarget[C.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ie=M,tn=0;for(let Ui of v.state.lightProbeGridArray)Ui.texture!==null&&(Ie.textures[tn]=Ui.texture,Ie.min[tn]=Ui.boundingBox.min,Ie.max[tn]=Ui.boundingBox.max,Ie.resolution[tn]=Ui.resolution,Ie.intensity[tn]=Ui.intensity,tn++);for(let Ui in Ie)Ie[Ui].length=tn;on.probesSH.value=Ie.textures,on.probesMin.value=Ie.min,on.probesMax.value=Ie.max,on.probesResolution.value=Ie.resolution,on.probesIntensity.value=Ie.intensity}ya.upload(Q,Vp(Lt),on,jt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ya.upload(Q,Vp(Lt),on,jt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(Q,"center",X.center),he.setValue(Q,"modelViewMatrix",X.modelViewMatrix),he.setValue(Q,"normalMatrix",X.normalMatrix),he.setValue(Q,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ie=W.uniformsGroups;for(let tn=0,Ui=Ie.length;tn<Ui;tn++){let Kp=Ie[tn];wt.update(Kp,gn),wt.bind(Kp,gn)}}return gn}function ZA(C,z){C.ambientLightColor.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function $A(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(C,z,q){let W=Qt.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Qt.get(C.texture).__webglTexture=z,Qt.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let q=Qt.get(C);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,q=0){H=C,O=z,U=q;let W=null,X=!1,xt=!1;if(C){let vt=Qt.get(C);if(vt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(Q.FRAMEBUFFER,vt.__webglFramebuffer),tt.copy(C.viewport),ot.copy(C.scissor),Et=C.scissorTest,gt.viewport(tt),gt.scissor(ot),gt.setScissorTest(Et),N=-1;return}else if(vt.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(vt.__hasExternalTextures)jt.rebindTextures(C,Qt.get(C.texture).__webglTexture,Qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Wt=C.depthTexture;if(vt.__boundDepthTexture!==Wt){if(Wt!==null&&Qt.has(Wt)&&(C.width!==Wt.image.width||C.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}let St=C.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(xt=!0);let Ot=Qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ot[z])?W=Ot[z][q]:W=Ot[z],X=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?W=Qt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[q]:W=Ot,tt.copy(C.viewport),ot.copy(C.scissor),Et=C.scissorTest}else tt.copy(st).multiplyScalar(Z).round(),ot.copy(It).multiplyScalar(Z).round(),Et=qt;if(q!==0&&(W=E),gt.bindFramebuffer(Q.FRAMEBUFFER,W)&&gt.drawBuffers(C,W),gt.viewport(tt),gt.scissor(ot),gt.setScissorTest(Et),X){let vt=Qt.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,q)}else if(xt){let vt=z;for(let St=0;St<C.textures.length;St++){let Ot=Qt.get(C.textures[St]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+St,Ot.__webglTexture,q,vt)}}else if(C!==null&&q!==0){let vt=Qt.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,vt.__webglTexture,q)}N=-1};function Wp(C){let z=Qt.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=Ne.textureFormatReadable(C.format),z.__typeReadable=Ne.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,q,W,X,xt,Dt,vt=0){if(!(C&&C.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(St=St[Dt]),Array.isArray(St)&&(St=St[0]),St){let Ot=gt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,St);try{let Wt=C.textures[vt],le=Wt.format,Ft=Wt.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+vt);let oe=Wp(Wt);if(oe.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-W&&q>=0&&q<=C.height-X&&Q.readPixels(z,q,W,X,ft.convert(le),ft.convert(Ft),xt)}finally{gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(C,z,q,W,X,xt,Dt,vt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(St=St[Dt]),Array.isArray(St)&&(St=St[0]),St)if(z>=0&&z<=C.width-W&&q>=0&&q<=C.height-X){let Ot=gt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,St);let Wt=C.textures[vt],le=Wt.format,Ft=Wt.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+vt);let oe=Wp(Wt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,He),Q.bufferData(Q.PIXEL_PACK_BUFFER,xt.byteLength,Q.STREAM_READ),Q.readPixels(z,q,W,X,ft.convert(le),ft.convert(Ft),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Ot);let Be=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await u0(Q,Be,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,He),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,xt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(He),Q.deleteSync(Be),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,q=0){let W=Math.pow(2,-q),X=Math.floor(C.image.width*W),xt=Math.floor(C.image.height*W),Dt=z!==null?z.x:0,vt=z!==null?z.y:0;jt.setTexture2D(C,0),gt.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,q,0,0,Dt,vt,X,xt),gt.unbindTexture()},this.copyTextureToTexture=function(C,z,q=null,W=null,X=0,xt=0){let Dt,vt,St,Ot,Wt,le,Ft,oe,He,Be=C.isCompressedTexture?C.mipmaps[xt]:C.image;if(q!==null)Dt=q.max.x-q.min.x,vt=q.max.y-q.min.y,St=q.isBox3?q.max.z-q.min.z:1,Ot=q.min.x,Wt=q.min.y,le=q.isBox3?q.min.z:0;else{let he=Math.pow(2,-X);Dt=Math.floor(C.width*he),vt=Math.floor(C.height*he),C.isDataArrayTexture?St=Be.depth:C.isData3DTexture?St=Math.floor(Be.depth*he):St=1,Ot=0,Wt=0,le=0}W!==null?(Ft=W.x,oe=W.y,He=W.z):(Ft=0,oe=0,He=0);let we=ft.convert(z.format),mn=ft.convert(z.type),Lt;z.isData3DTexture?(jt.setTexture3D(z,0),Lt=Q.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(jt.setTexture2DArray(z,0),Lt=Q.TEXTURE_2D_ARRAY):(jt.setTexture2D(z,0),Lt=Q.TEXTURE_2D),gt.activeTexture(Q.TEXTURE0),gt.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,z.flipY),gt.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),gt.pixelStorei(Q.UNPACK_ALIGNMENT,z.unpackAlignment);let Cn=gt.getParameter(Q.UNPACK_ROW_LENGTH),pe=gt.getParameter(Q.UNPACK_IMAGE_HEIGHT),pr=gt.getParameter(Q.UNPACK_SKIP_PIXELS),gn=gt.getParameter(Q.UNPACK_SKIP_ROWS),wl=gt.getParameter(Q.UNPACK_SKIP_IMAGES);gt.pixelStorei(Q.UNPACK_ROW_LENGTH,Be.width),gt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Be.height),gt.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ot),gt.pixelStorei(Q.UNPACK_SKIP_ROWS,Wt),gt.pixelStorei(Q.UNPACK_SKIP_IMAGES,le);let bs=C.isDataArrayTexture||C.isData3DTexture,mr=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let he=Qt.get(C),on=Qt.get(z),fi=Qt.get(he.__renderTarget),Ie=Qt.get(on.__renderTarget);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,fi.__webglFramebuffer),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let tn=0;tn<St;tn++)bs&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Qt.get(C).__webglTexture,X,le+tn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Qt.get(z).__webglTexture,xt,He+tn)),Q.blitFramebuffer(Ot,Wt,Ot+Dt,Wt+vt,Ft,oe,Ft+Dt,oe+vt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||Qt.has(C)){let he=Qt.get(C),on=Qt.get(z);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,L),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,R);for(let fi=0;fi<St;fi++)bs?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,he.__webglTexture,X,le+fi):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,he.__webglTexture,X),mr?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,on.__webglTexture,xt,He+fi):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,on.__webglTexture,xt),X!==0?Q.blitFramebuffer(Ot,Wt,Ot+Dt,Wt+vt,Ft,oe,Ft+Dt,oe+vt,Q.COLOR_BUFFER_BIT,Q.NEAREST):mr?Q.copyTexSubImage3D(Lt,xt,Ft,oe,He+fi,Ot,Wt,Dt,vt):Q.copyTexSubImage2D(Lt,xt,Ft,oe,Ot,Wt,Dt,vt);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else mr?C.isDataTexture||C.isData3DTexture?Q.texSubImage3D(Lt,xt,Ft,oe,He,Dt,vt,St,we,mn,Be.data):z.isCompressedArrayTexture?Q.compressedTexSubImage3D(Lt,xt,Ft,oe,He,Be.width,Be.height,St,we,Be.data):Q.texSubImage3D(Lt,xt,Ft,oe,He,Dt,vt,St,we,mn,Be):C.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,xt,Ft,oe,Dt,vt,we,mn,Be.data):C.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,xt,Ft,oe,Be.width,Be.height,we,Be.data):Q.texSubImage2D(Q.TEXTURE_2D,xt,Ft,oe,Dt,vt,we,mn,Be);gt.pixelStorei(Q.UNPACK_ROW_LENGTH,Cn),gt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,pe),gt.pixelStorei(Q.UNPACK_SKIP_PIXELS,pr),gt.pixelStorei(Q.UNPACK_SKIP_ROWS,gn),gt.pixelStorei(Q.UNPACK_SKIP_IMAGES,wl),xt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&Q.generateMipmap(Lt),gt.unbindTexture()},this.initRenderTarget=function(C){Qt.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),gt.unbindTexture()},this.resetState=function(){O=0,U=0,H=null,gt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Zd=Math.PI/180,Ca=n=>n*n*n*(n*(6*n-15)+10),Rr=(n,t,e)=>n<t?t:n>e?e:n,rn=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],Ro=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Te=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],_a=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Ci=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},Iu=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function Dr(n,t,e=[0,t,0],i=0){let s=[],r=[],a=e,o=i,l=0,c=h=>[Math.sin(h),0,Math.cos(h)],u=h=>[-Math.cos(h),0,Math.sin(h)],d=(h,p)=>s.push({p:h,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,pz:l,...p});return n.forEach(([h,p,g,x],m)=>{if(r.push(s.length),l=m,h==="S"||h==="R"||h==="G"||h==="L"){let f=(h==="S"?g:{})||{},y=h==="S"?f.dy||0:g,S=Math.max(3,p),M=n[m-1],_=h==="G"?(2*M[2]/M[1]-y/S)*S/Math.PI:0,v=Math.max(2,Math.round(S/1.5)),A=a,b=c(o);for(let D=0;D<v;D++){let B=D/v,F=h==="R"?y*B*B:h==="L"?y*(2*B-B*B):h==="G"?y*B+Math.sin(Math.PI*B)*_:y*Ca(B);f.baches&&(F+=f.alto*.5*(1-Math.cos(2*Math.PI*f.baches*B))*Ca(Rr(Math.min(B,1-B)*f.baches,0,1))),d(rn(rn(A,b,S*B),[0,1,0],F),{gap:h==="G"?1:0,boost:f.turbo||0,rampa:h==="R"||h==="L"?1:0,malla:h==="G"||h==="L"&&S*B<84||h==="R"&&B>.7?1:0})}a=rn(rn(A,b,S),[0,1,0],y)}else if(h==="C"){let f=x||{},y=.24,S=g*Zd,M=Math.sign(S),_=Math.abs(S)*p/(1-y),v=Math.round(_/1.5),A=_/v,b=6,D=a[1],B=E=>Rr(Math.min(E,1-E)/y,0,1)/p,F=a,I=o;for(let E=0;E<v;E++){let L=E/v;d([F[0],D+(f.dy||0)*Ca(L),F[2]],{boost:f.turbo||0,bank:M*(f.peralte||0)*Zd*Ca(Rr(Math.min(L,1-L)/.3,0,1))});for(let R=0;R<b;R++){let O=(E+(R+.5)/b)/v,U=M*B(O)*A/b;I-=U/2,F=rn(F,c(I),A/b),I-=U/2}}o=I,a=[F[0],D+(f.dy||0),F[2]]}else if(h==="O"){let f=p,y=.2,S=2*Math.PI*f/(1-y),M=Math.round(S/1.5),_=S/M,v=6,A=c(o),b=u(o),D=E=>Rr(Math.min(E,1-E)/y,0,1)/f,B=0,F=0,I=0;for(let E=0;E<M;E++){let L=E/M,R=g*Ca(L);d(rn(rn(rn(a,A,B),[0,1,0],F),b,R),{up:Ci(rn([-A[0]*Math.sin(I),0,-A[2]*Math.sin(I)],[0,1,0],Math.cos(I))),loop:1});for(let O=0;O<v;O++){let U=D((E+(O+.5)/v)/M)*_/v;I+=U/2,B+=Math.cos(I)*_/v,F+=Math.sin(I)*_/v,I+=U/2}}a=rn(rn(rn(a,A,B),[0,1,0],F),b,g)}else if(h==="T"){let f=p,y=x,S=.3,M=c(o),_=u(o),v=Math.sign(g),A=Math.abs(g)*2*Math.PI,b=O=>Ca(Rr(Math.min(O,1-O)/S,0,1))/(1-S),D=0,B=0,F=[0],I=400;for(let O=0;O<I;O++){let U=b((O+.5)/I)*A/I;D+=U,F.push(D),B+=Math.hypot(f/I,y*U)}let E=Math.round(B/1.5),L=0,R=0;for(let O=0;O<E;O++){for(;L<I-1;){let Et=Math.hypot(f/I,y*(F[L+1]-F[L]));if(R+Et>B*O/E)break;R+=Et,L++}let U=Math.hypot(f/I,y*(F[L+1]-F[L])),H=Rr((B*O/E-R)/U,0,1),N=(L+H)/I*f,K=(F[L]+(F[L+1]-F[L])*H)*A/D,tt=Math.sin(K)*v,ot=Math.cos(K);d(rn(rn(rn(a,M,N),[0,1,0],y*(1-ot)),_,y*tt),{up:Ci(rn([-_[0]*tt,0,-_[2]*tt],[0,1,0],ot)),loop:1,roll:1})}a=rn(a,M,f)}}),{pts:s,p:a,yaw:o,bordes:r}}function $d(n,t,e,i,s,r,a=10.5+2,o=46){let{pts:l,N:c,length:u}=n,d=a*a;for(let h=0;h<c;h+=2){let p=l[h],g=p.p[0]-t,x=p.p[2]-e;if(g*g+x*x>d)continue;let m=Math.abs(p.s-r);if(n.abierta||(m=Math.min(m,u-m)),m>o&&s>p.p[1]-2.6&&i<p.p[1]+7)return!0}return!1}function Us(n=Iu,t=14){n=n.map(h=>h.map(p=>typeof p=="object"?{...p}:p));let e=n.some(h=>h[2]&&h[2].meta);if(!e){let h=n.findIndex(m=>m[2]&&m[2].x),p=n.findIndex(m=>m[2]&&m[2].y),g=n.findIndex(m=>m[2]&&m[2].cierra),x=n.reduce((m,f)=>m+(f[0]==="C"?f[2]:0),0);if(Math.abs(x)!==360)throw new Error("el circuito gira "+x+"\xB0");if(h>=0&&p>=0){let m=f=>n.slice(0,f).reduce((y,S)=>y-(S[0]==="C"?S[2]*Zd:0),0);for(let f=0;f<3;f++){let y=Dr(n,t).p,S=m(h),M=m(p),_=Math.sin(S)*Math.cos(M)-Math.sin(M)*Math.cos(S);n[h][1]+=(-y[0]*Math.cos(M)+y[2]*Math.sin(M))/_,n[p][1]+=(-Math.sin(S)*y[2]+Math.cos(S)*y[0])/_}g>=0&&(n[g][2].dy=(n[g][2].dy||0)+t-Dr(n,t).p[1])}}let{pts:i,p:s,bordes:r}=Dr(n,t),a=i.length,o=e?h=>i[h<0?0:h>=a?a-1:h]:h=>i[(h+a)%a],l=0;i.forEach((h,p)=>{h.t=Ci(Ro(o(p+1).p,o(p-1).p));let g=h.up||[0,1,0];if(g=Ci(rn(g,h.t,-Te(g,h.t))),h.bank){let x=_a(h.t,g);g=Ci(rn([g[0]*Math.cos(h.bank),g[1]*Math.cos(h.bank),g[2]*Math.cos(h.bank)],x,Math.sin(h.bank)))}h.up=g,h.r=Ci(_a(h.t,g)),h.s=l,h.len=Math.hypot(...Ro(o(p+1).p,h.p))||1.5,l+=h.len}),i.forEach((h,p)=>{let g=o(p-1),x=o(p+1),m=g.len+h.len,f=Ro(x.t,g.t);h.kr=Te(f,h.r)/m,h.ku=Te(f,h.up)/m,h.tw=Te(Ro(x.r,g.r),h.up)/m});let c=n.findIndex(h=>h[2]&&h[2].meta),u={pts:i,length:l,N:a,layout:n,bordes:r,abierta:e,y0:t,error:e?0:Math.hypot(...Ro(s,[0,t,0]))};u.s0=e?26:6,u.meta=e?i[r[c]].s:l;let d=Math.max(2,Math.min(4,Math.round((u.meta-u.s0)/850)));u.cps=[];for(let h=1;h<=d;h++){let p=u.s0+(u.meta-u.s0)*h/(d+1),g=i.findIndex(x=>x.s>=p);for(let x=0;x<200;x++){let m=[i[g+x],i[g-x]].find(f=>f&&!f.gap&&!f.loop&&!f.rampa&&!f.malla&&f.s>80&&f.s<u.meta-80&&!$d(u,f.p[0],f.p[2],f.p[1]-1,f.p[1]+14,f.s,25,60));if(m){u.cps.push(m.s);break}}}return u.cps=u.cps.filter((h,p,g)=>!p||h-g[p-1]>120),u}var tf=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0});function Y0(n,t,e,i){let{pts:s,N:r}=n,a=s[t],o=s[t+1<r?t+1:n.abierta?r-1:0],l=a.len,c=e*e,u=c*e,d=2*u-3*c+1,h=(u-2*c+e)*l,p=3*c-2*u,g=(u-c)*l,x=1-e,m=i.p,f=i.t,y=i.up,S=i.r;m[0]=a.p[0]*d+a.t[0]*h+o.p[0]*p+o.t[0]*g,m[1]=a.p[1]*d+a.t[1]*h+o.p[1]*p+o.t[1]*g,m[2]=a.p[2]*d+a.t[2]*h+o.p[2]*p+o.t[2]*g;let M=a.t[0]*x+o.t[0]*e,_=a.t[1]*x+o.t[1]*e,v=a.t[2]*x+o.t[2]*e,A=1/(Math.sqrt(M*M+_*_+v*v)||1);f[0]=M*A,f[1]=_*A,f[2]=v*A,M=a.up[0]*x+o.up[0]*e,_=a.up[1]*x+o.up[1]*e,v=a.up[2]*x+o.up[2]*e;let b=M*f[0]+_*f[1]+v*f[2];M-=f[0]*b,_-=f[1]*b,v-=f[2]*b,A=1/(Math.sqrt(M*M+_*_+v*v)||1),y[0]=M*A,y[1]=_*A,y[2]=v*A,S[0]=f[1]*y[2]-f[2]*y[1],S[1]=f[2]*y[0]-f[0]*y[2],S[2]=f[0]*y[1]-f[1]*y[0];let D=i.n;return D[0]=y[0],D[1]=y[1],D[2]=y[2],i.i=t,i.k=e,i.s=a.s+l*e,i.d=i.h=0,i.kr=a.kr*x+o.kr*e,i.ku=a.ku*x+o.ku*e,i.tw=a.tw*x+o.tw*e,i.gap=a.gap,i.boost=a.boost,i.loop=a.loop,i.rampa=a.rampa,i.malla=a.malla,i.roll=a.roll,i}function _i(n,t,e=tf()){let{pts:i,N:s,length:r}=n;t=n.abierta?Rr(t,0,r-.01):(t%r+r)%r;let a=Math.min(s-1,Math.floor(t/r*s));for(;a>0&&i[a].s>t;)a--;for(;a<s-1&&i[a+1].s<=t;)a++;return Y0(n,a,Math.min(1,(t-i[a].s)/i[a].len),e)}function Lr(n,t,e,i=tf()){let{pts:s,N:r,abierta:a}=n,o=e|0,l,c,u,d,h,p=0,g=0;for(let A=0;A<80;A++){if(l=s[o],c=s[o+1<r?o+1:a?r-1:0],u=t[0]-c.p[0],d=t[1]-c.p[1],h=t[2]-c.p[2],g=u*c.t[0]+d*c.t[1]+h*c.t[2],g>0){if(a&&o>=r-2){p=1,g=0;break}o=o+1<r?o+1:0;continue}if(u=t[0]-l.p[0],d=t[1]-l.p[1],h=t[2]-l.p[2],p=u*l.t[0]+d*l.t[1]+h*l.t[2],p<0){if(a&&o<=0){p=0,g=-1;break}if(o=o>0?o-1:r-1,A>40)break;continue}break}let x=p/(p-g||1);Y0(n,o,x>=0?Math.min(x,1):0,i);let m=t[0]-i.p[0],f=t[1]-i.p[1],y=t[2]-i.p[2],S=i.r,M=i.up,_=i.t;i.d=m*S[0]+f*S[1]+y*S[2],i.h=m*M[0]+f*M[1]+y*M[2];let v=-i.d*i.tw/Math.max(.4,1-i.kr*i.d);if(Math.abs(v)>1e-5){u=M[0]+_[0]*v,d=M[1]+_[1]*v,h=M[2]+_[2]*v;let A=1/Math.sqrt(u*u+d*d+h*h);i.n[0]=u*A,i.n[1]=d*A,i.n[2]=h*A}return i}var Sa=tf;var Ru=n=>t=>{let e=n.length-1;if(t<=n[0][0])return n[0][1];if(t>=n[e][0])return n[e][1];for(e=1;t>n[e][0];)e++;let[i,s]=n[e-1],[r,a]=n[e];return s+(a-s)*(t-i)/(r-i)},j0=n=>t=>{let e=n.length-1;for(;e&&t<n[e][0];)e--;return n[e][1]},Ut={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},Ib=Ru(Ut.lado),Z0=Ru(Ut.gira),Rb=j0(Ut.motor),Db=j0(Ut.pared),Lb=Ru(Ut.atras),Nb=Ru(Ut.carga),ef=3.6,Fb=(n,t)=>n>t?t:n<-t?-t:n,Pb=n=>Nb(1-Math.max(0,Ut.extiende-n/Ut.muelle)/Ut.recorre),Du=n=>2*Ut.palanca*Z0(n*ef)/(4*Ut.palanca*Ut.palanca*Ut.par*Ut.rigidez)*Math.sin(Math.min(1,n/Ut.despacio)*Math.PI/2),nf=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function Ub(n,t,e,i,s,r){let a=(n.reversa?i:e)>.1;if(n.espera>0&&(n.espera-=r),!s||n.espera>0)n.rpm+=(a?6e3:-3e3)*r;else{let o=Math.abs(t)*Ut.rel[1];if(n.modo===2?a&&t<3&&t>-2?n.rpm+=1e4*r:(n.rpm-=4e3*r,n.rpm<=o&&(n.rpm=o,n.modo=0)):(n.embrague=n.traza&&a?Math.min(1.15,n.embrague+(1.15-n.embrague)*.3*r):1,o=!n.reversa==!n.marcha?0:Math.abs(t)*n.embrague*Ut.rel[n.marcha],o<=n.rpm?(n.rpm-=(a?n.traza?3e3:17e3:4e3)*r,n.rpm<o&&(n.modo=0)):(n.rpm+=11500*r,n.rpm>o&&(n.modo=0)),a&&!n.reversa&&!n.modo&&t>-2&&t<3&&(n.modo=2,n.marcha||(n.marcha=1,n.espera=.025))),n.modo<2){let l=c=>{n.marcha=c,n.modo=1,n.espera=.025};n.reversa?n.marcha&&(n.modo=1,n.rpm<1e3&&l(0)):n.marcha?o>Ut.sube[n.marcha]*Ut.rpm?l(n.marcha+1):n.marcha>1&&o<Ut.baja[n.marcha]*Ut.rpm&&l(n.marcha-1):(n.modo=1,n.rpm<1e3&&l(1))}}n.rpm=n.rpm<0?0:n.rpm>Ut.rpm?Ut.rpm:n.rpm}var Os=[0,0,0];function sf(n,t,e,i,s,r,a,o,l,c=1,u=1){let d=o[0]+o[1]+o[2]+o[3]>0;if(Ub(n,t,r,a,d,l),Os[0]=Os[1]=Os[2]=0,!d)return n.traza=0,n.exige=0,n.frenoF=0,Os;let h=t*ef,p=Math.hypot(t,e),g=Ib(h),x=s*Math.asin(1/(Math.abs(t)*Ut.dir1+Ut.dir0)),m=Math.cos(x),f=Math.sin(x),y=0,S=0,M=0,_=0,v=0,A=0,b=0,D=0;for(let H=0;H<4;H++){if(!(o[H]>0)){n.desl[H]=0;continue}let N=H<2,K=N?e*m-t*f:e,tt=-Ut.rigidez*K,ot=g*c*Pb(o[H])*(n.desl[H]?Ut.desliza*(a>.1?Ut.bloquea:1):1),Et=tt;n.desl[H]=0,Math.abs(tt)>ot&&(n.desl[H]=y=1,Et=(1-Ut.sobra)*(tt>0?ot:-ot)+Ut.sobra*tt),ot>0&&(v=Math.max(v,Math.abs(tt)/ot)),b+=N?Et*m:Et,N&&(A-=Et*f)}let B=p<.7?0:p<Ut.despacio?Math.sin(p/Ut.despacio*Math.PI/2):1,F=n.reversa?-1:1;for(let H of[Ut.palanca,-Ut.palanca]){let N=-Ut.rigidez*(e+i*H);Math.abs(N)>g&&(S+=2*Math.abs(N),M+=2*g,_=1),D+=2*H*(Ut.par*N+(H>0?F*B*s*Z0(h):0))}a>.1&&t<Ut.vReversa&&Math.abs(e)<2&&(n.reversa=1),r>.1&&(t>0||Math.abs(e)>2)&&(n.reversa=0),r<.1&&a<.1&&(n.reversa=t>0||Math.abs(t)<2?0:1),t>0&&n.turboT>0&&(n.reversa=0);let I=M?Fb((S-M)/M,1):0,E=n.reversa?Lb(h):Rb(h),L=n.modo===1?0:I*Ut.patina+(1-I)*E;A+=(n.turboT>0?Ut.turbo*E:0)*u+(n.reversa?-a:r)*L*u;let R=0,O=Math.abs(t),U=t>0?a:r>.1?r:0;if(U>0&&O>0&&!(n.reversa&&t<=0&&!r)){R=(Ut.freno1*O+Ut.freno0)*U;for(let N of n.desl)N&&(R*=Ut.porRueda);let H=(t>0?Ut.freno:Ut.frenoAtras)*(y?2:1);R>H&&(R=H,_=1,n.desl[0]=n.desl[1]=n.desl[2]=n.desl[3]=1),R=Math.min(R,O/l),A-=Math.sign(t)*R*u}return n.traza=_,n.exige=v,n.frenoF=R,Os[0]=A,Os[1]=b,Os[2]=D*Ut.inercia,Os}function $0(n,t,e,i){if(t<.001)return 0;let s=0;return(n.reversa?i:e)<.001&&(s+=Ut.suelto0/t+Ut.suelto1),n.paredT>0&&(s+=Db(t*ef)/t),s}var zs=1/240,Ea=30,Ob=25,te={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},Fn=(n,t,e)=>n<t?t:n>e?e:n,Hb=(n,t,e)=>n+(t-n)*e,Lu=[[1,1],[-1,1],[1,-1],[-1,-1]],sg=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],rg=te.hc+Ea/(4*te.k+1);function Nr(n,t=n.s0??6,e=0){let i={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:t,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:nf(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:t,v:30},segT:0,q2:null,T:Sa(),W:Sa()};return Do(n,i,t,0,e),i}function Do(n,t,e,i,s){let r=_i(n,e);for(let a=0;a<3;a++)t.p[a]=r.p[a]+r.r[a]*i+r.up[a]*te.hc,t.v[a]=r.t[a]*s,t.w[a]=0;t.f=r.t.slice(),t.u=r.up.slice(),t.l=_a(t.u,t.f),t.q=zb(t.l,t.u,t.f),t.i=r.i,t.s=e,t.d=i,t.n=r.up.slice(),t.np=null,t.suelo=4,t.air=!1,t.airT=0,t.dr=t.drOn=0,t.boostT=0,t.st=0,t.vel=s,t.fuera=t.volcado=t.parado=0,t.comp=[.06,.06,.06,.06],t.sTot=t.sTot??e,t.q2=r,t.aireG=0,t.e=nf();for(let a of[2,3,4,5])s*Ut.rel[a-1]>Ut.sube[a-1]*Ut.rpm&&(t.e.marcha=a);t.e.rpm=s*Ut.rel[t.e.marcha],t.marcha=t.e.marcha,t.cambio=0}function zb(n,t,e){let i=n[0]+t[1]+e[2],s,r,a,o,l;return i>0?(l=.5/Math.sqrt(i+1),o=.25/l,s=(t[2]-e[1])*l,r=(e[0]-n[2])*l,a=(n[1]-t[0])*l):n[0]>t[1]&&n[0]>e[2]?(l=2*Math.sqrt(1+n[0]-t[1]-e[2]),o=(t[2]-e[1])/l,s=.25*l,r=(t[0]+n[1])/l,a=(e[0]+n[2])/l):t[1]>e[2]?(l=2*Math.sqrt(1+t[1]-n[0]-e[2]),o=(e[0]-n[2])/l,s=(t[0]+n[1])/l,r=.25*l,a=(e[1]+t[2])/l):(l=2*Math.sqrt(1+e[2]-n[0]-t[1]),o=(n[1]-t[0])/l,s=(e[0]+n[2])/l,r=(e[1]+t[2])/l,a=.25*l),[s,r,a,o]}function tg(n){let[t,e,i,s]=n.q;n.l[0]=1-2*(e*e+i*i),n.l[1]=2*(t*e+s*i),n.l[2]=2*(t*i-s*e),n.u[0]=2*(t*e-s*i),n.u[1]=1-2*(t*t+i*i),n.u[2]=2*(e*i+s*t),n.f[0]=2*(t*i+s*e),n.f[1]=2*(e*i-s*t),n.f[2]=1-2*(t*t+e*e)}function eg(n,t,e,i){let[s,r,a,o]=n.q,l=t/2,c=e/2,u=i/2,d=s+l*o+c*a-u*r,h=r+c*o+u*s-l*a,p=a+u*o+l*r-c*s,g=o-l*s-c*r-u*a,x=1/Math.hypot(d,h,p,g);n.q[0]=d*x,n.q[1]=h*x,n.q[2]=p*x,n.q[3]=g*x}function Gb(n,t,e,i){let s=(t*n.l[0]+e*n.l[1]+i*n.l[2])/te.Ix,r=(t*n.u[0]+e*n.u[1]+i*n.u[2])/te.Iy,a=(t*n.f[0]+e*n.f[1]+i*n.f[2])/te.Iz;n.w[0]+=s*n.l[0]+r*n.u[0]+a*n.f[0],n.w[1]+=s*n.l[1]+r*n.u[1]+a*n.f[1],n.w[2]+=s*n.l[2]+r*n.u[2]+a*n.f[2]}function Hs(n,t,e,i,s,r=1){n.v[0]+=e,n.v[1]+=i,n.v[2]+=s,Gb(n,(t[1]*s-t[2]*i)*r,(t[2]*e-t[0]*s)*r,(t[0]*i-t[1]*e)*r)}function Nu(n,t,e){let i=n.w[0]+n.wt[0],s=n.w[1]+n.wt[1],r=n.w[2]+n.wt[2];return(n.v[0]+s*t[2]-r*t[1])*e[0]+(n.v[1]+r*t[0]-i*t[2])*e[1]+(n.v[2]+i*t[1]-s*t[0])*e[2]}function rf(n,t,e){let i=t[1]*e[2]-t[2]*e[1],s=t[2]*e[0]-t[0]*e[2],r=t[0]*e[1]-t[1]*e[0],a=i*n.l[0]+s*n.l[1]+r*n.l[2],o=i*n.u[0]+s*n.u[1]+r*n.u[2],l=i*n.f[0]+s*n.f[1]+r*n.f[2];return 1+a*a/te.Ix+o*o/te.Iy+l*l/te.Iz}var Lo=(n,t,e,i)=>[n.l[0]*t+n.u[0]*e+n.f[0]*i,n.l[1]*t+n.u[1]*e+n.f[1]*i,n.l[2]*t+n.u[2]*e+n.f[2]*i],ng=(n,t,e)=>n<t?0:n>e?1:1-Math.cos((n-t)/(e-t)*Math.PI/2),Si=10.5,ri=[0,0,0];function Fu(n,t,e,i=zs){if(t.done)return;Si=n.half||10.5,t.t+=i,t.hit=0,t.landed=0,t.raspa=Math.max(0,t.raspa-i*8);let s=Fn(+e.steer||0,-1,1),r=Ut.volante*i;t.st+=Fn(s-t.st,-r,r),t.gas=e.gas,t.brake=e.brake,tg(t);let a=Lr(n,t.p,t.i,t.T);t.i=a.i,t.q2=a,t.h=a.h,t.d=a.d;let o=a.s-t.s;n.abierta||(o<-n.length/2&&(o+=n.length),o>n.length/2&&(o-=n.length)),t.s=a.s,t.sTot+=o;let l=a.n,c=t.suelo>=2;t.n=l;let u=0;if(t.wt[0]=t.wt[1]=t.wt[2]=0,c&&t.np){let S=t.np[1]*l[2]-t.np[2]*l[1],M=t.np[2]*l[0]-t.np[0]*l[2],_=t.np[0]*l[1]-t.np[1]*l[0],v=Te(t.np,l);if(Math.abs(S)+Math.abs(M)+Math.abs(_)>1e-9&&v>.5){let A=1/(1+v),b=F=>{let I=M*F[2]-_*F[1],E=_*F[0]-S*F[2],L=S*F[1]-M*F[0];return[F[0]+I+A*(M*L-_*E),F[1]+E+A*(_*I-S*L),F[2]+L+A*(S*E-M*I)]},D=b(t.v);u=((D[0]-t.v[0])*l[0]+(D[1]-t.v[1])*l[1]+(D[2]-t.v[2])*l[2])/i,t.v=D,t.w=b(t.w),eg(t,S,M,_),tg(t),t.wt[0]=S/i,t.wt[1]=M/i,t.wt[2]=_/i;let B=-Fn(u,-1e9,te.cargaMax)*i;t.v[0]+=l[0]*B,t.v[1]+=l[1]*B,t.v[2]+=l[2]*B}}if(t.nc=u,t.np=c?[l[0],l[1],l[2]]:null,a.loop&&c){let S=-Ea*l[1],M=.35;t.v[0]+=l[0]*(S*(1-M)-12)*i,t.v[1]+=(-Ea*M+l[1]*(S*(1-M)-12))*i,t.v[2]+=l[2]*(S*(1-M)-12)*i}else t.v[1]-=(t.suelo?Ea:Ob)*i;t.vel=Math.hypot(t.v[0],t.v[1],t.v[2]);let d=0,h=[],p=t.comp.slice();for(let S=0;S<4;S++){let M=Lo(t,Lu[S][0]*te.via,0,Lu[S][1]*te.a);ri[0]=t.p[0]+M[0],ri[1]=t.p[1]+M[1],ri[2]=t.p[2]+M[2];let _=Lr(n,ri,t.i,t.W),v=Te(t.u,_.n),A=-1;if(!_.gap&&Math.abs(_.d)<Si+.4&&_.h>-.9&&v>.35&&(A=rg-_.h/v),A>0){d++;let b=Nu(t,M,_.n),D=Math.max(0,te.k*Math.min(A,te.tope)+te.k3*Math.pow(Math.min(A,te.tope),3)*.5-(b<0?te.cb:te.cr)*b);Hs(t,M,_.n[0]*D*i,_.n[1]*D*i,_.n[2]*D*i),t.carga[S]+=(D-t.carga[S])*Math.min(1,i*45),A>te.tope&&h.push([M,_.n.slice(),A-te.tope,rf(t,M,_.n)])}else t.carga[S]*=Math.max(0,1-i*30);t.toca[S]=A>0?1:0,t.comp[S]=Fn(A,-.06,te.tope+.02)}let g=t.air;t.suelo=d,t.air=d===0,t.air&&(t.airT+=i),d>=1?Qb(t,e,a,i):Vb(t,e,i);let x=Math.min(1,$0(t.e,t.vel,e.gas,e.brake)*i);t.v[0]-=t.v[0]*x,t.v[1]-=t.v[1]*x,t.v[2]-=t.v[2]*x,t.e.turboT=Math.max(0,t.e.turboT-i),t.e.paredT=Math.max(0,t.e.paredT-i),t.boostT=t.e.turboT,g&&!t.air&&t.airT>.12&&(t.landed=Math.max(t.landed,-Te(t.v,l)));let m=-Te(t.v,l);for(let S=0;S<5&&h.length;S++)for(let[M,_,v,A]of h){let b=Nu(t,M,_),D=Math.min(2.5,v*14);if(b<D){let B=(D-b)/A;Hs(t,M,_[0]*B,_[1]*B,_[2]*B)}}h.length&&m>6&&(t.landed=Math.max(t.landed,m)),t.air||(t.airT=0),(Te(t.u,l)<.75||t.air)&&Jb(n,t,i),Wb(n,t,a,i);let f=Math.hypot(t.w[0],t.w[1],t.w[2]);if(f>9)for(let S=0;S<3;S++)t.w[S]*=9/f;for(let S=0;S<3;S++)t.p[S]+=t.v[S]*i;eg(t,t.w[0]*i,t.w[1]*i,t.w[2]*i),Kb(n,t,e,a,i);let y=n.meta??n.length;t.sTot>=y&&(t.done=!0,t.t-=(t.sTot-y)/Math.max(5,Te(t.v,a.t)))}var kb=(n,t,e)=>{n.w[0]-=t[0]*e,n.w[1]-=t[1]*e,n.w[2]-=t[2]*e},ig=[0,0,0,0];function Qb(n,t,e,i){let s=e.n,r=n.e,a=Te(n.f,s),o=Ci([n.f[0]-s[0]*a,n.f[1]-s[1]*a,n.f[2]-s[2]*a]),l=_a(o,s),c=Te(n.v,o),u=Te(n.v,l),d=-Te(n.w,s),h=Math.hypot(c,u),p=t.brake>.1;e.boost&&Math.abs(e.d)<6&&c>0&&(r.turboT=Ut.turboT);for(let D=0;D<4;D++)ig[D]=n.toca[D]?Math.max(.01,n.carga[D]):0;let g=e.loop?1:Math.abs(n.u[1]),x=sf(r,c,u,d,n.st,t.gas,t.brake,ig,i,ng(g,.3,.7),ng(g,.4,.7)),m=x[0],f=x[1],y=x[2],S=Du(h);if(n.amax=Math.max(8,h*S),e.loop&&c>12){let D=Math.atan2(Te(n.v,e.r),Te(n.v,e.t));if(e.roll){let B=e.d*e.tw;f=Fn(h*h*(e.kr-B*e.tw/(1+B*B))+h*9*(Fn(n.st*.12-e.d*.03,-.22,.22)-D)+Ea*l[1]*.35,-170,170)}else f=Fn(h*h*e.kr+h*5*(Fn(n.st*.16-e.d*.012,-.2,.2)-D)+Ea*l[1]*.35,-90,90);y=Fn((f/h+6*Math.atan2(u,c)-d)*45,-40,40),n.amax=60}let M=-te.bajaD,_=-te.bajaF,v=m*i,A=f*i;Hs(n,[s[0]*_,s[1]*_,s[2]*_],o[0]*v,o[1]*v,o[2]*v),Hs(n,[s[0]*M,s[1]*M,s[2]*M],l[0]*A,l[1]*A,l[2]*A),kb(n,s,y*i);let b=r.desl[0]+r.desl[1]+r.desl[2]+r.desl[3]>1&&h>8?Fn(Math.abs(u)/7,0,1):0;n.frenoD=p?n.frenoD+i:0,n.beta=h>3?Math.atan2(u,c):0,n.giro=n.aireG=d,n.dr+=(b-n.dr)*Math.min(1,i*14),n.drOn=b>.15?1:0,n.patina[0]=n.patina[1]=e.loop?0:r.exige,n.delta+=(n.st*Hb(.46,.17,Math.min(1,h/60))-n.delta)*Math.min(1,i*30),n.marcha=Math.max(1,r.marcha),n.cambio=r.modo===1?1:0,n.rpm=r.rpm/Ut.rpm}function Vb(n,t,e){let i=n.e;sf(i,n.vel,0,0,0,t.gas,t.brake,[0,0,0,0],e),n.marcha=Math.max(1,i.marcha),n.cambio=0,n.rpm=i.rpm/Ut.rpm;let s=Te(n.w,n.l),r=-Te(n.w,n.u),a=Te(n.w,n.f),o=1,l=n.st;l*n.aireG>1e-4&&Math.abs(r)<3.14?r=n.aireG:(Math.abs(l)>.01&&Math.abs(n.aireG)>.001&&(o=3),n.aireG=r),t.brake>.01&&s>0&&(s=0);let c=o*(te.aire1+te.aire2*Math.hypot(s,r,a))*e;s-=s*c/te.Ix,r-=l*n.aireG>1e-4&&o===1?0:r*c/te.Iy,a-=a*c/te.Iz;for(let u=0;u<3;u++)n.w[u]=n.l[u]*s-n.u[u]*r+n.f[u]*a,n.v[u]*=1-te.aireV*e;n.frenoD=t.brake>.1?n.frenoD+e:0,n.giro=r,n.dr=Math.max(0,n.dr-e*2),n.drOn=0,n.patina[0]=n.patina[1]=0,n.beta=0}function Jb(n,t,e){for(let[i,s]of sg)for(let r of[-.28,.55]){let a=Lo(t,i*.85,r,s);ri[0]=t.p[0]+a[0],ri[1]=t.p[1]+a[1],ri[2]=t.p[2]+a[2];let o=Lr(n,ri,t.i,t.W);if(o.gap||o.h>0||o.h<-1.1||Math.abs(o.d)>Si+.3)continue;let l=Nu(t,a,o.n),c=Math.min(3,-o.h*12);if(l>=c)continue;let u=(c-l)/rf(t,a,o.n);Hs(t,a,o.n[0]*u,o.n[1]*u,o.n[2]*u,te.giroGolpe);let d=[t.v[0]-o.n[0]*l,t.v[1]-o.n[1]*l,t.v[2]-o.n[2]*l],h=Math.hypot(...d)||1,p=-Math.min(te.roceGolpe*u,h*.3)/h;Hs(t,a,d[0]*p,d[1]*p,d[2]*p,te.giroGolpe),t.landed=Math.max(t.landed,-l),t.raspa=Math.max(t.raspa,.5)}}function Wb(n,t,e,i){if(e.gap&&!e.malla||Math.abs(e.d)<Si-2.9||Math.abs(e.d)>Si+.6)return;let s=Si-.05;for(let r=0;r<2;r++)for(let[a,o]of sg){let l=Lo(t,a,-.1,o);ri[0]=t.p[0]+l[0],ri[1]=t.p[1]+l[1],ri[2]=t.p[2]+l[2];let c=Lr(n,ri,t.i,t.W),u=Math.abs(c.d)-s;if(u<=0||u>2.6||c.gap&&!c.malla||c.h<(c.malla?-2:-.8)||c.h>(c.malla?7.5:2.6))continue;let d=-Math.sign(c.d),h=[c.r[0]*d,c.r[1]*d,c.r[2]*d],p=Nu(t,l,h);if(!r){let g=Math.min(u,.5)*.25;for(let x=0;x<3;x++)t.p[x]+=h[x]*g}if(p<0){if(c.malla&&t.air){t.raspa=1,t.raspaLado=Math.sign(c.d);for(let f=0;f<3;f++)t.v[f]-=h[f]*p,t.w[f]*=.8;continue}let g=-p/rf(t,l,h);Hs(t,l,h[0]*g,h[1]*g,h[2]*g,te.giroGolpe);let x=Te(t.v,c.t),m=-Math.sign(x)*Math.min(Math.abs(x),te.roceGolpe*g);Hs(t,l,c.t[0]*m,c.t[1]*m,c.t[2]*m,te.giroGolpe),c.malla||(t.e.paredT=Ut.paredT),-p>1.2&&(t.hit=Math.max(t.hit,-p)),t.raspa=1,t.raspaLado=Math.sign(c.d)}}}function Kb(n,t,e,i,s){t.suelo===4&&!i.loop&&!i.gap&&!i.rampa&&Math.abs(t.d)<Si-1.5&&t.v[0]*i.t[0]+t.v[1]*i.t[1]+t.v[2]*i.t[2]>12&&(t.segT+=s,t.segT>.25&&(t.segT=0,t.seguro={s:t.s,v:t.vel})),t.fuera=i.h<-4||Math.abs(i.d)>Si+9||t.p[1]<-4.3?t.fuera+s:0,t.volcado=!t.air&&t.suelo<3||Te(t.u,i.n)<.2&&i.h<1.6?t.volcado+s:0;let r=Te(t.f,i.t);if(t.parado=(t.vel<2.5&&t.t>1.5||t.vel<14&&r<.4||r<-.3&&Te(t.v,i.t)<-3)&&e.gas>.3&&!t.air?t.parado+s:0,t.parado>.7&&Math.abs(i.d)<Si&&!i.loop&&!i.gap){let a=t.sTot;Do(n,t,t.s,Fn(i.d,-Si+3,Si-3),16),t.sTot=a,t.recoloca=1}else(t.fuera>.3||t.volcado>1.3||t.parado>.7||t.airT>4.5)&&Xb(n,t)}function Xb(n,t){let e=Math.max(6,t.seguro.s-45),i=_i(n,e).i,s=Fn(t.seguro.v*.8,25,62);for(let o=0;o<110;o++){let l=n.pts[n.abierta?Math.min(i+o,n.N-1):(i+o)%n.N];if(l.gap||l.loop){s=Math.max(s,64);break}}let r=t.sTot-t.s,a=e-t.s;n.abierta||(a>n.length/2&&(a-=n.length),a<-n.length/2&&(a+=n.length)),Do(n,t,e,0,s),t.sTot=r+(e-a)+a,t.fell++}function af(n,t){let e=Lo(n,Lu[t][0]*te.via,-(rg-Math.max(0,n.comp[t])),Lu[t][1]*te.a);return[n.p[0]+e[0],n.p[1]+e[1],n.p[2]+e[2]]}var of=(n,t,e,i)=>{let s=Lo(n,t,e,i);return[n.p[0]+s[0],n.p[1]+s[1],n.p[2]+s[2]]};function Ba(n,t=()=>0,e=1){let i=n.N,s=n.abierta?l=>l<0?0:l>=i?i-1:l:l=>(l+i)%i,r=n.pts.map(l=>{let c=t(l.s);return[l.p[0]+l.r[0]*c,l.p[1]+l.r[1]*c,l.p[2]+l.r[2]*c]}),a=n.pts.map((l,c)=>{let d=r[s(c-5)],h=r[c],p=r[s(c+5)],g=Ci([h[0]-d[0],h[1]-d[1],h[2]-d[2]]),x=Ci([p[0]-h[0],p[1]-h[1],p[2]-h[2]]),m=(Math.hypot(h[0]-d[0],h[1]-d[1],h[2]-d[2])+Math.hypot(p[0]-h[0],p[1]-h[1],p[2]-h[2]))/2;return Te([x[0]-g[0],x[1]-g[1],x[2]-g[2]],l.r)/m}),o=n.pts.map((l,c)=>{let u=Math.abs(a[c]);if(l.loop||l.gap||u<1e-4)return 150;let d=14;for(;d<150&&d*u<Du(d)*e*.97;)d++;return d});for(let l=0;l<2;l++)for(let c=i-1;c>=0;c--){let u=o[s(c+1)];o[c]=Math.min(o[c],Math.sqrt(u*u+80*n.pts[c].len))}return{d:n.pts.map(l=>t(l.s)),kap:a,vm:o}}function Ta(n,t,e){let i=Math.max(t.vel,8),s=6+i*.2,r=_i(n,t.s+s),a=r.i,o=e?e.d[a]:0,l=[r.p[0]+r.r[0]*o-t.p[0],r.p[1]+r.r[1]*o-t.p[1],r.p[2]+r.r[2]*o-t.p[2]],c=t.q2,u=_a(Ci(t.v[0]||t.v[1]||t.v[2]?t.v:t.f),c.n),d=Math.hypot(...l)||1,h=2*i*Fn(Te(l,u)/d,-1,1)/d,p=Fn((h+(h-t.giro)*.7)/Math.max(.3,Du(i)),-1,1),g=t.vel-(e?e.vm[Math.min(n.N-1,t.i+2)]:200);return{steer:Math.abs(p)<.015?0:p,gas:g>.8?0:1,brake:g>3?1:0,digital:!1}}var Qs={salida:"Salida",recta:"Recta",turbo:"Turbo",rapida:"Curva r\xE1pida",curva:"Curva",media:"Curva",horquilla:"Horquilla",bol:"Peralte",espiral:"Espiral",chicane:"Chicane",eses:"Eses",cuesta:"Cuesta",cresta:"Cresta",baches:"Baches",salto:"Salto",gran:"Gran salto",looping:"Looping",tirabuzon:"Tirabuz\xF3n",meta:"Meta"},No={looping:350,tirabuzon:270,espiral:620,salto:320,gran:390,bol:430,chicane:260,eses:260,horquilla:260,cresta:190,baches:125,cuesta:115,turbo:80},Gs={rot:"Lado",def:1,op:[[-1,"Izquierda"],[1,"Derecha"]]},Ia=(n,t,e,i)=>{let s=[];for(let r=n;r<=t;r+=e)s.push([r,i(r)]);return s},qb=(n,t=80)=>Math.max(60,Math.round(Math.sqrt(Math.abs(n)*5.77*t*t/22.5)/5)*5),Yb={48:6,70:9,110:14},Vs={recta:{aj:{largo:{rot:"Largo",def:60,op:Ia(20,200,20,n=>n+" m")}},z:n=>[["S",n.largo]]},turbo:{aj:{},z:()=>[["S",36,{turbo:1}],["S",34]]},curva:{aj:{lado:Gs,grados:{rot:"Giro",def:90,op:Ia(15,180,15,n=>n+"\xB0")},radio:{rot:"Radio",def:70,op:[[48,"Cerrada"],[70,"Normal"],[110,"Abierta"]]}},z:n=>[["C",n.radio,n.lado*n.grados,{peralte:Yb[n.radio]}],["S",20]]},horquilla:{aj:{lado:Gs},z:n=>[["S",40],["C",48,n.lado*180,{peralte:8}],["S",24]]},bol:{aj:{lado:Gs,grados:{rot:"Giro",def:180,op:Ia(90,270,30,n=>n+"\xB0")},alto:{rot:"Desnivel",def:0,op:Ia(-14,14,7,n=>n?(n>0?"Sube ":"Baja ")+Math.abs(n)+" m":"Llano")}},z:n=>[["S",30],["C",78,n.lado*n.grados,{peralte:34,dy:n.alto}],["S",24]]},espiral:{aj:{lado:Gs,vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[1.5,"1 y media"],[2,"2"]]},sube:{rot:"Sentido",def:1,op:[[1,"Sube"],[-1,"Baja"]]}},z:n=>[["S",30],["C",62,n.lado*n.vueltas*360,{peralte:16,dy:n.sube*n.vueltas*14}],["S",30]]},chicane:{aj:{lado:Gs,grados:{rot:"Quiebro",def:45,op:[[30,"Suave"],[45,"Normal"],[60,"Fuerte"]]}},z:n=>[["C",82,n.lado*n.grados,{peralte:7}],["C",82,-n.lado*n.grados,{peralte:7}],["S",24]]},eses:{aj:{lado:Gs},z:n=>[["C",70,n.lado*34,{peralte:6}],["C",70,-n.lado*68,{peralte:8}],["C",70,n.lado*34,{peralte:6}],["S",24]]},cuesta:{aj:{alto:{rot:"Desnivel",def:8,op:Ia(-20,20,4,n=>(n>0?"Sube ":"Baja ")+Math.abs(n)+" m").filter(n=>n[0])}},z:n=>[["S",qb(n.alto),{dy:n.alto}]]},cresta:{aj:{tam:{rot:"Tama\xF1o",def:2,op:[[1,"Suave"],[2,"Normal"],[3,"Fuerte"]]}},z:n=>{let t=[0,70,64,58][n.tam],e=[0,3.4,4,4.6][n.tam];return[["S",t,{dy:e}],["S",t+14,{dy:-e}],["S",34]]}},baches:{aj:{veces:{rot:"Cu\xE1ntos",def:4,op:Ia(2,7,1,String)}},z:n=>[["S",n.veces*20,{baches:n.veces,alto:.8}],["S",26]]},salto:{aj:{tam:{rot:"Tama\xF1o",def:2,op:[[1,"Corto"],[2,"Normal"],[3,"Largo"]]}},z:n=>{let t=n.tam;return[["S",36,{turbo:1}],["S",30],["R",40,[0,.9,1.1,1.3][t]],["G",[0,20,26,32][t],-[0,1.2,1.5,1.8][t]],["L",110,-[0,3.8,4.6,5.2][t]],["S",54]]}},gran:{aj:{tam:{rot:"Tama\xF1o",def:1,op:[[1,"Grande"],[2,"Enorme"]]}},z:n=>[["S",36,{turbo:1}],["S",34],["R",44,[0,1.5,1.8][n.tam]],["G",[0,42,54][n.tam],-[0,6,8][n.tam]],["L",130,-[0,5.4,6.4][n.tam]],["S",76]]},looping:{aj:{lado:{...Gs,rot:"Sale por la"},radio:{rot:"Tama\xF1o",def:26,op:[[24,"Peque\xF1o"],[26,"Normal"],[29,"Grande"]]}},z:n=>[["S",34,{turbo:1}],["S",20],["O",n.radio,n.lado*27],["S",96]]},tirabuzon:{aj:{lado:{...Gs,rot:"Gira a la"},vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[2,"2"]]}},z:n=>[["S",34,{turbo:1}],["S",20],["T",n.vueltas>1?250:140,n.lado*n.vueltas,9],["S",44]]}},Fo=(n,t={})=>{let e={k:n};for(let[i,s]of Object.entries(Vs[n].aj))e[i]=s.op.some(r=>r[0]===t[i])?t[i]:s.def;return e},jb=n=>n.z?n.lado===-1?n.z.map(([t,e,i,s])=>t==="C"||t==="T"?[t,e,-i,s]:t==="O"?[t,e,-i]:[t,e,i,s]):n.z:Vs[n.k].z(n),uf=n=>n.z?n.z.some(t=>/[COT]/.test(t[0]))?{lado:{rot:"Espejo",def:1,op:[[1,"No"],[-1,"S\xED"]]}}:{}:Vs[n.k].aj;function ag(n){let t=[["S",60,{salida:1}]],e=[["salida",0,1]];for(let s of n){let r=jb(s);e.push([s.k,t.length,r.length]),t.push(...r.map(a=>a.map(o=>o&&typeof o=="object"?{...o}:o)))}e.push(["meta",t.length,2]),t.push(["S",60],["S",210,{meta:1}]);let i=0;for(let s of Dr(t,0).pts)i=Math.min(i,s.p[1]-(s.roll?5:0));return{layout:t,plan:e,y0:Math.round(Math.max(14,10-i)*10)/10}}var Po=n=>n.piezas?n.piezas.map(t=>({...t})):n.plan.filter(t=>t[0]!=="salida"&&t[0]!=="meta").map(([t,e,i])=>({k:t,z:n.layout.slice(e,e+i),lado:1})),ks={lejos:1040,alto:74,largo:4600,piezas:40},cf=(n,t)=>9.5+(n.roll||t.roll?9:0);function og(n,t){for(let e=0;e<t.length;e+=3){let i=t[e];for(let s=0;s<n.length-45+e&&!(s>=n.length);s+=3){let r=n[s],a=r.p[0]-i.p[0],o=r.p[2]-i.p[2];if(a*a+o*o<676&&Math.abs(r.p[1]-i.p[1])<cf(r,i))return!0}}for(let e=0;e<t.length;e+=3)for(let i=e+60;i<t.length;i+=3){let s=t[e],r=t[i],a=Math.hypot(s.p[0]-r.p[0],s.p[2]-r.p[2]);if(a<24.5&&Math.abs(s.p[1]-r.p[1])<cf(s,r)&&!(s.loop&&r.loop&&a>20))return!0}return!1}function lg(n,t,e){let i=new Int16Array(n.length);if(t.forEach(([,s,r],a)=>{let o=s+r<e.length?e[s+r]:n.length;for(let l=e[s];l<o;l++)i[l]=a}),n.length*1.5>ks.largo)return{que:"largo"};for(let s=0;s<n.length;s+=2){let r=n[s];if(Math.abs(r.p[0])>ks.lejos||Math.abs(r.p[2])>ks.lejos)return{que:"lejos",a:i[s]};if(r.p[1]>ks.alto&&!r.loop)return{que:"alto",a:i[s]}}for(let s=45;s<n.length;s+=3){let r=n[s];for(let a=0;a<s-45;a+=3){let o=n[a],l=o.p[0]-r.p[0],c=o.p[2]-r.p[2],u=l*l+c*c;if(u<610&&Math.abs(o.p[1]-r.p[1])<cf(o,r)&&!(o.loop&&r.loop&&i[a]===i[s]&&u>400))return{que:"cruce",a:i[s],b:i[a],i:s,j:a}}}return null}var Zb=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Bi=["desierto","valle","costa","noche"],cg={desierto:[["Barranco","Ca\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\xE1mpago","sin Frenos","del B\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\xFAnel"],["de Ne\xF3n","del Gato","de la Luna","del V\xE9rtigo","sin Sem\xE1foros","de Medianoche","de los Focos","del Eclipse"]]};var Uo=(n,t=Math.random)=>{let[e,i]=cg[n]||cg.valle;return e[Math.floor(t()*e.length)]+" "+i[Math.floor(t()*i.length)]};function $b(n,t){let e=(l,c)=>l+n()*(c-l),i=(l,c,u=1)=>Math.round(e(l,c)/u)*u,s=n()<.5?-1:1,r=(l,c)=>["S",i(l[0],l[1],2),c],a=(l,c,u=.75)=>u*30*l*l/(5.77*c*c),o=t.y;return{recta:()=>[r([40,90])],turbo:()=>[["S",36,{turbo:1}],r([30,60])],rapida:()=>[["C",i(92,130,2),s*i(35,100,5),{peralte:i(8,20)}],r([16,40])],chicane:()=>{let l=i(74,96,2),c=i(35,60,5);return[["C",l,s*c,{peralte:i(5,10)}],["C",l,-s*c,{peralte:i(5,10)}],r([20,40])]},media:()=>[r([36,60]),["C",i(60,80,2),s*i(60,130,5),{peralte:i(5,14)}],r([20,40])],horquilla:()=>[r([56,80]),["C",i(44,54,2),s*i(120,180,5),{peralte:i(5,12)}],r([24,44])],bol:()=>{let l=i(160,270,10),c=o>24?-1:o<19?1:s,u=i(68,88,2);return[r([30,50]),["C",u,s*l,{peralte:i(28,38),dy:c*i(9,13)}],r([24,44])]},cuesta:()=>{let l=i(90,140,5),c=Math.min(12,a(l,88)),u=(o>30?-1:o<16?1:s)*e(.6,1)*c;return[["S",l,{dy:Math.round(u*10)/10}]]},cresta:()=>{let l=i(56,70,2),c=e(3.2,4.6);return[["S",l,{dy:Math.round(c*10)/10}],["S",l+14,{dy:-Math.round(c*10)/10}],r([30,50])]},salto:()=>[["S",36,{turbo:1}],r([26,40]),["R",40,i(9,13)/10],["G",i(22,30,2),-i(12,18)/10],["L",i(100,114,2),-i(38,52)/10],r([50,70])],gran:()=>[["S",36,{turbo:1}],r([26,36]),["R",44,i(14,18)/10],["G",i(40,52,2),-i(50,80)/10],["L",130,-i(50,64)/10],r([70,90])],looping:()=>[["S",34,{turbo:1}],r([14,26]),["O",i(24,28),s*27],r([90,110])],tirabuzon:()=>[["S",34,{turbo:1}],r([16,26]),["T",i(134,150,2),s,i(8,10)],r([40,60])],espiral:()=>{let l=n()<.3?1.5:1,c=o>27?-1:1;return[r([30,44]),["C",i(58,70,2),s*l*360,{peralte:i(12,20),dy:c*l*14}],r([26,44])]},baches:()=>{let l=i(3,5);return[["S",l*20,{baches:l,alto:i(6,9)/10}],r([24,40])]},eses:()=>{let l=i(62,78,2),c=i(28,42,2);return[["C",l,s*c,{peralte:6}],["C",l,-s*2*c,{peralte:8}],["C",l,s*c,{peralte:6}],r([20,40])]}}}var tw={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:12,gran:9,looping:9,tirabuzon:9,espiral:4,baches:5,eses:8},ew={looping:1,tirabuzon:1,espiral:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2,cuesta:2,media:3,rapida:3,chicane:2,eses:2},hg={...No,recta:65,rapida:170,media:215},ug={recta:[.15,1,"n"],turbo:[.35,1,"n"],rapida:[.45,1,"c"],media:[.42,0,"c"],horquilla:[.5,-1,"c"],bol:[.65,0,"c"],espiral:[.7,0,"c"],chicane:[.5,0,"z"],eses:[.5,0,"z"],cuesta:[.3,1,"r"],cresta:[.55,1,"a"],baches:[.4,0,"r"],salto:[.75,1,"a"],gran:[.95,1,"a"],looping:[.9,1,"g"],tirabuzon:[1,1,"g"]},qi=/looping|tirabuzon|gran|salto/,Pu=/horquilla|media|bol|espiral|chicane|eses/,nw=n=>.42+.26*Math.exp(-(((n-.16)/.1)**2))+.5*Math.exp(-(((n-.78)/.14)**2));function hf(n){let t=0,e=n.length;for(let i=0;i<e;i++){let s=n[i],[r,,a]=ug[s],o=(i+.5)/e,l=n[i-1];if(t+=3*(r-nw(o))**2,l){let[,c,u]=ug[l];l===s?t+=6:a===u&&a!=="n"?t+=a==="c"?1:2.6:a==="n"&&u==="n"&&(t+=2.5),qi.test(s)&&qi.test(l)&&(t+=4),/looping|tirabuzon|gran/.test(s)&&c>0&&(t-=.7),c<0&&!/turbo|salto|gran|looping|tirabuzon/.test(s)&&(t+=.6),qi.test(l)&&Pu.test(s)&&(t-=.6),/cresta|baches/.test(l)&&qi.test(s)&&(t+=2),/salto|gran/.test(l)&&/chicane|eses/.test(s)&&(t+=.8),l==="turbo"&&qi.test(s)&&(t+=1.6)}for(let c=i-2;c>=0&&c>i-5;c--)n[c]===s&&(t+=qi.test(s)?2.4/(i-c):1/(i-c))}return Pu.test(n.slice(0,3).join())||(t+=1),t}function iw(n,t,e,i){let s=[],r={},a=h=>{s.push(h),r[h]=(r[h]||0)+1,o+=hg[h]},o=420;for(let h in e)for(let p=0;p<e[h];p++)a(h);let l=s.length,c=()=>s.filter(h=>qi.test(h)).length,u=()=>s.filter(h=>Pu.test(h)||h==="rapida").length;t=Math.max(t,o+l*70);for(let h=0;h<60&&(o<t-60||s.length<2*Math.max(0,...Object.values(e))+(l?1:0)||u()<3||u()<s.length*.34);h++){let p=u()<s.length*.34||u()<3,g=Object.entries(tw).filter(([f])=>!e[f]&&(r[f]||0)<ew[f]+(l>5?2:0)&&(i!=="curvas"||/recta|turbo|rapida|media|cuesta/.test(f))&&!(p&&!(Pu.test(f)||f==="rapida"))&&!(qi.test(f)&&c()>=3)&&!(f==="espiral"&&r.bol));if(!g.length)break;let x=n()*g.reduce((f,y)=>f+y[1],0),m=g[0][0];for(let f of g)if(x-=f[1],x<=0){m=f[0];break}a(m)}let d=()=>s.filter(h=>qi.test(h)).length;for(let h=0;!l&&i!=="curvas"&&d()<1+(t>1750)&&h<20;h++){let p=["salto","looping","gran","tirabuzon"][Math.floor(n()*4)];if(!r[p]&&!(e[p]<0)){let g=s.findIndex(x=>/media|rapida|cuesta|recta/.test(x));g>=0&&s.splice(g,1),a(p)}}return s}function sw(n,t){let e=null,i=1e9;for(let s=0;s<3;s++){let r=[...t];for(let o=r.length-1;o>0;o--){let l=Math.floor(n()*(o+1));[r[o],r[l]]=[r[l],r[o]]}let a=hf(r);for(let o=0;o<260;o++){let l=Math.floor(n()*r.length),c=Math.floor(n()*r.length);if(r[l]===r[c])continue;[r[l],r[c]]=[r[c],r[l]];let u=hf(r);u<=a?a=u:[r[l],r[c]]=[r[c],r[l]]}a<i&&(i=a,e=r)}return[e,i]}function rw(n,t=1500,{pide:e={},resto:i="sorpresa"}={}){let s=13+n()*13,r=[],a=[],o=[],l=[],c=[0,s,0],u=0,d=(y,S)=>{let M=Dr(S,0,c,u);if(M.pts.some(_=>_.p[1]<(_.roll?11:7)||_.p[1]>46&&!_.loop||Math.abs(_.p[0])>620||Math.abs(_.p[2])>620)||og(a,M.pts))return!1;l.push([a.length,r.length,c,u]);for(let _ of M.pts)a.push(_);return c=M.p,u=M.yaw,o.push([y,r.length,S.length]),r.push(...S),!0},h=()=>{let[y,S,M,_]=l.pop();a.length=y,r.length=S,c=M,u=_,o.pop()},[p,g]=sw(n,iw(n,t,e,i));d("salida",[["S",60,{salida:1}]]),qi.test(p[0])||p[0]==="turbo"||e.turbo<0?d("recta",[["S",60]]):d("turbo",[["S",36,{turbo:1}],["S",40]]);let x=0,m=0,f=l.length;for(;x<=p.length;){let y=!1;for(let S=0;S<9&&!y;S++)y=x<p.length?d(p[x],$b(n,{y:c[1]})[p[x]]()):S?!1:d("meta",[["S",60],["S",210,{meta:1}]]);if(y){x++;continue}if(++m>26)return null;if(x<p.length-1&&n()<.4){let S=-1,M=1e9;for(let _=x+1;_<p.length;_++){if(p[_]===p[x])continue;let v=[...p];[v[x],v[_]]=[v[_],v[x]];let A=hf(v)+n()*2;A<M&&(M=A,S=_)}if(S>0&&M<g+6){[p[x],p[S]]=[p[S],p[x]];continue}}for(let S=1+Math.floor(n()*3);S>0&&l.length>f;S--)h(),x--}return{layout:r,y0:Math.round(s*10)/10,plan:o,orden:p}}function ff(n,t=2.4){let e=10.5-t,i=n.N,s=n.length,r=null,a=null,o=0,l=c=>{if(!a)return 0;let u=a.length,d=Math.max(0,Math.min(u-1.001,c/s*i/o)),h=Math.floor(d),p=d-h,g=S=>a[S<0?0:S>=u?u-1:S],x=g(h-1),m=g(h),f=g(h+1),y=g(h+2);return Math.max(-e,Math.min(e,.5*(2*m+(f-x)*p+(2*x-5*m+4*f-y)*p*p+(3*m-x-3*f+y)*p*p*p)))};for(let[c,u]of[[32,150],[16,120],[8,60]]){let d=Math.ceil(i/c),h=new Float64Array(d),p=[];for(let m=0;m<d;m++){let f=n.pts[Math.min(i-1,m*c)];p.push(f),h[m]=l(f.s)}a=h,o=c,r=p;let g=n.abierta?m=>m<0?0:m>=d?d-1:m:m=>(m+d)%d,x=p.map((m,f)=>[m.p[0]+m.r[0]*h[f],m.p[1]+m.r[1]*h[f],m.p[2]+m.r[2]*h[f]]);for(let m=0;m<u;m++)for(let f=0;f<d;f++){let y=p[f],S=0;if(!(y.loop||y.gap||y.malla)){let M=x[g(f-2)],_=x[g(f-1)],v=x[g(f+1)],A=x[g(f+2)];for(let b=0;b<3;b++)S+=((4*(_[b]+v[b])-M[b]-A[b])/6-y.p[b])*y.r[b];S=h[f]+(S-h[f])*1.25,S=S<-e?-e:S>e?e:S}h[f]=S;for(let M=0;M<3;M++)x[f][M]=y.p[M]+y.r[M]*S}}return l}function df(n,t,{gas:e=1,graba:i=0,max:s=75}={}){let r=Nr(n),a=[],o=[],l=0,c=0,u=0,d=-9,h=null;for(;!r.done&&r.t<s;){let p=Ta(n,r,t);p.gas*=e;let g=r.s,x=r.fell;if(Fu(n,r,p),r.fell!==x&&h==null&&(h=g),r.hit>2&&r.t-d>.3&&(c++,d=r.t,u=Math.max(u,r.hit)),o.length<n.cps.length&&r.sTot>=n.cps[o.length]&&o.push(Math.round(r.t*100)/100),i&&(l+=zs,l>=1/30&&(l-=1/30,a.push([Math.round(r.p[0]*100)/100,Math.round(r.p[1]*100)/100,Math.round(r.p[2]*100)/100,...r.q.map(m=>Math.round(m*1e3)/1e3)]))),r.fell>2)break}return{t:r.done?Math.round(r.t*100)/100:99,golpes:c,peor:u,caidas:r.fell,cae:h,cp:o,ghost:a}}function pf(n){let t=ff(n,3),e=null,i=null;for(let[o,l]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(e&&l<1)break;let c=Ba(n,d=>t(d)*o,l),u=df(n,c,{max:e?e.t:75});u.caidas||u.golpes||e&&u.t>=e.t||(e=u,i=[o,l])}let[s,r]=i||[0,.8],a=df(n,Ba(n,o=>t(o)*s,r),{graba:1});return{t:a.t,cp:a.cp,ghost:a.ghost,golpes:a.golpes,caidas:a.caidas,cae:a.cae,f:s,k:r}}var dg=n=>[["\u{1F48E}",n],["\u{1F947}",Math.ceil(n*10.6)/10],["\u{1F948}",Math.ceil(n*11.7)/10],["\u{1F949}",Math.ceil(n*13.5)/10]];function*fg(n,{tema:t,largo:e,pide:i={},resto:s}={}){let r=Zb(n),a=Object.values(i).reduce((u,d)=>u+Math.max(0,d),0),o=Object.entries(i).reduce((u,[d,h])=>u+Math.max(0,h)*hg[d],0),l=Math.max(35,12+o/40);t||=Bi[Math.floor(r()*Bi.length)];let c=Uo(t,r);for(let u=0;u<500;u++){let d=rw(r,e||(s==="curvas"?1750:1500)+r()*(a?300:750),{pide:i,resto:s});if(yield u,!d)continue;let h=Us(d.layout,d.y0),p=df(h,Ba(h,()=>0,.72),{gas:.8,max:l*1.75});if(yield u,p.caidas||p.golpes>1||p.t>l*1.72)continue;let g=pf(h);if(!(g.caidas||g.golpes||g.t<(a||s==="curvas"?18:21)||g.t>l))return{semilla:n,nombre:c,tema:t,layout:d.layout,y0:d.y0,plan:d.plan,casa:g,intentos:u+1}}return null}var Ou={};Xp(Ou,{aEnlace:()=>Mf,borraMapa:()=>vf,borraRecord:()=>Af,borrador:()=>Ws,deEnlace:()=>yf,desempaca:()=>Ag,empaca:()=>gg,firma:()=>Pn,guardaMapa:()=>La,leeRecord:()=>Oo,limpiaPiezas:()=>Uu,mapa:()=>xf,mapas:()=>Ti,ponRecord:()=>gf});var mf=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},Ra=(n,t)=>{try{return localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}},Da=n=>{try{localStorage.removeItem(n)}catch{}},aw=24,Pn=n=>"ca.record."+(()=>{let t=7;for(let e of JSON.stringify([n,te]))t=t*31+e.charCodeAt(0)|0;return(t>>>0).toString(36)})();function gg(n){if(!n||!n.length)return"";let t=new Int16Array(n.length*7);n.forEach((s,r)=>{for(let a=0;a<7;a++)t[r*7+a]=Math.max(-32767,Math.min(32767,Math.round(s[a]*(a<3?30:32767))))});let e=new Uint8Array(t.buffer),i="";for(let s=0;s<e.length;s+=8192)i+=String.fromCharCode(...e.subarray(s,s+8192));return btoa(i)}function Ag(n){if(!n)return null;if(Array.isArray(n))return n;try{let t=Uint8Array.from(atob(n),s=>s.charCodeAt(0)),e=new Int16Array(t.buffer,0,t.length>>1),i=[];for(let s=0;s+6<e.length;s+=7)i.push([e[s]/30,e[s+1]/30,e[s+2]/30,e[s+3]/32767,e[s+4]/32767,e[s+5]/32767,e[s+6]/32767]);return i}catch{return null}}function Oo(n,t=!0){let e=mf(n,null);return!e||!(e.t>0)?null:{t:e.t,name:String(e.name||""),cp:e.cp,cuando:e.cuando||0,ghost:t?Ag(e.g??e.ghost):null}}function gf(n,t){let e={t:t.t,name:t.name,cp:t.cp,cuando:Date.now(),g:gg(t.ghost)};for(let i=0;i<6;i++){if(Ra(n,e))return!0;if(!lw(n))break}return Ra(n,{...e,g:""})}var Af=n=>Da(n),Ti=()=>{let n=mf("ca.mapas",[]);return Array.isArray(n)?n.filter(t=>t&&t.id&&Array.isArray(t.layout)&&t.casa?.t>0):[]},xf=n=>Ti().find(t=>t.id===n)||null,ow=()=>Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);function La(n,t){let e=Ti(),i=e.findIndex(l=>n.id?l.id===n.id:Pn(l.layout)===Pn(n.layout)),s=i>=0?e[i]:null,r=n.casa,a={id:s?.id||n.id||ow(),nombre:n.nombre,tema:n.tema,semilla:n.semilla||1,layout:n.layout,y0:n.y0,plan:n.plan,...n.piezas?{piezas:n.piezas}:{},casa:{t:r.t,cp:r.cp,f:r.f,k:r.k,...r.humano?{humano:1}:{}},como:s&&s.como!=="azar"&&t==="azar"?s.como:t,cuando:Date.now()};s&&e.splice(i,1),e.unshift(a);let o=e.filter(l=>l.como==="azar");for(let l of o.slice(aw))e.splice(e.indexOf(l),1),Da(Pn(l.layout));for(let l=0;l<6;l++){if(Ra("ca.mapas",e))return a.id;let c=e.filter(u=>u.como==="azar"&&u!==a).pop();if(!c)return null;e.splice(e.indexOf(c),1),Da(Pn(c.layout))}return null}function vf(n){let t=Ti(),e=t.find(i=>i.id===n);e&&(Da(Pn(e.layout)),Ra("ca.mapas",t.filter(i=>i!==e)))}function lw(n){let t=Ti(),e=t.filter(i=>i.como==="azar"&&Pn(i.layout)!==n).pop();return e?(Da(Pn(e.layout)),Ra("ca.mapas",t.filter(i=>i!==e)),!0):!1}var Ws=n=>n===void 0?mf("ca.borrador",null):n?Ra("ca.borrador",n):Da("ca.borrador"),cw=n=>btoa(String.fromCharCode(...new TextEncoder().encode(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),uw=n=>new TextDecoder().decode(Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0))),Mf=n=>cw(JSON.stringify({v:1,n:n.nombre,t:n.tema,s:n.semilla||1,p:n.piezas,...n.casa?.humano?{h:n.casa.t}:{}})),Js=(n,t,e)=>typeof n=="number"&&isFinite(n)&&n>=t&&n<=e,pg={S:[3,260],R:[20,80],G:[8,70],L:[40,200],C:[36,160],O:[20,34],T:[90,320]},mg={turbo:[0,1],dy:[-46,46],baches:[0,9],alto:[0,2],peralte:[0,45]};function hw(n){if(!Array.isArray(n)||!pg[n[0]]||!Js(n[1],...pg[n[0]]))return null;let t=n[0],e=i=>{let s={};if(i&&typeof i=="object")for(let r in mg)Js(i[r],...mg[r])&&i[r]&&(s[r]=i[r]);return s};return t==="S"?["S",n[1],e(n[2])]:t==="C"?Js(n[2],-760,760)?["C",n[1],n[2],e(n[3])]:null:t==="T"?Js(n[2],-2,2)&&n[2]&&Js(n[3],6,12)?["T",n[1],n[2],n[3]]:null:t==="O"?Math.abs(n[2])===27?["O",n[1],n[2]]:null:Js(n[2],-12,4)?[t,n[1],n[2]]:null}function Uu(n){if(!Array.isArray(n)||!n.length||n.length>ks.piezas)return null;let t=[];for(let e of n){if(!e||!Object.hasOwn(Vs,e.k)&&!/^(rapida|media)$/.test(e.k))return null;if(e.z){let i=Array.isArray(e.z)&&e.z.length<9?e.z.map(hw):[null];if(i.includes(null))return null;t.push({k:e.k,z:i,lado:e.lado===-1?-1:1})}else if(Vs[e.k])t.push(Fo(e.k,e));else return null}return t}function yf(n){try{let t=JSON.parse(uw(n)),e=Uu(t.p);return e?{nombre:String(t.n||"Mapa").slice(0,24),tema:Bi.includes(t.t)?t.t:"valle",semilla:Js(t.s,1,2**31)?Math.floor(t.s):1,piezas:e,humano:Js(t.h,5,300)?{t:t.h,cp:null}:null}:null}catch{return null}}var xg=`(()=>{var mt=Math.PI/180,J=a=>a*a*a*(a*(6*a-15)+10),_=(a,t,o)=>a<t?t:a>o?o:a,N=(a,t,o=1)=>[a[0]+t[0]*o,a[1]+t[1]*o,a[2]+t[2]*o],ot=(a,t)=>[a[0]-t[0],a[1]-t[1],a[2]-t[2]],A=(a,t)=>a[0]*t[0]+a[1]*t[1]+a[2]*t[2],tt=(a,t)=>[a[1]*t[2]-a[2]*t[1],a[2]*t[0]-a[0]*t[2],a[0]*t[1]-a[1]*t[0]],H=a=>{let t=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/t,a[1]/t,a[2]/t]},Zt=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function $(a,t,o=[0,t,0],e=0){let i=[],r=[],s=o,p=e,n=0,h=l=>[Math.sin(l),0,Math.cos(l)],u=l=>[-Math.cos(l),0,Math.sin(l)],b=(l,f)=>i.push({p:l,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,pz:n,...f});return a.forEach(([l,f,M,g],x)=>{if(r.push(i.length),n=x,l==="S"||l==="R"||l==="G"||l==="L"){let d=(l==="S"?M:{})||{},S=l==="S"?d.dy||0:M,m=Math.max(3,f),c=a[x-1],v=l==="G"?(2*c[2]/c[1]-S/m)*m/Math.PI:0,z=Math.max(2,Math.round(m/1.5)),w=s,y=h(p);for(let C=0;C<z;C++){let I=C/z,E=l==="R"?S*I*I:l==="L"?S*(2*I-I*I):l==="G"?S*I+Math.sin(Math.PI*I)*v:S*J(I);d.baches&&(E+=d.alto*.5*(1-Math.cos(2*Math.PI*d.baches*I))*J(_(Math.min(I,1-I)*d.baches,0,1))),b(N(N(w,y,m*I),[0,1,0],E),{gap:l==="G"?1:0,boost:d.turbo||0,rampa:l==="R"||l==="L"?1:0,malla:l==="G"||l==="L"&&m*I<84||l==="R"&&I>.7?1:0})}s=N(N(w,y,m),[0,1,0],S)}else if(l==="C"){let d=g||{},S=.24,m=M*mt,c=Math.sign(m),v=Math.abs(m)*f/(1-S),z=Math.round(v/1.5),w=v/z,y=6,C=s[1],I=T=>_(Math.min(T,1-T)/S,0,1)/f,E=s,G=p;for(let T=0;T<z;T++){let R=T/z;b([E[0],C+(d.dy||0)*J(R),E[2]],{boost:d.turbo||0,bank:c*(d.peralte||0)*mt*J(_(Math.min(R,1-R)/.3,0,1))});for(let D=0;D<y;D++){let k=(T+(D+.5)/y)/z,P=c*I(k)*w/y;G-=P/2,E=N(E,h(G),w/y),G-=P/2}}p=G,s=[E[0],C+(d.dy||0),E[2]]}else if(l==="O"){let d=f,S=.2,m=2*Math.PI*d/(1-S),c=Math.round(m/1.5),v=m/c,z=6,w=h(p),y=u(p),C=T=>_(Math.min(T,1-T)/S,0,1)/d,I=0,E=0,G=0;for(let T=0;T<c;T++){let R=T/c,D=M*J(R);b(N(N(N(s,w,I),[0,1,0],E),y,D),{up:H(N([-w[0]*Math.sin(G),0,-w[2]*Math.sin(G)],[0,1,0],Math.cos(G))),loop:1});for(let k=0;k<z;k++){let P=C((T+(k+.5)/z)/c)*v/z;G+=P/2,I+=Math.cos(G)*v/z,E+=Math.sin(G)*v/z,G+=P/2}}s=N(N(N(s,w,I),[0,1,0],E),y,M)}else if(l==="T"){let d=f,S=g,m=.3,c=h(p),v=u(p),z=Math.sign(M),w=Math.abs(M)*2*Math.PI,y=k=>J(_(Math.min(k,1-k)/m,0,1))/(1-m),C=0,I=0,E=[0],G=400;for(let k=0;k<G;k++){let P=y((k+.5)/G)*w/G;C+=P,E.push(C),I+=Math.hypot(d/G,S*P)}let T=Math.round(I/1.5),R=0,D=0;for(let k=0;k<T;k++){for(;R<G-1;){let Y=Math.hypot(d/G,S*(E[R+1]-E[R]));if(D+Y>I*k/T)break;D+=Y,R++}let P=Math.hypot(d/G,S*(E[R+1]-E[R])),F=_((I*k/T-D)/P,0,1),B=(R+F)/G*d,nt=(E[R]+(E[R+1]-E[R])*F)*w/C,V=Math.sin(nt)*z,U=Math.cos(nt);b(N(N(N(s,c,B),[0,1,0],S*(1-U)),v,S*V),{up:H(N([-v[0]*V,0,-v[2]*V],[0,1,0],U)),loop:1,roll:1})}s=N(s,c,d)}}),{pts:i,p:s,yaw:p,bordes:r}}function Xt(a,t,o,e,i,r,s=10.5+2,p=46){let{pts:n,N:h,length:u}=a,b=s*s;for(let l=0;l<h;l+=2){let f=n[l],M=f.p[0]-t,g=f.p[2]-o;if(M*M+g*g>b)continue;let x=Math.abs(f.s-r);if(a.abierta||(x=Math.min(x,u-x)),x>p&&i>f.p[1]-2.6&&e<f.p[1]+7)return!0}return!1}function st(a=Zt,t=14){a=a.map(l=>l.map(f=>typeof f=="object"?{...f}:f));let o=a.some(l=>l[2]&&l[2].meta);if(!o){let l=a.findIndex(x=>x[2]&&x[2].x),f=a.findIndex(x=>x[2]&&x[2].y),M=a.findIndex(x=>x[2]&&x[2].cierra),g=a.reduce((x,d)=>x+(d[0]==="C"?d[2]:0),0);if(Math.abs(g)!==360)throw new Error("el circuito gira "+g+"\\xB0");if(l>=0&&f>=0){let x=d=>a.slice(0,d).reduce((S,m)=>S-(m[0]==="C"?m[2]*mt:0),0);for(let d=0;d<3;d++){let S=$(a,t).p,m=x(l),c=x(f),v=Math.sin(m)*Math.cos(c)-Math.sin(c)*Math.cos(m);a[l][1]+=(-S[0]*Math.cos(c)+S[2]*Math.sin(c))/v,a[f][1]+=(-Math.sin(m)*S[2]+Math.cos(m)*S[0])/v}M>=0&&(a[M][2].dy=(a[M][2].dy||0)+t-$(a,t).p[1])}}let{pts:e,p:i,bordes:r}=$(a,t),s=e.length,p=o?l=>e[l<0?0:l>=s?s-1:l]:l=>e[(l+s)%s],n=0;e.forEach((l,f)=>{l.t=H(ot(p(f+1).p,p(f-1).p));let M=l.up||[0,1,0];if(M=H(N(M,l.t,-A(M,l.t))),l.bank){let g=tt(l.t,M);M=H(N([M[0]*Math.cos(l.bank),M[1]*Math.cos(l.bank),M[2]*Math.cos(l.bank)],g,Math.sin(l.bank)))}l.up=M,l.r=H(tt(l.t,M)),l.s=n,l.len=Math.hypot(...ot(p(f+1).p,l.p))||1.5,n+=l.len}),e.forEach((l,f)=>{let M=p(f-1),g=p(f+1),x=M.len+l.len,d=ot(g.t,M.t);l.kr=A(d,l.r)/x,l.ku=A(d,l.up)/x,l.tw=A(ot(g.r,M.r),l.up)/x});let h=a.findIndex(l=>l[2]&&l[2].meta),u={pts:e,length:n,N:s,layout:a,bordes:r,abierta:o,y0:t,error:o?0:Math.hypot(...ot(i,[0,t,0]))};u.s0=o?26:6,u.meta=o?e[r[h]].s:n;let b=Math.max(2,Math.min(4,Math.round((u.meta-u.s0)/850)));u.cps=[];for(let l=1;l<=b;l++){let f=u.s0+(u.meta-u.s0)*l/(b+1),M=e.findIndex(g=>g.s>=f);for(let g=0;g<200;g++){let x=[e[M+g],e[M-g]].find(d=>d&&!d.gap&&!d.loop&&!d.rampa&&!d.malla&&d.s>80&&d.s<u.meta-80&&!Xt(u,d.p[0],d.p[2],d.p[1]-1,d.p[1]+14,d.s,25,60));if(x){u.cps.push(x.s);break}}}return u.cps=u.cps.filter((l,f,M)=>!f||l-M[f-1]>120),u}var Mt=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0});function It(a,t,o,e){let{pts:i,N:r}=a,s=i[t],p=i[t+1<r?t+1:a.abierta?r-1:0],n=s.len,h=o*o,u=h*o,b=2*u-3*h+1,l=(u-2*h+o)*n,f=3*h-2*u,M=(u-h)*n,g=1-o,x=e.p,d=e.t,S=e.up,m=e.r;x[0]=s.p[0]*b+s.t[0]*l+p.p[0]*f+p.t[0]*M,x[1]=s.p[1]*b+s.t[1]*l+p.p[1]*f+p.t[1]*M,x[2]=s.p[2]*b+s.t[2]*l+p.p[2]*f+p.t[2]*M;let c=s.t[0]*g+p.t[0]*o,v=s.t[1]*g+p.t[1]*o,z=s.t[2]*g+p.t[2]*o,w=1/(Math.sqrt(c*c+v*v+z*z)||1);d[0]=c*w,d[1]=v*w,d[2]=z*w,c=s.up[0]*g+p.up[0]*o,v=s.up[1]*g+p.up[1]*o,z=s.up[2]*g+p.up[2]*o;let y=c*d[0]+v*d[1]+z*d[2];c-=d[0]*y,v-=d[1]*y,z-=d[2]*y,w=1/(Math.sqrt(c*c+v*v+z*z)||1),S[0]=c*w,S[1]=v*w,S[2]=z*w,m[0]=d[1]*S[2]-d[2]*S[1],m[1]=d[2]*S[0]-d[0]*S[2],m[2]=d[0]*S[1]-d[1]*S[0];let C=e.n;return C[0]=S[0],C[1]=S[1],C[2]=S[2],e.i=t,e.k=o,e.s=s.s+n*o,e.d=e.h=0,e.kr=s.kr*g+p.kr*o,e.ku=s.ku*g+p.ku*o,e.tw=s.tw*g+p.tw*o,e.gap=s.gap,e.boost=s.boost,e.loop=s.loop,e.rampa=s.rampa,e.malla=s.malla,e.roll=s.roll,e}function lt(a,t,o=Mt()){let{pts:e,N:i,length:r}=a;t=a.abierta?_(t,0,r-.01):(t%r+r)%r;let s=Math.min(i-1,Math.floor(t/r*i));for(;s>0&&e[s].s>t;)s--;for(;s<i-1&&e[s+1].s<=t;)s++;return It(a,s,Math.min(1,(t-e[s].s)/e[s].len),o)}function rt(a,t,o,e=Mt()){let{pts:i,N:r,abierta:s}=a,p=o|0,n,h,u,b,l,f=0,M=0;for(let w=0;w<80;w++){if(n=i[p],h=i[p+1<r?p+1:s?r-1:0],u=t[0]-h.p[0],b=t[1]-h.p[1],l=t[2]-h.p[2],M=u*h.t[0]+b*h.t[1]+l*h.t[2],M>0){if(s&&p>=r-2){f=1,M=0;break}p=p+1<r?p+1:0;continue}if(u=t[0]-n.p[0],b=t[1]-n.p[1],l=t[2]-n.p[2],f=u*n.t[0]+b*n.t[1]+l*n.t[2],f<0){if(s&&p<=0){f=0,M=-1;break}if(p=p>0?p-1:r-1,w>40)break;continue}break}let g=f/(f-M||1);It(a,p,g>=0?Math.min(g,1):0,e);let x=t[0]-e.p[0],d=t[1]-e.p[1],S=t[2]-e.p[2],m=e.r,c=e.up,v=e.t;e.d=x*m[0]+d*m[1]+S*m[2],e.h=x*c[0]+d*c[1]+S*c[2];let z=-e.d*e.tw/Math.max(.4,1-e.kr*e.d);if(Math.abs(z)>1e-5){u=c[0]+v[0]*z,b=c[1]+v[1]*z,l=c[2]+v[2]*z;let w=1/Math.sqrt(u*u+b*b+l*l);e.n[0]=u*w,e.n[1]=b*w,e.n[2]=l*w}return e}var bt=Mt;var it=a=>t=>{let o=a.length-1;if(t<=a[0][0])return a[0][1];if(t>=a[o][0])return a[o][1];for(o=1;t>a[o][0];)o++;let[e,i]=a[o-1],[r,s]=a[o];return i+(s-i)*(t-e)/(r-e)},Lt=a=>t=>{let o=a.length-1;for(;o&&t<a[o][0];)o--;return a[o][1]},j={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},Yt=it(j.lado),Et=it(j.gira),_t=Lt(j.motor),Jt=Lt(j.pared),$t=it(j.atras),ta=it(j.carga),gt=3.6,aa=(a,t)=>a>t?t:a<-t?-t:a,ea=a=>ta(1-Math.max(0,j.extiende-a/j.muelle)/j.recorre),pt=a=>2*j.palanca*Et(a*gt)/(4*j.palanca*j.palanca*j.par*j.rigidez)*Math.sin(Math.min(1,a/j.despacio)*Math.PI/2),ct=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function oa(a,t,o,e,i,r){let s=(a.reversa?e:o)>.1;if(a.espera>0&&(a.espera-=r),!i||a.espera>0)a.rpm+=(s?6e3:-3e3)*r;else{let p=Math.abs(t)*j.rel[1];if(a.modo===2?s&&t<3&&t>-2?a.rpm+=1e4*r:(a.rpm-=4e3*r,a.rpm<=p&&(a.rpm=p,a.modo=0)):(a.embrague=a.traza&&s?Math.min(1.15,a.embrague+(1.15-a.embrague)*.3*r):1,p=!a.reversa==!a.marcha?0:Math.abs(t)*a.embrague*j.rel[a.marcha],p<=a.rpm?(a.rpm-=(s?a.traza?3e3:17e3:4e3)*r,a.rpm<p&&(a.modo=0)):(a.rpm+=11500*r,a.rpm>p&&(a.modo=0)),s&&!a.reversa&&!a.modo&&t>-2&&t<3&&(a.modo=2,a.marcha||(a.marcha=1,a.espera=.025))),a.modo<2){let n=h=>{a.marcha=h,a.modo=1,a.espera=.025};a.reversa?a.marcha&&(a.modo=1,a.rpm<1e3&&n(0)):a.marcha?p>j.sube[a.marcha]*j.rpm?n(a.marcha+1):a.marcha>1&&p<j.baja[a.marcha]*j.rpm&&n(a.marcha-1):(a.modo=1,a.rpm<1e3&&n(1))}}a.rpm=a.rpm<0?0:a.rpm>j.rpm?j.rpm:a.rpm}var Q=[0,0,0];function vt(a,t,o,e,i,r,s,p,n,h=1,u=1){let b=p[0]+p[1]+p[2]+p[3]>0;if(oa(a,t,r,s,b,n),Q[0]=Q[1]=Q[2]=0,!b)return a.traza=0,a.exige=0,a.frenoF=0,Q;let l=t*gt,f=Math.hypot(t,o),M=Yt(l),g=i*Math.asin(1/(Math.abs(t)*j.dir1+j.dir0)),x=Math.cos(g),d=Math.sin(g),S=0,m=0,c=0,v=0,z=0,w=0,y=0,C=0;for(let F=0;F<4;F++){if(!(p[F]>0)){a.desl[F]=0;continue}let B=F<2,nt=B?o*x-t*d:o,V=-j.rigidez*nt,U=M*h*ea(p[F])*(a.desl[F]?j.desliza*(s>.1?j.bloquea:1):1),Y=V;a.desl[F]=0,Math.abs(V)>U&&(a.desl[F]=S=1,Y=(1-j.sobra)*(V>0?U:-U)+j.sobra*V),U>0&&(z=Math.max(z,Math.abs(V)/U)),y+=B?Y*x:Y,B&&(w-=Y*d)}let I=f<.7?0:f<j.despacio?Math.sin(f/j.despacio*Math.PI/2):1,E=a.reversa?-1:1;for(let F of[j.palanca,-j.palanca]){let B=-j.rigidez*(o+e*F);Math.abs(B)>M&&(m+=2*Math.abs(B),c+=2*M,v=1),C+=2*F*(j.par*B+(F>0?E*I*i*Et(l):0))}s>.1&&t<j.vReversa&&Math.abs(o)<2&&(a.reversa=1),r>.1&&(t>0||Math.abs(o)>2)&&(a.reversa=0),r<.1&&s<.1&&(a.reversa=t>0||Math.abs(t)<2?0:1),t>0&&a.turboT>0&&(a.reversa=0);let G=c?aa((m-c)/c,1):0,T=a.reversa?$t(l):_t(l),R=a.modo===1?0:G*j.patina+(1-G)*T;w+=(a.turboT>0?j.turbo*T:0)*u+(a.reversa?-s:r)*R*u;let D=0,k=Math.abs(t),P=t>0?s:r>.1?r:0;if(P>0&&k>0&&!(a.reversa&&t<=0&&!r)){D=(j.freno1*k+j.freno0)*P;for(let B of a.desl)B&&(D*=j.porRueda);let F=(t>0?j.freno:j.frenoAtras)*(S?2:1);D>F&&(D=F,v=1,a.desl[0]=a.desl[1]=a.desl[2]=a.desl[3]=1),D=Math.min(D,k/n),w-=Math.sign(t)*D*u}return a.traza=v,a.exige=z,a.frenoF=D,Q[0]=w,Q[1]=y,Q[2]=C*j.inercia,Q}function Gt(a,t,o,e){if(t<.001)return 0;let i=0;return(a.reversa?e:o)<.001&&(i+=j.suelto0/t+j.suelto1),a.paredT>0&&(i+=Jt(t*gt)/t),i}var xt=1/240,at=30,ra=25,L={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},O=(a,t,o)=>a<t?t:a>o?o:a,na=(a,t,o)=>a+(t-a)*o,Tt=[[1,1],[-1,1],[1,-1],[-1,-1]],Nt=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],sa=L.hc+at/(4*L.k+1);function Dt(a,t=a.s0??6,o=0){let e={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:t,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:ct(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:t,v:30},segT:0,q2:null,T:bt(),W:bt()};return St(a,e,t,0,o),e}function St(a,t,o,e,i){let r=lt(a,o);for(let s=0;s<3;s++)t.p[s]=r.p[s]+r.r[s]*e+r.up[s]*L.hc,t.v[s]=r.t[s]*i,t.w[s]=0;t.f=r.t.slice(),t.u=r.up.slice(),t.l=tt(t.u,t.f),t.q=la(t.l,t.u,t.f),t.i=r.i,t.s=o,t.d=e,t.n=r.up.slice(),t.np=null,t.suelo=4,t.air=!1,t.airT=0,t.dr=t.drOn=0,t.boostT=0,t.st=0,t.vel=i,t.fuera=t.volcado=t.parado=0,t.comp=[.06,.06,.06,.06],t.sTot=t.sTot??o,t.q2=r,t.aireG=0,t.e=ct();for(let s of[2,3,4,5])i*j.rel[s-1]>j.sube[s-1]*j.rpm&&(t.e.marcha=s);t.e.rpm=i*j.rel[t.e.marcha],t.marcha=t.e.marcha,t.cambio=0}function la(a,t,o){let e=a[0]+t[1]+o[2],i,r,s,p,n;return e>0?(n=.5/Math.sqrt(e+1),p=.25/n,i=(t[2]-o[1])*n,r=(o[0]-a[2])*n,s=(a[1]-t[0])*n):a[0]>t[1]&&a[0]>o[2]?(n=2*Math.sqrt(1+a[0]-t[1]-o[2]),p=(t[2]-o[1])/n,i=.25*n,r=(t[0]+a[1])/n,s=(o[0]+a[2])/n):t[1]>o[2]?(n=2*Math.sqrt(1+t[1]-a[0]-o[2]),p=(o[0]-a[2])/n,i=(t[0]+a[1])/n,r=.25*n,s=(o[1]+t[2])/n):(n=2*Math.sqrt(1+o[2]-a[0]-t[1]),p=(a[1]-t[0])/n,i=(o[0]+a[2])/n,r=(o[1]+t[2])/n,s=.25*n),[i,r,s,p]}function At(a){let[t,o,e,i]=a.q;a.l[0]=1-2*(o*o+e*e),a.l[1]=2*(t*o+i*e),a.l[2]=2*(t*e-i*o),a.u[0]=2*(t*o-i*e),a.u[1]=1-2*(t*t+e*e),a.u[2]=2*(o*e+i*t),a.f[0]=2*(t*e+i*o),a.f[1]=2*(o*e-i*t),a.f[2]=1-2*(t*t+o*o)}function Rt(a,t,o,e){let[i,r,s,p]=a.q,n=t/2,h=o/2,u=e/2,b=i+n*p+h*s-u*r,l=r+h*p+u*i-n*s,f=s+u*p+n*r-h*i,M=p-n*i-h*r-u*s,g=1/Math.hypot(b,l,f,M);a.q[0]=b*g,a.q[1]=l*g,a.q[2]=f*g,a.q[3]=M*g}function ia(a,t,o,e){let i=(t*a.l[0]+o*a.l[1]+e*a.l[2])/L.Ix,r=(t*a.u[0]+o*a.u[1]+e*a.u[2])/L.Iy,s=(t*a.f[0]+o*a.f[1]+e*a.f[2])/L.Iz;a.w[0]+=i*a.l[0]+r*a.u[0]+s*a.f[0],a.w[1]+=i*a.l[1]+r*a.u[1]+s*a.f[1],a.w[2]+=i*a.l[2]+r*a.u[2]+s*a.f[2]}function Z(a,t,o,e,i,r=1){a.v[0]+=o,a.v[1]+=e,a.v[2]+=i,ia(a,(t[1]*i-t[2]*e)*r,(t[2]*o-t[0]*i)*r,(t[0]*e-t[1]*o)*r)}function ht(a,t,o){let e=a.w[0]+a.wt[0],i=a.w[1]+a.wt[1],r=a.w[2]+a.wt[2];return(a.v[0]+i*t[2]-r*t[1])*o[0]+(a.v[1]+r*t[0]-e*t[2])*o[1]+(a.v[2]+e*t[1]-i*t[0])*o[2]}function wt(a,t,o){let e=t[1]*o[2]-t[2]*o[1],i=t[2]*o[0]-t[0]*o[2],r=t[0]*o[1]-t[1]*o[0],s=e*a.l[0]+i*a.l[1]+r*a.l[2],p=e*a.u[0]+i*a.u[1]+r*a.u[2],n=e*a.f[0]+i*a.f[1]+r*a.f[2];return 1+s*s/L.Ix+p*p/L.Iy+n*n/L.Iz}var jt=(a,t,o,e)=>[a.l[0]*t+a.u[0]*o+a.f[0]*e,a.l[1]*t+a.u[1]*o+a.f[1]*e,a.l[2]*t+a.u[2]*o+a.f[2]*e],kt=(a,t,o)=>a<t?0:a>o?1:1-Math.cos((a-t)/(o-t)*Math.PI/2),W=10.5,q=[0,0,0];function Ot(a,t,o,e=xt){if(t.done)return;W=a.half||10.5,t.t+=e,t.hit=0,t.landed=0,t.raspa=Math.max(0,t.raspa-e*8);let i=O(+o.steer||0,-1,1),r=j.volante*e;t.st+=O(i-t.st,-r,r),t.gas=o.gas,t.brake=o.brake,At(t);let s=rt(a,t.p,t.i,t.T);t.i=s.i,t.q2=s,t.h=s.h,t.d=s.d;let p=s.s-t.s;a.abierta||(p<-a.length/2&&(p+=a.length),p>a.length/2&&(p-=a.length)),t.s=s.s,t.sTot+=p;let n=s.n,h=t.suelo>=2;t.n=n;let u=0;if(t.wt[0]=t.wt[1]=t.wt[2]=0,h&&t.np){let m=t.np[1]*n[2]-t.np[2]*n[1],c=t.np[2]*n[0]-t.np[0]*n[2],v=t.np[0]*n[1]-t.np[1]*n[0],z=A(t.np,n);if(Math.abs(m)+Math.abs(c)+Math.abs(v)>1e-9&&z>.5){let w=1/(1+z),y=E=>{let G=c*E[2]-v*E[1],T=v*E[0]-m*E[2],R=m*E[1]-c*E[0];return[E[0]+G+w*(c*R-v*T),E[1]+T+w*(v*G-m*R),E[2]+R+w*(m*T-c*G)]},C=y(t.v);u=((C[0]-t.v[0])*n[0]+(C[1]-t.v[1])*n[1]+(C[2]-t.v[2])*n[2])/e,t.v=C,t.w=y(t.w),Rt(t,m,c,v),At(t),t.wt[0]=m/e,t.wt[1]=c/e,t.wt[2]=v/e;let I=-O(u,-1e9,L.cargaMax)*e;t.v[0]+=n[0]*I,t.v[1]+=n[1]*I,t.v[2]+=n[2]*I}}if(t.nc=u,t.np=h?[n[0],n[1],n[2]]:null,s.loop&&h){let m=-at*n[1],c=.35;t.v[0]+=n[0]*(m*(1-c)-12)*e,t.v[1]+=(-at*c+n[1]*(m*(1-c)-12))*e,t.v[2]+=n[2]*(m*(1-c)-12)*e}else t.v[1]-=(t.suelo?at:ra)*e;t.vel=Math.hypot(t.v[0],t.v[1],t.v[2]);let b=0,l=[],f=t.comp.slice();for(let m=0;m<4;m++){let c=jt(t,Tt[m][0]*L.via,0,Tt[m][1]*L.a);q[0]=t.p[0]+c[0],q[1]=t.p[1]+c[1],q[2]=t.p[2]+c[2];let v=rt(a,q,t.i,t.W),z=A(t.u,v.n),w=-1;if(!v.gap&&Math.abs(v.d)<W+.4&&v.h>-.9&&z>.35&&(w=sa-v.h/z),w>0){b++;let y=ht(t,c,v.n),C=Math.max(0,L.k*Math.min(w,L.tope)+L.k3*Math.pow(Math.min(w,L.tope),3)*.5-(y<0?L.cb:L.cr)*y);Z(t,c,v.n[0]*C*e,v.n[1]*C*e,v.n[2]*C*e),t.carga[m]+=(C-t.carga[m])*Math.min(1,e*45),w>L.tope&&l.push([c,v.n.slice(),w-L.tope,wt(t,c,v.n)])}else t.carga[m]*=Math.max(0,1-e*30);t.toca[m]=w>0?1:0,t.comp[m]=O(w,-.06,L.tope+.02)}let M=t.air;t.suelo=b,t.air=b===0,t.air&&(t.airT+=e),b>=1?ha(t,o,s,e):ua(t,o,e);let g=Math.min(1,Gt(t.e,t.vel,o.gas,o.brake)*e);t.v[0]-=t.v[0]*g,t.v[1]-=t.v[1]*g,t.v[2]-=t.v[2]*g,t.e.turboT=Math.max(0,t.e.turboT-e),t.e.paredT=Math.max(0,t.e.paredT-e),t.boostT=t.e.turboT,M&&!t.air&&t.airT>.12&&(t.landed=Math.max(t.landed,-A(t.v,n)));let x=-A(t.v,n);for(let m=0;m<5&&l.length;m++)for(let[c,v,z,w]of l){let y=ht(t,c,v),C=Math.min(2.5,z*14);if(y<C){let I=(C-y)/w;Z(t,c,v[0]*I,v[1]*I,v[2]*I)}}l.length&&x>6&&(t.landed=Math.max(t.landed,x)),t.air||(t.airT=0),(A(t.u,n)<.75||t.air)&&fa(a,t,e),da(a,t,s,e);let d=Math.hypot(t.w[0],t.w[1],t.w[2]);if(d>9)for(let m=0;m<3;m++)t.w[m]*=9/d;for(let m=0;m<3;m++)t.p[m]+=t.v[m]*e;Rt(t,t.w[0]*e,t.w[1]*e,t.w[2]*e),ma(a,t,o,s,e);let S=a.meta??a.length;t.sTot>=S&&(t.done=!0,t.t-=(t.sTot-S)/Math.max(5,A(t.v,s.t)))}var pa=(a,t,o)=>{a.w[0]-=t[0]*o,a.w[1]-=t[1]*o,a.w[2]-=t[2]*o},Ft=[0,0,0,0];function ha(a,t,o,e){let i=o.n,r=a.e,s=A(a.f,i),p=H([a.f[0]-i[0]*s,a.f[1]-i[1]*s,a.f[2]-i[2]*s]),n=tt(p,i),h=A(a.v,p),u=A(a.v,n),b=-A(a.w,i),l=Math.hypot(h,u),f=t.brake>.1;o.boost&&Math.abs(o.d)<6&&h>0&&(r.turboT=j.turboT);for(let C=0;C<4;C++)Ft[C]=a.toca[C]?Math.max(.01,a.carga[C]):0;let M=o.loop?1:Math.abs(a.u[1]),g=vt(r,h,u,b,a.st,t.gas,t.brake,Ft,e,kt(M,.3,.7),kt(M,.4,.7)),x=g[0],d=g[1],S=g[2],m=pt(l);if(a.amax=Math.max(8,l*m),o.loop&&h>12){let C=Math.atan2(A(a.v,o.r),A(a.v,o.t));if(o.roll){let I=o.d*o.tw;d=O(l*l*(o.kr-I*o.tw/(1+I*I))+l*9*(O(a.st*.12-o.d*.03,-.22,.22)-C)+at*n[1]*.35,-170,170)}else d=O(l*l*o.kr+l*5*(O(a.st*.16-o.d*.012,-.2,.2)-C)+at*n[1]*.35,-90,90);S=O((d/l+6*Math.atan2(u,h)-b)*45,-40,40),a.amax=60}let c=-L.bajaD,v=-L.bajaF,z=x*e,w=d*e;Z(a,[i[0]*v,i[1]*v,i[2]*v],p[0]*z,p[1]*z,p[2]*z),Z(a,[i[0]*c,i[1]*c,i[2]*c],n[0]*w,n[1]*w,n[2]*w),pa(a,i,S*e);let y=r.desl[0]+r.desl[1]+r.desl[2]+r.desl[3]>1&&l>8?O(Math.abs(u)/7,0,1):0;a.frenoD=f?a.frenoD+e:0,a.beta=l>3?Math.atan2(u,h):0,a.giro=a.aireG=b,a.dr+=(y-a.dr)*Math.min(1,e*14),a.drOn=y>.15?1:0,a.patina[0]=a.patina[1]=o.loop?0:r.exige,a.delta+=(a.st*na(.46,.17,Math.min(1,l/60))-a.delta)*Math.min(1,e*30),a.marcha=Math.max(1,r.marcha),a.cambio=r.modo===1?1:0,a.rpm=r.rpm/j.rpm}function ua(a,t,o){let e=a.e;vt(e,a.vel,0,0,0,t.gas,t.brake,[0,0,0,0],o),a.marcha=Math.max(1,e.marcha),a.cambio=0,a.rpm=e.rpm/j.rpm;let i=A(a.w,a.l),r=-A(a.w,a.u),s=A(a.w,a.f),p=1,n=a.st;n*a.aireG>1e-4&&Math.abs(r)<3.14?r=a.aireG:(Math.abs(n)>.01&&Math.abs(a.aireG)>.001&&(p=3),a.aireG=r),t.brake>.01&&i>0&&(i=0);let h=p*(L.aire1+L.aire2*Math.hypot(i,r,s))*o;i-=i*h/L.Ix,r-=n*a.aireG>1e-4&&p===1?0:r*h/L.Iy,s-=s*h/L.Iz;for(let u=0;u<3;u++)a.w[u]=a.l[u]*i-a.u[u]*r+a.f[u]*s,a.v[u]*=1-L.aireV*o;a.frenoD=t.brake>.1?a.frenoD+o:0,a.giro=r,a.dr=Math.max(0,a.dr-o*2),a.drOn=0,a.patina[0]=a.patina[1]=0,a.beta=0}function fa(a,t,o){for(let[e,i]of Nt)for(let r of[-.28,.55]){let s=jt(t,e*.85,r,i);q[0]=t.p[0]+s[0],q[1]=t.p[1]+s[1],q[2]=t.p[2]+s[2];let p=rt(a,q,t.i,t.W);if(p.gap||p.h>0||p.h<-1.1||Math.abs(p.d)>W+.3)continue;let n=ht(t,s,p.n),h=Math.min(3,-p.h*12);if(n>=h)continue;let u=(h-n)/wt(t,s,p.n);Z(t,s,p.n[0]*u,p.n[1]*u,p.n[2]*u,L.giroGolpe);let b=[t.v[0]-p.n[0]*n,t.v[1]-p.n[1]*n,t.v[2]-p.n[2]*n],l=Math.hypot(...b)||1,f=-Math.min(L.roceGolpe*u,l*.3)/l;Z(t,s,b[0]*f,b[1]*f,b[2]*f,L.giroGolpe),t.landed=Math.max(t.landed,-n),t.raspa=Math.max(t.raspa,.5)}}function da(a,t,o,e){if(o.gap&&!o.malla||Math.abs(o.d)<W-2.9||Math.abs(o.d)>W+.6)return;let i=W-.05;for(let r=0;r<2;r++)for(let[s,p]of Nt){let n=jt(t,s,-.1,p);q[0]=t.p[0]+n[0],q[1]=t.p[1]+n[1],q[2]=t.p[2]+n[2];let h=rt(a,q,t.i,t.W),u=Math.abs(h.d)-i;if(u<=0||u>2.6||h.gap&&!h.malla||h.h<(h.malla?-2:-.8)||h.h>(h.malla?7.5:2.6))continue;let b=-Math.sign(h.d),l=[h.r[0]*b,h.r[1]*b,h.r[2]*b],f=ht(t,n,l);if(!r){let M=Math.min(u,.5)*.25;for(let g=0;g<3;g++)t.p[g]+=l[g]*M}if(f<0){if(h.malla&&t.air){t.raspa=1,t.raspaLado=Math.sign(h.d);for(let d=0;d<3;d++)t.v[d]-=l[d]*f,t.w[d]*=.8;continue}let M=-f/wt(t,n,l);Z(t,n,l[0]*M,l[1]*M,l[2]*M,L.giroGolpe);let g=A(t.v,h.t),x=-Math.sign(g)*Math.min(Math.abs(g),L.roceGolpe*M);Z(t,n,h.t[0]*x,h.t[1]*x,h.t[2]*x,L.giroGolpe),h.malla||(t.e.paredT=j.paredT),-f>1.2&&(t.hit=Math.max(t.hit,-f)),t.raspa=1,t.raspaLado=Math.sign(h.d)}}}function ma(a,t,o,e,i){t.suelo===4&&!e.loop&&!e.gap&&!e.rampa&&Math.abs(t.d)<W-1.5&&t.v[0]*e.t[0]+t.v[1]*e.t[1]+t.v[2]*e.t[2]>12&&(t.segT+=i,t.segT>.25&&(t.segT=0,t.seguro={s:t.s,v:t.vel})),t.fuera=e.h<-4||Math.abs(e.d)>W+9||t.p[1]<-4.3?t.fuera+i:0,t.volcado=!t.air&&t.suelo<3||A(t.u,e.n)<.2&&e.h<1.6?t.volcado+i:0;let r=A(t.f,e.t);if(t.parado=(t.vel<2.5&&t.t>1.5||t.vel<14&&r<.4||r<-.3&&A(t.v,e.t)<-3)&&o.gas>.3&&!t.air?t.parado+i:0,t.parado>.7&&Math.abs(e.d)<W&&!e.loop&&!e.gap){let s=t.sTot;St(a,t,t.s,O(e.d,-W+3,W-3),16),t.sTot=s,t.recoloca=1}else(t.fuera>.3||t.volcado>1.3||t.parado>.7||t.airT>4.5)&&Ma(a,t)}function Ma(a,t){let o=Math.max(6,t.seguro.s-45),e=lt(a,o).i,i=O(t.seguro.v*.8,25,62);for(let p=0;p<110;p++){let n=a.pts[a.abierta?Math.min(e+p,a.N-1):(e+p)%a.N];if(n.gap||n.loop){i=Math.max(i,64);break}}let r=t.sTot-t.s,s=o-t.s;a.abierta||(s>a.length/2&&(s-=a.length),s<-a.length/2&&(s+=a.length)),St(a,t,o,0,i),t.sTot=r+(o-s)+s,t.fell++}function ft(a,t=()=>0,o=1){let e=a.N,i=a.abierta?n=>n<0?0:n>=e?e-1:n:n=>(n+e)%e,r=a.pts.map(n=>{let h=t(n.s);return[n.p[0]+n.r[0]*h,n.p[1]+n.r[1]*h,n.p[2]+n.r[2]*h]}),s=a.pts.map((n,h)=>{let b=r[i(h-5)],l=r[h],f=r[i(h+5)],M=H([l[0]-b[0],l[1]-b[1],l[2]-b[2]]),g=H([f[0]-l[0],f[1]-l[1],f[2]-l[2]]),x=(Math.hypot(l[0]-b[0],l[1]-b[1],l[2]-b[2])+Math.hypot(f[0]-l[0],f[1]-l[1],f[2]-l[2]))/2;return A([g[0]-M[0],g[1]-M[1],g[2]-M[2]],n.r)/x}),p=a.pts.map((n,h)=>{let u=Math.abs(s[h]);if(n.loop||n.gap||u<1e-4)return 150;let b=14;for(;b<150&&b*u<pt(b)*o*.97;)b++;return b});for(let n=0;n<2;n++)for(let h=e-1;h>=0;h--){let u=p[i(h+1)];p[h]=Math.min(p[h],Math.sqrt(u*u+80*a.pts[h].len))}return{d:a.pts.map(n=>t(n.s)),kap:s,vm:p}}function Pt(a,t,o){let e=Math.max(t.vel,8),i=6+e*.2,r=lt(a,t.s+i),s=r.i,p=o?o.d[s]:0,n=[r.p[0]+r.r[0]*p-t.p[0],r.p[1]+r.r[1]*p-t.p[1],r.p[2]+r.r[2]*p-t.p[2]],h=t.q2,u=tt(H(t.v[0]||t.v[1]||t.v[2]?t.v:t.f),h.n),b=Math.hypot(...n)||1,l=2*e*O(A(n,u)/b,-1,1)/b,f=O((l+(l-t.giro)*.7)/Math.max(.3,pt(e)),-1,1),M=t.vel-(o?o.vm[Math.min(a.N-1,t.i+2)]:200);return{steer:Math.abs(f)<.015?0:f,gas:M>.8?0:1,brake:M>3?1:0,digital:!1}}var Bt={looping:350,tirabuzon:270,espiral:620,salto:320,gran:390,bol:430,chicane:260,eses:260,horquilla:260,cresta:190,baches:125,cuesta:115,turbo:80},X={rot:"Lado",def:1,op:[[-1,"Izquierda"],[1,"Derecha"]]},et=(a,t,o,e)=>{let i=[];for(let r=a;r<=t;r+=o)i.push([r,e(r)]);return i},ga=(a,t=80)=>Math.max(60,Math.round(Math.sqrt(Math.abs(a)*5.77*t*t/22.5)/5)*5),ca={48:6,70:9,110:14},Fa={recta:{aj:{largo:{rot:"Largo",def:60,op:et(20,200,20,a=>a+" m")}},z:a=>[["S",a.largo]]},turbo:{aj:{},z:()=>[["S",36,{turbo:1}],["S",34]]},curva:{aj:{lado:X,grados:{rot:"Giro",def:90,op:et(15,180,15,a=>a+"\\xB0")},radio:{rot:"Radio",def:70,op:[[48,"Cerrada"],[70,"Normal"],[110,"Abierta"]]}},z:a=>[["C",a.radio,a.lado*a.grados,{peralte:ca[a.radio]}],["S",20]]},horquilla:{aj:{lado:X},z:a=>[["S",40],["C",48,a.lado*180,{peralte:8}],["S",24]]},bol:{aj:{lado:X,grados:{rot:"Giro",def:180,op:et(90,270,30,a=>a+"\\xB0")},alto:{rot:"Desnivel",def:0,op:et(-14,14,7,a=>a?(a>0?"Sube ":"Baja ")+Math.abs(a)+" m":"Llano")}},z:a=>[["S",30],["C",78,a.lado*a.grados,{peralte:34,dy:a.alto}],["S",24]]},espiral:{aj:{lado:X,vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[1.5,"1 y media"],[2,"2"]]},sube:{rot:"Sentido",def:1,op:[[1,"Sube"],[-1,"Baja"]]}},z:a=>[["S",30],["C",62,a.lado*a.vueltas*360,{peralte:16,dy:a.sube*a.vueltas*14}],["S",30]]},chicane:{aj:{lado:X,grados:{rot:"Quiebro",def:45,op:[[30,"Suave"],[45,"Normal"],[60,"Fuerte"]]}},z:a=>[["C",82,a.lado*a.grados,{peralte:7}],["C",82,-a.lado*a.grados,{peralte:7}],["S",24]]},eses:{aj:{lado:X},z:a=>[["C",70,a.lado*34,{peralte:6}],["C",70,-a.lado*68,{peralte:8}],["C",70,a.lado*34,{peralte:6}],["S",24]]},cuesta:{aj:{alto:{rot:"Desnivel",def:8,op:et(-20,20,4,a=>(a>0?"Sube ":"Baja ")+Math.abs(a)+" m").filter(a=>a[0])}},z:a=>[["S",ga(a.alto),{dy:a.alto}]]},cresta:{aj:{tam:{rot:"Tama\\xF1o",def:2,op:[[1,"Suave"],[2,"Normal"],[3,"Fuerte"]]}},z:a=>{let t=[0,70,64,58][a.tam],o=[0,3.4,4,4.6][a.tam];return[["S",t,{dy:o}],["S",t+14,{dy:-o}],["S",34]]}},baches:{aj:{veces:{rot:"Cu\\xE1ntos",def:4,op:et(2,7,1,String)}},z:a=>[["S",a.veces*20,{baches:a.veces,alto:.8}],["S",26]]},salto:{aj:{tam:{rot:"Tama\\xF1o",def:2,op:[[1,"Corto"],[2,"Normal"],[3,"Largo"]]}},z:a=>{let t=a.tam;return[["S",36,{turbo:1}],["S",30],["R",40,[0,.9,1.1,1.3][t]],["G",[0,20,26,32][t],-[0,1.2,1.5,1.8][t]],["L",110,-[0,3.8,4.6,5.2][t]],["S",54]]}},gran:{aj:{tam:{rot:"Tama\\xF1o",def:1,op:[[1,"Grande"],[2,"Enorme"]]}},z:a=>[["S",36,{turbo:1}],["S",34],["R",44,[0,1.5,1.8][a.tam]],["G",[0,42,54][a.tam],-[0,6,8][a.tam]],["L",130,-[0,5.4,6.4][a.tam]],["S",76]]},looping:{aj:{lado:{...X,rot:"Sale por la"},radio:{rot:"Tama\\xF1o",def:26,op:[[24,"Peque\\xF1o"],[26,"Normal"],[29,"Grande"]]}},z:a=>[["S",34,{turbo:1}],["S",20],["O",a.radio,a.lado*27],["S",96]]},tirabuzon:{aj:{lado:{...X,rot:"Gira a la"},vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[2,"2"]]}},z:a=>[["S",34,{turbo:1}],["S",20],["T",a.vueltas>1?250:140,a.lado*a.vueltas,9],["S",44]]}};var qt=(a,t)=>9.5+(a.roll||t.roll?9:0);function Ht(a,t){for(let o=0;o<t.length;o+=3){let e=t[o];for(let i=0;i<a.length-45+o&&!(i>=a.length);i+=3){let r=a[i],s=r.p[0]-e.p[0],p=r.p[2]-e.p[2];if(s*s+p*p<676&&Math.abs(r.p[1]-e.p[1])<qt(r,e))return!0}}for(let o=0;o<t.length;o+=3)for(let e=o+60;e<t.length;e+=3){let i=t[o],r=t[e],s=Math.hypot(i.p[0]-r.p[0],i.p[2]-r.p[2]);if(s<24.5&&Math.abs(i.p[1]-r.p[1])<qt(i,r)&&!(i.loop&&r.loop&&s>20))return!0}return!1}var va=a=>()=>{a=a+1831565813|0;let t=Math.imul(a^a>>>15,1|a);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Wt=["desierto","valle","costa","noche"],Kt={desierto:[["Barranco","Ca\\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\\xE1mpago","sin Frenos","del B\\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\\xFAnel"],["de Ne\\xF3n","del Gato","de la Luna","del V\\xE9rtigo","sin Sem\\xE1foros","de Medianoche","de los Focos","del Eclipse"]]};var xa=(a,t=Math.random)=>{let[o,e]=Kt[a]||Kt.valle;return o[Math.floor(t()*o.length)]+" "+e[Math.floor(t()*e.length)]};function Sa(a,t){let o=(n,h)=>n+a()*(h-n),e=(n,h,u=1)=>Math.round(o(n,h)/u)*u,i=a()<.5?-1:1,r=(n,h)=>["S",e(n[0],n[1],2),h],s=(n,h,u=.75)=>u*30*n*n/(5.77*h*h),p=t.y;return{recta:()=>[r([40,90])],turbo:()=>[["S",36,{turbo:1}],r([30,60])],rapida:()=>[["C",e(92,130,2),i*e(35,100,5),{peralte:e(8,20)}],r([16,40])],chicane:()=>{let n=e(74,96,2),h=e(35,60,5);return[["C",n,i*h,{peralte:e(5,10)}],["C",n,-i*h,{peralte:e(5,10)}],r([20,40])]},media:()=>[r([36,60]),["C",e(60,80,2),i*e(60,130,5),{peralte:e(5,14)}],r([20,40])],horquilla:()=>[r([56,80]),["C",e(44,54,2),i*e(120,180,5),{peralte:e(5,12)}],r([24,44])],bol:()=>{let n=e(160,270,10),h=p>24?-1:p<19?1:i,u=e(68,88,2);return[r([30,50]),["C",u,i*n,{peralte:e(28,38),dy:h*e(9,13)}],r([24,44])]},cuesta:()=>{let n=e(90,140,5),h=Math.min(12,s(n,88)),u=(p>30?-1:p<16?1:i)*o(.6,1)*h;return[["S",n,{dy:Math.round(u*10)/10}]]},cresta:()=>{let n=e(56,70,2),h=o(3.2,4.6);return[["S",n,{dy:Math.round(h*10)/10}],["S",n+14,{dy:-Math.round(h*10)/10}],r([30,50])]},salto:()=>[["S",36,{turbo:1}],r([26,40]),["R",40,e(9,13)/10],["G",e(22,30,2),-e(12,18)/10],["L",e(100,114,2),-e(38,52)/10],r([50,70])],gran:()=>[["S",36,{turbo:1}],r([26,36]),["R",44,e(14,18)/10],["G",e(40,52,2),-e(50,80)/10],["L",130,-e(50,64)/10],r([70,90])],looping:()=>[["S",34,{turbo:1}],r([14,26]),["O",e(24,28),i*27],r([90,110])],tirabuzon:()=>[["S",34,{turbo:1}],r([16,26]),["T",e(134,150,2),i,e(8,10)],r([40,60])],espiral:()=>{let n=a()<.3?1.5:1,h=p>27?-1:1;return[r([30,44]),["C",e(58,70,2),i*n*360,{peralte:e(12,20),dy:h*n*14}],r([26,44])]},baches:()=>{let n=e(3,5);return[["S",n*20,{baches:n,alto:e(6,9)/10}],r([24,40])]},eses:()=>{let n=e(62,78,2),h=e(28,42,2);return[["C",n,i*h,{peralte:6}],["C",n,-i*2*h,{peralte:8}],["C",n,i*h,{peralte:6}],r([20,40])]}}}var wa={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:12,gran:9,looping:9,tirabuzon:9,espiral:4,baches:5,eses:8},ja={looping:1,tirabuzon:1,espiral:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2,cuesta:2,media:3,rapida:3,chicane:2,eses:2},Ut={...Bt,recta:65,rapida:170,media:215},Vt={recta:[.15,1,"n"],turbo:[.35,1,"n"],rapida:[.45,1,"c"],media:[.42,0,"c"],horquilla:[.5,-1,"c"],bol:[.65,0,"c"],espiral:[.7,0,"c"],chicane:[.5,0,"z"],eses:[.5,0,"z"],cuesta:[.3,1,"r"],cresta:[.55,1,"a"],baches:[.4,0,"r"],salto:[.75,1,"a"],gran:[.95,1,"a"],looping:[.9,1,"g"],tirabuzon:[1,1,"g"]},K=/looping|tirabuzon|gran|salto/,dt=/horquilla|media|bol|espiral|chicane|eses/,za=a=>.42+.26*Math.exp(-(((a-.16)/.1)**2))+.5*Math.exp(-(((a-.78)/.14)**2));function zt(a){let t=0,o=a.length;for(let e=0;e<o;e++){let i=a[e],[r,,s]=Vt[i],p=(e+.5)/o,n=a[e-1];if(t+=3*(r-za(p))**2,n){let[,h,u]=Vt[n];n===i?t+=6:s===u&&s!=="n"?t+=s==="c"?1:2.6:s==="n"&&u==="n"&&(t+=2.5),K.test(i)&&K.test(n)&&(t+=4),/looping|tirabuzon|gran/.test(i)&&h>0&&(t-=.7),h<0&&!/turbo|salto|gran|looping|tirabuzon/.test(i)&&(t+=.6),K.test(n)&&dt.test(i)&&(t-=.6),/cresta|baches/.test(n)&&K.test(i)&&(t+=2),/salto|gran/.test(n)&&/chicane|eses/.test(i)&&(t+=.8),n==="turbo"&&K.test(i)&&(t+=1.6)}for(let h=e-2;h>=0&&h>e-5;h--)a[h]===i&&(t+=K.test(i)?2.4/(e-h):1/(e-h))}return dt.test(a.slice(0,3).join())||(t+=1),t}function Ca(a,t,o,e){let i=[],r={},s=l=>{i.push(l),r[l]=(r[l]||0)+1,p+=Ut[l]},p=420;for(let l in o)for(let f=0;f<o[l];f++)s(l);let n=i.length,h=()=>i.filter(l=>K.test(l)).length,u=()=>i.filter(l=>dt.test(l)||l==="rapida").length;t=Math.max(t,p+n*70);for(let l=0;l<60&&(p<t-60||i.length<2*Math.max(0,...Object.values(o))+(n?1:0)||u()<3||u()<i.length*.34);l++){let f=u()<i.length*.34||u()<3,M=Object.entries(wa).filter(([d])=>!o[d]&&(r[d]||0)<ja[d]+(n>5?2:0)&&(e!=="curvas"||/recta|turbo|rapida|media|cuesta/.test(d))&&!(f&&!(dt.test(d)||d==="rapida"))&&!(K.test(d)&&h()>=3)&&!(d==="espiral"&&r.bol));if(!M.length)break;let g=a()*M.reduce((d,S)=>d+S[1],0),x=M[0][0];for(let d of M)if(g-=d[1],g<=0){x=d[0];break}s(x)}let b=()=>i.filter(l=>K.test(l)).length;for(let l=0;!n&&e!=="curvas"&&b()<1+(t>1750)&&l<20;l++){let f=["salto","looping","gran","tirabuzon"][Math.floor(a()*4)];if(!r[f]&&!(o[f]<0)){let M=i.findIndex(g=>/media|rapida|cuesta|recta/.test(g));M>=0&&i.splice(M,1),s(f)}}return i}function ya(a,t){let o=null,e=1e9;for(let i=0;i<3;i++){let r=[...t];for(let p=r.length-1;p>0;p--){let n=Math.floor(a()*(p+1));[r[p],r[n]]=[r[n],r[p]]}let s=zt(r);for(let p=0;p<260;p++){let n=Math.floor(a()*r.length),h=Math.floor(a()*r.length);if(r[n]===r[h])continue;[r[n],r[h]]=[r[h],r[n]];let u=zt(r);u<=s?s=u:[r[n],r[h]]=[r[h],r[n]]}s<e&&(e=s,o=r)}return[o,e]}function Ia(a,t=1500,{pide:o={},resto:e="sorpresa"}={}){let i=13+a()*13,r=[],s=[],p=[],n=[],h=[0,i,0],u=0,b=(S,m)=>{let c=$(m,0,h,u);if(c.pts.some(v=>v.p[1]<(v.roll?11:7)||v.p[1]>46&&!v.loop||Math.abs(v.p[0])>620||Math.abs(v.p[2])>620)||Ht(s,c.pts))return!1;n.push([s.length,r.length,h,u]);for(let v of c.pts)s.push(v);return h=c.p,u=c.yaw,p.push([S,r.length,m.length]),r.push(...m),!0},l=()=>{let[S,m,c,v]=n.pop();s.length=S,r.length=m,h=c,u=v,p.pop()},[f,M]=ya(a,Ca(a,t,o,e));b("salida",[["S",60,{salida:1}]]),K.test(f[0])||f[0]==="turbo"||o.turbo<0?b("recta",[["S",60]]):b("turbo",[["S",36,{turbo:1}],["S",40]]);let g=0,x=0,d=n.length;for(;g<=f.length;){let S=!1;for(let m=0;m<9&&!S;m++)S=g<f.length?b(f[g],Sa(a,{y:h[1]})[f[g]]()):m?!1:b("meta",[["S",60],["S",210,{meta:1}]]);if(S){g++;continue}if(++x>26)return null;if(g<f.length-1&&a()<.4){let m=-1,c=1e9;for(let v=g+1;v<f.length;v++){if(f[v]===f[g])continue;let z=[...f];[z[g],z[v]]=[z[v],z[g]];let w=zt(z)+a()*2;w<c&&(c=w,m=v)}if(m>0&&c<M+6){[f[g],f[m]]=[f[m],f[g]];continue}}for(let m=1+Math.floor(a()*3);m>0&&n.length>d;m--)l(),g--}return{layout:r,y0:Math.round(i*10)/10,plan:p,orden:f}}function La(a,t=2.4){let o=10.5-t,e=a.N,i=a.length,r=null,s=null,p=0,n=h=>{if(!s)return 0;let u=s.length,b=Math.max(0,Math.min(u-1.001,h/i*e/p)),l=Math.floor(b),f=b-l,M=m=>s[m<0?0:m>=u?u-1:m],g=M(l-1),x=M(l),d=M(l+1),S=M(l+2);return Math.max(-o,Math.min(o,.5*(2*x+(d-g)*f+(2*g-5*x+4*d-S)*f*f+(3*x-g-3*d+S)*f*f*f)))};for(let[h,u]of[[32,150],[16,120],[8,60]]){let b=Math.ceil(e/h),l=new Float64Array(b),f=[];for(let x=0;x<b;x++){let d=a.pts[Math.min(e-1,x*h)];f.push(d),l[x]=n(d.s)}s=l,p=h,r=f;let M=a.abierta?x=>x<0?0:x>=b?b-1:x:x=>(x+b)%b,g=f.map((x,d)=>[x.p[0]+x.r[0]*l[d],x.p[1]+x.r[1]*l[d],x.p[2]+x.r[2]*l[d]]);for(let x=0;x<u;x++)for(let d=0;d<b;d++){let S=f[d],m=0;if(!(S.loop||S.gap||S.malla)){let c=g[M(d-2)],v=g[M(d-1)],z=g[M(d+1)],w=g[M(d+2)];for(let y=0;y<3;y++)m+=((4*(v[y]+z[y])-c[y]-w[y])/6-S.p[y])*S.r[y];m=l[d]+(m-l[d])*1.25,m=m<-o?-o:m>o?o:m}l[d]=m;for(let c=0;c<3;c++)g[d][c]=S.p[c]+S.r[c]*m}}return n}function Ct(a,t,{gas:o=1,graba:e=0,max:i=75}={}){let r=Dt(a),s=[],p=[],n=0,h=0,u=0,b=-9,l=null;for(;!r.done&&r.t<i;){let f=Pt(a,r,t);f.gas*=o;let M=r.s,g=r.fell;if(Ot(a,r,f),r.fell!==g&&l==null&&(l=M),r.hit>2&&r.t-b>.3&&(h++,b=r.t,u=Math.max(u,r.hit)),p.length<a.cps.length&&r.sTot>=a.cps[p.length]&&p.push(Math.round(r.t*100)/100),e&&(n+=xt,n>=1/30&&(n-=1/30,s.push([Math.round(r.p[0]*100)/100,Math.round(r.p[1]*100)/100,Math.round(r.p[2]*100)/100,...r.q.map(x=>Math.round(x*1e3)/1e3)]))),r.fell>2)break}return{t:r.done?Math.round(r.t*100)/100:99,golpes:h,peor:u,caidas:r.fell,cae:l,cp:p,ghost:s}}function yt(a){let t=La(a,3),o=null,e=null;for(let[p,n]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(o&&n<1)break;let h=ft(a,b=>t(b)*p,n),u=Ct(a,h,{max:o?o.t:75});u.caidas||u.golpes||o&&u.t>=o.t||(o=u,e=[p,n])}let[i,r]=e||[0,.8],s=Ct(a,ft(a,p=>t(p)*i,r),{graba:1});return{t:s.t,cp:s.cp,ghost:s.ghost,golpes:s.golpes,caidas:s.caidas,cae:s.cae,f:i,k:r}}function*Ea(a,{tema:t,largo:o,pide:e={},resto:i}={}){let r=va(a),s=Object.values(e).reduce((u,b)=>u+Math.max(0,b),0),p=Object.entries(e).reduce((u,[b,l])=>u+Math.max(0,l)*Ut[b],0),n=Math.max(35,12+p/40);t||=Wt[Math.floor(r()*Wt.length)];let h=xa(t,r);for(let u=0;u<500;u++){let b=Ia(r,o||(i==="curvas"?1750:1500)+r()*(s?300:750),{pide:e,resto:i});if(yield u,!b)continue;let l=st(b.layout,b.y0),f=Ct(l,ft(l,()=>0,.72),{gas:.8,max:n*1.75});if(yield u,f.caidas||f.golpes>1||f.t>n*1.72)continue;let M=yt(l);if(!(M.caidas||M.golpes||M.t<(s||i==="curvas"?18:21)||M.t>n))return{semilla:a,nombre:h,tema:t,layout:b.layout,y0:b.y0,plan:b.plan,casa:M,intentos:u+1}}return null}function Qt(a,t){let o=Ea(a,t);for(let e;;)if(e=o.next(),e.done)return e.value}self.onmessage=a=>{let{id:t,que:o,semilla:e,op:i,layout:r,y0:s}=a.data,p=null;try{p=o==="genera"?Qt(e,i):yt(st(r,s))}catch(n){p={error:String(n)}}self.postMessage({id:t,r:p})};})();
`;var Ks=null,fw=0,Na=new Map,vg=()=>new Promise(n=>setTimeout(n,0));function pw(){if(Ks!==null)return Ks;try{Ks=new Worker(URL.createObjectURL(new Blob([xg],{type:"text/javascript"}))),Ks.onmessage=n=>{let t=Na.get(n.data.id);Na.delete(n.data.id),t?.(n.data.r)},Ks.onerror=()=>{Ks=!1;for(let[n,t]of Na)Na.delete(n),t({error:1})}}catch{Ks=!1}return Ks}var Mg=n=>{let t=pw();return t?new Promise(e=>{let i=++fw,s=setTimeout(()=>{Na.delete(i)&&e({error:1})},25e3);Na.set(i,r=>{clearTimeout(s),e(r)}),t.postMessage({id:i,...n})}):Promise.resolve({error:1})};async function bf(n,t,e={}){let i=await Mg({que:"genera",semilla:n,op:{tema:t,...e}});if(i===null||i&&!i.error)return i;let s=fg(n,{tema:t,...e});for(let r,a=performance.now();;){if(r=s.next(),r.done)return r.value;performance.now()-a>10&&(await vg(),a=performance.now())}}async function Ho(n,t){let e=await Mg({que:"casa",layout:n,y0:t});return e&&!e.error?e:(await vg(),pf(Us(n,t)))}var Xs=()=>({value:new Bt}),Ht={uSol:{value:new k(0,1,0)},uLuz:Xs(),uAlto:Xs(),uBajo:Xs(),uNiebla:Xs(),uNieblaSol:Xs(),uNieblaK:{value:.001},uCenit:Xs(),uHoriz:Xs(),uSombra:{value:null},uMSombra:{value:new $t},uTexel:{value:1/2048},uSombraK:{value:0},uCoche:{value:null},uMCoche:{value:new $t},uCocheN:{value:0},uMSuelo:{value:new $t},uObra:{value:1e9},uT:{value:0},uFaro:{value:0},uCielo:{value:null},uCieloK:{value:1},uPiso:Xs(),uTaps:{value:1},uNorte:{value:new k(0,1,0)}},yg=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*nz(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}`;function je(n={}){let t={},e={...Ht,uColor:{value:new Bt(n.color??16777215)}};n.map&&(t.MAPA=1,e.uMap={value:n.map}),n.mapaMundo&&(t.MUNDO=n.mapaMundo.toFixed(5)),n.brillo&&(t.BRILLO=1,e.uBrillo={value:new k(...n.brillo)}),n.emite&&(t.EMITE=1,e.uEmite={value:n.emite});for(let[s,r]of[["plano","PLANO"],["col","COLOR"],["obra","OBRA"],["coche","COCHE"],["sinSombra","SINSOMBRA"],["agua","AGUA"],["solo","SOLO"],["suave","SUAVE"]])n[s]&&(t[r]=1);return n.viento!==void 0&&(t.VIENTO=n.viento.toFixed(3)),n.mueve&&(t.MUEVE=1,e.uMueve=n.mueve),new xe({defines:t,uniforms:e,side:n.doble?Ue:Ji,transparent:!!n.transparente,depthWrite:!n.transparente,polygonOffset:!!n.encima,polygonOffsetFactor:-(n.encima||0),polygonOffsetUnits:-(n.encima||0),blending:n.suma?kn:Ns,vertexShader:`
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
    ${n.agua||n.suelo?yg:"float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}"}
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
    }`})}var Fa={aniso:8,tex:new Set};function bg(n,t){if(Fa.aniso===n)return;Fa.aniso=n;let e=t.getContext(),i=e.getExtension("EXT_texture_filter_anisotropic"),s=i?e.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT):1;for(let r of Fa.tex){r.anisotropy=Math.min(n,r.userData.tope);let a=t.properties.get(r).__webglTexture;a&&i&&(t.state.bindTexture(e.TEXTURE_2D,a),e.texParameterf(e.TEXTURE_2D,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s,r.anisotropy)))}t.state.unbindTexture()}function ai(n,t,e,{srgb:i=!0,rep:s=!0,aniso:r=8}={}){let a=document.createElement("canvas");a.width=n,a.height=t,e(a.getContext("2d",{willReadFrequently:!1}),n,t);let o=new br(a);return s&&(o.wrapS=o.wrapT=ua),i&&(o.colorSpace=hn),o.userData.tope=r,o.anisotropy=Math.min(r,Fa.aniso),r>1&&(Fa.tex.add(o),o.addEventListener("dispose",()=>Fa.tex.delete(o))),o}var mw=`
uniform vec3 uSol,cenit,medio,horiz,halo,nubeC,nubeS,monteC;uniform float cubre,estrellas,monte,altoNube;varying vec3 vD;${yg}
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
 gl_FragColor=vec4(c,1.);}`,Hu=class{constructor(t,e=768){this.r=t,this.rt=new Ir(e,{type:Tn,generateMipmaps:!0,minFilter:fs}),this.cam=new Ls(.1,10,this.rt);let i=s=>({value:new k});this.m=new xe({side:cn,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uSol:Ht.uSol,cenit:i(),medio:i(),horiz:i(),halo:i(),nubeC:i(),nubeS:i(),monteC:i(),cubre:{value:.5},estrellas:{value:0},monte:{value:.1},altoNube:{value:1}},vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:mw}),this.es=new ii,this.es.add(new re(new Mi(2,2,2),this.m)),this.malla=new re(new Mi(2,2,2),new xe({side:cn,depthWrite:!1,depthFunc:Es,uniforms:{t:{value:this.rt.texture}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform samplerCube t;varying vec3 d;void main(){gl_FragColor=vec4(textureCube(t,vec3(-d.x,d.yz)).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.malla.frustumCulled=!1,this.malla.renderOrder=40}pon(t){let e=this.m.uniforms;for(let i of["cenit","medio","horiz","halo","monteC"])e[i].value.set(...t[i]);e.nubeC.value.set(...t.nubes[1]),e.nubeS.value.set(...t.nubes[2]),e.cubre.value=t.nubes[0],e.estrellas.value=t.estrellas||0,e.monte.value=t.monte,this.cam.update(this.r,this.es),Ht.uCielo.value=this.rt.texture}},zu=class{constructor(t,e){let i={minFilter:Qe,magFilter:Qe,depthBuffer:!1,generateMipmaps:!1};this.r=t,this.a=new Ye(128,128,i),this.b=new Ye(128,128,i),this.cam=new wr(-4.2,4.2,4.2,-4.2,0,30),this.es=new ii,this.obj=new re(e,new vi({color:16777215,side:Ue,toneMapped:!1})),this.es.add(this.obj),this.es.background=new Bt(0),this.q=new ii,this.qm=new xe({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:new Xt}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){float s=texture2D(t,v).r*.25+(texture2D(t,v+d*1.4).r+texture2D(t,v-d*1.4).r)*.24+(texture2D(t,v+d*3.2).r+texture2D(t,v-d*3.2).r)*.135;gl_FragColor=vec4(s);}"}),this.q.add(new re(new Bn(2,2),this.qm)),this.qc=new hs,Ht.uCoche.value=this.a.texture,this.B=new $t().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}pinta(t,e){let i=this.cam,s=Ht.uSol.value;i.position.copy(t).addScaledVector(s,3),i.up.set(Math.abs(s.y)>.95?1:0,Math.abs(s.y)>.95?0:1,0),i.lookAt(t),i.updateMatrixWorld(),this.obj.position.copy(t),this.obj.quaternion.copy(e),Ht.uMSuelo.value.compose(t,e,new k(1,1,1)).invert(),Ht.uCocheN.value=1,Ht.uMCoche.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).premultiply(this.B);let r=this.r,a=this.qm.uniforms,o=r.getRenderTarget();r.setRenderTarget(this.a),r.render(this.es,i);for(let[l,c,u,d]of[[this.a,this.b,1/128,0],[this.b,this.a,0,1/128]])a.t.value=l.texture,a.d.value.set(u,d),r.setRenderTarget(c),r.render(this.q,this.qc);r.setRenderTarget(o)}};var ms=new Bt,Gu=new k,ku=new k,wg=new Kt,Ve=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.o=[],this.i=[]}get cuenta(){return this.p.length/3}vert(t,e,i,s,r,a,o,l,c,u,d,h){return this.p.push(t,e,i),this.n.push(s,r,a),this.u.push(o,l),this.c.push(c,u,d),h&&this.o.push(h[0],h[1],h[2],h[3]),this.p.length/3-1}mete(t,e,i,s){let r=t.attributes.position,a=t.attributes.normal,o=t.attributes.uv,l=t.attributes.color,c=this.cuenta;i!=null&&ms.set(i),wg.getNormalMatrix(e);for(let u=0;u<r.count;u++){Gu.fromBufferAttribute(r,u).applyMatrix4(e),ku.fromBufferAttribute(a,u).applyMatrix3(wg).normalize();let d=l&&i==null;this.vert(Gu.x,Gu.y,Gu.z,ku.x,ku.y,ku.z,o?o.getX(u):0,o?o.getY(u):0,d?l.getX(u):ms.r,d?l.getY(u):ms.g,d?l.getZ(u):ms.b,s)}if(t.index)for(let u=0;u<t.index.count;u++)this.i.push(c+t.index.getX(u));else for(let u=0;u<r.count;u++)this.i.push(c+u);return this}geo(){let t=new ye,e=(i,s)=>new de(new Float32Array(i),s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("color",e(this.c,3)),this.o.length&&t.setAttribute("obra",e(this.o,4)),t.setIndex(new de(this.cuenta>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),t}},PB=new $t,gw=new en,Aw=new ni,xw=new k,vw=new k,Ce=(n,t,e,i=0,s=0,r=0,a=1,o=a,l=a)=>new $t().compose(xw.set(n,t,e),gw.setFromEuler(Aw.set(i,s,r)),vw.set(a,o,l)),fn=(n,t,e)=>new Mi(n,t,e);function wf(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3);for(let s=0;s<e.count;s++)ms.set(t(e.getX(s),e.getY(s),e.getZ(s))),i.set([ms.r,ms.g,ms.b],s*3);return n.setAttribute("color",new de(i,3)),n}function qs(n,t,e,i){let s=new yr(n,t,Math.max(1,e.length));if(s.count=e.length,e.forEach((r,a)=>{s.setMatrixAt(a,r.m),r.c!==void 0&&s.setColorAt(a,ms.set(r.c))}),s.instanceMatrix.needsUpdate=!0,i){let r=new Float32Array(Math.max(1,e.length)*4);e.forEach((a,o)=>r.set(a.o,o*4)),n.setAttribute("obra",new cs(r,4))}return s.frustumCulled=!1,s}var Ys=n=>new k(n[0],n[1],n[2]),Fr=16,zo=new Bt,Mw=n=>()=>(n=n*16807%2147483647)/2147483647,Go=n=>new $t().makeBasis(Ys(n.r),Ys(n.up),Ys(n.t).negate()).setPosition(Ys(n.p));function yw(n){let t=Mw(77);return ai(1024,1024,(e,i,s)=>{e.fillStyle=n,e.fillRect(0,0,i,s);for(let o=0;o<80;o++){let l=t()*i,c=t()*s,u=40+t()*170,d=t()<.55?"rgba(14,14,20,.15)":"rgba(136,134,130,.09)";for(let h of[-s,0,s]){let p=e.createRadialGradient(l,c+h,0,l,c+h,u);p.addColorStop(0,d),p.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=p,e.fillRect(l-u,c+h-u,u*2,u*2)}}let r=e.getImageData(0,0,i,s),a=r.data;for(let o=0;o<a.length;o+=4){let l=(t()-.5)*24+(t()<.025?26:0)-(t()<.02?20:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}e.putImageData(r,0,0);for(let[o,l,c]of[[.29,.1,.26],[.41,.08,.34],[.59,.08,.34],[.71,.1,.26]]){let u=e.createLinearGradient((o-l)*i,0,(o+l)*i,0);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.5,`rgba(5,5,9,${c})`),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.fillRect((o-l)*i,0,2*l*i,s)}for(let o of[0,.5])e.strokeStyle="rgba(6,6,10,.6)",e.lineWidth=4,e.beginPath(),e.moveTo(0,s*o+2),e.lineTo(i,s*o+2),e.stroke(),e.strokeStyle="rgba(180,180,186,.14)",e.lineWidth=2,e.beginPath(),e.moveTo(0,s*o+6),e.lineTo(i,s*o+6),e.stroke();for(let o=0;o<7;o++){e.strokeStyle="rgba(8,8,12,.4)",e.lineWidth=1.5,e.beginPath();let l=t()*i,c=t()*s;e.moveTo(l,c);for(let u=0;u<9;u++)e.lineTo(l+=(t()-.5)*60,c+=t()*34);e.stroke()}e.fillStyle="#f2f4f7",e.fillRect(47,0,15,s),e.fillRect(i-62,0,15,s),e.fillStyle="rgba(242,244,247,.92)",e.fillRect(i/2-6,0,12,s*.25),e.fillRect(i/2-6,s*.5,12,s*.25),e.globalCompositeOperation="source-atop";for(let o=0;o<900;o++){e.fillStyle=`rgba(60,62,68,${t()*.5})`;let l=[47,i-62,i/2-6][o%3];e.fillRect(l+t()*13,t()*s,1+t()*3,1+t()*5)}},{aniso:16})}var bw=n=>ai(256,32,(t,e,i)=>{for(let r=0;r<2;r++)t.fillStyle=n.borde[r],t.fillRect(r*e/2,0,e/2,i);let s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"rgba(0,0,0,.22)"),s.addColorStop(.3,"rgba(255,255,255,.10)"),s.addColorStop(1,"rgba(0,0,0,.16)"),t.fillStyle=s,t.fillRect(0,0,e,i)}),ww=n=>ai(2048,128,(t,e,i)=>{let r=e/16,[a,o,l]=n.chapa;t.fillStyle=a,t.fillRect(0,0,e,i);for(let u=0;u<16;u++){let d=u*r;u%8===2||u%8===3?(t.fillStyle=o,t.fillRect(d,0,r,i)):u%8===6&&(t.fillStyle=l,t.fillRect(d,0,r,i))}t.fillStyle="#fff";for(let u of[2,10])for(let d=0;d<4;d++){let h=u*r+26+d*r*.47;t.beginPath(),t.moveTo(h,i*.24),t.lineTo(h+22,i*.24),t.lineTo(h+44,i*.5),t.lineTo(h+22,i*.76),t.lineTo(h,i*.76),t.lineTo(h+22,i*.5),t.fill()}t.fillStyle=l,t.fillRect(0,i*.86,e,i*.14),t.fillStyle=o,t.fillRect(0,i*.8,e,i*.05);for(let u=0;u<16;u++){let d=u*r;t.fillStyle="rgba(0,0,0,.42)",t.fillRect(d,0,3,i),t.fillStyle="rgba(255,255,255,.4)",t.fillRect(d+3,0,2,i),t.fillStyle="rgba(0,0,0,.35)";for(let h of[12,i-30])for(let p of[10,r-10])t.fillRect(d+p,h,4,4)}let c=t.createLinearGradient(0,0,0,i);c.addColorStop(0,"rgba(255,255,255,.16)"),c.addColorStop(.5,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(20,14,10,.42)"),t.fillStyle=c,t.fillRect(0,0,e,i)},{aniso:16}),Cw=()=>ai(256,256,(n,t,e)=>{n.clearRect(0,0,t,e),n.lineJoin="miter";for(let i of[64,192])n.strokeStyle="rgba(255,255,255,.95)",n.lineWidth=26,n.beginPath(),n.moveTo(14,i+40),n.lineTo(128,i-34),n.lineTo(242,i+40),n.stroke()}),_w=()=>ai(128,128,(n,t,e)=>{n.clearRect(0,0,t,e),n.strokeStyle="rgba(214,224,240,.9)",n.lineWidth=6,n.beginPath(),n.moveTo(0,0),n.lineTo(t,e),n.moveTo(t,0),n.lineTo(0,e),n.stroke()}),Sw=()=>ai(256,256,(n,t,e)=>{n.fillStyle="#0d1016",n.fillRect(0,0,t,e),n.strokeStyle="#ffd21a",n.lineWidth=44,n.lineJoin="miter";for(let i of[66,152])n.beginPath(),n.moveTo(i-26,36),n.lineTo(i+50,128),n.lineTo(i-26,220),n.stroke();n.lineWidth=9,n.strokeRect(7,7,t-14,e-14)},{rep:!1});function Cf(n,t,e){return ai(1024,160,(i,s,r)=>{let a=i.createLinearGradient(0,0,s,0);if(a.addColorStop(0,t[0]),a.addColorStop(1,t[1]),i.fillStyle=a,i.fillRect(0,0,s,r),e)for(let o=0;o<8;o++)for(let l=0;l<4;l++)i.fillStyle=(o+l)%2?"#fff":"#101218",i.fillRect(o*20,l*40,20,40),i.fillRect(s-160+o*20,l*40,20,40);i.fillStyle="rgba(255,255,255,.18)";for(let o=0;o<5;o++)i.beginPath(),i.moveTo(170+o*24,0),i.lineTo(186+o*24,0),i.lineTo(106+o*24+40,r),i.lineTo(90+o*24+40,r),i.fill();i.fillStyle="#fff",i.font='italic 900 112px "Arial Black",Arial,sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(n,s/2,r/2+8,s-360)},{rep:!1})}var Ew={},Qu=(n,t)=>Ew[n]||=t();function Cg(n,t,e){let i=new ln,{pts:s,N:r}=n,a=[],o=!n.abierta,l=[bw(t),ww(t)],c=Qu("asf"+t.asfalto,()=>yw(t.asfalto)),u=I=>s[o?I%r:Math.min(I,r-1)],d=I=>I>=r?n.length:s[I].s,h=Math.ceil((o?r:r-1)/Fr),p=[];for(let I=0;I<h;I++){let E=u(Math.min(r-1,I*Fr+Fr/2));p.push([E.p[0],E.p[1],E.p[2],d(I*Fr)])}let g=I=>p[Math.min(h-1,Math.floor(I/Fr))],x=(I,E,L,{vl:R=12,color:O,si:U,tumbada:H,partes:N=1,v0:K=0,v1:tt=1}={})=>{let ot=L[0]-E[0],Et=L[1]-E[1],G=Math.hypot(ot,Et)||1,V=-Et/G,Y=ot/G;for(let at=0;at<h;at++){let Z=at*Fr,rt=Math.min(Z+Fr,o?r:r-1),bt=I.cuenta;for(let st=Z;st<=rt;st++){let It=u(st),qt=d(st),Gt=null;O&&(Gt=O(qt,zo));for(let Ge=0;Ge<=N;Ge++){let Ee=Ge/N,pn=E[0]+ot*Ee,ve=E[1]+Et*Ee,Dn=K+(tt-K)*Ee;I.vert(It.p[0]+It.r[0]*pn+It.up[0]*ve,It.p[1]+It.r[1]*pn+It.up[1]*ve,It.p[2]+It.r[2]*pn+It.up[2]*ve,It.r[0]*V+It.up[0]*Y,It.r[1]*V+It.up[1]*Y,It.r[2]*V+It.up[2]*Y,H?qt/R:Dn,H?Dn:qt/R,Gt?Gt.r:1,Gt?Gt.g:1,Gt?Gt.b:1,p[at])}}for(let st=Z;st<rt;st++){let It=u(st);if(!(It.gap||U&&!U(It)))for(let qt=0;qt<N;qt++){let Gt=bt+(st-Z)*(N+1)+qt;I.i.push(Gt,Gt+1,Gt+N+1,Gt+1,Gt+N+2,Gt+N+1)}}}},m=(I,E,L={})=>{if(!I.i.length)return null;let R=new re(I.geo(),E);return R.frustumCulled=!1,R.castShadow=!!L.sombra,R.renderOrder=L.orden||0,i.add(R),R},f=10.5,y={doble:!0,obra:!0};{let I=new Ve;x(I,[-f,0],[f,0],{vl:24,partes:2}),m(I,je({...y,map:c,coche:!0,brillo:[26,.16,.16]}))}{let I=new Ve;for(let E of[-1,1])x(I,E<0?[-f,.07]:[f-1,.035],E<0?[-f+1,.035]:[f,.07],{vl:6,tumbada:!0});m(I,je({...y,map:l[0],coche:!0,brillo:[50,.5,.25],encima:1}))}{let I=new Ve;x(I,[-f-.35,1.15],[-f,0],{vl:32,tumbada:!0,v0:1,v1:0}),x(I,[f,0],[f+.35,1.15],{vl:32,tumbada:!0}),m(I,je({...y,map:l[1],coche:!0,brillo:[60,.35,.12]}))}{let I=new Ve,E=new Bt(t.chapa[2]),L=new Bt(t.chapa[1]),R=new Bt(10133676),O=U=>(H,N)=>N.copy(U);for(let U of[-1,1]){let H=(N,K,tt)=>U>0?x(I,N,K,{color:O(tt)}):x(I,[-K[0],K[1]],[-N[0],N[1]],{color:O(tt)});H([f+.35,1.15],[f+.75,1.12],R),H([f+.75,1.12],[f+.95,-.35],E),H([f+.95,-.35],[f+1,-.62],L),H([f+1,-.62],[f+.7,-1.35],E)}x(I,[f+.7,-1.35],[-f-.7,-1.35],{color:O(new Bt(4869720))}),m(I,je({...y,col:!0,brillo:[40,.5,.3]}),{sombra:!0})}{let I=new Ve,E=t.neon.map(L=>new Bt(L));for(let L of[-1,1]){let R=E[L<0?0:2],O=E[L<0?1:3],U=(H,N)=>N.copy(R).lerp(O,.5+.5*Math.sin(H/90));L>0?(x(I,[f+.3,1.13],[f+.42,1.36],{color:U}),x(I,[f+.42,1.36],[f+.62,1.13],{color:U})):(x(I,[-f-.42,1.36],[-f-.3,1.13],{color:U}),x(I,[-f-.62,1.13],[-f-.42,1.36],{color:U}))}m(I,je({...y,col:!0,solo:!0,emite:1.9}))}let S={value:new Xt(0,-2.4)};{let I=new Ve;x(I,[-5.4,.05],[5.4,.05],{si:R=>R.boost}),m(I,je({...y,color:1840914,coche:!0,brillo:[30,.2,.1],encima:2}));let E=new Ve;x(E,[-4.7,.07],[4.7,.07],{vl:9,si:R=>R.boost}),m(E,je({...y,map:Qu("turbo",Cw),color:16751112,solo:!0,emite:1.75,transparente:!0,encima:4,mueve:S}),{orden:2});let L=new Ve;for(let R of[-1,1])x(L,R<0?[-5.7,.07]:[5.35,.07],R<0?[-5.35,.07]:[5.7,.07],{si:O=>O.boost,color:(O,U)=>U.set(16765040)});m(L,je({...y,col:!0,solo:!0,emite:1.7,encima:3}))}{let I=new Ve,E=new Ve,L=R=>R.malla;for(let R of[-1,1]){let O=R*(f+.4);x(I,[O,1.2],[O,7.6],{vl:1.6,si:L,v1:4}),x(E,[O-.12,7.6],[O+.12,7.8],{si:L,color:(U,H)=>H.set(t.chapa[1])})}for(let[R,O]of[[I,[[1.2,0],[7.6,4]]],[E,[[7.6,0],[7.8,1]]]])for(let U of[-1,1])for(let H=0;H<r-1;H++)if(s[H].gap&&s[H].malla){let N=R.cuenta,K=g(H);for(let tt of[s[H],u(H+1)])for(let[ot,Et]of O){let G=U*(f+.4)+(R===E?Et?.12:-.12:0);zo.set(t.chapa[1]),R.vert(tt.p[0]+tt.r[0]*G+tt.up[0]*ot,tt.p[1]+tt.r[1]*G+tt.up[1]*ot,tt.p[2]+tt.r[2]*G+tt.up[2]*ot,-U*tt.r[0],-U*tt.r[1],-U*tt.r[2],Et,tt.s/1.6,zo.r,zo.g,zo.b,K)}U<0?R.i.push(N,N+2,N+1,N+1,N+2,N+3):R.i.push(N,N+1,N+2,N+1,N+3,N+2)}m(I,je({...y,map:Qu("malla",_w),transparente:!0,sinSombra:!0}),{orden:3}),m(E,je({...y,col:!0}))}let M=je({obra:!0,col:!0,brillo:[36,.5,.3]}),_=[],v=[],A=[];{let I=new Ve,E=5988460;I.mete(fn(22.6,.42,.6),Ce(0,-1.62,0),E);for(let R of[-1,1])I.mete(fn(.34,1.5,.5),Ce(R*11.45,-.95,0,0,0,R*.16),t.chapa[1]),I.mete(fn(4.2,.26,.4),Ce(R*9.2,-2.05,0,0,0,R*.22),E);for(let R=5;R<r-1;R+=7){let O=s[R];if(O.gap)continue;let U=g(R);v.push({m:Go(O),o:[U[0],U[1],U[2],U[3]+14]})}let L=qs(I.geo(),M,v,!0);L.castShadow=!0,i.add(L)}{let I=new Ve;I.mete(new yi(.85,1.15,1,10,1,!0),Ce(0,.5,0),11841963);let E=new Ve;E.mete(fn(13,.8,1.7),Ce(0,-.4,0),11052447),E.mete(fn(9,.7,1.5),Ce(0,-1.1,0),10065551);let L=[];for(let U=10;U<r-1;U+=20){let H=s[U];if(H.gap||H.loop||H.up[1]<.72)continue;let N=g(U),K=[N[0],N[1],N[2],N[3]+26],tt=0;for(let ot of[-4.6,4.6]){let Et=H.p[0]+H.r[0]*ot,G=H.p[1]+H.r[1]*ot-H.up[1]*2.6,V=H.p[2]+H.r[2]*ot,Y=e(Et,V);G-Y<1.2||s.some((at,Z)=>Z%3===0&&Math.abs(Z-U)>24&&at.p[1]<G&&Math.hypot(at.p[0]-Et,at.p[2]-V)<13.5)||(tt=1,_.push({m:Ce(Et,Y-1.5,V,0,0,0,1,G-Y+1.5,1),o:K}))}tt&&L.push({m:Go(H).multiply(Ce(0,-1.9,0)),o:K})}let R=qs(I.geo(),M,_,!0),O=qs(E.geo(),M,L,!0);R.castShadow=O.castShadow=!0,i.add(R,O)}{let I=-99;for(let[R,O]of s.entries()){let U=Math.abs(O.kr);if(U<1/97||O.loop||O.s-I<(U>1/70?11:16))continue;I=O.s;let H=-Math.sign(O.kr);if($d(n,O.p[0]+O.r[0]*H*(f+1.7),O.p[2]+O.r[2]*H*(f+1.7),O.p[1]-1,O.p[1]+5,O.s))continue;let N=Ys(O.up),K=Ys(O.r),tt=Ys(O.t).negate().addScaledVector(K,-H*.75).normalize(),ot=new k().crossVectors(N,tt).normalize(),Et=Math.sign(ot.dot(K))*-H,G=Ys(O.p).addScaledVector(K,H*(f+1.7)).addScaledVector(N,2.95),V=g(R),Y=[V[0],V[1],V[2],V[3]+30];A.push({p:G,x:ot,up:N,z:tt,sg:Et,w:Y})}let E=new Bn(3.1,3.1),L=new Ve;L.mete(fn(3.3,3.3,.16),Ce(0,0,-.1),1711914);for(let R of[-1,1])L.mete(fn(.18,2.4,.18),Ce(R*1.1,-2.6,-.1),3817807);i.add(qs(E,je({obra:!0,map:Qu("flecha",Sw),emite:t.faros?.95:.35,doble:!0}),A.map(R=>({m:new $t().makeBasis(R.sg>0?R.x:R.x.clone().negate(),R.sg>0?R.up:R.up.clone().negate(),R.z).setPosition(R.p),o:R.w})),!0),qs(L.geo(),M,A.map(R=>({m:new $t().makeBasis(R.x,R.up,R.z).setPosition(R.p),o:R.w})),!0))}let b=new Ve,D=new Ve,B=[],F=(I,E,L,R,O)=>{let U=_i(n,I),H=Go(U),N=g(U.i),K=[N[0],N[1],N[2],N[3]+40];for(let G of[-1,1])D.mete(fn(1.5,12.4,1.5),H.clone().multiply(Ce(G*(f+2),4.6,0)),2106927,K),D.mete(fn(2.2,.6,2.2),H.clone().multiply(Ce(G*(f+2),10.6,0)),L[0],K),b.mete(fn(.3,8.6,.3),H.clone().multiply(Ce(G*(f+1.1),5,.7)),R,K);D.mete(fn(f*2+5.6,3.1,1.5),H.clone().multiply(Ce(0,11.9,0)),2106927,K),D.mete(fn(f*2+6.2,.35,1.9),H.clone().multiply(Ce(0,13.6,0)),L[0],K),b.mete(fn(f*2+2.4,.26,.3),H.clone().multiply(Ce(0,10.15,.7)),R,K);let tt=Cf(E,L,O);l.push(tt);let ot=new Bn(f*2+2,(f*2+2)*160/1024),Et=new Float32Array(16);for(let G=0;G<4;G++)Et.set(K,G*4);ot.applyMatrix4(H.clone().multiply(Ce(0,11.9,.8))),ot.setAttribute("obra",new de(Et,4)),B.push(new re(ot,je({obra:!0,map:tt,solo:!0,emite:t.faros?1.25:1.05})))};return F(n.s0+3,"SALIDA",["#c4162a","#ff6a1a"],16777215,!0),n.cps.forEach((I,E)=>F(I,"CONTROL "+(E+1),["#0b4f8a","#12a5d8"],3528447)),n.abierta&&F(n.meta,"META",["#141824","#3a4258"],16777215,!0),m(D,je({obra:!0,col:!0,brillo:[36,.5,.3]}),{sombra:!0}),m(b,je({obra:!0,col:!0,solo:!0,emite:2.2})),i.add(...B),B.forEach(I=>I.frustumCulled=!1),{grupo:i,suelta(){i.traverse(I=>{I.isMesh&&(I.geometry.dispose(),I.material.dispose(),I.dispose?.())}),l.forEach(I=>I.dispose())}}}var Vu={e:2.7,p:"XxpYLFKyoBlILPmxixc9LJux9BpeLHiygByhK3WvbRF9KzGuRBUqLCSx7xEVLKSwhBEXLI+wGxEuLJ2woBBXLKmw7w+rLAqx3AzvLTOyugr4LSGy4Qv5LTeywQn4LROycQHpLbKxMwf3LfaxAADwLcSxbvfjLcixOvruLdOxQ/XwLQqyLfP3LUqym/P7LUayvOoqLCSxEe4VLKSwLe4WK2utNtOCLUu+MtxOLsy50N0sLke4QNtMLuS6M9lKLnm9ZNUoLgHHGdVDLqrJPdUiLqzJ8dQ5LnDM9tQdLpjJ1dQsLkXPidTiLXvbnNT5LUPYwNQdLinSYtSzLV/hydUqLojEZ9b/LVfCxtBYLcTFNtSFLe/lWtM0LdDlCdEILF7lTdLCLKTlTc3lKTXPYtCRKzLl3tIDLb3lKM36JybWU81cJ7DjVc2RJ8Djes0CKOPjLs98Ksvkws8LKwHlVc0WLBLFL89OLFO9PM4PLFzHAQ+3JqOn5xxvKFWq1hrkIzanlCWKJ/6rRSCYKwauXh6tK8ytRCC/LKqvUh9sLWOxECSvLL6x+iWQLfS1di3FKS2zGSE8Lmi3px8+LoG2yyNULu+5NyoqLojEeStsLci72SZFLl69xiVJLha8wCRMLuS60ycVLuK+MCr6LYnEnCooLgHHCisdLpjJ6Co+LqTJpTJZLMW+uiqHJ4Kuqi/QKru2Oi9YLcTFtzJXLOzB5CTHJKCpWzINJB6ueDISJs+vmTIwKeWzszLlKTXPHDJhKR/ZpywzLeblni+RKzLlPjALKwHloitlLaTlpythLe7l4Ct6LQLmuyuPLaTlnCtsLenkrCuhLYnjkit4LYjjniuzLV/huCuZLYjjiyvKLZvedyviLXvbRivSLUPYZCv5LUPYwyoiLqzJQCsdLinSKyssLkXPsy3CLLnlIy0DLdPl+C4ILHPlAACUKsSqAxE0KeupxA0MJZGmPPIMJZGm//C3JqOn6fDFK2+s2fH9LIOugQ1dLYuv3w5vLH+tFPCyLByxfu4bLJ+weuhBLKqxCOVbLGmybOZRLCKymORqLKOyB+TNKyuwKuSFLOay++IHLfazh+4HKcmppOLDKZarruBsLWOxYOAwLma2D+AvLte2g91yLXyyVtDQKru2odgRLCizvNC8Kf6zbNqKJ/6rdM3GJ7yxA9kdJZ+qZ95YJIqopc0NJB6u880mH3KrvN+/LKqvwxwjKjKsaBtqLKOy1huFLOayBR0HLfaz8R8vLte2nzJMK+y48uLbIc+mouGtK8yte811LMvBYc36K8O7Ys1bKkq2I8uHJkTEfszCJza1MMurJAK6Msu2JfG9QMuVHpqxZMvYHHWwOsvGJCnIEMugIXq0e8wMGeTfjcwsGe3fnMzsGR3elsxuGf3fQMzVGOHfVczmGOXfFMy0GNnf58uOGNHfhsu4GAzVkssnGKrfq8tSGLbfRcvSHyPQM808JL/iR839JPTizMypIMbhscxAH2fhGCsxLmzMMCTNMzLf9SP6Mynf7yMINFHhrCNDNEPjkiR4Mwfd4yQwM+HaaCb0MXDVvSpWLnnIsCfDLznD4yfOMC/ROiHGLzC55SAeMNW6YB+pMuHKzB7hM53TxR4zNEvWZR4aNeXgjh64NKTbZB60NJXbWR4/NTfjQB5bNTblQB5yNdrmQh6CNSToSx6ZNf7pRh6ONRPpSB6VNavpqh6gNRzqTh6bNSLqVx5rNS/qbh+1NRbqgSGyNdzp9x/CNQfqgyHiNcrpryHdNdHpFyKhNaXp9CLtNG7p1SLING/pISPGNFzpESPUNFXpJCPENE3pFiPONOXoDCOYNFTpTCOdNH/nfSNvNPXkASNgNE3akx5HNO3Y0NvNMzLfEdwINFHhVNxDNEPjp9wINCDYHdjOMC/RmNn0MXDVUNjDLznD1N7QLz25XdiILxjDwt6ZL1S5697aL1C5oOCpMuHKreFyNdnmm+EaNeXgcuG4NKTbm+G8NFXep+E/NTfjwOFbNTblh+GdNSDqvuGCNSToouGbNSLquOGVNavpCeDBNffpVuGgNRzqfd7iNcrptd7gNdLpUd7cNcHp6d2hNaXpz9y2NFfoNN0PNXzpqd1wNZHpC93sNF/p39zGNFzpldx9NPbkbtt4MwfdQ9VWLnnINOHhM53TO+EzNEvWM+F8NPvY6yUdMi7XoCpALuzI9yd7L6PDPiGZL1S5XB95MujKZR68NFXeFdodMi7X7dySNEfpidVLLgbIEN2wNGXpXd6uNdTpneFrNTLqeOAEMtzHbeFHNO3YqzHtGc2pfjMsEgutQzFlFTepwTMvFdWtEzOVEKiscDNPERmtrDCTEHyppCc2Eaan9jGAEAWrOjOVEOSsWzPREA6tkSVEHVenDTImH3KrnDTYHHWwzTTpJfe/3TSHJkTExjTGJCnIijTsGPvUzzRBGbzUrzTDGGjVgjMXGXvfVzRxGHLZNjR2GJjfYjRCGH7fcDQkGJbfZDQ8GLHfbjQnGKrfRDRkGMjfMDR5GMzfAzShGNXfxzPRGMXf1TPFGN3fkzP9GNPfmTP2GOrfdDMrGfnfcTMyGcLfajNtGQngZzNyGa7fajPXGSLgazN7GkrgbDNnG4LgaTONHMrgzTI+JNLiNDOqINfhRDMOISraUDNBH3fhuTL+JAjjrjKGJS/jhzIBKPPjrDKPJ8/jnzLIJ9DjrTJaJ7/j0jB7Kt7k0DTRIx249DSDIZi0uzTSHyPQYTPcHR3h1TPKGI7fKRbUIfulHA6FHZukXv65H62kXPQ4Im+lC/mcGRWk5PGFHZukZuJdG7Wlb9pEHVenVc7tGc2p7c6fEzWpH9l7GCKnddybE6Cmpt9xFf+lKdvOEu2mUNm0EWSnFNC9EEqpWthVEaGn19heEbmn4t7+FCSm9/cjFiSkPPVCFjOk9O48FnSkLew9Fp6klvNHFkCk3eT9FUKlqODPFdOlWumVGMmk6OYMFgulaOksFtKkXvgSFiOkAAABFEGknfwQFEKkWgMnFD+kVSU7IpOoxTSAHrqxeB1rHeylrBtTGEilIiESFSSmiyObE6Cm1yTOEu2mriaVEWinWiBxFf+lWB/PFdOlIxv9FUKlCQgjFiSkogcSFiOkagxHFkCk0xM9Fp6kDBE8FnSkmBYsFtKkGBkMFgulpjI7JmTjpzLWJpXjXzJTKADkI8+PEJepbcwrEjStCs6AEAWrxsyVEOSs4cyBEBqtl8zYGRbglcx8Gj3glcxnG3Xgl8yOHLvgn8zcHR3hWc3ZJofjsjQTIBazKjOLECqtwDRdIhzNUydOEcenyh+0FRemshzyFaOlwwpEFmOkTwf3FVSk/ADtE3SkBP/tE3SkKvuHFGmk+PcmFlWksODSFQOmrd90FS+mFdThEMyoo86OEHuq9cx9EPusPMuAIZy0NMvoJQfCQMtdIhzN0QzJLVqyAADDLdSxfBHtK6uwaxs7LK2yL/PJLVqyhO7tK6uwleQ7LK2yOtkaLn69cTK3J9/jnTI5JNLi9TGsKDnkRTMcGfrfgC9qK0Xl4zN8GNPfDjRWGMrf4MtDGMbfXtRlLaTlWdRhLe7lUc9aKt3khM2IJ8/jgs2CJS7joczuGPDftSvqKq4ltSv6KlQnfivrKisp4ilgKjgyoijTKzwtvSkzKlUyciZ7LsgjOyeBLVUngR+aNdr/NiLENQn+pSEnNoz3MCH3M1sMziJEMr8U4CVeMccVjiCtNAwIqSHuNdvreyEFNmntgyHhNS3qSiHgNTXq3CHFNQbqFiKfNfbpHiPDNKTpyiIMNb3p6CL6NBrvGSPJNHfqHiPHNHLr0yIONTb0tSIsNRn3MiOcNDn9IiOuNEX9fyNENLoAWiYKMTsQhyX5MTwMFigVL8cXBCgmL9oXhiVyL0MgsiNZMbsYINpeMccVttkaMUwQ6tcVL8cXVtQGKy0n693PNSH+iNoIMkwMwNyONC/9B93fNAf6Ht0ANTL0BN3mNAntCN3sNBbv4NzCNLXpfd7hNS3qhd4FNmnttt7gNTXqCd/YNT7qhuHZNU3yy+GZNY7qoeGZNYnqU+HkNTb1IuHkNXn46+DONRH8jtl7LsgjCNiZLI4qxdiBLVUnZ9fPK1gtWNZBKjEyHtZgKjgyUdTyKn8lbN06Nc7p692fNQnqJN7GNRnqjuCZNeT/BuGmNWPqb9p0LzIgQtxbMawYJt1GMq8Uwt74M0wMaTQBJlRCcTQ0JXc/LTRMJhJCVzQeJjxC4jOUJuFBdzP0JoJBejLMJ6VA+TJhJxRBlTCsKNw+ezF0KMg/ujFZKP8/kixnKZw6ZS1UKQs1KCqIKQg4vymTKZs3/yvnKiMmtSqRKpYu+zNGGKItgTQgHMg0dzRDGBozfjR5Hw43pjLDI6Y1fzQgIuc5cTFyJzQ6DDIjKEVAlS4jKbs8eTAqKIkxyDGuJjcxuzE4J4ArXDJVJXYshzCKKGAqRTPFIS0uljPZHmEvMS7eKTwolzPhHkIvnDOaHlsvnTOeHk8vpTMpHjovmjOPHoUvoTNZHlIvpDMjHlYvrDPRHSMv7DPqGQ4uBDRlFhYt2zNMG3MuJjM9Cmoq5zLTCE0q7jL0CDIqqDJ4Bw8qkTIABwMqljIaB/4pFjJdBTQrhTLJBiMqdDJ7BmEqSTKLBUswLjJHBUQwbzP5C54q+jMyEu4rBTRYFIEsyDNqHMMuqjPKHVYvtzNBHf0usTNKHZkvUDQPFOsxsTPnDf0q5DLUCHUw+zPaEX0xljEaJ2crbTBiKEUqCCylKism8zF2BZkrVjLUBiQqZzIkB/4pADJbBVUwf8zyDfMqO8yLDycxsMsRFMgxictDGBozN8xjFEoskcz5C54q9MynIakzf8sgHMg0gst5Hw03gcsgIuc5j8s0JXc/HsyUJuFBhs3MJ6VAJc6jJgE5l8sBJlRCxcv1JWVCYs4yKAVA9M0jKEVARs5ZKP8/wM6DKI8/a8+sKNw+OMxoHM8uY8yeHk8vW8wmHkYvvMzDITwuA82FI2gtaczeHk8vQ843J2krJM/NJ703m9JUKQs1a9EjKbs81NWJKe83atNnKYM6PNaVKYE3vNZ7Kf82S9WRKpYuzNHeKSEoAdTnKiMmd8+JKEcqFMzqGRsuJcxLG4AuScw+HQovVMzOHTAv2s13BT0r2808BVYw0s1HBUQwHM3UCHUwe83JBiMqt82LBUswmc0kB/4pEs30CDIqTDT6I+88TzTeIHM4UDQcHM40ODQ0FnYyCDQxJilCnjEyKAVAlC0dKbU7RCl7Kf82bzN5HkkvFTO9ISou0zNkFgst+DJQCl8qsssjI3E7sctyHxU3sMscHM404MsSFOwxbNIdKbU7D9S3Khgmkcx5HkkvNcxEGJUtMs16I2Utas4aJ2crk89iKEUqxx7lNTD1ix7aNUvyJB/PNQr8dh7KNcjvah65Nb3tZB6rNTnsbh+yNWnqXx6cNcDqYB6hNUTrXx6ZNYnq+h6mNWPq9yDXNSzqoSsCK0EleiMCNJ4AyCLSNAP32CLINBbvDiORNLLp7SKtNKjpoCGrNRTqWB5oNX/qWh6INcDtch9pNeD/fiB7NBMIrCMqMbEYXNuwMjsI4txsNC798tyRNLLpvdS6Khwq6uCeNQ/8ruFpNY7qgt97NBMIats5MIYcgN6wNR3qBSbrKKJC/RxGKIhI0jA8KfxGNimIKQI4XSfiKOs9ZRcbJ35NfRhsJwxLIBhVJ9hLmhhyJ/xKBRsQKMFJUhYNJslasi82KJdOsSb1JuZVVhyUIeplYyaWIt5hniQjJC1fWB2HH+RoPiSvIHZlVRmSHnBq6yJyIENmWR/PHxNoTB1eH/No5BSEHetrVxReHRhsnBRWHQVsZRWkHcJrJxR5HQtsSRbbHXhroRctHgZr9BJyI+5iLw/qHxppdg27Gl9uNxQvHSNsaBQ5HRNsuBQ2He5rCfPQGmNuAAAvFZByAADmF+5w/+7HFa9xrPRZFEhy+fzgD5ZxkvTnHEpsMg08H1tpARZlFSZxRRF3FNNxbQ8rG5JtCRb8GXJtYfTpCvpv6RjrDkhv5A15Ctxv0xOVCUBvDQ/RCElwLhCaCEhwdRHOCA9wyxLOCOZviBYCDPFuwRimDKZuexebDO9uRRdoDOpuqhmfCxpuWBkLDExupCDeBiZtUhpgCq5tHB3nBoFudR2oBlJuvh2yBkNu/h2yBi1uWR6yBg5u3x6yBt1tViCKCrhrniFFEwptrh6rFZtu0RuIFiVv3iGPFzxsswCRH09o8Pv6IIllYfF7IQtlO/CzIP1nLew4HUFsWut0Hf9rqOKHH+RoUOtLHftrIOs9Hd1rM+tSHbZr0uovHalrN+kXHY5q9eYNHQZp8ecNHcNpZucMHXVpS+YZHepoVOotHOpqgOoKHVtrguUWHZZoG+nCGnVsQeSQFaxv0enzE/1wS+xcDitwXetXCu9u8/DRCElwcu3MCPBv0u+aCEhwNe3OCOZv2ug+DORuKekUDOdueOkCDPFuKuWZCbltHOYRC8RtaOTkCP1t4eMvCCxuQuKyBkNuruKpBl5uAuKyBi1up+GyBg5uIeGyBt1t1NyqBvNr5NxAC3BqotdmCvdmHtr6FOVqQNaYFUpnsNheFrtpFtcuGlhmkNHyGrdeidQFITtewtZNIIRgvdnKGDxpQdy8GglpwtvrHiZkRN1OHgdlc9yqHn1kVdsjH/djd9zZHpNkY92KHvtkft5BHoBlieNeHblnluQuHTNopOQ9HS9o79zHFZtsqQ7PI6BdOQqCIR5kpANIIABnXwxjI9peWgbRIp9giQo0I19fiAtOIxRfegkhI5dfEQ16I5xeqA2TI1ReKw6wI/5dpA7RI5RdFQ/4IxddjQ8fJJNcaRB9JDpb9A9NJOpb7xKDJcNWfRHtJHNZ2xSiJclY6xCxJG1aoBQqJltTxRPXJRlVLBa2JhNQcBV0JqZRewgRI8lfpwcFI/BfFAf9Igpgvgb/IgpgNgYBIy1ghgYAIxJg4AUNIztgDQYGIzNgqwUWI0Rg/gM2I5xgbAUgI09gpgQ4I2lgNQNMI4NgOgJRI41gJAFTI5NgAABTI5Zg2/5YI4VgxP1WI35gyPxSI3RghvttIYBkVvs9I1pgkPolI0BgUPobIzVgVfoWI0RgHPoTIytg7vkLIyNgQvn/IgpgoPkCIxhg5/gCI/pfVfgKI+BfgvcWI7hfg/YmI4dfdvU5I09fePROIxRfofNjI9peWPKTI1Re7/J6I5xe1fGwI/5dXPHRI5RdV/HPI6Bd6/D4Ixddc/AfJJNcDPBNJOpbl+99JDpb8e6XJAFbFe+xJG1aEe2DJcNWg+7tJHNZO+zXJRlVYOsqJltTZOpzJgZSkOp0JqZR1Om2JhNQqegYJ35N8edSJ95LludoJxxL8ucDJ2VVxfkGIx1gqwOdIFdmrukNJsla1O1xIjNllOt2JGtggALpH7dnWv+rHyVoiydoIeFiICXQIN1kwyXoIGVkyiYeIZRjwCYRIZpjDic2IVljJCraIS9gtRb3HIdqLBn8HC1pmhgMHXVpDxj6HL1ptRkZHepogBw6HdhnXBs9HS9ogxxQHcBngyFcHoZl6x6vHXtmjSEgHo1lnSKKHvtkViDUHTJmqCJfHv1khyPIHopkMyT7HjVk5CfJH7BhqyQjH/djDCaWHrRj+yz1IStczidCG3Vm0yOqGxholSfjGENogCTTFc9rjSiQFbJoLydwCvdnbOedDHpuvOVHED1vauaOCxxu4d8tEBdtcSPuHm5kcSW3H4JjRSV2H7xjjCWeH6FjGCb9H3JjsSafIGdjtiYDIVpjyibPIG9j1ibzIHtjftEhKfI8zM4YKRpFp9NkKa06otD3KN09ytaIKQI4qNaUKXU3+9nrKKJCodm2KIs/a88jKUJJA+NGKIhInN1HKEpEZOdwJ89K8uTgJ8FJA9AlKINOkdsWJcNc3dkEIgJj69X4ISFg1N40Iihkp+DPHxNoHtOHIiNcm9dSIRZiINnTIF1j4tgkIUljzthgISljKtnzIHtjFdkcIXZjQNkRIZpjPtroIGVkwtuvIHZltOJeH/Noq+aSHnBqFd1yIENm4NrQIN1kcc+wKCk/js6BKBhADM+YKIE/VegjHgNrq+nPHXVrk+qXHcJrgjDgJqtQ3S7qI0RXXCxjKZo6Xi/3KN09hS4gKd88ZCJHKEpEeCmJKdg3WCmUKXU3kTCtKBY/DjDNKIU+aTLgJ99AKjRbJmtCbTMBJ7pBbDQEJrFCVTQqJoVCaDQQJq9CbjQaJnRDbDRFJs1EZDRnJs9FbTRLJtVFaTRVJiJHHjRMJrNKbjT+JbVINDQQJVNMSjSyIzZQ1TMgHXtX8DP7HOdWJjRzIYRTNzMPFmZaMTPtFcRZuTLLD6taiDJIDsZaUTJcDtVaayuZBkZjkisJBwpjHStaBsJjOCskBnhjTytWBmljOysxBnxj6ic9Bk9ooB+xBpNtLCOqBvNrwCVrBkhqqSqfCHJkpC1gC5tgKi7fC/1fFyx0CEtiVicTIQ9jAyoIGc5lWy+rGrVd3S2tFdJgSi68H+NbkzEEDv9b6TC4DbpcbzF/KAVAqTFpKDxAtwjQCKZw9wXOCLxwBwOmCNlwCfrOCLxw+fzLCMlwAACRCLFwSffQCKZwAADKCM1wMylpKWU3DhvgJ8FJpxhBJ9FKGA/JIwtdDg1PI4FefgjoIqpfMwbZIgxgFQUEIzpgBgQcI1dg+vscI1dg6/oEIzpgRPnRIvpfdvULI0Bf6PDJIwtd5RQuHdFrKhUjHaJrzRRSHbZrhBgRHUtpxiG1Bmxs6RzcBmButxiTDG5u9hY7DLluahKbCNRvVhCbCA5wlu2bCNRv5OhMDLdu9uK9BlFu7NyoBsNrW9p6BiNqFtg9Bk9oONhLBi9o/dQvBnFj19QvBpxjutQ0Bmpjl9NzCZVhYtQJB/Vi2tNyCDRiTNJXC4Ng/dHjC+FfFc+cDbVcr81cDtVabc4EDv9bbs2IDr1aAysvBnFj/St1CBli3dEtFzpgCNmDBldpJ83MEvFao8y/F0dZQMz7HORWSsx0G3ZYO8zDIfxTA8xHISBTyMuoIu5R4stMJrNK1stbJC5Oksv+JbVInMtnJs9Fkss3JiJHk8tLJtVFlMtFJs1EqsssJpVCk8swJgRElMsEJrFC1stbJmtCk8wFJ8tBmM3kJ/BAV85sKE5AO9GJItZYDswcJJFQetchKdE6zdZpKWU3O+dGJ7tKk+9OJDBbrtpvH6xjZdqYH5Bj1tn8H2FjqtkyIGZj1zOIHshVDjR0IplRPjQ1Js5EkDFAKENAGSSqIFRlwcsvJiJHwss1Js5E0ssOJopCcM5AKENAT9kSIWVjleNDHZNnHttrH7ljks1uB8kpjc2FB9ApYs1kB8kpX814B58pYMx4DDYkjs2CB58plsxeDB0kyMu8EVkZussKGAvgucsGGCXgjcsbGBfgRc40Jygre8x6H9cu68tAItEfQMxJJScHZsyPHgsvbsz0HgEveM+HKB0qcM4bJz0rqs1YJUssVc2qB8wpTM3aB9MpsMvGFWAGf8uqFrYBsMubF7D2lcsuGA3gHNRzLUjmVNMsLUbmHNRyLWPm0dPoLHH3OtSALd7mstOyLAH9SdK7LP3liNP0K4QNmdN2LJoCttBUKf0oKs90KiLli82wJyPkT82EJzPkV815JtXjEs1AI97iMc1CJCbjVM3cJZzjkMyHHB3hlMs6F1386swGChoqucwvC0EqgcymDHgqTcxdDsUqKMxFECsrDcxNGFUtGszzGc0tYMw6HvkuK8xYGzEuqtJEKgInRNOBKmwmrNOtKg0m/tPrKrEl4dPTKtUljsx0Gp3gOMzKGDLgj8xlGVzgG8y0GCzg18t8GBzgHNTNKkYl+NOmKvMlmM9jKBsqU9RYLWvmRdRRLU3mfcxdDtMqf818JXHjfNBkK4nls8wRGTvgyMjKLT4O98jGLdYOQMnDLYwPNc67LQAXdtKqLfIb1dLBLRMcT9CyL4AWitNIL9EYbNALMPITcNEDMPwUFM/8L48Sjc3WL/0Q+stYL6YRC8yeL3EPt8pcL04O4cn2LjoNQsmvLq8Mq8gNLmEMychALmwMxcgiLk4MnMj7LYAMl8jyLbgMoMjkLWMNodMNL40ZJ9LqL7YVF9O9LSocrdMdLn8bStO7LTYco9PhLewbddOpLUocstNnLu8asdOxLkQawNMzL2oYmdNmL9EXwNNLL/cXuNNHL5gXudNSL50Xo9NdL1cXftNvLxcXptLALyIWR9N+L8UWANOcL3wWu9NKL5UXWyxHLJkC5CvNKkYlAizrKrEleCz0K4QNIizPKvclTiyyLAH9titTLVDmty27LP3lPSzjLHb30it5LdvmxSuCLWvmqywtLSrmLDL8J8gMszBTKiLlijCHKAQquzE0JykrTS9UKeIouSyAKoomUy1DKiAnaDBjKBsq8Cu5KtMlhDN2H+ouaTOHHhwvkjPvHhQvUiysKiwmEzQNI3Uc4zPkJCkMwjOLH0kr8zNNGFUtnDNuHgUv1TNYGzEu5jPzGc0t2DNFECsrRzMvC0EqFjMGChoqHTMrCvYp8jIzCf8puzIACOUpwTIiCMwp2TKoCO0ptDLaB9MpnTJgB8QpqzKqB80poTJ4B58pqTKdB4EpkjR2Fl4GUDTGFWAGbTQMF178dTT6F53hUDSbF7D2czQZGDrgazQqGFDgbDQpGDjgZDQ3GDXgaTQyGATgOjRsGBjgKTR6GEngADSgGCXgyDPKGDPg0DPCGF3gljPzGHTgqTPkGCngcTNlGVzgVTM9H/DhcjN0Gp3gcDOHHB3h7jJAI97izzJCJCbjvDL8JFrjrDLcJZzjsTJ+JZbjqTJ8Jr7jtjPJITEQsDKGJxPkfzToGuwKajNeDB0ksjNkDpwqSzSWEusWfzOmDHgqszNdDsUqmTOKHh8vpjKMCLwowDIRCTwocjKCB58pbjJsB7MpODS8EVkZYzRCFB4RRjQCGK7gSTTmFw3gczKFB9ApyjNrFt0sgzNdDtMqdTKwJyPkjDL3JEzjTTMRGTvg7zNvGBLgEjRPGAvg5zb3LQQPzTaNLiEOyzG7LQAXBjRYL6YRvjavLq8MVTcNLmEMOzciLk8MHzb2LjoNSTVcL04O8DOXL2EPlC8LMPITnC5OL3EYwDbDLYwPkC4DMPwUdixIL9EYmiw5LmwbsyykLU4ckC3FLdQbVzDCLboYCTfGLdYOODfKLT4OaTfyLbgMZDf7LYEMiyypLUocXSzhLewbUywdLn8bUSxkLusaTyyxLkQaTSzyLpcZPCxBL/YXQCwzL2oYZyxmL9EXRyxSL50XYSxPL1UXXCxVL0gXgixvLxcXAC2cL3wWuSx+L8UWWi3ALyIW2C3iL6IVVB7INaXvmx7lNZ/26R7WNRn7ix8iNQoDPR6gNUXrOR6bNcPqNh5oNZDqKh6YNX/qjB9tNQUCjh9TNQ8DFx06Ne4DvB1kNbEDXR1oNdQDGx1qNfMDzxxfNZ8EohwrNawGWhzrNFgHlhwiNf8GgRwdNTUH6BsWNeMHUBnuNO4I0xcfNYwJ/xMeNd0KqQ8cNQcMNgvsNNcMcg0cNXwMNwscNd4MvAYeNW4Nwf3wNLQNPwIgNbsNwf0gNbsNRPkeNW4Nj/LsNHYMyfQcNd4MjvIcNXwMV/AcNQcMAeweNd0KpuPrNFgHLegfNYwJ3OMbNYgHoxm/NeTqyRf2NeT/CR6ZNZDqTA1TNmbzi+BTNRsDF+HWNRn7deAiNQoDZeG1NZ/2P+HiNe74ZeHlNZ/2yuFoNZDq+OGYNX7qL+KZNYTq8uOoNbHqXubANffq5eneNSHrGu7NNV/r8+vwNVPrSvAKNnbrvPQdNp7rOvkpNszrhQT7NcPrxgYoNrnrRAsdNp7rtg8KNnbrGxbeNSHr5eJqNfMDL+z2NRICcwQfNjYDf+MdNTUHXuMrNawGauMiNf8G6eI6Ne4DQNQPBkFi39MNBolhUtIuBp5ex9QZBktjozBPDn/XlDI/Em7kKzIZEWTl8zCYDWLo2DALDhXoBDHeDPnoUTHUC9XppDFMCg3r1jFPChTrXjK2CNTpsTEkChnr7TEJCvzq+jHhCc7qETKcCZfqLzJDCV7qTjJOCHnpcjJ7CKnpfDJeCHjpgDJPCDjpgTJJCNrodzJhCGHoeTJRCJ/nbzJVCIPlYDJbCGjiUjJfCIXegTFCC3rVVDJbCADXSDFLDKHVbjEBEOLVGDLkEfzVOTFJD/vVtzHlEOjVbDOvFGXizTPKFYzhHDSxFszgbjS1F/LfdjTwF6vfCDR0FynVqDSpGAzVUzJTCGXcUjJWCFPaUDJrCArWVjJiCDvVUTJtCH3VUzJyCBrVYcuNGDjV6M3kEfzVXc9PDn/Xksu4F97fWMupGAzVv84PENfVTM7kEPnVmM7+D/LVv85JD+DV3s7DDgHW7c7WDffVCM8uDbfVuM5LDKHVhM4/C5vV3M1jCBnVuM2TCBrVrs1wCDnVqs1fCHzVrs1fCIXe/M7eDPnohM1bCDXpiM1qCHPpks2HCKPpI848Chrr5MuxFrng1c0ZEWTlDs+ZDUvoejS4GAzVQTEPENfV+DAuDbfVJDJjCBnVJjJCCGXcJzJNCAjWPM88DaroWM5AChXru81rCKrphzJDCMvpQzIOCaPqFTLZCUzx8TEECnzrBDL1Cdbu7jELCknrVjJBCTv+JzK+Cdf0WTOTBRX2cDOeBS3pdjJ2CP/pITJxCdHqcjNmBQPnajNlBZnkcTNRBUHpcjNnBa7vdDNWBUjrajN4BXryvTIrBn8I5TIDBrUDPDO4BU36kTI7BjwNhzIuBjkNaDI3BuIRUTI1BmgWSDIhBmoWPjILBroaNDL4BcQaKjLDBcEeIjI+BaUmPDJmBVwodjIcCF0NZDIECWgDazLGCIIIazKLCGUNYzIhCBMWWDKPBzUibDJkB3EkdDJHB0kldzJaBzAlgjJPBwImmTIyBzwojDJEB80mmjIrB8comjIvB28olzIhB4IpmTImByspTjLhBZMqODKgBcYqJTJLBZApITIwBTcoCDJBBdwqEzI6BRgqazIjCHPVaTIgCPrWbjIiCA7VZzIeCHXYgDIRCKjjZzIbCFHaaDIZCF3cbDIXCGzekTIkCJTpljIUCEvpUjNGBVTYUzNGBbTWSzNRBQnVSTNSBb/USDNTBZ7UYTNnBQ3iTzMuBUrpRzNABdfcTjNDBW3fRzM+BWzakDN9BVLrLDOnBSD2SzNTBYry4zFqBV8rCTJMBV8rCDKyBUQiIjJABmsWysxXBhHpjsxmBQPnlsx4BXryq8xLBWrfj8xRBUHpjMxWBUjrjsxnBZ7vxMy4BU366szkBen+Ps08BoEIp8yTBRX2G80DBrUDec0uBjkNb807BjwNmM03BuIRqM1SBmQWuM0hBmoWws0LBroazM34BcQa1s3DBcEe3s0+BaUmnc0hCBMWqM2PBzUils2YCGYNGM4cClXrqM3LCDfq783mCUnxn80RCWgDrs1PCTn+rcxGBbTWrsxGBVTYlM0jCC3Vec1DCMvpb80kCJTpas0UCEvpns0oCFHat8xSBb/UuMxTBZ7UusxDBaDVAc4+BSQr981MBV8r7c06BRgq480vBZ8oqMxHBQriucxABdfctcxTBYryw81QBt8R+M3lBdEeHc5qBV8rccx+BVLrrMwqBUnpQDNsBZvkJjN2BanUQDISCA3VVTI/CMLpujELCk3rLTKKBxQjwMxsBZvk2sx2BanUwM0SCA3Voc0gCI7pR84RClXr3c1DCTr+fxwbEfilcwvkEOekUQmxC2mmnx+RFeClPeCxFeOlzMycDx2ttcxjEBKt+M3jB2Kuc87cB9Sty9gFCBOqatDfByisvc/IB7usY9pkDG2oQ+YLDyimNDOcDx2tKDNQEN6sIzMREEKteDI1CuWtCTIgCCuuPi/5BzSsDydECOyp4ibmCLepqyaBCX+pnSVkDG2o2CTjDeOnjiQQDsynoCM0Dp+nBCM4DoenaCI1DnGnXhkPCq6npAsnCu+mTQnuDLWmJQkTEZSlgSETDlqnbiD2C9entR0tCCaoYx+VCGSoPx80CGao3xZDCFSnEBRFCCGnHxFGCPimQw5ICNmmrAtKCMSmVPRKCMSmIOlXCFGnweA0CGaojuCUCGeoxvEmCgSn8OtdCB6n4e5iCPSmvfFnCNWmOODfCXCorB9pCa+or/axC2mms/buDLWmjfTkEOek2/YTEZSlyt9FCwuoNScFCBOqxzHNBxuu9THjBz2uCDLpB1Wud94HDl6nlt0oDnWnYNw0Dp+netsEDs6nMdvZDeSnrdoXDS6oCzJ+CFyuKScXCECqhAVSCNmmDRRMCFGnDx8uCJKoVvRRCPSmJelKCISnw+AzCJeogiEUDoynXB9uCJWofyQQDvynrdhOEcenH878B3Cu3CbHCPGpwtD5BzSs19gXCECqft4UDoynONvlDROoVOBpCa+o6jApBjZbRy8jBvFchjAjBqBbYzFHBp9aTDE7Br5a2ysgBjZiISwNBolhOSsZBktjudAjBvFces8jBqBbDNAjBjRcnc5HBp9aFs8pBjZbtM47Br5aUDF6BotaYi4vBqldsM56BotaiQ9uCG1wwQ9uCGhw+Q2zBj9xxRJ7CNhvWg9hCHdwGA9WCIJwww45CJZw5gU0CARx+vwzCBBxE/rnBqZxGvo0CARx2/BCCIpwtvMbCNFw2OzeBsZwlvBPCH9wP/BuCGhwkurfBm5wzwqxBm5x/vGpBi9xy+reBndwNRXeBndwbhXfBm5wZxXgBj5wChW4BnZwqBS4BoVw7QWrBpBxcRKoBr1waROqBqFwBwOqBplxAACpBpxx+fykBoxxE/qlBoNxLvWoBmBxj+2oBr1wl+yqBqFwm+zSBoZw0evSBmpwWOu4BoVw5erTBkZw4OquBmVwsOrSBj5wquqzBmNwlerVBj5wcBW4BmZwUBXSBj5wGxXTBkZwLxTSBmpwZRPSBoZwbRLSBqRwAA7RBhRxLQ/SBv5wmAzRBi1x0ArRBkZxkAjRBl5x7AXMBm1xBwPMBndx+fzSBnpxFPrMBm1xcffMBlxxMPXRBkZxaPPRBi1xAPLRBhRx0/DSBv5wr+3OBqhwZA0xCH5whfc0CLxw+O+JCB9wIRhRJ1lLMBhTJy5LJBhPJxNLDhIwJSlY1BKAJapWghQiJkZTSBB3JEBbZg8bJJNc0w9HJPVb/Q70Ixxdjwo+Iz5fuAcQI85fiQgcI6ZfbwYHIwhgGARWI0pgRAJkI2FgQQNaI2RgKQFlI2hgv/xaI2RgvfxfI1dg6PtWI0pggvorIzBgjfkMI/tfCPvxJMVaZvkKI/RfRfH0Iw5dRPgUI8BfcPVDIzBfdPcgI5hfDPH2IxVdpfAcJItcOPBIJO1b++0yJRtYieshJj1TNe2AJZ5WlvzSJuJQ3fnCJrFQn/zMJmhRQP7TJvNQvwHWJgxRIAbEJs9QPAlMJkxQsAemJqhQBAl9Jn5QOwl2JnVQlgluJmdQQApxJiNQIhcHJ55NoRbdJr5OjQccJDdcBRapJhRQIgRkJQVZTPinJpBQvvZ7JlVQ9vaBJl1QwPVxJiNQvOpqJpJRh+glJ7xMa+nbJrtO0OdTJy5L3OdPJxNLwAGjJvlQAvZAJilQLhggJxVL0ucgJxVLm+66JF5Zkc1yB54p+cx1E8HjLszHFebhOM+eDajo0M0WEb3lMM4PEJrmCM+WDaboHc5uDbf9Q86iCirrWs5UCpvrNM54CmHrJ85YCubrG85DCjvt6c1yCTj+us1+CTj+qs1ACWsDoc0CCYsIpM24B7Ui1M3CB7gip8twEz0Uh8vlFw/g28uVDwYebc2QB6smucyzCkMmC8yeDwce6My+CkQm2dSYLQjn1ddqMKXo1NdpMPro2dSXLYznq9eGMHLoltTeLQHn2dPELMkX3NPnLMwX4NOhLJ8X3dNFLc4X/dNFLbwXy9PzLa0Xs9IpLH0WatHQK20VFdIELBMW1NGvK7kVetC4K4QUsc6WK7cSBdQKLsQXktP7LjsZCdSiLNsXbNPALIsbC9M9K84YW9NwK6IZ4tKmK4sabtO1LgwXFNLLL24VxdJDL/kVd9GhL/kWJs+IL18SF87DL/ERWctBL68OJc5vL1sR3cxBLw8QPtMLK/4a7s2ULxgTAsmxLXEMU8kQLdYMXMrwKwAOJ8rAK9kPXNCXKzIZws2hLWcWIM9TK2oW+c/LKs8XudKdLQockdC9KkwZyM+GKaAZedDBKT0bHdBeKkAW7s+TKRAW6NAcK0EWaNDmKcsVDtGBK3QZRMxWKxcQq81WK4cRG9P1K3sXoNIPKy0Zn9LxKi0b9dAwKm0aC9FcKogXacllLuUMUNNAK5gZbzJyB54pHzR4D+8dVzQrF6TjfDEuD1fnnjJmB+oovzIZCNIoQDOZCjYmazNxCxElXDIyCJQZszLYB9QonjJoB8IoJjLLB9wheTTqFx3gIDStFibh0jPHFebhcTOrFNLiBzN0E9XjMTIVEdDlyDCeDajo0DEPEJrmOTF8Duzn+DCWDaboDDH6DWnoCDHgDDvppjFUCpvrKDFnDKDpfjFaC4TqozHsCuTqvTGiCirrzDF4CmHr2TFYCubr0DFvCqDr5TFDCjvt8TExCsTuAjIVCjzxLzL7CIsIFTL6Ccn0VjJACWsDXzICCYsIYjKQCP0RYjLVCHINuDG1CnrrQjOVCyIlJyuYLQjnJyuXLYznOiheMAbpTSgrMFroMChDMK7oaiveLQHnbSvbLZLnIyxFLc4XJyzELMkXICyhLKAXKCyiLbYXeCyLLHwXTS0pLH0WUDJ/K3wRSS+9K78Uhi+4K4QU8CscLi8Y4Sy0LLob9yuiLNsXpSxwK6IZ6StALeoXkiy1LgwXciwdL0IXbiz7LjsZ7C3LL24ViS6hL/kWYS3xKi0bby3ZK2wawiwLK/4azzQ5L/sP3DG4L4cRxy6cLbQauS8DKxQZBzDLKs8X+zCBKwEX2TXAK9kPrTYQLdYM/jaxLXEM4y9eKkAWODCGKaAZEjCTKRAWmC/mKcsVby+9KkwZhy/BKT0bvDNWKxcQvy8tK8sULC6vK7kVTC+kKmYWDy9CKogX0S35K/0V9Sw9K84YpDXwKwEOKDcBLnIMIzNBLw8Q2zFvL1sR2jCIL18Sgi+VL6oTYC0PKy0ZCy8wKm0aaTKJK5URZdnMLUEmKNwTMUQaLdzkMDoalt6XM5oOWN8wNBkKFOAcNekEVeAZNU4DYOBGNXgDXOBKNUoDrOBLNW8DSuFRNZ8DNOMmNccG/eJXNcUE8OJeNXIEgeJhNfYD6eIzNTAEVuMZNU8HGOQWNeMHrOTnNDAIduUXNawIouYbNSAJ9ukdNWMKI+4bNa0LVfDrNDEMi/IbNa0MmwRBNKUTxvQcNQ8Nwf3xNOUNBPcdNV8NQvkfNZ8NgfsgNc4NAAAhNfYN+wjtNFkNfwQgNc4NvgYfNZ8N/AgdNV8NOgscNQ8NdQ0bNa0M3REbNa0LCBbtNF0KChYdNWMKXhkbNSAJihoXNawIqhwZNU8HzBwmNccGFx0zNTAE1xwyNVAG+BxZNbwEgSCMNAQJBR1gNWkEfx1hNfYDRR5YNbMDkx8bNUYDsR5TNZEDUR9NNV8DlR9LNUsDmh9KNVgDwB9ANbQDDSD/NNcF2SD7M1YLaiGXM5oOvSToLz4ekiYNLggmKSnMKhMxVCjNKkkzoSeoKuk0VCTOKQc7yx28KIJCbR9IKXFArB4oKTtBzR3sKIxCWR2gKAhELB11KN5EuBzZJ4RH2hwSKNdGvhwIKF9HsRwJKH9Hzxv2JyNI5xZHJ7FKeOdvJ6ZJCfHXJmdNDP2hJoVPvOY1M88Ul/EjMkIdPQcGMg8fABmwM1wS9AKiJoVPZtZOKs8yp9k+KbY9891nKGJDkCtwLf3llyuoLQ7m4yoTLlXmRiv0LTfmryqKLnzmQirxLq3mPCNxNG/pdCiDMGrnfSvdLZPb9Sa7MQDoOSZSMkvoviouLsjJiiXdMpLoaCTBMwzpBStELojMhiNzNGfptyozLqPJaiOJNCTpNCN3NCvpGSkMMDrg/CP+M3rhtyM9NObjPCNvNJ/obCOENJjniSNoNP3lQtUuLsjJSdUzLqPJBNz+M3rhZ9wWNOfjldxCNP7lzNx3NCvpmNyLNF7pzNx3NGPptNxkNG/pC9m7MQDocNRwLf3ljNeDMFXnu9T1LSHmadSoLQ7mg9TdLZPbLh6bNTHq0B2cNUTqIx5qNTnq3RykNV3qDxyrNXHqMx6NNRPppRnCNaTqMB6CNSHoLB5xNdXmABjRNcLq6BHRNR/rLB5aNS7lMR49NS7jEBTyNQDrPB4YNdng6REBNhzruA8ONjbrRgsgNl7rhQQvNoHrmR4vNDrWGO7RNR/rQwIxNoXrAAAyNofrjR80MtXHvf0xNoXr0h+6McnEe/svNoHrFiBIMf3B+fYnNm3rDCGsL1m5uvQgNl7rSPAONjbr/iD8Lwy6F+4BNhzr8OvyNQDrGSHRLyy5AOjRNcLq3eFqNTnq8eOrNXHqFSGnL+G4I+OkNV3q3eGbNTfq0OGCNSHo1OFaNS7lz+E9NS7jxOEYNdngnOG0NJXbZ+EvNDrWFfSaNIjWc+A0MtXHLuC6McnE6t9IMf3B9N6sL1m5uOGUL3u3597RLyy5A9+HL/y4+N7TLyW5KArXMoXIYSDdL/O4CCHTLyW5DSG9L/W4byC1L4W4YSCCL5C4qBteL3K2SB6UL3u37RklLwq21hUdL960ARhfL5e1wgXZLviyMw4EL7qz5BD2LvizmgiuLiyz4gLVLuGyAADELsqyHv2iLvKyHv3FLtGyPvrZLviy0PHDLryzHO/2LvizzfEEL7qzKuodL960WOReL3K2n9+CL5C4Pd+1L7W4/+dfL5e1lPQGL4KzAAD+Lh2zbAsGL4KzDvitMevA4BAxL0e0ywvpNKXZLNJZL8AVe9FoLwoVR8ytK0QQY8oILEcOF8nsLa4MrtH4K74VjdJpLJEWCdIoLBQW09NJLb4XntBpLygUUdBoL9kTCM9wL4cSwdyONOPr2dyiNPjr8NyGNPjrwNvAM3zrJ92xNH/3ONtUM0Xr5NlEMrvqZdX5K9QhLdyLMzUDy9xCNOH9sdm7MJYQ+dx4NIj72NNdK9wXxNOWLOr9wtM8LEoDBdT7LEX0M9RXLYroOtRcLVToTtQ9LVPoUtRsLVDomtSpLXzoy9SkLXnoW9VkLtroxdXKLv7oStZDL0npnNdlMMzpKyxhLb0XUiy5LK0Xci1JLJcWSTG5K78S4TTJKxEPhzC4K4UT6TbsLa4M+DBYL4sSgDTMLgQPVzBkLy4T9C9nL5ITLS5zL2IVKSx3LbsXfCyXLWIX5SzTLBMXwC/IK08UIiOmNArsMCObNO3rKCNyNOPrCyOKNArs1iMVNKfrOSOTNALsQCTAM33ryCRUM0XrTShKMMzpHCZEMrvqFCO0NHTtoycGMRzqDyO5NCfuByPANBDvGCnNL47p3Cr8LaXotilELzvp9iLPNGbxOyrKLv/opSplLszoTyu/LXnoZSupLW7oXit+LWXoiCuJLV3omStOLVDovCtiLU7otys6LWXotCtnLW/onSt3LXjoLSvfLa7o3CaoMY/qaCXVMhLrNiOWNEvs7COlMzYDICOTNIn7TiNcNOL9iiuGLafojiuALUvptytjLdLouis4LYro0itRLTDp1ytLLfDp3ys/LUHrzyssLWXwEizwLEz0KCxdK9wXPCyWLOr9FixfK74bNixmLD4DFiwsKycfsSviKksljysCK/QkZyspK3ckmyr5K9QhDifiL/IT3iU7MXwO/yviKxsTDSytLM79iit8LVnrpytLLWLw0SsWLTf0TtGRP5efTtHmPvGkrN8sPhmjTtH3PgOpTtGUP8msROOMPsmsTtGGQGqvrN8bQBqwTtGQQU+vovEHQAywTtFTQVGwovF2PQOpc+pDPpefOfV3PRmjAAD2PVaf0fhaPxqwxwqjPf6qXg6JPkquXg50PtakxwrBP1GwvByAQAyw9hF9PfGkjRVQPlafvBwtPv6qVCAsPhmjsi5TQVGwsi71P9aksi6gP5Wfsi7mPvGksi6UP8msFxaaQYSwUxalPVmyUxZ6OjKzUxZ+RMysUxbyQN6nUxZLQTOkUxbKRKCobBaQLKC0UxaoQYiqUxZtQPKsUxYHPmKuUxb7O7yubBaQLJ6rShXqNs6zShWlPVmyShWYQpavShXmRFCpShUQRMCmShVLQTOkShV+RMysShXyQN6nMRWQLKC0ShV+QWWrShXxPgSuShX7O7yuMRWQLJ6rUxavQzimShWTQZSpturyQN6ntupLQTOkeup2REuntup6OjKzturMLNe0z+qQLKC0tuqAQ5yutuqMQXCwturtRLmqtup+QWWrturxPgSutuqqOaSuz+qQLJ6rrenqNs6zremMQXCwrel+RMysremvQzimrelLQTOkremlQRGqlOmQLKC0rekWQTGsrenxPgSurenbOr2ulOmQLJ6rremQLAS9remlPVmyeuqWRNWsrenyRAOqrenyQN6nuS98BRpi5DR8BbFSHMt8BbFSHMt8BQdd4Qh8BYF31xQ3BTB2dih8BdVrWeJ8BV9zy/J8BTB3HNF8BRNj/dZ8BT5rHMt5BLFS5DR5BLFS5DR5BAddHMt5BAddxSJ5BHxwLhh5BFB1pwZ5BJx37915BPJwsth5BO5sHNF5BBNjiyl5BKBqA/a+BI13A+d5BBZ1Ei55BCtkADU3BRNdBit8Ba1ozCR8BQVvdR43BR5zQg95BPd2Lut8BRR24jQOBQBY9DT1CaZY9DQCCdBe4jQcBd5hQzQqCeheQzQlCoFYQzQOBQBYQzQcBd5h9SuRD1FqSzS5D1xpVDNqEeFe9SwvEhlaVDPeEMpeSzQtD0Zp9SsGDztq9SykEQNa9Su6FWtoSzTrFXhnVDMHGBBd9Sz9GFFYVDN8F/RcWjR/FW9n9SsvFU9o9SxyGDVYOzDUBakwUzXUBbcr8DfUBejZNi/UBfbW8DfjBOjZUzXjBLcrOzDjBKkwNi/jBPbW1csOBQBY58v1CaZY58sCCdBe1cscBd5hNssqCeheNsslCoFYNssOBQBYJMs3Bahhtcu5D1xpC9SRD1FqrMxqEeFeC9MvEhlatcstD0ZprMzeEMpeC9QGDztq99KPESxatcvrFXhnC9S6FWtorMwHGBBdC9P9GFFYpst/FW9nrMx8F/RcC9QvFU9oC9NyGDVYrcrUBbcrxc/UBakwEMjUBejZytDUBfbWrcrjBLcrEMjjBOjZxc/jBKkwytDjBPbWbQC+BOS4WwAABpihWwBqCbGdbQClD9GeWwBKEN+npf9qCbGdpf8ABpihpf+qBB65pf9KEN+nk/+lD9Gez//fD52ezgu+BOS4vAsABpihvAtqCbGdzgulD9GevAtKEN+nBQtqCbGdBQsABpih8wq+BOS4BQtKEN+n8wqlD9GeMAvfD52eDfW+BOS4+/QABpih+/RqCbGdDfWlD9Ge+/RKEN+nRPRqCbGdRPQABpihMvS+BOS4RPRKEN+nMvSlD9Geb/TfD52eIRi+BOS4DxgABpihDxhqCbGdIRilD9GeDxhKEN+nWRdqCbGdWRcABpihRxe+BOS4WRdKEN+nRxelD9GegxffD52euei+BOS4p+gABpihp+hqCbGdueilD9Gep+hKEN+n8edqCbGd8ecABpih3+e+BOS48edKEN+n3+elD9GeG+jfD52edSS+BOS4YyQABpihYyRqCbGddSSlD9GeYyRKEN+nrCNqCbGdrCMABpihmiO+BOS4rCNKEN+nmiOlD9Ge1yPfD52eZty+BOS4VNwABpihVNxqCbGdZtylD9GeVNxKEN+nndtqCbGdndsABpihi9u+BOS4ndtKEN+ni9ulD9GeyNvfD52eBdc0Bgu65dkVDMGfGyYVDMGf+yg0Bgu6GybYDO2f5dnYDO2fBdf3Bje6+yj3Bje61QapObsB1QZ6M44AHAcYNd7d1Qa7ORnx5PgYNd7dK/l6M44AK/mpObsBK/luOgH7K/ndOKnr1QZ6MzPdK/l6MzPdKgbhOQ4C1vmeOjX91QZoOrD41vmNOjz2KgYBOg/xKgYFOATm1QaeNTPdK/meNTPdTtEIRk+gTtH0RfKf5tTTRU+gTtGrRRygfdihRU+gROMERUigTtFDRDKeFdx0RU+grN9LRU+gTtEzQ7mbc+rqRE+g2+bqQomdROMmRU+g2+YGRU+g0fifQQqbOfWpQ1yfCu7SRE+govG/RE+gAACIRPKfOfWwRE+g0filRE+gaPyeRE+gAACcRE+gjRUlQzKeLweDREigmAOeRE+g9hH9QbmbLwelRE+gxwqwRE+gjRXWRPKfXg6/RE+g9hHSRE+gJRnkREigjRXqRE+gJRkGRU+gvBwmRU+gsi4hQ0absi6rRRygVCBLRU+g6yN0RU+ggyehRU+gsi6iRNGeGivTRU+gsi4IRk+gIi/KNmqZIi9NRXOYIi9ESOibIi8NPnWyIi/KNpWuIi/VRouuIi9oQ3WyQi5ESOibQi5NRXOYQi7KNmqZQi7KNpWuQi4NPnWyQi5oQ3WyQi7VRouuvtHKNmqZvtFNRXOYvtFESOibvtENPnWyvtHKNpWuvtHVRouuvtFoQ3Wy3tBESOib3tBNRXOY3tDKNmqZ3tDKNpWu3tANPnWy3tBoQ3Wy3tDVRouuijcMBQPYijdoDgjYijfzDOreijccBbfk6zbzDOre6zZoDgjY6zYMBQPY6zYcBbfkFckMBQPYFcloDgjYFcnzDOreFckcBbfkdsjzDOredshoDgjYdsgMBQPYdsgcBbfkHCfHETlYVTXHETlYHCfbFydXVTXbFydXHCc0HRBUVTU0HRBUHCcsIVVPVTUsIVVPHCdJI4hJVTVJI4hJHCdJI1xDVTVJI1xDHCcsIY49VTUsIY49HCc0HdQ4VTU0HdQ4HCfbF701VTXbF701HCfHEas0VTXHEas0HCeyC701VTWyC701HCdaBtQ4VTVaBtQ4HCdiAo49VTViAo49HCdFAFxDVTVFAFxDHCdFAIhJVTVFAIhJHCdiAlVPVTViAlVPHCdaBhBUVTVaBhBUHCeyCydXVTWyCydXHCfHETlYVTXHETlYHCfHETlYHCfbFydXHCfHEXJGHCc0HRBUHCfHEXJGHCcsIVVPHCfHEXJGHCdJI4hJHCfHEXJGHCdJI1xDHCfHEXJGHCcsIY49HCfHEXJGHCc0HdQ4HCfHEXJGHCfbF701HCfHEXJGHCfHEas0HCfHEXJGHCeyC701HCfHEXJGHCdaBtQ4HCfHEXJGHCdiAo49HCfHEXJGHCdFAFxDHCfHEXJGHCdFAIhJHCfHEXJGHCdiAlVPHCfHEXJGHCdaBhBUHCfHEXJGHCeyCydXHCfHEXJGHCfHETlYHCfHEXJGVTXbFydXVTXHETlYVTXHEXJGVTU0HRBUVTXHEXJGVTUsIVVPVTXHEXJGVTVJI4hJVTXHEXJGVTVJI1xDVTXHEXJGVTUsIY49VTXHEXJGVTU0HdQ4VTXHEXJGVTXbF701VTXHEXJGVTXHEas0VTXHEXJGVTWyC701VTXHEXJGVTVaBtQ4VTXHEXJGVTViAo49VTXHEXJGVTVFAFxDVTXHEXJGVTVFAIhJVTXHEXJGVTViAlVPVTXHEXJGVTVaBhBUVTXHEXJGVTWyCydXVTXHEXJGVTXHETlYVTXHEXJGq8rHETlY5NjHETlYq8rbFydX5NjbFydXq8o0HRBU5Ng0HRBUq8osIVVP5NgsIVVPq8pJI4hJ5NhJI4hJq8pJI1xD5NhJI1xDq8osIY495NgsIY49q8o0HdQ45Ng0HdQ4q8rbF7015NjbF701q8rHEas05NjHEas0q8qyC7015NiyC701q8paBtQ45NhaBtQ4q8piAo495NhiAo49q8pFAFxD5NhFAFxDq8pFAIhJ5NhFAIhJq8piAlVP5NhiAlVPq8paBhBU5NhaBhBUq8qyCydX5NiyCydXq8rHETlY5NjHETlYq8rHETlYq8rbFydXq8rHEXJGq8o0HRBUq8rHEXJGq8osIVVPq8rHEXJGq8pJI4hJq8rHEXJGq8pJI1xDq8rHEXJGq8osIY49q8rHEXJGq8o0HdQ4q8rHEXJGq8rbF701q8rHEXJGq8rHEas0q8rHEXJGq8qyC701q8rHEXJGq8paBtQ4q8rHEXJGq8piAo49q8rHEXJGq8pFAFxDq8rHEXJGq8pFAIhJq8rHEXJGq8piAlVPq8rHEXJGq8paBhBUq8rHEXJGq8qyCydXq8rHEXJGq8rHETlYq8rHEXJG5NjbFydX5NjHETlY5NjHEXJG5Ng0HRBU5NjHEXJG5NgsIVVP5NjHEXJG5NhJI4hJ5NjHEXJG5NhJI1xD5NjHEXJG5NgsIY495NjHEXJG5Ng0HdQ45NjHEXJG5NjbF7015NjHEXJG5NjHEas05NjHEXJG5NiyC7015NjHEXJG5NhaBtQ45NjHEXJG5NhiAo495NjHEXJG5NhFAFxD5NjHEXJG5NhFAIhJ5NjHEXJG5NhiAlVP5NjHEXJG5NhaBhBU5NjHEXJG5NiyCydX5NjHEXJG5NjHETlY5NjHEXJGgSTHEXzTCzbHEXzTgSTbF2rSCzbbF2rSgSQ0HVTPCzY0HVTPgSQsIZnKCzYsIZnKgSRJI8zECzZJI8zEgSRJI5++CzZJI5++gSQsIdK4CzYsIdK4gSQ0HRe0CzY0HRe0gSTbFwGxCzbbFwGxgSTHEe6vCzbHEe6vgSSyCwGxCzayCwGxgSRaBhe0CzZaBhe0gSRiAtK4CzZiAtK4gSRFAJ++CzZFAJ++gSRFAMzECzZFAMzEgSRiApnKCzZiApnKgSRaBlTPCzZaBlTPgSSyC2rSCzayC2rSgSTHEXzTCzbHEXzTgSTHEXzTgSTbF2rSgSTHEbXBgSQ0HVTPgSTHEbXBgSQsIZnKgSTHEbXBgSRJI8zEgSTHEbXBgSRJI5++gSTHEbXBgSQsIdK4gSTHEbXBgSQ0HRe0gSTHEbXBgSTbFwGxgSTHEbXBgSTHEe6vgSTHEbXBgSSyCwGxgSTHEbXBgSRaBhe0gSTHEbXBgSRiAtK4gSTHEbXBgSRFAJ++gSTHEbXBgSRFAMzEgSTHEbXBgSRiApnKgSTHEbXBgSRaBlTPgSTHEbXBgSSyC2rSgSTHEbXBgSTHEXzTgSTHEbXBCzbbF2rSCzbHEXzTCzbHEbXBCzY0HVTPCzbHEbXBCzYsIZnKCzbHEbXBCzZJI8zECzbHEbXBCzZJI5++CzbHEbXBCzYsIdK4CzbHEbXBCzY0HRe0CzbHEbXBCzbbFwGxCzbHEbXBCzbHEe6vCzbHEbXBCzayCwGxCzbHEbXBCzZaBhe0CzbHEbXBCzZiAtK4CzbHEbXBCzZFAJ++CzbHEbXBCzZFAMzECzbHEbXBCzZiApnKCzbHEbXBCzZaBlTPCzbHEbXBCzayC2rSCzbHEbXBCzbHEXzTCzbHEbXB9cnHEXzTf9vHEXzT9cnbF2rSf9vbF2rS9ck0HVTPf9s0HVTP9cksIZnKf9ssIZnK9clJI8zEf9tJI8zE9clJI5++f9tJI5++9cksIdK4f9ssIdK49ck0HRe0f9s0HRe09cnbFwGxf9vbFwGx9cnHEe6vf9vHEe6v9cmyCwGxf9uyCwGx9claBhe0f9taBhe09cliAtK4f9tiAtK49clFAJ++f9tFAJ++9clFAMzEf9tFAMzE9cliApnKf9tiApnK9claBlTPf9taBlTP9cmyC2rSf9uyC2rS9cnHEXzTf9vHEXzT9cnHEXzT9cnbF2rS9cnHEbXB9ck0HVTP9cnHEbXB9cksIZnK9cnHEbXB9clJI8zE9cnHEbXB9clJI5++9cnHEbXB9cksIdK49cnHEbXB9ck0HRe09cnHEbXB9cnbFwGx9cnHEbXB9cnHEe6v9cnHEbXB9cmyCwGx9cnHEbXB9claBhe09cnHEbXB9cliAtK49cnHEbXB9clFAJ++9cnHEbXB9clFAMzE9cnHEbXB9cliApnK9cnHEbXB9claBlTP9cnHEbXB9cmyC2rS9cnHEbXB9cnHEXzT9cnHEbXBf9vbF2rSf9vHEXzTf9vHEbXBf9s0HVTPf9vHEbXBf9ssIZnKf9vHEbXBf9tJI8zEf9vHEbXBf9tJI5++f9vHEbXBf9ssIdK4f9vHEbXBf9s0HRe0f9vHEbXBf9vbFwGxf9vHEbXBf9vHEe6vf9vHEbXBf9uyCwGxf9vHEbXBf9taBhe0f9vHEbXBf9tiAtK4f9vHEbXBf9tFAJ++f9vHEbXBf9tFAMzEf9vHEbXBf9tiApnKf9vHEbXBf9taBlTPf9vHEbXBf9uyC2rSf9vHEbXBf9vHEXzTf9vHEbXB",i:"AAABAAIAAQAAAAMABAABAAMAAgABAAUABQAGAAIABgAFAAcABQAIAAcACAAFAAkACgALAAkADAALAAoADQAOAAwADwAQABEAEgAQABMAEwAUABIAFAATABUAFgAVABMAFgAXABUAGAAZABoAGwAcAB0AGwAeABwAHgAbAB8AIAAhACIAIQAjACIAIAAkACEAIwAhACQAJAAlACMAJgAnACgAKAApACYAJAAoACUAKgAkACAAKgArABsAHwAbACsAJAAqABsAGwAsACQAKAAkACwAKAAtACkALAAtACgALAAuAC0ALwAwACwAMQAyAC8ALAAzAC4AMwAsADAANAA1ADYANgA3ADQANAA3ADgAMQA4ADkAMgAxADkALwAsADEALAAbADoAOwA6ABsAOgA8ACwALAA8ADEANAA4ADEAPQA+AD8AQAA+AEEAPgBCAEEAQwBBAEIAQgBEAEMAQQBDAEUAQABBAEUARABFAEMARABGAEUARgBHAEUASABEAEkASABGAEQARgBIAEoASwBMAEYATQBLAEYATQBGAE4ATgBGAE8ASwBNAFAAUABRAEsAUgBLAFEAUgBTAEsAUwBSAFQARgBMAFUARQBHAFYARgBXAEcAVQBXAEYASwBYAEwATABZAFUARQBWAEAAWgBAAFYAVgBbAFoAWwBWAFwAXABWAF0AXgBZAFgAWABfAF4AYABhAFgAYQBiAFgAYwBkAGUAZQBmAGMAZwBjAGYAZwBoAGkAaABqAGkAawBoAGcAZwBmAGsAaABrAGoAagBsAGkAbABtAGkAbgBpAG0AbQBvAG4AcABuAG8AbwBxAHAAcQByAHAAcgBxAFMAcQBvAG0AbQBsAHEAbABqAGsAZQBsAGsAZgBlAGsAYABsAGUAWABLAFMAWABTAHEAcQBsAFgAbABgAFgAYABzAGEAYAB0AHMAcwB1AGEAdgB3AD0AeAB5AD0AeQB6AD0AdgA9AHoAegB7AHYAdgB8AH0AdgB+AHcAfQB+AHYAfQB8ABAAfAB2AHsAfAATABAAfAAWABMAfAB/ABYAgAB/AHwAgAAaABkAgQAYABoAGgCCAIEAgwCBAIIAhACCAIUAhQCGAIQAhwCGAIUAggAaAIUAgAB8ABoAfAB7ABoAGgB7AIgAGgCJAIUAigCLAIcAigCMAIsAjQCMAIoAjACNAB0AHQCNABsAOwAbAI0AjQCOADsAjgCPAJAAjwCOAI0AkQCQAI8AkgCQAJEAkgCRAJMAlACVAJMAlQCUAJYAkwCRAJQAjwCXAJEAjQCXAI8AdwCYAD4APQB3AD4AAQCYAAUACQB+AAoACgB+AAwABQB+AAkABQB3AH4ADAB+AH0AfQAQAAwADAAPAA0AEAAPAAwAdwAFAJgAAQAEAJgABAADAJkABACZAJoAmwCcAEkASABJAJwABACaAJsAVQCdAFcARwBXAJ0AnQBdAEcAVgBHAF0ATABYAFkATQBOAFAATgBPAFAASABQAE8ATwBKAEgASgBPAEYARACbAEkAmwBEAAQAQgAEAEQAmAAEAEIAQgA+AJgAngCUAHoAiQB6AJQAkQCJAJQAlwCJAJEAjQCKAJcAlwCKAJ8AlwCfAIkAhQCKAIcAigCFAJ8AiQCfAIUAiAB6AIkAiQAaAIgAegCIAHsAeQCeAHoAkgCTAJUAPAA6ADEAOwCgADoAOwChAKAAjgChADsANAAxADoAjgCiAKEAkACiAI4AogCQAJIAOgCgAKEAOgCjADQAogCkAKEApACiAJIApQChAKQAoQClAKYApgA6AKEAOgCmAKMAlQCnAJIApwCVAJYAlgCoAKcAowCmAKkANACjAKkApACqAKUAqgCkAJIAqgCSAKcAqwCsAK0ArgCtAKwAqwCvALAAqwCxAK8AsQCrALIAswC0ALUAswC1AKsAsgCrALUAswCtALYANACpALYANAC3ALgAtwA0ALkANAC6ALkArQCzAKsArQA0ALYAVABSAFEAUQBwAFQAuwBUAHAAcgC7AHAAvAC9AL4AvwC+AL0AvADAAL0AwQC9AMAAwgDBAMAAwwDEAMUAxgDHAMgAyADJAMoAywDMAM0AzADLAM4AzwDQANEA0gDPANEA0wDUANEA0gDRANQA1QDSANYA1QDWANcA2ADVANcA1wDZANgA2gDYANkA2wDaANkA3ADbANkA3QDcANkA3gDdANkA2QDfAN4A4ADeAN8A3gDgAOEA4gDhAOAA3gDhAOMA4ADkAOIA4QDiAOMA4wDiAOUA5QDeAOMA3gDlAOYAvwC9AOYA5gDdAN4A3QDmAL0A2wDSANoA2gDSANgA1QDYANIA2wDPANIA2wDOAM8A2wDMAM4AygDnAMgAxgDIAOcA5wDEAMYA5wDCAMQAxADCAMUA5wDdAL0A3QDnANwA6ADMANsA6ADnAMoA5wDoANsA5wDbANwAvQDBAOcAwQDCAOcA6QDqAOsA7ADtAO4A7wDtAOwA7wDwAPEA8gDxAPAA7ADzAPAA8wDsAPQA9QD2APcA+AD3APYA9QD5APYA+gD5APUA9QD7APwA/AD9AP4A/wAAAfsA9QD/APsAAQECAf8A7AADAQEBAwHsAAQBBQEGAQcBCAEGAQkBBQEJAQYBBQEHAQoBBwHrAAoB6QDrAAcBBAHsAAcB7ADpAAcB7AALAekA7ADuAAsB7QDvAAwB/wD1AAEB7AABAfUA8ADvAOwA7AANAfQADQHsAA4B7AAPAQ4B9wDsAPUA7AD3AA8B/QD8APsAxQDCABABwgDAABABvgAQAcAAwAC8AL4AwwDFABEBvgC/AOUAvwDmAOUA5QDiAOQAwwASAcQAEgETAcQAxgDEABMBxwDGABMByADHABMBEwEUAcgAyQDIABQBFAHoAMkAygDJAOgAzQDMAOgA6AAVAc0AywDNABUBzgDLABUBzwDOABUBFQHXAM8A0ADPANcA0QDQANcA0wDRANcA1ADTANcA0gDUANcA1gDSANcA7QAWAe4ACwHuABYB6QALARYB6gDpABYB6gAXAesACgHrABcBBQEKARcBCQEFARcB8QAYAQwBCQEZAQgBDAHvAPEABgEIARkBBwEGARkBBAEHARkBGQEaAQQBAwEEARoBAQEDARoBAgEBARoB/wACARoBGgEbAf8AAAH/ABsB+wAAARsB/QD7ABsB8ADzAPIAHAHyAPMA8wD0ABwBHQEcAfQA9AANAR0BDQEOAR0BDgEPAR0BDwH3AB0B+AAdAfcA9gD5APgAGwH4APkA+QD6ABsB+gD1ABsB9QD8ABsB/AD+ABsB/gD9ABsBHgEfASABHgEhAR8BHwEiASABIwEfASEBJAEgASIBIAEkASUBIgEmASQBIgEfASMBIwEnASIBJwEjASgBIAEpAR4BHgEqASsBKwEhAR4BLAEtAS4BLwEwATEBMAEyATEBMwExATQBNQE2ATMBMwE0ATUBNgE1ATcBNwE4ATYBOQE3ATUBNQE6ATkBNQE0AToBOwE6ATwBPAE6ATQBOwE8AT0BPAE+AT0BPwE9AT4BQAE/AT4BPgFBAUABQgFAAUEBQgFDAUQBRQFEAUMBRgFFAUMBRwFGAUMBSAFJAUoBSwFKAUkBTAFIAUoBSgFNAUwBTgFPAVABUAFPAVEBUgFfAGIAYgBfAFgAWQBeAC0BVQBZAC0BVQBTAZ0AnQBTAV0AVAFdAFMBLQEsAVUAUwFVACwBVQEuAV4ALQFeAC4BXgBKAVUBVQFKATABSgEyATABMQEyATQBQwEyAUoBMgFDAUEBQQE+ATIBQQFDAUIBVgFHAUMBQwFLAVYBVwE+ATwBMgE+AVcBNAEyAVcBNAFXATwBeAA9AD8AeAA/AFgBWAFZAXgAWQFaAXgAeQB4AFsBWwF4AFoBXAFaAVkBWwFaAV0BXAFdAVoBeQBbAZ4AWwFdAZ4AXgGeAF0BngBfAZQAlABfAZYAXwFgAZYAYAFfAWEBYgFhAV8BYQFiAWMBXgFiAV8BYgFkAWMBZAFiAV4BZQFmAWMBYQFjAWYBYQFmAWcBZgFoAWcBZgFpAWgBagFjAWQBXAFrAWwBbQFuAW8BcAFxAV4BcAFyAXMBcwFyAXQBdQFrAVwBcgFuAXQBbgFyAW8BXAFsAW8BbwFyAVwBdgF3AXgBXAF4AXcBdwF1AVwBXQFcAXIBcgFeAV0BcgFwAV4BXwGeAF4BZAFeAXEBKgEpAXkBKgF5AVoAKgFaAFsAKgEeASkBXABdAFQBWwBcAFQBWwArASoBKwFbAHoBVAF6AVsAewE/AHkBeQEpAXsBfAF7ASkBWQFYAXsBPwB7AVgBWgA/AD4AWgB5AT8APgBAAFoAIAF8ASkBfAEgAX0BJQF9ASABJQF+AX0BfgElAX8BfwElAYABgQF8AX0BfAGBAYIBggGDAXwBhAGFAVwBXAGGAYQBhgGHAYgBiQF8AYoBfAGDAYoBiQGHAXwBfAGGAXsBWQF7AYYBhgFcAVkBhgF8AYcBQwFKAUsBiwFNAUoBiwFKAV4AiwFQAYwBUQGMAVABjQFfAFIBjQFOAV4AXwCNAV4AXgBOAVABXgBQAYsBeAFcAYUBZwGOAWEBUwBUALsAuwByAFMAYAGPAagAYQGPAWABqACWAGABjgGQAWEBkQFhAZABYQGRAY8BkQGSAY8BrQCuAJMBrQCUATQArQCTAZQBNACUAZUBlgE0AJUBNACWAZcBNACXAboAuACYATQANACYATUAKwF6AZkBegFUAZkBIQGaASMBUwGZAVQBKAEjAZoBJwEoAZoBIgEnAZoBJgEiAZoBLgFVAZsBJgGcASQBJQEkAZwBgAElAZwBfwGAAZwBfgF/AZwBfQF+AZwBgQF9AZwBnAGdAYEBggGBAZ0BnQGeAYIBgwGCAZ4BigGDAZ4BhwGJAYoBiAGfAYYBhAGGAZ8BnwGFAYQBeAGFAaABdgF4AaEBoQGiAXYBdwF2AaIBdQF3AaMBdQGkAWsBbAFrAaQBbwFsAaQBbQFvAaQBdAFuAW0BbQFzAXQBcwGlAXABcQFwAaUBpQGmAXEBZAFxAaYBagFkAaYBYwFqAaYBZQFjAaYBZgFlAaYBpgFpAWYBaQGnAWgBZwFoAacBjgFnAacBpwGoAY4BkAGOAagBkAGpAZEBqQGSAZEBkgGoAI8BqACqAacAqgCnAKoBqgGlAKoAqQCmAKsBtgCpAKwBMwEvATEBOAEzATYBDAAOAK0BDgANAK4BDQAPAK4BCwAMAK0BDwARAK4BrQGvAQsACQALAK8BCAAJAK8BEQAQAK4BBwAIAK8BEAASAK4BBgAHAK8BEgAUAK4BrwGwAQYAAgAGALABAAACALABFAAVAK4BFQAXAK4BAwAAALABmQADALABmgCZALABFwAWALEBmwCaALABFgB/ALEBsgGxAX8AfwCAALIBgAAZALIBGQAYALIBGACBALIBgQCDALIBswGyAYMAgwCCALMBggCEALMBhACGALMBhwCzAYYAhwCLAIwAHQAcALQBHAAeALQBHgAfALQBKwC0AR8AKgAgACsATQGLAbUBiwGMAbUBTAFNAbUBjAFRAbUBUQFPAbUBTAG2AUgBSQFIAbYBTgG1AU8BTgGNAbcBSwFJAbYBtgG4AUsBVgFLAbgBjQFSAbcBRwFWAbgBuQG3AVIBRgFHAbgBRQFGAbgBUgFiALkBRAFFAbgBYgBhALkBQgFEAbgBYQB1ALkBQAFCAbgBPwFAAbgBdQBzALkBZAC5AXMAcwB0AGQAPQE/AbgBdABgAGQAYABlAGQAOwE9AbgBuAG6ATsBOgE7AboBugG7AToBOQE6AbsBNwE5AbsBOAE3AbsBtAC8AbUAIgArACAAKQAtAL0BvgG9AS0ALQAuAL4BLgAzAL4BMwAwAL4BvwG+ATAAMAAvAL8BLwAyAL8BMgA5AL8BOQA4AL8BOAA3AL8BwAG/ATcANwA2AMABNgA1AMABNQCYAcABwQHAAZgBmAG4AMEBuAC3AMEBtwC5AMEBwgHBAbkAuQC6AMIBugCXAcIBlwGWAcIBlgGVAcIBlQGUAcIBlAGTAcIBkwGuAMIBrgCsAMIBrACrAMIBqwCwAMIBsACvALwBrwCxALwBsQCyALwBsgC1ALwBJgApAL0BJwAmAL0BKAAnAL0BJQAoAL0BvQEiACUAIwAlACIAwwHEAcUBxgHHAcgBxgHJAccBygHHAckBywHMAc0BzgHPAdABzgHMAdEB0QHMAcsB0AHMAc4B0gHTAc0B1AHVAdIB1gHUAdIB1wHYAdkB2gHbAdgB3AHbAdoBzAHaAdgBzAHdAdoB3QHMAd4B3wHdAeAB3QHeAeAB3wHgAeEB4gHjAcwB5AHiAeUB4QHMAeMB5QHiAcwB5AHlAcQBxAHDAeQBxQHQAcYBxAHQAcUBzAHQAeUBxAHlAdAB0AHJAcYB5gHJAdABzwHnAeYBzwHmAdAB6AHpAeoB6AHqAesB6QHoAewB7QHpAewB7AHuAe0B7wHuAewB8AHxAfIB8QHzAfIB9AH1AfYB9QH3AfYB+AH5AfoB+AH7AfwB/QH8AewB+wHsAfwB/gH/AQAC/wEBAgICAQIDAgIC6wHqAQQC8AHvAewB8wHxAQUC8AEFAvEB7AEFAvABAwL/AesB6wH/Af4B/gHoAesB7AEGAgUC7AH1AQYCBwIGAvUB/QHsAQgC+wH4AfUB9QHsAfsB9QH0AQcC9wH1AfgB+AEJAvcB+AH6AQkC/wEDAgECCgLoAf4BCwLoAQoC6AELAgwCDQLsAegB6AEMAg0C7AENAggCDgIPAhACEQIQAg4CEgIOAhACDgIQAhECEwIUAhUCFgIXAhgCGQIaAhsCHAIbAhoCHQIeAhwCGgIdAhwCHQLFAR4CHwIgAiECIAIfAiICIgIjAiQCJQIPAiQCDwIlAhMCJAIjAiUCEwIQAg8CEAITAhICJgIUAhMCJgIlAhgCEwIlAiYCFgIYAiUCGQInAhoCGgInAigCFgIoAicCIwIpAiUCJQIpAhYCKAIWAikCKQIqAigCKwIqAikCKgIsAigCGgIoAiwCKQIjAisCLQIrAiMCLgItAiMCLAIvAhoCMAIxAjICLQIuAjACMQIwAi4CMwIyAjECLgI0AjECMQI1AjMCNQIxAjQCNQI2AjMCNwIzAjYCOAIfAjkCOgIfAjgCOwI8Aj0CPgI/AkACQQJCAj8CPwJDAkECQwI/Aj4CQwI+AjwCQQJDAkQCRAJFAkECQwJGAkQCQwI8AkYCPAI+Aj0CPAI7AkYCRwJIAjkCOgJJAkoCHwI6AkoCSQJLAkoCSwI3AkoCNgJKAjcCNAJKAjYCNgI1AjQCIwI0AjUCNQI0AiMCNAIuAiMCIwJKAjQCTAJKAiMCTAIfAkoCTAIjAh8CIgIfAiMCHwJNAjkCRgJOAk8CTgJHAk0COQJNAkcCTQJQAk4CRAJGAk8CTgJQAk8CIQJNAh8CHQIaAi8CUQJSAiwCLwIsAlICHQIvAlICUgJTAh0CVAJVAkECQgJBAlUCVQJWAkICPwJCAlYCVwJUAkECQQJFAlcCWAJZAloCWwJcAloCWAJaAlwCXQJZAlgCXgJbAl8CXwJgAl4CYQJeAmACYgJeAmECYgJjAmQCZAJlAmICYwJmAmcCYgJmAmMCZwJoAmMCZAJjAmgCaQJkAmgCagJpAmgCawJqAmgCagJrAmwCagJsAmUCZQJpAmoCZQJkAmkCXgJiAmUCWwJeAm0CXgJuAm8CcAJeAnECcAJyAl4CbgJeAnICZQJzAnECcQJeAmUCdAJzAmUCcwJ0AnUCdAJ2AnUCdwJ1AngCdwJ5AnUCegJ7AnkCfAJ7An0CewJ8AnUCdQJ8An4CdQJ+AnMCeQJ7AnUCWwJ/AlwCbQKAAlsCfwJbAoACXgKBAm0CgQJeAoICbwKCAl4CbAJ0AmUCdAJsAnYCdQJ2AngCgwKEAoUChgKHAogCWQKHAoYChwJZAl0CiQKDAocCigKHAl0CiAKHAoMCgwKFAogCJAIPAosCiwKMAiQCDgKLAg8CIgIkAowCjAKNAiICIAIiAo0CjQKOAiACIQIgAo4CTQIhAo4CjgJQAk0CDgISAo8CkAKPAhICEgITApACTwJQAlcCEwIVApACFQIUApACRAJPAlcCFAImApACJgIYApACGAIXApACRQJEAlcCkQKQAhcCFwIWApECFgInApECJwIZApECGQIbApECkgKRAhsCGwIcApICHAIeApICHgLFAVMCxQEdAlMCMgIzApMCMAIyApMCMwI3ApMCNwJLApMCSwJJApMCkwKUAjACLQIwApQCSQI6ApMClQKTAjoCKwItApQCOgI4ApUCOAI5ApUCKwJRAioCLAIqAlECOQJIApUCSAJHApUCRwJOApUClgKVAk4CTgJGApYCRgI7ApYCPAKWAjsCOwI9AjwCVgI8Aj0CPQI+AlYCPgJAAlYCQAI/AlYCYgJhApcClwJmAmICmAKXAmECYQJgApgCmQKYAmACYAJfApkCmgKZAl8CXwJbApoCWwJaApoCWQKaAloCWQKGAoQChgKIAoQCiAKFAoQCaAKbAmsCbAJrApsCdgJsApsCeAJ2ApsCdwJ4ApsCmwJ6AncCeQJ3AnoCewKcAn0CbwJuAp0CggJvAp0CbgJyAp0CgQKCAp0CcgJwAp0CbQKBAp0CgAJtAp0CnQKeAoACnwKdAnACfwKAAp4CcAJxAp8CoAKfAnECcQJzAqACXAJ/Ap4CoQKgAnMCWAJcAp4CcwJ+AqECfgJ8AqECnAKhAnwCfAJ9ApwCigJdAlgCWAKJAooChwKKAokC4AHMAeEBzAHgAd4BzQHMAdIB0gHMAdgB1wHWAdIB0gHYAdcBogKjAqQCzQGiAqQCogLNAaMCzQGkAssB0wGlAs0BpQLTAdIBowLNAaUCpgKlAqcCqAKnAqUCqQKqAqcCqAKpAqcCqQKoAqsCrAKrAqgCrQKoAqUCrQLSAdUB0gGtAqUC5AHDAa4C5AGvAuIB4wHiAa8C4QHjAa8C3wHhAa8CrwKwAt8B3QHfAbAC2gHdAbACsAKxAtoB3AHaAbEC2AHbAdwB3AGyAtgBsgKzAtgB2QHYAbMC1wHZAbMC1gHXAbMCswK0AtYB1AHWAbQC1QHUAbQCrQLVAbQCtAK1Aq0CqAKtArUCrAKoArUCqwKsArUCpAKjArYCtgK3AqQCywGkArcCowKlArYCpQKmArYC0QHLAbcCpgKnArYCtwK4AtEBtQK2AqcCzgHRAbgCpwKqArUCqgKpArUCuAK5As4BzwHOAbkCqQKrArUC5wHPAbkC5gHnAbkCyQHmAbkCygHJAbkCuQLIAcoBxwHKAcgB6gHpAboC6QHtAboCuwK6Au0B7QHuAbsC7gHvAbsC7wHwAbsCvAK7AvAB8AHyAbwCBAK9AusB8gHzAbwCAwLrAb0CvgK/AvwB+AH8Ab8C/AH9Ab4C/QEIAr4CwAK+AggC+QH4Ab8CCAINAsACwQLAAg0CDQIMAsEC+gH5Ab8CDAILAsECCQL6Ab8CCwIKAsECCgL+AcEC/gEAAsECAgLBAgACAAL/AQIC9wEJAr8CvwLCAvcB9gH3AcIC9AH2AcICBwL0AcICBgIHAsICBQIGAsICwgK8AgUC8wEFArwCwwLEAsUCxgLHAsMCyALJAsoCyALLAskCxALMAsUCxQLNAs4CxQLMAs0CzQLPAs4C0ALRAtIC0wLUAtEC0QLQAtMC0ALVAtMC1ALTAtYC1gLTAtcC1wLTAtgC2ALTAtUC2QLaAtsC3ALdAtkC3QLcAt4C3QLaAtkC3gLfAt0C3QLfAtUC4ALQAtIC4QLVAtAC0gLPAuACzQLgAs8C4QLQAuAC1QLhAt0C4QLiAt0C2gLdAuMC4wLkAtoC5ALlAtsC2wLaAuQC5gLnAugC5gLpAucC6QLqAucC6wLnAuoC5gLoAuIC7ALmAuIC5wLiAugC7ALiAu0C5wLuAuIC7gLnAu8C8ALiAu4C7gLxAvAC6wLvAucC6gLyAusC7wLzAu4C7wL0AvMC9ALvAusC9QL2AvcC9wL4AvUC9QL4AvkC9QL6AvQC9AL6AvMC+wLzAvwC8wL9AvwC+wL8Av0C/gL/AvsCAAMBAwIDAgMDAwQDBAMFAwIDBgMAAwUDAAMGAwcDAgMFAwADCAP+AgED8wL7Av8C/gLzAv8CCAPzAv4C8wIIAwkDCgPuAvMCCQMKA/MC7gIKAwsDDAMLAwoD4gLwAt0C4gLhAu0CDQPsAu0C7AIOAw8DDwMQA+wCEAMRA+wCEgMQAxMDEQMSAxQDFQMUAxIDEgMWAxUDFwMVAxYDGAMXAxYDFgMZAxgDGgMYAxkDGwMaAxkDHAMbAxkDHQMYAxoDGwMdAxoDHgMUAxUDHAMfAxsDHQMbAx8DHQPmAhEDIAPmAh0DIQPmAiADIQPpAuYCIgPpAiED6gLpAiIDIwPqAiID8gIjAyQDJAMlA/ICJgMnAyUDKAMlAyQDKQMqAysDLAMtAy4DLAMuAy8DMAMxAy8DMgMwAy8DMwMyAy8DNAMzAy8DNQM0Ay8DNQM2AzcDNgM4AzcDOQM3AzgDOAM6AzkDOQM7AzwDPAM7Az0DPgM9AzsDOgM7AzkDPwM7AzoDOwM/A0ADQAM+AzsDPgNAA0EDQgNBA0ADQgNDA0EDRANBA0MDQwNFA0QDRQNDA0YDQgNGA0MDQgNHA0YDRwNCAx0DSANHAx0DSANJA0oDSQMfAxwDSQNIAx0DSQMdAx8DIAMdA0IDIANAAyEDQANLAyEDIANCA0AD7QLhAuAC4AJMA+0CTANNA+0C7QJNA04DTwNQA00DUANPA1EDTwNSA1EDUQNTA1ADTwNNA1QDVQNUA00DVgNVA00DVgNMA1cDWANXA0wDTANWA00DWQNaA1sDXANdA14DXwNeA10DXANgA2EDXgPIAmIDYgNjA14DYwNgA14DXANeA2ADXgNfA1oDTANZA1gDTANeA1kDWgNZA14D4AJeA0wDzQJeA+ACzQLMAl4DUANOA00DUwNkA1ADZANlA1ADZQNmA1ADZgNnA1ADaANnA2kDZwNoA1ADagNoA2sDagNsA20DbANuA20DagNtA1ADbgNvA20DcANtA28DcQNtA3ADcgNtA3EDcwN0A3UDdgN3A3UDdwN2A3gDdwN4A3kDegN7A3kDewN6A3wDdwN5A3sDewN9A3cDfQN7A3wDfgN3A38DdwN+A4ADgQN3A4ADdwOBA4IDdwOCA4MDdwODA4QDhAOFA3cDdwOFA4YDhwMPA4gDDwOHA4kDiAMPA4YDigOLA4kDiwOKA4wDDwOJA4sDiwOMA40DjgOPA40DjwOQA40DkAOPA5EDkgOQA5MDkwOQA5EDkAOSA5QDkAOUA5UDlQOWA5ADlgOVA5cDlgOXA5gDlgOYA5kDmgObA5kDkAOWA5wDjQOQA5wDDwOLA40DdwOdA38DfQOdA3cDcwN1A3cDbQNyA3MDdwOeA3MDDwN3A4YDdwMPAw4DDwONA5wDDwOcA58DEAMPA6ADoAMPA6EDnwOhAw8DUANoA2oDUAOeA04DngNQA20D7QKiAw0DTgOiA+0CogNOA54DowPsAg0D7AKjAw4DowMNA6ID1AKkA9EC1AKlA6YDpgOkA9QCpAOmA6cDpwOmA6gDpwOpA6QD0QKkA6oD8QLuAgsDqwPwAqwDrAOtA64DrwOtA6wDqwOsA64DsAOxA68DsQOwA7IDsgOzA7QDswOyA7UDtgOzA7UDsgO3A7UDtQO4A7YDuQO2A7gDugO5A7gDuAO7A7oDvAO6A7sDuAO9A7sDvgO7A70DvwO+A70DvQPAA78DwQO/A8ADwAMMA8EDwgPDA8EDDAPCA8EDCQPEA8IDCQMIA8QDwgMKAwkDwgMMAwoDDAPAAwsDCwPAA/ECtwO9A7gDvQO3A8ADtwO4A7UDtwOyA7ADrAOwA68D8QLAA/ACtwPwAsADsAPwArcDrAPwArAD3QLwAuMCyAJeA8sCzALLAl4D8wL6Av0CngNtA3MDowOiA54DngN3Aw4DowOeAw4DIwMrAyQDKwMjAykDxQMpA8YDxQPGA8cDNgMtA8cDNgM1Ay8DNgMuAy0DLgM2Ay8DEQPmAuwCEgMRAxADOgM4A0sDPwM6A0sDQAM/A0sDNgPHA8gDyAPHA8YDyANLAzYDNgNLAzgDIQPIA8YDyAMhA0sDxgMiAyEDxgMjAyID6gIjA/ICIwPGAykDJgMlAygDswO2A7QDyQO0A7YDygPJA7wDvAPLA8oDywPMA8oDzAPNA8oDzQPOA8oDzwPKA84DzgPQA88D0APRA88D0gPTA9QD1QPTA9ID1gPXA9QD1gPUA9gD2QPWA9gD2gPYA9QDnAPbA9oDnAPaA58D2APaA9sD3APYA9sDmQObA90D3QOcA5kDlgOZA5wDnAPdA94DnAPeA9sD3wOfA9oD4AOfA98D3wPhA+AD3wPiA+ED4QPjA+AD4APjA6ED4AOhA58D5APjA+ED4wPkAxMDPQPiA+UDPQPmA+ID5wPoA+YD4gPpA+ED6QPiA+YD5gPoA+kD6APnA+oD6APrA+kD6gPrA+gD6wPsA+kD6gPsA+sD7APtA+kD7QPuA+kD4QPpA+4D4QPuA+QDEwPvA/ADoAOhA+MD4wMQA6ADEAPjAxMDEgMTA/AD7wMTA+QD8QPkA+4D7gPtA/ID1APTA9oD0wPVA/MD9APzA/UD8wP0A9MD9gP3A/gD+APwA/YD8AP4AxIDHgMRAxQDzgLPAtIC+QPSAtEC0gL5A84C0QKqA/kDqgP6A/kDwwLFAsYCxgLFAvsDxQL8A/sD+wP8A/0DwwLHAv4D/wPGAvsD/wMABMYC+wMABP8D/AMBBAIEAwQEBAUEBgQHBAgEBAQIBAcECAQJBAYECQQIBAoEBAQKBAgECwQMBAoEDAQLBA0ECgQEBAsEDQQLBA4EDgQPBA0EEAQPBBEEDgQRBA8EEgQTBBQEEwQSBBUEFQQWBBMEFQQXBBYEFwQVBBgEGAQZBBcEGgQbBBwEHQQeBB8EGgQfBB4EHwQaBBwEHQQfBBwEIAQdBBwEAAMhBCIEAAMHAyEECAMBAwADxAMIAyMEIwQIAwADIwQAAyIEIwQgBMQDJATEAyAEJQQmBCQEJAQnBCUEJAQgBCcEJwQgBBwEGwQnBBwEuwOqA6QDpAMoBLsD0AO7AygEpAOpAygE0QMoBKkDqQOnA9ED0AMoBNEDuwO+A6oDvwMpBCoEvwPBAykEKQTBA8MDKwQpBMMDvwMqBL4DwwPCA8QDxAMkBMMDJAQmBMMDwwMmBCsEKQQrBCoEvgMqBCwE+gMsBBQEDgTOAvkDDgTFAs4CxQIOBAsE+QMRBA4EEQT5AxQE+gMUBPkDLAQSBBQEEgQsBCoEKgQVBBIEFQQqBCsELQQrBCYELQQYBCsEKwQYBBUELgQtBCYEBATFAgsELwQBBPwDxQIvBPwDLwTFAjAEAwQwBMUCxQIEBAME+gO+AywEqgO+A/oDpwOoA9ED9ALrAvIC9QL0AvYC9gL0AjEEMgQxBPQCMwQyBPQCJQM0BDUEJQM2BDcEJQM3BDQEOAQlAzUE8gIlAzgEOAQzBPIC9ALyAjMEOQTHAsYCxgIABDkEwwL+A8QCzALEAv4D/gM6BMwCOgQ7BMwCywLMAjsEyQLLAjsEygLJAjsEyALKAjsEYgPIAjsEOwRfA2IDYwNiA18DYANjA18DYQNgA18DXANhA18DXQNcA18DWwNaA18DWQNbA18DWQM8BFgDVwNYAzwEVgNXAzwEPAQ9BFYDVQNWAz0EVANVAz0ETwNUAz0EUgNPAz0EPQQ+BFIDUQNSAz4EUwNRAz4EZANTAz4EZQNkAz4EPgQ/BGUDZgNlAz8EZwNmAz8EaQNnAz8EaANpAz8EawNoAz8EagNrAz8EbANqAz8EbgNsAz8EPwRABG4DbwNuA0AEQARBBG8DcANvA0EEcQNwA0EEcgNxA0EEcwNyA0EEdANzA0EEdQN0A0EEdgN1A0EEQQRCBHYDeAN2A0IEQgRDBHgDeQN4A0MEegN5A0MEfAN6A0MEfQN8A0MEnQN9A0MEfwOdA0MEQwREBH8DfgN/A0QEgAN+A0QEgQOAA0QERARFBIEDggOBA0UEgwOCA0UEhAODA0UEhQOEA0UEhgOFA0UEiAOGA0UEhwOIA0UEiQOHA0UERQRGBIkD5AJHBOUCSARHBOQCRwRIBEkE5QJHBEkESQTbAuUCSgRJBEgESASrA0oEqwOuA0oErgOtA0oE8ALkAuMCqwPkAvAC5AKrA0gEuwPQA84DuwPOA80DzQPMA7sDuwPMA8sDywO8A7sDuQO6A7wDvAPJA7kDtgO5A8kDIQQHA0sEBwMGA0sEBgMFA0sETARLBAUDBQMEA0wEBAMDA0wEAwMCA0wEAQNMBAIDAQP+Ak0E/gL7Ak0E+wL9Ak0ETgRNBP0C/QL6Ak4E9QJOBPoCTwT1AvkC+QL4Ak8EUARPBPgC+AL3AlAE9wL2AlAE9gIxBFAEMQQyBFAENgRQBDIEMgQzBDYEMwQ4BDYEOAQ1BDYENQQ0BDYENAQ3BDYENgQlA1EEJQMnA1EEJwMmA1EEJgMoA1EEJANRBCgDJAMrA1IEKwMqA1IEKgMpA1IExQNSBCkDLQPFA8cDUwQsAy8DLwMxA1MEMQMwA1MEMAMyA1MEMgMzA1MEMwM0A1MEVARTBDQDNAM1A1QEVQRUBDUDVQRWBFcEWARXBFYEVgRZBFgEWQRaBFgEWwRYBFoEWgRcBFsEXARdBFsEXQReBFsEXwRbBF4EXgRgBF8EYQRfBGAEYARiBGEEYgRjBGEEIgQhBEsEIwQiBEsEIwRkBCAEHQQgBGQEHgQdBGQEZARlBB4EGgQeBGUEGwQaBGUEJwQbBGUEJQQnBGUEJgQlBGUEJgQtBC4EGAQtBBkEOQM8A2YENwM5A14EZgReBDkDNwNnBDUDNQNnBFUEVgRVBGcEVgRaBFkEYgRgBF4EaARjBGIEaQRjBGgEagRpBGsEawRpBGgEawRsBGoEbQRqBGwEbARuBG0EbgRvBHAEcQRwBG8EbwRyBHEEcwRxBHIEcwRyBHQEdQR0BHIEcgR2BHUEdwR1BHYEeAR3BHYEeQR2BNMD0wN6BHkE0wN7BHoEewTTA3wEfQTfA34EfgRsBH0EPAPlA30E5QPfA30E3wPlA+ID5QM8Az0DcgTTA3YE9AN8BNMD0wNvBNoDbwTTA3IE3wPaA28EbwR+BN8DfQRsBDwDbARrBDwDbAR+BG4EbwRuBH4EawRoBDwDZgQ8A2gEYgReBGgEXgRmBGgENwNWBGcEXgRdBDcDVgQ3A10EXARWBF0EVgRcBFoE2QPYA9wD3APbA94D1gPZA38EfwSABNYD1wPWA4AEgQTeA90D3QObA4EEmwOaA4EEkQOBBJoDmgOZA5EDmQOYA5EDmAOXA5EDlwOVA5EDlQOUA5EDlAOSA5EDkgOTA5EDkQOPA4IEjwOOA4IEjQOCBI4DjQOMA0YEjAOKA0YEigOJA0YEEQMeAx0DPgPmAz0DgwQ+A0EDQQNEA4MEgwSEBD4DhQQ+A4QEhQSGBOcD5wM+A4UE5gM+A+cDHQMeAxgDGAMeAxcDHgMVAxcDFAMVAx4DHgMVAxQDFgSHBBMEFAQTBIcEhwSIBBQEEQQUBIgEEAQRBIgEDAQNBA8EDASJBAoECQQKBIkEBAQHBAYEBQQEBAYEAwQFBAYEBgSKBAMEMAQDBIoELwQwBIoEigSRAi8EAQQvBJECAgQBBJEC/AMCBJEC/QP8A5EC+wP9A5ECkQI5BPsDAAT7AzkE1gLXAtgC2AKLBNYC2ALVAkkE1ALWAosE1QLfAkkEpQPUAosE3wLeAkkEpgOlA4sE3gLcAkkE3ALZAkkE2wJJBNkCqAPPA9EDsQOyA7QDsQNKBK8DrQOvA0oEYwRpBGEEcARtBG4EcQRzBIwEdASMBHMEdAR1BI0EdwSNBHUEeAR2BI4EdgR5BI4EeQR6BI4EjwSOBHoEegR7BI8EewR8BI8EfAT0A48EmwKPBPQD9AP1A5sC9QPzA5sC8wPVA5sC1QPSA5sC0gPUA5sCgASbAtQD1APXA4AE7wPkA+0D5APxA+0D7wMWA/AD9gPwAxYD8QPuA+0D9wP2AxYD7gPyA+0D+AP3AxYDEgP4AxYD7APqA5AE6gPnA5AERwNIA5EERgNHA5EESgORBEgDRQNGA5EESgNJAxkDRQOSBEQDSQMcAxkDgwREA5IEhASDBJIEhQSEBJIEhgSFBJIEhgSQBOcDkwSUBJUElgSXBJgEmQSYBJcEmgSZBJcElQSWBJgEmASTBJUEmwScBJ0EcAJxAp4EcAKeBJ8EoASfBJ4EoQSgBJ4EoASiBJ8EogSjBJ8EoAKeBHECpASeBKUEpgSlBJ4EngSgAqYEnwKmBKACoAJxAp8CnQKfAnECcQJwAp0CcAKfBJ0CnwSjBJ0CowSiBJ0CpwSVBKgElgSVBKcEpwSoBJYEqASXBJYEqQSqBJwEqwScBKoEnASsBJ0ErQSuBK8ErgSwBK8ErwSwBLEEsgSwBLMEtAS1BLMEtQSyBLMEtASzBLYEswSwBK4EtgSzBKQEpASzBLcEuAShBLcEngS3BKEEuQShBLgEoQS5BKAEmgRcAqAEugSgBLkEuwSgBLoEvAS7BLoEugS9BLwEvgSrBLsEvwSgBLsEuwSrBL8EvwSqBKAEqQSgBKoEmgSgBKkEqATABJcEwQSXBMAElwTBBMIEwwSXBMIElwTDBMQEXALFBKAEoATFBMYEmgSXBFwCxARcApcExwSiBKAExwSgBMgEoATGBMgEpAS3BJ4EtAS2BMkEygTLBMwEzAS0BMoEyQTKBLQEzQTMBMsEqgS/BKsEzgSrBL4EqwTPBJwEzwSrBNAEzgTQBKsE0QScBM8EnATRBNIE0gSsBJwEtATMBNMEtQS0BNMEzATNBNQEzQTLBNQEywTKBNQE1QTUBMoEygTJBNUEyQS2BNUEtgSkBNUEpQTVBKQEsASyBLUEsQSwBLUEtQTWBLEErwSxBNYE1gTXBK0ErQSvBNYEXAKdAscEogTHBJ0CxwTIBFwCyATGBFwCxgTFBFwCXALEBNgExATDBNgEwwTCBNgEwgTBBNgEwQTABNgElATYBMAEwASoBJQEqASVBJQEugS5BLgEvQS6BLgEuATZBL0EvAS9BNkEuwS8BNkE2gS4BLcEtwSzBNoE2QTbBLsEvgS7BNsE1wTaBLMEzgS+BNsEswSuBNcE0ATOBNsErgStBNcEzwTQBNsE2wSbBM8E0QTPBJsE0gTRBJsErATSBJsEnQSsBJsE3ATdBN4E3wTgBOEE4gTfBOEE4QTjBOIE5ATiBOME4wTlBOQE4gTkBOYE5wToBOYE6ATnBOkE4gTmBOgE6ATpBOoE6QTrBOoE3wToBN4E6gTeBOgE3wTiBOgE6gTrBOwE7QTuBO8E8ATuBO0E8QTyBPAE3ATwBPIE3ATuBPAE3gTqBNwE3ATsBO4E7ATcBOoE4wThBPME4wT0BOUE9QT2BOEE9QThBOAE9gT1BPcE8wThBPYE+AT3BPkE+AT2BPcE8wT2BPoE+gT7BPME8wT8BOME4wT8BP0E/AT+BP0E/gT/BAAFAAX9BP4E/QQABQEFAQUABf8E/QQBBQIFAwUCBQQFBAUFBQMF9ATjBAMF4wQCBQMF/QQCBeME9QTgBOEE9wT1BOEE4QT5BPcE7gTsBOsE7wTuBOsE5QT0BAMFAgUBBf8EBgX+BP8EAQUGBf8EBwUIBQkFCQUKBQcFCwUKBQkFBwUMBQ0FBwUKBQwFDgUMBQoFDAUPBQ0FDwUQBQ0FEAURBQ0FEgURBRAFEwUUBRUFDgUVBRQFCgUVBQ4FFQUWBRMFFwUYBRkFFQUXBRoFGwUaBRcFFwUZBRsFFgUVBRoFKwIWBRoFKwKUAhwFMAIcBZQCHAUwApQClAIdBRwFHgUcBR0FDAUOBRIFDwUMBRIFDwUSBRAFGAUKBQsFFQUKBRcFFwUKBRgFCwUJBRsFHwULBRsFGAUfBRsFGQUYBRsFGAULBR8FKwIgBSEFFgUrAiEFKwIiBSAFIwUkBSUFJQUmBSMFIwUiBSQFOQInBSMFKAUpBSoFKgUpBSsFLAUtBS4FLgUtBSsFLwUwBTEFMQUwBTIFMQUyBTMFLwUxBTMFLAUvBTMFNAU1BTYFNQU3BTYFNgU3BTgFNwU5BToFOQU7BToFPAU6BTsFOQU8BTsFOQU9BTwFPQU+BTwFPgU6BTwFOgU+BT8FNwU6BT8FQAU/BT4FQAVBBUIFQwVCBUEFQAVCBTcFPwVABTcFQgU4BTcFOAVCBUMFQwVBBUQFRQVDBUQFRgVDBUUFRQVHBUYFRgVHBUgFSAVJBUYFSQVKBUYFSwVGBUoFSwVMBU0FTgVNBUwFRgVLBU0FTQVPBUYFTQVOBVAFUAVPBU0FTwVRBUYFUQU4BUYFRgU4BUMFOAVRBTQFNAU2BTgFMwVSBSoFUwUqBVIFUQVUBTQFUwVSBVQFLAUzBS0FKgUrBS0FLQUzBSoFVAUjBVMFUwUjBScFKgVTBSgFUwVVBSgFVQVTBVYFJwVWBVMFIgUrAhwFIgUcBR4FHgVXBSIFVwUkBSIFUAUiBU8FUAUhBSIFTwUiBVEFIgUjBVEFUQUjBVQFIQUgBSIFEwUhBVAFIQUTBRYFEwVQBRQFWAVZBTMFWgVYBTMFUgUzBVkFMwUyBVoFWwVaBTIFMgUwBVsFVAVSBVwFXAVdBVQFNAVUBV0FNQU0BV0FNQVeBTcFOQU3BV4FXgU6BTkFOgU7BTkFOwVfBTkFYAVbBTAFJQUkBR0FJgUlBR0FJAVXBR0FHQVhBSYFIwUmBWEFVwUeBR0FOQIjBWEFJwU5AmEFYQViBScFVgUnBWIFVQVWBWIFKAVVBWIFKQUoBWIFKwUpBWIFYgVgBSsFLgUrBWAFLAUuBWAFLwUsBWAFMAUvBWAFUAVOBWMFTgVMBWMFZAVjBUwFFAVQBWMFTAVLBWQFSwVKBWQFSgVJBWQFZQVkBUkFSQVIBWUFFAUNBQ4FSAVHBWUFEgUOBQ0FRwVFBWUFEQUSBQ0FRQVEBWUFRAVBBWYFQQVABWYFQAU+BWYFZwVmBT4FXwVnBT4FPgU9BV8FPQU5BV8FaAVpBWoFawVqBWkFbAVpBW0FbAVtBW4FbAVvBWkFcAVpBW8FbwVxBXAFcAVxBXIFcAVyBWsFawVpBXAFcwVqBWsFagV0BWgFcgV1BXMFcwVrBXIFdgVzBXUFcwV3BXgFcwV4BXkFeQV6BXMFagVzBXoFdAV7BWgFewV8BWgFaAV8BX0FfQVpBWgFaQV9BW0FbQV9BX4FdwV/BXgFgAV/BXcFdwWBBYAFdwWCBYEFggV3BYMFhAWDBXcFhQWGBXYFdgWHBYUFhQWIBYkFigWJBYgFiAWLBYoFiwWMBY0FjgWMBYsFhwV2BYsFjgWLBXYFjwWOBXYFdQWPBXYFcwV2BXcFdgWEBXcFhAV2BYYFiwWIBYcFiAWFBYcFbwVsBW4FjgWPBXUFiwWJBYoFkAWRBbYCpgKQBbYCpwKmArYCkQWSBbYCkwW2ApIFlAWnArYClQWUBbYCtgKWBZUFlwWVBZYFkgWYBZMFmAWZBZMFmgWTBZkFmQWbBZoFmwWcBZoFnAWdBZoFnQWeBZoFngWfBZoFoAWaBZ8FnwWhBaAFoQWiBaAFogWjBaAFpAWgBaMFowWlBaQFpQWmBaQFpgWnBaQFqAWkBacFpwWpBagFqQWqBagFqgWrBagFrAWoBasFqwWtBawFrQWuBawFrgWvBawFsAWsBa8FrwWxBbAFsQWyBbAFsgWzBbAFswW0BbAFtQWwBbQFtAW2BbUFtgW3BbUFkAW4BZEFkgWRBbkFmwWZBZgFnAWYBZIFkAWmAqcCkAW6BbgFuwWRBbgFkgW5BZwFnAWbBZgFuQWdBZwFnQW5BZ4FuQWhBZ4FngWhBZ8FpwWqBakFqwWuBa0FswWxBa8FswWyBbEFvAW9Bb4FvwW+Bb0FvQXABb8FwAXBBb8FwgW/BcEFwQX5AcIF+QHDBcIFwwXEBcIFwwX5AcQFxAXFBcIFxQXGBcIFxgXHBcIFyAXCBccFyQXHBcYFxwXJBcgFyQXKBcgFygXLBcgFywXKBcwFywXMBcgFzQXIBcwFzAXOBc0FzgXMBbsFzgXPBc0FzwXQBc0F0AXRBc0FlgXNBdEF0QW4BZYFuAW6BZYFugWXBZYFlwW6BZUFlQW6BZAFlAWVBZAFkAWnApQFuwXPBc4FzAXKBbsFxQXBBcYFxQXEBfkBxQX5AcEFvAXSBb0FwAW9BdMFxgXBBckFwQXABckFyQXABcoFwAXTBcoF1AXKBdMFygXUBbsFrwXUBdMF0AXPBbsFuwXRBdAFkQW7BdQF0QW7BbgFuQWRBdQFuQXUBasFqwXUBa4F1AWvBa4FswWvBdMF0gXTBb0F0gW0BdMF0wW0BbMFtAW3BbYF0gW3BbQF0gXVBbcF1QXSBdYF1gXXBdUFowWiBaEFoQWlBaMFpQWnBaYFqwWqBacFqwWnBbkFuQWlBaEFuQWnBaUF0gW8Bb4FvgXYBdIF1gXSBdgF2AW1BdYF1wXWBbUF1QXXBbUFtwXVBbUF2QXaBdsF3AXZBdsF2wVYBNwFWgTcBVgEWARbBFoEXgRaBFsE3QXeBd8F4AXfBeEF4AXdBd8F4gXdBeAF4gXgBeEF4wXiBeQF4wXlBeYF5QXjBeQF5AXnBeUF6AXlBecF5QXoBekF6QXoBecF6gXpBecF6wXqBecF5gXrBecF5wXsBeYF7QXmBewF5gXqBesF5gXpBeoF5gXlBekF7QXuBe8F5gXtBfAF7wXwBe0F8AXxBeYF8QXyBeYF8gXzBeYF9AXmBfMF5gX0BeMF4wX1BeIF9QXjBfQF3QXiBfYF4gX1BfYF9wX2BfUF+AXdBfYF+QX6Bd0F3QX7BfkF+wXdBfgF/AX6BfkF3gXdBfoF3wXeBeEFOAHhBd4F3gX9BTgB/QX+BTgB/gX/BTgB/wX+Bf0FAAb/Bf0F/wUABjgBAAYBBjgBAQY2ATgBAQYzATYBAAYzAQEGMwEABgIGAgYABv0FAgYDBjMB+gUCBv0F/QXeBfoF9QUEBgUG9QUFBvcFBgYHBggG9gX3BQYGBgYIBvYFCAYHBgkGCQb2BQgGCgYLBgwGCgYNBrQAtAAOBgoGswAPBg4GCwYOBg8GDgYLBgoGCwYQBgwGEAYLBg8GEQYMBhAGEQYQBg8GEgYRBg8GEQYSBhMGFAYSBg8GFAYTBhIGDwYVBhQGFgYUBhUGFwYWBhUGFQYYBhcGGQYXBhgGGQYaBhsGGgYZBhgGGwYcBh0GHgYfBiAGIAYhBh4GHQYXBhsGGwYXBhkGFwYUBhYGFwYMBhQGFwYdBgwGFAYMBhMGEQYTBgwGCgYiBg0GDAYjBiIGDAYdBiQGHQYcBiEGDAYkBiMGCgYMBiIGIQYcBh4GMwEDBiUGMwE4ATYBAwYCBiUGJgYCBvoF+gX8BSYG/AX5BSYG+QX7BSYGJwYmBvsF+wX4BScG+AX2BScGKAYnBvYF9gUJBigG9QUpBgQG7AX1BfQFBQYEBikG9AXzBewF9wUFBikG8wXyBewFBgb3BSkGKQYqBgYGBwYGBioG8gXxBewFKgYIBgcG8QXwBewF8AXvBewFBwYoBgkG7wXuBewF7gXtBewFDga0ALMADQYiBisGIgYjBisGIwYkBisGJAYdBisGHQYhBiwGIQYgBiwGLQYsBiAGIAYfBi0GHwYeBi0GHAYtBh4GLgYvBjAGMQYyBi8GMgYxBjMGLwYyBjAGNAYwBjUGMAY2BjcGNgYwBjQGLgYwBjcGLwYuBjgGLwY5BjEGOQYzBjEGNwY6BjsGNwY8BjoGNwY9BjwGPgY8Bj0GNwY/Bj0GPwY3BjYGQAZBBkIGQQZABkMGQwZEBkEGRAZDBkUGRgZHBkUGRwZGBkgGSAZJBkcGSAZKBkkGSgZIBksGTAZLBkgGRQZNBkYGTQZFBkMGRgZNBkgGQwZABk0GTQZABkIGNgY0BkIGQgY0Bk0GNAZOBk0GTQZOBk8GTwZQBk0GUAZRBk0GUgZTBlQGUwZVBlQGVgZUBlUGVwZYBlYGWAZXBlkGWQZXBloGWwZAAkICQgJDAlsGXAZdBlkGQwJcBlsGXQZMBlkGTAZYBlkGVAZWBlgGTAZdBl4GQwJdBlwGXgZfBkwGVAZYBkwGUgZUBkwGTAZgBksGUgZMBlEGTAZIBk0GUQZMBk0GXwZeBmEGTAZfBmAGYAZfBmIGXwZhBmIGXgZBAmEGQQJeBl0GQQJdBkMCYwZkBmUGZgZlBmQGZwZoBmkGaQZqBmcGawYuBjcGNwZsBmsGbQZuBm8GbwZwBm0GcQZtBnAGcgZtBjcGcQZmBmgGcQZlBmYGNwY7BnIGcwY7BjoGOwZzBnIGdAZyBnUGcgZ0BnYGdgZtBnIGcQY3Bm0GcQZoBjcGZwZsBjcGZwY3BmgGOgY8BnMGdwZzBjwGPwY2BngGNgZCBngGQQZ4BkIGeAZ5Bj8GPQY/BnkGYgZhBnoGYAZiBnoGYQZBAnoGQQJ7BnoGSwZgBnoGSwZ8BkoGSQZKBnwGfAZ9BkkGRwZJBn0GRQZHBn0GRAZFBn0GPgY9BncGPAY+BncGfgZ/BoAGgQZ/Bn4GggaDBn8GgAZ/BoMGgwaEBoAGhQaGBoAGhwaABoYGiAaFBoAGhwaGBokGiQaKBocGiwaHBooGjAaLBooGiwaMBo0GjQaHBosGjAaOBo0GjwaNBo4GjgaQBo8GkQaPBpAGkgaPBpEGkgaNBo8GkgaTBo0GkwaSBpQGkwaHBo0GhwaTBpUGlgaXBpgGgAaYBpcGhwaZBpoGhwaVBpkGgAaHBpoGmgaYBoAGgAaXBn4GmwaBBn4GnAaBBpsGfgadBpsGngafBn4GfgafBqAGfgagBqEGogabBqMGmwadBqMGogakBpsGoQadBn4GpQamBoMCgwKnBqUGgwKSBqcGhwKSBoMCkgaHApQGqAanBpIGfwaBBqkGgQacBqoGfgaXBp4GiAaABqsGhAarBoAGhQaIBqsGhgaFBqsGiQaGBqsGigasBowGjgaMBqwGrAatBo4GkAaOBq0GkQaQBq0GkgaRBq0GkgauBqgGpwaoBq4GpQanBq4GpwalBq4GpQanBq4GpgalBq4GhAaDBq8GsAavBoMGcgZzBrEGdQZyBrEGsQZ0BnUGbgZtBnYGdgayBm4GbwZuBrIGcAZvBrIGcQZwBrIGZQZxBrIGsgazBmUGYwZlBrMGZAZjBrMGZgZkBrMGaAZmBrMGaQZoBrMGagZpBrMGZwZqBrMGswa0BmcGbAZnBrQGawZsBrQGLgZrBrQGOAYuBrQGLwY4BrQGOQYvBrQGtAa1BjkGMwY5BrUGUQZQBjUGUgZRBjUGUAZPBjUGUwZSBrYGVQZTBrYGtgZWAlUGVgZVBlYCVwZWBlYCWgZXBlYCWQZaBlYCXAZZBlYCWwZcBlYCQAJbBlYCTwZOBjUGTgY0BjUGNQYwBrUGMAYyBrUGMgYzBrUGewZBAnoGVQJ6BkECQQJDAlUCQwJCAlUCVgJVAkICQgJAAlYCggZ/BrcGtwawBoIGgwaCBrAGfwapBrcGqga3BqkGqQaBBqoGqgacBqQGnAabBqQGpAaiBrgGogajBrgGowadBrgGuQa4Bp0GnQahBrkGoQagBrkGuga5BqAGoAafBroGnwaeBroGlwa6Bp4GuwaXBpYGlgaYBrsGvAa7BpgGmAaaBrwGmgaZBrwGmQaVBrwGlQaTBrwGlAa8BpMGlAaHAokCgwKmBq4GgwKJAocCiAG9Br4Gvwa+Br0GvgaEAYgBigG9BogBiAGEAYYBgwG9BooBwAa9BoMBhwGJAYgBigGIAYkBdQFsAWsBagFxAXABagHBBnEBjgFnAWgBkAGOAcIGwgaRAZABkQHCBsMGxAaOAcUGjgHEBsIGxgbHBo4ByAbFBo4BxwbIBo4BjgHJBsYGyQaOAWgBygZoAWoBywYmAcwGJgEnAcwGzQbMBicBzQbLBswGywbOBiQBJAEmAcsGJAHOBs8G0AYkAc8GJAHQBtEGJAHRBtIGJAHSBtMG1AYkAdMGJAHVBpwB1AbVBiQB1QbWBpwB1wacAdYGvQbXBtgG2AbZBr0GvQacAdcGfQGcAcAGggHABoMBwAacAb0G2ga/Br0GvwbaBtsGvga/BtwG3AbdBr4G3gbfBr0G4AbhBuIG4AbaBuEG2gbgBuMG2gbjBuQG5AblBtoG5gbbBuUG2wbmBucG5wboBtsG6QbqBusG6QbsBu0G7gbtBuwG7wbuBuwG7AboBu8G8AbsBukG8QbhBtoG2wbaBuUG2wboBuwGvQbxBtoG8Qa9Bt8GvQbZBt4G8gbzBtwG3Aa/BvIGvwbbBvIG7AbyBtsGvgZ2AXgBdgG+BncB9Aa+BvUGvgb0BncB9AZ1AXcBbAF1AW8B9AZvAXUBbgFtAcoGygZ0AW4BdAHKBnMBbQFvAfQG9QbcBvMG3Ab1Bt0GvgbdBvUG9Ab1BvMG9AbKBm0Bygb0BvIGcwHKBnAB8wbyBvQGygbyBvAG9gbKBvAG8AbyBuwGeAGFAb4GvgaFAYQB9wbRBtAG+AbQBvkG0AbPBvkGzgb6Bs8G+QbPBvoG9gb7BsoGygb7BvwG/QZoAcoGaAH9Bv4Gygb8Bv0G/wZoAf4GaAH/BgAHyQZoAQAHcAHKBmoB6wbwBukG+Qb6BgEH+gbOBgEH+QbQBvgGzQYBB84GzgbLBs0G0AYCB/cG6AbnBgMH5wbmBgMHBAcDB+YG5gblBgQH5QbkBgQH5AbjBgQHBQcEB+MG4wbgBgUHAwcGB+gG7wboBgYH4AbiBgUH7gbvBgYH7QbuBgYHBgcHB+0G6QbtBgcHBwcIB+kG6gbpBggHCQfxBt8G3wbeBgkH8QYKB+EG4gbhBgoHCgcFB+IG3gbZBgkH2QbYBgkHCwcJB9gG2AbXBgsH1wbWBgsH1gbVBgsHnQGcAX0BfQHABp0BwAaCAZ0BngGdAYIBggGDAZ4BigGeAYMBhwGKAYkBnwGIAYYBhgGEAZ8BhQGfAYQBhQF4AaABeAF2AaEBogGhAXYBdgF3AaIBdwF1AaMBdQFrAaQBawFsAaQBbAFvAaQBbQGkAW8BcwFtAW4BbgF0AXMBcwFwAaUBcAFxAaUBcQHBBqUBpgGlAcEGwQZqAaYBDAemAWoBagFoAQwHpwEMB2gBJwEmAZoBzQYnAZoBnAEmASQBDQfDBsQGwgbEBsMGkQHDBpIBkgGpAZEBkAGRAakBqQGoAZABjgGQAagBZwGOAagBqAGnAWcBaAFnAacB1QbUBgsHDgcLB9QG1AbTBg4H0wbSBg4H0gbRBg4HAgcOB9EG0Qb3BgIHxAbFBg0HDwcNB8UGxQbIBg8HyAbHBg8HxwbGBg8HEAcPB8YG/Ab7BhEH/Qb8BhEHEQcSB/0G/gb9BhIH/wb+BhIHAAf/BhIHyQYABxIHxgbJBhIHEgcQB8YG9gbwBhMH8AbrBhMHEwcRB/YG+wb2BhEHCAcTB+sG6wbqBggHFAcVBxYHFAcXBxUHFAcYBxcHFQcZBxoHGgcZB2QEGQcbB2QEGgQeBBsHLQRlBBUHLQQlBGUEJgQlBC4ELQQXBxgEFwctBBUHGQcVB2UEGQdlBBoEGwcZBxoEJQQtBC4EHAfbBdoFHQceBx8HHwcgBx0HHwchByAHHwdiBGMEYgQfB2AE2gVaBBwHWgTaBdkF2QXcBVoEYAQfBx4HYAQeBxwHWgRgBBwHYARaBF4EGAQXByIHIgcZBBgEFwcYByIHIwciBxgHGAcUByMHFAcWByMHFQcaB2QEZAQjBxUHFgcVByMHLQQYBBkELQQmBC4EJgRlBCUEHgQaBGUEZQRkBB4EGwceBGQEYQQkB2MEHwdjBCQHIQcfByQHIAchByQHHQcgByQHHgcdByQHHAceByQH2wUcByQHYwRiBGEEYgRgBGEEXwRhBGAEYAReBF8EWwRfBF4E+AL3AiUHJQcmB/gCJgcnB/gCJwcoB/gCJgclBykHKQcnByYHJwcpByoHJwcqBysHLActBy4HLwctBzAHLgctBy8HMAcxBy8HLwcxBy4HMAcyBzEHMwcyBzAHNAcnAyYDNAcyBzMHNQcyBzQHKwcsBycHNgcnBywHNgcsBy4HMgc3By4HMgc1BzgHNAcmAzUHMgcuBzEHOQc6BygHOwcoBzoHKAc8BzkHPAcoBz0HJwc9BygHLgc+BzYHJwc/B0AHJwdABz0HLgdBBz4HLgdCB0EHQwdCBy4HRAdDBy4HRQdEBy4HRgc3BzIHRgdHB0gHSQdIB0cHRwdGBzIHSgdHBzIHRwdKB0kHSwdJB0oHSgdMB0sHTQdLB0wHTAdOB00HTAc4B04HTwdNB04HOAc1B04HTgc1B08HUAc6BzkHUQc7B1AHUgdRB1AHUAc5BzwHUAc8B1IHPAc9B1IHUwdSBz0HVAdTBz0HPQdAB1QHVQdUB0AHMgc4B0wHTAdKBzIHNwdFBy4HOgdQBzsHVgdXBycHPwcnB1cHVwdVBz8HQAc/B1UHWAdWBycHWQdYBycHJwc2B1kHWgdZBzYHWwdaBzYHNgc+B1sHXAdbBz4HPgdBB1wHXQdcB0EHQQdCB10HQgdDB10HXgddB0MHQwdEB14HXwdeB0QHYAdfB0QHRAdFB2AHYQdgB0UHRQc3B2EHYgdhBzcHYwdiBzcHZAdjBzcHNwdGB2QHSAdkB0YH9wL4AigHKAdQBPcCJQf3AlAEKQclB1AEKgcpB1AEUARlByoHKwcqB2UHLAcrB2UHZQdmBywHLQcsB2YHMActB2YHZgdnBzAHMwcwB2cHNAczB2cHJwM0B2cHJgMnA2cHZwdRBCYDNQcmA1EEUQRPBzUHaAdpB2oHawdsB20HawduB18DbgdvB3AHbwdXA3EHVANVA1cDTwNyB1IDcwd0B3IHawNoA3UHdQdqA2sDbANrA2oDbANqA3UHbAN2B28Ddwd4B3YHdgd5B3cHegd7B3wHewd4A3wHfAN9B3gDfAN6A30HfQN8A34HfgedA30DfweAB34HgAd/B34DgQeCB34DggeBB4MHgweEB4IHhQODB4YDgweBB4YDiAOGA4cDhwOGA4EHhwOBB4oDgQeFB4oDhQeBB4YHhweGB4EHkQOHB4gHiQeKB4gHiweMB40HiweNB44HjQePB44HjweNB5AHkQeSB5MHlAeVB5YHageWB20HageXB2gHmAeXB2oHbQeWB5kHlgeVB5kHbQeZB24HbQeYB2oHbQeaB5gHbQduB2sHbwdUA1cDVANyB08DVANzB3IHdQdnA3MHcwdUA28HcwdvB5kHdQdzB5kHbAN1B5kHdgdsA5kHmQebB3YHeQd2B5sHewd6B3kHewd/B3gDfwd7B3kHfwd+B3wDfgN/B4EHhweBB38HnAedB38HnQecB54HnQefB38HfweIB4cHnweIB38HoAeJB6EHogegB6EHowehB6QHoQeJB6QHiAefB4kHiQefB6QHkweUB5EHkQelB5IHkAeSB6UHlAeWB5EHjweQB6UHjgePB6UHiweOB6UHjAeLB6UHpQemB4wHpweRB5YHnAeMB6YHngecB6YHlgdqB6cHnQeeB6YHnwedB6YHpgeoB58HpAefB6gHowekB6gHagdpB6cHmweQB40HkAebB5IHkgebB5kHmQeTB5IHmQeUB5MHmQeVB5QHbwduB5kHmweNB38HjQecB38HnAeNB4wHfwd8A3gDeQebB38HawNsA0AEaANrA0AEbANvA0AEQQRABG8DdQdoA0AEQAQ+BHUHZwN1Bz4EbwN2B0EEeAdBBHYHcwdnAz4EeAd3B3oHdwd5B3oHdAdzBz4Ecgd0Bz4EUgNyBz4ETwNSAz4Eegd8B0IEPgQ9BE8DVANPAz0EfAd4A0IEQwRCBHgDVQNUAz0EfQdDBHgDVwNVAz0EPQQ8BFcDcQdXAzwEegN8A30HbwdxBzwEfAN9A30HRAR9B30DcAdvBzwEfQOdA0QEbgdwBzwEnQN+B0QEXwNuBzwEfgeAB0QEawdfAzwEgAd+A0QEfgOCB0QEbAdrBzwEbQdsBzwEggeEB0QERQREBIQHPASnB20HhAeDB0UEmgdtB6cHgweFA0UEmAeaB6cHhQOGA0UElweYB6cHhgOIA0UEiAOHA0UERgRFBIcDhwOKA0YEigOFB0YEhQeGB0YEhgeHB0YEqQdGBIcHhweRA6kHkQOIB6kHaAeXB6cHaQdoB6cHoQejB6gHogehB6gHoAeiB6gHqAepB6AHiQegB6kHigeJB6kHiAeKB6kHqgeYBJYEqwesB5sEmwStB6sHrgerB60HrweuB60HsAevB60HsAexB68HsgewB60HrQezB7IHtAeyB7MHtQe0B7MHtge1B7MHswe3B7YHuAe2B7cHuQe4B7cHuge5B7cHuwe6B7cHtwe8B7sHvQepBJoEsge1B7YHtAe1B7IHtge4B7IHugexB7kHsQe6B7sHuQexB7gHsge4B7AHsAe4B7EHrwexB64HqweuB7EHsQesB6sHrAexB74HqQS+B7EHnQS+B6kEmgSpBL8HwAeWBMEHwAfBB7sHvwe7B8EHvwexB7sHsQe/B6kErAe+B5sEwge9B5oEmgS/B8IHnQSpBJwEvwfBB8IHwwfCB8EHmATDB8EHwQeWBJgEvgedBJwEnASbBL4HwAe7B7wHvAeqB8AHlgTAB6oHxAfFB8YHxgfHB8QHxQfIB8YHyAfFB8QHxwfGB8kHxAfJB8gHyAfJB8YHyQfEB8cHygfLB8wHywfNB8wHzgfMB80HzwfOB80H0AfKB8wH0QfSB9MH1AfRB9MH1QfUB9MH9wTWB9cH1gfOB88HzgfWB9gH2AfMB84H2AfZB9oH2wfaB9wH2gfZB9wH2Af3BNkH9wTYB9YH1wfWB90HzwfdB9YH1wfdB94H3gfdB98H3gfgB9cH3gffB+EH4QfiB94H4gfhB+MH5AfjB+EH4wfkB+UH5gfbB9wH8ATcBOwE7gTwBOwE5wfsBN4E3ATeBOwE5wfjB+wE7ATjB+4E7wTwBO4E6AfwBO8E8AToB+kH6QfqB/AE3ATwBOoH6gfrB9wE3gTcBOsH6wfsB+0H6wfuB+wH7gfvB+wH7QfeBOsH3gTtB+cH7QfwB+cH5wfgB+IH4AfnB/AH7AfcB/AH8AftB+wH7wfxB+wH8QfyB/MH7wf0B/EH8gfxB/QH9Af1B/IH9gf0B+8H9Af3B/UH4AfwB/cE4Af3BNcH3AfsB/gH8Qf4B+wH9wTwB9wH3AfZB/cE+QfuB+sH9gfvB+4H9gfuB/kH0wf2B/kH6wfqB/kH+Qf6B9MH0wf4B/EH8Qf2B9MH0wfSB9AH0wfcB/gH0wfQB8wHzAf7B9MH+wfcB9MH/AfcB/sHzAfYB/sH/Af7B9gH2AfaB/wH3gfiB+AH5wfiB+MH7gTjB+8E/QfcB/wH8QfzB/4H/wf2B/4H/gf2B/EH3Af9B+YH9gf/B/cH9gf3B/QH5QcACOMH7wTjBwAI6AfvBAAI6gfpB+gH+gf5B+oH0wf6B+oH6gfVB9MH5gcBCNsH2gfbBwEIWAVaBTMFMgUzBVoFWgUCCDIFVAUDCDUFBAg1BQUIMwUyBQYIBggzBQcIBwgzBQYIBwgICDMFAwgJCAgICAgKCAMICwgHCDMFCwgzBQYICwgGCAwIBwgLCAwIBwgMCAgICAgMCAoIAggNCAwIDAgGCAIIBggyBQIINQUOCDcFDgg1BQQIDwgOCAQIBAgQCA8IEAgECBEIEggRCAQIEwgSCAQIEggTCBQIEQgSCBQIFAhfBREIEwgVCBQIFQgTCAQIFQgFCBQIBAgFCBUIBQgWCBQIFggXCBQIFwgWCBgIGAgWCAUIFwgZCBQIGggUCBkIGQgbCBoIGwgcCBoIHAgdCBoIHQgeCBoIHggfCBoIHwggCBoIIQggCB8IIAgiCBoIIggjCBoIIwgkCBoIJQgaCCQIIgggCCQIJggnCCQIJAgnCCUIJwgoCCUIKAgpCCUIKAgqCCkIDQglCCkIKQgKCA0ICggMCA0IKAgnCCoIJwgmCCoIGwgZCCYIKggmCBkIKggZCAoIKQgqCAoICggYCAMIAwgYCDUFBQg1BRgIGwgdCBwIHQgbCCsIKwgeCB0IGwgmCCsIKwgfCB4IHwgrCCEIIQgrCCAIJAggCCsIJggkCCsIGQgXCBgIGAgKCBkIOQU3BQ4IDggPCF8FDwgQCF8FEAgRCF8FIwgiCCQIVAUsCAMIXgU1BTcFCQgDCCwICAgJCCwILAhZBQgINwU5BV4FOwVeBTkFMwUICFkFXwU7BTkFOQUOCF8FWQVYBTMFLQguCC8ILwgwCC0ILwgxCDAIMAgyCC0IMwgyCDAILwgzCDAILwgwCDEIMwgvCC4IMggzCC4ILggtCDIINAg1CDYINgg3CDQINQg4CDYIOQg2CDgIOgg7CDwIPQg+CHgFPQg/CD4IPgg/CEAIPwhBCDYINwg2CEEIPwg9CEEIQQg9CDcIQgg3CD0IPQhDCEIIQwg9CEQIQghDCEUIeAVECD0IeAVGCEQIRAhGCEMIRQhDCEYIQAhHCEgIRwhACEkIaAV7BX0FSgh6BWgFSghoBWwFSwhKCGwFRghKCEsISwhFCEYIRgh4BXoFTAh6BXgFTQh6BUwITghPCE0ITwh6BU0IegVPCFAIUAhoBXoFUAh7BWgFewVQCH0FfQVQCFEIUQhSCH0FUghuBX0FaAV9BW4FbgVtBWgFbAVoBW0FbQVuBWwFegVKCEYIUwhNCFQIVAhVCFMIVQhWCFMIUwhOCE0ITQhXCFgIVAhNCFgITwhZCFAIWQhPCFoITwhOCFoIWghOCFMIWQhaCFsIOwg6CFsIWwhaCFMIeAVICE0ISAh4BT4IPghACEgIXAhdCFcIVwhNCFsIVwhbCFwIUwhcCFsIXgg7CFsIOQheCFsISAhbCE0INgg5CFsINghbCEgINghICF8INghACD8IQAg2CF8IWwg6CFkIWQhgCFAIYAhRCFAITAh4BU0IYQhiCGwFSwhsBWIIYghjCEsIYwhkCEsIZAhlCEsIRQhLCGUIbAVuBWEIXwhICEcIRwhmCF8IZwhYCFcIXQhnCFcIXQhcCFYIXAhTCFYIUghhCG4FZQhCCEUIUghRCGAIYAhZCGgIWQg6CGgIPAhoCDoIXwhJCEAIaQhqCGsIaghsCGsIbQhrCGwIbQhuCG8IbghwCG8IcAhxCG8IcQhwCHIIcAhuCHMIbghtCHQIbgh0CHMIcwh0CHUIdQh2CHMIcQhyCG8IcghwCHMIcghzCG8Icwh3CG8IeAhvCHcIdwjSBXgI0gV2CHgIdgh1CHgI0gV3CHYItQV4CHUIdQh0CLUFdAh5CLUFdAhtCHkIeQjVBbUFegh5CG0IeQh6CNUF1QV6CLUFewi1BXoIegi3BXsItwV8CHsItwV6CHwIfAh9CHsIfQh+CHsIfgh/CHsIgAh7CH8IfwiBCIAIggiBCH8IgQiDCIAIhAiACIMIgwiFCIQIhQiGCIQIhgiHCIQIhwiICIQIiQiECIgIiAiKCIkIigiLCIkIiwiMCIkIjAiNCIkIjQiOCIkIjgiPCIkIkAiJCI8IjwiRCJAIkQiSCJAIkgiTCJAIoAWQCJMIkwijBaAFowWUCKAFlAiVCKAFlgigBZUIlQiXCJYIlwiYCJYIlwiZCJgImAiaCJYImgidBZYInQWbCJYInQWaCJsImwicCJYInQiWCJwInAieCJ0IngifCJ0InwigCJ0InwihCKAIoAihCJ0IoQiiCJ0IogijCJ0IpAidCKMIowiZCKQImQilCKQIpgikCKUIpQinCKYIqAimCKcIqQiqCKgIqwioCKoIrAirCK0IrQiuCKwIrgivCKwIrwiwCKwIsAixCKwIsgisCLEIsQizCLIIswi0CLIItAi1CLIItQi0CLMItQi2CLIIswi2CLUItwiyCLYItgizCLcIuAi5CLoIuwhsCGoIbAi7CG0IuwhqCGkIaQi4CLsIvAi7CLgIvAiCCLsIuwh9CHwIuwh8CG0Iggi8CL0IeghtCHwIfgh9CLsIuwh/CH4Ifwi7CIIIggiDCIEIgwiCCIUIhgiFCIIIggiHCIYIhwiCCIgIigiCCIsIjAiLCIIIiAiCCIoIjQiMCIIIggiOCI0IkQiPCL4IkgiRCL4ImQijBZMImQiUCKMFlAiZCJUIlQiZCJcImQiaCJgImQifCJoImgifCJsImwieCJwImwifCJ4InwiiCKEIowiiCJ8InwiZCKMIqQioCKcIqQirCKoIsAivCL0IsQiwCL0IvQivCK4IvQiuCK0IqQinCKsIvQitCKsIvgirCKcIvQizCLEIqwi+CL0IpwilCL4ImQiTCKUIvgilCJMItwizCL0Ivwi3CLoIuAi6CLwIugi9CLwIugi3CL0IvgiCCL0Iggi+CI4Ijgi+CI8IkwiSCL4IaQjACMEIwghpCMEIaQjCCLgIcwh2CHcIwwjECMUIxAjDCGUAxAjGCMUIZgBlAMMIxAhlAGYAwwhjAGYAxgjECGgAZgBoAMQIxgjHCMUIYwBpAGYAxwjICMUIaABmAGkAyQjFCMgIyAjKCMkIywhoAGkAaQBuAMsIygjMCMkIbwDLCG4AzAjNCMkIbgDOCG8AzQjPCMkIzwjQCMkI0QhvAM4IVADRCM4I0AjSCMkIzgjTCFQA0wjOCFQAyQjSCNQI1AjVCMkI0gjQCNQIzwjUCNAI1AjPCM0I1gjNCMwIygjWCMwIxwjGCGgAxwhoANYI1ghoAMsIwgBUAM4IzggQAcIAwgAQAdcI2AjXCBAB2QjaCNsI1AjZCNUI2QjUCNoI2AjbCNoI2AjaCNQIzQjWCNQIyAjWCMoIxwjWCMgIbwDWCMsIbwDRCNYI1AjWCNcI1wjYCNQIwgDXCFQAVADWCNEI1ghUANcIJwAhANwI3QjcCCEA3AjdCCEAIQDuANwIFgHcCO4A7gDeCBYB3wgWAd4I4AjfCN4I4QjgCOII3gjiCOAI4wjhCOII4wjiCOQI4gjlCOQI5gjkCOUIJwDnCOUI5QjnCOYI5wjoCOYI6AjpCOYILQDmCOkI5ggtAL0BLQDqCL0B3Ai9AeoI6ggtAOkI6ggnANwI6gjpCOgIJwDoCOcIJwDqCOgIJwDuACEAJwDlCOIIJwDiCN4IJwDeCO4A6wjsCO0I7AjuCO0I7gjvCO0I8AjrCO0I7wjxCO0I8gjwCO0I8wjyCO0I8Qj0CO0I9QjtCPQI9gjzCO0I7QgVAfYI9wj2CBUB9Aj4CPUI+Qj3CBUB+Aj6CPUIzQD5CBUB+gj7CPUIFQHoAM0A+wj8CPUI/Aj9CPUIyQD+COgAyADJAOgA6AAUAcgA/wj1CP0I/QgACf8IAAkBCf8IAgnIABQBAQkDCf8IBAkCCRQBAwkFCf8IBgkECRQBBQkHCf8IFAEICQYJBwkJCf8IxwAGCQgJCQkKCf8ICwnHAAgJCgkMCf8IDAkNCf8IDgkLCQgJDQkPCf8IEAn/CA8JDwkRCRAJEgkOCQgJEQkTCRAJEwkUCRAJFAkVCRAJFQkWCRAJ+AAQCRYJFgkXCfgAFwkYCfgAHQH4ABkJGQkPAR0BDwEaCR0BGwn4ABgJGgkNAR0BHAEdAQ0B+AAbCRkJDQH0ABwB9AAcCRwBHAkdCRwBHQkeCRwBHwkcAR4JHgnzAB8JHgkgCfMA8wAhCR8JIgkfCSEJ8wAjCSEJIgkhCSMJIAkeCR0JHQkcCSAJGgkPARkJGwkYCRcJGQkbCRoJEwkWCRUJEwkVCRQJFgkTCREJDQkRCQ8JBwkKCQkJ/Aj7CPoI7wj4CPQI9AjxCO8I7wjuCPII7AjyCO4I7AjrCPAI8gjsCPAI7wjzCPYI8gjzCO8IAgkECSQJBAkGCSQJJQkGCccAJAkGCSUJJQnHAAsJDgkmCQsJJQkLCSYJDgknCSYJDgkSCScJKAknCRIJEgkpCSgJJwkoCSYJJQkmCSgJKgkoCSkJKgkrCSgJKQksCSoJLQkqCSwJKgktCS4JLwkwCTEJLwkxCS0JLQkyCS8JMwkvCTIJNAkzCTIJMgk1CTQJNgk0CTUJNwk2CTUJNQk4CTcJOQk3CTgJOQk6CTcJOwk5CTgJIAk8CTsJOwk9CSAJPgkgCT0JIgk+CT0JIgkjCT4J8wA+CSMJ8wAgCT4JPAkgCT8JPwk7CTwJPwk5CTsJOQk/CToJOgk/CUAJQAk3CToJQQk2CTcJNwlACUEJQQk0CTYJMwk0CUEJLwkzCUEJQQlCCS8JIAkcCfQAFwkWCRsJQwn0AA0B9ABDCSAJGgkbCQ0BGwlDCQ0BQAk/CUEJQwlBCT8JMAkvCUIJQglECTAJLQkxCTAJMAkuCS0JLgkwCUQJQQlECUIJQQlDCUQJPwkgCUMJLgkrCSoJKwkuCUQJKwklCSgJRAklCSsJJQlECSQJRAlDCSQJJAlDCRsJFgkNCRsJAwlFCRsJGwlFCSQJyQAkCUUJJAnIAAIJzQBFCfkI9wj5CEUJ6ABFCc0A7wj2CPcI/QgBCQAJRQkBCf0IAwkBCUUJBwkFCQMJCgkHCQwJDQkMCQcJGwkNCQcJGwkHCQMJyQBFCf4IJAnJAMgA6AD+CEUJ9wj4CO8I/AhFCf0I/Aj6CEUJ+gj3CEUJ+gj4CPcIEQkNCRYJRgnPB0cJSAlJCUoJ0QfUB0sJSAnUB9UHTAlLCdQHTAlNCUsJywfKB04JTAlOCcoHTglMCc8H3QfPB0YJTwlHCVAJSglRCUgJ1AdICVEJUQlMCdQHUQlQCUwJzwdQCUcJUAnPB0wJUglTCVQJVQlSCVQJUwlWCVQJVwlVCVQJWAlXCVQJ0wRZCQQCWglbCVwJWwldCVYJ0wQEAl4JWQlcCQQCXgkEAlwJXglfCWAJYQlfCV4JXwlhCWAJYQliCWAJYgljCWQJYwllCWQJZAllCWMJZQlkCWYJZQlmCWQJZwlkCWYJZgloCWcJaAlpCWcJaQlqCWcJaglrCWcJVAlnCWsJawlYCVQJWAlrCVcJUglVCVMJUwlVCVcJVwlWCVMJVglrCVsJVglXCWsJawlqCVsJWwlqCWkJYQlbCWkJaAlhCWkJYglkCWMJYglmCWQJZgliCWEJaAlmCWEJYQleCVsJXAlbCV4JNQhsCTQIbQluCTgIaAhvCXAJaAhxCW8JcglwCW8JbwlzCXIJcglzCXQJbwl1CXMJdgl1CW8JNwhCCHcJeAk3CGwJNwh5CWwJNwh3CXkJdwl6CXkJegl3CW4JbAl5CXoJNAhsCXoJNQg0CHoJegltCTUIbgltCXoJXghuCXcJdwk7CF4IOwh3CTwIewk8CHcJdwlxCXsJdwlvCXEJdglvCXcJfAl9CX4Jfgl/CXwJfQmACX4JfAmBCX0JgAmCCX4JggmDCX4JhAl+CYMJgwmFCYQJhgl8CX8JfwmxAoYJhQmHCYQJiAmGCbECiQmICbEChAmKCYsJigmMCYsJjQmJCbECjAmOCYsJjgmPCYsJjwmQCYsJkAmRCZIJkQmTCZIJlAmSCZMJkwmVCZQJlgmUCZUJlQmTCZQJlQmUCZcJlwmWCZUJmAmXCZQJlAmTCZgJkgmYCZMJkQmSCZMJmQmSCZEJkQmQCZkJjwmZCZAJigmOCYwJmgmKCYQJhAmHCZoJhwmFCZoJmgmFCZsJhQmDCZsJfQmCCYAJfAmcCYEJfQmBCZwJnAl8CYYJnAmGCYgJnQmeCZ8JjQmICYkJmwmcCYgJfQmcCYIJgwmCCZwJnAmbCYMJigmPCY4JmQmgCZIJmAmSCaAJmQmhCaAJlwmYCaAJlwmgCaEJlgmXCaIJoQmiCZcJlgmiCaMJogmkCaMJoQmkCaIJpAmlCaMJpQmmCaMJoQmlCaQJoQmmCaUJpgmhCacJpgmoCaMJqAmmCacJqQmjCagJqAmqCakJqgmrCakJqgmsCasJqQmtCQgFqwmtCakJCAWuAq4JrwmuCa4CCAWvCa4CrwkIBbAJsQmwCbIJsgmdCbMJnQmyCbQJngmdCYoJnQm0CYoJsAkIBbIJtAmyCQgFtQmKCbQJjQmeCYoJjQmbCYgJmwmNCZoJmgmNCYoJjwmKCZkJqwm0CQgFqwkIBa0JtQm0CawJtAmrCawJoQmZCbYJoQm3CacJtwmhCbYJuAmnCbcJtQmnCbgJpwm1CagJqgmoCbUJrAmqCbUJtwm1CbgJmQm3CbYJmQm1CbcJmQmKCbUJuQm6CbsJvAm9Cb4Jugm8CbsJvwnACb0JwQm5CcIJwwnACb8JvQnACb4JvgnECbwJwwnBCcAJuQnFCcIJuQm7CcUJwQnCCcAJuwnGCcUJuwm8CcYJvAnECcYJxQnHCcIJxQnGCccJwAnICb4JxAm+CckJvgnICcoJwgnHCcsJvgnKCckJwAnCCcwJwgnLCc0JxAnOCcYJxAnJCc4JwAnMCcgJwgnNCcwJyAnMCcoJxwnGCc8JxwnPCcsJxgnOCc8JygnQCckJzwnOCdEJyQnQCc4JzAnNCdIJywnTCc0JywnPCdMJzgnQCdEJzwnUCdMJzwnRCdQJ0AnVCdEJygnWCdAJzAnSCcoJ0QnVCdQJ0AnWCdUJygnSCdYJzQnTCdIJuQnBCcMJuQm8CboJuQm9CbwJuQm/Cb0JuQnDCb8J0gnTCdQJ0gnUCdUJ0gnVCdYJ1wnYCdkJ2gnXCdkJ2wncCd0J2gnZCd4J2wndCdoJ3wnbCdoJ4AnfCdoJ4QngCdoJ4QnaCd4J4gnhCd4J4wniCd4J5AnlCeYJ5wnoCekJ5AnmCeoJ5wnpCesJ7AnkCeoJ6gnnCesJ6gnrCe0J6gntCe4J6gnuCe8J7AnqCe8J7AnvCfAJ3gnZCewJ2QnkCewJ2QnYCeQJ2AnlCeQJ2AnXCeUJ1wnmCeUJ1wnaCeYJ2gnqCeYJ2gndCeoJ3QnnCeoJ3QnoCecJ3QnxCegJ3QncCfEJ8QncCegJ3AnpCegJ3AnbCekJ2wnrCekJ2wnyCesJ2wnfCfIJ8gntCesJ3wntCfIJ3wngCe0J4AnuCe0J4AnhCe4J4QniCe4J4gnvCe4J4gnjCe8J4wnwCe8J4wneCfAJ3gnsCfAJ8wn0CfUJ9gn3CfgJ+Qn6CfYJ9Qn7CfkJ+Qn2CfgJ8wn1CfkJ/AnzCfkJ/Qn8CfkJ/Qn5CfgJ/gn9CfgJ/wn+CfgJAAoBCgIKAwoECgUKBgoACgIKAgoDCgUKAgoFCgcKAgoHCggKBgoCCggKBgoICgkKBgoJCgoK+An3CQsK9wkGCgsK9wkACgYK9wn2CQAK9gkMCgAKDAoBCgAK9gn6CQwK+gkBCgwK+gn5CQEK+QkCCgEK+QkNCgIK+Qn7CQ0KDQr7CQIK+wkOCgIKDgoDCgIK+wn1CQ4K9QkDCg4K9Qn0CQMK9AkECgMK9AnzCQQK8wkPCgQKDwoFCgQK8wn8CQ8K/AkFCg8K/AkHCgUK/An9CQcK/QkICgcK/Qn+CQgK/gkJCggK/gn/CQkK/wkKCgkK/wn4CQoK+AkLCgoKCwoGCgoKEAoRChIKEAoSChMKFAoVChYKFwoYChQKGQoaChcKEAoTChkKFwoUChYKGQoXChYKGQoWChAKGwocCh0KHgobCh0KHwogCiEKIgojCiQKJQofCiEKIQomCicKJwoiCiQKJQohCicKJQonCiQKKAolCiQKJAoeCh0KHQooCiQKEgoRChsKEQocChsKEAopChEKEQopChwKKQodChwKKQoQCh0KHQoQCigKEAoqCigKKgolCigKEAoWCioKKgoWCiUKFgorCiUKKwofCiUKFgosCisKKwosCh8KLAogCh8KLAoVCiAKFgoVCiwKFQotCiAKLQohCiAKFQoUCi0KFAohCi0KFAomCiEKFAoYCiYKGAouCiYKGAoXCi4KLgonCiYKLgoXCicKFwoiCicKFwoaCiIKGgojCiIKGgokCiMKGgoZCiQKGQoTCiQKEwoeCiQKEwoSCh4KEgobCh4KLwowCjEKMQoyCi8KMwo0CjUKNQo2CjMKLwoyCjUKMgo2CjUKMQozCjIKMgozCjYKMQowCjMKMAo0CjMKMAovCjQKLwo1CjQKNwo4CjkKOQo6CjcKOwo8Cj0KPQo+CjsKNwo6Cj0KOgo+Cj0KOgo5Cj4KOQo7Cj4KOQo4CjsKOAo8CjsKOAo3CjwKNwo9CjwKPwpACkEKQQpCCj8KQwpECkUKRQpGCkMKPwpCCkUKQgpGCkUKQgpBCkYKQQpDCkYKQQpACkMKQApECkMKQAo/CkQKPwpFCkQKRwpICkkKSQpKCkcKSwpMCk0KTQpOCksKRwpKCk0KSgpOCk0KSgpJCk4KSQpLCk4KSQpICksKSApMCksKSApHCkwKRwpNCkwKTwpQClEKUQpSCk8KUwpUClUKVQpWClMKTwpSClUKUgpWClUKUgpRClYKUQpTClYKUQpQClMKUApUClMKUApPClQKTwpVClQKVwpYClkKWgpZClgKWwpcCl0KXgpdClwKWgpYCl0KXgpaCl0KXApZCloKXApaCl4KVwpZClwKWwpXClwKXQpYClcKXQpXClsKXwpgCmEKYgphCmAKYwpkCmUKZgplCmQKZgpiCmAKZgpgCmUKYQpiCmYKZAphCmYKXwphCmQKYwpfCmQKYApfCmMKZQpgCmMKZwpoCmkKagppCmgKawpsCm0KbgptCmwKagpoCm0KbgpqCm0KaQpqCm4KbAppCm4KZwppCmwKawpnCmwKaApnCmsKbQpoCmsKbwpwCnEKcgpzCm8KbwpxCnIKdAp1CnYKdgp3CngKeAp0CnYKbwpzCnYKcwp3CnYKcgp5CnMKcwp5CncKeQp4CncKcgpxCnkKcQp0CnkKeQp0CngKcQpwCnQKcAp1CnQKcApvCnUKbwp2CnUKegp7CnwKfQp+CnoKegp8Cn0KfwqACoEKgQqCCoMKgwp/CoEKegp+CoEKfgqCCoEKfQqECn4KfgqECoIKhAqDCoIKfQp8CoQKfAp/CoQKhAp/CoMKfAp7Cn8KewqACn8Kewp6CoAKegqBCoAKhQqGCocKiAqJCoUKhQqHCogKigqLCowKjAqNCo4KjgqKCowKhQqJCowKiQqNCowKiAqPCokKiQqPCo0KjwqOCo0KiAqHCo8KhwqKCo8KjwqKCo4KhwqGCooKhgqLCooKhgqFCosKhQqMCosKkAqRCpIKkwqUCpAKkAqSCpMKlQqWCpcKlwqYCpkKmQqVCpcKkAqUCpcKlAqYCpcKkwqaCpQKlAqaCpgKmgqZCpgKkwqSCpoKkgqVCpoKmgqVCpkKkgqRCpUKkQqWCpUKkQqQCpYKkAqXCpYKmwqcCp0KngqfCpsKmwqdCp4KoAqhCqIKogqjCqQKpAqgCqIKmwqfCqIKnwqjCqIKngqlCp8KnwqlCqMKpQqkCqMKngqdCqUKnQqgCqUKpQqgCqQKnQqcCqAKnAqhCqAKnAqbCqEKmwqiCqEKpgqnCqgKqQqqCqYKpgqoCqkKqwqsCq0KrQquCq8KrwqrCq0KpgqqCq0KqgquCq0KqQqwCqoKqgqwCq4KsAqvCq4KqQqoCrAKqAqrCrAKsAqrCq8KqAqnCqsKpwqsCqsKpwqmCqwKpgqtCqwKsQqyCrMKtAq1CrEKsQqzCrQKtgq3CrgKuAq5CroKugq2CrgKsQq1CrgKtQq5CrgKtAq7CrUKtQq7CrkKuwq6CrkKtAqzCrsKswq2CrsKuwq2CroKswqyCrYKsgq3CrYKsgqxCrcKsQq4CrcKvAq9Cr4Kvgq/CrwKwArBCsIKwgrDCsAKvAq/CsIKvwrDCsIKvwq+CsMKvgrACsMKvgq9CsAKvQrBCsAKvQq8CsEKvArCCsEKxArFCsYKxwrECsYKyArJCsoKyArKCssKyArLCswKxgrFCs0KzQrFCs4KxQrJCs4KzgrJCsgKxArPCsUKxQrPCskKzwrKCskKzwrQCsoKxArRCs8K0ArLCsoKxArHCtEKzwrRCtAK0QrSCtAK0ArSCssK0QrTCtIK0QrHCtMK0grMCssK0wrMCtIKxwrUCtMK0wrUCswKxwrVCtQKxwrGCtUK1ArWCswK1ArVCtYK1grICswKxgrNCtUK1QrNCtYKzQrOCtYK1grOCsgK1wrYCtkK1wrZCtoK2QrYCtsK2grcCt0K2grbCtwK2grZCtsK2wrYCt4K2ArfCt4K2ArgCuEK3QriCuAK3QrcCuIK2wreCtwK3grfCtwK3wrhCuMK3wrYCuEK3wrjCtwK4wrhCuQK4wrkCtwK4ArlCuEK3ArhCuYK3ArkCuEK4AriCuUK4grcCuYK4QrnCuYK5wrhCugK4QrpCugK5wroCuYK6ArpCuoK5groCuoK6grpCusK4QrlCukK4grmCuUK6grrCuYK6wrpCuwK6wrsCuYK7ArpCu0K5gruCuUK5grsCu8K7ArtCu8K7QrpCvAK5QrxCukK7QrwCu8K8ArpCvIK5QruCvEK8AryCu8K8grpCvMK6Qr0CvMK5grvCu4K7wryCvMK8wr0CvUK8wr1Cu8K9Qr0CvYK7wr3Cu4K9Qr2Cu8K9gr0CvgK6QrxCvQK7wr4CvcK7wr2CvgK+Ar0CvkK+Ar5CvcK+Qr0CvoK9ArxCvsK9wr8Cu4K+Qr6CvcK+gr0Cv0K9wr9CvwK9wr6Cv0K/Qr0Cv4K/Qr+CvwK/gr0Cv8K7goAC/EK7gr8CgAL/gr/CvwK/wr0CgEL9AoCCwEL9Ar7CgIL8QoAC/sK/woBC/wKAQsCC/wK4ArYCtcK4AraCt0K4ArXCtoK+woAC/wK+wr8CgILAwsECwULBgsHCwMLCAsJCwYLAwsFCwgLCAsGCwMLCgsLCwwLDAsNCw4LDgsPCxALEAsKCwwLDAsOCxALAwsHCwwLBwsNCwwLBwsGCw0LBgsOCw0LBgsJCw4LCQsPCw4LCQsICw8LCAsQCw8LCAsFCxALBQsKCxALBQsECwoLBAsLCwoLBAsDCwsLAwsMCwsLEQsSCxMLFAsVCxELFgsXCxQLEQsTCxYLFgsUCxELGAsZCxoLGgsbCxwLHAsdCx4LHgsYCxoLGgscCx4LEQsVCxoLFQsbCxoLFQsUCxsLFAscCxsLFAsXCxwLFwsdCxwLFwsWCx0LFgseCx0LFgsTCx4LEwsYCx4LEwsSCxgLEgsZCxgLEgsRCxkLEQsaCxkLHwsgCyELIQsiCx8LIwskCyULJQsmCyMLHwsiCyULIgsmCyULIgshCyYLIQsjCyYLIQsgCyMLIAskCyMLIAsfCyQLHwslCyQLJwsoCykLKQsqCycLKwssCy0LLQsuCysLJwsqCy0LKgsuCy0LKgspCy4LKQsrCy4LKQsoCysLKAssCysLKAsnCywLJwstCywLLwswCzELMAsyCzELMQsyCzMLMgs0CzMLMws0CzULNAs2CzULNQs2CzcLNgs4CzcLNws4CzkLOAs6CzkLOQs6CzsLOgs8CzsLOws8Cz0LPAs+Cz0LPQs+Cz8LPgtACz8LPwtAC0ELQAtCC0ELQQtCC0MLQgtEC0MLQwtEC0ULRAtGC0ULRQtGC0cLRgtIC0cLRwtIC0kLSAtKC0kLSQtKC0sLSgtMC0sLSwtMC00LTAtOC00LTQtOC08LTgtQC08LTwtQC1ELUAtSC1ELUQtSC1MLUgtUC1MLVQtWC1cLVgtYC1kLWAtaC1sLWgtcC10LXAteC18LXgtgC2ELYAtiC2MLYgtkC2ULZAtmC2cLZgtoC2kLaAtqC2sLagtsC20LbAtuC28LbgtwC3ELcAtyC3MLcgt0C3ULdAt2C3cLdgt4C3kLegt7C3wLfQt6C34Lfwt9C4ALgQt/C4ILgwuBC4QLhQuDC4YLhwuFC4gLiQuHC4oLiwuJC4wLjQuLC44LjwuNC5ALkQuPC5ILkwuRC5QLlQuTC5YLlwuVC5gLmQuXC5oLmwuZC5wLnQubC54LnwugC6ELoAuiC6ELoQuiC6MLogukC6MLowukC6ULpAumC6ULpQumC6cLpguoC6cLpwuoC6kLqAuqC6kLqQuqC6sLqgusC6sLqwusC60LrAuuC60LrQuuC68LrguwC68LrwuwC7ELsAuyC7ELsQuyC7MLsgu0C7MLswu0C7ULtAu2C7ULtQu2C7cLtgu4C7cLtwu4C7kLuAu6C7kLuQu6C7sLugu8C7sLuwu8C70LvAu+C70LvQu+C78LvgvAC78LvwvAC8ELwAvCC8ELwQvCC8MLwgvEC8MLxQvGC8cLxgvIC8kLyAvKC8sLygvMC80LzAvOC88LzgvQC9EL0AvSC9ML0gvUC9UL1AvWC9cL1gvYC9kL2AvaC9sL2gvcC90L3AveC98L3gvgC+EL4AviC+ML4gvkC+UL5AvmC+cL5gvoC+kL6gvrC+wL7QvqC+4L7wvtC/AL8QvvC/IL8wvxC/QL9QvzC/YL9wv1C/gL+Qv3C/oL+wv5C/wL/Qv7C/4L/wv9CwAMAQz/CwIMAwwBDAQMBQwDDAYMBwwFDAgMCQwHDAoMCwwJDAwMDQwLDA4MDwwQDBEMEAwSDBEMEQwSDBMMEgwUDBMMEwwUDBUMFAwWDBUMFQwWDBcMFgwYDBcMFwwYDBkMGAwaDBkMGQwaDBsMGgwcDBsMGwwcDB0MHAweDB0MHQweDB8MHgwgDB8MHwwgDCEMIAwiDCEMIQwiDCMMIgwkDCMMIwwkDCUMJAwmDCUMJQwmDCcMJgwoDCcMJwwoDCkMKAwqDCkMKQwqDCsMKgwsDCsMKwwsDC0MLAwuDC0MLQwuDC8MLgwwDC8MLwwwDDEMMAwyDDEMMQwyDDMMMgw0DDMMNQw2DDcMNgw4DDkMOAw6DDsMOgw8DD0MPAw+DD8MPgxADEEMQAxCDEMMQgxEDEUMRAxGDEcMRgxIDEkMSAxKDEsMSgxMDE0MTAxODE8MTgxQDFEMUAxSDFMMUgxUDFUMVAxWDFcMVgxYDFkMWgxbDFwMXQxaDF4MXwxdDGAMYQxfDGIMYwxhDGQMZQxjDGYMZwxlDGgMaQxnDGoMawxpDGwMbQxrDG4MbwxtDHAMcQxvDHIMcwxxDHQMdQxzDHYMdwx1DHgMeQx3DHoMewx5DHwMfQx7DH4MfwyADIEMgAyCDIEMgQyCDIMMggyEDIMMgwyEDIUMhAyGDIUMhQyGDIcMhgyIDIcMhwyIDIkMiAyKDIkMiQyKDIsMigyMDIsMiwyMDI0MjAyODI0MjQyODI8MjgyQDI8MjwyQDJEMkAySDJEMkQySDJMMkgyUDJMMkwyUDJUMlAyWDJUMlQyWDJcMlgyYDJcMlwyYDJkMmAyaDJkMmQyaDJsMmgycDJsMmwycDJ0MnAyeDJ0MnQyeDJ8MngygDJ8MnwygDKEMoAyiDKEMoQyiDKMMogykDKMMpQymDKcMpgyoDKkMqAyqDKsMqgysDK0MrAyuDK8MrgywDLEMsAyyDLMMsgy0DLUMtAy2DLcMtgy4DLkMuAy6DLsMugy8DL0MvAy+DL8MvgzADMEMwAzCDMMMwgzEDMUMxAzGDMcMxgzIDMkMygzLDMwMzQzKDM4MzwzNDNAM0QzPDNIM0wzRDNQM1QzTDNYM1wzVDNgM2QzXDNoM2wzZDNwM3QzbDN4M3wzdDOAM4QzfDOIM4wzhDOQM5QzjDOYM5wzlDOgM6QznDOoM6wzpDOwM7QzrDO4M"};var js;function Sf(){if(js)return js;let n=i=>Uint8Array.from(atob(i),s=>s.charCodeAt(0)).buffer,t=new Int16Array(n(Vu.p)),e=new Float32Array(t.length);for(let i=0;i<e.length;i++)e[i]=t[i]/32767*Vu.e;for(let i=0;i<e.length;i+=3)e[i+1]-=.46,e[i+2]+=-.086;return js=new ye,js.setAttribute("position",new de(e,3)),js.setIndex(new de(new Uint16Array(n(Vu.i)),1)),js.computeVertexNormals(),js.computeBoundingSphere(),js}function ko(){let n=Sf(),t=new ln,e=new xe({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{c:{value:new Bt(.35,.85,1.2)},a:{value:1}},vertexShader:"varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=pow(1.-abs(dot(n,normalize(p.xyz))),1.6);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float f;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c*(.40+1.7*f),(.13+.60*f)*a);}"}),i=new re(n,new vi({colorWrite:!1})),s=new re(n,e);return i.renderOrder=43,i.material.transparent=!0,s.renderOrder=44,t.add(i,s),{root:t,mat:e,color(r){e.uniforms.c.value.set(r).multiplyScalar(1.25)}}}var Ef=(n,t,e)=>n<t?t:n>e?e:n,Bw=(n,t)=>1-Math.exp(-n*t),Yi=(n,t,e)=>n+(t-n)*e,Tw={vertexShader:"attribute vec4 d;varying vec4 q;varying vec2 u;varying float nz;void main(){q=d;u=uv;vec4 p=modelViewMatrix*vec4(position,1.);nz=abs(dot(normalize(normalMatrix*normal),normalize(p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 q;varying vec2 u;varying float nz;uniform float t;
  float l(float x,float w){return 1.-smoothstep(0.,1.,abs(x)/(w*fwidth(x)+1e-5));}
  void main(){float x=abs(u.x),s=u.y;if(q.y>.5&&fract(s/6.)>.35&&x<.97)discard; // el hueco del salto se ve a trozos
    vec3 c=mix(vec3(.012,.045,.10),vec3(.030,.13,.27),q.x);float le=1.-smoothstep(.06,.26,fwidth(s/12.)),rej=max(l(fract(s/12.+.5)-.5,1.1),l(fract(u.x*2.+.5)-.5,1.))*.5*le;vec3 li=vec3(.10,.55,.95);
    if(q.z>.5){c=vec3(.30,.19,.02);li=vec3(1.5,.95,.12);} if(q.z>1.5){float p=.6+.4*sin(t*7.);c=vec3(.42,.03,.03)*p;li=vec3(1.9,.18,.12)*p;}
    c+=li*rej*.5+li*smoothstep(.90,.985,x)*1.5;
    float f=fract((s-t*26.)/24.+x*.42),k=step(x,.42)*smoothstep(.0,.03,f)*(1.-smoothstep(.13,.16,f));c+=(q.w>.5?vec3(2.2,1.,.08):li*.75)*k*(q.w>.5?1.:.5);
    gl_FragColor=vec4(c*(.55+.6*nz),1.);}`},Iw={vertexShader:"attribute vec2 d;varying vec2 q;varying float s;void main(){q=d;s=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;varying float s;void main(){vec3 c=q.y>1.5?vec3(1.1,.12,.1):q.y>.5?vec3(1.,.66,.1):vec3(.08,.42,.8);float r=.35+.65*step(.82,fract(s/6.));gl_FragColor=vec4(c*r*(.05+.30*q.x*q.x),1.);}"},Rw={vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform vec2 ce;float g(vec2 p,float e,float a){vec2 q=abs(fract(p/e-.5)-.5)/(fwidth(p/e)*a);return 1.-min(min(q.x,q.y),1.);}
  void main(){float d=length(w.xz-ce);float f=exp(-d*d/900000.);vec3 c=vec3(.004,.010,.022)+vec3(.03,.14,.26)*(g(w.xz,20.,1.)*.22+g(w.xz,100.,1.3)*.6)*f;gl_FragColor=vec4(c,1.);}`},Ju=class{constructor(){let t=this.es=new ii;t.background=new Bt(.004,.01,.022),this.cam=new dn(44,1,2,6e3),this.az=.7,this.el=.86,this.zoom=1,this.c=new k,this.m=new k,this.dist=500,this.snap=!0,this.radio=200,this.sel=new k,this.t={value:0},this.reloj=0,this.sue=new xe({...Rw,uniforms:{ce:{value:new Xt}},toneMapped:!1});let e=new re(new Bn(9e3,9e3).rotateX(-Math.PI/2),this.sue);e.frustumCulled=!1,e.renderOrder=-2,t.add(e),this.mP=new xe({...Tw,uniforms:{t:this.t},side:Ue,toneMapped:!1}),this.mF=new xe({...Iw,side:Ue,transparent:!0,depthWrite:!1,blending:kn,toneMapped:!1}),this.mA=new vi({vertexColors:!0,toneMapped:!1}),this.g=new ln,t.add(this.g),this.car=ko(),this.car.color("#8cff2e"),this.car.root.visible=!1,this.car.root.scale.setScalar(2.6),t.add(this.car.root),this.vuelta=null}pon(t,e,i,s=[]){this.suelta();let{pts:r,N:a}=t,o=10.5,l=[],c=[],u=[],d=[],h=[],p=[],g=[],x=[],m=[],f=1e9,y=-1e9,S=1e9,M=-1e9,_=0,v=[0,0,0,0];for(let L=0;L<a;L++){let R=r[L],O=e[L],U=s.includes(O)?2:O===i?1:0;f=Math.min(f,R.p[0]),y=Math.max(y,R.p[0]),S=Math.min(S,R.p[2]),M=Math.max(M,R.p[2]),_=Math.max(_,R.p[1]),O===i&&(v[0]+=R.p[0],v[1]+=R.p[1],v[2]+=R.p[2],v[3]++);for(let H of[-1,1]){let N=R.p[0]+R.r[0]*o*H,K=R.p[1]+R.r[1]*o*H,tt=R.p[2]+R.r[2]*o*H;l.push(N,K,tt),c.push(...R.up),u.push(H,R.s),d.push(O%2,R.gap,U,R.boost),p.push(N,K,tt,N,0,tt),g.push(0,R.s,0,R.s),x.push(1,U,0,U)}if(L<a-1){let H=L*2,N=L*4;if(h.push(H,H+1,H+2,H+1,H+3,H+2),!R.loop&&!R.gap&&!r[L+1].loop)for(let K of[0,2])m.push(N+K,N+K+1,N+4+K,N+K+1,N+5+K,N+4+K)}}let A=(L,R)=>new ke(L,R),b=new ye;b.setAttribute("position",A(l,3)),b.setAttribute("normal",A(c,3)),b.setAttribute("uv",A(u,2)),b.setAttribute("d",A(d,4)),b.setIndex(h);let D=new ye;D.setAttribute("position",A(p,3)),D.setAttribute("uv",A(g,2)),D.setAttribute("d",A(x,2)),D.setIndex(m);let B=new re(b,this.mP),F=new re(D,this.mF);B.frustumCulled=F.frustumCulled=!1,F.renderOrder=2,this.g.add(B,F);let I=new Ve;for(let[L,R,O]of[[t.s0+3,2883434,"SALIDA"],[t.meta,16726862,"META"]]){let U=Go(_i(t,L));for(let K of[-1,1])I.mete(fn(2,18,2),U.clone().multiply(Ce(K*(o+2),9,0)),R);I.mete(fn(o*2+8,2,2),U.clone().multiply(Ce(0,24,0)),R),this.tex||={};let H=this.tex[O]||=Cf(O,O==="META"?["#5a0d18","#a01424"]:["#0b4a22","#128a3a"],!0),N=new re(new Bn(36,5.6),this.tex[O+"m"]||=new vi({map:H,side:Ue,toneMapped:!1}));N.applyMatrix4(U.clone().multiply(Ce(0,20.5,0))),this.g.add(N)}let E=new re(I.geo(),this.mA);E.frustumCulled=!1,this.g.add(E),this.tr=t,this.de=e,this.radio=Math.max(110,Math.hypot(y-f,M-S)/2+30),this.c.set((f+y)/2,Math.min(30,_/2),(S+M)/2),v[3]&&this.sel.set(v[0]/v[3],v[1]/v[3],v[2]/v[3]),this.sue.uniforms.ce.value.set(this.c.x,this.c.z)}suelta(){for(let t of[...this.g.children])this.g.remove(t),t.geometry.dispose()}corre(t){this.vuelta=t&&t.length>9?t:null,this.reloj=0,this.car.root.visible=!!this.vuelta}gira(t,e){this.az-=t*.006,this.el=Ef(this.el+e*.005,.25,1.5)}acerca(t){this.zoom=Ef(this.zoom*t,.22,1.7)}toca(t,e){if(!this.tr)return-1;let i=new k,s=innerWidth,r=innerHeight,a=Math.max(34,Math.min(s,r)*.06),o=a*a,l=-1;for(let c=0;c<this.tr.N;c+=4){if(i.set(...this.tr.pts[c].p).project(this.cam),i.z>1)continue;let u=(i.x*.5+.5)*s-t,d=(.5-i.y*.5)*r-e,h=u*u+d*d;h<o&&(o=h,l=this.de[c])}return l}paso(t,e){this.t.value+=t;let i=innerWidth,s=innerHeight,r=this.cam,a=s>i;r.aspect=i/s;let o=a?1:1-e*.8,l=Math.tan(r.fov*Math.PI/360)*Math.min(1,r.aspect*o)*(a?.55:1),c=Ef((1-this.zoom)*1.3,.08,1),u=this.radio/l*.98*this.zoom,d=this.snap?1:Bw(t,4.5);this.m.x=Yi(this.m.x,Yi(this.c.x,this.sel.x,c),d),this.m.y=Yi(this.m.y,Yi(this.c.y,this.sel.y,c),d),this.m.z=Yi(this.m.z,Yi(this.c.z,this.sel.z,c),d),this.dist=Yi(this.dist,u,d),this.snap=!1;let h=this.el;r.position.set(this.m.x+Math.cos(this.az)*Math.cos(h)*this.dist,Math.max(8,this.m.y+Math.sin(h)*this.dist),this.m.z+Math.sin(this.az)*Math.cos(h)*this.dist),r.lookAt(this.m),r.setViewOffset(i,s,a?0:-i*e/2,a?s*.25:0,i,s),r.updateProjectionMatrix();let p=this.vuelta;if(p){this.reloj=(this.reloj+t*30)%(p.length+40);let g=Math.min(p.length-2,Math.floor(this.reloj)),x=Math.min(1,this.reloj-g),m=p[g],f=p[g+1],y=this.car.root;y.position.set(Yi(m[0],f[0],x),Yi(m[1],f[1],x),Yi(m[2],f[2],x)),y.quaternion.set(m[3],m[4],m[5],m[6]),y.translateY(1)}}};var Wu=Object.keys(Vs),_g=(n,t,e)=>n<t?t:n>e?e:n,Bf=n=>JSON.parse(JSON.stringify(n)),Ku=class{constructor(t){this.avisa=t,this.plano=null,this.m=null,this.sel=0,this.hist=[],this.n=0}abre(t){this.plano||=new Ju,this.m={semilla:1+Math.floor(Math.random()*1e6),nombre:"",tema:"valle",...Bf(t)},this.m.nombre||=Uo(this.m.tema),this.sel=Math.max(0,this.m.piezas.length-1),this.hist=[],this.guardado=!!t.id,this.plano.snap=!0,this.plano.zoom=1,this.humano=t.humano||null,this.rehace(!0)}get p(){return this.m.piezas[this.sel]}rehace(t){let e=++this.n,i=this.c=ag(this.m.piezas),s=this.tr=Us(i.layout,i.y0),r=this.de=new Int16Array(s.N);i.plan.forEach(([,a,o],l)=>{let c=a+o<s.bordes.length?s.bordes[a+o]:s.N;for(let u=s.bordes[a];u<c;u++)r[u]=l}),this.mal=lg(s.pts,i.plan,s.bordes),t||(this.humano=null,this.guardado=!1),this.casa=null,this.pinta(),this.plano.corre(null),Ws({...this.m,humano:this.humano}),clearTimeout(this.reloj),!this.mal&&this.m.piezas.length&&(this.reloj=setTimeout(async()=>{let a=await Ho(i.layout,i.y0);e===this.n&&(this.casa=a,!a.caidas&&a.t<99&&this.plano.corre(a.ghost),this.avisa())},260))}pinta(){let t=this.mal;this.plano.pon(this.tr,this.de,this.m.piezas.length?this.sel+1:-1,t?[t.a,t.b].filter(e=>e!==void 0):[])}apunta(){this.hist.push([Bf(this.m.piezas),this.sel]),this.hist.length>80&&this.hist.shift()}deshace(){let t=this.hist.pop();return t?([this.m.piezas,this.sel]=t,this.rehace(),!0):!1}elige(t){let e=this.m.piezas.length;e&&(this.sel=(this.sel+t+e)%e,this.pinta())}ve(t){return t<1||t>this.m.piezas.length||t-1===this.sel?!1:(this.sel=t-1,this.pinta(),!0)}anade(){let t=this.m.piezas;if(t.length>=ks.piezas)return!1;this.apunta();let e=this.p,i=e&&/curva|horquilla|bol|media|rapida|chicane|eses|espiral/.test(e.k)?"recta":"curva",s=Fo(i);return this.sel=t.length?this.sel+1:0,t.splice(this.sel,0,s),this.rehace(),!0}quita(){let t=this.m.piezas;return t.length?(this.apunta(),t.splice(this.sel,1),this.sel=_g(this.sel,0,Math.max(0,t.length-1)),this.rehace(),!0):!1}mueve(t){let e=this.m.piezas,i=this.sel,s=i+t;return s<0||s>=e.length?!1:(this.apunta(),[e[i],e[s]]=[e[s],e[i]],this.sel=s,this.rehace(),!0)}tipo(t){let e=this.p;if(!e)return;this.apunta();let i=Wu.indexOf(e.k),s=Wu[(Math.max(0,i)+(i<0?0:t)+Wu.length)%Wu.length];this.m.piezas[this.sel]=Fo(s,e),this.rehace()}ajusta(t,e){let i=uf(this.p)[t].op,s=i.findIndex(a=>a[0]===this.p[t]),r=i.length===2?1-s:_g(s+e,0,i.length-1);s!==r&&(this.apunta(),this.p[t]=i[r][0],this.rehace())}filas(){let t=this.m.piezas,e=this.p;return e?[["ez","Pieza",`${this.sel+1} de ${t.length}`],["et","Tipo",Qs[e.k]],...Object.entries(uf(e)).map(([i,s])=>["ea:"+i,s.rot,s.op.find(r=>r[0]===e[i])?.[1]??""])]:[]}nombra(t){let e=this.m.piezas.length;return t===0?"la salida":t===e+1?"la recta de meta":`la pieza ${t} (${Qs[this.m.piezas[t-1].k]})`}estado(){let t=this.mal,e=this.casa,i=s=>s[0].toUpperCase()+s.slice(1);if(!this.m.piezas.length)return["","A\xF1ade la primera pieza. La salida y la meta ya est\xE1n puestas."];if(t)return["ma",t.que==="cruce"?`${i(this.nombra(t.a))} choca con ${this.nombra(t.b)}. Cambia el giro o pasa por encima con una cuesta o una espiral.`:t.que==="lejos"?`${i(this.nombra(t.a))} se va demasiado lejos. Gira hacia dentro.`:t.que==="alto"?`${i(this.nombra(t.a))} queda demasiado alta. Baja con una cuesta.`:"El mapa es demasiado largo. Quita alguna pieza."];if(this.humano)return["bi",`\u2713 Listo: lo has acabado en ${this.humano.t.toFixed(2)} s`];if(!e)return["","El piloto lo est\xE1 probando\u2026"];if(!this.vale()){let s=-1;if(e.cae!=null){let r=this.tr.pts.findIndex(a=>a.s>=e.cae);s=this.de[Math.max(0,r)]}return["ma",`El piloto no lo acaba limpio${s>=0?": se cae en "+this.nombra(s):""}. Dale m\xE1s carrerilla o un turbo antes, o ac\xE1balo t\xFA al probarlo.`]}return["bi",`\u2713 Se puede correr. Vuelta de unos ${Math.round(e.t)} s`]}vale(){return!this.mal&&this.m.piezas.length>0&&(!!this.humano||!!this.casa&&!this.casa.caidas&&this.casa.t<99)}mapa(){let{layout:t,plan:e,y0:i}=this.c,s=this.casa&&!this.casa.caidas&&this.casa.t<99?this.casa:this.humano?{t:this.humano.t,cp:this.humano.cp,f:.5,k:.9,humano:1}:{t:99,cp:null,f:0,k:.8};return{...this.m,piezas:Bf(this.m.piezas),layout:t,plan:e,y0:i,casa:{t:s.t,cp:s.cp,f:s.f,k:s.k,...s.humano?{humano:1}:{}}}}acabado(t,e){(!this.humano||t<this.humano.t)&&(this.humano={t,cp:e}),Ws({...this.m,humano:this.humano})}guarda(){if(!this.vale())return null;let t=La(this.mapa(),"mano");return t&&(this.m.id=t,this.guardado=!0,Ws(null)),t}};var Pr=[{nombre:"Ca\xF1\xF3n Rojo",tema:"desierto",semilla:3,clasico:1},{nombre:"Muelle de Sal",tema:"costa",semilla:1034,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",30,null],["R",40,1.3],["G",28,-1.4],["L",112,-4.1],["S",68,null],["C",122,-95,{peralte:10}],["S",32,null],["S",34,null],["C",76,-200,{peralte:36,dy:-13}],["S",38,null],["C",78,42,{peralte:6}],["C",78,-84,{peralte:8}],["C",78,42,{peralte:6}],["S",30,null],["C",124,45,{peralte:15}],["S",26,null],["S",48,null],["C",76,95,{peralte:11}],["S",26,null],["S",66,{dy:4.4}],["S",80,{dy:-4.4}],["S",50,null],["S",34,{turbo:1}],["S",22,null],["O",26,-27],["S",94,null],["S",60],["S",210,{meta:1}]],y0:25.2,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["rapida",9,2],["bol",11,3],["eses",14,4],["rapida",18,2],["media",20,3],["cresta",23,3],["looping",26,4],["meta",30,2]],t:27.43},{nombre:"Autopista de la Luna",tema:"noche",semilla:1251,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,null],["C",72,-250,{peralte:33,dy:-12}],["S",44,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",58,{dy:3.6}],["S",72,{dy:-3.6}],["S",38,null],["C",78,32,{peralte:6}],["C",78,-64,{peralte:8}],["C",78,32,{peralte:6}],["S",36,null],["S",42,null],["C",68,120,{peralte:12}],["S",30,null],["C",102,70,{peralte:16}],["S",18,null],["S",60,null],["C",50,-155,{peralte:11}],["S",26,null],["S",60],["S",210,{meta:1}]],y0:19.1,plan:[["salida",0,1],["turbo",1,2],["bol",3,3],["baches",6,2],["cresta",8,3],["eses",11,4],["media",15,3],["rapida",18,2],["horquilla",20,3],["meta",23,2]],t:25.31},{nombre:"Ladera del Oso",tema:"valle",semilla:1141,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["C",118,45,{peralte:15}],["S",18,null],["S",34,{turbo:1}],["S",20,null],["O",28,-27],["S",100,null],["S",60,null],["C",50,145,{peralte:5}],["S",34,null],["S",58,{dy:4}],["S",72,{dy:-4}],["S",48,null],["S",38,null],["C",86,180,{peralte:36,dy:11}],["S",26,null],["C",80,40,{peralte:6}],["C",80,-40,{peralte:9}],["S",22,null],["S",48,null],["C",68,65,{peralte:5}],["S",22,null],["S",36,{turbo:1}],["S",46,null],["S",60],["S",210,{meta:1}]],y0:17.8,plan:[["salida",0,1],["turbo",1,2],["rapida",3,2],["looping",5,4],["horquilla",9,3],["cresta",12,3],["bol",15,3],["chicane",18,3],["media",21,3],["turbo",24,2],["meta",26,2]],t:24.5},{nombre:"Paso del Trueno",tema:"desierto",semilla:1220,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",110,{dy:5.1}],["S",80,{baches:4,alto:.9}],["S",34,null],["S",76,null],["C",48,-125,{peralte:7}],["S",34,null],["S",36,{turbo:1}],["S",30,null],["R",40,1.1],["G",26,-1.2],["L",110,-5.2],["S",60,null],["S",38,null],["C",68,-60,{peralte:5}],["S",32,null],["S",34,{turbo:1}],["S",20,null],["O",25,-27],["S",108,null],["S",38,null],["C",84,-190,{peralte:32,dy:10}],["S",36,null],["S",60,null],["C",70,120,{peralte:12}],["S",38,null],["S",60],["S",210,{meta:1}]],y0:14.4,plan:[["salida",0,1],["recta",1,2],["cuesta",3,1],["baches",4,2],["horquilla",6,3],["salto",9,6],["media",15,3],["looping",18,4],["bol",22,3],["media",25,3],["meta",28,2]],t:26.19},{nombre:"Faro del Pirata",tema:"costa",semilla:1066,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",46,null],["C",86,-210,{peralte:29,dy:-9}],["S",42,null],["S",34,{turbo:1}],["S",24,null],["O",25,-27],["S",90,null],["C",92,40,{peralte:5}],["C",92,-40,{peralte:9}],["S",30,null],["S",58,null],["C",50,170,{peralte:8}],["S",44,null],["S",36,{turbo:1}],["S",34,null],["R",40,1.3],["G",26,-1.6],["L",110,-4.6],["S",56,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",54,null],["C",70,-120,{peralte:13}],["S",22,null],["S",60],["S",210,{meta:1}]],y0:21.6,plan:[["salida",0,1],["recta",1,2],["bol",3,3],["looping",6,4],["chicane",10,3],["horquilla",13,3],["salto",16,6],["baches",22,2],["media",24,3],["meta",27,2]],t:26.14},{nombre:"Terraza del Eclipse",tema:"noche",semilla:1111,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",34,{turbo:1}],["S",18,null],["O",25,-27],["S",106,null],["S",62,null],["C",50,-130,{peralte:10}],["S",26,null],["S",36,{turbo:1}],["S",32,null],["R",40,1.2],["G",30,-1.2],["L",102,-4.2],["S",58,null],["S",32,null],["C",74,-170,{peralte:37,dy:12}],["S",26,null],["S",140,{dy:7.2}],["S",80,{baches:4,alto:.6}],["S",38,null],["C",100,-50,{peralte:12}],["S",36,null],["S",56,null],["C",80,-130,{peralte:9}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:16.1,plan:[["salida",0,1],["recta",1,2],["looping",3,4],["horquilla",7,3],["salto",10,6],["bol",16,3],["cuesta",19,1],["baches",20,2],["rapida",22,2],["media",24,3],["meta",27,2]],t:25.28},{nombre:"Molino del Rel\xE1mpago",tema:"valle",semilla:1269,layout:[["S",60,{salida:1}],["S",60],["C",64,-40,{peralte:6}],["C",64,80,{peralte:8}],["C",64,-40,{peralte:6}],["S",40,null],["S",48,null],["C",70,-190,{peralte:38,dy:-11}],["S",28,null],["S",66,{dy:4.3}],["S",80,{dy:-4.3}],["S",50,null],["S",60,null],["C",44,-135,{peralte:8}],["S",34,null],["S",60,{baches:3,alto:.9}],["S",26,null],["S",34,{turbo:1}],["S",16,null],["O",28,-27],["S",108,null],["S",78,null],["C",52,160,{peralte:6}],["S",32,null],["S",130,{dy:5.5}],["S",60],["S",210,{meta:1}]],y0:19.9,plan:[["salida",0,1],["turbo",1,1],["eses",2,4],["bol",6,3],["cresta",9,3],["horquilla",12,3],["baches",15,2],["looping",17,4],["horquilla",21,3],["cuesta",24,1],["meta",25,2]],t:29.76},{nombre:"Ca\xF1ada del Coyote",tema:"desierto",semilla:1272,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",28,null],["R",40,1.1],["G",24,-1.5],["L",112,-4.1],["S",56,null],["S",44,null],["C",70,65,{peralte:10}],["S",26,null],["S",80,null],["C",48,145,{peralte:7}],["S",38,null],["C",74,-30,{peralte:6}],["C",74,60,{peralte:8}],["C",74,-30,{peralte:6}],["S",26,null],["S",44,null],["C",74,-100,{peralte:12}],["S",38,null],["S",36,{turbo:1}],["S",38,null],["S",36,null],["C",78,250,{peralte:29,dy:12}],["S",34,null],["C",92,-55,{peralte:7}],["C",92,55,{peralte:7}],["S",28,null],["S",60],["S",210,{meta:1}]],y0:23.3,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["media",9,3],["horquilla",12,3],["eses",15,4],["media",19,3],["turbo",22,2],["bol",24,3],["chicane",27,3],["meta",30,2]],t:27.84},{nombre:"Bah\xEDa del Pulpo",tema:"costa",semilla:1222,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",40,null],["S",74,null],["C",46,-170,{peralte:6}],["S",38,null],["S",34,{turbo:1}],["S",16,null],["O",24,-27],["S",100,null],["C",80,35,{peralte:9}],["C",80,-35,{peralte:6}],["S",22,null],["S",56,{dy:3.4}],["S",70,{dy:-3.4}],["S",32,null],["S",100,{baches:5,alto:.6}],["S",28,null],["S",54,null],["C",72,-120,{peralte:6}],["S",30,null],["C",64,38,{peralte:6}],["C",64,-76,{peralte:8}],["C",64,38,{peralte:6}],["S",26,null],["S",36,{turbo:1}],["S",40,null],["S",40,null],["C",72,250,{peralte:37,dy:-11}],["S",36,null],["S",60],["S",210,{meta:1}]],y0:25.6,plan:[["salida",0,1],["recta",1,1],["turbo",2,2],["horquilla",4,3],["looping",7,4],["chicane",11,3],["cresta",14,3],["baches",17,2],["media",19,3],["eses",22,4],["turbo",26,2],["bol",28,3],["meta",31,2]],t:33.28},{nombre:"Azotea de Ne\xF3n",tema:"noche",semilla:1199,layout:[["S",60,{salida:1}],["S",60],["S",30,null],["C",70,-260,{peralte:37,dy:13}],["S",28,null],["S",46,null],["S",34,{turbo:1}],["S",26,null],["O",24,27],["S",104,null],["C",88,-55,{peralte:6}],["C",88,55,{peralte:5}],["S",28,null],["S",66,null],["C",44,-170,{peralte:5}],["S",28,null],["S",56,null],["C",60,-70,{peralte:14}],["S",30,null],["C",98,60,{peralte:13}],["S",36,null],["S",115,{dy:5.6}],["S",64,null],["C",52,120,{peralte:10}],["S",44,null],["S",60],["S",210,{meta:1}]],y0:16,plan:[["salida",0,1],["turbo",1,1],["bol",2,3],["recta",5,1],["looping",6,4],["chicane",10,3],["horquilla",13,3],["media",16,3],["rapida",19,2],["cuesta",21,1],["horquilla",22,3],["meta",25,2]],t:30.89},{nombre:"Pradera del B\xFAho",tema:"valle",semilla:1061,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",34,null],["R",44,1.7],["G",48,-6.1],["L",130,-5],["S",70,null],["S",76,null],["C",44,-120,{peralte:6}],["S",34,null],["C",66,-32,{peralte:6}],["C",66,64,{peralte:8}],["C",66,-32,{peralte:6}],["S",36,null],["S",80,{baches:4,alto:.8}],["S",38,null],["S",56,null],["C",72,-80,{peralte:9}],["S",38,null],["S",36,{turbo:1}],["S",50,null],["S",38,null],["C",82,260,{peralte:35,dy:11}],["S",32,null],["S",62,{dy:3.3}],["S",76,{dy:-3.3}],["S",34,null],["S",34,null],["C",70,-270,{peralte:38,dy:-12}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:24.3,plan:[["salida",0,1],["turbo",1,1],["gran",2,6],["horquilla",8,3],["eses",11,4],["baches",15,2],["media",17,3],["turbo",20,2],["bol",22,3],["cresta",25,3],["bol",28,3],["meta",31,2]],t:33.06}];var Lw=[10,6,4,3,2,1];function Tf(n,{mapas:t=3,gasolina:e=120,modo:i="azar"}={}){return{v:1,mapas:t,gasolina:e,modo:i,n:0,jug:n.map((s,r)=>({nombre:s,num:r+1,puntos:0,victorias:0,oro:0,suma:0})),m:null}}function If(n){n.n++;let t=n.jug.map((e,i)=>i);return n.n>1&&t.sort((e,i)=>n.jug[e].puntos-n.jug[i].puntos||n.jug[e].victorias-n.jug[i].victorias||e-i),n.m={orden:t,cur:-1,lider:-1,listo:!1,j:n.jug.map(()=>({fuel:n.gasolina,best:null,cp:null,vueltas:0,salidas:0,salto:0}))},n.m}var Sg=(n,t,e)=>n.j[t].fuel>0&&(e||t!==n.lider);function Vo(n){let t=n.m,e=t.orden,i=e.length,s=i===1,r=t.cur<0?-1:e.indexOf(t.cur),a=-1;for(let o=1;o<=i&&a<0;o++){let l=e[(r+o+i)%i];Sg(t,l,s)&&!t.j[l].salidas&&(a=l)}for(let o=1;o<=i&&a<0;o++){let l=e[(r+o+i)%i];Sg(t,l,s)&&(a=l)}return a<0?t.listo=!0:t.cur=a,a}var Eg=n=>{n.m.j[n.m.cur].salidas++};function Bg(n,t,e){let i=n.m,s=i.cur,r=i.j[s],a=i.lider,o=a>=0?i.j[a].best:null,l=r.best;r.vueltas++;let c=l==null||t<l;c&&(r.best=t,r.cp=e);let u=o==null||t<o;return u&&(i.lider=s),{t,antes:l,mejora:c,lider:u,eraLider:a===s,ref:o,dif:o==null?null:Math.round((t-o)*100)/100,puesto:Nw(n,s)}}function Tg(n){n.m.j[n.m.cur].fuel=0}var Qo=n=>n.jug.map((t,e)=>e).sort((t,e)=>(n.m.j[t].best??1e9)-(n.m.j[e].best??1e9)||(t===n.m.lider?-1:e===n.m.lider?1:0)||t-e),Nw=(n,t)=>Qo(n).indexOf(t)+1;function Ig(n,t=0){if(n.m.cerrado)return Qo(n);n.m.cerrado=!0;let e=Qo(n);return e.forEach((i,s)=>{let r=n.jug[i],a=n.m.j[i].best;r.ult=0,a!=null&&(r.ult=Lw[s]??1,r.puntos+=r.ult,r.suma+=a,s===0&&r.victorias++,t&&a<=t&&r.oro++)}),e}var Rg=n=>n.jug.map((t,e)=>e).sort((t,e)=>n.jug[e].puntos-n.jug[t].puntos||n.jug[e].victorias-n.jug[t].victorias||n.jug[e].oro-n.jug[t].oro||n.jug[t].suma-n.jug[e].suma||t-e),Jo=n=>n.n<n.mapas;var Zs={desierto:{nombre:"Desierto",sol:[-.5,.58,.52],luz:[2.05,1.62,1.14],alto:[.27,.38,.62],bajo:[.42,.24,.14],cenit:[.018,.1,.46],medio:[.075,.31,.86],horiz:[.7,.72,.72],halo:[1,.72,.4],nubes:[.5,[1.05,1.02,.98],[.52,.56,.72]],monteC:[.6,.34,.26],monte:.12,niebla:[.74,.66,.6],nieblaSol:[1.1,.82,.54],nieblaK:5e-4,expo:.92,suelo:[12608826,14256722,9388584],borde:["#d8232a","#f6f3ee"],chapa:["#e9e4da","#c3142b","#20304f"],neon:[1689855,10116351,16738842,16761370],arco:16756768,asfalto:"#706a66",polvo:[.86,.6,.42],amplitud:7},valle:{nombre:"Valle",sol:[.56,.55,.42],luz:[1.95,1.68,1.22],alto:[.25,.38,.58],bajo:[.2,.25,.12],cenit:[.022,.13,.48],medio:[.11,.38,.88],horiz:[.66,.78,.88],halo:[1,.84,.56],nubes:[.56,[1.05,1.04,1.02],[.55,.61,.74]],monteC:[.24,.38,.42],monte:.17,niebla:[.6,.74,.86],nieblaSol:[1,.9,.72],nieblaK:5e-4,expo:.92,suelo:[6262580,8826179,7035450],borde:["#f5a21a","#f7f5ee"],chapa:["#eef0ea","#1f7a3d","#24302a"],neon:[9240378,3137728,16765466,16742954],arco:9240378,asfalto:"#66686c",polvo:[.62,.56,.42],amplitud:15},costa:{nombre:"Costa",sol:[.35,.68,-.48],luz:[2.05,1.8,1.38],alto:[.3,.45,.68],bajo:[.42,.39,.3],cenit:[.014,.15,.55],medio:[.075,.42,.94],horiz:[.62,.86,.98],halo:[1,.9,.66],nubes:[.44,[1.08,1.07,1.05],[.6,.7,.84]],monteC:[.36,.54,.66],monte:.055,niebla:[.6,.82,.95],nieblaSol:[1.05,1,.84],nieblaK:42e-5,expo:.92,suelo:[15785134,14861450,6199880],borde:["#ff5a3c","#fffaf0"],chapa:["#f7f7f2","#0f8fb8","#ff7a4a"],neon:[2156287,3832831,16736168,16762938],arco:16736168,asfalto:"#6e7076",polvo:[.95,.86,.68],amplitud:8,agua:-3.4},noche:{nombre:"Noche",sol:[-.42,.52,-.6],luz:[.52,.68,1.2],alto:[.18,.22,.46],bajo:[.12,.09,.17],cenit:[.004,.006,.03],medio:[.018,.022,.085],horiz:[.16,.085,.2],halo:[.42,.52,.85],nubes:[.34,[.1,.11,.2],[.03,.034,.075]],monteC:[.05,.035,.085],monte:.06,estrellas:1,niebla:[.105,.062,.145],nieblaSol:[.17,.16,.3],nieblaK:8e-4,expo:1.3,suelo:[2898476,3819062,2763830],borde:["#ff2d78","#e8ecff"],chapa:["#c9d0e8","#4a1f8a","#141a34"],neon:[1630463,4877311,16723354,11820287],arco:1630463,asfalto:"#565a68",polvo:[.4,.4,.52],amplitud:3,faros:1}};var Ur=(n,t,e)=>n+(t-n)*e,Rf=(n,t=0,e=1)=>n<t?t:n>e?e:n,In=(n,t,e)=>(e=Rf((e-n)/(t-n)),e*e*(3-2*e)),Xu=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Pw=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return Ur(Ur(Xu(e,i),Xu(e+1,i),a),Ur(Xu(e,i+1),Xu(e+1,i+1),a),o)},Wo=(n,t,e=4)=>{let i=0,s=.5;for(let r=0;r<e;r++)i+=s*Pw(n,t),n=n*2.03+17,t=t*2.03+9,s*=.5;return i},Lg={},qu=(n,t)=>Lg[n]||=t(),Uw=()=>ai(512,512,(n,t,e)=>{let i=11,s=()=>(i=i*16807%2147483647)/2147483647;n.fillStyle="#c4c4c4",n.fillRect(0,0,t,e);for(let o=0;o<420;o++){let l=s()*t,c=s()*e,u=8+s()*46,d=s()<.5?"rgba(60,60,60,.16)":"rgba(255,255,255,.18)";for(let h of[-t,0,t])for(let p of[-e,0,e]){if(l+h<-u||l+h>t+u||c+p<-u||c+p>e+u)continue;let g=n.createRadialGradient(l+h,c+p,0,l+h,c+p,u);g.addColorStop(0,d),g.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=g,n.fillRect(l+h-u,c+p-u,2*u,2*u)}}let r=n.getImageData(0,0,t,e),a=r.data;for(let o=0;o<a.length;o+=4){let l=(s()-.5)*46+(s()<.02?-50:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}n.putImageData(r,0,0)},{srgb:!1});function Ng(n,t,e,i){let{pts:s,N:r}=n,a=i%997*.37,o=i%787*.53,l=1e9,c=-1e9,u=1e9,d=-1e9;for(let G of s)l=Math.min(l,G.p[0]),c=Math.max(c,G.p[0]),u=Math.min(u,G.p[2]),d=Math.max(d,G.p[2]);let h=(l+c)/2,p=(u+d)/2,g=(c-l)/2+150,x=(d-u)/2+150,m=150,f=2300,y=(G,V)=>{let Y=Math.abs(G);return Math.sign(G)*(Y<.72?Y/.72*V:V+(f-V)*Math.pow((Y-.72)/.28,2.1))},S=(G,V)=>{let Y=t.amplitud,at=Wo(G*.0075+a,V*.0075+o),Z=Wo(G*.0021+o,V*.0021+a,3),rt=Math.hypot((G-h)/g,(V-p)/x),bt=In(1.05,3.2,rt);if(e==="costa"){let st=Z*2.2-.62-.22*rt*rt;return Ur(-9,5+Y*at,In(-.1,.42,st))-bt*6}return e==="valle"?-5+Y*(at*1.5-.3)+bt*120*Math.pow(Z+.12,1.6)*1.5:e==="noche"?-5+Y*at*.5+bt*70*Math.pow(Z+.12,1.6)*1.5:-5+Y*(at-.2)+bt*40*In(.45,.8,Z)+12*In(.6,.72,Z)*(1-bt)},M=[];for(let G=0;G<r;G+=4){let V=s[G];(!V.loop||V.roll||V.up[1]>.4&&V.p[1]<n.y0+60)&&M.push(V.p[0],V.p[2],V.p[1]-2.4-Math.abs(V.r[1])*11-(V.gap||V.malla?3.5:0))}let _=(G,V)=>{let Y=1e9,at=1e9;for(let Z=0;Z<M.length;Z+=3){let rt=M[Z]-G,bt=M[Z+1]-V,st=rt*rt+bt*bt;if(st>9e4)continue;let It=Math.sqrt(st),qt=M[Z+2]+Math.max(0,It-19)*.55;qt<Y&&(Y=qt),It<at&&(at=It)}return[Y,at]},v=new Float32Array((m+1)*(m+1)),A=new Float32Array(v.length),b=new Float32Array(m+1),D=new Float32Array(m+1);for(let G=0;G<=m;G++)b[G]=h+y(G/m*2-1,g),D[G]=p+y(G/m*2-1,x);for(let G=0;G<=m;G++)for(let V=0;V<=m;V++){let Y=G*(m+1)+V,at=b[V],Z=D[G],rt=S(at,Z),[bt,st]=_(at,Z);if(st<300){let It=e==="costa"&&rt<-3||e==="noche"?0:10*In(70,14,st);rt=Math.min(bt,rt+It)}v[Y]=rt,A[Y]=st}let B=(G,V)=>{let Y=0,at=m;for(;at-Y>1;){let Z=Y+at>>1;G[Z]>V?at=Z:Y=Z}return Y},F=G=>(V,Y)=>{let at=B(b,V),Z=B(D,Y),rt=Rf((V-b[at])/(b[at+1]-b[at])),bt=Rf((Y-D[Z])/(D[Z+1]-D[Z])),st=Z*(m+1)+at;return Ur(Ur(G[st],G[st+1],rt),Ur(G[st+m+1],G[st+m+2],rt),bt)},I=F(v),E=F(A),L=new ye,R=new Float32Array(v.length*3),O=new Float32Array(v.length*3),U=t.suelo.map(G=>new Bt(G)),H=new Bt,N=new Bt,K=new Bt(4160056),tt=[];for(let G=0;G<=m;G++)for(let V=0;V<=m;V++){let Y=G*(m+1)+V;R.set([b[V],v[Y],D[G]],Y*3)}for(let G=0;G<m;G++)for(let V=0;V<m;V++){let Y=G*(m+1)+V;(V+G)%2?tt.push(Y,Y+m+1,Y+1,Y+1,Y+m+1,Y+m+2):tt.push(Y,Y+m+1,Y+m+2,Y,Y+m+2,Y+1)}L.setAttribute("position",new de(R,3)),L.setIndex(new de(new Uint32Array(tt),1)),L.computeVertexNormals();let ot=L.attributes.normal;for(let G=0;G<v.length;G++){let V=R[G*3],Y=R[G*3+1],at=R[G*3+2],Z=Wo(V*.02+5,at*.02+3,3),rt=1-ot.getY(G);H.copy(U[0]).lerp(U[1],In(.35,.62,Z)),e==="costa"?(H.lerp(N.copy(U[2]).lerp(K,In(.42,.66,Wo(V*.011+40,at*.011,3))),In(1.2,4.5,Y)*In(.25,.5,Z+.15)),Y<-2.2&&H.lerp(new Bt(8370600),In(-2.2,-7,Y))):H.lerp(U[2],e==="valle"?In(.16,.36,rt):In(.1,.34,rt)),e==="valle"&&(H.lerp(new Bt(3959349),In(.5,.7,Wo(V*.006+9,at*.006,3))*.7),Y>60&&H.lerp(new Bt(9080716),In(60,110,Y)));let bt=In(34,12,A[G]);e!=="costa"&&H.lerp(new Bt(e==="desierto"?11561540:e==="valle"?10127970:3816776),bt*.45),O.set([H.r,H.g,H.b],G*3)}L.setAttribute("color",new de(O,3)),L.setAttribute("uv",new de(new Float32Array(v.length*2),2));let Et=new re(L,je({col:!0,map:qu("suelo",Uw),mapaMundo:1/26,pinta:"b.rgb*=.55+.62*texture2D(uMap,vW.xz*.0061+.37).g;b.rgb*=1.34;"}));return Et.frustumCulled=!1,Et.castShadow=!0,Et.renderOrder=5,{malla:Et,alto:I,lejos:E,cx:h,cz:p,rx:g,rz:x}}var Ua=(n,t,e)=>Math.sin(n*2.1+e*1.3)*.5+Math.sin(e*3.7-t*2.2)*.3+Math.sin(n*5.3+t*4.1)*.2;function Dg(n,t){let e=new yi(t?.86:.7,1,1,30,11),i=[9057568,12145197,13988671,10240295,15112796,12738618].map(a=>new Bt(a)),s=e.attributes.position,r=new Float32Array(s.count*3);for(let a=0;a<s.count;a++){let o=s.getX(a),l=s.getY(a),c=s.getZ(a),u=Math.atan2(c,o),d=l+.5,h=Math.hypot(o,c),p=1+.17*Ua(Math.cos(u)*2+n,d*1.2,Math.sin(u)*2)+.06*Ua(Math.cos(u)*8,d*6+n,Math.sin(u)*8)+(.055*(Math.floor(d*5+.3)%2)-.02)+.24*Math.pow(1-d,4);h>.01&&(o*=p,c*=p),s.setXYZ(a,o,d+(h<.5?.02:0)+.02*Ua(o*3,n,c*3),c);let g=i[Math.floor((d*8+n*3+.35*Ua(u,d*3,n))%6+6)%6];r.set([g.r,g.g,g.b],a*3)}return e.setAttribute("color",new de(r,3)),e.computeVertexNormals(),e}function Ow(n){let t=new yi(.03,1,1,22,9),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getZ(i),a=e.getY(i)+.5,o=Math.atan2(r,s),l=1+.34*Ua(Math.cos(o)*2+n,a*1.5,Math.sin(o)*2)*(1-a*.6);e.setXYZ(i,s*l,a+.05*Ua(s*4,n,r*4)*(1-a),r*l)}return t.computeVertexNormals(),t}function Fg(n,t,e,i,s){let r=new ln,{alto:a,lejos:o,cx:l,cz:c,rx:u,rz:d}=s,h=(i*7919+131)%2147483647||7,p=()=>(h=h*16807%2147483647)/2147483647,g=(S,M)=>S+p()*(M-S),x=(S,M,_={})=>{let v=[];for(let A=0;A<S*14&&v.length<S;A++){let b=_.lejos||1,D=l+(p()*2-1)*u*b,B=c+(p()*2-1)*d*b,F=o(D,B);if(F<M||_.max&&F>_.max)continue;let I=a(D,B);_.min!==void 0&&I<_.min||_.tope!==void 0&&I>_.tope||_.si&&!_.si(D,B)||v.push([D,I,B,F])}return v},m=(S,M,_,v=!0)=>{let A=qs(S,M,_,!1);A.castShadow=v,A.renderOrder=1,r.add(A)},f=()=>new Bt(1,1,1).multiplyScalar(g(.74,1.14)),y=()=>je({col:!0,plano:!0});if(e==="desierto"){let S=y(),M=[0,1,2,3,4].map(A=>qu("mesa"+A,()=>Dg(A*1.7+.4,A>2))),_=[[],[],[],[],[]],v=[];for(let[A,b,D,B]of x(60,34,{lejos:1.25})){let F=Math.min(g(13,46),(B-17)/1.35),I=g(18,70)*(.6+F/60);F<9||v.some(E=>Math.hypot(E[0]-A,E[1]-D)<E[2]+F*.7)||(v.push([A,D,F]),_[Math.floor(p()*5)].push({m:Ce(A,b-3,D,0,p()*6.28,0,F,I,F),c:f()}))}for(let A=0;A<40;A++){let b=A/40*6.283+p()*.1,D=g(780,1700),B=l+Math.cos(b)*(D+u*.4),F=c+Math.sin(b)*(D+d*.4),I=g(70,210);_[A%5].push({m:Ce(B,a(B,F)-6,F,0,p()*6.28,0,I,g(90,240),I),c:f()})}M.forEach((A,b)=>m(A,S,_[b]))}else if(e==="costa"){let S=new re(new Bn(5200,5200).rotateX(-Math.PI/2),je({agua:!0,color:1019816,brillo:[220,2.4,.95],transparente:!1,pinta:"float ho=clamp(length(vW.xz-cameraPosition.xz)*.0012,0.,1.);b.rgb=mix(vec3(.05,.52,.54),vec3(.01,.17,.34),ho);"}));S.position.set(l,t.agua,c),S.frustumCulled=!1,S.renderOrder=6,r.add(S);let M=[];for(let _=0;_<16;_++){let v=p()*6.283,A=g(900,1900);M.push({m:Ce(l+Math.cos(v)*A,t.agua-4,c+Math.sin(v)*A,0,p()*6,0,g(60,190),g(26,90),g(60,150)),c:f()})}m(qu("isla",()=>wf(Dg(2.2,!1),(_,v)=>v<.12?15325614:v<.5?6265424:4161349)),y(),M,!1)}else{let S=e==="noche",M=[];for(let _=0;_<46;_++){let v=_/46*6.283+p()*.12,A=g(900,1900),b=l+Math.cos(v)*(A+u*.4),D=c+Math.sin(v)*(A+d*.4),B=g(130,330);M.push({m:Ce(b,a(b,D)-12,D,0,p()*6.28,0,B,g(110,330),B),c:f()})}m(qu("monte"+e,()=>wf(Ow(3.1),(_,v)=>S?v>.72?9278392:v>.4?4869740:3225674:v>.74?15922680:v>.42?8226692:5209922)),y(),M,!1)}return{grupo:r,suelta(){r.traverse(S=>{S.isMesh&&(Object.values(Lg).includes(S.geometry)||S.geometry.dispose(),S.material.dispose(),S.dispose?.())})}}}var Yu=k,Hw="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",ju=(n,t,e={})=>new xe({vertexShader:Hw,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...e}),Ko=[{dpr:1,ms:0,som:2048,brillo:0,taps:0,af:2},{dpr:1.25,ms:2,som:2048,brillo:1,taps:4,af:4},{dpr:1.5,ms:4,som:4096,brillo:1,taps:6,af:6},{dpr:2,ms:4,som:4096,brillo:1,taps:10,af:16}],Zu=class{constructor(t,e){let i=this.r=new Eu({canvas:t,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});this.gl=i.getContext(),i.toneMapping=si,i.shadowMap.enabled=!0,i.shadowMap.type=Cr,i.info.autoReset=!1,i.sortObjects=!0,this.es=new ii,this.es.matrixWorldAutoUpdate=!0,this.sol=new xo(16777215,3),this.sol.castShadow=!0,this.sol.shadow.autoUpdate=!1,this.es.add(this.sol,this.sol.target),this.cielo=new Hu(i,768),this.es.add(this.cielo.malla),this.somCoche=new zu(i,e),this.fmt=this.formato(),this.q=new ii;let s=new ye;s.setAttribute("position",new ke([-1,-1,0,3,-1,0,-1,3,0],3)),this.tri=new re(s),this.tri.frustumCulled=!1,this.q.add(this.tri),this.qc=new hs,this.escala=1,this.nivel=-1,this.w=this.h=1,this.bl=[];let r=()=>({value:null}),a=()=>({value:new Xt});this.mPre=ju(`uniform sampler2D t;uniform vec2 px,k;varying vec2 v;vec3 s(vec2 o){return min(texture2D(t,min(v*k+o*px,k-px)).rgb,vec3(24.));}
      void main(){vec3 a=s(vec2(-1.,-1.)),b=s(vec2(1.,-1.)),c=s(vec2(-1.,1.)),d=s(vec2(1.,1.));vec4 w=1./(1.+vec4(max(a.r,max(a.g,a.b)),max(b.r,max(b.g,b.b)),max(c.r,max(c.g,c.b)),max(d.r,max(d.g,d.b))));vec3 e=(a*w.x+b*w.y+c*w.z+d*w.w)/(w.x+w.y+w.z+w.w);float m=max(e.r,max(e.g,e.b)),sa=1.-min(e.r,min(e.g,e.b))/max(m,.001);gl_FragColor=vec4(e*smoothstep(.95,2.1,m)*mix(.16,1.,smoothstep(.12,.6,sa))+e*smoothstep(5.,9.,m)*.6,1.);}`,{t:r(),px:a(),k:a()}),this.mBaja=ju("uniform sampler2D t;uniform vec2 px;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c*.125,1.);}",{t:r(),px:a()}),this.mSube=ju("uniform sampler2D t;uniform vec2 px;uniform float f;varying vec2 v;void main(){vec3 c=texture2D(t,v+vec2(-px.x*2.,0.)).rgb+texture2D(t,v+vec2(px.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,px.y*2.)).rgb+texture2D(t,v-vec2(0.,px.y*2.)).rgb+(texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb)*2.;gl_FragColor=vec4(c*.08333*f,1.);}",{t:r(),px:a(),f:{value:1}},{blending:kn,transparent:!0}),this.fin={t:r(),b:r(),px:a(),k:a(),ct:{value:new Xt(.5,.47)},vel:{value:0},turbo:{value:0},tm:{value:0},expo:{value:1},brillo:{value:.55},nit:{value:0},asp:{value:1},velo:{value:0},golpe:{value:0}},this.mFins=Ko.map(o=>ju(`uniform sampler2D t,b;uniform vec2 px,k,ct;uniform float vel,turbo,tm,expo,brillo,nit,asp,velo,golpe;varying vec2 v;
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
      c=mix(c,vec3(1.),golpe);c*=1.-velo;gl_FragColor=vec4(c+(ru-.5)/255.,1.);}`,this.fin,{defines:{TAPS:o.taps,...o.brillo?{BRILLO:1}:{}}})),this.reloj=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.pend=[],this.gpu=0}formato(){let t=this.r,e=this.gl;for(let i of[{format:bo,type:yo},{format:Vn,type:Tn}])try{for(;e.getError(););let s=new Ye(8,8,{...i,samples:4,depthBuffer:!0});t.setRenderTarget(s);let r=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&!e.getError();if(t.setRenderTarget(null),s.dispose(),r)return i}catch{t.setRenderTarget(null)}return{}}calidad(t,e){if(t!==this.nivel){this.nivel=t;let i=Ko[t];Ht.uTaps.value=t>1?1:0,bg(i.af,this.r),this.mFin=this.mFins[t],this.tam()}e||this.alDia()}alDia(){let t=Ko[this.nivel],e=this.sol.shadow;e.mapSize.x!==t.som&&(e.mapSize.set(t.som,t.som),e.map?.dispose(),e.map=null,this.sombra())}tam(){let t=innerWidth,e=innerHeight,i=Ko[Math.max(0,this.nivel)],s=Math.min(devicePixelRatio||1,i.dpr);s=Math.min(s,Math.sqrt([16e5,24e5,38e5,84e5][Math.max(0,this.nivel)]/(t*e)));let r=Math.max(2,Math.round(t*s)),a=Math.max(2,Math.round(e*s));this.r.setPixelRatio(1),this.r.setSize(r,a,!1);let o=this.r.domElement.style;o.width=t+"px",o.height=e+"px",this.w=r,this.h=a,this.rt?.dispose();for(let c of this.bl)c.dispose();let l={...this.fmt,minFilter:Qe,magFilter:Qe,generateMipmaps:!1};if(this.rt=new Ye(r,a,{...l,samples:i.ms,depthBuffer:!0,stencilBuffer:!1}),this.bl=[],i.brillo)for(let c=0,u=r>>2,d=a>>2;c<5&&u>4&&d>4;c++,u>>=1,d>>=1)this.bl.push(new Ye(u,d,{...l,depthBuffer:!1}));this.aspecto=t/e}async pon(t,e,i=1,s){let r=Zs[e],a=this.turno=(this.turno||0)+1,o=async()=>(await s?.(),this.turno===a),l=Ng(t,r,e,i);if(!await o())return l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let c=Cg(t,r,l.alto);if(!await o())return c.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let u=Fg(t,r,e,i,l);if(!await o())return c.suelta(),u.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;this.quita(),this.mapa={tr:t,T:r,tema:e,terr:l,pista:c,deco:u},this.es.add(c.grupo,u.grupo,l.malla);for(let d of[c.grupo,u.grupo])d.traverse(h=>{h.matrixAutoUpdate=!1});if(l.malla.matrixAutoUpdate=!1,this.tema!==e){this.tema=e;let d=(h,p)=>h.value.setRGB(...p);Ht.uSol.value.set(...r.sol).normalize(),d(Ht.uLuz,r.luz),d(Ht.uAlto,r.alto),d(Ht.uBajo,r.bajo),d(Ht.uNiebla,r.niebla),d(Ht.uNieblaSol,r.nieblaSol),d(Ht.uCenit,r.cenit),d(Ht.uHoriz,r.horiz),Ht.uNieblaK.value=r.nieblaK,this.fin.expo.value=r.expo,Ht.uFaro.value=r.faros?3.2:0,this.cielo.pon(r),Ht.uCieloK.value=r.faros?1.8:1,Ht.uPiso.value.set(r.asfalto).multiplyScalar(r.faros?.55:1.35)}return this.encaja(t),this.sombra(),!0}quita(){let t=this.mapa;t&&(this.es.remove(t.pista.grupo,t.deco.grupo,t.terr.malla),t.pista.suelta(),t.deco.suelta(),t.terr.malla.geometry.dispose(),t.terr.malla.material.dispose(),this.mapa=null)}encaja(t){let e=Ht.uSol.value,i=new Yu().crossVectors(new Yu(0,1,0),e).normalize(),s=new Yu().crossVectors(e,i),r=[1e9,-1e9,1e9,-1e9,1e9,-1e9],a=new Yu;for(let h=0;h<t.N;h+=6)a.set(...t.pts[h].p),[a.dot(i),a.dot(s),a.dot(e)].forEach((p,g)=>{r[g*2]=Math.min(r[g*2],p),r[g*2+1]=Math.max(r[g*2+1],p)});let o=34,l=i.clone().multiplyScalar((r[0]+r[1])/2).addScaledVector(s,(r[2]+r[3])/2).addScaledVector(e,r[5]),c=this.sol.shadow.camera,u=(r[1]-r[0])/2+o,d=(r[3]-r[2])/2+o;c.left=-u,c.right=u,c.top=d,c.bottom=-d,c.near=1,c.far=260+r[5]-r[4]+160,this.sol.position.copy(l).addScaledVector(e,260),this.sol.target.position.copy(l),c.updateProjectionMatrix(),this.sol.updateMatrixWorld(),this.sol.target.updateMatrixWorld()}sombra(){this.pideSombra=1}pintaSombra(t){if(this.pideSombra=0,!this.mapa)return;let e=this.r,i=Ht.uSombraK.value,s=Ht.uObra.value,r=[];Ht.uSombraK.value=0,Ht.uObra.value=1e9,this.sol.shadow.needsUpdate=!0,e.shadowMap.needsUpdate=!0,this.es.traverse(l=>{l.visible||(r.push(l),l.visible=!0)});let a=this.rt;if(a.viewport.set(0,0,4,4),a.scissor.set(0,0,4,4),a.scissorTest=!0,e.setRenderTarget(a),e.render(this.es,t),!this.probados){this.probados=1;for(let l of this.mFins)this.pasa(l,null)}e.setRenderTarget(null);for(let l of r)l.visible=!1;let o=this.sol.shadow;Ht.uSombra.value=o.map.depthTexture,Ht.uMSombra.value=o.matrix,Ht.uTexel.value=1/o.mapSize.x,Ht.uSombraK.value=i,Ht.uObra.value=s}async calienta(t){let e=this.r;try{e.setRenderTarget(this.rt);let i=e.compileAsync(this.es,t);e.setRenderTarget(null),await Promise.race([i,new Promise(s=>setTimeout(s,3e3))])}catch{e.setRenderTarget(null)}}pasa(t,e){let i=this.r;this.tri.material=t,i.setRenderTarget(e),i.render(this.q,this.qc)}dibuja(t,e){let i=this.r,s=this.gl,r=Ko[this.nivel];i.info.reset(),this.pideSombra&&!e.escena&&this.pintaSombra(t),Ht.uT.value=e.t%1e3;let a=null;this.reloj&&!this.mide&&(this.recoge(),this.pend.length<4&&(a=s.createQuery(),s.beginQuery(this.reloj.TIME_ELAPSED_EXT,a))),e.coche&&this.somCoche.pinta(e.coche.position,e.coche.quaternion);let o=Math.max(2,Math.round(this.w*this.escala)),l=Math.max(2,Math.round(this.h*this.escala)),c=this.rt;c.viewport.set(0,0,o,l),c.scissor.set(0,0,o,l),c.scissorTest=!0,i.setRenderTarget(c),i.render(e.escena||this.es,t);let u=this.fin,d=this.bl;if(u.k.value.set(o/this.w,l/this.h),u.px.value.set(1/this.w,1/this.h),d.length){let h=this.mPre.uniforms;h.t.value=c.texture,h.k.value.copy(u.k.value),h.px.value.copy(u.px.value),this.pasa(this.mPre,d[0]);let p=this.mBaja.uniforms,g=this.mSube.uniforms;for(let x=1;x<d.length;x++)p.t.value=d[x-1].texture,p.px.value.set(.5/d[x].width,.5/d[x].height),this.pasa(this.mBaja,d[x]);i.autoClear=!1;for(let x=d.length-1;x>0;x--)g.t.value=d[x].texture,g.px.value.set(.5/d[x].width,.5/d[x].height),g.f.value=.85,this.pasa(this.mSube,d[x-1]);i.autoClear=!0,u.b.value=d[0].texture}u.t.value=c.texture,u.vel.value=e.vel||0,u.turbo.value=e.turbo||0,u.velo.value=e.velo||0,u.expo.value=e.escena?1.15:this.mapa?.T.expo??1,u.golpe.value=e.golpe||0,u.tm.value=e.t%100,u.asp.value=Math.min(1.8,this.aspecto),u.nit.value=this.escala<.97?.16:.09,this.pasa(this.mFin,null),a&&(s.endQuery(this.reloj.TIME_ELAPSED_EXT),this.pend.push(a))}recoge(){let t=this.gl;for(;this.pend.length;){let e=this.pend[0];if(!t.getQueryParameter(e,t.QUERY_RESULT_AVAILABLE))break;if(!t.getParameter(this.reloj.GPU_DISJOINT_EXT)){let i=t.getQueryParameter(e,t.QUERY_RESULT)/1e6;i>0&&i<400&&(this.gpu=this.gpu?this.gpu+(Math.min(i,this.gpu*1.6+1.5)-this.gpu)*.15:Math.min(i,30))}t.deleteQuery(e),this.pend.shift()}}};var ji=()=>new k,Df=(n,t,e)=>n<t?t:n>e?e:n,$u=(n,t,e)=>n+(t-n)*e,Jn=(n,t)=>1-Math.exp(-n*t),oi=ji(),Wn=ji(),li=ji(),Oe=ji(),th=ji(),Mn=ji(),$s=ji(),Lf=ji(),zw=Sa(),Pg=Sa(),Ug=[0,0,0],eh=class{constructor(){this.c=new dn(62,1,.4,5200),this.d=new k(0,0,1),this.u=new k(0,1,0),this.p=ji(),this.m=ji(),this.dist=6.3,this.lat=0,this.modo=0,this.fov=0,this.snap=!0,this.sac=0,this.t=0,this.ac=0,this.v0=0}aspecto(t){this.c.aspect=t,this.c.updateProjectionMatrix()}sacude(t){this.sac=Math.max(this.sac,t)}abre(t,e){let i=this.c;this.snap||!e?this.fov=t:this.fov+=(t-this.fov)*Jn(e,5),Math.abs(i.fov-this.fov)>.02&&(i.fov=this.fov,i.updateProjectionMatrix())}lado(t){let e=this.c,i=innerWidth,s=innerHeight,r=e.aspect<1;t?e.setViewOffset(i,s,r?0:-i*.2*t,r?s*.2*t:0,i,s):e.view?.enabled&&e.clearViewOffset()}carrera(t,e,i,s,r,a){let o=this.c,l=o.aspect<1,c=s.q2,u=Math.min(1,s.vel/91),d=s.air?1:0;this.t+=t,$s.set(c.n[0],c.n[1],c.n[2]),t>0&&(this.ac+=((s.vel-this.v0)/t-this.ac)*Jn(t,8),this.v0=s.vel),oi.set(0,0,1).applyQuaternion(i),Wn.set(0,1,0).applyQuaternion(i),this.sac=Math.max(0,this.sac-t*2.6);let h=this.sac*this.sac*.22+u*u*.005+a*.016;if(this.modo===1){o.position.copy(e).addScaledVector(Wn,.52).addScaledVector(oi,.62),o.up.copy(Wn),Mn.copy(o.position).addScaledVector(oi,10).addScaledVector(Wn,-.35),o.position.addScaledVector(Wn,Math.sin(this.t*83)*h*.35),o.lookAt(Mn),this.abre((l?84:68)+13*Math.pow(u,1.6)+a*6,t),this.snap=!1,this.d.copy(oi),this.u.copy(Wn);return}d?(Wn.multiplyScalar(.45),Wn.y+=.55,Wn.normalize()):Wn.copy($s);let p=s.vel<6?0:d?.85:.78*s.dr;p&&(Lf.set(s.v[0],s.v[1],s.v[2]).normalize(),Lf.dot(oi)>.2&&oi.lerp(Lf,p).normalize()),li.crossVectors(oi,Wn).normalize(),this.snap?(this.d.copy(oi),this.u.copy(Wn),this.dist=6.3,this.lat=this.ac=0,this.v0=s.vel):(this.d.lerp(oi,Jn(t,c.loop?16:$u(9,13,u))).normalize(),this.u.lerp(Wn,Jn(t,d?2.2:c.loop?14:7)).normalize()),this.dist+=((l?9.6:6.1)+Df(this.ac*.022,-.55,.8)+a*.9-this.dist)*Jn(t,4),th.copy(e),d||th.addScaledVector($s,-(s.h-.46)*.8),this.lat+=((d?0:Df(s.giro*s.vel*4e-4,-.025,.025))-this.lat)*Jn(t,4),Oe.copy(th).addScaledVector(this.d,-this.dist).addScaledVector(this.u,l?3.3:2),Oe.toArray(Ug);let g=Lr(r,Ug,s.i,zw);if(!g.gap&&Math.abs(g.d)<15&&g.h>-6){g.h<1&&(Oe.x+=g.up[0]*(1-g.h),Oe.y+=g.up[1]*(1-g.h),Oe.z+=g.up[2]*(1-g.h));let x=Math.abs(g.d)-(10.5-.5);if(x>0&&g.h<4&&!d){let m=-x*Math.sign(g.d);Oe.x+=g.r[0]*m,Oe.y+=g.r[1]*m,Oe.z+=g.r[2]*m}}Oe.addScaledVector(li,Math.sin(this.t*71)*h).addScaledVector(this.u,Math.sin(this.t*83+1)*h),o.position.copy(Oe),o.up.copy(this.u).addScaledVector(li,this.lat),o.lookAt(Mn.copy(th).addScaledVector(this.d,7).addScaledVector(this.u,l?.9:.8)),this.abre((l?70:54)+15*Math.pow(u,1.6)+a*7,t),this.snap=!1}escaparate(t,e,i,s,r){let a=this.c,o=a.aspect<1,l=r*.32+2.4,c=o?9.5:6.4,u=s.q2.n;$s.set(u[0],u[1],u[2]),oi.set(0,0,1).applyQuaternion(i),li.crossVectors(oi,$s),a.position.copy(e).addScaledVector(li,Math.sin(l)*c).addScaledVector(oi,Math.cos(l)*c).addScaledVector($s,1.15+.5*Math.sin(r*.21)),a.up.copy($s),a.lookAt(Mn.copy(e).addScaledVector($s,.1)),this.snap=!0,this.abre(o?52:40,0),this.snap=!0}dron(t,e,i,s,{alto:r=30,atras:a=62,lado:o=26,mira:l=26,fov:c=58}={}){let u=_i(e,Math.max(0,i-a),Pg),d=Math.sin(s*.35)*o;Oe.set(u.p[0]+u.r[0]*d,Math.max(u.p[1],6)+r,u.p[2]+u.r[2]*d);let h=_i(e,Math.min(e.length-1,i+l),Pg);Mn.set(h.p[0],Math.min(h.p[1],40)*.8+4,h.p[2]),this.snap?(this.p.copy(Oe),this.m.copy(Mn)):(this.p.lerp(Oe,Jn(t,2.1)),this.m.lerp(Mn,Jn(t,3))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?c+22:c,t),this.snap=!1}obra(t,e,i,s){if(!e.lisa){let o=e.N,l=34,c=e.lisa=new Float32Array(o*3);for(let u=0;u<3;u++){let d=0,h=p=>e.pts[p<0?0:p>=o?o-1:p].p[u];for(let p=-l;p<=l;p++)d+=h(p);for(let p=0;p<o;p++)c[p*3+u]=d/(2*l+1),d+=h(p+l+1)-h(p-l)}}this.snap?this.so=i:this.so+=(i-this.so)*Jn(t,3.4);let r=e.lisa,a=(o,l)=>{o=Df(o/e.length*e.N,0,e.N-1.01);let c=Math.floor(o),u=o-c;return l.set($u(r[c*3],r[c*3+3],u),$u(r[c*3+1],r[c*3+4],u),$u(r[c*3+2],r[c*3+5],u))};a(this.so-12,Oe),a(this.so+74,Mn),li.copy(Mn).sub(Oe),li.set(-li.z,0,li.x),li.lengthSq()>1&&li.normalize(),Oe.addScaledVector(li,Math.sin(s*.5)*20),Oe.y=Math.max(Oe.y,8)+29+5*Math.sin(s*.37),Mn.y=Mn.y*.85+5,this.snap?(this.p.copy(Oe),this.m.copy(Mn)):(this.p.lerp(Oe,Jn(t,6)),this.m.lerp(Mn,Jn(t,7))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?82:60,t),this.snap=!1}general(t,e,i){let[s,r,a,o]=e,l=(s+r)/2,c=(a+o)/2,u=Math.max(r-s,o-a)*(this.c.aspect<1?.95:.56)+70,d=i*.1+1;Oe.set(l+Math.cos(d)*u,u*.52+20,c+Math.sin(d)*u),Mn.set(l,6,c),this.snap?(this.p.copy(Oe),this.m.copy(Mn)):(this.p.lerp(Oe,Jn(t,1.6)),this.m.lerp(Mn,Jn(t,1.8))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(56,t),this.snap=!1}},Og=n=>{let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let r of n.pts)t=Math.min(t,r.p[0]),e=Math.max(e,r.p[0]),i=Math.min(i,r.p[2]),s=Math.max(s,r.p[2]);return[t,e,i,s]};var Xo=(n,t,e)=>n<t?t:n>e?e:n;var nh=class{constructor(){this.T=1/60,this.ref=1/50,this.h=new Float64Array(60),this.o=new Float64Array(60),this.n=0,this.deuda=0,this.fps=60,this.lentos=this.total=0,this.t=0,this.techo=1,this.techoT=0,this.bien=this.mal=this.holgado=0,this.media0=0,this.rendido=!1}medio(t,e,i){let s=0,r=0;for(let a=0;a<e;a++)t[a]>i*.8&&t[a]<i*1.2&&(s+=t[a],r++);return r>e*.1?s/r:0}suaviza(t){if(!(t>0))return 0;if(t>.12)return this.deuda=0,.05;if(this.h[this.n++%60]=t,this.n>=24&&this.n%15===0){let a=Math.min(60,this.n),o=this.o.subarray(0,a);o.set(this.h.subarray(0,a)),o.sort();let l=this.medio(o,a,o[a>>1]),c=this.medio(o,a,o[Math.floor(a*.1)]);l&&(this.T=Xo(l,1/250,1/20)),c&&c<this.ref&&(this.ref=Math.max(c,1/250))}let e=this.T,i=Math.max(1,Math.round(t/e));if(Math.abs(t-i*e)>e*.3)return this.deuda=0,t;let s=i*e;this.deuda+=t-s;let r=Xo(this.deuda,-.02*e,.02*e);return this.deuda-=r,s+r}vigila(t,e,i){if(!(t>0)||t>.25)return 0;let s=Xo(this.ref,1/75,1/50);if(this.t+=t,this.total++,t>s*1.45&&this.lentos++,this.techoT-=t,this.t<.5)return 0;let r=this.t/this.total,a=this.lentos/this.total,o=e.gpu;if(this.fps=1/r,this.t=this.lentos=this.total=0,this.rendido)return 0;let l=e.escala;if(o){let u=o/(s*800);u>1.04||a>.12&&u>.85?l*=Xo(Math.sqrt(1/Math.max(u,1.06)),.82,.97):u<.82&&a<.05&&(l*=1.03)}else a>.08?(l>.97&&(this.media0=r),l-=a>.5?.13:.06,this.techo=Math.max(.6,l+.02),this.techoT=40,this.bien=0):++this.bien>6&&a===0&&(l+=.03,this.bien=0);this.techoT<0&&(this.techo=1),e.escala=Xo(l,.6,o?1:this.techo);let c=e.escala<=.6+.001&&(o?o>s*900:a>.1);return this.mal=c?this.mal+1:0,this.holgado=o&&e.escala>=.999&&o<s*420&&a<.03?this.holgado+1:0,this.mal>(i?2:6)?(this.mal=0,!o&&e.nivel===0&&r>this.media0*.9?(this.rendido=!0,e.escala=1,2):-1):i&&this.holgado>12?(this.holgado=0,1):0}};var Gw=[[.975,1.486,.3],[-.975,1.486,.3],[.955,-1.314,.37],[-.955,-1.314,.37]],Nf=[[14684202,.45,.32,1,.03],[723983,.3,.4,.9,.12],[1382172,.4,.42,.9,.1],[526603,.2,.72,0,1],[263690,0,.05,1,0],[16777215,.05,.35,1,.06],[11901574,1,.3,0,1],[658190,.2,.35,1,.08],[10133933,1,.27,0,1],[15988218,1,.18,0,1],[9146262,1,.45,0,1],[16761856,.1,.35,1,.1],[1381914,0,.82,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1]],kw=`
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
vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=mat3(modelMatrix)*n;vS=(uMSombra*vec4(vW+normalize(vN)*.12,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,Qw=`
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
 col+=uEmi[vI];gl_FragColor=vec4(col,al);}`;function zg(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new br(i);return s.colorSpace=hn,s.anisotropy=4,s}var Or;function Vw(){if(Or)return Or;Or={};let n=window.COCHE,t=Uint8Array.from(atob(n.d),e=>e.charCodeAt(0)).buffer;window.COCHE=null;for(let e of["cuerpo","rueda","rotulo","dorsal"]){let i=n.c[e],s=new ma(new Int16Array(t,i.p,i.v*4),4),r=new ma(new Int8Array(t,i.n,i.v*4),4),a=i.b===2?Uint16Array:Uint32Array,o=i.u===void 0?null:new de(new Float32Array(t,i.u,i.v*2),2),l=[new Bs(s,3,0,!0),new Bs(s,1,3,!1),new Bs(r,3,0,!0),new Bs(r,1,3,!0)];Or[e]=[[i.x,i.i,i.ci],[i.y,i.l,i.cl]].map(([c,u,d])=>{let h=new ye;return h.setAttribute("position",l[0]),h.setAttribute("pid",l[1]),h.setAttribute("normal",l[2]),h.setAttribute("ao",l[3]),o&&h.setAttribute("uv",o),h.setIndex(new de(new a(t,c,u),1)),d&&(h.addGroup(0,d,0),h.addGroup(d,u-d,1)),h.boundingSphere=new Ln(new k,4),h})}return Or.e=n.c.e,Or.w=n.c.w,Or}function Gg(){let n=Vw(),t=new ln,e=new ln;e.position.set(0,-.46,-.086),t.add(e);let i={value:new Bt(1,1,1)},s={value:Nf.map(E=>new Bt(E[0]))},r={value:Nf.map(E=>new Me(E[1],E[2],E[3],E[4]))},a={value:Nf.map(()=>new Bt(0,0,0))},o=a.value,l=(E={},L={},R={})=>new xe({vertexShader:kw,fragmentShader:Qw,uniforms:{...Ht,uAc:i,uCol:s,uMat:r,uEmi:a,...R},defines:{ESC:n.e.toFixed(4),...E},...L}),c=(E,L,R=-1,O=e)=>{let U=new re(E[1],L);return U.renderOrder=R,U.frustumCulled=!1,U.geos=E,O.add(U),U},u=c(n.cuerpo,[l(),l({},{side:Ue})]),d={value:zg(1024,152,(E,L,R)=>{E.clearRect(0,0,L,R),E.fillStyle="#fff",E.font='italic 900 132px Titulos,"Arial Black",Arial,sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText("BERGA-MANIA",L/2,R/2+8,L-20)})},h={value:null},p={transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2},g=c(n.rotulo,l({DIBUJO:1},p,{uMap:d}),1),x=c(n.dorsal,l({DIBUJO:1},p,{uMap:h}),1),m=new cs(new Float32Array(4),1).setUsage(Ma);for(let E of n.rueda)E.setAttribute("giro",m);let f=new yr(n.rueda[1],l({RUEDA:1},{side:Ue}),4);f.geos=n.rueda,f.renderOrder=-1,f.frustumCulled=!1,f.instanceMatrix.setUsage(Ma),e.add(f);let y=new xe({transparent:!0,depthWrite:!1,blending:kn,side:Ue,toneMapped:!1,uniforms:{k:{value:0},t:{value:0}},vertexShader:"varying vec2 v;uniform float k,t;void main(){v=uv;vec3 p=position;p.xy*=1.+.25*sin(t*70.+p.z*9.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;uniform float k;void main(){float a=pow(clamp(1.-v.y,0.,1.),1.4);vec3 c=mix(vec3(1.,.32,.05),vec3(.25,.55,1.),1.-smoothstep(.0,.35,v.y));gl_FragColor=vec4(c*a*k*3.2,1.);}"}),S=[-1,1].map(E=>{let L=new yi(.012,.062,1,12,6,!0);L.translate(0,.5,0),L.rotateX(-Math.PI/2);let R=new re(L,y);return R.position.set(E*.115,.405,-2.06),R.visible=!1,R.renderOrder=46,e.add(R),R}),M=new $t,_=new en,v=new ni,A=new k,b=new k,D=[0,0,0,0],B=[u,g,x,f],F=!1;o[16].setRGB(.87,.92,1).multiplyScalar(4);let I={root:t,body:e,detalle(E){if(E!==F){F=E;for(let L of B)L.geometry=L.geos[E?0:1]}},viste(E,L,R){let O=new Bt(E),U=.3*O.r+.59*O.g+.11*O.b,H=R?new Bt(R):U>.42?new Bt(789777):new Bt(16053492);s.value[0].copy(O),i.value.copy(H),s.value[5].copy(H),h.value?.dispose(),h.value=zg(256,256,(N,K,tt)=>{N.clearRect(0,0,K,tt),N.fillStyle="#fff",N.beginPath(),N.arc(128,128,122,0,7),N.fill(),N.lineWidth=10,N.strokeStyle="#111",N.beginPath(),N.arc(128,128,110,0,7),N.stroke(),N.fillStyle="#111",N.font='italic 900 160px Titulos,"Arial Black",Arial,sans-serif',N.textAlign="center",N.textBaseline="middle",N.fillText(String(L),124,138,190)})},calor:0,mueve(E,L,R){let O=0;for(let N=0;N<4;N++){let K=(E.comp?.[N]??.06)-.06,tt=Math.max(-.075,Math.min(.045,K)),[ot,Et,G]=Gw[N],V=Math.sign(ot);O+=(K-tt)/4,D[N]=(D[N]+(N<2?E.vel:E.brake>.3&&E.dr>.4?E.vel*.25:E.vel*(1+(E.dr||0)*.5))*L/.375)%6.28318,m.array[N]=D[N]*V,f.setMatrixAt(N,M.compose(A.set(ot,.375+tt,Et),_.setFromEuler(v.set(0,(N<2?-E.delta:0)+(V<0?Math.PI:0),0)),b.set(G/n.w,1,1)))}m.needsUpdate=f.instanceMatrix.needsUpdate=!0,e.position.y=-.46+Math.max(-.02,Math.min(.12,O)),this.calor=Math.max(0,Math.min(1,this.calor+(E.brake*Math.min(1,E.vel/40)*1.6-.55)*L)),o[10].setRGB(1,.07,.005).multiplyScalar(this.calor*this.calor*5);let U=E.brake>.1?1:0,H=E.boost||0;o[13].setRGB(1,.07,.03).multiplyScalar(1.3+U*4.2),o[14].setRGB(1,.1,.05).multiplyScalar(.1+U*3.4),o[15].setRGB(1,.07,.03).multiplyScalar(.7+U*3),o[17].setRGB(1,.4,.1).multiplyScalar(H*5),y.uniforms.k.value=H,y.uniforms.t.value=R%100;for(let N of S)N.visible=H>.02,N.scale.set(1,1,(.35+.75*H)*(1+.22*Math.sin(R*91+N.position.x*9)))}};return I.viste("#e0102a",1),I}var Ii=()=>new k,Je=Math.random;function Jw(){let n=9,t=()=>(n=n*16807%2147483647)/2147483647,e=128;return ai(e*2,e*2,(i,s,r)=>{let a=i.createImageData(s,r),o=Array.from({length:4096},t),l=(c,u)=>{let d=Math.floor(c),h=Math.floor(u),p=c-d,g=u-h,x=p*p*(3-2*p),m=g*g*(3-2*g),f=(y,S)=>o[(y&63)+(S&63)*64];return(f(d,h)*(1-x)+f(d+1,h)*x)*(1-m)+(f(d,h+1)*(1-x)+f(d+1,h+1)*x)*m};for(let c=0;c<4;c++)for(let u=0;u<e;u++)for(let d=0;d<e;d++){let h=(d+.5)/e-.5,p=(u+.5)/e-.5,g=Math.hypot(h,p),x=l(h*6+c*13+20,p*6+20)*.5+l(h*13+c*7+20,p*13+30)*.3+l(h*27+40,p*27+c*11+20)*.2,m=Math.max(0,Math.min(1,(.47-g-(x-.5)*.34)/.3))*Math.max(0,Math.min(1,(.485-g)/.12)),f=(((c>>1)*e+u)*s+(c&1)*e+d)*4,y=255*Math.min(1,.62+.5*x-p*.42);a.data[f]=a.data[f+1]=a.data[f+2]=y,a.data[f+3]=255*m*m*(3-2*m)}i.putImageData(a,0,0)},{srgb:!1,rep:!1,aniso:1})}function kg(n){let e=new Float32Array(900),i=new Float32Array(300*4),s=new Float32Array(300*3),r=Array.from({length:300},()=>({v:0,vida:1,p:Ii(),d:Ii(),s0:1,s1:3,a:.5,r:0,g:0})),a=Ma,o=(V,Y)=>new de(V,Y).setUsage(a),l=new Ln(Ii(),1e9),c=0,u=0,d=new ye;d.setAttribute("position",o(e,3)),d.setAttribute("dat",o(i,4)),d.setAttribute("col",o(s,3)),d.boundingSphere=l;let h=new xe({transparent:!0,depthWrite:!1,uniforms:{t:{value:Jw()},luz:{value:1},alto:{value:800},tope:{value:512}},vertexShader:"attribute vec4 dat;attribute vec3 col;varying vec4 k;varying vec2 q;varying vec3 c;uniform float alto,tope,luz;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float a=dat.y*smoothstep(1.4,5.,-p.z);k=vec4(sin(dat.z),cos(dat.z),a,0.);q=vec2(mod(dat.w,2.),floor(dat.w*.5));c=col*luz;gl_Position=a<.004?vec4(2.,2.,2.,1.):projectionMatrix*p;gl_PointSize=min(tope,dat.x*alto*projectionMatrix[1][1]/-p.z);}",fragmentShader:"uniform sampler2D t;varying vec4 k;varying vec2 q;varying vec3 c;void main(){vec2 u=gl_PointCoord-.5;u=mat2(k.y,k.x,-k.x,k.y)*u;if(max(abs(u.x),abs(u.y))>.5)discard;vec4 x=texture2D(t,(u+.5+q)*.5);gl_FragColor=vec4(c*x.rgb,x.a*k.z);}"}),p=new fo(d,h);p.renderOrder=50,p.frustumCulled=!1,n.add(p);let g=(V,Y,at,Z,rt,bt,st)=>{let It=r[c];It.p.copy(V),It.d.copy(Y),It.s0=at,It.s1=Z,It.vida=It.v=rt,It.a=bt,It.r=Je()*6.3,It.g=(Je()-.5)*1.4,s[c*3]=st[0],s[c*3+1]=st[1],s[c*3+2]=st[2],i[c*4+3]=Math.floor(Je()*4),c=(c+1)%300,u=1},x=220,m=new Float32Array(x*6),f=new Float32Array(x*6),y=Array.from({length:x},()=>({v:0,vida:1,p:Ii(),d:Ii()})),S=0,M=0,_=new ye;_.setAttribute("position",o(m,3)),_.setAttribute("color",o(f,3)),_.boundingSphere=l;let v=new ho(_,new Aa({vertexColors:!0,transparent:!0,blending:kn,depthWrite:!1,toneMapped:!1}));v.frustumCulled=!1,v.renderOrder=51,n.add(v);let A=420,b=new Float32Array(A*48),D=new Float32Array(A*16),B=new Uint32Array(A*24),F=[0,1,2,3].map(V=>({n:0,on:0,a:Ii(),b:Ii(),f:0,base:V*A}));for(let V=0;V<A*4;V++)B.set([V*4,V*4+1,V*4+2,V*4+1,V*4+3,V*4+2],V*6);let I=new ye,E=o(b,3),L=o(D,1);I.setAttribute("position",E),I.setAttribute("al",L),I.setIndex(new de(B,1)),I.boundingSphere=l;let R=new re(I,new xe({transparent:!0,depthWrite:!1,side:Ue,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.010,.010,.013,a);}"}));R.frustumCulled=!1,R.renderOrder=42,n.add(R);let O=Ii(),U=Ii(),H=Ii(),N=Ii(),K=[.82,.81,.8],tt=[.86,.62,.45],ot=0,Et=1;return L.onUpload(()=>{Et=0}),{tema(V){h.uniforms.luz.value=V.faros?.3:1,tt=V.polvo.map(Y=>Y*Y)},limpia(){for(let V of r)V.v=0;for(let V of y)V.v=0;u=M=1,ot&&(D.fill(0),L.clearUpdateRanges(),L.needsUpdate=!0,Et=1,ot=0);for(let V of F)V.on=0},marca(V,Y,at,Z,rt,bt){let st=F[V];if(rt<.05){st.on=0;return}H.copy(Y).addScaledVector(Z,bt).addScaledVector(at,.02),N.copy(Y).addScaledVector(Z,-bt).addScaledVector(at,.02);let It=st.a.distanceToSquared(H);if(!st.on||It>60){st.on=1,st.a.copy(H),st.b.copy(N),st.f=rt;return}if(It<.5)return;let qt=(st.base+st.n)*4;st.n=(st.n+1)%A,st.a.toArray(b,qt*3),st.b.toArray(b,qt*3+3),H.toArray(b,qt*3+6),N.toArray(b,qt*3+9),D[qt]=D[qt+1]=st.f*.62,D[qt+2]=D[qt+3]=rt*.62,st.a.copy(H),st.b.copy(N),st.f=rt,E.addUpdateRange(qt*3,12),Et||L.addUpdateRange(qt,4),E.needsUpdate=L.needsUpdate=!0,ot=1},humo(V,Y,at,Z,rt){O.copy(Y).multiplyScalar(.16+Je()*.12).addScaledVector(at,.8+Je()*1.6),O.x+=(Je()-.5)*2.2,O.z+=(Je()-.5)*2.2,g(U.copy(V).addScaledVector(at,.18),O,.5+Je()*.35,2.6+Je()*2.4*Z,.55+Je()*.7,.34*Z,rt?tt:K)},golpe(V,Y,at,Z){for(let rt=0;rt<12*Z;rt++)O.set(Je()-.5,Je()*.25,Je()-.5).multiplyScalar(9*Z).addScaledVector(at,.25+Je()*.2).addScaledVector(Y,1),g(V,O,.5,2.4+2*Z,.5+Je()*.5,.3,tt)},chispa(V,Y,at,Z){let rt=Math.ceil(9*Z);M=1;for(let bt=0;bt<rt;bt++){let st=y[S];S=(S+1)%x,st.p.copy(V),st.d.copy(at).multiplyScalar(.45+Je()*.45).addScaledVector(Y,2+Je()*7),st.d.y+=Je()*6,st.d.x+=(Je()-.5)*6,st.d.z+=(Je()-.5)*6,st.v=st.vida=.18+Je()*.4}},paso(V,Y){if(h.uniforms.alto.value=Y*.5,h.uniforms.tope.value=Math.min(1e3,Y*.6),u){let at=0,Z=Math.exp(-2.4*V);for(let rt=0;rt<300;rt++){let bt=r[rt];if(bt.v<=0){i[rt*4+1]=0;continue}at++,bt.v-=V;let st=1-Math.max(0,bt.v)/bt.vida;bt.d.multiplyScalar(Z),bt.d.y+=.9*V,bt.p.addScaledVector(bt.d,V),bt.r+=bt.g*V,e[rt*3]=bt.p.x,e[rt*3+1]=bt.p.y,e[rt*3+2]=bt.p.z,i[rt*4]=bt.s0+(bt.s1-bt.s0)*Math.sqrt(st),i[rt*4+1]=bt.v>0?bt.a*Math.min(1,st*7)*(1-st)*(1-st*.3):0,i[rt*4+2]=bt.r}d.attributes.position.needsUpdate=d.attributes.dat.needsUpdate=d.attributes.col.needsUpdate=!0,u=at}if(p.visible=u>0,M){let at=0;for(let Z=0;Z<x;Z++){let rt=y[Z],bt=Z*6;if(rt.v<=0){f[bt]=f[bt+1]=f[bt+2]=0;continue}at++,rt.v-=V,rt.d.y-=22*V,rt.p.addScaledVector(rt.d,V);let st=Math.max(0,rt.v/rt.vida);m[bt]=rt.p.x,m[bt+1]=rt.p.y,m[bt+2]=rt.p.z,m[bt+3]=rt.p.x-rt.d.x*.022,m[bt+4]=rt.p.y-rt.d.y*.022,m[bt+5]=rt.p.z-rt.d.z*.022,f[bt]=5*st,f[bt+1]=2.6*st*st,f[bt+2]=.7*st*st*st}_.attributes.position.needsUpdate=_.attributes.color.needsUpdate=!0,M=at}v.visible=M>0,R.visible=ot>0}}}var fe={steer:0,gas:0,brake:0,digital:!0,visto:!1,sin:!1,nombre:"",pad:null,m:null},ui=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,zr=(n,t,e)=>n<t?t:n>e?e:n,Zi=[],Oa={},tr={x:0,b:0},Uf=n=>Zi.push(n),be=(n,t)=>{let e=n.buttons[t];return e===void 0?0:typeof e=="number"?e:e.value||(e.pressed?1:0)},ci=(n,t)=>n.axes[t]||0,Qg={},ih=(n,t,e)=>{let i=ci(n,t),s=n.index+":"+t;return Math.abs(i)>.02&&(Qg[s]=1),Math.max(be(n,e),Qg[s]?(i+1)/2:0)};function Ff(n){let t=/054c|sony|playstation|dualshock|dualsense|^wireless controller/i.test(n.id||"");if(n.mapping!=="standard"&&t&&n.axes.length>=10){let e=ci(n,9),i=e>1.05||e<-1.05||e===0?-1:Math.round((e+1)*3.5),s=(...r)=>r.includes(i)?1:0;return{x:ci(n,0),y:ci(n,1),gas:ih(n,4,7),freno:ih(n,3,6),equis:be(n,1),o:be(n,2),cuadrado:be(n,0),triangulo:be(n,3),l1:be(n,4),r1:be(n,5),opciones:be(n,9),arriba:s(0,1,7),der:s(1,2,3),abajo:s(3,4,5),izq:s(5,6,7)}}return n.mapping!=="standard"&&t&&n.axes.length>=6?{x:ci(n,0),y:ci(n,1),gas:ih(n,5,7),freno:ih(n,2,6),equis:be(n,0),o:be(n,1),cuadrado:be(n,3),triangulo:be(n,2),l1:be(n,4),r1:be(n,5),opciones:be(n,9),arriba:ci(n,7)<-.5?1:0,abajo:ci(n,7)>.5?1:0,izq:ci(n,6)<-.5?1:0,der:ci(n,6)>.5?1:0}:{x:ci(n,0),y:ci(n,1),gas:be(n,7),freno:be(n,6),equis:be(n,0),o:be(n,1),cuadrado:be(n,2),triangulo:be(n,3),l1:be(n,4),r1:be(n,5),opciones:be(n,9),arriba:be(n,12),abajo:be(n,13),izq:be(n,14),der:be(n,15)}}var Pf=n=>Math.abs(n.x)>.3||Math.abs(n.y)>.3||n.gas>.2||n.freno>.2||n.equis||n.o||n.cuadrado||n.triangulo||n.opciones||n.arriba||n.abajo||n.izq||n.der||n.r1||n.l1,Hr=-1,Ww={},qo={};function Kw(){if(fe.sin)return[];try{let n=navigator.getGamepads?navigator.getGamepads():[],t=[];for(let e of n)e&&e.connected!==!1&&e.buttons.length>5&&t.push(e);return t}catch{return fe.sin=!0,Zi.push("sinmando"),[]}}var Xw=[["equis","ok"],["o","o"],["cuadrado","cuadrado"],["triangulo","triangulo"],["opciones","pausa"],["r1","r1"],["l1","l1"]],qw=["arriba","abajo","izq","der"];typeof addEventListener<"u"&&(addEventListener("gamepadconnected",n=>{Zi.push("conectado"),fe.nombre=n.gamepad.id}),addEventListener("gamepaddisconnected",n=>{n.gamepad.index===Hr&&(Hr=-1,Zi.push("desconectado"))}),addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"){(n.code==="Enter"||n.code==="Escape")&&n.target.blur();return}if(n.ctrlKey||n.metaKey||n.altKey)return;let t=n.code;/^(Arrow|Space|Backspace|Tab$)/.test(t)&&n.preventDefault(),n.repeat||(Oa[t]=1);let e={ArrowUp:"arriba",ArrowDown:"abajo",ArrowLeft:"izq",ArrowRight:"der",KeyW:"arriba",KeyS:"abajo",KeyA:"izq",KeyD:"der"}[t]||!n.repeat&&{Enter:"enter",NumpadEnter:"enter",Space:"espacio",KeyR:"reinicia",Delete:"reinicia",Backspace:"borra",Escape:"escape",KeyP:"pausa",KeyC:"camara",KeyM:"mudo",KeyF:"pantalla",KeyQ:"antes",KeyE:"despues",KeyN:"anade",KeyZ:"deshace"}[t];e&&Zi.push(e)}),addEventListener("keyup",n=>{Oa[n.code]=0}),addEventListener("blur",()=>{for(let n in Oa)Oa[n]=0}));function Vg(n,t,e,i){let s=null,r=l=>{let c=n.getBoundingClientRect(),u=l.clientX-c.left-c.width/2;tr.x=Math.abs(u)<8?0:zr(Math.sign(u)*(Math.abs(u)-8)/46,-1,1),t.style.transform=`translateX(${zr(u,-c.width*.34,c.width*.34)}px)`,n.classList.add("on")},a=l=>{l.pointerId===s&&(s=null,tr.x=0,t.style.transform="",n.classList.remove("on"))},o=["pointerup","pointercancel","lostpointercapture"];n.addEventListener("pointerdown",l=>{l.preventDefault(),s=l.pointerId,n.setPointerCapture(s),i(),r(l)}),n.addEventListener("pointermove",l=>{l.pointerId===s&&r(l)});for(let l of o)n.addEventListener(l,a);e.addEventListener("pointerdown",l=>{l.preventDefault(),e.setPointerCapture(l.pointerId),tr.b=1,e.classList.add("on")});for(let l of o)e.addEventListener(l,()=>{tr.b=0,e.classList.remove("on")})}var Yo=(n,t)=>Oa[n]||Oa[t]?1:0;function Jg(n){let t=Yo("ArrowRight","KeyD")-Yo("ArrowLeft","KeyA"),e=!0,i=Yo("ArrowUp","KeyW"),s=Math.max(Yo("ArrowDown","KeyS"),Yo("Space"),tr.b);tr.x&&(t=tr.x,e=!1),ui&&!i&&(i=tr.b?0:1);let r=Kw(),a=null,o=null;if(fe.pad=fe.m=null,r.length){for(let x of r){let m=Ff(x);Pf(m)&&(Hr<0||x.index!==Hr&&!r.some(f=>f.index===Hr&&Pf(Ff(f))))&&(Hr=x.index),x.index===Hr&&(a=x,o=m)}o||(a=r[0],o=Ff(a)),fe.pad=a,fe.m=o,fe.nombre=a.id,Pf(o)&&(fe.visto=!0);let l=.08,c=Math.abs(o.x);c>l&&(t=Math.sign(o.x)*Math.min(1,(c-l)/(.95-l)),e=!1),(o.izq||o.der)&&(t=(o.der?1:0)-(o.izq?1:0),e=!0);let u=x=>x<.06?0:Math.min(1,(x-.06)/.7),d=u(o.gas),h=u(o.freno);ui&&(d||h||c>l)&&(i=0),i=Math.max(i,d),s=Math.max(s,h);let p=Ww[a.index]||={};for(let[x,m]of Xw){let f=o[x]>.5;f&&!p[x]&&Zi.push(m),p[x]=f}let g={arriba:o.arriba||o.y<-.6,abajo:o.abajo||o.y>.6,izq:o.izq||o.x<-.6,der:o.der||o.x>.6};for(let x of qw){if(!g[x]){qo[x]=0;continue}let m=qo[x]||0;m?(qo[x]=m-n)<=0&&(Zi.push(x),qo[x]=.11):(Zi.push(x),qo[x]=.42)}}return fe.steer=zr(t,-1,1),fe.gas=zr(i,0,1),fe.brake=zr(s,0,1),fe.digital=e,Zi.length?Zi.splice(0):Yw}var Yw=[];function Wg(n,t){try{fe.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:zr(n,0,1),weakMagnitude:zr(n*.7,0,1)})?.catch?.(()=>{})}catch{}}var Kg=()=>/054c|sony|playstation|dualshock|dualsense|wireless controller/i.test(fe.nombre),gs=()=>/045e|xbox|xinput/i.test(fe.nombre);var tp={};Xp(tp,{_estado:()=>$f,ambiente:()=>jf,beep:()=>an,burst:()=>ts,cae:()=>Qf,cambia:()=>Vf,control:()=>qf,creditos:()=>Gf,elige:()=>Wf,engine:()=>nr,fanfare:()=>$g,golpe:()=>kf,llega:()=>Yf,musica:()=>oh,pasa:()=>za,reg:()=>kr,reinicia:()=>ah,remate:()=>Xf,tic:()=>Kf,toggleMute:()=>Zf,turbo:()=>Jf,unlock:()=>er,victoria:()=>tl});var _e,sh,jo=!1,zf,$o,rh=!1,Zt=null,Xn=(n,t=sh)=>{let e=_e.createGain();return e.gain.value=n,e.connect(t),e},jg=(n,t,e)=>{let i=_e.createOscillator();return i.type=n,i.frequency.value=t,i.connect(e),i.start(),i},Of;function Zo(n=1){let t=_e.createBufferSource();return t.buffer=Of,t.loop=!0,t.playbackRate.value=n,t.start(0,Math.random()),t}var $i=(n,t,e,i)=>{let s=_e.createBiquadFilter();return s.type=n,s.frequency.value=t,s.Q.value=e,s.connect(i),s},Gf=" Neum\xE1ticos y golpes: grabaciones libres (CC0) de Landeplage y Kenney; motor y m\xFAsica, hechos para el juego.",kr={l:null,t:0},As=(n,...t)=>kr.l?(kr.l.push([kr.t,n,...t]),!0):!1;function er(){if(kr.l)return;if(_e){_e.state!=="running"&&_e.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;_e=new n({latencyHint:"interactive"});let t=_e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,t.connect(_e.destination),sh=Xn(jo?0:.8,t),Of=_e.createBuffer(1,_e.sampleRate*2,_e.sampleRate);let e=Of.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;Zw();let i=window.SONIDO;if(i){$o=i.i;let s=Uint8Array.from(atob(i.d),r=>r.charCodeAt(0)).buffer;new Promise((r,a)=>{_e.decodeAudioData(s,r,a)?.then?.(r,a)}).then(r=>{zf=r,jw()}).catch(()=>{})}}var Xg=(n,t)=>{let e=_e.createBufferSource(),[i,s]=$o[n];return e.buffer=zf,e.loop=!0,e.loopStart=i,e.loopEnd=i+s,e.connect(t),e.start(0,i+Math.random()*s),e};function jw(){let n=Xn(0),t=$i("lowpass",9e3,.3,n),e=$i("peaking",180,.8,t);e.gain.value=3,Zt={sal:n,tono:t,on:[],off:[],rpm:1300,gas:0};for(let i in $o)if(/^[ab]\d/.test(i)){let s=Xn(0,e);(i[0]==="a"?Zt.on:Zt.off).push({r:+i.slice(1),g:s,s:Xg(i,s)})}Zt.on.sort((i,s)=>i.r-s.r),Zt.off.sort((i,s)=>i.r-s.r),Zt.goma=Xn(0),Zt.gomaF=$i("bandpass",1300,.5,Zt.goma),Zt.gomaS=Xg("goma",Zt.gomaF),Zt.gomaS.connect(Zt.goma),Zt.viento=Xn(0),Zo(.5).connect(Zt.vientoF=$i("bandpass",500,.5,Zt.viento)),Zt.muro=Xn(0);{let i=$i("bandpass",1900,.7,Zt.muro);Zo(.8).connect(i);let s=$i("bandpass",620,2.5,Zt.muro);Zo(.33).connect(s)}Zt.rodar=Xn(0),Zo(.22).connect($i("lowpass",260,.4,Zt.rodar)),rh=!0}var Gr=(n,t,e)=>n<t?t:n>e?e:n;function nr(n){if(As("engine",n)||!rh)return;let t=_e.currentTime,e=(o,l,c=.04)=>o.setTargetAtTime(l,t,c);if(!n){e(Zt.sal.gain,0,.09);for(let o of[Zt.goma,Zt.viento,Zt.muro,Zt.rodar])e(o.gain,0,.06);return}let s=1300+(n.parado?n.gas?.62+.05*Math.sin(t*31):.05:Gr(n.rpm||0,0,1))*7600;n.v<3&&!n.parado&&(s=Math.max(s,1300+2600*n.gas)),Zt.rpm+=(s-Zt.rpm)*.35,Zt.gas+=((n.cambio>0?.12:n.gas)-Zt.gas)*.3,s=Zt.rpm;for(let[o,l]of[[Zt.on,Math.sqrt(Zt.gas)],[Zt.off,Math.sqrt(1-Zt.gas)*.75]])for(let c=0;c<o.length;c++){let u=o[c],d=o[c+1],h=o[c-1],p=0;s>=u.r&&(!d||s<d.r)?p=d?Math.cos((s-u.r)/(d.r-u.r)*Math.PI/2):1:s<u.r&&(!h||s>=h.r)&&(p=h?Math.sin((s-h.r)/(u.r-h.r)*Math.PI/2):1),e(u.g.gain,p*l,.025),e(u.s.playbackRate,Gr(s/u.r,.5,2),.025)}e(Zt.sal.gain,.34+.22*Zt.gas+.08*s/9e3),e(Zt.tono.frequency,3200+7e3*Zt.gas);let r=Gr(n.chirria||0,0,1);e(Zt.goma.gain,r>.12?.16+.36*r:0,.05),e(Zt.gomaS.playbackRate,.82+.16*r+.12*Gr(n.v/80,0,1),.08);let a=Gr(n.v/95,0,1.2);e(Zt.viento.gain,a*a*.3+(n.aire?.06:0),.1),e(Zt.vientoF.frequency,350+900*a,.1),e(Zt.rodar.gain,n.aire?0:a*.3,.06),e(Zt.muro.gain,n.raspa>.5&&n.v>5?.28+.25*a:0,.03)}var Zg=(n,t,e=1)=>{if(!rh)return;let i=_e.createBufferSource();i.buffer=zf,i.playbackRate.value=e,i.connect(Xn(t)),i.start(0,$o[n][0],$o[n][1])},kf=n=>{As("golpe",n)||(Zg("golpe",.5+.7*n,1.15-.4*n),ts(700,.18,.25*n,200))},Qf=n=>{As("cae",n)||(Zg("golpe",.35+.6*n,.62),ts(140,.22,.32*n,60))},Vf=()=>{As("cambia")||ts(260,.09,.16,900)},Jf=()=>{if(!As("turbo")&&(ts(420,1,.42,3600),_e)){let n=_e.currentTime,t=Xn(0),e=jg("sawtooth",90,$i("lowpass",900,2,t));t.gain.setValueAtTime(1e-4,n),t.gain.exponentialRampToValueAtTime(.16,n+.06),t.gain.exponentialRampToValueAtTime(.001,n+.8),e.frequency.exponentialRampToValueAtTime(320,n+.5),e.stop(n+.9)}};function an(n=660,t=.15,e="square",i=.18,s=0){if(As("beep",n,t,e,i,s)||!_e)return;let r=_e.currentTime+s,a=Xn(0),o=jg(e,n,a);a.gain.setValueAtTime(i,r),a.gain.exponentialRampToValueAtTime(.001,r+t),o.stop(r+t+.05)}function ts(n,t,e,i=0){if(!_e)return;let s=_e.currentTime,r=Xn(e),a=$i("bandpass",n,1,r),o=Zo();i&&a.frequency.exponentialRampToValueAtTime(i,s+t),o.connect(a),r.gain.exponentialRampToValueAtTime(.001,s+t),o.stop(s+t+.05)}var za=()=>an(620,.05,"triangle",.1),Wf=()=>{an(520,.06,"triangle",.14),an(780,.09,"triangle",.14,.05)},ah=()=>{As("reinicia")||ts(1800,.16,.22,420)},Kf=n=>{if(As("tic",n))return;let t=[0,2,4,7,9][n%5]+12*Math.floor(n/5%2),e=294*Math.pow(2,t/12);an(e,.16,"triangle",.2),an(e*2,.08,"square",.035),ts(240,.12,.3,90)},Xf=()=>{[294,370,440,587].forEach((n,t)=>an(n,.5,"triangle",.16,t*.05)),ts(160,.3,.35,60)},qf=(n,t)=>{let e=587*Math.pow(2,n*2/12);an(e,.1,"triangle",.22),an(e*(t?1.5:.75),.2,"triangle",.22,.09)},Yf=()=>{an(523,.16,"triangle",.22),an(440,.26,"triangle",.2,.13)},tl=()=>$g(),$g=()=>[523,659,784,1047].forEach((n,t)=>an(n,.35,"triangle",.25,t*.11)),Kn=null,qg=!1,tA=!0,Hf=0,Ha=(n,t,e)=>(e=Gr((e-n)/(t-n),0,1),e*e*(3-2*e));function Zw(){if(window.MUSICA)return Yg();if(qg||!window.MUSICA_URL)return;qg=!0;let n=document.createElement("script");n.src=window.MUSICA_URL,n.onload=()=>Yg(),document.head.append(n)}async function Yg(){if(Kn||!_e)return;let n=_e,t=window.MUSICA,e=Xn(0),i=$i("lowpass",500,.7,e);Kn={bus:e,f:i,g:{},listo:!1};try{let s=await Promise.all(Object.entries(t.c).map(async([a,o])=>{let l=Uint8Array.from(atob(o.d),c=>c.charCodeAt(0)).buffer;return[a,o.l,await new Promise((c,u)=>{n.decodeAudioData(l,c,u)?.then?.(c,u)})]})),r=n.currentTime+.08;for(let[a,o,l]of s){let c=n.createBufferSource(),u=Xn(0,i);c.buffer=l,c.loop=!0,c.loopStart=t.m,c.loopEnd=t.m+o,c.connect(u),c.start(r,t.m),Kn.g[a]=u}Kn.listo=!0,window.MUSICA=null}catch{Kn={listo:!1}}}function oh(n){tA=n,Hf=0}function jf(n){if(As("ambiente",{...n})||!Kn?.listo)return;let t=_e.currentTime;if(t-Hf<.06)return;Hf=t;let e=0,i=0,s=0,r=0,a=900,o=.2,l=n.v/91;n.state==="run"?(e=.95,i=Ha(.03,.3,l),s=Ha(.28,.66,l)*.85,r=Ha(.6,.86,l)*(n.delante?1:.55),a=420*Math.pow(42,Ha(0,.5,l)),o=.25+.05*n.turbo):n.state==="result"?(e=.95,i=1,s=.9,r=n.delante?1:0,a=n.delante?16e3:900,o=.26):n.state==="count"?(i=.5,s=.7,a=700,o=.2):n.state==="obra"?(e=Ha(.05,.25,n.obra),i=Ha(.3,.5,n.obra),s=.8,a=700*Math.pow(18,n.obra),o=.25):n.state==="final"?(e=.9,i=1,s=.9,r=1,a=16e3,o=.26):n.state==="menu"?(i=.55,s=.95,a=2200,o=.22):(i=.5,s=.8,a=1100,o=.2),n.paused&&(o*=.45,a=500),(!n.on||!tA)&&(o=0);let c=(d,h,p)=>d.setTargetAtTime(h,t,p),u=n.state==="run"?.22:.5;c(Kn.g.bateria.gain,e,.08),c(Kn.g.bajo.gain,i,u),c(Kn.g.acordes.gain,s,u),c(Kn.g.melodia.gain,r,u),c(Kn.f.frequency,Gr(a,80,18e3),n.state==="run"?.12:.35),c(Kn.bus.gain,o,.25)}function Zf(){return jo=!jo,sh&&(sh.gain.value=jo?0:.8),jo}var $f=()=>({ac:_e?.state,listo:rh,rpm:Zt?.rpm,musica:!!Kn?.listo});var Tt=n=>document.querySelector(n),Ni=(n,t,e)=>n<t?t:n>e?e:n,ep=(n,t,e)=>n+(t-n)*e,Cp=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},pl=(n,t)=>{try{return localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}},Ze=n=>n==null?"--.--":n.toFixed(2),ge=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),mA=n=>(n<=0?"\u2212":"+")+Math.abs(n).toFixed(2),$w=["#d4001c","#0a4dff","#ffc000","#12b83a","#7a1fe0","#ff5a00","#00b8c4","#f0308c"],gA=["#ff3b50","#3f7dff","#f2b200","#22c24a","#9a5cff","#ff7a1f","#12c4d2","#ff5cab"],bh=n=>$w[(n-1)%8],Fi=n=>gA[(n-1)%8],dt=Object.assign({names:["Jugador 1","Jugador 2"],fuel:120,maps:3,modo:"azar",tema:"todos",circ:0,quality:"auto",music:!0,sombra:"lider",pide:{},resto:"sorpresa",mio:""},Cp("ca.cfg",{}));(!Array.isArray(dt.names)||!dt.names.length)&&(dt.names=["Jugador 1","Jugador 2"]);(!dt.pide||typeof dt.pide!="object")&&(dt.pide={});var mh=()=>pl("ca.cfg",dt),gh=(document.querySelector('script[src*="juego."]')?.getAttribute("src").match(/juego\.([0-9a-f]{8})\.js/)||[])[1]||"",ae=new Zu(Tt("#c"),Sf()),We=new eh,Ga=new nh,Ri=Gg(),_p=[ko(),ko()],Ms=kg(ae.es);ae.es.add(Ri.root);for(let n of _p)ae.es.add(n.root),n.root.visible=!1;var tC={ultra:3,alta:2,media:1,baja:0},rl=(()=>{try{let n=ae.gl.getExtension("WEBGL_debug_renderer_info");return String(ae.gl.getParameter(n?n.UNMASKED_RENDERER_WEBGL:ae.gl.RENDERER))}catch{return""}})(),AA=()=>/swiftshader|llvmpipe|basic render/i.test(rl)?0:ui?/Adreno.* [3-5]\d\d|Mali-[T4]|Mali-G[35]|PowerVR/i.test(rl)?1:2:/RTX|GTX|Radeon RX|Radeon Pro|Apple M|Intel.*Arc/i.test(rl)?3:/Intel.*(U?HD) Graphics/i.test(rl)?1:2;function Sp(){let n=dt.quality==="auto"?Cp("ca.cal",AA()):tC[dt.quality]??2;ae.escala=1,Ga.techo=1,ae.calidad(n),xA()}function xA(){ae.tam(),We.aspecto(innerWidth/innerHeight)}addEventListener("resize",()=>{xA(),fl(0,1)});var yt="carga",$=null,Yt=null,se=null,ht=null,gp=null,vA=null,al=0,Ah=[],hh=0,sr=0,ml=[],xs=null,Ke=!1,Se=0,ze=null,Rn=null,MA=0,me=null,wn=0,dh=1,hi=0,ol=0,gl={p:new k,q:new en},Qa={p:new k,q:new en},el=new k,lh=new en,eC=new en,Li={steer:0,gas:0,brake:0,digital:!0},Ap=n=>{n.p.fromArray(ht.p),n.q.fromArray(ht.q)},Ja=()=>{Ap(Qa),Ap(gl),We.snap=!0,Ms.limpia(),ar=0},hr=()=>$.m.j[$.m.cur],Al=()=>$.jug[$.m.cur],nC=()=>new Promise(n=>setTimeout(n,0));async function yA(n){let t=Pr[n%Pr.length],e={...t,clave:"f"+n%Pr.length,fijo:n%Pr.length,layout:t.layout||Iu,y0:t.y0||14};return e.casa=await Ho(e.layout,e.y0),e}var Kr=n=>n==="mios"?Ti().map(t=>({clave:"m"+t.id,nombre:t.nombre,tema:t.tema,como:t.como,m:t})):Pr.map((t,e)=>({clave:"f"+e,nombre:t.nombre,tema:t.tema,como:"fijo",m:{layout:t.layout||Iu}}));async function wh(n){if(n?.[0]==="m"){let t=xf(n.slice(1));if(t)return{...t,clave:n}}return yA(+n?.slice(1)||0)}async function dr(n){let t=Us(n.layout,n.y0);if(!await ae.pon(t,n.tema,n.semilla||1,nC))return!1;se=t,Yt=n,vA=Og(se);let e=ff(se,3),i=n.casa||{};return gp=Ba(se,s=>e(s)*(i.f??.5),i.k??.96),Ms.tema(Zs[n.tema]),ht=Nr(se),Ja(),n.oro=dg(n.casa.t),n.firma=Pn(n.layout),me=Oo(n.firma),await ae.calienta(We.c),!0}function Ch(){if($?.m?.lider>=0){let n=$.jug[$.m.lider];return{t:$.m.j[$.m.lider].best,nombre:n.nombre,cp:$.m.j[$.m.lider].cp}}return me?{t:me.t,nombre:"\u{1F3C6} "+me.name,cp:me.cp}:Yt.casa.t<99?{t:Yt.casa.t,nombre:"la casa",cp:Yt.casa.cp}:{t:null,nombre:"nadie",cp:null}}var nl=[];function iC(){nl.length=0;let n=$?.m,t=dt.sombra;return n?.lider>=0&&n.ghost&&/lider|dos/.test(t)&&nl.push([n.ghost,Fi($.jug[n.lider].num)]),me?.ghost&&/record|dos/.test(t)&&!(nl.length&&me.t===n.j[n.lider].best)&&nl.push([me.ghost,"#ffd35a"]),nl}var Un=0,cl=!1,xp=null,_h=!1,or=()=>[...document.querySelectorAll("#over .nav")];function De(n,t="",e=null){let i=Tt("#over");i.className=t,i.innerHTML=n?`<div class="card">${n}</div>`:"",i.style.display=n?"flex":"none",xp=e,_h=!1,bA();let s=or(),r=s.findIndex(a=>a.classList.contains("big"));Un=Math.max(0,r),lr()}var Sh=()=>Tt("#over").style.display==="flex",bA=()=>{Tt("#touch").style.display=ui&&!Sh()&&/run|count|result/.test(yt)?"block":"none"};function lr(){let n=or();n.length&&(Un=(Un+n.length)%n.length,n.forEach((t,e)=>t.classList.toggle("foc",cl&&e===Un)),cl&&n[Un].scrollIntoView({block:"nearest"}))}var Nt=(n,t,e)=>`<button class="nav${e?" big":""}" data-a="${n}"><span>${t}</span></button>`;var Pi=n=>{Tt("#hud").style.display=n?"block":"none",bA()},eA=[["auto","Auto"],["ultra","Ultra"],["alta","Altos"],["media","Medios"],["baja","Ligeros"]],np=[60,90,120,180,300],sC=["todos",...Bi],il=(n,t,e)=>n[(Math.max(0,n.indexOf(t))+e+n.length)%n.length],rC=n=>n<60?n+" s":(n/60).toString().replace(".",",")+" min",aC=()=>Object.values(dt.pide).reduce((n,t)=>n+Math.max(0,t),0),wA=n=>420+Object.entries(n).reduce((t,[e,i])=>t+Math.max(0,i)*(No[e]+100),0),oC=()=>Math.round(Math.max(1950,wA(dt.pide))/80),lC=()=>{let n=aC();return n?n+(n===1?" elegida":" elegidas"):Object.values(dt.pide).some(t=>t<0)||dt.resto==="curvas"?"A medida":"Sorpresa"},ip=[["lider","Quien va primero"],["record","R\xE9cord hist\xF3rico"],["dos","Las dos"],["no","Ninguna"]],CA={azar:"Al azar \u{1F3B2}",fijos:"Los 12",mios:"Los m\xEDos \u2B50"},cC=(n,t,e)=>((n+t)%e+e)%e,uC={jug:["Jugadores",()=>dt.names.length,n=>{let t=Ni(dt.names.length+n,1,16);for(;dt.names.length<t;)dt.names.push("Jugador "+(dt.names.length+1));dt.names.length=t}],maps:["Mapas",()=>dt.maps,n=>{dt.maps=Ni(dt.maps+n,1,12)}],modo:["Tipo de mapas",()=>CA[dt.modo],n=>{dt.modo=il(Ti().length?["azar","fijos","mios"]:["azar","fijos"],dt.modo,n),iA()},()=>TA()],sitio:[()=>dt.modo==="azar"?"Paisaje":"Empezar en",()=>dt.modo==="azar"?dt.tema==="todos"?"Todos":Zs[dt.tema].nombre:xl().nombre,n=>{if(dt.modo==="azar")dt.tema=il(sC,dt.tema,n);else{let t=Kr(dt.modo),e=cC(t.findIndex(i=>i.clave===xl().clave),n,t.length);dt.modo==="mios"?dt.mio=t[e].clave:dt.circ=e}iA()}],fuel:["Gasolina por mapa",()=>rC(dt.fuel),n=>{dt.fuel=np[Ni(Math.max(0,np.indexOf(dt.fuel))+n,0,np.length-1)]}],cal:["Gr\xE1ficos",()=>eA.find(n=>n[0]===dt.quality)?.[1]||"Auto",n=>{dt.quality=il(eA.map(t=>t[0]),dt.quality,n),Sp()}],sombra:["Sombra",()=>ip.find(n=>n[0]===dt.sombra)?.[1]||ip[0][1],n=>{dt.sombra=il(ip.map(t=>t[0]),dt.sombra,n)}],musica:["M\xFAsica",()=>dt.music?"S\xED":"No",()=>{dt.music=!dt.music,oh(dt.music)}],resto:["Lo dem\xE1s",()=>dt.resto==="curvas"?"Solo curvas":"Sorpresa",()=>{dt.resto=dt.resto==="curvas"?"sorpresa":"curvas"}],ez:["Pieza",()=>"",n=>zt.elige(n),()=>cr()],et:["Tipo",()=>"",n=>zt.tipo(n),()=>cr()],etema:["Paisaje",()=>Zs[zt.m.tema].nombre,n=>{zt.m.tema=il(Bi,zt.m.tema,n),zt.guardado=!1}],enom:["Otro nombre",()=>"\u{1F3B2}",()=>{zt.m.nombre=Uo(zt.m.tema),zt.guardado=!1;let n=Tt("#enom");n&&(n.value=zt.m.nombre)}]};function xl(){let n=Kr(dt.modo);return dt.modo==="mios"?n.find(t=>t.clave===dt.mio)||n[0]:n[dt.circ%n.length]}(dt.modo==="mios"&&!Ti().length||!CA[dt.modo])&&(dt.modo="azar");var hC=n=>n>0?String(n):n<0?"Ninguna":"Da igual";function vp(n){if(n.startsWith("p:")){let t=n.slice(2);return[Qs[t],()=>hC(dt.pide[t]||0),e=>{let i=Ni((dt.pide[t]||0)+e,-1,3),s={...dt.pide,[t]:i};if(e>0&&wA(s)>5400)return Fe("No cabe m\xE1s","#ffc21a",1500,"La vuelta pasar\xEDa de un minuto");i?dt.pide[t]=i:delete dt.pide[t];let r=Tt("#dura");r&&(r.textContent=_A())}]}return n.startsWith("ea:")?["",()=>"",t=>zt.ajusta(n.slice(3),t),()=>cr()]:uC[n]}var _A=()=>`Vuelta de unos ${oC()} s.`,SA=n=>typeof n[0]=="function"?n[0]():n[0],EA=(n,t,e)=>`<div class="nav fila" data-f="${n}"><span>${t}</span><button data-d="-1" tabindex="-1">\u25C0</button><b>${ge(e)}</b><button data-d="1" tabindex="-1">\u25B6</button></div>`,qn=n=>{let t=vp(n);return EA(n,SA(t),t[1]())},BA=(n,t,e)=>`<button class="nav fila" data-a="${n}"><span>${t}</span><b>${ge(e)}</b></button>`;function Va(n){let t=or()[Un],e=t?.dataset.f||t?.dataset.a,i=Tt("#over .card")?.scrollTop||0;n();let s=or().findIndex(a=>(a.dataset.f||a.dataset.a)===e),r=Tt("#over .card");s>=0&&(Un=s),r&&(r.scrollTop=i),lr()}function Mp(n,t){let e=vp(n);if(e[2](t),mh(),za(),e[3])return Va(e[3]);for(let i of document.querySelectorAll("#over [data-f]")){let s=vp(i.dataset.f);i.firstChild.textContent=SA(s),i.querySelector("b").textContent=s[1]()}}var nA=0;function iA(){clearTimeout(nA),dt.modo!=="azar"&&(nA=setTimeout(async()=>{let n=Se,t=xl().clave;if(yt!=="menu"||Yt?.clave===t)return;let e=await wh(t);n===Se&&yt==="menu"&&await dr(e)&&Eh()},450))}var Ep=()=>{let n=Cp("ca.partida",null);return n&&n.v===1&&n.fis===te.ver&&Date.now()-n.cuando<12*36e5&&n.P?.m&&!n.P.m.cerrado?n:null};function ys(){Se++,yt="menu",$=null,Pi(!1),es(!1),Ke=!1,Rn=null,Ht.uObra.value=1e9,Ht.uSombraK.value=1;let n=Ep();Eh(),TA()}function TA(){let n=Ep();De(`<div><h1>BERGA<b>-MANIA</b></h1><p class="sub">Un solo mando y un dep\xF3sito para cada uno. Quien va ganando descansa; los dem\xE1s gastan gasolina para batirle.</p><p class="sub" id="turn">\u{1F4F1}\u21BB Gira el m\xF3vil para jugar en horizontal</p>
  ${Nt("start","\u25B6 CORRER",1)}${n?Nt("sigue",`\u21A9 Seguir la partida (mapa ${n.P.n} de ${n.P.mapas})`):""}</div><div>${qn("jug")}${qn("maps")}${qn("modo")}${qn("sitio")}${dt.modo==="azar"?BA("piezas","Piezas",lC()+" \u203A"):""}${qn("fuel")}</div>
  <div><div class="dosb">${Nt("crear","\u{1F6E0} Crear mapa")}${Nt("circuitos","\u{1F3C6} R\xE9cords")}</div><div class="dosb">${Nt("nombres","\u270E Nombres")}${Nt("ayuda","\u{1F3AE} Reglas")}${Nt("opciones","\u2699 Opciones")}</div>
  <p class="mini">${gh?"versi\xF3n "+gh:""}${fe.sin?" \xB7 Aqu\xED dentro el navegador no deja usar el mando; en la p\xE1gina web s\xED.":""}</p></div>`,"ini")}function dC(){De(`<h2>Opciones</h2>${qn("sombra")}<p class="mini">La sombra de quien va primero sale cuando alguien ya ha acabado una vuelta. La del r\xE9cord hist\xF3rico, desde el principio.</p>${qn("cal")}${qn("musica")}<div class="dosb">${Nt("mute","\u{1F50A} Sonido")}${document.fullscreenEnabled&&!document.fullscreenElement?Nt("pantalla","\u26F6 Pantalla completa"):""}</div>${Nt("volver","Listo",1)}`,"lado","volver")}var fC="menu";function sA(){yt!=="obra"&&(fC="menu");let n=yt==="obra";De(`<h2>Piezas del mapa</h2><p class="sub">Elige cu\xE1ntas quieres de cada una y el juego las coloca en el orden que mejor se corre. <b id="dura">${_A()}</b></p><div class="rej">${Object.keys(No).map(t=>qn("p:"+t)).join("")}${qn("resto")}</div><div class="dosb">${Nt("piezas0","Quitar todo")}${Nt(n?"otro":"menu",n?"\u{1F3B2} Construir":"Listo",1)}</div>`,"lado ancho",n?"ficha":"menu")}var pC=n=>n?new Date(n).toLocaleDateString("es-ES",{day:"numeric",month:"short",year:"numeric"}):"";function rA(){let n=s=>{let r=Oo(Pn(s.m.layout),!1);return BA("circ:"+s.clave,ge(s.nombre),r?`${Ze(r.t)} \xB7 ${r.name}`:"sin r\xE9cord")},t=Kr("mios"),e=(s,r)=>r.length?`<h3>${s}</h3>${r.map(n).join("")}`:"";De(`<h2>Circuitos y r\xE9cords</h2><p class="sub">Entra en uno para correrlo, retocarlo o compartirlo. Se guarda todo en este navegador.</p>${e("Hechos a mano",t.filter(s=>s.como==="mano"))}${e("Al azar, guardados",t.filter(s=>s.como==="fav"))}${e("Los 12 del juego",Kr("fijos"))}${e("Al azar, los \xFAltimos corridos",t.filter(s=>s.como==="azar"))}${Nt("menu","Volver",1)}`,"lado ancho","menu"),Un=0;let i=Tt("#over .card");i&&(i.scrollTop=0),lr()}var rr=null;async function mC(n){let t=++Se;rr={clave:n,...Kr(n[0]==="m"?"mios":"fijos").find(i=>i.clave===n)},yp();let e=await wh(n);t!==Se||yt!=="menu"||Yt?.clave!==n&&!await dr(e)||t!==Se||yt!=="menu"||(rr.lista=!0,Eh(),Va(yp))}function yp(){let n=rr,t=n.lista,e=Oo(Pn(n.m.layout),!1),i=n.clave[0]==="m",s=t&&Yt.plan;De(`<p class="sub">${Zs[n.tema].nombre}${t?` \xB7 ${Math.round(se.meta-se.s0)} m`:""}</p><h2>${ge(n.nombre)}</h2>${e?`<p>\u{1F3C6} <b>${Ze(e.t)}</b> de <b>${ge(e.name)}</b>${e.cuando?`, el ${pC(e.cuando)}`:""}</p>`:"<p>Todav\xEDa no tiene r\xE9cord.</p>"}${t?`<div class="med">${Yt.oro.map(([r,a])=>`<span>${r} ${Ze(a)}</span>`).join("")}</div>${s?`<p class="mini">${IA(Yt)}</p>`:""}`:""}
  ${Nt("corre","\u25B6 Correr aqu\xED",1)}${s?`<div class="dosb">${Nt("retoca",i&&n.como==="mano"?"\u{1F6E0} Editar":"\u{1F6E0} Editar una copia")}${Nt("comparte","\u{1F517} Compartir")}</div>`:""}<div class="dosb">${e?Nt("brec","Borrar r\xE9cord"):""}${i?Nt("bmapa","Borrar mapa"):""}</div>${Nt("circuitos","Volver")}`,"lado","circuitos")}var IA=n=>(n.plan||[]).map(t=>t[0]).filter(t=>!/salida|meta|recta/.test(t)).map(t=>Qs[t]).join(" \u2192 "),ch=["",0];function aA(n){if(ch[0]===n&&wn-ch[1]<4)return ch=["",0],!0;ch=[n,wn];let t=Tt(`[data-a="${n}"] span`);return t&&(t.textContent="\xBFSeguro? Pulsa otra vez"),!1}async function gC(n){let t="https://fnha.github.io/Berga-Mania/#mapa="+Mf({...n,piezas:Po(n)});try{if(ui&&navigator.share){await navigator.share({title:"Berga-Mania: "+n.nombre,url:t});return}await navigator.clipboard.writeText(t),Fe("\u{1F517} Enlace copiado","#8cff2e",2400,"\xC1brelo en la tele o en el m\xF3vil y el mapa aparece all\xED")}catch(e){if(e?.name==="AbortError")return;let i=Tt("#over .card");if(!i||Tt("#enl"))return;let s=document.createElement("input");s.id="enl",s.readOnly=!0,s.value=t,i.append(s),s.select()}}var zt=null,AC=()=>innerHeight>innerWidth?0:Math.min(.55,(Tt("#over .card")?.getBoundingClientRect().right||0)/innerWidth);function xC(){let n=Ws(),t=n&&Uu(n.piezas);De(`<h2>Crear un mapa</h2><p class="sub">Se hace encadenando piezas, de la salida a la meta. Lo ves crecer en el plano y lo pruebas cuando quieras.</p>${t?Nt("ebor",`\u21A9 Seguir con \xAB${ge(n.nombre||"mi mapa")}\xBB`,1):""}${Nt("enuevo","\u271A Empezar de cero",!t)}${Nt("eazar","\u{1F3B2} Partir de uno al azar y retocarlo")}${Nt("circuitos","\u{1F3C6} Editar uno guardado")}${Nt("menu","Volver")}`,"lado","menu")}function ul(n){Se++,zt||=new Ku(()=>{yt==="editor"&&Tt("#edi")&&RA()}),$=null,yt="editor",Ke=!1,Pi(!1),Yn(),es(!1),hi=0,zt.abre(n),cr()}function oA(){Se++,$=null,yt="editor",Ke=!1,Pi(!1),Yn(),es(!1),hi=0,zt.pinta(),zt.plano.snap=!0,cr()}function RA(){let[n,t]=zt.estado(),e=Tt("#edi");e.className="aviso "+n,e.textContent=t}function cr(){let n=zt.filas(),t=zt.m.piezas.length,e=fe.visto,i=gs();De(`<p class="sub">\u{1F6E0} ${ge(zt.m.nombre)} \xB7 ${Math.round(zt.tr.meta-zt.tr.s0)} m</p>${n.map(([s,r,a])=>EA(s,r,a)).join("")}
  <div class="dosb">${Nt("emas","\u2795 A\xF1adir")}${t?Nt("emenos","\u{1F5D1} Quitar"):""}${zt.hist.length?Nt("edes","\u21B6 Deshacer"):""}</div><p id="edi"></p>
  <div class="dosb">${t&&!zt.mal?Nt("eprueba","\u25B6 Probar",1):""}${Nt("eguarda","\u{1F4BE} Guardar")}${Nt("esal","Salir")}</div>${e?`<p class="mini">${i?"LB RB":"L1 R1"} cambia de pieza \xB7 ${i?"Y":"\u25B3"} a\xF1ade detr\xE1s \xB7 ${i?"X":"\u25A2"} quita</p>`:ui?'<p class="mini">Toca una pieza para elegirla. Arrastra para girar y pellizca para acercar.</p>':'<p class="mini">Q y E cambian de pieza \xB7 N a\xF1ade \xB7 Supr quita \xB7 Z deshace \xB7 arrastra para girar y rueda para acercar</p>'}`,"lado ed","esal"),Un=0,RA(),lr()}function hl(n,t){let e=t||or()[Un]?.dataset.f||or()[Un]?.dataset.a;n(),za(),cr();let i=or().findIndex(s=>(s.dataset.f||s.dataset.a)===e);Un=Math.max(0,i),lr()}function lA(){let n=zt.vale();De(`<h2>Guardar el mapa</h2><input id="enom" maxlength="24" value="${ge(zt.m.nombre)}">${qn("enom")}${qn("etema")}${n?"":`<p class="aviso ma">${zt.mal?"As\xED todav\xEDa no se puede correr: arregla primero lo que marca en rojo.":"Antes hay que saber que se puede acabar. El piloto no puede, as\xED que ac\xE1balo t\xFA una vez en \xABProbar\xBB."}</p>`}${n?Nt("eok","\u{1F4BE} Guardar en \xABLos m\xEDos\xBB",1):""}${Nt("evuelve","Volver al editor",!n)}`,"lado ed","evuelve")}function vC(){let n=zt.guarda();if(!n)return Fe("No se ha podido guardar","#ff6b5e",2600,"El navegador no deja guardar m\xE1s cosas");let t=zt.mapa();De(`<p class="sub">\u2713 Guardado en \xABLos m\xEDos\xBB</p><h2>${ge(t.nombre)}</h2><p>Los r\xE9cords de este circuito se guardan desde ahora con el nombre de quien los haga.</p>${Nt("corre:m"+n,"\u25B6 Correr con todos",1)}${Nt("comparte","\u{1F517} Compartir")}${Nt("evuelve","Seguir editando")}${Nt("menu","Men\xFA")}`,"lado ed","evuelve")}async function MC(){let n=++Se;Fe("Buscando un trazado\u2026","#fff",2e4);let t=await NA(Math.floor(Math.random()*2**31),FA());Yn(),!(n!==Se||!t)&&ul({nombre:t.nombre,tema:t.tema,semilla:t.semilla,piezas:Po(t)})}async function yC(){if(zt.mal||!zt.m.piezas.length)return;let n=++Se,t=zt.mapa();if(De(""),Yt?.clave==="prueba"&&Yt.vez===zt.n)return cA();Yn(),yt="obra",ze={fase:"busca",t:0},hi=1,dh=1,Tt("#obrat").textContent="Montando el mapa",Tt("#pieza").textContent=t.nombre,Tt("#obrab").style.visibility="hidden",es(!0),await vl(60),!(n!==Se||!await dr({...t,clave:"prueba",vez:zt.n})||n!==Se)&&cA()}function cA(){$=Tf(["Probando"],{mapas:1,gasolina:9999}),$.prueba=1,If($),Vo($),Ht.uObra.value=1e9,Ht.uSombraK.value=1,es(!1),hi=0,Xr(),Rp(),Th(1.6)}function bC(n){zt.acabado(n,ml),yt="podio",Pi(!1),Yn(),Xr();let t=Yt.casa.t;De(`<p class="sub">Prueba de \xAB${ge(Yt.nombre)}\xBB</p><h2>${Ze(n)}</h2><p>${t<99?`El piloto hace ${Ze(t)}.`:"Con esto el mapa queda validado: ya se puede guardar."}</p>${Nt("eprueba","\u21BB Otra vuelta",1)}${Nt("evuelve","\u{1F6E0} Volver al editor")}${Nt("eguarda2","\u{1F4BE} Guardar")}`,"lado","evuelve")}async function wC(){let n=/^#mapa=([\w-]+)$/.exec(location.hash),t=n&&yf(n[1]);if(n){try{history.replaceState(null,"",location.pathname+location.search)}catch{}if(!t)return Fe("Ese enlace no trae ning\xFAn mapa","#ffc21a",3500);ul(t),Fe("\u{1F517} Mapa recibido","#8cff2e",3200,t.nombre)}}function Eh(){se&&(ht=Nr(se),Ja(),Ri.viste(bh(1+Math.floor(Math.random()*8)),1+Math.floor(Math.random()*16)))}function CC(){De(`<h2>Nombres</h2><div id="names">${dt.names.map((n,t)=>`<input maxlength="14" value="${ge(n)}" data-i="${t}" style="border-left-color:${Fi(t+1)}">`).join("")}</div>${Nt("menu","Listo",1)}`,"lado","menu")}function DA(){let n=(e,i,s,r)=>`<tr><td>${e}</td><td>${i}</td><td>${s}</td><td>${r}</td></tr>`,t=gs();De(`<h2>Mando y reglas</h2><table class="mandos"><tr><td></td><td>${t?"Mando de Xbox":"Mando de PS4"}</td><td>Teclado</td><td>M\xF3vil</td></tr>
  ${n("Acelerar",t?"RT":"R2","\u2191","Solo")}${n("Frenar",t?"LT":"L2","\u2193 o espacio","FRENO")}${n("Girar","Palanca izquierda o cruceta","\u2190 \u2192","Barra \u25C0 \u25B6")}${n("Reiniciar vuelta",t?"B":"\u25CB","R","\u21BA")}${n("Volver al \xFAltimo control",t?"X o Y":"\u25B3 o \u25A2","Intro","En la pausa")}${n("C\xE1mara",t?"RB":"R1","C","En la pausa")}${n("Pausa",t?"Men\xFA":"OPTIONS","Esc","\u275A\u275A")}</table>
  <ul class="lista"><li>Al reiniciar sigues t\xFA, con la gasolina que te queda. El mando cambia de manos al acabar una vuelta.</li><li>Si te quedas sin gasolina a media vuelta, la terminas y cuenta, pero ya no corres m\xE1s en ese mapa.</li><li>El que va primero descansa. El mapa acaba cuando nadie puede retarle.</li><li>Puntos por mapa: 10, 6, 4, 3, 2 y 1.</li><li>La sombra es la de quien va primero y solo sale cuando alguien ya ha acabado una vuelta. En Opciones puedes ver la del r\xE9cord hist\xF3rico.</li><li>En la pausa puedes pasar al siguiente circuito: valen los tiempos hechos.</li><li>Frena recto, antes de la curva. A m\xE1s de 210 km/h, si giras y frenas, el coche derrapa mientras lo pisas.</li><li>Sal recto en los saltos: en el aire sigue girando. Los muros te frenan medio segundo.</li></ul>
  <div class="dosb">${Nt("prueba","Probar el mando")}${Nt("volver","Volver",1)}</div>
  <p class="mini">Coche: adaptado de <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">\xABCar Concept\xBB</a> de Eric Chadwick (Darmstadt Graphics Group), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, sobre un modelo libre de Unity Fan; pintura y kit de carreras propios. Letra: Barlow, de Jeremy Tribby (licencia OFL).${Gf||""}</p>`,"lado ancho","volver")}function _C(){De(`<h2>Probar el mando</h2><p class="sub" id="pn"></p><div id="prueba"><div>${gs()?"RT":"R2"} \xB7 Acelerar<div class="ba"><i id="pg"></i></div></div><div>${gs()?"LT":"L2"} \xB7 Frenar<div class="ba"><i id="pf"></i></div></div><div>Girar<div class="ba ej"><i id="px" style="height:100%"></i></div></div><div id="pb">${[["equis","\u2715"],["o","\u25CB Reiniciar"],["cuadrado","\u25A2"],["triangulo","\u25B3 Control"],["r1","R1"],["opciones","OPTIONS"]].map(n=>`<span class="bot" data-b="${n[0]}">${n[1]}</span>`).join("")}</div></div>
  <p class="sub">Pulsa y mira si se mueve lo que toca. Para salir, mant\xE9n \u25CB un segundo.</p>${Nt("ayuda","Volver",1)}`,"lado","ayuda"),_h=!0,ll=0}var ll=0;function SC(n){let t=fe.m,e=(a,o)=>{let l=Tt(a);l&&(l.style.transform=o)},i=Tt("#pn"),s=t?Kg()?"Mando de PlayStation detectado":gs()?"Mando de Xbox detectado":"Mando detectado: "+fe.nombre.slice(0,40):fe.sin?"Aqu\xED dentro el navegador no deja usar el mando.":"No llega ning\xFAn mando. Con\xE9ctalo por Bluetooth y pulsa un bot\xF3n.";i&&i.textContent!==s&&(i.textContent=s),e("#pg",`scaleX(${fe.gas.toFixed(3)})`),e("#pf",`scaleX(${fe.brake.toFixed(3)})`);let r=Tt("#px");if(r&&(r.style.left=50+fe.steer*47+"%"),t)for(let a of document.querySelectorAll("[data-b]"))a.classList.toggle("on",t[a.dataset.b]>.5);ll=t&&t.o>.5?ll+n:0,ll>1&&(ll=0,DA())}function Fe(n,t="#fff",e=1500,i=""){let s=Tt("#pop");s.innerHTML=ge(n)+(i?`<small>${ge(i)}</small>`:""),s.style.color=t,s.className="show",clearTimeout(Fe.t),Fe.t=setTimeout(()=>{s.className=""},e)}function bp(n,t,e,i=1900){let s=Tt("#parcial");s.innerHTML=`<small>${ge(n)}</small>${ge(t)}`,s.style.color=e,s.className="show",clearTimeout(bp.t),bp.t=setTimeout(()=>{s.className=""},i)}var xh=(n,t)=>{n.textContent=t,n.className="",n.offsetWidth,n.className="bum"},Yn=()=>{Tt("#pop").className="",Tt("#parcial").className="",Tt("#count").textContent=""},es=n=>{Tt("#obra").style.display=n?"block":"none"};function EC(){for(let n=0;n<70;n++){let t=document.createElement("div");t.className="conf",t.style.cssText=`left:${Math.random()*100}vw;background:${gA[n%8]};--x:${(Math.random()-.5)*30}vw;--g:${Math.random()*1400-700}deg;animation-duration:${2.6+Math.random()*2.6}s;animation-delay:${Math.random()*.9}s`,t.addEventListener("animationend",()=>t.remove()),document.body.append(t)}}var sp=null;async function Bp(){try{(!sp||sp.released)&&(sp=await navigator.wakeLock?.request("screen"))}catch{}}async function Bh(n){try{document.fullscreenElement||await document.documentElement.requestFullscreen({navigationUI:"hide"}),ui&&await screen.orientation?.lock?.("landscape")}catch{}!n&&yt==="menu"&&ys()}document.addEventListener("fullscreenchange",()=>{yt==="menu"&&Sh()&&Tt(".ini")&&ys()});function uA(n){er(),Bp(),ui&&Bh(1);let t=typeof n=="string"&&n,e=t?t[0]==="m"?"mios":"fijos":dt.modo;$=Tf(dt.names.map((i,s)=>i.trim()||"Jugador "+(s+1)),{mapas:t?1:dt.maps,gasolina:dt.fuel,modo:e}),$.tema=dt.tema,e!=="azar"&&($.lista=Kr(e).map(i=>i.clave),$.circ=Math.max(0,$.lista.indexOf(t||xl().clave))),Tp(),setTimeout(()=>{let i=$f().ac;i&&i!=="running"&&Fe("\u{1F507} Pulsa una tecla del ordenador","#ffc21a",4500,"El navegador la pide una vez para dejar sonar el juego")},1500)}function Tp(){If($),Pi(!1),Yn(),$.modo==="azar"?Ip():IC()}var LA=()=>$.m.j.some(n=>n.best!=null);function BC(){if(Ke=!1,nr(null),LA())return OA();$.n--,$.modo==="azar"?$.vistos?.pop():$.circ++,Tp()}async function NA(n,t){for(let e=0;e<3;e++){let i=await bf(n+e,t,{pide:{...dt.pide},resto:dt.resto});if(i)return i}return Fe("No ha cabido todo lo pedido","#ffc21a",3e3,"Este mapa sale sin elegir piezas"),bf(n,t)}var FA=()=>dt.tema!=="todos"?dt.tema:Bi[Math.floor(Math.random()*Bi.length)],TC=()=>{if($.tema!=="todos")return $.tema;let n=Bi.filter(t=>!($.vistos||[]).includes(t));return n.length||($.vistos=$.vistos.slice(-1),n=Bi.filter(t=>!$.vistos.includes(t))),n[Math.floor(Math.random()*n.length)]};async function Ip(n=TC(),t=Math.floor(Math.random()*2**31)){let e=++Se;yt="obra",De(""),Pi(!1),Yn(),ze={fase:"busca",t:0},es(!0),Tt("#obrat").textContent=`Mapa ${$.n} de ${$.mapas}`,Tt("#pieza").textContent="Buscando un trazado\u2026",Tt("#obrab").style.visibility="hidden",We.snap=!1;let i=await NA(t,n);if(e!==Se||!i||(hi=1,await vl(260),e!==Se)||!await dr(i)||e!==Se)return;$.vistos=[...$.vistos||[],i.tema],Ht.uObra.value=0,Ht.uSombraK.value=0;let s=i.plan.map(([r,a,o])=>[r,se.pts[se.bordes[a]].s,a+o<se.bordes.length?se.pts[se.bordes[a+o]].s:se.length]);await vl(60),e===Se&&(ze={fase:"sube",i:-1,t:0,dur:0,a:0,b:0,s:0,tramos:s},We.snap=!0,hi=0,Tt("#obrat").textContent=`Construyendo \xAB${i.nombre}\xBB`,Tt("#obrab").style.visibility="visible")}var vl=n=>new Promise(t=>setTimeout(t,PA?0:n)),PA=!1;async function IC(){let n=++Se;yt="obra",De(""),Pi(!1),Yn(),ze={fase:"busca",t:0},$.lista||=Kr("fijos").map(e=>e.clave);let t=$.lista[($.circ+$.n-1)%$.lista.length];if(Yt?.clave!==t){es(!0),Tt("#obrat").textContent=`Mapa ${$.n} de ${$.mapas}`;let e=await wh(t);if(n!==Se||(Tt("#pieza").textContent=e.nombre,Tt("#obrab").style.visibility="hidden",n!==Se)||(hi=1,await vl(260),n!==Se||!await dr(e)||n!==Se))return}Ht.uObra.value=1e9,Ht.uSombraK.value=1,es(!1),ze={fase:"paseo",t:0,s:60},We.snap=!0,hi=0,vh()}function RC(n){let t=ze;if(t.t+=n,t.fase==="sube"){for(;t.t>=t.dur;){if(t.t-=t.dur,++t.i>=t.tramos.length){t.fase="remata",t.t=0,Xf();break}let[e,i,s]=t.tramos[t.i];t.a=i,t.b=s,t.dur=.32+(s-i)/430,xh(Tt("#pieza"),Qs[e]||e),Kf(t.i)}if(t.fase==="sube"){let e=t.t/t.dur,i=1-(1-e)*(1-e);t.s=t.a+(t.b-t.a)*i,Ht.uObra.value=t.s+40,Tt("#obrab i").style.transform=`scaleX(${(t.s/se.length).toFixed(3)})`}}else t.fase==="remata"?(Ht.uObra.value=se.length+40+t.t*160,Ht.uSombraK.value=Ni((t.t-.15)/.8,0,1),t.t>.95&&(Ht.uObra.value=1e9,Ht.uSombraK.value=1,t.fase="lista",t.t=0,es(!1),vh(!0))):t.fase==="paseo"&&(t.s=60+t.t*95%Math.max(200,se.length-160))}function DC(){ze?.fase==="sube"&&(ze.i=ze.tramos.length-1,ze.t=ze.dur)}function vh(){let n=$.modo==="azar",t=IA(Yt),e=Yt.clave?.[0]==="m"||Ti().some(i=>i.como!=="azar"&&Pn(i.layout)===Yt.firma);De(`<p class="sub">Mapa ${$.n} de ${$.mapas} \xB7 ${Zs[Yt.tema].nombre}</p><h2>${ge(Yt.nombre)}</h2><p>${Math.round(se.meta-se.s0)} m</p>${t?`<p class="mini">${t}</p>`:""}<div class="med">${Yt.oro.map(([i,s])=>`<span>${i} ${Ze(s)}</span>`).join("")}</div>${me?`<p>\u{1F3C6} R\xE9cord: <b>${Ze(me.t)}</b> de <b>${ge(me.name)}</b></p>`:""}${n?"<h3>\xBFOs gusta?</h3>":""}${Nt("turno","\u25B6 A CORRER",1)}${n?`${Nt("otro","\u{1F3B2} Otro mapa")}<div class="dosb">${Nt("piezas","\u{1F9E9} Elegir piezas")}${Nt("fav",e?"\u2B50 Guardado":"\u2606 Guardar mapa")}</div>`:Nt("salta","\u23ED Siguiente circuito")}`,"lado")}function Xr(){ht=Nr(se),Ah=[],hh=0,sr=0,ml=[],xs=null,Pp=0,Ja()}var Rp=()=>Ri.viste(bh(Al().num),Al().num);function yl(){let n=$.m.cur,t=Vo($);if(Rn=null,t<0)return OA();if(Fp(),$.prueba||t===n&&$.m.j[t].salidas)return Xr(),Rp(),Th(1.2);Dp()}function Dp(){yt="ready",es(!1),Ht.uObra.value=1e9,Ht.uSombraK.value=1,Xr(),Rp(),Pi(!1),Yn();let n=Al(),t=hr(),e=Ch(),i=$.jug.length===1;Tt("#quien").style.setProperty("--jug",Fi(n.num)),De(`<p class="sub">${i?"Al volante":"Pasa el mando a"}</p><h2 style="color:${Fi(n.num)}">${ge(n.nombre)}</h2><p>\u26FD ${t.salidas?"Te quedan":"Tienes"} <b>${Math.ceil(t.fuel)} s</b> de gasolina</p><p>A batir: <b>${Ze(e.t)}</b> de ${ge(e.nombre)}</p>${me&&$.m.lider>=0?`<p class="sub">\u{1F3C6} R\xE9cord: ${Ze(me.t)} de ${ge(me.name)}</p>`:""}${$.n===1&&!t.salidas?`<p class="mini">${fe.visto?gs()?"RT acelera \xB7 LT frena \xB7 B reinicia la vuelta":"R2 acelera \xB7 L2 frena \xB7 \u25CB reinicia la vuelta":ui?"El gas va solo \xB7 FRENO frena \xB7 \u21BA reinicia la vuelta":"\u2191 acelera \xB7 \u2193 frena \xB7 R reinicia la vuelta"}</p>`:""}${Nt("go",(fe.visto?gs()?"A ":"\u2715 ":"")+"SALIR",1)}`,"lado")}function Th(n=2.4){er(),Eg($),yt="count",al=n,Ke=!1,De(""),Pi(!0),Yn(),kC(),n>2&&(xh(Tt("#count"),"3"),an(440,.16))}var rp=-9;function Lp(n){if(yt==="result"&&Rn){Rn.sigue&&yl();return}if(yt==="run"){if(hr().fuel<=0)return n||wn-rp<2.5?(rp=-9,Np("seca")):(rp=wn,Fe("\u26FD Es tu \xFAltima vuelta","#ffc21a",2300,"Reinicia otra vez para dejarla sin acabar"));MA++,Xr(),ah(),Th(1)}}function UA(){if(yt!=="run"||ht.done)return;if(!xs)return Lp();let n=ht.t,t=ht.fell;Do(se,ht,xs.s,xs.d,xs.v),ht.t=n,ht.fell=t,ht.sTot=xs.s,ht.seguro={s:xs.s,v:xs.v},Ja(),ah()}function Np(n){let t=Al(),e=hr();if(nr(null),$.prueba)return bC(Math.round(ht.t*100)/100);Rn={t:0,como:n};let i;if(Tt("#parcial").className="",n==="vuelta"){let s=Math.round(ht.t*100)/100,r=Ch(),a=Yt.oro.findIndex(h=>s<=h[1]),o=e.best==null?9:Yt.oro.findIndex(h=>e.best<=h[1]),l=Bg($,s,ml);l.lider&&($.m.ghost=Ah);let c="",u="#fff",d=Ze(s);if(ht.t=s,(!me||s<me.t)&&(c=me?`\u{1F3C6} \xA1R\xE9cord del circuito! El anterior: ${Ze(me.t)} de ${me.name}`:"\u{1F3C6} Primer r\xE9cord del circuito",me&&(u="#ffd35a"),me={t:s,name:t.nombre,ghost:Ah,cp:ml,cuando:Date.now()},LC()),l.lider){u="#8cff2e",d=($.jug.length>1?"\u{1F451} ":"")+d;let h=$.jug.length>1?"Vas primero":"Tu mejor vuelta";c=c||(l.ref!=null?`${h}: ${mA(l.dif)}`:h)}else l.dif!=null&&(u="#ff6b5e",c=`Te faltan ${l.dif===0?"0.01":l.dif.toFixed(2)} s para ganar a ${$.jug[$.m.lider].nombre}`,$.jug.length===1&&(c=`A ${l.dif.toFixed(2)} s de tu mejor vuelta`));a>=0&&(o<0||a<o)&&(c+=` \xB7 ${Yt.oro[a][0]} ${["Diamante","Oro","Plata","Bronce"][a]}`),e.fuel<=0&&(c+=" \xB7 \u26FD Ya no corres m\xE1s"),Fe(d,u,2600,c),l.lider?tl():Yf(),ol=.35,Rn.x=l}else Tg($),Fe("\u26FD Sin gasolina","#ff6b5e",2300,e.best!=null?"Tu mejor: "+Ze(e.best):"La vuelta a medias no cuenta"),an(160,.6,"sawtooth",.25);yt="result";{let s=structuredClone($.m);i=Vo({jug:$.jug,m:s})}Rn.sigue=i===$.m.cur,Rn.dura=Rn.sigue?2.3:2.7,VA(),Ih(1)}function LC(){Yt.clave?.[0]!=="f"&&Yt.clave?.[0]!=="m"&&La(Yt,"azar"),gf(Yt.firma,me)||Fe("El r\xE9cord no se ha podido guardar","#ffc21a",2500,"El navegador no deja guardar m\xE1s cosas"),kA()}function OA(){let n=Ig($,Yt.oro[1][1]),t=n[0];yt="podio",Pi(!1),Yn(),Fp(1),Xr();let e=$.m.j[t].best!=null,i=$.jug.length===1;e&&(Ri.viste(bh($.jug[t].num),$.jug[t].num),tl());let s=r=>r==null?"":Yt.oro.find(a=>r<=a[1])?.[0]||"";De(`<p class="sub">Mapa ${$.n} de ${$.mapas} \xB7 ${ge(Yt.nombre)}</p><h2 style="color:${e?Fi($.jug[t].num):"#fff"}">${e?(i?"":"\u{1F3C1} ")+ge($.jug[t].nombre):"Nadie ha acabado"}</h2><table>${n.map((r,a)=>{let o=$.jug[r],l=$.m.j[r];return`<tr><td>${a+1}</td><td style="color:${Fi(o.num)}">${ge(o.nombre)}</td><td>${Ze(l.best)} ${s(l.best)}</td>${i?"":`<td>+${o.ult}</td><td><b>${o.puntos}</b></td>`}</tr>`}).join("")}</table>${me?`<p>\u{1F3C6} R\xE9cord del circuito: <b>${Ze(me.t)}</b> de <b>${ge(me.name)}</b></p>`:""}${Nt(Jo($)?"sigmapa":"final",Jo($)?"Siguiente mapa \u25B6":i?"Terminar \u25B6":"Ver el podio \u25B6",1)}`,"lado")}function NC(){let n=Rg($),t=n.map(r=>$.jug[r]),e=t.length===1;yt="final",Pi(!1),Yn();try{localStorage.removeItem("ca.partida")}catch{}Xr();let i=t[0];i.puntos&&(Ri.viste(bh(i.num),i.num),tl(),EC());let s=(r,a)=>t[r]?`<div><b>${ge(t[r].nombre)}</b><i style="--c:${Fi(t[r].num)};height:${a}%">${r+1}</i></div>`:"<div></div>";De(`<p class="sub">Final \xB7 ${$.mapas} ${$.mapas===1?"mapa":"mapas"}</p><h2 style="color:${Fi(i.num)}">${i.puntos?(e?"":"\u{1F3C6} ")+ge(i.nombre):"Sin ganador"}</h2>${e?"":`<div class="podio">${s(1,58)}${s(0,78)}${s(2,42)}</div>`}<table>${t.map((r,a)=>`<tr><td>${a+1}</td><td style="color:${Fi(r.num)}">${ge(r.nombre)}</td><td>${r.victorias} ${r.victorias===1?"mapa":"mapas"}</td><td><b>${r.puntos}</b> puntos</td></tr>`).join("")}</table>${Nt("start","Revancha",1)}${Nt("menu","Men\xFA")}`,"lado","menu")}function Fp(n){if(!$?.m||$.prueba||n&&!Jo($))return;let{casa:t,oro:e,firma:i,...s}=Yt,r={v:1,fis:te.ver,cuando:Date.now(),P:$,mapa:{...s,casa:{t:t.t,cp:t.cp,f:t.f,k:t.k,humano:t.humano}}};pl("ca.partida",r)||pl("ca.partida",{...r,P:{...$,m:{...$.m,ghost:null}}})}async function FC(){let n=Ep();if(!n)return ys();er(),Bp(),ui&&Bh(1);let t=++Se;$=n.P,De(""),yt="obra",ze={fase:"busca",t:0},hi=1;let e=n.mapa;e.fijo!==void 0&&(e.clave||="f"+e.fijo),e.casa?.k>0||(e.casa=await Ho(e.layout,e.y0)),t===Se&&(await vl(200),!(!await dr(e)||t!==Se)&&(hi=0,$.m.cur>=0&&$.m.j[$.m.cur].fuel>0&&$.m.cur!==$.m.lider||$.jug.length===1&&$.m.j[0].fuel>0?Dp():yl()))}function Mh(){if(Ke||yt!=="run"&&yt!=="count")return;Ke=!0,nr(null);let n=gs(),t=(i,s,r)=>Nt(i,s+(r&&fe.visto?` <small>${r}</small>`:"")),e=!LA()||Jo($);De(`<h2>Pausa</h2>${Nt("resume","Seguir",1)}${t("retry","Reiniciar vuelta",n?"B":"\u25CB")}${t("control","Volver al \xFAltimo control",n?"Y":"\u25B3")}${$.prueba?Nt("evuelve","\u{1F6E0} Volver al editor"):`${$.jug.length>1?Nt("pasa","Pasar el mando sin gastar m\xE1s"):""}${Nt("salta",e?"\u23ED Siguiente circuito":"\u{1F3C1} Acabar la partida")}${qn("sombra")}`}<div class="dosb">${Nt("camara","\u{1F4F7} C\xE1mara")}${Nt("mute","\u{1F50A} Sonido")}${Nt("musica","\u{1F3B5} M\xFAsica")}</div><div class="dosb">${Nt("ayuda","\u{1F3AE} Mando y reglas")}${Nt("menu","Salir al men\xFA")}</div>`,"lado","resume")}function dl(){Ke=!1,De(""),ka=0}function PC(){Ke=!1;let n=$.m.cur,t=Vo($);if(t===n||t<0)return $.m.cur=n,hr().fuel<=0?(De(""),ka=0,Np("seca")):($.m.listo=!1,Fe("No hay a qui\xE9n pas\xE1rselo"),dl());Fp(),Dp()}function Di(n){er();let t;[n,t]=n.split(/:(.*)/),n!=="ayuda"&&n!=="camara"&&Wf(),{start:()=>uA(),sigue:FC,opciones:dC,piezas:sA,circuitos:rA,circ:()=>mC(t),corre:()=>uA(t||rr.clave),salta:BC,ficha:vh,piezas0:()=>{dt.pide={},dt.resto="sorpresa",mh(),Va(sA)},fav:()=>{La(Yt,"fav"),Fe("\u2B50 Mapa guardado","#8cff2e",1800,"Est\xE1 en \xABLos m\xEDos\xBB"),Va(vh)},retoca:()=>ul({...rr.como==="mano"?{id:rr.m.id}:{},nombre:Yt.nombre,tema:Yt.tema,semilla:Yt.semilla,piezas:Po(Yt),humano:Yt.casa.humano?{t:Yt.casa.t,cp:Yt.casa.cp}:null}),comparte:()=>gC(yt==="editor"?zt.mapa():Yt),brec:()=>{aA("brec")&&(Af(Pn(rr.m.layout)),me=null,Va(yp))},bmapa:()=>{aA("bmapa")&&(vf(rr.clave.slice(1)),dt.modo==="mios"&&!Ti().length&&(dt.modo="azar"),rA())},crear:xC,ebor:()=>ul(Ws()),enuevo:()=>ul({piezas:[{k:"curva",lado:1,grados:90,radio:70}],tema:FA()}),eazar:MC,emas:()=>hl(()=>zt.anade()||Fe("No caben m\xE1s piezas","#ffc21a"),"et"),emenos:()=>hl(()=>zt.quita()),edes:()=>hl(()=>zt.deshace()),eprueba:yC,eguarda:lA,eguarda2:()=>{oA(),lA()},eok:vC,evuelve:()=>{yt==="editor"?cr():oA()},esal:()=>{Yn(),ys()},nombres:CC,ayuda:DA,prueba:_C,menu:ys,final:NC,turno:yl,go:()=>Th(2.4),otro:()=>{$.vistos?.pop(),Ip()},sigmapa:Tp,resume:dl,retry:()=>{dl(),yt==="run"&&Lp(!0)},control:()=>{dl(),UA()},pasa:PC,pantalla:()=>Bh(),volver:()=>{Ke?(Ke=!1,Mh()):ys()},camara:()=>{We.modo^=1,Fe(We.modo?"C\xE1mara en el cap\xF3":"C\xE1mara de detr\xE1s","#fff",900)},mute:()=>Fe(Zf()?"Sonido apagado":"Sonido encendido"),musica:()=>{dt.music=!dt.music,mh(),oh(dt.music),Fe(dt.music?"M\xFAsica encendida":"M\xFAsica apagada")}}[n]?.()}Tt("#over").addEventListener("click",n=>{let t=n.target.closest("[data-f]");if(t){Mp(t.dataset.f,+(n.target.closest("[data-d]")?.dataset.d||1));return}let e=n.target.closest("[data-a]");e&&Di(e.dataset.a)});Tt("#over").addEventListener("input",n=>{if(n.target.id==="enom"){zt.m.nombre=n.target.value.trim()||zt.m.nombre,zt.guardado=!1;return}n.target.dataset.i!=null&&(dt.names[+n.target.dataset.i]=n.target.value,mh())});{let n=new Map,t=Tt("#c"),e=0,i=0,s=()=>yt==="editor"&&zt?.plano,r=a=>{if(!(!n.delete(a.pointerId)||!s())&&a.type==="pointerup"&&!n.size&&e<9&&Tt("#edi")){let o=zt.plano.toca(a.clientX,a.clientY);zt.ve(o)&&(za(),Va(cr))}};t.addEventListener("pointerdown",a=>{if(s()){er(),n.size||(e=0),n.set(a.pointerId,[a.clientX,a.clientY]),i=0;try{t.setPointerCapture(a.pointerId)}catch{}}}),t.addEventListener("pointermove",a=>{let o=n.get(a.pointerId);if(!o||!s())return;let l=a.clientX-o[0],c=a.clientY-o[1];if(e+=Math.abs(l)+Math.abs(c),o[0]=a.clientX,o[1]=a.clientY,n.size===1)e>8&&zt.plano.gira(l,c);else if(n.size===2){let[u,d]=[...n.values()],h=Math.hypot(u[0]-d[0],u[1]-d[1]);i&&zt.plano.acerca(i/h),i=h}});for(let a of["pointerup","pointercancel"])t.addEventListener(a,r);t.addEventListener("wheel",a=>{s()&&(a.preventDefault(),zt.plano.acerca(Math.exp(a.deltaY*.0012)))},{passive:!1})}var UC={triangulo:"control",cuadrado:"control",l1:"camara",r1:"camara"},ur={l1:()=>hl(()=>zt.elige(-1)),r1:()=>hl(()=>zt.elige(1)),triangulo:()=>Di("emas"),cuadrado:()=>Di("emenos"),reinicia:()=>Di("emenos"),deshace:()=>Di("edes")};ur.antes=ur.l1;ur.despues=ur.r1;ur.anade=ur.triangulo;function HA(n){if(yt==="editor"&&Tt("#edi")&&ur[n])return ur[n]();if(n=UC[n]||n,n==="sinmando"){yt==="menu"&&ys();return}if(n==="conectado"){Fe("\u{1F3AE} Mando conectado","#8cff2e"),cl=!0,lr();return}if(n==="desconectado")return Fe("\u{1F3AE} Mando desconectado","#ffc21a"),Mh();if(n==="mudo")return Di("mute");if(n==="pantalla")return Bh();if(Sh()){if(_h){(n==="escape"||n==="enter")&&Di("ayuda");return}let t=or(),e=t[Un];if(/^(arriba|abajo|izq|der)$/.test(n))return cl=!0,/izq|der/.test(n)&&e?.dataset.f?Mp(e.dataset.f,n==="der"?1:-1):(Un+=/arriba|izq/.test(n)?-1:1,za()),lr();if(/^(ok|enter|espacio)$/.test(n)){let i=cl||n==="ok"?e:t.find(s=>s.classList.contains("big"));return i?i.dataset.f?(Mp(i.dataset.f,1),lr()):Di(i.dataset.a):void 0}if(/^(o|escape|borra)$/.test(n)){xp&&Di(xp);return}n==="pausa"&&(Ke?dl():t.find(i=>i.classList.contains("big"))?.click());return}if(yt==="obra"){/^(ok|enter|espacio|o)$/.test(n)&&DC();return}if(yt==="result"){Rn.t>.55&&/^(ok|enter|espacio|o|reinicia|borra)$/.test(n)&&yl();return}/^(o|reinicia|borra)$/.test(n)?Lp():/^(control|enter)$/.test(n)?UA():/^(pausa|escape)$/.test(n)?Mh():n==="camara"&&Di("camara")}Vg(Tt("#vol"),Tt("#pomo"),Tt("#tb"),()=>er());Tt("#tx").addEventListener("click",()=>Uf("reinicia"));Tt("#tp").addEventListener("click",()=>Uf("pausa"));document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("visibilitychange",()=>{document.hidden?Mh():$&&Bp()});async function zA(){if(!(!gh||!/^https?:$/.test(location.protocol)||yt!=="menu"))try{let n=(await(await fetch("version.json?"+Date.now(),{cache:"no-store"})).json()).juego;if(!/^[0-9a-f]{8}$/.test(n)||n===gh||sessionStorage.getItem("ca.ver")===n||yt!=="menu")return;sessionStorage.setItem("ca.ver",n);let t=new URL(location.href);t.searchParams.set("v",n),location.replace(t)}catch{}}setTimeout(zA,1500);setInterval(zA,6e4);var Ml=!1,ar=0,Pp=0,fh=0,ap=!1,op=1,lp=0,cp=0,up=0,Wr={steer:0,gas:1,brake:0};var bn={hit:0,lado:0,cae:0},hp={steer:0,gas:0,brake:.35,digital:!1};function dp(n,t){let e=ht.fell;ht.recoloca=0,Fu(se,ht,n,t),ht.hit>bn.hit&&(bn.hit=ht.hit,bn.lado=ht.raspaLado),ht.landed>bn.cae&&(bn.cae=ht.landed),(ht.fell!==e||ht.recoloca)&&(Ja(),yt==="run"&&ht.fell!==e&&ts(900,.3,.25,200))}function OC(n){if(yt==="count"){let t=Math.ceil(al/.8);al-=n;let e=Math.ceil(al/.8);al<=0?(yt="run",xh(Tt("#count"),""),an(880,.45),Fe("\xA1YA!","#8cff2e",550)):e!==t&&e>0&&(xh(Tt("#count"),e),an(440,.16))}else if(yt==="run"){let t=hr();if(Ml&&(Wr=Ta(se,ht,gp)),dp(Ml?Wr:Li,n),t.fuel>0&&(t.fuel-=n)<=0&&(t.fuel=0,Fe("\u26FD Sin gasolina","#ffc21a",2300,"Acaba esta vuelta: es la \xFAltima"),an(160,.6,"sawtooth",.25)),hh+=n,hh>=1/30){hh-=1/30;let e=ht.p,i=ht.q,s=Math.round;Ah.push([s(e[0]*100)/100,s(e[1]*100)/100,s(e[2]*100)/100,s(i[0]*1e3)/1e3,s(i[1]*1e3)/1e3,s(i[2]*1e3)/1e3,s(i[3]*1e3)/1e3])}if(sr<se.cps.length&&ht.sTot>=se.cps[sr]){let e=Ch(),i=Math.round(ht.t*100)/100,s=e.cp&&e.cp.length===se.cps.length?e.cp[sr]:null,r=s==null?null:i-s;r!=null&&(Pp=r),ml.push(i),xs={s:se.cps[sr],d:Ni(ht.d,-6,6),v:Math.max(18,ht.vel)},bp("CONTROL "+(sr+1),r==null?Ze(i):mA(r),r==null?"#fff":r<=0?"#8cff2e":"#ff6b5e"),qf(sr,r==null||r<=0),sr++}ht.done&&Np("vuelta")}else if(yt==="result"){if(ht.vel>.5){ht.done=!1;let t=ht.t,e=ht.sTot;ht.sTot=0;let i=Ta(se,ht);hp.steer=i.steer,hp.brake=ht.vel>14?.35:0,dp(hp,n),ht.t=t,ht.sTot=e}}else yt==="menu"&&(Wr=Ta(se,ht,gp),dp(Wr,n),ht.done&&(ht=Nr(se),Ja()))}function GA(n){if(!(Ke||!se)){if(yt==="obra"&&RC(n),yt==="result"&&(Rn.t+=n,Rn.t>Rn.dura))return yl();if(/run|count|result|menu/.test(yt)){for(ph+=n;ph>=zs;)gl.p.copy(Qa.p),gl.q.copy(Qa.q),OC(zs),Ap(Qa),ph-=zs;HC(n)}}}var Qr=new k,sl=new k,fp=new k,Vr=new k,pp=[0,0,0,0],hA=0;function uh(n,t){if(yt==="run"&&(Wg(n,t),ui&&n>.3&&wn-hA>.12)){hA=wn;try{navigator.vibrate?.(Math.min(60,t*n*.4))}catch{}}}function HC(n){if(lp-=n,cp-=n,up-=n,Qr.fromArray(ht.n),sl.fromArray(ht.v),bn.hit>2?(We.sacude(Math.min(1.2,bn.hit/22)),lp<=0&&(kf(Math.min(1,bn.hit/25)),lp=.18,uh(Math.min(1,bn.hit/18),90+bn.hit*6)),Ms.chispa(Vr.fromArray(of(ht,-bn.lado*1.05,-.05,1.8)),Qr,sl,Math.min(3,bn.hit/6))):ht.raspa>.8&&ht.vel>15&&up<=0&&(up=.03,Ms.chispa(Vr.fromArray(of(ht,-ht.raspaLado*1.05,-.1+Math.random()*.3,Math.random()*3.6-1.8)),Qr,sl,.5),uh(.22,40)),bn.cae>4){let a=Math.min(1,bn.cae/24);if(We.sacude(a*.9),Qf(a),uh(a,160),a>.3)for(let o=0;o<4;o++)Ms.golpe(Vr.fromArray(af(ht,o)),Qr,sl,a)}bn.hit=bn.cae=0,ht.boostT>0&&!ap&&(Jf(),uh(.35,260)),ap=ht.boostT>0,ar=ap?1:Math.max(0,ar-n*2.2),ht.marcha!==op&&(ht.marcha>op&&ht.gas>.5&&(fh=1,Vf()),op=ht.marcha),fh=Math.max(0,fh-n*7);let t=Ni((ht.dr-.15)*1.2,0,1)*Ni(ht.vel/25,0,1),e=ht.gas>.6&&ht.vel<9&&yt==="run"?1-ht.vel/9:0,i=ht.brake>.1&&ht.vel>8?.5:0,s=0;for(let a=0;a<4;a++)pp[a]=ht.toca[a]?Math.max(ht.e.desl[a]?Math.max(t*(a<2?.6:1),i,.16):0,a>1?e*.8:0):0,s=Math.max(s,pp[a]);ht.chirria=ht.air?0:s*1.15;let r=cp<=0;s>.05&&fp.fromArray(ht.l);for(let a=0;a<4;a++){let o=pp[a];if(o<.05){Ms.marca(a,Vr,Qr,fp,0,0);continue}Vr.fromArray(af(ht,a)),Ms.marca(a,Vr,Qr,fp,o,a<2?.13:.16),r&&o>.22&&Ms.humo(Vr,sl,Qr,Math.min(1,o*1.1))}r&&(cp=1/48)}var zC=[],Jr={comp:null,delta:0,vel:0,brake:0,boost:0,dr:0},yn={vel:0,turbo:0,velo:0,golpe:0,t:0,coche:null};function fl(n,t){if(yt==="editor")return wn+=n,zt.plano.paso(n,AC()),yn.vel=yn.turbo=yn.velo=yn.golpe=0,yn.coche=null,yn.t=wn,yn.escena=zt.plano.es,ae.dibuja(zt.plano.cam,yn);if(yn.escena=null,!se)return;wn+=n,dh+=Ni(hi-dh,-n*4.2,n*4.2),ol=Math.max(0,ol-n*1.6);let e=yt==="run"||yt==="menu",i=yt==="obra";el.lerpVectors(gl.p,Qa.p,t),lh.slerpQuaternions(gl.q,Qa.q,t),Ri.root.position.copy(el),Ri.root.quaternion.copy(lh),i?(ze.fase==="sube"||ze.fase==="remata"?We.obra(n,se,Math.min(ze.s,se.length-60),wn):ze.fase==="paseo"?We.dron(n,se,ze.s,wn,{alto:24,atras:70}):We.general(n,vA,wn),We.lado(Sh()&&innerWidth>innerHeight?.55:0)):/ready|podio|final/.test(yt)?(We.escaparate(n,el,lh,ht,wn),We.lado(1)):(We.carrera(n,el,lh,ht,se,ar),We.lado(yt==="menu"?.75:0));let s=!i&&!(We.modo===1&&/run|count|result/.test(yt));Ri.root.visible=s,Ri.detalle(/ready|podio|final/.test(yt)),Ht.uNorte.value.fromArray(ht.q2.n),s&&(Jr.comp=ht.comp,Jr.delta=yt==="ready"?Math.sin(wn*.8)*.35:ht.delta,Jr.vel=e||yt==="result"?ht.vel:0,Jr.brake=yt==="menu"?Wr.brake:yt==="result"?.4:yt==="run"?Ml?Wr.brake:Li.brake:0,Jr.boost=Math.max(ar,fh*.45),Jr.dr=ht.dr,Ri.mueve(Jr,n,wn));let r=yt==="run"?iC():zC,a=Math.floor(ht.t*30);for(let l=0;l<2;l++){let c=_p[l],u=r[l],d=u&&u[0];if(!(c.root.visible=!!d&&a<d.length))continue;let h=d[a],p=d[Math.min(d.length-1,a+1)],g=ht.t*30-a;c.root.position.set(ep(h[0],p[0],g),ep(h[1],p[1],g),ep(h[2],p[2],g)),c.root.quaternion.set(h[3],h[4],h[5],h[6]).slerp(eC.set(p[3],p[4],p[5],p[6]),g),c.mat.uniforms.a.value=Ni((c.root.position.distanceTo(el)-2)/7,.1,1),c.col!==u[1]&&c.color(c.col=u[1])}Ms.paso(Ke?0:n,ae.h);let o=ht.vel/91;yn.vel=e?Math.max(0,o-.42)*.95+ar*.45:0,yn.turbo=e?ar:0,yn.velo=dh,yn.golpe=ol*ol,yn.t=wn,yn.coche=s?Ri.root:null,s||(Ht.uCocheN.value=0),ae.dibuja(We.c,yn)}var kA=()=>{Tt("#meds").style.display=Tt("#rivalt").style.display=$?.prueba&&Yt.casa.t>=99?"none":"";let n=Tt("#recor");n.style.display=me&&!$?.prueba&&$?.m?.lider>=0?"":"none",me&&(n.firstChild.innerHTML=`\u{1F3C6} ${Ze(me.t)} <small>${ge(me.name)}</small>`)},yh={},mp=(n,t)=>{yh[n]!==t&&(yh[n]=t,Tt(n).textContent=t)},GC=(n,t)=>{let e=n+"~";yh[e]!==t&&(yh[e]=t,Tt(n).style.transform=t)};function kC(){let n=Al(),t=Ch();Tt("#hud").style.setProperty("--jug",Fi(n.num)),Tt("#nom").textContent=n.nombre,Tt("#mapa div").innerHTML=`<small>${$.prueba?"Prueba":`Mapa ${$.n} de ${$.mapas}`}</small>${ge(Yt.nombre)}`,kA(),Tt("#rivalt div").innerHTML=`<small>A batir</small> ${Ze(t.t)} <small>${ge(t.nombre)}</small>`;let e=hr().best,i=e==null?4:Yt.oro.findIndex(r=>e<=r[1]),s=Yt.oro.slice(0,i<0?4:i).slice(-2);Tt("#meds div").textContent=s.length?s.map(r=>r[0]+" "+Ze(r[1])).join("  "):"\u{1F48E} \xA1Todas las medallas!",VA(),Ih(1)}var QA=n=>n<=0?"":n<10?"low":n/$.gasolina<.35?"med":"",vs=null;function VA(){if($.prueba){Tt("#tabla").innerHTML="",vs=null;return}let n=Qo($),t=$.m.cur,e=innerHeight<520||innerHeight>innerWidth?4:8,i=n;n.length>e&&(i=n.indexOf(t)<e?n.slice(0,e):[...n.slice(0,e-1),t]),Tt("#tabla").innerHTML=i.map(s=>{let r=$.jug[s],a=$.m.j[s];return`<div class="tf${s===t?" yo":""}${a.fuel<=0?" no":""}"><div><span>${a.best==null?"\xB7":n.indexOf(s)+1}</span><em style="color:${Fi(r.num)}">${s===$.m.lider?"\u{1F451} ":""}${ge(r.nombre)}</em><b>${Ze(a.best)}</b></div><u class="${QA(a.fuel)}"><i data-g="${s}" style="transform:scaleX(${(a.fuel/$.gasolina).toFixed(4)})"></i></u></div>`}).join(""),vs=Tt(`[data-g="${t}"]`)}function Ih(){if(!$?.m||$.m.cur<0||!/run|count|result/.test(yt))return;let n=hr();if(mp("#time",Ze(yt==="count"?0:ht.t)),mp("#kmh",String(Math.round(ht.vel*3.6))),mp("#mar",yt!=="count"&&ht.vel>2?ht.marcha+"\xAA":"N"),GC("#rpm i",`scaleX(${Ni(yt==="count"?Li.gas*.6:ht.rpm,.04,1).toFixed(2)})`),vs){let t=`scaleX(${(n.fuel/$.gasolina).toFixed(4)})`,e=QA(n.fuel);vs.k!==t&&(vs.style.transform=vs.k=t),vs.c!==e&&(vs.parentNode.className=vs.c=e)}}function JA(){yt==="run"&&!Ke?nr({v:ht.vel,gas:Ml?Wr.gas:Li.gas,marcha:ht.marcha,aire:ht.air,chirria:ht.chirria||0,raspa:ht.raspa,cambio:ht.cambio,turbo:ht.boostT,rpm:ht.rpm}):yt==="count"&&!Ke?nr({v:0,gas:Li.gas,marcha:1,aire:!1,chirria:0,raspa:0,parado:!0}):nr(null),ir.state=yt==="editor"?"menu":yt,ir.paused=Ke,ir.v=yt==="run"?ht.vel:0,ir.turbo=ar,ir.on=dt.music,ir.obra=ze&&yt==="obra"?ze.fase==="sube"?ze.s/se.length:ze.fase==="busca"?0:1:0,ir.delante=yt==="result"?!!Rn?.x?.lider:Pp<=0,jf(ir)}var ir={},ka=0,ph=0,WA=!1,dA=0,QC=/[?&]diag/.test(location.search),fA=0;function KA(n){requestAnimationFrame(KA),XA++;let t=performance.now();if(WA){ka=n;return}let e=ka?(n-ka)/1e3:1/60;ka=n;let i=Jg(Math.min(.1,e));Li.steer=fe.steer,Li.gas=fe.gas,Li.brake=fe.brake,Li.digital=fe.digital;for(let r=0;r<i.length;r++)HA(i[r]);if(_h&&SC(Math.min(.1,e)),!se)return;let s=Ga.suaviza(e);if(dt.quality==="auto"&&!document.hidden&&e<.25){let r=Ga.vigila(e,ae,yt!=="run"),a=/run|count/.test(yt);r===2?(ae.calidad(AA(),a),pl("ca.cal",ae.nivel)):r&&ae.nivel+r>=0&&ae.nivel+r<=3&&(r<0||!pA)&&(r>0&&(pA=!0),ae.escala=1,ae.calidad(ae.nivel+r,a),pl("ca.cal",ae.nivel)),a||ae.alDia()}if(GA(s),yt==="run"&&!Ke){let r=hr().fuel;r>0&&r<10&&(dA-=s)<=0&&(an(990,.08,"square",.1),dA=Math.max(.25,r/10))}JA(),Ih(),fl(Ke?0:s,Ke?1:ph/zs),wp=performance.now()-t,QC&&(fA+=e)>.5&&(fA=0,Tt("#diag").textContent=`${Ga.fps.toFixed(0)} fps \xB7 refresco ${(1/Ga.T).toFixed(0)} Hz \xB7 gr\xE1fica ${ae.gpu?ae.gpu.toFixed(1)+" ms":"sin medir"} \xB7 procesador ${wp.toFixed(1)} ms
calidad ${ae.nivel} \xB7 nitidez ${ae.escala.toFixed(2)} \xB7 ${ae.w}\xD7${ae.h}
${ae.r.info.render.calls} dibujos \xB7 ${(ae.r.info.render.triangles/1e3).toFixed(0)}k tri\xE1ngulos
${rl.slice(0,70)}`)}var pA=!1,XA=0,wp=0;async function VC(){Sp();let n=await wh(dt.modo==="azar"?"f"+Math.floor(Math.random()*Pr.length):xl().clave);await dr(n),hi=0,ys(),wC(),requestAnimationFrame(KA)}window.__ca={get state(){return yt},get P(){return $},get car(){return ht},get tr(){return se},get mapa(){return Yt},get record(){return me},get nivel(){return ae.nivel},get obra(){return ze},get fin(){return Rn},get reinicios(){return MA},get cuadros(){return XA},get cpu(){return wp},get paused(){return Ke},get ed(){return zt},get sombras(){return _p.filter(n=>n.root.visible).length},AR:Ou,action:Di,suceso:HA,cfg:dt,inp:Li,ent:fe,scene:ae.es,cam:We,renderer:ae.r,M:ae,U:Ht,A:tp,ritmo:Ga,menu:ys,stop(n=!0){WA=n},auto(n){Ml=n},quality(n){dt.quality=n,Sp()},manda(n){Object.assign(Li,n)},prisa(n=!0){PA=n},async mapaFijo(n){Se++;let t=await yA(n);return await dr(t),yt==="menu"&&Eh(),t.nombre},async azar(n,t){return await Ip(n,t),Yt.nombre},dibuja:()=>fl(1/60,1),run(n,t=!0){let e=Math.max(1,Math.round(n*60));for(let i=0;i<e;i++)if(kr.t+=1/60,GA(1/60),JA(),e-i<150){let s=ae.dibuja;ae.dibuja=()=>{},fl(1/60,1),ae.dibuja=s}Ih(1),t&&fl(1/60,1)}};VC().catch(n=>{let t=Tt("#over .sub");throw t&&(t.textContent="El juego no ha podido arrancar ("+(n?.message||"error")+"). Recarga la p\xE1gina."),n});})();
