(()=>{var dx=Object.defineProperty;var jp=(n,t)=>{for(var e in t)dx(n,e,{get:t[e],enumerable:!0})};var Lm=0,fd=1,Nm=2;var Cr=1,Fm=2,va=3,zi=0,cn=1,_e=2,_r=0,Ns=1,Wn=2,pd=3,md=4,Pm=5;var Sr=100,Um=101,Om=102,Hm=103,zm=104,Gm=200,km=201,Qm=202,Vm=203,gd=204,Ad=205,Jm=206,Wm=207,Km=208,Xm=209,qm=210,Ym=211,jm=212,Zm=213,$m=214,$l=0,tc=1,ec=2,Ss=3,nc=4,ic=5,sc=6,rc=7,xd=0,t0=1,e0=2,ii=0,vd=1,Md=2,yd=3,bd=4,wd=5,Cd=6,_d=7;var Sd=300,cs=301,Fs=302,Co=303,_o=304,ha=1e3,Fi=1001,ac=1002,Ue=1003,Lc=1004;var Ed=1005;var Je=1006,n0=1007;var us=1008;var On=1009,Bd=1010,Td=1011,Ma=1012,Nc=1013,vi=1014,Kn=1015,Ln=1016,Fc=1017,Pc=1018,Er=1020,Id=35902,So=35899,Rd=1021,Eo=1022,Xn=1023,Ui=1026,Gi=1027,Uc=1028,Oc=1029,Ps=1030,Hc=1031;var zc=1033,Bo=33776,To=33777,Io=33778,Ro=33779,Gc=35840,kc=35841,Qc=35842,Vc=35843,Jc=36196,Wc=37492,Kc=37496,Xc=37488,qc=37489,Do=37490,Yc=37491,jc=37808,Zc=37809,$c=37810,tu=37811,eu=37812,nu=37813,iu=37814,su=37815,ru=37816,au=37817,ou=37818,lu=37819,cu=37820,uu=37821,hu=36492,du=36494,fu=36495,pu=36283,mu=36284,Lo=36285,gu=36286;var ro=2300,oc=2301,jl=2302,rd=2303,ad=2400,od=2401,ld=2402;var i0=3200;var Dd=0,s0=1,hs="",dn="srgb",ao="srgb-linear",oo="linear",xe="srgb";var Zl=7680;var r0=519,a0=512,o0=513,l0=514,Ld=515,c0=516,u0=517,Nd=518,Fd=519,Pd=35044,ya=35048;var Ud="300 es",ei=2e3,da=2001;function fx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var px={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(px.Float16Array=Float16Array);function mx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h0(){let n=lo("canvas");return n.style.display="block",n}var Zp={},fa=null;function co(...n){let t="THREE."+n.shift();fa?fa("log",t,...n):console.log(t,...n)}function d0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function kt(...n){n=d0(n);let t="THREE."+n.shift();if(fa)fa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=d0(n);let t="THREE."+n.shift();if(fa)fa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Pi(...n){let t=n.join(" ");t in Zp||(Zp[t]=!0,kt(...n))}function f0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var p0={[$l]:$l,[ec]:sc,[nc]:nc,[Ss]:ic,[tc]:tc,[sc]:ec,[rc]:rc,[ic]:Ss},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nh=Math.PI/180,lc=180/Math.PI;function Br(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function gx(n,t){return(n%t+t)%t}function Fh(n,t,e){return(1-e)*n+e*t}function Au(n){return Math.pow(2,Math.floor(Math.log2(n)))}function xu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function m0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function g0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var qt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*x;p<0&&(h=-h,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),_=Math.sin(v);m=Math.sin(m*v)/_,o=Math.sin(o*v)/_,l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+x*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*d+l*f-c*h,t[e+1]=l*g+u*h+c*d-o*f,t[e+2]=c*g+u*f+o*h-l*d,t[e+3]=u*g-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($p.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($p.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ph.copy(this).projectOnVector(t),this.sub(Ph)}reflect(t){return this.sub(Ph.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ph=new z,$p=new je,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],x=s[0],p=s[3],m=s[6],v=s[1],_=s[4],b=s[7],S=s[2],M=s[5],A=s[8];return r[0]=a*x+o*v+l*S,r[3]=a*p+o*_+l*M,r[6]=a*m+o*b+l*A,r[1]=c*x+u*v+d*S,r[4]=c*p+u*_+d*M,r[7]=c*m+u*b+d*A,r[2]=h*x+f*v+g*S,r[5]=h*p+f*_+g*M,r[8]=h*m+f*b+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=e*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uh.makeScale(t,e)),this}rotate(t){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uh.makeRotation(-t)),this}translate(t,e){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uh=new Xt,tm=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),em=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ax(){let n={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=ua(s.r),s.g=ua(s.g),s.b=ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ao]:{primaries:t,whitePoint:i,transfer:oo,toXYZ:tm,fromXYZ:em,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:tm,fromXYZ:em,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}var he=Ax();function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Yr,cc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Yr===void 0&&(Yr=lo("canvas")),Yr.width=t.width,Yr.height=t.height;let s=Yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Yr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ss(e[i]/255)*255):e[i]=ss(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xx=0,pa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oh(s[a].image)):r.push(Oh(s[a]))}else r=Oh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Oh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var vx=0,Hh=new z,In=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Fi,s=Fi,r=Je,a=us,o=Xn,l=On,c=n.DEFAULT_ANISOTROPY,u=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=Br(),this.name="",this.source=new pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Sd;In.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(f+1)/2,S=(m+1)/2,M=(u+h)/4,A=(d+x)/4,y=(g+p)/4;return _>b&&_>S?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=A/i):b>S?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=y/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=A/r,s=y/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uc=class extends Oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new pa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends uc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},uo=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,d,h,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,d,h,f,g,x,p)}set(t,e,i,s,r,a,o,l,c,u,d,h,f,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/jr.setFromMatrixColumn(t,0).length(),r=1/jr.setFromMatrixColumn(t,1).length(),a=1/jr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,g=o*u,x=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,g=c*u,x=c*d;e[0]=h+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,g=c*u,x=c*d;e[0]=h-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,g=o*u,x=o*d;e[0]=l*u,e[4]=g*c-f,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-h*d,e[8]=g*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+g,e[10]=h-x*d}else if(t.order==="XZY"){let h=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=a*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mx,t,yx)}lookAt(t,e,i){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),bs.crossVectors(i,kn),bs.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),bs.crossVectors(i,kn)),bs.normalize(),yl.crossVectors(kn,bs),s[0]=bs.x,s[4]=yl.x,s[8]=kn.x,s[1]=bs.y,s[5]=yl.y,s[9]=kn.y,s[2]=bs.z,s[6]=yl.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],_=i[7],b=i[11],S=i[15],M=s[0],A=s[4],y=s[8],I=s[12],B=s[1],F=s[5],O=s[9],E=s[13],D=s[2],R=s[6],U=s[10],P=s[14],k=s[3],L=s[7],K=s[11],it=s[15];return r[0]=a*M+o*B+l*D+c*k,r[4]=a*A+o*F+l*R+c*L,r[8]=a*y+o*O+l*U+c*K,r[12]=a*I+o*E+l*P+c*it,r[1]=u*M+d*B+h*D+f*k,r[5]=u*A+d*F+h*R+f*L,r[9]=u*y+d*O+h*U+f*K,r[13]=u*I+d*E+h*P+f*it,r[2]=g*M+x*B+p*D+m*k,r[6]=g*A+x*F+p*R+m*L,r[10]=g*y+x*O+p*U+m*K,r[14]=g*I+x*E+p*P+m*it,r[3]=v*M+_*B+b*D+S*k,r[7]=v*A+_*F+b*R+S*L,r[11]=v*y+_*O+b*U+S*K,r[15]=v*I+_*E+b*P+S*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15],v=l*f-c*h,_=o*f-c*d,b=o*h-l*d,S=a*f-c*u,M=a*h-l*u,A=a*d-o*u;return e*(x*v-p*_+m*b)-i*(g*v-p*S+m*M)+s*(g*_-x*S+m*A)-r*(g*b-x*M+p*A)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=e*o-i*a,_=e*l-s*a,b=e*c-r*a,S=i*l-s*o,M=i*c-r*o,A=s*c-r*l,y=u*x-d*g,I=u*p-h*g,B=u*m-f*g,F=d*p-h*x,O=d*m-f*x,E=h*m-f*p,D=v*E-_*O+b*F+S*B-M*I+A*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/D;return t[0]=(o*E-l*O+c*F)*R,t[1]=(s*O-i*E-r*F)*R,t[2]=(x*A-p*M+m*S)*R,t[3]=(h*M-d*A-f*S)*R,t[4]=(l*B-a*E-c*I)*R,t[5]=(e*E-s*B+r*I)*R,t[6]=(p*b-g*A-m*_)*R,t[7]=(u*A-h*b+f*_)*R,t[8]=(a*O-o*B+c*y)*R,t[9]=(i*B-e*O-r*y)*R,t[10]=(g*M-x*b+m*v)*R,t[11]=(d*b-u*M-f*v)*R,t[12]=(o*I-a*F-l*y)*R,t[13]=(e*F-i*I+s*y)*R,t[14]=(x*_-g*S-p*v)*R,t[15]=(u*S-d*_+h*v)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,x=a*u,p=a*d,m=o*d,v=l*c,_=l*u,b=l*d,S=i.x,M=i.y,A=i.z;return s[0]=(1-(x+m))*S,s[1]=(f+b)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(f-b)*M,s[5]=(1-(h+m))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(g+_)*A,s[9]=(p-v)*A,s[10]=(1-(h+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=jr.set(s[0],s[1],s[2]).length(),o=jr.set(s[4],s[5],s[6]).length(),l=jr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,u=1/o,d=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,e.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ei,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===ei)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===da)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ei,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),f=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===ei)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===da)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},jr=new z,hi=new $t,Mx=new z(0,0,0),yx=new z(1,1,1),bs=new z,yl=new z,kn=new z,nm=new $t,im=new je,Vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return im.setFromEuler(this),this.setFromQuaternion(im,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bx=0,sm=new z,Zr=new je,$i=new $t,bl=new z,Za=new z,wx=new z,Cx=new je,rm=new z(1,0,0),am=new z(0,1,0),om=new z(0,0,1),lm={type:"added"},_x={type:"removed"},$r={type:"childadded",child:null},zh={type:"childremoved",child:null},Gh=!0,kh=!0,Rn=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Vn,i=new je,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Xt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Gh,this.matrixWorldAutoUpdate=kh,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.premultiply(Zr),this}rotateX(t){return this.rotateOnAxis(rm,t)}rotateY(t){return this.rotateOnAxis(am,t)}rotateZ(t){return this.rotateOnAxis(om,t)}translateOnAxis(t,e){return sm.copy(t).applyQuaternion(this.quaternion),this.position.add(sm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rm,t)}translateY(t){return this.translateOnAxis(am,t)}translateZ(t){return this.translateOnAxis(om,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bl.copy(t):bl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Za,bl,this.up):$i.lookAt(bl,Za,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix($i),this.quaternion.premultiply(Zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lm),$r.child=t,this.dispatchEvent($r),$r.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_x),zh.child=t,this.dispatchEvent(zh),zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lm),$r.child=t,this.dispatchEvent($r),$r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,t,wx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,Cx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kh=t}};Rn.DEFAULT_UP=new z(0,1,0);var nn=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sx={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new nn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function Qh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=gx(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Qh(a,r,t+1/3),this.g=Qh(a,r,t),this.b=Qh(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let i=A0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=ua(t.r),this.g=ua(t.g),this.b=ua(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return he.workingToColorSpace(bn.copy(this),t),Math.round(de(bn.r*255,0,255))*65536+Math.round(de(bn.g*255,0,255))*256+Math.round(de(bn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(bn.copy(this),e);let i=bn.r,s=bn.g,r=bn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=dn){he.workingToColorSpace(bn.copy(this),t);let e=bn.r,i=bn.g,s=bn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Ar),di.s===0&&(di.h=Ar.h),Ar.s===0&&(Ar.h=di.h);let i=Fh(di.h,Ar.h,e),s=Fh(di.s,Ar.s,e),r=Fh(di.l,Ar.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Bt;Bt.NAMES=A0;var ni=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fi=new z,ts=new z,Vh=new z,es=new z,ta=new z,ea=new z,cm=new z,Jh=new z,Wh=new z,Kh=new z,Xh=new ye,qh=new ye,Yh=new ye,fo=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){fi.subVectors(s,e),ts.subVectors(i,e),Vh.subVectors(t,e);let a=fi.dot(fi),o=fi.dot(ts),l=fi.dot(Vh),c=ts.dot(ts),u=ts.dot(Vh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(a,es.y),l.addScaledVector(o,es.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Xh.setScalar(0),qh.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(t,e),qh.fromBufferAttribute(t,i),Yh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xh,r.x),a.addScaledVector(qh,r.y),a.addScaledVector(Yh,r.z),a}static isFrontFacing(t,e,i,s){return fi.subVectors(i,e),ts.subVectors(t,e),fi.cross(ts).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),fi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ta.subVectors(s,i),ea.subVectors(r,i),Jh.subVectors(t,i);let l=ta.dot(Jh),c=ea.dot(Jh);if(l<=0&&c<=0)return e.copy(i);Wh.subVectors(t,s);let u=ta.dot(Wh),d=ea.dot(Wh);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(ta,a);Kh.subVectors(t,r);let f=ta.dot(Kh),g=ea.dot(Kh);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ea,o);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return cm.subVectors(r,s),o=(d-u)/(d-u+(f-g)),e.copy(s).addScaledVector(cm,o);let m=1/(p+x+h);return a=x*m,o=h*m,e.copy(i).addScaledVector(ta,a).addScaledVector(ea,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wl.copy(i.boundingBox)),wl.applyMatrix4(t.matrixWorld),this.union(wl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter($a),Cl.subVectors(this.max,$a),na.subVectors(t.a,$a),ia.subVectors(t.b,$a),sa.subVectors(t.c,$a),!jh(Ex,na,ia,sa,Cl)))return!1;ws.subVectors(ia,na),Cs.subVectors(sa,ia),xr.subVectors(na,sa);let e=[0,-ws.z,ws.y,0,-Cs.z,Cs.y,0,-xr.z,xr.y,ws.z,0,-ws.x,Cs.z,0,-Cs.x,xr.z,0,-xr.x,-ws.y,ws.x,0,-Cs.y,Cs.x,0,-xr.y,xr.x,0];return jh(e,na,ia,sa,Cl)?(_l.crossVectors(ws,Cs),e=[_l.x,_l.y,_l.z],jh(e,na,ia,sa,Cl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new z,new z,new z,new z,new z,new z,new z,new z],pi=new z,wl=new Hi,na=new z,ia=new z,sa=new z,ws=new z,Cs=new z,xr=new z,$a=new z,Cl=new z,_l=new z,vr=new z,Ex=[1,0,0,0,1,0,0,0,1];function jh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){vr.fromArray(n,r);let o=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),l=t.dot(vr),c=e.dot(vr),u=i.dot(vr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ye=new z,Sl=new qt,Bx=0,pe=class extends Oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pd,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=t!==void 0?xu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sl.fromBufferAttribute(this,e),Sl.applyMatrix3(t),this.setXY(e,Sl.x,Sl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):m0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):g0(t,this.array)}};var po=class extends pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var mo=class extends pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ve=class extends pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tx=new Hi,to=new z,Zh=new z,Un=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;to.subVectors(t,this.center);let e=to.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(to,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(to.copy(t.center).add(Zh)),this.expandByPoint(to.copy(t.center).sub(Zh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ix=0,ti=new $t,$h=new Rn,ra=new z,Qn=new Hi,eo=new Hi,Li=new z,El=new z,Bl=new z,be=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fx(t)?mo:po)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,i){return ti.makeTranslation(t,e,i),this.applyMatrix4(ti),this}scale(t,e,i){return ti.makeScale(t,e,i),this.applyMatrix4(ti),this}lookAt(t){return $h.lookAt(t),$h.updateMatrix(),this.applyMatrix4($h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(El.addVectors(this.boundingBox.min,Qn.min),Bl.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(El),this.boundingBox.expandByPoint(Bl)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(El.addVectors(Qn.min,eo.min),Bl.addVectors(Qn.max,eo.max),Qn.expandByPoint(El),Qn.expandByPoint(Bl)):(Qn.expandByPoint(eo.min),Qn.expandByPoint(eo.max))}Qn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Li.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Li.fromBufferAttribute(o,c),l&&(ra.fromBufferAttribute(t,c),Li.add(ra)),s=Math.max(s,i.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new z,l[I]=new z;let u=new z,d=new z,h=new z,f=new qt,g=new qt,x=new qt,p=new z,m=new z;function v(I,B,F){c[I]=c[B]=c[F]=1,u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,B),h.fromBufferAttribute(i,F),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,B),x.fromBufferAttribute(r,F),d.sub(u),h.sub(u),g.sub(f),x.sub(f);let O=1/(g.x*x.y-x.x*g.y);isFinite(O)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(O),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(O),o[I].add(p),o[B].add(p),o[F].add(p),l[I].add(m),l[B].add(m),l[F].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,B=_.length;I<B;++I){let F=_[I],O=F.start,E=F.count;for(let D=O,R=Math.min(t.count,O+E);D<R;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new z,S=new z,M=new z,A=new z;function y(I){M.fromBufferAttribute(s,I),A.copy(M);let B=o[I];b.copy(B),b.sub(M.multiplyScalar(M.dot(B))).normalize(),b.lengthSq()===0&&(Math.abs(A.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(A,b).normalize()),S.crossVectors(A,B);let O=S.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,O)}for(let I=0,B=i.count;I<B;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(t)for(let h=0,f=t.count;h<f;h+=3){let g=t.getX(h+0),x=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Li.fromBufferAttribute(t,e),Li.normalize(),t.setXYZ(e,Li.x,Li.y,Li.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let m=0;m<u;m++)h[g++]=c[f++]}return new pe(h,u,d)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ga=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pd,this.updateRanges=[],this.version=0,this.uuid=Br()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=um(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=um(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function um(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Br()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Tn=new z,Es=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?xu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):m0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):g0(t,this.data.array)}},td=new z,Rx=new z,Dx=new Xt,mi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=td.subVectors(i,e).cross(Rx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(td),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dx.getNormalMatrix(t),s=this.coplanarPoint(td).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lx=0,rs=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Ns,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gd,this.blendDst=Ad,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zl,this.stencilZFail=Zl,this.stencilZPass=Zl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var is=new z,ed=new z,Tl=new z,Il=new z,Aa=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ed.copy(t).add(e).multiplyScalar(.5),Tl.copy(e).sub(t).normalize(),Il.copy(this.origin).sub(ed);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Tl),o=Il.dot(this.direction),l=-Il.dot(Tl),c=Il.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ed).addScaledVector(Tl,h),f}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=i.x-a.x,v=i.y-a.y,_=i.z-a.z,b=Math.abs(l),S=Math.abs(c),M=Math.abs(u),A,y,I,B,F,O,E,D,R,U,P,k;if(b>=S&&b>=M?(I=l,O=d,R=g,k=m,l>=0?(A=c,y=u,B=h,F=f,E=x,D=p,U=v,P=_):(A=u,y=c,B=f,F=h,E=p,D=x,U=_,P=v)):S>=M?(I=c,O=h,R=x,k=v,c>=0?(A=u,y=l,B=f,F=d,E=p,D=g,U=_,P=m):(A=l,y=u,B=d,F=f,E=g,D=p,U=m,P=_)):(I=u,O=f,R=p,k=_,u>=0?(A=l,y=c,B=d,F=h,E=g,D=x,U=m,P=v):(A=c,y=l,B=h,F=d,E=x,D=g,U=v,P=m)),I===0)return null;let L=A/I,K=y/I,it=1/I,dt=B-L*O,_t=F-K*O,G=E-L*R,V=D-K*R,j=U-L*k,ot=P-K*k,Z=j*V-ot*G,rt=dt*ot-_t*j,Mt=G*_t-V*dt;if(s){if(Z<0||rt<0||Mt<0)return null}else if((Z<0||rt<0||Mt<0)&&(Z>0||rt>0||Mt>0))return null;let at=Z+rt+Mt;if(at===0)return null;let Ut=it*(Z*O+rt*R+Mt*k);return(at>0?Ut<0:Ut>0)?null:this.at(Ut/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gi=class extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hm=new $t,Mr=new Aa,Rl=new Un,dm=new z,Dl=new z,Ll=new z,Nl=new z,fm=new z,pm=new z,mm=new z,Fl=new qt,Pl=new qt,Ul=new qt,nd=new ye,Ol=new ye,gm=new z,Hl=new z,te=class extends Rn{constructor(t=new be,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ol.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(nd.fromBufferAttribute(a[c],e),o?Ol.addScaledVector(nd,d):Ol.addScaledVector(nd.sub(i),d))}i.add(Ol)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(r),Mr.copy(t.ray).recast(t.near),!(Rl.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(Rl,dm)===null||Mr.origin.distanceToSquared(dm)>(t.far-t.near)**2))&&(hm.copy(r).invert(),Mr.copy(t.ray).applyMatrix4(hm),!(i.boundingBox!==null&&Mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Mr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),_=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=v,S=_;b<S;b+=3){let M=o.getX(b),A=o.getX(b+1),y=o.getX(b+2);s=zl(this,m,t,i,c,u,d,M,A,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=o.getX(p),_=o.getX(p+1),b=o.getX(p+2);s=zl(this,a,t,i,c,u,d,v,_,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=v,S=_;b<S;b+=3){let M=b,A=b+1,y=b+2;s=zl(this,m,t,i,c,u,d,M,A,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,_=p+1,b=p+2;s=zl(this,a,t,i,c,u,d,v,_,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Nx(n,t,e,i,s,r,a,o){let l;if(t.side===cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===zi,o),l===null)return null;Hl.copy(o),Hl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Hl);return c<e.near||c>e.far?null:{distance:c,point:Hl.clone(),object:n}}function zl(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Dl),n.getVertexAttribute("position",l,Ll),n.getVertexAttribute("position",c,Nl);let u=Nx(n,t,e,i,Dl,Ll,Nl,gm);if(u){let d=new z;fo.getBarycoord(gm,Dl,Ll,Nl,d),s&&(n.getVertexAttribute("uv",o,Fl),n.getVertexAttribute("uv",l,Pl),n.getVertexAttribute("uv",c,Ul),u.uv=new qt().addScaledVector(Fl,d.x).addScaledVector(Pl,d.y).addScaledVector(Ul,d.z)),r&&(n.getVertexAttribute("uv1",o,Fl),n.getVertexAttribute("uv1",l,Pl),n.getVertexAttribute("uv1",c,Ul),u.uv1=new qt().addScaledVector(Fl,d.x).addScaledVector(Pl,d.y).addScaledVector(Ul,d.z)),a&&(n.getVertexAttribute("normal",o,fm),n.getVertexAttribute("normal",l,pm),n.getVertexAttribute("normal",c,mm),u.normal=new z().addScaledVector(fm,d.x).addScaledVector(pm,d.y).addScaledVector(mm,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};fo.getNormal(Dl,Ll,Nl,h.normal),u.face=h,u.barycoord=d}return u}var go=class extends In{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ue,u=Ue,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=class extends pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},aa=new $t,Am=new $t,Gl=[],xm=new Hi,Fx=new $t,no=new te,io=new Un,Bs=class extends te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,aa),xm.copy(t.boundingBox).applyMatrix4(aa),this.boundingBox.union(xm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,aa),io.copy(t.boundingSphere).applyMatrix4(aa),this.boundingSphere.union(io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),t.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,aa),Am.multiplyMatrices(i,aa),no.matrixWorld=Am,no.raycast(t,Gl);for(let a=0,o=Gl.length;a<o;a++){let l=Gl[a];l.instanceId=r,l.object=this,e.push(l)}Gl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new go(new Float32Array(s*this.count),s,this.count,Uc,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},yr=new Un,Px=new qt(.5,.5),kl=new z,Ts=class{constructor(t=new mi,e=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ei,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],_=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-a,f-u,m-g,S-v).normalize(),s[1].setComponents(c+a,f+u,m+g,S+v).normalize(),s[2].setComponents(c+o,f+d,m+x,S+_).normalize(),s[3].setComponents(c-o,f-d,m-x,S-_).normalize(),i)s[4].setComponents(l,h,p,b).normalize(),s[5].setComponents(c-l,f-h,m-p,S-b).normalize();else if(s[4].setComponents(c-l,f-h,m-p,S-b).normalize(),e===ei)s[5].setComponents(c+l,f+h,m+p,S+b).normalize();else if(e===da)s[5].setComponents(l,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(t){yr.center.set(0,0,0);let e=Px.distanceTo(t.center);return yr.radius=.7071067811865476+e,yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(kl.x=s.normal.x>0?t.max.x:t.min.x,kl.y=s.normal.y>0?t.max.y:t.min.y,kl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vm=new $t,dc=class n{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ts),i[s].setFromProjectionMatrix(vm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ts),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var xa=class extends rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fc=new z,pc=new z,Mm=new $t,so=new Aa,Ql=new Un,id=new z,ym=new z,mc=class extends Rn{constructor(t=new be,e=new xa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)fc.fromBufferAttribute(e,s-1),pc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=fc.distanceTo(pc);t.setAttribute("lineDistance",new Ve(i,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,t.ray.intersectsSphere(Ql)===!1)return;Mm.copy(s).invert(),so.copy(t.ray).applyMatrix4(Mm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=c){let m=u.getX(x),v=u.getX(x+1),_=Vl(this,t,so,l,m,v,x);_&&e.push(_)}if(this.isLineLoop){let x=u.getX(g-1),p=u.getX(f),m=Vl(this,t,so,l,x,p,g-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=c){let m=Vl(this,t,so,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Vl(this,t,so,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(fc.fromBufferAttribute(o,s),pc.fromBufferAttribute(o,r),e.distanceSqToSegment(fc,pc,id,ym)>i)return;id.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(id);if(!(c<t.near||c>t.far))return{distance:c,point:ym.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var bm=new z,wm=new z,Ao=class extends mc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)bm.fromBufferAttribute(e,s),wm.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+bm.distanceTo(wm);t.setAttribute("lineDistance",new Ve(i,1))}else kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gc=class extends rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cm=new $t,cd=new Aa,Jl=new Un,Wl=new z,xo=class extends Rn{constructor(t=new be,e=new gc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(s),Jl.radius+=r,t.ray.intersectsSphere(Jl)===!1)return;Cm.copy(s).invert(),cd.copy(t.ray).applyMatrix4(Cm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,x=f;g<x;g++){let p=c.getX(g);Wl.fromBufferAttribute(d,p),_m(Wl,p,l,s,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,x=f;g<x;g++)Wl.fromBufferAttribute(d,g),_m(Wl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _m(n,t,e,i,s,r,a){let o=cd.distanceSqToPoint(n);if(o<e){let l=new z;cd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var vo=class extends In{constructor(t=[],e=cs,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},br=class extends In{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class extends In{constructor(t,e,i=vi,s,r,a,o=Ue,l=Ue,c,u=Ui,d=1){if(u!==Ui&&u!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mo=class extends os{constructor(t,e=vi,i=cs,s,r,a=Ue,o=Ue,l,c=Ui){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yo=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ai=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(d,2));function g(x,p,m,v,_,b,S,M,A,y,I){let B=b/A,F=S/y,O=b/2,E=S/2,D=M/2,R=A+1,U=y+1,P=0,k=0,L=new z;for(let K=0;K<U;K++){let it=K*F-E;for(let dt=0;dt<R;dt++){let _t=dt*B-O;L[x]=_t*v,L[p]=it*_,L[m]=D,c.push(L.x,L.y,L.z),L[x]=0,L[p]=0,L[m]=M>0?1:-1,u.push(L.x,L.y,L.z),d.push(dt/A),d.push(1-K/y),P+=1}}for(let K=0;K<y;K++)for(let it=0;it<A;it++){let dt=h+it+R*K,_t=h+it+R*(K+1),G=h+(it+1)+R*(K+1),V=h+(it+1)+R*K;l.push(dt,_t,V),l.push(_t,G,V),k+=6}o.addGroup(f,k,I),f+=k,h+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var xi=class n extends be{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,x=[],p=i/2,m=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(f,2));function v(){let b=new z,S=new z,M=0,A=(e-t)/i;for(let y=0;y<=r;y++){let I=[],B=y/r,F=B*(e-t)+t;for(let O=0;O<=s;O++){let E=O/s,D=E*l+o,R=Math.sin(D),U=Math.cos(D);S.x=F*R,S.y=-B*i+p,S.z=F*U,d.push(S.x,S.y,S.z),b.set(R,A,U).normalize(),h.push(b.x,b.y,b.z),f.push(E,1-B),I.push(g++)}x.push(I)}for(let y=0;y<s;y++)for(let I=0;I<r;I++){let B=x[I][y],F=x[I+1][y],O=x[I+1][y+1],E=x[I][y+1];(t>0||I!==0)&&(u.push(B,F,E),M+=3),(e>0||I!==r-1)&&(u.push(F,O,E),M+=3)}c.addGroup(m,M,0),m+=M}function _(b){let S=g,M=new qt,A=new z,y=0,I=b===!0?t:e,B=b===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,p*B,0),h.push(0,B,0),f.push(.5,.5),g++;let F=g;for(let O=0;O<=s;O++){let D=O/s*l+o,R=Math.cos(D),U=Math.sin(D);A.x=I*U,A.y=p*B,A.z=I*R,d.push(A.x,A.y,A.z),h.push(0,B,0),M.x=R*.5+.5,M.y=U*.5*B+.5,f.push(M.x,M.y),g++}for(let O=0;O<s;O++){let E=S+O,D=F+O;b===!0?u.push(D,D+1,E):u.push(D+1,D,E),y+=3}c.addGroup(m,y,b===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Dn=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let v=m*h-a;for(let _=0;_<c;_++){let b=_*d-r;g.push(b,-v,0),x.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let _=v+c*m,b=v+c*(m+1),S=v+1+c*(m+1),M=v+1+c*m;f.push(_,b,M),f.push(b,S,M)}this.setIndex(f),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Tr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Sm(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Sm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function wn(n){let t={};for(let e=0;e<n.length;e++){let i=Tr(n[e]);for(let s in i)t[s]=i[s]}return t}function Sm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ux(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Od(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var x0={clone:Tr,merge:wn},Ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ve=class extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ox,this.fragmentShader=Hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=Ux(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ac=class extends ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xc=class extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vc=class extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function oa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Kl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Is=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mc=class extends Is{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ad,endingEnd:ad}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case od:r=t,o=2*e-i;break;case ld:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case od:a=t,l=2*i-e;break;case ld:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-h*p+2*h*x-h*g,v=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,_=(-1-f)*p+(1.5+f)*x+.5*g,b=f*p-f*x;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+v*a[c+S]+_*a[l+S]+b*a[d+S];return r}},yc=class extends Is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},bc=class extends Is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wc=class extends Is{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-e)/(s-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}let h=o*2,f=t-1;for(let g=0;g!==o;++g){let x=a[c+g],p=a[l+g],m=f*h+g*2,v=d[m],_=d[m+1],b=t*h+g*2,S=u[b],M=u[b+1],A=Gx(i,e,v,S,s);r[g]=v0(A,x,_,M,p)}return r}};function v0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function zx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Gx(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=v0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=zx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oa(e,this.TimeBufferType),this.values=oa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:oa(t.times,Array),values:oa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Kl(t.settings)&&(i.settings={inTangents:oa(t.settings.inTangents,Array),outTangents:oa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ro:e=this.InterpolantFactoryMethodDiscrete;break;case oc:e=this.InterpolantFactoryMethodLinear;break;case jl:e=this.InterpolantFactoryMethodSmooth;break;case rd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return jl;case this.InterpolantFactoryMethodBezier:return rd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Kl(this.settings)&&(Em(this.settings.inTangents,t),Em(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Kl(this.settings)&&(Bm(this.settings.inTangents,t),Bm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&mx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[h+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Em(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Bm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=oc;var Rs=class extends Jn{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=ro;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Cc.prototype.ValueTypeName="color";var _c=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};_c.prototype.ValueTypeName="number";var Sc=class extends Is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)je.slerpFlat(r,0,a,c-o,a,c,l);return r}},bo=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Jn{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=ro;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Ec.prototype.ValueTypeName="vector";var Bc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},M0=new Bc,Tc=class{constructor(t){this.manager=t!==void 0?t:M0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ic=class extends Rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var sd=new $t,Tm=new z,Im=new z,Rc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Tm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tm),Im.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Im),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){sd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(sd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===da||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(sd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xl=new z,ql=new je,Ni=new z,ls=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xl,ql,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,ql,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Xl,ql,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,ql,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_s=new z,Rm=new qt,Dm=new qt,fn=class extends ls{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lc*2*Math.atan(Math.tan(Nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,Rm,Dm),e.subVectors(Dm,Rm)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wr=class extends ls{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ud=class extends Rc{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends Ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new ud}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var la=-90,ca=1,Ls=class extends Rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(la,ca,t,e);s.layers=this.layers,this.add(s);let r=new fn(la,ca,t,e);r.layers=this.layers,this.add(r);let a=new fn(la,ca,t,e);a.layers=this.layers,this.add(a);let o=new fn(la,ca,t,e);o.layers=this.layers,this.add(o);let l=new fn(la,ca,t,e);l.layers=this.layers,this.add(l);let c=new fn(la,ca,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Dc=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hd="\\[\\]\\.:\\/",kx=new RegExp("["+Hd+"]","g"),zd="[^"+Hd+"]",Qx="[^"+Hd.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",zd),Jx=/(WCOD+)?/.source.replace("WCOD",Qx),Wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zd),Kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zd),Xx=new RegExp("^"+Vx+Jx+Wx+Kx+"$"),qx=["material","materials","bones","map"],Yl=["__proto__","constructor","prototype"],hd=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kx,"")}static parseTrackName(t){let e=Xx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);qx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yl.includes(i)||Yl.includes(e.objectIndex)||Yl.includes(s)||Yl.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=hd;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);var dd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Gd(n,t,e,i){let s=Yx(i);switch(e){case Rd:return n*t;case Uc:return n*t/s.components*s.byteLength;case Oc:return n*t/s.components*s.byteLength;case Ps:return n*t*2/s.components*s.byteLength;case Hc:return n*t*2/s.components*s.byteLength;case Eo:return n*t*3/s.components*s.byteLength;case Xn:return n*t*4/s.components*s.byteLength;case zc:return n*t*4/s.components*s.byteLength;case Bo:case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Io:case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kc:case Vc:return Math.max(n,16)*Math.max(t,8)/4;case Gc:case Qc:return Math.max(n,8)*Math.max(t,8)/2;case Jc:case Wc:case Xc:case qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kc:case Do:case Yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case eu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case iu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case su:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ru:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case au:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ou:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case hu:case du:case fu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pu:case mu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Lo:case gu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yx(n){switch(n){case On:case Bd:return{byteLength:1,components:1};case Ma:case Td:case Ln:return{byteLength:2,components:1};case Fc:case Pc:return{byteLength:2,components:4};case vi:case Nc:case Kn:return{byteLength:4,components:1};case Id:case So:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function k0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function tv(n){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let g=1;g<h.length;g++){let x=h[f],p=h[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,h[f]=p)}h.length=f+1;for(let g=0,x=h.length;g<x;g++){let p=h[g];n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nv=`#ifdef USE_ALPHAHASH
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
#endif`,iv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,av=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ov=`#ifdef USE_AOMAP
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
#endif`,lv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cv=`#ifdef USE_BATCHING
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
#endif`,uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pv=`#ifdef USE_IRIDESCENCE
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
#endif`,mv=`#ifdef USE_BUMPMAP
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cv=`#define PI 3.141592653589793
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
} // validated`,_v=`vec3 transformedNormal = objectNormal;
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
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gv=`#ifdef USE_GRADIENTMAP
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
}`,kv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wv=`#ifdef USE_ANISOTROPY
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
#endif`,Kv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jv=`PhysicalMaterial material;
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
#endif`,Zv=`uniform sampler2D dfgLUT;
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
}`,$v=`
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
#endif`,tM=`#if defined( RE_IndirectDiffuse )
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
#endif`,eM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,iM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uM=`#if defined( USE_POINTS_UV )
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
#endif`,hM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pM=`#if defined( USE_MORPHCOLORS )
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
#endif`,mM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gM=`#ifdef USE_MORPHTARGETS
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
#endif`,AM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,MM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wM=`#ifdef USE_NORMALMAP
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
#endif`,CM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_M=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,EM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,IM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,DM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,NM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,HM=`float getShadowMask() {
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
}`,zM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GM=`#ifdef USE_SKINNING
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
#endif`,kM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,QM=`#ifdef USE_SKINNING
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
#endif`,VM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,JM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,XM=`#ifdef USE_TRANSMISSION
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
#endif`,qM=`#ifdef USE_TRANSMISSION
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
#endif`,YM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$M=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform float backgroundBlurriness;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`#include <common>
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
}`,o1=`#if DEPTH_PACKING == 3200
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
}`,l1=`#define DISTANCE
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
}`,c1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,f1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#define LAMBERT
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
}`,A1=`#define LAMBERT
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
}`,x1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,y1=`#define NORMAL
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
}`,b1=`#define PHONG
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
}`,w1=`#define PHONG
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
}`,C1=`#define STANDARD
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
}`,_1=`#define STANDARD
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
}`,S1=`#define TOON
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
}`,E1=`#define TOON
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
}`,B1=`uniform float size;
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
}`,T1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,R1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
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
}`,L1=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:ev,alphahash_pars_fragment:nv,alphamap_fragment:iv,alphamap_pars_fragment:sv,alphatest_fragment:rv,alphatest_pars_fragment:av,aomap_fragment:ov,aomap_pars_fragment:lv,batching_pars_vertex:cv,batching_vertex:uv,begin_vertex:hv,beginnormal_vertex:dv,bsdfs:fv,iridescence_fragment:pv,bumpmap_pars_fragment:mv,clipping_planes_fragment:gv,clipping_planes_pars_fragment:Av,clipping_planes_pars_vertex:xv,clipping_planes_vertex:vv,color_fragment:Mv,color_pars_fragment:yv,color_pars_vertex:bv,color_vertex:wv,common:Cv,defaultnormal_vertex:_v,displacementmap_pars_vertex:Sv,displacementmap_vertex:Ev,emissivemap_fragment:Bv,emissivemap_pars_fragment:Tv,colorspace_fragment:Iv,colorspace_pars_fragment:Rv,envmap_fragment:Dv,envmap_common_pars_fragment:Lv,envmap_pars_fragment:Nv,envmap_pars_vertex:Fv,envmap_physical_pars_fragment:Wv,envmap_vertex:Pv,fog_vertex:Uv,fog_pars_vertex:Ov,fog_fragment:Hv,fog_pars_fragment:zv,gradientmap_pars_fragment:Gv,lightmap_pars_fragment:kv,lights_lambert_fragment:Qv,lights_lambert_pars_fragment:Vv,lights_pars_begin:Jv,lights_toon_fragment:Kv,lights_toon_pars_fragment:Xv,lights_phong_fragment:qv,lights_phong_pars_fragment:Yv,lights_physical_fragment:jv,lights_physical_pars_fragment:Zv,lights_fragment_begin:$v,lights_fragment_maps:tM,lights_fragment_end:eM,lightprobes_pars_fragment:nM,logdepthbuf_fragment:iM,logdepthbuf_pars_fragment:sM,logdepthbuf_pars_vertex:rM,logdepthbuf_vertex:aM,map_fragment:oM,map_pars_fragment:lM,map_particle_fragment:cM,map_particle_pars_fragment:uM,metalnessmap_fragment:hM,metalnessmap_pars_fragment:dM,morphinstance_vertex:fM,morphcolor_vertex:pM,morphnormal_vertex:mM,morphtarget_pars_vertex:gM,morphtarget_vertex:AM,normal_fragment_begin:xM,normal_fragment_maps:vM,normal_pars_fragment:MM,normal_pars_vertex:yM,normal_vertex:bM,normalmap_pars_fragment:wM,clearcoat_normal_fragment_begin:CM,clearcoat_normal_fragment_maps:_M,clearcoat_pars_fragment:SM,iridescence_pars_fragment:EM,opaque_fragment:BM,packing:TM,premultiplied_alpha_fragment:IM,project_vertex:RM,dithering_fragment:DM,dithering_pars_fragment:LM,roughnessmap_fragment:NM,roughnessmap_pars_fragment:FM,shadowmap_pars_fragment:PM,shadowmap_pars_vertex:UM,shadowmap_vertex:OM,shadowmask_pars_fragment:HM,skinbase_vertex:zM,skinning_pars_vertex:GM,skinning_vertex:kM,skinnormal_vertex:QM,specularmap_fragment:VM,specularmap_pars_fragment:JM,tonemapping_fragment:WM,tonemapping_pars_fragment:KM,transmission_fragment:XM,transmission_pars_fragment:qM,uv_pars_fragment:YM,uv_pars_vertex:jM,uv_vertex:ZM,worldpos_vertex:$M,background_vert:t1,background_frag:e1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:a1,depth_frag:o1,distance_vert:l1,distance_frag:c1,equirect_vert:u1,equirect_frag:h1,linedashed_vert:d1,linedashed_frag:f1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:A1,meshmatcap_vert:x1,meshmatcap_frag:v1,meshnormal_vert:M1,meshnormal_frag:y1,meshphong_vert:b1,meshphong_frag:w1,meshphysical_vert:C1,meshphysical_frag:_1,meshtoon_vert:S1,meshtoon_frag:E1,points_vert:B1,points_frag:T1,shadow_vert:I1,shadow_frag:R1,sprite_vert:D1,sprite_frag:L1},Ir=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new vo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new ve({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:_r});r.uniforms.tEquirect.value=e;let a=new te(s,r),o=e.minFilter;return e.minFilter===us&&(e.minFilter=Je),new Ls(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},yu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new te(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===cs||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=b0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=y0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=b0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=y0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bu(n,t,e){return new Ir(n,{minFilter:us,generateMipmaps:t,type:Ln,colorSpace:ao,depthBuffer:e})}function wa(n,t,e){return new ve({name:n,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:cn,blending:_r,depthTest:!1,depthWrite:!1})}function y0(n){return wa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function b0(n){return wa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N1=256,w0=256,F1=512,Vd=class{constructor(t){this._cubeMapGenerator=new yu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Au(6/r),16),N1),o=Math.min(2*a,w0),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=bu(a,!1,!1),i.texture.minFilter=Je);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=P1());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===cs||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Au(s),w0),F1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function P1(){return wa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Qi={basic:{uniforms:wn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:wn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:wn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:wn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:wn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:wn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:wn([St.points,St.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:wn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:wn([St.common,St.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:wn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:wn([St.sprite,St.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:wn([St.common,St.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:wn([St.lights,St.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Qi.physical={uniforms:wn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var vu={r:0,b:0,g:0},U1=new $t,Q0=new Xt;Q0.set(-1,0,0,0,1,0,0,0,1);function O1(n,t,e,i,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,g=null;function x(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let A=M.mapping;(A===cs||A===Fs||A===Co||A===_o)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(S):M=t.get(M)}return M}function p(S){let M=S.background,A=f.get(S);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},f.set(S,A));let y=S.backgroundBlurriness;if(A.texture!==M||A.version!==M.pmremVersion||A.blurriness!==y){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Vd(n)),A.renderTarget=g.fromTexture(M,y,A.renderTarget),A.texture!==M&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),M.addEventListener("dispose",A.onTextureDispose),A.texture=M),A.version=M.pmremVersion,A.blurriness=y}return A.renderTarget.texture}function m(S){let M=!1,A=x(S);A===null?_(a,o):A&&A.isColor&&(_(A,1),M=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(S,M){let A=x(M);A&&A.isCubeTexture?(c===void 0&&(c=new te(new Ai(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:Tr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U1.makeRotationFromEuler(M.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Q0),c.material.toneMapped=he.getTransfer(A.colorSpace)!==xe,(u!==A||d!==A.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,h=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new te(new Dn(2,2),new ve({name:"BackgroundMaterial",uniforms:Tr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=he.getTransfer(A.colorSpace)!==xe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,M){S.getRGB(vu,Od(n)),e.buffers.color.setClear(vu.r,vu.g,vu.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(a,o)},render:m,addToRenderList:v,dispose:b}}function H1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(F,O,E,D,R){let U=!1,P=d(F,D,E,O);r!==P&&(r=P,c(r.object)),U=f(F,D,E,R),U&&g(F,D,E,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(F,O,E,D),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function d(F,O,E,D){let R=D.wireframe===!0,U=i[O.id];U===void 0&&(U={},i[O.id]=U);let P=F.isInstancedMesh===!0?F.id:0,k=U[P];k===void 0&&(k={},U[P]=k);let L=k[E.id];L===void 0&&(L={},k[E.id]=L);let K=L[R];return K===void 0&&(K=h(l()),L[R]=K),K}function h(F){let O=[],E=[],D=[];for(let R=0;R<e;R++)O[R]=0,E[R]=0,D[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:E,attributeDivisors:D,object:F,attributes:{},index:null}}function f(F,O,E,D){let R=r.attributes,U=O.attributes,P=0,k=E.getAttributes();for(let L in k)if(k[L].location>=0){let it=R[L],dt=U[L];if(dt===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(dt=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(dt=F.instanceColor)),it===void 0||it.attribute!==dt||dt&&it.data!==dt.data)return!0;P++}return r.attributesNum!==P||r.index!==D}function g(F,O,E,D){let R={},U=O.attributes,P=0,k=E.getAttributes();for(let L in k)if(k[L].location>=0){let it=U[L];it===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(it=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(it=F.instanceColor));let dt={};dt.attribute=it,it&&it.data&&(dt.data=it.data),R[L]=dt,P++}r.attributes=R,r.attributesNum=P,r.index=D}function x(){let F=r.newAttributes;for(let O=0,E=F.length;O<E;O++)F[O]=0}function p(F){m(F,0)}function m(F,O){let E=r.newAttributes,D=r.enabledAttributes,R=r.attributeDivisors;E[F]=1,D[F]===0&&(n.enableVertexAttribArray(F),D[F]=1),R[F]!==O&&(n.vertexAttribDivisor(F,O),R[F]=O)}function v(){let F=r.newAttributes,O=r.enabledAttributes;for(let E=0,D=O.length;E<D;E++)O[E]!==F[E]&&(n.disableVertexAttribArray(E),O[E]=0)}function _(F,O,E,D,R,U,P){P===!0?n.vertexAttribIPointer(F,O,E,R,U):n.vertexAttribPointer(F,O,E,D,R,U)}function b(F,O,E,D){x();let R=D.attributes,U=E.getAttributes(),P=O.defaultAttributeValues;for(let k in U){let L=U[k];if(L.location>=0){let K=R[k];if(K===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(K=F.instanceColor)),K!==void 0){let it=K.normalized,dt=K.itemSize,_t=t.get(K);if(_t===void 0)continue;let G=_t.buffer,V=_t.type,j=_t.bytesPerElement,ot=V===n.INT||V===n.UNSIGNED_INT||K.gpuType===Nc;if(K.isInterleavedBufferAttribute){let Z=K.data,rt=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Mt=K.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let at=0;at<L.locationSize;at++)m(L.location+at,Z.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let at=0;at<L.locationSize;at++)p(L.location+at);n.bindBuffer(n.ARRAY_BUFFER,G);for(let at=0;at<L.locationSize;at++)_(L.location+at,dt/L.locationSize,V,it,rt*j,(Mt+dt/L.locationSize*at)*j,ot)}else{if(K.isInstancedBufferAttribute){for(let Z=0;Z<L.locationSize;Z++)m(L.location+Z,K.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Z=0;Z<L.locationSize;Z++)p(L.location+Z);n.bindBuffer(n.ARRAY_BUFFER,G);for(let Z=0;Z<L.locationSize;Z++)_(L.location+Z,dt/L.locationSize,V,it,dt*j,dt/L.locationSize*Z*j,ot)}}else if(P!==void 0){let it=P[k];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(L.location,it);break;case 3:n.vertexAttrib3fv(L.location,it);break;case 4:n.vertexAttrib4fv(L.location,it);break;default:n.vertexAttrib1fv(L.location,it)}}}}v()}function S(){I();for(let F in i){let O=i[F];for(let E in O){let D=O[E];for(let R in D){let U=D[R];for(let P in U)u(U[P].object),delete U[P];delete D[R]}}delete i[F]}}function M(F){if(i[F.id]===void 0)return;let O=i[F.id];for(let E in O){let D=O[E];for(let R in D){let U=D[R];for(let P in U)u(U[P].object),delete U[P];delete D[R]}}delete i[F.id]}function A(F){for(let O in i){let E=i[O];for(let D in E){let R=E[D];if(R[F.id]===void 0)continue;let U=R[F.id];for(let P in U)u(U[P].object),delete U[P];delete R[F.id]}}}function y(F){for(let O in i){let E=i[O],D=F.isInstancedMesh===!0?F.id:0,R=E[D];if(R!==void 0){for(let U in R){let P=R[U];for(let k in P)u(P[k].object),delete P[k];delete R[U]}delete E[D],Object.keys(E).length===0&&delete i[O]}}}function I(){B(),a=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:B,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function z1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function G1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Xn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let y=A===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==On&&A!==Kn&&!y&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(kt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:b,maxSamples:S,samples:M}}function k1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new mi,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let v=r?0:i,_=v*4,b=m.clippingState||null;l.value=b,b=u(g,h,_,f);for(let S=0;S!==_;++S)b[S]=e[S];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,b=f;_!==x;++_,b+=4)a.copy(d[_]).applyMatrix4(v,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var C0=256,Q1=3,V1=20,V0=256,J0=16,J1=3,W1=new z,K1=new Bt,wu=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=W1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(K1));let p=new Ls(i,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(C0,Au(t))}_fromTexture(t,e){t.mapping===cs||t.mapping===Fs?this._setSize(t.image.length===0?C0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=bu(t,!1,!1),i=Math.log2(t)-Q1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=bu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=X1(),this._integrationMaterial=q1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/J0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-J1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(V0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Y1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function X1(){return wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${V0}u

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
	`)}function q1(){return wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:J0}},`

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
	`)}function Y1(){return wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V1}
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
	`)}function j1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Co||f===_o)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new Ir(g.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Co||f===_o,x=f===cs||f===Fs;if(g||x){let p=e.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new wu(n)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new wu(n)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===Co?h.mapping=cs:f===_o&&(h.mapping=Fs),h}function l(h){let f=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Z1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Pi("WebGLRenderer: "+i+" extension not supported."),s}}}function $1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(g){let x=g.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function d(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,_=p.count>=65535?mo:po,b=new _(Math.ceil(v/3)*6,1),S=b.array;if(x!==null){let A=x.array;m=x.version;for(let y=0,I=0;y<v;y+=3){let B=A[y+0],F=A[y+1],O=A[y+2];S[I++]=B,S[I++]=F,S[I++]=F,S[I++]=O,S[I++]=O,S[I++]=B}}else{m=p.version;for(let A=0,y=0;A<v;A+=3){let I=A+0,B=A+1,F=A+2;S[y++]=I,S[y++]=B,S[y++]=B,S[y++]=F,S[y++]=F,S[y++]=I}}b.version=m;let M=r.get(g);M&&t.remove(M),r.set(g,b)}function h(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function ty(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),e.update(h,i,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=h[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ey(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ny(n,t,e){let i=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let I=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let b=o.attributes.position.count*_,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*S*4*d),A=new uo(M,b,S,d);A.type=Kn,A.needsUpdate=!0;let y=_*4;for(let B=0;B<d;B++){let F=p[B],O=m[B],E=v[B],D=b*S*4*B;for(let R=0;R<F.count;R++){let U=R*y;f===!0&&(s.fromBufferAttribute(F,R),M[D+U+0]=s.x,M[D+U+1]=s.y,M[D+U+2]=s.z,M[D+U+3]=0),g===!0&&(s.fromBufferAttribute(O,R),M[D+U+4]=s.x,M[D+U+5]=s.y,M[D+U+6]=s.z,M[D+U+7]=0),x===!0&&(s.fromBufferAttribute(E,R),M[D+U+8]=s.x,M[D+U+9]=s.y,M[D+U+10]=s.z,M[D+U+11]=E.itemSize===4?s.w:1)}}h={count:d,texture:A,size:new qt(b,S)},i.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function iy(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var sy={[vd]:"LINEAR_TONE_MAPPING",[Md]:"REINHARD_TONE_MAPPING",[yd]:"CINEON_TONE_MAPPING",[bd]:"ACES_FILMIC_TONE_MAPPING",[Cd]:"AGX_TONE_MAPPING",[_d]:"NEUTRAL_TONE_MAPPING",[wd]:"CUSTOM_TONE_MAPPING"};function ry(n,t,e,i,s,r){let a=new Ze(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new be;u.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let d=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new te(u,d),f=new wr(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,v=null,_=[],b=!1,S=performance.now();this.setSize=function(M,A){a.setSize(M,A),o!==null&&o.setSize(M,A),l!==null&&l.setSize(M,A);for(let y=0;y<_.length;y++){let I=_[y];I.setSize&&I.setSize(M,A)}},this.setEffects=function(M){_=M,b=_.length>0&&_[0].isRenderPass===!0;let A=a.width,y=a.height;_.length>0&&o===null&&(o=new Ze(A,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new Ze(A,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&_.some(B=>B.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new os(A,y),r===!0&&(c.format=Gi,c.type=Er)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let B=0;B<_.length;B++){let F=_[B];F.setSize&&F.setSize(A,y),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(M,A){if(p||M.toneMapping===ii&&_.length===0)return!1;if(v=A,A!==null){let y=A.width,I=A.height;(a.width!==y||a.height!==I)&&this.setSize(y,I)}return b===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=ii,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=m,p=!0;let A=performance.now(),y=(A-S)/1e3;S=A;let I=a,B=o;for(let F=0;F<_.length;F++){let O=_[F];O.enabled!==!1&&(O.render(M,B,I,y),O.needsSwap!==!1&&(I=B,B=B===o?l:o))}if(g!==M.outputColorSpace||x!==M.toneMapping){g=M.outputColorSpace,x=M.toneMapping,d.defines={},he.getTransfer(g)===xe&&(d.defines.SRGB_TRANSFER="");let F=sy[x];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(v),M.render(h,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var W0=new In,K0=new os(1,1),X0=new Mo(1),q0=new uo,Y0=new hc,j0=new vo,_0=[],S0=[],E0=new Float32Array(16),B0=new Float32Array(9),T0=new Float32Array(4);function Ca(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_0[s];if(r===void 0&&(r=new Float32Array(s),_0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _u(n,t){let e=S0[t];e===void 0&&(e=new Int32Array(t),S0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ay(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function uy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;T0.set(i),n.uniformMatrix2fv(this.addr,!1,T0),rn(e,i)}}function hy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;B0.set(i),n.uniformMatrix3fv(this.addr,!1,B0),rn(e,i)}}function dy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;E0.set(i),n.uniformMatrix4fv(this.addr,!1,E0),rn(e,i)}}function fy(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function my(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function gy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function Ay(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function Su(n){return n.version===0&&(n.compareFunction=Fd,n.needsUpdate=!0),n}function yy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Su(K0):r=W0,e.setTexture2D(t||r,s)}function by(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Y0,s)}function wy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Su(X0):r=j0,e.setTextureCube(t||r,s)}function Cy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||q0,s)}function _y(n){switch(n){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return uy;case 35675:return hy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return Ay;case 36294:return xy;case 36295:return vy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Cy}}function Sy(n,t){n.uniform1fv(this.addr,t)}function Ey(n,t){let e=Ca(t,this.size,2);n.uniform2fv(this.addr,e)}function By(n,t){let e=Ca(t,this.size,3);n.uniform3fv(this.addr,e)}function Ty(n,t){let e=Ca(t,this.size,4);n.uniform4fv(this.addr,e)}function Iy(n,t){let e=Ca(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ry(n,t){let e=Ca(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Dy(n,t){let e=Ca(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ly(n,t){n.uniform1iv(this.addr,t)}function Ny(n,t){n.uniform2iv(this.addr,t)}function Fy(n,t){n.uniform3iv(this.addr,t)}function Py(n,t){n.uniform4iv(this.addr,t)}function Uy(n,t){n.uniform1uiv(this.addr,t)}function Oy(n,t){n.uniform2uiv(this.addr,t)}function Hy(n,t){n.uniform3uiv(this.addr,t)}function zy(n,t){n.uniform4uiv(this.addr,t)}function Gy(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Su(K0):a=W0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ky(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Y0,r[a])}function Qy(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Su(X0):a=j0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Vy(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||q0,r[a])}function Jy(n){switch(n){case 5126:return Sy;case 35664:return Ey;case 35665:return By;case 35666:return Ty;case 35674:return Iy;case 35675:return Ry;case 35676:return Dy;case 5124:case 35670:return Ly;case 35667:case 35671:return Ny;case 35668:case 35672:return Fy;case 35669:case 35673:return Py;case 5125:return Uy;case 36294:return Oy;case 36295:return Hy;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return Vy}}var Jd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_y(e.type)}},Wd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jy(e.type)}},Kd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},kd=/(\w+)(\])?(\[|\.)?/g;function I0(n,t){n.seq.push(t),n.map[t.id]=t}function Wy(n,t,e){let i=n.name,s=i.length;for(kd.lastIndex=0;;){let r=kd.exec(i),a=kd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){I0(e,c===void 0?new Jd(o,n,t):new Wd(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Kd(o),I0(e,d)),e=d}}}var ba=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Wy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function R0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ky=37297,Xy=0;function qy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var D0=new Xt;function Yy(n){he._getMatrix(D0,he.workingColorSpace,n);let t=`mat3( ${D0.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case oo:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function L0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+qy(n.getShaderSource(t),o)}else return r}function jy(n,t){let e=Yy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zy={[vd]:"Linear",[Md]:"Reinhard",[yd]:"Cineon",[bd]:"ACESFilmic",[Cd]:"AgX",[_d]:"Neutral",[wd]:"Custom"};function $y(n,t){let e=Zy[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mu=new z;function tb(){he.getLuminanceCoefficients(Mu);let n=Mu.x.toFixed(4),t=Mu.y.toFixed(4),e=Mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function nb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ib(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Fo(n){return n!==""}function N0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function F0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xd(n){return n.replace(sb,rb)}function rb(n,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xd(e)}var ab=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P0(n){return n.replace(ab,ob)}function ob(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function U0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var lb={[Cr]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function cb(n){return lb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ub={[Fs]:"ENVMAP_MODE_REFRACTION"};function hb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ub[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var db={[xd]:"ENVMAP_BLENDING_MULTIPLY",[t0]:"ENVMAP_BLENDING_MIX",[e0]:"ENVMAP_BLENDING_ADD"};function fb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":db[n.combine]||"ENVMAP_BLENDING_NONE"}function pb(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=cb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hb(e),d=fb(e),h=eb(e),f=nb(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fo).join(`
`),p.length>0&&(p+=`
`)):(x=[U0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),p=[U0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?ie.tonemapping_pars_fragment:"",e.toneMapping!==ii?$y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,jy("linearToOutputTexel",e.outputColorSpace),tb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fo).join(`
`)),a=Xd(a),a=N0(a,e),a=F0(a,e),o=Xd(o),o=N0(o,e),o=F0(o,e),a=P0(a),o=P0(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+a,_=m+p+o,b=R0(s,s.VERTEX_SHADER,v),S=R0(s,s.FRAGMENT_SHADER,_);s.attachShader(g,b),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(B){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(b)||"",E=s.getShaderInfoLog(S)||"",D=F.trim(),R=O.trim(),U=E.trim(),P=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,S);else{let L=L0(s,b,"vertex"),K=L0(s,S,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+D+`
`+L+`
`+K)}else D!==""?kt("WebGLProgram: Program Info Log:",D):(R===""||U==="")&&(k=!1);k&&(B.diagnostics={runnable:P,programLog:D,vertexShader:{log:R,prefix:x},fragmentShader:{log:U,prefix:p}})}s.deleteShader(b),s.deleteShader(S),A=new ba(s,g),y=ib(s,g)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Ky)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var mb=0,qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yd(t),e.set(t,i)),i}},Yd=class{constructor(t){this.id=mb++,this.code=t,this.usedTimes=0}};function gb(n){return n===Ps||n===Do||n===Lo}function Ab(n,t,e,i,s,r){let a=new ho,o=new qd,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,y,I,B,F,O){let E=B.fog,D=F.geometry,R=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,U=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,P=t.get(A.envMap||R,U),k=h[A.type],L=i.precision;A.precision!==null&&(L=i.getMaxPrecision(A.precision),L!==A.precision&&kt("WebGLProgram.getParameters:",A.precision,"not supported, using",L,"instead."));let K=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,it=K!==void 0?K.length:0,dt=0;D.morphAttributes.position!==void 0&&(dt=1),D.morphAttributes.normal!==void 0&&(dt=2),D.morphAttributes.color!==void 0&&(dt=3);let _t,G,V,j;if(k){let Ct=Qi[k];_t=Ct.vertexShader,G=Ct.fragmentShader}else{_t=A.vertexShader,G=A.fragmentShader;let Ct=o.getVertexShaderStage(A),ne=o.getFragmentShaderStage(A);o.update(A,Ct,ne),V=Ct.id,j=ne.id}let ot=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),rt=F.isInstancedMesh===!0,Mt=F.isBatchedMesh===!0,at=!!A.map,Ut=!!A.matcap,Wt=!!P,Pt=Wt&&P.isPMREMTexture===!0,Ie=!!A.aoMap,ce=!!A.lightMap,gn=!!A.bumpMap&&A.wireframe===!1,Me=!!A.normalMap,on=!!A.displacementMap,Qe=!!A.emissiveMap,An=!!A.metalnessMap,hn=!!A.roughnessMap,En=A.anisotropy>0,Q=A.clearcoat>0,xn=A.diffuseRoughness>0,Fe=A.dispersion>0,Pe=A.retroreflectivity>0,gt=A.iridescence>0,tn=A.sheen>0,Qt=A.transmission>0,jt=En&&!!A.anisotropyMap,T=Q&&!!A.clearcoatMap,w=Q&&!!A.clearcoatNormalMap,J=Q&&!!A.clearcoatRoughnessMap,lt=xn&&!!A.diffuseRoughnessMap,nt=gt&&!!A.iridescenceMap,pt=gt&&!!A.iridescenceThicknessMap,At=tn&&!!A.sheenColorMap,tt=tn&&!!A.sheenRoughnessMap,et=!!A.specularMap,mt=!!A.specularColorMap,It=!!A.specularIntensityMap,N=Qt&&!!A.transmissionMap,$=Qt&&!!A.thicknessMap,ct=!!A.gradientMap,ft=!!A.alphaMap,yt=A.alphaTest>0,wt=!!A.alphaHash,Vt=!!A.extensions,ut=ii;A.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ut=n.toneMapping);let ee=Pt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ft={shaderID:k,shaderType:A.type,shaderName:A.name,vertexShader:_t,fragmentShader:G,defines:A.defines,customVertexShaderID:V,customFragmentShaderID:j,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:L,batching:Mt,batchingColor:Mt&&F._colorsTexture!==null,instancing:rt,instancingColor:rt&&F.instanceColor!==null,instancingMorph:rt&&F.morphTexture!==null,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:at,matcap:Ut,envMap:Wt,envMapMode:Wt&&P.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?ee.length-1:null,envMapSize:Pt?ee[0].width:null,aoMap:Ie,lightMap:ce,bumpMap:gn,normalMap:Me,displacementMap:on,emissiveMap:Qe,normalMapObjectSpace:Me&&A.normalMapType===s0,normalMapTangentSpace:Me&&A.normalMapType===Dd,packedNormalMap:Me&&A.normalMapType===Dd&&gb(A.normalMap.format),metalnessMap:An,roughnessMap:hn,anisotropy:En,anisotropyMap:jt,clearcoat:Q,clearcoatMap:T,clearcoatNormalMap:w,clearcoatRoughnessMap:J,diffuseRoughness:xn,diffuseRoughnessMap:lt,dispersion:Fe,retroreflection:Pe,iridescence:gt,iridescenceMap:nt,iridescenceThicknessMap:pt,sheen:tn,sheenColorMap:At,sheenRoughnessMap:tt,specularMap:et,specularColorMap:mt,specularIntensityMap:It,transmission:Qt,transmissionMap:N,thicknessMap:$,gradientMap:ct,opaque:A.transparent===!1&&A.blending===Ns&&A.alphaToCoverage===!1,alphaMap:ft,alphaTest:yt,alphaHash:wt,combine:A.combine,mapUv:at&&f(A.map.channel),aoMapUv:Ie&&f(A.aoMap.channel),lightMapUv:ce&&f(A.lightMap.channel),bumpMapUv:gn&&f(A.bumpMap.channel),normalMapUv:Me&&f(A.normalMap.channel),displacementMapUv:on&&f(A.displacementMap.channel),emissiveMapUv:Qe&&f(A.emissiveMap.channel),metalnessMapUv:An&&f(A.metalnessMap.channel),roughnessMapUv:hn&&f(A.roughnessMap.channel),anisotropyMapUv:jt&&f(A.anisotropyMap.channel),clearcoatMapUv:T&&f(A.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(A.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(A.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(A.iridescenceThicknessMap.channel),sheenColorMapUv:At&&f(A.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(A.sheenRoughnessMap.channel),specularMapUv:et&&f(A.specularMap.channel),specularColorMapUv:mt&&f(A.specularColorMap.channel),specularIntensityMapUv:It&&f(A.specularIntensityMap.channel),transmissionMapUv:N&&f(A.transmissionMap.channel),thicknessMapUv:$&&f(A.thicknessMap.channel),alphaMapUv:ft&&f(A.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Me||En),vertexNormals:!!D.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(at||ft),fog:!!E,useFog:A.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||D.attributes.normal===void 0&&Me===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Z,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:dt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:at&&A.map.isVideoTexture===!0&&he.getTransfer(A.map.colorSpace)===xe,decodeVideoTextureEmissive:Qe&&A.emissiveMap.isVideoTexture===!0&&he.getTransfer(A.emissiveMap.colorSpace)===xe,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===_e,flipSided:A.side===cn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Vt&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&A.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function x(A){let y=[];if(A.shaderID?y.push(A.shaderID):(y.push(A.customVertexShaderID),y.push(A.customFragmentShaderID)),A.defines!==void 0)for(let I in A.defines)y.push(I),y.push(A.defines[I]);return A.isRawShaderMaterial===!1&&(p(y,A),m(y,A)),y.push(A.customProgramCacheKey),y.join()}function p(A,y){A.push(y.precision),A.push(y.outputColorSpace),A.push(y.envMapMode),A.push(y.envMapPMREM),A.push(y.envMapMaxLod),A.push(y.envMapSize),A.push(y.mapUv),A.push(y.alphaMapUv),A.push(y.lightMapUv),A.push(y.aoMapUv),A.push(y.bumpMapUv),A.push(y.normalMapUv),A.push(y.displacementMapUv),A.push(y.emissiveMapUv),A.push(y.metalnessMapUv),A.push(y.roughnessMapUv),A.push(y.anisotropyMapUv),A.push(y.clearcoatMapUv),A.push(y.clearcoatNormalMapUv),A.push(y.clearcoatRoughnessMapUv),A.push(y.diffuseRoughnessMapUv),A.push(y.iridescenceMapUv),A.push(y.iridescenceThicknessMapUv),A.push(y.sheenColorMapUv),A.push(y.sheenRoughnessMapUv),A.push(y.specularMapUv),A.push(y.specularColorMapUv),A.push(y.specularIntensityMapUv),A.push(y.transmissionMapUv),A.push(y.thicknessMapUv),A.push(y.combine),A.push(y.fogExp2),A.push(y.sizeAttenuation),A.push(y.morphTargetsCount),A.push(y.numSunLights),A.push(y.numDirLights),A.push(y.numPointLights),A.push(y.numSpotLights),A.push(y.numSpotLightMaps),A.push(y.numHemiLights),A.push(y.numRectAreaLights),A.push(y.numSunLightShadows),A.push(y.numDirLightShadows),A.push(y.numPointLightShadows),A.push(y.numSpotLightShadows),A.push(y.numSpotLightShadowsWithMaps),A.push(y.numLightProbeGrids),A.push(y.shadowMapType),A.push(y.toneMapping),A.push(y.numClippingPlanes),A.push(y.numClipIntersection),A.push(y.depthPacking)}function m(A,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),A.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),A.push(a.mask)}function v(A){let y=h[A.type],I;if(y){let B=Qi[y];I=x0.clone(B.uniforms)}else I=A.uniforms;return I}function _(A,y){let I=u.get(y);return I!==void 0?++I.usedTimes:(I=new pb(n,y,A,s),c.push(I),u.set(y,I)),I}function b(A){if(--A.usedTimes===0){let y=c.indexOf(A);c[y]=c[c.length-1],c.pop(),u.delete(A.cacheKey),A.destroy()}}function S(A){o.remove(A)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:M}}function xb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function vb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function O0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function H0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,x,p,m){let v=n[t];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:m},n[t]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=p,v.group=m),t++,v}function l(h,f,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let _=o(h,f,g,x,p,m);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):e.push(_)}function c(h,f,g,x,p,m){let v=o(h,f,g,x,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function u(h,f){e.length>1&&e.sort(h||vb),i.length>1&&i.sort(f||O0),s.length>1&&s.sort(f||O0)}function d(){for(let h=t,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Mb(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new H0,n.set(i,[a])):s>=r.length?(a=new H0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function yb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Bt};break;case"SpotLight":e={position:new z,direction:new z,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function bb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var wb=0;function Cb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _b(n){let t=new yb,e=bb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new $t,a=new $t;function o(c){let u=0,d=0,h=0,f=0,g=0,x=0,p=0,m=0,v=0,_=0,b=0,S=0,M=0,A=0,y=0,I=0;c.sort(Cb);for(let F=0,O=c.length;F<O;F++){let E=c[F],D=E.color,R=E.intensity,U=E.distance,P=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Ps?P=E.shadow.map.texture:P=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=D.r*R,d+=D.g*R,h+=D.b*R;else if(E.isSunLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let L=E.shadow,K=e.get(E);K.shadowIntensity=L.intensity,K.shadowBias=L.bias,K.shadowNormalBias=L.normalBias,K.shadowRadius=L.radius,K.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=P;let it=L.getViewportCount();for(let dt=0;dt<it;dt++)i.sunShadowMatrix[x+dt]=L.getMatrix(dt),i.sunShadowCascade[x+dt]=L._cascadeData[dt];x+=it,g++}i.sun[f]=k,f++}else if(E.isDirectionalLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let L=E.shadow,K=e.get(E);K.shadowIntensity=L.intensity,K.shadowBias=L.bias,K.shadowNormalBias=L.normalBias,K.shadowRadius=L.radius,K.shadowMapSize=L.mapSize,i.directionalShadow[p]=K,i.directionalShadowMap[p]=P,i.directionalShadowMatrix[p]=E.shadow.matrix,S++}i.directional[p]=k,p++}else if(E.isSpotLight){let k=t.get(E);k.position.setFromMatrixPosition(E.matrixWorld),k.color.copy(D).multiplyScalar(R),k.distance=U,k.coneCos=Math.cos(E.angle),k.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),k.decay=E.decay,i.spot[v]=k;let L=E.shadow;if(E.map&&(i.spotLightMap[y]=E.map,y++,L.updateMatrices(E),E.castShadow&&I++),i.spotLightMatrix[v]=L.matrix,E.castShadow){let K=e.get(E);K.shadowIntensity=L.intensity,K.shadowBias=L.bias,K.shadowNormalBias=L.normalBias,K.shadowRadius=L.radius,K.shadowMapSize=L.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=P,A++}v++}else if(E.isRectAreaLight){let k=t.get(E);k.color.copy(D).multiplyScalar(R),k.halfWidth.set(E.width*.5,0,0),k.halfHeight.set(0,E.height*.5,0),i.rectArea[_]=k,_++}else if(E.isPointLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),k.distance=E.distance,k.decay=E.decay,E.castShadow){let L=E.shadow,K=e.get(E);K.shadowIntensity=L.intensity,K.shadowBias=L.bias,K.shadowNormalBias=L.normalBias,K.shadowRadius=L.radius,K.shadowMapSize=L.mapSize,K.shadowCameraNear=L.camera.near,K.shadowCameraFar=L.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=P,i.pointShadowMatrix[m]=E.shadow.matrix,M++}i.point[m]=k,m++}else if(E.isHemisphereLight){let k=t.get(E);k.skyColor.copy(E.color).multiplyScalar(R),k.groundColor.copy(E.groundColor).multiplyScalar(R),i.hemi[b]=k,b++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let B=i.hash;(B.sunLength!==f||B.directionalLength!==p||B.pointLength!==m||B.spotLength!==v||B.rectAreaLength!==_||B.hemiLength!==b||B.numSunShadows!==g||B.numDirectionalShadows!==S||B.numPointShadows!==M||B.numSpotShadows!==A||B.numSpotMaps!==y)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=_,i.point.length=m,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+y-I,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=I,B.sunLength=f,B.directionalLength=p,B.pointLength=m,B.spotLength=v,B.rectAreaLength=_,B.hemiLength=b,B.numSunShadows=g,B.numDirectionalShadows=S,B.numPointShadows=M,B.numSpotShadows=A,B.numSpotMaps=y,i.version=wb++)}function l(c,u){let d=0,h=0,f=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let b=c[v];if(b.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let S=i.directional[h];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(b.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function z0(n){let t=new _b(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Sb(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new z0(n),t.set(s,[o])):r>=a.length?(o=new z0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Eb=`void main() {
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
}`,Tb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Ib=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],G0=new $t,No=new z,Qd=new z;function Rb(n,t,e){let i=new Ts,s=new qt,r=new qt,a=new ye,o=new xc,l=new vc,c={},u=e.maxTextureSize,d={[zi]:cn,[cn]:zi,[_e]:_e},h=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Eb,fragmentShader:Bb}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new te(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let m=this.type;this.render=function(M,A,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Fm&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);let I=n.getRenderTarget(),B=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),O=n.state;O.setBlending(_r),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let E=m!==this.type;E&&A.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(R=>R.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,R=M.length;D<R;D++){let U=M[D],P=U.shadow;if(P===void 0){kt("WebGLShadowMap:",U,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let k=P.getFrameExtents();s.multiply(k),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,P.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(P.camera._reversedDepth=L,P.map===null||E===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===va){if(U.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Ze(s.x,s.y,{format:Ps,type:Ln,minFilter:Je,magFilter:Je,generateMipmaps:!1}),P.map.texture.name=U.name+".shadowMap",P.map.depthTexture=new os(s.x,s.y,Kn),P.map.depthTexture.name=U.name+".shadowMapDepth",P.map.depthTexture.format=Ui,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ue,P.map.depthTexture.magFilter=Ue}else U.isPointLight?(P.map=new Ir(s.x),P.map.depthTexture=new Mo(s.x,vi)):(P.map=new Ze(s.x,s.y),P.map.depthTexture=new os(s.x,s.y,vi)),P.map.depthTexture.name=U.name+".shadowMap",P.map.depthTexture.format=Ui,this.type===Cr?(P.map.depthTexture.compareFunction=L?Nd:Ld,P.map.depthTexture.minFilter=Je,P.map.depthTexture.magFilter=Je):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ue,P.map.depthTexture.magFilter=Ue);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let K=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();U.isPointLight!==!0&&P.updateMatrices(U,y);let it=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:y.layers;for(let dt=0;dt<K;dt++){let _t=P.getCamera(dt);if(U.isPointLight){let G=P.camera,V=P.matrix,j=U.distance||G.far;j!==G.far&&(G.far=j,G.updateProjectionMatrix()),No.setFromMatrixPosition(U.matrixWorld),G.position.copy(No),Qd.copy(G.position),Qd.add(Tb[dt]),G.up.copy(Ib[dt]),G.lookAt(Qd),G.updateMatrixWorld(),V.makeTranslation(-No.x,-No.y,-No.z),G0.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),P._frustum.setFromProjectionMatrix(G0,G.coordinateSystem,G.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)n.setRenderTarget(P.map,dt),n.clear();else{dt===0&&(n.setRenderTarget(P.map),n.clear());let G=P.getViewport(dt);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),O.viewport(a)}i=P.getFrustum(dt),b(A,y,_t,U,it,this.type)}P.isPointLightShadow!==!0&&this.type===va&&v(P,y),P.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(I,B,F)};function v(M,A){let y=t.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ze(s.x,s.y,{format:Ps,type:Ln}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(A,null,y,h,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(A,null,y,f,x,null)}function _(M,A,y,I){let B=null,F=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)B=F;else if(B=y.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let O=B.uuid,E=A.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let R=D[E];R===void 0&&(R=B.clone(),D[E]=R,A.addEventListener("dispose",S)),B=R}if(B.visible=A.visible,B.wireframe=A.wireframe,I===va?B.side=A.shadowSide!==null?A.shadowSide:A.side:B.side=A.shadowSide!==null?A.shadowSide:d[A.side],B.alphaMap=A.alphaMap,B.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,B.map=A.map,B.clipShadows=A.clipShadows,B.clippingPlanes=A.clippingPlanes,B.clipIntersection=A.clipIntersection,B.displacementMap=A.displacementMap,B.displacementScale=A.displacementScale,B.displacementBias=A.displacementBias,B.wireframeLinewidth=A.wireframeLinewidth,B.linewidth=A.linewidth,y.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let O=n.properties.get(B);O.light=y}return B}function b(M,A,y,I,B,F){if(M.visible===!1)return;if(M.layers.test(B)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===va)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let D=t.update(M),R=M.material;if(Array.isArray(R)){let U=D.groups;for(let P=0,k=U.length;P<k;P++){let L=U[P],K=R[L.materialIndex];if(K&&K.visible){let it=_(M,K,I,F);M.onBeforeShadow(n,M,A,y,D,it,L),n.renderBufferDirect(y,null,D,it,M,L),M.onAfterShadow(n,M,A,y,D,it,L)}}}else if(R.visible){let U=_(M,R,I,F);M.onBeforeShadow(n,M,A,y,D,U,null),n.renderBufferDirect(y,null,D,U,M,null),M.onAfterShadow(n,M,A,y,D,U,null)}}let E=M.children;for(let D=0,R=E.length;D<R;D++)b(E[D],A,y,I,B,F)}function S(M){M.target.removeEventListener("dispose",S);for(let y in c){let I=c[y],B=M.target.uuid;B in I&&(I[B].dispose(),delete I[B])}}}function Db(n,t){function e(){let N=!1,$=new ye,ct=null,ft=new ye(0,0,0,0);return{setMask:function(yt){ct!==yt&&!N&&(n.colorMask(yt,yt,yt,yt),ct=yt)},setLocked:function(yt){N=yt},setClear:function(yt,wt,Vt,ut,ee){ee===!0&&(yt*=ut,wt*=ut,Vt*=ut),$.set(yt,wt,Vt,ut),ft.equals($)===!1&&(n.clearColor(yt,wt,Vt,ut),ft.copy($))},reset:function(){N=!1,ct=null,ft.set(-1,0,0,0)}}}function i(){let N=!1,$=!1,ct=null,ft=null,yt=null;return{setReversed:function(wt){if($!==wt){let Vt=t.get("EXT_clip_control");wt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),$=wt;let ut=yt;yt=null,this.setClear(ut)}},getReversed:function(){return $},setTest:function(wt){wt?Z(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(wt){ct!==wt&&!N&&(n.depthMask(wt),ct=wt)},setFunc:function(wt){if($&&(wt=p0[wt]),ft!==wt){switch(wt){case $l:n.depthFunc(n.NEVER);break;case tc:n.depthFunc(n.ALWAYS);break;case ec:n.depthFunc(n.LESS);break;case Ss:n.depthFunc(n.LEQUAL);break;case nc:n.depthFunc(n.EQUAL);break;case ic:n.depthFunc(n.GEQUAL);break;case sc:n.depthFunc(n.GREATER);break;case rc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=wt}},setLocked:function(wt){N=wt},setClear:function(wt){yt!==wt&&(yt=wt,$&&(wt=1-wt),n.clearDepth(wt))},reset:function(){N=!1,ct=null,ft=null,yt=null,$=!1}}}function s(){let N=!1,$=null,ct=null,ft=null,yt=null,wt=null,Vt=null,ut=null,ee=null;return{setTest:function(Ft){N||(Ft?Z(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(Ft){$!==Ft&&!N&&(n.stencilMask(Ft),$=Ft)},setFunc:function(Ft,Ct,ne){(ct!==Ft||ft!==Ct||yt!==ne)&&(n.stencilFunc(Ft,Ct,ne),ct=Ft,ft=Ct,yt=ne)},setOp:function(Ft,Ct,ne){(wt!==Ft||Vt!==Ct||ut!==ne)&&(n.stencilOp(Ft,Ct,ne),wt=Ft,Vt=Ct,ut=ne)},setLocked:function(Ft){N=Ft},setClear:function(Ft){ee!==Ft&&(n.clearStencil(Ft),ee=Ft)},reset:function(){N=!1,$=null,ct=null,ft=null,yt=null,wt=null,Vt=null,ut=null,ee=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,_=null,b=null,S=null,M=null,A=null,y=new Bt(0,0,0),I=0,B=!1,F=null,O=null,E=null,D=null,R=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,k=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(L)[1]),P=k>=1):L.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),P=k>=2);let K=null,it={},dt=n.getParameter(n.SCISSOR_BOX),_t=n.getParameter(n.VIEWPORT),G=new ye().fromArray(dt),V=new ye().fromArray(_t);function j(N,$,ct,ft){let yt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(N,wt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<ct;Vt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D($+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return wt}let ot={};ot[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),ot[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ot[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),a.setFunc(Ss),Me(!1),on(fd),Z(n.CULL_FACE),ce(_r);function Z(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function rt(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Mt(N,$){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===$&&h[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),h[n.DRAW_FRAMEBUFFER]=$,h[n.READ_FRAMEBUFFER]=$,!0):h[N]===$?!1:(n.bindFramebuffer(N,$),h[N]=$,!0)}function at(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function Ut(N,$){let ct=g,ft=!1;if(N){ct=f.get($),ct===void 0&&(ct=[],f.set($,ct));let yt=N.textures;if(ct.length!==yt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,Vt=yt.length;wt<Vt;wt++)ct[wt]=n.COLOR_ATTACHMENT0+wt;ct.length=yt.length,ft=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,ft=!0);ft&&n.drawBuffers(ct)}function Wt(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let Pt={[Sr]:n.FUNC_ADD,[Um]:n.FUNC_SUBTRACT,[Om]:n.FUNC_REVERSE_SUBTRACT};Pt[Hm]=n.MIN,Pt[zm]=n.MAX;let Ie={[Gm]:n.ZERO,[km]:n.ONE,[Qm]:n.SRC_COLOR,[gd]:n.SRC_ALPHA,[qm]:n.SRC_ALPHA_SATURATE,[Km]:n.DST_COLOR,[Jm]:n.DST_ALPHA,[Vm]:n.ONE_MINUS_SRC_COLOR,[Ad]:n.ONE_MINUS_SRC_ALPHA,[Xm]:n.ONE_MINUS_DST_COLOR,[Wm]:n.ONE_MINUS_DST_ALPHA,[Ym]:n.CONSTANT_COLOR,[jm]:n.ONE_MINUS_CONSTANT_COLOR,[Zm]:n.CONSTANT_ALPHA,[$m]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(N,$,ct,ft,yt,wt,Vt,ut,ee,Ft){if(N===_r){p===!0&&(rt(n.BLEND),p=!1);return}if(p===!1&&(Z(n.BLEND),p=!0),N!==Pm){if(N!==m||Ft!==B){if((v!==Sr||S!==Sr)&&(n.blendEquation(n.FUNC_ADD),v=Sr,S=Sr),Ft)switch(N){case Ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFunc(n.ONE,n.ONE);break;case pd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case md:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",N);break}else switch(N){case Ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pd:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case md:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",N);break}_=null,b=null,M=null,A=null,y.set(0,0,0),I=0,m=N,B=Ft}return}yt=yt||$,wt=wt||ct,Vt=Vt||ft,($!==v||yt!==S)&&(n.blendEquationSeparate(Pt[$],Pt[yt]),v=$,S=yt),(ct!==_||ft!==b||wt!==M||Vt!==A)&&(n.blendFuncSeparate(Ie[ct],Ie[ft],Ie[wt],Ie[Vt]),_=ct,b=ft,M=wt,A=Vt),(ut.equals(y)===!1||ee!==I)&&(n.blendColor(ut.r,ut.g,ut.b,ee),y.copy(ut),I=ee),m=N,B=!1}function gn(N,$){N.side===_e?rt(n.CULL_FACE):Z(n.CULL_FACE);let ct=N.side===cn;$&&(ct=!ct),Me(ct),N.blending===Ns&&N.transparent===!1?ce(_r):ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ft=N.stencilWrite;o.setTest(ft),ft&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),An(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(N){F!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),F=N)}function on(N){N!==Lm?(Z(n.CULL_FACE),N!==O&&(N===fd?n.cullFace(n.BACK):N===Nm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),O=N}function Qe(N){N!==E&&(P&&n.lineWidth(N),E=N)}function An(N,$,ct){N?(Z(n.POLYGON_OFFSET_FILL),(D!==$||R!==ct)&&(D=$,R=ct,a.getReversed()&&($=-$,ct=-ct),n.polygonOffset($,ct))):rt(n.POLYGON_OFFSET_FILL)}function hn(N){N?Z(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function En(N){N===void 0&&(N=n.TEXTURE0+U-1),K!==N&&(n.activeTexture(N),K=N)}function Q(N,$,ct){ct===void 0&&(K===null?ct=n.TEXTURE0+U-1:ct=K);let ft=it[ct];ft===void 0&&(ft={type:void 0,texture:void 0},it[ct]=ft),(ft.type!==N||ft.texture!==$)&&(K!==ct&&(n.activeTexture(ct),K=ct),n.bindTexture(N,$||ot[N]),ft.type=N,ft.texture=$)}function xn(){let N=it[K];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Fe(){try{n.compressedTexImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function Pe(){try{n.compressedTexImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function gt(){try{n.texSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function tn(){try{n.texSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function jt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function T(){try{n.texStorage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function w(){try{n.texStorage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function J(){try{n.texImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function lt(){try{n.texImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function nt(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function pt(N,$){d[N]!==$&&(n.pixelStorei(N,$),d[N]=$)}function At(N){G.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),G.copy(N))}function tt(N){V.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),V.copy(N))}function et(N,$){let ct=c.get($);ct===void 0&&(ct=new WeakMap,c.set($,ct));let ft=ct.get(N);ft===void 0&&(ft=n.getUniformBlockIndex($,N.name),n.uniformBlockBinding($,ft,ft),ct.set(N,ft))}function mt(N,$,ct){let yt=c.get($).get(N);l[yt]!==ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,ct),l[yt]=ct)}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},K=null,it={},h={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,_=null,b=null,S=null,M=null,A=null,y=new Bt(0,0,0),I=0,B=!1,F=null,O=null,E=null,D=null,R=null,G.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:rt,bindFramebuffer:Mt,getBoundFramebuffer:at,drawBuffers:Ut,useProgram:Wt,setBlending:ce,setMaterial:gn,setFlipSided:Me,setCullFace:on,setLineWidth:Qe,setPolygonOffset:An,setScissorTest:hn,activeTexture:En,bindTexture:Q,unbindTexture:xn,compressedTexImage2D:Fe,compressedTexImage3D:Pe,texImage2D:J,texImage3D:lt,pixelStorei:pt,getParameter:nt,updateUBOMapping:et,uniformBlockBinding:mt,texStorage2D:T,texStorage3D:w,texSubImage2D:gt,texSubImage3D:tn,compressedTexSubImage2D:Qt,compressedTexSubImage3D:jt,scissor:At,viewport:tt,reset:It}}function Lb(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,x=new FinalizationRegistry(T=>g.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,w){return p?new OffscreenCanvas(T,w):lo("canvas")}function v(T,w,J){let lt=1,nt=jt(T);if((nt.width>J||nt.height>J)&&(lt=J/Math.max(nt.width,nt.height)),lt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let pt=Math.floor(lt*nt.width),At=Math.floor(lt*nt.height);h===void 0&&(h=m(pt,At));let tt=w?m(pt,At):h;return tt.width=pt,tt.height=At,tt.getContext("2d").drawImage(T,0,0,pt,At),kt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+pt+"x"+At+")."),tt}else return"data"in T&&kt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),T;return T}function _(T){return T.type===Kn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function b(T){n.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(T,w,J,lt,nt,pt=!1){if(T!==null){if(n[T]!==void 0)return n[T];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let At;lt&&(At=t.get("EXT_texture_norm16"),At||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===n.RED&&(J===n.FLOAT&&(tt=n.R32F),J===n.HALF_FLOAT&&(tt=n.R16F),J===n.UNSIGNED_BYTE&&(tt=n.R8),J===n.UNSIGNED_SHORT&&At&&(tt=At.R16_EXT),J===n.SHORT&&At&&(tt=At.R16_SNORM_EXT)),w===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(tt=n.R8UI),J===n.UNSIGNED_SHORT&&(tt=n.R16UI),J===n.UNSIGNED_INT&&(tt=n.R32UI),J===n.BYTE&&(tt=n.R8I),J===n.SHORT&&(tt=n.R16I),J===n.INT&&(tt=n.R32I)),w===n.RG&&(J===n.FLOAT&&(tt=n.RG32F),J===n.HALF_FLOAT&&(tt=n.RG16F),J===n.UNSIGNED_BYTE&&(tt=n.RG8),J===n.UNSIGNED_SHORT&&At&&(tt=At.RG16_EXT),J===n.SHORT&&At&&(tt=At.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(tt=n.RG8UI),J===n.UNSIGNED_SHORT&&(tt=n.RG16UI),J===n.UNSIGNED_INT&&(tt=n.RG32UI),J===n.BYTE&&(tt=n.RG8I),J===n.SHORT&&(tt=n.RG16I),J===n.INT&&(tt=n.RG32I)),w===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),J===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),J===n.UNSIGNED_INT&&(tt=n.RGB32UI),J===n.BYTE&&(tt=n.RGB8I),J===n.SHORT&&(tt=n.RGB16I),J===n.INT&&(tt=n.RGB32I)),w===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),J===n.UNSIGNED_INT&&(tt=n.RGBA32UI),J===n.BYTE&&(tt=n.RGBA8I),J===n.SHORT&&(tt=n.RGBA16I),J===n.INT&&(tt=n.RGBA32I)),w===n.RGB&&(J===n.UNSIGNED_SHORT&&At&&(tt=At.RGB16_EXT),J===n.SHORT&&At&&(tt=At.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),w===n.RGBA){let et=pt?oo:he.getTransfer(nt);J===n.FLOAT&&(tt=n.RGBA32F),J===n.HALF_FLOAT&&(tt=n.RGBA16F),J===n.UNSIGNED_BYTE&&(tt=et===xe?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&At&&(tt=At.RGBA16_EXT),J===n.SHORT&&At&&(tt=At.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function A(T,w){let J;return T?w===null||w===vi||w===Er?J=n.DEPTH24_STENCIL8:w===Kn?J=n.DEPTH32F_STENCIL8:w===Ma&&(J=n.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===vi||w===Er?J=n.DEPTH_COMPONENT24:w===Kn?J=n.DEPTH_COMPONENT32F:w===Ma&&(J=n.DEPTH_COMPONENT16),J}function y(T,w){return _(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ue&&T.minFilter!==Je?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function I(T){let w=new WeakRef(T);i.get(T).__ref=w,g.add(w),x.register(T,w,w)}function B(T){let w=i.get(T).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function F(T){E(T.target)}function O(T){D(T.target)}function E(T){T.removeEventListener("dispose",F),B(T),U(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function D(T){T.removeEventListener("dispose",O),B(T),k(T)}function R(){for(let T of g){let w=T.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):E(w))}g.clear(),d.clear()}function U(T){let w=i.get(T);if(w.__webglInit===void 0)return;let J=T.source,lt=f.get(J);if(lt){let nt=lt[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&P(T),Object.keys(lt).length===0&&f.delete(J)}i.remove(T)}function P(T){let w=i.get(T);n.deleteTexture(w.__webglTexture);let J=T.source,lt=f.get(J);delete lt[w.__cacheKey],a.memory.textures--}function k(T){let w=i.get(T);w.__depthDisposeCallback&&w.__depthDisposeCallback();let J=T.depthTexture;if(J&&J.renderTarget===T&&E(J),T.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let pt=0;pt<w.__webglFramebuffer[nt].length;pt++)n.deleteFramebuffer(w.__webglFramebuffer[nt][pt]);else n.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)n.deleteFramebuffer(w.__webglFramebuffer[nt]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let lt=T.textures;for(let nt=0,pt=lt.length;nt<pt;nt++){let At=i.get(lt[nt]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),a.memory.textures--),i.remove(lt[nt])}i.remove(T)}let L=0;function K(){L=0}function it(){return L}function dt(T){L=T}function _t(){let T=L;return T>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function G(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.mipmapsAutoUpdate),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function V(T,w){let J=i.get(T);if(T.isVideoTexture&&tn(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&J.__version!==T.version){let lt=T.image;if(lt===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(J,T,w);return}}else T.isExternalTexture&&(J.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+w)}function j(T,w){let J=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&J.__version!==T.version){ce(J,T,w);return}else T.isExternalTexture&&(J.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+w)}function ot(T,w){let J=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&J.__version!==T.version){ce(J,T,w);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+w)}function Z(T,w){let J=i.get(T);if(T.version>0&&J.__version!==T.version){gn(J,T,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+w)}let rt={[ha]:n.REPEAT,[Fi]:n.CLAMP_TO_EDGE,[ac]:n.MIRRORED_REPEAT},Mt={[Ue]:n.NEAREST,[Lc]:n.NEAREST_MIPMAP_NEAREST,[Ed]:n.NEAREST_MIPMAP_LINEAR,[Je]:n.LINEAR,[n0]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},at={[a0]:n.NEVER,[Fd]:n.ALWAYS,[o0]:n.LESS,[Ld]:n.LEQUAL,[l0]:n.EQUAL,[Nd]:n.GEQUAL,[c0]:n.GREATER,[u0]:n.NOTEQUAL};function Ut(T,w){let J=w.magFilter,lt=w.minFilter;if(w.type===Kn&&w.format!==Ui&&w.format!==Gi&&t.has("OES_texture_float_linear")===!1&&((J!==Ue||lt!==Ue&&lt!==Lc)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Ue,lt=lt!==Ue&&lt!==Je&&w.mipmaps.length>0?Lc:Ue),n.texParameteri(T,n.TEXTURE_WRAP_S,rt[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,rt[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,rt[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Mt[J]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Mt[lt]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,at[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ue||w.minFilter!==Ed&&w.minFilter!==us||w.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Wt(T,w){let J=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",F),I(w));let lt=w.source,nt=f.get(lt);nt===void 0&&(nt={},f.set(lt,nt));let pt=G(w);if(pt!==T.__cacheKey){nt[pt]===void 0&&(nt[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),nt[pt].usedTimes++;let At=nt[T.__cacheKey];At!==void 0&&(nt[T.__cacheKey].usedTimes--,At.usedTimes===0&&P(w)),T.__cacheKey=pt,T.__webglTexture=nt[pt].texture}return J}function Pt(T,w,J){return Math.floor(Math.floor(T/J)/w)}function Ie(T,w,J,lt){let pt=T.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,J,lt,w.data);else{pt.sort((It,N)=>It.start-N.start);let At=0;for(let It=1;It<pt.length;It++){let N=pt[At],$=pt[It],ct=N.start+N.count,ft=Pt($.start,w.width,4),yt=Pt(N.start,w.width,4);$.start<=ct+1&&ft===yt&&Pt($.start+$.count-1,w.width,4)===ft?N.count=Math.max(N.count,$.start+$.count-N.start):(++At,pt[At]=$)}pt.length=At+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let It=0,N=pt.length;It<N;It++){let $=pt[It],ct=Math.floor($.start/4),ft=Math.ceil($.count/4),yt=ct%w.width,wt=Math.floor(ct/w.width),Vt=ft,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(n.TEXTURE_2D,0,yt,wt,Vt,ut,J,lt,w.data)}T.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function ce(T,w,J){let lt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(lt=n.TEXTURE_3D);let nt=Wt(T,w),pt=w.source;e.bindTexture(lt,T.__webglTexture,n.TEXTURE0+J);let At=i.get(pt);if(pt.version!==At.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ut=he.getPrimaries(he.workingColorSpace),ee=w.colorSpace===hs?null:he.getPrimaries(w.colorSpace),Ft=w.colorSpace===hs||ut===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let et=v(w.image,!1,s.maxTextureSize);et=Qt(w,et);let mt=r.convert(w.format,w.colorSpace),It=r.convert(w.type),N=M(w.internalFormat,mt,It,w.normalized,w.colorSpace,w.isVideoTexture);Ut(lt,w);let $,ct=w.mipmaps,ft=w.isVideoTexture!==!0,yt=At.__version===void 0||nt===!0,wt=pt.dataReady,Vt=y(w,et);if(w.isDepthTexture)N=A(w.format===Gi,w.type),yt&&(ft?e.texStorage2D(n.TEXTURE_2D,1,N,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,N,et.width,et.height,0,mt,It,null));else if(w.isDataTexture)if(ct.length>0){ft&&yt&&e.texStorage2D(n.TEXTURE_2D,Vt,N,ct[0].width,ct[0].height);for(let ut=0,ee=ct.length;ut<ee;ut++)$=ct[ut],ft?wt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,$.width,$.height,mt,It,$.data):e.texImage2D(n.TEXTURE_2D,ut,N,$.width,$.height,0,mt,It,$.data);w.generateMipmaps=!1}else ft?(yt&&e.texStorage2D(n.TEXTURE_2D,Vt,N,et.width,et.height),wt&&Ie(w,et,mt,It)):e.texImage2D(n.TEXTURE_2D,0,N,et.width,et.height,0,mt,It,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,N,ct[0].width,ct[0].height,et.depth);for(let ut=0,ee=ct.length;ut<ee;ut++)if($=ct[ut],w.format!==Xn)if(mt!==null)if(ft){if(wt)if(w.layerUpdates.size>0){let Ft=Gd($.width,$.height,w.format,w.type);for(let Ct of w.layerUpdates){let ne=$.data.subarray(Ct*Ft/$.data.BYTES_PER_ELEMENT,(Ct+1)*Ft/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,Ct,$.width,$.height,1,mt,ne)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,$.width,$.height,et.depth,mt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,N,$.width,$.height,et.depth,0,$.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,$.width,$.height,et.depth,mt,It,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,N,$.width,$.height,et.depth,0,mt,It,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&yt&&e.texStorage2D(n.TEXTURE_2D,Vt,N,ct[0].width,ct[0].height);for(let ut=0,ee=ct.length;ut<ee;ut++)$=ct[ut],w.format!==Xn?mt!==null?ft?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,$.width,$.height,mt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,N,$.width,$.height,0,$.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?wt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,$.width,$.height,mt,It,$.data):e.texImage2D(n.TEXTURE_2D,ut,N,$.width,$.height,0,mt,It,$.data)}else if(w.isDataArrayTexture)if(ft){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,N,et.width,et.height,et.depth),wt)if(w.layerUpdates.size>0){let ut=Gd(et.width,et.height,w.format,w.type);for(let ee of w.layerUpdates){let Ft=et.data.subarray(ee*ut/et.data.BYTES_PER_ELEMENT,(ee+1)*ut/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,et.width,et.height,1,mt,It,Ft)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,It,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,et.width,et.height,et.depth,0,mt,It,et.data);else if(w.isData3DTexture)ft?(yt&&e.texStorage3D(n.TEXTURE_3D,Vt,N,et.width,et.height,et.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,It,et.data)):e.texImage3D(n.TEXTURE_3D,0,N,et.width,et.height,et.depth,0,mt,It,et.data);else if(w.isFramebufferTexture){if(yt)if(ft)e.texStorage2D(n.TEXTURE_2D,Vt,N,et.width,et.height);else{let ut=et.width,ee=et.height;for(let Ft=0;Ft<Vt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,N,ut,ee,0,mt,It,null),ut>>=1,ee>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ut=n.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ut){ut.appendChild(et),d.add(w),ut.onpaint=ne=>{let qe=ne.changedElements;for(let ci of d)qe.includes(ci.image)&&(ci.needsUpdate=!0)},ut.requestPaint();return}let ee;try{ee=ut.getElementImageDefaultSize(et)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;ut.requestPaint();return}let Ft=Math.ceil(ee.width),Ct=Math.ceil(ee.height);if(Ft===0||Ct===0)return;(yt||T.__width!==Ft||T.__height!==Ct)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,Ct,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=Ft,T.__height=Ct),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,et,{width:Ft,height:Ct}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ft&&yt){let ut=jt(ct[0]);e.texStorage2D(n.TEXTURE_2D,Vt,N,ut.width,ut.height)}for(let ut=0,ee=ct.length;ut<ee;ut++)$=ct[ut],ft?wt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,mt,It,$):e.texImage2D(n.TEXTURE_2D,ut,N,mt,It,$);w.generateMipmaps=!1}else if(ft){if(yt){let ut=jt(et);e.texStorage2D(n.TEXTURE_2D,Vt,N,ut.width,ut.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,It,et)}else e.texImage2D(n.TEXTURE_2D,0,N,mt,It,et);_(w)&&w.mipmapsAutoUpdate===!0&&b(lt),At.__version=pt.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function gn(T,w,J){if(w.image.length!==6)return;let lt=Wt(T,w),nt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+J);let pt=i.get(nt);if(nt.version!==pt.__version||lt===!0){e.activeTexture(n.TEXTURE0+J);let At=he.getPrimaries(he.workingColorSpace),tt=w.colorSpace===hs?null:he.getPrimaries(w.colorSpace),et=w.colorSpace===hs||At===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let mt=w.isCompressedTexture||w.image[0].isCompressedTexture,It=w.image[0]&&w.image[0].isDataTexture,N=[];for(let Ct=0;Ct<6;Ct++)!mt&&!It?N[Ct]=v(w.image[Ct],!0,s.maxCubemapSize):N[Ct]=It?w.image[Ct].image:w.image[Ct],N[Ct]=Qt(w,N[Ct]);let $=N[0],ct=r.convert(w.format,w.colorSpace),ft=r.convert(w.type),yt=M(w.internalFormat,ct,ft,w.normalized,w.colorSpace),wt=w.isVideoTexture!==!0,Vt=pt.__version===void 0||lt===!0,ut=nt.dataReady,ee=y(w,$);Ut(n.TEXTURE_CUBE_MAP,w);let Ft;if(w.isDepthTexture){if(yt=A(w.format===Gi,w.type),Vt)if(wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,$.width,$.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,$.width,$.height,0,ct,ft,null)}else if(mt){wt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,yt,$.width,$.height);for(let Ct=0;Ct<6;Ct++){Ft=N[Ct].mipmaps;for(let ne=0;ne<Ft.length;ne++){let qe=Ft[ne];w.format!==Xn?ct!==null?wt?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,0,0,qe.width,qe.height,ct,qe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,yt,qe.width,qe.height,0,qe.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,0,0,qe.width,qe.height,ct,ft,qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,yt,qe.width,qe.height,0,ct,ft,qe.data)}}}else{if(Ft=w.mipmaps,wt&&Vt){Ft.length>0&&ee++;let Ct=jt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,yt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(It){wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,N[Ct].width,N[Ct].height,ct,ft,N[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,N[Ct].width,N[Ct].height,0,ct,ft,N[Ct].data);for(let ne=0;ne<Ft.length;ne++){let ci=Ft[ne].image[Ct].image;wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,0,0,ci.width,ci.height,ct,ft,ci.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,yt,ci.width,ci.height,0,ct,ft,ci.data)}}else{wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ct,ft,N[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,ct,ft,N[Ct]);for(let ne=0;ne<Ft.length;ne++){let qe=Ft[ne];wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,0,0,ct,ft,qe.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,yt,ct,ft,qe.image[Ct])}}}_(w)&&w.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),pt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Me(T,w,J,lt,nt,pt){let At=r.convert(J.format,J.colorSpace),tt=r.convert(J.type),et=M(J.internalFormat,At,tt,J.normalized,J.colorSpace),mt=i.get(w),It=i.get(J);if(It.__renderTarget=w,!mt.__hasExternalTextures){let N=Math.max(1,w.width>>pt),$=Math.max(1,w.height>>pt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,pt,et,N,$,w.depth,0,At,tt,null):e.texImage2D(nt,pt,et,N,$,0,At,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),gt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,nt,It.__webglTexture,0,Pe(w)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,nt,It.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function on(T,w,J){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let lt=w.depthTexture,nt=lt&&lt.isDepthTexture?lt.type:null,pt=A(w.stencilBuffer,nt),At=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(w),pt,w.width,w.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(w),pt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,T)}else{let lt=w.textures;for(let nt=0;nt<lt.length;nt++){let pt=lt[nt],At=r.convert(pt.format,pt.colorSpace),tt=r.convert(pt.type),et=M(pt.internalFormat,At,tt,pt.normalized,pt.colorSpace);gt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(w),et,w.width,w.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(w),et,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,et,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qe(T,w,J){let lt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(w.depthTexture);nt.__renderTarget=w;let pt=lt?w.depthTexture.image[0]:w.depthTexture.image;(!nt.__webglTexture||pt.width!==w.width||pt.height!==w.height)&&(pt.width=w.width,pt.height=w.height,w.depthTexture.needsUpdate=!0),lt?Z(w.depthTexture,0):V(w.depthTexture,0);let At=nt.__webglTexture,tt=Pe(w),et=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,mt=w.depthTexture.format===Gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ui)gt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,et,At,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,mt,et,At,0);else if(w.depthTexture.format===Gi)gt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,et,At,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,mt,et,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(T){let w=i.get(T),J=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let lt=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),lt){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,lt.removeEventListener("dispose",nt)};lt.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=lt}if(T.depthTexture&&!w.__autoAllocateDepthBuffer)if(J)for(let lt=0;lt<6;lt++)Qe(w.__webglFramebuffer[lt],T,lt);else T.texture.mipmaps.length>0?Qe(w.__webglFramebuffer[0],T,0):Qe(w.__webglFramebuffer,T,0);else if(J){w.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[lt]),w.__webglDepthbuffer[lt]===void 0)w.__webglDepthbuffer[lt]=n.createRenderbuffer(),on(w.__webglDepthbuffer[lt],T,!1);else{let nt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,pt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),on(w.__webglDepthbuffer,T,!1);else{let nt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function hn(T,w,J){let lt=i.get(T);w!==void 0&&Me(lt.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&An(T)}function En(T){let w=T.texture,J=i.get(T),lt=i.get(w);T.addEventListener("dispose",O),I(T);let nt=T.textures,pt=T.isWebGLCubeRenderTarget===!0,At=nt.length>1;if(At||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=w.version,a.memory.textures++),pt){J.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){J.__webglFramebuffer[tt]=[];for(let et=0;et<w.mipmaps.length;et++)J.__webglFramebuffer[tt][et]=n.createFramebuffer()}else J.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(w.mipmaps.length>0){J.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)J.__webglFramebuffer[tt]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(At)for(let tt=0,et=nt.length;tt<et;tt++){let mt=i.get(nt[tt]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&gt(T)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let et=nt[tt];J.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[tt]);let mt=r.convert(et.format,et.colorSpace),It=r.convert(et.type),N=M(et.internalFormat,mt,It,et.normalized,et.colorSpace,T.isXRRenderTarget===!0),$=Pe(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,N,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,J.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),on(J.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),Ut(n.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)Me(J.__webglFramebuffer[tt][et],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else Me(J.__webglFramebuffer[tt],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);_(w)?b(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(At){for(let tt=0,et=nt.length;tt<et;tt++){let mt=nt[tt],It=i.get(mt),N=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(N=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,It.__webglTexture),Ut(N,mt),Me(J.__webglFramebuffer,T,mt,n.COLOR_ATTACHMENT0+tt,N,0),_(mt)&&b(N)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(tt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,lt.__webglTexture),Ut(tt,w),w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)Me(J.__webglFramebuffer[et],T,w,n.COLOR_ATTACHMENT0,tt,et);else Me(J.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,tt,0);_(w)?b(tt):w.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&An(T)}function Q(T){let w=T.textures;for(let J=0,lt=w.length;J<lt;J++){let nt=w[J];if(_(nt)&&nt.mipmapsAutoUpdate===!0){let pt=S(T),At=i.get(nt).__webglTexture;e.bindTexture(pt,At),b(pt),e.unbindTexture()}}}let xn=[];function Fe(T){if(T.samples>0){if(gt(T)===!1){let w=T.textures,J=T.width,lt=T.height,nt=n.COLOR_BUFFER_BIT,pt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(T),tt=w.length>1;if(tt)for(let mt=0;mt<w.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let mt=0;mt<w.length;mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[mt]);let It=i.get(w[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,It,0)}n.blitFramebuffer(0,0,J,lt,0,0,J,lt,nt,n.NEAREST),l===!0&&(xn.length=0,xn.push(n.COLOR_ATTACHMENT0+mt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&xn.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let mt=0;mt<w.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,At.__webglColorRenderbuffer[mt]);let It=i.get(w[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Pe(T){return Math.min(s.maxSamples,T.samples)}function gt(T){let w=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function tn(T){let w=a.render.frame;u.get(T)!==w&&(u.set(T,w),T.update())}function Qt(T,w){let J=T.colorSpace,lt=T.format,nt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||J!==ao&&J!==hs&&(he.getTransfer(J)===xe?(lt!==Xn||nt!==On)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",J)),w}function jt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=K,this.getTextureUnits=it,this.setTextureUnits=dt,this.setTexture2D=V,this.setTexture2DArray=j,this.setTexture3D=ot,this.setTextureCube=Z,this.rebindTextures=hn,this.setupRenderTarget=En,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=gt,this.dispose=R}function Nb(n,t){function e(i,s=hs){let r,a=he.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===Fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===So)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bd)return n.BYTE;if(i===Td)return n.SHORT;if(i===Ma)return n.UNSIGNED_SHORT;if(i===Nc)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===Ln)return n.HALF_FLOAT;if(i===Rd)return n.ALPHA;if(i===Eo)return n.RGB;if(i===Xn)return n.RGBA;if(i===Ui)return n.DEPTH_COMPONENT;if(i===Gi)return n.DEPTH_STENCIL;if(i===Uc)return n.RED;if(i===Oc)return n.RED_INTEGER;if(i===Ps)return n.RG;if(i===Hc)return n.RG_INTEGER;if(i===zc)return n.RGBA_INTEGER;if(i===Bo||i===To||i===Io||i===Ro)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gc||i===kc||i===Qc||i===Vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jc||i===Wc||i===Kc||i===Xc||i===qc||i===Do||i===Yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jc||i===Wc)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xc)return r.COMPRESSED_R11_EAC;if(i===qc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Do)return r.COMPRESSED_RG11_EAC;if(i===Yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jc||i===Zc||i===$c||i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===au||i===ou||i===lu||i===cu||i===uu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tu)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eu)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nu)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===iu)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===su)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ru)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===au)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ou)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lu)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cu)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uu)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hu||i===du||i===fu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hu)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pu||i===mu||i===Lo||i===gu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===pu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Fb=`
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

}`,jd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new yo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ve({vertexShader:Fb,fragmentShader:Pb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zd=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new jd,m={},v=e.getContextAttributes(),_=null,b=null,S=[],M=[],A=new qt,y=null,I=null,B=new fn;B.viewport=new ye;let F=new fn;F.viewport=new ye;let O=[B,F],E=new Dc,D=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let V=S[G];return V===void 0&&(V=new ma,S[G]=V),V.getTargetRaySpace()},this.getControllerGrip=function(G){let V=S[G];return V===void 0&&(V=new ma,S[G]=V),V.getGripSpace()},this.getHand=function(G){let V=S[G];return V===void 0&&(V=new ma,S[G]=V),V.getHandSpace()};function U(G){let V=M.indexOf(G.inputSource);if(V===-1)return;let j=S[V];j!==void 0&&(j.update(G.inputSource,G.frame,c||a),j.dispatchEvent({type:G.type,data:G.inputSource}))}function P(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",k);for(let G=0;G<S.length;G++){let V=M[G];V!==null&&(M[G]=null,S[G].disconnect(V))}D=null,R=null,p.reset();for(let G in m)delete m[G];if(t.setRenderTarget(_),f=null,h=null,d=null,s=null,b=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(A.width,A.height,!1),I!==null){let G=I.camera;G.fov=I.fov,G.zoom=I.zoom,G.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",P),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,ot=null,Z=null;v.depth&&(Z=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=v.stencil?Gi:Ui,ot=v.stencil?Er:vi);let rt={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(rt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new Ze(h.textureWidth,h.textureHeight,{format:Xn,type:On,depthTexture:new os(h.textureWidth,h.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let j={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ze(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(G){for(let V=0;V<G.removed.length;V++){let j=G.removed[V],ot=M.indexOf(j);ot>=0&&(M[ot]=null,S[ot].disconnect(j))}for(let V=0;V<G.added.length;V++){let j=G.added[V],ot=M.indexOf(j);if(ot===-1){for(let rt=0;rt<S.length;rt++)if(rt>=M.length){M.push(j),ot=rt;break}else if(M[rt]===null){M[rt]=j,ot=rt;break}if(ot===-1)break}let Z=S[ot];Z&&Z.connect(j)}}function L(G,V){V===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(V.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let V=G.near,j=G.far;p.texture!==null&&(p.depthNear>0&&(V=p.depthNear),p.depthFar>0&&(j=p.depthFar)),E.near=F.near=B.near=V,E.far=F.far=B.far=j,(D!==E.near||R!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,R=E.far),E.layers.mask=G.layers.mask|6,B.layers.mask=E.layers.mask&-5,F.layers.mask=E.layers.mask&-3;let ot=G.parent,Z=E.cameras;L(E,ot);for(let rt=0;rt<Z.length;rt++)L(Z[rt],ot);E.projectionMatrix.copy(B.projectionMatrix),E.projectionMatrixInverse.copy(B.projectionMatrixInverse),I===null&&G.isPerspectiveCamera&&(I={camera:G,fov:G.fov,zoom:G.zoom}),K(G,E,ot)};function K(G,V,j){j===null?G.matrix.copy(V.matrixWorld):(G.matrix.copy(j.matrixWorld),G.matrix.invert(),G.matrix.multiply(V.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(V.projectionMatrix),G.projectionMatrixInverse.copy(V.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=lc*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(G){l=G,h!==null&&(h.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(E)},this.getCameraTexture=function(G){return m[G]};let it=null;function dt(G,V){if(u=V.getViewerPose(c||a),g=V,u!==null){let j=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let ot=!1;j.length!==E.cameras.length&&(E.cameras.length=0,ot=!0);for(let at=0;at<j.length;at++){let Ut=j[at],Wt=null;if(f!==null)Wt=f.getViewport(Ut);else{let Ie=d.getViewSubImage(h,Ut);Wt=Ie.viewport,at===0&&(t.setRenderTargetTextures(b,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(b))}let Pt=O[at];Pt===void 0&&(Pt=new fn,Pt.layers.enable(at),Pt.viewport=new ye,O[at]=Pt),Pt.matrix.fromArray(Ut.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Ut.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),at===0&&(E.matrix.copy(Pt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ot===!0&&E.cameras.push(Pt)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let at=d.getDepthInformation(j[0]);at&&at.isValid&&at.texture&&p.init(at,s.renderState)}if(Z&&Z.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let at=0;at<j.length;at++){let Ut=j[at].camera;if(Ut){let Wt=m[Ut];Wt||(Wt=new yo,m[Ut]=Wt);let Pt=d.getCameraImage(Ut);Wt.sourceTexture=Pt}}}}for(let j=0;j<S.length;j++){let ot=M[j],Z=S[j];ot!==null&&Z!==void 0&&Z.update(ot,V,c||a)}it&&it(G,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),g=null}let _t=new k0;_t.setAnimationLoop(dt),this.setAnimationLoop=function(G){it=G},this.dispose=function(){}}},Ub=new $t,Z0=new Xt;Z0.set(-1,0,0,0,1,0,0,0,1);function Ob(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Od(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,_,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,b=v.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Z0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hb(n,t,e,i){let s={},r={};function a(v,_){let b=_.program;i.uniformBlockBinding(v,b,s[v.id])}function o(v,_){let b=s[v.id];b===void 0&&(g(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",p));let S=_.program;i.updateUBOMapping(v,S);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let _=n.createBuffer(),b=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],b=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,A=b.length;M<A;M++){let y=b[M];if(Array.isArray(y))for(let I=0,B=y.length;I<B;I++)u(y[I],M,I,S);else u(y,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,_,b,S){if(h(v,_,b,S)===!0){let M=v.__offset,A=v.value;if(Array.isArray(A)){let y=0;for(let I=0;I<A.length;I++){let B=A[I],F=x(B,!0);d(B,v.__data,y),y+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(A,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function d(v,_,b){typeof v=="number"||typeof v=="boolean"?_[b]=v:v.isMatrix3?(_[b]=v.elements[0],_[b+1]=v.elements[1],_[b+2]=v.elements[2],_[b+3]=0,_[b+4]=v.elements[3],_[b+5]=v.elements[4],_[b+6]=v.elements[5],_[b+7]=0,_[b+8]=v.elements[6],_[b+9]=v.elements[7],_[b+10]=v.elements[8],_[b+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-b),b):v.toArray(_,b)}function h(v,_,b,S){let M=v.value,A=_+"_"+b;if(Array.isArray(M)){S[A]===void 0&&(S[A]=[]);let y=S[A],I=!1;for(let B=0;B<M.length;B++)f(M[B],y,B)===!0&&(I=!0);return I}return f(M,S,A)}function f(v,_,b){if(_[b]===void 0)return typeof v=="number"||typeof v=="boolean"?_[b]=v:ArrayBuffer.isView(v)?_[b]=v.slice():_[b]=v.clone(),!0;{let S=_[b];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return _[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function g(v){let _=v.uniforms,b=0,S=16;for(let A=0,y=_.length;A<y;A++){let I=Array.isArray(_[A])?_[A]:[_[A]];for(let B=0,F=I.length;B<F;B++){let O=I[B],E=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(_[A])||Array.isArray(O.value),R=b;for(let P=0,k=E.length;P<k;P++){let L=E[P],K=x(L,D),it=b%S,dt=it%K.boundary,_t=it+dt;b+=dt,_t!==0&&S-_t<K.storage&&(b+=S-_t),P===0&&(R=b),b+=K.storage}let U=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new U((b-R)/Float32Array.BYTES_PER_ELEMENT),O.__offset=R}}let M=b%S;return M>0&&(b+=S-M),v.__size=b,v.__cache={},this}function x(v,_){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(v){let _=v.target;_.removeEventListener("dispose",p),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var zb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function Gb(){return ki===null&&(ki=new go(zb,16,16,Ps,Ln),ki.name="DFG_LUT",ki.minFilter=Je,ki.magFilter=Je,ki.wrapS=Fi,ki.wrapT=Fi,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Cu=class{constructor(t={}){let{canvas:e=h0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=On}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=f,p=new Set([zc,Hc,Oc]),m=new Set([On,vi,Ma,Er,Fc,Pc]),v=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,A=[],y=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,F=!1,O=null,E=null,D=null,R=null;this._outputColorSpace=dn;let U=0,P=0,k=null,L=-1,K=null,it=new ye,dt=new ye,_t=null,G=new Bt(0),V=0,j=e.width,ot=e.height,Z=1,rt=null,Mt=null,at=new ye(0,0,j,ot),Ut=new ye(0,0,j,ot),Wt=!1,Pt=new Ts,Ie=new dc,ce=!1,gn=!1,Me=new $t,on=new z,Qe=new ye,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hn=!1;function En(){return k===null?Z:1}let Q=i;function xn(C,H){return e.getContext(C,H)}let Fe,Pe,gt,tn,Qt,jt,T,w,J,lt,nt,pt,At,tt,et,mt,It,N,$,ct,ft,yt,wt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),Q===null){let H="webgl2";if(Q=xn(H,C),Q===null)throw xn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(C){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Jt("WebGLRenderer: "+C.message),C}function Vt(){Fe=new Z1(Q),Fe.init(),ft=new Nb(Q,Fe),Pe=new G1(Q,Fe,t,ft),gt=new Db(Q,Fe),Pe.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),E=Q.createFramebuffer(),D=Q.createFramebuffer(),R=Q.createFramebuffer(),tn=new ey(Q),Qt=new xb,jt=new Lb(Q,Fe,gt,Qt,Pe,ft,tn),T=new j1(B),w=new tv(Q),yt=new H1(Q,w),J=new $1(Q,w,tn,yt),lt=new iy(Q,J,w,yt,tn),N=new ny(Q,Pe,jt),et=new k1(Qt),nt=new Ab(B,T,Fe,Pe,yt,et),pt=new Ob(B,Qt),At=new Mb,tt=new Sb(Fe),It=new O1(B,T,gt,lt,g,l),mt=new Rb(B,lt,Pe),wt=new Hb(Q,tn,Pe,gt),$=new z1(Q,Fe,tn),ct=new ty(Q,Fe,tn),tn.programs=nt.programs,B.capabilities=Pe,B.extensions=Fe,B.properties=Qt,B.renderLists=At,B.shadowMap=mt,B.state=gt,B.info=tn}x!==On&&(I=new ry(x,e.width,e.height,o,s,r));let ut=new Zd(B,Q);this.xr=ut,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let C=Fe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Fe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C===void 0||C===Z||(Z=C,this.setSize(j,ot,!1))},this.getSize=function(C){return C.set(j,ot)},this.setSize=function(C,H,q=!0){if(ut.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,ot=H,e.width=Math.floor(C*Z),e.height=Math.floor(H*Z),q===!0&&(e.style.width=C+"px",e.style.height=H+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(j*Z,ot*Z).floor()},this.setDrawingBufferSize=function(C,H,q){j=C,ot=H,Z=q,e.width=Math.floor(C*q),e.height=Math.floor(H*q),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(x===On){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(it)},this.getViewport=function(C){return C.copy(at)},this.setViewport=function(C,H,q,W){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,H,q,W),gt.viewport(it.copy(at).multiplyScalar(En()).round())},this.getScissor=function(C){return C.copy(Ut)},this.setScissor=function(C,H,q,W){C.isVector4?Ut.set(C.x,C.y,C.z,C.w):Ut.set(C,H,q,W),gt.scissor(dt.copy(Ut).multiplyScalar(En()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(C){gt.setScissorTest(Wt=C)},this.setOpaqueSort=function(C){rt=C},this.setTransparentSort=function(C){Mt=C},this.getClearColor=function(C){return C.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,q=!0){let W=0;if(C){let X=!1;if(k!==null){let xt=k.texture.format;X=p.has(xt)}if(X){let xt=k.texture.type,Rt=m.has(xt),vt=It.getClearColor(),Et=It.getClearAlpha(),Ht=vt.r,Kt=vt.g,ue=vt.b;Rt?(v[0]=Ht,v[1]=Kt,v[2]=ue,v[3]=Et,Q.clearBufferuiv(Q.COLOR,0,v)):(_[0]=Ht,_[1]=Kt,_[2]=ue,_[3]=Et,Q.clearBufferiv(Q.COLOR,0,_))}else W|=Q.COLOR_BUFFER_BIT}H&&(W|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&Q.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),I!==null&&I.dispose(),It.dispose(),At.dispose(),tt.dispose(),jt.dispose(),Qt.dispose(),T.dispose(),lt.dispose(),J.dispose(),yt.dispose(),wt.dispose(),nt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Gp),ut.removeEventListener("sessionend",kp),pr.stop()};function ee(C){C.preventDefault(),co("WebGLRenderer: Context Lost."),F=!0}function Ft(){co("WebGLRenderer: Context Restored."),F=!1;let C=tn.autoReset,H=mt.enabled,q=mt.autoUpdate,W=mt.needsUpdate,X=mt.type;Vt(),tn.autoReset=C,mt.enabled=H,mt.autoUpdate=q,mt.needsUpdate=W,mt.type=X}function Ct(C){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ne(C){let H=C.target;H.removeEventListener("dispose",ne),qe(H)}function qe(C){ci(C),Qt.remove(C)}function ci(C){let H=Qt.get(C).programs;H!==void 0&&(H.forEach(function(q){nt.releaseProgram(q)}),(C.isShaderMaterial||C.isNodeMaterial)&&nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,q,W,X,xt){H===null&&(H=An);let Rt=X.isMesh&&X.matrixWorld.determinantAffine()<0,vt=cx(C,H,q,W,X);gt.setMaterial(W,Rt);let Et=q.index,Ht=1;if(W.wireframe===!0){if(Et=J.getWireframeAttribute(q),Et===void 0)return;Ht=2}let Kt=q.drawRange,ue=q.attributes.position,Nt=Kt.start*Ht,le=(Kt.start+Kt.count)*Ht;xt!==null&&(Nt=Math.max(Nt,xt.start*Ht),le=Math.min(le,(xt.start+xt.count)*Ht)),Et!==null?(Nt=Math.max(Nt,0),le=Math.min(le,Et.count)):ue!=null&&(Nt=Math.max(Nt,0),le=Math.min(le,ue.count));let ze=le-Nt;if(ze<0||ze===1/0)return;yt.setup(X,W,vt,q,Et);let Te,Ce=$;if(Et!==null&&(Te=w.get(Et),Ce=ct,Ce.setIndex(Te)),X.isMesh)W.wireframe===!0?(gt.setLineWidth(W.wireframeLinewidth*En()),Ce.setMode(Q.LINES)):Ce.setMode(Q.TRIANGLES);else if(X.isLine){let vn=W.linewidth;vn===void 0&&(vn=1),gt.setLineWidth(vn*En()),X.isLineSegments?Ce.setMode(Q.LINES):X.isLineLoop?Ce.setMode(Q.LINE_LOOP):Ce.setMode(Q.LINE_STRIP)}else X.isPoints?Ce.setMode(Q.POINTS):X.isSprite&&Ce.setMode(Q.TRIANGLES);if(X.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))Ce.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let vn=X._multiDrawStarts,Dt=X._multiDrawCounts,Bn=X._multiDrawCount,ge=Et?w.get(Et).bytesPerElement:1,mr=Qt.get(W).currentProgram.getUniforms();for(let Mn=0;Mn<Bn;Mn++)mr.setValue(Q,"_gl_DrawID",Mn),Ce.render(vn[Mn]/ge,Dt[Mn])}else if(X.isInstancedMesh)Ce.renderInstances(Nt,ze,X.count);else if(q.isInstancedBufferGeometry){let vn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,vn);Ce.renderInstances(Nt,ze,Dt)}else Ce.render(Nt,ze)};function zp(C,H,q,W){O!==null&&C.isNodeMaterial&&O.setObject(W,C),ce===!0&&et.setState(C,q,!1),C.transparent===!0&&C.side===_e&&C.forceSinglePass===!1?(C.side=cn,C.needsUpdate=!0,ja(C,H,W),C.side=zi,C.needsUpdate=!0,ja(C,H,W),C.side=_e):ja(C,H,W)}this.compile=function(C,H,q=null){q===null&&(q=C),O!==null&&O.renderStart(C,H,q),M=tt.get(q),M.init(H),y.push(M),q.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),C!==q&&C.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),gn=this.localClippingEnabled,ce=et.init(this.clippingPlanes,gn),ce===!0&&et.setGlobalState(this.clippingPlanes,H),O!==null&&mt.render(M.state.shadowsArray,q,H);let W=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){let vt=xt[Rt];zp(vt,q,H,X),W.add(vt)}else zp(xt,q,H,X),W.add(xt)}),M=y.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(C,H,q=null){let W=this.compile(C,H,q);return new Promise(X=>{function xt(){if(W.forEach(function(Rt){let Et=Qt.get(Rt).currentProgram;(Et===void 0||Et.isReady())&&W.delete(Rt)}),W.size===0){X(C);return}setTimeout(xt,10)}Fe.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Dh=null;function ox(C){Dh&&Dh(C)}function Gp(){pr.stop()}function kp(){pr.start()}let pr=new k0;pr.setAnimationLoop(ox),typeof self<"u"&&pr.setContext(self),this.setAnimationLoop=function(C){Dh=C,ut.setAnimationLoop(C),C===null?pr.stop():pr.start()},ut.addEventListener("sessionstart",Gp),ut.addEventListener("sessionend",kp),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(C,H);let q=ut.enabled===!0&&ut.isPresenting===!0,W=I!==null&&(k===null||q)&&I.begin(B,k);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(H),H=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(B,C,H,k),M=tt.get(C,y.length),M.init(H),M.state.textureUnits=jt.getTextureUnits(),y.push(M),Me.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ie.setFromArrayCamera(H):Pt.setFromProjectionMatrix(Me,ei,H.reversedDepth),gn=this.localClippingEnabled,ce=et.init(this.clippingPlanes,gn),S=At.get(C,A.length),S.init(),A.push(S),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Rt=B.xr.getDepthSensingMesh();Rt!==null&&Lh(Rt,H,-1/0,B.sortObjects)}Lh(C,H,0,B.sortObjects),S.finish(),O!==null&&O.updateLights(M.state.lightsArray),B.sortObjects===!0&&S.sort(rt,Mt),hn=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,hn&&It.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),ce===!0&&et.beginShadows();let X=M.state.shadowsArray;if(mt.render(X,C,H),ce===!0&&et.endShadows(),(W&&I.hasRenderPass())===!1){let Rt=S.opaque,vt=S.transmissive;if(M.setupLights(),H.isArrayCamera){let Et=H.cameras;if(vt.length>0)for(let Ht=0,Kt=Et.length;Ht<Kt;Ht++){let ue=Et[Ht];Vp(Rt,vt,C,ue)}hn&&It.render(C);for(let Ht=0,Kt=Et.length;Ht<Kt;Ht++){let ue=Et[Ht];Qp(S,C,ue,ue.viewport)}}else vt.length>0&&Vp(Rt,vt,C,H),hn&&It.render(C),Qp(S,C,H)}k!==null&&P===0&&(jt.updateMultisampleRenderTarget(k),jt.updateRenderTargetMipmap(k)),W&&I.end(B),C.isScene===!0&&C.onAfterRender(B,C,H),yt.resetDefaultState(),L=-1,K=null,y.pop(),y.length>0?(M=y[y.length-1],jt.setTextureUnits(M.state.textureUnits),ce===!0&&et.setGlobalState(B.clippingPlanes,M.state.camera)):M=null,A.pop(),A.length>0?S=A[A.length-1]:S=null,O!==null&&O.renderEnd()};function Lh(C,H,q,W){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let Rt=H.isArrayCamera?Ie:Pt;if(!C.frustumCulled||C.intersectsFrustum(Rt)){W&&Qe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Me);let vt=lt.update(C),Et=C.material;Et.visible&&S.push(C,vt,Et,q,Qe.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let Rt=H.isArrayCamera?Ie:Pt;if(!C.frustumCulled||C.intersectsFrustum(Rt)){let vt=lt.update(C),Et=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Qe.copy(C.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Qe.copy(vt.boundingSphere.center)),Qe.applyMatrix4(C.matrixWorld).applyMatrix4(Me)),Array.isArray(Et)){let Ht=vt.groups;for(let Kt=0,ue=Ht.length;Kt<ue;Kt++){let Nt=Ht[Kt],le=Et[Nt.materialIndex];le&&le.visible&&S.push(C,vt,le,q,Qe.z,Nt,H)}}else Et.visible&&S.push(C,vt,Et,q,Qe.z,null,H)}}}let xt=C.children;for(let Rt=0,vt=xt.length;Rt<vt;Rt++)Lh(xt[Rt],H,q,W)}function Qp(C,H,q,W){let{opaque:X,transmissive:xt,transparent:Rt}=C;M.setupLightsView(q),ce===!0&&et.setGlobalState(B.clippingPlanes,q),W&&gt.viewport(it.copy(W)),X.length>0&&vl(X,H,q),xt.length>0&&vl(xt,H,q),Rt.length>0&&vl(Rt,H,q),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Vp(C,H,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Nt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Ze(1,1,{generateMipmaps:!0,type:Nt?Ln:On,minFilter:us,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let xt=M.state.transmissionRenderTarget[W.id],Rt=W.viewport||it;xt.setSize(Rt.z*B.transmissionResolutionScale,Rt.w*B.transmissionResolutionScale);let vt=B.getRenderTarget(),Et=B.getActiveCubeFace(),Ht=B.getActiveMipmapLevel();B.setRenderTarget(xt),B.getClearColor(G),V=B.getClearAlpha(),V<1&&B.setClearColor(16777215,.5),B.clear(),hn&&It.render(q);let Kt=B.toneMapping;B.toneMapping=ii;let ue=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),ce===!0&&et.setGlobalState(B.clippingPlanes,W),vl(C,q,W),jt.updateMultisampleRenderTarget(xt),jt.updateRenderTargetMipmap(xt),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let le=0,ze=H.length;le<ze;le++){let Te=H[le],{object:Ce,geometry:vn,material:Dt,group:Bn}=Te;if(Dt.side===_e&&Ce.layers.test(W.layers)){let ge=Dt.side;Dt.side=cn,Dt.needsUpdate=!0,Jp(Ce,q,W,vn,Dt,Bn),Dt.side=ge,Dt.needsUpdate=!0,Nt=!0}}Nt===!0&&(jt.updateMultisampleRenderTarget(xt),jt.updateRenderTargetMipmap(xt))}B.setRenderTarget(vt,Et,Ht),B.setClearColor(G,V),ue!==void 0&&(W.viewport=ue),B.toneMapping=Kt}function vl(C,H,q){let W=H.isScene===!0?H.overrideMaterial:null;for(let X=0,xt=C.length;X<xt;X++){let Rt=C[X],{object:vt,geometry:Et,group:Ht}=Rt,Kt=Rt.material;Kt.allowOverride===!0&&W!==null&&(Kt=W),vt.layers.test(q.layers)&&Jp(vt,H,q,Et,Kt,Ht)}}function Jp(C,H,q,W,X,xt){O!==null&&X.isNodeMaterial&&O.setObject(C,X),C.onBeforeRender(B,H,q,W,X,xt),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(B,H,q,W,C,xt),X.transparent===!0&&X.side===_e&&X.forceSinglePass===!1?(X.side=cn,X.needsUpdate=!0,B.renderBufferDirect(q,H,W,X,C,xt),X.side=zi,X.needsUpdate=!0,B.renderBufferDirect(q,H,W,X,C,xt),X.side=_e):B.renderBufferDirect(q,H,W,X,C,xt),C.onAfterRender(B,H,q,W,X,xt)}function Wp(C){let H=0;for(let q of C)q.texture!==null&&H++;return H}function ja(C,H,q){H.isScene!==!0&&(H=An);let W=Qt.get(C),X=M.state.lights,xt=M.state.shadowsArray,Rt=X.state.version,vt=nt.getParameters(C,X.state,xt,H,q,M.state.lightProbeGridArray),Et=nt.getProgramCacheKey(vt),Ht=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,W.fog=H.fog;let Kt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=T.get(C.envMap||W.environment,Kt),W.envMapRotation=W.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Ht===void 0&&(C.addEventListener("dispose",ne),Ht=new Map,W.programs=Ht,W.programVariants=new Map);let ue=Ht.get(Et);if(ue!==void 0){if(W.currentProgram===ue&&W.lightsStateVersion===Rt)return Xp(C,vt),ue}else vt.uniforms=nt.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,q,vt),C.onBeforeCompile(vt,B),ue=nt.acquireProgram(vt,Et),Ht.set(Et,ue),W.uniforms=vt.uniforms;let Nt=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Nt.clippingPlanes=et.uniform),Xp(C,vt),W.needsLights=hx(C),W.lightsStateVersion=Rt,W.needsLights&&(Nt.ambientLightColor.value=X.state.ambient,Nt.sunLights.value=X.state.sun,Nt.sunLightShadows.value=X.state.sunShadow,Nt.directionalLights.value=X.state.directional,Nt.directionalLightShadows.value=X.state.directionalShadow,Nt.spotLights.value=X.state.spot,Nt.spotLightShadows.value=X.state.spotShadow,Nt.rectAreaLights.value=X.state.rectArea,Nt.ltc_1.value=X.state.rectAreaLTC1,Nt.ltc_2.value=X.state.rectAreaLTC2,Nt.pointLights.value=X.state.point,Nt.pointLightShadows.value=X.state.pointShadow,Nt.hemisphereLights.value=X.state.hemi,Nt.sunShadowMatrix.value=X.state.sunShadowMatrix,Nt.sunShadowCascade.value=X.state.sunShadowCascade,Nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Nt.spotLightMatrix.value=X.state.spotLightMatrix,Nt.spotLightMap.value=X.state.spotLightMap,Nt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Wp(M.state.lightProbeGridArray),W.currentProgram=ue,W.uniformsList=null,ue}function lx(C,H,q,W,X){let xt=Qt.get(C),Rt=xt.currentProgram.id+","+W+","+X,vt=xt.programVariants.get(Rt);return vt===void 0?(vt=ja(C,H,q),xt.programVariants.set(Rt,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=W,xt.toneMapping=X),vt}function Kp(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=ba.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Xp(C,H){let q=Qt.get(C);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function cx(C,H,q,W,X){H.isScene!==!0&&(H=An),jt.resetTextureUnits();let xt=H.fog,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?H.environment:null,vt=k===null?B.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:he.workingColorSpace,Et=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ht=T.get(W.envMap||Rt,Et),Kt=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ue=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!q.morphAttributes.position,le=!!q.morphAttributes.normal,ze=!!q.morphAttributes.color,Te=ii;W.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Te=B.toneMapping);let Ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,vn=Ce!==void 0?Ce.length:0,Dt=Qt.get(W),Bn=M.state.lights;if(ce===!0&&(gn===!0||C!==K)){let Re=C===K&&W.id===L;et.setState(W,C,Re)}let ge=!1,mr=!1;W.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Bn.state.version||X.isBatchedMesh&&Dt.batching===!1||!X.isBatchedMesh&&Dt.batching===!0||X.isBatchedMesh&&Dt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Dt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Dt.instancing===!1||!X.isInstancedMesh&&Dt.instancing===!0||X.isSkinnedMesh&&Dt.skinning===!1||!X.isSkinnedMesh&&Dt.skinning===!0||X.isInstancedMesh&&Dt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Dt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Dt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Dt.instancingMorph===!1&&X.morphTexture!==null||Dt.envMap!==Ht||W.fog===!0&&Dt.fog!==xt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==et.numPlanes||Dt.numIntersection!==et.numIntersection)||Dt.vertexAlphas!==Kt||Dt.vertexTangents!==ue||Dt.morphTargets!==Nt||Dt.morphNormals!==le||Dt.morphColors!==ze||Dt.morphTargetsCount!==vn||Dt.numLightProbeGrids!==Wp(M.state.lightProbeGridArray)?ge=!0:(Dt.outputColorSpace!==vt||Dt.toneMapping!==Te)&&(mr=!0):(ge=!0,Dt.__version=W.version);let Mn=Dt.currentProgram;(ge===!0||mr===!0)&&(Mn=mr===!0?lx(W,H,X,vt,Te):ja(W,H,X),O&&W.isNodeMaterial&&O.onUpdateProgram(W,Mn,Dt));let Ml=!1,ys=!1,gr=!1,fe=Mn.getUniforms(),ln=Dt.uniforms;if(gt.useProgram(Mn.program)&&(Ml=!0,ys=!0,gr=!0),W.id!==L&&(L=W.id,ys=!0),Ml||K!==C){gt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),fe.setValue(Q,"projectionMatrix",C.projectionMatrix),fe.setValue(Q,"viewMatrix",C.matrixWorldInverse);let en=fe.map.cameraPosition;en!==void 0&&en.setValue(Q,on.setFromMatrixPosition(C.matrixWorld)),Pe.logarithmicDepthBuffer&&fe.setValue(Q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&fe.setValue(Q,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,ys=!0,gr=!0)}if(Dt.needsLights&&(Bn.state.sunShadowMap.length>0&&fe.setValue(Q,"sunShadowMap",Bn.state.sunShadowMap,jt),Bn.state.directionalShadowMap.length>0&&fe.setValue(Q,"directionalShadowMap",Bn.state.directionalShadowMap,jt),Bn.state.spotShadowMap.length>0&&fe.setValue(Q,"spotShadowMap",Bn.state.spotShadowMap,jt),Bn.state.pointShadowMap.length>0&&fe.setValue(Q,"pointShadowMap",Bn.state.pointShadowMap,jt)),X.isSkinnedMesh){fe.setOptional(Q,X,"bindMatrix"),fe.setOptional(Q,X,"bindMatrixInverse");let Re=X.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),fe.setValue(Q,"boneTexture",Re.boneTexture,jt))}X.isBatchedMesh&&(fe.setOptional(Q,X,"batchingTexture"),fe.setValue(Q,"batchingTexture",X._matricesTexture,jt),fe.setOptional(Q,X,"batchingIdTexture"),fe.setValue(Q,"batchingIdTexture",X._indirectTexture,jt),fe.setOptional(Q,X,"batchingColorTexture"),X._colorsTexture!==null&&fe.setValue(Q,"batchingColorTexture",X._colorsTexture,jt));let ui=q.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&N.update(X,q,Mn),(ys||Dt.receiveShadow!==X.receiveShadow)&&(Dt.receiveShadow=X.receiveShadow,fe.setValue(Q,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&H.environment!==null&&(ln.envMapIntensity.value=H.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Gb()),ys){if(fe.setValue(Q,"toneMappingExposure",B.toneMappingExposure),Dt.needsLights&&ux(ln,gr),xt&&W.fog===!0&&pt.refreshFogUniforms(ln,xt),pt.refreshMaterialUniforms(ln,W,Z,ot,M.state.transmissionRenderTarget[C.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Re=b,en=0;for(let Di of M.state.lightProbeGridArray)Di.texture!==null&&(Re.textures[en]=Di.texture,Re.min[en]=Di.boundingBox.min,Re.max[en]=Di.boundingBox.max,Re.resolution[en]=Di.resolution,Re.intensity[en]=Di.intensity,en++);for(let Di in Re)Re[Di].length=en;ln.probesSH.value=Re.textures,ln.probesMin.value=Re.min,ln.probesMax.value=Re.max,ln.probesResolution.value=Re.resolution,ln.probesIntensity.value=Re.intensity}ba.upload(Q,Kp(Dt),ln,jt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ba.upload(Q,Kp(Dt),ln,jt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&fe.setValue(Q,"center",X.center),fe.setValue(Q,"modelViewMatrix",X.modelViewMatrix),fe.setValue(Q,"normalMatrix",X.normalMatrix),fe.setValue(Q,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Re=W.uniformsGroups;for(let en=0,Di=Re.length;en<Di;en++){let Yp=Re[en];wt.update(Yp,Mn),wt.bind(Yp,Mn)}}return Mn}function ux(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function hx(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(C,H,q){let W=Qt.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Qt.get(C.texture).__webglTexture=H,Qt.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let q=Qt.get(C);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,q=0){k=C,U=H,P=q;let W=null,X=!1,xt=!1;if(C){let vt=Qt.get(C);if(vt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(Q.FRAMEBUFFER,vt.__webglFramebuffer),it.copy(C.viewport),dt.copy(C.scissor),_t=C.scissorTest,gt.viewport(it),gt.scissor(dt),gt.setScissorTest(_t),L=-1;return}else if(vt.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(vt.__hasExternalTextures)jt.rebindTextures(C,Qt.get(C.texture).__webglTexture,Qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Kt=C.depthTexture;if(vt.__boundDepthTexture!==Kt){if(Kt!==null&&Qt.has(Kt)&&(C.width!==Kt.image.width||C.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}let Et=C.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(xt=!0);let Ht=Qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ht[H])?W=Ht[H][q]:W=Ht[H],X=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?W=Qt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ht)?W=Ht[q]:W=Ht,it.copy(C.viewport),dt.copy(C.scissor),_t=C.scissorTest}else it.copy(at).multiplyScalar(Z).round(),dt.copy(Ut).multiplyScalar(Z).round(),_t=Wt;if(q!==0&&(W=E),gt.bindFramebuffer(Q.FRAMEBUFFER,W)&&gt.drawBuffers(C,W),gt.viewport(it),gt.scissor(dt),gt.setScissorTest(_t),X){let vt=Qt.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+H,vt.__webglTexture,q)}else if(xt){let vt=H;for(let Et=0;Et<C.textures.length;Et++){let Ht=Qt.get(C.textures[Et]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Et,Ht.__webglTexture,q,vt)}}else if(C!==null&&q!==0){let vt=Qt.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,vt.__webglTexture,q)}L=-1};function qp(C){let H=Qt.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=Pe.textureFormatReadable(C.format),H.__typeReadable=Pe.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,q,W,X,xt,Rt,vt=0){if(!(C&&C.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ht=gt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Et);try{let Kt=C.textures[vt],ue=Kt.format,Nt=Kt.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+vt);let le=qp(Kt);if(le.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-W&&q>=0&&q<=C.height-X&&Q.readPixels(H,q,W,X,ft.convert(ue),ft.convert(Nt),xt)}finally{gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(C,H,q,W,X,xt,Rt,vt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(H>=0&&H<=C.width-W&&q>=0&&q<=C.height-X){let Ht=gt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Et);let Kt=C.textures[vt],ue=Kt.format,Nt=Kt.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+vt);let le=qp(Kt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ze),Q.bufferData(Q.PIXEL_PACK_BUFFER,xt.byteLength,Q.STREAM_READ),Q.readPixels(H,q,W,X,ft.convert(ue),ft.convert(Nt),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Ht);let Te=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await f0(Q,Te,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ze),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,xt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(ze),Q.deleteSync(Te),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,q=0){let W=Math.pow(2,-q),X=Math.floor(C.image.width*W),xt=Math.floor(C.image.height*W),Rt=H!==null?H.x:0,vt=H!==null?H.y:0;jt.setTexture2D(C,0),gt.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,q,0,0,Rt,vt,X,xt),gt.unbindTexture()},this.copyTextureToTexture=function(C,H,q=null,W=null,X=0,xt=0){let Rt,vt,Et,Ht,Kt,ue,Nt,le,ze,Te=C.isCompressedTexture?C.mipmaps[xt]:C.image;if(q!==null)Rt=q.max.x-q.min.x,vt=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,Ht=q.min.x,Kt=q.min.y,ue=q.isBox3?q.min.z:0;else{let fe=Math.pow(2,-X);Rt=Math.floor(C.width*fe),vt=Math.floor(C.height*fe),C.isDataArrayTexture?Et=Te.depth:C.isData3DTexture?Et=Math.floor(Te.depth*fe):Et=1,Ht=0,Kt=0,ue=0}W!==null?(Nt=W.x,le=W.y,ze=W.z):(Nt=0,le=0,ze=0);let Ce=ft.convert(H.format),vn=ft.convert(H.type),Dt;H.isData3DTexture?(jt.setTexture3D(H,0),Dt=Q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(jt.setTexture2DArray(H,0),Dt=Q.TEXTURE_2D_ARRAY):(jt.setTexture2D(H,0),Dt=Q.TEXTURE_2D),gt.activeTexture(Q.TEXTURE0),gt.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,H.flipY),gt.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),gt.pixelStorei(Q.UNPACK_ALIGNMENT,H.unpackAlignment);let Bn=gt.getParameter(Q.UNPACK_ROW_LENGTH),ge=gt.getParameter(Q.UNPACK_IMAGE_HEIGHT),mr=gt.getParameter(Q.UNPACK_SKIP_PIXELS),Mn=gt.getParameter(Q.UNPACK_SKIP_ROWS),Ml=gt.getParameter(Q.UNPACK_SKIP_IMAGES);gt.pixelStorei(Q.UNPACK_ROW_LENGTH,Te.width),gt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Te.height),gt.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ht),gt.pixelStorei(Q.UNPACK_SKIP_ROWS,Kt),gt.pixelStorei(Q.UNPACK_SKIP_IMAGES,ue);let ys=C.isDataArrayTexture||C.isData3DTexture,gr=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let fe=Qt.get(C),ln=Qt.get(H),ui=Qt.get(fe.__renderTarget),Re=Qt.get(ln.__renderTarget);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,ui.__webglFramebuffer),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let en=0;en<Et;en++)ys&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Qt.get(C).__webglTexture,X,ue+en),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Qt.get(H).__webglTexture,xt,ze+en)),Q.blitFramebuffer(Ht,Kt,Ht+Rt,Kt+vt,Nt,le,Nt+Rt,le+vt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||Qt.has(C)){let fe=Qt.get(C),ln=Qt.get(H);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,D),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,R);for(let ui=0;ui<Et;ui++)ys?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,fe.__webglTexture,X,ue+ui):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,fe.__webglTexture,X),gr?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ln.__webglTexture,xt,ze+ui):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,ln.__webglTexture,xt),X!==0?Q.blitFramebuffer(Ht,Kt,Ht+Rt,Kt+vt,Nt,le,Nt+Rt,le+vt,Q.COLOR_BUFFER_BIT,Q.NEAREST):gr?Q.copyTexSubImage3D(Dt,xt,Nt,le,ze+ui,Ht,Kt,Rt,vt):Q.copyTexSubImage2D(Dt,xt,Nt,le,Ht,Kt,Rt,vt);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else gr?C.isDataTexture||C.isData3DTexture?Q.texSubImage3D(Dt,xt,Nt,le,ze,Rt,vt,Et,Ce,vn,Te.data):H.isCompressedArrayTexture?Q.compressedTexSubImage3D(Dt,xt,Nt,le,ze,Te.width,Te.height,Et,Ce,Te.data):Q.texSubImage3D(Dt,xt,Nt,le,ze,Rt,vt,Et,Ce,vn,Te):C.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,xt,Nt,le,Rt,vt,Ce,vn,Te.data):C.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,xt,Nt,le,Te.width,Te.height,Ce,Te.data):Q.texSubImage2D(Q.TEXTURE_2D,xt,Nt,le,Rt,vt,Ce,vn,Te);gt.pixelStorei(Q.UNPACK_ROW_LENGTH,Bn),gt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ge),gt.pixelStorei(Q.UNPACK_SKIP_PIXELS,mr),gt.pixelStorei(Q.UNPACK_SKIP_ROWS,Mn),gt.pixelStorei(Q.UNPACK_SKIP_IMAGES,Ml),xt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&Q.generateMipmap(Dt),gt.unbindTexture()},this.initRenderTarget=function(C){Qt.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),gt.unbindTexture()},this.resetState=function(){U=0,P=0,k=null,gt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var $d=Math.PI/180,Eu=n=>n*n*n*(n*(6*n-15)+10),_a=(n,t,e)=>n<t?t:n>e?e:n,Vi=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],Po=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Oe=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Sa=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],ds=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},Bu=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function tf(n,t,e,i,s=0){let r=Math.cos(t),a=Math.sin(t),o=1/(n*a),l=e/(o*(1-i)),c=Math.round(l/1.5),u=l/c,d=6,h=v=>_a(Math.min(v,1-v)/i,0,1),f=[],g=0,x=0,p=0,m=0;for(let v=0;v<c;v++){let _=Math.cos(g),b=Math.sin(g);f.push({p:[x,p,m],u:[-a*b,_,r*b],c:s*o*h(v/c)*r*r/a});for(let S=0;S<d;S++){let M=o*h((v+(S+.5)/d)/c)*u/d,A=g+M/2;g+=M,x+=(r*r+a*a*Math.cos(A))*u/d,p+=a*Math.sin(A)*u/d,m+=r*a*(1-Math.cos(A))*u/d}}return{pts:f,fin:[x,p,m],L:l}}var $0={};function kb(n,t){return $0["O"+n+"_"+t]||=(()=>{let e=.9,i=Math.PI/2;for(let s=0;s<40;s++){let r=(e+i)/2;tf(n,r,2*Math.PI,.2).fin[2]>t?e=r:i=r}return tf(n,(e+i)/2,2*Math.PI,.2)})()}function Qb(n,t,e){return $0["T"+n+"_"+t+"_"+e]||=(()=>{let i=t>1?.2:.3,s=t*2*Math.PI/(n*(1-i)),r=_a(e*s,.3,.8);return tf(1/(s*r),Math.asin(r),t*2*Math.PI,i,1.4)})()}function Rr(n,t,e=[0,t,0],i=0){let s=[],r=[],a=e,o=i,l=0,c=h=>[Math.sin(h),0,Math.cos(h)],u=h=>[-Math.cos(h),0,Math.sin(h)],d=(h,f)=>s.push({p:h,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,cv:0,pz:l,...f});return n.forEach(([h,f,g,x],p)=>{if(r.push(s.length),l=p,h==="S"||h==="R"||h==="G"||h==="L"){let m=(h==="S"?g:{})||{},v=h==="S"?m.dy||0:g,_=Math.max(3,f),b=n[p-1],S=h==="G"?(2*b[2]/b[1]-v/_)*_/Math.PI:0,M=Math.max(2,Math.round(_/1.5)),A=a,y=c(o);for(let I=0;I<M;I++){let B=I/M,F=h==="R"?v*B*B:h==="L"?v*(2*B-B*B):h==="G"?v*B+Math.sin(Math.PI*B)*S:v*Eu(B);m.baches&&(F+=m.alto*.5*(1-Math.cos(2*Math.PI*m.baches*B))*Eu(_a(Math.min(B,1-B)*m.baches,0,1))),d(Vi(Vi(A,y,_*B),[0,1,0],F),{gap:h==="G"?1:0,boost:m.turbo||0,rampa:h==="R"||h==="L"?1:0,malla:h==="G"||h==="L"&&_*B<84||h==="R"&&B>.7?1:0})}a=Vi(Vi(A,y,_),[0,1,0],v)}else if(h==="C"){let m=x||{},v=.24,_=g*$d,b=Math.sign(_),S=Math.abs(_)*f/(1-v),M=Math.round(S/1.5),A=S/M,y=6,I=a[1],B=E=>_a(Math.min(E,1-E)/v,0,1)/f,F=a,O=o;for(let E=0;E<M;E++){let D=E/M;d([F[0],I+(m.dy||0)*Eu(D),F[2]],{boost:m.turbo||0,bank:b*(m.peralte||0)*$d*Eu(_a(Math.min(D,1-D)/.3,0,1))});for(let R=0;R<y;R++){let U=(E+(R+.5)/y)/M,P=b*B(U)*A/y;O-=P/2,F=Vi(F,c(O),A/y),O-=P/2}}o=O,a=[F[0],I+(m.dy||0),F[2]]}else if(h==="O"||h==="T"){let m=h==="O"?kb(f,Math.abs(g)):Qb(f,Math.abs(g),x),v=Math.sign(g),_=c(o),b=u(o),S=a,M=A=>[_[0]*A[0]+b[0]*A[2]*v,A[1],_[2]*A[0]+b[2]*A[2]*v];for(let A of m.pts)d(Vi(S,M(A.p)),{up:M(A.u),loop:1,...h==="T"?{roll:1,cv:A.c}:{}});a=Vi(Vi(S,_,m.fin[0]),b,m.fin[2]*v)}}),{pts:s,p:a,yaw:o,bordes:r}}function ef(n,t,e,i,s,r,a=10.5+2,o=46){let{pts:l,N:c,length:u}=n,d=a*a;for(let h=0;h<c;h+=2){let f=l[h],g=f.p[0]-t,x=f.p[2]-e;if(g*g+x*x>d)continue;let p=Math.abs(f.s-r);if(n.abierta||(p=Math.min(p,u-p)),p>o&&s>f.p[1]-2.6&&i<f.p[1]+7)return!0}return!1}function Us(n=Bu,t=14){n=n.map(h=>h.map(f=>typeof f=="object"?{...f}:f));let e=n.some(h=>h[2]&&h[2].meta);if(!e){let h=n.findIndex(p=>p[2]&&p[2].x),f=n.findIndex(p=>p[2]&&p[2].y),g=n.findIndex(p=>p[2]&&p[2].cierra),x=n.reduce((p,m)=>p+(m[0]==="C"?m[2]:0),0);if(Math.abs(x)!==360)throw new Error("el circuito gira "+x+"\xB0");if(h>=0&&f>=0){let p=m=>n.slice(0,m).reduce((v,_)=>v-(_[0]==="C"?_[2]*$d:0),0);for(let m=0;m<3;m++){let v=Rr(n,t).p,_=p(h),b=p(f),S=Math.sin(_)*Math.cos(b)-Math.sin(b)*Math.cos(_);n[h][1]+=(-v[0]*Math.cos(b)+v[2]*Math.sin(b))/S,n[f][1]+=(-Math.sin(_)*v[2]+Math.cos(_)*v[0])/S}g>=0&&(n[g][2].dy=(n[g][2].dy||0)+t-Rr(n,t).p[1])}}let{pts:i,p:s,bordes:r}=Rr(n,t),a=i.length,o=e?h=>i[h<0?0:h>=a?a-1:h]:h=>i[(h+a)%a],l=0;i.forEach((h,f)=>{h.t=ds(Po(o(f+1).p,o(f-1).p));let g=h.up||[0,1,0];if(g=ds(Vi(g,h.t,-Oe(g,h.t))),h.bank){let x=Sa(h.t,g);g=ds(Vi([g[0]*Math.cos(h.bank),g[1]*Math.cos(h.bank),g[2]*Math.cos(h.bank)],x,Math.sin(h.bank)))}h.up=g,h.r=ds(Sa(h.t,g)),h.s=l,h.len=Math.hypot(...Po(o(f+1).p,h.p))||1.5,l+=h.len}),i.forEach((h,f)=>{let g=o(f-1),x=o(f+1),p=g.len+h.len,m=Po(x.t,g.t);h.kr=Oe(m,h.r)/p,h.ku=Oe(m,h.up)/p,h.tw=Oe(Po(x.r,g.r),h.up)/p,h.dcv=(x.cv-g.cv)/p});let c=n.findIndex(h=>h[2]&&h[2].meta),u={pts:i,length:l,N:a,layout:n,bordes:r,abierta:e,y0:t,error:e?0:Math.hypot(...Po(s,[0,t,0]))};u.s0=e?26:6,u.meta=e?i[r[c]].s:l;let d=Math.max(2,Math.min(4,Math.round((u.meta-u.s0)/850)));u.cps=[];for(let h=1;h<=d;h++){let f=u.s0+(u.meta-u.s0)*h/(d+1),g=i.findIndex(x=>x.s>=f);for(let x=0;x<200;x++){let p=[i[g+x],i[g-x]].find(m=>m&&!m.gap&&!m.loop&&!m.rampa&&!m.malla&&m.s>80&&m.s<u.meta-80&&!ef(u,m.p[0],m.p[2],m.p[1]-1,m.p[1]+14,m.s,25,60));if(p){u.cps.push(p.s);break}}}return u.cps=u.cps.filter((h,f,g)=>!f||h-g[f-1]>120),u}var nf=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,cv:0,dcv:0});function tg(n,t,e,i){let{pts:s,N:r}=n,a=s[t],o=s[t+1<r?t+1:n.abierta?r-1:0],l=a.len,c=e*e,u=c*e,d=2*u-3*c+1,h=(u-2*c+e)*l,f=3*c-2*u,g=(u-c)*l,x=1-e,p=i.p,m=i.t,v=i.up,_=i.r;p[0]=a.p[0]*d+a.t[0]*h+o.p[0]*f+o.t[0]*g,p[1]=a.p[1]*d+a.t[1]*h+o.p[1]*f+o.t[1]*g,p[2]=a.p[2]*d+a.t[2]*h+o.p[2]*f+o.t[2]*g;let b=a.t[0]*x+o.t[0]*e,S=a.t[1]*x+o.t[1]*e,M=a.t[2]*x+o.t[2]*e,A=1/(Math.sqrt(b*b+S*S+M*M)||1);m[0]=b*A,m[1]=S*A,m[2]=M*A,b=a.up[0]*x+o.up[0]*e,S=a.up[1]*x+o.up[1]*e,M=a.up[2]*x+o.up[2]*e;let y=b*m[0]+S*m[1]+M*m[2];b-=m[0]*y,S-=m[1]*y,M-=m[2]*y,A=1/(Math.sqrt(b*b+S*S+M*M)||1),v[0]=b*A,v[1]=S*A,v[2]=M*A,_[0]=m[1]*v[2]-m[2]*v[1],_[1]=m[2]*v[0]-m[0]*v[2],_[2]=m[0]*v[1]-m[1]*v[0];let I=i.n;return I[0]=v[0],I[1]=v[1],I[2]=v[2],i.i=t,i.k=e,i.s=a.s+l*e,i.d=i.h=0,i.kr=a.kr*x+o.kr*e,i.ku=a.ku*x+o.ku*e,i.tw=a.tw*x+o.tw*e,i.gap=a.gap,i.boost=a.boost,i.loop=a.loop,i.rampa=a.rampa,i.malla=a.malla,i.roll=a.roll,i.cv=a.cv*x+o.cv*e,i.dcv=a.dcv*x+o.dcv*e,i}function yi(n,t,e=nf()){let{pts:i,N:s,length:r}=n;t=n.abierta?_a(t,0,r-.01):(t%r+r)%r;let a=Math.min(s-1,Math.floor(t/r*s));for(;a>0&&i[a].s>t;)a--;for(;a<s-1&&i[a+1].s<=t;)a++;return tg(n,a,Math.min(1,(t-i[a].s)/i[a].len),e)}function Ea(n,t,e,i=nf()){let{pts:s,N:r,abierta:a}=n,o=e|0,l,c,u,d,h,f=0,g=0;for(let A=0;A<80;A++){if(l=s[o],c=s[o+1<r?o+1:a?r-1:0],u=t[0]-c.p[0],d=t[1]-c.p[1],h=t[2]-c.p[2],g=u*c.t[0]+d*c.t[1]+h*c.t[2],g>0){if(a&&o>=r-2){f=1,g=0;break}o=o+1<r?o+1:0;continue}if(u=t[0]-l.p[0],d=t[1]-l.p[1],h=t[2]-l.p[2],f=u*l.t[0]+d*l.t[1]+h*l.t[2],f<0){if(a&&o<=0){f=0,g=-1;break}if(o=o>0?o-1:r-1,A>40)break;continue}break}let x=f/(f-g||1);tg(n,o,x>=0?Math.min(x,1):0,i);let p=t[0]-i.p[0],m=t[1]-i.p[1],v=t[2]-i.p[2],_=i.r,b=i.up,S=i.t;if(i.d=p*_[0]+m*_[1]+v*_[2],i.h=p*b[0]+m*b[1]+v*b[2],i.cv||i.dcv){let A=i.d,y=i.cv*A,I=y*A/2,B=-(A*i.tw+i.dcv*A*A/2+y*i.tw*I)/Math.max(.4,1-i.kr*A-i.ku*I),F=1/Math.sqrt(1+y*y+B*B);i.h=(i.h-I)/Math.sqrt(1+y*y);for(let O=0;O<3;O++)i.n[O]=(b[O]-_[O]*y+S[O]*B)*F;return i}let M=-i.d*i.tw/Math.max(.4,1-i.kr*i.d);if(Math.abs(M)>1e-5){u=b[0]+S[0]*M,d=b[1]+S[1]*M,h=b[2]+S[2]*M;let A=1/Math.sqrt(u*u+d*d+h*h);i.n[0]=u*A,i.n[1]=d*A,i.n[2]=h*A}return i}var Ba=nf;var Tu=n=>t=>{let e=n.length-1;if(t<=n[0][0])return n[0][1];if(t>=n[e][0])return n[e][1];for(e=1;t>n[e][0];)e++;let[i,s]=n[e-1],[r,a]=n[e];return s+(a-s)*(t-i)/(r-i)},eg=n=>t=>{let e=n.length-1;for(;e&&t<n[e][0];)e--;return n[e][1]},Ot={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},Vb=Tu(Ot.lado),ng=Tu(Ot.gira),Jb=eg(Ot.motor),Wb=eg(Ot.pared),Kb=Tu(Ot.atras),Xb=Tu(Ot.carga),sf=3.6,qb=(n,t)=>n>t?t:n<-t?-t:n,Yb=n=>Xb(1-Math.max(0,Ot.extiende-n/Ot.muelle)/Ot.recorre),Iu=n=>2*Ot.palanca*ng(n*sf)/(4*Ot.palanca*Ot.palanca*Ot.par*Ot.rigidez)*Math.sin(Math.min(1,n/Ot.despacio)*Math.PI/2),rf=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function jb(n,t,e,i,s,r){let a=(n.reversa?i:e)>.1;if(n.espera>0&&(n.espera-=r),!s||n.espera>0)n.rpm+=(a?6e3:-3e3)*r;else{let o=Math.abs(t)*Ot.rel[1];if(n.modo===2?a&&t<3&&t>-2?n.rpm+=1e4*r:(n.rpm-=4e3*r,n.rpm<=o&&(n.rpm=o,n.modo=0)):(n.embrague=n.traza&&a?Math.min(1.15,n.embrague+(1.15-n.embrague)*.3*r):1,o=!n.reversa==!n.marcha?0:Math.abs(t)*n.embrague*Ot.rel[n.marcha],o<=n.rpm?(n.rpm-=(a?n.traza?3e3:17e3:4e3)*r,n.rpm<o&&(n.modo=0)):(n.rpm+=11500*r,n.rpm>o&&(n.modo=0)),a&&!n.reversa&&!n.modo&&t>-2&&t<3&&(n.modo=2,n.marcha||(n.marcha=1,n.espera=.025))),n.modo<2){let l=c=>{n.marcha=c,n.modo=1,n.espera=.025};n.reversa?n.marcha&&(n.modo=1,n.rpm<1e3&&l(0)):n.marcha?o>Ot.sube[n.marcha]*Ot.rpm?l(n.marcha+1):n.marcha>1&&o<Ot.baja[n.marcha]*Ot.rpm&&l(n.marcha-1):(n.modo=1,n.rpm<1e3&&l(1))}}n.rpm=n.rpm<0?0:n.rpm>Ot.rpm?Ot.rpm:n.rpm}var Os=[0,0,0];function af(n,t,e,i,s,r,a,o,l,c=1,u=1){let d=o[0]+o[1]+o[2]+o[3]>0;if(jb(n,t,r,a,d,l),Os[0]=Os[1]=Os[2]=0,!d)return n.traza=0,n.exige=0,n.frenoF=0,Os;let h=t*sf,f=Math.hypot(t,e),g=Vb(h),x=s*Math.asin(1/(Math.abs(t)*Ot.dir1+Ot.dir0)),p=Math.cos(x),m=Math.sin(x),v=0,_=0,b=0,S=0,M=0,A=0,y=0,I=0;for(let k=0;k<4;k++){if(!(o[k]>0)){n.desl[k]=0;continue}let L=k<2,K=L?e*p-t*m:e,it=-Ot.rigidez*K,dt=g*c*Yb(o[k])*(n.desl[k]?Ot.desliza*(a>.1?Ot.bloquea:1):1),_t=it;n.desl[k]=0,Math.abs(it)>dt&&(n.desl[k]=v=1,_t=(1-Ot.sobra)*(it>0?dt:-dt)+Ot.sobra*it),dt>0&&(M=Math.max(M,Math.abs(it)/dt)),y+=L?_t*p:_t,L&&(A-=_t*m)}let B=f<.7?0:f<Ot.despacio?Math.sin(f/Ot.despacio*Math.PI/2):1,F=n.reversa?-1:1;for(let k of[Ot.palanca,-Ot.palanca]){let L=-Ot.rigidez*(e+i*k);Math.abs(L)>g&&(_+=2*Math.abs(L),b+=2*g,S=1),I+=2*k*(Ot.par*L+(k>0?F*B*s*ng(h):0))}a>.1&&t<Ot.vReversa&&Math.abs(e)<2&&(n.reversa=1),r>.1&&(t>-.6||Math.abs(e)>2)&&(n.reversa=0),r<.1&&a<.1&&(n.reversa=t>0||Math.abs(t)<2?0:1),t>0&&n.turboT>0&&(n.reversa=0);let O=b?qb((_-b)/b,1):0,E=n.reversa?Kb(h):Jb(h),D=n.modo===1?0:O*Ot.patina+(1-O)*E;A+=(n.turboT>0?Ot.turbo*E:0)*u+(n.reversa?-a:r)*D*u;let R=0,U=Math.abs(t),P=t>0?a:r>.1?r:0;if(P>0&&U>0&&!(n.reversa&&t<=0&&!r)){R=(Ot.freno1*U+Ot.freno0)*P;for(let L of n.desl)L&&(R*=Ot.porRueda);let k=(t>0?Ot.freno:Ot.frenoAtras)*(v?2:1);R>k&&(R=k,S=1,n.desl[0]=n.desl[1]=n.desl[2]=n.desl[3]=1),R=Math.min(R,U/l),A-=Math.sign(t)*R*u}return n.traza=S,n.exige=M,n.frenoF=R,Os[0]=A,Os[1]=y,Os[2]=I*Ot.inercia,Os}function ig(n,t,e,i){if(t<.001)return 0;let s=0;return(n.reversa?i:e)<.001&&(s+=Ot.suelto0/t+Ot.suelto1),n.paredT>0&&(s+=Wb(t*sf)/t),s}var Gs=1/240,lg=30,Zb=25,se={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},Hs=(n,t,e)=>n<t?t:n>e?e:n,$b=(n,t,e)=>n+(t-n)*e,Ru=[[1,1],[-1,1],[1,-1],[-1,-1]],tw=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],cg=se.hc+lg/(4*se.k+1);function Dr(n,t=n.s0??6,e=0){let i={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:t,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:rf(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:t,v:30},segT:0,q2:null,T:Ba(),W:Ba()};return Du(n,i,t,0,e),i}function Du(n,t,e,i,s){let r=yi(n,e);for(let a=0;a<3;a++)t.p[a]=r.p[a]+r.r[a]*i+r.up[a]*se.hc,t.v[a]=r.t[a]*s,t.w[a]=0;t.f=r.t.slice(),t.u=r.up.slice(),t.l=Sa(t.u,t.f),t.q=ew(t.l,t.u,t.f),t.i=r.i,t.s=e,t.d=i,t.n=r.up.slice(),t.np=null,t.suelo=4,t.air=!1,t.airT=0,t.dr=t.drOn=0,t.boostT=0,t.st=0,t.vel=s,t.fuera=t.volcado=t.parado=0,t.comp=[.06,.06,.06,.06],t.sTot=t.sTot??e,t.q2=r,t.aireG=0,t.e=rf();for(let a of[2,3,4,5])s*Ot.rel[a-1]>Ot.sube[a-1]*Ot.rpm&&(t.e.marcha=a);t.e.rpm=s*Ot.rel[t.e.marcha],t.marcha=t.e.marcha,t.cambio=0}function ew(n,t,e){let i=n[0]+t[1]+e[2],s,r,a,o,l;return i>0?(l=.5/Math.sqrt(i+1),o=.25/l,s=(t[2]-e[1])*l,r=(e[0]-n[2])*l,a=(n[1]-t[0])*l):n[0]>t[1]&&n[0]>e[2]?(l=2*Math.sqrt(1+n[0]-t[1]-e[2]),o=(t[2]-e[1])/l,s=.25*l,r=(t[0]+n[1])/l,a=(e[0]+n[2])/l):t[1]>e[2]?(l=2*Math.sqrt(1+t[1]-n[0]-e[2]),o=(e[0]-n[2])/l,s=(t[0]+n[1])/l,r=.25*l,a=(e[1]+t[2])/l):(l=2*Math.sqrt(1+e[2]-n[0]-t[1]),o=(n[1]-t[0])/l,s=(e[0]+n[2])/l,r=(e[1]+t[2])/l,a=.25*l),[s,r,a,o]}function sg(n){let[t,e,i,s]=n.q;n.l[0]=1-2*(e*e+i*i),n.l[1]=2*(t*e+s*i),n.l[2]=2*(t*i-s*e),n.u[0]=2*(t*e-s*i),n.u[1]=1-2*(t*t+i*i),n.u[2]=2*(e*i+s*t),n.f[0]=2*(t*i+s*e),n.f[1]=2*(e*i-s*t),n.f[2]=1-2*(t*t+e*e)}function rg(n,t,e,i){let[s,r,a,o]=n.q,l=t/2,c=e/2,u=i/2,d=s+l*o+c*a-u*r,h=r+c*o+u*s-l*a,f=a+u*o+l*r-c*s,g=o-l*s-c*r-u*a,x=1/Math.hypot(d,h,f,g);n.q[0]=d*x,n.q[1]=h*x,n.q[2]=f*x,n.q[3]=g*x}function nw(n,t,e,i){let s=(t*n.l[0]+e*n.l[1]+i*n.l[2])/se.Ix,r=(t*n.u[0]+e*n.u[1]+i*n.u[2])/se.Iy,a=(t*n.f[0]+e*n.f[1]+i*n.f[2])/se.Iz;n.w[0]+=s*n.l[0]+r*n.u[0]+a*n.f[0],n.w[1]+=s*n.l[1]+r*n.u[1]+a*n.f[1],n.w[2]+=s*n.l[2]+r*n.u[2]+a*n.f[2]}function Ia(n,t,e,i,s,r=1){n.v[0]+=e,n.v[1]+=i,n.v[2]+=s,nw(n,(t[1]*s-t[2]*i)*r,(t[2]*e-t[0]*s)*r,(t[0]*i-t[1]*e)*r)}function of(n,t,e){let i=n.w[0]+n.wt[0],s=n.w[1]+n.wt[1],r=n.w[2]+n.wt[2];return(n.v[0]+s*t[2]-r*t[1])*e[0]+(n.v[1]+r*t[0]-i*t[2])*e[1]+(n.v[2]+i*t[1]-s*t[0])*e[2]}function ug(n,t,e){let i=t[1]*e[2]-t[2]*e[1],s=t[2]*e[0]-t[0]*e[2],r=t[0]*e[1]-t[1]*e[0],a=i*n.l[0]+s*n.l[1]+r*n.l[2],o=i*n.u[0]+s*n.u[1]+r*n.u[2],l=i*n.f[0]+s*n.f[1]+r*n.f[2];return 1+a*a/se.Ix+o*o/se.Iy+l*l/se.Iz}var Lu=(n,t,e,i)=>[n.l[0]*t+n.u[0]*e+n.f[0]*i,n.l[1]*t+n.u[1]*e+n.f[1]*i,n.l[2]*t+n.u[2]*e+n.f[2]*i],ag=(n,t,e)=>n<t?0:n>e?1:1-Math.cos((n-t)/(e-t)*Math.PI/2),Ta=10.5,zs=[0,0,0];function Nu(n,t,e,i=Gs){if(t.done)return;Ta=n.half||10.5,t.t+=i,t.hit=0,t.landed=0,t.raspa=Math.max(0,t.raspa-i*8);let s=Hs(+e.steer||0,-1,1),r=Ot.volante*i;t.st+=Hs(s-t.st,-r,r),t.gas=e.gas,t.brake=e.brake,sg(t);let a=Ea(n,t.p,t.i,t.T);t.i=a.i,t.q2=a,t.h=a.h,t.d=a.d;let o=a.s-t.s;n.abierta||(o<-n.length/2&&(o+=n.length),o>n.length/2&&(o-=n.length)),t.s=a.s,t.sTot+=o;let l=a.n,c=t.suelo>=2;t.n=l;let u=0;if(t.wt[0]=t.wt[1]=t.wt[2]=0,c&&t.np){let _=t.np[1]*l[2]-t.np[2]*l[1],b=t.np[2]*l[0]-t.np[0]*l[2],S=t.np[0]*l[1]-t.np[1]*l[0],M=Oe(t.np,l);if(Math.abs(_)+Math.abs(b)+Math.abs(S)>1e-9&&M>.5){let A=1/(1+M),y=F=>{let O=b*F[2]-S*F[1],E=S*F[0]-_*F[2],D=_*F[1]-b*F[0];return[F[0]+O+A*(b*D-S*E),F[1]+E+A*(S*O-_*D),F[2]+D+A*(_*E-b*O)]},I=y(t.v);u=((I[0]-t.v[0])*l[0]+(I[1]-t.v[1])*l[1]+(I[2]-t.v[2])*l[2])/i,t.v=I,t.w=y(t.w),rg(t,_,b,S),sg(t),t.wt[0]=_/i,t.wt[1]=b/i,t.wt[2]=S/i;let B=-Hs(u,-1e9,se.cargaMax)*i;t.v[0]+=l[0]*B,t.v[1]+=l[1]*B,t.v[2]+=l[2]*B}}t.nc=u,t.np=c?[l[0],l[1],l[2]]:null,t.v[1]-=(t.suelo?lg:Zb)*i,t.vel=Math.hypot(t.v[0],t.v[1],t.v[2]);let d=0,h=[],f=t.comp.slice();for(let _=0;_<4;_++){let b=Lu(t,Ru[_][0]*se.via,0,Ru[_][1]*se.a);zs[0]=t.p[0]+b[0],zs[1]=t.p[1]+b[1],zs[2]=t.p[2]+b[2];let S=Ea(n,zs,t.i,t.W),M=Oe(t.u,S.n),A=-1;if(!S.gap&&Math.abs(S.d)<Ta+.4&&S.h>-.9&&M>.35&&(A=cg-S.h/M),A>0){d++;let y=a.loop?l:S.n,I=of(t,b,S.n),B=Math.max(0,se.k*Math.min(A,se.tope)+se.k3*Math.pow(Math.min(A,se.tope),3)*.5-(I<0?se.cb:se.cr)*I);Ia(t,b,y[0]*B*i,y[1]*B*i,y[2]*B*i),t.carga[_]+=(B-t.carga[_])*Math.min(1,i*45),A>se.tope&&h.push([b,S.n.slice(),A-se.tope,ug(t,b,S.n),y===l?l.slice():null])}else t.carga[_]*=Math.max(0,1-i*30);t.toca[_]=A>0?1:0,t.comp[_]=Hs(A,-.06,se.tope+.02)}let g=t.air;t.suelo=d,t.air=d===0,t.air&&(t.airT+=i),d>=1?sw(t,e,a,i):rw(t,e,i);let x=Math.min(1,ig(t.e,t.vel,e.gas,e.brake)*i);t.v[0]-=t.v[0]*x,t.v[1]-=t.v[1]*x,t.v[2]-=t.v[2]*x,t.e.turboT=Math.max(0,t.e.turboT-i),t.e.paredT=Math.max(0,t.e.paredT-i),t.boostT=t.e.turboT,g&&!t.air&&t.airT>.12&&(t.landed=Math.max(t.landed,-Oe(t.v,l)));let p=-Oe(t.v,l);for(let _=0;_<5&&h.length;_++)for(let[b,S,M,A,y]of h){let I=of(t,b,S),B=Math.min(2.5,M*14);if(I<B){let F=(B-I)/A,O=y||S;Ia(t,b,O[0]*F,O[1]*F,O[2]*F)}}h.length&&p>6&&(t.landed=Math.max(t.landed,p)),t.air||(t.airT=0),(Oe(t.u,l)<.75||t.air)&&aw(n,t,i);let m=Math.hypot(t.w[0],t.w[1],t.w[2]);if(m>9)for(let _=0;_<3;_++)t.w[_]*=9/m;for(let _=0;_<3;_++)t.p[_]+=t.v[_]*i;rg(t,t.w[0]*i,t.w[1]*i,t.w[2]*i),ow(n,t,e,a,i);let v=n.meta??n.length;t.sTot>=v&&(t.done=!0,t.t-=(t.sTot-v)/Math.max(5,Oe(t.v,a.t)))}var iw=(n,t,e)=>{n.w[0]-=t[0]*e,n.w[1]-=t[1]*e,n.w[2]-=t[2]*e},og=[0,0,0,0];function sw(n,t,e,i){let s=e.n,r=n.e,a=Oe(n.f,s),o=ds([n.f[0]-s[0]*a,n.f[1]-s[1]*a,n.f[2]-s[2]*a]),l=Sa(o,s),c=Oe(n.v,o),u=Oe(n.v,l),d=-Oe(n.w,s),h=Math.hypot(c,u),f=t.brake>.1;e.boost&&Math.abs(e.d)<6&&c>0&&(r.turboT=Ot.turboT);for(let I=0;I<4;I++)og[I]=n.toca[I]?Math.max(.01,n.carga[I]):0;let g=Math.abs(n.u[1]),x=af(r,c,u,d,n.st,t.gas,t.brake,og,i,ag(g,.3,.7),ag(g,.4,.7)),p=x[0],m=x[1],v=x[2],_=Iu(h);n.amax=Math.max(8,h*_);let b=-se.bajaD,S=-se.bajaF,M=p*i,A=m*i;Ia(n,[s[0]*S,s[1]*S,s[2]*S],o[0]*M,o[1]*M,o[2]*M),Ia(n,[s[0]*b,s[1]*b,s[2]*b],l[0]*A,l[1]*A,l[2]*A),iw(n,s,v*i);let y=r.desl[0]+r.desl[1]+r.desl[2]+r.desl[3]>1&&h>8?Hs(Math.abs(u)/7,0,1):0;n.frenoD=f?n.frenoD+i:0,n.beta=h>3?Math.atan2(u,c):0,n.giro=n.aireG=d,n.dr+=(y-n.dr)*Math.min(1,i*14),n.drOn=y>.15?1:0,n.patina[0]=n.patina[1]=r.exige,n.delta+=(n.st*$b(.46,.17,Math.min(1,h/60))-n.delta)*Math.min(1,i*30),n.marcha=Math.max(1,r.marcha),n.cambio=r.modo===1?1:0,n.rpm=r.rpm/Ot.rpm}function rw(n,t,e){let i=n.e;af(i,n.vel,0,0,0,t.gas,t.brake,[0,0,0,0],e),n.marcha=Math.max(1,i.marcha),n.cambio=0,n.rpm=i.rpm/Ot.rpm;let s=Oe(n.w,n.l),r=-Oe(n.w,n.u),a=Oe(n.w,n.f),o=1,l=n.st;l*n.aireG>1e-4&&Math.abs(r)<3.14?r=n.aireG:(Math.abs(l)>.01&&Math.abs(n.aireG)>.001&&(o=3),n.aireG=r),t.brake>.01&&s>0&&(s=0);let c=o*(se.aire1+se.aire2*Math.hypot(s,r,a))*e;s-=s*c/se.Ix,r-=l*n.aireG>1e-4&&o===1?0:r*c/se.Iy,a-=a*c/se.Iz;for(let u=0;u<3;u++)n.w[u]=n.l[u]*s-n.u[u]*r+n.f[u]*a,n.v[u]*=1-se.aireV*e;n.frenoD=t.brake>.1?n.frenoD+e:0,n.giro=r,n.dr=Math.max(0,n.dr-e*2),n.drOn=0,n.patina[0]=n.patina[1]=0,n.beta=0}function aw(n,t,e){for(let[i,s]of tw)for(let r of[-.28,.55]){let a=Lu(t,i*.85,r,s);zs[0]=t.p[0]+a[0],zs[1]=t.p[1]+a[1],zs[2]=t.p[2]+a[2];let o=Ea(n,zs,t.i,t.W);if(o.gap||o.h>0||o.h<-1.1||Math.abs(o.d)>Ta+.3)continue;let l=of(t,a,o.n),c=Math.min(3,-o.h*12);if(l>=c)continue;let u=(c-l)/ug(t,a,o.n);Ia(t,a,o.n[0]*u,o.n[1]*u,o.n[2]*u,se.giroGolpe);let d=[t.v[0]-o.n[0]*l,t.v[1]-o.n[1]*l,t.v[2]-o.n[2]*l],h=Math.hypot(...d)||1,f=-Math.min(se.roceGolpe*u,h*.3)/h;Ia(t,a,d[0]*f,d[1]*f,d[2]*f,se.giroGolpe),t.landed=Math.max(t.landed,-l),t.raspa=Math.max(t.raspa,.5)}}function ow(n,t,e,i,s){t.suelo===4&&!i.loop&&!i.gap&&!i.rampa&&Math.abs(t.d)<Ta-1.5&&t.v[0]*i.t[0]+t.v[1]*i.t[1]+t.v[2]*i.t[2]>12&&(t.segT+=s,t.segT>.25&&(t.segT=0,t.seguro={s:t.s,v:t.vel})),t.fuera=i.h<-4||Math.abs(i.d)>Ta+9||t.p[1]<-4.3?t.fuera+s:0,t.volcado=!t.air&&t.suelo<3&&(Math.abs(i.d)<Ta-1||t.vel<8)||Oe(t.u,i.n)<.2&&i.h<1.6?t.volcado+s:0,t.parado=t.vel<2.5&&t.t>1.5&&e.gas>.3&&!t.air?t.parado+s:0,(t.fuera>.3||t.volcado>1.3||t.airT>4.5)&&lw(n,t)}function lw(n,t){let e=Math.max(6,t.seguro.s-45),i=yi(n,e).i,s=Hs(t.seguro.v*.8,25,62);for(let o=0;o<110;o++){let l=n.pts[n.abierta?Math.min(i+o,n.N-1):(i+o)%n.N];if(l.gap||l.loop){s=Math.max(s,64);break}}let r=t.sTot-t.s,a=e-t.s;n.abierta||(a>n.length/2&&(a-=n.length),a<-n.length/2&&(a+=n.length)),Du(n,t,e,0,s),t.sTot=r+(e-a)+a,t.fell++}function lf(n,t){let e=Lu(n,Ru[t][0]*se.via,-(cg-Math.max(0,n.comp[t])),Ru[t][1]*se.a);return[n.p[0]+e[0],n.p[1]+e[1],n.p[2]+e[2]]}var cf=(n,t,e,i)=>{let s=Lu(n,t,e,i);return[n.p[0]+s[0],n.p[1]+s[1],n.p[2]+s[2]]};function Ra(n,t=()=>0,e=1){let i=n.N,s=n.abierta?l=>l<0?0:l>=i?i-1:l:l=>(l+i)%i,r=n.pts.map(l=>{let c=t(l.s);return[l.p[0]+l.r[0]*c,l.p[1]+l.r[1]*c,l.p[2]+l.r[2]*c]}),a=n.pts.map((l,c)=>{let d=r[s(c-5)],h=r[c],f=r[s(c+5)],g=ds([h[0]-d[0],h[1]-d[1],h[2]-d[2]]),x=ds([f[0]-h[0],f[1]-h[1],f[2]-h[2]]),p=(Math.hypot(h[0]-d[0],h[1]-d[1],h[2]-d[2])+Math.hypot(f[0]-h[0],f[1]-h[1],f[2]-h[2]))/2;return Oe([x[0]-g[0],x[1]-g[1],x[2]-g[2]],l.r)/p}),o=n.pts.map((l,c)=>{let u=Math.abs(a[c]);if(l.loop||l.gap||u<1e-4)return 150;let d=14;for(;d<150&&d*u<Iu(d)*e*.97;)d++;return d});for(let l=0;l<2;l++)for(let c=i-1;c>=0;c--){let u=o[s(c+1)];o[c]=Math.min(o[c],Math.sqrt(u*u+80*n.pts[c].len))}return{d:n.pts.map(l=>t(l.s)),kap:a,vm:o}}function Da(n,t,e){let i=Math.max(t.vel,8),s=6+i*.2,r=yi(n,t.s+s),a=r.i,o=e?e.d[a]:0,l=[r.p[0]+r.r[0]*o-t.p[0],r.p[1]+r.r[1]*o-t.p[1],r.p[2]+r.r[2]*o-t.p[2]],c=t.q2,u=Sa(ds(t.v[0]||t.v[1]||t.v[2]?t.v:t.f),c.n),d=Math.hypot(...l)||1,h=Oe(l,u);if(c.loop||r.loop){let p=Math.atan2(Oe(t.v,c.r),Oe(t.v,c.t));d=s,h=(o-t.d)*Math.cos(p)-s*Math.sin(p)+c.kr*s*s/2}let f=2*i*Hs(h/d,-1,1)/d,g=Hs((f+(f-t.giro)*.7)/Math.max(.3,Iu(i)),-1,1),x=t.vel-(e?e.vm[Math.min(n.N-1,t.i+2)]:200);return{steer:Math.abs(g)<.015?0:g,gas:x>.8?0:1,brake:x>3?1:0,digital:!1}}var Vs={salida:"Salida",recta:"Recta",turbo:"Turbo",rapida:"Curva r\xE1pida",curva:"Curva",media:"Curva",horquilla:"Horquilla",bol:"Peralte",espiral:"Espiral",chicane:"Chicane",eses:"Eses",cuesta:"Cuesta",cresta:"Cresta",baches:"Baches",salto:"Salto",gran:"Gran salto",looping:"Looping",tirabuzon:"Tirabuz\xF3n",meta:"Meta"},Uo={looping:350,tirabuzon:270,espiral:620,salto:320,gran:390,bol:430,chicane:260,eses:260,horquilla:260,cresta:190,baches:125,cuesta:115,turbo:80},ks={rot:"Lado",def:1,op:[[-1,"Izquierda"],[1,"Derecha"]]},La=(n,t,e,i)=>{let s=[];for(let r=n;r<=t;r+=e)s.push([r,i(r)]);return s},cw=(n,t=80)=>Math.max(60,Math.round(Math.sqrt(Math.abs(n)*5.77*t*t/22.5)/5)*5),uw={48:6,70:9,110:14},Js={recta:{aj:{largo:{rot:"Largo",def:60,op:La(20,200,20,n=>n+" m")}},z:n=>[["S",n.largo]]},turbo:{aj:{},z:()=>[["S",36,{turbo:1}],["S",34]]},curva:{aj:{lado:ks,grados:{rot:"Giro",def:90,op:La(15,180,15,n=>n+"\xB0")},radio:{rot:"Radio",def:70,op:[[48,"Cerrada"],[70,"Normal"],[110,"Abierta"]]}},z:n=>[["C",n.radio,n.lado*n.grados,{peralte:uw[n.radio]}],["S",20]]},horquilla:{aj:{lado:ks},z:n=>[["S",40],["C",48,n.lado*180,{peralte:8}],["S",24]]},bol:{aj:{lado:ks,grados:{rot:"Giro",def:180,op:La(90,270,30,n=>n+"\xB0")},alto:{rot:"Desnivel",def:0,op:La(-14,14,7,n=>n?(n>0?"Sube ":"Baja ")+Math.abs(n)+" m":"Llano")}},z:n=>[["S",30],["C",78,n.lado*n.grados,{peralte:34,dy:n.alto}],["S",24]]},espiral:{aj:{lado:ks,vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[1.5,"1 y media"],[2,"2"]]},sube:{rot:"Sentido",def:1,op:[[1,"Sube"],[-1,"Baja"]]}},z:n=>[["S",30],["C",62,n.lado*n.vueltas*360,{peralte:16,dy:n.sube*n.vueltas*14}],["S",30]]},chicane:{aj:{lado:ks,grados:{rot:"Quiebro",def:45,op:[[30,"Suave"],[45,"Normal"],[60,"Fuerte"]]}},z:n=>[["C",82,n.lado*n.grados,{peralte:7}],["C",82,-n.lado*n.grados,{peralte:7}],["S",24]]},eses:{aj:{lado:ks},z:n=>[["C",70,n.lado*34,{peralte:6}],["C",70,-n.lado*68,{peralte:8}],["C",70,n.lado*34,{peralte:6}],["S",24]]},cuesta:{aj:{alto:{rot:"Desnivel",def:8,op:La(-20,20,4,n=>(n>0?"Sube ":"Baja ")+Math.abs(n)+" m").filter(n=>n[0])}},z:n=>[["S",cw(n.alto),{dy:n.alto}]]},cresta:{aj:{tam:{rot:"Tama\xF1o",def:2,op:[[1,"Suave"],[2,"Normal"],[3,"Fuerte"]]}},z:n=>{let t=[0,70,64,58][n.tam],e=[0,3.4,4,4.6][n.tam];return[["S",t,{dy:e}],["S",t+14,{dy:-e}],["S",34]]}},baches:{aj:{veces:{rot:"Cu\xE1ntos",def:4,op:La(2,7,1,String)}},z:n=>[["S",n.veces*20,{baches:n.veces,alto:.8}],["S",26]]},salto:{aj:{tam:{rot:"Tama\xF1o",def:2,op:[[1,"Corto"],[2,"Normal"],[3,"Largo"]]}},z:n=>{let t=n.tam;return[["S",36,{turbo:1}],["S",30],["R",40,[0,.9,1.1,1.3][t]],["G",[0,20,26,32][t],-[0,1.2,1.5,1.8][t]],["L",110,-[0,3.8,4.6,5.2][t]],["S",54]]}},gran:{aj:{tam:{rot:"Tama\xF1o",def:1,op:[[1,"Grande"],[2,"Enorme"]]}},z:n=>[["S",36,{turbo:1}],["S",34],["R",44,[0,1.5,1.8][n.tam]],["G",[0,42,54][n.tam],-[0,6,8][n.tam]],["L",130,-[0,5.4,6.4][n.tam]],["S",76]]},looping:{aj:{lado:{...ks,rot:"Sale por la"},radio:{rot:"Tama\xF1o",def:26,op:[[24,"Peque\xF1o"],[26,"Normal"],[29,"Grande"]]}},z:n=>[["S",34,{turbo:1}],["S",20],["O",n.radio,n.lado*27],["S",96]]},tirabuzon:{aj:{lado:{...ks,rot:"Gira a la"},vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[2,"2"]]}},z:n=>[["S",34,{turbo:1}],["S",20],["T",n.vueltas>1?250:140,n.lado*n.vueltas,9],["S",44]]}},Oo=(n,t={})=>{let e={k:n};for(let[i,s]of Object.entries(Js[n].aj))e[i]=s.op.some(r=>r[0]===t[i])?t[i]:s.def;return e},hw=n=>n.z?n.lado===-1?n.z.map(([t,e,i,s])=>t==="C"||t==="T"?[t,e,-i,s]:t==="O"?[t,e,-i]:[t,e,i,s]):n.z:Js[n.k].z(n),df=n=>n.z?n.z.some(t=>/[COT]/.test(t[0]))?{lado:{rot:"Espejo",def:1,op:[[1,"No"],[-1,"S\xED"]]}}:{}:Js[n.k].aj;function hg(n){let t=[["S",60,{salida:1}]],e=[["salida",0,1]];for(let s of n){let r=hw(s);e.push([s.k,t.length,r.length]),t.push(...r.map(a=>a.map(o=>o&&typeof o=="object"?{...o}:o)))}e.push(["meta",t.length,2]),t.push(["S",60],["S",210,{meta:1}]);let i=0;for(let s of Rr(t,0).pts)i=Math.min(i,s.p[1]-(s.roll?5:0));return{layout:t,plan:e,y0:Math.round(Math.max(14,10-i)*10)/10}}var Ho=n=>n.piezas?n.piezas.map(t=>({...t})):n.plan.filter(t=>t[0]!=="salida"&&t[0]!=="meta").map(([t,e,i])=>({k:t,z:n.layout.slice(e,e+i),lado:1})),Qs={lejos:1040,alto:74,largo:4600,piezas:40},hf=(n,t)=>9.5+(n.roll||t.roll?9:0);function dg(n,t){for(let e=0;e<t.length;e+=3){let i=t[e];for(let s=0;s<n.length-45+e&&!(s>=n.length);s+=3){let r=n[s],a=r.p[0]-i.p[0],o=r.p[2]-i.p[2];if(a*a+o*o<676&&Math.abs(r.p[1]-i.p[1])<hf(r,i))return!0}}for(let e=0;e<t.length;e+=3)for(let i=e+60;i<t.length;i+=3){let s=t[e],r=t[i],a=Math.hypot(s.p[0]-r.p[0],s.p[2]-r.p[2]);if(a<24.5&&Math.abs(s.p[1]-r.p[1])<hf(s,r)&&!(s.loop&&r.loop&&a>20))return!0}return!1}function fg(n,t,e){let i=new Int16Array(n.length);if(t.forEach(([,s,r],a)=>{let o=s+r<e.length?e[s+r]:n.length;for(let l=e[s];l<o;l++)i[l]=a}),n.length*1.5>Qs.largo)return{que:"largo"};for(let s=0;s<n.length;s+=2){let r=n[s];if(Math.abs(r.p[0])>Qs.lejos||Math.abs(r.p[2])>Qs.lejos)return{que:"lejos",a:i[s]};if(r.p[1]>Qs.alto&&!r.loop)return{que:"alto",a:i[s]}}for(let s=45;s<n.length;s+=3){let r=n[s];for(let a=0;a<s-45;a+=3){let o=n[a],l=o.p[0]-r.p[0],c=o.p[2]-r.p[2],u=l*l+c*c;if(u<610&&Math.abs(o.p[1]-r.p[1])<hf(o,r)&&!(o.loop&&r.loop&&i[a]===i[s]&&u>400))return{que:"cruce",a:i[s],b:i[a],i:s,j:a}}}return null}var dw=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},wi=["desierto","valle","costa","noche"],pg={desierto:[["Barranco","Ca\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\xE1mpago","sin Frenos","del B\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\xFAnel"],["de Ne\xF3n","del Gato","de la Luna","del V\xE9rtigo","sin Sem\xE1foros","de Medianoche","de los Focos","del Eclipse"]]};var zo=(n,t=Math.random)=>{let[e,i]=pg[n]||pg.valle;return e[Math.floor(t()*e.length)]+" "+i[Math.floor(t()*i.length)]};function fw(n,t){let e=(l,c)=>l+n()*(c-l),i=(l,c,u=1)=>Math.round(e(l,c)/u)*u,s=n()<.5?-1:1,r=(l,c)=>["S",i(l[0],l[1],2),c],a=(l,c,u=.75)=>u*30*l*l/(5.77*c*c),o=t.y;return{recta:()=>[r([40,90])],turbo:()=>[["S",36,{turbo:1}],r([30,60])],rapida:()=>[["C",i(92,130,2),s*i(35,100,5),{peralte:i(8,20)}],r([16,40])],chicane:()=>{let l=i(74,96,2),c=i(35,60,5);return[["C",l,s*c,{peralte:i(5,10)}],["C",l,-s*c,{peralte:i(5,10)}],r([20,40])]},media:()=>[r([36,60]),["C",i(60,80,2),s*i(60,130,5),{peralte:i(5,14)}],r([20,40])],horquilla:()=>[r([56,80]),["C",i(44,54,2),s*i(120,180,5),{peralte:i(5,12)}],r([24,44])],bol:()=>{let l=i(160,270,10),c=o>24?-1:o<19?1:s,u=i(68,88,2);return[r([30,50]),["C",u,s*l,{peralte:i(28,38),dy:c*i(9,13)}],r([24,44])]},cuesta:()=>{let l=i(90,140,5),c=Math.min(12,a(l,88)),u=(o>30?-1:o<16?1:s)*e(.6,1)*c;return[["S",l,{dy:Math.round(u*10)/10}]]},cresta:()=>{let l=i(56,70,2),c=e(3.2,4.6);return[["S",l,{dy:Math.round(c*10)/10}],["S",l+14,{dy:-Math.round(c*10)/10}],r([30,50])]},salto:()=>[["S",36,{turbo:1}],r([26,40]),["R",40,i(9,13)/10],["G",i(22,30,2),-i(12,18)/10],["L",i(100,114,2),-i(38,52)/10],r([50,70])],gran:()=>[["S",36,{turbo:1}],r([26,36]),["R",44,i(14,18)/10],["G",i(40,52,2),-i(50,80)/10],["L",130,-i(50,64)/10],r([70,90])],looping:()=>[["S",34,{turbo:1}],r([14,26]),["O",i(24,28),s*27],r([90,110])],tirabuzon:()=>[["S",34,{turbo:1}],r([16,26]),["T",i(134,150,2),s,i(8,10)],r([40,60])],espiral:()=>{let l=n()<.3?1.5:1,c=o>27?-1:1;return[r([30,44]),["C",i(58,70,2),s*l*360,{peralte:i(12,20),dy:c*l*14}],r([26,44])]},baches:()=>{let l=i(3,5);return[["S",l*20,{baches:l,alto:i(6,9)/10}],r([24,40])]},eses:()=>{let l=i(62,78,2),c=i(28,42,2);return[["C",l,s*c,{peralte:6}],["C",l,-s*2*c,{peralte:8}],["C",l,s*c,{peralte:6}],r([20,40])]}}}var pw={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:12,gran:9,looping:9,tirabuzon:9,espiral:4,baches:5,eses:8},mw={looping:1,tirabuzon:1,espiral:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2,cuesta:2,media:3,rapida:3,chicane:2,eses:2},gg={...Uo,recta:65,rapida:170,media:215},mg={recta:[.15,1,"n"],turbo:[.35,1,"n"],rapida:[.45,1,"c"],media:[.42,0,"c"],horquilla:[.5,-1,"c"],bol:[.65,0,"c"],espiral:[.7,0,"c"],chicane:[.5,0,"z"],eses:[.5,0,"z"],cuesta:[.3,1,"r"],cresta:[.55,1,"a"],baches:[.4,0,"r"],salto:[.75,1,"a"],gran:[.95,1,"a"],looping:[.9,1,"g"],tirabuzon:[1,1,"g"]},Ji=/looping|tirabuzon|gran|salto/,Fu=/horquilla|media|bol|espiral|chicane|eses/,gw=n=>.42+.26*Math.exp(-(((n-.16)/.1)**2))+.5*Math.exp(-(((n-.78)/.14)**2));function ff(n){let t=0,e=n.length;for(let i=0;i<e;i++){let s=n[i],[r,,a]=mg[s],o=(i+.5)/e,l=n[i-1];if(t+=3*(r-gw(o))**2,l){let[,c,u]=mg[l];l===s?t+=6:a===u&&a!=="n"?t+=a==="c"?1:2.6:a==="n"&&u==="n"&&(t+=2.5),Ji.test(s)&&Ji.test(l)&&(t+=4),/looping|tirabuzon|gran/.test(s)&&c>0&&(t-=.7),c<0&&!/turbo|salto|gran|looping|tirabuzon/.test(s)&&(t+=.6),Ji.test(l)&&Fu.test(s)&&(t-=.6),/cresta|baches/.test(l)&&Ji.test(s)&&(t+=2),/salto|gran/.test(l)&&/chicane|eses/.test(s)&&(t+=.8),l==="turbo"&&Ji.test(s)&&(t+=1.6)}for(let c=i-2;c>=0&&c>i-5;c--)n[c]===s&&(t+=Ji.test(s)?2.4/(i-c):1/(i-c))}return Fu.test(n.slice(0,3).join())||(t+=1),t}function Aw(n,t,e,i){let s=[],r={},a=h=>{s.push(h),r[h]=(r[h]||0)+1,o+=gg[h]},o=420;for(let h in e)for(let f=0;f<e[h];f++)a(h);let l=s.length,c=()=>s.filter(h=>Ji.test(h)).length,u=()=>s.filter(h=>Fu.test(h)||h==="rapida").length;t=Math.max(t,o+l*70);for(let h=0;h<60&&(o<t-60||s.length<2*Math.max(0,...Object.values(e))+(l?1:0)||u()<3||u()<s.length*.34);h++){let f=u()<s.length*.34||u()<3,g=Object.entries(pw).filter(([m])=>!e[m]&&(r[m]||0)<mw[m]+(l>5?2:0)&&(i!=="curvas"||/recta|turbo|rapida|media|cuesta/.test(m))&&!(f&&!(Fu.test(m)||m==="rapida"))&&!(Ji.test(m)&&c()>=3)&&!(m==="espiral"&&r.bol));if(!g.length)break;let x=n()*g.reduce((m,v)=>m+v[1],0),p=g[0][0];for(let m of g)if(x-=m[1],x<=0){p=m[0];break}a(p)}let d=()=>s.filter(h=>Ji.test(h)).length;for(let h=0;!l&&i!=="curvas"&&d()<1+(t>1750)&&h<20;h++){let f=["salto","looping","gran","tirabuzon"][Math.floor(n()*4)];if(!r[f]&&!(e[f]<0)){let g=s.findIndex(x=>/media|rapida|cuesta|recta/.test(x));g>=0&&s.splice(g,1),a(f)}}return s}function xw(n,t){let e=null,i=1e9;for(let s=0;s<3;s++){let r=[...t];for(let o=r.length-1;o>0;o--){let l=Math.floor(n()*(o+1));[r[o],r[l]]=[r[l],r[o]]}let a=ff(r);for(let o=0;o<260;o++){let l=Math.floor(n()*r.length),c=Math.floor(n()*r.length);if(r[l]===r[c])continue;[r[l],r[c]]=[r[c],r[l]];let u=ff(r);u<=a?a=u:[r[l],r[c]]=[r[c],r[l]]}a<i&&(i=a,e=r)}return[e,i]}function vw(n,t=1500,{pide:e={},resto:i="sorpresa"}={}){let s=13+n()*13,r=[],a=[],o=[],l=[],c=[0,s,0],u=0,d=(v,_)=>{let b=Rr(_,0,c,u);if(b.pts.some(S=>S.p[1]<(S.roll?11:7)||S.p[1]>46&&!S.loop||Math.abs(S.p[0])>620||Math.abs(S.p[2])>620)||dg(a,b.pts))return!1;l.push([a.length,r.length,c,u]);for(let S of b.pts)a.push(S);return c=b.p,u=b.yaw,o.push([v,r.length,_.length]),r.push(..._),!0},h=()=>{let[v,_,b,S]=l.pop();a.length=v,r.length=_,c=b,u=S,o.pop()},[f,g]=xw(n,Aw(n,t,e,i));d("salida",[["S",60,{salida:1}]]),Ji.test(f[0])||f[0]==="turbo"||e.turbo<0?d("recta",[["S",60]]):d("turbo",[["S",36,{turbo:1}],["S",40]]);let x=0,p=0,m=l.length;for(;x<=f.length;){let v=!1;for(let _=0;_<9&&!v;_++)v=x<f.length?d(f[x],fw(n,{y:c[1]})[f[x]]()):_?!1:d("meta",[["S",60],["S",210,{meta:1}]]);if(v){x++;continue}if(++p>26)return null;if(x<f.length-1&&n()<.4){let _=-1,b=1e9;for(let S=x+1;S<f.length;S++){if(f[S]===f[x])continue;let M=[...f];[M[x],M[S]]=[M[S],M[x]];let A=ff(M)+n()*2;A<b&&(b=A,_=S)}if(_>0&&b<g+6){[f[x],f[_]]=[f[_],f[x]];continue}}for(let _=1+Math.floor(n()*3);_>0&&l.length>m;_--)h(),x--}return{layout:r,y0:Math.round(s*10)/10,plan:o,orden:f}}function mf(n,t=2.4){let e=10.5-t,i=n.N,s=n.length,r=null,a=null,o=0,l=c=>{if(!a)return 0;let u=a.length,d=Math.max(0,Math.min(u-1.001,c/s*i/o)),h=Math.floor(d),f=d-h,g=_=>a[_<0?0:_>=u?u-1:_],x=g(h-1),p=g(h),m=g(h+1),v=g(h+2);return Math.max(-e,Math.min(e,.5*(2*p+(m-x)*f+(2*x-5*p+4*m-v)*f*f+(3*p-x-3*m+v)*f*f*f)))};for(let[c,u]of[[32,150],[16,120],[8,60]]){let d=Math.ceil(i/c),h=new Float64Array(d),f=[];for(let p=0;p<d;p++){let m=n.pts[Math.min(i-1,p*c)];f.push(m),h[p]=l(m.s)}a=h,o=c,r=f;let g=n.abierta?p=>p<0?0:p>=d?d-1:p:p=>(p+d)%d,x=f.map((p,m)=>[p.p[0]+p.r[0]*h[m],p.p[1]+p.r[1]*h[m],p.p[2]+p.r[2]*h[m]]);for(let p=0;p<u;p++)for(let m=0;m<d;m++){let v=f[m],_=0;if(!(v.loop||v.gap||v.malla)){let b=x[g(m-2)],S=x[g(m-1)],M=x[g(m+1)],A=x[g(m+2)];for(let y=0;y<3;y++)_+=((4*(S[y]+M[y])-b[y]-A[y])/6-v.p[y])*v.r[y];_=h[m]+(_-h[m])*1.25,_=_<-e?-e:_>e?e:_}h[m]=_;for(let b=0;b<3;b++)x[m][b]=v.p[b]+v.r[b]*_}}return l}function pf(n,t,{gas:e=1,graba:i=0,max:s=75}={}){let r=Dr(n),a=[],o=[],l=0,c=0,u=0,d=-9,h=null;for(;!r.done&&r.t<s;){let f=Da(n,r,t);f.gas*=e;let g=r.s,x=r.fell;if(Nu(n,r,f),r.fell!==x&&h==null&&(h=g),r.hit>2&&r.t-d>.3&&(c++,d=r.t,u=Math.max(u,r.hit)),o.length<n.cps.length&&r.sTot>=n.cps[o.length]&&o.push(Math.round(r.t*1e3)/1e3),i&&(l+=Gs,l>=1/30&&(l-=1/30,a.push([Math.round(r.p[0]*100)/100,Math.round(r.p[1]*100)/100,Math.round(r.p[2]*100)/100,...r.q.map(p=>Math.round(p*1e3)/1e3)]))),r.fell>2)break}return{t:r.done?Math.round(r.t*1e3)/1e3:99,golpes:c,peor:u,caidas:r.fell,cae:h,cp:o,ghost:a}}function gf(n){let t=mf(n,3),e=null,i=null;for(let[o,l]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(e&&l<1)break;let c=Ra(n,d=>t(d)*o,l),u=pf(n,c,{max:e?e.t:75});u.caidas||u.golpes||e&&u.t>=e.t||(e=u,i=[o,l])}let[s,r]=i||[0,.8],a=pf(n,Ra(n,o=>t(o)*s,r),{graba:1});return{t:a.t,cp:a.cp,ghost:a.ghost,golpes:a.golpes,caidas:a.caidas,cae:a.cae,f:s,k:r}}var Ag=n=>[["\u{1F48E}",n],["\u{1F947}",Math.ceil(n*10.6)/10],["\u{1F948}",Math.ceil(n*11.7)/10],["\u{1F949}",Math.ceil(n*13.5)/10]];function*xg(n,{tema:t,largo:e,pide:i={},resto:s}={}){let r=dw(n),a=Object.values(i).reduce((u,d)=>u+Math.max(0,d),0),o=Object.entries(i).reduce((u,[d,h])=>u+Math.max(0,h)*gg[d],0),l=Math.max(35,12+o/40);t||=wi[Math.floor(r()*wi.length)];let c=zo(t,r);for(let u=0;u<500;u++){let d=vw(r,e||(s==="curvas"?1750:1500)+r()*(a?300:750),{pide:i,resto:s});if(yield u,!d)continue;let h=Us(d.layout,d.y0),f=pf(h,Ra(h,()=>0,.72),{gas:.8,max:l*1.75});if(yield u,f.caidas||f.golpes>1||f.t>l*1.72)continue;let g=gf(h);if(!(g.caidas||g.golpes||g.t<(a||s==="curvas"?18:21)||g.t>l))return{semilla:n,nombre:c,tema:t,layout:d.layout,y0:d.y0,plan:d.plan,casa:g,intentos:u+1}}return null}var Uu={};jp(Uu,{aEnlace:()=>bf,borraMapa:()=>yf,borraRecord:()=>vf,borrador:()=>Ks,conRosca:()=>Go,deEnlace:()=>wf,desempaca:()=>bg,empaca:()=>yg,firma:()=>Hn,guardaMapa:()=>Lr,leeRecord:()=>ko,limpiaPiezas:()=>Pu,mapa:()=>Mf,mapas:()=>Ci,ponRecord:()=>xf});var Af=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},Na=(n,t)=>{try{return localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}},Fa=n=>{try{localStorage.removeItem(n)}catch{}},Mw=24,Go=n=>n.some(t=>t[0]==="O"||t[0]==="T"),Hn=n=>"ca.record."+(()=>{let t=7;for(let e of JSON.stringify(Go(n)?[n,se,"sin gu\xEDa"]:[n,se]))t=t*31+e.charCodeAt(0)|0;return(t>>>0).toString(36)})();function yg(n){if(!n||!n.length)return"";let t=new Int16Array(n.length*7);n.forEach((s,r)=>{for(let a=0;a<7;a++)t[r*7+a]=Math.max(-32767,Math.min(32767,Math.round(s[a]*(a<3?30:32767))))});let e=new Uint8Array(t.buffer),i="";for(let s=0;s<e.length;s+=8192)i+=String.fromCharCode(...e.subarray(s,s+8192));return btoa(i)}function bg(n){if(!n)return null;if(Array.isArray(n))return n;try{let t=Uint8Array.from(atob(n),s=>s.charCodeAt(0)),e=new Int16Array(t.buffer,0,t.length>>1),i=[];for(let s=0;s+6<e.length;s+=7)i.push([e[s]/30,e[s+1]/30,e[s+2]/30,e[s+3]/32767,e[s+4]/32767,e[s+5]/32767,e[s+6]/32767]);return i}catch{return null}}function ko(n,t=!0){let e=Af(n,null);return!e||!(e.t>0)?null:{t:e.t,name:String(e.name||""),cp:e.cp,cuando:e.cuando||0,ghost:t?bg(e.g??e.ghost):null}}function xf(n,t){let e={t:t.t,name:t.name,cp:t.cp,cuando:Date.now(),g:yg(t.ghost)};for(let i=0;i<6;i++){if(Na(n,e))return!0;if(!bw(n))break}return Na(n,{...e,g:""})}var vf=n=>Fa(n),Ci=()=>{let n=Af("ca.mapas",[]);return Array.isArray(n)?n.filter(t=>t&&t.id&&Array.isArray(t.layout)&&t.casa?.t>0):[]},Mf=n=>Ci().find(t=>t.id===n)||null,yw=()=>Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);function Lr(n,t){let e=Ci(),i=e.findIndex(l=>n.id?l.id===n.id:Hn(l.layout)===Hn(n.layout)),s=i>=0?e[i]:null,r=n.casa,a={id:s?.id||n.id||yw(),nombre:n.nombre,tema:n.tema,semilla:n.semilla||1,layout:n.layout,y0:n.y0,plan:n.plan,...n.piezas?{piezas:n.piezas}:{},casa:{v:2,t:r.t,cp:r.cp,f:r.f,k:r.k,...r.humano?{humano:1}:{}},como:s&&s.como!=="azar"&&t==="azar"?s.como:t,cuando:Date.now()};s&&e.splice(i,1),e.unshift(a);let o=e.filter(l=>l.como==="azar");for(let l of o.slice(Mw))e.splice(e.indexOf(l),1),Fa(Hn(l.layout));for(let l=0;l<6;l++){if(Na("ca.mapas",e))return a.id;let c=e.filter(u=>u.como==="azar"&&u!==a).pop();if(!c)return null;e.splice(e.indexOf(c),1),Fa(Hn(c.layout))}return null}function yf(n){let t=Ci(),e=t.find(i=>i.id===n);e&&(Fa(Hn(e.layout)),Na("ca.mapas",t.filter(i=>i!==e)))}function bw(n){let t=Ci(),e=t.filter(i=>i.como==="azar"&&Hn(i.layout)!==n).pop();return e?(Fa(Hn(e.layout)),Na("ca.mapas",t.filter(i=>i!==e)),!0):!1}var Ks=n=>n===void 0?Af("ca.borrador",null):n?Na("ca.borrador",n):Fa("ca.borrador"),ww=n=>btoa(String.fromCharCode(...new TextEncoder().encode(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Cw=n=>new TextDecoder().decode(Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0))),bf=n=>ww(JSON.stringify({v:1,n:n.nombre,t:n.tema,s:n.semilla||1,p:n.piezas,...n.casa?.humano?{h:n.casa.t}:{}})),Ws=(n,t,e)=>typeof n=="number"&&isFinite(n)&&n>=t&&n<=e,vg={S:[3,260],R:[20,80],G:[8,70],L:[40,200],C:[36,160],O:[20,34],T:[90,320]},Mg={turbo:[0,1],dy:[-46,46],baches:[0,9],alto:[0,2],peralte:[0,45]};function _w(n){if(!Array.isArray(n)||!vg[n[0]]||!Ws(n[1],...vg[n[0]]))return null;let t=n[0],e=i=>{let s={};if(i&&typeof i=="object")for(let r in Mg)Ws(i[r],...Mg[r])&&i[r]&&(s[r]=i[r]);return s};return t==="S"?["S",n[1],e(n[2])]:t==="C"?Ws(n[2],-760,760)?["C",n[1],n[2],e(n[3])]:null:t==="T"?Ws(n[2],-2,2)&&n[2]&&Ws(n[3],6,12)?["T",n[1],n[2],n[3]]:null:t==="O"?Math.abs(n[2])===27?["O",n[1],n[2]]:null:Ws(n[2],-12,4)?[t,n[1],n[2]]:null}function Pu(n){if(!Array.isArray(n)||!n.length||n.length>Qs.piezas)return null;let t=[];for(let e of n){if(!e||!Object.hasOwn(Js,e.k)&&!/^(rapida|media)$/.test(e.k))return null;if(e.z){let i=Array.isArray(e.z)&&e.z.length<9?e.z.map(_w):[null];if(i.includes(null))return null;t.push({k:e.k,z:i,lado:e.lado===-1?-1:1})}else if(Js[e.k])t.push(Oo(e.k,e));else return null}return t}function wf(n){try{let t=JSON.parse(Cw(n)),e=Pu(t.p);return e?{nombre:String(t.n||"Mapa").slice(0,24),tema:wi.includes(t.t)?t.t:"valle",semilla:Ws(t.s,1,2**31)?Math.floor(t.s):1,piezas:e,humano:Ws(t.h,5,300)?{t:t.h,cp:null}:null}:null}catch{return null}}var wg=`(()=>{var ut=Math.PI/180,et=t=>t*t*t*(t*(6*t-15)+10),K=(t,a,r)=>t<a?a:t>r?r:t,N=(t,a,r=1)=>[t[0]+a[0]*r,t[1]+a[1]*r,t[2]+a[2]*r],tt=(t,a)=>[t[0]-a[0],t[1]-a[1],t[2]-a[2]],L=(t,a)=>t[0]*a[0]+t[1]*a[1]+t[2]*a[2],U=(t,a)=>[t[1]*a[2]-t[2]*a[1],t[2]*a[0]-t[0]*a[2],t[0]*a[1]-t[1]*a[0]],k=t=>{let a=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/a,t[1]/a,t[2]/a]},Zt=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function ft(t,a,r,e,l=0){let o=Math.cos(a),s=Math.sin(a),p=1/(t*s),n=r/(p*(1-e)),h=Math.round(n/1.5),u=n/h,m=6,i=S=>K(Math.min(S,1-S)/e,0,1),f=[],M=0,b=0,g=0,d=0;for(let S=0;S<h;S++){let c=Math.cos(M),v=Math.sin(M);f.push({p:[b,g,d],u:[-s*v,c,o*v],c:l*p*i(S/h)*o*o/s});for(let x=0;x<m;x++){let z=p*i((S+(x+.5)/m)/h)*u/m,w=M+z/2;M+=z,b+=(o*o+s*s*Math.cos(w))*u/m,g+=s*Math.sin(w)*u/m,d+=o*s*(1-Math.cos(w))*u/m}}return{pts:f,fin:[b,g,d],L:n}}var jt={};function Xt(t,a){return jt["O"+t+"_"+a]||=(()=>{let r=.9,e=Math.PI/2;for(let l=0;l<40;l++){let o=(r+e)/2;ft(t,o,2*Math.PI,.2).fin[2]>a?r=o:e=o}return ft(t,(r+e)/2,2*Math.PI,.2)})()}function Yt(t,a,r){return jt["T"+t+"_"+a+"_"+r]||=(()=>{let e=a>1?.2:.3,l=a*2*Math.PI/(t*(1-e)),o=K(r*l,.3,.8);return ft(1/(l*o),Math.asin(o),a*2*Math.PI,e,1.4)})()}function V(t,a,r=[0,a,0],e=0){let l=[],o=[],s=r,p=e,n=0,h=i=>[Math.sin(i),0,Math.cos(i)],u=i=>[-Math.cos(i),0,Math.sin(i)],m=(i,f)=>l.push({p:i,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,cv:0,pz:n,...f});return t.forEach(([i,f,M,b],g)=>{if(o.push(l.length),n=g,i==="S"||i==="R"||i==="G"||i==="L"){let d=(i==="S"?M:{})||{},S=i==="S"?d.dy||0:M,c=Math.max(3,f),v=t[g-1],x=i==="G"?(2*v[2]/v[1]-S/c)*c/Math.PI:0,z=Math.max(2,Math.round(c/1.5)),w=s,C=h(p);for(let T=0;T<z;T++){let y=T/z,E=i==="R"?S*y*y:i==="L"?S*(2*y-y*y):i==="G"?S*y+Math.sin(Math.PI*y)*x:S*et(y);d.baches&&(E+=d.alto*.5*(1-Math.cos(2*Math.PI*d.baches*y))*et(K(Math.min(y,1-y)*d.baches,0,1))),m(N(N(w,C,c*y),[0,1,0],E),{gap:i==="G"?1:0,boost:d.turbo||0,rampa:i==="R"||i==="L"?1:0,malla:i==="G"||i==="L"&&c*y<84||i==="R"&&y>.7?1:0})}s=N(N(w,C,c),[0,1,0],S)}else if(i==="C"){let d=b||{},S=.24,c=M*ut,v=Math.sign(c),x=Math.abs(c)*f/(1-S),z=Math.round(x/1.5),w=x/z,C=6,T=s[1],y=F=>K(Math.min(F,1-F)/S,0,1)/f,E=s,G=p;for(let F=0;F<z;F++){let P=F/z;m([E[0],T+(d.dy||0)*et(P),E[2]],{boost:d.turbo||0,bank:v*(d.peralte||0)*ut*et(K(Math.min(P,1-P)/.3,0,1))});for(let R=0;R<C;R++){let X=(F+(R+.5)/C)/z,Y=v*y(X)*w/C;G-=Y/2,E=N(E,h(G),w/C),G-=Y/2}}p=G,s=[E[0],T+(d.dy||0),E[2]]}else if(i==="O"||i==="T"){let d=i==="O"?Xt(f,Math.abs(M)):Yt(f,Math.abs(M),b),S=Math.sign(M),c=h(p),v=u(p),x=s,z=w=>[c[0]*w[0]+v[0]*w[2]*S,w[1],c[2]*w[0]+v[2]*w[2]*S];for(let w of d.pts)m(N(x,z(w.p)),{up:z(w.u),loop:1,...i==="T"?{roll:1,cv:w.c}:{}});s=N(N(x,c,d.fin[0]),v,d.fin[2]*S)}}),{pts:l,p:s,yaw:p,bordes:o}}function Jt(t,a,r,e,l,o,s=10.5+2,p=46){let{pts:n,N:h,length:u}=t,m=s*s;for(let i=0;i<h;i+=2){let f=n[i],M=f.p[0]-a,b=f.p[2]-r;if(M*M+b*b>m)continue;let g=Math.abs(f.s-o);if(t.abierta||(g=Math.min(g,u-g)),g>p&&l>f.p[1]-2.6&&e<f.p[1]+7)return!0}return!1}function ot(t=Zt,a=14){t=t.map(i=>i.map(f=>typeof f=="object"?{...f}:f));let r=t.some(i=>i[2]&&i[2].meta);if(!r){let i=t.findIndex(g=>g[2]&&g[2].x),f=t.findIndex(g=>g[2]&&g[2].y),M=t.findIndex(g=>g[2]&&g[2].cierra),b=t.reduce((g,d)=>g+(d[0]==="C"?d[2]:0),0);if(Math.abs(b)!==360)throw new Error("el circuito gira "+b+"\\xB0");if(i>=0&&f>=0){let g=d=>t.slice(0,d).reduce((S,c)=>S-(c[0]==="C"?c[2]*ut:0),0);for(let d=0;d<3;d++){let S=V(t,a).p,c=g(i),v=g(f),x=Math.sin(c)*Math.cos(v)-Math.sin(v)*Math.cos(c);t[i][1]+=(-S[0]*Math.cos(v)+S[2]*Math.sin(v))/x,t[f][1]+=(-Math.sin(c)*S[2]+Math.cos(c)*S[0])/x}M>=0&&(t[M][2].dy=(t[M][2].dy||0)+a-V(t,a).p[1])}}let{pts:e,p:l,bordes:o}=V(t,a),s=e.length,p=r?i=>e[i<0?0:i>=s?s-1:i]:i=>e[(i+s)%s],n=0;e.forEach((i,f)=>{i.t=k(tt(p(f+1).p,p(f-1).p));let M=i.up||[0,1,0];if(M=k(N(M,i.t,-L(M,i.t))),i.bank){let b=U(i.t,M);M=k(N([M[0]*Math.cos(i.bank),M[1]*Math.cos(i.bank),M[2]*Math.cos(i.bank)],b,Math.sin(i.bank)))}i.up=M,i.r=k(U(i.t,M)),i.s=n,i.len=Math.hypot(...tt(p(f+1).p,i.p))||1.5,n+=i.len}),e.forEach((i,f)=>{let M=p(f-1),b=p(f+1),g=M.len+i.len,d=tt(b.t,M.t);i.kr=L(d,i.r)/g,i.ku=L(d,i.up)/g,i.tw=L(tt(b.r,M.r),i.up)/g,i.dcv=(b.cv-M.cv)/g});let h=t.findIndex(i=>i[2]&&i[2].meta),u={pts:e,length:n,N:s,layout:t,bordes:o,abierta:r,y0:a,error:r?0:Math.hypot(...tt(l,[0,a,0]))};u.s0=r?26:6,u.meta=r?e[o[h]].s:n;let m=Math.max(2,Math.min(4,Math.round((u.meta-u.s0)/850)));u.cps=[];for(let i=1;i<=m;i++){let f=u.s0+(u.meta-u.s0)*i/(m+1),M=e.findIndex(b=>b.s>=f);for(let b=0;b<200;b++){let g=[e[M+b],e[M-b]].find(d=>d&&!d.gap&&!d.loop&&!d.rampa&&!d.malla&&d.s>80&&d.s<u.meta-80&&!Jt(u,d.p[0],d.p[2],d.p[1]-1,d.p[1]+14,d.s,25,60));if(g){u.cps.push(g.s);break}}}return u.cps=u.cps.filter((i,f,M)=>!f||i-M[f-1]>120),u}var dt=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,cv:0,dcv:0});function zt(t,a,r,e){let{pts:l,N:o}=t,s=l[a],p=l[a+1<o?a+1:t.abierta?o-1:0],n=s.len,h=r*r,u=h*r,m=2*u-3*h+1,i=(u-2*h+r)*n,f=3*h-2*u,M=(u-h)*n,b=1-r,g=e.p,d=e.t,S=e.up,c=e.r;g[0]=s.p[0]*m+s.t[0]*i+p.p[0]*f+p.t[0]*M,g[1]=s.p[1]*m+s.t[1]*i+p.p[1]*f+p.t[1]*M,g[2]=s.p[2]*m+s.t[2]*i+p.p[2]*f+p.t[2]*M;let v=s.t[0]*b+p.t[0]*r,x=s.t[1]*b+p.t[1]*r,z=s.t[2]*b+p.t[2]*r,w=1/(Math.sqrt(v*v+x*x+z*z)||1);d[0]=v*w,d[1]=x*w,d[2]=z*w,v=s.up[0]*b+p.up[0]*r,x=s.up[1]*b+p.up[1]*r,z=s.up[2]*b+p.up[2]*r;let C=v*d[0]+x*d[1]+z*d[2];v-=d[0]*C,x-=d[1]*C,z-=d[2]*C,w=1/(Math.sqrt(v*v+x*x+z*z)||1),S[0]=v*w,S[1]=x*w,S[2]=z*w,c[0]=d[1]*S[2]-d[2]*S[1],c[1]=d[2]*S[0]-d[0]*S[2],c[2]=d[0]*S[1]-d[1]*S[0];let T=e.n;return T[0]=S[0],T[1]=S[1],T[2]=S[2],e.i=a,e.k=r,e.s=s.s+n*r,e.d=e.h=0,e.kr=s.kr*b+p.kr*r,e.ku=s.ku*b+p.ku*r,e.tw=s.tw*b+p.tw*r,e.gap=s.gap,e.boost=s.boost,e.loop=s.loop,e.rampa=s.rampa,e.malla=s.malla,e.roll=s.roll,e.cv=s.cv*b+p.cv*r,e.dcv=s.dcv*b+p.dcv*r,e}function rt(t,a,r=dt()){let{pts:e,N:l,length:o}=t;a=t.abierta?K(a,0,o-.01):(a%o+o)%o;let s=Math.min(l-1,Math.floor(a/o*l));for(;s>0&&e[s].s>a;)s--;for(;s<l-1&&e[s+1].s<=a;)s++;return zt(t,s,Math.min(1,(a-e[s].s)/e[s].len),r)}function nt(t,a,r,e=dt()){let{pts:l,N:o,abierta:s}=t,p=r|0,n,h,u,m,i,f=0,M=0;for(let w=0;w<80;w++){if(n=l[p],h=l[p+1<o?p+1:s?o-1:0],u=a[0]-h.p[0],m=a[1]-h.p[1],i=a[2]-h.p[2],M=u*h.t[0]+m*h.t[1]+i*h.t[2],M>0){if(s&&p>=o-2){f=1,M=0;break}p=p+1<o?p+1:0;continue}if(u=a[0]-n.p[0],m=a[1]-n.p[1],i=a[2]-n.p[2],f=u*n.t[0]+m*n.t[1]+i*n.t[2],f<0){if(s&&p<=0){f=0,M=-1;break}if(p=p>0?p-1:o-1,w>40)break;continue}break}let b=f/(f-M||1);zt(t,p,b>=0?Math.min(b,1):0,e);let g=a[0]-e.p[0],d=a[1]-e.p[1],S=a[2]-e.p[2],c=e.r,v=e.up,x=e.t;if(e.d=g*c[0]+d*c[1]+S*c[2],e.h=g*v[0]+d*v[1]+S*v[2],e.cv||e.dcv){let w=e.d,C=e.cv*w,T=C*w/2,y=-(w*e.tw+e.dcv*w*w/2+C*e.tw*T)/Math.max(.4,1-e.kr*w-e.ku*T),E=1/Math.sqrt(1+C*C+y*y);e.h=(e.h-T)/Math.sqrt(1+C*C);for(let G=0;G<3;G++)e.n[G]=(v[G]-c[G]*C+x[G]*y)*E;return e}let z=-e.d*e.tw/Math.max(.4,1-e.kr*e.d);if(Math.abs(z)>1e-5){u=v[0]+x[0]*z,m=v[1]+x[1]*z,i=v[2]+x[2]*z;let w=1/Math.sqrt(u*u+m*m+i*i);e.n[0]=u*w,e.n[1]=m*w,e.n[2]=i*w}return e}var mt=dt;var st=t=>a=>{let r=t.length-1;if(a<=t[0][0])return t[0][1];if(a>=t[r][0])return t[r][1];for(r=1;a>t[r][0];)r++;let[e,l]=t[r-1],[o,s]=t[r];return l+(s-l)*(a-e)/(o-e)},Ct=t=>a=>{let r=t.length-1;for(;r&&a<t[r][0];)r--;return t[r][1]},j={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},$t=st(j.lado),Tt=st(j.gira),ta=Ct(j.motor),aa=Ct(j.pared),ea=st(j.atras),oa=st(j.carga),ct=3.6,ra=(t,a)=>t>a?a:t<-a?-a:t,na=t=>oa(1-Math.max(0,j.extiende-t/j.muelle)/j.recorre),lt=t=>2*j.palanca*Tt(t*ct)/(4*j.palanca*j.palanca*j.par*j.rigidez)*Math.sin(Math.min(1,t/j.despacio)*Math.PI/2),Mt=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function sa(t,a,r,e,l,o){let s=(t.reversa?e:r)>.1;if(t.espera>0&&(t.espera-=o),!l||t.espera>0)t.rpm+=(s?6e3:-3e3)*o;else{let p=Math.abs(a)*j.rel[1];if(t.modo===2?s&&a<3&&a>-2?t.rpm+=1e4*o:(t.rpm-=4e3*o,t.rpm<=p&&(t.rpm=p,t.modo=0)):(t.embrague=t.traza&&s?Math.min(1.15,t.embrague+(1.15-t.embrague)*.3*o):1,p=!t.reversa==!t.marcha?0:Math.abs(a)*t.embrague*j.rel[t.marcha],p<=t.rpm?(t.rpm-=(s?t.traza?3e3:17e3:4e3)*o,t.rpm<p&&(t.modo=0)):(t.rpm+=11500*o,t.rpm>p&&(t.modo=0)),s&&!t.reversa&&!t.modo&&a>-2&&a<3&&(t.modo=2,t.marcha||(t.marcha=1,t.espera=.025))),t.modo<2){let n=h=>{t.marcha=h,t.modo=1,t.espera=.025};t.reversa?t.marcha&&(t.modo=1,t.rpm<1e3&&n(0)):t.marcha?p>j.sube[t.marcha]*j.rpm?n(t.marcha+1):t.marcha>1&&p<j.baja[t.marcha]*j.rpm&&n(t.marcha-1):(t.modo=1,t.rpm<1e3&&n(1))}}t.rpm=t.rpm<0?0:t.rpm>j.rpm?j.rpm:t.rpm}var q=[0,0,0];function bt(t,a,r,e,l,o,s,p,n,h=1,u=1){let m=p[0]+p[1]+p[2]+p[3]>0;if(sa(t,a,o,s,m,n),q[0]=q[1]=q[2]=0,!m)return t.traza=0,t.exige=0,t.frenoF=0,q;let i=a*ct,f=Math.hypot(a,r),M=$t(i),b=l*Math.asin(1/(Math.abs(a)*j.dir1+j.dir0)),g=Math.cos(b),d=Math.sin(b),S=0,c=0,v=0,x=0,z=0,w=0,C=0,T=0;for(let A=0;A<4;A++){if(!(p[A]>0)){t.desl[A]=0;continue}let D=A<2,Qt=D?r*g-a*d:r,J=-j.rigidez*Qt,$=M*h*na(p[A])*(t.desl[A]?j.desliza*(s>.1?j.bloquea:1):1),at=J;t.desl[A]=0,Math.abs(J)>$&&(t.desl[A]=S=1,at=(1-j.sobra)*(J>0?$:-$)+j.sobra*J),$>0&&(z=Math.max(z,Math.abs(J)/$)),C+=D?at*g:at,D&&(w-=at*d)}let y=f<.7?0:f<j.despacio?Math.sin(f/j.despacio*Math.PI/2):1,E=t.reversa?-1:1;for(let A of[j.palanca,-j.palanca]){let D=-j.rigidez*(r+e*A);Math.abs(D)>M&&(c+=2*Math.abs(D),v+=2*M,x=1),T+=2*A*(j.par*D+(A>0?E*y*l*Tt(i):0))}s>.1&&a<j.vReversa&&Math.abs(r)<2&&(t.reversa=1),o>.1&&(a>-.6||Math.abs(r)>2)&&(t.reversa=0),o<.1&&s<.1&&(t.reversa=a>0||Math.abs(a)<2?0:1),a>0&&t.turboT>0&&(t.reversa=0);let G=v?ra((c-v)/v,1):0,F=t.reversa?ea(i):ta(i),P=t.modo===1?0:G*j.patina+(1-G)*F;w+=(t.turboT>0?j.turbo*F:0)*u+(t.reversa?-s:o)*P*u;let R=0,X=Math.abs(a),Y=a>0?s:o>.1?o:0;if(Y>0&&X>0&&!(t.reversa&&a<=0&&!o)){R=(j.freno1*X+j.freno0)*Y;for(let D of t.desl)D&&(R*=j.porRueda);let A=(a>0?j.freno:j.frenoAtras)*(S?2:1);R>A&&(R=A,x=1,t.desl[0]=t.desl[1]=t.desl[2]=t.desl[3]=1),R=Math.min(R,X/n),w-=Math.sign(a)*R*u}return t.traza=x,t.exige=z,t.frenoF=R,q[0]=w,q[1]=C,q[2]=T*j.inercia,q}function yt(t,a,r,e){if(a<.001)return 0;let l=0;return(t.reversa?e:r)<.001&&(l+=j.suelto0/a+j.suelto1),t.paredT>0&&(l+=aa(a*ct)/a),l}var vt=1/240,Ft=30,la=25,I={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},B=(t,a,r)=>t<a?a:t>r?r:t,ia=(t,a,r)=>t+(a-t)*r,It=[[1,1],[-1,1],[1,-1],[-1,-1]],pa=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],ha=I.hc+Ft/(4*I.k+1);function Rt(t,a=t.s0??6,r=0){let e={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:a,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:Mt(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:a,v:30},segT:0,q2:null,T:mt(),W:mt()};return Nt(t,e,a,0,r),e}function Nt(t,a,r,e,l){let o=rt(t,r);for(let s=0;s<3;s++)a.p[s]=o.p[s]+o.r[s]*e+o.up[s]*I.hc,a.v[s]=o.t[s]*l,a.w[s]=0;a.f=o.t.slice(),a.u=o.up.slice(),a.l=U(a.u,a.f),a.q=ua(a.l,a.u,a.f),a.i=o.i,a.s=r,a.d=e,a.n=o.up.slice(),a.np=null,a.suelo=4,a.air=!1,a.airT=0,a.dr=a.drOn=0,a.boostT=0,a.st=0,a.vel=l,a.fuera=a.volcado=a.parado=0,a.comp=[.06,.06,.06,.06],a.sTot=a.sTot??r,a.q2=o,a.aireG=0,a.e=Mt();for(let s of[2,3,4,5])l*j.rel[s-1]>j.sube[s-1]*j.rpm&&(a.e.marcha=s);a.e.rpm=l*j.rel[a.e.marcha],a.marcha=a.e.marcha,a.cambio=0}function ua(t,a,r){let e=t[0]+a[1]+r[2],l,o,s,p,n;return e>0?(n=.5/Math.sqrt(e+1),p=.25/n,l=(a[2]-r[1])*n,o=(r[0]-t[2])*n,s=(t[1]-a[0])*n):t[0]>a[1]&&t[0]>r[2]?(n=2*Math.sqrt(1+t[0]-a[1]-r[2]),p=(a[2]-r[1])/n,l=.25*n,o=(a[0]+t[1])/n,s=(r[0]+t[2])/n):a[1]>r[2]?(n=2*Math.sqrt(1+a[1]-t[0]-r[2]),p=(r[0]-t[2])/n,l=(a[0]+t[1])/n,o=.25*n,s=(r[1]+a[2])/n):(n=2*Math.sqrt(1+r[2]-t[0]-a[1]),p=(t[1]-a[0])/n,l=(r[0]+t[2])/n,o=(r[1]+a[2])/n,s=.25*n),[l,o,s,p]}function Et(t){let[a,r,e,l]=t.q;t.l[0]=1-2*(r*r+e*e),t.l[1]=2*(a*r+l*e),t.l[2]=2*(a*e-l*r),t.u[0]=2*(a*r-l*e),t.u[1]=1-2*(a*a+e*e),t.u[2]=2*(r*e+l*a),t.f[0]=2*(a*e+l*r),t.f[1]=2*(r*e-l*a),t.f[2]=1-2*(a*a+r*r)}function Lt(t,a,r,e){let[l,o,s,p]=t.q,n=a/2,h=r/2,u=e/2,m=l+n*p+h*s-u*o,i=o+h*p+u*l-n*s,f=s+u*p+n*o-h*l,M=p-n*l-h*o-u*s,b=1/Math.hypot(m,i,f,M);t.q[0]=m*b,t.q[1]=i*b,t.q[2]=f*b,t.q[3]=M*b}function fa(t,a,r,e){let l=(a*t.l[0]+r*t.l[1]+e*t.l[2])/I.Ix,o=(a*t.u[0]+r*t.u[1]+e*t.u[2])/I.Iy,s=(a*t.f[0]+r*t.f[1]+e*t.f[2])/I.Iz;t.w[0]+=l*t.l[0]+o*t.u[0]+s*t.f[0],t.w[1]+=l*t.l[1]+o*t.u[1]+s*t.f[1],t.w[2]+=l*t.l[2]+o*t.u[2]+s*t.f[2]}function Q(t,a,r,e,l,o=1){t.v[0]+=r,t.v[1]+=e,t.v[2]+=l,fa(t,(a[1]*l-a[2]*e)*o,(a[2]*r-a[0]*l)*o,(a[0]*e-a[1]*r)*o)}function gt(t,a,r){let e=t.w[0]+t.wt[0],l=t.w[1]+t.wt[1],o=t.w[2]+t.wt[2];return(t.v[0]+l*a[2]-o*a[1])*r[0]+(t.v[1]+o*a[0]-e*a[2])*r[1]+(t.v[2]+e*a[1]-l*a[0])*r[2]}function Ot(t,a,r){let e=a[1]*r[2]-a[2]*r[1],l=a[2]*r[0]-a[0]*r[2],o=a[0]*r[1]-a[1]*r[0],s=e*t.l[0]+l*t.l[1]+o*t.l[2],p=e*t.u[0]+l*t.u[1]+o*t.u[2],n=e*t.f[0]+l*t.f[1]+o*t.f[2];return 1+s*s/I.Ix+p*p/I.Iy+n*n/I.Iz}var Pt=(t,a,r,e)=>[t.l[0]*a+t.u[0]*r+t.f[0]*e,t.l[1]*a+t.u[1]*r+t.f[1]*e,t.l[2]*a+t.u[2]*r+t.f[2]*e],Gt=(t,a,r)=>t<a?0:t>r?1:1-Math.cos((t-a)/(r-a)*Math.PI/2),_=10.5,H=[0,0,0];function Dt(t,a,r,e=vt){if(a.done)return;_=t.half||10.5,a.t+=e,a.hit=0,a.landed=0,a.raspa=Math.max(0,a.raspa-e*8);let l=B(+r.steer||0,-1,1),o=j.volante*e;a.st+=B(l-a.st,-o,o),a.gas=r.gas,a.brake=r.brake,Et(a);let s=nt(t,a.p,a.i,a.T);a.i=s.i,a.q2=s,a.h=s.h,a.d=s.d;let p=s.s-a.s;t.abierta||(p<-t.length/2&&(p+=t.length),p>t.length/2&&(p-=t.length)),a.s=s.s,a.sTot+=p;let n=s.n,h=a.suelo>=2;a.n=n;let u=0;if(a.wt[0]=a.wt[1]=a.wt[2]=0,h&&a.np){let c=a.np[1]*n[2]-a.np[2]*n[1],v=a.np[2]*n[0]-a.np[0]*n[2],x=a.np[0]*n[1]-a.np[1]*n[0],z=L(a.np,n);if(Math.abs(c)+Math.abs(v)+Math.abs(x)>1e-9&&z>.5){let w=1/(1+z),C=E=>{let G=v*E[2]-x*E[1],F=x*E[0]-c*E[2],P=c*E[1]-v*E[0];return[E[0]+G+w*(v*P-x*F),E[1]+F+w*(x*G-c*P),E[2]+P+w*(c*F-v*G)]},T=C(a.v);u=((T[0]-a.v[0])*n[0]+(T[1]-a.v[1])*n[1]+(T[2]-a.v[2])*n[2])/e,a.v=T,a.w=C(a.w),Lt(a,c,v,x),Et(a),a.wt[0]=c/e,a.wt[1]=v/e,a.wt[2]=x/e;let y=-B(u,-1e9,I.cargaMax)*e;a.v[0]+=n[0]*y,a.v[1]+=n[1]*y,a.v[2]+=n[2]*y}}a.nc=u,a.np=h?[n[0],n[1],n[2]]:null,a.v[1]-=(a.suelo?Ft:la)*e,a.vel=Math.hypot(a.v[0],a.v[1],a.v[2]);let m=0,i=[],f=a.comp.slice();for(let c=0;c<4;c++){let v=Pt(a,It[c][0]*I.via,0,It[c][1]*I.a);H[0]=a.p[0]+v[0],H[1]=a.p[1]+v[1],H[2]=a.p[2]+v[2];let x=nt(t,H,a.i,a.W),z=L(a.u,x.n),w=-1;if(!x.gap&&Math.abs(x.d)<_+.4&&x.h>-.9&&z>.35&&(w=ha-x.h/z),w>0){m++;let C=s.loop?n:x.n,T=gt(a,v,x.n),y=Math.max(0,I.k*Math.min(w,I.tope)+I.k3*Math.pow(Math.min(w,I.tope),3)*.5-(T<0?I.cb:I.cr)*T);Q(a,v,C[0]*y*e,C[1]*y*e,C[2]*y*e),a.carga[c]+=(y-a.carga[c])*Math.min(1,e*45),w>I.tope&&i.push([v,x.n.slice(),w-I.tope,Ot(a,v,x.n),C===n?n.slice():null])}else a.carga[c]*=Math.max(0,1-e*30);a.toca[c]=w>0?1:0,a.comp[c]=B(w,-.06,I.tope+.02)}let M=a.air;a.suelo=m,a.air=m===0,a.air&&(a.airT+=e),m>=1?ma(a,r,s,e):ca(a,r,e);let b=Math.min(1,yt(a.e,a.vel,r.gas,r.brake)*e);a.v[0]-=a.v[0]*b,a.v[1]-=a.v[1]*b,a.v[2]-=a.v[2]*b,a.e.turboT=Math.max(0,a.e.turboT-e),a.e.paredT=Math.max(0,a.e.paredT-e),a.boostT=a.e.turboT,M&&!a.air&&a.airT>.12&&(a.landed=Math.max(a.landed,-L(a.v,n)));let g=-L(a.v,n);for(let c=0;c<5&&i.length;c++)for(let[v,x,z,w,C]of i){let T=gt(a,v,x),y=Math.min(2.5,z*14);if(T<y){let E=(y-T)/w,G=C||x;Q(a,v,G[0]*E,G[1]*E,G[2]*E)}}i.length&&g>6&&(a.landed=Math.max(a.landed,g)),a.air||(a.airT=0),(L(a.u,n)<.75||a.air)&&Ma(t,a,e);let d=Math.hypot(a.w[0],a.w[1],a.w[2]);if(d>9)for(let c=0;c<3;c++)a.w[c]*=9/d;for(let c=0;c<3;c++)a.p[c]+=a.v[c]*e;Lt(a,a.w[0]*e,a.w[1]*e,a.w[2]*e),ba(t,a,r,s,e);let S=t.meta??t.length;a.sTot>=S&&(a.done=!0,a.t-=(a.sTot-S)/Math.max(5,L(a.v,s.t)))}var da=(t,a,r)=>{t.w[0]-=a[0]*r,t.w[1]-=a[1]*r,t.w[2]-=a[2]*r},At=[0,0,0,0];function ma(t,a,r,e){let l=r.n,o=t.e,s=L(t.f,l),p=k([t.f[0]-l[0]*s,t.f[1]-l[1]*s,t.f[2]-l[2]*s]),n=U(p,l),h=L(t.v,p),u=L(t.v,n),m=-L(t.w,l),i=Math.hypot(h,u),f=a.brake>.1;r.boost&&Math.abs(r.d)<6&&h>0&&(o.turboT=j.turboT);for(let T=0;T<4;T++)At[T]=t.toca[T]?Math.max(.01,t.carga[T]):0;let M=Math.abs(t.u[1]),b=bt(o,h,u,m,t.st,a.gas,a.brake,At,e,Gt(M,.3,.7),Gt(M,.4,.7)),g=b[0],d=b[1],S=b[2],c=lt(i);t.amax=Math.max(8,i*c);let v=-I.bajaD,x=-I.bajaF,z=g*e,w=d*e;Q(t,[l[0]*x,l[1]*x,l[2]*x],p[0]*z,p[1]*z,p[2]*z),Q(t,[l[0]*v,l[1]*v,l[2]*v],n[0]*w,n[1]*w,n[2]*w),da(t,l,S*e);let C=o.desl[0]+o.desl[1]+o.desl[2]+o.desl[3]>1&&i>8?B(Math.abs(u)/7,0,1):0;t.frenoD=f?t.frenoD+e:0,t.beta=i>3?Math.atan2(u,h):0,t.giro=t.aireG=m,t.dr+=(C-t.dr)*Math.min(1,e*14),t.drOn=C>.15?1:0,t.patina[0]=t.patina[1]=o.exige,t.delta+=(t.st*ia(.46,.17,Math.min(1,i/60))-t.delta)*Math.min(1,e*30),t.marcha=Math.max(1,o.marcha),t.cambio=o.modo===1?1:0,t.rpm=o.rpm/j.rpm}function ca(t,a,r){let e=t.e;bt(e,t.vel,0,0,0,a.gas,a.brake,[0,0,0,0],r),t.marcha=Math.max(1,e.marcha),t.cambio=0,t.rpm=e.rpm/j.rpm;let l=L(t.w,t.l),o=-L(t.w,t.u),s=L(t.w,t.f),p=1,n=t.st;n*t.aireG>1e-4&&Math.abs(o)<3.14?o=t.aireG:(Math.abs(n)>.01&&Math.abs(t.aireG)>.001&&(p=3),t.aireG=o),a.brake>.01&&l>0&&(l=0);let h=p*(I.aire1+I.aire2*Math.hypot(l,o,s))*r;l-=l*h/I.Ix,o-=n*t.aireG>1e-4&&p===1?0:o*h/I.Iy,s-=s*h/I.Iz;for(let u=0;u<3;u++)t.w[u]=t.l[u]*l-t.u[u]*o+t.f[u]*s,t.v[u]*=1-I.aireV*r;t.frenoD=a.brake>.1?t.frenoD+r:0,t.giro=o,t.dr=Math.max(0,t.dr-r*2),t.drOn=0,t.patina[0]=t.patina[1]=0,t.beta=0}function Ma(t,a,r){for(let[e,l]of pa)for(let o of[-.28,.55]){let s=Pt(a,e*.85,o,l);H[0]=a.p[0]+s[0],H[1]=a.p[1]+s[1],H[2]=a.p[2]+s[2];let p=nt(t,H,a.i,a.W);if(p.gap||p.h>0||p.h<-1.1||Math.abs(p.d)>_+.3)continue;let n=gt(a,s,p.n),h=Math.min(3,-p.h*12);if(n>=h)continue;let u=(h-n)/Ot(a,s,p.n);Q(a,s,p.n[0]*u,p.n[1]*u,p.n[2]*u,I.giroGolpe);let m=[a.v[0]-p.n[0]*n,a.v[1]-p.n[1]*n,a.v[2]-p.n[2]*n],i=Math.hypot(...m)||1,f=-Math.min(I.roceGolpe*u,i*.3)/i;Q(a,s,m[0]*f,m[1]*f,m[2]*f,I.giroGolpe),a.landed=Math.max(a.landed,-n),a.raspa=Math.max(a.raspa,.5)}}function ba(t,a,r,e,l){a.suelo===4&&!e.loop&&!e.gap&&!e.rampa&&Math.abs(a.d)<_-1.5&&a.v[0]*e.t[0]+a.v[1]*e.t[1]+a.v[2]*e.t[2]>12&&(a.segT+=l,a.segT>.25&&(a.segT=0,a.seguro={s:a.s,v:a.vel})),a.fuera=e.h<-4||Math.abs(e.d)>_+9||a.p[1]<-4.3?a.fuera+l:0,a.volcado=!a.air&&a.suelo<3&&(Math.abs(e.d)<_-1||a.vel<8)||L(a.u,e.n)<.2&&e.h<1.6?a.volcado+l:0,a.parado=a.vel<2.5&&a.t>1.5&&r.gas>.3&&!a.air?a.parado+l:0,(a.fuera>.3||a.volcado>1.3||a.airT>4.5)&&ga(t,a)}function ga(t,a){let r=Math.max(6,a.seguro.s-45),e=rt(t,r).i,l=B(a.seguro.v*.8,25,62);for(let p=0;p<110;p++){let n=t.pts[t.abierta?Math.min(e+p,t.N-1):(e+p)%t.N];if(n.gap||n.loop){l=Math.max(l,64);break}}let o=a.sTot-a.s,s=r-a.s;t.abierta||(s>t.length/2&&(s-=t.length),s<-t.length/2&&(s+=t.length)),Nt(t,a,r,0,l),a.sTot=o+(r-s)+s,a.fell++}function pt(t,a=()=>0,r=1){let e=t.N,l=t.abierta?n=>n<0?0:n>=e?e-1:n:n=>(n+e)%e,o=t.pts.map(n=>{let h=a(n.s);return[n.p[0]+n.r[0]*h,n.p[1]+n.r[1]*h,n.p[2]+n.r[2]*h]}),s=t.pts.map((n,h)=>{let m=o[l(h-5)],i=o[h],f=o[l(h+5)],M=k([i[0]-m[0],i[1]-m[1],i[2]-m[2]]),b=k([f[0]-i[0],f[1]-i[1],f[2]-i[2]]),g=(Math.hypot(i[0]-m[0],i[1]-m[1],i[2]-m[2])+Math.hypot(f[0]-i[0],f[1]-i[1],f[2]-i[2]))/2;return L([b[0]-M[0],b[1]-M[1],b[2]-M[2]],n.r)/g}),p=t.pts.map((n,h)=>{let u=Math.abs(s[h]);if(n.loop||n.gap||u<1e-4)return 150;let m=14;for(;m<150&&m*u<lt(m)*r*.97;)m++;return m});for(let n=0;n<2;n++)for(let h=e-1;h>=0;h--){let u=p[l(h+1)];p[h]=Math.min(p[h],Math.sqrt(u*u+80*t.pts[h].len))}return{d:t.pts.map(n=>a(n.s)),kap:s,vm:p}}function kt(t,a,r){let e=Math.max(a.vel,8),l=6+e*.2,o=rt(t,a.s+l),s=o.i,p=r?r.d[s]:0,n=[o.p[0]+o.r[0]*p-a.p[0],o.p[1]+o.r[1]*p-a.p[1],o.p[2]+o.r[2]*p-a.p[2]],h=a.q2,u=U(k(a.v[0]||a.v[1]||a.v[2]?a.v:a.f),h.n),m=Math.hypot(...n)||1,i=L(n,u);if(h.loop||o.loop){let g=Math.atan2(L(a.v,h.r),L(a.v,h.t));m=l,i=(p-a.d)*Math.cos(g)-l*Math.sin(g)+h.kr*l*l/2}let f=2*e*B(i/m,-1,1)/m,M=B((f+(f-a.giro)*.7)/Math.max(.3,lt(e)),-1,1),b=a.vel-(r?r.vm[Math.min(t.N-1,a.i+2)]:200);return{steer:Math.abs(M)<.015?0:M,gas:b>.8?0:1,brake:b>3?1:0,digital:!1}}var Bt={looping:350,tirabuzon:270,espiral:620,salto:320,gran:390,bol:430,chicane:260,eses:260,horquilla:260,cresta:190,baches:125,cuesta:115,turbo:80},W={rot:"Lado",def:1,op:[[-1,"Izquierda"],[1,"Derecha"]]},Z=(t,a,r,e)=>{let l=[];for(let o=t;o<=a;o+=r)l.push([o,e(o)]);return l},xa=(t,a=80)=>Math.max(60,Math.round(Math.sqrt(Math.abs(t)*5.77*a*a/22.5)/5)*5),Sa={48:6,70:9,110:14},Da={recta:{aj:{largo:{rot:"Largo",def:60,op:Z(20,200,20,t=>t+" m")}},z:t=>[["S",t.largo]]},turbo:{aj:{},z:()=>[["S",36,{turbo:1}],["S",34]]},curva:{aj:{lado:W,grados:{rot:"Giro",def:90,op:Z(15,180,15,t=>t+"\\xB0")},radio:{rot:"Radio",def:70,op:[[48,"Cerrada"],[70,"Normal"],[110,"Abierta"]]}},z:t=>[["C",t.radio,t.lado*t.grados,{peralte:Sa[t.radio]}],["S",20]]},horquilla:{aj:{lado:W},z:t=>[["S",40],["C",48,t.lado*180,{peralte:8}],["S",24]]},bol:{aj:{lado:W,grados:{rot:"Giro",def:180,op:Z(90,270,30,t=>t+"\\xB0")},alto:{rot:"Desnivel",def:0,op:Z(-14,14,7,t=>t?(t>0?"Sube ":"Baja ")+Math.abs(t)+" m":"Llano")}},z:t=>[["S",30],["C",78,t.lado*t.grados,{peralte:34,dy:t.alto}],["S",24]]},espiral:{aj:{lado:W,vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[1.5,"1 y media"],[2,"2"]]},sube:{rot:"Sentido",def:1,op:[[1,"Sube"],[-1,"Baja"]]}},z:t=>[["S",30],["C",62,t.lado*t.vueltas*360,{peralte:16,dy:t.sube*t.vueltas*14}],["S",30]]},chicane:{aj:{lado:W,grados:{rot:"Quiebro",def:45,op:[[30,"Suave"],[45,"Normal"],[60,"Fuerte"]]}},z:t=>[["C",82,t.lado*t.grados,{peralte:7}],["C",82,-t.lado*t.grados,{peralte:7}],["S",24]]},eses:{aj:{lado:W},z:t=>[["C",70,t.lado*34,{peralte:6}],["C",70,-t.lado*68,{peralte:8}],["C",70,t.lado*34,{peralte:6}],["S",24]]},cuesta:{aj:{alto:{rot:"Desnivel",def:8,op:Z(-20,20,4,t=>(t>0?"Sube ":"Baja ")+Math.abs(t)+" m").filter(t=>t[0])}},z:t=>[["S",xa(t.alto),{dy:t.alto}]]},cresta:{aj:{tam:{rot:"Tama\\xF1o",def:2,op:[[1,"Suave"],[2,"Normal"],[3,"Fuerte"]]}},z:t=>{let a=[0,70,64,58][t.tam],r=[0,3.4,4,4.6][t.tam];return[["S",a,{dy:r}],["S",a+14,{dy:-r}],["S",34]]}},baches:{aj:{veces:{rot:"Cu\\xE1ntos",def:4,op:Z(2,7,1,String)}},z:t=>[["S",t.veces*20,{baches:t.veces,alto:.8}],["S",26]]},salto:{aj:{tam:{rot:"Tama\\xF1o",def:2,op:[[1,"Corto"],[2,"Normal"],[3,"Largo"]]}},z:t=>{let a=t.tam;return[["S",36,{turbo:1}],["S",30],["R",40,[0,.9,1.1,1.3][a]],["G",[0,20,26,32][a],-[0,1.2,1.5,1.8][a]],["L",110,-[0,3.8,4.6,5.2][a]],["S",54]]}},gran:{aj:{tam:{rot:"Tama\\xF1o",def:1,op:[[1,"Grande"],[2,"Enorme"]]}},z:t=>[["S",36,{turbo:1}],["S",34],["R",44,[0,1.5,1.8][t.tam]],["G",[0,42,54][t.tam],-[0,6,8][t.tam]],["L",130,-[0,5.4,6.4][t.tam]],["S",76]]},looping:{aj:{lado:{...W,rot:"Sale por la"},radio:{rot:"Tama\\xF1o",def:26,op:[[24,"Peque\\xF1o"],[26,"Normal"],[29,"Grande"]]}},z:t=>[["S",34,{turbo:1}],["S",20],["O",t.radio,t.lado*27],["S",96]]},tirabuzon:{aj:{lado:{...W,rot:"Gira a la"},vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[2,"2"]]}},z:t=>[["S",34,{turbo:1}],["S",20],["T",t.vueltas>1?250:140,t.lado*t.vueltas,9],["S",44]]}};var qt=(t,a)=>9.5+(t.roll||a.roll?9:0);function Ht(t,a){for(let r=0;r<a.length;r+=3){let e=a[r];for(let l=0;l<t.length-45+r&&!(l>=t.length);l+=3){let o=t[l],s=o.p[0]-e.p[0],p=o.p[2]-e.p[2];if(s*s+p*p<676&&Math.abs(o.p[1]-e.p[1])<qt(o,e))return!0}}for(let r=0;r<a.length;r+=3)for(let e=r+60;e<a.length;e+=3){let l=a[r],o=a[e],s=Math.hypot(l.p[0]-o.p[0],l.p[2]-o.p[2]);if(s<24.5&&Math.abs(l.p[1]-o.p[1])<qt(l,o)&&!(l.loop&&o.loop&&s>20))return!0}return!1}var wa=t=>()=>{t=t+1831565813|0;let a=Math.imul(t^t>>>15,1|t);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296},Wt=["desierto","valle","costa","noche"],Kt={desierto:[["Barranco","Ca\\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\\xE1mpago","sin Frenos","del B\\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\\xFAnel"],["de Ne\\xF3n","del Gato","de la Luna","del V\\xE9rtigo","sin Sem\\xE1foros","de Medianoche","de los Focos","del Eclipse"]]};var ja=(t,a=Math.random)=>{let[r,e]=Kt[t]||Kt.valle;return r[Math.floor(a()*r.length)]+" "+e[Math.floor(a()*e.length)]};function za(t,a){let r=(n,h)=>n+t()*(h-n),e=(n,h,u=1)=>Math.round(r(n,h)/u)*u,l=t()<.5?-1:1,o=(n,h)=>["S",e(n[0],n[1],2),h],s=(n,h,u=.75)=>u*30*n*n/(5.77*h*h),p=a.y;return{recta:()=>[o([40,90])],turbo:()=>[["S",36,{turbo:1}],o([30,60])],rapida:()=>[["C",e(92,130,2),l*e(35,100,5),{peralte:e(8,20)}],o([16,40])],chicane:()=>{let n=e(74,96,2),h=e(35,60,5);return[["C",n,l*h,{peralte:e(5,10)}],["C",n,-l*h,{peralte:e(5,10)}],o([20,40])]},media:()=>[o([36,60]),["C",e(60,80,2),l*e(60,130,5),{peralte:e(5,14)}],o([20,40])],horquilla:()=>[o([56,80]),["C",e(44,54,2),l*e(120,180,5),{peralte:e(5,12)}],o([24,44])],bol:()=>{let n=e(160,270,10),h=p>24?-1:p<19?1:l,u=e(68,88,2);return[o([30,50]),["C",u,l*n,{peralte:e(28,38),dy:h*e(9,13)}],o([24,44])]},cuesta:()=>{let n=e(90,140,5),h=Math.min(12,s(n,88)),u=(p>30?-1:p<16?1:l)*r(.6,1)*h;return[["S",n,{dy:Math.round(u*10)/10}]]},cresta:()=>{let n=e(56,70,2),h=r(3.2,4.6);return[["S",n,{dy:Math.round(h*10)/10}],["S",n+14,{dy:-Math.round(h*10)/10}],o([30,50])]},salto:()=>[["S",36,{turbo:1}],o([26,40]),["R",40,e(9,13)/10],["G",e(22,30,2),-e(12,18)/10],["L",e(100,114,2),-e(38,52)/10],o([50,70])],gran:()=>[["S",36,{turbo:1}],o([26,36]),["R",44,e(14,18)/10],["G",e(40,52,2),-e(50,80)/10],["L",130,-e(50,64)/10],o([70,90])],looping:()=>[["S",34,{turbo:1}],o([14,26]),["O",e(24,28),l*27],o([90,110])],tirabuzon:()=>[["S",34,{turbo:1}],o([16,26]),["T",e(134,150,2),l,e(8,10)],o([40,60])],espiral:()=>{let n=t()<.3?1.5:1,h=p>27?-1:1;return[o([30,44]),["C",e(58,70,2),l*n*360,{peralte:e(12,20),dy:h*n*14}],o([26,44])]},baches:()=>{let n=e(3,5);return[["S",n*20,{baches:n,alto:e(6,9)/10}],o([24,40])]},eses:()=>{let n=e(62,78,2),h=e(28,42,2);return[["C",n,l*h,{peralte:6}],["C",n,-l*2*h,{peralte:8}],["C",n,l*h,{peralte:6}],o([20,40])]}}}var Ca={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:12,gran:9,looping:9,tirabuzon:9,espiral:4,baches:5,eses:8},Ta={looping:1,tirabuzon:1,espiral:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2,cuesta:2,media:3,rapida:3,chicane:2,eses:2},Ut={...Bt,recta:65,rapida:170,media:215},Vt={recta:[.15,1,"n"],turbo:[.35,1,"n"],rapida:[.45,1,"c"],media:[.42,0,"c"],horquilla:[.5,-1,"c"],bol:[.65,0,"c"],espiral:[.7,0,"c"],chicane:[.5,0,"z"],eses:[.5,0,"z"],cuesta:[.3,1,"r"],cresta:[.55,1,"a"],baches:[.4,0,"r"],salto:[.75,1,"a"],gran:[.95,1,"a"],looping:[.9,1,"g"],tirabuzon:[1,1,"g"]},O=/looping|tirabuzon|gran|salto/,ht=/horquilla|media|bol|espiral|chicane|eses/,ya=t=>.42+.26*Math.exp(-(((t-.16)/.1)**2))+.5*Math.exp(-(((t-.78)/.14)**2));function xt(t){let a=0,r=t.length;for(let e=0;e<r;e++){let l=t[e],[o,,s]=Vt[l],p=(e+.5)/r,n=t[e-1];if(a+=3*(o-ya(p))**2,n){let[,h,u]=Vt[n];n===l?a+=6:s===u&&s!=="n"?a+=s==="c"?1:2.6:s==="n"&&u==="n"&&(a+=2.5),O.test(l)&&O.test(n)&&(a+=4),/looping|tirabuzon|gran/.test(l)&&h>0&&(a-=.7),h<0&&!/turbo|salto|gran|looping|tirabuzon/.test(l)&&(a+=.6),O.test(n)&&ht.test(l)&&(a-=.6),/cresta|baches/.test(n)&&O.test(l)&&(a+=2),/salto|gran/.test(n)&&/chicane|eses/.test(l)&&(a+=.8),n==="turbo"&&O.test(l)&&(a+=1.6)}for(let h=e-2;h>=0&&h>e-5;h--)t[h]===l&&(a+=O.test(l)?2.4/(e-h):1/(e-h))}return ht.test(t.slice(0,3).join())||(a+=1),a}function Ia(t,a,r,e){let l=[],o={},s=i=>{l.push(i),o[i]=(o[i]||0)+1,p+=Ut[i]},p=420;for(let i in r)for(let f=0;f<r[i];f++)s(i);let n=l.length,h=()=>l.filter(i=>O.test(i)).length,u=()=>l.filter(i=>ht.test(i)||i==="rapida").length;a=Math.max(a,p+n*70);for(let i=0;i<60&&(p<a-60||l.length<2*Math.max(0,...Object.values(r))+(n?1:0)||u()<3||u()<l.length*.34);i++){let f=u()<l.length*.34||u()<3,M=Object.entries(Ca).filter(([d])=>!r[d]&&(o[d]||0)<Ta[d]+(n>5?2:0)&&(e!=="curvas"||/recta|turbo|rapida|media|cuesta/.test(d))&&!(f&&!(ht.test(d)||d==="rapida"))&&!(O.test(d)&&h()>=3)&&!(d==="espiral"&&o.bol));if(!M.length)break;let b=t()*M.reduce((d,S)=>d+S[1],0),g=M[0][0];for(let d of M)if(b-=d[1],b<=0){g=d[0];break}s(g)}let m=()=>l.filter(i=>O.test(i)).length;for(let i=0;!n&&e!=="curvas"&&m()<1+(a>1750)&&i<20;i++){let f=["salto","looping","gran","tirabuzon"][Math.floor(t()*4)];if(!o[f]&&!(r[f]<0)){let M=l.findIndex(b=>/media|rapida|cuesta|recta/.test(b));M>=0&&l.splice(M,1),s(f)}}return l}function Ea(t,a){let r=null,e=1e9;for(let l=0;l<3;l++){let o=[...a];for(let p=o.length-1;p>0;p--){let n=Math.floor(t()*(p+1));[o[p],o[n]]=[o[n],o[p]]}let s=xt(o);for(let p=0;p<260;p++){let n=Math.floor(t()*o.length),h=Math.floor(t()*o.length);if(o[n]===o[h])continue;[o[n],o[h]]=[o[h],o[n]];let u=xt(o);u<=s?s=u:[o[n],o[h]]=[o[h],o[n]]}s<e&&(e=s,r=o)}return[r,e]}function La(t,a=1500,{pide:r={},resto:e="sorpresa"}={}){let l=13+t()*13,o=[],s=[],p=[],n=[],h=[0,l,0],u=0,m=(S,c)=>{let v=V(c,0,h,u);if(v.pts.some(x=>x.p[1]<(x.roll?11:7)||x.p[1]>46&&!x.loop||Math.abs(x.p[0])>620||Math.abs(x.p[2])>620)||Ht(s,v.pts))return!1;n.push([s.length,o.length,h,u]);for(let x of v.pts)s.push(x);return h=v.p,u=v.yaw,p.push([S,o.length,c.length]),o.push(...c),!0},i=()=>{let[S,c,v,x]=n.pop();s.length=S,o.length=c,h=v,u=x,p.pop()},[f,M]=Ea(t,Ia(t,a,r,e));m("salida",[["S",60,{salida:1}]]),O.test(f[0])||f[0]==="turbo"||r.turbo<0?m("recta",[["S",60]]):m("turbo",[["S",36,{turbo:1}],["S",40]]);let b=0,g=0,d=n.length;for(;b<=f.length;){let S=!1;for(let c=0;c<9&&!S;c++)S=b<f.length?m(f[b],za(t,{y:h[1]})[f[b]]()):c?!1:m("meta",[["S",60],["S",210,{meta:1}]]);if(S){b++;continue}if(++g>26)return null;if(b<f.length-1&&t()<.4){let c=-1,v=1e9;for(let x=b+1;x<f.length;x++){if(f[x]===f[b])continue;let z=[...f];[z[b],z[x]]=[z[x],z[b]];let w=xt(z)+t()*2;w<v&&(v=w,c=x)}if(c>0&&v<M+6){[f[b],f[c]]=[f[c],f[b]];continue}}for(let c=1+Math.floor(t()*3);c>0&&n.length>d;c--)i(),b--}return{layout:o,y0:Math.round(l*10)/10,plan:p,orden:f}}function Ga(t,a=2.4){let r=10.5-a,e=t.N,l=t.length,o=null,s=null,p=0,n=h=>{if(!s)return 0;let u=s.length,m=Math.max(0,Math.min(u-1.001,h/l*e/p)),i=Math.floor(m),f=m-i,M=c=>s[c<0?0:c>=u?u-1:c],b=M(i-1),g=M(i),d=M(i+1),S=M(i+2);return Math.max(-r,Math.min(r,.5*(2*g+(d-b)*f+(2*b-5*g+4*d-S)*f*f+(3*g-b-3*d+S)*f*f*f)))};for(let[h,u]of[[32,150],[16,120],[8,60]]){let m=Math.ceil(e/h),i=new Float64Array(m),f=[];for(let g=0;g<m;g++){let d=t.pts[Math.min(e-1,g*h)];f.push(d),i[g]=n(d.s)}s=i,p=h,o=f;let M=t.abierta?g=>g<0?0:g>=m?m-1:g:g=>(g+m)%m,b=f.map((g,d)=>[g.p[0]+g.r[0]*i[d],g.p[1]+g.r[1]*i[d],g.p[2]+g.r[2]*i[d]]);for(let g=0;g<u;g++)for(let d=0;d<m;d++){let S=f[d],c=0;if(!(S.loop||S.gap||S.malla)){let v=b[M(d-2)],x=b[M(d-1)],z=b[M(d+1)],w=b[M(d+2)];for(let C=0;C<3;C++)c+=((4*(x[C]+z[C])-v[C]-w[C])/6-S.p[C])*S.r[C];c=i[d]+(c-i[d])*1.25,c=c<-r?-r:c>r?r:c}i[d]=c;for(let v=0;v<3;v++)b[d][v]=S.p[v]+S.r[v]*c}}return n}function St(t,a,{gas:r=1,graba:e=0,max:l=75}={}){let o=Rt(t),s=[],p=[],n=0,h=0,u=0,m=-9,i=null;for(;!o.done&&o.t<l;){let f=kt(t,o,a);f.gas*=r;let M=o.s,b=o.fell;if(Dt(t,o,f),o.fell!==b&&i==null&&(i=M),o.hit>2&&o.t-m>.3&&(h++,m=o.t,u=Math.max(u,o.hit)),p.length<t.cps.length&&o.sTot>=t.cps[p.length]&&p.push(Math.round(o.t*1e3)/1e3),e&&(n+=vt,n>=1/30&&(n-=1/30,s.push([Math.round(o.p[0]*100)/100,Math.round(o.p[1]*100)/100,Math.round(o.p[2]*100)/100,...o.q.map(g=>Math.round(g*1e3)/1e3)]))),o.fell>2)break}return{t:o.done?Math.round(o.t*1e3)/1e3:99,golpes:h,peor:u,caidas:o.fell,cae:i,cp:p,ghost:s}}function wt(t){let a=Ga(t,3),r=null,e=null;for(let[p,n]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(r&&n<1)break;let h=pt(t,m=>a(m)*p,n),u=St(t,h,{max:r?r.t:75});u.caidas||u.golpes||r&&u.t>=r.t||(r=u,e=[p,n])}let[l,o]=e||[0,.8],s=St(t,pt(t,p=>a(p)*l,o),{graba:1});return{t:s.t,cp:s.cp,ghost:s.ghost,golpes:s.golpes,caidas:s.caidas,cae:s.cae,f:l,k:o}}function*Aa(t,{tema:a,largo:r,pide:e={},resto:l}={}){let o=wa(t),s=Object.values(e).reduce((u,m)=>u+Math.max(0,m),0),p=Object.entries(e).reduce((u,[m,i])=>u+Math.max(0,i)*Ut[m],0),n=Math.max(35,12+p/40);a||=Wt[Math.floor(o()*Wt.length)];let h=ja(a,o);for(let u=0;u<500;u++){let m=La(o,r||(l==="curvas"?1750:1500)+o()*(s?300:750),{pide:e,resto:l});if(yield u,!m)continue;let i=ot(m.layout,m.y0),f=St(i,pt(i,()=>0,.72),{gas:.8,max:n*1.75});if(yield u,f.caidas||f.golpes>1||f.t>n*1.72)continue;let M=wt(i);if(!(M.caidas||M.golpes||M.t<(s||l==="curvas"?18:21)||M.t>n))return{semilla:t,nombre:h,tema:a,layout:m.layout,y0:m.y0,plan:m.plan,casa:M,intentos:u+1}}return null}function _t(t,a){let r=Aa(t,a);for(let e;;)if(e=r.next(),e.done)return e.value}self.onmessage=t=>{let{id:a,que:r,semilla:e,op:l,layout:o,y0:s}=t.data,p=null;try{p=r==="genera"?_t(e,l):wt(ot(o,s))}catch(n){p={error:String(n)}}self.postMessage({id:a,r:p})};})();
`;var Xs=null,Ew=0,Pa=new Map,Cg=()=>new Promise(n=>setTimeout(n,0));function Bw(){if(Xs!==null)return Xs;try{Xs=new Worker(URL.createObjectURL(new Blob([wg],{type:"text/javascript"}))),Xs.onmessage=n=>{let t=Pa.get(n.data.id);Pa.delete(n.data.id),t?.(n.data.r)},Xs.onerror=()=>{Xs=!1;for(let[n,t]of Pa)Pa.delete(n),t({error:1})}}catch{Xs=!1}return Xs}var _g=n=>{let t=Bw();return t?new Promise(e=>{let i=++Ew,s=setTimeout(()=>{Pa.delete(i)&&e({error:1})},25e3);Pa.set(i,r=>{clearTimeout(s),e(r)}),t.postMessage({id:i,...n})}):Promise.resolve({error:1})};async function Cf(n,t,e={}){let i=await _g({que:"genera",semilla:n,op:{tema:t,...e}});if(i===null||i&&!i.error)return i;let s=xg(n,{tema:t,...e});for(let r,a=performance.now();;){if(r=s.next(),r.done)return r.value;performance.now()-a>10&&(await Cg(),a=performance.now())}}async function Ua(n,t){let e=await _g({que:"casa",layout:n,y0:t});return e&&!e.error?e:(await Cg(),gf(Us(n,t)))}var qs=()=>({value:new Bt}),zt={uSol:{value:new z(0,1,0)},uLuz:qs(),uAlto:qs(),uBajo:qs(),uNiebla:qs(),uNieblaSol:qs(),uNieblaK:{value:.001},uCenit:qs(),uHoriz:qs(),uSombra:{value:null},uMSombra:{value:new $t},uTexel:{value:1/2048},uSombraK:{value:0},uCoche:{value:null},uMCoche:{value:new $t},uCocheN:{value:0},uMSuelo:{value:new $t},uObra:{value:1e9},uT:{value:0},uFaro:{value:0},uCielo:{value:null},uCieloK:{value:1},uPiso:qs(),uTaps:{value:1},uNorte:{value:new z(0,1,0)}},Sg=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*nz(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}`;function pn(n={}){let t={},e={...zt,uColor:{value:new Bt(n.color??16777215)}};n.map&&(t.MAPA=1,e.uMap={value:n.map}),n.mapaMundo&&(t.MUNDO=n.mapaMundo.toFixed(5)),n.brillo&&(t.BRILLO=1,e.uBrillo={value:new z(...n.brillo)}),n.emite&&(t.EMITE=1,e.uEmite={value:n.emite});for(let[s,r]of[["plano","PLANO"],["col","COLOR"],["obra","OBRA"],["coche","COCHE"],["sinSombra","SINSOMBRA"],["agua","AGUA"],["solo","SOLO"],["suave","SUAVE"]])n[s]&&(t[r]=1);return n.viento!==void 0&&(t.VIENTO=n.viento.toFixed(3)),n.mueve&&(t.MUEVE=1,e.uMueve=n.mueve),new ve({defines:t,uniforms:e,side:n.doble?_e:zi,transparent:!!n.transparente,depthWrite:!n.transparente,polygonOffset:!!n.encima,polygonOffsetFactor:-(n.encima||0),polygonOffsetUnits:-(n.encima||0),blending:n.suma?Wn:Ns,vertexShader:`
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
    ${n.agua||n.suelo?Sg:"float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}"}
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
    }`})}var Oa={aniso:8,tex:new Set};function Eg(n,t){if(Oa.aniso===n)return;Oa.aniso=n;let e=t.getContext(),i=e.getExtension("EXT_texture_filter_anisotropic"),s=i?e.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT):1;for(let r of Oa.tex){r.anisotropy=Math.min(n,r.userData.tope);let a=t.properties.get(r).__webglTexture;a&&i&&(t.state.bindTexture(e.TEXTURE_2D,a),e.texParameterf(e.TEXTURE_2D,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s,r.anisotropy)))}t.state.unbindTexture()}function _i(n,t,e,{srgb:i=!0,rep:s=!0,aniso:r=8}={}){let a=document.createElement("canvas");a.width=n,a.height=t,e(a.getContext("2d",{willReadFrequently:!1}),n,t);let o=new br(a);return s&&(o.wrapS=o.wrapT=ha),i&&(o.colorSpace=dn),o.userData.tope=r,o.anisotropy=Math.min(r,Oa.aniso),r>1&&(Oa.tex.add(o),o.addEventListener("dispose",()=>Oa.tex.delete(o))),o}var Tw=`
uniform vec3 uSol,cenit,medio,horiz,halo,nubeC,nubeS,monteC;uniform float cubre,estrellas,monte,altoNube;varying vec3 vD;${Sg}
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
 gl_FragColor=vec4(c,1.);}`,Ou=class{constructor(t,e=768){this.r=t,this.rt=new Ir(e,{type:Ln,generateMipmaps:!0,minFilter:us}),this.cam=new Ls(.1,10,this.rt);let i=s=>({value:new z});this.m=new ve({side:cn,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uSol:zt.uSol,cenit:i(),medio:i(),horiz:i(),halo:i(),nubeC:i(),nubeS:i(),monteC:i(),cubre:{value:.5},estrellas:{value:0},monte:{value:.1},altoNube:{value:1}},vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Tw}),this.es=new ni,this.es.add(new te(new Ai(2,2,2),this.m)),this.malla=new te(new Ai(2,2,2),new ve({side:cn,depthWrite:!1,depthFunc:Ss,uniforms:{t:{value:this.rt.texture}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform samplerCube t;varying vec3 d;void main(){gl_FragColor=vec4(textureCube(t,vec3(-d.x,d.yz)).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.malla.frustumCulled=!1,this.malla.renderOrder=40}pon(t){let e=this.m.uniforms;for(let i of["cenit","medio","horiz","halo","monteC"])e[i].value.set(...t[i]);e.nubeC.value.set(...t.nubes[1]),e.nubeS.value.set(...t.nubes[2]),e.cubre.value=t.nubes[0],e.estrellas.value=t.estrellas||0,e.monte.value=t.monte,this.cam.update(this.r,this.es),zt.uCielo.value=this.rt.texture}},Hu=class{constructor(t,e){let i={minFilter:Je,magFilter:Je,depthBuffer:!1,generateMipmaps:!1};this.r=t,this.a=new Ze(128,128,i),this.b=new Ze(128,128,i),this.cam=new wr(-4.2,4.2,4.2,-4.2,0,30),this.es=new ni,this.obj=new te(e,new gi({color:16777215,side:_e,toneMapped:!1})),this.es.add(this.obj),this.es.background=new Bt(0),this.q=new ni,this.qm=new ve({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:new qt}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){float s=texture2D(t,v).r*.25+(texture2D(t,v+d*1.4).r+texture2D(t,v-d*1.4).r)*.24+(texture2D(t,v+d*3.2).r+texture2D(t,v-d*3.2).r)*.135;gl_FragColor=vec4(s);}"}),this.q.add(new te(new Dn(2,2),this.qm)),this.qc=new ls,zt.uCoche.value=this.a.texture,this.B=new $t().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}pinta(t,e){let i=this.cam,s=zt.uSol.value;i.position.copy(t).addScaledVector(s,3),i.up.set(Math.abs(s.y)>.95?1:0,Math.abs(s.y)>.95?0:1,0),i.lookAt(t),i.updateMatrixWorld(),this.obj.position.copy(t),this.obj.quaternion.copy(e),zt.uMSuelo.value.compose(t,e,new z(1,1,1)).invert(),zt.uCocheN.value=1,zt.uMCoche.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).premultiply(this.B);let r=this.r,a=this.qm.uniforms,o=r.getRenderTarget();r.setRenderTarget(this.a),r.render(this.es,i);for(let[l,c,u,d]of[[this.a,this.b,1/128,0],[this.b,this.a,0,1/128]])a.t.value=l.texture,a.d.value.set(u,d),r.setRenderTarget(c),r.render(this.q,this.qc);r.setRenderTarget(o)}};var fs=new Bt,zu=new z,Gu=new z,Bg=new Xt,un=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.o=[],this.i=[]}get cuenta(){return this.p.length/3}vert(t,e,i,s,r,a,o,l,c,u,d,h){return this.p.push(t,e,i),this.n.push(s,r,a),this.u.push(o,l),this.c.push(c,u,d),h&&this.o.push(h[0],h[1],h[2],h[3]),this.p.length/3-1}mete(t,e,i,s){let r=t.attributes.position,a=t.attributes.normal,o=t.attributes.uv,l=t.attributes.color,c=this.cuenta;i!=null&&fs.set(i),Bg.getNormalMatrix(e);for(let u=0;u<r.count;u++){zu.fromBufferAttribute(r,u).applyMatrix4(e),Gu.fromBufferAttribute(a,u).applyMatrix3(Bg).normalize();let d=l&&i==null;this.vert(zu.x,zu.y,zu.z,Gu.x,Gu.y,Gu.z,o?o.getX(u):0,o?o.getY(u):0,d?l.getX(u):fs.r,d?l.getY(u):fs.g,d?l.getZ(u):fs.b,s)}if(t.index)for(let u=0;u<t.index.count;u++)this.i.push(c+t.index.getX(u));else for(let u=0;u<r.count;u++)this.i.push(c+u);return this}geo(){let t=new be,e=(i,s)=>new pe(new Float32Array(i),s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("color",e(this.c,3)),this.o.length&&t.setAttribute("obra",e(this.o,4)),t.setIndex(new pe(this.cuenta>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),t}},jB=new $t,Iw=new je,Rw=new Vn,Dw=new z,Lw=new z,Se=(n,t,e,i=0,s=0,r=0,a=1,o=a,l=a)=>new $t().compose(Dw.set(n,t,e),Iw.setFromEuler(Rw.set(i,s,r)),Lw.set(a,o,l)),mn=(n,t,e)=>new Ai(n,t,e);function _f(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3);for(let s=0;s<e.count;s++)fs.set(t(e.getX(s),e.getY(s),e.getZ(s))),i.set([fs.r,fs.g,fs.b],s*3);return n.setAttribute("color",new pe(i,3)),n}function Ys(n,t,e,i){let s=new Bs(n,t,Math.max(1,e.length));if(s.count=e.length,e.forEach((r,a)=>{s.setMatrixAt(a,r.m),r.c!==void 0&&s.setColorAt(a,fs.set(r.c))}),s.instanceMatrix.needsUpdate=!0,i){let r=new Float32Array(Math.max(1,e.length)*4);e.forEach((a,o)=>r.set(a.o,o*4)),n.setAttribute("obra",new as(r,4))}return s.frustumCulled=!1,s}var js=n=>new z(n[0],n[1],n[2]),ps=16,Nw=new Bt,Fw=n=>()=>(n=n*16807%2147483647)/2147483647,Qo=n=>new $t().makeBasis(js(n.r),js(n.up),js(n.t).negate()).setPosition(js(n.p));function Pw(n){let t=Fw(77);return _i(1024,1024,(e,i,s)=>{e.fillStyle=n,e.fillRect(0,0,i,s);for(let o=0;o<80;o++){let l=t()*i,c=t()*s,u=40+t()*170,d=t()<.55?"rgba(14,14,20,.15)":"rgba(136,134,130,.09)";for(let h of[-s,0,s]){let f=e.createRadialGradient(l,c+h,0,l,c+h,u);f.addColorStop(0,d),f.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=f,e.fillRect(l-u,c+h-u,u*2,u*2)}}let r=e.getImageData(0,0,i,s),a=r.data;for(let o=0;o<a.length;o+=4){let l=(t()-.5)*24+(t()<.025?26:0)-(t()<.02?20:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}e.putImageData(r,0,0);for(let[o,l,c]of[[.29,.1,.26],[.41,.08,.34],[.59,.08,.34],[.71,.1,.26]]){let u=e.createLinearGradient((o-l)*i,0,(o+l)*i,0);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.5,`rgba(5,5,9,${c})`),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.fillRect((o-l)*i,0,2*l*i,s)}for(let o of[0,.5])e.strokeStyle="rgba(6,6,10,.6)",e.lineWidth=4,e.beginPath(),e.moveTo(0,s*o+2),e.lineTo(i,s*o+2),e.stroke(),e.strokeStyle="rgba(180,180,186,.14)",e.lineWidth=2,e.beginPath(),e.moveTo(0,s*o+6),e.lineTo(i,s*o+6),e.stroke();for(let o=0;o<7;o++){e.strokeStyle="rgba(8,8,12,.4)",e.lineWidth=1.5,e.beginPath();let l=t()*i,c=t()*s;e.moveTo(l,c);for(let u=0;u<9;u++)e.lineTo(l+=(t()-.5)*60,c+=t()*34);e.stroke()}e.fillStyle="#f2f4f7",e.fillRect(47,0,15,s),e.fillRect(i-62,0,15,s),e.fillStyle="rgba(242,244,247,.92)",e.fillRect(i/2-6,0,12,s*.25),e.fillRect(i/2-6,s*.5,12,s*.25),e.globalCompositeOperation="source-atop";for(let o=0;o<900;o++){e.fillStyle=`rgba(60,62,68,${t()*.5})`;let l=[47,i-62,i/2-6][o%3];e.fillRect(l+t()*13,t()*s,1+t()*3,1+t()*5)}},{aniso:16})}var Uw=n=>_i(256,32,(t,e,i)=>{for(let r=0;r<2;r++)t.fillStyle=n.borde[r],t.fillRect(r*e/2,0,e/2,i);let s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"rgba(0,0,0,.22)"),s.addColorStop(.3,"rgba(255,255,255,.10)"),s.addColorStop(1,"rgba(0,0,0,.16)"),t.fillStyle=s,t.fillRect(0,0,e,i)}),Ow=n=>_i(2048,128,(t,e,i)=>{let r=e/16,[a,o,l]=n.chapa;t.fillStyle=a,t.fillRect(0,0,e,i);for(let u=0;u<16;u++){let d=u*r;u%8===2||u%8===3?(t.fillStyle=o,t.fillRect(d,0,r,i)):u%8===6&&(t.fillStyle=l,t.fillRect(d,0,r,i))}t.fillStyle="#fff";for(let u of[2,10])for(let d=0;d<4;d++){let h=u*r+26+d*r*.47;t.beginPath(),t.moveTo(h,i*.24),t.lineTo(h+22,i*.24),t.lineTo(h+44,i*.5),t.lineTo(h+22,i*.76),t.lineTo(h,i*.76),t.lineTo(h+22,i*.5),t.fill()}t.fillStyle=l,t.fillRect(0,i*.86,e,i*.14),t.fillStyle=o,t.fillRect(0,i*.8,e,i*.05);for(let u=0;u<16;u++){let d=u*r;t.fillStyle="rgba(0,0,0,.42)",t.fillRect(d,0,3,i),t.fillStyle="rgba(255,255,255,.4)",t.fillRect(d+3,0,2,i),t.fillStyle="rgba(0,0,0,.35)";for(let h of[12,i-30])for(let f of[10,r-10])t.fillRect(d+f,h,4,4)}let c=t.createLinearGradient(0,0,0,i);c.addColorStop(0,"rgba(255,255,255,.16)"),c.addColorStop(.5,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(20,14,10,.42)"),t.fillStyle=c,t.fillRect(0,0,e,i)},{aniso:16}),Hw=()=>_i(256,256,(n,t,e)=>{n.clearRect(0,0,t,e),n.lineJoin="miter";for(let i of[64,192])n.strokeStyle="rgba(255,255,255,.95)",n.lineWidth=26,n.beginPath(),n.moveTo(14,i+40),n.lineTo(128,i-34),n.lineTo(242,i+40),n.stroke()});var zw=()=>_i(256,256,(n,t,e)=>{n.fillStyle="#0d1016",n.fillRect(0,0,t,e),n.strokeStyle="#ffd21a",n.lineWidth=44,n.lineJoin="miter";for(let i of[66,152])n.beginPath(),n.moveTo(i-26,36),n.lineTo(i+50,128),n.lineTo(i-26,220),n.stroke();n.lineWidth=9,n.strokeRect(7,7,t-14,e-14)},{rep:!1});function Ef(n,t,e){return _i(1024,160,(i,s,r)=>{let a=i.createLinearGradient(0,0,s,0);if(a.addColorStop(0,t[0]),a.addColorStop(1,t[1]),i.fillStyle=a,i.fillRect(0,0,s,r),e)for(let o=0;o<8;o++)for(let l=0;l<4;l++)i.fillStyle=(o+l)%2?"#fff":"#101218",i.fillRect(o*20,l*40,20,40),i.fillRect(s-160+o*20,l*40,20,40);i.fillStyle="rgba(255,255,255,.18)";for(let o=0;o<5;o++)i.beginPath(),i.moveTo(170+o*24,0),i.lineTo(186+o*24,0),i.lineTo(106+o*24+40,r),i.lineTo(90+o*24+40,r),i.fill();i.fillStyle="#fff",i.font='italic 900 112px "Arial Black",Arial,sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(n,s/2,r/2+8,s-360)},{rep:!1})}var Gw={},Sf=(n,t)=>Gw[n]||=t();function Tg(n,t,e){let i=new nn,{pts:s,N:r}=n,a=[],o=!n.abierta,l=[Uw(t),Ow(t)],c=Sf("asf"+t.asfalto,()=>Pw(t.asfalto)),u=E=>s[o?E%r:Math.min(E,r-1)],d=E=>E>=r?n.length:s[E].s,h=Math.ceil((o?r:r-1)/ps),f=[];for(let E=0;E<h;E++){let D=u(Math.min(r-1,E*ps+ps/2));f.push([D.p[0],D.p[1],D.p[2],d(E*ps)])}let g=Array.from({length:h},(E,D)=>{for(let R=D*ps;R<=(D+1)*ps&&R<r;R++)if(s[R].cv>.001)return!0;return!1}),x=E=>f[Math.min(h-1,Math.floor(E/ps))],p=(E,D,R,{vl:U=12,color:P,si:k,tumbada:L,partes:K=1,v0:it=0,v1:dt=1}={})=>{let _t=R[0]-D[0],G=R[1]-D[1],V=Math.hypot(_t,G)||1,j=-G/V,ot=_t/V;for(let Z=0;Z<h;Z++){let rt=Z*ps,Mt=Math.min(rt+ps,o?r:r-1),at=E.cuenta,Ut=Math.abs(_t)>5&&g[Z]?12:K;for(let Wt=rt;Wt<=Mt;Wt++){let Pt=u(Wt),Ie=d(Wt),ce=null;P&&(ce=P(Ie,Nw));for(let gn=0;gn<=Ut;gn++){let Me=gn/Ut,on=D[0]+_t*Me,Qe=D[1]+G*Me+Pt.cv*on*on/2,An=it+(dt-it)*Me,hn=Pt.cv*on,En=1/Math.sqrt(1+hn*hn),Q=(j-ot*hn)*En,xn=(ot+j*hn)*En;E.vert(Pt.p[0]+Pt.r[0]*on+Pt.up[0]*Qe,Pt.p[1]+Pt.r[1]*on+Pt.up[1]*Qe,Pt.p[2]+Pt.r[2]*on+Pt.up[2]*Qe,Pt.r[0]*Q+Pt.up[0]*xn,Pt.r[1]*Q+Pt.up[1]*xn,Pt.r[2]*Q+Pt.up[2]*xn,L?Ie/U:An,L?An:Ie/U,ce?ce.r:1,ce?ce.g:1,ce?ce.b:1,f[Z])}}for(let Wt=rt;Wt<Mt;Wt++){let Pt=u(Wt);if(!(Pt.gap||k&&!k(Pt)))for(let Ie=0;Ie<Ut;Ie++){let ce=at+(Wt-rt)*(Ut+1)+Ie;E.i.push(ce,ce+1,ce+Ut+1,ce+1,ce+Ut+2,ce+Ut+1)}}}},m=(E,D,R={})=>{if(!E.i.length)return null;let U=new te(E.geo(),D);return U.frustumCulled=!1,U.castShadow=!!R.sombra,U.renderOrder=R.orden||0,i.add(U),U},v=10.5,_={doble:!0,obra:!0};{let E=new un;p(E,[-v,0],[v,0],{vl:24,partes:2}),m(E,pn({..._,map:c,coche:!0,brillo:[26,.16,.16]}))}{let E=new un;for(let D of[-1,1])p(E,D<0?[-v,.07]:[v-1,.035],D<0?[-v+1,.035]:[v,.07],{vl:6,tumbada:!0});m(E,pn({..._,map:l[0],coche:!0,brillo:[50,.5,.25],encima:1}))}{let E=new un,D=new Bt(t.chapa[2]),R=new Bt(t.chapa[1]),U=new Bt(10133676),P=k=>(L,K)=>K.copy(k);for(let k of[-1,1]){let L=(K,it,dt)=>k>0?p(E,K,it,{color:P(dt)}):p(E,[-it[0],it[1]],[-K[0],K[1]],{color:P(dt)});L([v,0],[v+.55,-.04],U),L([v+.55,-.04],[v+.95,-.35],D),L([v+.95,-.35],[v+1,-.62],R),L([v+1,-.62],[v+.7,-1.35],D)}p(E,[v+.7,-1.35],[-v-.7,-1.35],{color:P(new Bt(4869720))}),m(E,pn({..._,col:!0,brillo:[40,.5,.3]}),{sombra:!0})}{let E=new un,D=t.neon.map(R=>new Bt(R));for(let R of[-1,1]){let U=D[R<0?0:2],P=D[R<0?1:3],k=(L,K)=>K.copy(U).lerp(P,.5+.5*Math.sin(L/90));p(E,R<0?[-v-.42,.03]:[v+.08,.05],R<0?[-v-.08,.05]:[v+.42,.03],{color:k})}m(E,pn({..._,col:!0,solo:!0,emite:1.7,encima:2}))}let b={value:new qt(0,-2.4)};{let E=new un;p(E,[-5.4,.05],[5.4,.05],{si:U=>U.boost}),m(E,pn({..._,color:1840914,coche:!0,brillo:[30,.2,.1],encima:2}));let D=new un;p(D,[-4.7,.07],[4.7,.07],{vl:9,si:U=>U.boost}),m(D,pn({..._,map:Sf("turbo",Hw),color:16751112,solo:!0,emite:1.75,transparente:!0,encima:4,mueve:b}),{orden:2});let R=new un;for(let U of[-1,1])p(R,U<0?[-5.7,.07]:[5.35,.07],U<0?[-5.35,.07]:[5.7,.07],{si:P=>P.boost,color:(P,k)=>k.set(16765040)});m(R,pn({..._,col:!0,solo:!0,emite:1.7,encima:3}))}let S=pn({obra:!0,col:!0,brillo:[36,.5,.3]}),M=[],A=[],y=[];{let E=new un,D=5988460;E.mete(mn(22.6,.42,.6),Se(0,-1.62,0),D);for(let U of[-1,1])E.mete(mn(.34,1.5,.5),Se(U*11.45,-.95,0,0,0,U*.16),t.chapa[1]),E.mete(mn(4.2,.26,.4),Se(U*9.2,-2.05,0,0,0,U*.22),D);for(let U=5;U<r-1;U+=7){let P=s[U];if(P.gap||P.cv>.004)continue;let k=x(U);A.push({m:Qo(P),o:[k[0],k[1],k[2],k[3]+14]})}let R=Ys(E.geo(),S,A,!0);R.castShadow=!0,i.add(R)}{let E=new un;E.mete(new xi(.85,1.15,1,10,1,!0),Se(0,.5,0),11841963);let D=new un;D.mete(mn(13,.8,1.7),Se(0,-.4,0),11052447),D.mete(mn(9,.7,1.5),Se(0,-1.1,0),10065551);let R=[];for(let k=10;k<r-1;k+=20){let L=s[k];if(L.gap||L.loop||L.up[1]<.72)continue;let K=x(k),it=[K[0],K[1],K[2],K[3]+26],dt=0;for(let _t of[-4.6,4.6]){let G=L.p[0]+L.r[0]*_t,V=L.p[1]+L.r[1]*_t-L.up[1]*2.6,j=L.p[2]+L.r[2]*_t,ot=e(G,j);V-ot<1.2||s.some((Z,rt)=>rt%3===0&&Math.abs(rt-k)>24&&Z.p[1]<V&&Math.hypot(Z.p[0]-G,Z.p[2]-j)<13.5)||(dt=1,M.push({m:Se(G,ot-1.5,j,0,0,0,1,V-ot+1.5,1),o:it}))}dt&&R.push({m:Qo(L).multiply(Se(0,-1.9,0)),o:it})}let U=Ys(E.geo(),S,M,!0),P=Ys(D.geo(),S,R,!0);U.castShadow=P.castShadow=!0,i.add(U,P)}{let E=-99;for(let[U,P]of s.entries()){let k=Math.abs(P.kr);if(k<1/97||P.loop||P.s-E<(k>1/70?11:16))continue;E=P.s;let L=-Math.sign(P.kr);if(ef(n,P.p[0]+P.r[0]*L*(v+1.7),P.p[2]+P.r[2]*L*(v+1.7),P.p[1]-1,P.p[1]+5,P.s))continue;let K=js(P.up),it=js(P.r),dt=js(P.t).negate().addScaledVector(it,-L*.75).normalize(),_t=new z().crossVectors(K,dt).normalize(),G=Math.sign(_t.dot(it))*-L,V=js(P.p).addScaledVector(it,L*(v+1.7)).addScaledVector(K,2.95),j=x(U),ot=[j[0],j[1],j[2],j[3]+30];y.push({p:V,x:_t,up:K,z:dt,sg:G,w:ot})}let D=new Dn(3.1,3.1),R=new un;R.mete(mn(3.3,3.3,.16),Se(0,0,-.1),1711914);for(let U of[-1,1])R.mete(mn(.18,2.4,.18),Se(U*1.1,-2.6,-.1),3817807);i.add(Ys(D,pn({obra:!0,map:Sf("flecha",zw),emite:t.faros?.95:.35,doble:!0}),y.map(U=>({m:new $t().makeBasis(U.sg>0?U.x:U.x.clone().negate(),U.sg>0?U.up:U.up.clone().negate(),U.z).setPosition(U.p),o:U.w})),!0),Ys(R.geo(),S,y.map(U=>({m:new $t().makeBasis(U.x,U.up,U.z).setPosition(U.p),o:U.w})),!0))}let I=new un,B=new un,F=[],O=(E,D,R,U,P)=>{let k=yi(n,E),L=Qo(k),K=x(k.i),it=[K[0],K[1],K[2],K[3]+40];for(let V of[-1,1])B.mete(mn(1.5,12.4,1.5),L.clone().multiply(Se(V*(v+2),4.6,0)),2106927,it),B.mete(mn(2.2,.6,2.2),L.clone().multiply(Se(V*(v+2),10.6,0)),R[0],it),I.mete(mn(.3,8.6,.3),L.clone().multiply(Se(V*(v+1.1),5,.7)),U,it);B.mete(mn(v*2+5.6,3.1,1.5),L.clone().multiply(Se(0,11.9,0)),2106927,it),B.mete(mn(v*2+6.2,.35,1.9),L.clone().multiply(Se(0,13.6,0)),R[0],it),I.mete(mn(v*2+2.4,.26,.3),L.clone().multiply(Se(0,10.15,.7)),U,it);let dt=Ef(D,R,P);l.push(dt);let _t=new Dn(v*2+2,(v*2+2)*160/1024),G=new Float32Array(16);for(let V=0;V<4;V++)G.set(it,V*4);_t.applyMatrix4(L.clone().multiply(Se(0,11.9,.8))),_t.setAttribute("obra",new pe(G,4)),F.push(new te(_t,pn({obra:!0,map:dt,solo:!0,emite:t.faros?1.25:1.05})))};return O(n.s0+3,"SALIDA",["#c4162a","#ff6a1a"],16777215,!0),n.cps.forEach((E,D)=>O(E,"CONTROL "+(D+1),["#0b4f8a","#12a5d8"],3528447)),n.abierta&&O(n.meta,"META",["#141824","#3a4258"],16777215,!0),m(B,pn({obra:!0,col:!0,brillo:[36,.5,.3]}),{sombra:!0}),m(I,pn({obra:!0,col:!0,solo:!0,emite:2.2})),i.add(...F),F.forEach(E=>E.frustumCulled=!1),{grupo:i,suelta(){i.traverse(E=>{E.isMesh&&(E.geometry.dispose(),E.material.dispose(),E.dispose?.())}),l.forEach(E=>E.dispose())}}}var ku={e:2.7,p:"XxpYLFKyoBlILPmxixc9LJux9BpeLHiygByhK3WvbRF9KzGuRBUqLCSx7xEVLKSwhBEXLI+wGxEuLJ2woBBXLKmw7w+rLAqx3AzvLTOyugr4LSGy4Qv5LTeywQn4LROycQHpLbKxMwf3LfaxAADwLcSxbvfjLcixOvruLdOxQ/XwLQqyLfP3LUqym/P7LUayvOoqLCSxEe4VLKSwLe4WK2utNtOCLUu+MtxOLsy50N0sLke4QNtMLuS6M9lKLnm9ZNUoLgHHGdVDLqrJPdUiLqzJ8dQ5LnDM9tQdLpjJ1dQsLkXPidTiLXvbnNT5LUPYwNQdLinSYtSzLV/hydUqLojEZ9b/LVfCxtBYLcTFNtSFLe/lWtM0LdDlCdEILF7lTdLCLKTlTc3lKTXPYtCRKzLl3tIDLb3lKM36JybWU81cJ7DjVc2RJ8Djes0CKOPjLs98Ksvkws8LKwHlVc0WLBLFL89OLFO9PM4PLFzHAQ+3JqOn5xxvKFWq1hrkIzanlCWKJ/6rRSCYKwauXh6tK8ytRCC/LKqvUh9sLWOxECSvLL6x+iWQLfS1di3FKS2zGSE8Lmi3px8+LoG2yyNULu+5NyoqLojEeStsLci72SZFLl69xiVJLha8wCRMLuS60ycVLuK+MCr6LYnEnCooLgHHCisdLpjJ6Co+LqTJpTJZLMW+uiqHJ4Kuqi/QKru2Oi9YLcTFtzJXLOzB5CTHJKCpWzINJB6ueDISJs+vmTIwKeWzszLlKTXPHDJhKR/ZpywzLeblni+RKzLlPjALKwHloitlLaTlpythLe7l4Ct6LQLmuyuPLaTlnCtsLenkrCuhLYnjkit4LYjjniuzLV/huCuZLYjjiyvKLZvedyviLXvbRivSLUPYZCv5LUPYwyoiLqzJQCsdLinSKyssLkXPsy3CLLnlIy0DLdPl+C4ILHPlAACUKsSqAxE0KeupxA0MJZGmPPIMJZGm//C3JqOn6fDFK2+s2fH9LIOugQ1dLYuv3w5vLH+tFPCyLByxfu4bLJ+weuhBLKqxCOVbLGmybOZRLCKymORqLKOyB+TNKyuwKuSFLOay++IHLfazh+4HKcmppOLDKZarruBsLWOxYOAwLma2D+AvLte2g91yLXyyVtDQKru2odgRLCizvNC8Kf6zbNqKJ/6rdM3GJ7yxA9kdJZ+qZ95YJIqopc0NJB6u880mH3KrvN+/LKqvwxwjKjKsaBtqLKOy1huFLOayBR0HLfaz8R8vLte2nzJMK+y48uLbIc+mouGtK8yte811LMvBYc36K8O7Ys1bKkq2I8uHJkTEfszCJza1MMurJAK6Msu2JfG9QMuVHpqxZMvYHHWwOsvGJCnIEMugIXq0e8wMGeTfjcwsGe3fnMzsGR3elsxuGf3fQMzVGOHfVczmGOXfFMy0GNnf58uOGNHfhsu4GAzVkssnGKrfq8tSGLbfRcvSHyPQM808JL/iR839JPTizMypIMbhscxAH2fhGCsxLmzMMCTNMzLf9SP6Mynf7yMINFHhrCNDNEPjkiR4Mwfd4yQwM+HaaCb0MXDVvSpWLnnIsCfDLznD4yfOMC/ROiHGLzC55SAeMNW6YB+pMuHKzB7hM53TxR4zNEvWZR4aNeXgjh64NKTbZB60NJXbWR4/NTfjQB5bNTblQB5yNdrmQh6CNSToSx6ZNf7pRh6ONRPpSB6VNavpqh6gNRzqTh6bNSLqVx5rNS/qbh+1NRbqgSGyNdzp9x/CNQfqgyHiNcrpryHdNdHpFyKhNaXp9CLtNG7p1SLING/pISPGNFzpESPUNFXpJCPENE3pFiPONOXoDCOYNFTpTCOdNH/nfSNvNPXkASNgNE3akx5HNO3Y0NvNMzLfEdwINFHhVNxDNEPjp9wINCDYHdjOMC/RmNn0MXDVUNjDLznD1N7QLz25XdiILxjDwt6ZL1S5697aL1C5oOCpMuHKreFyNdnmm+EaNeXgcuG4NKTbm+G8NFXep+E/NTfjwOFbNTblh+GdNSDqvuGCNSToouGbNSLquOGVNavpCeDBNffpVuGgNRzqfd7iNcrptd7gNdLpUd7cNcHp6d2hNaXpz9y2NFfoNN0PNXzpqd1wNZHpC93sNF/p39zGNFzpldx9NPbkbtt4MwfdQ9VWLnnINOHhM53TO+EzNEvWM+F8NPvY6yUdMi7XoCpALuzI9yd7L6PDPiGZL1S5XB95MujKZR68NFXeFdodMi7X7dySNEfpidVLLgbIEN2wNGXpXd6uNdTpneFrNTLqeOAEMtzHbeFHNO3YqzHtGc2pfjMsEgutQzFlFTepwTMvFdWtEzOVEKiscDNPERmtrDCTEHyppCc2Eaan9jGAEAWrOjOVEOSsWzPREA6tkSVEHVenDTImH3KrnDTYHHWwzTTpJfe/3TSHJkTExjTGJCnIijTsGPvUzzRBGbzUrzTDGGjVgjMXGXvfVzRxGHLZNjR2GJjfYjRCGH7fcDQkGJbfZDQ8GLHfbjQnGKrfRDRkGMjfMDR5GMzfAzShGNXfxzPRGMXf1TPFGN3fkzP9GNPfmTP2GOrfdDMrGfnfcTMyGcLfajNtGQngZzNyGa7fajPXGSLgazN7GkrgbDNnG4LgaTONHMrgzTI+JNLiNDOqINfhRDMOISraUDNBH3fhuTL+JAjjrjKGJS/jhzIBKPPjrDKPJ8/jnzLIJ9DjrTJaJ7/j0jB7Kt7k0DTRIx249DSDIZi0uzTSHyPQYTPcHR3h1TPKGI7fKRbUIfulHA6FHZukXv65H62kXPQ4Im+lC/mcGRWk5PGFHZukZuJdG7Wlb9pEHVenVc7tGc2p7c6fEzWpH9l7GCKnddybE6Cmpt9xFf+lKdvOEu2mUNm0EWSnFNC9EEqpWthVEaGn19heEbmn4t7+FCSm9/cjFiSkPPVCFjOk9O48FnSkLew9Fp6klvNHFkCk3eT9FUKlqODPFdOlWumVGMmk6OYMFgulaOksFtKkXvgSFiOkAAABFEGknfwQFEKkWgMnFD+kVSU7IpOoxTSAHrqxeB1rHeylrBtTGEilIiESFSSmiyObE6Cm1yTOEu2mriaVEWinWiBxFf+lWB/PFdOlIxv9FUKlCQgjFiSkogcSFiOkagxHFkCk0xM9Fp6kDBE8FnSkmBYsFtKkGBkMFgulpjI7JmTjpzLWJpXjXzJTKADkI8+PEJepbcwrEjStCs6AEAWrxsyVEOSs4cyBEBqtl8zYGRbglcx8Gj3glcxnG3Xgl8yOHLvgn8zcHR3hWc3ZJofjsjQTIBazKjOLECqtwDRdIhzNUydOEcenyh+0FRemshzyFaOlwwpEFmOkTwf3FVSk/ADtE3SkBP/tE3SkKvuHFGmk+PcmFlWksODSFQOmrd90FS+mFdThEMyoo86OEHuq9cx9EPusPMuAIZy0NMvoJQfCQMtdIhzN0QzJLVqyAADDLdSxfBHtK6uwaxs7LK2yL/PJLVqyhO7tK6uwleQ7LK2yOtkaLn69cTK3J9/jnTI5JNLi9TGsKDnkRTMcGfrfgC9qK0Xl4zN8GNPfDjRWGMrf4MtDGMbfXtRlLaTlWdRhLe7lUc9aKt3khM2IJ8/jgs2CJS7joczuGPDftSvqKq4ltSv6KlQnfivrKisp4ilgKjgyoijTKzwtvSkzKlUyciZ7LsgjOyeBLVUngR+aNdr/NiLENQn+pSEnNoz3MCH3M1sMziJEMr8U4CVeMccVjiCtNAwIqSHuNdvreyEFNmntgyHhNS3qSiHgNTXq3CHFNQbqFiKfNfbpHiPDNKTpyiIMNb3p6CL6NBrvGSPJNHfqHiPHNHLr0yIONTb0tSIsNRn3MiOcNDn9IiOuNEX9fyNENLoAWiYKMTsQhyX5MTwMFigVL8cXBCgmL9oXhiVyL0MgsiNZMbsYINpeMccVttkaMUwQ6tcVL8cXVtQGKy0n693PNSH+iNoIMkwMwNyONC/9B93fNAf6Ht0ANTL0BN3mNAntCN3sNBbv4NzCNLXpfd7hNS3qhd4FNmnttt7gNTXqCd/YNT7qhuHZNU3yy+GZNY7qoeGZNYnqU+HkNTb1IuHkNXn46+DONRH8jtl7LsgjCNiZLI4qxdiBLVUnZ9fPK1gtWNZBKjEyHtZgKjgyUdTyKn8lbN06Nc7p692fNQnqJN7GNRnqjuCZNeT/BuGmNWPqb9p0LzIgQtxbMawYJt1GMq8Uwt74M0wMaTQBJlRCcTQ0JXc/LTRMJhJCVzQeJjxC4jOUJuFBdzP0JoJBejLMJ6VA+TJhJxRBlTCsKNw+ezF0KMg/ujFZKP8/kixnKZw6ZS1UKQs1KCqIKQg4vymTKZs3/yvnKiMmtSqRKpYu+zNGGKItgTQgHMg0dzRDGBozfjR5Hw43pjLDI6Y1fzQgIuc5cTFyJzQ6DDIjKEVAlS4jKbs8eTAqKIkxyDGuJjcxuzE4J4ArXDJVJXYshzCKKGAqRTPFIS0uljPZHmEvMS7eKTwolzPhHkIvnDOaHlsvnTOeHk8vpTMpHjovmjOPHoUvoTNZHlIvpDMjHlYvrDPRHSMv7DPqGQ4uBDRlFhYt2zNMG3MuJjM9Cmoq5zLTCE0q7jL0CDIqqDJ4Bw8qkTIABwMqljIaB/4pFjJdBTQrhTLJBiMqdDJ7BmEqSTKLBUswLjJHBUQwbzP5C54q+jMyEu4rBTRYFIEsyDNqHMMuqjPKHVYvtzNBHf0usTNKHZkvUDQPFOsxsTPnDf0q5DLUCHUw+zPaEX0xljEaJ2crbTBiKEUqCCylKism8zF2BZkrVjLUBiQqZzIkB/4pADJbBVUwf8zyDfMqO8yLDycxsMsRFMgxictDGBozN8xjFEoskcz5C54q9MynIakzf8sgHMg0gst5Hw03gcsgIuc5j8s0JXc/HsyUJuFBhs3MJ6VAJc6jJgE5l8sBJlRCxcv1JWVCYs4yKAVA9M0jKEVARs5ZKP8/wM6DKI8/a8+sKNw+OMxoHM8uY8yeHk8vW8wmHkYvvMzDITwuA82FI2gtaczeHk8vQ843J2krJM/NJ703m9JUKQs1a9EjKbs81NWJKe83atNnKYM6PNaVKYE3vNZ7Kf82S9WRKpYuzNHeKSEoAdTnKiMmd8+JKEcqFMzqGRsuJcxLG4AuScw+HQovVMzOHTAv2s13BT0r2808BVYw0s1HBUQwHM3UCHUwe83JBiMqt82LBUswmc0kB/4pEs30CDIqTDT6I+88TzTeIHM4UDQcHM40ODQ0FnYyCDQxJilCnjEyKAVAlC0dKbU7RCl7Kf82bzN5HkkvFTO9ISou0zNkFgst+DJQCl8qsssjI3E7sctyHxU3sMscHM404MsSFOwxbNIdKbU7D9S3Khgmkcx5HkkvNcxEGJUtMs16I2Utas4aJ2crk89iKEUqxx7lNTD1ix7aNUvyJB/PNQr8dh7KNcjvah65Nb3tZB6rNTnsbh+yNWnqXx6cNcDqYB6hNUTrXx6ZNYnq+h6mNWPq9yDXNSzqoSsCK0EleiMCNJ4AyCLSNAP32CLINBbvDiORNLLp7SKtNKjpoCGrNRTqWB5oNX/qWh6INcDtch9pNeD/fiB7NBMIrCMqMbEYXNuwMjsI4txsNC798tyRNLLpvdS6Khwq6uCeNQ/8ruFpNY7qgt97NBMIats5MIYcgN6wNR3qBSbrKKJC/RxGKIhI0jA8KfxGNimIKQI4XSfiKOs9ZRcbJ35NfRhsJwxLIBhVJ9hLmhhyJ/xKBRsQKMFJUhYNJslasi82KJdOsSb1JuZVVhyUIeplYyaWIt5hniQjJC1fWB2HH+RoPiSvIHZlVRmSHnBq6yJyIENmWR/PHxNoTB1eH/No5BSEHetrVxReHRhsnBRWHQVsZRWkHcJrJxR5HQtsSRbbHXhroRctHgZr9BJyI+5iLw/qHxppdg27Gl9uNxQvHSNsaBQ5HRNsuBQ2He5rCfPQGmNuAAAvFZByAADmF+5w/+7HFa9xrPRZFEhy+fzgD5ZxkvTnHEpsMg08H1tpARZlFSZxRRF3FNNxbQ8rG5JtCRb8GXJtYfTpCvpv6RjrDkhv5A15Ctxv0xOVCUBvDQ/RCElwLhCaCEhwdRHOCA9wyxLOCOZviBYCDPFuwRimDKZuexebDO9uRRdoDOpuqhmfCxpuWBkLDExupCDeBiZtUhpgCq5tHB3nBoFudR2oBlJuvh2yBkNu/h2yBi1uWR6yBg5u3x6yBt1tViCKCrhrniFFEwptrh6rFZtu0RuIFiVv3iGPFzxsswCRH09o8Pv6IIllYfF7IQtlO/CzIP1nLew4HUFsWut0Hf9rqOKHH+RoUOtLHftrIOs9Hd1rM+tSHbZr0uovHalrN+kXHY5q9eYNHQZp8ecNHcNpZucMHXVpS+YZHepoVOotHOpqgOoKHVtrguUWHZZoG+nCGnVsQeSQFaxv0enzE/1wS+xcDitwXetXCu9u8/DRCElwcu3MCPBv0u+aCEhwNe3OCOZv2ug+DORuKekUDOdueOkCDPFuKuWZCbltHOYRC8RtaOTkCP1t4eMvCCxuQuKyBkNuruKpBl5uAuKyBi1up+GyBg5uIeGyBt1t1NyqBvNr5NxAC3BqotdmCvdmHtr6FOVqQNaYFUpnsNheFrtpFtcuGlhmkNHyGrdeidQFITtewtZNIIRgvdnKGDxpQdy8GglpwtvrHiZkRN1OHgdlc9yqHn1kVdsjH/djd9zZHpNkY92KHvtkft5BHoBlieNeHblnluQuHTNopOQ9HS9o79zHFZtsqQ7PI6BdOQqCIR5kpANIIABnXwxjI9peWgbRIp9giQo0I19fiAtOIxRfegkhI5dfEQ16I5xeqA2TI1ReKw6wI/5dpA7RI5RdFQ/4IxddjQ8fJJNcaRB9JDpb9A9NJOpb7xKDJcNWfRHtJHNZ2xSiJclY6xCxJG1aoBQqJltTxRPXJRlVLBa2JhNQcBV0JqZRewgRI8lfpwcFI/BfFAf9Igpgvgb/IgpgNgYBIy1ghgYAIxJg4AUNIztgDQYGIzNgqwUWI0Rg/gM2I5xgbAUgI09gpgQ4I2lgNQNMI4NgOgJRI41gJAFTI5NgAABTI5Zg2/5YI4VgxP1WI35gyPxSI3RghvttIYBkVvs9I1pgkPolI0BgUPobIzVgVfoWI0RgHPoTIytg7vkLIyNgQvn/IgpgoPkCIxhg5/gCI/pfVfgKI+BfgvcWI7hfg/YmI4dfdvU5I09fePROIxRfofNjI9peWPKTI1Re7/J6I5xe1fGwI/5dXPHRI5RdV/HPI6Bd6/D4Ixddc/AfJJNcDPBNJOpbl+99JDpb8e6XJAFbFe+xJG1aEe2DJcNWg+7tJHNZO+zXJRlVYOsqJltTZOpzJgZSkOp0JqZR1Om2JhNQqegYJ35N8edSJ95LludoJxxL8ucDJ2VVxfkGIx1gqwOdIFdmrukNJsla1O1xIjNllOt2JGtggALpH7dnWv+rHyVoiydoIeFiICXQIN1kwyXoIGVkyiYeIZRjwCYRIZpjDic2IVljJCraIS9gtRb3HIdqLBn8HC1pmhgMHXVpDxj6HL1ptRkZHepogBw6HdhnXBs9HS9ogxxQHcBngyFcHoZl6x6vHXtmjSEgHo1lnSKKHvtkViDUHTJmqCJfHv1khyPIHopkMyT7HjVk5CfJH7BhqyQjH/djDCaWHrRj+yz1IStczidCG3Vm0yOqGxholSfjGENogCTTFc9rjSiQFbJoLydwCvdnbOedDHpuvOVHED1vauaOCxxu4d8tEBdtcSPuHm5kcSW3H4JjRSV2H7xjjCWeH6FjGCb9H3JjsSafIGdjtiYDIVpjyibPIG9j1ibzIHtjftEhKfI8zM4YKRpFp9NkKa06otD3KN09ytaIKQI4qNaUKXU3+9nrKKJCodm2KIs/a88jKUJJA+NGKIhInN1HKEpEZOdwJ89K8uTgJ8FJA9AlKINOkdsWJcNc3dkEIgJj69X4ISFg1N40Iihkp+DPHxNoHtOHIiNcm9dSIRZiINnTIF1j4tgkIUljzthgISljKtnzIHtjFdkcIXZjQNkRIZpjPtroIGVkwtuvIHZltOJeH/Noq+aSHnBqFd1yIENm4NrQIN1kcc+wKCk/js6BKBhADM+YKIE/VegjHgNrq+nPHXVrk+qXHcJrgjDgJqtQ3S7qI0RXXCxjKZo6Xi/3KN09hS4gKd88ZCJHKEpEeCmJKdg3WCmUKXU3kTCtKBY/DjDNKIU+aTLgJ99AKjRbJmtCbTMBJ7pBbDQEJrFCVTQqJoVCaDQQJq9CbjQaJnRDbDRFJs1EZDRnJs9FbTRLJtVFaTRVJiJHHjRMJrNKbjT+JbVINDQQJVNMSjSyIzZQ1TMgHXtX8DP7HOdWJjRzIYRTNzMPFmZaMTPtFcRZuTLLD6taiDJIDsZaUTJcDtVaayuZBkZjkisJBwpjHStaBsJjOCskBnhjTytWBmljOysxBnxj6ic9Bk9ooB+xBpNtLCOqBvNrwCVrBkhqqSqfCHJkpC1gC5tgKi7fC/1fFyx0CEtiVicTIQ9jAyoIGc5lWy+rGrVd3S2tFdJgSi68H+NbkzEEDv9b6TC4DbpcbzF/KAVAqTFpKDxAtwjQCKZw9wXOCLxwBwOmCNlwCfrOCLxw+fzLCMlwAACRCLFwSffQCKZwAADKCM1wMylpKWU3DhvgJ8FJpxhBJ9FKGA/JIwtdDg1PI4FefgjoIqpfMwbZIgxgFQUEIzpgBgQcI1dg+vscI1dg6/oEIzpgRPnRIvpfdvULI0Bf6PDJIwtd5RQuHdFrKhUjHaJrzRRSHbZrhBgRHUtpxiG1Bmxs6RzcBmButxiTDG5u9hY7DLluahKbCNRvVhCbCA5wlu2bCNRv5OhMDLdu9uK9BlFu7NyoBsNrW9p6BiNqFtg9Bk9oONhLBi9o/dQvBnFj19QvBpxjutQ0Bmpjl9NzCZVhYtQJB/Vi2tNyCDRiTNJXC4Ng/dHjC+FfFc+cDbVcr81cDtVabc4EDv9bbs2IDr1aAysvBnFj/St1CBli3dEtFzpgCNmDBldpJ83MEvFao8y/F0dZQMz7HORWSsx0G3ZYO8zDIfxTA8xHISBTyMuoIu5R4stMJrNK1stbJC5Oksv+JbVInMtnJs9Fkss3JiJHk8tLJtVFlMtFJs1EqsssJpVCk8swJgRElMsEJrFC1stbJmtCk8wFJ8tBmM3kJ/BAV85sKE5AO9GJItZYDswcJJFQetchKdE6zdZpKWU3O+dGJ7tKk+9OJDBbrtpvH6xjZdqYH5Bj1tn8H2FjqtkyIGZj1zOIHshVDjR0IplRPjQ1Js5EkDFAKENAGSSqIFRlwcsvJiJHwss1Js5E0ssOJopCcM5AKENAT9kSIWVjleNDHZNnHttrH7ljks1uB8kpjc2FB9ApYs1kB8kpX814B58pYMx4DDYkjs2CB58plsxeDB0kyMu8EVkZussKGAvgucsGGCXgjcsbGBfgRc40Jygre8x6H9cu68tAItEfQMxJJScHZsyPHgsvbsz0HgEveM+HKB0qcM4bJz0rqs1YJUssVc2qB8wpTM3aB9MpsMvGFWAGf8uqFrYBsMubF7D2lcsuGA3gHNRzLUjmVNMsLUbmHNRyLWPm0dPoLHH3OtSALd7mstOyLAH9SdK7LP3liNP0K4QNmdN2LJoCttBUKf0oKs90KiLli82wJyPkT82EJzPkV815JtXjEs1AI97iMc1CJCbjVM3cJZzjkMyHHB3hlMs6F1386swGChoqucwvC0EqgcymDHgqTcxdDsUqKMxFECsrDcxNGFUtGszzGc0tYMw6HvkuK8xYGzEuqtJEKgInRNOBKmwmrNOtKg0m/tPrKrEl4dPTKtUljsx0Gp3gOMzKGDLgj8xlGVzgG8y0GCzg18t8GBzgHNTNKkYl+NOmKvMlmM9jKBsqU9RYLWvmRdRRLU3mfcxdDtMqf818JXHjfNBkK4nls8wRGTvgyMjKLT4O98jGLdYOQMnDLYwPNc67LQAXdtKqLfIb1dLBLRMcT9CyL4AWitNIL9EYbNALMPITcNEDMPwUFM/8L48Sjc3WL/0Q+stYL6YRC8yeL3EPt8pcL04O4cn2LjoNQsmvLq8Mq8gNLmEMychALmwMxcgiLk4MnMj7LYAMl8jyLbgMoMjkLWMNodMNL40ZJ9LqL7YVF9O9LSocrdMdLn8bStO7LTYco9PhLewbddOpLUocstNnLu8asdOxLkQawNMzL2oYmdNmL9EXwNNLL/cXuNNHL5gXudNSL50Xo9NdL1cXftNvLxcXptLALyIWR9N+L8UWANOcL3wWu9NKL5UXWyxHLJkC5CvNKkYlAizrKrEleCz0K4QNIizPKvclTiyyLAH9titTLVDmty27LP3lPSzjLHb30it5LdvmxSuCLWvmqywtLSrmLDL8J8gMszBTKiLlijCHKAQquzE0JykrTS9UKeIouSyAKoomUy1DKiAnaDBjKBsq8Cu5KtMlhDN2H+ouaTOHHhwvkjPvHhQvUiysKiwmEzQNI3Uc4zPkJCkMwjOLH0kr8zNNGFUtnDNuHgUv1TNYGzEu5jPzGc0t2DNFECsrRzMvC0EqFjMGChoqHTMrCvYp8jIzCf8puzIACOUpwTIiCMwp2TKoCO0ptDLaB9MpnTJgB8QpqzKqB80poTJ4B58pqTKdB4EpkjR2Fl4GUDTGFWAGbTQMF178dTT6F53hUDSbF7D2czQZGDrgazQqGFDgbDQpGDjgZDQ3GDXgaTQyGATgOjRsGBjgKTR6GEngADSgGCXgyDPKGDPg0DPCGF3gljPzGHTgqTPkGCngcTNlGVzgVTM9H/DhcjN0Gp3gcDOHHB3h7jJAI97izzJCJCbjvDL8JFrjrDLcJZzjsTJ+JZbjqTJ8Jr7jtjPJITEQsDKGJxPkfzToGuwKajNeDB0ksjNkDpwqSzSWEusWfzOmDHgqszNdDsUqmTOKHh8vpjKMCLwowDIRCTwocjKCB58pbjJsB7MpODS8EVkZYzRCFB4RRjQCGK7gSTTmFw3gczKFB9ApyjNrFt0sgzNdDtMqdTKwJyPkjDL3JEzjTTMRGTvg7zNvGBLgEjRPGAvg5zb3LQQPzTaNLiEOyzG7LQAXBjRYL6YRvjavLq8MVTcNLmEMOzciLk8MHzb2LjoNSTVcL04O8DOXL2EPlC8LMPITnC5OL3EYwDbDLYwPkC4DMPwUdixIL9EYmiw5LmwbsyykLU4ckC3FLdQbVzDCLboYCTfGLdYOODfKLT4OaTfyLbgMZDf7LYEMiyypLUocXSzhLewbUywdLn8bUSxkLusaTyyxLkQaTSzyLpcZPCxBL/YXQCwzL2oYZyxmL9EXRyxSL50XYSxPL1UXXCxVL0gXgixvLxcXAC2cL3wWuSx+L8UWWi3ALyIW2C3iL6IVVB7INaXvmx7lNZ/26R7WNRn7ix8iNQoDPR6gNUXrOR6bNcPqNh5oNZDqKh6YNX/qjB9tNQUCjh9TNQ8DFx06Ne4DvB1kNbEDXR1oNdQDGx1qNfMDzxxfNZ8EohwrNawGWhzrNFgHlhwiNf8GgRwdNTUH6BsWNeMHUBnuNO4I0xcfNYwJ/xMeNd0KqQ8cNQcMNgvsNNcMcg0cNXwMNwscNd4MvAYeNW4Nwf3wNLQNPwIgNbsNwf0gNbsNRPkeNW4Nj/LsNHYMyfQcNd4MjvIcNXwMV/AcNQcMAeweNd0KpuPrNFgHLegfNYwJ3OMbNYgHoxm/NeTqyRf2NeT/CR6ZNZDqTA1TNmbzi+BTNRsDF+HWNRn7deAiNQoDZeG1NZ/2P+HiNe74ZeHlNZ/2yuFoNZDq+OGYNX7qL+KZNYTq8uOoNbHqXubANffq5eneNSHrGu7NNV/r8+vwNVPrSvAKNnbrvPQdNp7rOvkpNszrhQT7NcPrxgYoNrnrRAsdNp7rtg8KNnbrGxbeNSHr5eJqNfMDL+z2NRICcwQfNjYDf+MdNTUHXuMrNawGauMiNf8G6eI6Ne4DQNQPBkFi39MNBolhUtIuBp5ex9QZBktjozBPDn/XlDI/Em7kKzIZEWTl8zCYDWLo2DALDhXoBDHeDPnoUTHUC9XppDFMCg3r1jFPChTrXjK2CNTpsTEkChnr7TEJCvzq+jHhCc7qETKcCZfqLzJDCV7qTjJOCHnpcjJ7CKnpfDJeCHjpgDJPCDjpgTJJCNrodzJhCGHoeTJRCJ/nbzJVCIPlYDJbCGjiUjJfCIXegTFCC3rVVDJbCADXSDFLDKHVbjEBEOLVGDLkEfzVOTFJD/vVtzHlEOjVbDOvFGXizTPKFYzhHDSxFszgbjS1F/LfdjTwF6vfCDR0FynVqDSpGAzVUzJTCGXcUjJWCFPaUDJrCArWVjJiCDvVUTJtCH3VUzJyCBrVYcuNGDjV6M3kEfzVXc9PDn/Xksu4F97fWMupGAzVv84PENfVTM7kEPnVmM7+D/LVv85JD+DV3s7DDgHW7c7WDffVCM8uDbfVuM5LDKHVhM4/C5vV3M1jCBnVuM2TCBrVrs1wCDnVqs1fCHzVrs1fCIXe/M7eDPnohM1bCDXpiM1qCHPpks2HCKPpI848Chrr5MuxFrng1c0ZEWTlDs+ZDUvoejS4GAzVQTEPENfV+DAuDbfVJDJjCBnVJjJCCGXcJzJNCAjWPM88DaroWM5AChXru81rCKrphzJDCMvpQzIOCaPqFTLZCUzx8TEECnzrBDL1Cdbu7jELCknrVjJBCTv+JzK+Cdf0WTOTBRX2cDOeBS3pdjJ2CP/pITJxCdHqcjNmBQPnajNlBZnkcTNRBUHpcjNnBa7vdDNWBUjrajN4BXryvTIrBn8I5TIDBrUDPDO4BU36kTI7BjwNhzIuBjkNaDI3BuIRUTI1BmgWSDIhBmoWPjILBroaNDL4BcQaKjLDBcEeIjI+BaUmPDJmBVwodjIcCF0NZDIECWgDazLGCIIIazKLCGUNYzIhCBMWWDKPBzUibDJkB3EkdDJHB0kldzJaBzAlgjJPBwImmTIyBzwojDJEB80mmjIrB8comjIvB28olzIhB4IpmTImByspTjLhBZMqODKgBcYqJTJLBZApITIwBTcoCDJBBdwqEzI6BRgqazIjCHPVaTIgCPrWbjIiCA7VZzIeCHXYgDIRCKjjZzIbCFHaaDIZCF3cbDIXCGzekTIkCJTpljIUCEvpUjNGBVTYUzNGBbTWSzNRBQnVSTNSBb/USDNTBZ7UYTNnBQ3iTzMuBUrpRzNABdfcTjNDBW3fRzM+BWzakDN9BVLrLDOnBSD2SzNTBYry4zFqBV8rCTJMBV8rCDKyBUQiIjJABmsWysxXBhHpjsxmBQPnlsx4BXryq8xLBWrfj8xRBUHpjMxWBUjrjsxnBZ7vxMy4BU366szkBen+Ps08BoEIp8yTBRX2G80DBrUDec0uBjkNb807BjwNmM03BuIRqM1SBmQWuM0hBmoWws0LBroazM34BcQa1s3DBcEe3s0+BaUmnc0hCBMWqM2PBzUils2YCGYNGM4cClXrqM3LCDfq783mCUnxn80RCWgDrs1PCTn+rcxGBbTWrsxGBVTYlM0jCC3Vec1DCMvpb80kCJTpas0UCEvpns0oCFHat8xSBb/UuMxTBZ7UusxDBaDVAc4+BSQr981MBV8r7c06BRgq480vBZ8oqMxHBQriucxABdfctcxTBYryw81QBt8R+M3lBdEeHc5qBV8rccx+BVLrrMwqBUnpQDNsBZvkJjN2BanUQDISCA3VVTI/CMLpujELCk3rLTKKBxQjwMxsBZvk2sx2BanUwM0SCA3Voc0gCI7pR84RClXr3c1DCTr+fxwbEfilcwvkEOekUQmxC2mmnx+RFeClPeCxFeOlzMycDx2ttcxjEBKt+M3jB2Kuc87cB9Sty9gFCBOqatDfByisvc/IB7usY9pkDG2oQ+YLDyimNDOcDx2tKDNQEN6sIzMREEKteDI1CuWtCTIgCCuuPi/5BzSsDydECOyp4ibmCLepqyaBCX+pnSVkDG2o2CTjDeOnjiQQDsynoCM0Dp+nBCM4DoenaCI1DnGnXhkPCq6npAsnCu+mTQnuDLWmJQkTEZSlgSETDlqnbiD2C9entR0tCCaoYx+VCGSoPx80CGao3xZDCFSnEBRFCCGnHxFGCPimQw5ICNmmrAtKCMSmVPRKCMSmIOlXCFGnweA0CGaojuCUCGeoxvEmCgSn8OtdCB6n4e5iCPSmvfFnCNWmOODfCXCorB9pCa+or/axC2mms/buDLWmjfTkEOek2/YTEZSlyt9FCwuoNScFCBOqxzHNBxuu9THjBz2uCDLpB1Wud94HDl6nlt0oDnWnYNw0Dp+netsEDs6nMdvZDeSnrdoXDS6oCzJ+CFyuKScXCECqhAVSCNmmDRRMCFGnDx8uCJKoVvRRCPSmJelKCISnw+AzCJeogiEUDoynXB9uCJWofyQQDvynrdhOEcenH878B3Cu3CbHCPGpwtD5BzSs19gXCECqft4UDoynONvlDROoVOBpCa+o6jApBjZbRy8jBvFchjAjBqBbYzFHBp9aTDE7Br5a2ysgBjZiISwNBolhOSsZBktjudAjBvFces8jBqBbDNAjBjRcnc5HBp9aFs8pBjZbtM47Br5aUDF6BotaYi4vBqldsM56BotaiQ9uCG1wwQ9uCGhw+Q2zBj9xxRJ7CNhvWg9hCHdwGA9WCIJwww45CJZw5gU0CARx+vwzCBBxE/rnBqZxGvo0CARx2/BCCIpwtvMbCNFw2OzeBsZwlvBPCH9wP/BuCGhwkurfBm5wzwqxBm5x/vGpBi9xy+reBndwNRXeBndwbhXfBm5wZxXgBj5wChW4BnZwqBS4BoVw7QWrBpBxcRKoBr1waROqBqFwBwOqBplxAACpBpxx+fykBoxxE/qlBoNxLvWoBmBxj+2oBr1wl+yqBqFwm+zSBoZw0evSBmpwWOu4BoVw5erTBkZw4OquBmVwsOrSBj5wquqzBmNwlerVBj5wcBW4BmZwUBXSBj5wGxXTBkZwLxTSBmpwZRPSBoZwbRLSBqRwAA7RBhRxLQ/SBv5wmAzRBi1x0ArRBkZxkAjRBl5x7AXMBm1xBwPMBndx+fzSBnpxFPrMBm1xcffMBlxxMPXRBkZxaPPRBi1xAPLRBhRx0/DSBv5wr+3OBqhwZA0xCH5whfc0CLxw+O+JCB9wIRhRJ1lLMBhTJy5LJBhPJxNLDhIwJSlY1BKAJapWghQiJkZTSBB3JEBbZg8bJJNc0w9HJPVb/Q70Ixxdjwo+Iz5fuAcQI85fiQgcI6ZfbwYHIwhgGARWI0pgRAJkI2FgQQNaI2RgKQFlI2hgv/xaI2RgvfxfI1dg6PtWI0pggvorIzBgjfkMI/tfCPvxJMVaZvkKI/RfRfH0Iw5dRPgUI8BfcPVDIzBfdPcgI5hfDPH2IxVdpfAcJItcOPBIJO1b++0yJRtYieshJj1TNe2AJZ5WlvzSJuJQ3fnCJrFQn/zMJmhRQP7TJvNQvwHWJgxRIAbEJs9QPAlMJkxQsAemJqhQBAl9Jn5QOwl2JnVQlgluJmdQQApxJiNQIhcHJ55NoRbdJr5OjQccJDdcBRapJhRQIgRkJQVZTPinJpBQvvZ7JlVQ9vaBJl1QwPVxJiNQvOpqJpJRh+glJ7xMa+nbJrtO0OdTJy5L3OdPJxNLwAGjJvlQAvZAJilQLhggJxVL0ucgJxVLm+66JF5Zkc1yB54p+cx1E8HjLszHFebhOM+eDajo0M0WEb3lMM4PEJrmCM+WDaboHc5uDbf9Q86iCirrWs5UCpvrNM54CmHrJ85YCubrG85DCjvt6c1yCTj+us1+CTj+qs1ACWsDoc0CCYsIpM24B7Ui1M3CB7gip8twEz0Uh8vlFw/g28uVDwYebc2QB6smucyzCkMmC8yeDwce6My+CkQm2dSYLQjn1ddqMKXo1NdpMPro2dSXLYznq9eGMHLoltTeLQHn2dPELMkX3NPnLMwX4NOhLJ8X3dNFLc4X/dNFLbwXy9PzLa0Xs9IpLH0WatHQK20VFdIELBMW1NGvK7kVetC4K4QUsc6WK7cSBdQKLsQXktP7LjsZCdSiLNsXbNPALIsbC9M9K84YW9NwK6IZ4tKmK4sabtO1LgwXFNLLL24VxdJDL/kVd9GhL/kWJs+IL18SF87DL/ERWctBL68OJc5vL1sR3cxBLw8QPtMLK/4a7s2ULxgTAsmxLXEMU8kQLdYMXMrwKwAOJ8rAK9kPXNCXKzIZws2hLWcWIM9TK2oW+c/LKs8XudKdLQockdC9KkwZyM+GKaAZedDBKT0bHdBeKkAW7s+TKRAW6NAcK0EWaNDmKcsVDtGBK3QZRMxWKxcQq81WK4cRG9P1K3sXoNIPKy0Zn9LxKi0b9dAwKm0aC9FcKogXacllLuUMUNNAK5gZbzJyB54pHzR4D+8dVzQrF6TjfDEuD1fnnjJmB+oovzIZCNIoQDOZCjYmazNxCxElXDIyCJQZszLYB9QonjJoB8IoJjLLB9wheTTqFx3gIDStFibh0jPHFebhcTOrFNLiBzN0E9XjMTIVEdDlyDCeDajo0DEPEJrmOTF8Duzn+DCWDaboDDH6DWnoCDHgDDvppjFUCpvrKDFnDKDpfjFaC4TqozHsCuTqvTGiCirrzDF4CmHr2TFYCubr0DFvCqDr5TFDCjvt8TExCsTuAjIVCjzxLzL7CIsIFTL6Ccn0VjJACWsDXzICCYsIYjKQCP0RYjLVCHINuDG1CnrrQjOVCyIlJyuYLQjnJyuXLYznOiheMAbpTSgrMFroMChDMK7oaiveLQHnbSvbLZLnIyxFLc4XJyzELMkXICyhLKAXKCyiLbYXeCyLLHwXTS0pLH0WUDJ/K3wRSS+9K78Uhi+4K4QU8CscLi8Y4Sy0LLob9yuiLNsXpSxwK6IZ6StALeoXkiy1LgwXciwdL0IXbiz7LjsZ7C3LL24ViS6hL/kWYS3xKi0bby3ZK2wawiwLK/4azzQ5L/sP3DG4L4cRxy6cLbQauS8DKxQZBzDLKs8X+zCBKwEX2TXAK9kPrTYQLdYM/jaxLXEM4y9eKkAWODCGKaAZEjCTKRAWmC/mKcsVby+9KkwZhy/BKT0bvDNWKxcQvy8tK8sULC6vK7kVTC+kKmYWDy9CKogX0S35K/0V9Sw9K84YpDXwKwEOKDcBLnIMIzNBLw8Q2zFvL1sR2jCIL18Sgi+VL6oTYC0PKy0ZCy8wKm0aaTKJK5URZdnMLUEmKNwTMUQaLdzkMDoalt6XM5oOWN8wNBkKFOAcNekEVeAZNU4DYOBGNXgDXOBKNUoDrOBLNW8DSuFRNZ8DNOMmNccG/eJXNcUE8OJeNXIEgeJhNfYD6eIzNTAEVuMZNU8HGOQWNeMHrOTnNDAIduUXNawIouYbNSAJ9ukdNWMKI+4bNa0LVfDrNDEMi/IbNa0MmwRBNKUTxvQcNQ8Nwf3xNOUNBPcdNV8NQvkfNZ8NgfsgNc4NAAAhNfYN+wjtNFkNfwQgNc4NvgYfNZ8N/AgdNV8NOgscNQ8NdQ0bNa0M3REbNa0LCBbtNF0KChYdNWMKXhkbNSAJihoXNawIqhwZNU8HzBwmNccGFx0zNTAE1xwyNVAG+BxZNbwEgSCMNAQJBR1gNWkEfx1hNfYDRR5YNbMDkx8bNUYDsR5TNZEDUR9NNV8DlR9LNUsDmh9KNVgDwB9ANbQDDSD/NNcF2SD7M1YLaiGXM5oOvSToLz4ekiYNLggmKSnMKhMxVCjNKkkzoSeoKuk0VCTOKQc7yx28KIJCbR9IKXFArB4oKTtBzR3sKIxCWR2gKAhELB11KN5EuBzZJ4RH2hwSKNdGvhwIKF9HsRwJKH9Hzxv2JyNI5xZHJ7FKeOdvJ6ZJCfHXJmdNDP2hJoVPvOY1M88Ul/EjMkIdPQcGMg8fABmwM1wS9AKiJoVPZtZOKs8yp9k+KbY9891nKGJDkCtwLf3llyuoLQ7m4yoTLlXmRiv0LTfmryqKLnzmQirxLq3mPCNxNG/pdCiDMGrnfSvdLZPb9Sa7MQDoOSZSMkvoviouLsjJiiXdMpLoaCTBMwzpBStELojMhiNzNGfptyozLqPJaiOJNCTpNCN3NCvpGSkMMDrg/CP+M3rhtyM9NObjPCNvNJ/obCOENJjniSNoNP3lQtUuLsjJSdUzLqPJBNz+M3rhZ9wWNOfjldxCNP7lzNx3NCvpmNyLNF7pzNx3NGPptNxkNG/pC9m7MQDocNRwLf3ljNeDMFXnu9T1LSHmadSoLQ7mg9TdLZPbLh6bNTHq0B2cNUTqIx5qNTnq3RykNV3qDxyrNXHqMx6NNRPppRnCNaTqMB6CNSHoLB5xNdXmABjRNcLq6BHRNR/rLB5aNS7lMR49NS7jEBTyNQDrPB4YNdng6REBNhzruA8ONjbrRgsgNl7rhQQvNoHrmR4vNDrWGO7RNR/rQwIxNoXrAAAyNofrjR80MtXHvf0xNoXr0h+6McnEe/svNoHrFiBIMf3B+fYnNm3rDCGsL1m5uvQgNl7rSPAONjbr/iD8Lwy6F+4BNhzr8OvyNQDrGSHRLyy5AOjRNcLq3eFqNTnq8eOrNXHqFSGnL+G4I+OkNV3q3eGbNTfq0OGCNSHo1OFaNS7lz+E9NS7jxOEYNdngnOG0NJXbZ+EvNDrWFfSaNIjWc+A0MtXHLuC6McnE6t9IMf3B9N6sL1m5uOGUL3u3597RLyy5A9+HL/y4+N7TLyW5KArXMoXIYSDdL/O4CCHTLyW5DSG9L/W4byC1L4W4YSCCL5C4qBteL3K2SB6UL3u37RklLwq21hUdL960ARhfL5e1wgXZLviyMw4EL7qz5BD2LvizmgiuLiyz4gLVLuGyAADELsqyHv2iLvKyHv3FLtGyPvrZLviy0PHDLryzHO/2LvizzfEEL7qzKuodL960WOReL3K2n9+CL5C4Pd+1L7W4/+dfL5e1lPQGL4KzAAD+Lh2zbAsGL4KzDvitMevA4BAxL0e0ywvpNKXZLNJZL8AVe9FoLwoVR8ytK0QQY8oILEcOF8nsLa4MrtH4K74VjdJpLJEWCdIoLBQW09NJLb4XntBpLygUUdBoL9kTCM9wL4cSwdyONOPr2dyiNPjr8NyGNPjrwNvAM3zrJ92xNH/3ONtUM0Xr5NlEMrvqZdX5K9QhLdyLMzUDy9xCNOH9sdm7MJYQ+dx4NIj72NNdK9wXxNOWLOr9wtM8LEoDBdT7LEX0M9RXLYroOtRcLVToTtQ9LVPoUtRsLVDomtSpLXzoy9SkLXnoW9VkLtroxdXKLv7oStZDL0npnNdlMMzpKyxhLb0XUiy5LK0Xci1JLJcWSTG5K78S4TTJKxEPhzC4K4UT6TbsLa4M+DBYL4sSgDTMLgQPVzBkLy4T9C9nL5ITLS5zL2IVKSx3LbsXfCyXLWIX5SzTLBMXwC/IK08UIiOmNArsMCObNO3rKCNyNOPrCyOKNArs1iMVNKfrOSOTNALsQCTAM33ryCRUM0XrTShKMMzpHCZEMrvqFCO0NHTtoycGMRzqDyO5NCfuByPANBDvGCnNL47p3Cr8LaXotilELzvp9iLPNGbxOyrKLv/opSplLszoTyu/LXnoZSupLW7oXit+LWXoiCuJLV3omStOLVDovCtiLU7otys6LWXotCtnLW/onSt3LXjoLSvfLa7o3CaoMY/qaCXVMhLrNiOWNEvs7COlMzYDICOTNIn7TiNcNOL9iiuGLafojiuALUvptytjLdLouis4LYro0itRLTDp1ytLLfDp3ys/LUHrzyssLWXwEizwLEz0KCxdK9wXPCyWLOr9FixfK74bNixmLD4DFiwsKycfsSviKksljysCK/QkZyspK3ckmyr5K9QhDifiL/IT3iU7MXwO/yviKxsTDSytLM79iit8LVnrpytLLWLw0SsWLTf0TtGRP5efTtHmPvGkrN8sPhmjTtH3PgOpTtGUP8msROOMPsmsTtGGQGqvrN8bQBqwTtGQQU+vovEHQAywTtFTQVGwovF2PQOpc+pDPpefOfV3PRmjAAD2PVaf0fhaPxqwxwqjPf6qXg6JPkquXg50PtakxwrBP1GwvByAQAyw9hF9PfGkjRVQPlafvBwtPv6qVCAsPhmjsi5TQVGwsi71P9aksi6gP5Wfsi7mPvGksi6UP8msFxaaQYSwUxalPVmyUxZ6OjKzUxZ+RMysUxbyQN6nUxZLQTOkUxbKRKCobBaQLKC0UxaoQYiqUxZtQPKsUxYHPmKuUxb7O7yubBaQLJ6rShXqNs6zShWlPVmyShWYQpavShXmRFCpShUQRMCmShVLQTOkShV+RMysShXyQN6nMRWQLKC0ShV+QWWrShXxPgSuShX7O7yuMRWQLJ6rUxavQzimShWTQZSpturyQN6ntupLQTOkeup2REuntup6OjKzturMLNe0z+qQLKC0tuqAQ5yutuqMQXCwturtRLmqtup+QWWrturxPgSutuqqOaSuz+qQLJ6rrenqNs6zremMQXCwrel+RMysremvQzimrelLQTOkremlQRGqlOmQLKC0rekWQTGsrenxPgSurenbOr2ulOmQLJ6rremQLAS9remlPVmyeuqWRNWsrenyRAOqrenyQN6nuS98BRpi5DR8BbFSHMt8BbFSHMt8BQdd4Qh8BYF31xQ3BTB2dih8BdVrWeJ8BV9zy/J8BTB3HNF8BRNj/dZ8BT5rHMt5BLFS5DR5BLFS5DR5BAddHMt5BAddxSJ5BHxwLhh5BFB1pwZ5BJx37915BPJwsth5BO5sHNF5BBNjiyl5BKBqA/a+BI13A+d5BBZ1Ei55BCtkADU3BRNdBit8Ba1ozCR8BQVvdR43BR5zQg95BPd2Lut8BRR24jQOBQBY9DT1CaZY9DQCCdBe4jQcBd5hQzQqCeheQzQlCoFYQzQOBQBYQzQcBd5h9SuRD1FqSzS5D1xpVDNqEeFe9SwvEhlaVDPeEMpeSzQtD0Zp9SsGDztq9SykEQNa9Su6FWtoSzTrFXhnVDMHGBBd9Sz9GFFYVDN8F/RcWjR/FW9n9SsvFU9o9SxyGDVYOzDUBakwUzXUBbcr8DfUBejZNi/UBfbW8DfjBOjZUzXjBLcrOzDjBKkwNi/jBPbW1csOBQBY58v1CaZY58sCCdBe1cscBd5hNssqCeheNsslCoFYNssOBQBYJMs3Bahhtcu5D1xpC9SRD1FqrMxqEeFeC9MvEhlatcstD0ZprMzeEMpeC9QGDztq99KPESxatcvrFXhnC9S6FWtorMwHGBBdC9P9GFFYpst/FW9nrMx8F/RcC9QvFU9oC9NyGDVYrcrUBbcrxc/UBakwEMjUBejZytDUBfbWrcrjBLcrEMjjBOjZxc/jBKkwytDjBPbWbQC+BOS4WwAABpihWwBqCbGdbQClD9GeWwBKEN+npf9qCbGdpf8ABpihpf+qBB65pf9KEN+nk/+lD9Gez//fD52ezgu+BOS4vAsABpihvAtqCbGdzgulD9GevAtKEN+nBQtqCbGdBQsABpih8wq+BOS4BQtKEN+n8wqlD9GeMAvfD52eDfW+BOS4+/QABpih+/RqCbGdDfWlD9Ge+/RKEN+nRPRqCbGdRPQABpihMvS+BOS4RPRKEN+nMvSlD9Geb/TfD52eIRi+BOS4DxgABpihDxhqCbGdIRilD9GeDxhKEN+nWRdqCbGdWRcABpihRxe+BOS4WRdKEN+nRxelD9GegxffD52euei+BOS4p+gABpihp+hqCbGdueilD9Gep+hKEN+n8edqCbGd8ecABpih3+e+BOS48edKEN+n3+elD9GeG+jfD52edSS+BOS4YyQABpihYyRqCbGddSSlD9GeYyRKEN+nrCNqCbGdrCMABpihmiO+BOS4rCNKEN+nmiOlD9Ge1yPfD52eZty+BOS4VNwABpihVNxqCbGdZtylD9GeVNxKEN+nndtqCbGdndsABpihi9u+BOS4ndtKEN+ni9ulD9GeyNvfD52eBdc0Bgu65dkVDMGfGyYVDMGf+yg0Bgu6GybYDO2f5dnYDO2fBdf3Bje6+yj3Bje61QapObsB1QZ6M44AHAcYNd7d1Qa7ORnx5PgYNd7dK/l6M44AK/mpObsBK/luOgH7K/ndOKnr1QZ6MzPdK/l6MzPdKgbhOQ4C1vmeOjX91QZoOrD41vmNOjz2KgYBOg/xKgYFOATm1QaeNTPdK/meNTPdTtEIRk+gTtH0RfKf5tTTRU+gTtGrRRygfdihRU+gROMERUigTtFDRDKeFdx0RU+grN9LRU+gTtEzQ7mbc+rqRE+g2+bqQomdROMmRU+g2+YGRU+g0fifQQqbOfWpQ1yfCu7SRE+govG/RE+gAACIRPKfOfWwRE+g0filRE+gaPyeRE+gAACcRE+gjRUlQzKeLweDREigmAOeRE+g9hH9QbmbLwelRE+gxwqwRE+gjRXWRPKfXg6/RE+g9hHSRE+gJRnkREigjRXqRE+gJRkGRU+gvBwmRU+gsi4hQ0absi6rRRygVCBLRU+g6yN0RU+ggyehRU+gsi6iRNGeGivTRU+gsi4IRk+gIi/KNmqZIi9NRXOYIi9ESOibIi8NPnWyIi/KNpWuIi/VRouuIi9oQ3WyQi5ESOibQi5NRXOYQi7KNmqZQi7KNpWuQi4NPnWyQi5oQ3WyQi7VRouuvtHKNmqZvtFNRXOYvtFESOibvtENPnWyvtHKNpWuvtHVRouuvtFoQ3Wy3tBESOib3tBNRXOY3tDKNmqZ3tDKNpWu3tANPnWy3tBoQ3Wy3tDVRouuijcMBQPYijdoDgjYijfzDOreijccBbfk6zbzDOre6zZoDgjY6zYMBQPY6zYcBbfkFckMBQPYFcloDgjYFcnzDOreFckcBbfkdsjzDOredshoDgjYdsgMBQPYdsgcBbfkHCfHETlYVTXHETlYHCfbFydXVTXbFydXHCc0HRBUVTU0HRBUHCcsIVVPVTUsIVVPHCdJI4hJVTVJI4hJHCdJI1xDVTVJI1xDHCcsIY49VTUsIY49HCc0HdQ4VTU0HdQ4HCfbF701VTXbF701HCfHEas0VTXHEas0HCeyC701VTWyC701HCdaBtQ4VTVaBtQ4HCdiAo49VTViAo49HCdFAFxDVTVFAFxDHCdFAIhJVTVFAIhJHCdiAlVPVTViAlVPHCdaBhBUVTVaBhBUHCeyCydXVTWyCydXHCfHETlYVTXHETlYHCfHETlYHCfbFydXHCfHEXJGHCc0HRBUHCfHEXJGHCcsIVVPHCfHEXJGHCdJI4hJHCfHEXJGHCdJI1xDHCfHEXJGHCcsIY49HCfHEXJGHCc0HdQ4HCfHEXJGHCfbF701HCfHEXJGHCfHEas0HCfHEXJGHCeyC701HCfHEXJGHCdaBtQ4HCfHEXJGHCdiAo49HCfHEXJGHCdFAFxDHCfHEXJGHCdFAIhJHCfHEXJGHCdiAlVPHCfHEXJGHCdaBhBUHCfHEXJGHCeyCydXHCfHEXJGHCfHETlYHCfHEXJGVTXbFydXVTXHETlYVTXHEXJGVTU0HRBUVTXHEXJGVTUsIVVPVTXHEXJGVTVJI4hJVTXHEXJGVTVJI1xDVTXHEXJGVTUsIY49VTXHEXJGVTU0HdQ4VTXHEXJGVTXbF701VTXHEXJGVTXHEas0VTXHEXJGVTWyC701VTXHEXJGVTVaBtQ4VTXHEXJGVTViAo49VTXHEXJGVTVFAFxDVTXHEXJGVTVFAIhJVTXHEXJGVTViAlVPVTXHEXJGVTVaBhBUVTXHEXJGVTWyCydXVTXHEXJGVTXHETlYVTXHEXJGq8rHETlY5NjHETlYq8rbFydX5NjbFydXq8o0HRBU5Ng0HRBUq8osIVVP5NgsIVVPq8pJI4hJ5NhJI4hJq8pJI1xD5NhJI1xDq8osIY495NgsIY49q8o0HdQ45Ng0HdQ4q8rbF7015NjbF701q8rHEas05NjHEas0q8qyC7015NiyC701q8paBtQ45NhaBtQ4q8piAo495NhiAo49q8pFAFxD5NhFAFxDq8pFAIhJ5NhFAIhJq8piAlVP5NhiAlVPq8paBhBU5NhaBhBUq8qyCydX5NiyCydXq8rHETlY5NjHETlYq8rHETlYq8rbFydXq8rHEXJGq8o0HRBUq8rHEXJGq8osIVVPq8rHEXJGq8pJI4hJq8rHEXJGq8pJI1xDq8rHEXJGq8osIY49q8rHEXJGq8o0HdQ4q8rHEXJGq8rbF701q8rHEXJGq8rHEas0q8rHEXJGq8qyC701q8rHEXJGq8paBtQ4q8rHEXJGq8piAo49q8rHEXJGq8pFAFxDq8rHEXJGq8pFAIhJq8rHEXJGq8piAlVPq8rHEXJGq8paBhBUq8rHEXJGq8qyCydXq8rHEXJGq8rHETlYq8rHEXJG5NjbFydX5NjHETlY5NjHEXJG5Ng0HRBU5NjHEXJG5NgsIVVP5NjHEXJG5NhJI4hJ5NjHEXJG5NhJI1xD5NjHEXJG5NgsIY495NjHEXJG5Ng0HdQ45NjHEXJG5NjbF7015NjHEXJG5NjHEas05NjHEXJG5NiyC7015NjHEXJG5NhaBtQ45NjHEXJG5NhiAo495NjHEXJG5NhFAFxD5NjHEXJG5NhFAIhJ5NjHEXJG5NhiAlVP5NjHEXJG5NhaBhBU5NjHEXJG5NiyCydX5NjHEXJG5NjHETlY5NjHEXJGgSTHEXzTCzbHEXzTgSTbF2rSCzbbF2rSgSQ0HVTPCzY0HVTPgSQsIZnKCzYsIZnKgSRJI8zECzZJI8zEgSRJI5++CzZJI5++gSQsIdK4CzYsIdK4gSQ0HRe0CzY0HRe0gSTbFwGxCzbbFwGxgSTHEe6vCzbHEe6vgSSyCwGxCzayCwGxgSRaBhe0CzZaBhe0gSRiAtK4CzZiAtK4gSRFAJ++CzZFAJ++gSRFAMzECzZFAMzEgSRiApnKCzZiApnKgSRaBlTPCzZaBlTPgSSyC2rSCzayC2rSgSTHEXzTCzbHEXzTgSTHEXzTgSTbF2rSgSTHEbXBgSQ0HVTPgSTHEbXBgSQsIZnKgSTHEbXBgSRJI8zEgSTHEbXBgSRJI5++gSTHEbXBgSQsIdK4gSTHEbXBgSQ0HRe0gSTHEbXBgSTbFwGxgSTHEbXBgSTHEe6vgSTHEbXBgSSyCwGxgSTHEbXBgSRaBhe0gSTHEbXBgSRiAtK4gSTHEbXBgSRFAJ++gSTHEbXBgSRFAMzEgSTHEbXBgSRiApnKgSTHEbXBgSRaBlTPgSTHEbXBgSSyC2rSgSTHEbXBgSTHEXzTgSTHEbXBCzbbF2rSCzbHEXzTCzbHEbXBCzY0HVTPCzbHEbXBCzYsIZnKCzbHEbXBCzZJI8zECzbHEbXBCzZJI5++CzbHEbXBCzYsIdK4CzbHEbXBCzY0HRe0CzbHEbXBCzbbFwGxCzbHEbXBCzbHEe6vCzbHEbXBCzayCwGxCzbHEbXBCzZaBhe0CzbHEbXBCzZiAtK4CzbHEbXBCzZFAJ++CzbHEbXBCzZFAMzECzbHEbXBCzZiApnKCzbHEbXBCzZaBlTPCzbHEbXBCzayC2rSCzbHEbXBCzbHEXzTCzbHEbXB9cnHEXzTf9vHEXzT9cnbF2rSf9vbF2rS9ck0HVTPf9s0HVTP9cksIZnKf9ssIZnK9clJI8zEf9tJI8zE9clJI5++f9tJI5++9cksIdK4f9ssIdK49ck0HRe0f9s0HRe09cnbFwGxf9vbFwGx9cnHEe6vf9vHEe6v9cmyCwGxf9uyCwGx9claBhe0f9taBhe09cliAtK4f9tiAtK49clFAJ++f9tFAJ++9clFAMzEf9tFAMzE9cliApnKf9tiApnK9claBlTPf9taBlTP9cmyC2rSf9uyC2rS9cnHEXzTf9vHEXzT9cnHEXzT9cnbF2rS9cnHEbXB9ck0HVTP9cnHEbXB9cksIZnK9cnHEbXB9clJI8zE9cnHEbXB9clJI5++9cnHEbXB9cksIdK49cnHEbXB9ck0HRe09cnHEbXB9cnbFwGx9cnHEbXB9cnHEe6v9cnHEbXB9cmyCwGx9cnHEbXB9claBhe09cnHEbXB9cliAtK49cnHEbXB9clFAJ++9cnHEbXB9clFAMzE9cnHEbXB9cliApnK9cnHEbXB9claBlTP9cnHEbXB9cmyC2rS9cnHEbXB9cnHEXzT9cnHEbXBf9vbF2rSf9vHEXzTf9vHEbXBf9s0HVTPf9vHEbXBf9ssIZnKf9vHEbXBf9tJI8zEf9vHEbXBf9tJI5++f9vHEbXBf9ssIdK4f9vHEbXBf9s0HRe0f9vHEbXBf9vbFwGxf9vHEbXBf9vHEe6vf9vHEbXBf9uyCwGxf9vHEbXBf9taBhe0f9vHEbXBf9tiAtK4f9vHEbXBf9tFAJ++f9vHEbXBf9tFAMzEf9vHEbXBf9tiApnKf9vHEbXBf9taBlTPf9vHEbXBf9uyC2rSf9vHEbXBf9vHEXzTf9vHEbXB",i:"AAABAAIAAQAAAAMABAABAAMAAgABAAUABQAGAAIABgAFAAcABQAIAAcACAAFAAkACgALAAkADAALAAoADQAOAAwADwAQABEAEgAQABMAEwAUABIAFAATABUAFgAVABMAFgAXABUAGAAZABoAGwAcAB0AGwAeABwAHgAbAB8AIAAhACIAIQAjACIAIAAkACEAIwAhACQAJAAlACMAJgAnACgAKAApACYAJAAoACUAKgAkACAAKgArABsAHwAbACsAJAAqABsAGwAsACQAKAAkACwAKAAtACkALAAtACgALAAuAC0ALwAwACwAMQAyAC8ALAAzAC4AMwAsADAANAA1ADYANgA3ADQANAA3ADgAMQA4ADkAMgAxADkALwAsADEALAAbADoAOwA6ABsAOgA8ACwALAA8ADEANAA4ADEAPQA+AD8AQAA+AEEAPgBCAEEAQwBBAEIAQgBEAEMAQQBDAEUAQABBAEUARABFAEMARABGAEUARgBHAEUASABEAEkASABGAEQARgBIAEoASwBMAEYATQBLAEYATQBGAE4ATgBGAE8ASwBNAFAAUABRAEsAUgBLAFEAUgBTAEsAUwBSAFQARgBMAFUARQBHAFYARgBXAEcAVQBXAEYASwBYAEwATABZAFUARQBWAEAAWgBAAFYAVgBbAFoAWwBWAFwAXABWAF0AXgBZAFgAWABfAF4AYABhAFgAYQBiAFgAYwBkAGUAZQBmAGMAZwBjAGYAZwBoAGkAaABqAGkAawBoAGcAZwBmAGsAaABrAGoAagBsAGkAbABtAGkAbgBpAG0AbQBvAG4AcABuAG8AbwBxAHAAcQByAHAAcgBxAFMAcQBvAG0AbQBsAHEAbABqAGsAZQBsAGsAZgBlAGsAYABsAGUAWABLAFMAWABTAHEAcQBsAFgAbABgAFgAYABzAGEAYAB0AHMAcwB1AGEAdgB3AD0AeAB5AD0AeQB6AD0AdgA9AHoAegB7AHYAdgB8AH0AdgB+AHcAfQB+AHYAfQB8ABAAfAB2AHsAfAATABAAfAAWABMAfAB/ABYAgAB/AHwAgAAaABkAgQAYABoAGgCCAIEAgwCBAIIAhACCAIUAhQCGAIQAhwCGAIUAggAaAIUAgAB8ABoAfAB7ABoAGgB7AIgAGgCJAIUAigCLAIcAigCMAIsAjQCMAIoAjACNAB0AHQCNABsAOwAbAI0AjQCOADsAjgCPAJAAjwCOAI0AkQCQAI8AkgCQAJEAkgCRAJMAlACVAJMAlQCUAJYAkwCRAJQAjwCXAJEAjQCXAI8AdwCYAD4APQB3AD4AAQCYAAUACQB+AAoACgB+AAwABQB+AAkABQB3AH4ADAB+AH0AfQAQAAwADAAPAA0AEAAPAAwAdwAFAJgAAQAEAJgABAADAJkABACZAJoAmwCcAEkASABJAJwABACaAJsAVQCdAFcARwBXAJ0AnQBdAEcAVgBHAF0ATABYAFkATQBOAFAATgBPAFAASABQAE8ATwBKAEgASgBPAEYARACbAEkAmwBEAAQAQgAEAEQAmAAEAEIAQgA+AJgAngCUAHoAiQB6AJQAkQCJAJQAlwCJAJEAjQCKAJcAlwCKAJ8AlwCfAIkAhQCKAIcAigCFAJ8AiQCfAIUAiAB6AIkAiQAaAIgAegCIAHsAeQCeAHoAkgCTAJUAPAA6ADEAOwCgADoAOwChAKAAjgChADsANAAxADoAjgCiAKEAkACiAI4AogCQAJIAOgCgAKEAOgCjADQAogCkAKEApACiAJIApQChAKQAoQClAKYApgA6AKEAOgCmAKMAlQCnAJIApwCVAJYAlgCoAKcAowCmAKkANACjAKkApACqAKUAqgCkAJIAqgCSAKcAqwCsAK0ArgCtAKwAqwCvALAAqwCxAK8AsQCrALIAswC0ALUAswC1AKsAsgCrALUAswCtALYANACpALYANAC3ALgAtwA0ALkANAC6ALkArQCzAKsArQA0ALYAVABSAFEAUQBwAFQAuwBUAHAAcgC7AHAAvAC9AL4AvwC+AL0AvADAAL0AwQC9AMAAwgDBAMAAwwDEAMUAxgDHAMgAyADJAMoAywDMAM0AzADLAM4AzwDQANEA0gDPANEA0wDUANEA0gDRANQA1QDSANYA1QDWANcA2ADVANcA1wDZANgA2gDYANkA2wDaANkA3ADbANkA3QDcANkA3gDdANkA2QDfAN4A4ADeAN8A3gDgAOEA4gDhAOAA3gDhAOMA4ADkAOIA4QDiAOMA4wDiAOUA5QDeAOMA3gDlAOYAvwC9AOYA5gDdAN4A3QDmAL0A2wDSANoA2gDSANgA1QDYANIA2wDPANIA2wDOAM8A2wDMAM4AygDnAMgAxgDIAOcA5wDEAMYA5wDCAMQAxADCAMUA5wDdAL0A3QDnANwA6ADMANsA6ADnAMoA5wDoANsA5wDbANwAvQDBAOcAwQDCAOcA6QDqAOsA7ADtAO4A7wDtAOwA7wDwAPEA8gDxAPAA7ADzAPAA8wDsAPQA9QD2APcA+AD3APYA9QD5APYA+gD5APUA9QD7APwA/AD9AP4A/wAAAfsA9QD/APsAAQECAf8A7AADAQEBAwHsAAQBBQEGAQcBCAEGAQkBBQEJAQYBBQEHAQoBBwHrAAoB6QDrAAcBBAHsAAcB7ADpAAcB7AALAekA7ADuAAsB7QDvAAwB/wD1AAEB7AABAfUA8ADvAOwA7AANAfQADQHsAA4B7AAPAQ4B9wDsAPUA7AD3AA8B/QD8APsAxQDCABABwgDAABABvgAQAcAAwAC8AL4AwwDFABEBvgC/AOUAvwDmAOUA5QDiAOQAwwASAcQAEgETAcQAxgDEABMBxwDGABMByADHABMBEwEUAcgAyQDIABQBFAHoAMkAygDJAOgAzQDMAOgA6AAVAc0AywDNABUBzgDLABUBzwDOABUBFQHXAM8A0ADPANcA0QDQANcA0wDRANcA1ADTANcA0gDUANcA1gDSANcA7QAWAe4ACwHuABYB6QALARYB6gDpABYB6gAXAesACgHrABcBBQEKARcBCQEFARcB8QAYAQwBCQEZAQgBDAHvAPEABgEIARkBBwEGARkBBAEHARkBGQEaAQQBAwEEARoBAQEDARoBAgEBARoB/wACARoBGgEbAf8AAAH/ABsB+wAAARsB/QD7ABsB8ADzAPIAHAHyAPMA8wD0ABwBHQEcAfQA9AANAR0BDQEOAR0BDgEPAR0BDwH3AB0B+AAdAfcA9gD5APgAGwH4APkA+QD6ABsB+gD1ABsB9QD8ABsB/AD+ABsB/gD9ABsBHgEfASABHgEhAR8BHwEiASABIwEfASEBJAEgASIBIAEkASUBIgEmASQBIgEfASMBIwEnASIBJwEjASgBIAEpAR4BHgEqASsBKwEhAR4BLAEtAS4BLwEwATEBMAEyATEBMwExATQBNQE2ATMBMwE0ATUBNgE1ATcBNwE4ATYBOQE3ATUBNQE6ATkBNQE0AToBOwE6ATwBPAE6ATQBOwE8AT0BPAE+AT0BPwE9AT4BQAE/AT4BPgFBAUABQgFAAUEBQgFDAUQBRQFEAUMBRgFFAUMBRwFGAUMBSAFJAUoBSwFKAUkBTAFIAUoBSgFNAUwBTgFPAVABUAFPAVEBUgFfAGIAYgBfAFgAWQBeAC0BVQBZAC0BVQBTAZ0AnQBTAV0AVAFdAFMBLQEsAVUAUwFVACwBVQEuAV4ALQFeAC4BXgBKAVUBVQFKATABSgEyATABMQEyATQBQwEyAUoBMgFDAUEBQQE+ATIBQQFDAUIBVgFHAUMBQwFLAVYBVwE+ATwBMgE+AVcBNAEyAVcBNAFXATwBeAA9AD8AeAA/AFgBWAFZAXgAWQFaAXgAeQB4AFsBWwF4AFoBXAFaAVkBWwFaAV0BXAFdAVoBeQBbAZ4AWwFdAZ4AXgGeAF0BngBfAZQAlABfAZYAXwFgAZYAYAFfAWEBYgFhAV8BYQFiAWMBXgFiAV8BYgFkAWMBZAFiAV4BZQFmAWMBYQFjAWYBYQFmAWcBZgFoAWcBZgFpAWgBagFjAWQBXAFrAWwBbQFuAW8BcAFxAV4BcAFyAXMBcwFyAXQBdQFrAVwBcgFuAXQBbgFyAW8BXAFsAW8BbwFyAVwBdgF3AXgBXAF4AXcBdwF1AVwBXQFcAXIBcgFeAV0BcgFwAV4BXwGeAF4BZAFeAXEBKgEpAXkBKgF5AVoAKgFaAFsAKgEeASkBXABdAFQBWwBcAFQBWwArASoBKwFbAHoBVAF6AVsAewE/AHkBeQEpAXsBfAF7ASkBWQFYAXsBPwB7AVgBWgA/AD4AWgB5AT8APgBAAFoAIAF8ASkBfAEgAX0BJQF9ASABJQF+AX0BfgElAX8BfwElAYABgQF8AX0BfAGBAYIBggGDAXwBhAGFAVwBXAGGAYQBhgGHAYgBiQF8AYoBfAGDAYoBiQGHAXwBfAGGAXsBWQF7AYYBhgFcAVkBhgF8AYcBQwFKAUsBiwFNAUoBiwFKAV4AiwFQAYwBUQGMAVABjQFfAFIBjQFOAV4AXwCNAV4AXgBOAVABXgBQAYsBeAFcAYUBZwGOAWEBUwBUALsAuwByAFMAYAGPAagAYQGPAWABqACWAGABjgGQAWEBkQFhAZABYQGRAY8BkQGSAY8BrQCuAJMBrQCUATQArQCTAZQBNACUAZUBlgE0AJUBNACWAZcBNACXAboAuACYATQANACYATUAKwF6AZkBegFUAZkBIQGaASMBUwGZAVQBKAEjAZoBJwEoAZoBIgEnAZoBJgEiAZoBLgFVAZsBJgGcASQBJQEkAZwBgAElAZwBfwGAAZwBfgF/AZwBfQF+AZwBgQF9AZwBnAGdAYEBggGBAZ0BnQGeAYIBgwGCAZ4BigGDAZ4BhwGJAYoBiAGfAYYBhAGGAZ8BnwGFAYQBeAGFAaABdgF4AaEBoQGiAXYBdwF2AaIBdQF3AaMBdQGkAWsBbAFrAaQBbwFsAaQBbQFvAaQBdAFuAW0BbQFzAXQBcwGlAXABcQFwAaUBpQGmAXEBZAFxAaYBagFkAaYBYwFqAaYBZQFjAaYBZgFlAaYBpgFpAWYBaQGnAWgBZwFoAacBjgFnAacBpwGoAY4BkAGOAagBkAGpAZEBqQGSAZEBkgGoAI8BqACqAacAqgCnAKoBqgGlAKoAqQCmAKsBtgCpAKwBMwEvATEBOAEzATYBDAAOAK0BDgANAK4BDQAPAK4BCwAMAK0BDwARAK4BrQGvAQsACQALAK8BCAAJAK8BEQAQAK4BBwAIAK8BEAASAK4BBgAHAK8BEgAUAK4BrwGwAQYAAgAGALABAAACALABFAAVAK4BFQAXAK4BAwAAALABmQADALABmgCZALABFwAWALEBmwCaALABFgB/ALEBsgGxAX8AfwCAALIBgAAZALIBGQAYALIBGACBALIBgQCDALIBswGyAYMAgwCCALMBggCEALMBhACGALMBhwCzAYYAhwCLAIwAHQAcALQBHAAeALQBHgAfALQBKwC0AR8AKgAgACsATQGLAbUBiwGMAbUBTAFNAbUBjAFRAbUBUQFPAbUBTAG2AUgBSQFIAbYBTgG1AU8BTgGNAbcBSwFJAbYBtgG4AUsBVgFLAbgBjQFSAbcBRwFWAbgBuQG3AVIBRgFHAbgBRQFGAbgBUgFiALkBRAFFAbgBYgBhALkBQgFEAbgBYQB1ALkBQAFCAbgBPwFAAbgBdQBzALkBZAC5AXMAcwB0AGQAPQE/AbgBdABgAGQAYABlAGQAOwE9AbgBuAG6ATsBOgE7AboBugG7AToBOQE6AbsBNwE5AbsBOAE3AbsBtAC8AbUAIgArACAAKQAtAL0BvgG9AS0ALQAuAL4BLgAzAL4BMwAwAL4BvwG+ATAAMAAvAL8BLwAyAL8BMgA5AL8BOQA4AL8BOAA3AL8BwAG/ATcANwA2AMABNgA1AMABNQCYAcABwQHAAZgBmAG4AMEBuAC3AMEBtwC5AMEBwgHBAbkAuQC6AMIBugCXAcIBlwGWAcIBlgGVAcIBlQGUAcIBlAGTAcIBkwGuAMIBrgCsAMIBrACrAMIBqwCwAMIBsACvALwBrwCxALwBsQCyALwBsgC1ALwBJgApAL0BJwAmAL0BKAAnAL0BJQAoAL0BvQEiACUAIwAlACIAwwHEAcUBxgHHAcgBxgHJAccBygHHAckBywHMAc0BzgHPAdABzgHMAdEB0QHMAcsB0AHMAc4B0gHTAc0B1AHVAdIB1gHUAdIB1wHYAdkB2gHbAdgB3AHbAdoBzAHaAdgBzAHdAdoB3QHMAd4B3wHdAeAB3QHeAeAB3wHgAeEB4gHjAcwB5AHiAeUB4QHMAeMB5QHiAcwB5AHlAcQBxAHDAeQBxQHQAcYBxAHQAcUBzAHQAeUBxAHlAdAB0AHJAcYB5gHJAdABzwHnAeYBzwHmAdAB6AHpAeoB6AHqAesB6QHoAewB7QHpAewB7AHuAe0B7wHuAewB8AHxAfIB8QHzAfIB9AH1AfYB9QH3AfYB+AH5AfoB+AH7AfwB/QH8AewB+wHsAfwB/gH/AQAC/wEBAgICAQIDAgIC6wHqAQQC8AHvAewB8wHxAQUC8AEFAvEB7AEFAvABAwL/AesB6wH/Af4B/gHoAesB7AEGAgUC7AH1AQYCBwIGAvUB/QHsAQgC+wH4AfUB9QHsAfsB9QH0AQcC9wH1AfgB+AEJAvcB+AH6AQkC/wEDAgECCgLoAf4BCwLoAQoC6AELAgwCDQLsAegB6AEMAg0C7AENAggCDgIPAhACEQIQAg4CEgIOAhACDgIQAhECEwIUAhUCFgIXAhgCGQIaAhsCHAIbAhoCHQIeAhwCGgIdAhwCHQLFAR4CHwIgAiECIAIfAiICIgIjAiQCJQIPAiQCDwIlAhMCJAIjAiUCEwIQAg8CEAITAhICJgIUAhMCJgIlAhgCEwIlAiYCFgIYAiUCGQInAhoCGgInAigCFgIoAicCIwIpAiUCJQIpAhYCKAIWAikCKQIqAigCKwIqAikCKgIsAigCGgIoAiwCKQIjAisCLQIrAiMCLgItAiMCLAIvAhoCMAIxAjICLQIuAjACMQIwAi4CMwIyAjECLgI0AjECMQI1AjMCNQIxAjQCNQI2AjMCNwIzAjYCOAIfAjkCOgIfAjgCOwI8Aj0CPgI/AkACQQJCAj8CPwJDAkECQwI/Aj4CQwI+AjwCQQJDAkQCRAJFAkECQwJGAkQCQwI8AkYCPAI+Aj0CPAI7AkYCRwJIAjkCOgJJAkoCHwI6AkoCSQJLAkoCSwI3AkoCNgJKAjcCNAJKAjYCNgI1AjQCIwI0AjUCNQI0AiMCNAIuAiMCIwJKAjQCTAJKAiMCTAIfAkoCTAIjAh8CIgIfAiMCHwJNAjkCRgJOAk8CTgJHAk0COQJNAkcCTQJQAk4CRAJGAk8CTgJQAk8CIQJNAh8CHQIaAi8CUQJSAiwCLwIsAlICHQIvAlICUgJTAh0CVAJVAkECQgJBAlUCVQJWAkICPwJCAlYCVwJUAkECQQJFAlcCWAJZAloCWwJcAloCWAJaAlwCXQJZAlgCXgJbAl8CXwJgAl4CYQJeAmACYgJeAmECYgJjAmQCZAJlAmICYwJmAmcCYgJmAmMCZwJoAmMCZAJjAmgCaQJkAmgCagJpAmgCawJqAmgCagJrAmwCagJsAmUCZQJpAmoCZQJkAmkCXgJiAmUCWwJeAm0CXgJuAm8CcAJeAnECcAJyAl4CbgJeAnICZQJzAnECcQJeAmUCdAJzAmUCcwJ0AnUCdAJ2AnUCdwJ1AngCdwJ5AnUCegJ7AnkCfAJ7An0CewJ8AnUCdQJ8An4CdQJ+AnMCeQJ7AnUCWwJ/AlwCbQKAAlsCfwJbAoACXgKBAm0CgQJeAoICbwKCAl4CbAJ0AmUCdAJsAnYCdQJ2AngCgwKEAoUChgKHAogCWQKHAoYChwJZAl0CiQKDAocCigKHAl0CiAKHAoMCgwKFAogCJAIPAosCiwKMAiQCDgKLAg8CIgIkAowCjAKNAiICIAIiAo0CjQKOAiACIQIgAo4CTQIhAo4CjgJQAk0CDgISAo8CkAKPAhICEgITApACTwJQAlcCEwIVApACFQIUApACRAJPAlcCFAImApACJgIYApACGAIXApACRQJEAlcCkQKQAhcCFwIWApECFgInApECJwIZApECGQIbApECkgKRAhsCGwIcApICHAIeApICHgLFAVMCxQEdAlMCMgIzApMCMAIyApMCMwI3ApMCNwJLApMCSwJJApMCkwKUAjACLQIwApQCSQI6ApMClQKTAjoCKwItApQCOgI4ApUCOAI5ApUCKwJRAioCLAIqAlECOQJIApUCSAJHApUCRwJOApUClgKVAk4CTgJGApYCRgI7ApYCPAKWAjsCOwI9AjwCVgI8Aj0CPQI+AlYCPgJAAlYCQAI/AlYCYgJhApcClwJmAmICmAKXAmECYQJgApgCmQKYAmACYAJfApkCmgKZAl8CXwJbApoCWwJaApoCWQKaAloCWQKGAoQChgKIAoQCiAKFAoQCaAKbAmsCbAJrApsCdgJsApsCeAJ2ApsCdwJ4ApsCmwJ6AncCeQJ3AnoCewKcAn0CbwJuAp0CggJvAp0CbgJyAp0CgQKCAp0CcgJwAp0CbQKBAp0CgAJtAp0CnQKeAoACnwKdAnACfwKAAp4CcAJxAp8CoAKfAnECcQJzAqACXAJ/Ap4CoQKgAnMCWAJcAp4CcwJ+AqECfgJ8AqECnAKhAnwCfAJ9ApwCigJdAlgCWAKJAooChwKKAokC4AHMAeEBzAHgAd4BzQHMAdIB0gHMAdgB1wHWAdIB0gHYAdcBogKjAqQCzQGiAqQCogLNAaMCzQGkAssB0wGlAs0BpQLTAdIBowLNAaUCpgKlAqcCqAKnAqUCqQKqAqcCqAKpAqcCqQKoAqsCrAKrAqgCrQKoAqUCrQLSAdUB0gGtAqUC5AHDAa4C5AGvAuIB4wHiAa8C4QHjAa8C3wHhAa8CrwKwAt8B3QHfAbAC2gHdAbACsAKxAtoB3AHaAbEC2AHbAdwB3AGyAtgBsgKzAtgB2QHYAbMC1wHZAbMC1gHXAbMCswK0AtYB1AHWAbQC1QHUAbQCrQLVAbQCtAK1Aq0CqAKtArUCrAKoArUCqwKsArUCpAKjArYCtgK3AqQCywGkArcCowKlArYCpQKmArYC0QHLAbcCpgKnArYCtwK4AtEBtQK2AqcCzgHRAbgCpwKqArUCqgKpArUCuAK5As4BzwHOAbkCqQKrArUC5wHPAbkC5gHnAbkCyQHmAbkCygHJAbkCuQLIAcoBxwHKAcgB6gHpAboC6QHtAboCuwK6Au0B7QHuAbsC7gHvAbsC7wHwAbsCvAK7AvAB8AHyAbwCBAK9AusB8gHzAbwCAwLrAb0CvgK/AvwB+AH8Ab8C/AH9Ab4C/QEIAr4CwAK+AggC+QH4Ab8CCAINAsACwQLAAg0CDQIMAsEC+gH5Ab8CDAILAsECCQL6Ab8CCwIKAsECCgL+AcEC/gEAAsECAgLBAgACAAL/AQIC9wEJAr8CvwLCAvcB9gH3AcIC9AH2AcICBwL0AcICBgIHAsICBQIGAsICwgK8AgUC8wEFArwCwwLEAsUCxgLHAsMCyALJAsoCyALLAskCxALMAsUCxQLNAs4CxQLMAs0CzQLPAs4C0ALRAtIC0wLUAtEC0QLQAtMC0ALVAtMC1ALTAtYC1gLTAtcC1wLTAtgC2ALTAtUC2QLaAtsC3ALdAtkC3QLcAt4C3QLaAtkC3gLfAt0C3QLfAtUC4ALQAtIC4QLVAtAC0gLPAuACzQLgAs8C4QLQAuAC1QLhAt0C4QLiAt0C2gLdAuMC4wLkAtoC5ALlAtsC2wLaAuQC5gLnAugC5gLpAucC6QLqAucC6wLnAuoC5gLoAuIC7ALmAuIC5wLiAugC7ALiAu0C5wLuAuIC7gLnAu8C8ALiAu4C7gLxAvAC6wLvAucC6gLyAusC7wLzAu4C7wL0AvMC9ALvAusC9QL2AvcC9wL4AvUC9QL4AvkC9QL6AvQC9AL6AvMC+wLzAvwC8wL9AvwC+wL8Av0C/gL/AvsCAAMBAwIDAgMDAwQDBAMFAwIDBgMAAwUDAAMGAwcDAgMFAwADCAP+AgED8wL7Av8C/gLzAv8CCAPzAv4C8wIIAwkDCgPuAvMCCQMKA/MC7gIKAwsDDAMLAwoD4gLwAt0C4gLhAu0CDQPsAu0C7AIOAw8DDwMQA+wCEAMRA+wCEgMQAxMDEQMSAxQDFQMUAxIDEgMWAxUDFwMVAxYDGAMXAxYDFgMZAxgDGgMYAxkDGwMaAxkDHAMbAxkDHQMYAxoDGwMdAxoDHgMUAxUDHAMfAxsDHQMbAx8DHQPmAhEDIAPmAh0DIQPmAiADIQPpAuYCIgPpAiED6gLpAiIDIwPqAiID8gIjAyQDJAMlA/ICJgMnAyUDKAMlAyQDKQMqAysDLAMtAy4DLAMuAy8DMAMxAy8DMgMwAy8DMwMyAy8DNAMzAy8DNQM0Ay8DNQM2AzcDNgM4AzcDOQM3AzgDOAM6AzkDOQM7AzwDPAM7Az0DPgM9AzsDOgM7AzkDPwM7AzoDOwM/A0ADQAM+AzsDPgNAA0EDQgNBA0ADQgNDA0EDRANBA0MDQwNFA0QDRQNDA0YDQgNGA0MDQgNHA0YDRwNCAx0DSANHAx0DSANJA0oDSQMfAxwDSQNIAx0DSQMdAx8DIAMdA0IDIANAAyEDQANLAyEDIANCA0AD7QLhAuAC4AJMA+0CTANNA+0C7QJNA04DTwNQA00DUANPA1EDTwNSA1EDUQNTA1ADTwNNA1QDVQNUA00DVgNVA00DVgNMA1cDWANXA0wDTANWA00DWQNaA1sDXANdA14DXwNeA10DXANgA2EDXgPIAmIDYgNjA14DYwNgA14DXANeA2ADXgNfA1oDTANZA1gDTANeA1kDWgNZA14D4AJeA0wDzQJeA+ACzQLMAl4DUANOA00DUwNkA1ADZANlA1ADZQNmA1ADZgNnA1ADaANnA2kDZwNoA1ADagNoA2sDagNsA20DbANuA20DagNtA1ADbgNvA20DcANtA28DcQNtA3ADcgNtA3EDcwN0A3UDdgN3A3UDdwN2A3gDdwN4A3kDegN7A3kDewN6A3wDdwN5A3sDewN9A3cDfQN7A3wDfgN3A38DdwN+A4ADgQN3A4ADdwOBA4IDdwOCA4MDdwODA4QDhAOFA3cDdwOFA4YDhwMPA4gDDwOHA4kDiAMPA4YDigOLA4kDiwOKA4wDDwOJA4sDiwOMA40DjgOPA40DjwOQA40DkAOPA5EDkgOQA5MDkwOQA5EDkAOSA5QDkAOUA5UDlQOWA5ADlgOVA5cDlgOXA5gDlgOYA5kDmgObA5kDkAOWA5wDjQOQA5wDDwOLA40DdwOdA38DfQOdA3cDcwN1A3cDbQNyA3MDdwOeA3MDDwN3A4YDdwMPAw4DDwONA5wDDwOcA58DEAMPA6ADoAMPA6EDnwOhAw8DUANoA2oDUAOeA04DngNQA20D7QKiAw0DTgOiA+0CogNOA54DowPsAg0D7AKjAw4DowMNA6ID1AKkA9EC1AKlA6YDpgOkA9QCpAOmA6cDpwOmA6gDpwOpA6QD0QKkA6oD8QLuAgsDqwPwAqwDrAOtA64DrwOtA6wDqwOsA64DsAOxA68DsQOwA7IDsgOzA7QDswOyA7UDtgOzA7UDsgO3A7UDtQO4A7YDuQO2A7gDugO5A7gDuAO7A7oDvAO6A7sDuAO9A7sDvgO7A70DvwO+A70DvQPAA78DwQO/A8ADwAMMA8EDwgPDA8EDDAPCA8EDCQPEA8IDCQMIA8QDwgMKAwkDwgMMAwoDDAPAAwsDCwPAA/ECtwO9A7gDvQO3A8ADtwO4A7UDtwOyA7ADrAOwA68D8QLAA/ACtwPwAsADsAPwArcDrAPwArAD3QLwAuMCyAJeA8sCzALLAl4D8wL6Av0CngNtA3MDowOiA54DngN3Aw4DowOeAw4DIwMrAyQDKwMjAykDxQMpA8YDxQPGA8cDNgMtA8cDNgM1Ay8DNgMuAy0DLgM2Ay8DEQPmAuwCEgMRAxADOgM4A0sDPwM6A0sDQAM/A0sDNgPHA8gDyAPHA8YDyANLAzYDNgNLAzgDIQPIA8YDyAMhA0sDxgMiAyEDxgMjAyID6gIjA/ICIwPGAykDJgMlAygDswO2A7QDyQO0A7YDygPJA7wDvAPLA8oDywPMA8oDzAPNA8oDzQPOA8oDzwPKA84DzgPQA88D0APRA88D0gPTA9QD1QPTA9ID1gPXA9QD1gPUA9gD2QPWA9gD2gPYA9QDnAPbA9oDnAPaA58D2APaA9sD3APYA9sDmQObA90D3QOcA5kDlgOZA5wDnAPdA94DnAPeA9sD3wOfA9oD4AOfA98D3wPhA+AD3wPiA+ED4QPjA+AD4APjA6ED4AOhA58D5APjA+ED4wPkAxMDPQPiA+UDPQPmA+ID5wPoA+YD4gPpA+ED6QPiA+YD5gPoA+kD6APnA+oD6APrA+kD6gPrA+gD6wPsA+kD6gPsA+sD7APtA+kD7QPuA+kD4QPpA+4D4QPuA+QDEwPvA/ADoAOhA+MD4wMQA6ADEAPjAxMDEgMTA/AD7wMTA+QD8QPkA+4D7gPtA/ID1APTA9oD0wPVA/MD9APzA/UD8wP0A9MD9gP3A/gD+APwA/YD8AP4AxIDHgMRAxQDzgLPAtIC+QPSAtEC0gL5A84C0QKqA/kDqgP6A/kDwwLFAsYCxgLFAvsDxQL8A/sD+wP8A/0DwwLHAv4D/wPGAvsD/wMABMYC+wMABP8D/AMBBAIEAwQEBAUEBgQHBAgEBAQIBAcECAQJBAYECQQIBAoEBAQKBAgECwQMBAoEDAQLBA0ECgQEBAsEDQQLBA4EDgQPBA0EEAQPBBEEDgQRBA8EEgQTBBQEEwQSBBUEFQQWBBMEFQQXBBYEFwQVBBgEGAQZBBcEGgQbBBwEHQQeBB8EGgQfBB4EHwQaBBwEHQQfBBwEIAQdBBwEAAMhBCIEAAMHAyEECAMBAwADxAMIAyMEIwQIAwADIwQAAyIEIwQgBMQDJATEAyAEJQQmBCQEJAQnBCUEJAQgBCcEJwQgBBwEGwQnBBwEuwOqA6QDpAMoBLsD0AO7AygEpAOpAygE0QMoBKkDqQOnA9ED0AMoBNEDuwO+A6oDvwMpBCoEvwPBAykEKQTBA8MDKwQpBMMDvwMqBL4DwwPCA8QDxAMkBMMDJAQmBMMDwwMmBCsEKQQrBCoEvgMqBCwE+gMsBBQEDgTOAvkDDgTFAs4CxQIOBAsE+QMRBA4EEQT5AxQE+gMUBPkDLAQSBBQEEgQsBCoEKgQVBBIEFQQqBCsELQQrBCYELQQYBCsEKwQYBBUELgQtBCYEBATFAgsELwQBBPwDxQIvBPwDLwTFAjAEAwQwBMUCxQIEBAME+gO+AywEqgO+A/oDpwOoA9ED9ALrAvIC9QL0AvYC9gL0AjEEMgQxBPQCMwQyBPQCJQM0BDUEJQM2BDcEJQM3BDQEOAQlAzUE8gIlAzgEOAQzBPIC9ALyAjMEOQTHAsYCxgIABDkEwwL+A8QCzALEAv4D/gM6BMwCOgQ7BMwCywLMAjsEyQLLAjsEygLJAjsEyALKAjsEYgPIAjsEOwRfA2IDYwNiA18DYANjA18DYQNgA18DXANhA18DXQNcA18DWwNaA18DWQNbA18DWQM8BFgDVwNYAzwEVgNXAzwEPAQ9BFYDVQNWAz0EVANVAz0ETwNUAz0EUgNPAz0EPQQ+BFIDUQNSAz4EUwNRAz4EZANTAz4EZQNkAz4EPgQ/BGUDZgNlAz8EZwNmAz8EaQNnAz8EaANpAz8EawNoAz8EagNrAz8EbANqAz8EbgNsAz8EPwRABG4DbwNuA0AEQARBBG8DcANvA0EEcQNwA0EEcgNxA0EEcwNyA0EEdANzA0EEdQN0A0EEdgN1A0EEQQRCBHYDeAN2A0IEQgRDBHgDeQN4A0MEegN5A0MEfAN6A0MEfQN8A0MEnQN9A0MEfwOdA0MEQwREBH8DfgN/A0QEgAN+A0QEgQOAA0QERARFBIEDggOBA0UEgwOCA0UEhAODA0UEhQOEA0UEhgOFA0UEiAOGA0UEhwOIA0UEiQOHA0UERQRGBIkD5AJHBOUCSARHBOQCRwRIBEkE5QJHBEkESQTbAuUCSgRJBEgESASrA0oEqwOuA0oErgOtA0oE8ALkAuMCqwPkAvAC5AKrA0gEuwPQA84DuwPOA80DzQPMA7sDuwPMA8sDywO8A7sDuQO6A7wDvAPJA7kDtgO5A8kDIQQHA0sEBwMGA0sEBgMFA0sETARLBAUDBQMEA0wEBAMDA0wEAwMCA0wEAQNMBAIDAQP+Ak0E/gL7Ak0E+wL9Ak0ETgRNBP0C/QL6Ak4E9QJOBPoCTwT1AvkC+QL4Ak8EUARPBPgC+AL3AlAE9wL2AlAE9gIxBFAEMQQyBFAENgRQBDIEMgQzBDYEMwQ4BDYEOAQ1BDYENQQ0BDYENAQ3BDYENgQlA1EEJQMnA1EEJwMmA1EEJgMoA1EEJANRBCgDJAMrA1IEKwMqA1IEKgMpA1IExQNSBCkDLQPFA8cDUwQsAy8DLwMxA1MEMQMwA1MEMAMyA1MEMgMzA1MEMwM0A1MEVARTBDQDNAM1A1QEVQRUBDUDVQRWBFcEWARXBFYEVgRZBFgEWQRaBFgEWwRYBFoEWgRcBFsEXARdBFsEXQReBFsEXwRbBF4EXgRgBF8EYQRfBGAEYARiBGEEYgRjBGEEIgQhBEsEIwQiBEsEIwRkBCAEHQQgBGQEHgQdBGQEZARlBB4EGgQeBGUEGwQaBGUEJwQbBGUEJQQnBGUEJgQlBGUEJgQtBC4EGAQtBBkEOQM8A2YENwM5A14EZgReBDkDNwNnBDUDNQNnBFUEVgRVBGcEVgRaBFkEYgRgBF4EaARjBGIEaQRjBGgEagRpBGsEawRpBGgEawRsBGoEbQRqBGwEbARuBG0EbgRvBHAEcQRwBG8EbwRyBHEEcwRxBHIEcwRyBHQEdQR0BHIEcgR2BHUEdwR1BHYEeAR3BHYEeQR2BNMD0wN6BHkE0wN7BHoEewTTA3wEfQTfA34EfgRsBH0EPAPlA30E5QPfA30E3wPlA+ID5QM8Az0DcgTTA3YE9AN8BNMD0wNvBNoDbwTTA3IE3wPaA28EbwR+BN8DfQRsBDwDbARrBDwDbAR+BG4EbwRuBH4EawRoBDwDZgQ8A2gEYgReBGgEXgRmBGgENwNWBGcEXgRdBDcDVgQ3A10EXARWBF0EVgRcBFoE2QPYA9wD3APbA94D1gPZA38EfwSABNYD1wPWA4AEgQTeA90D3QObA4EEmwOaA4EEkQOBBJoDmgOZA5EDmQOYA5EDmAOXA5EDlwOVA5EDlQOUA5EDlAOSA5EDkgOTA5EDkQOPA4IEjwOOA4IEjQOCBI4DjQOMA0YEjAOKA0YEigOJA0YEEQMeAx0DPgPmAz0DgwQ+A0EDQQNEA4MEgwSEBD4DhQQ+A4QEhQSGBOcD5wM+A4UE5gM+A+cDHQMeAxgDGAMeAxcDHgMVAxcDFAMVAx4DHgMVAxQDFgSHBBMEFAQTBIcEhwSIBBQEEQQUBIgEEAQRBIgEDAQNBA8EDASJBAoECQQKBIkEBAQHBAYEBQQEBAYEAwQFBAYEBgSKBAMEMAQDBIoELwQwBIoEigSRAi8EAQQvBJECAgQBBJEC/AMCBJEC/QP8A5EC+wP9A5ECkQI5BPsDAAT7AzkE1gLXAtgC2AKLBNYC2ALVAkkE1ALWAosE1QLfAkkEpQPUAosE3wLeAkkEpgOlA4sE3gLcAkkE3ALZAkkE2wJJBNkCqAPPA9EDsQOyA7QDsQNKBK8DrQOvA0oEYwRpBGEEcARtBG4EcQRzBIwEdASMBHMEdAR1BI0EdwSNBHUEeAR2BI4EdgR5BI4EeQR6BI4EjwSOBHoEegR7BI8EewR8BI8EfAT0A48EmwKPBPQD9AP1A5sC9QPzA5sC8wPVA5sC1QPSA5sC0gPUA5sCgASbAtQD1APXA4AE7wPkA+0D5APxA+0D7wMWA/AD9gPwAxYD8QPuA+0D9wP2AxYD7gPyA+0D+AP3AxYDEgP4AxYD7APqA5AE6gPnA5AERwNIA5EERgNHA5EESgORBEgDRQNGA5EESgNJAxkDRQOSBEQDSQMcAxkDgwREA5IEhASDBJIEhQSEBJIEhgSFBJIEhgSQBOcDkwSUBJUElgSXBJgEmQSYBJcEmgSZBJcElQSWBJgEmASTBJUEmwScBJ0EcAJxAp4EcAKeBJ8EoASfBJ4EoQSgBJ4EoASiBJ8EogSjBJ8EoAKeBHECpASeBKUEpgSlBJ4EngSgAqYEnwKmBKACoAJxAp8CnQKfAnECcQJwAp0CcAKfBJ0CnwSjBJ0CowSiBJ0CpwSVBKgElgSVBKcEpwSoBJYEqASXBJYEqQSqBJwEqwScBKoEnASsBJ0ErQSuBK8ErgSwBK8ErwSwBLEEsgSwBLMEtAS1BLMEtQSyBLMEtASzBLYEswSwBK4EtgSzBKQEpASzBLcEuAShBLcEngS3BKEEuQShBLgEoQS5BKAEmgRcAqAEugSgBLkEuwSgBLoEvAS7BLoEugS9BLwEvgSrBLsEvwSgBLsEuwSrBL8EvwSqBKAEqQSgBKoEmgSgBKkEqATABJcEwQSXBMAElwTBBMIEwwSXBMIElwTDBMQEXALFBKAEoATFBMYEmgSXBFwCxARcApcExwSiBKAExwSgBMgEoATGBMgEpAS3BJ4EtAS2BMkEygTLBMwEzAS0BMoEyQTKBLQEzQTMBMsEqgS/BKsEzgSrBL4EqwTPBJwEzwSrBNAEzgTQBKsE0QScBM8EnATRBNIE0gSsBJwEtATMBNMEtQS0BNMEzATNBNQEzQTLBNQEywTKBNQE1QTUBMoEygTJBNUEyQS2BNUEtgSkBNUEpQTVBKQEsASyBLUEsQSwBLUEtQTWBLEErwSxBNYE1gTXBK0ErQSvBNYEXAKdAscEogTHBJ0CxwTIBFwCyATGBFwCxgTFBFwCXALEBNgExATDBNgEwwTCBNgEwgTBBNgEwQTABNgElATYBMAEwASoBJQEqASVBJQEugS5BLgEvQS6BLgEuATZBL0EvAS9BNkEuwS8BNkE2gS4BLcEtwSzBNoE2QTbBLsEvgS7BNsE1wTaBLMEzgS+BNsEswSuBNcE0ATOBNsErgStBNcEzwTQBNsE2wSbBM8E0QTPBJsE0gTRBJsErATSBJsEnQSsBJsE3ATdBN4E3wTgBOEE4gTfBOEE4QTjBOIE5ATiBOME4wTlBOQE4gTkBOYE5wToBOYE6ATnBOkE4gTmBOgE6ATpBOoE6QTrBOoE3wToBN4E6gTeBOgE3wTiBOgE6gTrBOwE7QTuBO8E8ATuBO0E8QTyBPAE3ATwBPIE3ATuBPAE3gTqBNwE3ATsBO4E7ATcBOoE4wThBPME4wT0BOUE9QT2BOEE9QThBOAE9gT1BPcE8wThBPYE+AT3BPkE+AT2BPcE8wT2BPoE+gT7BPME8wT8BOME4wT8BP0E/AT+BP0E/gT/BAAFAAX9BP4E/QQABQEFAQUABf8E/QQBBQIFAwUCBQQFBAUFBQMF9ATjBAMF4wQCBQMF/QQCBeME9QTgBOEE9wT1BOEE4QT5BPcE7gTsBOsE7wTuBOsE5QT0BAMFAgUBBf8EBgX+BP8EAQUGBf8EBwUIBQkFCQUKBQcFCwUKBQkFBwUMBQ0FBwUKBQwFDgUMBQoFDAUPBQ0FDwUQBQ0FEAURBQ0FEgURBRAFEwUUBRUFDgUVBRQFCgUVBQ4FFQUWBRMFFwUYBRkFFQUXBRoFGwUaBRcFFwUZBRsFFgUVBRoFKwIWBRoFKwKUAhwFMAIcBZQCHAUwApQClAIdBRwFHgUcBR0FDAUOBRIFDwUMBRIFDwUSBRAFGAUKBQsFFQUKBRcFFwUKBRgFCwUJBRsFHwULBRsFGAUfBRsFGQUYBRsFGAULBR8FKwIgBSEFFgUrAiEFKwIiBSAFIwUkBSUFJQUmBSMFIwUiBSQFOQInBSMFKAUpBSoFKgUpBSsFLAUtBS4FLgUtBSsFLwUwBTEFMQUwBTIFMQUyBTMFLwUxBTMFLAUvBTMFNAU1BTYFNQU3BTYFNgU3BTgFNwU5BToFOQU7BToFPAU6BTsFOQU8BTsFOQU9BTwFPQU+BTwFPgU6BTwFOgU+BT8FNwU6BT8FQAU/BT4FQAVBBUIFQwVCBUEFQAVCBTcFPwVABTcFQgU4BTcFOAVCBUMFQwVBBUQFRQVDBUQFRgVDBUUFRQVHBUYFRgVHBUgFSAVJBUYFSQVKBUYFSwVGBUoFSwVMBU0FTgVNBUwFRgVLBU0FTQVPBUYFTQVOBVAFUAVPBU0FTwVRBUYFUQU4BUYFRgU4BUMFOAVRBTQFNAU2BTgFMwVSBSoFUwUqBVIFUQVUBTQFUwVSBVQFLAUzBS0FKgUrBS0FLQUzBSoFVAUjBVMFUwUjBScFKgVTBSgFUwVVBSgFVQVTBVYFJwVWBVMFIgUrAhwFIgUcBR4FHgVXBSIFVwUkBSIFUAUiBU8FUAUhBSIFTwUiBVEFIgUjBVEFUQUjBVQFIQUgBSIFEwUhBVAFIQUTBRYFEwVQBRQFWAVZBTMFWgVYBTMFUgUzBVkFMwUyBVoFWwVaBTIFMgUwBVsFVAVSBVwFXAVdBVQFNAVUBV0FNQU0BV0FNQVeBTcFOQU3BV4FXgU6BTkFOgU7BTkFOwVfBTkFYAVbBTAFJQUkBR0FJgUlBR0FJAVXBR0FHQVhBSYFIwUmBWEFVwUeBR0FOQIjBWEFJwU5AmEFYQViBScFVgUnBWIFVQVWBWIFKAVVBWIFKQUoBWIFKwUpBWIFYgVgBSsFLgUrBWAFLAUuBWAFLwUsBWAFMAUvBWAFUAVOBWMFTgVMBWMFZAVjBUwFFAVQBWMFTAVLBWQFSwVKBWQFSgVJBWQFZQVkBUkFSQVIBWUFFAUNBQ4FSAVHBWUFEgUOBQ0FRwVFBWUFEQUSBQ0FRQVEBWUFRAVBBWYFQQVABWYFQAU+BWYFZwVmBT4FXwVnBT4FPgU9BV8FPQU5BV8FaAVpBWoFawVqBWkFbAVpBW0FbAVtBW4FbAVvBWkFcAVpBW8FbwVxBXAFcAVxBXIFcAVyBWsFawVpBXAFcwVqBWsFagV0BWgFcgV1BXMFcwVrBXIFdgVzBXUFcwV3BXgFcwV4BXkFeQV6BXMFagVzBXoFdAV7BWgFewV8BWgFaAV8BX0FfQVpBWgFaQV9BW0FbQV9BX4FdwV/BXgFgAV/BXcFdwWBBYAFdwWCBYEFggV3BYMFhAWDBXcFhQWGBXYFdgWHBYUFhQWIBYkFigWJBYgFiAWLBYoFiwWMBY0FjgWMBYsFhwV2BYsFjgWLBXYFjwWOBXYFdQWPBXYFcwV2BXcFdgWEBXcFhAV2BYYFiwWIBYcFiAWFBYcFbwVsBW4FjgWPBXUFiwWJBYoFkAWRBbYCpgKQBbYCpwKmArYCkQWSBbYCkwW2ApIFlAWnArYClQWUBbYCtgKWBZUFlwWVBZYFkgWYBZMFmAWZBZMFmgWTBZkFmQWbBZoFmwWcBZoFnAWdBZoFnQWeBZoFngWfBZoFoAWaBZ8FnwWhBaAFoQWiBaAFogWjBaAFpAWgBaMFowWlBaQFpQWmBaQFpgWnBaQFqAWkBacFpwWpBagFqQWqBagFqgWrBagFrAWoBasFqwWtBawFrQWuBawFrgWvBawFsAWsBa8FrwWxBbAFsQWyBbAFsgWzBbAFswW0BbAFtQWwBbQFtAW2BbUFtgW3BbUFkAW4BZEFkgWRBbkFmwWZBZgFnAWYBZIFkAWmAqcCkAW6BbgFuwWRBbgFkgW5BZwFnAWbBZgFuQWdBZwFnQW5BZ4FuQWhBZ4FngWhBZ8FpwWqBakFqwWuBa0FswWxBa8FswWyBbEFvAW9Bb4FvwW+Bb0FvQXABb8FwAXBBb8FwgW/BcEFwQX5AcIF+QHDBcIFwwXEBcIFwwX5AcQFxAXFBcIFxQXGBcIFxgXHBcIFyAXCBccFyQXHBcYFxwXJBcgFyQXKBcgFygXLBcgFywXKBcwFywXMBcgFzQXIBcwFzAXOBc0FzgXMBbsFzgXPBc0FzwXQBc0F0AXRBc0FlgXNBdEF0QW4BZYFuAW6BZYFugWXBZYFlwW6BZUFlQW6BZAFlAWVBZAFkAWnApQFuwXPBc4FzAXKBbsFxQXBBcYFxQXEBfkBxQX5AcEFvAXSBb0FwAW9BdMFxgXBBckFwQXABckFyQXABcoFwAXTBcoF1AXKBdMFygXUBbsFrwXUBdMF0AXPBbsFuwXRBdAFkQW7BdQF0QW7BbgFuQWRBdQFuQXUBasFqwXUBa4F1AWvBa4FswWvBdMF0gXTBb0F0gW0BdMF0wW0BbMFtAW3BbYF0gW3BbQF0gXVBbcF1QXSBdYF1gXXBdUFowWiBaEFoQWlBaMFpQWnBaYFqwWqBacFqwWnBbkFuQWlBaEFuQWnBaUF0gW8Bb4FvgXYBdIF1gXSBdgF2AW1BdYF1wXWBbUF1QXXBbUFtwXVBbUF2QXaBdsF3AXZBdsF2wVYBNwFWgTcBVgEWARbBFoEXgRaBFsE3QXeBd8F4AXfBeEF4AXdBd8F4gXdBeAF4gXgBeEF4wXiBeQF4wXlBeYF5QXjBeQF5AXnBeUF6AXlBecF5QXoBekF6QXoBecF6gXpBecF6wXqBecF5gXrBecF5wXsBeYF7QXmBewF5gXqBesF5gXpBeoF5gXlBekF7QXuBe8F5gXtBfAF7wXwBe0F8AXxBeYF8QXyBeYF8gXzBeYF9AXmBfMF5gX0BeMF4wX1BeIF9QXjBfQF3QXiBfYF4gX1BfYF9wX2BfUF+AXdBfYF+QX6Bd0F3QX7BfkF+wXdBfgF/AX6BfkF3gXdBfoF3wXeBeEFOAHhBd4F3gX9BTgB/QX+BTgB/gX/BTgB/wX+Bf0FAAb/Bf0F/wUABjgBAAYBBjgBAQY2ATgBAQYzATYBAAYzAQEGMwEABgIGAgYABv0FAgYDBjMB+gUCBv0F/QXeBfoF9QUEBgUG9QUFBvcFBgYHBggG9gX3BQYGBgYIBvYFCAYHBgkGCQb2BQgGCgYLBgwGCgYNBrQAtAAOBgoGswAPBg4GCwYOBg8GDgYLBgoGCwYQBgwGEAYLBg8GEQYMBhAGEQYQBg8GEgYRBg8GEQYSBhMGFAYSBg8GFAYTBhIGDwYVBhQGFgYUBhUGFwYWBhUGFQYYBhcGGQYXBhgGGQYaBhsGGgYZBhgGGwYcBh0GHgYfBiAGIAYhBh4GHQYXBhsGGwYXBhkGFwYUBhYGFwYMBhQGFwYdBgwGFAYMBhMGEQYTBgwGCgYiBg0GDAYjBiIGDAYdBiQGHQYcBiEGDAYkBiMGCgYMBiIGIQYcBh4GMwEDBiUGMwE4ATYBAwYCBiUGJgYCBvoF+gX8BSYG/AX5BSYG+QX7BSYGJwYmBvsF+wX4BScG+AX2BScGKAYnBvYF9gUJBigG9QUpBgQG7AX1BfQFBQYEBikG9AXzBewF9wUFBikG8wXyBewFBgb3BSkGKQYqBgYGBwYGBioG8gXxBewFKgYIBgcG8QXwBewF8AXvBewFBwYoBgkG7wXuBewF7gXtBewFDga0ALMADQYiBisGIgYjBisGIwYkBisGJAYdBisGHQYhBiwGIQYgBiwGLQYsBiAGIAYfBi0GHwYeBi0GHAYtBh4GLgYvBjAGMQYyBi8GMgYxBjMGLwYyBjAGNAYwBjUGMAY2BjcGNgYwBjQGLgYwBjcGLwYuBjgGLwY5BjEGOQYzBjEGNwY6BjsGNwY8BjoGNwY9BjwGPgY8Bj0GNwY/Bj0GPwY3BjYGQAZBBkIGQQZABkMGQwZEBkEGRAZDBkUGRgZHBkUGRwZGBkgGSAZJBkcGSAZKBkkGSgZIBksGTAZLBkgGRQZNBkYGTQZFBkMGRgZNBkgGQwZABk0GTQZABkIGNgY0BkIGQgY0Bk0GNAZOBk0GTQZOBk8GTwZQBk0GUAZRBk0GUgZTBlQGUwZVBlQGVgZUBlUGVwZYBlYGWAZXBlkGWQZXBloGWwZAAkICQgJDAlsGXAZdBlkGQwJcBlsGXQZMBlkGTAZYBlkGVAZWBlgGTAZdBl4GQwJdBlwGXgZfBkwGVAZYBkwGUgZUBkwGTAZgBksGUgZMBlEGTAZIBk0GUQZMBk0GXwZeBmEGTAZfBmAGYAZfBmIGXwZhBmIGXgZBAmEGQQJeBl0GQQJdBkMCYwZkBmUGZgZlBmQGZwZoBmkGaQZqBmcGawYuBjcGNwZsBmsGbQZuBm8GbwZwBm0GcQZtBnAGcgZtBjcGcQZmBmgGcQZlBmYGNwY7BnIGcwY7BjoGOwZzBnIGdAZyBnUGcgZ0BnYGdgZtBnIGcQY3Bm0GcQZoBjcGZwZsBjcGZwY3BmgGOgY8BnMGdwZzBjwGPwY2BngGNgZCBngGQQZ4BkIGeAZ5Bj8GPQY/BnkGYgZhBnoGYAZiBnoGYQZBAnoGQQJ7BnoGSwZgBnoGSwZ8BkoGSQZKBnwGfAZ9BkkGRwZJBn0GRQZHBn0GRAZFBn0GPgY9BncGPAY+BncGfgZ/BoAGgQZ/Bn4GggaDBn8GgAZ/BoMGgwaEBoAGhQaGBoAGhwaABoYGiAaFBoAGhwaGBokGiQaKBocGiwaHBooGjAaLBooGiwaMBo0GjQaHBosGjAaOBo0GjwaNBo4GjgaQBo8GkQaPBpAGkgaPBpEGkgaNBo8GkgaTBo0GkwaSBpQGkwaHBo0GhwaTBpUGlgaXBpgGgAaYBpcGhwaZBpoGhwaVBpkGgAaHBpoGmgaYBoAGgAaXBn4GmwaBBn4GnAaBBpsGfgadBpsGngafBn4GfgafBqAGfgagBqEGogabBqMGmwadBqMGogakBpsGoQadBn4GpQamBoMCgwKnBqUGgwKSBqcGhwKSBoMCkgaHApQGqAanBpIGfwaBBqkGgQacBqoGfgaXBp4GiAaABqsGhAarBoAGhQaIBqsGhgaFBqsGiQaGBqsGigasBowGjgaMBqwGrAatBo4GkAaOBq0GkQaQBq0GkgaRBq0GkgauBqgGpwaoBq4GpQanBq4GpwalBq4GpQanBq4GpgalBq4GhAaDBq8GsAavBoMGcgZzBrEGdQZyBrEGsQZ0BnUGbgZtBnYGdgayBm4GbwZuBrIGcAZvBrIGcQZwBrIGZQZxBrIGsgazBmUGYwZlBrMGZAZjBrMGZgZkBrMGaAZmBrMGaQZoBrMGagZpBrMGZwZqBrMGswa0BmcGbAZnBrQGawZsBrQGLgZrBrQGOAYuBrQGLwY4BrQGOQYvBrQGtAa1BjkGMwY5BrUGUQZQBjUGUgZRBjUGUAZPBjUGUwZSBrYGVQZTBrYGtgZWAlUGVgZVBlYCVwZWBlYCWgZXBlYCWQZaBlYCXAZZBlYCWwZcBlYCQAJbBlYCTwZOBjUGTgY0BjUGNQYwBrUGMAYyBrUGMgYzBrUGewZBAnoGVQJ6BkECQQJDAlUCQwJCAlUCVgJVAkICQgJAAlYCggZ/BrcGtwawBoIGgwaCBrAGfwapBrcGqga3BqkGqQaBBqoGqgacBqQGnAabBqQGpAaiBrgGogajBrgGowadBrgGuQa4Bp0GnQahBrkGoQagBrkGuga5BqAGoAafBroGnwaeBroGlwa6Bp4GuwaXBpYGlgaYBrsGvAa7BpgGmAaaBrwGmgaZBrwGmQaVBrwGlQaTBrwGlAa8BpMGlAaHAokCgwKmBq4GgwKJAocCiAG9Br4Gvwa+Br0GvgaEAYgBigG9BogBiAGEAYYBgwG9BooBwAa9BoMBhwGJAYgBigGIAYkBdQFsAWsBagFxAXABagHBBnEBjgFnAWgBkAGOAcIGwgaRAZABkQHCBsMGxAaOAcUGjgHEBsIGxgbHBo4ByAbFBo4BxwbIBo4BjgHJBsYGyQaOAWgBygZoAWoBywYmAcwGJgEnAcwGzQbMBicBzQbLBswGywbOBiQBJAEmAcsGJAHOBs8G0AYkAc8GJAHQBtEGJAHRBtIGJAHSBtMG1AYkAdMGJAHVBpwB1AbVBiQB1QbWBpwB1wacAdYGvQbXBtgG2AbZBr0GvQacAdcGfQGcAcAGggHABoMBwAacAb0G2ga/Br0GvwbaBtsGvga/BtwG3AbdBr4G3gbfBr0G4AbhBuIG4AbaBuEG2gbgBuMG2gbjBuQG5AblBtoG5gbbBuUG2wbmBucG5wboBtsG6QbqBusG6QbsBu0G7gbtBuwG7wbuBuwG7AboBu8G8AbsBukG8QbhBtoG2wbaBuUG2wboBuwGvQbxBtoG8Qa9Bt8GvQbZBt4G8gbzBtwG3Aa/BvIGvwbbBvIG7AbyBtsGvgZ2AXgBdgG+BncB9Aa+BvUGvgb0BncB9AZ1AXcBbAF1AW8B9AZvAXUBbgFtAcoGygZ0AW4BdAHKBnMBbQFvAfQG9QbcBvMG3Ab1Bt0GvgbdBvUG9Ab1BvMG9AbKBm0Bygb0BvIGcwHKBnAB8wbyBvQGygbyBvAG9gbKBvAG8AbyBuwGeAGFAb4GvgaFAYQB9wbRBtAG+AbQBvkG0AbPBvkGzgb6Bs8G+QbPBvoG9gb7BsoGygb7BvwG/QZoAcoGaAH9Bv4Gygb8Bv0G/wZoAf4GaAH/BgAHyQZoAQAHcAHKBmoB6wbwBukG+Qb6BgEH+gbOBgEH+QbQBvgGzQYBB84GzgbLBs0G0AYCB/cG6AbnBgMH5wbmBgMHBAcDB+YG5gblBgQH5QbkBgQH5AbjBgQHBQcEB+MG4wbgBgUHAwcGB+gG7wboBgYH4AbiBgUH7gbvBgYH7QbuBgYHBgcHB+0G6QbtBgcHBwcIB+kG6gbpBggHCQfxBt8G3wbeBgkH8QYKB+EG4gbhBgoHCgcFB+IG3gbZBgkH2QbYBgkHCwcJB9gG2AbXBgsH1wbWBgsH1gbVBgsHnQGcAX0BfQHABp0BwAaCAZ0BngGdAYIBggGDAZ4BigGeAYMBhwGKAYkBnwGIAYYBhgGEAZ8BhQGfAYQBhQF4AaABeAF2AaEBogGhAXYBdgF3AaIBdwF1AaMBdQFrAaQBawFsAaQBbAFvAaQBbQGkAW8BcwFtAW4BbgF0AXMBcwFwAaUBcAFxAaUBcQHBBqUBpgGlAcEGwQZqAaYBDAemAWoBagFoAQwHpwEMB2gBJwEmAZoBzQYnAZoBnAEmASQBDQfDBsQGwgbEBsMGkQHDBpIBkgGpAZEBkAGRAakBqQGoAZABjgGQAagBZwGOAagBqAGnAWcBaAFnAacB1QbUBgsHDgcLB9QG1AbTBg4H0wbSBg4H0gbRBg4HAgcOB9EG0Qb3BgIHxAbFBg0HDwcNB8UGxQbIBg8HyAbHBg8HxwbGBg8HEAcPB8YG/Ab7BhEH/Qb8BhEHEQcSB/0G/gb9BhIH/wb+BhIHAAf/BhIHyQYABxIHxgbJBhIHEgcQB8YG9gbwBhMH8AbrBhMHEwcRB/YG+wb2BhEHCAcTB+sG6wbqBggHFAcVBxYHFAcXBxUHFAcYBxcHFQcZBxoHGgcZB2QEGQcbB2QEGgQeBBsHLQRlBBUHLQQlBGUEJgQlBC4ELQQXBxgEFwctBBUHGQcVB2UEGQdlBBoEGwcZBxoEJQQtBC4EHAfbBdoFHQceBx8HHwcgBx0HHwchByAHHwdiBGMEYgQfB2AE2gVaBBwHWgTaBdkF2QXcBVoEYAQfBx4HYAQeBxwHWgRgBBwHYARaBF4EGAQXByIHIgcZBBgEFwcYByIHIwciBxgHGAcUByMHFAcWByMHFQcaB2QEZAQjBxUHFgcVByMHLQQYBBkELQQmBC4EJgRlBCUEHgQaBGUEZQRkBB4EGwceBGQEYQQkB2MEHwdjBCQHIQcfByQHIAchByQHHQcgByQHHgcdByQHHAceByQH2wUcByQHYwRiBGEEYgRgBGEEXwRhBGAEYAReBF8EWwRfBF4E+AL3AiUHJQcmB/gCJgcnB/gCJwcoB/gCJgclBykHKQcnByYHJwcpByoHJwcqBysHLActBy4HLwctBzAHLgctBy8HMAcxBy8HLwcxBy4HMAcyBzEHMwcyBzAHNAcnAyYDNAcyBzMHNQcyBzQHKwcsBycHNgcnBywHNgcsBy4HMgc3By4HMgc1BzgHNAcmAzUHMgcuBzEHOQc6BygHOwcoBzoHKAc8BzkHPAcoBz0HJwc9BygHLgc+BzYHJwc/B0AHJwdABz0HLgdBBz4HLgdCB0EHQwdCBy4HRAdDBy4HRQdEBy4HRgc3BzIHRgdHB0gHSQdIB0cHRwdGBzIHSgdHBzIHRwdKB0kHSwdJB0oHSgdMB0sHTQdLB0wHTAdOB00HTAc4B04HTwdNB04HOAc1B04HTgc1B08HUAc6BzkHUQc7B1AHUgdRB1AHUAc5BzwHUAc8B1IHPAc9B1IHUwdSBz0HVAdTBz0HPQdAB1QHVQdUB0AHMgc4B0wHTAdKBzIHNwdFBy4HOgdQBzsHVgdXBycHPwcnB1cHVwdVBz8HQAc/B1UHWAdWBycHWQdYBycHJwc2B1kHWgdZBzYHWwdaBzYHNgc+B1sHXAdbBz4HPgdBB1wHXQdcB0EHQQdCB10HQgdDB10HXgddB0MHQwdEB14HXwdeB0QHYAdfB0QHRAdFB2AHYQdgB0UHRQc3B2EHYgdhBzcHYwdiBzcHZAdjBzcHNwdGB2QHSAdkB0YH9wL4AigHKAdQBPcCJQf3AlAEKQclB1AEKgcpB1AEUARlByoHKwcqB2UHLAcrB2UHZQdmBywHLQcsB2YHMActB2YHZgdnBzAHMwcwB2cHNAczB2cHJwM0B2cHJgMnA2cHZwdRBCYDNQcmA1EEUQRPBzUHaAdpB2oHawdsB20HawduB18DbgdvB3AHbwdXA3EHVANVA1cDTwNyB1IDcwd0B3IHawNoA3UHdQdqA2sDbANrA2oDbANqA3UHbAN2B28Ddwd4B3YHdgd5B3cHegd7B3wHewd4A3wHfAN9B3gDfAN6A30HfQN8A34HfgedA30DfweAB34HgAd/B34DgQeCB34DggeBB4MHgweEB4IHhQODB4YDgweBB4YDiAOGA4cDhwOGA4EHhwOBB4oDgQeFB4oDhQeBB4YHhweGB4EHkQOHB4gHiQeKB4gHiweMB40HiweNB44HjQePB44HjweNB5AHkQeSB5MHlAeVB5YHageWB20HageXB2gHmAeXB2oHbQeWB5kHlgeVB5kHbQeZB24HbQeYB2oHbQeaB5gHbQduB2sHbwdUA1cDVANyB08DVANzB3IHdQdnA3MHcwdUA28HcwdvB5kHdQdzB5kHbAN1B5kHdgdsA5kHmQebB3YHeQd2B5sHewd6B3kHewd/B3gDfwd7B3kHfwd+B3wDfgN/B4EHhweBB38HnAedB38HnQecB54HnQefB38HfweIB4cHnweIB38HoAeJB6EHogegB6EHowehB6QHoQeJB6QHiAefB4kHiQefB6QHkweUB5EHkQelB5IHkAeSB6UHlAeWB5EHjweQB6UHjgePB6UHiweOB6UHjAeLB6UHpQemB4wHpweRB5YHnAeMB6YHngecB6YHlgdqB6cHnQeeB6YHnwedB6YHpgeoB58HpAefB6gHowekB6gHagdpB6cHmweQB40HkAebB5IHkgebB5kHmQeTB5IHmQeUB5MHmQeVB5QHbwduB5kHmweNB38HjQecB38HnAeNB4wHfwd8A3gDeQebB38HawNsA0AEaANrA0AEbANvA0AEQQRABG8DdQdoA0AEQAQ+BHUHZwN1Bz4EbwN2B0EEeAdBBHYHcwdnAz4EeAd3B3oHdwd5B3oHdAdzBz4Ecgd0Bz4EUgNyBz4ETwNSAz4Eegd8B0IEPgQ9BE8DVANPAz0EfAd4A0IEQwRCBHgDVQNUAz0EfQdDBHgDVwNVAz0EPQQ8BFcDcQdXAzwEegN8A30HbwdxBzwEfAN9A30HRAR9B30DcAdvBzwEfQOdA0QEbgdwBzwEnQN+B0QEXwNuBzwEfgeAB0QEawdfAzwEgAd+A0QEfgOCB0QEbAdrBzwEbQdsBzwEggeEB0QERQREBIQHPASnB20HhAeDB0UEmgdtB6cHgweFA0UEmAeaB6cHhQOGA0UElweYB6cHhgOIA0UEiAOHA0UERgRFBIcDhwOKA0YEigOFB0YEhQeGB0YEhgeHB0YEqQdGBIcHhweRA6kHkQOIB6kHaAeXB6cHaQdoB6cHoQejB6gHogehB6gHoAeiB6gHqAepB6AHiQegB6kHigeJB6kHiAeKB6kHqgeYBJYEqwesB5sEmwStB6sHrgerB60HrweuB60HsAevB60HsAexB68HsgewB60HrQezB7IHtAeyB7MHtQe0B7MHtge1B7MHswe3B7YHuAe2B7cHuQe4B7cHuge5B7cHuwe6B7cHtwe8B7sHvQepBJoEsge1B7YHtAe1B7IHtge4B7IHugexB7kHsQe6B7sHuQexB7gHsge4B7AHsAe4B7EHrwexB64HqweuB7EHsQesB6sHrAexB74HqQS+B7EHnQS+B6kEmgSpBL8HwAeWBMEHwAfBB7sHvwe7B8EHvwexB7sHsQe/B6kErAe+B5sEwge9B5oEmgS/B8IHnQSpBJwEvwfBB8IHwwfCB8EHmATDB8EHwQeWBJgEvgedBJwEnASbBL4HwAe7B7wHvAeqB8AHlgTAB6oHxAfFB8YHxgfHB8QHxQfIB8YHyAfFB8QHxwfGB8kHxAfJB8gHyAfJB8YHyQfEB8cHygfLB8wHywfNB8wHzgfMB80HzwfOB80H0AfKB8wH0QfSB9MH1AfRB9MH1QfUB9MH9wTWB9cH1gfOB88HzgfWB9gH2AfMB84H2AfZB9oH2wfaB9wH2gfZB9wH2Af3BNkH9wTYB9YH1wfWB90HzwfdB9YH1wfdB94H3gfdB98H3gfgB9cH3gffB+EH4QfiB94H4gfhB+MH5AfjB+EH4wfkB+UH5gfbB9wH8ATcBOwE7gTwBOwE5wfsBN4E3ATeBOwE5wfjB+wE7ATjB+4E7wTwBO4E6AfwBO8E8AToB+kH6QfqB/AE3ATwBOoH6gfrB9wE3gTcBOsH6wfsB+0H6wfuB+wH7gfvB+wH7QfeBOsH3gTtB+cH7QfwB+cH5wfgB+IH4AfnB/AH7AfcB/AH8AftB+wH7wfxB+wH8QfyB/MH7wf0B/EH8gfxB/QH9Af1B/IH9gf0B+8H9Af3B/UH4AfwB/cE4Af3BNcH3AfsB/gH8Qf4B+wH9wTwB9wH3AfZB/cE+QfuB+sH9gfvB+4H9gfuB/kH0wf2B/kH6wfqB/kH+Qf6B9MH0wf4B/EH8Qf2B9MH0wfSB9AH0wfcB/gH0wfQB8wHzAf7B9MH+wfcB9MH/AfcB/sHzAfYB/sH/Af7B9gH2AfaB/wH3gfiB+AH5wfiB+MH7gTjB+8E/QfcB/wH8QfzB/4H/wf2B/4H/gf2B/EH3Af9B+YH9gf/B/cH9gf3B/QH5QcACOMH7wTjBwAI6AfvBAAI6gfpB+gH+gf5B+oH0wf6B+oH6gfVB9MH5gcBCNsH2gfbBwEIWAVaBTMFMgUzBVoFWgUCCDIFVAUDCDUFBAg1BQUIMwUyBQYIBggzBQcIBwgzBQYIBwgICDMFAwgJCAgICAgKCAMICwgHCDMFCwgzBQYICwgGCAwIBwgLCAwIBwgMCAgICAgMCAoIAggNCAwIDAgGCAIIBggyBQIINQUOCDcFDgg1BQQIDwgOCAQIBAgQCA8IEAgECBEIEggRCAQIEwgSCAQIEggTCBQIEQgSCBQIFAhfBREIEwgVCBQIFQgTCAQIFQgFCBQIBAgFCBUIBQgWCBQIFggXCBQIFwgWCBgIGAgWCAUIFwgZCBQIGggUCBkIGQgbCBoIGwgcCBoIHAgdCBoIHQgeCBoIHggfCBoIHwggCBoIIQggCB8IIAgiCBoIIggjCBoIIwgkCBoIJQgaCCQIIgggCCQIJggnCCQIJAgnCCUIJwgoCCUIKAgpCCUIKAgqCCkIDQglCCkIKQgKCA0ICggMCA0IKAgnCCoIJwgmCCoIGwgZCCYIKggmCBkIKggZCAoIKQgqCAoICggYCAMIAwgYCDUFBQg1BRgIGwgdCBwIHQgbCCsIKwgeCB0IGwgmCCsIKwgfCB4IHwgrCCEIIQgrCCAIJAggCCsIJggkCCsIGQgXCBgIGAgKCBkIOQU3BQ4IDggPCF8FDwgQCF8FEAgRCF8FIwgiCCQIVAUsCAMIXgU1BTcFCQgDCCwICAgJCCwILAhZBQgINwU5BV4FOwVeBTkFMwUICFkFXwU7BTkFOQUOCF8FWQVYBTMFLQguCC8ILwgwCC0ILwgxCDAIMAgyCC0IMwgyCDAILwgzCDAILwgwCDEIMwgvCC4IMggzCC4ILggtCDIINAg1CDYINgg3CDQINQg4CDYIOQg2CDgIOgg7CDwIPQg+CHgFPQg/CD4IPgg/CEAIPwhBCDYINwg2CEEIPwg9CEEIQQg9CDcIQgg3CD0IPQhDCEIIQwg9CEQIQghDCEUIeAVECD0IeAVGCEQIRAhGCEMIRQhDCEYIQAhHCEgIRwhACEkIaAV7BX0FSgh6BWgFSghoBWwFSwhKCGwFRghKCEsISwhFCEYIRgh4BXoFTAh6BXgFTQh6BUwITghPCE0ITwh6BU0IegVPCFAIUAhoBXoFUAh7BWgFewVQCH0FfQVQCFEIUQhSCH0FUghuBX0FaAV9BW4FbgVtBWgFbAVoBW0FbQVuBWwFegVKCEYIUwhNCFQIVAhVCFMIVQhWCFMIUwhOCE0ITQhXCFgIVAhNCFgITwhZCFAIWQhPCFoITwhOCFoIWghOCFMIWQhaCFsIOwg6CFsIWwhaCFMIeAVICE0ISAh4BT4IPghACEgIXAhdCFcIVwhNCFsIVwhbCFwIUwhcCFsIXgg7CFsIOQheCFsISAhbCE0INgg5CFsINghbCEgINghICF8INghACD8IQAg2CF8IWwg6CFkIWQhgCFAIYAhRCFAITAh4BU0IYQhiCGwFSwhsBWIIYghjCEsIYwhkCEsIZAhlCEsIRQhLCGUIbAVuBWEIXwhICEcIRwhmCF8IZwhYCFcIXQhnCFcIXQhcCFYIXAhTCFYIUghhCG4FZQhCCEUIUghRCGAIYAhZCGgIWQg6CGgIPAhoCDoIXwhJCEAIaQhqCGsIaghsCGsIbQhrCGwIbQhuCG8IbghwCG8IcAhxCG8IcQhwCHIIcAhuCHMIbghtCHQIbgh0CHMIcwh0CHUIdQh2CHMIcQhyCG8IcghwCHMIcghzCG8Icwh3CG8IeAhvCHcIdwjSBXgI0gV2CHgIdgh1CHgI0gV3CHYItQV4CHUIdQh0CLUFdAh5CLUFdAhtCHkIeQjVBbUFegh5CG0IeQh6CNUF1QV6CLUFewi1BXoIegi3BXsItwV8CHsItwV6CHwIfAh9CHsIfQh+CHsIfgh/CHsIgAh7CH8IfwiBCIAIggiBCH8IgQiDCIAIhAiACIMIgwiFCIQIhQiGCIQIhgiHCIQIhwiICIQIiQiECIgIiAiKCIkIigiLCIkIiwiMCIkIjAiNCIkIjQiOCIkIjgiPCIkIkAiJCI8IjwiRCJAIkQiSCJAIkgiTCJAIoAWQCJMIkwijBaAFowWUCKAFlAiVCKAFlgigBZUIlQiXCJYIlwiYCJYIlwiZCJgImAiaCJYImgidBZYInQWbCJYInQWaCJsImwicCJYInQiWCJwInAieCJ0IngifCJ0InwigCJ0InwihCKAIoAihCJ0IoQiiCJ0IogijCJ0IpAidCKMIowiZCKQImQilCKQIpgikCKUIpQinCKYIqAimCKcIqQiqCKgIqwioCKoIrAirCK0IrQiuCKwIrgivCKwIrwiwCKwIsAixCKwIsgisCLEIsQizCLIIswi0CLIItAi1CLIItQi0CLMItQi2CLIIswi2CLUItwiyCLYItgizCLcIuAi5CLoIuwhsCGoIbAi7CG0IuwhqCGkIaQi4CLsIvAi7CLgIvAiCCLsIuwh9CHwIuwh8CG0Iggi8CL0IeghtCHwIfgh9CLsIuwh/CH4Ifwi7CIIIggiDCIEIgwiCCIUIhgiFCIIIggiHCIYIhwiCCIgIigiCCIsIjAiLCIIIiAiCCIoIjQiMCIIIggiOCI0IkQiPCL4IkgiRCL4ImQijBZMImQiUCKMFlAiZCJUIlQiZCJcImQiaCJgImQifCJoImgifCJsImwieCJwImwifCJ4InwiiCKEIowiiCJ8InwiZCKMIqQioCKcIqQirCKoIsAivCL0IsQiwCL0IvQivCK4IvQiuCK0IqQinCKsIvQitCKsIvgirCKcIvQizCLEIqwi+CL0IpwilCL4ImQiTCKUIvgilCJMItwizCL0Ivwi3CLoIuAi6CLwIugi9CLwIugi3CL0IvgiCCL0Iggi+CI4Ijgi+CI8IkwiSCL4IaQjACMEIwghpCMEIaQjCCLgIcwh2CHcIwwjECMUIxAjDCGUAxAjGCMUIZgBlAMMIxAhlAGYAwwhjAGYAxgjECGgAZgBoAMQIxgjHCMUIYwBpAGYAxwjICMUIaABmAGkAyQjFCMgIyAjKCMkIywhoAGkAaQBuAMsIygjMCMkIbwDLCG4AzAjNCMkIbgDOCG8AzQjPCMkIzwjQCMkI0QhvAM4IVADRCM4I0AjSCMkIzgjTCFQA0wjOCFQAyQjSCNQI1AjVCMkI0gjQCNQIzwjUCNAI1AjPCM0I1gjNCMwIygjWCMwIxwjGCGgAxwhoANYI1ghoAMsIwgBUAM4IzggQAcIAwgAQAdcI2AjXCBAB2QjaCNsI1AjZCNUI2QjUCNoI2AjbCNoI2AjaCNQIzQjWCNQIyAjWCMoIxwjWCMgIbwDWCMsIbwDRCNYI1AjWCNcI1wjYCNQIwgDXCFQAVADWCNEI1ghUANcIJwAhANwI3QjcCCEA3AjdCCEAIQDuANwIFgHcCO4A7gDeCBYB3wgWAd4I4AjfCN4I4QjgCOII3gjiCOAI4wjhCOII4wjiCOQI4gjlCOQI5gjkCOUIJwDnCOUI5QjnCOYI5wjoCOYI6AjpCOYILQDmCOkI5ggtAL0BLQDqCL0B3Ai9AeoI6ggtAOkI6ggnANwI6gjpCOgIJwDoCOcIJwDqCOgIJwDuACEAJwDlCOIIJwDiCN4IJwDeCO4A6wjsCO0I7AjuCO0I7gjvCO0I8AjrCO0I7wjxCO0I8gjwCO0I8wjyCO0I8Qj0CO0I9QjtCPQI9gjzCO0I7QgVAfYI9wj2CBUB9Aj4CPUI+Qj3CBUB+Aj6CPUIzQD5CBUB+gj7CPUIFQHoAM0A+wj8CPUI/Aj9CPUIyQD+COgAyADJAOgA6AAUAcgA/wj1CP0I/QgACf8IAAkBCf8IAgnIABQBAQkDCf8IBAkCCRQBAwkFCf8IBgkECRQBBQkHCf8IFAEICQYJBwkJCf8IxwAGCQgJCQkKCf8ICwnHAAgJCgkMCf8IDAkNCf8IDgkLCQgJDQkPCf8IEAn/CA8JDwkRCRAJEgkOCQgJEQkTCRAJEwkUCRAJFAkVCRAJFQkWCRAJ+AAQCRYJFgkXCfgAFwkYCfgAHQH4ABkJGQkPAR0BDwEaCR0BGwn4ABgJGgkNAR0BHAEdAQ0B+AAbCRkJDQH0ABwB9AAcCRwBHAkdCRwBHQkeCRwBHwkcAR4JHgnzAB8JHgkgCfMA8wAhCR8JIgkfCSEJ8wAjCSEJIgkhCSMJIAkeCR0JHQkcCSAJGgkPARkJGwkYCRcJGQkbCRoJEwkWCRUJEwkVCRQJFgkTCREJDQkRCQ8JBwkKCQkJ/Aj7CPoI7wj4CPQI9AjxCO8I7wjuCPII7AjyCO4I7AjrCPAI8gjsCPAI7wjzCPYI8gjzCO8IAgkECSQJBAkGCSQJJQkGCccAJAkGCSUJJQnHAAsJDgkmCQsJJQkLCSYJDgknCSYJDgkSCScJKAknCRIJEgkpCSgJJwkoCSYJJQkmCSgJKgkoCSkJKgkrCSgJKQksCSoJLQkqCSwJKgktCS4JLwkwCTEJLwkxCS0JLQkyCS8JMwkvCTIJNAkzCTIJMgk1CTQJNgk0CTUJNwk2CTUJNQk4CTcJOQk3CTgJOQk6CTcJOwk5CTgJIAk8CTsJOwk9CSAJPgkgCT0JIgk+CT0JIgkjCT4J8wA+CSMJ8wAgCT4JPAkgCT8JPwk7CTwJPwk5CTsJOQk/CToJOgk/CUAJQAk3CToJQQk2CTcJNwlACUEJQQk0CTYJMwk0CUEJLwkzCUEJQQlCCS8JIAkcCfQAFwkWCRsJQwn0AA0B9ABDCSAJGgkbCQ0BGwlDCQ0BQAk/CUEJQwlBCT8JMAkvCUIJQglECTAJLQkxCTAJMAkuCS0JLgkwCUQJQQlECUIJQQlDCUQJPwkgCUMJLgkrCSoJKwkuCUQJKwklCSgJRAklCSsJJQlECSQJRAlDCSQJJAlDCRsJFgkNCRsJAwlFCRsJGwlFCSQJyQAkCUUJJAnIAAIJzQBFCfkI9wj5CEUJ6ABFCc0A7wj2CPcI/QgBCQAJRQkBCf0IAwkBCUUJBwkFCQMJCgkHCQwJDQkMCQcJGwkNCQcJGwkHCQMJyQBFCf4IJAnJAMgA6AD+CEUJ9wj4CO8I/AhFCf0I/Aj6CEUJ+gj3CEUJ+gj4CPcIEQkNCRYJRgnPB0cJSAlJCUoJ0QfUB0sJSAnUB9UHTAlLCdQHTAlNCUsJywfKB04JTAlOCcoHTglMCc8H3QfPB0YJTwlHCVAJSglRCUgJ1AdICVEJUQlMCdQHUQlQCUwJzwdQCUcJUAnPB0wJUglTCVQJVQlSCVQJUwlWCVQJVwlVCVQJWAlXCVQJ0wRZCQQCWglbCVwJWwldCVYJ0wQEAl4JWQlcCQQCXgkEAlwJXglfCWAJYQlfCV4JXwlhCWAJYQliCWAJYgljCWQJYwllCWQJZAllCWMJZQlkCWYJZQlmCWQJZwlkCWYJZgloCWcJaAlpCWcJaQlqCWcJaglrCWcJVAlnCWsJawlYCVQJWAlrCVcJUglVCVMJUwlVCVcJVwlWCVMJVglrCVsJVglXCWsJawlqCVsJWwlqCWkJYQlbCWkJaAlhCWkJYglkCWMJYglmCWQJZgliCWEJaAlmCWEJYQleCVsJXAlbCV4JNQhsCTQIbQluCTgIaAhvCXAJaAhxCW8JcglwCW8JbwlzCXIJcglzCXQJbwl1CXMJdgl1CW8JNwhCCHcJeAk3CGwJNwh5CWwJNwh3CXkJdwl6CXkJegl3CW4JbAl5CXoJNAhsCXoJNQg0CHoJegltCTUIbgltCXoJXghuCXcJdwk7CF4IOwh3CTwIewk8CHcJdwlxCXsJdwlvCXEJdglvCXcJfAl9CX4Jfgl/CXwJfQmACX4JfAmBCX0JgAmCCX4JggmDCX4JhAl+CYMJgwmFCYQJhgl8CX8JfwmxAoYJhQmHCYQJiAmGCbECiQmICbEChAmKCYsJigmMCYsJjQmJCbECjAmOCYsJjgmPCYsJjwmQCYsJkAmRCZIJkQmTCZIJlAmSCZMJkwmVCZQJlgmUCZUJlQmTCZQJlQmUCZcJlwmWCZUJmAmXCZQJlAmTCZgJkgmYCZMJkQmSCZMJmQmSCZEJkQmQCZkJjwmZCZAJigmOCYwJmgmKCYQJhAmHCZoJhwmFCZoJmgmFCZsJhQmDCZsJfQmCCYAJfAmcCYEJfQmBCZwJnAl8CYYJnAmGCYgJnQmeCZ8JjQmICYkJmwmcCYgJfQmcCYIJgwmCCZwJnAmbCYMJigmPCY4JmQmgCZIJmAmSCaAJmQmhCaAJlwmYCaAJlwmgCaEJlgmXCaIJoQmiCZcJlgmiCaMJogmkCaMJoQmkCaIJpAmlCaMJpQmmCaMJoQmlCaQJoQmmCaUJpgmhCacJpgmoCaMJqAmmCacJqQmjCagJqAmqCakJqgmrCakJqgmsCasJqQmtCQgFqwmtCakJCAWuAq4JrwmuCa4CCAWvCa4CrwkIBbAJsQmwCbIJsgmdCbMJnQmyCbQJngmdCYoJnQm0CYoJsAkIBbIJtAmyCQgFtQmKCbQJjQmeCYoJjQmbCYgJmwmNCZoJmgmNCYoJjwmKCZkJqwm0CQgFqwkIBa0JtQm0CawJtAmrCawJoQmZCbYJoQm3CacJtwmhCbYJuAmnCbcJtQmnCbgJpwm1CagJqgmoCbUJrAmqCbUJtwm1CbgJmQm3CbYJmQm1CbcJmQmKCbUJuQm6CbsJvAm9Cb4Jugm8CbsJvwnACb0JwQm5CcIJwwnACb8JvQnACb4JvgnECbwJwwnBCcAJuQnFCcIJuQm7CcUJwQnCCcAJuwnGCcUJuwm8CcYJvAnECcYJxQnHCcIJxQnGCccJwAnICb4JxAm+CckJvgnICcoJwgnHCcsJvgnKCckJwAnCCcwJwgnLCc0JxAnOCcYJxAnJCc4JwAnMCcgJwgnNCcwJyAnMCcoJxwnGCc8JxwnPCcsJxgnOCc8JygnQCckJzwnOCdEJyQnQCc4JzAnNCdIJywnTCc0JywnPCdMJzgnQCdEJzwnUCdMJzwnRCdQJ0AnVCdEJygnWCdAJzAnSCcoJ0QnVCdQJ0AnWCdUJygnSCdYJzQnTCdIJuQnBCcMJuQm8CboJuQm9CbwJuQm/Cb0JuQnDCb8J0gnTCdQJ0gnUCdUJ0gnVCdYJ1wnYCdkJ2gnXCdkJ2wncCd0J2gnZCd4J2wndCdoJ3wnbCdoJ4AnfCdoJ4QngCdoJ4QnaCd4J4gnhCd4J4wniCd4J5AnlCeYJ5wnoCekJ5AnmCeoJ5wnpCesJ7AnkCeoJ6gnnCesJ6gnrCe0J6gntCe4J6gnuCe8J7AnqCe8J7AnvCfAJ3gnZCewJ2QnkCewJ2QnYCeQJ2AnlCeQJ2AnXCeUJ1wnmCeUJ1wnaCeYJ2gnqCeYJ2gndCeoJ3QnnCeoJ3QnoCecJ3QnxCegJ3QncCfEJ8QncCegJ3AnpCegJ3AnbCekJ2wnrCekJ2wnyCesJ2wnfCfIJ8gntCesJ3wntCfIJ3wngCe0J4AnuCe0J4AnhCe4J4QniCe4J4gnvCe4J4gnjCe8J4wnwCe8J4wneCfAJ3gnsCfAJ8wn0CfUJ9gn3CfgJ+Qn6CfYJ9Qn7CfkJ+Qn2CfgJ8wn1CfkJ/AnzCfkJ/Qn8CfkJ/Qn5CfgJ/gn9CfgJ/wn+CfgJAAoBCgIKAwoECgUKBgoACgIKAgoDCgUKAgoFCgcKAgoHCggKBgoCCggKBgoICgkKBgoJCgoK+An3CQsK9wkGCgsK9wkACgYK9wn2CQAK9gkMCgAKDAoBCgAK9gn6CQwK+gkBCgwK+gn5CQEK+QkCCgEK+QkNCgIK+Qn7CQ0KDQr7CQIK+wkOCgIKDgoDCgIK+wn1CQ4K9QkDCg4K9Qn0CQMK9AkECgMK9AnzCQQK8wkPCgQKDwoFCgQK8wn8CQ8K/AkFCg8K/AkHCgUK/An9CQcK/QkICgcK/Qn+CQgK/gkJCggK/gn/CQkK/wkKCgkK/wn4CQoK+AkLCgoKCwoGCgoKEAoRChIKEAoSChMKFAoVChYKFwoYChQKGQoaChcKEAoTChkKFwoUChYKGQoXChYKGQoWChAKGwocCh0KHgobCh0KHwogCiEKIgojCiQKJQofCiEKIQomCicKJwoiCiQKJQohCicKJQonCiQKKAolCiQKJAoeCh0KHQooCiQKEgoRChsKEQocChsKEAopChEKEQopChwKKQodChwKKQoQCh0KHQoQCigKEAoqCigKKgolCigKEAoWCioKKgoWCiUKFgorCiUKKwofCiUKFgosCisKKwosCh8KLAogCh8KLAoVCiAKFgoVCiwKFQotCiAKLQohCiAKFQoUCi0KFAohCi0KFAomCiEKFAoYCiYKGAouCiYKGAoXCi4KLgonCiYKLgoXCicKFwoiCicKFwoaCiIKGgojCiIKGgokCiMKGgoZCiQKGQoTCiQKEwoeCiQKEwoSCh4KEgobCh4KLwowCjEKMQoyCi8KMwo0CjUKNQo2CjMKLwoyCjUKMgo2CjUKMQozCjIKMgozCjYKMQowCjMKMAo0CjMKMAovCjQKLwo1CjQKNwo4CjkKOQo6CjcKOwo8Cj0KPQo+CjsKNwo6Cj0KOgo+Cj0KOgo5Cj4KOQo7Cj4KOQo4CjsKOAo8CjsKOAo3CjwKNwo9CjwKPwpACkEKQQpCCj8KQwpECkUKRQpGCkMKPwpCCkUKQgpGCkUKQgpBCkYKQQpDCkYKQQpACkMKQApECkMKQAo/CkQKPwpFCkQKRwpICkkKSQpKCkcKSwpMCk0KTQpOCksKRwpKCk0KSgpOCk0KSgpJCk4KSQpLCk4KSQpICksKSApMCksKSApHCkwKRwpNCkwKTwpQClEKUQpSCk8KUwpUClUKVQpWClMKTwpSClUKUgpWClUKUgpRClYKUQpTClYKUQpQClMKUApUClMKUApPClQKTwpVClQKVwpYClkKWgpZClgKWwpcCl0KXgpdClwKWgpYCl0KXgpaCl0KXApZCloKXApaCl4KVwpZClwKWwpXClwKXQpYClcKXQpXClsKXwpgCmEKYgphCmAKYwpkCmUKZgplCmQKZgpiCmAKZgpgCmUKYQpiCmYKZAphCmYKXwphCmQKYwpfCmQKYApfCmMKZQpgCmMKZwpoCmkKagppCmgKawpsCm0KbgptCmwKagpoCm0KbgpqCm0KaQpqCm4KbAppCm4KZwppCmwKawpnCmwKaApnCmsKbQpoCmsKbwpwCnEKcgpzCm8KbwpxCnIKdAp1CnYKdgp3CngKeAp0CnYKbwpzCnYKcwp3CnYKcgp5CnMKcwp5CncKeQp4CncKcgpxCnkKcQp0CnkKeQp0CngKcQpwCnQKcAp1CnQKcApvCnUKbwp2CnUKegp7CnwKfQp+CnoKegp8Cn0KfwqACoEKgQqCCoMKgwp/CoEKegp+CoEKfgqCCoEKfQqECn4KfgqECoIKhAqDCoIKfQp8CoQKfAp/CoQKhAp/CoMKfAp7Cn8KewqACn8Kewp6CoAKegqBCoAKhQqGCocKiAqJCoUKhQqHCogKigqLCowKjAqNCo4KjgqKCowKhQqJCowKiQqNCowKiAqPCokKiQqPCo0KjwqOCo0KiAqHCo8KhwqKCo8KjwqKCo4KhwqGCooKhgqLCooKhgqFCosKhQqMCosKkAqRCpIKkwqUCpAKkAqSCpMKlQqWCpcKlwqYCpkKmQqVCpcKkAqUCpcKlAqYCpcKkwqaCpQKlAqaCpgKmgqZCpgKkwqSCpoKkgqVCpoKmgqVCpkKkgqRCpUKkQqWCpUKkQqQCpYKkAqXCpYKmwqcCp0KngqfCpsKmwqdCp4KoAqhCqIKogqjCqQKpAqgCqIKmwqfCqIKnwqjCqIKngqlCp8KnwqlCqMKpQqkCqMKngqdCqUKnQqgCqUKpQqgCqQKnQqcCqAKnAqhCqAKnAqbCqEKmwqiCqEKpgqnCqgKqQqqCqYKpgqoCqkKqwqsCq0KrQquCq8KrwqrCq0KpgqqCq0KqgquCq0KqQqwCqoKqgqwCq4KsAqvCq4KqQqoCrAKqAqrCrAKsAqrCq8KqAqnCqsKpwqsCqsKpwqmCqwKpgqtCqwKsQqyCrMKtAq1CrEKsQqzCrQKtgq3CrgKuAq5CroKugq2CrgKsQq1CrgKtQq5CrgKtAq7CrUKtQq7CrkKuwq6CrkKtAqzCrsKswq2CrsKuwq2CroKswqyCrYKsgq3CrYKsgqxCrcKsQq4CrcKvAq9Cr4Kvgq/CrwKwArBCsIKwgrDCsAKvAq/CsIKvwrDCsIKvwq+CsMKvgrACsMKvgq9CsAKvQrBCsAKvQq8CsEKvArCCsEKxArFCsYKxwrECsYKyArJCsoKyArKCssKyArLCswKxgrFCs0KzQrFCs4KxQrJCs4KzgrJCsgKxArPCsUKxQrPCskKzwrKCskKzwrQCsoKxArRCs8K0ArLCsoKxArHCtEKzwrRCtAK0QrSCtAK0ArSCssK0QrTCtIK0QrHCtMK0grMCssK0wrMCtIKxwrUCtMK0wrUCswKxwrVCtQKxwrGCtUK1ArWCswK1ArVCtYK1grICswKxgrNCtUK1QrNCtYKzQrOCtYK1grOCsgK1wrYCtkK1wrZCtoK2QrYCtsK2grcCt0K2grbCtwK2grZCtsK2wrYCt4K2ArfCt4K2ArgCuEK3QriCuAK3QrcCuIK2wreCtwK3grfCtwK3wrhCuMK3wrYCuEK3wrjCtwK4wrhCuQK4wrkCtwK4ArlCuEK3ArhCuYK3ArkCuEK4AriCuUK4grcCuYK4QrnCuYK5wrhCugK4QrpCugK5wroCuYK6ArpCuoK5groCuoK6grpCusK4QrlCukK4grmCuUK6grrCuYK6wrpCuwK6wrsCuYK7ArpCu0K5gruCuUK5grsCu8K7ArtCu8K7QrpCvAK5QrxCukK7QrwCu8K8ArpCvIK5QruCvEK8AryCu8K8grpCvMK6Qr0CvMK5grvCu4K7wryCvMK8wr0CvUK8wr1Cu8K9Qr0CvYK7wr3Cu4K9Qr2Cu8K9gr0CvgK6QrxCvQK7wr4CvcK7wr2CvgK+Ar0CvkK+Ar5CvcK+Qr0CvoK9ArxCvsK9wr8Cu4K+Qr6CvcK+gr0Cv0K9wr9CvwK9wr6Cv0K/Qr0Cv4K/Qr+CvwK/gr0Cv8K7goAC/EK7gr8CgAL/gr/CvwK/wr0CgEL9AoCCwEL9Ar7CgIL8QoAC/sK/woBC/wKAQsCC/wK4ArYCtcK4AraCt0K4ArXCtoK+woAC/wK+wr8CgILAwsECwULBgsHCwMLCAsJCwYLAwsFCwgLCAsGCwMLCgsLCwwLDAsNCw4LDgsPCxALEAsKCwwLDAsOCxALAwsHCwwLBwsNCwwLBwsGCw0LBgsOCw0LBgsJCw4LCQsPCw4LCQsICw8LCAsQCw8LCAsFCxALBQsKCxALBQsECwoLBAsLCwoLBAsDCwsLAwsMCwsLEQsSCxMLFAsVCxELFgsXCxQLEQsTCxYLFgsUCxELGAsZCxoLGgsbCxwLHAsdCx4LHgsYCxoLGgscCx4LEQsVCxoLFQsbCxoLFQsUCxsLFAscCxsLFAsXCxwLFwsdCxwLFwsWCx0LFgseCx0LFgsTCx4LEwsYCx4LEwsSCxgLEgsZCxgLEgsRCxkLEQsaCxkLHwsgCyELIQsiCx8LIwskCyULJQsmCyMLHwsiCyULIgsmCyULIgshCyYLIQsjCyYLIQsgCyMLIAskCyMLIAsfCyQLHwslCyQLJwsoCykLKQsqCycLKwssCy0LLQsuCysLJwsqCy0LKgsuCy0LKgspCy4LKQsrCy4LKQsoCysLKAssCysLKAsnCywLJwstCywLLwswCzELMAsyCzELMQsyCzMLMgs0CzMLMws0CzULNAs2CzULNQs2CzcLNgs4CzcLNws4CzkLOAs6CzkLOQs6CzsLOgs8CzsLOws8Cz0LPAs+Cz0LPQs+Cz8LPgtACz8LPwtAC0ELQAtCC0ELQQtCC0MLQgtEC0MLQwtEC0ULRAtGC0ULRQtGC0cLRgtIC0cLRwtIC0kLSAtKC0kLSQtKC0sLSgtMC0sLSwtMC00LTAtOC00LTQtOC08LTgtQC08LTwtQC1ELUAtSC1ELUQtSC1MLUgtUC1MLVQtWC1cLVgtYC1kLWAtaC1sLWgtcC10LXAteC18LXgtgC2ELYAtiC2MLYgtkC2ULZAtmC2cLZgtoC2kLaAtqC2sLagtsC20LbAtuC28LbgtwC3ELcAtyC3MLcgt0C3ULdAt2C3cLdgt4C3kLegt7C3wLfQt6C34Lfwt9C4ALgQt/C4ILgwuBC4QLhQuDC4YLhwuFC4gLiQuHC4oLiwuJC4wLjQuLC44LjwuNC5ALkQuPC5ILkwuRC5QLlQuTC5YLlwuVC5gLmQuXC5oLmwuZC5wLnQubC54LnwugC6ELoAuiC6ELoQuiC6MLogukC6MLowukC6ULpAumC6ULpQumC6cLpguoC6cLpwuoC6kLqAuqC6kLqQuqC6sLqgusC6sLqwusC60LrAuuC60LrQuuC68LrguwC68LrwuwC7ELsAuyC7ELsQuyC7MLsgu0C7MLswu0C7ULtAu2C7ULtQu2C7cLtgu4C7cLtwu4C7kLuAu6C7kLuQu6C7sLugu8C7sLuwu8C70LvAu+C70LvQu+C78LvgvAC78LvwvAC8ELwAvCC8ELwQvCC8MLwgvEC8MLxQvGC8cLxgvIC8kLyAvKC8sLygvMC80LzAvOC88LzgvQC9EL0AvSC9ML0gvUC9UL1AvWC9cL1gvYC9kL2AvaC9sL2gvcC90L3AveC98L3gvgC+EL4AviC+ML4gvkC+UL5AvmC+cL5gvoC+kL6gvrC+wL7QvqC+4L7wvtC/AL8QvvC/IL8wvxC/QL9QvzC/YL9wv1C/gL+Qv3C/oL+wv5C/wL/Qv7C/4L/wv9CwAMAQz/CwIMAwwBDAQMBQwDDAYMBwwFDAgMCQwHDAoMCwwJDAwMDQwLDA4MDwwQDBEMEAwSDBEMEQwSDBMMEgwUDBMMEwwUDBUMFAwWDBUMFQwWDBcMFgwYDBcMFwwYDBkMGAwaDBkMGQwaDBsMGgwcDBsMGwwcDB0MHAweDB0MHQweDB8MHgwgDB8MHwwgDCEMIAwiDCEMIQwiDCMMIgwkDCMMIwwkDCUMJAwmDCUMJQwmDCcMJgwoDCcMJwwoDCkMKAwqDCkMKQwqDCsMKgwsDCsMKwwsDC0MLAwuDC0MLQwuDC8MLgwwDC8MLwwwDDEMMAwyDDEMMQwyDDMMMgw0DDMMNQw2DDcMNgw4DDkMOAw6DDsMOgw8DD0MPAw+DD8MPgxADEEMQAxCDEMMQgxEDEUMRAxGDEcMRgxIDEkMSAxKDEsMSgxMDE0MTAxODE8MTgxQDFEMUAxSDFMMUgxUDFUMVAxWDFcMVgxYDFkMWgxbDFwMXQxaDF4MXwxdDGAMYQxfDGIMYwxhDGQMZQxjDGYMZwxlDGgMaQxnDGoMawxpDGwMbQxrDG4MbwxtDHAMcQxvDHIMcwxxDHQMdQxzDHYMdwx1DHgMeQx3DHoMewx5DHwMfQx7DH4MfwyADIEMgAyCDIEMgQyCDIMMggyEDIMMgwyEDIUMhAyGDIUMhQyGDIcMhgyIDIcMhwyIDIkMiAyKDIkMiQyKDIsMigyMDIsMiwyMDI0MjAyODI0MjQyODI8MjgyQDI8MjwyQDJEMkAySDJEMkQySDJMMkgyUDJMMkwyUDJUMlAyWDJUMlQyWDJcMlgyYDJcMlwyYDJkMmAyaDJkMmQyaDJsMmgycDJsMmwycDJ0MnAyeDJ0MnQyeDJ8MngygDJ8MnwygDKEMoAyiDKEMoQyiDKMMogykDKMMpQymDKcMpgyoDKkMqAyqDKsMqgysDK0MrAyuDK8MrgywDLEMsAyyDLMMsgy0DLUMtAy2DLcMtgy4DLkMuAy6DLsMugy8DL0MvAy+DL8MvgzADMEMwAzCDMMMwgzEDMUMxAzGDMcMxgzIDMkMygzLDMwMzQzKDM4MzwzNDNAM0QzPDNIM0wzRDNQM1QzTDNYM1wzVDNgM2QzXDNoM2wzZDNwM3QzbDN4M3wzdDOAM4QzfDOIM4wzhDOQM5QzjDOYM5wzlDOgM6QznDOoM6wzpDOwM7QzrDO4M"};var Zs;function Bf(){if(Zs)return Zs;let n=i=>Uint8Array.from(atob(i),s=>s.charCodeAt(0)).buffer,t=new Int16Array(n(ku.p)),e=new Float32Array(t.length);for(let i=0;i<e.length;i++)e[i]=t[i]/32767*ku.e;for(let i=0;i<e.length;i+=3)e[i+1]-=.46,e[i+2]+=-.086;return Zs=new be,Zs.setAttribute("position",new pe(e,3)),Zs.setIndex(new pe(new Uint16Array(n(ku.i)),1)),Zs.computeVertexNormals(),Zs.computeBoundingSphere(),Zs}function Vu(n){let t=Bf(),e=new nn,i=new ve({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{c:{value:new Bt(.35,.85,1.2)},a:{value:1}},vertexShader:"varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=pow(1.-abs(dot(n,normalize(p.xyz))),1.6);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float f;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c*(.40+1.7*f),(.25+.60*f)*a);}"}),s=new te(t,new gi({colorWrite:!1})),r=new te(t,i);return s.renderOrder=43,s.material.transparent=!0,r.renderOrder=44,e.add(s,r),n&&e.add(n.root),{root:e,color(a,o){i.uniforms.c.value.set(a).multiplyScalar(1.25),n?.uniforms.c.value.set(a).multiplyScalar(1.15),n?.dorsal(o)},pinta(a,o){i.uniforms.a.value=a,n&&(n.uniforms.a.value=a,n.root.visible=o,s.visible=r.visible=!o)}}}var Tf=(n,t,e)=>n<t?t:n>e?e:n,kw=(n,t)=>1-Math.exp(-n*t),Wi=(n,t,e)=>n+(t-n)*e,$s=7,Qw={vertexShader:"attribute vec4 d;varying vec4 q;varying vec2 u;varying float nz;void main(){q=d;u=uv;vec4 p=modelViewMatrix*vec4(position,1.);nz=abs(dot(normalize(normalMatrix*normalize(normal)),normalize(p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 q;varying vec2 u;varying float nz;uniform float t;
  float l(float x,float w){return 1.-smoothstep(0.,1.,abs(x)/(w*fwidth(x)+1e-5));}
  void main(){float x=abs(u.x),s=u.y;if(q.y>.5&&fract(s/6.)>.35&&x<.97)discard; // el hueco del salto se ve a trozos
    vec3 c=mix(vec3(.012,.045,.10),vec3(.030,.13,.27),q.x);float le=1.-smoothstep(.06,.26,fwidth(s/12.)),rej=max(l(fract(s/12.+.5)-.5,1.1),l(fract(u.x*2.+.5)-.5,1.))*.5*le;vec3 li=vec3(.10,.55,.95);
    if(q.z>.5){c=vec3(.30,.19,.02);li=vec3(1.5,.95,.12);} if(q.z>1.5){float p=.6+.4*sin(t*7.);c=vec3(.42,.03,.03)*p;li=vec3(1.9,.18,.12)*p;}
    c+=li*rej*.5+li*smoothstep(.90,.985,x)*1.5;
    float f=fract((s-t*26.)/24.+x*.42),k=step(x,.42)*smoothstep(.0,.03,f)*(1.-smoothstep(.13,.16,f));c+=(q.w>.5?vec3(2.2,1.,.08):li*.75)*k*(q.w>.5?1.:.5);
    gl_FragColor=vec4(c*(.55+.6*nz),1.);}`},Vw={vertexShader:"attribute vec2 d;varying vec2 q;varying float s;void main(){q=d;s=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;varying float s;void main(){vec3 c=q.y>1.5?vec3(1.1,.12,.1):q.y>.5?vec3(1.,.66,.1):vec3(.08,.42,.8);float r=.35+.65*step(.82,fract(s/6.));gl_FragColor=vec4(c*r*(.05+.30*q.x*q.x),1.);}"},Jw={vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform vec2 ce;float g(vec2 p,float e,float a){vec2 q=abs(fract(p/e-.5)-.5)/(fwidth(p/e)*a);return 1.-min(min(q.x,q.y),1.);}
  void main(){float d=length(w.xz-ce);float f=exp(-d*d/900000.);vec3 c=vec3(.004,.010,.022)+vec3(.03,.14,.26)*(g(w.xz,20.,1.)*.22+g(w.xz,100.,1.3)*.6)*f;gl_FragColor=vec4(c,1.);}`},Ju=class{constructor(){let t=this.es=new ni;t.background=new Bt(.004,.01,.022),this.cam=new fn(44,1,2,6e3),this.az=.7,this.el=.86,this.zoom=1,this.c=new z,this.m=new z,this.dist=500,this.snap=!0,this.radio=200,this.sel=new z,this.t={value:0},this.reloj=0,this.sue=new ve({...Jw,uniforms:{ce:{value:new qt}},toneMapped:!1});let e=new te(new Dn(9e3,9e3).rotateX(-Math.PI/2),this.sue);e.frustumCulled=!1,e.renderOrder=-2,t.add(e),this.mP=new ve({...Qw,uniforms:{t:this.t},side:_e,toneMapped:!1}),this.mF=new ve({...Vw,side:_e,transparent:!0,depthWrite:!1,blending:Wn,toneMapped:!1}),this.mA=new gi({vertexColors:!0,toneMapped:!1}),this.g=new nn,t.add(this.g),this.car=Vu(),this.car.color("#8cff2e"),this.car.root.visible=!1,this.car.root.scale.setScalar(2.6),t.add(this.car.root),this.vuelta=null}pon(t,e,i,s=[]){this.suelta();let{pts:r,N:a}=t,o=10.5,l=[],c=[],u=[],d=[],h=[],f=[],g=[],x=[],p=[],m=1e9,v=-1e9,_=1e9,b=-1e9,S=0,M=[0,0,0,0];for(let D=0;D<a;D++){let R=r[D],U=e[D],P=s.includes(U)?2:U===i?1:0;m=Math.min(m,R.p[0]),v=Math.max(v,R.p[0]),_=Math.min(_,R.p[2]),b=Math.max(b,R.p[2]),S=Math.max(S,R.p[1]),U===i&&(M[0]+=R.p[0],M[1]+=R.p[1],M[2]+=R.p[2],M[3]++);for(let k=0;k<$s;k++){let L=k/($s-1)*2-1,K=o*L,it=R.cv*K*K/2,dt=R.cv*K;if(l.push(R.p[0]+R.r[0]*K+R.up[0]*it,R.p[1]+R.r[1]*K+R.up[1]*it,R.p[2]+R.r[2]*K+R.up[2]*it),c.push(R.up[0]-R.r[0]*dt,R.up[1]-R.r[1]*dt,R.up[2]-R.r[2]*dt),u.push(L,R.s),d.push(U%2,R.gap,P,R.boost),k===0||k===$s-1){let _t=l.length;f.push(l[_t-3],l[_t-2],l[_t-1],l[_t-3],0,l[_t-1]),g.push(0,R.s,0,R.s),x.push(1,P,0,P)}}if(D<a-1){let k=D*4;for(let L=0;L<$s-1;L++){let K=D*$s+L;h.push(K,K+1,K+$s,K+1,K+$s+1,K+$s)}if(!R.loop&&!R.gap&&!r[D+1].loop)for(let L of[0,2])p.push(k+L,k+L+1,k+4+L,k+L+1,k+5+L,k+4+L)}}let A=(D,R)=>new Ve(D,R),y=new be;y.setAttribute("position",A(l,3)),y.setAttribute("normal",A(c,3)),y.setAttribute("uv",A(u,2)),y.setAttribute("d",A(d,4)),y.setIndex(h);let I=new be;I.setAttribute("position",A(f,3)),I.setAttribute("uv",A(g,2)),I.setAttribute("d",A(x,2)),I.setIndex(p);let B=new te(y,this.mP),F=new te(I,this.mF);B.frustumCulled=F.frustumCulled=!1,F.renderOrder=2,this.g.add(B,F);let O=new un;for(let[D,R,U]of[[t.s0+3,2883434,"SALIDA"],[t.meta,16726862,"META"]]){let P=Qo(yi(t,D));for(let K of[-1,1])O.mete(mn(2,18,2),P.clone().multiply(Se(K*(o+2),9,0)),R);O.mete(mn(o*2+8,2,2),P.clone().multiply(Se(0,24,0)),R),this.tex||={};let k=this.tex[U]||=Ef(U,U==="META"?["#5a0d18","#a01424"]:["#0b4a22","#128a3a"],!0),L=new te(new Dn(36,5.6),this.tex[U+"m"]||=new gi({map:k,side:_e,toneMapped:!1}));L.applyMatrix4(P.clone().multiply(Se(0,20.5,0))),this.g.add(L)}let E=new te(O.geo(),this.mA);E.frustumCulled=!1,this.g.add(E),this.tr=t,this.de=e,this.radio=Math.max(110,Math.hypot(v-m,b-_)/2+30),this.c.set((m+v)/2,Math.min(30,S/2),(_+b)/2),M[3]&&this.sel.set(M[0]/M[3],M[1]/M[3],M[2]/M[3]),this.sue.uniforms.ce.value.set(this.c.x,this.c.z)}suelta(){for(let t of[...this.g.children])this.g.remove(t),t.geometry.dispose()}corre(t){this.vuelta=t&&t.length>9?t:null,this.reloj=0,this.car.root.visible=!!this.vuelta}gira(t,e){this.az-=t*.006,this.el=Tf(this.el+e*.005,.25,1.5)}acerca(t){this.zoom=Tf(this.zoom*t,.22,1.7)}toca(t,e){if(!this.tr)return-1;let i=new z,s=innerWidth,r=innerHeight,a=Math.max(34,Math.min(s,r)*.06),o=a*a,l=-1;for(let c=0;c<this.tr.N;c+=4){if(i.set(...this.tr.pts[c].p).project(this.cam),i.z>1)continue;let u=(i.x*.5+.5)*s-t,d=(.5-i.y*.5)*r-e,h=u*u+d*d;h<o&&(o=h,l=this.de[c])}return l}paso(t,e){this.t.value+=t;let i=innerWidth,s=innerHeight,r=this.cam,a=s>i;r.aspect=i/s;let o=a?1:1-e*.8,l=Math.tan(r.fov*Math.PI/360)*Math.min(1,r.aspect*o)*(a?.55:1),c=Tf((1-this.zoom)*1.3,.08,1),u=this.radio/l*.98*this.zoom,d=this.snap?1:kw(t,4.5);this.m.x=Wi(this.m.x,Wi(this.c.x,this.sel.x,c),d),this.m.y=Wi(this.m.y,Wi(this.c.y,this.sel.y,c),d),this.m.z=Wi(this.m.z,Wi(this.c.z,this.sel.z,c),d),this.dist=Wi(this.dist,u,d),this.snap=!1;let h=this.el;r.position.set(this.m.x+Math.cos(this.az)*Math.cos(h)*this.dist,Math.max(8,this.m.y+Math.sin(h)*this.dist),this.m.z+Math.sin(this.az)*Math.cos(h)*this.dist),r.lookAt(this.m),r.setViewOffset(i,s,a?0:-i*e/2,a?s*.25:0,i,s),r.updateProjectionMatrix();let f=this.vuelta;if(f){this.reloj=(this.reloj+t*30)%(f.length+40);let g=Math.min(f.length-2,Math.floor(this.reloj)),x=Math.min(1,this.reloj-g),p=f[g],m=f[g+1],v=this.car.root;v.position.set(Wi(p[0],m[0],x),Wi(p[1],m[1],x),Wi(p[2],m[2],x)),v.quaternion.set(p[3],p[4],p[5],p[6]),v.translateY(1)}}};var Wu=Object.keys(Js),Ig=(n,t,e)=>n<t?t:n>e?e:n,If=n=>JSON.parse(JSON.stringify(n)),Ku=class{constructor(t){this.avisa=t,this.plano=null,this.m=null,this.sel=0,this.hist=[],this.n=0}abre(t){this.plano||=new Ju,this.m={semilla:1+Math.floor(Math.random()*1e6),nombre:"",tema:"valle",...If(t)},this.m.nombre||=zo(this.m.tema),this.sel=Math.max(0,this.m.piezas.length-1),this.hist=[],this.guardado=!!t.id,this.plano.snap=!0,this.plano.zoom=1,this.humano=t.humano||null,this.rehace(!0)}get p(){return this.m.piezas[this.sel]}rehace(t){let e=++this.n,i=this.c=hg(this.m.piezas),s=this.tr=Us(i.layout,i.y0),r=this.de=new Int16Array(s.N);i.plan.forEach(([,a,o],l)=>{let c=a+o<s.bordes.length?s.bordes[a+o]:s.N;for(let u=s.bordes[a];u<c;u++)r[u]=l}),this.mal=fg(s.pts,i.plan,s.bordes),t||(this.humano=null,this.guardado=!1),this.casa=null,this.pinta(),this.plano.corre(null),Ks({...this.m,humano:this.humano}),clearTimeout(this.reloj),!this.mal&&this.m.piezas.length&&(this.reloj=setTimeout(async()=>{let a=await Ua(i.layout,i.y0);e===this.n&&(this.casa=a,!a.caidas&&a.t<99&&this.plano.corre(a.ghost),this.avisa())},260))}pinta(){let t=this.mal;this.plano.pon(this.tr,this.de,this.m.piezas.length?this.sel+1:-1,t?[t.a,t.b].filter(e=>e!==void 0):[])}apunta(){this.hist.push([If(this.m.piezas),this.sel]),this.hist.length>80&&this.hist.shift()}deshace(){let t=this.hist.pop();return t?([this.m.piezas,this.sel]=t,this.rehace(),!0):!1}elige(t){let e=this.m.piezas.length;e&&(this.sel=(this.sel+t+e)%e,this.pinta())}ve(t){return t<1||t>this.m.piezas.length||t-1===this.sel?!1:(this.sel=t-1,this.pinta(),!0)}anade(){let t=this.m.piezas;if(t.length>=Qs.piezas)return!1;this.apunta();let e=this.p,i=e&&/curva|horquilla|bol|media|rapida|chicane|eses|espiral/.test(e.k)?"recta":"curva",s=Oo(i);return this.sel=t.length?this.sel+1:0,t.splice(this.sel,0,s),this.rehace(),!0}quita(){let t=this.m.piezas;return t.length?(this.apunta(),t.splice(this.sel,1),this.sel=Ig(this.sel,0,Math.max(0,t.length-1)),this.rehace(),!0):!1}mueve(t){let e=this.m.piezas,i=this.sel,s=i+t;return s<0||s>=e.length?!1:(this.apunta(),[e[i],e[s]]=[e[s],e[i]],this.sel=s,this.rehace(),!0)}tipo(t){let e=this.p;if(!e)return;this.apunta();let i=Wu.indexOf(e.k),s=Wu[(Math.max(0,i)+(i<0?0:t)+Wu.length)%Wu.length];this.m.piezas[this.sel]=Oo(s,e),this.rehace()}ajusta(t,e){let i=df(this.p)[t].op,s=i.findIndex(a=>a[0]===this.p[t]),r=i.length===2?1-s:Ig(s+e,0,i.length-1);s!==r&&(this.apunta(),this.p[t]=i[r][0],this.rehace())}filas(){let t=this.m.piezas,e=this.p;return e?[["ez","Pieza",`${this.sel+1} de ${t.length}`],["et","Tipo",Vs[e.k]],...Object.entries(df(e)).map(([i,s])=>["ea:"+i,s.rot,s.op.find(r=>r[0]===e[i])?.[1]??""])]:[]}nombra(t){let e=this.m.piezas.length;return t===0?"la salida":t===e+1?"la recta de meta":`la pieza ${t} (${Vs[this.m.piezas[t-1].k]})`}estado(){let t=this.mal,e=this.casa,i=s=>s[0].toUpperCase()+s.slice(1);if(!this.m.piezas.length)return["","A\xF1ade la primera pieza. La salida y la meta ya est\xE1n puestas."];if(t)return["ma",t.que==="cruce"?`${i(this.nombra(t.a))} choca con ${this.nombra(t.b)}. Cambia el giro o pasa por encima con una cuesta o una espiral.`:t.que==="lejos"?`${i(this.nombra(t.a))} se va demasiado lejos. Gira hacia dentro.`:t.que==="alto"?`${i(this.nombra(t.a))} queda demasiado alta. Baja con una cuesta.`:"El mapa es demasiado largo. Quita alguna pieza."];if(this.humano)return["bi",`\u2713 Listo: lo has acabado en ${this.humano.t.toFixed(3)} s`];if(!e)return["","El piloto lo est\xE1 probando\u2026"];if(!this.vale()){let s=-1;if(e.cae!=null){let r=this.tr.pts.findIndex(a=>a.s>=e.cae);s=this.de[Math.max(0,r)]}return["ma",`El piloto no lo acaba limpio${s>=0?": se cae en "+this.nombra(s):""}. Dale m\xE1s carrerilla o un turbo antes, o ac\xE1balo t\xFA al probarlo.`]}return["bi",`\u2713 Se puede correr. Vuelta de unos ${Math.round(e.t)} s`]}vale(){return!this.mal&&this.m.piezas.length>0&&(!!this.humano||!!this.casa&&!this.casa.caidas&&this.casa.t<99)}mapa(){let{layout:t,plan:e,y0:i}=this.c,s=this.casa&&!this.casa.caidas&&this.casa.t<99?this.casa:this.humano?{t:this.humano.t,cp:this.humano.cp,f:.5,k:.9,humano:1}:{t:99,cp:null,f:0,k:.8};return{...this.m,piezas:If(this.m.piezas),layout:t,plan:e,y0:i,casa:{t:s.t,cp:s.cp,f:s.f,k:s.k,...s.humano?{humano:1}:{}}}}acabado(t,e){(!this.humano||t<this.humano.t)&&(this.humano={t,cp:e}),Ks({...this.m,humano:this.humano})}guarda(){if(!this.vale())return null;let t=Lr(this.mapa(),"mano");return t&&(this.m.id=t,this.guardado=!0,Ks(null)),t}};var Fr=[{nombre:"Ca\xF1\xF3n Rojo",tema:"desierto",semilla:3,clasico:1},{nombre:"Muelle de Sal",tema:"costa",semilla:1034,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",30,null],["R",40,1.3],["G",28,-1.4],["L",112,-4.1],["S",68,null],["C",122,-95,{peralte:10}],["S",32,null],["S",34,null],["C",76,-200,{peralte:36,dy:-13}],["S",38,null],["C",78,42,{peralte:6}],["C",78,-84,{peralte:8}],["C",78,42,{peralte:6}],["S",30,null],["C",124,45,{peralte:15}],["S",26,null],["S",48,null],["C",76,95,{peralte:11}],["S",26,null],["S",66,{dy:4.4}],["S",80,{dy:-4.4}],["S",50,null],["S",34,{turbo:1}],["S",22,null],["O",26,-27],["S",94,null],["S",60],["S",210,{meta:1}]],y0:25.2,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["rapida",9,2],["bol",11,3],["eses",14,4],["rapida",18,2],["media",20,3],["cresta",23,3],["looping",26,4],["meta",30,2]],t:27.43},{nombre:"Autopista de la Luna",tema:"noche",semilla:1251,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,null],["C",72,-250,{peralte:33,dy:-12}],["S",44,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",58,{dy:3.6}],["S",72,{dy:-3.6}],["S",38,null],["C",78,32,{peralte:6}],["C",78,-64,{peralte:8}],["C",78,32,{peralte:6}],["S",36,null],["S",42,null],["C",68,120,{peralte:12}],["S",30,null],["C",102,70,{peralte:16}],["S",18,null],["S",60,null],["C",50,-155,{peralte:11}],["S",26,null],["S",60],["S",210,{meta:1}]],y0:19.1,plan:[["salida",0,1],["turbo",1,2],["bol",3,3],["baches",6,2],["cresta",8,3],["eses",11,4],["media",15,3],["rapida",18,2],["horquilla",20,3],["meta",23,2]],t:25.31},{nombre:"Ladera del Oso",tema:"valle",semilla:1141,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["C",118,45,{peralte:15}],["S",18,null],["S",34,{turbo:1}],["S",20,null],["O",28,-27],["S",100,null],["S",60,null],["C",50,145,{peralte:5}],["S",34,null],["S",58,{dy:4}],["S",72,{dy:-4}],["S",48,null],["S",38,null],["C",86,180,{peralte:36,dy:11}],["S",26,null],["C",80,40,{peralte:6}],["C",80,-40,{peralte:9}],["S",22,null],["S",48,null],["C",68,65,{peralte:5}],["S",22,null],["S",36,{turbo:1}],["S",46,null],["S",60],["S",210,{meta:1}]],y0:17.8,plan:[["salida",0,1],["turbo",1,2],["rapida",3,2],["looping",5,4],["horquilla",9,3],["cresta",12,3],["bol",15,3],["chicane",18,3],["media",21,3],["turbo",24,2],["meta",26,2]],t:24.5},{nombre:"Paso del Trueno",tema:"desierto",semilla:1220,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",110,{dy:5.1}],["S",80,{baches:4,alto:.9}],["S",34,null],["S",76,null],["C",48,-125,{peralte:7}],["S",34,null],["S",36,{turbo:1}],["S",30,null],["R",40,1.1],["G",26,-1.2],["L",110,-5.2],["S",60,null],["S",38,null],["C",68,-60,{peralte:5}],["S",32,null],["S",34,{turbo:1}],["S",20,null],["O",25,-27],["S",108,null],["S",38,null],["C",84,-190,{peralte:32,dy:10}],["S",36,null],["S",60,null],["C",70,120,{peralte:12}],["S",38,null],["S",60],["S",210,{meta:1}]],y0:14.4,plan:[["salida",0,1],["recta",1,2],["cuesta",3,1],["baches",4,2],["horquilla",6,3],["salto",9,6],["media",15,3],["looping",18,4],["bol",22,3],["media",25,3],["meta",28,2]],t:26.19},{nombre:"Faro del Pirata",tema:"costa",semilla:1066,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",46,null],["C",86,-210,{peralte:29,dy:-9}],["S",42,null],["S",34,{turbo:1}],["S",24,null],["O",25,-27],["S",90,null],["C",92,40,{peralte:5}],["C",92,-40,{peralte:9}],["S",30,null],["S",58,null],["C",50,170,{peralte:8}],["S",44,null],["S",36,{turbo:1}],["S",34,null],["R",40,1.3],["G",26,-1.6],["L",110,-4.6],["S",56,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",54,null],["C",70,-120,{peralte:13}],["S",22,null],["S",60],["S",210,{meta:1}]],y0:21.6,plan:[["salida",0,1],["recta",1,2],["bol",3,3],["looping",6,4],["chicane",10,3],["horquilla",13,3],["salto",16,6],["baches",22,2],["media",24,3],["meta",27,2]],t:26.14},{nombre:"Terraza del Eclipse",tema:"noche",semilla:1111,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",34,{turbo:1}],["S",18,null],["O",25,-27],["S",106,null],["S",62,null],["C",50,-130,{peralte:10}],["S",26,null],["S",36,{turbo:1}],["S",32,null],["R",40,1.2],["G",30,-1.2],["L",102,-4.2],["S",58,null],["S",32,null],["C",74,-170,{peralte:37,dy:12}],["S",26,null],["S",140,{dy:7.2}],["S",80,{baches:4,alto:.6}],["S",38,null],["C",100,-50,{peralte:12}],["S",36,null],["S",56,null],["C",80,-130,{peralte:9}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:16.1,plan:[["salida",0,1],["recta",1,2],["looping",3,4],["horquilla",7,3],["salto",10,6],["bol",16,3],["cuesta",19,1],["baches",20,2],["rapida",22,2],["media",24,3],["meta",27,2]],t:25.28},{nombre:"Molino del Rel\xE1mpago",tema:"valle",semilla:1269,layout:[["S",60,{salida:1}],["S",60],["C",64,-40,{peralte:6}],["C",64,80,{peralte:8}],["C",64,-40,{peralte:6}],["S",40,null],["S",48,null],["C",70,-190,{peralte:38,dy:-11}],["S",28,null],["S",66,{dy:4.3}],["S",80,{dy:-4.3}],["S",50,null],["S",60,null],["C",44,-135,{peralte:8}],["S",34,null],["S",60,{baches:3,alto:.9}],["S",26,null],["S",34,{turbo:1}],["S",16,null],["O",28,-27],["S",108,null],["S",78,null],["C",52,160,{peralte:6}],["S",32,null],["S",130,{dy:5.5}],["S",60],["S",210,{meta:1}]],y0:19.9,plan:[["salida",0,1],["turbo",1,1],["eses",2,4],["bol",6,3],["cresta",9,3],["horquilla",12,3],["baches",15,2],["looping",17,4],["horquilla",21,3],["cuesta",24,1],["meta",25,2]],t:29.76},{nombre:"Ca\xF1ada del Coyote",tema:"desierto",semilla:1272,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",28,null],["R",40,1.1],["G",24,-1.5],["L",112,-4.1],["S",56,null],["S",44,null],["C",70,65,{peralte:10}],["S",26,null],["S",80,null],["C",48,145,{peralte:7}],["S",38,null],["C",74,-30,{peralte:6}],["C",74,60,{peralte:8}],["C",74,-30,{peralte:6}],["S",26,null],["S",44,null],["C",74,-100,{peralte:12}],["S",38,null],["S",36,{turbo:1}],["S",38,null],["S",36,null],["C",78,250,{peralte:29,dy:12}],["S",34,null],["C",92,-55,{peralte:7}],["C",92,55,{peralte:7}],["S",28,null],["S",60],["S",210,{meta:1}]],y0:23.3,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["media",9,3],["horquilla",12,3],["eses",15,4],["media",19,3],["turbo",22,2],["bol",24,3],["chicane",27,3],["meta",30,2]],t:27.84},{nombre:"Bah\xEDa del Pulpo",tema:"costa",semilla:1222,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",40,null],["S",74,null],["C",46,-170,{peralte:6}],["S",38,null],["S",34,{turbo:1}],["S",16,null],["O",24,-27],["S",100,null],["C",80,35,{peralte:9}],["C",80,-35,{peralte:6}],["S",22,null],["S",56,{dy:3.4}],["S",70,{dy:-3.4}],["S",32,null],["S",100,{baches:5,alto:.6}],["S",28,null],["S",54,null],["C",72,-120,{peralte:6}],["S",30,null],["C",64,38,{peralte:6}],["C",64,-76,{peralte:8}],["C",64,38,{peralte:6}],["S",26,null],["S",36,{turbo:1}],["S",40,null],["S",40,null],["C",72,250,{peralte:37,dy:-11}],["S",36,null],["S",60],["S",210,{meta:1}]],y0:25.6,plan:[["salida",0,1],["recta",1,1],["turbo",2,2],["horquilla",4,3],["looping",7,4],["chicane",11,3],["cresta",14,3],["baches",17,2],["media",19,3],["eses",22,4],["turbo",26,2],["bol",28,3],["meta",31,2]],t:33.28},{nombre:"Azotea de Ne\xF3n",tema:"noche",semilla:1199,layout:[["S",60,{salida:1}],["S",60],["S",30,null],["C",70,-260,{peralte:37,dy:13}],["S",28,null],["S",46,null],["S",34,{turbo:1}],["S",26,null],["O",24,27],["S",104,null],["C",88,-55,{peralte:6}],["C",88,55,{peralte:5}],["S",28,null],["S",66,null],["C",44,-170,{peralte:5}],["S",28,null],["S",56,null],["C",60,-70,{peralte:14}],["S",30,null],["C",98,60,{peralte:13}],["S",36,null],["S",115,{dy:5.6}],["S",64,null],["C",52,120,{peralte:10}],["S",44,null],["S",60],["S",210,{meta:1}]],y0:16,plan:[["salida",0,1],["turbo",1,1],["bol",2,3],["recta",5,1],["looping",6,4],["chicane",10,3],["horquilla",13,3],["media",16,3],["rapida",19,2],["cuesta",21,1],["horquilla",22,3],["meta",25,2]],t:30.89},{nombre:"Pradera del B\xFAho",tema:"valle",semilla:1061,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",34,null],["R",44,1.7],["G",48,-6.1],["L",130,-5],["S",70,null],["S",76,null],["C",44,-120,{peralte:6}],["S",34,null],["C",66,-32,{peralte:6}],["C",66,64,{peralte:8}],["C",66,-32,{peralte:6}],["S",36,null],["S",80,{baches:4,alto:.8}],["S",38,null],["S",56,null],["C",72,-80,{peralte:9}],["S",38,null],["S",36,{turbo:1}],["S",50,null],["S",38,null],["C",82,260,{peralte:35,dy:11}],["S",32,null],["S",62,{dy:3.3}],["S",76,{dy:-3.3}],["S",34,null],["S",34,null],["C",70,-270,{peralte:38,dy:-12}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:24.3,plan:[["salida",0,1],["turbo",1,1],["gran",2,6],["horquilla",8,3],["eses",11,4],["baches",15,2],["media",17,3],["turbo",20,2],["bol",22,3],["cresta",25,3],["bol",28,3],["meta",31,2]],t:33.06}];var Kw=[10,6,4,3,2,1];function Rf(n,{mapas:t=3,gasolina:e=120,modo:i="azar"}={}){return{v:1,mapas:t,gasolina:e,modo:i,n:0,jug:n.map((s,r)=>({nombre:s,num:r+1,puntos:0,victorias:0,oro:0,suma:0})),m:null}}function Df(n){let t=n.m?n.m.j.some(e=>e.best!=null)?Pr(n):n.m.orden:n.jug.map((e,i)=>i);return n.n++,n.m={orden:t,cur:-1,lider:-1,listo:!1,j:n.jug.map(()=>({fuel:n.gasolina,best:null,cp:null,vueltas:0,salidas:0,salto:0}))},n.m}var Xw=(n,t,e)=>n.j[t].fuel>0&&(e||t!==n.lider);function Vo(n){let t=n.m,e=t.orden.length===1,i=r=>t.j[r].best??1/0,s=-1;for(let r of t.orden)Xw(t,r,e)&&(s<0||i(r)>i(s)||i(r)===i(s)&&r===t.cur)&&(s=r);return s<0?t.listo=!0:t.cur=s,s}var Lf=(n,t)=>{let e=Pr(n),i=n.m.j[t].best??1/0;return e.slice(0,e.indexOf(t)).filter(s=>n.m.j[s].best!=null&&n.m.j[s].best<=i).pop()??-1},Rg=n=>{n.m.j[n.m.cur].salidas++};function Dg(n,t,e){let i=n.m,s=i.cur,r=i.j[s],a=i.lider,o=a>=0?i.j[a].best:null,l=r.best;r.vueltas++;let c=l==null||t<l;c&&(r.best=t,r.cp=e);let u=o==null||t<o;return u&&(i.lider=s),{t,antes:l,mejora:c,lider:u,eraLider:a===s,ref:o,dif:o==null?null:Math.round((t-o)*1e3)/1e3,puesto:qw(n,s)}}function Nf(n){n.m.j[n.m.cur].fuel=0}var Pr=n=>n.jug.map((t,e)=>e).sort((t,e)=>(n.m.j[t].best??1e9)-(n.m.j[e].best??1e9)||(t===n.m.lider?-1:e===n.m.lider?1:0)||t-e),qw=(n,t)=>Pr(n).indexOf(t)+1;function Lg(n,t=0){if(n.m.cerrado)return Pr(n);n.m.cerrado=!0;let e=Pr(n);return e.forEach((i,s)=>{let r=n.jug[i],a=n.m.j[i].best;r.ult=0,a!=null&&(r.ult=Kw[s]??1,r.puntos+=r.ult,r.suma+=a,s===0&&r.victorias++,t&&a<=t&&r.oro++)}),e}var Ng=n=>n.jug.map((t,e)=>e).sort((t,e)=>n.jug[e].puntos-n.jug[t].puntos||n.jug[e].victorias-n.jug[t].victorias||n.jug[e].oro-n.jug[t].oro||n.jug[t].suma-n.jug[e].suma||t-e),Jo=n=>n.n<n.mapas;var tr={desierto:{nombre:"Desierto",sol:[-.5,.58,.52],luz:[2.05,1.62,1.14],alto:[.27,.38,.62],bajo:[.42,.24,.14],cenit:[.018,.1,.46],medio:[.075,.31,.86],horiz:[.7,.72,.72],halo:[1,.72,.4],nubes:[.5,[1.05,1.02,.98],[.52,.56,.72]],monteC:[.6,.34,.26],monte:.12,niebla:[.74,.66,.6],nieblaSol:[1.1,.82,.54],nieblaK:5e-4,expo:.92,suelo:[12608826,14256722,9388584],borde:["#d8232a","#f6f3ee"],chapa:["#e9e4da","#c3142b","#20304f"],neon:[1689855,10116351,16738842,16761370],arco:16756768,asfalto:"#706a66",polvo:[.86,.6,.42],amplitud:7},valle:{nombre:"Valle",sol:[.56,.55,.42],luz:[1.95,1.68,1.22],alto:[.25,.38,.58],bajo:[.2,.25,.12],cenit:[.022,.13,.48],medio:[.11,.38,.88],horiz:[.66,.78,.88],halo:[1,.84,.56],nubes:[.56,[1.05,1.04,1.02],[.55,.61,.74]],monteC:[.24,.38,.42],monte:.17,niebla:[.6,.74,.86],nieblaSol:[1,.9,.72],nieblaK:5e-4,expo:.92,suelo:[6262580,8826179,7035450],borde:["#f5a21a","#f7f5ee"],chapa:["#eef0ea","#1f7a3d","#24302a"],neon:[9240378,3137728,16765466,16742954],arco:9240378,asfalto:"#66686c",polvo:[.62,.56,.42],amplitud:15},costa:{nombre:"Costa",sol:[.35,.68,-.48],luz:[2.05,1.8,1.38],alto:[.3,.45,.68],bajo:[.42,.39,.3],cenit:[.014,.15,.55],medio:[.075,.42,.94],horiz:[.62,.86,.98],halo:[1,.9,.66],nubes:[.44,[1.08,1.07,1.05],[.6,.7,.84]],monteC:[.36,.54,.66],monte:.055,niebla:[.6,.82,.95],nieblaSol:[1.05,1,.84],nieblaK:42e-5,expo:.92,suelo:[15785134,14861450,6199880],borde:["#ff5a3c","#fffaf0"],chapa:["#f7f7f2","#0f8fb8","#ff7a4a"],neon:[2156287,3832831,16736168,16762938],arco:16736168,asfalto:"#6e7076",polvo:[.95,.86,.68],amplitud:8,agua:-3.4},noche:{nombre:"Noche",sol:[-.42,.52,-.6],luz:[.52,.68,1.2],alto:[.18,.22,.46],bajo:[.12,.09,.17],cenit:[.004,.006,.03],medio:[.018,.022,.085],horiz:[.16,.085,.2],halo:[.42,.52,.85],nubes:[.34,[.1,.11,.2],[.03,.034,.075]],monteC:[.05,.035,.085],monte:.06,estrellas:1,niebla:[.105,.062,.145],nieblaSol:[.17,.16,.3],nieblaK:8e-4,expo:1.3,suelo:[2898476,3819062,2763830],borde:["#ff2d78","#e8ecff"],chapa:["#c9d0e8","#4a1f8a","#141a34"],neon:[1630463,4877311,16723354,11820287],arco:1630463,asfalto:"#565a68",polvo:[.4,.4,.52],amplitud:3,faros:1}};var Ur=(n,t,e)=>n+(t-n)*e,Ff=(n,t=0,e=1)=>n<t?t:n>e?e:n,Nn=(n,t,e)=>(e=Ff((e-n)/(t-n)),e*e*(3-2*e)),Xu=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},jw=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return Ur(Ur(Xu(e,i),Xu(e+1,i),a),Ur(Xu(e,i+1),Xu(e+1,i+1),a),o)},Wo=(n,t,e=4)=>{let i=0,s=.5;for(let r=0;r<e;r++)i+=s*jw(n,t),n=n*2.03+17,t=t*2.03+9,s*=.5;return i},Pg={},qu=(n,t)=>Pg[n]||=t(),Zw=()=>_i(512,512,(n,t,e)=>{let i=11,s=()=>(i=i*16807%2147483647)/2147483647;n.fillStyle="#c4c4c4",n.fillRect(0,0,t,e);for(let o=0;o<420;o++){let l=s()*t,c=s()*e,u=8+s()*46,d=s()<.5?"rgba(60,60,60,.16)":"rgba(255,255,255,.18)";for(let h of[-t,0,t])for(let f of[-e,0,e]){if(l+h<-u||l+h>t+u||c+f<-u||c+f>e+u)continue;let g=n.createRadialGradient(l+h,c+f,0,l+h,c+f,u);g.addColorStop(0,d),g.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=g,n.fillRect(l+h-u,c+f-u,2*u,2*u)}}let r=n.getImageData(0,0,t,e),a=r.data;for(let o=0;o<a.length;o+=4){let l=(s()-.5)*46+(s()<.02?-50:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}n.putImageData(r,0,0)},{srgb:!1});function Ug(n,t,e,i){let{pts:s,N:r}=n,a=i%997*.37,o=i%787*.53,l=1e9,c=-1e9,u=1e9,d=-1e9;for(let G of s)l=Math.min(l,G.p[0]),c=Math.max(c,G.p[0]),u=Math.min(u,G.p[2]),d=Math.max(d,G.p[2]);let h=(l+c)/2,f=(u+d)/2,g=(c-l)/2+150,x=(d-u)/2+150,p=150,m=2300,v=(G,V)=>{let j=Math.abs(G);return Math.sign(G)*(j<.72?j/.72*V:V+(m-V)*Math.pow((j-.72)/.28,2.1))},_=(G,V)=>{let j=t.amplitud,ot=Wo(G*.0075+a,V*.0075+o),Z=Wo(G*.0021+o,V*.0021+a,3),rt=Math.hypot((G-h)/g,(V-f)/x),Mt=Nn(1.05,3.2,rt);if(e==="costa"){let at=Z*2.2-.62-.22*rt*rt;return Ur(-9,5+j*ot,Nn(-.1,.42,at))-Mt*6}return e==="valle"?-5+j*(ot*1.5-.3)+Mt*120*Math.pow(Z+.12,1.6)*1.5:e==="noche"?-5+j*ot*.5+Mt*70*Math.pow(Z+.12,1.6)*1.5:-5+j*(ot-.2)+Mt*40*Nn(.45,.8,Z)+12*Nn(.6,.72,Z)*(1-Mt)},b=[];for(let G=0;G<r;G+=4){let V=s[G];(!V.loop||V.roll||V.up[1]>.4&&V.p[1]<n.y0+60)&&b.push(V.p[0],V.p[2],V.p[1]-2.4-Math.abs(V.r[1])*11-(V.gap||V.malla?3.5:0))}let S=(G,V)=>{let j=1e9,ot=1e9;for(let Z=0;Z<b.length;Z+=3){let rt=b[Z]-G,Mt=b[Z+1]-V,at=rt*rt+Mt*Mt;if(at>9e4)continue;let Ut=Math.sqrt(at),Wt=b[Z+2]+Math.max(0,Ut-19)*.55;Wt<j&&(j=Wt),Ut<ot&&(ot=Ut)}return[j,ot]},M=new Float32Array((p+1)*(p+1)),A=new Float32Array(M.length),y=new Float32Array(p+1),I=new Float32Array(p+1);for(let G=0;G<=p;G++)y[G]=h+v(G/p*2-1,g),I[G]=f+v(G/p*2-1,x);for(let G=0;G<=p;G++)for(let V=0;V<=p;V++){let j=G*(p+1)+V,ot=y[V],Z=I[G],rt=_(ot,Z),[Mt,at]=S(ot,Z);if(at<300){let Ut=e==="costa"&&rt<-3||e==="noche"?0:10*Nn(70,14,at);rt=Math.min(Mt,rt+Ut)}M[j]=rt,A[j]=at}let B=(G,V)=>{let j=0,ot=p;for(;ot-j>1;){let Z=j+ot>>1;G[Z]>V?ot=Z:j=Z}return j},F=G=>(V,j)=>{let ot=B(y,V),Z=B(I,j),rt=Ff((V-y[ot])/(y[ot+1]-y[ot])),Mt=Ff((j-I[Z])/(I[Z+1]-I[Z])),at=Z*(p+1)+ot;return Ur(Ur(G[at],G[at+1],rt),Ur(G[at+p+1],G[at+p+2],rt),Mt)},O=F(M),E=F(A),D=new be,R=new Float32Array(M.length*3),U=new Float32Array(M.length*3),P=t.suelo.map(G=>new Bt(G)),k=new Bt,L=new Bt,K=new Bt(4160056),it=[];for(let G=0;G<=p;G++)for(let V=0;V<=p;V++){let j=G*(p+1)+V;R.set([y[V],M[j],I[G]],j*3)}for(let G=0;G<p;G++)for(let V=0;V<p;V++){let j=G*(p+1)+V;(V+G)%2?it.push(j,j+p+1,j+1,j+1,j+p+1,j+p+2):it.push(j,j+p+1,j+p+2,j,j+p+2,j+1)}D.setAttribute("position",new pe(R,3)),D.setIndex(new pe(new Uint32Array(it),1)),D.computeVertexNormals();let dt=D.attributes.normal;for(let G=0;G<M.length;G++){let V=R[G*3],j=R[G*3+1],ot=R[G*3+2],Z=Wo(V*.02+5,ot*.02+3,3),rt=1-dt.getY(G);k.copy(P[0]).lerp(P[1],Nn(.35,.62,Z)),e==="costa"?(k.lerp(L.copy(P[2]).lerp(K,Nn(.42,.66,Wo(V*.011+40,ot*.011,3))),Nn(1.2,4.5,j)*Nn(.25,.5,Z+.15)),j<-2.2&&k.lerp(new Bt(8370600),Nn(-2.2,-7,j))):k.lerp(P[2],e==="valle"?Nn(.16,.36,rt):Nn(.1,.34,rt)),e==="valle"&&(k.lerp(new Bt(3959349),Nn(.5,.7,Wo(V*.006+9,ot*.006,3))*.7),j>60&&k.lerp(new Bt(9080716),Nn(60,110,j)));let Mt=Nn(34,12,A[G]);e!=="costa"&&k.lerp(new Bt(e==="desierto"?11561540:e==="valle"?10127970:3816776),Mt*.45),U.set([k.r,k.g,k.b],G*3)}D.setAttribute("color",new pe(U,3)),D.setAttribute("uv",new pe(new Float32Array(M.length*2),2));let _t=new te(D,pn({col:!0,map:qu("suelo",Zw),mapaMundo:1/26,pinta:"b.rgb*=.55+.62*texture2D(uMap,vW.xz*.0061+.37).g;b.rgb*=1.34;"}));return _t.frustumCulled=!1,_t.castShadow=!0,_t.renderOrder=5,{malla:_t,alto:O,lejos:E,cx:h,cz:f,rx:g,rz:x}}var Ha=(n,t,e)=>Math.sin(n*2.1+e*1.3)*.5+Math.sin(e*3.7-t*2.2)*.3+Math.sin(n*5.3+t*4.1)*.2;function Fg(n,t){let e=new xi(t?.86:.7,1,1,30,11),i=[9057568,12145197,13988671,10240295,15112796,12738618].map(a=>new Bt(a)),s=e.attributes.position,r=new Float32Array(s.count*3);for(let a=0;a<s.count;a++){let o=s.getX(a),l=s.getY(a),c=s.getZ(a),u=Math.atan2(c,o),d=l+.5,h=Math.hypot(o,c),f=1+.17*Ha(Math.cos(u)*2+n,d*1.2,Math.sin(u)*2)+.06*Ha(Math.cos(u)*8,d*6+n,Math.sin(u)*8)+(.055*(Math.floor(d*5+.3)%2)-.02)+.24*Math.pow(1-d,4);h>.01&&(o*=f,c*=f),s.setXYZ(a,o,d+(h<.5?.02:0)+.02*Ha(o*3,n,c*3),c);let g=i[Math.floor((d*8+n*3+.35*Ha(u,d*3,n))%6+6)%6];r.set([g.r,g.g,g.b],a*3)}return e.setAttribute("color",new pe(r,3)),e.computeVertexNormals(),e}function $w(n){let t=new xi(.03,1,1,22,9),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getZ(i),a=e.getY(i)+.5,o=Math.atan2(r,s),l=1+.34*Ha(Math.cos(o)*2+n,a*1.5,Math.sin(o)*2)*(1-a*.6);e.setXYZ(i,s*l,a+.05*Ha(s*4,n,r*4)*(1-a),r*l)}return t.computeVertexNormals(),t}function Og(n,t,e,i,s){let r=new nn,{alto:a,lejos:o,cx:l,cz:c,rx:u,rz:d}=s,h=(i*7919+131)%2147483647||7,f=()=>(h=h*16807%2147483647)/2147483647,g=(_,b)=>_+f()*(b-_),x=(_,b,S={})=>{let M=[];for(let A=0;A<_*14&&M.length<_;A++){let y=S.lejos||1,I=l+(f()*2-1)*u*y,B=c+(f()*2-1)*d*y,F=o(I,B);if(F<b||S.max&&F>S.max)continue;let O=a(I,B);S.min!==void 0&&O<S.min||S.tope!==void 0&&O>S.tope||S.si&&!S.si(I,B)||M.push([I,O,B,F])}return M},p=(_,b,S,M=!0)=>{let A=Ys(_,b,S,!1);A.castShadow=M,A.renderOrder=1,r.add(A)},m=()=>new Bt(1,1,1).multiplyScalar(g(.74,1.14)),v=()=>pn({col:!0,plano:!0});if(e==="desierto"){let _=v(),b=[0,1,2,3,4].map(A=>qu("mesa"+A,()=>Fg(A*1.7+.4,A>2))),S=[[],[],[],[],[]],M=[];for(let[A,y,I,B]of x(60,34,{lejos:1.25})){let F=Math.min(g(13,46),(B-17)/1.35),O=g(18,70)*(.6+F/60);F<9||M.some(E=>Math.hypot(E[0]-A,E[1]-I)<E[2]+F*.7)||(M.push([A,I,F]),S[Math.floor(f()*5)].push({m:Se(A,y-3,I,0,f()*6.28,0,F,O,F),c:m()}))}for(let A=0;A<40;A++){let y=A/40*6.283+f()*.1,I=g(780,1700),B=l+Math.cos(y)*(I+u*.4),F=c+Math.sin(y)*(I+d*.4),O=g(70,210);S[A%5].push({m:Se(B,a(B,F)-6,F,0,f()*6.28,0,O,g(90,240),O),c:m()})}b.forEach((A,y)=>p(A,_,S[y]))}else if(e==="costa"){let _=new te(new Dn(5200,5200).rotateX(-Math.PI/2),pn({agua:!0,color:1019816,brillo:[220,2.4,.95],transparente:!1,pinta:"float ho=clamp(length(vW.xz-cameraPosition.xz)*.0012,0.,1.);b.rgb=mix(vec3(.05,.52,.54),vec3(.01,.17,.34),ho);"}));_.position.set(l,t.agua,c),_.frustumCulled=!1,_.renderOrder=6,r.add(_);let b=[];for(let S=0;S<16;S++){let M=f()*6.283,A=g(900,1900);b.push({m:Se(l+Math.cos(M)*A,t.agua-4,c+Math.sin(M)*A,0,f()*6,0,g(60,190),g(26,90),g(60,150)),c:m()})}p(qu("isla",()=>_f(Fg(2.2,!1),(S,M)=>M<.12?15325614:M<.5?6265424:4161349)),v(),b,!1)}else{let _=e==="noche",b=[];for(let S=0;S<46;S++){let M=S/46*6.283+f()*.12,A=g(900,1900),y=l+Math.cos(M)*(A+u*.4),I=c+Math.sin(M)*(A+d*.4),B=g(130,330);b.push({m:Se(y,a(y,I)-12,I,0,f()*6.28,0,B,g(110,330),B),c:m()})}p(qu("monte"+e,()=>_f($w(3.1),(S,M)=>_?M>.72?9278392:M>.4?4869740:3225674:M>.74?15922680:M>.42?8226692:5209922)),v(),b,!1)}return{grupo:r,suelta(){r.traverse(_=>{_.isMesh&&(Object.values(Pg).includes(_.geometry)||_.geometry.dispose(),_.material.dispose(),_.dispose?.())})}}}var Yu=z,tC="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",ju=(n,t,e={})=>new ve({vertexShader:tC,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...e}),Ko=[{dpr:1,ms:0,som:2048,brillo:0,taps:0,af:2},{dpr:1.25,ms:2,som:2048,brillo:1,taps:4,af:4},{dpr:1.5,ms:4,som:4096,brillo:1,taps:6,af:6},{dpr:2,ms:4,som:4096,brillo:1,taps:10,af:16}],Zu=class{constructor(t,e){let i=this.r=new Cu({canvas:t,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});this.gl=i.getContext(),i.toneMapping=ii,i.shadowMap.enabled=!0,i.shadowMap.type=Cr,i.info.autoReset=!1,i.sortObjects=!0,this.es=new ni,this.es.matrixWorldAutoUpdate=!0,this.sol=new wo(16777215,3),this.sol.castShadow=!0,this.sol.shadow.autoUpdate=!1,this.es.add(this.sol,this.sol.target),this.cielo=new Ou(i,768),this.es.add(this.cielo.malla),this.somCoche=new Hu(i,e),this.fmt=this.formato(),this.q=new ni;let s=new be;s.setAttribute("position",new Ve([-1,-1,0,3,-1,0,-1,3,0],3)),this.tri=new te(s),this.tri.frustumCulled=!1,this.q.add(this.tri),this.qc=new ls,this.escala=1,this.nivel=-1,this.w=this.h=1,this.bl=[];let r=()=>({value:null}),a=()=>({value:new qt});this.mPre=ju(`uniform sampler2D t;uniform vec2 px,k;varying vec2 v;vec3 s(vec2 o){return min(texture2D(t,min(v*k+o*px,k-px)).rgb,vec3(24.));}
      void main(){vec3 a=s(vec2(-1.,-1.)),b=s(vec2(1.,-1.)),c=s(vec2(-1.,1.)),d=s(vec2(1.,1.));vec4 w=1./(1.+vec4(max(a.r,max(a.g,a.b)),max(b.r,max(b.g,b.b)),max(c.r,max(c.g,c.b)),max(d.r,max(d.g,d.b))));vec3 e=(a*w.x+b*w.y+c*w.z+d*w.w)/(w.x+w.y+w.z+w.w);float m=max(e.r,max(e.g,e.b)),sa=1.-min(e.r,min(e.g,e.b))/max(m,.001);gl_FragColor=vec4(e*smoothstep(.95,2.1,m)*mix(.16,1.,smoothstep(.12,.6,sa))+e*smoothstep(5.,9.,m)*.6,1.);}`,{t:r(),px:a(),k:a()}),this.mBaja=ju("uniform sampler2D t;uniform vec2 px;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c*.125,1.);}",{t:r(),px:a()}),this.mSube=ju("uniform sampler2D t;uniform vec2 px;uniform float f;varying vec2 v;void main(){vec3 c=texture2D(t,v+vec2(-px.x*2.,0.)).rgb+texture2D(t,v+vec2(px.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,px.y*2.)).rgb+texture2D(t,v-vec2(0.,px.y*2.)).rgb+(texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb)*2.;gl_FragColor=vec4(c*.08333*f,1.);}",{t:r(),px:a(),f:{value:1}},{blending:Wn,transparent:!0}),this.fin={t:r(),b:r(),px:a(),k:a(),ct:{value:new qt(.5,.47)},vel:{value:0},turbo:{value:0},tm:{value:0},expo:{value:1},brillo:{value:.55},nit:{value:0},asp:{value:1},velo:{value:0},golpe:{value:0}},this.mFins=Ko.map(o=>ju(`uniform sampler2D t,b;uniform vec2 px,k,ct;uniform float vel,turbo,tm,expo,brillo,nit,asp,velo,golpe;varying vec2 v;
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
      c=mix(c,vec3(1.),golpe);c*=1.-velo;gl_FragColor=vec4(c+(ru-.5)/255.,1.);}`,this.fin,{defines:{TAPS:o.taps,...o.brillo?{BRILLO:1}:{}}})),this.reloj=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.pend=[],this.gpu=0}formato(){let t=this.r,e=this.gl;for(let i of[{format:Eo,type:So},{format:Xn,type:Ln}])try{for(;e.getError(););let s=new Ze(8,8,{...i,samples:4,depthBuffer:!0});t.setRenderTarget(s);let r=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&!e.getError();if(t.setRenderTarget(null),s.dispose(),r)return i}catch{t.setRenderTarget(null)}return{}}calidad(t,e){if(t!==this.nivel){this.nivel=t;let i=Ko[t];zt.uTaps.value=t>1?1:0,Eg(i.af,this.r),this.mFin=this.mFins[t],this.tam()}e||this.alDia()}alDia(){let t=Ko[this.nivel],e=this.sol.shadow;e.mapSize.x!==t.som&&(e.mapSize.set(t.som,t.som),e.map?.dispose(),e.map=null,this.sombra())}tam(){let t=innerWidth,e=innerHeight,i=Ko[Math.max(0,this.nivel)],s=Math.min(devicePixelRatio||1,i.dpr);s=Math.min(s,Math.sqrt([16e5,24e5,38e5,84e5][Math.max(0,this.nivel)]/(t*e)));let r=Math.max(2,Math.round(t*s)),a=Math.max(2,Math.round(e*s));this.r.setPixelRatio(1),this.r.setSize(r,a,!1);let o=this.r.domElement.style;o.width=t+"px",o.height=e+"px",this.w=r,this.h=a,this.rt?.dispose();for(let c of this.bl)c.dispose();let l={...this.fmt,minFilter:Je,magFilter:Je,generateMipmaps:!1};if(this.rt=new Ze(r,a,{...l,samples:i.ms,depthBuffer:!0,stencilBuffer:!1}),this.bl=[],i.brillo)for(let c=0,u=r>>2,d=a>>2;c<5&&u>4&&d>4;c++,u>>=1,d>>=1)this.bl.push(new Ze(u,d,{...l,depthBuffer:!1}));this.aspecto=t/e}async pon(t,e,i=1,s){let r=tr[e],a=this.turno=(this.turno||0)+1,o=async()=>(await s?.(),this.turno===a),l=Ug(t,r,e,i);if(!await o())return l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let c=Tg(t,r,l.alto);if(!await o())return c.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let u=Og(t,r,e,i,l);if(!await o())return c.suelta(),u.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;this.quita(),this.mapa={tr:t,T:r,tema:e,terr:l,pista:c,deco:u},this.es.add(c.grupo,u.grupo,l.malla);for(let d of[c.grupo,u.grupo])d.traverse(h=>{h.matrixAutoUpdate=!1});if(l.malla.matrixAutoUpdate=!1,this.tema!==e){this.tema=e;let d=(h,f)=>h.value.setRGB(...f);zt.uSol.value.set(...r.sol).normalize(),d(zt.uLuz,r.luz),d(zt.uAlto,r.alto),d(zt.uBajo,r.bajo),d(zt.uNiebla,r.niebla),d(zt.uNieblaSol,r.nieblaSol),d(zt.uCenit,r.cenit),d(zt.uHoriz,r.horiz),zt.uNieblaK.value=r.nieblaK,this.fin.expo.value=r.expo,zt.uFaro.value=r.faros?3.2:0,this.cielo.pon(r),zt.uCieloK.value=r.faros?1.8:1,zt.uPiso.value.set(r.asfalto).multiplyScalar(r.faros?.55:1.35)}return this.encaja(t),this.sombra(),!0}quita(){let t=this.mapa;t&&(this.es.remove(t.pista.grupo,t.deco.grupo,t.terr.malla),t.pista.suelta(),t.deco.suelta(),t.terr.malla.geometry.dispose(),t.terr.malla.material.dispose(),this.mapa=null)}encaja(t){let e=zt.uSol.value,i=new Yu().crossVectors(new Yu(0,1,0),e).normalize(),s=new Yu().crossVectors(e,i),r=[1e9,-1e9,1e9,-1e9,1e9,-1e9],a=new Yu;for(let h=0;h<t.N;h+=6)a.set(...t.pts[h].p),[a.dot(i),a.dot(s),a.dot(e)].forEach((f,g)=>{r[g*2]=Math.min(r[g*2],f),r[g*2+1]=Math.max(r[g*2+1],f)});let o=34,l=i.clone().multiplyScalar((r[0]+r[1])/2).addScaledVector(s,(r[2]+r[3])/2).addScaledVector(e,r[5]),c=this.sol.shadow.camera,u=(r[1]-r[0])/2+o,d=(r[3]-r[2])/2+o;c.left=-u,c.right=u,c.top=d,c.bottom=-d,c.near=1,c.far=260+r[5]-r[4]+160,this.sol.position.copy(l).addScaledVector(e,260),this.sol.target.position.copy(l),c.updateProjectionMatrix(),this.sol.updateMatrixWorld(),this.sol.target.updateMatrixWorld()}sombra(){this.pideSombra=1}pintaSombra(t){if(this.pideSombra=0,!this.mapa)return;let e=this.r,i=zt.uSombraK.value,s=zt.uObra.value,r=[];zt.uSombraK.value=0,zt.uObra.value=1e9,this.sol.shadow.needsUpdate=!0,e.shadowMap.needsUpdate=!0,this.es.traverse(l=>{l.visible||(r.push(l),l.visible=!0)});let a=this.rt;if(a.viewport.set(0,0,4,4),a.scissor.set(0,0,4,4),a.scissorTest=!0,e.setRenderTarget(a),e.render(this.es,t),!this.probados){this.probados=1;for(let l of this.mFins)this.pasa(l,null)}e.setRenderTarget(null);for(let l of r)l.visible=!1;let o=this.sol.shadow;zt.uSombra.value=o.map.depthTexture,zt.uMSombra.value=o.matrix,zt.uTexel.value=1/o.mapSize.x,zt.uSombraK.value=i,zt.uObra.value=s}async calienta(t){let e=this.r;try{e.setRenderTarget(this.rt);let i=e.compileAsync(this.es,t);e.setRenderTarget(null),await Promise.race([i,new Promise(s=>setTimeout(s,3e3))])}catch{e.setRenderTarget(null)}}pasa(t,e){let i=this.r;this.tri.material=t,i.setRenderTarget(e),i.render(this.q,this.qc)}dibuja(t,e){let i=this.r,s=this.gl,r=Ko[this.nivel];i.info.reset(),this.pideSombra&&!e.escena&&this.pintaSombra(t),zt.uT.value=e.t%1e3;let a=null;this.reloj&&!this.mide&&(this.recoge(),this.pend.length<4&&(a=s.createQuery(),s.beginQuery(this.reloj.TIME_ELAPSED_EXT,a))),e.coche&&this.somCoche.pinta(e.coche.position,e.coche.quaternion);let o=Math.max(2,Math.round(this.w*this.escala)),l=Math.max(2,Math.round(this.h*this.escala)),c=this.rt;c.viewport.set(0,0,o,l),c.scissor.set(0,0,o,l),c.scissorTest=!0,i.setRenderTarget(c),i.render(e.escena||this.es,t);let u=this.fin,d=this.bl;if(u.k.value.set(o/this.w,l/this.h),u.px.value.set(1/this.w,1/this.h),d.length){let h=this.mPre.uniforms;h.t.value=c.texture,h.k.value.copy(u.k.value),h.px.value.copy(u.px.value),this.pasa(this.mPre,d[0]);let f=this.mBaja.uniforms,g=this.mSube.uniforms;for(let x=1;x<d.length;x++)f.t.value=d[x-1].texture,f.px.value.set(.5/d[x].width,.5/d[x].height),this.pasa(this.mBaja,d[x]);i.autoClear=!1;for(let x=d.length-1;x>0;x--)g.t.value=d[x].texture,g.px.value.set(.5/d[x].width,.5/d[x].height),g.f.value=.85,this.pasa(this.mSube,d[x-1]);i.autoClear=!0,u.b.value=d[0].texture}u.t.value=c.texture,u.vel.value=e.vel||0,u.turbo.value=e.turbo||0,u.velo.value=e.velo||0,u.expo.value=e.escena?1.15:this.mapa?.T.expo??1,u.golpe.value=e.golpe||0,u.tm.value=e.t%100,u.asp.value=Math.min(1.8,this.aspecto),u.nit.value=this.escala<.97?.16:.09,this.pasa(this.mFin,null),a&&(s.endQuery(this.reloj.TIME_ELAPSED_EXT),this.pend.push(a))}recoge(){let t=this.gl;for(;this.pend.length;){let e=this.pend[0];if(!t.getQueryParameter(e,t.QUERY_RESULT_AVAILABLE))break;if(!t.getParameter(this.reloj.GPU_DISJOINT_EXT)){let i=t.getQueryParameter(e,t.QUERY_RESULT)/1e6;i>0&&i<400&&(this.gpu=this.gpu?this.gpu+(Math.min(i,this.gpu*1.6+1.5)-this.gpu)*.15:Math.min(i,30))}t.deleteQuery(e),this.pend.shift()}}};var Ki=()=>new z,Pf=(n,t,e)=>n<t?t:n>e?e:n,$u=(n,t,e)=>n+(t-n)*e,qn=(n,t)=>1-Math.exp(-n*t),si=Ki(),Yn=Ki(),ri=Ki(),He=Ki(),th=Ki(),Cn=Ki(),er=Ki(),Uf=Ki(),eC=Ba(),Hg=Ba(),zg=[0,0,0],eh=class{constructor(){this.c=new fn(62,1,.4,5200),this.d=new z(0,0,1),this.u=new z(0,1,0),this.p=Ki(),this.m=Ki(),this.dist=6.3,this.lat=0,this.modo=0,this.fov=0,this.snap=!0,this.sac=0,this.t=0,this.ac=0,this.v0=0}aspecto(t){this.c.aspect=t,this.c.updateProjectionMatrix()}sacude(t){this.sac=Math.max(this.sac,t)}abre(t,e){let i=this.c;this.snap||!e?this.fov=t:this.fov+=(t-this.fov)*qn(e,5),Math.abs(i.fov-this.fov)>.02&&(i.fov=this.fov,i.updateProjectionMatrix())}lado(t){let e=this.c,i=innerWidth,s=innerHeight,r=e.aspect<1;t?e.setViewOffset(i,s,r?0:-i*.2*t,r?s*.2*t:0,i,s):e.view?.enabled&&e.clearViewOffset()}carrera(t,e,i,s,r,a){let o=this.c,l=o.aspect<1,c=s.q2,u=Math.min(1,s.vel/91),d=s.air?1:0;this.t+=t,er.set(c.n[0],c.n[1],c.n[2]),t>0&&(this.ac+=((s.vel-this.v0)/t-this.ac)*qn(t,8),this.v0=s.vel),si.set(0,0,1).applyQuaternion(i),Yn.set(0,1,0).applyQuaternion(i),this.sac=Math.max(0,this.sac-t*2.6);let h=this.sac*this.sac*.22+u*u*.005+a*.016;if(this.modo===1){o.position.copy(e).addScaledVector(Yn,.52).addScaledVector(si,.62),o.up.copy(Yn),Cn.copy(o.position).addScaledVector(si,10).addScaledVector(Yn,-.35),o.position.addScaledVector(Yn,Math.sin(this.t*83)*h*.35),o.lookAt(Cn),this.abre((l?84:68)+13*Math.pow(u,1.6)+a*6,t),this.snap=!1,this.d.copy(si),this.u.copy(Yn);return}d?(Yn.multiplyScalar(.45),Yn.y+=.55,Yn.normalize()):Yn.copy(er);let f=s.vel<6?0:d?.85:.78*s.dr;f&&(Uf.set(s.v[0],s.v[1],s.v[2]).normalize(),Uf.dot(si)>.2&&si.lerp(Uf,f).normalize()),ri.crossVectors(si,Yn).normalize(),this.snap?(this.d.copy(si),this.u.copy(Yn),this.dist=6.3,this.lat=this.ac=0,this.v0=s.vel):(this.d.lerp(si,qn(t,c.loop?16:$u(9,13,u))).normalize(),this.u.lerp(Yn,qn(t,d?2.2:c.loop?14:7)).normalize()),this.dist+=((l?9.6:6.1)+Pf(this.ac*.022,-.55,.8)+a*.9-this.dist)*qn(t,4),th.copy(e),d||th.addScaledVector(er,-(s.h-.46)*.8),this.lat+=((d?0:Pf(s.giro*s.vel*4e-4,-.025,.025))-this.lat)*qn(t,4),He.copy(th).addScaledVector(this.d,-this.dist).addScaledVector(this.u,l?3.3:2),He.toArray(zg);let g=Ea(r,zg,s.i,eC);if(!g.gap&&Math.abs(g.d)<15&&g.h>-6){g.h<1&&(He.x+=g.up[0]*(1-g.h),He.y+=g.up[1]*(1-g.h),He.z+=g.up[2]*(1-g.h));let x=Math.abs(g.d)-(10.5-.5);if(x>0&&g.h<4&&!d){let p=-x*Math.sign(g.d);He.x+=g.r[0]*p,He.y+=g.r[1]*p,He.z+=g.r[2]*p}}He.addScaledVector(ri,Math.sin(this.t*71)*h).addScaledVector(this.u,Math.sin(this.t*83+1)*h),o.position.copy(He),o.up.copy(this.u).addScaledVector(ri,this.lat),o.lookAt(Cn.copy(th).addScaledVector(this.d,7).addScaledVector(this.u,l?.9:.8)),this.abre((l?70:54)+15*Math.pow(u,1.6)+a*7,t),this.snap=!1}escaparate(t,e,i,s,r){let a=this.c,o=a.aspect<1,l=r*.32+2.4,c=o?9.5:6.4,u=s.q2.n;er.set(u[0],u[1],u[2]),si.set(0,0,1).applyQuaternion(i),ri.crossVectors(si,er),a.position.copy(e).addScaledVector(ri,Math.sin(l)*c).addScaledVector(si,Math.cos(l)*c).addScaledVector(er,1.15+.5*Math.sin(r*.21)),a.up.copy(er),a.lookAt(Cn.copy(e).addScaledVector(er,.1)),this.snap=!0,this.abre(o?52:40,0),this.snap=!0}dron(t,e,i,s,{alto:r=30,atras:a=62,lado:o=26,mira:l=26,fov:c=58}={}){let u=yi(e,Math.max(0,i-a),Hg),d=Math.sin(s*.35)*o;He.set(u.p[0]+u.r[0]*d,Math.max(u.p[1],6)+r,u.p[2]+u.r[2]*d);let h=yi(e,Math.min(e.length-1,i+l),Hg);Cn.set(h.p[0],Math.min(h.p[1],40)*.8+4,h.p[2]),this.snap?(this.p.copy(He),this.m.copy(Cn)):(this.p.lerp(He,qn(t,2.1)),this.m.lerp(Cn,qn(t,3))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?c+22:c,t),this.snap=!1}obra(t,e,i,s){if(!e.lisa){let o=e.N,l=34,c=e.lisa=new Float32Array(o*3);for(let u=0;u<3;u++){let d=0,h=f=>e.pts[f<0?0:f>=o?o-1:f].p[u];for(let f=-l;f<=l;f++)d+=h(f);for(let f=0;f<o;f++)c[f*3+u]=d/(2*l+1),d+=h(f+l+1)-h(f-l)}}this.snap?this.so=i:this.so+=(i-this.so)*qn(t,3.4);let r=e.lisa,a=(o,l)=>{o=Pf(o/e.length*e.N,0,e.N-1.01);let c=Math.floor(o),u=o-c;return l.set($u(r[c*3],r[c*3+3],u),$u(r[c*3+1],r[c*3+4],u),$u(r[c*3+2],r[c*3+5],u))};a(this.so-12,He),a(this.so+74,Cn),ri.copy(Cn).sub(He),ri.set(-ri.z,0,ri.x),ri.lengthSq()>1&&ri.normalize(),He.addScaledVector(ri,Math.sin(s*.5)*20),He.y=Math.max(He.y,8)+29+5*Math.sin(s*.37),Cn.y=Cn.y*.85+5,this.snap?(this.p.copy(He),this.m.copy(Cn)):(this.p.lerp(He,qn(t,6)),this.m.lerp(Cn,qn(t,7))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?82:60,t),this.snap=!1}general(t,e,i){let[s,r,a,o]=e,l=(s+r)/2,c=(a+o)/2,u=Math.max(r-s,o-a)*(this.c.aspect<1?.95:.56)+70,d=i*.1+1;He.set(l+Math.cos(d)*u,u*.52+20,c+Math.sin(d)*u),Cn.set(l,6,c),this.snap?(this.p.copy(He),this.m.copy(Cn)):(this.p.lerp(He,qn(t,1.6)),this.m.lerp(Cn,qn(t,1.8))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(56,t),this.snap=!1}},Gg=n=>{let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let r of n.pts)t=Math.min(t,r.p[0]),e=Math.max(e,r.p[0]),i=Math.min(i,r.p[2]),s=Math.max(s,r.p[2]);return[t,e,i,s]};var Xo=(n,t,e)=>n<t?t:n>e?e:n;var nh=class{constructor(){this.T=1/60,this.ref=1/50,this.h=new Float64Array(60),this.o=new Float64Array(60),this.n=0,this.deuda=0,this.fps=60,this.lentos=this.total=0,this.t=0,this.techo=1,this.techoT=0,this.bien=this.mal=this.holgado=0,this.media0=0,this.rendido=!1}medio(t,e,i){let s=0,r=0;for(let a=0;a<e;a++)t[a]>i*.8&&t[a]<i*1.2&&(s+=t[a],r++);return r>e*.1?s/r:0}suaviza(t){if(!(t>0))return 0;if(t>.12)return this.deuda=0,.05;if(this.h[this.n++%60]=t,this.n>=24&&this.n%15===0){let a=Math.min(60,this.n),o=this.o.subarray(0,a);o.set(this.h.subarray(0,a)),o.sort();let l=this.medio(o,a,o[a>>1]),c=this.medio(o,a,o[Math.floor(a*.1)]);l&&(this.T=Xo(l,1/250,1/20)),c&&c<this.ref&&(this.ref=Math.max(c,1/250))}let e=this.T,i=Math.max(1,Math.round(t/e));if(Math.abs(t-i*e)>e*.3)return this.deuda=0,t;let s=i*e;this.deuda+=t-s;let r=Xo(this.deuda,-.02*e,.02*e);return this.deuda-=r,s+r}vigila(t,e,i){if(!(t>0)||t>.25)return 0;let s=Xo(this.ref,1/75,1/50);if(this.t+=t,this.total++,t>s*1.45&&this.lentos++,this.techoT-=t,this.t<.5)return 0;let r=this.t/this.total,a=this.lentos/this.total,o=e.gpu;if(this.fps=1/r,this.t=this.lentos=this.total=0,this.rendido)return 0;let l=e.escala;if(o){let u=o/(s*800);u>1.04||a>.12&&u>.85?l*=Xo(Math.sqrt(1/Math.max(u,1.06)),.82,.97):u<.82&&a<.05&&(l*=1.03)}else a>.08?(l>.97&&(this.media0=r),l-=a>.5?.13:.06,this.techo=Math.max(.6,l+.02),this.techoT=40,this.bien=0):++this.bien>6&&a===0&&(l+=.03,this.bien=0);this.techoT<0&&(this.techo=1),e.escala=Xo(l,.6,o?1:this.techo);let c=e.escala<=.6+.001&&(o?o>s*900:a>.1);return this.mal=c?this.mal+1:0,this.holgado=o&&e.escala>=.999&&o<s*420&&a<.03?this.holgado+1:0,this.mal>(i?2:6)?(this.mal=0,!o&&e.nivel===0&&r>this.media0*.9?(this.rendido=!0,e.escala=1,2):-1):i&&this.holgado>12?(this.holgado=0,1):0}};var kg=[[.975,1.486,.3],[-.975,1.486,.3],[.955,-1.314,.37],[-.955,-1.314,.37]],Of=[[14684202,.45,.32,1,.03],[723983,.3,.4,.9,.12],[1382172,.4,.42,.9,.1],[526603,.2,.72,0,1],[263690,0,.05,1,0],[16777215,.05,.35,1,.06],[11901574,1,.3,0,1],[658190,.2,.35,1,.08],[10133933,1,.27,0,1],[15988218,1,.18,0,1],[9146262,1,.45,0,1],[16761856,.1,.35,1,.1],[1381914,0,.82,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1]],nC=`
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
 col+=uEmi[vI];gl_FragColor=vec4(col,al);}`;function zf(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new br(i);return s.colorSpace=dn,s.anisotropy=4,s}var Or;function Qg(){if(Or)return Or;Or={};let n=window.COCHE,t=Uint8Array.from(atob(n.d),e=>e.charCodeAt(0)).buffer;window.COCHE=null;for(let e of["cuerpo","rueda","rotulo","dorsal"]){let i=n.c[e],s=new ga(new Int16Array(t,i.p,i.v*4),4),r=new ga(new Int8Array(t,i.n,i.v*4),4),a=i.b===2?Uint16Array:Uint32Array,o=i.u===void 0?null:new pe(new Float32Array(t,i.u,i.v*2),2),l=[new Es(s,3,0,!0),new Es(s,1,3,!1),new Es(r,3,0,!0),new Es(r,1,3,!0)];Or[e]=[[i.x,i.i,i.ci],[i.y,i.l,i.cl]].map(([c,u,d])=>{let h=new be;return h.setAttribute("position",l[0]),h.setAttribute("pid",l[1]),h.setAttribute("normal",l[2]),h.setAttribute("ao",l[3]),o&&h.setAttribute("uv",o),h.setIndex(new pe(new a(t,c,u),1)),d&&(h.addGroup(0,d,0),h.addGroup(d,u-d,1)),h.boundingSphere=new Un(new z,4),h})}return Or.e=n.c.e,Or.w=n.c.w,Or}var sC=`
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
}`;function Vg(){let n=Qg(),t=new nn,e={c:{value:new Bt},a:{value:1}},i={value:null};t.position.set(0,-.46,-.086);let s=(g,x)=>new ve({vertexShader:sC,fragmentShader:rC,uniforms:{...e,uMap:i},defines:{ESC:n.e.toFixed(4),...g},transparent:!0,depthWrite:!1,toneMapped:!1,...x}),r=(g,x)=>(g.renderOrder=x,g.frustumCulled=!1,t.add(g),g),a=new $t,o=new je,l=new Vn,c=new z,u=new z,d=(g,x)=>{let p=new Bs(n.rueda[1],g,4);return kg.forEach(([m,v,_],b)=>p.setMatrixAt(b,a.compose(c.set(m,.375,v),o.setFromEuler(l.set(0,m<0?Math.PI:0,0)),u.set(_/n.w,1,1)))),r(p,x)};r(new te(n.cuerpo[1],s({},{colorWrite:!1,depthWrite:!0,side:_e})),43),d(s({RUEDA:1},{colorWrite:!1,depthWrite:!0,side:_e}),43),r(new te(n.cuerpo[1],s({},{side:_e})),44),d(s({RUEDA:1},{side:_e}),44);let h=r(new te(n.dorsal[1],s({DIBUJO:1})),45),f=null;return{root:t,uniforms:e,dorsal(g){g!==f&&(f=g,h.visible=!!g,g&&(i.value?.dispose(),i.value=zf(256,256,x=>{x.fillStyle="#fff",x.beginPath(),x.arc(128,128,122,0,7),x.fill(),x.lineWidth=10,x.strokeStyle="#111",x.beginPath(),x.arc(128,128,110,0,7),x.stroke(),x.fillStyle="#111",x.font='italic 900 160px Titulos,"Arial Black",Arial,sans-serif',x.textAlign="center",x.textBaseline="middle",x.fillText(String(g),124,138,190)})))}}}function Jg(){let n=Qg(),t=new nn,e=new nn;e.position.set(0,-.46,-.086),t.add(e);let i={value:new Bt(1,1,1)},s={value:Of.map(E=>new Bt(E[0]))},r={value:Of.map(E=>new ye(E[1],E[2],E[3],E[4]))},a={value:Of.map(()=>new Bt(0,0,0))},o=a.value,l=(E={},D={},R={})=>new ve({vertexShader:nC,fragmentShader:iC,uniforms:{...zt,uAc:i,uCol:s,uMat:r,uEmi:a,...R},defines:{ESC:n.e.toFixed(4),...E},...D}),c=(E,D,R=-1,U=e)=>{let P=new te(E[1],D);return P.renderOrder=R,P.frustumCulled=!1,P.geos=E,U.add(P),P},u=c(n.cuerpo,[l(),l({},{side:_e})]),d={value:zf(1024,152,(E,D,R)=>{E.clearRect(0,0,D,R),E.fillStyle="#fff",E.font='italic 900 132px Titulos,"Arial Black",Arial,sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText("BERGA-MANIA",D/2,R/2+8,D-20)})},h={value:null},f={transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2},g=c(n.rotulo,l({DIBUJO:1},f,{uMap:d}),1),x=c(n.dorsal,l({DIBUJO:1},f,{uMap:h}),1),p=new as(new Float32Array(4),1).setUsage(ya);for(let E of n.rueda)E.setAttribute("giro",p);let m=new Bs(n.rueda[1],l({RUEDA:1},{side:_e}),4);m.geos=n.rueda,m.renderOrder=-1,m.frustumCulled=!1,m.instanceMatrix.setUsage(ya),e.add(m);let v=new ve({transparent:!0,depthWrite:!1,blending:Wn,side:_e,toneMapped:!1,uniforms:{k:{value:0},t:{value:0}},vertexShader:"varying vec2 v;uniform float k,t;void main(){v=uv;vec3 p=position;p.xy*=1.+.25*sin(t*70.+p.z*9.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;uniform float k;void main(){float a=pow(clamp(1.-v.y,0.,1.),1.4);vec3 c=mix(vec3(1.,.32,.05),vec3(.25,.55,1.),1.-smoothstep(.0,.35,v.y));gl_FragColor=vec4(c*a*k*3.2,1.);}"}),_=[-1,1].map(E=>{let D=new xi(.012,.062,1,12,6,!0);D.translate(0,.5,0),D.rotateX(-Math.PI/2);let R=new te(D,v);return R.position.set(E*.115,.405,-2.06),R.visible=!1,R.renderOrder=46,e.add(R),R}),b=new $t,S=new je,M=new Vn,A=new z,y=new z,I=[0,0,0,0],B=[u,g,x,m],F=!1;o[16].setRGB(.87,.92,1).multiplyScalar(4);let O={root:t,body:e,detalle(E){if(E!==F){F=E;for(let D of B)D.geometry=D.geos[E?0:1]}},viste(E,D,R){let U=new Bt(E),P=.3*U.r+.59*U.g+.11*U.b,k=R?new Bt(R):P>.42?new Bt(789777):new Bt(16053492);s.value[0].copy(U),i.value.copy(k),s.value[5].copy(k),h.value?.dispose(),h.value=zf(256,256,(L,K,it)=>{L.clearRect(0,0,K,it),L.fillStyle="#fff",L.beginPath(),L.arc(128,128,122,0,7),L.fill(),L.lineWidth=10,L.strokeStyle="#111",L.beginPath(),L.arc(128,128,110,0,7),L.stroke(),L.fillStyle="#111",L.font='italic 900 160px Titulos,"Arial Black",Arial,sans-serif',L.textAlign="center",L.textBaseline="middle",L.fillText(String(D),124,138,190)})},calor:0,mueve(E,D,R){let U=0;for(let L=0;L<4;L++){let K=(E.comp?.[L]??.06)-.06,it=Math.max(-.075,Math.min(.045,K)),[dt,_t,G]=kg[L],V=Math.sign(dt);U+=(K-it)/4,I[L]=(I[L]+(L<2?E.vel:E.brake>.3&&E.dr>.4?E.vel*.25:E.vel*(1+(E.dr||0)*.5))*D/.375)%6.28318,p.array[L]=I[L]*V,m.setMatrixAt(L,b.compose(A.set(dt,.375+it,_t),S.setFromEuler(M.set(0,(L<2?-E.delta:0)+(V<0?Math.PI:0),0)),y.set(G/n.w,1,1)))}p.needsUpdate=m.instanceMatrix.needsUpdate=!0,e.position.y=-.46+Math.max(-.02,Math.min(.12,U)),this.calor=Math.max(0,Math.min(1,this.calor+(E.brake*Math.min(1,E.vel/40)*1.6-.55)*D)),o[10].setRGB(1,.07,.005).multiplyScalar(this.calor*this.calor*5);let P=E.brake>.1?1:0,k=E.boost||0;o[13].setRGB(1,.07,.03).multiplyScalar(1.3+P*4.2),o[14].setRGB(1,.1,.05).multiplyScalar(.1+P*3.4),o[15].setRGB(1,.07,.03).multiplyScalar(.7+P*3),o[17].setRGB(1,.4,.1).multiplyScalar(k*5),v.uniforms.k.value=k,v.uniforms.t.value=R%100;for(let L of _)L.visible=k>.02,L.scale.set(1,1,(.35+.75*k)*(1+.22*Math.sin(R*91+L.position.x*9)))}};return O.viste("#e0102a",1),O}var Si=()=>new z,We=Math.random;function aC(){let n=9,t=()=>(n=n*16807%2147483647)/2147483647,e=128;return _i(e*2,e*2,(i,s,r)=>{let a=i.createImageData(s,r),o=Array.from({length:4096},t),l=(c,u)=>{let d=Math.floor(c),h=Math.floor(u),f=c-d,g=u-h,x=f*f*(3-2*f),p=g*g*(3-2*g),m=(v,_)=>o[(v&63)+(_&63)*64];return(m(d,h)*(1-x)+m(d+1,h)*x)*(1-p)+(m(d,h+1)*(1-x)+m(d+1,h+1)*x)*p};for(let c=0;c<4;c++)for(let u=0;u<e;u++)for(let d=0;d<e;d++){let h=(d+.5)/e-.5,f=(u+.5)/e-.5,g=Math.hypot(h,f),x=l(h*6+c*13+20,f*6+20)*.5+l(h*13+c*7+20,f*13+30)*.3+l(h*27+40,f*27+c*11+20)*.2,p=Math.max(0,Math.min(1,(.47-g-(x-.5)*.34)/.3))*Math.max(0,Math.min(1,(.485-g)/.12)),m=(((c>>1)*e+u)*s+(c&1)*e+d)*4,v=255*Math.min(1,.62+.5*x-f*.42);a.data[m]=a.data[m+1]=a.data[m+2]=v,a.data[m+3]=255*p*p*(3-2*p)}i.putImageData(a,0,0)},{srgb:!1,rep:!1,aniso:1})}function Wg(n){let e=new Float32Array(900),i=new Float32Array(300*4),s=new Float32Array(300*3),r=Array.from({length:300},()=>({v:0,vida:1,p:Si(),d:Si(),s0:1,s1:3,a:.5,r:0,g:0})),a=ya,o=(V,j)=>new pe(V,j).setUsage(a),l=new Un(Si(),1e9),c=0,u=0,d=new be;d.setAttribute("position",o(e,3)),d.setAttribute("dat",o(i,4)),d.setAttribute("col",o(s,3)),d.boundingSphere=l;let h=new ve({transparent:!0,depthWrite:!1,uniforms:{t:{value:aC()},luz:{value:1},alto:{value:800},tope:{value:512}},vertexShader:"attribute vec4 dat;attribute vec3 col;varying vec4 k;varying vec2 q;varying vec3 c;uniform float alto,tope,luz;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float a=dat.y*smoothstep(1.4,5.,-p.z);k=vec4(sin(dat.z),cos(dat.z),a,0.);q=vec2(mod(dat.w,2.),floor(dat.w*.5));c=col*luz;gl_Position=a<.004?vec4(2.,2.,2.,1.):projectionMatrix*p;gl_PointSize=min(tope,dat.x*alto*projectionMatrix[1][1]/-p.z);}",fragmentShader:"uniform sampler2D t;varying vec4 k;varying vec2 q;varying vec3 c;void main(){vec2 u=gl_PointCoord-.5;u=mat2(k.y,k.x,-k.x,k.y)*u;if(max(abs(u.x),abs(u.y))>.5)discard;vec4 x=texture2D(t,(u+.5+q)*.5);gl_FragColor=vec4(c*x.rgb,x.a*k.z);}"}),f=new xo(d,h);f.renderOrder=50,f.frustumCulled=!1,n.add(f);let g=(V,j,ot,Z,rt,Mt,at)=>{let Ut=r[c];Ut.p.copy(V),Ut.d.copy(j),Ut.s0=ot,Ut.s1=Z,Ut.vida=Ut.v=rt,Ut.a=Mt,Ut.r=We()*6.3,Ut.g=(We()-.5)*1.4,s[c*3]=at[0],s[c*3+1]=at[1],s[c*3+2]=at[2],i[c*4+3]=Math.floor(We()*4),c=(c+1)%300,u=1},x=220,p=new Float32Array(x*6),m=new Float32Array(x*6),v=Array.from({length:x},()=>({v:0,vida:1,p:Si(),d:Si()})),_=0,b=0,S=new be;S.setAttribute("position",o(p,3)),S.setAttribute("color",o(m,3)),S.boundingSphere=l;let M=new Ao(S,new xa({vertexColors:!0,transparent:!0,blending:Wn,depthWrite:!1,toneMapped:!1}));M.frustumCulled=!1,M.renderOrder=51,n.add(M);let A=420,y=new Float32Array(A*48),I=new Float32Array(A*16),B=new Uint32Array(A*24),F=[0,1,2,3].map(V=>({n:0,on:0,a:Si(),b:Si(),f:0,base:V*A}));for(let V=0;V<A*4;V++)B.set([V*4,V*4+1,V*4+2,V*4+1,V*4+3,V*4+2],V*6);let O=new be,E=o(y,3),D=o(I,1);O.setAttribute("position",E),O.setAttribute("al",D),O.setIndex(new pe(B,1)),O.boundingSphere=l;let R=new te(O,new ve({transparent:!0,depthWrite:!1,side:_e,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.010,.010,.013,a);}"}));R.frustumCulled=!1,R.renderOrder=42,n.add(R);let U=Si(),P=Si(),k=Si(),L=Si(),K=[.82,.81,.8],it=[.86,.62,.45],dt=0,_t=1;return D.onUpload(()=>{_t=0}),{tema(V){h.uniforms.luz.value=V.faros?.3:1,it=V.polvo.map(j=>j*j)},limpia(){for(let V of r)V.v=0;for(let V of v)V.v=0;u=b=1,dt&&(I.fill(0),D.clearUpdateRanges(),D.needsUpdate=!0,_t=1,dt=0);for(let V of F)V.on=0},marca(V,j,ot,Z,rt,Mt){let at=F[V];if(rt<.05){at.on=0;return}k.copy(j).addScaledVector(Z,Mt).addScaledVector(ot,.02),L.copy(j).addScaledVector(Z,-Mt).addScaledVector(ot,.02);let Ut=at.a.distanceToSquared(k);if(!at.on||Ut>60){at.on=1,at.a.copy(k),at.b.copy(L),at.f=rt;return}if(Ut<.5)return;let Wt=(at.base+at.n)*4;at.n=(at.n+1)%A,at.a.toArray(y,Wt*3),at.b.toArray(y,Wt*3+3),k.toArray(y,Wt*3+6),L.toArray(y,Wt*3+9),I[Wt]=I[Wt+1]=at.f*.62,I[Wt+2]=I[Wt+3]=rt*.62,at.a.copy(k),at.b.copy(L),at.f=rt,E.addUpdateRange(Wt*3,12),_t||D.addUpdateRange(Wt,4),E.needsUpdate=D.needsUpdate=!0,dt=1},humo(V,j,ot,Z,rt){U.copy(j).multiplyScalar(.16+We()*.12).addScaledVector(ot,.8+We()*1.6),U.x+=(We()-.5)*2.2,U.z+=(We()-.5)*2.2,g(P.copy(V).addScaledVector(ot,.18),U,.5+We()*.35,2.6+We()*2.4*Z,.55+We()*.7,.34*Z,rt?it:K)},golpe(V,j,ot,Z){for(let rt=0;rt<12*Z;rt++)U.set(We()-.5,We()*.25,We()-.5).multiplyScalar(9*Z).addScaledVector(ot,.25+We()*.2).addScaledVector(j,1),g(V,U,.5,2.4+2*Z,.5+We()*.5,.3,it)},chispa(V,j,ot,Z){let rt=Math.ceil(9*Z);b=1;for(let Mt=0;Mt<rt;Mt++){let at=v[_];_=(_+1)%x,at.p.copy(V),at.d.copy(ot).multiplyScalar(.45+We()*.45).addScaledVector(j,2+We()*7),at.d.y+=We()*6,at.d.x+=(We()-.5)*6,at.d.z+=(We()-.5)*6,at.v=at.vida=.18+We()*.4}},paso(V,j){if(h.uniforms.alto.value=j*.5,h.uniforms.tope.value=Math.min(1e3,j*.6),u){let ot=0,Z=Math.exp(-2.4*V);for(let rt=0;rt<300;rt++){let Mt=r[rt];if(Mt.v<=0){i[rt*4+1]=0;continue}ot++,Mt.v-=V;let at=1-Math.max(0,Mt.v)/Mt.vida;Mt.d.multiplyScalar(Z),Mt.d.y+=.9*V,Mt.p.addScaledVector(Mt.d,V),Mt.r+=Mt.g*V,e[rt*3]=Mt.p.x,e[rt*3+1]=Mt.p.y,e[rt*3+2]=Mt.p.z,i[rt*4]=Mt.s0+(Mt.s1-Mt.s0)*Math.sqrt(at),i[rt*4+1]=Mt.v>0?Mt.a*Math.min(1,at*7)*(1-at)*(1-at*.3):0,i[rt*4+2]=Mt.r}d.attributes.position.needsUpdate=d.attributes.dat.needsUpdate=d.attributes.col.needsUpdate=!0,u=ot}if(f.visible=u>0,b){let ot=0;for(let Z=0;Z<x;Z++){let rt=v[Z],Mt=Z*6;if(rt.v<=0){m[Mt]=m[Mt+1]=m[Mt+2]=0;continue}ot++,rt.v-=V,rt.d.y-=22*V,rt.p.addScaledVector(rt.d,V);let at=Math.max(0,rt.v/rt.vida);p[Mt]=rt.p.x,p[Mt+1]=rt.p.y,p[Mt+2]=rt.p.z,p[Mt+3]=rt.p.x-rt.d.x*.022,p[Mt+4]=rt.p.y-rt.d.y*.022,p[Mt+5]=rt.p.z-rt.d.z*.022,m[Mt]=5*at,m[Mt+1]=2.6*at*at,m[Mt+2]=.7*at*at*at}S.attributes.position.needsUpdate=S.attributes.color.needsUpdate=!0,b=ot}M.visible=b>0,R.visible=dt>0}}}var ae={steer:0,gas:0,brake:0,digital:!0,tope:.65,visto:!1,sin:!1,nombre:"",pad:null,m:null},zn=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,zr=(n,t,e)=>n<t?t:n>e?e:n,Xi=[],za={},nr={x:0,b:0},Qf=n=>Xi.push(n),we=(n,t)=>{let e=n.buttons[t];return e===void 0?0:typeof e=="number"?e:e.value||(e.pressed?1:0)},ai=(n,t)=>n.axes[t]||0,Kg={},ih=(n,t,e)=>{let i=ai(n,t),s=n.index+":"+t;return Math.abs(i)>.02&&(Kg[s]=1),Math.max(we(n,e),Kg[s]?(i+1)/2:0)};function Gf(n){let t=/054c|sony|playstation|dualshock|dualsense|^wireless controller/i.test(n.id||"");if(n.mapping!=="standard"&&t&&n.axes.length>=10){let e=ai(n,9),i=e>1.05||e<-1.05||e===0?-1:Math.round((e+1)*3.5),s=(...r)=>r.includes(i)?1:0;return{x:ai(n,0),y:ai(n,1),gas:ih(n,4,7),freno:ih(n,3,6),equis:we(n,1),o:we(n,2),cuadrado:we(n,0),triangulo:we(n,3),l1:we(n,4),r1:we(n,5),opciones:we(n,9),arriba:s(0,1,7),der:s(1,2,3),abajo:s(3,4,5),izq:s(5,6,7)}}return n.mapping!=="standard"&&t&&n.axes.length>=6?{x:ai(n,0),y:ai(n,1),gas:ih(n,5,7),freno:ih(n,2,6),equis:we(n,0),o:we(n,1),cuadrado:we(n,3),triangulo:we(n,2),l1:we(n,4),r1:we(n,5),opciones:we(n,9),arriba:ai(n,7)<-.5?1:0,abajo:ai(n,7)>.5?1:0,izq:ai(n,6)<-.5?1:0,der:ai(n,6)>.5?1:0}:{x:ai(n,0),y:ai(n,1),gas:we(n,7),freno:we(n,6),equis:we(n,0),o:we(n,1),cuadrado:we(n,2),triangulo:we(n,3),l1:we(n,4),r1:we(n,5),opciones:we(n,9),arriba:we(n,12),abajo:we(n,13),izq:we(n,14),der:we(n,15)}}var kf=n=>Math.abs(n.x)>.3||Math.abs(n.y)>.3||n.gas>.2||n.freno>.2||n.equis||n.o||n.cuadrado||n.triangulo||n.opciones||n.arriba||n.abajo||n.izq||n.der||n.r1||n.l1,Hr=-1,oC={},qo={};function lC(){if(ae.sin)return[];try{let n=navigator.getGamepads?navigator.getGamepads():[],t=[];for(let e of n)e&&e.connected!==!1&&e.buttons.length>5&&t.push(e);return t}catch{return ae.sin=!0,Xi.push("sinmando"),[]}}var cC=[["equis","ok"],["o","o"],["cuadrado","cuadrado"],["triangulo","triangulo"],["opciones","pausa"],["r1","r1"],["l1","l1"]],uC=["arriba","abajo","izq","der"];typeof addEventListener<"u"&&(addEventListener("gamepadconnected",n=>{Xi.push("conectado"),ae.nombre=n.gamepad.id}),addEventListener("gamepaddisconnected",n=>{n.gamepad.index===Hr&&(Hr=-1,Xi.push("desconectado"))}),addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"){(n.code==="Enter"||n.code==="Escape")&&n.target.blur();return}if(n.ctrlKey||n.metaKey||n.altKey)return;let t=n.code;/^(Arrow|Space|Backspace|Tab$)/.test(t)&&n.preventDefault(),n.repeat||(za[t]=1);let e={ArrowUp:"arriba",ArrowDown:"abajo",ArrowLeft:"izq",ArrowRight:"der",KeyW:"arriba",KeyS:"abajo",KeyA:"izq",KeyD:"der"}[t]||!n.repeat&&{Enter:"enter",NumpadEnter:"enter",Space:"espacio",KeyR:"reinicia",Delete:"reinicia",Backspace:"borra",Escape:"escape",KeyP:"pausa",KeyC:"camara",KeyM:"mudo",KeyF:"pantalla",KeyQ:"antes",KeyE:"despues",KeyN:"anade",KeyZ:"deshace"}[t];e&&Xi.push(e)}),addEventListener("keyup",n=>{za[n.code]=0}),addEventListener("blur",()=>{for(let n in za)za[n]=0}));function Xg(n,t,e,i){let s=null,r=l=>{let c=n.getBoundingClientRect(),u=l.clientX-c.left-c.width/2;nr.x=Math.abs(u)<8?0:zr(Math.sign(u)*(Math.abs(u)-8)/(48*ae.tope),-1,1),t.style.transform=`translateX(${zr(u,-c.width*.34,c.width*.34)}px)`,n.classList.add("on")},a=l=>{l.pointerId===s&&(s=null,nr.x=0,t.style.transform="",n.classList.remove("on"))},o=["pointerup","pointercancel","lostpointercapture"];n.addEventListener("pointerdown",l=>{l.preventDefault(),s=l.pointerId,n.setPointerCapture(s),i(),r(l)}),n.addEventListener("pointermove",l=>{l.pointerId===s&&r(l)});for(let l of o)n.addEventListener(l,a);e.addEventListener("pointerdown",l=>{l.preventDefault(),e.setPointerCapture(l.pointerId),nr.b=1,e.classList.add("on")});for(let l of o)e.addEventListener(l,()=>{nr.b=0,e.classList.remove("on")})}var Yo=(n,t)=>za[n]||za[t]?1:0;function qg(n){let t=Yo("ArrowRight","KeyD")-Yo("ArrowLeft","KeyA"),e=!0,i=Yo("ArrowUp","KeyW"),s=Math.max(Yo("ArrowDown","KeyS"),Yo("Space"),nr.b);nr.x&&(t=nr.x,e=!1),zn&&!i&&(i=nr.b?0:1);let r=lC(),a=null,o=null;if(ae.pad=ae.m=null,r.length){for(let x of r){let p=Gf(x);kf(p)&&(Hr<0||x.index!==Hr&&!r.some(m=>m.index===Hr&&kf(Gf(m))))&&(Hr=x.index),x.index===Hr&&(a=x,o=p)}o||(a=r[0],o=Gf(a)),ae.pad=a,ae.m=o,ae.nombre=a.id,kf(o)&&(ae.visto=!0);let l=.07,c=Math.abs(o.x);c>l&&(t=Math.sign(o.x)*Math.min(1,(c-l)/(ae.tope-l)),e=!1),(o.izq||o.der)&&(t=(o.der?1:0)-(o.izq?1:0),e=!0);let u=x=>x<.06?0:Math.min(1,(x-.06)/.7),d=u(o.gas),h=u(o.freno);zn&&(d||h||c>l)&&(i=0),i=Math.max(i,d),s=Math.max(s,h);let f=oC[a.index]||={};for(let[x,p]of cC){let m=o[x]>.5;m&&!f[x]&&Xi.push(p),f[x]=m}let g={arriba:o.arriba||o.y<-.6,abajo:o.abajo||o.y>.6,izq:o.izq||o.x<-.6,der:o.der||o.x>.6};for(let x of uC){if(!g[x]){qo[x]=0;continue}let p=qo[x]||0;p?(qo[x]=p-n)<=0&&(Xi.push(x),qo[x]=.11):(Xi.push(x),qo[x]=.42)}}return ae.steer=zr(t,-1,1),ae.gas=zr(i,0,1),ae.brake=zr(s,0,1),ae.digital=e,Xi.length?Xi.splice(0):hC}var hC=[];function Yg(n,t){try{ae.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:zr(n,0,1),weakMagnitude:zr(n*.7,0,1)})?.catch?.(()=>{})}catch{}}var jg=()=>/054c|sony|playstation|dualshock|dualsense|wireless controller/i.test(ae.nombre),qi=()=>/045e|xbox|xinput/i.test(ae.nombre);var ap={};jp(ap,{_estado:()=>rp,ambiente:()=>ip,beep:()=>an,burst:()=>ji,cae:()=>qf,cambia:()=>Yf,control:()=>ep,creditos:()=>Kf,elige:()=>Zf,engine:()=>gs,fanfare:()=>iA,golpe:()=>Xf,llega:()=>np,musica:()=>oh,pasa:()=>ka,reg:()=>kr,reinicia:()=>ah,remate:()=>tp,tic:()=>$f,toggleMute:()=>sp,turbo:()=>jf,unlock:()=>ir,victoria:()=>tl});var Ee,sh,jo=!1,Wf,$o,rh=!1,Zt=null,Zn=(n,t=sh)=>{let e=Ee.createGain();return e.gain.value=n,e.connect(t),e},eA=(n,t,e)=>{let i=Ee.createOscillator();return i.type=n,i.frequency.value=t,i.connect(e),i.start(),i},Vf;function Zo(n=1){let t=Ee.createBufferSource();return t.buffer=Vf,t.loop=!0,t.playbackRate.value=n,t.start(0,Math.random()),t}var Yi=(n,t,e,i)=>{let s=Ee.createBiquadFilter();return s.type=n,s.frequency.value=t,s.Q.value=e,s.connect(i),s},Kf=" Neum\xE1ticos y golpes: grabaciones libres (CC0) de Landeplage y Kenney; motor y m\xFAsica, hechos para el juego.",kr={l:null,t:0},ms=(n,...t)=>kr.l?(kr.l.push([kr.t,n,...t]),!0):!1;function ir(){if(kr.l)return;if(Ee){Ee.state!=="running"&&Ee.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ee=new n({latencyHint:"interactive"});let t=Ee.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,t.connect(Ee.destination),sh=Zn(jo?0:.8,t),Vf=Ee.createBuffer(1,Ee.sampleRate*2,Ee.sampleRate);let e=Vf.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;fC();let i=window.SONIDO;if(i){$o=i.i;let s=Uint8Array.from(atob(i.d),r=>r.charCodeAt(0)).buffer;new Promise((r,a)=>{Ee.decodeAudioData(s,r,a)?.then?.(r,a)}).then(r=>{Wf=r,dC()}).catch(()=>{})}}var Zg=(n,t)=>{let e=Ee.createBufferSource(),[i,s]=$o[n];return e.buffer=Wf,e.loop=!0,e.loopStart=i,e.loopEnd=i+s,e.connect(t),e.start(0,i+Math.random()*s),e};function dC(){let n=Zn(0),t=Yi("lowpass",9e3,.3,n),e=Yi("peaking",180,.8,t);e.gain.value=3,Zt={sal:n,tono:t,on:[],off:[],rpm:1300,gas:0};for(let i in $o)if(/^[ab]\d/.test(i)){let s=Zn(0,e);(i[0]==="a"?Zt.on:Zt.off).push({r:+i.slice(1),g:s,s:Zg(i,s)})}Zt.on.sort((i,s)=>i.r-s.r),Zt.off.sort((i,s)=>i.r-s.r),Zt.goma=Zn(0),Zt.gomaF=Yi("bandpass",1300,.5,Zt.goma),Zt.gomaS=Zg("goma",Zt.gomaF),Zt.gomaS.connect(Zt.goma),Zt.viento=Zn(0),Zo(.5).connect(Zt.vientoF=Yi("bandpass",500,.5,Zt.viento)),Zt.muro=Zn(0);{let i=Yi("bandpass",1900,.7,Zt.muro);Zo(.8).connect(i);let s=Yi("bandpass",620,2.5,Zt.muro);Zo(.33).connect(s)}Zt.rodar=Zn(0),Zo(.22).connect(Yi("lowpass",260,.4,Zt.rodar)),rh=!0}var Gr=(n,t,e)=>n<t?t:n>e?e:n;function gs(n){if(ms("engine",n)||!rh)return;let t=Ee.currentTime,e=(o,l,c=.04)=>o.setTargetAtTime(l,t,c);if(!n){e(Zt.sal.gain,0,.09);for(let o of[Zt.goma,Zt.viento,Zt.muro,Zt.rodar])e(o.gain,0,.06);return}let s=1300+(n.parado?n.gas?.62+.05*Math.sin(t*31):.05:Gr(n.rpm||0,0,1))*7600;n.v<3&&!n.parado&&(s=Math.max(s,1300+2600*n.gas)),Zt.rpm+=(s-Zt.rpm)*.35,Zt.gas+=((n.cambio>0?.12:n.gas)-Zt.gas)*.3,s=Zt.rpm;for(let[o,l]of[[Zt.on,Math.sqrt(Zt.gas)],[Zt.off,Math.sqrt(1-Zt.gas)*.75]])for(let c=0;c<o.length;c++){let u=o[c],d=o[c+1],h=o[c-1],f=0;s>=u.r&&(!d||s<d.r)?f=d?Math.cos((s-u.r)/(d.r-u.r)*Math.PI/2):1:s<u.r&&(!h||s>=h.r)&&(f=h?Math.sin((s-h.r)/(u.r-h.r)*Math.PI/2):1),e(u.g.gain,f*l,.025),e(u.s.playbackRate,Gr(s/u.r,.5,2),.025)}e(Zt.sal.gain,.34+.22*Zt.gas+.08*s/9e3),e(Zt.tono.frequency,3200+7e3*Zt.gas);let r=Gr(n.chirria||0,0,1);e(Zt.goma.gain,r>.12?.16+.36*r:0,.05),e(Zt.gomaS.playbackRate,.82+.16*r+.12*Gr(n.v/80,0,1),.08);let a=Gr(n.v/95,0,1.2);e(Zt.viento.gain,a*a*.3+(n.aire?.06:0),.1),e(Zt.vientoF.frequency,350+900*a,.1),e(Zt.rodar.gain,n.aire?0:a*.3,.06),e(Zt.muro.gain,n.raspa>.5&&n.v>5?.28+.25*a:0,.03)}var nA=(n,t,e=1)=>{if(!rh)return;let i=Ee.createBufferSource();i.buffer=Wf,i.playbackRate.value=e,i.connect(Zn(t)),i.start(0,$o[n][0],$o[n][1])},Xf=n=>{ms("golpe",n)||(nA("golpe",.5+.7*n,1.15-.4*n),ji(700,.18,.25*n,200))},qf=n=>{ms("cae",n)||(nA("golpe",.35+.6*n,.62),ji(140,.22,.32*n,60))},Yf=()=>{ms("cambia")||ji(260,.09,.16,900)},jf=()=>{if(!ms("turbo")&&(ji(420,1,.42,3600),Ee)){let n=Ee.currentTime,t=Zn(0),e=eA("sawtooth",90,Yi("lowpass",900,2,t));t.gain.setValueAtTime(1e-4,n),t.gain.exponentialRampToValueAtTime(.16,n+.06),t.gain.exponentialRampToValueAtTime(.001,n+.8),e.frequency.exponentialRampToValueAtTime(320,n+.5),e.stop(n+.9)}};function an(n=660,t=.15,e="square",i=.18,s=0){if(ms("beep",n,t,e,i,s)||!Ee)return;let r=Ee.currentTime+s,a=Zn(0),o=eA(e,n,a);a.gain.setValueAtTime(i,r),a.gain.exponentialRampToValueAtTime(.001,r+t),o.stop(r+t+.05)}function ji(n,t,e,i=0){if(!Ee)return;let s=Ee.currentTime,r=Zn(e),a=Yi("bandpass",n,1,r),o=Zo();i&&a.frequency.exponentialRampToValueAtTime(i,s+t),o.connect(a),r.gain.exponentialRampToValueAtTime(.001,s+t),o.stop(s+t+.05)}var ka=()=>an(620,.05,"triangle",.1),Zf=()=>{an(520,.06,"triangle",.14),an(780,.09,"triangle",.14,.05)},ah=()=>{ms("reinicia")||ji(1800,.16,.22,420)},$f=n=>{if(ms("tic",n))return;let t=[0,2,4,7,9][n%5]+12*Math.floor(n/5%2),e=294*Math.pow(2,t/12);an(e,.16,"triangle",.2),an(e*2,.08,"square",.035),ji(240,.12,.3,90)},tp=()=>{[294,370,440,587].forEach((n,t)=>an(n,.5,"triangle",.16,t*.05)),ji(160,.3,.35,60)},ep=(n,t)=>{let e=587*Math.pow(2,n*2/12);an(e,.1,"triangle",.22),an(e*(t?1.5:.75),.2,"triangle",.22,.09)},np=()=>{an(523,.16,"triangle",.22),an(440,.26,"triangle",.2,.13)},tl=()=>iA(),iA=()=>[523,659,784,1047].forEach((n,t)=>an(n,.35,"triangle",.25,t*.11)),jn=null,$g=!1,sA=!0,Jf=0,Ga=(n,t,e)=>(e=Gr((e-n)/(t-n),0,1),e*e*(3-2*e));function fC(){if(window.MUSICA)return tA();if($g||!window.MUSICA_URL)return;$g=!0;let n=document.createElement("script");n.src=window.MUSICA_URL,n.onload=()=>tA(),document.head.append(n)}async function tA(){if(jn||!Ee)return;let n=Ee,t=window.MUSICA,e=Zn(0),i=Yi("lowpass",500,.7,e);jn={bus:e,f:i,g:{},listo:!1};try{let s=await Promise.all(Object.entries(t.c).map(async([a,o])=>{let l=Uint8Array.from(atob(o.d),c=>c.charCodeAt(0)).buffer;return[a,o.l,await new Promise((c,u)=>{n.decodeAudioData(l,c,u)?.then?.(c,u)})]})),r=n.currentTime+.08;for(let[a,o,l]of s){let c=n.createBufferSource(),u=Zn(0,i);c.buffer=l,c.loop=!0,c.loopStart=t.m,c.loopEnd=t.m+o,c.connect(u),c.start(r,t.m),jn.g[a]=u}jn.listo=!0,window.MUSICA=null}catch{jn={listo:!1}}}function oh(n){sA=n,Jf=0}function ip(n){if(ms("ambiente",{...n})||!jn?.listo)return;let t=Ee.currentTime;if(t-Jf<.06)return;Jf=t;let e=0,i=0,s=0,r=0,a=900,o=.2,l=n.v/91;n.state==="run"?(e=.95,i=Ga(.03,.3,l),s=Ga(.28,.66,l)*.85,r=Ga(.6,.86,l)*(n.delante?1:.55),a=420*Math.pow(42,Ga(0,.5,l)),o=.25+.05*n.turbo):n.state==="result"?(e=.95,i=1,s=.9,r=n.delante?1:0,a=n.delante?16e3:900,o=.26):n.state==="count"?(i=.5,s=.7,a=700,o=.2):n.state==="obra"?(e=Ga(.05,.25,n.obra),i=Ga(.3,.5,n.obra),s=.8,a=700*Math.pow(18,n.obra),o=.25):n.state==="final"?(e=.9,i=1,s=.9,r=1,a=16e3,o=.26):n.state==="menu"?(i=.55,s=.95,a=2200,o=.22):(i=.5,s=.8,a=1100,o=.2),n.paused&&(o*=.45,a=500),(!n.on||!sA)&&(o=0);let c=(d,h,f)=>d.setTargetAtTime(h,t,f),u=n.state==="run"?.22:.5;c(jn.g.bateria.gain,e,.08),c(jn.g.bajo.gain,i,u),c(jn.g.acordes.gain,s,u),c(jn.g.melodia.gain,r,u),c(jn.f.frequency,Gr(a,80,18e3),n.state==="run"?.12:.35),c(jn.bus.gain,o,.25)}function sp(){return jo=!jo,sh&&(sh.gain.value=jo?0:.8),jo}var rp=()=>({ac:Ee?.state,listo:rh,rpm:Zt?.rpm,musica:!!jn?.listo});var Tt=n=>document.querySelector(n),Ti=(n,t,e)=>n<t?t:n>e?e:n,op=(n,t,e)=>n+(t-n)*e,Rp=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},fl=(n,t)=>{try{return localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}},Ke=n=>n==null?"--.---":n.toFixed(3),me=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),yA=n=>(n<=0?"\u2212":"+")+Math.abs(n).toFixed(3),pC=["#d4001c","#0a4dff","#ffc000","#12b83a","#7a1fe0","#ff5a00","#00b8c4","#f0308c"],bA=["#ff3b50","#3f7dff","#f2b200","#22c24a","#9a5cff","#ff7a1f","#12c4d2","#ff5cab"],wh=n=>pC[(n-1)%8],Ii=n=>bA[(n-1)%8],ht=Object.assign({names:["Jugador 1","Jugador 2"],fuel:120,maps:3,modo:"azar",tema:"todos",circ:0,quality:"auto",music:!0,sombra:"todos",sv:0,giro:"alta",pide:{},resto:"sorpresa",mio:""},Rp("ca.cfg",{})),wA={normal:.8,alta:.65,maxima:.5};ht.sv!==2&&(ht.sombra="todos",ht.sv=2);wA[ht.giro]||(ht.giro="alta");ae.tope=wA[ht.giro];(!Array.isArray(ht.names)||!ht.names.length)&&(ht.names=["Jugador 1","Jugador 2"]);(!ht.pide||typeof ht.pide!="object")&&(ht.pide={});var Ah=()=>fl("ca.cfg",ht),xh=(document.querySelector('script[src*="juego."]')?.getAttribute("src").match(/juego\.([0-9a-f]{8})\.js/)||[])[1]||"",oe=new Zu(Tt("#c"),Bf()),Ge=new eh,Va=new nh,Ei=Jg(),Wr=[],vs=Wg(oe.es);oe.es.add(Ei.root);var mC=n=>{if(!Wr[n]){let t=Wr[n]=Vu(Vg());t.root.visible=!1,oe.es.add(t.root)}return Wr[n]},gC={ultra:3,alta:2,media:1,baja:0},sl=(()=>{try{let n=oe.gl.getExtension("WEBGL_debug_renderer_info");return String(oe.gl.getParameter(n?n.UNMASKED_RENDERER_WEBGL:oe.gl.RENDERER))}catch{return""}})(),CA=()=>/swiftshader|llvmpipe|basic render/i.test(sl)?0:zn?/Adreno.* [3-5]\d\d|Mali-[T4]|Mali-G[35]|PowerVR/i.test(sl)?1:2:/RTX|GTX|Radeon RX|Radeon Pro|Apple M|Intel.*Arc/i.test(sl)?3:/Intel.*(U?HD) Graphics/i.test(sl)?1:2;function Dp(){let n=ht.quality==="auto"?Rp("ca.cal",CA()):gC[ht.quality]??2;oe.escala=1,Va.techo=1,oe.calidad(n),_A()}function _A(){oe.tam(),Ge.aspecto(innerWidth/innerHeight)}addEventListener("resize",()=>{_A(),dl(0,1)});var bt="carga",Y=null,Yt=null,re=null,st=null,wp=null,SA=null,rl=0,Ja=[],dh=0,rr=0,pl=[],As=null,Xe=!1,Be=0,ke=null,Fn=null,EA=0,Ae=null,$e=0,fh=1,li=0,al=0,ml={p:new z,q:new je},Wa={p:new z,q:new je},el=new z,lh=new je,AC=new je,oi={steer:0,gas:0,brake:0,digital:!0},Cp=n=>{n.p.fromArray(st.p),n.q.fromArray(st.q)},qa=()=>{Cp(Wa),Cp(ml),Ge.snap=!0,vs.limpia(),lr=0},Xr=()=>Y.m.j[Y.m.cur],gl=()=>Y.jug[Y.m.cur],xC=()=>new Promise(n=>setTimeout(n,0));async function BA(n){let t=Fr[n%Fr.length],e={...t,clave:"f"+n%Fr.length,fijo:n%Fr.length,layout:t.layout||Bu,y0:t.y0||14};return e.casa=await Ua(e.layout,e.y0),e}var Kr=n=>n==="mios"?Ci().map(t=>({clave:"m"+t.id,nombre:t.nombre,tema:t.tema,como:t.como,m:t})):Fr.map((t,e)=>({clave:"f"+e,nombre:t.nombre,tema:t.tema,como:"fijo",m:{layout:t.layout||Bu}}));async function Ch(n){if(n?.[0]==="m"){let t=Mf(n.slice(1));if(t){if(t.casa.v!==2&&Go(t.layout)){let e=await Ua(t.layout,t.y0);e.t<99&&!e.caidas&&(t.casa={...e,ghost:null},Lr(t,t.como))}return{...t,clave:n}}}return BA(+n?.slice(1)||0)}async function fr(n){let t=Us(n.layout,n.y0);if(!await oe.pon(t,n.tema,n.semilla||1,xC))return!1;re=t,Yt=n,SA=Gg(re);let e=mf(re,3),i=n.casa||{};return wp=Ra(re,s=>e(s)*(i.f??.5),i.k??.96),vs.tema(tr[n.tema]),st=Dr(re),qa(),n.oro=Ag(n.casa.t),n.firma=Hn(n.layout),Ae=ko(n.firma),await oe.calienta(Ge.c),!0}function _h(){if(Y?.m?.lider>=0){let n=Y.jug[Y.m.lider];return{t:Y.m.j[Y.m.lider].best,nombre:n.nombre,cp:Y.m.j[Y.m.lider].cp}}return Ae?{t:Ae.t,nombre:"\u{1F3C6} "+Ae.name,cp:Ae.cp}:Yt.casa.t<99?{t:Yt.casa.t,nombre:"la casa",cp:Yt.casa.cp}:{t:null,nombre:"nadie",cp:null}}var nl=[];function TA(){nl.length=0;let n=Y?.m,t=ht.sombra,e=(i,s)=>s&&i!==n.cur&&nl.push([s,Ii(Y.jug[i].num),Y.jug[i].num]);return n&&t==="todos"?n.j.forEach((i,s)=>e(s,i.ghost||s===n.lider&&n.ghost)):(n?.lider>=0&&/lider|dos/.test(t)&&e(n.lider,n.ghost),Ae?.ghost&&/record|dos/.test(t)&&!(nl.length&&Ae.t===n.j[n.lider].best)&&nl.push([Ae.ghost,"#ffd35a",0])),nl}var Gn=0,cl=!1,_p=null,Sh=!1,cr=()=>[...document.querySelectorAll("#over .nav")];function Ne(n,t="",e=null){let i=Tt("#over");i.className=t,i.innerHTML=n?`<div class="card">${n}</div>`:"",i.style.display=n?"flex":"none",_p=e,Sh=!1,IA();let s=cr(),r=s.findIndex(a=>a.classList.contains("big"));Gn=Math.max(0,r),ur()}var Eh=()=>Tt("#over").style.display==="flex",IA=()=>{Tt("#touch").style.display=zn&&!Eh()&&/run|count|result/.test(bt)?"block":"none"};function ur(){let n=cr();n.length&&(Gn=(Gn+n.length)%n.length,n.forEach((t,e)=>t.classList.toggle("foc",cl&&e===Gn)),cl&&n[Gn].scrollIntoView({block:"nearest"}))}var Lt=(n,t,e)=>`<button class="nav${e?" big":""}" data-a="${n}"><span>${t}</span></button>`;var Ri=n=>{Tt("#hud").style.display=n?"block":"none",IA()},rA=[["auto","Auto"],["ultra","Ultra"],["alta","Altos"],["media","Medios"],["baja","Ligeros"]],lp=[60,90,120,180,300],vC=["todos",...wi],Qa=(n,t,e)=>n[(Math.max(0,n.indexOf(t))+e+n.length)%n.length],MC=n=>n<60?n+" s":(n/60).toString().replace(".",",")+" min",yC=()=>Object.values(ht.pide).reduce((n,t)=>n+Math.max(0,t),0),RA=n=>420+Object.entries(n).reduce((t,[e,i])=>t+Math.max(0,i)*(Uo[e]+100),0),bC=()=>Math.round(Math.max(1950,RA(ht.pide))/80),wC=()=>{let n=yC();return n?n+(n===1?" elegida":" elegidas"):Object.values(ht.pide).some(t=>t<0)||ht.resto==="curvas"?"A medida":"Sorpresa"},cp={normal:["Normal",.8],alta:["Alta",.65],maxima:["M\xE1xima",.5]},up=[["todos","Todos los coches"],["lider","Quien va primero"],["record","R\xE9cord hist\xF3rico"],["dos","Las dos"],["no","Ninguna"]],DA={azar:"Al azar \u{1F3B2}",fijos:"Los 12",mios:"Los m\xEDos \u2B50"},CC=(n,t,e)=>((n+t)%e+e)%e,_C={jug:["Jugadores",()=>ht.names.length,n=>{let t=Ti(ht.names.length+n,1,16);for(;ht.names.length<t;)ht.names.push("Jugador "+(ht.names.length+1));ht.names.length=t}],maps:["Mapas",()=>ht.maps,n=>{ht.maps=Ti(ht.maps+n,1,12)}],modo:["Tipo de mapas",()=>DA[ht.modo],n=>{ht.modo=Qa(Ci().length?["azar","fijos","mios"]:["azar","fijos"],ht.modo,n),oA()},()=>UA()],sitio:[()=>ht.modo==="azar"?"Paisaje":"Empezar en",()=>ht.modo==="azar"?ht.tema==="todos"?"Todos":tr[ht.tema].nombre:Al().nombre,n=>{if(ht.modo==="azar")ht.tema=Qa(vC,ht.tema,n);else{let t=Kr(ht.modo),e=CC(t.findIndex(i=>i.clave===Al().clave),n,t.length);ht.modo==="mios"?ht.mio=t[e].clave:ht.circ=e}oA()}],fuel:["Gasolina por mapa",()=>MC(ht.fuel),n=>{ht.fuel=lp[Ti(Math.max(0,lp.indexOf(ht.fuel))+n,0,lp.length-1)]}],cal:["Gr\xE1ficos",()=>rA.find(n=>n[0]===ht.quality)?.[1]||"Auto",n=>{ht.quality=Qa(rA.map(t=>t[0]),ht.quality,n),Dp()}],giro:["Giro",()=>cp[ht.giro][0],n=>{ht.giro=Qa(Object.keys(cp),ht.giro,n),ae.tope=cp[ht.giro][1]}],sombra:["Sombra",()=>up.find(n=>n[0]===ht.sombra)?.[1]||up[0][1],n=>{ht.sombra=Qa(up.map(t=>t[0]),ht.sombra,n)}],musica:["M\xFAsica",()=>ht.music?"S\xED":"No",()=>{ht.music=!ht.music,oh(ht.music)}],resto:["Lo dem\xE1s",()=>ht.resto==="curvas"?"Solo curvas":"Sorpresa",()=>{ht.resto=ht.resto==="curvas"?"sorpresa":"curvas"}],ez:["Pieza",()=>"",n=>Gt.elige(n),()=>hr()],et:["Tipo",()=>"",n=>Gt.tipo(n),()=>hr()],etema:["Paisaje",()=>tr[Gt.m.tema].nombre,n=>{Gt.m.tema=Qa(wi,Gt.m.tema,n),Gt.guardado=!1}],enom:["Otro nombre",()=>"\u{1F3B2}",()=>{Gt.m.nombre=zo(Gt.m.tema),Gt.guardado=!1;let n=Tt("#enom");n&&(n.value=Gt.m.nombre)}]};function Al(){let n=Kr(ht.modo);return ht.modo==="mios"?n.find(t=>t.clave===ht.mio)||n[0]:n[ht.circ%n.length]}(ht.modo==="mios"&&!Ci().length||!DA[ht.modo])&&(ht.modo="azar");var SC=n=>n>0?String(n):n<0?"Ninguna":"Da igual";function Sp(n){if(n.startsWith("p:")){let t=n.slice(2);return[Vs[t],()=>SC(ht.pide[t]||0),e=>{let i=Ti((ht.pide[t]||0)+e,-1,3),s={...ht.pide,[t]:i};if(e>0&&RA(s)>5400)return Le("No cabe m\xE1s","#ffc21a",1500,"La vuelta pasar\xEDa de un minuto");i?ht.pide[t]=i:delete ht.pide[t];let r=Tt("#dura");r&&(r.textContent=LA())}]}return n.startsWith("ea:")?["",()=>"",t=>Gt.ajusta(n.slice(3),t),()=>hr()]:_C[n]}var LA=()=>`Vuelta de unos ${bC()} s.`,NA=n=>typeof n[0]=="function"?n[0]():n[0],FA=(n,t,e)=>`<div class="nav fila" data-f="${n}"><span>${t}</span><button data-d="-1" tabindex="-1">\u25C0</button><b>${me(e)}</b><button data-d="1" tabindex="-1">\u25B6</button></div>`,Pn=n=>{let t=Sp(n);return FA(n,NA(t),t[1]())},PA=(n,t,e)=>`<button class="nav fila" data-a="${n}"><span>${t}</span><b>${me(e)}</b></button>`;function Ka(n){let t=cr()[Gn],e=t?.dataset.f||t?.dataset.a,i=Tt("#over .card")?.scrollTop||0;n();let s=cr().findIndex(a=>(a.dataset.f||a.dataset.a)===e),r=Tt("#over .card");s>=0&&(Gn=s),r&&(r.scrollTop=i),ur()}function Ep(n,t){let e=Sp(n);if(e[2](t),Ah(),ka(),e[3])return Ka(e[3]);for(let i of document.querySelectorAll("#over [data-f]")){let s=Sp(i.dataset.f);i.firstChild.textContent=NA(s),i.querySelector("b").textContent=s[1]()}}var aA=0;function oA(){clearTimeout(aA),ht.modo!=="azar"&&(aA=setTimeout(async()=>{let n=Be,t=Al().clave;if(bt!=="menu"||Yt?.clave===t)return;let e=await Ch(t);n===Be&&bt==="menu"&&await fr(e)&&Bh()},450))}var Lp=()=>{let n=Rp("ca.partida",null);return n&&n.v===1&&(n.sin||!Go(n.mapa?.layout||[]))&&n.fis===se.ver&&Date.now()-n.cuando<12*36e5&&n.P?.m&&!n.P.m.cerrado?n:null};function Ms(){Be++,bt="menu",Y=null,Ri(!1),Zi(!1),Xe=!1,Fn=null,zt.uObra.value=1e9,zt.uSombraK.value=1;let n=Lp();Bh(),UA()}function UA(){let n=Lp();Ne(`<div><h1>BERGA<b>-MANIA</b></h1><p class="sub">Un solo mando y un dep\xF3sito para cada uno. Quien va ganando descansa; los dem\xE1s gastan gasolina para batirle.</p><p class="sub" id="turn">\u{1F4F1}\u21BB Gira el m\xF3vil para jugar en horizontal</p>
  ${Lt("start","\u25B6 CORRER",1)}${n?Lt("sigue",`\u21A9 Seguir la partida (mapa ${n.P.n} de ${n.P.mapas})`):""}</div><div>${Pn("jug")}${Pn("maps")}${Pn("modo")}${Pn("sitio")}${ht.modo==="azar"?PA("piezas","Piezas",wC()+" \u203A"):""}${Pn("fuel")}</div>
  <div><div class="dosb">${Lt("crear","\u{1F6E0} Crear mapa")}${Lt("circuitos","\u{1F3C6} R\xE9cords")}</div><div class="dosb">${Lt("nombres","\u270E Nombres")}${Lt("ayuda","\u{1F3AE} Reglas")}${Lt("opciones","\u2699 Opciones")}</div>
  <p class="mini">${xh?"versi\xF3n "+xh:""}${ae.sin?" \xB7 Aqu\xED dentro el navegador no deja usar el mando; en la p\xE1gina web s\xED.":""}</p></div>`,"ini")}function EC(){Ne(`<h2>Opciones</h2>${Pn("giro")}${Pn("sombra")}<p class="mini">Ves la \xFAltima vuelta de cada rival, con su color y su n\xFAmero; la tuya no. La del r\xE9cord hist\xF3rico, si la eliges, sale desde el principio.</p>${Pn("cal")}${Pn("musica")}<div class="dosb">${Lt("mute","\u{1F50A} Sonido")}${document.fullscreenEnabled&&!document.fullscreenElement?Lt("pantalla","\u26F6 Pantalla completa"):""}</div>${Lt("volver","Listo",1)}`,"lado","volver")}var BC="menu";function lA(){bt!=="obra"&&(BC="menu");let n=bt==="obra";Ne(`<h2>Piezas del mapa</h2><p class="sub">Elige cu\xE1ntas quieres de cada una y el juego las coloca en el orden que mejor se corre. <b id="dura">${LA()}</b></p><div class="rej">${Object.keys(Uo).map(t=>Pn("p:"+t)).join("")}${Pn("resto")}</div><div class="dosb">${Lt("piezas0","Quitar todo")}${Lt(n?"otro":"menu",n?"\u{1F3B2} Construir":"Listo",1)}</div>`,"lado ancho",n?"ficha":"menu")}var TC=n=>n?new Date(n).toLocaleDateString("es-ES",{day:"numeric",month:"short",year:"numeric"}):"";function cA(){let n=s=>{let r=ko(Hn(s.m.layout),!1);return PA("circ:"+s.clave,me(s.nombre),r?`${Ke(r.t)} \xB7 ${r.name}`:"sin r\xE9cord")},t=Kr("mios"),e=(s,r)=>r.length?`<h3>${s}</h3>${r.map(n).join("")}`:"";Ne(`<h2>Circuitos y r\xE9cords</h2><p class="sub">Entra en uno para correrlo, retocarlo o compartirlo. Se guarda todo en este navegador.</p>${e("Hechos a mano",t.filter(s=>s.como==="mano"))}${e("Al azar, guardados",t.filter(s=>s.como==="fav"))}${e("Los 12 del juego",Kr("fijos"))}${e("Al azar, los \xFAltimos corridos",t.filter(s=>s.como==="azar"))}${Lt("menu","Volver",1)}`,"lado ancho","menu"),Gn=0;let i=Tt("#over .card");i&&(i.scrollTop=0),ur()}var ar=null;async function IC(n){let t=++Be;ar={clave:n,...Kr(n[0]==="m"?"mios":"fijos").find(i=>i.clave===n)},Bp();let e=await Ch(n);t!==Be||bt!=="menu"||Yt?.clave!==n&&!await fr(e)||t!==Be||bt!=="menu"||(ar.lista=!0,Bh(),Ka(Bp))}function Bp(){let n=ar,t=n.lista,e=ko(Hn(n.m.layout),!1),i=n.clave[0]==="m",s=t&&Yt.plan;Ne(`<p class="sub">${tr[n.tema].nombre}${t?` \xB7 ${Math.round(re.meta-re.s0)} m`:""}</p><h2>${me(n.nombre)}</h2>${e?`<p>\u{1F3C6} <b>${Ke(e.t)}</b> de <b>${me(e.name)}</b>${e.cuando?`, el ${TC(e.cuando)}`:""}</p>`:"<p>Todav\xEDa no tiene r\xE9cord.</p>"}${t?`<div class="med">${Yt.oro.map(([r,a])=>`<span>${r} ${Ke(a)}</span>`).join("")}</div>${s?`<p class="mini">${OA(Yt)}</p>`:""}`:""}
  ${Lt("corre","\u25B6 Correr aqu\xED",1)}${s?`<div class="dosb">${Lt("retoca",i&&n.como==="mano"?"\u{1F6E0} Editar":"\u{1F6E0} Editar una copia")}${Lt("comparte","\u{1F517} Compartir")}</div>`:""}<div class="dosb">${e?Lt("brec","Borrar r\xE9cord"):""}${i?Lt("bmapa","Borrar mapa"):""}</div>${Lt("circuitos","Volver")}`,"lado","circuitos")}var OA=n=>(n.plan||[]).map(t=>t[0]).filter(t=>!/salida|meta|recta/.test(t)).map(t=>Vs[t]).join(" \u2192 "),ch=["",0];function uA(n){if(ch[0]===n&&$e-ch[1]<4)return ch=["",0],!0;ch=[n,$e];let t=Tt(`[data-a="${n}"] span`);return t&&(t.textContent="\xBFSeguro? Pulsa otra vez"),!1}async function RC(n){let t="https://fnha.github.io/Berga-Mania/#mapa="+bf({...n,piezas:Ho(n)});try{if(zn&&navigator.share){await navigator.share({title:"Berga-Mania: "+n.nombre,url:t});return}await navigator.clipboard.writeText(t),Le("\u{1F517} Enlace copiado","#8cff2e",2400,"\xC1brelo en la tele o en el m\xF3vil y el mapa aparece all\xED")}catch(e){if(e?.name==="AbortError")return;let i=Tt("#over .card");if(!i||Tt("#enl"))return;let s=document.createElement("input");s.id="enl",s.readOnly=!0,s.value=t,i.append(s),s.select()}}var Gt=null,DC=()=>innerHeight>innerWidth?0:Math.min(.55,(Tt("#over .card")?.getBoundingClientRect().right||0)/innerWidth);function LC(){let n=Ks(),t=n&&Pu(n.piezas);Ne(`<h2>Crear un mapa</h2><p class="sub">Se hace encadenando piezas, de la salida a la meta. Lo ves crecer en el plano y lo pruebas cuando quieras.</p>${t?Lt("ebor",`\u21A9 Seguir con \xAB${me(n.nombre||"mi mapa")}\xBB`,1):""}${Lt("enuevo","\u271A Empezar de cero",!t)}${Lt("eazar","\u{1F3B2} Partir de uno al azar y retocarlo")}${Lt("circuitos","\u{1F3C6} Editar uno guardado")}${Lt("menu","Volver")}`,"lado","menu")}function ul(n){Be++,Gt||=new Ku(()=>{bt==="editor"&&Tt("#edi")&&HA()}),Y=null,bt="editor",Xe=!1,Ri(!1),$n(),Zi(!1),li=0,Gt.abre(n),hr()}function hA(){Be++,Y=null,bt="editor",Xe=!1,Ri(!1),$n(),Zi(!1),li=0,Gt.pinta(),Gt.plano.snap=!0,hr()}function HA(){let[n,t]=Gt.estado(),e=Tt("#edi");e.className="aviso "+n,e.textContent=t}function hr(){let n=Gt.filas(),t=Gt.m.piezas.length,e=ae.visto,i=qi();Ne(`<p class="sub">\u{1F6E0} ${me(Gt.m.nombre)} \xB7 ${Math.round(Gt.tr.meta-Gt.tr.s0)} m</p>${n.map(([s,r,a])=>FA(s,r,a)).join("")}
  <div class="dosb">${Lt("emas","\u2795 A\xF1adir")}${t?Lt("emenos","\u{1F5D1} Quitar"):""}${Gt.hist.length?Lt("edes","\u21B6 Deshacer"):""}</div><p id="edi"></p>
  <div class="dosb">${t&&!Gt.mal?Lt("eprueba","\u25B6 Probar",1):""}${Lt("eguarda","\u{1F4BE} Guardar")}${Lt("esal","Salir")}</div>${e?`<p class="mini">${i?"LB RB":"L1 R1"} cambia de pieza \xB7 ${i?"Y":"\u25B3"} a\xF1ade detr\xE1s \xB7 ${i?"X":"\u25A2"} quita</p>`:zn?'<p class="mini">Toca una pieza para elegirla. Arrastra para girar y pellizca para acercar.</p>':'<p class="mini">Q y E cambian de pieza \xB7 N a\xF1ade \xB7 Supr quita \xB7 Z deshace \xB7 arrastra para girar y rueda para acercar</p>'}`,"lado ed","esal"),Gn=0,HA(),ur()}function hl(n,t){let e=t||cr()[Gn]?.dataset.f||cr()[Gn]?.dataset.a;n(),ka(),hr();let i=cr().findIndex(s=>(s.dataset.f||s.dataset.a)===e);Gn=Math.max(0,i),ur()}function dA(){let n=Gt.vale();Ne(`<h2>Guardar el mapa</h2><input id="enom" maxlength="24" value="${me(Gt.m.nombre)}">${Pn("enom")}${Pn("etema")}${n?"":`<p class="aviso ma">${Gt.mal?"As\xED todav\xEDa no se puede correr: arregla primero lo que marca en rojo.":"Antes hay que saber que se puede acabar. El piloto no puede, as\xED que ac\xE1balo t\xFA una vez en \xABProbar\xBB."}</p>`}${n?Lt("eok","\u{1F4BE} Guardar en \xABLos m\xEDos\xBB",1):""}${Lt("evuelve","Volver al editor",!n)}`,"lado ed","evuelve")}function NC(){let n=Gt.guarda();if(!n)return Le("No se ha podido guardar","#ff6b5e",2600,"El navegador no deja guardar m\xE1s cosas");let t=Gt.mapa();Ne(`<p class="sub">\u2713 Guardado en \xABLos m\xEDos\xBB</p><h2>${me(t.nombre)}</h2><p>Los r\xE9cords de este circuito se guardan desde ahora con el nombre de quien los haga.</p>${Lt("corre:m"+n,"\u25B6 Correr con todos",1)}${Lt("comparte","\u{1F517} Compartir")}${Lt("evuelve","Seguir editando")}${Lt("menu","Men\xFA")}`,"lado ed","evuelve")}async function FC(){let n=++Be;Le("Buscando un trazado\u2026","#fff",2e4);let t=await kA(Math.floor(Math.random()*2**31),QA());$n(),!(n!==Be||!t)&&ul({nombre:t.nombre,tema:t.tema,semilla:t.semilla,piezas:Ho(t)})}async function PC(){if(Gt.mal||!Gt.m.piezas.length)return;let n=++Be,t=Gt.mapa();if(Ne(""),Yt?.clave==="prueba"&&Yt.vez===Gt.n)return fA();$n(),bt="obra",ke={fase:"busca",t:0},li=1,fh=1,Tt("#obrat").textContent="Montando el mapa",Tt("#pieza").textContent=t.nombre,Tt("#obrab").style.visibility="hidden",Zi(!0),await xl(60),!(n!==Be||!await fr({...t,clave:"prueba",vez:Gt.n})||n!==Be)&&fA()}function fA(){Y=Rf(["Probando"],{mapas:1,gasolina:9999}),Y.prueba=1,Df(Y),Vo(Y),zt.uObra.value=1e9,zt.uSombraK.value=1,Zi(!1),li=0,qr(),Up(),Ih(1.6)}function UC(n){Gt.acabado(n,pl),bt="podio",Ri(!1),$n(),qr();let t=Yt.casa.t;Ne(`<p class="sub">Prueba de \xAB${me(Yt.nombre)}\xBB</p><h2>${Ke(n)}</h2><p>${t<99?`El piloto hace ${Ke(t)}.`:"Con esto el mapa queda validado: ya se puede guardar."}</p>${Lt("eprueba","\u21BB Otra vuelta",1)}${Lt("evuelve","\u{1F6E0} Volver al editor")}${Lt("eguarda2","\u{1F4BE} Guardar")}`,"lado","evuelve")}async function OC(){let n=/^#mapa=([\w-]+)$/.exec(location.hash),t=n&&wf(n[1]);if(n){try{history.replaceState(null,"",location.pathname+location.search)}catch{}if(!t)return Le("Ese enlace no trae ning\xFAn mapa","#ffc21a",3500);ul(t),Le("\u{1F517} Mapa recibido","#8cff2e",3200,t.nombre)}}function Bh(){re&&(st=Dr(re),qa(),Ei.viste(wh(1+Math.floor(Math.random()*8)),1+Math.floor(Math.random()*16)))}function HC(){Ne(`<h2>Nombres</h2><div id="names">${ht.names.map((n,t)=>`<input maxlength="14" value="${me(n)}" data-i="${t}" style="border-left-color:${Ii(t+1)}">`).join("")}</div>${Lt("menu","Listo",1)}`,"lado","menu")}function zA(){let n=(e,i,s,r)=>`<tr><td>${e}</td><td>${i}</td><td>${s}</td><td>${r}</td></tr>`,t=qi();Ne(`<h2>Mando y reglas</h2><table class="mandos"><tr><td></td><td>${t?"Mando de Xbox":"Mando de PS4"}</td><td>Teclado</td><td>M\xF3vil</td></tr>
  ${n("Acelerar",t?"RT":"R2","\u2191","Solo")}${n("Frenar",t?"LT":"L2","\u2193 o espacio","FRENO")}${n("Girar","Palanca izquierda o cruceta","\u2190 \u2192","Barra \u25C0 \u25B6")}${n("Reiniciar vuelta",t?"B":"\u25CB","R","\u21BA")}${n("Volver al \xFAltimo control",t?"X o Y":"\u25B3 o \u25A2","Intro","En la pausa")}${n("C\xE1mara",t?"RB":"R1","C","En la pausa")}${n("Pausa",t?"Men\xFA":"OPTIONS","Esc","\u275A\u275A")}</table>
  <ul class="lista"><li>Al reiniciar sigues t\xFA, con la gasolina que te queda. Al empezar, cada uno corre una vez; despu\xE9s corre siempre el \xFAltimo, hasta que adelanta a alguien o se queda sin gasolina.</li><li>Si te quedas sin gasolina a media vuelta, la terminas y cuenta, pero ya no corres m\xE1s en ese mapa.</li><li>El que va primero descansa. El mapa acaba cuando nadie puede retarle.</li><li>Puntos por mapa: 10, 6, 4, 3, 2 y 1.</li><li>Ves la \xFAltima vuelta de cada rival como sombra, con su color y su n\xFAmero; la tuya no. En Opciones puedes dejar solo la del primero o ver la del r\xE9cord hist\xF3rico.</li><li>En la pausa puedes pasar al siguiente circuito: valen los tiempos hechos.</li><li>Frena recto, antes de la curva. A m\xE1s de 210 km/h, si giras y frenas, el coche derrapa mientras lo pisas.</li><li>No hay ayudas: al looping y al tirabuz\xF3n hay que llegar lanzado y recto. No hay muros: si te sales, caes y vuelves al \xFAltimo control.</li><li>Sal recto en los saltos: en el aire sigue girando. Los muros te frenan medio segundo.</li></ul>
  <div class="dosb">${Lt("prueba","Probar el mando")}${Lt("volver","Volver",1)}</div>
  <p class="mini">Coche: adaptado de <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">\xABCar Concept\xBB</a> de Eric Chadwick (Darmstadt Graphics Group), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, sobre un modelo libre de Unity Fan; pintura y kit de carreras propios. Letra: Barlow, de Jeremy Tribby (licencia OFL).${Kf||""}</p>`,"lado ancho","volver")}function zC(){Ne(`<h2>Probar el mando</h2><p class="sub" id="pn"></p><div id="prueba"><div>${qi()?"RT":"R2"} \xB7 Acelerar<div class="ba"><i id="pg"></i></div></div><div>${qi()?"LT":"L2"} \xB7 Frenar<div class="ba"><i id="pf"></i></div></div><div>Girar<div class="ba ej"><i id="px" style="height:100%"></i></div></div><div id="pb">${[["equis","\u2715"],["o","\u25CB Reiniciar"],["cuadrado","\u25A2"],["triangulo","\u25B3 Control"],["r1","R1"],["opciones","OPTIONS"]].map(n=>`<span class="bot" data-b="${n[0]}">${n[1]}</span>`).join("")}</div></div>
  <p class="sub">Pulsa y mira si se mueve lo que toca. Para salir, mant\xE9n \u25CB un segundo.</p>${Lt("ayuda","Volver",1)}`,"lado","ayuda"),Sh=!0,ol=0}var ol=0;function GC(n){let t=ae.m,e=(a,o)=>{let l=Tt(a);l&&(l.style.transform=o)},i=Tt("#pn"),s=t?jg()?"Mando de PlayStation detectado":qi()?"Mando de Xbox detectado":"Mando detectado: "+ae.nombre.slice(0,40):ae.sin?"Aqu\xED dentro el navegador no deja usar el mando.":"No llega ning\xFAn mando. Con\xE9ctalo por Bluetooth y pulsa un bot\xF3n.";i&&i.textContent!==s&&(i.textContent=s),e("#pg",`scaleX(${ae.gas.toFixed(3)})`),e("#pf",`scaleX(${ae.brake.toFixed(3)})`);let r=Tt("#px");if(r&&(r.style.left=50+ae.steer*47+"%"),t)for(let a of document.querySelectorAll("[data-b]"))a.classList.toggle("on",t[a.dataset.b]>.5);ol=t&&t.o>.5?ol+n:0,ol>1&&(ol=0,zA())}function Le(n,t="#fff",e=1500,i=""){let s=Tt("#pop");s.innerHTML=me(n)+(i?`<small>${me(i)}</small>`:""),s.style.color=t,s.className="show",clearTimeout(Le.t),Le.t=setTimeout(()=>{s.className=""},e)}function Tp(n,t,e,i=1900){let s=Tt("#parcial");s.innerHTML=`<small>${me(n)}</small>${me(t)}`,s.style.color=e,s.className="show",clearTimeout(Tp.t),Tp.t=setTimeout(()=>{s.className=""},i)}var vh=(n,t)=>{n.textContent=t,n.className="",n.offsetWidth,n.className="bum"},$n=()=>{Tt("#pop").className="",Tt("#parcial").className="",Tt("#count").textContent=""},Zi=n=>{Tt("#obra").style.display=n?"block":"none"};function kC(){for(let n=0;n<70;n++){let t=document.createElement("div");t.className="conf",t.style.cssText=`left:${Math.random()*100}vw;background:${bA[n%8]};--x:${(Math.random()-.5)*30}vw;--g:${Math.random()*1400-700}deg;animation-duration:${2.6+Math.random()*2.6}s;animation-delay:${Math.random()*.9}s`,t.addEventListener("animationend",()=>t.remove()),document.body.append(t)}}var hp=null;async function Np(){try{(!hp||hp.released)&&(hp=await navigator.wakeLock?.request("screen"))}catch{}}async function Th(n){try{document.fullscreenElement||await document.documentElement.requestFullscreen({navigationUI:"hide"}),zn&&await screen.orientation?.lock?.("landscape")}catch{}!n&&bt==="menu"&&Ms()}document.addEventListener("fullscreenchange",()=>{bt==="menu"&&Eh()&&Tt(".ini")&&Ms()});function pA(n){ir(),Np(),zn&&Th(1);let t=typeof n=="string"&&n,e=t?t[0]==="m"?"mios":"fijos":ht.modo;Y=Rf(ht.names.map((i,s)=>i.trim()||"Jugador "+(s+1)),{mapas:t?1:ht.maps,gasolina:ht.fuel,modo:e}),Y.tema=ht.tema,e!=="azar"&&(Y.lista=Kr(e).map(i=>i.clave),Y.circ=Math.max(0,Y.lista.indexOf(t||Al().clave))),Fp(),setTimeout(()=>{let i=rp().ac;i&&i!=="running"&&Le("\u{1F507} Pulsa una tecla del ordenador","#ffc21a",4500,"El navegador la pide una vez para dejar sonar el juego")},1500)}function Fp(){Df(Y),Ri(!1),$n(),Y.modo==="azar"?Pp():JC()}var GA=()=>Y.m.j.some(n=>n.best!=null);function QC(){if(Xe=!1,gs(null),GA())return XA();Y.n--,Y.modo==="azar"?Y.vistos?.pop():Y.circ++,Fp()}async function kA(n,t){for(let e=0;e<3;e++){let i=await Cf(n+e,t,{pide:{...ht.pide},resto:ht.resto});if(i)return i}return Le("No ha cabido todo lo pedido","#ffc21a",3e3,"Este mapa sale sin elegir piezas"),Cf(n,t)}var QA=()=>ht.tema!=="todos"?ht.tema:wi[Math.floor(Math.random()*wi.length)],VC=()=>{if(Y.tema!=="todos")return Y.tema;let n=wi.filter(t=>!(Y.vistos||[]).includes(t));return n.length||(Y.vistos=Y.vistos.slice(-1),n=wi.filter(t=>!Y.vistos.includes(t))),n[Math.floor(Math.random()*n.length)]};async function Pp(n=VC(),t=Math.floor(Math.random()*2**31)){let e=++Be;bt="obra",Ne(""),Ri(!1),$n(),ke={fase:"busca",t:0},Zi(!0),Tt("#obrat").textContent=`Mapa ${Y.n} de ${Y.mapas}`,Tt("#pieza").textContent="Buscando un trazado\u2026",Tt("#obrab").style.visibility="hidden",Ge.snap=!1;let i=await kA(t,n);if(e!==Be||!i||(li=1,await xl(260),e!==Be)||!await fr(i)||e!==Be)return;Y.vistos=[...Y.vistos||[],i.tema],zt.uObra.value=0,zt.uSombraK.value=0;let s=i.plan.map(([r,a,o])=>[r,re.pts[re.bordes[a]].s,a+o<re.bordes.length?re.pts[re.bordes[a+o]].s:re.length]);await xl(60),e===Be&&(ke={fase:"sube",i:-1,t:0,dur:0,a:0,b:0,s:0,tramos:s},Ge.snap=!0,li=0,Tt("#obrat").textContent=`Construyendo \xAB${i.nombre}\xBB`,Tt("#obrab").style.visibility="visible")}var xl=n=>new Promise(t=>setTimeout(t,VA?0:n)),VA=!1;async function JC(){let n=++Be;bt="obra",Ne(""),Ri(!1),$n(),ke={fase:"busca",t:0},Y.lista||=Kr("fijos").map(e=>e.clave);let t=Y.lista[(Y.circ+Y.n-1)%Y.lista.length];if(Yt?.clave!==t){Zi(!0),Tt("#obrat").textContent=`Mapa ${Y.n} de ${Y.mapas}`;let e=await Ch(t);if(n!==Be||(Tt("#pieza").textContent=e.nombre,Tt("#obrab").style.visibility="hidden",n!==Be)||(li=1,await xl(260),n!==Be||!await fr(e)||n!==Be))return}zt.uObra.value=1e9,zt.uSombraK.value=1,Zi(!1),ke={fase:"paseo",t:0,s:60},Ge.snap=!0,li=0,Mh()}function WC(n){let t=ke;if(t.t+=n,t.fase==="sube"){for(;t.t>=t.dur;){if(t.t-=t.dur,++t.i>=t.tramos.length){t.fase="remata",t.t=0,tp();break}let[e,i,s]=t.tramos[t.i];t.a=i,t.b=s,t.dur=.32+(s-i)/430,vh(Tt("#pieza"),Vs[e]||e),$f(t.i)}if(t.fase==="sube"){let e=t.t/t.dur,i=1-(1-e)*(1-e);t.s=t.a+(t.b-t.a)*i,zt.uObra.value=t.s+40,Tt("#obrab i").style.transform=`scaleX(${(t.s/re.length).toFixed(3)})`}}else t.fase==="remata"?(zt.uObra.value=re.length+40+t.t*160,zt.uSombraK.value=Ti((t.t-.15)/.8,0,1),t.t>.95&&(zt.uObra.value=1e9,zt.uSombraK.value=1,t.fase="lista",t.t=0,Zi(!1),Mh(!0))):t.fase==="paseo"&&(t.s=60+t.t*95%Math.max(200,re.length-160))}function KC(){ke?.fase==="sube"&&(ke.i=ke.tramos.length-1,ke.t=ke.dur)}function Mh(){let n=Y.modo==="azar",t=OA(Yt),e=Yt.clave?.[0]==="m"||Ci().some(i=>i.como!=="azar"&&Hn(i.layout)===Yt.firma);Ne(`<p class="sub">Mapa ${Y.n} de ${Y.mapas} \xB7 ${tr[Yt.tema].nombre}</p><h2>${me(Yt.nombre)}</h2><p>${Math.round(re.meta-re.s0)} m</p>${t?`<p class="mini">${t}</p>`:""}<div class="med">${Yt.oro.map(([i,s])=>`<span>${i} ${Ke(s)}</span>`).join("")}</div>${Ae?`<p>\u{1F3C6} R\xE9cord: <b>${Ke(Ae.t)}</b> de <b>${me(Ae.name)}</b></p>`:""}${n?"<h3>\xBFOs gusta?</h3>":""}${Lt("turno","\u25B6 A CORRER",1)}${n?`${Lt("otro","\u{1F3B2} Otro mapa")}<div class="dosb">${Lt("piezas","\u{1F9E9} Elegir piezas")}${Lt("fav",e?"\u2B50 Guardado":"\u2606 Guardar mapa")}</div>`:Lt("salta","\u23ED Siguiente circuito")}`,"lado")}function qr(){st=Dr(re),Ja=[],dh=0,rr=0,pl=[],As=null,Hp=0,qa()}var Up=()=>Ei.viste(wh(gl().num),gl().num);function Ya(){let n=Y.m.cur,t=Vo(Y);if(Fn=null,t<0)return XA();if(qA(),Y.prueba||t===n&&Y.m.j[t].salidas)return qr(),Up(),Ih(1.2);JA()}function JA(){bt="ready",Zi(!1),zt.uObra.value=1e9,zt.uSombraK.value=1,qr(),Up(),Ri(!1),$n();let n=gl(),t=Xr(),e=_h(),i=Y.jug.length===1,s=Lf(Y,Y.m.cur);Tt("#quien").style.setProperty("--jug",Ii(n.num)),Ne(`<p class="sub">${i?"Al volante":"Pasa el mando a"}</p><h2 style="color:${Ii(n.num)}">${me(n.nombre)}</h2><p>\u26FD ${t.salidas?"Te quedan":"Tienes"} <b>${Math.ceil(t.fuel)} s</b> de gasolina</p><p>A batir: <b>${Ke(e.t)}</b> de ${me(e.nombre)}</p>${s>=0&&s!==Y.m.lider?`<p>Para soltar el mando, adelanta a <b>${me(Y.jug[s].nombre)}</b> (${Ke(Y.m.j[s].best)})</p>`:""}${Ae&&Y.m.lider>=0?`<p class="sub">\u{1F3C6} R\xE9cord: ${Ke(Ae.t)} de ${me(Ae.name)}</p>`:""}${Y.n===1&&!t.salidas?`<p class="mini">${ae.visto?qi()?"RT acelera \xB7 LT frena \xB7 B reinicia la vuelta":"R2 acelera \xB7 L2 frena \xB7 \u25CB reinicia la vuelta":zn?"El gas va solo \xB7 FRENO frena \xB7 \u21BA reinicia la vuelta":"\u2191 acelera \xB7 \u2193 frena \xB7 R reinicia la vuelta"}</p>`:""}${Lt("go",(ae.visto?qi()?"A ":"\u2715 ":"")+"SALIR",1)}`,"lado")}function Ih(n=2.4){ir(),Rg(Y),bt="count",rl=n,Xe=!1,Ne(""),Ri(!0),$n(),i_(),n>2&&(vh(Tt("#count"),"3"),an(440,.16))}var mA=0,uh=-9,dp=-9;function Op(n){if(bt==="result"&&Fn){Fn.sigue&&Ya();return}if(bt==="run"){if(Xr().fuel<=0)return n||$e-dp<2.5?(dp=-9,KA("seca")):(dp=$e,Le("\u26FD Es tu \xFAltima vuelta","#ffc21a",2300,"Reinicia otra vez para dejarla sin acabar"));EA++,qr(),ah(),Ih(1)}}function WA(){if(bt!=="run"||st.done)return;if(!As)return Op();let n=st.t,t=st.fell;Du(re,st,As.s,As.d,As.v),st.t=n,st.fell=t,st.sTot=As.s,st.seguro={s:As.s,v:As.v},qa(),ah()}function KA(n){let t=gl(),e=Xr();if(gs(null),Y.prueba)return UC(Math.round(st.t*1e3)/1e3);Fn={t:0,como:n};let i;if(Tt("#parcial").className="",n==="vuelta"){let s=Math.round(st.t*1e3)/1e3,r=_h(),a=Yt.oro.findIndex(g=>s<=g[1]),o=e.best==null?9:Yt.oro.findIndex(g=>e.best<=g[1]),l=Dg(Y,s,pl),c=Vo({jug:Y.jug,m:{...Y.m}}),u=Lf(Y,Y.m.cur);l.lider&&(Y.m.ghost=Ja),e.ghost=Ja;let d="",h="#fff",f=Ke(s);if(st.t=s,(!Ae||s<Ae.t)&&(d=Ae?`\u{1F3C6} \xA1R\xE9cord del circuito! El anterior: ${Ke(Ae.t)} de ${Ae.name}`:"\u{1F3C6} Primer r\xE9cord del circuito",Ae&&(h="#ffd35a"),Ae={t:s,name:t.nombre,ghost:Ja,cp:pl,cuando:Date.now()},XC()),l.lider){h="#8cff2e",f=(Y.jug.length>1?"\u{1F451} ":"")+f;let g=Y.jug.length>1?"Vas primero":"Tu mejor vuelta";d=d||(l.ref!=null?`${g}: ${yA(l.dif)}`:g)}else l.dif!=null&&(h="#ff6b5e",d=`Te faltan ${l.dif===0?"0.001":l.dif.toFixed(3)} s para ganar a ${Y.jug[Y.m.lider].nombre}`,Y.jug.length===1?d=`A ${l.dif.toFixed(3)} s de tu mejor vuelta`:c===Y.m.cur&&u>=0?d=`Sigues t\xFA: te faltan ${Math.max(.001,e.best-Y.m.j[u].best).toFixed(3)} s para adelantar a ${Y.jug[u].nombre}`:c>=0&&Y.m.j[c].best!=null&&(d="Ya no vas el \xFAltimo"));a>=0&&(o<0||a<o)&&(d+=` \xB7 ${Yt.oro[a][0]} ${["Diamante","Oro","Plata","Bronce"][a]}`),e.fuel<=0&&(d+=" \xB7 \u26FD Ya no corres m\xE1s"),Le(f,h,2600,d),l.lider?tl():np(),al=.35,Fn.x=l}else Nf(Y),Le("\u26FD Sin gasolina","#ff6b5e",2300,e.best!=null?"Tu mejor: "+Ke(e.best):"La vuelta a medias no cuenta"),an(160,.6,"sawtooth",.25);bt="result",i=Vo({jug:Y.jug,m:{...Y.m}}),Fn.sigue=i===Y.m.cur,Fn.dura=Fn.sigue?2.3:2.7,nx(),Rh(1)}function XC(){Yt.clave?.[0]!=="f"&&Yt.clave?.[0]!=="m"&&Lr(Yt,"azar"),xf(Yt.firma,Ae)||Le("El r\xE9cord no se ha podido guardar","#ffc21a",2500,"El navegador no deja guardar m\xE1s cosas"),$A()}function XA(){let n=Lg(Y,Yt.oro[1][1]),t=n[0];bt="podio",Ri(!1),$n(),qA(1),qr();let e=Y.m.j[t].best!=null,i=Y.jug.length===1;e&&(Ei.viste(wh(Y.jug[t].num),Y.jug[t].num),tl());let s=r=>r==null?"":Yt.oro.find(a=>r<=a[1])?.[0]||"";Ne(`<p class="sub">Mapa ${Y.n} de ${Y.mapas} \xB7 ${me(Yt.nombre)}</p><h2 style="color:${e?Ii(Y.jug[t].num):"#fff"}">${e?(i?"":"\u{1F3C1} ")+me(Y.jug[t].nombre):"Nadie ha acabado"}</h2><table>${n.map((r,a)=>{let o=Y.jug[r],l=Y.m.j[r];return`<tr><td>${a+1}</td><td style="color:${Ii(o.num)}">${me(o.nombre)}</td><td>${Ke(l.best)} ${s(l.best)}</td><td>${ex(l.best,Y.m.j[n[0]].best)}</td>${i?"":`<td>+${o.ult}</td><td><b>${o.puntos}</b></td>`}</tr>`}).join("")}</table>${Ae?`<p>\u{1F3C6} R\xE9cord del circuito: <b>${Ke(Ae.t)}</b> de <b>${me(Ae.name)}</b></p>`:""}${Lt(Jo(Y)?"sigmapa":"final",Jo(Y)?"Siguiente mapa \u25B6":i?"Terminar \u25B6":"Ver el podio \u25B6",1)}`,"lado")}function qC(){let n=Ng(Y),t=n.map(r=>Y.jug[r]),e=t.length===1;bt="final",Ri(!1),$n();try{localStorage.removeItem("ca.partida")}catch{}qr();let i=t[0];i.puntos&&(Ei.viste(wh(i.num),i.num),tl(),kC());let s=(r,a)=>t[r]?`<div><b>${me(t[r].nombre)}</b><i style="--c:${Ii(t[r].num)};height:${a}%">${r+1}</i></div>`:"<div></div>";Ne(`<p class="sub">Final \xB7 ${Y.mapas} ${Y.mapas===1?"mapa":"mapas"}</p><h2 style="color:${Ii(i.num)}">${i.puntos?(e?"":"\u{1F3C6} ")+me(i.nombre):"Sin ganador"}</h2>${e?"":`<div class="podio">${s(1,58)}${s(0,78)}${s(2,42)}</div>`}<table>${t.map((r,a)=>`<tr><td>${a+1}</td><td style="color:${Ii(r.num)}">${me(r.nombre)}</td><td>${r.victorias} ${r.victorias===1?"mapa":"mapas"}</td><td><b>${r.puntos}</b> puntos</td></tr>`).join("")}</table>${Lt("start","Revancha",1)}${Lt("menu","Men\xFA")}`,"lado","menu")}function qA(n){if(!Y?.m||Y.prueba||n&&!Jo(Y))return;let{casa:t,oro:e,firma:i,...s}=Yt,r={v:1,sin:1,fis:se.ver,cuando:Date.now(),P:Y,mapa:{...s,casa:{t:t.t,cp:t.cp,f:t.f,k:t.k,humano:t.humano}}};fl("ca.partida",r)||fl("ca.partida",{...r,P:{...Y,m:{...Y.m,ghost:null,j:Y.m.j.map(a=>({...a,ghost:null}))}}})}async function YC(){let n=Lp();if(!n)return Ms();ir(),Np(),zn&&Th(1);let t=++Be;Y=n.P,Ne(""),bt="obra",ke={fase:"busca",t:0},li=1;let e=n.mapa;e.fijo!==void 0&&(e.clave||="f"+e.fijo),e.casa?.k>0||(e.casa=await Ua(e.layout,e.y0)),t===Be&&(await xl(200),!(!await fr(e)||t!==Be)&&(li=0,Y.m.cur>=0&&Y.m.j[Y.m.cur].fuel>0&&Y.m.cur!==Y.m.lider||Y.jug.length===1&&Y.m.j[0].fuel>0?JA():Ya()))}function yh(){if(Xe||bt!=="run"&&bt!=="count")return;Xe=!0,gs(null);let n=qi(),t=(i,s,r)=>Lt(i,s+(r&&ae.visto?` <small>${r}</small>`:"")),e=!GA()||Jo(Y);Ne(`<h2>Pausa</h2>${Lt("resume","Seguir",1)}${t("retry","Reiniciar vuelta",n?"B":"\u25CB")}${t("control","Volver al \xFAltimo control",n?"Y":"\u25B3")}${Y.prueba?Lt("evuelve","\u{1F6E0} Volver al editor"):`${Y.jug.length>1?Lt("pasa","\u{1F3F3} Rendirse en este mapa"):""}${Lt("salta",e?"\u23ED Siguiente circuito":"\u{1F3C1} Acabar la partida")}${Pn("giro")}${Pn("sombra")}`}<div class="dosb">${Lt("camara","\u{1F4F7} C\xE1mara")}${Lt("mute","\u{1F50A} Sonido")}${Lt("musica","\u{1F3B5} M\xFAsica")}</div><div class="dosb">${Lt("ayuda","\u{1F3AE} Mando y reglas")}${Lt("menu","Salir al men\xFA")}</div>`,"lado","resume")}function ph(){Xe=!1,Ne(""),ll=0}function jC(){Xe=!1,gs(null),Nf(Y),Ne(""),Ya()}function Bi(n){ir();let t;[n,t]=n.split(/:(.*)/),n!=="ayuda"&&n!=="camara"&&Zf(),{start:()=>pA(),sigue:YC,opciones:EC,piezas:lA,circuitos:cA,circ:()=>IC(t),corre:()=>pA(t||ar.clave),salta:QC,ficha:Mh,piezas0:()=>{ht.pide={},ht.resto="sorpresa",Ah(),Ka(lA)},fav:()=>{Lr(Yt,"fav"),Le("\u2B50 Mapa guardado","#8cff2e",1800,"Est\xE1 en \xABLos m\xEDos\xBB"),Ka(Mh)},retoca:()=>ul({...ar.como==="mano"?{id:ar.m.id}:{},nombre:Yt.nombre,tema:Yt.tema,semilla:Yt.semilla,piezas:Ho(Yt),humano:Yt.casa.humano?{t:Yt.casa.t,cp:Yt.casa.cp}:null}),comparte:()=>RC(bt==="editor"?Gt.mapa():Yt),brec:()=>{uA("brec")&&(vf(Hn(ar.m.layout)),Ae=null,Ka(Bp))},bmapa:()=>{uA("bmapa")&&(yf(ar.clave.slice(1)),ht.modo==="mios"&&!Ci().length&&(ht.modo="azar"),cA())},crear:LC,ebor:()=>ul(Ks()),enuevo:()=>ul({piezas:[{k:"curva",lado:1,grados:90,radio:70}],tema:QA()}),eazar:FC,emas:()=>hl(()=>Gt.anade()||Le("No caben m\xE1s piezas","#ffc21a"),"et"),emenos:()=>hl(()=>Gt.quita()),edes:()=>hl(()=>Gt.deshace()),eprueba:PC,eguarda:dA,eguarda2:()=>{hA(),dA()},eok:NC,evuelve:()=>{bt==="editor"?hr():hA()},esal:()=>{$n(),Ms()},nombres:HC,ayuda:zA,prueba:zC,menu:Ms,final:qC,turno:Ya,go:()=>Ih(2.4),otro:()=>{Y.vistos?.pop(),Pp()},sigmapa:Fp,resume:ph,retry:()=>{ph(),bt==="run"&&Op(!0)},control:()=>{ph(),WA()},pasa:jC,pantalla:()=>Th(),volver:()=>{Xe?(Xe=!1,yh()):Ms()},camara:()=>{Ge.modo^=1,Le(Ge.modo?"C\xE1mara en el cap\xF3":"C\xE1mara de detr\xE1s","#fff",900)},mute:()=>Le(sp()?"Sonido apagado":"Sonido encendido"),musica:()=>{ht.music=!ht.music,Ah(),oh(ht.music),Le(ht.music?"M\xFAsica encendida":"M\xFAsica apagada")}}[n]?.()}Tt("#over").addEventListener("click",n=>{let t=n.target.closest("[data-f]");if(t){Ep(t.dataset.f,+(n.target.closest("[data-d]")?.dataset.d||1));return}let e=n.target.closest("[data-a]");e&&Bi(e.dataset.a)});Tt("#over").addEventListener("input",n=>{if(n.target.id==="enom"){Gt.m.nombre=n.target.value.trim()||Gt.m.nombre,Gt.guardado=!1;return}n.target.dataset.i!=null&&(ht.names[+n.target.dataset.i]=n.target.value,Ah())});{let n=new Map,t=Tt("#c"),e=0,i=0,s=()=>bt==="editor"&&Gt?.plano,r=a=>{if(!(!n.delete(a.pointerId)||!s())&&a.type==="pointerup"&&!n.size&&e<9&&Tt("#edi")){let o=Gt.plano.toca(a.clientX,a.clientY);Gt.ve(o)&&(ka(),Ka(hr))}};t.addEventListener("pointerdown",a=>{if(s()){ir(),n.size||(e=0),n.set(a.pointerId,[a.clientX,a.clientY]),i=0;try{t.setPointerCapture(a.pointerId)}catch{}}}),t.addEventListener("pointermove",a=>{let o=n.get(a.pointerId);if(!o||!s())return;let l=a.clientX-o[0],c=a.clientY-o[1];if(e+=Math.abs(l)+Math.abs(c),o[0]=a.clientX,o[1]=a.clientY,n.size===1)e>8&&Gt.plano.gira(l,c);else if(n.size===2){let[u,d]=[...n.values()],h=Math.hypot(u[0]-d[0],u[1]-d[1]);i&&Gt.plano.acerca(i/h),i=h}});for(let a of["pointerup","pointercancel"])t.addEventListener(a,r);t.addEventListener("wheel",a=>{s()&&(a.preventDefault(),Gt.plano.acerca(Math.exp(a.deltaY*.0012)))},{passive:!1})}var ZC={triangulo:"control",cuadrado:"control",l1:"camara",r1:"camara"},dr={l1:()=>hl(()=>Gt.elige(-1)),r1:()=>hl(()=>Gt.elige(1)),triangulo:()=>Bi("emas"),cuadrado:()=>Bi("emenos"),reinicia:()=>Bi("emenos"),deshace:()=>Bi("edes")};dr.antes=dr.l1;dr.despues=dr.r1;dr.anade=dr.triangulo;function YA(n){if(bt==="editor"&&Tt("#edi")&&dr[n])return dr[n]();if(n=ZC[n]||n,n==="sinmando"){bt==="menu"&&Ms();return}if(n==="conectado"){Le("\u{1F3AE} Mando conectado","#8cff2e"),cl=!0,ur();return}if(n==="desconectado")return Le("\u{1F3AE} Mando desconectado","#ffc21a"),yh();if(n==="mudo")return Bi("mute");if(n==="pantalla")return Th();if(Eh()){if(Sh){(n==="escape"||n==="enter")&&Bi("ayuda");return}let t=cr(),e=t[Gn];if(/^(arriba|abajo|izq|der)$/.test(n))return cl=!0,/izq|der/.test(n)&&e?.dataset.f?Ep(e.dataset.f,n==="der"?1:-1):(Gn+=/arriba|izq/.test(n)?-1:1,ka()),ur();if(/^(ok|enter|espacio)$/.test(n)){let i=cl||n==="ok"?e:t.find(s=>s.classList.contains("big"));return i?i.dataset.f?(Ep(i.dataset.f,1),ur()):Bi(i.dataset.a):void 0}if(/^(o|escape|borra)$/.test(n)){_p&&Bi(_p);return}n==="pausa"&&(Xe?ph():t.find(i=>i.classList.contains("big"))?.click());return}if(bt==="obra"){/^(ok|enter|espacio|o)$/.test(n)&&KC();return}if(bt==="result"){Fn.t>.55&&/^(ok|enter|espacio|o|reinicia|borra)$/.test(n)&&Ya();return}/^(o|reinicia|borra)$/.test(n)?Op():/^(control|enter)$/.test(n)?WA():/^(pausa|escape)$/.test(n)?yh():n==="camara"&&Bi("camara")}Xg(Tt("#vol"),Tt("#pomo"),Tt("#tb"),()=>ir());Tt("#tx").addEventListener("click",()=>Qf("reinicia"));Tt("#tp").addEventListener("click",()=>Qf("pausa"));document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("visibilitychange",()=>{document.hidden?yh():Y&&Np()});async function jA(){if(!(!xh||!/^https?:$/.test(location.protocol)||bt!=="menu"))try{let n=(await(await fetch("version.json?"+Date.now(),{cache:"no-store"})).json()).juego;if(!/^[0-9a-f]{8}$/.test(n)||n===xh||sessionStorage.getItem("ca.ver")===n||bt!=="menu")return;sessionStorage.setItem("ca.ver",n);let t=new URL(location.href);t.searchParams.set("v",n),location.replace(t)}catch{}}setTimeout(jA,1500);setInterval(jA,6e4);var Xa=!1,lr=0,Hp=0,mh=0,fp=!1,pp=1,mp=0,gp=0,Ap=0,or={steer:0,gas:1,brake:0};var Sn={hit:0,lado:0,cae:0},xp={steer:0,gas:0,brake:.35,digital:!1};function gA(){let n=st.p,t=st.q,e=Math.round;Ja.push([e(n[0]*100)/100,e(n[1]*100)/100,e(n[2]*100)/100,e(t[0]*1e3)/1e3,e(t[1]*1e3)/1e3,e(t[2]*1e3)/1e3,e(t[3]*1e3)/1e3])}function vp(n,t){let e=st.fell;Nu(re,st,n,t),st.hit>Sn.hit&&(Sn.hit=st.hit,Sn.lado=st.raspaLado),st.landed>Sn.cae&&(Sn.cae=st.landed),st.fell!==e&&(qa(),bt==="run"&&st.fell!==e&&ji(900,.3,.25,200))}function $C(n){if(bt==="count"){let t=Math.ceil(rl/.8);rl-=n;let e=Math.ceil(rl/.8);rl<=0?(bt="run",vh(Tt("#count"),""),an(880,.45),Le("\xA1YA!","#8cff2e",550)):e!==t&&e>0&&(vh(Tt("#count"),e),an(440,.16))}else if(bt==="run"){let t=Xr();if(Xa&&(or=Da(re,st,wp)),!Ja.length){let e=Xa?or:oi;if(!(e.gas>.1||e.brake>.1))return;gA()}if(vp(Xa?or:oi,n),t.fuel>0&&(t.fuel-=n)<=0&&(t.fuel=0,Le("\u26FD Sin gasolina","#ffc21a",2300,"Acaba esta vuelta: es la \xFAltima"),an(160,.6,"sawtooth",.25)),dh+=n,dh>=1/30&&(dh-=1/30,gA()),rr<re.cps.length&&st.sTot>=re.cps[rr]){let e=_h(),i=Math.round(st.t*1e3)/1e3,s=e.cp&&e.cp.length===re.cps.length?e.cp[rr]:null,r=s==null?null:i-s;r!=null&&(Hp=r),pl.push(i),As={s:re.cps[rr],d:Ti(st.d,-6,6),v:Math.max(18,st.vel)},Tp("CONTROL "+(rr+1),r==null?Ke(i):yA(r),r==null?"#fff":r<=0?"#8cff2e":"#ff6b5e"),ep(rr,r==null||r<=0),rr++}st.parado>1.1&&$e-uh>6&&(uh=$e,Le("Marcha atr\xE1s","#ffc21a",2600,(ae.visto?qi()?"Mant\xE9n LT, o pulsa Y":"Mant\xE9n L2, o pulsa \u25B3":zn?"Mant\xE9n FRENO, o ve al \xFAltimo control desde la pausa":"Mant\xE9n \u2193, o pulsa Intro")+(zn&&!ae.visto?"":" para volver al \xFAltimo control"))),st.vel>6&&!st.air&&st.f[0]*st.q2.t[0]+st.f[1]*st.q2.t[1]+st.f[2]*st.q2.t[2]<-.4&&st.v[0]*st.q2.t[0]+st.v[1]*st.q2.t[1]+st.v[2]*st.q2.t[2]<-4?(mA+=n)>.7&&$e-uh>3&&(uh=$e,Le("\u21BB Vas al rev\xE9s","#ffc21a",1800)):mA=0,st.done&&KA("vuelta")}else if(bt==="result"){if(st.vel>.5){st.done=!1;let t=st.t,e=st.sTot;st.sTot=0;let i=Da(re,st);xp.steer=i.steer,xp.brake=st.vel>14?.35:0,vp(xp,n),st.t=t,st.sTot=e}}else bt==="menu"&&(or=Da(re,st,wp),vp(or,n),(st.done||st.parado>3||st.t>150)&&(st=Dr(re),qa()))}function ZA(n){if(!(Xe||!re)){if(bt==="obra"&&WC(n),bt==="result"&&(Fn.t+=n,Fn.t>Fn.dura))return Ya();if(/run|count|result|menu/.test(bt)){for(gh+=n;gh>=Gs;)ml.p.copy(Wa.p),ml.q.copy(Wa.q),$C(Gs),Cp(Wa),gh-=Gs;t_(n)}}}var Qr=new z,il=new z,Mp=new z,Vr=new z,yp=[0,0,0,0],AA=0;function hh(n,t){if(bt==="run"&&(Yg(n,t),zn&&n>.3&&$e-AA>.12)){AA=$e;try{navigator.vibrate?.(Math.min(60,t*n*.4))}catch{}}}function t_(n){if(mp-=n,gp-=n,Ap-=n,Qr.fromArray(st.n),il.fromArray(st.v),Sn.hit>2?(Ge.sacude(Math.min(1.2,Sn.hit/22)),mp<=0&&(Xf(Math.min(1,Sn.hit/25)),mp=.18,hh(Math.min(1,Sn.hit/18),90+Sn.hit*6)),vs.chispa(Vr.fromArray(cf(st,-Sn.lado*1.05,-.05,1.8)),Qr,il,Math.min(3,Sn.hit/6))):st.raspa>.8&&st.vel>15&&Ap<=0&&(Ap=.03,vs.chispa(Vr.fromArray(cf(st,-st.raspaLado*1.05,-.1+Math.random()*.3,Math.random()*3.6-1.8)),Qr,il,.5),hh(.22,40)),Sn.cae>4){let a=Math.min(1,Sn.cae/24);if(Ge.sacude(a*.9),qf(a),hh(a,160),a>.3)for(let o=0;o<4;o++)vs.golpe(Vr.fromArray(lf(st,o)),Qr,il,a)}Sn.hit=Sn.cae=0,st.boostT>0&&!fp&&(jf(),hh(.35,260)),fp=st.boostT>0,lr=fp?1:Math.max(0,lr-n*2.2),st.marcha!==pp&&(st.marcha>pp&&st.gas>.5&&(mh=1,Yf()),pp=st.marcha),mh=Math.max(0,mh-n*7);let t=Ti((st.dr-.15)*1.2,0,1)*Ti(st.vel/25,0,1),e=st.gas>.6&&st.vel<9&&bt==="run"?1-st.vel/9:0,i=st.brake>.1&&st.vel>8?.5:0,s=0;for(let a=0;a<4;a++)yp[a]=st.toca[a]?Math.max(st.e.desl[a]?Math.max(t*(a<2?.6:1),i,.16):0,a>1?e*.8:0):0,s=Math.max(s,yp[a]);st.chirria=st.air?0:s*1.15;let r=gp<=0;s>.05&&Mp.fromArray(st.l);for(let a=0;a<4;a++){let o=yp[a];if(o<.05){vs.marca(a,Vr,Qr,Mp,0,0);continue}Vr.fromArray(lf(st,a)),vs.marca(a,Vr,Qr,Mp,o,a<2?.13:.16),r&&o>.22&&vs.humo(Vr,il,Qr,Math.min(1,o*1.1))}r&&(gp=1/48)}var e_=[],Jr={comp:null,delta:0,vel:0,brake:0,boost:0,dr:0},_n={vel:0,turbo:0,velo:0,golpe:0,t:0,coche:null};function dl(n,t){if(bt==="editor")return $e+=n,Gt.plano.paso(n,DC()),_n.vel=_n.turbo=_n.velo=_n.golpe=0,_n.coche=null,_n.t=$e,_n.escena=Gt.plano.es,oe.dibuja(Gt.plano.cam,_n);if(_n.escena=null,!re)return;$e+=n,fh+=Ti(li-fh,-n*4.2,n*4.2),al=Math.max(0,al-n*1.6);let e=bt==="run"||bt==="menu",i=bt==="obra";el.lerpVectors(ml.p,Wa.p,t),lh.slerpQuaternions(ml.q,Wa.q,t),Ei.root.position.copy(el),Ei.root.quaternion.copy(lh),i?(ke.fase==="sube"||ke.fase==="remata"?Ge.obra(n,re,Math.min(ke.s,re.length-60),$e):ke.fase==="paseo"?Ge.dron(n,re,ke.s,$e,{alto:24,atras:70}):Ge.general(n,SA,$e),Ge.lado(Eh()&&innerWidth>innerHeight?.55:0)):/ready|podio|final/.test(bt)?(Ge.escaparate(n,el,lh,st,$e),Ge.lado(1)):(Ge.carrera(n,el,lh,st,re,lr),Ge.lado(bt==="menu"?.75:0));let s=!i&&!(Ge.modo===1&&/run|count|result/.test(bt));Ei.root.visible=s,Ei.detalle(/ready|podio|final/.test(bt)),zt.uNorte.value.fromArray(st.q2.n),s&&(Jr.comp=st.comp,Jr.delta=bt==="ready"?Math.sin($e*.8)*.35:st.delta,Jr.vel=e||bt==="result"?st.vel:0,Jr.brake=bt==="menu"?or.brake:bt==="result"?.4:bt==="run"?Xa?or.brake:oi.brake:0,Jr.boost=Math.max(lr,mh*.45),Jr.dr=st.dr,Ei.mueve(Jr,n,$e));let r=bt==="run"?TA():e_,a=Math.floor(st.t*30),o=0;for(let c=0;c<Math.max(r.length,Wr.length);c++){let u=r[c],d=u&&u[0];if(!d||a>=d.length){Wr[c]&&(Wr[c].root.visible=!1);continue}let h=mC(c),f=d[a],g=d[Math.min(d.length-1,a+1)],x=st.t*30-a;h.root.visible=!0,h.root.position.set(op(f[0],g[0],x),op(f[1],g[1],x),op(f[2],g[2],x)),h.root.quaternion.set(f[3],f[4],f[5],f[6]).slerp(AC.set(g[3],g[4],g[5],g[6]),x);let p=o<6&&h.root.position.distanceTo(Ge.c.position)<70;p&&o++,h.pinta(Ti((h.root.position.distanceTo(el)-2)/7,.1,1),p),(h.col!==u[1]||h.num!==u[2])&&h.color(h.col=u[1],h.num=u[2])}vs.paso(Xe?0:n,oe.h);let l=st.vel/91;_n.vel=e?Math.max(0,l-.42)*.95+lr*.45:0,_n.turbo=e?lr:0,_n.velo=fh,_n.golpe=al*al,_n.t=$e,_n.coche=s?Ei.root:null,s||(zt.uCocheN.value=0),oe.dibuja(Ge.c,_n)}var $A=()=>{Tt("#meds").style.display=Tt("#rivalt").style.display=Y?.prueba&&Yt.casa.t>=99?"none":"";let n=Tt("#recor");n.style.display=Ae&&!Y?.prueba&&Y?.m?.lider>=0?"":"none",Ae&&(n.firstChild.innerHTML=`\u{1F3C6} ${Ke(Ae.t)} <small>${me(Ae.name)}</small>`)},bh={},bp=(n,t)=>{bh[n]!==t&&(bh[n]=t,Tt(n).textContent=t)},n_=(n,t)=>{let e=n+"~";bh[e]!==t&&(bh[e]=t,Tt(n).style.transform=t)};function i_(){let n=gl(),t=_h();Tt("#hud").style.setProperty("--jug",Ii(n.num)),Tt("#nom").textContent=n.nombre,Tt("#mapa div").innerHTML=`<small>${Y.prueba?"Prueba":`Mapa ${Y.n} de ${Y.mapas}`}</small>${me(Yt.nombre)}`,$A(),Tt("#rivalt div").innerHTML=`<small>A batir</small> ${Ke(t.t)} <small>${me(t.nombre)}</small>`;let e=Xr().best,i=e==null?4:Yt.oro.findIndex(r=>e<=r[1]),s=Yt.oro.slice(0,i<0?4:i).slice(-2);Tt("#meds div").textContent=s.length?s.map(r=>r[0]+" "+Ke(r[1])).join("  "):"\u{1F48E} \xA1Todas las medallas!",nx(),Rh(1)}var tx=n=>n<=0?"":n<10?"low":n/Y.gasolina<.35?"med":"",xs=null,ex=(n,t)=>n==null||n===t?"":`<s>+${(n-t).toFixed(3)}</s>`;function nx(){if(Y.prueba){Tt("#tabla").innerHTML="",xs=null;return}let n=Pr(Y),t=Y.m.j[n[0]].best,e=Y.m.cur,i=innerHeight<520||innerHeight>innerWidth?4:8,s=n;n.length>i&&(s=n.indexOf(e)<i?n.slice(0,i):[...n.slice(0,i-1),e]),Tt("#tabla").innerHTML=s.map(r=>{let a=Y.jug[r],o=Y.m.j[r];return`<div class="tf${r===e?" yo":""}${o.fuel<=0?" no":""}"><div><span>${o.best==null?"\xB7":n.indexOf(r)+1}</span><em style="color:${Ii(a.num)}">${r===Y.m.lider?"\u{1F451} ":""}${me(a.nombre)}</em>${ex(o.best,t)}<b>${Ke(o.best)}</b></div><u class="${tx(o.fuel)}"><i data-g="${r}" style="transform:scaleX(${(o.fuel/Y.gasolina).toFixed(4)})"></i></u></div>`}).join(""),xs=Tt(`[data-g="${e}"]`)}function Rh(){if(!Y?.m||Y.m.cur<0||!/run|count|result/.test(bt))return;let n=Xr();if(bp("#time",Ke(bt==="count"?0:st.t)),bp("#kmh",String(Math.round(st.vel*3.6))),bp("#mar",bt!=="count"&&st.vel>2?st.marcha+"\xAA":"N"),n_("#rpm i",`scaleX(${Ti(bt==="count"?oi.gas*.6:st.rpm,.04,1).toFixed(2)})`),xs){let t=`scaleX(${(n.fuel/Y.gasolina).toFixed(4)})`,e=tx(n.fuel);xs.k!==t&&(xs.style.transform=xs.k=t),xs.c!==e&&(xs.parentNode.className=xs.c=e)}}function ix(){bt==="run"&&!Xe?gs({v:st.vel,gas:Xa?or.gas:oi.gas,marcha:st.marcha,aire:st.air,chirria:st.chirria||0,raspa:st.raspa,cambio:st.cambio,turbo:st.boostT,rpm:st.rpm}):bt==="count"&&!Xe?gs({v:0,gas:oi.gas,marcha:1,aire:!1,chirria:0,raspa:0,parado:!0}):gs(null),sr.state=bt==="editor"?"menu":bt,sr.paused=Xe,sr.v=bt==="run"?st.vel:0,sr.turbo=lr,sr.on=ht.music,sr.obra=ke&&bt==="obra"?ke.fase==="sube"?ke.s/re.length:ke.fase==="busca"?0:1:0,sr.delante=bt==="result"?!!Fn?.x?.lider:Hp<=0,ip(sr)}var sr={},ll=0,gh=0,sx=!1,xA=0,s_=/[?&]diag/.test(location.search),vA=0;function rx(n){requestAnimationFrame(rx),ax++;let t=performance.now();if(sx){ll=n;return}let e=ll?(n-ll)/1e3:1/60;ll=n;let i=qg(Math.min(.1,e));oi.steer=ae.steer,oi.gas=ae.gas,oi.brake=ae.brake,oi.digital=ae.digital;for(let r=0;r<i.length;r++)YA(i[r]);if(Sh&&GC(Math.min(.1,e)),!re)return;let s=Va.suaviza(e);if(ht.quality==="auto"&&!document.hidden&&e<.25){let r=Va.vigila(e,oe,bt!=="run"),a=/run|count/.test(bt);r===2?(oe.calidad(CA(),a),fl("ca.cal",oe.nivel)):r&&oe.nivel+r>=0&&oe.nivel+r<=3&&(r<0||!MA)&&(r>0&&(MA=!0),oe.escala=1,oe.calidad(oe.nivel+r,a),fl("ca.cal",oe.nivel)),a||oe.alDia()}if(ZA(s),bt==="run"&&!Xe){let r=Xr().fuel;r>0&&r<10&&(xA-=s)<=0&&(an(990,.08,"square",.1),xA=Math.max(.25,r/10))}ix(),Rh(),dl(Xe?0:s,Xe?1:gh/Gs),Ip=performance.now()-t,s_&&(vA+=e)>.5&&(vA=0,Tt("#diag").textContent=`${Va.fps.toFixed(0)} fps \xB7 refresco ${(1/Va.T).toFixed(0)} Hz \xB7 gr\xE1fica ${oe.gpu?oe.gpu.toFixed(1)+" ms":"sin medir"} \xB7 procesador ${Ip.toFixed(1)} ms
calidad ${oe.nivel} \xB7 nitidez ${oe.escala.toFixed(2)} \xB7 ${oe.w}\xD7${oe.h}
${oe.r.info.render.calls} dibujos \xB7 ${(oe.r.info.render.triangles/1e3).toFixed(0)}k tri\xE1ngulos
${sl.slice(0,70)}`)}var MA=!1,ax=0,Ip=0;async function r_(){Dp();let n=await Ch(ht.modo==="azar"?"f"+Math.floor(Math.random()*Fr.length):Al().clave);await fr(n),li=0,Ms(),OC(),requestAnimationFrame(rx)}window.__ca={get quienes(){return TA().map(n=>n[2])},get state(){return bt},get P(){return Y},get car(){return st},get tr(){return re},get mapa(){return Yt},get record(){return Ae},get nivel(){return oe.nivel},get obra(){return ke},get fin(){return Fn},get reinicios(){return EA},get cuadros(){return ax},get cpu(){return Ip},get paused(){return Xe},get ed(){return Gt},get sombras(){return Wr.filter(n=>n.root.visible).length},AR:Uu,action:Bi,suceso:YA,cfg:ht,inp:oi,ent:ae,scene:oe.es,cam:Ge,renderer:oe.r,M:oe,U:zt,A:ap,ritmo:Va,menu:Ms,stop(n=!0){sx=n},auto(n){Xa=n},quality(n){ht.quality=n,Dp()},manda(n){Object.assign(oi,n)},prisa(n=!0){VA=n},async mapaFijo(n){Be++;let t=await BA(n);return await fr(t),bt==="menu"&&Bh(),t.nombre},async azar(n,t){return await Pp(n,t),Yt.nombre},dibuja:()=>dl(1/60,1),run(n,t=!0){let e=Math.max(1,Math.round(n*60));for(let i=0;i<e;i++)if(kr.t+=1/60,ZA(1/60),ix(),e-i<150){let s=oe.dibuja;oe.dibuja=()=>{},dl(1/60,1),oe.dibuja=s}Rh(1),t&&dl(1/60,1)}};r_().catch(n=>{let t=Tt("#over .sub");throw t&&(t.textContent="El juego no ha podido arrancar ("+(n?.message||"error")+"). Recarga la p\xE1gina."),n});})();
