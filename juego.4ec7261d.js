(()=>{var G0=Object.defineProperty;var W0=(i,t)=>{for(var e in t)G0(i,e,{get:t[e],enumerable:!0})};var bd=0,dh=1,Td=2;var ys=1,Ed=2,ur=3,ci=0,qe=1,Me=2,Ti=0,dr=1,Ei=2,fh=3,ph=4,wd=5;var Ms=100,Ad=101,Rd=102,Cd=103,Pd=104,Id=200,Ld=201,Dd=202,Nd=203,mh=204,gh=205,Ud=206,Fd=207,Od=208,Bd=209,zd=210,kd=211,Hd=212,Vd=213,Gd=214,Io=0,Lo=1,Do=2,Qs=3,No=4,Uo=5,Fo=6,Oo=7,_h=0,Wd=1,Xd=2,hi=0,_a=1,xa=2,va=3,Ss=4,ya=5,Ma=6,Sa=7;var xh=300,wi=301,$i=302,ba=303,Ta=304,xs=1e3,ii=1001,Bo=1002,Ae=1003,hl=1004;var vh=1005;var rn=1006,qd=1007;var bs=1008;var un=1009,yh=1010,Mh=1011,fr=1012,ul=1013,qn=1014,En=1015,Oe=1016,dl=1017,fl=1018,Ts=1020,Sh=35902,bh=35899,Th=1021,Eh=1022,Yn=1023,si=1026,ui=1027,pl=1028,ml=1029,Zi=1030,gl=1031;var _l=1033,Ea=33776,wa=33777,Aa=33778,Ra=33779,xl=35840,vl=35841,yl=35842,Ml=35843,Sl=36196,bl=37492,Tl=37496,El=37488,wl=37489,Ca=37490,Al=37491,Rl=37808,Cl=37809,Pl=37810,Il=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,kl=37820,Hl=37821,Vl=36492,Gl=36494,Wl=36495,Xl=36283,ql=36284,Pa=36285,Yl=36286;var Gr=2300,zo=2301,Co=2302,sh=2303,rh=2400,ah=2401,oh=2402;var Yd=3200;var $l=0,$d=1,Ai="",Ve="srgb",Wr="srgb-linear",Xr="linear",ee="srgb";var Po=7680;var Zd=519,Jd=512,Kd=513,Qd=514,wh=515,jd=516,tf=517,Ah=518,Rh=519,Ch=35044,Ri=35048;var Ph="300 es",Ln=2e3,js=2001;function X0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var q0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(q0.Float16Array=Float16Array);function Y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=qr("canvas");return i.style.display="block",i}var Vu={},tr=null;function Yr(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function nf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=nf(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=nf(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){let t=i.join(" ");t in Vu||(Vu[t]=!0,Dt(...i))}function sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rf={[Io]:Io,[Do]:Fo,[No]:No,[Qs]:Uo,[Lo]:Lo,[Fo]:Do,[Oo]:Oo,[Uo]:Qs},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dc=Math.PI/180,ko=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function $0(i,t){return(i%t+t)%t}function Nc(i,t,e){return(1-e)*i+e*t}function Zl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function of(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],_=r[a+1],d=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==_||h!==d){let p=l*u+c*_+h*d+f*x;p<0&&(u=-u,_=-_,d=-d,x=-x,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,l=l*m+u*o,c=c*m+_*o,h=h*m+d*o,f=f*m+x*o}else{l=l*m+u*o,c=c*m+_*o,h=h*m+d*o,f=f*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],_=r[a+2],d=r[a+3];return t[e]=o*d+h*f+l*_-c*u,t[e+1]=l*d+h*u+c*f-o*_,t[e+2]=c*d+h*_+o*u-l*f,t[e+3]=h*d-o*f-l*u-c*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),_=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*_*d,this._y=c*_*f-u*h*d,this._z=c*h*d+u*_*f,this._w=c*h*f-u*_*d;break;case"YXZ":this._x=u*h*f+c*_*d,this._y=c*_*f-u*h*d,this._z=c*h*d-u*_*f,this._w=c*h*f+u*_*d;break;case"ZXY":this._x=u*h*f-c*_*d,this._y=c*_*f+u*h*d,this._z=c*h*d+u*_*f,this._w=c*h*f-u*_*d;break;case"ZYX":this._x=u*h*f-c*_*d,this._y=c*_*f+u*h*d,this._z=c*h*d-u*_*f,this._w=c*h*f+u*_*d;break;case"YZX":this._x=u*h*f+c*_*d,this._y=c*_*f+u*h*d,this._z=c*h*d-u*_*f,this._w=c*h*f-u*_*d;break;case"XZY":this._x=u*h*f-c*_*d,this._y=c*_*f-u*h*d,this._z=c*h*d+u*_*f,this._w=c*h*f+u*_*d;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let _=.5/Math.sqrt(u+1);this._w=.25/_,this._x=(h-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(n>o&&n>f){let _=2*Math.sqrt(1+n-o-f);this._w=(h-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>f){let _=2*Math.sqrt(1+o-n-f);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+h)/_}else{let _=2*Math.sqrt(1+f-n-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+h)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new I,Gu=new Xe,Bt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],_=n[5],d=n[8],x=s[0],p=s[3],m=s[6],v=s[1],S=s[4],y=s[7],b=s[2],M=s[5],g=s[8];return r[0]=a*x+o*v+l*b,r[3]=a*p+o*S+l*M,r[6]=a*m+o*y+l*g,r[1]=c*x+h*v+f*b,r[4]=c*p+h*S+f*M,r[7]=c*m+h*y+f*g,r[2]=u*x+_*v+d*b,r[5]=u*p+_*S+d*M,r[8]=u*m+_*y+d*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,_=c*r-a*l,d=e*f+n*u+s*_;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=_*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new Bt,Wu=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){let i={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ee&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wr]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var $t=Z0();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,Ho=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=qr("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},J0=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oc(s[a].image)):r.push(Oc(s[a]))}else r=Oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var K0=0,Bc=new I,an=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=rn,a=bs,o=Yn,l=un,c=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Es(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=xh;an.DEFAULT_ANISOTROPY=1;var me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],_=l[5],d=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(d+p)<.1&&Math.abs(c+_+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(_+1)/2,b=(m+1)/2,M=(h+u)/4,g=(f+x)/4,E=(d+p)/4;return S>y&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=g/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=E/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-d)*(p-d)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-d)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+_+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends Vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$r=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,_,d,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,_,d,x,p)}set(t,e,n,s,r,a,o,l,c,h,f,u,_,d,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=_,m[7]=d,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,_=a*f,d=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=_+d*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=d+_*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,_=l*f,d=c*h,x=c*f;e[0]=u+x*o,e[4]=d*o-_,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=_*o-d,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,_=l*f,d=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=d+_*o,e[1]=_+d*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,_=a*f,d=o*h,x=o*f;e[0]=l*h,e[4]=d*c-_,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=_*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,_=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=d*f+_,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=_*f+d,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,_=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=_*f-d,e[2]=d*f-_,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Q0,t,j0)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Bi.crossVectors(n,Mn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Bi.crossVectors(n,Mn)),Bi.normalize(),Qa.crossVectors(Mn,Bi),s[0]=Bi.x,s[4]=Qa.x,s[8]=Mn.x,s[1]=Bi.y,s[5]=Qa.y,s[9]=Mn.y,s[2]=Bi.z,s[6]=Qa.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],_=n[13],d=n[2],x=n[6],p=n[10],m=n[14],v=n[3],S=n[7],y=n[11],b=n[15],M=s[0],g=s[4],E=s[8],C=s[12],A=s[1],D=s[5],O=s[9],L=s[13],z=s[2],F=s[6],X=s[10],k=s[14],Y=s[3],B=s[7],H=s[11],j=s[15];return r[0]=a*M+o*A+l*z+c*Y,r[4]=a*g+o*D+l*F+c*B,r[8]=a*E+o*O+l*X+c*H,r[12]=a*C+o*L+l*k+c*j,r[1]=h*M+f*A+u*z+_*Y,r[5]=h*g+f*D+u*F+_*B,r[9]=h*E+f*O+u*X+_*H,r[13]=h*C+f*L+u*k+_*j,r[2]=d*M+x*A+p*z+m*Y,r[6]=d*g+x*D+p*F+m*B,r[10]=d*E+x*O+p*X+m*H,r[14]=d*C+x*L+p*k+m*j,r[3]=v*M+S*A+y*z+b*Y,r[7]=v*g+S*D+y*F+b*B,r[11]=v*E+S*O+y*X+b*H,r[15]=v*C+S*L+y*k+b*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],_=t[14],d=t[3],x=t[7],p=t[11],m=t[15],v=l*_-c*u,S=o*_-c*f,y=o*u-l*f,b=a*_-c*h,M=a*u-l*h,g=a*f-o*h;return e*(x*v-p*S+m*y)-n*(d*v-p*b+m*M)+s*(d*S-x*b+m*g)-r*(d*y-x*M+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],_=t[11],d=t[12],x=t[13],p=t[14],m=t[15],v=e*o-n*a,S=e*l-s*a,y=e*c-r*a,b=n*l-s*o,M=n*c-r*o,g=s*c-r*l,E=h*x-f*d,C=h*p-u*d,A=h*m-_*d,D=f*p-u*x,O=f*m-_*x,L=u*m-_*p,z=v*L-S*O+y*D+b*A-M*C+g*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/z;return t[0]=(o*L-l*O+c*D)*F,t[1]=(s*O-n*L-r*D)*F,t[2]=(x*g-p*M+m*b)*F,t[3]=(u*M-f*g-_*b)*F,t[4]=(l*A-a*L-c*C)*F,t[5]=(e*L-s*A+r*C)*F,t[6]=(p*y-d*g-m*S)*F,t[7]=(h*g-u*y+_*S)*F,t[8]=(a*O-o*A+c*E)*F,t[9]=(n*A-e*O-r*E)*F,t[10]=(d*M-x*y+m*v)*F,t[11]=(f*y-h*M-_*v)*F,t[12]=(o*C-a*D-l*E)*F,t[13]=(e*D-n*C+s*E)*F,t[14]=(x*S-d*b-p*v)*F,t[15]=(h*b-f*S+u*v)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,_=r*h,d=r*f,x=a*h,p=a*f,m=o*f,v=l*c,S=l*h,y=l*f,b=n.x,M=n.y,g=n.z;return s[0]=(1-(x+m))*b,s[1]=(_+y)*b,s[2]=(d-S)*b,s[3]=0,s[4]=(_-y)*M,s[5]=(1-(u+m))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(d+S)*g,s[9]=(p-v)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,h=1/o,f=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,e.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),_=(n+s)/(n-s),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===Ln)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===js)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),_=-(n+s)/(n-s),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===Ln)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===js)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new I,zn=new Qt,Q0=new I(0,0,0),j0=new I(1,1,1),Bi=new I,Qa=new I,Mn=new I,qu=new Qt,Yu=new Xe,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,_),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tp=0,$u=new I,zs=new Xe,_i=new Qt,ja=new I,Fr=new I,ep=new I,np=new Xe,Zu=new I(1,0,0),Ju=new I(0,1,0),Ku=new I(0,0,1),Qu={type:"added"},ip={type:"removed"},ks={type:"childadded",child:null},zc={type:"childremoved",child:null},kc=!0,Hc=!0,Ke=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Wn,n=new Xe,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Bt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=kc,this.matrixWorldAutoUpdate=Hc,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Zu,t)}rotateY(t){return this.rotateOnAxis(Ju,t)}rotateZ(t){return this.rotateOnAxis(Ku,t)}translateOnAxis(t,e){return $u.copy(t).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zu,t)}translateY(t){return this.translateOnAxis(Ju,t)}translateZ(t){return this.translateOnAxis(Ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ja.copy(t):ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Fr,ja,this.up):_i.lookAt(ja,Fr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(_i),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qu),ks.child=t,this.dispatchEvent(ks),ks.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),zc.child=t,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qu),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),_=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),_.length>0&&(n.animations=_),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc=t}};Ke.DEFAULT_UP=new I(0,1,0);var Ie=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},sp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),_=.02,d=.005;c.inputState.pinching&&u>_+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=_-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=$0(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Vc(a,r,t+1/3),this.g=Vc(a,r,t),this.b=Vc(a,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return $t.workingToColorSpace(Je.copy(this),t),Math.round(Zt(Je.r*255,0,255))*65536+Math.round(Zt(Je.g*255,0,255))*256+Math.round(Zt(Je.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Ve){$t.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(fs),kn.s===0&&(kn.h=fs.h),fs.s===0&&(fs.h=kn.h);let n=Nc(kn.h,fs.h,e),s=Nc(kn.s,fs.s,e),r=Nc(kn.l,fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Mt;Mt.NAMES=lf;var Jr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Mt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ir=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new I,xi=new I,Gc=new I,vi=new I,Hs=new I,Vs=new I,ju=new I,Wc=new I,Xc=new I,qc=new I,Yc=new me,$c=new me,Zc=new me,Kr=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),xi.subVectors(n,e),Gc.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(xi),l=Hn.dot(Gc),c=xi.dot(xi),h=xi.dot(Gc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,_=(c*l-o*h)*u,d=(a*h-o*l)*u;return r.set(1-_-d,d,_)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Yc.setScalar(0),$c.setScalar(0),Zc.setScalar(0),Yc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,n),Zc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yc,r.x),a.addScaledVector($c,r.y),a.addScaledVector(Zc,r.z),a}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),xi.subVectors(t,e),Hn.cross(xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Hn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Vs.subVectors(r,n),Wc.subVectors(t,n);let l=Hs.dot(Wc),c=Vs.dot(Wc);if(l<=0&&c<=0)return e.copy(n);Xc.subVectors(t,s);let h=Hs.dot(Xc),f=Vs.dot(Xc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Hs,a);qc.subVectors(t,r);let _=Hs.dot(qc),d=Vs.dot(qc);if(d>=0&&_<=d)return e.copy(r);let x=_*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Vs,o);let p=h*d-_*f;if(p<=0&&f-h>=0&&_-d>=0)return ju.subVectors(r,s),o=(f-h)/(f-h+(_-d)),e.copy(s).addScaledVector(ju,o);let m=1/(p+x+u);return a=x*m,o=u*m,e.copy(n).addScaledVector(Hs,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ai=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Or),eo.subVectors(this.max,Or),Gs.subVectors(t.a,Or),Ws.subVectors(t.b,Or),Xs.subVectors(t.c,Or),!Jc(rp,Gs,Ws,Xs,eo)))return!1;zi.subVectors(Ws,Gs),ki.subVectors(Xs,Ws),ps.subVectors(Gs,Xs);let e=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-ps.z,ps.y,zi.z,0,-zi.x,ki.z,0,-ki.x,ps.z,0,-ps.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-ps.y,ps.x,0];return Jc(e,Gs,Ws,Xs,eo)?(no.crossVectors(zi,ki),e=[no.x,no.y,no.z],Jc(e,Gs,Ws,Xs,eo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new I,new I,new I,new I,new I,new I,new I,new I],Vn=new I,to=new ai,Gs=new I,Ws=new I,Xs=new I,zi=new I,ki=new I,ps=new I,Or=new I,eo=new I,no=new I,ms=new I,rp=[1,0,0,0,1,0,0,0,1];function Jc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ne=new I,io=new Et,ap=0,pe=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ch,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?Jl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.array)}};var Qr=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jr=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},op=new ai,Br=new I,Kc=new I,Nn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(Kc)),this.expandByPoint(Br.copy(t.center).sub(Kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lp=0,In=new Qt,Qc=new Ke,qs=new I,Sn=new ai,zr=new ai,ei=new I,so=new I,ro=new I,ge=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(X0(t)?jr:Qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,Sn.min),ro.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(so.addVectors(Sn.min,zr.min),ro.addVectors(Sn.max,zr.max),Sn.expandByPoint(so),Sn.expandByPoint(ro)):(Sn.expandByPoint(zr.min),Sn.expandByPoint(zr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(t,c),ei.add(qs)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new I,l[C]=new I;let h=new I,f=new I,u=new I,_=new Et,d=new Et,x=new Et,p=new I,m=new I;function v(C,A,D){c[C]=c[A]=c[D]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,D),_.fromBufferAttribute(r,C),d.fromBufferAttribute(r,A),x.fromBufferAttribute(r,D),f.sub(h),u.sub(h),d.sub(_),x.sub(_);let O=1/(d.x*x.y-x.x*d.y);isFinite(O)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(O),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(O),o[C].add(p),o[A].add(p),o[D].add(p),l[C].add(m),l[A].add(m),l[D].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,A=S.length;C<A;++C){let D=S[C],O=D.start,L=D.count;for(let z=O,F=Math.min(t.count,O+L);z<F;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new I,b=new I,M=new I,g=new I;function E(C){M.fromBufferAttribute(s,C),g.copy(M);let A=o[C];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),b.crossVectors(g,A);let O=b.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,O)}for(let C=0,A=n.count;C<A;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,_=n.count;u<_;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,f=new I;if(t)for(let u=0,_=t.count;u<_;u+=3){let d=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,_=e.count;u<_;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),_=0,d=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?_=l[x]*o.data.stride+o.offset:_=l[x]*h;for(let m=0;m<h;m++)u[d++]=c[_++]}return new pe(u,h,f)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],_=t(u,n);l.push(_)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let _=c[f];h.push(_.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,_=f.length;u<_;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ch,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=td(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=td(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function td(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Es()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var nn=new I,sr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Jl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.data.array)}},jc=new I,cp=new I,hp=new Bt,Gn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jc.subVectors(n,e).cross(cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hp.getNormalMatrix(t),s=this.coplanarPoint(jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},up=0,oi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=dr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mi=new I,th=new I,ao=new I,oo=new I,rr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){th.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),oo.copy(this.origin).sub(th);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ao),o=oo.dot(this.direction),l=-oo.dot(ao),c=oo.lengthSq(),h=Math.abs(1-a*a),f,u,_,d;if(h>0)if(f=a*l-o,u=a*o-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let x=1/h;f*=x,u*=x,_=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),_=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),_=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),_=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),_=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),_=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),_=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(th).addScaledVector(ao,u),_}intersectSphere(t,e){if(t.radius<0)return null;Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,_=t.z-a.z,d=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,S=n.z-a.z,y=Math.abs(l),b=Math.abs(c),M=Math.abs(h),g,E,C,A,D,O,L,z,F,X,k,Y;if(y>=b&&y>=M?(C=l,O=f,F=d,Y=m,l>=0?(g=c,E=h,A=u,D=_,L=x,z=p,X=v,k=S):(g=h,E=c,A=_,D=u,L=p,z=x,X=S,k=v)):b>=M?(C=c,O=u,F=x,Y=v,c>=0?(g=h,E=l,A=_,D=f,L=p,z=d,X=S,k=m):(g=l,E=h,A=f,D=_,L=d,z=p,X=m,k=S)):(C=h,O=_,F=p,Y=S,h>=0?(g=l,E=c,A=f,D=u,L=d,z=x,X=m,k=v):(g=c,E=l,A=u,D=f,L=x,z=d,X=v,k=m)),C===0)return null;let B=g/C,H=E/C,j=1/C,st=A-B*O,zt=D-H*O,$=L-B*F,ot=z-H*F,vt=X-B*Y,At=k-H*Y,pt=vt*ot-At*$,Lt=st*At-zt*vt,Se=$*zt-ot*st;if(s){if(pt<0||Lt<0||Se<0)return null}else if((pt<0||Lt<0||Se<0)&&(pt>0||Lt>0||Se>0))return null;let It=pt+Lt+Se;if(It===0)return null;let ie=j*(pt*O+Lt*F+Se*Y);return(It>0?ie<0:ie>0)?null:this.at(ie/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ed=new Qt,gs=new rr,lo=new Nn,nd=new I,co=new I,ho=new I,uo=new I,id=new I,sd=new I,rd=new I,fo=new Et,po=new Et,mo=new Et,eh=new me,go=new me,ad=new I,_o=new I,Jt=class extends Ke{constructor(t=new ge,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){go.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(eh.fromBufferAttribute(a[c],e),o?go.addScaledVector(eh,f):go.addScaledVector(eh.sub(n),f))}n.add(go)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(lo.containsPoint(gs.origin)===!1&&(gs.intersectSphere(lo,nd)===null||gs.origin.distanceToSquared(nd)>(t.far-t.near)**2))&&(ed.copy(r).invert(),gs.copy(t.ray).applyMatrix4(ed),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=u.length;d<x;d++){let p=u[d],m=a[p.materialIndex],v=Math.max(p.start,_.start),S=Math.min(o.count,Math.min(p.start+p.count,_.start+_.count));for(let y=v,b=S;y<b;y+=3){let M=o.getX(y),g=o.getX(y+1),E=o.getX(y+2);s=xo(this,m,t,n,c,h,f,M,g,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,_.start),x=Math.min(o.count,_.start+_.count);for(let p=d,m=x;p<m;p+=3){let v=o.getX(p),S=o.getX(p+1),y=o.getX(p+2);s=xo(this,a,t,n,c,h,f,v,S,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=u.length;d<x;d++){let p=u[d],m=a[p.materialIndex],v=Math.max(p.start,_.start),S=Math.min(l.count,Math.min(p.start+p.count,_.start+_.count));for(let y=v,b=S;y<b;y+=3){let M=y,g=y+1,E=y+2;s=xo(this,m,t,n,c,h,f,M,g,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,_.start),x=Math.min(l.count,_.start+_.count);for(let p=d,m=x;p<m;p+=3){let v=p,S=p+1,y=p+2;s=xo(this,a,t,n,c,h,f,v,S,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function dp(i,t,e,n,s,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ci,o),l===null)return null;_o.copy(o),_o.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_o);return c<e.near||c>e.far?null:{distance:c,point:_o.clone(),object:i}}function xo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,co),i.getVertexAttribute("position",l,ho),i.getVertexAttribute("position",c,uo);let h=dp(i,t,e,n,co,ho,uo,ad);if(h){let f=new I;Kr.getBarycoord(ad,co,ho,uo,f),s&&(i.getVertexAttribute("uv",o,fo),i.getVertexAttribute("uv",l,po),i.getVertexAttribute("uv",c,mo),h.uv=new Et().addScaledVector(fo,f.x).addScaledVector(po,f.y).addScaledVector(mo,f.z)),r&&(i.getVertexAttribute("uv1",o,fo),i.getVertexAttribute("uv1",l,po),i.getVertexAttribute("uv1",c,mo),h.uv1=new Et().addScaledVector(fo,f.x).addScaledVector(po,f.y).addScaledVector(mo,f.z)),a&&(i.getVertexAttribute("normal",o,id),i.getVertexAttribute("normal",l,sd),i.getVertexAttribute("normal",c,rd),h.normal=new I().addScaledVector(id,f.x).addScaledVector(sd,f.y).addScaledVector(rd,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Kr.getNormal(co,ho,uo,u.normal),h.face=u,h.barycoord=f}return h}var ea=class extends an{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ae,h=Ae,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var na=class extends pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new Qt,od=new Qt,vo=[],ld=new ai,fp=new Qt,kr=new Jt,Hr=new Nn,Vi=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new na(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),ld.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(ld)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Hr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),t.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),od.multiplyMatrices(n,Ys),kr.matrixWorld=od,kr.raycast(t,vo);for(let a=0,o=vo.length;a<o;a++){let l=vo[a];l.instanceId=r,l.object=this,e.push(l)}vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(s*this.count),s,this.count,pl,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Nn,pp=new Et(.5,.5),yo=new I,Gi=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],_=r[7],d=r[8],x=r[9],p=r[10],m=r[11],v=r[12],S=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,_-h,m-d,b-v).normalize(),s[1].setComponents(c+a,_+h,m+d,b+v).normalize(),s[2].setComponents(c+o,_+f,m+x,b+S).normalize(),s[3].setComponents(c-o,_-f,m-x,b-S).normalize(),n)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,_-u,m-p,b-y).normalize();else if(s[4].setComponents(c-l,_-u,m-p,b-y).normalize(),e===Ln)s[5].setComponents(c+l,_+u,m+p,b+y).normalize();else if(e===js)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=pp.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cd=new Qt,Wo=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(cd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ar=class extends oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xo=new I,qo=new I,hd=new Qt,Vr=new rr,Mo=new Nn,nh=new I,ud=new I,Yo=class extends Ke{constructor(t=new ge,e=new ar){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Xo.fromBufferAttribute(e,s-1),qo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Xo.distanceTo(qo);t.setAttribute("lineDistance",new qt(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,t.ray.intersectsSphere(Mo)===!1)return;hd.copy(s).invert(),Vr.copy(t.ray).applyMatrix4(hd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let _=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=_,p=d-1;x<p;x+=c){let m=h.getX(x),v=h.getX(x+1),S=So(this,t,Vr,l,m,v,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(d-1),p=h.getX(_),m=So(this,t,Vr,l,x,p,d-1);m&&e.push(m)}}else{let _=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let x=_,p=d-1;x<p;x+=c){let m=So(this,t,Vr,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=So(this,t,Vr,l,d-1,_,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function So(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Xo.fromBufferAttribute(o,s),qo.fromBufferAttribute(o,r),e.distanceSqToSegment(Xo,qo,nh,ud)>n)return;nh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(nh);if(!(c<t.near||c>t.far))return{distance:c,point:ud.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var dd=new I,fd=new I,ia=class extends Yo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)dd.fromBufferAttribute(e,s),fd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dd.distanceTo(fd);t.setAttribute("lineDistance",new qt(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $o=class extends oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pd=new Qt,lh=new rr,bo=new Nn,To=new I,sa=class extends Ke{constructor(t=new ge,e=new $o){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,t.ray.intersectsSphere(bo)===!1)return;pd.copy(s).invert(),lh.copy(t.ray).applyMatrix4(pd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),_=Math.min(c.count,a.start+a.count);for(let d=u,x=_;d<x;d++){let p=c.getX(d);To.fromBufferAttribute(f,p),md(To,p,l,s,t,e,this)}}else{let u=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let d=u,x=_;d<x;d++)To.fromBufferAttribute(f,d),md(To,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function md(i,t,e,n,s,r,a){let o=lh.distanceSqToPoint(i);if(o<e){let l=new I;lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ra=class extends an{constructor(t=[],e=wi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},li=class extends an{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends an{constructor(t,e,n=qn,s,r,a,o=Ae,l=Ae,c,h=si,f=1){if(h!==si&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},aa=class extends bi{constructor(t,e=qn,n=wi,s,r,a=Ae,o=Ae,l,c=si){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oa=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},bn=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,_=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(f,2));function d(x,p,m,v,S,y,b,M,g,E,C){let A=y/g,D=b/E,O=y/2,L=b/2,z=M/2,F=g+1,X=E+1,k=0,Y=0,B=new I;for(let H=0;H<X;H++){let j=H*D-L;for(let st=0;st<F;st++){let zt=st*A-O;B[x]=zt*v,B[p]=j*S,B[m]=z,c.push(B.x,B.y,B.z),B[x]=0,B[p]=0,B[m]=M>0?1:-1,h.push(B.x,B.y,B.z),f.push(st/g),f.push(1-H/E),k+=1}}for(let H=0;H<E;H++)for(let j=0;j<g;j++){let st=u+j+F*H,zt=u+j+F*(H+1),$=u+(j+1)+F*(H+1),ot=u+(j+1)+F*H;l.push(st,zt,ot),l.push(zt,$,ot),Y+=6}o.addGroup(_,Y,C),_+=Y,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wi=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],_=[],d=0,x=[],p=n/2,m=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(_,2));function v(){let y=new I,b=new I,M=0,g=(e-t)/n;for(let E=0;E<=r;E++){let C=[],A=E/r,D=A*(e-t)+t;for(let O=0;O<=s;O++){let L=O/s,z=L*l+o,F=Math.sin(z),X=Math.cos(z);b.x=D*F,b.y=-A*n+p,b.z=D*X,f.push(b.x,b.y,b.z),y.set(F,g,X).normalize(),u.push(y.x,y.y,y.z),_.push(L,1-A),C.push(d++)}x.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let A=x[C][E],D=x[C+1][E],O=x[C+1][E+1],L=x[C][E+1];(t>0||C!==0)&&(h.push(A,D,L),M+=3),(e>0||C!==r-1)&&(h.push(D,O,L),M+=3)}c.addGroup(m,M,0),m+=M}function S(y){let b=d,M=new Et,g=new I,E=0,C=y===!0?t:e,A=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,p*A,0),u.push(0,A,0),_.push(.5,.5),d++;let D=d;for(let O=0;O<=s;O++){let z=O/s*l+o,F=Math.cos(z),X=Math.sin(z);g.x=C*X,g.y=p*A,g.z=C*F,f.push(g.x,g.y,g.z),u.push(0,A,0),M.x=F*.5+.5,M.y=X*.5*A+.5,_.push(M.x,M.y),d++}for(let O=0;O<s;O++){let L=b+O,z=D+O;y===!0?h.push(z,z+1,L):h.push(z+1,z,L),E+=3}c.addGroup(m,E,y===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Zo=class i extends ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new I,y=new I,b=new I;for(let M=0;M<e.length;M+=3)_(e[M+0],S),_(e[M+1],y),_(e[M+2],b),l(S,y,b,v)}function l(v,S,y,b){let M=b+1,g=[];for(let E=0;E<=M;E++){g[E]=[];let C=v.clone().lerp(y,E/M),A=S.clone().lerp(y,E/M),D=M-E;for(let O=0;O<=D;O++)O===0&&E===M?g[E][O]=C:g[E][O]=C.clone().lerp(A,O/D)}for(let E=0;E<M;E++)for(let C=0;C<2*(M-E)-1;C++){let A=Math.floor(C/2);C%2===0?(u(g[E][A+1]),u(g[E+1][A]),u(g[E][A])):(u(g[E][A+1]),u(g[E+1][A+1]),u(g[E+1][A]))}}function c(v){let S=new I;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let v=new I;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=p(v)/2/Math.PI+.5,b=m(v)/Math.PI+.5;a.push(y,1-b)}d(),f()}function f(){for(let v=0;v<a.length;v+=6){let S=a[v+0],y=a[v+2],b=a[v+4],M=Math.max(S,y,b),g=Math.min(S,y,b);M>.9&&g<.1&&(S<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function _(v,S){let y=v*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function d(){let v=new I,S=new I,y=new I,b=new I,M=new Et,g=new Et,E=new Et;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),M.set(a[A+0],a[A+1]),g.set(a[A+2],a[A+3]),E.set(a[A+4],a[A+5]),b.copy(v).add(S).add(y).divideScalar(3);let D=p(b);x(M,A+0,v,D),x(g,A+2,S,D),x(E,A+4,y,D)}}function x(v,S,y,b){b<0&&v.x===1&&(a[S]=v.x-1),y.x===0&&y.z===0&&(a[S]=b/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},la=class i extends Zo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ca=class i extends ge{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new I,u=new Et,_=new I,d=new I,x=new I,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,_.x=m*1,_.y=-p,_.z=m*0,x.copy(_),_.normalize(),l.push(_.x,_.y,_.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,_.x=m*1,_.y=-p,_.z=m*0,d.copy(_),_.x+=x.x,_.y+=x.y,_.z+=x.z,_.normalize(),l.push(_.x,_.y,_.z),x.copy(d)}for(let v=0;v<=e;v++){let S=n+v*h*s,y=Math.sin(S),b=Math.cos(S);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*b,a.push(f.x,f.y,f.z),u.x=v/e,u.y=M/(t.length-1),o.push(u.x,u.y);let g=l[3*M+0]*y,E=l[3*M+1],C=l[3*M+0]*b;c.push(g,E,C)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let y=S+v*t.length,b=y,M=y+t.length,g=y+t.length+1,E=y+1;r.push(b,M,E),r.push(g,E,M)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Xn=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,_=[],d=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*u-a;for(let S=0;S<c;S++){let y=S*f-r;d.push(y,-v,0),x.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let S=v+c*m,y=v+c*(m+1),b=v+1+c*(m+1),M=v+1+c*m;_.push(S,y,M),_.push(y,b,M)}this.setIndex(_),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var or=class i extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new I,u=new I,_=[],d=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],S=m/n,y=a+S*o,b=t*Math.cos(y),M=Math.sqrt(t*t-b*b),g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let E=0;E<=e;E++){let C=E/e,A=s+C*r;f.x=-M*Math.cos(A),f.y=b,f.z=M*Math.sin(A),d.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(C+g,1-S),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let S=h[m][v+1],y=h[m][v],b=h[m+1][v],M=h[m+1][v+1];(m!==0||a>0)&&_.push(S,y,M),(m!==n-1||l<Math.PI)&&_.push(y,b,M)}this.setIndex(_),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var lr=class i extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new I,_=new I,d=new I;for(let x=0;x<=n;x++){let p=a+x/n*o;for(let m=0;m<=s;m++){let v=m/s*r;_.x=(t+e*Math.cos(p))*Math.cos(v),_.y=(t+e*Math.cos(p))*Math.sin(v),_.z=e*Math.sin(p),c.push(_.x,_.y,_.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(_,u).normalize(),h.push(d.x,d.y,d.z),f.push(m/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,S=(s+1)*(x-1)+p,y=(s+1)*x+p;l.push(m,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(gd(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(gd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=ws(i[e]);for(let s in n)t[s]=n[s]}return t}function gd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ih(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var Ci={clone:ws,merge:Qe},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_e=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cr=class extends _e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hn=class extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ha=class extends hn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Jo=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ah:r=t,o=2*e-n;break;case oh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ah:a=t,l=2*n-e;break;case oh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,_=this._weightNext,d=(n-e)/(s-e),x=d*d,p=x*d,m=-u*p+2*u*x-u*d,v=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*d+1,S=(-1-_)*p+(1.5+_)*x+.5*d,y=_*p-_*x;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+v*a[c+b]+S*a[l+b]+y*a[f+b];return r}},jo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},tl=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},el=class extends Xi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(s-e),x=1-d;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*d;return r}let u=o*2,_=t-1;for(let d=0;d!==o;++d){let x=a[c+d],p=a[l+d],m=_*u+d*2,v=f[m],S=f[m+1],y=t*u+d*2,b=h[y],M=h[y+1],g=vp(n,e,v,b,s);r[d]=cf(g,x,S,M,p)}return r}};function cf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function vp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=cf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=xp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Eo(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new el(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case zo:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break;case sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Eo(this.settings)&&(_d(this.settings.inTangents,t),_d(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Eo(this.settings)&&(xd(this.settings.inTangents,t),xd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Y0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,_=f+n;for(let d=0;d!==n;++d){let x=e[f+d];if(x!==e[u+d]||x!==e[_+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let _=0;_!==n;++_)e[u+_]=e[f+_]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _d(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function xd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=zo;var qi=class extends Tn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Gr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="color";var il=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="number";var sl=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xe.slerpFlat(r,0,a,c-o,a,c,l);return r}},ua=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Gr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="vector";var al=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let _=c[f],d=c[f+1];if(_.global&&(_.lastIndex=0),_.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hf=new al,ol=class{constructor(t){this.manager=t!==void 0?t:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fa=class extends da{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ih=new Qt,vd=new I,yd=new I,ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vd.setFromMatrixPosition(t.matrixWorld),e.position.copy(vd),yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ih,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wo=new I,Ao=new Xe,ni=new I,pa=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wo,Ao,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Ao,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(wo,Ao,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Ao,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new I,Md=new Et,Sd=new Et,sn=class extends pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,Md,Sd),e.subVectors(Sd,Md)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vs=class extends pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ch=class extends ll{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zs=-90,Js=1,hr=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new sn(Zs,Js,t,e);r.layers=this.layers,this.add(r);let a=new sn(Zs,Js,t,e);a.layers=this.layers,this.add(a);let o=new sn(Zs,Js,t,e);o.layers=this.layers,this.add(o);let l=new sn(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new sn(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,_),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},cl=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ga=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=yp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function yp(){this._document.hidden===!1&&this.reset()}var Lh="\\[\\]\\.:\\/",Mp=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",Sp="[^"+Lh.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",Dh),Tp=/(WCOD+)?/.source.replace("WCOD",Sp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),Ap=new RegExp("^"+bp+Tp+Ep+wp+"$"),Rp=["material","materials","bones","map"],Ro=["__proto__","constructor","prototype"],hh=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(t){let e=Ap.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ro.includes(n)||Ro.includes(e.objectIndex)||Ro.includes(s)||Ro.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=hh;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dv=new Float32Array(1);var uh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Nh(i,t,e,n){let s=Cp(n);switch(e){case Th:return i*t;case pl:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case Zi:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case Ea:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case xl:case yl:return Math.max(i,8)*Math.max(t,8)/2;case Sl:case bl:case El:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:case Ca:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pa:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cp(i){switch(i){case un:case yh:return{byteLength:1,components:1};case fr:case Mh:case Oe:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case qn:case ul:case En:return{byteLength:4,components:1};case Sh:case bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Lf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ip(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,_=i.createBuffer();i.bindBuffer(c,_),i.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let _=0;for(let d=1;d<u.length;d++){let x=u[_],p=u[d];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++_,u[_]=p)}u.length=_+1;for(let d=0,x=u.length;d<x;d++){let p=u[d];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bm=`#ifdef USE_ANISOTROPY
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Cm=`uniform sampler2D dfgLUT;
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
}`,Pm=`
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform float backgroundBlurriness;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,kg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Zg=`#define MATCAP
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
}`,Jg=`#define MATCAP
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
}`,Kg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,jg=`#define PHONG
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
}`,t1=`#define PHONG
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
}`,e1=`#define STANDARD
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
}`,n1=`#define STANDARD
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
}`,i1=`#define TOON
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
}`,s1=`#define TOON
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
}`,r1=`uniform float size;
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
}`,a1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,l1=`uniform vec3 color;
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
}`,c1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Np,alphamap_pars_fragment:Up,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:zp,batching_pars_vertex:kp,batching_vertex:Hp,begin_vertex:Vp,beginnormal_vertex:Gp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Jp,color_fragment:Kp,color_pars_fragment:Qp,color_pars_vertex:jp,color_vertex:tm,common:em,defaultnormal_vertex:nm,displacementmap_pars_vertex:im,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:am,colorspace_fragment:om,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:hm,envmap_pars_fragment:um,envmap_pars_vertex:dm,envmap_physical_pars_fragment:bm,envmap_vertex:fm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:_m,gradientmap_pars_fragment:xm,lightmap_pars_fragment:vm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Mm,lights_pars_begin:Sm,lights_toon_fragment:Tm,lights_toon_pars_fragment:Em,lights_phong_fragment:wm,lights_phong_pars_fragment:Am,lights_physical_fragment:Rm,lights_physical_pars_fragment:Cm,lights_fragment_begin:Pm,lights_fragment_maps:Im,lights_fragment_end:Lm,lightprobes_pars_fragment:Dm,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:zm,map_particle_fragment:km,map_particle_pars_fragment:Hm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Gm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:qm,morphtarget_pars_vertex:Ym,morphtarget_vertex:$m,normal_fragment_begin:Zm,normal_fragment_maps:Jm,normal_pars_fragment:Km,normal_pars_vertex:Qm,normal_vertex:jm,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:_g,skinning_pars_vertex:xg,skinning_vertex:vg,skinnormal_vertex:yg,specularmap_fragment:Mg,specularmap_pars_fragment:Sg,tonemapping_fragment:bg,tonemapping_pars_fragment:Tg,transmission_fragment:Eg,transmission_pars_fragment:wg,uv_pars_fragment:Ag,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Pg,background_vert:Ig,background_frag:Lg,backgroundCube_vert:Dg,backgroundCube_frag:Ng,cube_vert:Ug,cube_frag:Fg,depth_vert:Og,depth_frag:Bg,distance_vert:zg,distance_frag:kg,equirect_vert:Hg,equirect_frag:Vg,linedashed_vert:Gg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:$g,meshmatcap_vert:Zg,meshmatcap_frag:Jg,meshnormal_vert:Kg,meshnormal_frag:Qg,meshphong_vert:jg,meshphong_frag:t1,meshphysical_vert:e1,meshphysical_frag:n1,meshtoon_vert:i1,meshtoon_frag:s1,points_vert:r1,points_frag:a1,shadow_vert:o1,shadow_frag:l1,sprite_vert:c1,sprite_frag:h1},Da=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bn(5,5,5),r=new _e({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Ti});r.uniforms.tEquirect.value=e;let a=new Jt(s,r),o=e.minFilter;return e.minFilter===bs&&(e.minFilter=rn),new hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hr(1,10,null),this._boxMesh=new Jt(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===wi||t.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=df(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tc(i,t,e){return new Da(i,{minFilter:bs,generateMipmaps:t,type:Oe,colorSpace:Wr,depthBuffer:e})}function gr(i,t,e){return new _e({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:qe,blending:Ti,depthTest:!1,depthWrite:!1})}function uf(i){return gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function df(i){return gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var u1=256,ff=256,d1=512,Oh=class{constructor(t){this._cubeMapGenerator=new jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zl(6/r),16),u1),o=Math.min(2*a,ff),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tc(a,!1,!1),n.texture.minFilter=rn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=f1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===wi||t.mapping===$i?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zl(s),ff),d1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function f1(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},fi={basic:{uniforms:Qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Qe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Qe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Qe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Qe([_t.points,_t.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Qe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Qe([_t.common,_t.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Qe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Qe([_t.sprite,_t.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:Qe([_t.common,_t.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:Qe([_t.lights,_t.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};fi.physical={uniforms:Qe([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Kl={r:0,b:0,g:0},p1=new Qt,Df=new Bt;Df.set(-1,0,0,0,1,0,0,0,1);function m1(i,t,e,n,s,r){let a=new Mt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,_=new WeakMap,d=null;function x(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let g=M.mapping;(g===wi||g===$i||g===ba||g===Ta)&&b.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(b):M=t.get(M)}return M}function p(b){let M=b.background,g=_.get(b);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},_.set(b,g));let E=b.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==E){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;d===null&&(d=new Oh(i)),g.renderTarget=d.fromTexture(M,E,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function m(b){let M=!1,g=x(b);g===null?S(a,o):g&&g.isColor&&(S(g,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,M){let g=x(M);g&&g.isCubeTexture?(c===void 0&&(c=new Jt(new bn(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:ws(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Df),c.material.toneMapped=$t.getTransfer(g.colorSpace)!==ee,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Jt(new Xn(2,2),new _e({name:"BackgroundMaterial",uniforms:ws(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=$t.getTransfer(g.colorSpace)!==ee,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,M){b.getRGB(Kl,Ih(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,S(a,o)},render:m,addToRenderList:v,dispose:y}}function g1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,O,L,z,F){let X=!1,k=f(D,z,L,O);r!==k&&(r=k,c(r.object)),X=_(D,z,L,F),X&&d(D,z,L,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(D,O,L,z),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,O,L,z){let F=z.wireframe===!0,X=n[O.id];X===void 0&&(X={},n[O.id]=X);let k=D.isInstancedMesh===!0?D.id:0,Y=X[k];Y===void 0&&(Y={},X[k]=Y);let B=Y[L.id];B===void 0&&(B={},Y[L.id]=B);let H=B[F];return H===void 0&&(H=u(l()),B[F]=H),H}function u(D){let O=[],L=[],z=[];for(let F=0;F<e;F++)O[F]=0,L[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:z,object:D,attributes:{},index:null}}function _(D,O,L,z){let F=r.attributes,X=O.attributes,k=0,Y=L.getAttributes();for(let B in Y)if(Y[B].location>=0){let j=F[B],st=X[B];if(st===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(st=D.instanceColor)),j===void 0||j.attribute!==st||st&&j.data!==st.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function d(D,O,L,z){let F={},X=O.attributes,k=0,Y=L.getAttributes();for(let B in Y)if(Y[B].location>=0){let j=X[B];j===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(j=D.instanceColor));let st={};st.attribute=j,j&&j.data&&(st.data=j.data),F[B]=st,k++}r.attributes=F,r.attributesNum=k,r.index=z}function x(){let D=r.newAttributes;for(let O=0,L=D.length;O<L;O++)D[O]=0}function p(D){m(D,0)}function m(D,O){let L=r.newAttributes,z=r.enabledAttributes,F=r.attributeDivisors;L[D]=1,z[D]===0&&(i.enableVertexAttribArray(D),z[D]=1),F[D]!==O&&(i.vertexAttribDivisor(D,O),F[D]=O)}function v(){let D=r.newAttributes,O=r.enabledAttributes;for(let L=0,z=O.length;L<z;L++)O[L]!==D[L]&&(i.disableVertexAttribArray(L),O[L]=0)}function S(D,O,L,z,F,X,k){k===!0?i.vertexAttribIPointer(D,O,L,F,X):i.vertexAttribPointer(D,O,L,z,F,X)}function y(D,O,L,z){x();let F=z.attributes,X=L.getAttributes(),k=O.defaultAttributeValues;for(let Y in X){let B=X[Y];if(B.location>=0){let H=F[Y];if(H===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(H=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(H=D.instanceColor)),H!==void 0){let j=H.normalized,st=H.itemSize,zt=t.get(H);if(zt===void 0)continue;let $=zt.buffer,ot=zt.type,vt=zt.bytesPerElement,At=ot===i.INT||ot===i.UNSIGNED_INT||H.gpuType===ul;if(H.isInterleavedBufferAttribute){let pt=H.data,Lt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Se=H.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let It=0;It<B.locationSize;It++)m(B.location+It,pt.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let It=0;It<B.locationSize;It++)p(B.location+It);i.bindBuffer(i.ARRAY_BUFFER,$);for(let It=0;It<B.locationSize;It++)S(B.location+It,st/B.locationSize,ot,j,Lt*vt,(Se+st/B.locationSize*It)*vt,At)}else{if(H.isInstancedBufferAttribute){for(let pt=0;pt<B.locationSize;pt++)m(B.location+pt,H.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let pt=0;pt<B.locationSize;pt++)p(B.location+pt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let pt=0;pt<B.locationSize;pt++)S(B.location+pt,st/B.locationSize,ot,j,st*vt,st/B.locationSize*pt*vt,At)}}else if(k!==void 0){let j=k[Y];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(B.location,j);break;case 3:i.vertexAttrib3fv(B.location,j);break;case 4:i.vertexAttrib4fv(B.location,j);break;default:i.vertexAttrib1fv(B.location,j)}}}}v()}function b(){C();for(let D in n){let O=n[D];for(let L in O){let z=O[L];for(let F in z){let X=z[F];for(let k in X)h(X[k].object),delete X[k];delete z[F]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let L in O){let z=O[L];for(let F in z){let X=z[F];for(let k in X)h(X[k].object),delete X[k];delete z[F]}}delete n[D.id]}function g(D){for(let O in n){let L=n[O];for(let z in L){let F=L[z];if(F[D.id]===void 0)continue;let X=F[D.id];for(let k in X)h(X[k].object),delete X[k];delete F[D.id]}}}function E(D){for(let O in n){let L=n[O],z=D.isInstancedMesh===!0?D.id:0,F=L[z];if(F!==void 0){for(let X in F){let k=F[X];for(let Y in k)h(k[Y].object),delete k[Y];delete F[X]}delete L[z],Object.keys(L).length===0&&delete n[O]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function _1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let _=0;_<h;_++)u+=c[_];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Yn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let E=g===Oe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==un&&g!==En&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:_,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:M}}function v1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Gn,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let _=f.length!==0||u||n!==0||s;return s=u,n=f.length,_},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,_){let d=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||d===null||d.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,S=v*4,y=m.clippingState||null;l.value=y,y=h(d,u,S,_);for(let b=0;b!==S;++b)y[b]=e[b];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,_,d){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,d!==!0||p===null){let m=_+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,y=_;S!==x;++S,y+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var pf=256,y1=3,M1=20,Nf=256,Uf=16,S1=3,b1=new I,T1=new Mt,mr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=b1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,_=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(T1));let p=new hr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=_,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pf,Zl(t))}_fromTexture(t,e){t.mapping===wi||t.mapping===$i?this._setSize(t.image.length===0?pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tc(t,!1,!1),n=Math.log2(t)-y1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E1(),this._integrationMaterial=w1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Uf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-S1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Nf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=A1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function E1(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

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
	`)}function w1(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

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
	`)}function A1(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M1}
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
	`)}function R1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,_=!1){return u==null?null:_?a(u):r(u)}function r(u){if(u&&u.isTexture){let _=u.mapping;if(_===ba||_===Ta)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let x=new Da(d.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let _=u.mapping,d=_===ba||_===Ta,x=_===wi||_===$i;if(d||x){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new mr(i)),p=d?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return d&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new mr(i)),p=d?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,_){return _===ba?u.mapping=wi:_===Ta&&(u.mapping=$i),u}function l(u){let _=0,d=6;for(let x=0;x<d;x++)u[x]!==void 0&&_++;return _===d}function c(u){let _=u.target;_.removeEventListener("dispose",c);let d=t.get(_);d!==void 0&&(t.delete(_),d.dispose())}function h(u){let _=u.target;_.removeEventListener("dispose",h);let d=e.get(_);d!==void 0&&(e.delete(_),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function C1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function P1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function f(d){let x=d.index,p=d.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,S=p.count>=65535?jr:Qr,y=new S(Math.ceil(v/3)*6,1),b=y.array;if(x!==null){let g=x.array;m=x.version;for(let E=0,C=0;E<v;E+=3){let A=g[E+0],D=g[E+1],O=g[E+2];b[C++]=A,b[C++]=D,b[C++]=D,b[C++]=O,b[C++]=O,b[C++]=A}}else{m=p.version;for(let g=0,E=0;g<v;g+=3){let C=g+0,A=g+1,D=g+2;b[E++]=C,b[E++]=A,b[E++]=A,b[E++]=D,b[E++]=D,b[E++]=C}}y.version=m;let M=r.get(d);M&&t.remove(M),r.set(d,y)}function u(d){let x=r.get(d);if(x){let p=d.index;p!==null&&x.version<p.version&&f(d)}else f(d);return r.get(d)}function _(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:_}}function I1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,_){_!==0&&(i.drawElementsInstanced(n,u,r,f*a,_),e.update(u,n,_))}function h(f,u,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,_);let x=0;for(let p=0;p<_;p++)x+=u[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function L1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D1(i,t,e){let n=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let C=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let _=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;_===!0&&(S=1),d===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*b*4*f),g=new $r(M,y,b,f);g.type=En,g.needsUpdate=!0;let E=S*4;for(let A=0;A<f;A++){let D=p[A],O=m[A],L=v[A],z=y*b*4*A;for(let F=0;F<D.count;F++){let X=F*E;_===!0&&(s.fromBufferAttribute(D,F),M[z+X+0]=s.x,M[z+X+1]=s.y,M[z+X+2]=s.z,M[z+X+3]=0),d===!0&&(s.fromBufferAttribute(O,F),M[z+X+4]=s.x,M[z+X+5]=s.y,M[z+X+6]=s.z,M[z+X+7]=0),x===!0&&(s.fromBufferAttribute(L,F),M[z+X+8]=s.x,M[z+X+9]=s.y,M[z+X+10]=s.z,M[z+X+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Et(y,b)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let x=0;x<c.length;x++)_+=c[x];let d=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function N1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let _=c.skeleton;r.get(_)!==h&&(_.update(),r.set(_,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var U1={[_a]:"LINEAR_TONE_MAPPING",[xa]:"REINHARD_TONE_MAPPING",[va]:"CINEON_TONE_MAPPING",[Ss]:"ACES_FILMIC_TONE_MAPPING",[Ma]:"AGX_TONE_MAPPING",[Sa]:"NEUTRAL_TONE_MAPPING",[ya]:"CUSTOM_TONE_MAPPING"};function F1(i,t,e,n,s,r){let a=new Le(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ge;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let f=new cr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Jt(h,f),_=new vs(-1,1,1,-1,0,1),d=null,x=null,p=!1,m,v=null,S=[],y=!1,b=performance.now();this.setSize=function(M,g){a.setSize(M,g),o!==null&&o.setSize(M,g),l!==null&&l.setSize(M,g);for(let E=0;E<S.length;E++){let C=S[E];C.setSize&&C.setSize(M,g)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let g=a.width,E=a.height;S.length>0&&o===null&&(o=new Le(g,E,{type:Oe,depthBuffer:!1,stencilBuffer:!1}),l=new Le(g,E,{type:Oe,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new bi(g,E),r===!0&&(c.format=ui,c.type=Ts)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<S.length;A++){let D=S[A];D.setSize&&D.setSize(g,E),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,g){if(p||M.toneMapping===hi&&S.length===0)return!1;if(v=g,g!==null){let E=g.width,C=g.height;(a.width!==E||a.height!==C)&&this.setSize(E,C)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=hi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,p=!0;let g=performance.now(),E=(g-b)/1e3;b=g;let C=a,A=o;for(let D=0;D<S.length;D++){let O=S[D];O.enabled!==!1&&(O.render(M,A,C,E),O.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(d!==M.outputColorSpace||x!==M.toneMapping){d=M.outputColorSpace,x=M.toneMapping,f.defines={},$t.getTransfer(d)===ee&&(f.defines.SRGB_TRANSFER="");let D=U1[x];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(v),M.render(u,_),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ff=new an,Of=new bi(1,1),Bf=new aa(1),zf=new $r,kf=new Go,Hf=new ra,mf=[],gf=[],_f=new Float32Array(16),xf=new Float32Array(9),vf=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nc(i,t){let e=gf[t];e===void 0&&(e=new Int32Array(t),gf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function O1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function H1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;vf.set(n),i.uniformMatrix2fv(this.addr,!1,vf),ze(e,n)}}function V1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;xf.set(n),i.uniformMatrix3fv(this.addr,!1,xf),ze(e,n)}}function G1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;_f.set(n),i.uniformMatrix4fv(this.addr,!1,_f),ze(e,n)}}function W1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function $1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function ic(i){return i.version===0&&(i.compareFunction=Rh,i.needsUpdate=!0),i}function Q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ic(Of):r=Ff,e.setTexture2D(t||r,s)}function j1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kf,s)}function t_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ic(Bf):r=Hf,e.setTextureCube(t||r,s)}function e_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zf,s)}function n_(i){switch(i){case 5126:return O1;case 35664:return B1;case 35665:return z1;case 35666:return k1;case 35674:return H1;case 35675:return V1;case 35676:return G1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return $1;case 36294:return Z1;case 36295:return J1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}function i_(i,t){i.uniform1fv(this.addr,t)}function s_(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function r_(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function a_(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function o_(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l_(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function c_(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function h_(i,t){i.uniform1iv(this.addr,t)}function u_(i,t){i.uniform2iv(this.addr,t)}function d_(i,t){i.uniform3iv(this.addr,t)}function f_(i,t){i.uniform4iv(this.addr,t)}function p_(i,t){i.uniform1uiv(this.addr,t)}function m_(i,t){i.uniform2uiv(this.addr,t)}function g_(i,t){i.uniform3uiv(this.addr,t)}function __(i,t){i.uniform4uiv(this.addr,t)}function x_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ic(Of):a=Ff;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function v_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kf,r[a])}function y_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ic(Bf):a=Hf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function M_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zf,r[a])}function S_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return M_}}var Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n_(e.type)}},zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function yf(i,t){i.seq.push(t),i.map[t.id]=t}function b_(i,t,e){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),a=Uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yf(e,c===void 0?new Bh(o,i,t):new zh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new kh(o),yf(e,f)),e=f}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);b_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Mf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var T_=37297,E_=0;function w_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Sf=new Bt;function A_(i){$t._getMatrix(Sf,$t.workingColorSpace,i);let t=`mat3( ${Sf.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+w_(i.getShaderSource(t),o)}else return r}function R_(i,t){let e=A_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C_={[_a]:"Linear",[xa]:"Reinhard",[va]:"Cineon",[Ss]:"ACESFilmic",[Ma]:"AgX",[Sa]:"Neutral",[ya]:"Custom"};function P_(i,t){let e=C_[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ql=new I;function I_(){$t.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function D_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function N_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function La(i){return i!==""}function Tf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ef(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(U_,F_)}function F_(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(e)}var O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(i){return i.replace(O_,B_)}function B_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var z_={[ys]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function k_(i){return z_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H_={[$i]:"ENVMAP_MODE_REFRACTION"};function V_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G_={[_h]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function W_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":G_[i.combine]||"ENVMAP_BLENDING_NONE"}function X_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=k_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=V_(e),f=W_(e),u=L_(e),_=D_(r),d=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(La).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(La).join(`
`),p.length>0&&(p+=`
`)):(x=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),p=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==hi?P_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,R_("linearToOutputTexel",e.outputColorSpace),I_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=Hh(a),a=Tf(a,e),a=Ef(a,e),o=Hh(o),o=Tf(o,e),o=Ef(o,e),a=wf(a),o=wf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+a,S=m+p+o,y=Mf(s,s.VERTEX_SHADER,v),b=Mf(s,s.FRAGMENT_SHADER,S);s.attachShader(d,y),s.attachShader(d,b),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(d)||"",O=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(b)||"",z=D.trim(),F=O.trim(),X=L.trim(),k=!0,Y=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,b);else{let B=bf(s,y,"vertex"),H=bf(s,b,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+B+`
`+H)}else z!==""?Dt("WebGLProgram: Program Info Log:",z):(F===""||X==="")&&(Y=!1);Y&&(A.diagnostics={runnable:k,programLog:z,vertexShader:{log:F,prefix:x},fragmentShader:{log:X,prefix:p}})}s.deleteShader(y),s.deleteShader(b),g=new pr(s,d),E=N_(s,d)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,T_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=b,this}var q_=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gh(t),e.set(t,n)),n}},Gh=class{constructor(t){this.id=q_++,this.code=t,this.usedTimes=0}};function Y_(i){return i===Zi||i===Ca||i===Pa}function $_(i,t,e,n,s,r){let a=new Zr,o=new Vh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return l.add(g),g===0?"uv":`uv${g}`}function d(g,E,C,A,D,O){let L=A.fog,z=D.geometry,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||F,X),Y=u[g.type],B=n.precision;g.precision!==null&&(B=n.getMaxPrecision(g.precision),B!==g.precision&&Dt("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));let H=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,j=H!==void 0?H.length:0,st=0;z.morphAttributes.position!==void 0&&(st=1),z.morphAttributes.normal!==void 0&&(st=2),z.morphAttributes.color!==void 0&&(st=3);let zt,$,ot,vt;if(Y){let gt=fi[Y];zt=gt.vertexShader,$=gt.fragmentShader}else{zt=g.vertexShader,$=g.fragmentShader;let gt=o.getVertexShaderStage(g),Wt=o.getFragmentShaderStage(g);o.update(g,gt,Wt),ot=gt.id,vt=Wt.id}let At=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Lt=D.isInstancedMesh===!0,Se=D.isBatchedMesh===!0,It=!!g.map,ie=!!g.matcap,se=!!k,Gt=se&&k.isPMREMTexture===!0,Pe=!!g.aoMap,ae=!!g.lightMap,de=!!g.bumpMap&&g.wireframe===!1,jt=!!g.normalMap,vn=!!g.displacementMap,we=!!g.emissiveMap,tn=!!g.metalnessMap,yn=!!g.roughnessMap,ln=g.anisotropy>0,U=g.clearcoat>0,cn=g.diffuseRoughness>0,be=g.dispersion>0,Te=g.retroreflectivity>0,ct=g.iridescence>0,Ue=g.sheen>0,Nt=g.transmission>0,kt=ln&&!!g.anisotropyMap,R=U&&!!g.clearcoatMap,T=U&&!!g.clearcoatNormalMap,V=U&&!!g.clearcoatRoughnessMap,et=cn&&!!g.diffuseRoughnessMap,Q=ct&&!!g.iridescenceMap,at=ct&&!!g.iridescenceThicknessMap,ht=Ue&&!!g.sheenColorMap,J=Ue&&!!g.sheenRoughnessMap,K=!!g.specularMap,lt=!!g.specularColorMap,St=!!g.specularIntensityMap,P=Nt&&!!g.transmissionMap,Z=Nt&&!!g.thicknessMap,nt=!!g.gradientMap,rt=!!g.alphaMap,ft=g.alphaTest>0,mt=!!g.alphaHash,Ut=!!g.extensions,it=hi;g.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(it=i.toneMapping);let Vt=Gt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Rt={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:zt,fragmentShader:$,defines:g.defines,customVertexShaderID:ot,customFragmentShaderID:vt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:Se,batchingColor:Se&&D._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&D.instanceColor!==null,instancingMorph:Lt&&D.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:It,matcap:ie,envMap:se,envMapMode:se&&k.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Vt.length-1:null,envMapSize:Gt?Vt[0].width:null,aoMap:Pe,lightMap:ae,bumpMap:de,normalMap:jt,displacementMap:vn,emissiveMap:we,normalMapObjectSpace:jt&&g.normalMapType===$d,normalMapTangentSpace:jt&&g.normalMapType===$l,packedNormalMap:jt&&g.normalMapType===$l&&Y_(g.normalMap.format),metalnessMap:tn,roughnessMap:yn,anisotropy:ln,anisotropyMap:kt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:cn,diffuseRoughnessMap:et,dispersion:be,retroreflection:Te,iridescence:ct,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:Ue,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:K,specularColorMap:lt,specularIntensityMap:St,transmission:Nt,transmissionMap:P,thicknessMap:Z,gradientMap:nt,opaque:g.transparent===!1&&g.blending===dr&&g.alphaToCoverage===!1,alphaMap:rt,alphaTest:ft,alphaHash:mt,combine:g.combine,mapUv:It&&_(g.map.channel),aoMapUv:Pe&&_(g.aoMap.channel),lightMapUv:ae&&_(g.lightMap.channel),bumpMapUv:de&&_(g.bumpMap.channel),normalMapUv:jt&&_(g.normalMap.channel),displacementMapUv:vn&&_(g.displacementMap.channel),emissiveMapUv:we&&_(g.emissiveMap.channel),metalnessMapUv:tn&&_(g.metalnessMap.channel),roughnessMapUv:yn&&_(g.roughnessMap.channel),anisotropyMapUv:kt&&_(g.anisotropyMap.channel),clearcoatMapUv:R&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&_(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&_(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:at&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&_(g.sheenRoughnessMap.channel),specularMapUv:K&&_(g.specularMap.channel),specularColorMapUv:lt&&_(g.specularColorMap.channel),specularIntensityMapUv:St&&_(g.specularIntensityMap.channel),transmissionMapUv:P&&_(g.transmissionMap.channel),thicknessMapUv:Z&&_(g.thicknessMap.channel),alphaMapUv:rt&&_(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(jt||ln),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(It||rt),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&jt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:st,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:It&&g.map.isVideoTexture===!0&&$t.getTransfer(g.map.colorSpace)===ee,decodeVideoTextureEmissive:we&&g.emissiveMap.isVideoTexture===!0&&$t.getTransfer(g.emissiveMap.colorSpace)===ee,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Me,flipSided:g.side===qe,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ut&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&g.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(g){let E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)E.push(C),E.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(p(E,g),m(E,g)),E.push(g.customProgramCacheKey),E.join()}function p(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function m(g,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let E=u[g.type],C;if(E){let A=fi[E];C=Ci.clone(A.uniforms)}else C=g.uniforms;return C}function S(g,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new X_(i,E,g,s),c.push(C),h.set(E,C)),C}function y(g){if(--g.usedTimes===0){let E=c.indexOf(g);c[E]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function M(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:M}}function Z_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function J_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let _=0;return u.isInstancedMesh&&(_+=2),u.isSkinnedMesh&&(_+=1),_}function o(u,_,d,x,p,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:_,material:d,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=_,v.material=d,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=m),t++,v}function l(u,_,d,x,p,m,v){v.reversedDepth===!0&&(p=-p);let S=o(u,_,d,x,p,m);d.transmission>0?n.push(S):d.transparent===!0?s.push(S):e.push(S)}function c(u,_,d,x,p,m){let v=o(u,_,d,x,p,m);d.transmission>0?n.unshift(v):d.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,_){e.length>1&&e.sort(u||J_),n.length>1&&n.sort(_||Rf),s.length>1&&s.sort(_||Rf)}function f(){for(let u=t,_=i.length;u<_;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function K_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Cf,i.set(n,[a])):s>=r.length?(a=new Cf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Mt};break;case"SpotLight":e={position:new I,direction:new I,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function j_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tx=0;function ex(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nx(i){let t=new Q_,e=j_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Qt,a=new Qt;function o(c){let h=0,f=0,u=0,_=0,d=0,x=0,p=0,m=0,v=0,S=0,y=0,b=0,M=0,g=0,E=0,C=0;c.sort(ex);for(let D=0,O=c.length;D<O;D++){let L=c[D],z=L.color,F=L.intensity,X=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Zi?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*F,f+=z.g*F,u+=z.b*F;else if(L.isSunLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,H=e.get(L);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[d]=H,n.sunShadowMap[d]=k;let j=B.getViewportCount();for(let st=0;st<j;st++)n.sunShadowMatrix[x+st]=B.getMatrix(st),n.sunShadowCascade[x+st]=B._cascadeData[st];x+=j,d++}n.sun[_]=Y,_++}else if(L.isDirectionalLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,H=e.get(L);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=L.shadow.matrix,b++}n.directional[p]=Y,p++}else if(L.isSpotLight){let Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(z).multiplyScalar(F),Y.distance=X,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[v]=Y;let B=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,B.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[v]=B.matrix,L.castShadow){let H=e.get(L);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=k,g++}v++}else if(L.isRectAreaLight){let Y=t.get(L);Y.color.copy(z).multiplyScalar(F),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=Y,S++}else if(L.isPointLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let B=L.shadow,H=e.get(L);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,H.shadowCameraNear=B.camera.near,H.shadowCameraFar=B.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=L.shadow.matrix,M++}n.point[m]=Y,m++}else if(L.isHemisphereLight){let Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(F),Y.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[y]=Y,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.sunLength!==_||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==S||A.hemiLength!==y||A.numSunShadows!==d||A.numDirectionalShadows!==b||A.numPointShadows!==M||A.numSpotShadows!==g||A.numSpotMaps!==E)&&(n.sun.length=_,n.directional.length=p,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,A.sunLength=_,A.directionalLength=p,A.pointLength=m,A.spotLength=v,A.rectAreaLength=S,A.hemiLength=y,A.numSunShadows=d,A.numDirectionalShadows=b,A.numPointShadows=M,A.numSpotShadows=g,A.numSpotMaps=E,n.version=tx++)}function l(c,h){let f=0,u=0,_=0,d=0,x=0,p=0,m=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(y.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let b=n.point[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),_++}else if(y.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Pf(i){let t=new nx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ix(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Pf(i),t.set(s,[o])):r>=a.length?(o=new Pf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`,ax=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],ox=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],If=new Qt,Ia=new I,Fh=new I;function lx(i,t,e){let n=new Gi,s=new Et,r=new Et,a=new me,o=new Jo,l=new Ko,c={},h=e.maxTextureSize,f={[ci]:qe,[qe]:ci,[Me]:Me},u=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),_=u.clone();_.defines.HORIZONTAL_PASS=1;let d=new ge;d.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Jt(d,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ys;let m=this.type;this.render=function(M,g,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Ed&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ys);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ti),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=m!==this.type;L&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(F=>F.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,F=M.length;z<F;z++){let X=M[z],k=X.shadow;if(k===void 0){Dt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ur){if(X.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Le(s.x,s.y,{format:Zi,type:Oe,minFilter:rn,magFilter:rn,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new bi(s.x,s.y,En),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=si,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ae,k.map.depthTexture.magFilter=Ae}else X.isPointLight?(k.map=new Da(s.x),k.map.depthTexture=new aa(s.x,qn)):(k.map=new Le(s.x,s.y),k.map.depthTexture=new bi(s.x,s.y,qn)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=si,this.type===ys?(k.map.depthTexture.compareFunction=B?Ah:wh,k.map.depthTexture.minFilter=rn,k.map.depthTexture.magFilter=rn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ae,k.map.depthTexture.magFilter=Ae);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let H=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,E);let j=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let st=0;st<H;st++){let zt=k.getCamera(st);if(X.isPointLight){let $=k.camera,ot=k.matrix,vt=X.distance||$.far;vt!==$.far&&($.far=vt,$.updateProjectionMatrix()),Ia.setFromMatrixPosition(X.matrixWorld),$.position.copy(Ia),Fh.copy($.position),Fh.add(ax[st]),$.up.copy(ox[st]),$.lookAt(Fh),$.updateMatrixWorld(),ot.makeTranslation(-Ia.x,-Ia.y,-Ia.z),If.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(If,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,st),i.clear();else{st===0&&(i.setRenderTarget(k.map),i.clear());let $=k.getViewport(st);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(a)}n=k.getFrustum(st),y(g,E,zt,X,j,this.type)}k.isPointLightShadow!==!0&&this.type===ur&&v(k,E),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,A,D)};function v(M,g){let E=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,_.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,_.needsUpdate=!0),M.mapPass===null?M.mapPass=new Le(s.x,s.y,{format:Zi,type:Oe}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,E,u,x,null),_.uniforms.shadow_pass.value=M.mapPass.texture,_.uniforms.resolution.value.set(M.map.width,M.map.height),_.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,E,_,x,null)}function S(M,g,E,C){let A=null,D=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)A=D;else if(A=E.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=A.uuid,L=g.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let F=z[L];F===void 0&&(F=A.clone(),z[L]=F,g.addEventListener("dispose",b)),A=F}if(A.visible=g.visible,A.wireframe=g.wireframe,C===ur?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:f[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,E.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=E}return A}function y(M,g,E,C,A,D){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===ur)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let z=t.update(M),F=M.material;if(Array.isArray(F)){let X=z.groups;for(let k=0,Y=X.length;k<Y;k++){let B=X[k],H=F[B.materialIndex];if(H&&H.visible){let j=S(M,H,C,D);M.onBeforeShadow(i,M,g,E,z,j,B),i.renderBufferDirect(E,null,z,j,M,B),M.onAfterShadow(i,M,g,E,z,j,B)}}}else if(F.visible){let X=S(M,F,C,D);M.onBeforeShadow(i,M,g,E,z,X,null),i.renderBufferDirect(E,null,z,X,M,null),M.onAfterShadow(i,M,g,E,z,X,null)}}let L=M.children;for(let z=0,F=L.length;z<F;z++)y(L[z],g,E,C,A,D)}function b(M){M.target.removeEventListener("dispose",b);for(let E in c){let C=c[E],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function cx(i,t){function e(){let P=!1,Z=new me,nt=null,rt=new me(0,0,0,0);return{setMask:function(ft){nt!==ft&&!P&&(i.colorMask(ft,ft,ft,ft),nt=ft)},setLocked:function(ft){P=ft},setClear:function(ft,mt,Ut,it,Vt){Vt===!0&&(ft*=it,mt*=it,Ut*=it),Z.set(ft,mt,Ut,it),rt.equals(Z)===!1&&(i.clearColor(ft,mt,Ut,it),rt.copy(Z))},reset:function(){P=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,nt=null,rt=null,ft=null;return{setReversed:function(mt){if(Z!==mt){let Ut=t.get("EXT_clip_control");mt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Z=mt;let it=ft;ft=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(mt){mt?pt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(mt){nt!==mt&&!P&&(i.depthMask(mt),nt=mt)},setFunc:function(mt){if(Z&&(mt=rf[mt]),rt!==mt){switch(mt){case Io:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=mt}},setLocked:function(mt){P=mt},setClear:function(mt){ft!==mt&&(ft=mt,Z&&(mt=1-mt),i.clearDepth(mt))},reset:function(){P=!1,nt=null,rt=null,ft=null,Z=!1}}}function s(){let P=!1,Z=null,nt=null,rt=null,ft=null,mt=null,Ut=null,it=null,Vt=null;return{setTest:function(Rt){P||(Rt?pt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Rt){Z!==Rt&&!P&&(i.stencilMask(Rt),Z=Rt)},setFunc:function(Rt,gt,Wt){(nt!==Rt||rt!==gt||ft!==Wt)&&(i.stencilFunc(Rt,gt,Wt),nt=Rt,rt=gt,ft=Wt)},setOp:function(Rt,gt,Wt){(mt!==Rt||Ut!==gt||it!==Wt)&&(i.stencilOp(Rt,gt,Wt),mt=Rt,Ut=gt,it=Wt)},setLocked:function(Rt){P=Rt},setClear:function(Rt){Vt!==Rt&&(i.clearStencil(Rt),Vt=Rt)},reset:function(){P=!1,Z=null,nt=null,rt=null,ft=null,mt=null,Ut=null,it=null,Vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},_=new WeakMap,d=[],x=null,p=!1,m=null,v=null,S=null,y=null,b=null,M=null,g=null,E=new Mt(0,0,0),C=0,A=!1,D=null,O=null,L=null,z=null,F=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=Y>=2);let H=null,j={},st=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),$=new me().fromArray(st),ot=new me().fromArray(zt);function vt(P,Z,nt,rt){let ft=new Uint8Array(4),mt=i.createTexture();i.bindTexture(P,mt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<nt;Ut++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(Z+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return mt}let At={};At[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Qs),jt(!1),vn(dh),pt(i.CULL_FACE),ae(Ti);function pt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Lt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Se(P,Z){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[P]===Z?!1:(i.bindFramebuffer(P,Z),u[P]=Z,!0)}function It(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function ie(P,Z){let nt=d,rt=!1;if(P){nt=_.get(Z),nt===void 0&&(nt=[],_.set(Z,nt));let ft=P.textures;if(nt.length!==ft.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ut=ft.length;mt<Ut;mt++)nt[mt]=i.COLOR_ATTACHMENT0+mt;nt.length=ft.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function se(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let Gt={[Ms]:i.FUNC_ADD,[Ad]:i.FUNC_SUBTRACT,[Rd]:i.FUNC_REVERSE_SUBTRACT};Gt[Cd]=i.MIN,Gt[Pd]=i.MAX;let Pe={[Id]:i.ZERO,[Ld]:i.ONE,[Dd]:i.SRC_COLOR,[mh]:i.SRC_ALPHA,[zd]:i.SRC_ALPHA_SATURATE,[Od]:i.DST_COLOR,[Ud]:i.DST_ALPHA,[Nd]:i.ONE_MINUS_SRC_COLOR,[gh]:i.ONE_MINUS_SRC_ALPHA,[Bd]:i.ONE_MINUS_DST_COLOR,[Fd]:i.ONE_MINUS_DST_ALPHA,[kd]:i.CONSTANT_COLOR,[Hd]:i.ONE_MINUS_CONSTANT_COLOR,[Vd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(P,Z,nt,rt,ft,mt,Ut,it,Vt,Rt){if(P===Ti){p===!0&&(Lt(i.BLEND),p=!1);return}if(p===!1&&(pt(i.BLEND),p=!0),P!==wd){if(P!==m||Rt!==A){if((v!==Ms||b!==Ms)&&(i.blendEquation(i.FUNC_ADD),v=Ms,b=Ms),Rt)switch(P){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",P);break}else switch(P){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",P);break}S=null,y=null,M=null,g=null,E.set(0,0,0),C=0,m=P,A=Rt}return}ft=ft||Z,mt=mt||nt,Ut=Ut||rt,(Z!==v||ft!==b)&&(i.blendEquationSeparate(Gt[Z],Gt[ft]),v=Z,b=ft),(nt!==S||rt!==y||mt!==M||Ut!==g)&&(i.blendFuncSeparate(Pe[nt],Pe[rt],Pe[mt],Pe[Ut]),S=nt,y=rt,M=mt,g=Ut),(it.equals(E)===!1||Vt!==C)&&(i.blendColor(it.r,it.g,it.b,Vt),E.copy(it),C=Vt),m=P,A=!1}function de(P,Z){P.side===Me?Lt(i.CULL_FACE):pt(i.CULL_FACE);let nt=P.side===qe;Z&&(nt=!nt),jt(nt),P.blending===dr&&P.transparent===!1?ae(Ti):ae(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let rt=P.stencilWrite;o.setTest(rt),rt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),tn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function vn(P){P!==bd?(pt(i.CULL_FACE),P!==O&&(P===dh?i.cullFace(i.BACK):P===Td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),O=P}function we(P){P!==L&&(k&&i.lineWidth(P),L=P)}function tn(P,Z,nt){P?(pt(i.POLYGON_OFFSET_FILL),(z!==Z||F!==nt)&&(z=Z,F=nt,a.getReversed()&&(Z=-Z,nt=-nt),i.polygonOffset(Z,nt))):Lt(i.POLYGON_OFFSET_FILL)}function yn(P){P?pt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function ln(P){P===void 0&&(P=i.TEXTURE0+X-1),H!==P&&(i.activeTexture(P),H=P)}function U(P,Z,nt){nt===void 0&&(H===null?nt=i.TEXTURE0+X-1:nt=H);let rt=j[nt];rt===void 0&&(rt={type:void 0,texture:void 0},j[nt]=rt),(rt.type!==P||rt.texture!==Z)&&(H!==nt&&(i.activeTexture(nt),H=nt),i.bindTexture(P,Z||At[P]),rt.type=P,rt.texture=Z)}function cn(){let P=j[H];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function ct(){try{i.texSubImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function T(){try{i.texStorage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function V(){try{i.texImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function et(){try{i.texImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function Q(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function at(P,Z){f[P]!==Z&&(i.pixelStorei(P,Z),f[P]=Z)}function ht(P){$.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function J(P){ot.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ot.copy(P))}function K(P,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let rt=nt.get(P);rt===void 0&&(rt=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,rt,rt),nt.set(P,rt))}function lt(P,Z,nt){let ft=c.get(Z).get(P);l[ft]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,nt),l[ft]=nt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},H=null,j={},u={},l={},_=new WeakMap,d=[],x=null,p=!1,m=null,v=null,S=null,y=null,b=null,M=null,g=null,E=new Mt(0,0,0),C=0,A=!1,D=null,O=null,L=null,z=null,F=null,$.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Lt,bindFramebuffer:Se,getBoundFramebuffer:It,drawBuffers:ie,useProgram:se,setBlending:ae,setMaterial:de,setFlipSided:jt,setCullFace:vn,setLineWidth:we,setPolygonOffset:tn,setScissorTest:yn,activeTexture:ln,bindTexture:U,unbindTexture:cn,compressedTexImage2D:be,compressedTexImage3D:Te,texImage2D:V,texImage3D:et,pixelStorei:at,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:lt,texStorage2D:R,texStorage3D:T,texSubImage2D:ct,texSubImage3D:Ue,compressedTexSubImage2D:Nt,compressedTexSubImage3D:kt,scissor:ht,viewport:J,reset:St}}function hx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,f=new Set,u,_=new WeakMap,d=new Set,x=new FinalizationRegistry(R=>d.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,T){return p?new OffscreenCanvas(R,T):qr("canvas")}function v(R,T,V){let et=1,Q=kt(R);if((Q.width>V||Q.height>V)&&(et=V/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let at=Math.floor(et*Q.width),ht=Math.floor(et*Q.height);u===void 0&&(u=m(at,ht));let J=T?m(at,ht):u;return J.width=at,J.height=ht,J.getContext("2d").drawImage(R,0,0,at,ht),Dt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ht+")."),J}else return"data"in R&&Dt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function S(R){return R.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,T,V,et,Q,at=!1){if(R!==null){if(i[R]!==void 0)return i[R];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8),V===i.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),V===i.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),T===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8),V===i.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),V===i.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),V===i.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let K=at?Xr:$t.getTransfer(Q);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=K===ee?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),V===i.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(R,T){let V;return R?T===null||T===qn||T===Ts?V=i.DEPTH24_STENCIL8:T===En?V=i.DEPTH32F_STENCIL8:T===fr&&(V=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qn||T===Ts?V=i.DEPTH_COMPONENT24:T===En?V=i.DEPTH_COMPONENT32F:T===fr&&(V=i.DEPTH_COMPONENT16),V}function E(R,T){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ae&&R.minFilter!==rn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=new WeakRef(R);n.get(R).__ref=T,d.add(T),x.register(R,T,T)}function A(R){let T=n.get(R).__ref;T!==void 0&&(d.delete(T),x.unregister(T))}function D(R){L(R.target)}function O(R){z(R.target)}function L(R){R.removeEventListener("dispose",D),A(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function z(R){R.removeEventListener("dispose",O),A(R),Y(R)}function F(){for(let R of d){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):L(T))}d.clear(),f.clear()}function X(R){let T=n.get(R);if(T.__webglInit===void 0)return;let V=R.source,et=_.get(V);if(et){let Q=et[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(R),Object.keys(et).length===0&&_.delete(V)}n.remove(R)}function k(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let V=R.source,et=_.get(V);delete et[T.__cacheKey],a.memory.textures--}function Y(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&L(V),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let at=0;at<T.__webglFramebuffer[Q].length;at++)i.deleteFramebuffer(T.__webglFramebuffer[Q][at]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let et=R.textures;for(let Q=0,at=et.length;Q<at;Q++){let ht=n.get(et[Q]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(R)}let B=0;function H(){B=0}function j(){return B}function st(R){B=R}function zt(){let R=B;return R>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,R}function $(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ot(R,T){let V=n.get(R);if(R.isVideoTexture&&Ue(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let et=R.image;if(et===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(V,R,T);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function vt(R,T){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ae(V,R,T);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function At(R,T){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ae(V,R,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function pt(R,T){let V=n.get(R);if(R.version>0&&V.__version!==R.version){de(V,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let Lt={[xs]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},Se={[Ae]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[vh]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[qd]:i.LINEAR_MIPMAP_NEAREST,[bs]:i.LINEAR_MIPMAP_LINEAR},It={[Jd]:i.NEVER,[Rh]:i.ALWAYS,[Kd]:i.LESS,[wh]:i.LEQUAL,[Qd]:i.EQUAL,[Ah]:i.GEQUAL,[jd]:i.GREATER,[tf]:i.NOTEQUAL};function ie(R,T){let V=T.magFilter,et=T.minFilter;if(T.type===En&&T.format!==si&&T.format!==ui&&t.has("OES_texture_float_linear")===!1&&((V!==Ae||et!==Ae&&et!==hl)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ae,et=et!==Ae&&et!==rn&&T.mipmaps.length>0?hl:Ae),i.texParameteri(R,i.TEXTURE_WRAP_S,Lt[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Lt[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Lt[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Se[V]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Se[et]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,It[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ae||T.minFilter!==vh&&T.minFilter!==bs||T.type===En&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function se(R,T){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",D),C(T));let et=T.source,Q=_.get(et);Q===void 0&&(Q={},_.set(et,Q));let at=$(T);if(at!==R.__cacheKey){Q[at]===void 0&&(Q[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[at].usedTimes++;let ht=Q[R.__cacheKey];ht!==void 0&&(Q[R.__cacheKey].usedTimes--,ht.usedTimes===0&&k(T)),R.__cacheKey=at,R.__webglTexture=Q[at].texture}return V}function Gt(R,T,V){return Math.floor(Math.floor(R/V)/T)}function Pe(R,T,V,et){let at=R.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,et,T.data);else{at.sort((St,P)=>St.start-P.start);let ht=0;for(let St=1;St<at.length;St++){let P=at[ht],Z=at[St],nt=P.start+P.count,rt=Gt(Z.start,T.width,4),ft=Gt(P.start,T.width,4);Z.start<=nt+1&&rt===ft&&Gt(Z.start+Z.count-1,T.width,4)===rt?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++ht,at[ht]=Z)}at.length=ht+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let St=0,P=at.length;St<P;St++){let Z=at[St],nt=Math.floor(Z.start/4),rt=Math.ceil(Z.count/4),ft=nt%T.width,mt=Math.floor(nt/T.width),Ut=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,ft,mt,Ut,it,V,et,T.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function ae(R,T,V){let et=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=i.TEXTURE_3D);let Q=se(R,T),at=T.source;e.bindTexture(et,R.__webglTexture,i.TEXTURE0+V);let ht=n.get(at);if(at.version!==ht.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let it=$t.getPrimaries($t.workingColorSpace),Vt=T.colorSpace===Ai?null:$t.getPrimaries(T.colorSpace),Rt=T.colorSpace===Ai||it===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let K=v(T.image,!1,s.maxTextureSize);K=Nt(T,K);let lt=r.convert(T.format,T.colorSpace),St=r.convert(T.type),P=M(T.internalFormat,lt,St,T.normalized,T.colorSpace,T.isVideoTexture);ie(et,T);let Z,nt=T.mipmaps,rt=T.isVideoTexture!==!0,ft=ht.__version===void 0||Q===!0,mt=at.dataReady,Ut=E(T,K);if(T.isDepthTexture)P=g(T.format===ui,T.type),ft&&(rt?e.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,lt,St,null));else if(T.isDataTexture)if(nt.length>0){rt&&ft&&e.texStorage2D(i.TEXTURE_2D,Ut,P,nt[0].width,nt[0].height);for(let it=0,Vt=nt.length;it<Vt;it++)Z=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,St,Z.data):e.texImage2D(i.TEXTURE_2D,it,P,Z.width,Z.height,0,lt,St,Z.data);T.generateMipmaps=!1}else rt?(ft&&e.texStorage2D(i.TEXTURE_2D,Ut,P,K.width,K.height),mt&&Pe(T,K,lt,St)):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,lt,St,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){rt&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,P,nt[0].width,nt[0].height,K.depth);for(let it=0,Vt=nt.length;it<Vt;it++)if(Z=nt[it],T.format!==Yn)if(lt!==null)if(rt){if(mt)if(T.layerUpdates.size>0){let Rt=Nh(Z.width,Z.height,T.format,T.type);for(let gt of T.layerUpdates){let Wt=Z.data.subarray(gt*Rt/Z.data.BYTES_PER_ELEMENT,(gt+1)*Rt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,gt,Z.width,Z.height,1,lt,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,K.depth,lt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,P,Z.width,Z.height,K.depth,0,Z.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,K.depth,lt,St,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,P,Z.width,Z.height,K.depth,0,lt,St,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{rt&&ft&&e.texStorage2D(i.TEXTURE_2D,Ut,P,nt[0].width,nt[0].height);for(let it=0,Vt=nt.length;it<Vt;it++)Z=nt[it],T.format!==Yn?lt!==null?rt?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,P,Z.width,Z.height,0,Z.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,St,Z.data):e.texImage2D(i.TEXTURE_2D,it,P,Z.width,Z.height,0,lt,St,Z.data)}else if(T.isDataArrayTexture)if(rt){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,P,K.width,K.height,K.depth),mt)if(T.layerUpdates.size>0){let it=Nh(K.width,K.height,T.format,T.type);for(let Vt of T.layerUpdates){let Rt=K.data.subarray(Vt*it/K.data.BYTES_PER_ELEMENT,(Vt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,K.width,K.height,1,lt,St,Rt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,St,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,lt,St,K.data);else if(T.isData3DTexture)rt?(ft&&e.texStorage3D(i.TEXTURE_3D,Ut,P,K.width,K.height,K.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,St,K.data)):e.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,lt,St,K.data);else if(T.isFramebufferTexture){if(ft)if(rt)e.texStorage2D(i.TEXTURE_2D,Ut,P,K.width,K.height);else{let it=K.width,Vt=K.height;for(let Rt=0;Rt<Ut;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,P,it,Vt,0,lt,St,null),it>>=1,Vt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),f.add(T),it.onpaint=Wt=>{let De=Wt.changedElements;for(let On of f)De.includes(On.image)&&(On.needsUpdate=!0)},it.requestPaint();return}let Vt;try{Vt=it.getElementImageDefaultSize(K)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;it.requestPaint();return}let Rt=Math.ceil(Vt.width),gt=Math.ceil(Vt.height);if(Rt===0||gt===0)return;(ft||R.__width!==Rt||R.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Rt,R.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Rt,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&ft){let it=kt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Ut,P,it.width,it.height)}for(let it=0,Vt=nt.length;it<Vt;it++)Z=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,St,Z):e.texImage2D(i.TEXTURE_2D,it,P,lt,St,Z);T.generateMipmaps=!1}else if(rt){if(ft){let it=kt(K);e.texStorage2D(i.TEXTURE_2D,Ut,P,it.width,it.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,St,K)}else e.texImage2D(i.TEXTURE_2D,0,P,lt,St,K);S(T)&&T.mipmapsAutoUpdate===!0&&y(et),ht.__version=at.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function de(R,T,V){if(T.image.length!==6)return;let et=se(R,T),Q=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let at=n.get(Q);if(Q.version!==at.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let ht=$t.getPrimaries($t.workingColorSpace),J=T.colorSpace===Ai?null:$t.getPrimaries(T.colorSpace),K=T.colorSpace===Ai||ht===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let lt=T.isCompressedTexture||T.image[0].isCompressedTexture,St=T.image[0]&&T.image[0].isDataTexture,P=[];for(let gt=0;gt<6;gt++)!lt&&!St?P[gt]=v(T.image[gt],!0,s.maxCubemapSize):P[gt]=St?T.image[gt].image:T.image[gt],P[gt]=Nt(T,P[gt]);let Z=P[0],nt=r.convert(T.format,T.colorSpace),rt=r.convert(T.type),ft=M(T.internalFormat,nt,rt,T.normalized,T.colorSpace),mt=T.isVideoTexture!==!0,Ut=at.__version===void 0||et===!0,it=Q.dataReady,Vt=E(T,Z);ie(i.TEXTURE_CUBE_MAP,T);let Rt;if(T.isDepthTexture){if(ft=g(T.format===ui,T.type),Ut)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,Z.width,Z.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,Z.width,Z.height,0,nt,rt,null)}else if(lt){mt&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,Z.width,Z.height);for(let gt=0;gt<6;gt++){Rt=P[gt].mipmaps;for(let Wt=0;Wt<Rt.length;Wt++){let De=Rt[Wt];T.format!==Yn?nt!==null?mt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,De.width,De.height,nt,De.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,ft,De.width,De.height,0,De.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,De.width,De.height,nt,rt,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,ft,De.width,De.height,0,nt,rt,De.data)}}}else{if(Rt=T.mipmaps,mt&&Ut){Rt.length>0&&Vt++;let gt=kt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(St){mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,P[gt].width,P[gt].height,nt,rt,P[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,P[gt].width,P[gt].height,0,nt,rt,P[gt].data);for(let Wt=0;Wt<Rt.length;Wt++){let On=Rt[Wt].image[gt].image;mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,On.width,On.height,nt,rt,On.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,ft,On.width,On.height,0,nt,rt,On.data)}}else{mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt,rt,P[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,nt,rt,P[gt]);for(let Wt=0;Wt<Rt.length;Wt++){let De=Rt[Wt];mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,nt,rt,De.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,ft,nt,rt,De.image[gt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),at.__version=Q.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function jt(R,T,V,et,Q,at){let ht=r.convert(V.format,V.colorSpace),J=r.convert(V.type),K=M(V.internalFormat,ht,J,V.normalized,V.colorSpace),lt=n.get(T),St=n.get(V);if(St.__renderTarget=T,!lt.__hasExternalTextures){let P=Math.max(1,T.width>>at),Z=Math.max(1,T.height>>at);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,K,P,Z,T.depth,0,ht,J,null):e.texImage2D(Q,at,K,P,Z,0,ht,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ct(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,St.__webglTexture,0,Te(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,St.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(R,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let et=T.depthTexture,Q=et&&et.isDepthTexture?et.type:null,at=g(T.stencilBuffer,Q),ht=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(T),at,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(T),at,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,at,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,R)}else{let et=T.textures;for(let Q=0;Q<et.length;Q++){let at=et[Q],ht=r.convert(at.format,at.colorSpace),J=r.convert(at.type),K=M(at.internalFormat,ht,J,at.normalized,at.colorSpace);ct(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(T),K,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(T),K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(R,T,V){let et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let at=et?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||at.width!==T.width||at.height!==T.height)&&(at.width=T.width,at.height=T.height,T.depthTexture.needsUpdate=!0),et?pt(T.depthTexture,0):ot(T.depthTexture,0);let ht=Q.__webglTexture,J=Te(T),K=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,lt=T.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===si)ct(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,ht,0);else if(T.depthTexture.format===ui)ct(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tn(R){let T=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=et}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let et=0;et<6;et++)we(T.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?we(T.__webglFramebuffer[0],R,0):we(T.__webglFramebuffer,R,0);else if(V){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=i.createRenderbuffer(),vn(T.__webglDepthbuffer[et],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),vn(T.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yn(R,T,V){let et=n.get(R);T!==void 0&&jt(et.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&tn(R)}function ln(R){let T=R.texture,V=n.get(R),et=n.get(T);R.addEventListener("dispose",O),C(R);let Q=R.textures,at=R.isWebGLCubeRenderTarget===!0,ht=Q.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=T.version,a.memory.textures++),at){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let K=0;K<T.mipmaps.length;K++)V.__webglFramebuffer[J][K]=i.createFramebuffer()}else V.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)V.__webglFramebuffer[J]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ht)for(let J=0,K=Q.length;J<K;J++){let lt=n.get(Q[J]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];V.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let lt=r.convert(K.format,K.colorSpace),St=r.convert(K.type),P=M(K.internalFormat,lt,St,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),Z=Te(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,V.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),vn(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ie(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)jt(V.__webglFramebuffer[J][K],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else jt(V.__webglFramebuffer[J],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,K=Q.length;J<K;J++){let lt=Q[J],St=n.get(lt),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,St.__webglTexture),ie(P,lt),jt(V.__webglFramebuffer,R,lt,i.COLOR_ATTACHMENT0+J,P,0),S(lt)&&y(P)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),ie(J,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)jt(V.__webglFramebuffer[K],R,T,i.COLOR_ATTACHMENT0,J,K);else jt(V.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,J,0);S(T)?y(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&tn(R)}function U(R){let T=R.textures;for(let V=0,et=T.length;V<et;V++){let Q=T[V];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let at=b(R),ht=n.get(Q).__webglTexture;e.bindTexture(at,ht),y(at),e.unbindTexture()}}}let cn=[];function be(R){if(R.samples>0){if(ct(R)===!1){let T=R.textures,V=R.width,et=R.height,Q=i.COLOR_BUFFER_BIT,at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(R),J=T.length>1;if(J)for(let lt=0;lt<T.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<T.length;lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let St=n.get(T[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,V,et,0,0,V,et,Q,i.NEAREST),l===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+lt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&cn.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let lt=0;lt<T.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let St=n.get(T[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Te(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ue(R){let T=a.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Nt(R,T){let V=R.colorSpace,et=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Wr&&V!==Ai&&($t.getTransfer(V)===ee?(et!==Yn||Q!==un)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",V)),T}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=H,this.getTextureUnits=j,this.setTextureUnits=st,this.setTexture2D=ot,this.setTexture2DArray=vt,this.setTexture3D=At,this.setTextureCube=pt,this.rebindTextures=yn,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=tn,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=ct,this.dispose=F}function ux(i,t){function e(n,s=Ai){let r,a=$t.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yh)return i.BYTE;if(n===Mh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Oe)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Eh)return i.RGB;if(n===Yn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Ea||n===wa||n===Aa||n===Ra)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===vl||n===yl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===bl||n===Tl||n===El||n===wl||n===Ca||n===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===bl)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Gl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===ql||n===Pa||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _e({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,_=null,d=null,x=typeof XRWebGLBinding<"u",p=new Wh,m={},v=e.getContextAttributes(),S=null,y=null,b=[],M=[],g=new Et,E=null,C=null,A=new sn;A.viewport=new me;let D=new sn;D.viewport=new me;let O=[A,D],L=new cl,z=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ot=b[$];return ot===void 0&&(ot=new nr,b[$]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function($){let ot=b[$];return ot===void 0&&(ot=new nr,b[$]=ot),ot.getGripSpace()},this.getHand=function($){let ot=b[$];return ot===void 0&&(ot=new nr,b[$]=ot),ot.getHandSpace()};function X($){let ot=M.indexOf($.inputSource);if(ot===-1)return;let vt=b[ot];vt!==void 0&&(vt.update($.inputSource,$.frame,c||a),vt.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<b.length;$++){let ot=M[$];ot!==null&&(M[$]=null,b[$].disconnect(ot))}z=null,F=null,p.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(S),_=null,u=null,f=null,s=null,y=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(g.width,g.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:_},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,At=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?ui:si,At=v.stencil?Ts:qn);let Lt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Le(u.textureWidth,u.textureHeight,{format:Yn,type:un,depthTexture:new bi(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),y=new Le(_.framebufferWidth,_.framebufferHeight,{format:Yn,type:un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y($){for(let ot=0;ot<$.removed.length;ot++){let vt=$.removed[ot],At=M.indexOf(vt);At>=0&&(M[At]=null,b[At].disconnect(vt))}for(let ot=0;ot<$.added.length;ot++){let vt=$.added[ot],At=M.indexOf(vt);if(At===-1){for(let Lt=0;Lt<b.length;Lt++)if(Lt>=M.length){M.push(vt),At=Lt;break}else if(M[Lt]===null){M[Lt]=vt,At=Lt;break}if(At===-1)break}let pt=b[At];pt&&pt.connect(vt)}}function B($,ot){ot===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ot.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ot=$.near,vt=$.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),L.near=D.near=A.near=ot,L.far=D.far=A.far=vt,(z!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,F=L.far),L.layers.mask=$.layers.mask|6,A.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let At=$.parent,pt=L.cameras;B(L,At);for(let Lt=0;Lt<pt.length;Lt++)B(pt[Lt],At);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),H($,L,At)};function H($,ot,vt){vt===null?$.matrix.copy(ot.matrixWorld):($.matrix.copy(vt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ot.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ko*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&_===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function($){return m[$]};let j=null;function st($,ot){if(h=ot.getViewerPose(c||a),d=ot,h!==null){let vt=h.views;_!==null&&(t.setRenderTargetFramebuffer(y,_.framebuffer),t.setRenderTarget(y));let At=!1;vt.length!==L.cameras.length&&(L.cameras.length=0,At=!0);for(let It=0;It<vt.length;It++){let ie=vt[It],se=null;if(_!==null)se=_.getViewport(ie);else{let Pe=f.getViewSubImage(u,ie);se=Pe.viewport,It===0&&(t.setRenderTargetTextures(y,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(y))}let Gt=O[It];Gt===void 0&&(Gt=new sn,Gt.layers.enable(It),Gt.viewport=new me,O[It]=Gt),Gt.matrix.fromArray(ie.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(ie.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(se.x,se.y,se.width,se.height),It===0&&(L.matrix.copy(Gt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),At===!0&&L.cameras.push(Gt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let It=f.getDepthInformation(vt[0]);It&&It.isValid&&It.texture&&p.init(It,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let It=0;It<vt.length;It++){let ie=vt[It].camera;if(ie){let se=m[ie];se||(se=new oa,m[ie]=se);let Gt=f.getCameraImage(ie);se.sourceTexture=Gt}}}}for(let vt=0;vt<b.length;vt++){let At=M[vt],pt=b[vt];At!==null&&pt!==void 0&&pt.update(At,ot,c||a)}j&&j($,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),d=null}let zt=new Lf;zt.setAnimationLoop(st),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}},px=new Qt,Vf=new Bt;Vf.set(-1,0,0,0,1,0,0,0,1);function mx(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ih(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&_(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),d(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),S=v.envMap,y=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Vf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function _(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gx(i,t,e,n){let s={},r={};function a(v,S){let y=S.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,S){let y=s[v.id];y===void 0&&(d(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let b=S.program;n.updateUBOMapping(v,b);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let S=i.createBuffer(),y=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,g=y.length;M<g;M++){let E=y[M];if(Array.isArray(E))for(let C=0,A=E.length;C<A;C++)h(E[C],M,C,b);else h(E,M,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,y,b){if(u(v,S,y,b)===!0){let M=v.__offset,g=v.value;if(Array.isArray(g)){let E=0;for(let C=0;C<g.length;C++){let A=g[C],D=x(A,!0);f(A,v.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function f(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function u(v,S,y,b){let M=v.value,g=S+"_"+y;if(Array.isArray(M)){b[g]===void 0&&(b[g]=[]);let E=b[g],C=!1;for(let A=0;A<M.length;A++)_(M[A],E,A)===!0&&(C=!0);return C}return _(M,b,g)}function _(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let b=S[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function d(v){let S=v.uniforms,y=0,b=16;for(let g=0,E=S.length;g<E;g++){let C=Array.isArray(S[g])?S[g]:[S[g]];for(let A=0,D=C.length;A<D;A++){let O=C[A],L=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(S[g])||Array.isArray(O.value),F=y;for(let k=0,Y=L.length;k<Y;k++){let B=L[k],H=x(B,z),j=y%b,st=j%H.boundary,zt=j+st;y+=st,zt!==0&&b-zt<H.storage&&(y+=b-zt),k===0&&(F=y),y+=H.storage}let X=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new X((y-F)/Float32Array.BYTES_PER_ELEMENT),O.__offset=F}}let M=y%b;return M>0&&(y+=b-M),v.__size=y,v.__cache={},this}function x(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let S=v.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var _x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function xx(){return di===null&&(di=new ea(_x,16,16,Zi,Oe),di.name="DFG_LUT",di.minFilter=rn,di.magFilter=rn,di.wrapS=ii,di.wrapT=ii,di.generateMipmaps=!1,di.needsUpdate=!0),di}var ec=class{constructor(t={}){let{canvas:e=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:_=un}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=_,p=new Set([_l,gl,ml]),m=new Set([un,qn,fr,Ts,dl,fl]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,M=null,g=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,O=null,L=null,z=null,F=null;this._outputColorSpace=Ve;let X=0,k=0,Y=null,B=-1,H=null,j=new me,st=new me,zt=null,$=new Mt(0),ot=0,vt=e.width,At=e.height,pt=1,Lt=null,Se=null,It=new me(0,0,vt,At),ie=new me(0,0,vt,At),se=!1,Gt=new Gi,Pe=new Wo,ae=!1,de=!1,jt=new Qt,vn=new I,we=new me,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yn=!1;function ln(){return Y===null?pt:1}let U=n;function cn(w,N){return e.getContext(w,N)}let be,Te,ct,Ue,Nt,kt,R,T,V,et,Q,at,ht,J,K,lt,St,P,Z,nt,rt,ft,mt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),U===null){let N="webgl2";if(U=cn(N,w),U===null)throw cn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(w){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ft("WebGLRenderer: "+w.message),w}function Ut(){be=new C1(U),be.init(),rt=new ux(U,be),Te=new x1(U,be,t,rt),ct=new cx(U,be),Te.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),L=U.createFramebuffer(),z=U.createFramebuffer(),F=U.createFramebuffer(),Ue=new L1(U),Nt=new Z_,kt=new hx(U,be,ct,Nt,Te,rt,Ue),R=new R1(A),T=new Ip(U),ft=new g1(U,T),V=new P1(U,T,Ue,ft),et=new N1(U,V,T,ft,Ue),P=new D1(U,Te,kt),K=new v1(Nt),Q=new $_(A,R,be,Te,ft,K),at=new mx(A,Nt),ht=new K_,J=new ix(be),St=new m1(A,R,ct,et,d,l),lt=new lx(A,et,Te),mt=new gx(U,Ue,Te,ct),Z=new _1(U,be,Ue),nt=new I1(U,be,Ue),Ue.programs=Q.programs,A.capabilities=Te,A.extensions=be,A.properties=Nt,A.renderLists=ht,A.shadowMap=lt,A.state=ct,A.info=Ue}x!==un&&(C=new F1(x,e.width,e.height,o,s,r));let it=new Xh(A,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=be.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=be.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(w){w===void 0||w===pt||(pt=w,this.setSize(vt,At,!1))},this.getSize=function(w){return w.set(vt,At)},this.setSize=function(w,N,q=!0){if(it.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=w,At=N,e.width=Math.floor(w*pt),e.height=Math.floor(N*pt),q===!0&&(e.style.width=w+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(vt*pt,At*pt).floor()},this.setDrawingBufferSize=function(w,N,q){vt=w,At=N,pt=q,e.width=Math.floor(w*q),e.height=Math.floor(N*q),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(x===un){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(It)},this.setViewport=function(w,N,q,G){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,N,q,G),ct.viewport(j.copy(It).multiplyScalar(ln()).round())},this.getScissor=function(w){return w.copy(ie)},this.setScissor=function(w,N,q,G){w.isVector4?ie.set(w.x,w.y,w.z,w.w):ie.set(w,N,q,G),ct.scissor(st.copy(ie).multiplyScalar(ln()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){ct.setScissorTest(se=w)},this.setOpaqueSort=function(w){Lt=w},this.setTransparentSort=function(w){Se=w},this.getClearColor=function(w){return w.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,q=!0){let G=0;if(w){let W=!1;if(Y!==null){let ut=Y.texture.format;W=p.has(ut)}if(W){let ut=Y.texture.type,bt=m.has(ut),dt=St.getClearColor(),xt=St.getClearAlpha(),Ct=dt.r,Ot=dt.g,Kt=dt.b;bt?(v[0]=Ct,v[1]=Ot,v[2]=Kt,v[3]=xt,U.clearBufferuiv(U.COLOR,0,v)):(S[0]=Ct,S[1]=Ot,S[2]=Kt,S[3]=xt,U.clearBufferiv(U.COLOR,0,S))}else G|=U.COLOR_BUFFER_BIT}N&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),C!==null&&C.dispose(),St.dispose(),ht.dispose(),J.dispose(),kt.dispose(),Nt.dispose(),R.dispose(),et.dispose(),V.dispose(),ft.dispose(),mt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Lu),it.removeEventListener("sessionend",Du),hs.stop()};function Vt(w){w.preventDefault(),Yr("WebGLRenderer: Context Lost."),D=!0}function Rt(){Yr("WebGLRenderer: Context Restored."),D=!1;let w=Ue.autoReset,N=lt.enabled,q=lt.autoUpdate,G=lt.needsUpdate,W=lt.type;Ut(),Ue.autoReset=w,lt.enabled=N,lt.autoUpdate=q,lt.needsUpdate=G,lt.type=W}function gt(w){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Wt(w){let N=w.target;N.removeEventListener("dispose",Wt),De(N)}function De(w){On(w),Nt.remove(w)}function On(w){let N=Nt.get(w).programs;N!==void 0&&(N.forEach(function(q){Q.releaseProgram(q)}),(w.isShaderMaterial||w.isNodeMaterial)&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,q,G,W,ut){N===null&&(N=tn);let bt=W.isMesh&&W.matrixWorld.determinantAffine()<0,dt=k0(w,N,q,G,W);ct.setMaterial(G,bt);let xt=q.index,Ct=1;if(G.wireframe===!0){if(xt=V.getWireframeAttribute(q),xt===void 0)return;Ct=2}let Ot=q.drawRange,Kt=q.attributes.position,wt=Ot.start*Ct,Yt=(Ot.start+Ot.count)*Ct;ut!==null&&(wt=Math.max(wt,ut.start*Ct),Yt=Math.min(Yt,(ut.start+ut.count)*Ct)),xt!==null?(wt=Math.max(wt,0),Yt=Math.min(Yt,xt.count)):Kt!=null&&(wt=Math.max(wt,0),Yt=Math.min(Yt,Kt.count));let Ce=Yt-wt;if(Ce<0||Ce===1/0)return;ft.setup(W,G,dt,q,xt);let fe,ue=Z;if(xt!==null&&(fe=T.get(xt),ue=nt,ue.setIndex(fe)),W.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*ln()),ue.setMode(U.LINES)):ue.setMode(U.TRIANGLES);else if(W.isLine){let Ye=G.linewidth;Ye===void 0&&(Ye=1),ct.setLineWidth(Ye*ln()),W.isLineSegments?ue.setMode(U.LINES):W.isLineLoop?ue.setMode(U.LINE_LOOP):ue.setMode(U.LINE_STRIP)}else W.isPoints?ue.setMode(U.POINTS):W.isSprite&&ue.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(be.get("WEBGL_multi_draw"))ue.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ye=W._multiDrawStarts,Tt=W._multiDrawCounts,en=W._multiDrawCount,re=xt?T.get(xt).bytesPerElement:1,us=Nt.get(G).currentProgram.getUniforms();for(let $e=0;$e<en;$e++)us.setValue(U,"_gl_DrawID",$e),ue.render(Ye[$e]/re,Tt[$e])}else if(W.isInstancedMesh)ue.renderInstances(wt,Ce,W.count);else if(q.isInstancedBufferGeometry){let Ye=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Tt=Math.min(q.instanceCount,Ye);ue.renderInstances(wt,Ce,Tt)}else ue.render(wt,Ce)};function Iu(w,N,q,G){O!==null&&w.isNodeMaterial&&O.setObject(G,w),ae===!0&&K.setState(w,q,!1),w.transparent===!0&&w.side===Me&&w.forceSinglePass===!1?(w.side=qe,w.needsUpdate=!0,Ur(w,N,G),w.side=ci,w.needsUpdate=!0,Ur(w,N,G),w.side=Me):Ur(w,N,G)}this.compile=function(w,N,q=null){q===null&&(q=w),O!==null&&O.renderStart(w,N,q),M=J.get(q),M.init(N),E.push(M),q.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),w!==q&&w.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),de=this.localClippingEnabled,ae=K.init(this.clippingPlanes,de),ae===!0&&K.setGlobalState(this.clippingPlanes,N),O!==null&&lt.render(M.state.shadowsArray,q,N);let G=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ut=W.material;if(ut)if(Array.isArray(ut))for(let bt=0;bt<ut.length;bt++){let dt=ut[bt];Iu(dt,q,N,W),G.add(dt)}else Iu(ut,q,N,W),G.add(ut)}),M=E.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(w,N,q=null){let G=this.compile(w,N,q);return new Promise(W=>{function ut(){if(G.forEach(function(bt){let xt=Nt.get(bt).currentProgram;(xt===void 0||xt.isReady())&&G.delete(bt)}),G.size===0){W(w);return}setTimeout(ut,10)}be.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Ic=null;function B0(w){Ic&&Ic(w)}function Lu(){hs.stop()}function Du(){hs.start()}let hs=new Lf;hs.setAnimationLoop(B0),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(w){Ic=w,it.setAnimationLoop(w),w===null?hs.stop():hs.start()},it.addEventListener("sessionstart",Lu),it.addEventListener("sessionend",Du),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(w,N);let q=it.enabled===!0&&it.isPresenting===!0,G=C!==null&&(Y===null||q)&&C.begin(A,Y);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,N,Y),M=J.get(w,E.length),M.init(N),M.state.textureUnits=kt.getTextureUnits(),E.push(M),jt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Pe.setFromArrayCamera(N):Gt.setFromProjectionMatrix(jt,Ln,N.reversedDepth),de=this.localClippingEnabled,ae=K.init(this.clippingPlanes,de),b=ht.get(w,g.length),b.init(),g.push(b),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let bt=A.xr.getDepthSensingMesh();bt!==null&&Lc(bt,N,-1/0,A.sortObjects)}Lc(w,N,0,A.sortObjects),b.finish(),O!==null&&O.updateLights(M.state.lightsArray),A.sortObjects===!0&&b.sort(Lt,Se),yn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,yn&&St.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),ae===!0&&K.beginShadows();let W=M.state.shadowsArray;if(lt.render(W,w,N),ae===!0&&K.endShadows(),(G&&C.hasRenderPass())===!1){let bt=b.opaque,dt=b.transmissive;if(M.setupLights(),N.isArrayCamera){let xt=N.cameras;if(dt.length>0)for(let Ct=0,Ot=xt.length;Ct<Ot;Ct++){let Kt=xt[Ct];Uu(bt,dt,w,Kt)}yn&&St.render(w);for(let Ct=0,Ot=xt.length;Ct<Ot;Ct++){let Kt=xt[Ct];Nu(b,w,Kt,Kt.viewport)}}else dt.length>0&&Uu(bt,dt,w,N),yn&&St.render(w),Nu(b,w,N)}Y!==null&&k===0&&(kt.updateMultisampleRenderTarget(Y),kt.updateRenderTargetMipmap(Y)),G&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,N),ft.resetDefaultState(),B=-1,H=null,E.pop(),E.length>0?(M=E[E.length-1],kt.setTextureUnits(M.state.textureUnits),ae===!0&&K.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,O!==null&&O.renderEnd()};function Lc(w,N,q,G){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let bt=N.isArrayCamera?Pe:Gt;if(!w.frustumCulled||w.intersectsFrustum(bt)){G&&we.setFromMatrixPosition(w.matrixWorld).applyMatrix4(jt);let dt=et.update(w),xt=w.material;xt.visible&&b.push(w,dt,xt,q,we.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let bt=N.isArrayCamera?Pe:Gt;if(!w.frustumCulled||w.intersectsFrustum(bt)){let dt=et.update(w),xt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),we.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),we.copy(dt.boundingSphere.center)),we.applyMatrix4(w.matrixWorld).applyMatrix4(jt)),Array.isArray(xt)){let Ct=dt.groups;for(let Ot=0,Kt=Ct.length;Ot<Kt;Ot++){let wt=Ct[Ot],Yt=xt[wt.materialIndex];Yt&&Yt.visible&&b.push(w,dt,Yt,q,we.z,wt,N)}}else xt.visible&&b.push(w,dt,xt,q,we.z,null,N)}}}let ut=w.children;for(let bt=0,dt=ut.length;bt<dt;bt++)Lc(ut[bt],N,q,G)}function Nu(w,N,q,G){let{opaque:W,transmissive:ut,transparent:bt}=w;M.setupLightsView(q),ae===!0&&K.setGlobalState(A.clippingPlanes,q),G&&ct.viewport(j.copy(G)),W.length>0&&Ja(W,N,q),ut.length>0&&Ja(ut,N,q),bt.length>0&&Ja(bt,N,q),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Uu(w,N,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let wt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new Le(1,1,{generateMipmaps:!0,type:wt?Oe:un,minFilter:bs,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}let ut=M.state.transmissionRenderTarget[G.id],bt=G.viewport||j;ut.setSize(bt.z*A.transmissionResolutionScale,bt.w*A.transmissionResolutionScale);let dt=A.getRenderTarget(),xt=A.getActiveCubeFace(),Ct=A.getActiveMipmapLevel();A.setRenderTarget(ut),A.getClearColor($),ot=A.getClearAlpha(),ot<1&&A.setClearColor(16777215,.5),A.clear(),yn&&St.render(q);let Ot=A.toneMapping;A.toneMapping=hi;let Kt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),ae===!0&&K.setGlobalState(A.clippingPlanes,G),Ja(w,q,G),kt.updateMultisampleRenderTarget(ut),kt.updateRenderTargetMipmap(ut),be.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Yt=0,Ce=N.length;Yt<Ce;Yt++){let fe=N[Yt],{object:ue,geometry:Ye,material:Tt,group:en}=fe;if(Tt.side===Me&&ue.layers.test(G.layers)){let re=Tt.side;Tt.side=qe,Tt.needsUpdate=!0,Fu(ue,q,G,Ye,Tt,en),Tt.side=re,Tt.needsUpdate=!0,wt=!0}}wt===!0&&(kt.updateMultisampleRenderTarget(ut),kt.updateRenderTargetMipmap(ut))}A.setRenderTarget(dt,xt,Ct),A.setClearColor($,ot),Kt!==void 0&&(G.viewport=Kt),A.toneMapping=Ot}function Ja(w,N,q){let G=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ut=w.length;W<ut;W++){let bt=w[W],{object:dt,geometry:xt,group:Ct}=bt,Ot=bt.material;Ot.allowOverride===!0&&G!==null&&(Ot=G),dt.layers.test(q.layers)&&Fu(dt,N,q,xt,Ot,Ct)}}function Fu(w,N,q,G,W,ut){O!==null&&W.isNodeMaterial&&O.setObject(w,W),w.onBeforeRender(A,N,q,G,W,ut),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(A,N,q,G,w,ut),W.transparent===!0&&W.side===Me&&W.forceSinglePass===!1?(W.side=qe,W.needsUpdate=!0,A.renderBufferDirect(q,N,G,W,w,ut),W.side=ci,W.needsUpdate=!0,A.renderBufferDirect(q,N,G,W,w,ut),W.side=Me):A.renderBufferDirect(q,N,G,W,w,ut),w.onAfterRender(A,N,q,G,W,ut)}function Ou(w){let N=0;for(let q of w)q.texture!==null&&N++;return N}function Ur(w,N,q){N.isScene!==!0&&(N=tn);let G=Nt.get(w),W=M.state.lights,ut=M.state.shadowsArray,bt=W.state.version,dt=Q.getParameters(w,W.state,ut,N,q,M.state.lightProbeGridArray),xt=Q.getProgramCacheKey(dt),Ct=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Ot=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=R.get(w.envMap||G.environment,Ot),G.envMapRotation=G.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ct===void 0&&(w.addEventListener("dispose",Wt),Ct=new Map,G.programs=Ct,G.programVariants=new Map);let Kt=Ct.get(xt);if(Kt!==void 0){if(G.currentProgram===Kt&&G.lightsStateVersion===bt)return zu(w,dt),Kt}else dt.uniforms=Q.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,q,dt),w.onBeforeCompile(dt,A),Kt=Q.acquireProgram(dt,xt),Ct.set(xt,Kt),G.uniforms=dt.uniforms;let wt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(wt.clippingPlanes=K.uniform),zu(w,dt),G.needsLights=V0(w),G.lightsStateVersion=bt,G.needsLights&&(wt.ambientLightColor.value=W.state.ambient,wt.sunLights.value=W.state.sun,wt.sunLightShadows.value=W.state.sunShadow,wt.directionalLights.value=W.state.directional,wt.directionalLightShadows.value=W.state.directionalShadow,wt.spotLights.value=W.state.spot,wt.spotLightShadows.value=W.state.spotShadow,wt.rectAreaLights.value=W.state.rectArea,wt.ltc_1.value=W.state.rectAreaLTC1,wt.ltc_2.value=W.state.rectAreaLTC2,wt.pointLights.value=W.state.point,wt.pointLightShadows.value=W.state.pointShadow,wt.hemisphereLights.value=W.state.hemi,wt.sunShadowMatrix.value=W.state.sunShadowMatrix,wt.sunShadowCascade.value=W.state.sunShadowCascade,wt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,wt.spotLightMatrix.value=W.state.spotLightMatrix,wt.spotLightMap.value=W.state.spotLightMap,wt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Ou(M.state.lightProbeGridArray),G.currentProgram=Kt,G.uniformsList=null,Kt}function z0(w,N,q,G,W){let ut=Nt.get(w),bt=ut.currentProgram.id+","+G+","+W,dt=ut.programVariants.get(bt);return dt===void 0?(dt=Ur(w,N,q),ut.programVariants.set(bt,dt)):(ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=G,ut.toneMapping=W),dt}function Bu(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=pr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function zu(w,N){let q=Nt.get(w);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function k0(w,N,q,G,W){N.isScene!==!0&&(N=tn),kt.resetTextureUnits();let ut=N.fog,bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,dt=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:$t.workingColorSpace,xt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ct=R.get(G.envMap||bt,xt),Ot=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Kt=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),wt=!!q.morphAttributes.position,Yt=!!q.morphAttributes.normal,Ce=!!q.morphAttributes.color,fe=hi;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(fe=A.toneMapping);let ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ye=ue!==void 0?ue.length:0,Tt=Nt.get(G),en=M.state.lights;if(ae===!0&&(de===!0||w!==H)){let ve=w===H&&G.id===B;K.setState(G,w,ve)}let re=!1,us=!1;G.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==en.state.version||W.isBatchedMesh&&Tt.batching===!1||!W.isBatchedMesh&&Tt.batching===!0||W.isBatchedMesh&&Tt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Tt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Tt.instancing===!1||!W.isInstancedMesh&&Tt.instancing===!0||W.isSkinnedMesh&&Tt.skinning===!1||!W.isSkinnedMesh&&Tt.skinning===!0||W.isInstancedMesh&&Tt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Tt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Tt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Tt.instancingMorph===!1&&W.morphTexture!==null||Tt.envMap!==Ct||G.fog===!0&&Tt.fog!==ut||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==K.numPlanes||Tt.numIntersection!==K.numIntersection)||Tt.vertexAlphas!==Ot||Tt.vertexTangents!==Kt||Tt.morphTargets!==wt||Tt.morphNormals!==Yt||Tt.morphColors!==Ce||Tt.morphTargetsCount!==Ye||Tt.numLightProbeGrids!==Ou(M.state.lightProbeGridArray)?re=!0:(Tt.outputColorSpace!==dt||Tt.toneMapping!==fe)&&(us=!0):(re=!0,Tt.__version=G.version);let $e=Tt.currentProgram;(re===!0||us===!0)&&($e=us===!0?z0(G,N,W,dt,fe):Ur(G,N,W),O&&G.isNodeMaterial&&O.onUpdateProgram(G,$e,Tt));let Ka=!1,Oi=!1,ds=!1,te=$e.getUniforms(),He=Tt.uniforms;if(ct.useProgram($e.program)&&(Ka=!0,Oi=!0,ds=!0),G.id!==B&&(B=G.id,Oi=!0),Ka||H!==w){ct.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),te.setValue(U,"projectionMatrix",w.projectionMatrix),te.setValue(U,"viewMatrix",w.matrixWorldInverse);let Fe=te.map.cameraPosition;Fe!==void 0&&Fe.setValue(U,vn.setFromMatrixPosition(w.matrixWorld)),Te.logarithmicDepthBuffer&&te.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&te.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),H!==w&&(H=w,Oi=!0,ds=!0)}if(Tt.needsLights&&(en.state.sunShadowMap.length>0&&te.setValue(U,"sunShadowMap",en.state.sunShadowMap,kt),en.state.directionalShadowMap.length>0&&te.setValue(U,"directionalShadowMap",en.state.directionalShadowMap,kt),en.state.spotShadowMap.length>0&&te.setValue(U,"spotShadowMap",en.state.spotShadowMap,kt),en.state.pointShadowMap.length>0&&te.setValue(U,"pointShadowMap",en.state.pointShadowMap,kt)),W.isSkinnedMesh){te.setOptional(U,W,"bindMatrix"),te.setOptional(U,W,"bindMatrixInverse");let ve=W.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),te.setValue(U,"boneTexture",ve.boneTexture,kt))}W.isBatchedMesh&&(te.setOptional(U,W,"batchingTexture"),te.setValue(U,"batchingTexture",W._matricesTexture,kt),te.setOptional(U,W,"batchingIdTexture"),te.setValue(U,"batchingIdTexture",W._indirectTexture,kt),te.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&te.setValue(U,"batchingColorTexture",W._colorsTexture,kt));let Bn=q.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&P.update(W,q,$e),(Oi||Tt.receiveShadow!==W.receiveShadow)&&(Tt.receiveShadow=W.receiveShadow,te.setValue(U,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(He.envMapIntensity.value=N.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=xx()),Oi){if(te.setValue(U,"toneMappingExposure",A.toneMappingExposure),Tt.needsLights&&H0(He,ds),ut&&G.fog===!0&&at.refreshFogUniforms(He,ut),at.refreshMaterialUniforms(He,G,pt,At,M.state.transmissionRenderTarget[w.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ve=y,Fe=0;for(let ti of M.state.lightProbeGridArray)ti.texture!==null&&(ve.textures[Fe]=ti.texture,ve.min[Fe]=ti.boundingBox.min,ve.max[Fe]=ti.boundingBox.max,ve.resolution[Fe]=ti.resolution,ve.intensity[Fe]=ti.intensity,Fe++);for(let ti in ve)ve[ti].length=Fe;He.probesSH.value=ve.textures,He.probesMin.value=ve.min,He.probesMax.value=ve.max,He.probesResolution.value=ve.resolution,He.probesIntensity.value=ve.intensity}pr.upload(U,Bu(Tt),He,kt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(pr.upload(U,Bu(Tt),He,kt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&te.setValue(U,"center",W.center),te.setValue(U,"modelViewMatrix",W.modelViewMatrix),te.setValue(U,"normalMatrix",W.normalMatrix),te.setValue(U,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let ve=G.uniformsGroups;for(let Fe=0,ti=ve.length;Fe<ti;Fe++){let Hu=ve[Fe];mt.update(Hu,$e),mt.bind(Hu,$e)}}return $e}function H0(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function V0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(w,N,q){let G=Nt.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Nt.get(w.texture).__webglTexture=N,Nt.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let q=Nt.get(w);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,q=0){Y=w,X=N,k=q;let G=null,W=!1,ut=!1;if(w){let dt=Nt.get(w);if(dt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(U.FRAMEBUFFER,dt.__webglFramebuffer),j.copy(w.viewport),st.copy(w.scissor),zt=w.scissorTest,ct.viewport(j),ct.scissor(st),ct.setScissorTest(zt),B=-1;return}else if(dt.__webglFramebuffer===void 0)kt.setupRenderTarget(w);else if(dt.__hasExternalTextures)kt.rebindTextures(w,Nt.get(w.texture).__webglTexture,Nt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ot=w.depthTexture;if(dt.__boundDepthTexture!==Ot){if(Ot!==null&&Nt.has(Ot)&&(w.width!==Ot.image.width||w.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(w)}}let xt=w.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ut=!0);let Ct=Nt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ct[N])?G=Ct[N][q]:G=Ct[N],W=!0):w.samples>0&&kt.useMultisampledRTT(w)===!1?G=Nt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ct)?G=Ct[q]:G=Ct,j.copy(w.viewport),st.copy(w.scissor),zt=w.scissorTest}else j.copy(It).multiplyScalar(pt).round(),st.copy(ie).multiplyScalar(pt).round(),zt=se;if(q!==0&&(G=L),ct.bindFramebuffer(U.FRAMEBUFFER,G)&&ct.drawBuffers(w,G),ct.viewport(j),ct.scissor(st),ct.setScissorTest(zt),W){let dt=Nt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,dt.__webglTexture,q)}else if(ut){let dt=N;for(let xt=0;xt<w.textures.length;xt++){let Ct=Nt.get(w.textures[xt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xt,Ct.__webglTexture,q,dt)}}else if(w!==null&&q!==0){let dt=Nt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,q)}B=-1};function ku(w){let N=Nt.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Te.textureFormatReadable(w.format),N.__typeReadable=Te.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,q,G,W,ut,bt,dt=0){if(!(w&&w.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Ct=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,xt);try{let Ot=w.textures[dt],Kt=Ot.format,wt=Ot.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);let Yt=ku(Ot);if(Yt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-G&&q>=0&&q<=w.height-W&&U.readPixels(N,q,G,W,rt.convert(Kt),rt.convert(wt),ut)}finally{ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(w,N,q,G,W,ut,bt,dt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(N>=0&&N<=w.width-G&&q>=0&&q<=w.height-W){let Ct=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,xt);let Ot=w.textures[dt],Kt=Ot.format,wt=Ot.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);let Yt=ku(Ot);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),U.readPixels(N,q,G,W,rt.convert(Kt),rt.convert(wt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);let fe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await sf(U,fe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ce),U.deleteSync(fe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,q=0){let G=Math.pow(2,-q),W=Math.floor(w.image.width*G),ut=Math.floor(w.image.height*G),bt=N!==null?N.x:0,dt=N!==null?N.y:0;kt.setTexture2D(w,0),ct.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,bt,dt,W,ut),ct.unbindTexture()},this.copyTextureToTexture=function(w,N,q=null,G=null,W=0,ut=0){let bt,dt,xt,Ct,Ot,Kt,wt,Yt,Ce,fe=w.isCompressedTexture?w.mipmaps[ut]:w.image;if(q!==null)bt=q.max.x-q.min.x,dt=q.max.y-q.min.y,xt=q.isBox3?q.max.z-q.min.z:1,Ct=q.min.x,Ot=q.min.y,Kt=q.isBox3?q.min.z:0;else{let te=Math.pow(2,-W);bt=Math.floor(w.width*te),dt=Math.floor(w.height*te),w.isDataArrayTexture?xt=fe.depth:w.isData3DTexture?xt=Math.floor(fe.depth*te):xt=1,Ct=0,Ot=0,Kt=0}G!==null?(wt=G.x,Yt=G.y,Ce=G.z):(wt=0,Yt=0,Ce=0);let ue=rt.convert(N.format),Ye=rt.convert(N.type),Tt;N.isData3DTexture?(kt.setTexture3D(N,0),Tt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(kt.setTexture2DArray(N,0),Tt=U.TEXTURE_2D_ARRAY):(kt.setTexture2D(N,0),Tt=U.TEXTURE_2D),ct.activeTexture(U.TEXTURE0),ct.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ct.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ct.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let en=ct.getParameter(U.UNPACK_ROW_LENGTH),re=ct.getParameter(U.UNPACK_IMAGE_HEIGHT),us=ct.getParameter(U.UNPACK_SKIP_PIXELS),$e=ct.getParameter(U.UNPACK_SKIP_ROWS),Ka=ct.getParameter(U.UNPACK_SKIP_IMAGES);ct.pixelStorei(U.UNPACK_ROW_LENGTH,fe.width),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe.height),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),ct.pixelStorei(U.UNPACK_SKIP_ROWS,Ot),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,Kt);let Oi=w.isDataArrayTexture||w.isData3DTexture,ds=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let te=Nt.get(w),He=Nt.get(N),Bn=Nt.get(te.__renderTarget),ve=Nt.get(He.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Bn.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Fe=0;Fe<xt;Fe++)Oi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.get(w).__webglTexture,W,Kt+Fe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.get(N).__webglTexture,ut,Ce+Fe)),U.blitFramebuffer(Ct,Ot,Ct+bt,Ot+dt,wt,Yt,wt+bt,Yt+dt,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Nt.has(w)){let te=Nt.get(w),He=Nt.get(N);ct.bindFramebuffer(U.READ_FRAMEBUFFER,z),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let Bn=0;Bn<xt;Bn++)Oi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,te.__webglTexture,W,Kt+Bn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,te.__webglTexture,W),ds?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.__webglTexture,ut,Ce+Bn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,He.__webglTexture,ut),W!==0?U.blitFramebuffer(Ct,Ot,Ct+bt,Ot+dt,wt,Yt,wt+bt,Yt+dt,U.COLOR_BUFFER_BIT,U.NEAREST):ds?U.copyTexSubImage3D(Tt,ut,wt,Yt,Ce+Bn,Ct,Ot,bt,dt):U.copyTexSubImage2D(Tt,ut,wt,Yt,Ct,Ot,bt,dt);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ds?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Tt,ut,wt,Yt,Ce,bt,dt,xt,ue,Ye,fe.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,ut,wt,Yt,Ce,fe.width,fe.height,xt,ue,fe.data):U.texSubImage3D(Tt,ut,wt,Yt,Ce,bt,dt,xt,ue,Ye,fe):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ut,wt,Yt,bt,dt,ue,Ye,fe.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ut,wt,Yt,fe.width,fe.height,ue,fe.data):U.texSubImage2D(U.TEXTURE_2D,ut,wt,Yt,bt,dt,ue,Ye,fe);ct.pixelStorei(U.UNPACK_ROW_LENGTH,en),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,us),ct.pixelStorei(U.UNPACK_SKIP_ROWS,$e),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,Ka),ut===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Tt),ct.unbindTexture()},this.initRenderTarget=function(w){Nt.get(w).__webglFramebuffer===void 0&&kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?kt.setTextureCube(w,0):w.isData3DTexture?kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?kt.setTexture2DArray(w,0):kt.setTexture2D(w,0),ct.unbindTexture()},this.resetState=function(){X=0,k=0,Y=null,ct.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var xr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},vx=new vs(-1,1,1,-1,0,1),qh=class extends ge{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},yx=new qh,Ji=class{constructor(t){this._mesh=new Jt(yx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,vx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var vr=class extends wn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof _e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ci.clone(t.uniforms),this.material=new _e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ji(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Na=class extends wn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rc=class extends wn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ac=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Et);this._width=n.width,this._height=n.height,e=new Le(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Oe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vr(xr),this.copyPass.material.blending=Ti,this.timer=new ga}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Na!==void 0&&(a instanceof Na?n=!0:a instanceof rc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var oc=class extends wn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Mt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Gf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var yr=class i extends wn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new Mt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Le(r,a,{type:Oe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Le(r,a,{type:Oe,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Le(r,a,{type:Oe,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Gf;this.highPassUniforms=Ci.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _e({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ci.clone(xr.uniforms),this.blendMaterial=new _e({uniforms:this.copyUniforms,vertexShader:xr.vertexShader,fragmentShader:xr.fragmentShader,premultipliedAlpha:!0,blending:Ei,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Mt,this._oldClearAlpha=1,this._basic=new Ge,this._fsQuad=new Ji(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Et(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new _e({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new _e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};yr.BlurDirectionX=new Et(1,0);yr.BlurDirectionY=new Et(0,1);var Ua={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var lc=class extends wn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ci.clone(Ua.uniforms),this.material=new cr({name:Ua.name,uniforms:this.uniforms,vertexShader:Ua.vertexShader,fragmentShader:Ua.fragmentShader}),this._fsQuad=new Ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_a?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===va?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ss?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ma?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ya&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zh=Math.PI/180,cc=i=>i*i*i*(i*(6*i-15)+10),Yh=(i,t,e)=>i<t?t:i>e?e:i,on=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Fa=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],xe=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Ki=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],dn=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Jh=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:9,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-3}],["S",36,{turbo:1}],["S",36],["R",40,1.4],["G",26,-2],["L",110,-6],["S",20],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",60],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function $h(i,t){let e=[],n=[],s=[0,t,0],r=0,a=c=>[Math.sin(c),0,Math.cos(c)],o=c=>[-Math.cos(c),0,Math.sin(c)],l=(c,h)=>e.push({p:c,bank:0,up:null,gap:0,boost:0,loop:0,...h});return i.forEach(([c,h,f,u],_)=>{if(n.push(e.length),"SRGL".includes(c)){let d=(c==="S"?f:{})||{},x=c==="S"?d.dy||0:f,p=Math.max(3,h),m=i[_-1],v=c==="G"?(2*m[2]/m[1]-x/p)*p/Math.PI:0,S=Math.max(2,Math.round(p/1.5)),y=s,b=a(r);for(let M=0;M<S;M++){let g=M/S,E=c==="R"?x*g*g:c==="L"?x*(2*g-g*g):c==="G"?x*g+Math.sin(Math.PI*g)*v:x*cc(g);l(on(on(y,b,p*g),[0,1,0],E),{gap:c==="G"?1:0,boost:d.turbo||0,rampa:c==="R"||c==="L"?1:0,malla:c==="G"||c==="L"&&p*g<84||c==="R"&&g>.7?1:0})}s=on(on(y,b,p),[0,1,0],x)}else if(c==="C"){let d=u||{},x=.24,p=f*Zh,m=Math.sign(p),v=Math.abs(p)*h/(1-x),S=Math.round(v/1.5),y=v/S,b=6,M=s[1],g=A=>Yh(Math.min(A,1-A)/x,0,1)/h,E=s,C=r;for(let A=0;A<S;A++){let D=A/S;l([E[0],M+(d.dy||0)*cc(D),E[2]],{bank:m*(d.peralte||0)*Zh*cc(Yh(Math.min(D,1-D)/.3,0,1))});for(let O=0;O<b;O++){let L=(A+(O+.5)/b)/S,z=m*g(L)*y/b;C-=z/2,E=on(E,a(C),y/b),C-=z/2}}r=C,s=[E[0],M+(d.dy||0),E[2]]}else if(c==="O"){let d=h,x=.2,p=2*Math.PI*d/(1-x),m=Math.round(p/1.5),v=p/m,S=6,y=a(r),b=o(r),M=A=>Yh(Math.min(A,1-A)/x,0,1)/d,g=0,E=0,C=0;for(let A=0;A<m;A++){let D=A/m,O=f*cc(D);l(on(on(on(s,y,g),[0,1,0],E),b,O),{up:dn(on([-y[0]*Math.sin(C),0,-y[2]*Math.sin(C)],[0,1,0],Math.cos(C))),loop:1});for(let L=0;L<S;L++){let z=M((A+(L+.5)/S)/m)*v/S;C+=z/2,g+=Math.cos(C)*v/S,E+=Math.sin(C)*v/S,C+=z/2}}s=on(on(on(s,y,g),[0,1,0],E),b,f)}}),{pts:e,p:s,yaw:r,bordes:n}}function Xf(i=Jh,t=14){i=i.map(u=>u.map(_=>typeof _=="object"?{..._}:_));let e=i.findIndex(u=>u[2]&&u[2].x),n=i.findIndex(u=>u[2]&&u[2].y),s=i.findIndex(u=>u[2]&&u[2].cierra),r=i.reduce((u,_)=>u+(_[0]==="C"?_[2]:0),0);if(Math.abs(r)!==360)throw new Error("el circuito gira "+r+"\xB0");if(e>=0&&n>=0){let u=_=>i.slice(0,_).reduce((d,x)=>d-(x[0]==="C"?x[2]*Zh:0),0);for(let _=0;_<3;_++){let d=$h(i,t).p,x=u(e),p=u(n),m=Math.sin(x)*Math.cos(p)-Math.sin(p)*Math.cos(x);i[e][1]+=(-d[0]*Math.cos(p)+d[2]*Math.sin(p))/m,i[n][1]+=(-Math.sin(x)*d[2]+Math.cos(x)*d[0])/m}s>=0&&(i[s][2].dy=(i[s][2].dy||0)+t-$h(i,t).p[1])}let{pts:a,p:o,bordes:l}=$h(i,t),c=a.length,h=u=>a[(u+c)%c],f=0;return a.forEach((u,_)=>{u.t=dn(Fa(h(_+1).p,h(_-1).p));let d=u.up||[0,1,0];if(d=dn(on(d,u.t,-xe(d,u.t))),u.bank){let x=Ki(u.t,d);d=dn(on([d[0]*Math.cos(u.bank),d[1]*Math.cos(u.bank),d[2]*Math.cos(u.bank)],x,Math.sin(u.bank)))}u.up=d,u.r=dn(Ki(u.t,d)),u.s=f,u.len=Math.hypot(...Fa(h(_+1).p,u.p)),f+=u.len}),a.forEach((u,_)=>{let d=h(_-1),x=h(_+1),p=d.len+u.len,m=Fa(x.t,d.t);u.kr=xe(m,u.r)/p,u.ku=xe(m,u.up)/p,u.tw=xe(Fa(x.r,d.r),u.up)/p}),{pts:a,length:f,N:c,layout:i,bordes:l,error:Math.hypot(...Fa(o,[0,t,0]))}}var Wf=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function Mx(i,t,e){let n=i.len,s=e*e,r=s*e,a=2*r-3*s+1,o=(r-2*s+e)*n,l=3*s-2*r,c=(r-s)*n;return[i.p[0]*a+i.t[0]*o+t.p[0]*l+t.t[0]*c,i.p[1]*a+i.t[1]*o+t.p[1]*l+t.t[1]*c,i.p[2]*a+i.t[2]*o+t.p[2]*l+t.t[2]*c]}function Un(i,t){let{pts:e,N:n,length:s}=i;t=(t%s+s)%s;let r=Math.min(n-1,Math.floor(t/s*n));for(;r>0&&e[r].s>t;)r--;for(;r<n-1&&e[r+1].s<=t;)r++;return qf(i,r,(t-e[r].s)/e[r].len)}function qf(i,t,e){let n=i.pts[t],s=i.pts[(t+1)%i.N],r=(l,c)=>l+(c-l)*e,a=dn(Wf(n.t,s.t,e)),o=Wf(n.up,s.up,e);return o=dn(on(o,a,-xe(o,a))),{i:t,k:e,s:n.s+n.len*e,p:Mx(n,s,e),t:a,up:o,n:o,r:Ki(a,o),d:0,h:0,kr:r(n.kr,s.kr),ku:r(n.ku,s.ku),tw:r(n.tw,s.tw),gap:n.gap,boost:n.boost,loop:n.loop,rampa:n.rampa,malla:n.malla}}function As(i,t,e){let{pts:n,N:s}=i,r=e|0,a,o,l,c,h,f,u;for(let S=0;S<80;S++){if(a=n[r],o=n[(r+1)%s],l=t[0]-o.p[0],c=t[1]-o.p[1],h=t[2]-o.p[2],u=l*o.t[0]+c*o.t[1]+h*o.t[2],u>0){r=(r+1)%s;continue}if(l=t[0]-a.p[0],c=t[1]-a.p[1],h=t[2]-a.p[2],f=l*a.t[0]+c*a.t[1]+h*a.t[2],f<0){if(r=(r-1+s)%s,S>40)break;continue}break}let _=f/(f-u||1),d=qf(i,r,_>=0?Math.min(_,1):0),x=t[0]-d.p[0],p=t[1]-d.p[1],m=t[2]-d.p[2];d.d=x*d.r[0]+p*d.r[1]+m*d.r[2],d.h=x*d.up[0]+p*d.up[1]+m*d.up[2];let v=-d.d*d.tw/Math.max(.4,1-d.kr*d.d);return d.n=Math.abs(v)>1e-5?dn([d.up[0]+d.t[0]*v,d.up[1]+d.t[1]*v,d.up[2]+d.t[2]*v]):d.up,d}var Pi=1/240,pi=25,yt={ver:8,a:1.4,via:.94,hc:.46,Ix:1.7,Iy:1.75,Iz:.5,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,mu:1.8,aero:.0012,carga0:26,cargaMax:62,pico:.105,desliza:.84,desliza2:1.12,giroMax:2.1,sub:.97,vtope:88,turbo:29,turboT:.5,retiene:5,tauG:.06,kG:45,parG:40,bMax0:.66,bMax1:.43,kB:6.5,kW:15,par:11,alivio:.85,sostiene:1,toque:.28,rebote:.18,roceMuro:1,golpe1:.2,golpe2:.08,golpeMax:.62,giraVol:20,adhesion:9,aireAyuda:1.6},oe=(i,t,e)=>i<t?t:i>e?e:i,Qi=(i,t,e)=>i+(t-i)*e,uc=[[1,1],[-1,1],[1,-1],[-1,-1]],Zf=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],Jf=yt.hc+pi/(4*yt.k+1);function fc(i,t=6,e=0){let n={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:t,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[6.5,6.5,6.5,6.5],suelo:4,air:!1,airT:0,st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,drS:0,drT:0,drPico:0,patina:[0,0],amax:45,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:t,v:30},segT:0,muroT:0,q2:null};return Qh(i,n,t,0,e),n}function Qh(i,t,e,n,s){let r=Un(i,e);for(let a=0;a<3;a++)t.p[a]=r.p[a]+r.r[a]*n+r.up[a]*yt.hc,t.v[a]=r.t[a]*s,t.w[a]=0;t.f=r.t.slice(),t.u=r.up.slice(),t.l=Ki(t.u,t.f),t.q=Sx(t.l,t.u,t.f),t.i=r.i,t.s=e,t.d=n,t.n=r.up.slice(),t.np=null,t.suelo=4,t.air=!1,t.airT=0,t.dr=t.drOn=0,t.boostT=0,t.st=0,t.vel=s,t.fuera=t.volcado=t.parado=0,t.comp=[.06,.06,.06,.06],t.sTot=t.sTot??e,t.q2=r}function Sx(i,t,e){let n=i[0]+t[1]+e[2],s,r,a,o,l;return n>0?(l=.5/Math.sqrt(n+1),o=.25/l,s=(t[2]-e[1])*l,r=(e[0]-i[2])*l,a=(i[1]-t[0])*l):i[0]>t[1]&&i[0]>e[2]?(l=2*Math.sqrt(1+i[0]-t[1]-e[2]),o=(t[2]-e[1])/l,s=.25*l,r=(t[0]+i[1])/l,a=(e[0]+i[2])/l):t[1]>e[2]?(l=2*Math.sqrt(1+t[1]-i[0]-e[2]),o=(e[0]-i[2])/l,s=(t[0]+i[1])/l,r=.25*l,a=(e[1]+t[2])/l):(l=2*Math.sqrt(1+e[2]-i[0]-t[1]),o=(i[1]-t[0])/l,s=(e[0]+i[2])/l,r=(e[1]+t[2])/l,a=.25*l),[s,r,a,o]}function Yf(i){let[t,e,n,s]=i.q;i.l[0]=1-2*(e*e+n*n),i.l[1]=2*(t*e+s*n),i.l[2]=2*(t*n-s*e),i.u[0]=2*(t*e-s*n),i.u[1]=1-2*(t*t+n*n),i.u[2]=2*(e*n+s*t),i.f[0]=2*(t*n+s*e),i.f[1]=2*(e*n-s*t),i.f[2]=1-2*(t*t+e*e)}function $f(i,t,e,n){let[s,r,a,o]=i.q,l=t/2,c=e/2,h=n/2,f=s+l*o+c*a-h*r,u=r+c*o+h*s-l*a,_=a+h*o+l*r-c*s,d=o-l*s-c*r-h*a,x=1/Math.hypot(f,u,_,d);i.q[0]=f*x,i.q[1]=u*x,i.q[2]=_*x,i.q[3]=d*x}function bx(i,t,e,n){let s=(t*i.l[0]+e*i.l[1]+n*i.l[2])/yt.Ix,r=(t*i.u[0]+e*i.u[1]+n*i.u[2])/yt.Iy,a=(t*i.f[0]+e*i.f[1]+n*i.f[2])/yt.Iz;i.w[0]+=s*i.l[0]+r*i.u[0]+a*i.f[0],i.w[1]+=s*i.l[1]+r*i.u[1]+a*i.f[1],i.w[2]+=s*i.l[2]+r*i.u[2]+a*i.f[2]}function Rs(i,t,e,n,s){i.v[0]+=e,i.v[1]+=n,i.v[2]+=s,bx(i,t[1]*s-t[2]*n,t[2]*e-t[0]*s,t[0]*n-t[1]*e)}function dc(i,t,e){let n=i.w[0]+i.wt[0],s=i.w[1]+i.wt[1],r=i.w[2]+i.wt[2];return(i.v[0]+s*t[2]-r*t[1])*e[0]+(i.v[1]+r*t[0]-n*t[2])*e[1]+(i.v[2]+n*t[1]-s*t[0])*e[2]}function jh(i,t,e){let n=t[1]*e[2]-t[2]*e[1],s=t[2]*e[0]-t[0]*e[2],r=t[0]*e[1]-t[1]*e[0],a=n*i.l[0]+s*i.l[1]+r*i.l[2],o=n*i.u[0]+s*i.u[1]+r*i.u[2],l=n*i.f[0]+s*i.f[1]+r*i.f[2];return 1+a*a/yt.Ix+o*o/yt.Iy+l*l/yt.Iz}var Oa=(i,t,e,n)=>[i.l[0]*t+i.u[0]*e+i.f[0]*n,i.l[1]*t+i.u[1]*e+i.f[1]*n,i.l[2]*t+i.u[2]*e+i.f[2]*n],Tx=(i,t)=>i<1?i*(1.5-.5*i*i):1-(1-t)*(()=>{let e=oe((i-1)/2.4,0,1);return e*e*(3-2*e)})(),Kh=i=>i<yt.carga0?i:yt.carga0+(i-yt.carga0)*.3,tu=i=>t=>{let e=1;for(;e<i.length-1&&t>i[e][0];)e++;let[n,s]=i[e-1],[r,a]=i[e];return Qi(s,a,oe((t-n)/(r-n),0,1))},Ex=tu([[0,20],[22,17.5],[32,10.2],[55,7.3],[70,5.4],[97,3.9],[111,3],[121,0]]),wx=tu([[0,24],[17,34],[30,40],[49,45],[67,51],[83,54],[139,60]]),Ax=tu([[0,50],[30,55],[44,64],[58,68],[72,75],[86,81],[114,99],[128,107]]),Kf=i=>Ax(i)/(yt.sub*(pi+yt.aero*i*i)),Rx=[0,28,44.5,65,95,200],An=10.5;function Qf(i,t,e,n=Pi){if(t.done)return;An=i.half||10.5,t.t+=n,t.hit=0,t.landed=0,t.raspa=Math.max(0,t.raspa-n*8);let s=oe(+e.steer||0,-1,1),r=yt.giraVol*n;t.st+=oe(s-t.st,-r,r),t.gas=e.gas,t.brake=e.brake,Yf(t);let a=As(i,t.p,t.i);t.i=a.i,t.q2=a,t.h=a.h,t.d=a.d;let o=a.s-t.s;o<-i.length/2&&(o+=i.length),o>i.length/2&&(o-=i.length),t.s=a.s,t.sTot+=o;let l=a.n,c=t.suelo>=2;t.n=l;let h=0;if(t.wt[0]=t.wt[1]=t.wt[2]=0,c&&t.np){let v=t.np[1]*l[2]-t.np[2]*l[1],S=t.np[2]*l[0]-t.np[0]*l[2],y=t.np[0]*l[1]-t.np[1]*l[0],b=xe(t.np,l);if(Math.abs(v)+Math.abs(S)+Math.abs(y)>1e-9&&b>.5){let M=1/(1+b),g=D=>{let O=S*D[2]-y*D[1],L=y*D[0]-v*D[2],z=v*D[1]-S*D[0];return[D[0]+O+M*(S*z-y*L),D[1]+L+M*(y*O-v*z),D[2]+z+M*(v*L-S*O)]},E=g(t.v);h=((E[0]-t.v[0])*l[0]+(E[1]-t.v[1])*l[1]+(E[2]-t.v[2])*l[2])/n,t.v=E,t.w=g(t.w),$f(t,v,S,y),Yf(t),t.wt[0]=v/n,t.wt[1]=S/n,t.wt[2]=y/n;let C=h<0&&t.suelo>=3?Math.min(yt.adhesion,-h):0,A=-(oe(h,-1e9,yt.cargaMax)+C)*n;t.v[0]+=l[0]*A,t.v[1]+=l[1]*A,t.v[2]+=l[2]*A}}if(t.nc=h,t.np=c?[l[0],l[1],l[2]]:null,a.loop&&c){let v=-pi*l[1],S=.35;t.v[0]+=l[0]*v*(1-S)*n,t.v[1]+=(-pi*S+l[1]*v*(1-S))*n,t.v[2]+=l[2]*v*(1-S)*n}else t.v[1]-=pi*n;let f=xe(t.v,t.v);if(t.vel=Math.sqrt(f),c){let v=-(yt.aero*f+(a.loop?12:0))*n;t.v[0]+=l[0]*v,t.v[1]+=l[1]*v,t.v[2]+=l[2]*v}let u=0,_=[],d=t.comp.slice();for(let v=0;v<4;v++){let S=Oa(t,uc[v][0]*yt.via,0,uc[v][1]*yt.a),y=As(i,[t.p[0]+S[0],t.p[1]+S[1],t.p[2]+S[2]],t.i),b=xe(t.u,y.n),M=-1;if(!y.gap&&Math.abs(y.d)<An+.4&&y.h>-.9&&b>.35&&(M=Jf-y.h/b),M>0){u++;let g=dc(t,S,y.n),E=Math.max(0,yt.k*Math.min(M,yt.tope)+yt.k3*Math.pow(Math.min(M,yt.tope),3)*.5-(g<0?yt.cb:yt.cr)*g);Rs(t,S,y.n[0]*E*n,y.n[1]*E*n,y.n[2]*E*n),t.carga[v]+=(E-t.carga[v])*Math.min(1,n*45),M>yt.tope&&_.push([S,y.n,M-yt.tope,jh(t,S,y.n)])}else t.carga[v]*=Math.max(0,1-n*30);t.toca[v]=M>0?1:0,t.comp[v]=oe(M,-.06,yt.tope+.02)}let x=t.air;t.suelo=u,t.air=u===0,t.air&&(t.airT+=n),u>=1?Cx(i,t,e,a,n):Ix(i,t,e,a,n),x&&!t.air&&t.airT>.12&&(t.landed=Math.max(t.landed,-xe(t.v,l)));let p=-xe(t.v,l);for(let v=0;v<5&&_.length;v++)for(let[S,y,b,M]of _){let g=dc(t,S,y),E=Math.min(2.5,b*14);if(g<E){let C=(E-g)/M;Rs(t,S,y[0]*C,y[1]*C,y[2]*C)}}_.length&&p>6&&(t.landed=Math.max(t.landed,p)),t.air||(t.airT=0),(xe(t.u,l)<.75||t.air)&&Lx(i,t,n),Dx(i,t,a,n);let m=Math.hypot(t.w[0],t.w[1],t.w[2]);if(m>9)for(let v=0;v<3;v++)t.w[v]*=9/m;for(let v=0;v<3;v++)t.p[v]+=t.v[v]*n;$f(t,t.w[0]*n,t.w[1]*n,t.w[2]*n),Nx(i,t,e,a,n),t.sTot>=i.length&&(t.done=!0,t.t-=(t.sTot-i.length)/Math.max(5,xe(t.v,a.t)))}function Cx(i,t,e,n,s){let r=n.n,a=t.st,o=xe(t.f,r),l=dn([t.f[0]-r[0]*o,t.f[1]-r[1]*o,t.f[2]-r[2]*o]),c=Ki(l,r),h=xe(t.v,l),f=xe(t.v,c),u=-xe(t.w,r),_=Math.abs(h),d=Math.hypot(h,f),x=Kf(d),p=t.carga[0]+t.carga[1],m=t.carga[2]+t.carga[3],v=Kh(p),S=Kh(m),y=yt.a;n.boost&&Math.abs(n.d)<6&&h>0&&(t.boostT=yt.turboT);let b=0;e.gas>0&&(b+=e.gas*Ex(d)*(t.cambio>0?.6:1));let M=e.brake>.25,g=Math.abs(a)>.3;t.frenoD=M?(t.frenoD||0)+s:0,t.neutro=!M&&Math.abs(a)<.1?(t.neutro||0)+s:0,t.finDr=Math.max(0,(t.finDr||0)-s),e.brake>0&&(b+=h>1.5?-e.brake*wx(d)*(g?Qi(.4,1,Math.min(1,t.frenoD/.15)):1):h>-13?-e.brake*16:0),!e.gas&&!e.brake&&(b-=oe(h,-1,1)*yt.retiene),t.boostT>0&&(t.boostT-=s,d<yt.vtope&&(b+=yt.turbo)),d>121&&(b-=(d-121)*.8);let E=_>3||d>6?Math.atan2(f,h):0;if(t.beta=E,!t.drOn&&h>0&&t.suelo>=3&&!n.loop&&(M&&t.frenoD<.12&&g&&d>24?(t.drOn=1,t.drS=Math.sign(a),t.drT=0,t.drPico=0):Math.abs(E)>.24&&d>20&&t.muroT<=0&&!t.finDr&&!M&&(t.drOn=1,t.drS=-Math.sign(E),t.drT=0,t.drPico=Math.abs(E))),t.frenoT=e.brake>.25?.4:Math.max(0,(t.frenoT||0)-s),t.drOn){t.drT+=s;let de=-E*t.drS,jt=a*t.drS;t.drPico=Math.max(t.drPico,de),jt<-.25&&de<.08?t.frenoT>0&&d>24?(t.drS=-t.drS,t.drT=0,t.drPico=0):t.drOn=0:(d<16||h<0||t.drT>.22&&de<.055&&e.brake<.25||t.drT>.5&&t.drPico<.08)&&(t.drOn=0)}t.drOn&&(t.frenoD>yt.toque||t.neutro>.06)&&(t.drOn=0,t.finDr=.8),t.dr+=(t.drOn-t.dr)*Math.min(1,s*(t.drOn?16:10));let C=Math.max(_,9),A=f-u*y,D=f+u*y,O=Math.atan2(A,C),L=Math.abs(O)/yt.pico,z=Qi(Tx(L,yt.desliza),Math.min(1,L*.9)*yt.desliza2*(e.brake>.25?.82:1),t.dr),F=-Math.sign(O)*x*S*z*(n.loop?2:1),X=(n.loop?2:1)*x*Math.min(v,S*yt.sub),k=Math.min(2*X,Math.max(yt.giroMax*Math.max(_,2),3));t.amax=k;let Y=h<-.5?-1:1,B=a*k;if(n.loop&&h>12){let de=Math.atan2(xe(t.v,n.r),xe(t.v,n.t));B=oe(d*d*n.kr+d*5*(oe(a*.16-n.d*.012,-.2,.2)-de)+pi*c[1]*.35,-90,90),t.drOn=0}let H=B/2,j=n.loop?60:x*v,st=!t.drOn&&(M&&g||t.finDr>0)?1:0,zt=oe((Math.abs(E)-.07)/.12,0,1),$=n.loop||_<6?0:Math.max(st*Math.max(zt,.35),oe(1-Math.abs(a)/.15,0,1))*(1-t.dr);if($>0){let de=oe(-f*24+pi*c[1],-2*X,2*X)/2;H=Qi(H,de,$),F=Qi(F,de,$)}let ot=(H+F)/Math.max(d,6);if(t.dr>.02){let de=-E*t.drS,jt=oe(a*t.drS,-1,1),vn=Qi(yt.bMax0,yt.bMax1,oe((d-30)/60,0,1))*(M?.4:1),we=jt>.05?vn*Math.pow(jt,.75):0;t.drT<.05&&(t.bT=we),t.bT=jt<-.05?0:we>=(t.bT||0)?we:we+(t.bT-we)*Math.exp(-s/(jt>.15?.15:yt.sostiene)),Math.abs(jt)<=.05&&(t.bT=Math.min(t.bT,Math.max(0,de)+.05));let tn=t.bT,yn=(H*0+F+j*.95*t.drS*Math.max(.25,jt))/Math.max(d,8),ln=Px(t,c,s,d)+t.drS*oe(yt.kB*(tn-de),-3.4,3),U=yt.kW*(ln-u),cn=oe((yt.Iy*U+F*y)/y,-j*1.06,j*1.06);H=Qi(H,cn,t.dr),hc(t,r,oe(U-(H*y-F*y)/yt.Iy,-yt.par,yt.par)*t.dr*s)}if(t.dr<.98&&_>=6?(t.wd=(t.wd??0)+(B/Math.max(d,6)*(1-.85*st*zt*(a*E<0?1:0))-(t.wd??0))*Math.min(1,s/Qi(yt.tauG,.012,$)),hc(t,r,oe((t.wd-u)*yt.kG,-yt.parG,yt.parG)*(1-t.dr)*Math.min(1,(_-6)/8)*s)):t.wd=u,t.dr<.02&&_<14){let de=1-_/14,jt=Y*a*Math.min(yt.giroMax,_*.42);hc(t,r,oe((jt-u)*14,-30,30)*de*s)}let vt=Math.atan2(D,C);t.delta+=(oe(vt+(Math.abs(j)>1?H/j:0)*yt.pico*1.2+a*.06,-.62,.62)-t.delta)*Math.min(1,s*30),t.giro=u,t.patina[0]=Math.abs(H)/Math.max(4,j),t.patina[1]=L*(.35+.65*Math.min(1,d/25)),t.dr>.3&&(b+=Math.abs(F*Math.sin(E))*yt.alivio),t.muroT>0&&(t.muroT-=s,hc(t,r,-u*5*s));let At=Math.cos(t.delta*.5),pt=Math.sin(t.delta*.5),Lt=.13,Se=Math.min(1,t.suelo/3),It=[l[0]*y-r[0]*Lt,l[1]*y-r[1]*Lt,l[2]*y-r[2]*Lt],ie=[-l[0]*y-r[0]*Lt,-l[1]*y-r[1]*Lt,-l[2]*y-r[2]*Lt],se=H*s*Se*(t.toca[0]+t.toca[1]?1:0),Gt=F*s*Se*(t.toca[2]+t.toca[3]?1:0),Pe=b*s*Se;Rs(t,It,c[0]*se*At-l[0]*se*pt*.5,c[1]*se*At-l[1]*se*pt*.5,c[2]*se*At-l[2]*se*pt*.5),Rs(t,ie,c[0]*Gt+l[0]*Pe,c[1]*Gt+l[1]*Pe,c[2]*Gt+l[2]*Pe);let ae=1;for(;ae<5&&d>Rx[ae]*(ae<t.marcha?.9:1);)ae++;t.cambio>0&&(t.cambio-=s),ae!==t.marcha&&(ae>t.marcha&&(t.cambio=.09),t.marcha=ae)}var hc=(i,t,e)=>{i.w[0]-=t[0]*e,i.w[1]-=t[1]*e,i.w[2]-=t[2]*e};function Px(i,t,e,n){let s=i.latF??0,r=i.v,a=i.vp||r,o=((r[0]-a[0])*t[0]+(r[1]-a[1])*t[1]+(r[2]-a[2])*t[2])/e;return i.latF=s+(oe(o,-110,110)-s)*Math.min(1,e*25),i.vp=[r[0],r[1],r[2]],i.latF/Math.max(n,8)}function Ix(i,t,e,n,s){let r=Un(i,t.s+Math.min(60,t.vel*.35)),a=dn([r.up[0]*.8,r.up[1]*.8+.2,r.up[2]*.8]),o=Ki(t.u,a),l=e.brake>.3?16:.5;for(let f=0;f<3;f++)t.w[f]+=(o[f]*yt.aireAyuda-t.w[f]*l)*s;let c=-xe(t.w,t.u);if(t.st*c<0&&Math.abs(t.st)>.1){let f=Math.min(1,s*4)*c;for(let u=0;u<3;u++)t.w[u]+=t.u[u]*f}let h=1-(.03+(e.brake>.3?.1:0))*s;t.v[0]*=h,t.v[1]*=h,t.v[2]*=h,t.dr=Math.max(0,t.dr-s*2),t.vp=null,t.boostT>0&&(t.boostT-=s),t.patina[0]=t.patina[1]=0,t.beta=0}function Lx(i,t,e){for(let[n,s]of Zf)for(let r of[-.28,.55]){let a=Oa(t,n*.85,r,s),o=As(i,[t.p[0]+a[0],t.p[1]+a[1],t.p[2]+a[2]],t.i);if(o.gap||o.h>0||o.h<-1.1||Math.abs(o.d)>An+.3)continue;let l=dc(t,a,o.n),c=Math.min(3,-o.h*12);if(l>=c)continue;let h=(c-l)/jh(t,a,o.n);Rs(t,a,o.n[0]*h,o.n[1]*h,o.n[2]*h);let f=[t.v[0]-o.n[0]*l,t.v[1]-o.n[1]*l,t.v[2]-o.n[2]*l],u=Math.hypot(...f)||1,_=-Math.min(.35*h,u*.3)/u;Rs(t,a,f[0]*_,f[1]*_,f[2]*_),t.landed=Math.max(t.landed,-l),t.raspa=Math.max(t.raspa,.5)}}function Dx(i,t,e,n){if(e.gap&&!e.malla||Math.abs(e.d)<An-2.9||Math.abs(e.d)>An+.6)return;let s=An-.05;for(let r=0;r<2;r++)for(let[a,o]of Zf){let l=Oa(t,a,-.1,o),c=As(i,[t.p[0]+l[0],t.p[1]+l[1],t.p[2]+l[2]],t.i),h=Math.abs(c.d)-s;if(h<=0||h>2.6||c.gap&&!c.malla||c.h<(c.malla?-2:-.8)||c.h>(c.malla?7.5:2.6))continue;let f=-Math.sign(c.d),u=[c.r[0]*f,c.r[1]*f,c.r[2]*f],_=dc(t,l,u);if(!r){let d=Math.min(h,.5)*.25;for(let x=0;x<3;x++)t.p[x]+=u[x]*d}if(_<0){let d=c.malla&&t.air,x=-(1+(_<-3?yt.rebote:0))*_/(d?1:jh(t,l,u));if(d)for(let b=0;b<3;b++)t.v[b]+=u[b]*x,t.w[b]*=.8;else Rs(t,l,u[0]*x,u[1]*x,u[2]*x);let p=xe(t.v,c.t),m=Math.abs(p);t.muroT<=0&&(t.muroV=0,t.muroTope=m*yt.golpeMax);let v=Math.min(t.muroTope,_*_*yt.golpe2-_*yt.golpe1),S=-_>2?Math.max(0,v-t.muroV):0;t.muroV=Math.max(t.muroV,-_>2?v:0);let y=-Math.sign(p)*Math.min(m,S+(-_>2?0:yt.roceMuro*x));t.v[0]+=c.t[0]*y,t.v[1]+=c.t[1]*y,t.v[2]+=c.t[2]*y,-_>1.2&&(t.hit=Math.max(t.hit,-_),t.muroT=.3),t.raspa=1,t.raspaLado=Math.sign(c.d),t.drOn=0}}}function Nx(i,t,e,n,s){t.suelo===4&&!n.loop&&!n.gap&&!n.rampa&&Math.abs(t.d)<An-1.5&&t.v[0]*n.t[0]+t.v[1]*n.t[1]+t.v[2]*n.t[2]>12&&(t.segT+=s,t.segT>.25&&(t.segT=0,t.seguro={s:t.s,v:t.vel})),t.fuera=n.h<-4||Math.abs(n.d)>An+9||t.p[1]<-4.3?t.fuera+s:0,t.volcado=!t.air&&t.suelo<3||xe(t.u,n.n)<.2&&n.h<1.6?t.volcado+s:0;let r=xe(t.f,n.t);if(t.parado=(t.vel<2.5&&t.t>1.5||t.vel<14&&r<.4||r<-.3&&xe(t.v,n.t)<-3)&&e.gas>.3&&!t.air?t.parado+s:0,t.parado>.7&&Math.abs(n.d)<An&&!n.loop&&!n.gap){let a=t.sTot;Qh(i,t,t.s,oe(n.d,-An+3,An-3),16),t.sTot=a,t.vp=null,t.recoloca=1}else(t.fuera>.3||t.volcado>1.3||t.parado>.7||t.airT>4.5)&&Ux(i,t)}function Ux(i,t){let e=Math.max(6,t.seguro.s-45),n=Un(i,e).i,s=oe(t.seguro.v*.8,25,62);for(let o=0;o<110;o++){let l=i.pts[(n+o)%i.N];if(l.gap||l.loop){s=Math.max(s,64);break}}let r=t.sTot-t.s,a=e-t.s;a>i.length/2&&(a-=i.length),a<-i.length/2&&(a+=i.length),Qh(i,t,e,0,s),t.sTot=r+(e-a)+a,t.fell++,t.muroT=0,t.vp=null}function eu(i,t){let e=Oa(i,uc[t][0]*yt.via,-(Jf-Math.max(0,i.comp[t])),uc[t][1]*yt.a);return[i.p[0]+e[0],i.p[1]+e[1],i.p[2]+e[2]]}var nu=(i,t,e,n)=>{let s=Oa(i,t,e,n);return[i.p[0]+s[0],i.p[1]+s[1],i.p[2]+s[2]]};function iu(i,t=()=>0,e=1){let n=i.N,s=i.pts.map(o=>{let l=t(o.s);return[o.p[0]+o.r[0]*l,o.p[1]+o.r[1]*l,o.p[2]+o.r[2]*l]}),r=i.pts.map((o,l)=>{let h=s[(l-5+n)%n],f=s[l],u=s[(l+5)%n],_=dn([f[0]-h[0],f[1]-h[1],f[2]-h[2]]),d=dn([u[0]-f[0],u[1]-f[1],u[2]-f[2]]),x=(Math.hypot(f[0]-h[0],f[1]-h[1],f[2]-h[2])+Math.hypot(u[0]-f[0],u[1]-f[1],u[2]-f[2]))/2;return xe([d[0]-_[0],d[1]-_[1],d[2]-_[2]],o.r)/x}),a=i.pts.map((o,l)=>{let c=Math.abs(r[l]);if(o.loop||o.gap||c<1e-4)return 140;let h=20;for(;h<140;h+=1){let f=-pi*o.r[1]*Math.sign(r[l]),u=pi*o.up[1]+yt.aero*h*h+Math.max(0,h*h*r[l]*-Math.sign(1)*0)+h*h*c*Math.sqrt(Math.max(0,1-o.up[1]*o.up[1]));if(h*h*c*o.up[1]-f>2*Kf(h)*Kh(u/2)*yt.sub*e)break}return h});for(let o=0;o<2;o++)for(let l=n-1;l>=0;l--){let c=a[(l+1)%n];a[l]=Math.min(a[l],Math.sqrt(c*c+88*i.pts[l].len))}return{d:i.pts.map(o=>t(o.s)),kap:r,vm:a}}function pc(i,t,e){let n=Math.max(t.vel,8),s=7+n*.24,r=Un(i,t.s+s),a=r.i,o=e?e.d[a]:0,l=[r.p[0]+r.r[0]*o-t.p[0],r.p[1]+r.r[1]*o-t.p[1],r.p[2]+r.r[2]*o-t.p[2]],c=t.q2,h=Ki(dn(t.v[0]||t.v[1]||t.v[2]?t.v:t.f),c.n),f=Math.hypot(...l)||1,u=oe(xe(l,h)/f,-1,1),_=2*n*n*u/f+pi*h[1],d=oe(_/Math.max(10,t.amax),-1,1),x=e?e.vm[Math.min(i.N-1,t.i+2)]:200;return{steer:Math.abs(d)<.02?0:d,gas:t.vel>x+1?0:1,brake:t.vel>x+2.5&&Math.abs(d)<.28?oe((t.vel-x)/6,.2,1):t.vel>x+2.5?.2:0,digital:!1}}function jf(i,t){let e=t.d.length,n=(r,a)=>{let o=Math.floor(a),l=a-o,c=d=>r[oe(d,0,e-1)],h=c(o-1),f=c(o),u=c(o+1),_=c(o+2);return .5*(2*f+(u-h)*l+(2*h-5*f+4*u-_)*l*l+(3*f-h-3*u+_)*l*l*l)},s=iu(i,r=>oe(n(t.d,r/i.length*(e-1)),-An+1.6,An-1.6),1);for(let r=0;r<i.N;r++)s.vm[r]*=oe(n(t.v,i.pts[r].s/i.length*(e-1)),.7,1.4);return r=>{let a=pc(i,r,s);a.gas*=t.gas;for(let o of t.der)r.s>o.s&&r.s<o.s+o.l&&(a.brake=r.s<o.s+o.f?1:0,a.gas=t.gas,a.steer=o.st*o.sg);return a}}var ns=i=>new I(i[0],i[1],i[2]),Cs=-5,t0=7,ne=()=>(t0=t0*16807%2147483647)/2147483647;function ts(i,t,e,n=1,s=1){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new li(r);return a.wrapS=a.wrapT=xs,a.repeat.set(n,s),a.colorSpace=Ve,a.anisotropy=16,a}var Ox=(i,t,e,n,s)=>{for(let r=0;r<n;r++)i.fillStyle=`rgba(${ne()<.5?"0,0,0":"255,255,255"},${ne()*s})`,i.fillRect(ne()*t,ne()*e,2,2)},Bx=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*nz(p);p*=2.03;a*=.5;}return v;}`,i0=new I(-.45,.42,.55).normalize();function e0(){return new Jt(new or(2600,48,24),new _e({side:qe,depthWrite:!1,fog:!1,uniforms:{sun:{value:i0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 sun;varying vec3 d;${Bx}
    void main(){vec3 n=normalize(d);float h=max(n.y,0.);
    vec3 c=mix(vec3(1.0,.62,.34),vec3(.30,.55,.92),smoothstep(0.,.28,h));c=mix(c,vec3(.06,.17,.48),smoothstep(.25,.9,h));
    float s=max(dot(n,sun),0.);c+=vec3(1.,.72,.4)*pow(s,8.)*.35+vec3(1.,.9,.7)*pow(s,900.)*9.;
    float cl=fbm(n.xz/(h+.12)*1.7);cl=smoothstep(.5,.82,cl)*smoothstep(.02,.14,h);
    c=mix(c,vec3(1.,.86,.74)+vec3(.3,.15,0.)*pow(s,4.),cl*.85);
    if(n.y<0.)c=mix(vec3(1.0,.62,.34),vec3(.30,.17,.10),min(1.,-n.y*5.));
    gl_FragColor=vec4(c,1.);}`}))}function ji(i,t,e,n,{vlen:s=12,color:r,skip:a}={}){let o=[],l=[],c=[],h=[],f=i.N;for(let d=0;d<=f;d++){let x=i.pts[d%f],p=d===f?i.length:x.s;for(let[m,[v,S]]of[t,e].entries())if(o.push(x.p[0]+x.r[0]*v+x.up[0]*S,x.p[1]+x.r[1]*v+x.up[1]*S,x.p[2]+x.r[2]*v+x.up[2]*S),l.push(m,p/s),r){let y=r(p);c.push(y.r,y.g,y.b)}}for(let d=0;d<f;d++){if(i.pts[d].gap||a&&a(i.pts[d]))continue;let x=d*2;h.push(x,x+1,x+2,x+1,x+3,x+2)}let u=new ge;u.setAttribute("position",new qt(o,3)),u.setAttribute("uv",new qt(l,2)),r&&u.setAttribute("color",new qt(c,3)),u.setIndex(h),u.computeVertexNormals();let _=new Jt(u,n);return _.receiveShadow=!0,_}function zx(i,t){let e=document.createElement("canvas"),n=i.image;e.width=n.height,e.height=n.width;let s=e.getContext("2d");t>0?(s.translate(0,e.height),s.rotate(-Math.PI/2)):(s.translate(e.width,0),s.rotate(Math.PI/2),s.translate(0,e.width),s.scale(1,-1)),s.drawImage(n,0,0);let r=new li(e);return r.wrapS=r.wrapT=xs,r.colorSpace=Ve,r.anisotropy=16,r}var es=i=>new hn({side:Me,...i}),au=(i,t)=>new Ge({color:new Mt(i).multiplyScalar(t),side:Me,toneMapped:!1});function kx(i,t){let e=ts(1024,1024,(d,x,p)=>{d.fillStyle="#3a3c42",d.fillRect(0,0,x,p);for(let S=0;S<90;S++){let y=ne()*x,b=ne()*p,M=40+ne()*160;for(let g of[-p,0,p]){let E=d.createRadialGradient(y,b+g,0,y,b+g,M);E.addColorStop(0,ne()<.5?"rgba(20,20,26,.16)":"rgba(120,118,112,.10)"),E.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=E,d.fillRect(y-M,b+g-M,M*2,M*2)}}let m=d.getImageData(0,0,x,p),v=m.data;for(let S=0;S<v.length;S+=4){let y=(ne()-.5)*26+(ne()<.02?22:0);v[S]+=y,v[S+1]+=y,v[S+2]+=y}d.putImageData(m,0,0);for(let[S,y,b]of[[.3,.1,.3],[.42,.07,.34],[.58,.07,.34],[.7,.1,.3]]){let M=d.createLinearGradient((S-y)*x,0,(S+y)*x,0);M.addColorStop(0,"rgba(0,0,0,0)"),M.addColorStop(.5,`rgba(6,6,10,${b})`),M.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=M,d.fillRect((S-y)*x,0,2*y*x,p)}d.strokeStyle="rgba(8,8,12,.55)",d.lineWidth=3,d.beginPath(),d.moveTo(0,p*.5),d.lineTo(x,p*.5),d.stroke(),d.strokeStyle="rgba(160,160,165,.16)",d.lineWidth=2,d.beginPath(),d.moveTo(0,p*.5+3),d.lineTo(x,p*.5+3),d.stroke(),d.fillStyle="#e9ecf0",d.fillRect(50,0,13,p),d.fillRect(x-63,0,13,p),d.fillStyle="rgba(233,236,240,.9)",d.fillRect(x/2-5,0,10,p*.25),d.fillRect(x/2-5,p*.5,10,p*.25)}),n=es({map:e,roughness:.74,metalness:0,envMapIntensity:.55});i.add(ji(t,[-10.5,0],[10.5,0],n,{vlen:24}));let s=ts(2048,256,(d,x,p)=>{d.fillStyle="#dfe3ea",d.fillRect(0,0,x,p);let m=16;for(let S=0;S<m;S++){let y=S*x/m;S%4===2?(d.fillStyle="#c3142b",d.fillRect(y,0,x/m,p)):S%4===0&&(d.fillStyle="#1b2740",d.fillRect(y,0,x/m,p)),d.fillStyle="rgba(0,0,0,.5)",d.fillRect(y,0,4,p),d.fillStyle="rgba(255,255,255,.35)",d.fillRect(y+4,0,2,p)}let v=d.createLinearGradient(0,0,0,p);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(.62,"rgba(20,14,10,.05)"),v.addColorStop(1,"rgba(24,16,12,.6)"),d.fillStyle=v,d.fillRect(0,0,x,p),d.fillStyle="#1b2740",d.font='italic 900 118px "Arial Black",Arial,sans-serif',d.textAlign="center",d.textBaseline="middle";for(let S of[1.5,9.5])d.fillText("\u25E2\u25E2\u25E2",S*x/m,p*.46);d.fillStyle="#fff"}),r=es({color:3752013,roughness:.45,metalness:.8});i.add(ji(t,[-10.5-1,-1.3],[10.5+1,-1.3],r));let a=ts(128,128,(d,x,p)=>{d.clearRect(0,0,x,p),d.strokeStyle="#cfd8e6",d.lineWidth=7,d.beginPath(),d.moveTo(0,0),d.lineTo(x,p),d.moveTo(x,0),d.lineTo(0,p),d.stroke(),d.fillStyle="#ffb21a",d.fillRect(0,0,10,p)}),o=new Ge({map:a,transparent:!0,opacity:.5,side:Me,depthWrite:!1});a.repeat.set(5,1);for(let d of[-1,1])for(let[x,p,m]of[[1.1,7.6,o],[7.5,7.75,r]]){let v=[],S=[],y=[],b=0;t.pts.forEach((g,E)=>{if(!g.malla)return;let C=t.pts[(E+1)%t.N];for(let[A,D,O,L]of[[g,x,0,g.s],[g,p,1,g.s],[C,x,0,g.s+g.len],[C,p,1,g.s+g.len]]){let z=d*(10.5+.33);v.push(A.p[0]+A.r[0]*z+A.up[0]*D,A.p[1]+A.r[1]*z+A.up[1]*D,A.p[2]+A.r[2]*z+A.up[2]*D),S.push(O,L/1.5)}y.push(b,b+1,b+2,b+1,b+3,b+2),b+=4});let M=new ge;M.setAttribute("position",new qt(v,3)),M.setAttribute("uv",new qt(S,2)),M.setIndex(y),M.computeVertexNormals(),i.add(new Jt(M,m))}for(let d of[-1,1]){i.add(ji(t,[d*(10.5+1),-1.3],[d*(10.5+.7),.15],r));let x=ts(64,128,v=>{v.fillStyle="#d8232a",v.fillRect(0,0,64,64),v.fillStyle="#f4f4f4",v.fillRect(0,64,64,64)});i.add(ji(t,[d*(10.5-.9),.04],[d*10.5,.06],es({map:x,roughness:.5}),{vlen:6})),i.add(ji(t,[d*(10.5+.35),1.15],[d*10.5,0],es({map:zx(s,d),roughness:.42,metalness:.25}),{vlen:32})),i.add(ji(t,[d*(10.5+.35),1.15],[d*(10.5+.7),.15],r));let p=new Mt(d<0?54783:16734740),m=new Mt(d<0?10112511:16761856);i.add(ji(t,[d*(10.5+.27),1],[d*(10.5+.4),1.34],new Ge({vertexColors:!0,side:Me,toneMapped:!1}),{color:v=>p.clone().lerp(m,.5+.5*Math.sin(v/t.length*Math.PI*6)).multiplyScalar(1.25)}))}let l=ts(256,256,d=>{d.clearRect(0,0,256,256),d.strokeStyle="#fff",d.lineWidth=34;for(let x of[60,180])d.beginPath(),d.moveTo(30,x-30),d.lineTo(128,x+45),d.lineTo(226,x-30),d.stroke()}),c=new Ge({map:l,color:new Mt(1238720).multiplyScalar(1.02),opacity:.9,transparent:!0,depthWrite:!1,side:Me,toneMapped:!1});i.add(ji(t,[-5,.09],[5,.09],c,{vlen:9,skip:d=>!d.boost}));let h=new Wi(1.1,1.5,1,12);h.translate(0,.5,0);let f=t.pts.filter((d,x)=>x%22===0&&!d.gap&&!d.loop&&d.p[1]-Cs>3&&d.up[1]>.8),u=new Vi(h,es({color:9146265,roughness:.7,metalness:.3}),f.length),_=new Qt;return f.forEach((d,x)=>{_.makeScale(1,d.p[1]-Cs-1.4,1),_.setPosition(d.p[0],Cs,d.p[2]),u.setMatrixAt(x,_)}),u.castShadow=!0,i.add(u),c}function Hx(i,t){let e=ts(256,256,(f,u,_)=>{f.fillStyle="#10131a",f.fillRect(0,0,u,_),f.strokeStyle="#ffd21a",f.lineWidth=46,f.lineJoin="miter";for(let d of[70,156])f.beginPath(),f.moveTo(d-26,34),f.lineTo(d+48,128),f.lineTo(d-26,222),f.stroke();f.strokeStyle="#ffd21a",f.lineWidth=8,f.strokeRect(6,6,u-12,_-12)}),n=[],s=-99;for(let f of t.pts)Math.abs(f.kr)<1/92||f.loop||f.s-s<11||(s=f.s,n.push(f));let r=new Xn(3,3),a=new hn({map:e,roughness:.5,emissive:16777215,emissiveMap:e,emissiveIntensity:.55,side:ci}),o=es({color:2304310,metalness:.8,roughness:.4}),l=new Vi(r,a,n.length),c=new Vi(new bn(3.1,3.1,.14),o,n.length),h=new Qt;n.forEach((f,u)=>{let _=-Math.sign(f.kr),d=ns(f.up),x=ns(f.r),p=ns(f.t),m=ns(f.p).addScaledVector(x,_*(10.5+1.5)).addScaledVector(d,2.9),v=p.clone().negate().addScaledVector(x,-_*.75).normalize(),S=new I().crossVectors(d,v).normalize(),y=Math.sign(S.dot(x))*-_;h.makeBasis(y>0?S:S.clone().negate(),y>0?d:d.clone().negate(),v).setPosition(m),l.setMatrixAt(u,h),h.makeBasis(S,d,v).setPosition(m.clone().addScaledVector(v,-.09)),c.setMatrixAt(u,h)}),c.castShadow=!0,i.add(l,c)}function s0(i){return new Qt().makeBasis(ns(i.r),ns(i.up),ns(i.t).negate()).setPosition(ns(i.p))}function Vx(i,t){return ts(1024,160,(e,n,s)=>{e.fillStyle=t,e.fillRect(0,0,n,s);for(let r=0;r<8;r++)for(let a=0;a<4;a++)(r+a)%2&&(e.fillStyle="#fff",e.fillRect(r*20,a*40,20,40),e.fillRect(n-160+r*20,a*40,20,40));e.fillStyle="#fff",e.font="italic 900 104px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,n/2,s/2+6)})}function su(i,t,e,n,s){let r=new Ie,a=es({color:2304310,metalness:.85,roughness:.35});for(let c of[-1,1]){let h=new Jt(new bn(1.2,10,1.2),a);h.position.set(c*(10.5+1.6),4,0),h.castShadow=!0,r.add(h);let f=new Jt(new bn(.28,9,.28),au(e,2.6));f.position.set(c*(10.5+.9),4.3,.65),r.add(f)}let o=new Jt(new bn(10.5*2+4.4,2.6,1.3),a);o.position.y=10,o.castShadow=!0,r.add(o);let l=new Jt(new bn(10.5*2+2,.28,.28),au(e,2.6));if(l.position.set(0,8.55,.65),r.add(l),n){let c=new Jt(new Xn(10.5*1.7,10.5*1.7*160/1024),new Ge({map:Vx(n,s),toneMapped:!1}));c.position.set(0,10,.68),r.add(c)}r.applyMatrix4(s0(t)),i.add(r)}function Gx(i,t,e){let n=new Ie;n.add(new Jt(new lr(10.5+2.5,.55,10,48,Math.PI),es({color:2435896,metalness:.85,roughness:.3})));let s=new Jt(new lr(10.5+1.9,.16,8,48,Math.PI),au(e,1.45));n.add(s),n.applyMatrix4(s0(t)),i.add(n)}function ru(i,t,e){return Math.sin(i*2.1+e*1.3)*.5+Math.sin(e*3.7-t*2.2)*.3+Math.sin(i*5.3+t*4.1)*.2}function n0(i,t){let e=new Wi(i*.72,i,t,40,22),n=e.attributes.position,s=[],r=[8007453,11094058,13068346,9386532,14257234,11818031].map(l=>new Mt(l)),a=ne()*10;for(let l=0;l<n.count;l++){let c=n.getX(l),h=n.getY(l),f=n.getZ(l),u=Math.atan2(f,c),_=h/t+.5,d=1+.2*ru(Math.cos(u)*2+a,_*1.2,Math.sin(u)*2)+.07*ru(Math.cos(u)*9,_*6+a,Math.sin(u)*9)+.09*(Math.floor(_*6)%2);n.setX(l,c*d),n.setZ(l,f*d);let x=r[Math.floor((_*9+a+.35*ru(u,_*3,a))%r.length)]||r[0];s.push(x.r,x.g,x.b)}e.setAttribute("color",new qt(s,3));let o=e.toNonIndexed();return o.computeVertexNormals(),o}function Wx(i,t){let e=ts(512,512,(p,m,v)=>{p.fillStyle="#b9693c",p.fillRect(0,0,m,v);for(let S=0;S<260;S++){let y=ne()*m,b=ne()*v,M=10+ne()*60,g=p.createRadialGradient(y,b,0,y,b,M);g.addColorStop(0,ne()<.5?"rgba(120,56,30,.35)":"rgba(236,166,100,.35)"),g.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=g,p.fillRect(y-M,b-M,M*2,M*2)}Ox(p,m,v,22e3,.16)},60,60),n=new Jt(new Xn(6e3,6e3),new hn({map:e,roughness:1}));n.rotation.x=-Math.PI/2,n.position.y=Cs,n.receiveShadow=!0,i.add(n);let s=t.pts.map(p=>p.p[0]),r=t.pts.map(p=>p.p[2]),a=(Math.min(...s)+Math.max(...s))/2,o=(Math.min(...r)+Math.max(...r))/2,l=(p,m,v)=>t.pts.every((S,y)=>y%6||Math.hypot(S.p[0]-p,S.p[2]-m)>v),c=new hn({vertexColors:!0,roughness:.95,flatShading:!0}),h=0;for(let p=0;p<900&&h<70;p++){let m=a+(ne()-.5)*1700,v=o+(ne()-.5)*1700,S=14+ne()*34,y=18+ne()*80;if(!l(m,v,S*1.45+22))continue;let b=new Jt(n0(S,y),c);b.position.set(m,Cs+y/2-1,v),b.rotation.y=ne()*6,b.castShadow=b.receiveShadow=!0,i.add(b),h++}for(let p=0;p<36;p++){let m=p/36*Math.PI*2,v=1500+ne()*300,S=120+ne()*220,y=new Jt(n0(90+ne()*130,S),c);y.position.set(a+Math.cos(m)*v,Cs+S/2-3,o+Math.sin(m)*v),i.add(y)}let f=new Vi(new la(1,0),new hn({color:9258282,roughness:1,flatShading:!0}),1200),u=new Qt,_=new Xe,d=new Wn;for(let p=0,m=0;m<1200&&p<5e3;p++){let v=a+(ne()-.5)*1100,S=o+(ne()-.5)*1100;if(!l(v,S,16))continue;let y=.4+Math.pow(ne(),3)*5;u.compose(new I(v,Cs+y*.3,S),_.setFromEuler(d.set(ne()*3,ne()*3,ne()*3)),new I(y,y*.7,y)),f.setMatrixAt(m++,u)}f.castShadow=!0,i.add(f);let x=[16727406,16761856,1692671,9240366,11561983];for(let p=0;p<9;p++){let m=new Ie,v=x[p%x.length],S=new Jt(new or(11,24,18),new hn({color:v,roughness:.4,emissive:v,emissiveIntensity:.15}));S.scale.y=1.2,m.add(S);let y=new Jt(new bn(3.5,3,3.5),new hn({color:5913122}));y.position.y=-18,m.add(y),m.position.set(a+(ne()-.5)*900,90+ne()*90,o+(ne()-.5)*900),i.add(m)}}function r0(i,t){let e=new ir,n=e0();e.add(n);let s=new mr(i),r=new ir;r.add(e0()),e.environment=s.fromScene(r,0,1,4e3).texture,s.dispose(),e.fog=new Jr(15178346,320,2300),e.add(new fa(11127039,9062954,.85));let a=new ma(16767406,2.7);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-4e-4,a.shadow.normalBias=.05,Object.assign(a.shadow.camera,{left:-70,right:70,top:70,bottom:-70,near:1,far:420}),e.add(a,a.target);let o=kx(e,t);Hx(e,t),Wx(e,t),su(e,Un(t,8),16777215,"CARRERITAS","#c4162a"),su(e,Un(t,t.length/3),1692671,"CONTROL 1","#0d5c8c"),su(e,Un(t,t.length*2/3),16761856,"CONTROL 2","#8a5a00");let l=[54783,16723320,16761856,9240366];for(let h=140,f=0;h<t.length-60;h+=95,f++){let u=Un(t,h);!u.gap&&!u.loop&&Math.abs(h-t.length/3)>50&&Math.abs(h-t.length*2/3)>50&&Gx(e,u,l[f%4])}return{scene:e,sun:a,update:(h,f)=>{o.map.offset.y=h*2.2%1,n.position.copy(f),a.target.position.copy(f),a.position.copy(f).addScaledVector(i0,200)}}}var Sr=.46,za=.375,o0=-.086,l0=[[.975,1.486,.3],[-.975,1.486,.3],[.955,-1.314,.37],[-.955,-1.314,.37]],Mr;function c0(){if(Mr)return Mr;Mr={};let i=window.COCHE,t=Uint8Array.from(atob(i.d),e=>e.charCodeAt(0)).buffer;for(let e in i.c){let n=i.c[e],s=new ge,r=new ta(new Int8Array(t,n.n,n.v*4),4),a=new Int16Array(t,n.p,n.v*3),o=new Float32Array(n.v*3);for(let l=0;l<o.length;l++)o[l]=a[l]/32767*i.e;s.setAttribute("position",new pe(o,3)),s.setAttribute("normal",new sr(r,3,0,!0)),s.setAttribute("ao",new sr(r,1,3,!0)),n.u!==void 0&&s.setAttribute("uv",new pe(new Float32Array(t,n.u,n.v*2),2)),s.setIndex(new pe(n.b===2?new Uint16Array(t,n.x,n.i):new Uint32Array(t,n.x,n.i),1)),Mr[e]=s}for(let e of[.3,.37]){let n=za,s=[[.262,-e/2+.02],[.275,-e/2+.004],[.31,-e/2-.004],[.345,-e/2+.006],[.365,-e/2+.028],[n,-e/2+.065],[n,0],[n,e/2-.065],[.365,e/2-.028],[.345,e/2-.006],[.31,e/2+.004],[.275,e/2-.004],[.262,e/2-.02]].map(a=>new Et(...a)),r=new ca(s,44);r.rotateZ(-Math.PI/2),r.setAttribute("ao",new pe(new Float32Array(r.attributes.position.count).fill(1),1)),Mr["goma"+e]=r}return Mr}function fn(i,t="",e="",n={}){return i.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float ao;varying float vAo;varying vec3 vP;varying vec3 vNo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAo=ao;vP=position;vNo=normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vAo;varying vec3 vP;varying vec3 vNo;
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <aomap_fragment>",`float oA=clamp(vAo,0.,1.);reflectedLight.indirectDiffuse*=oA;reflectedLight.indirectSpecular*=mix(oA,1.,.12);reflectedLight.directDiffuse*=mix(1.,oA,.35);
      #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect*=smoothstep(.05,.75,oA);
      #endif`)},i.customProgramCacheKey=()=>"ao"+t.length+"_"+e.length+e.slice(0,40),i}var Xx="uniform vec3 uAc;float ln(float d){return clamp(.5-d/max(fwidth(d),1e-5),0.,1.);}",qx=`{float a=abs(vP.x),fr=ln(abs(a-.21)-.10)*smoothstep(.62,.66,vP.y)*step(.12,vNo.y+step(vP.z,-1.5)*.4);
 float t=vP.z*.86+vP.y*.62,lat=smoothstep(.55,.62,abs(vNo.x)),z=(t+.98)/.17,b=ln(abs(fract(z)-.5)-.27)*step(0.,z)*step(z,3.)*ln(vP.y-.885);
 float k=max(fr,lat*b);diffuseColor.rgb=mix(diffuseColor.rgb,uAc,k);}`,a0="{vec2 q=(abs(vNo.y)>.6?vP.xz:abs(vNo.x)>.6?vP.zy:vP.xy)*115.;float w=max(fwidth(q.x),fwidth(q.y));vec2 c=floor(q);float h=mod(c.x+c.y,4.)<2.?fract(q.x):fract(q.y);diffuseColor.rgb*=1.+(smoothstep(0.,.5,h)*smoothstep(1.,.5,h)*2.2-.6)*(1.-smoothstep(.35,.9,w));}",Yx="{vec2 q=vP.xy*46.;q.x*=1.1547;q.y+=mod(floor(q.x),2.)*.5;q=abs(fract(q)-.5);float e=abs(max(q.x*1.5+q.y,q.y*2.)-1.);diffuseColor.rgb*=mix(.35,1.6,1.-smoothstep(.0,.22,e));}";function ou(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new li(n);return r.colorSpace=Ve,r.anisotropy=8,r}var Ba=(i,t)=>new Ge({color:new Mt(i).multiplyScalar(t),toneMapped:!1});function h0(){let i=c0(),t=new Ie,e=new Ie;e.position.set(0,-Sr,o0),t.add(e);let n={value:new Mt(1,1,1)},s=x=>new hn(x),r=x=>new ha(x),a={pintura:fn(r({color:14684202,metalness:.55,roughness:.3,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.15}),Xx,qx,{uAc:n}),negro:fn(r({color:723983,metalness:.3,roughness:.4,clearcoat:.9,clearcoatRoughness:.12}),"",a0),carbono:fn(r({color:1382172,metalness:.4,roughness:.42,clearcoat:.9,clearcoatRoughness:.1,side:Me}),"",a0),mate:fn(s({color:526603,metalness:.2,roughness:.72,side:Me})),cristal:fn(r({color:197895,metalness:0,roughness:.03,clearcoat:1,clearcoatRoughness:0,envMapIntensity:1.5,side:Me})),acento:fn(r({color:16777215,metalness:.1,roughness:.35,clearcoat:1,clearcoatRoughness:.06,side:Me})),metal:fn(s({color:11901574,metalness:1,roughness:.28,side:Me})),panel:fn(r({color:658190,metalness:.2,roughness:.35,clearcoat:1,clearcoatRoughness:.08}),"",Yx),luz:Ba(16717320,1.6),luz2:Ba(16722448,.12),piloto:Ba(16717320,1.2),faro:Ba(14674687,4),fuego:Ba(16742944,0),llanta:fn(s({color:10133933,metalness:1,roughness:.27})),llanta2:fn(s({color:15988218,metalness:1,roughness:.16})),disco:fn(s({color:9146262,metalness:1,roughness:.45,emissive:16730640,emissiveIntensity:0})),pinza:fn(r({color:16761856,metalness:.1,roughness:.35,clearcoat:1}))};a.rotulo=new Ge({transparent:!0,depthWrite:!1,toneMapped:!1,map:ou(1024,152,(x,p,m)=>{x.clearRect(0,0,p,m),x.fillStyle="#fff",x.font='italic 900 132px "Arial Black",Arial,sans-serif',x.textAlign="center",x.textBaseline="middle",x.fillText("CARRERITAS",p/2,m/2+8,p-20)})}),a.dorsal=fn(r({transparent:!0,roughness:.4,clearcoat:1,clearcoatRoughness:.06,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}));let o=(x,p=e)=>{let m=new Jt(i[x],a[x]);return m.castShadow=/pintura|negro|carbono|acento|cristal|mate/.test(x),m.receiveShadow=!/luz|faro|fuego|piloto|rotulo/.test(x),p.add(m),m};for(let x of["pintura","negro","mate","cristal","carbono","acento","metal","panel","luz","luz2","piloto","faro","fuego","rotulo","dorsal"])o(x);let l=ou(512,128,(x,p,m)=>{x.fillStyle="#121316",x.fillRect(0,0,p,m)}),c=fn(s({color:1381914,roughness:.82,metalness:0}),"uniform vec3 uAc;uniform float uGiro;",`{float r=length(vP.yz),x=abs(vP.x),e=1.-smoothstep(.0,.0015+fwidth(r),abs(r-.326)-.0065);diffuseColor.rgb=mix(diffuseColor.rgb,uAc,e*step(.12,x)*.95);
   if(r>.36){float s=1.-smoothstep(.0,.004+fwidth(x),abs(mod(x,.075)-.0375)-.004);diffuseColor.rgb*=1.-.7*s*step(x,.13);}}`,{uAc:{value:new Mt(1,.75,0)}});l.dispose();let h=l0.map(([x,p,m])=>{let v=new Ie;v.position.set(x,za,p),e.add(v);let S=new Ie;x<0&&(S.rotation.y=Math.PI),v.add(S);let y=new Ie;S.add(y);let b=new Jt(i["goma"+m],c);b.castShadow=b.receiveShadow=!0,y.add(b);let M=new Ie;M.scale.set(m/.29,.92,.92),y.add(M),o("llanta",M).castShadow=!1,o("llanta2",M).castShadow=!1,o("disco",M);let g=new Ie;return g.scale.copy(M.scale),S.add(g),o("pinza",g),{piv:v,gira:y,s:Math.sign(x),x,z:p}}),f=new _e({transparent:!0,depthWrite:!1,blending:Ei,side:Me,toneMapped:!1,uniforms:{k:{value:0},t:{value:0}},vertexShader:"varying vec2 v;uniform float k,t;void main(){v=uv;vec3 p=position;p.xy*=1.+.25*sin(t*70.+p.z*9.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;uniform float k;void main(){float a=pow(clamp(1.-v.y,0.,1.),1.4);vec3 c=mix(vec3(1.,.32,.05),vec3(.25,.55,1.),smoothstep(.35,0.,v.y));gl_FragColor=vec4(c*a*k*3.2,1.);}"}),u=[-1,1].map(x=>{let p=new Wi(.012,.062,1,14,8,!0);p.translate(0,.5,0),p.rotateX(-Math.PI/2);let m=new Jt(p,f);return m.position.set(x*.115,.405,-2.06),m.visible=!1,e.add(m),m}),_,d={root:t,body:e,ruedas:h,M:a,viste(x,p,m){let v=new Mt(x),S=.3*v.r+.59*v.g+.11*v.b,y=m?new Mt(m):S>.42?new Mt(789777):new Mt(16777215);a.pintura.color.copy(v),n.value.copy(y),a.acento.color.copy(y),_?.dispose(),_=ou(256,256,(b,M,g)=>{b.clearRect(0,0,M,g),b.fillStyle="#fff",b.beginPath(),b.arc(128,128,122,0,7),b.fill(),b.lineWidth=10,b.strokeStyle="#111",b.beginPath(),b.arc(128,128,110,0,7),b.stroke(),b.fillStyle="#111",b.font='italic 900 150px "Arial Black",Arial,sans-serif',b.textAlign="center",b.textBaseline="middle",b.fillText(String(p),124,138,190)}),a.dorsal.map=_,a.dorsal.needsUpdate=!0},calor:0,giroR:[0,0,0,0],mueve(x,p,m){let v=0;for(let b=0;b<4;b++){let M=(x.comp[b]??.06)-.06,g=Math.max(-.075,Math.min(.045,M));v+=(M-g)/4,h[b].piv.position.y=za+g}e.position.y=-Sr+Math.max(-.02,Math.min(.12,v));for(let b=0;b<4;b++){let M=h[b],g=b<2?x.vel:x.brake>.3&&x.dr>.4?x.vel*.25:x.vel*(1+(x.dr||0)*.5);this.giroR[b]=(this.giroR[b]+g*p/za)%6.28318,M.gira.rotation.x=this.giroR[b]*M.s,b<2&&(M.piv.rotation.y=-x.delta)}this.calor=Math.max(0,Math.min(1,this.calor+(x.brake*Math.min(1,x.vel/40)*1.6-.55)*p)),a.disco.emissiveIntensity=this.calor*this.calor*5;let S=x.brake>.1?1:0;a.luz.color.setRGB(1,.07,.03).multiplyScalar(1.3+S*4.2),a.luz2.color.setRGB(1,.1,.05).multiplyScalar(.1+S*3.4),a.piloto.color.setRGB(1,.07,.03).multiplyScalar(.7+S*3);let y=x.boost||0;f.uniforms.k.value=y,f.uniforms.t.value=m,u.forEach(b=>{b.visible=y>.02,b.scale.set(1,1,(.35+.75*y)*(1+.22*Math.sin(m*91+b.position.x*9)))}),a.fuego.color.setRGB(1,.4,.1).multiplyScalar(y*5)}};return d.viste("#e0102a",1),d}function u0(){let i=c0(),t=new Ie,e=new Ie;e.position.set(0,-Sr,o0),t.add(e);let n=new _e({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{c:{value:new Mt(.35,.85,1.2)},a:{value:1}},vertexShader:"varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=pow(1.-abs(dot(n,normalize(p.xyz))),1.6);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float f;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c*(.35+1.5*f),(.10+.62*f)*a);}"}),s=new Ge({colorWrite:!1}),r=(a,o,l,c)=>[s,n].forEach((h,f)=>{let u=new Jt(a,h);u.renderOrder=8+f,o!==void 0&&u.position.set(o,za,l),e.add(u)});for(let a of["pintura","negro","cristal","carbono","acento"])r(i[a]);for(let[a,o,l]of l0)r(i["goma"+l],a,o);return{root:t,mat:n}}function d0(i){let e=new Float32Array(1260),n=new Float32Array(420*4),s=new Float32Array(420*3),r=Array.from({length:420},()=>({v:0,vida:1,p:new I,d:new I,s0:1,s1:3,a:.5,r:0})),a=0,o=new ge;o.setAttribute("position",new pe(e,3).setUsage(Ri)),o.setAttribute("dat",new pe(n,4).setUsage(Ri)),o.setAttribute("col",new pe(s,3).setUsage(Ri)),o.boundingSphere=new Nn(new I,1e9);let l=new _e({transparent:!0,depthWrite:!1,uniforms:{alto:{value:800},tope:{value:512}},vertexShader:"attribute vec4 dat;attribute vec3 col;varying float a,r,z;varying vec3 c;uniform float alto,tope;void main(){vec4 p=modelViewMatrix*vec4(position,1.);a=dat.y*smoothstep(1.2,4.5,-p.z);r=dat.z;z=dat.w;c=col;gl_Position=projectionMatrix*p;gl_PointSize=a<.004?0.:min(tope,dat.x*alto*projectionMatrix[1][1]/-p.z);}",fragmentShader:`varying float a,r,z;varying vec3 c;float h(vec2 p){p=fract(p*vec2(123.3,456.2));p+=dot(p,p+45.3);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec2 q=gl_PointCoord-.5;float s=sin(r),k=cos(r);q=mat2(k,s,-s,k)*q;float l=length(q),f=n(q*5.+z)*.6+n(q*11.+z)*.4,x=smoothstep(.5,.12,l+(f-.5)*.32);if(x*a<.004)discard;vec3 o=c*(.72+.5*f-q.y*.35);gl_FragColor=vec4(o,x*a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),c=new sa(o,l);c.renderOrder=6,c.frustumCulled=!1,i.add(c);let h=(F,X,k,Y,B,H,j)=>{let st=r[a];st.p.copy(F),st.d.copy(X),st.s0=k,st.s1=Y,st.vida=B,st.v=B,st.a=H,st.r=Math.random()*6.3,st.g=(Math.random()-.5)*1.4,s.set(j,a*3),n[a*4+3]=Math.random()*40,a=(a+1)%420},f=260,u=new Float32Array(f*6),_=new Float32Array(f*6),d=Array.from({length:f},()=>({v:0,vida:1,p:new I,d:new I})),x=0,p=new ge;p.setAttribute("position",new pe(u,3).setUsage(Ri)),p.setAttribute("color",new pe(_,3).setUsage(Ri)),p.boundingSphere=o.boundingSphere;let m=new ia(p,new ar({vertexColors:!0,transparent:!0,blending:Ei,depthWrite:!1,toneMapped:!1}));m.frustumCulled=!1,m.renderOrder=7,i.add(m);let v=520,S=new Float32Array(v*4*3*4),y=new Float32Array(v*4*4),b=new Uint32Array(v*6*4),M=[0,1,2,3].map(F=>({n:0,on:!1,ult:null,base:F*v}));for(let F=0;F<v*4;F++)b.set([F*4,F*4+1,F*4+2,F*4+1,F*4+3,F*4+2],F*6);let g=new ge;g.setAttribute("position",new pe(S,3).setUsage(Ri)),g.setAttribute("al",new pe(y,1).setUsage(Ri)),g.setIndex(new pe(b,1)),g.boundingSphere=o.boundingSphere;let E=new Jt(g,new _e({transparent:!0,depthWrite:!1,side:Me,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.016,a);}"}));E.frustumCulled=!1,E.renderOrder=2,i.add(E);let C=document.createElement("canvas");C.width=64,C.height=128;{let F=C.getContext("2d"),X=F.createImageData(64,128);for(let k=0;k<128;k++)for(let Y=0;Y<64;Y++){let B=Math.abs(Y-31.5)/32,H=Math.abs(k-63.5)/64,j=Math.max(0,1-Math.pow(Math.pow(B/.82,4)+Math.pow(H/.86,5),.55));X.data[(k*64+Y)*4+3]=255*Math.min(1,j*1.7)*.82}F.putImageData(X,0,0)}let A=new Jt(new Xn(2.75,5.5),new Ge({map:new li(C),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1}));A.renderOrder=3,i.add(A);let D=new I,O=new I,L=[.93,.9,.88],z=[.86,.62,.45];return{limpia(){r.forEach(F=>F.v=0),d.forEach(F=>F.v=0),y.fill(0),g.attributes.al.needsUpdate=!0,M.forEach(F=>{F.on=!1,F.ult=null})},marca(F,X,k,Y,B,H=.15){let j=M[F];if(B<.05){j.on=!1,j.ult=null;return}let st=X.clone().addScaledVector(Y,H).addScaledVector(k,.02),zt=X.clone().addScaledVector(Y,-H).addScaledVector(k,.02),$=j.ult;if(!$){j.ult=[st,zt,B];return}if($[0].distanceToSquared(st)<.5)return;if($[0].distanceToSquared(st)>60){j.ult=[st,zt,B];return}let ot=(j.base+j.n)*4;j.n=(j.n+1)%v,[$[0],$[1],st,zt].forEach((vt,At)=>{S[(ot+At)*3]=vt.x,S[(ot+At)*3+1]=vt.y,S[(ot+At)*3+2]=vt.z}),y[ot]=y[ot+1]=$[2]*.62,y[ot+2]=y[ot+3]=B*.62,j.ult=[st,zt,B],g.attributes.position.needsUpdate=g.attributes.al.needsUpdate=!0},humo(F,X,k,Y,B){D.copy(X).multiplyScalar(.16+Math.random()*.12).addScaledVector(k,.8+Math.random()*1.6),D.x+=(Math.random()-.5)*2.2,D.z+=(Math.random()-.5)*2.2,h(O.copy(F).addScaledVector(k,.18),D,.5+Math.random()*.35,2.6+Math.random()*2.4*Y,.55+Math.random()*.7,.34*Y,B?z:L)},golpe(F,X,k,Y){for(let B=0;B<16*Y;B++)D.set(Math.random()-.5,Math.random()*.25,Math.random()-.5).multiplyScalar(9*Y).addScaledVector(k,.25+Math.random()*.2).addScaledVector(X,1),h(F,D,.5,2.4+2*Y,.5+Math.random()*.5,.3,z)},chispa(F,X,k,Y){let B=Math.ceil(9*Y);for(let H=0;H<B;H++){let j=d[x];x=(x+1)%f,j.p.copy(F),j.d.copy(k).multiplyScalar(.45+Math.random()*.45),j.d.addScaledVector(X,2+Math.random()*7),j.d.y+=Math.random()*6,j.d.x+=(Math.random()-.5)*6,j.d.z+=(Math.random()-.5)*6,j.v=j.vida=.18+Math.random()*.4}},sombra(F,X,k,Y){D.crossVectors(X,k).normalize();let B=new Qt().makeBasis(D,k,X);A.quaternion.setFromRotationMatrix(B),A.position.copy(F).addScaledVector(X,.025);let H=Math.max(0,1-Y/5);A.material.opacity=H*H,A.visible=H>.02,A.scale.setScalar(1+Y*.12)},paso(F,X){l.uniforms.alto.value=X*.5,l.uniforms.tope.value=X*.6;let k=!1;for(let B=0;B<420;B++){let H=r[B];if(H.v<=0){n[B*4+1]&&(n[B*4+1]=0,k=!0);continue}k=!0,H.v-=F;let j=1-Math.max(0,H.v)/H.vida,st=Math.exp(-2.4*F);H.d.multiplyScalar(st),H.d.y+=.9*F,H.p.addScaledVector(H.d,F),H.r+=H.g*F,e[B*3]=H.p.x,e[B*3+1]=H.p.y,e[B*3+2]=H.p.z,n[B*4]=H.s0+(H.s1-H.s0)*Math.sqrt(j),n[B*4+1]=H.v>0?H.a*Math.min(1,j*7)*(1-j)*(1-j*.3):0,n[B*4+2]=H.r}k&&(o.attributes.position.needsUpdate=o.attributes.dat.needsUpdate=o.attributes.col.needsUpdate=!0),c.visible=k;let Y=!1;for(let B=0;B<f;B++){let H=d[B];if(H.v<=0){_.fill(0,B*6,B*6+6);continue}Y=!0,H.v-=F,H.d.y-=22*F,H.p.addScaledVector(H.d,F);let j=Math.max(0,H.v/H.vida),st=.022;u[B*6]=H.p.x,u[B*6+1]=H.p.y,u[B*6+2]=H.p.z,u[B*6+3]=H.p.x-H.d.x*st,u[B*6+4]=H.p.y-H.d.y*st,u[B*6+5]=H.p.z-H.d.z*st,_[B*6]=5*j,_[B*6+1]=2.6*j*j,_[B*6+2]=.7*j*j*j}m.visible=Y,Y&&(p.attributes.position.needsUpdate=p.attributes.color.needsUpdate=!0)}}}var gu={};W0(gu,{_estado:()=>Jx,beep:()=>Li,burst:()=>Ls,cae:()=>du,cambia:()=>fu,creditos:()=>hu,engine:()=>is,fanfare:()=>_c,golpe:()=>uu,reg:()=>Is,toggleMute:()=>mu,turbo:()=>pu,unlock:()=>Tr});var Ee,mc,ka=!1,cu,Va,gc=!1,Ht=null,$n=(i,t=mc)=>{let e=Ee.createGain();return e.gain.value=i,e.connect(t),e},p0=(i,t,e)=>{let n=Ee.createOscillator();return n.type=i,n.frequency.value=t,n.connect(e),n.start(),n},lu;function Ha(i=1){let t=Ee.createBufferSource();return t.buffer=lu,t.loop=!0,t.playbackRate.value=i,t.start(0,Math.random()),t}var Ii=(i,t,e,n)=>{let s=Ee.createBiquadFilter();return s.type=i,s.frequency.value=t,s.Q.value=e,s.connect(n),s},hu=" Neum\xE1ticos y golpes: grabaciones libres (CC0) de Landeplage y Kenney; motor sintetizado para el juego.",Is={l:null,t:0},br=(i,...t)=>Is.l?(Is.l.push([Is.t,i,...t]),!0):!1;function Tr(){if(Is.l)return;if(Ee){Ee.state!=="running"&&Ee.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Ee=new i({latencyHint:"interactive"});let t=Ee.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,t.connect(Ee.destination),mc=$n(ka?0:.8,t),lu=Ee.createBuffer(1,Ee.sampleRate*2,Ee.sampleRate);let e=lu.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let n=window.SONIDO;if(n){Va=n.i;let s=Uint8Array.from(atob(n.d),r=>r.charCodeAt(0)).buffer;new Promise((r,a)=>{Ee.decodeAudioData(s,r,a)?.then?.(r,a)}).then(r=>{cu=r,$x()}).catch(()=>{})}}var f0=(i,t)=>{let e=Ee.createBufferSource(),[n,s]=Va[i];return e.buffer=cu,e.loop=!0,e.loopStart=n,e.loopEnd=n+s,e.connect(t),e.start(0,n+Math.random()*s),e};function $x(){let i=$n(0),t=Ii("lowpass",9e3,.3,i),e=Ii("peaking",180,.8,t);e.gain.value=3,Ht={sal:i,tono:t,on:[],off:[],rpm:1300,gas:0};for(let n in Va)if(/^[ab]\d/.test(n)){let s=$n(0,e);(n[0]==="a"?Ht.on:Ht.off).push({r:+n.slice(1),g:s,s:f0(n,s)})}Ht.on.sort((n,s)=>n.r-s.r),Ht.off.sort((n,s)=>n.r-s.r),Ht.goma=$n(0),Ht.gomaF=Ii("bandpass",1300,.5,Ht.goma),Ht.gomaS=f0("goma",Ht.gomaF),Ht.gomaS.connect(Ht.goma),Ht.viento=$n(0),Ha(.5).connect(Ht.vientoF=Ii("bandpass",500,.5,Ht.viento)),Ht.muro=$n(0);{let n=Ii("bandpass",1900,.7,Ht.muro);Ha(.8).connect(n);let s=Ii("bandpass",620,2.5,Ht.muro);Ha(.33).connect(s)}Ht.rodar=$n(0),Ha(.22).connect(Ii("lowpass",260,.4,Ht.rodar)),gc=!0}var Zx=[0,28,44.5,65,95,125],Ps=(i,t,e)=>i<t?t:i>e?e:i;function is(i){if(br("engine",i)||!gc)return;let t=Ee.currentTime,e=(l,c,h=.04)=>l.setTargetAtTime(c,t,h);if(!i){e(Ht.sal.gain,0,.09);for(let l of[Ht.goma,Ht.viento,Ht.muro,Ht.rodar])e(l.gain,0,.06);return}let n=Ps(i.marcha,1,5),s=i.parado?i.gas?.62+.05*Math.sin(t*31):.05:Ps(i.v/Zx[n],0,1.12),r=1300+(i.parado||n>1?1:Ps(i.v/6,.75,1))*s*7250;i.aire&&i.gas&&(r=Math.min(8900,r*1.12)),i.marcha===1&&!i.parado&&(r=Math.max(r,i.gas?4200:1300)),Ht.rpm+=(r-Ht.rpm)*.35,Ht.gas+=((i.cambio>0?.12:i.gas)-Ht.gas)*.3,r=Ht.rpm;for(let[l,c]of[[Ht.on,Math.sqrt(Ht.gas)],[Ht.off,Math.sqrt(1-Ht.gas)*.75]])for(let h=0;h<l.length;h++){let f=l[h],u=l[h+1],_=l[h-1],d=0;r>=f.r&&(!u||r<u.r)?d=u?Math.cos((r-f.r)/(u.r-f.r)*Math.PI/2):1:r<f.r&&(!_||r>=_.r)&&(d=_?Math.sin((r-_.r)/(f.r-_.r)*Math.PI/2):1),e(f.g.gain,d*c,.025),e(f.s.playbackRate,Ps(r/f.r,.5,2),.025)}e(Ht.sal.gain,.34+.22*Ht.gas+.08*r/9e3),e(Ht.tono.frequency,3200+7e3*Ht.gas);let a=Ps(i.chirria||0,0,1);e(Ht.goma.gain,a>.12?.16+.36*a:0,.05),e(Ht.gomaS.playbackRate,.82+.16*a+.12*Ps(i.v/80,0,1),.08);let o=Ps(i.v/95,0,1.2);e(Ht.viento.gain,o*o*.3+(i.aire?.06:0),.1),e(Ht.vientoF.frequency,350+900*o,.1),e(Ht.rodar.gain,i.aire?0:o*.3,.06),e(Ht.muro.gain,i.raspa>.5&&i.v>5?.28+.25*o:0,.03)}var m0=(i,t,e=1)=>{if(!gc)return;let n=Ee.createBufferSource();n.buffer=cu,n.playbackRate.value=e,n.connect($n(t)),n.start(0,Va[i][0],Va[i][1])},uu=i=>{br("golpe",i)||(m0("golpe",.5+.7*i,1.15-.4*i),Ls(700,.18,.25*i,200))},du=i=>{br("cae",i)||(m0("golpe",.35+.6*i,.62),Ls(140,.22,.32*i,60))},fu=()=>{br("cambia")||Ls(260,.09,.16,900)},pu=()=>{if(!br("turbo")&&(Ls(420,1,.42,3600),Ee)){let i=Ee.currentTime,t=$n(0),e=p0("sawtooth",90,Ii("lowpass",900,2,t));t.gain.setValueAtTime(1e-4,i),t.gain.exponentialRampToValueAtTime(.16,i+.06),t.gain.exponentialRampToValueAtTime(.001,i+.8),e.frequency.exponentialRampToValueAtTime(320,i+.5),e.stop(i+.9)}};function Li(i=660,t=.15,e="square",n=.18,s=0){if(br("beep",i,t,e,n,s)||!Ee)return;let r=Ee.currentTime+s,a=$n(0),o=p0(e,i,a);a.gain.setValueAtTime(n,r),a.gain.exponentialRampToValueAtTime(.001,r+t),o.stop(r+t+.05)}function Ls(i,t,e,n=0){if(!Ee)return;let s=Ee.currentTime,r=$n(e),a=Ii("bandpass",i,1,r),o=Ha();n&&a.frequency.exponentialRampToValueAtTime(n,s+t),o.connect(a),r.gain.exponentialRampToValueAtTime(.001,s+t),o.stop(s+t+.05)}var _c=()=>[523,659,784,1047].forEach((i,t)=>Li(i,.35,"triangle",.25,t*.11));function mu(){return ka=!ka,mc&&(mc.gain.value=ka?0:.8),ka}var Jx=()=>({ac:Ee?.state,listo:gc,rpm:Ht?.rpm});var ss={d:[.7863757690168534,1.8016090686213495,4.8684015875895685,8.785165759388242,8.32151495915279,-.10556322677225027,-9.35950256637592,-6.091400122397837,.6698551682322443,1.8906884739966816,4.775162123901389,9.237677143741832,9.70225145749491,9.211754113493514,6.064546532303241,.5418866104779465,-3.9592418307960147,-7.630019715754431,-10.30822614309765,-6.9462133787057905,2.932412328402927,9.487405071539783,8.243547299039523,2.716770391131811,-.4890997483449113,-.5780495239415769,-1.2385054613723763,-.7737190091670574,-2.0492153575341203,-3.357188793480724,-8.836765017911722,-1.5113905162960057,6.075685137401935,8.081990892426226,-.6536073804008713,-5.280376207527462,-5.309023465958993,-.4818113851761444,1.145512907900377,2.7647967800100295,4.76812725591042,.832235094635535,-4.027153846894679,-5.422710061581137,3.37659387259999,5.502127727637896,11.13935875693397,18.588744892557784,13.701286325422204,5.7476802743396895,.6490210247438327],gas:.5,v:[1,1,1,1,1,1,1,1,1.000000000000001,1.000000000001886,1.0000000012544876,1.0000003069626129,1.0000276316506782,1.0009149761736422,1.0111416944368385,1.0497918597332883,1.0811648777311467,1.055258879122461,1.0746038117638776,1.1740093800455198,1.2636896520928544,1.3188657557601418,1.3295401436470156,1.3823397144498017,1.4047278654145108,1.2588524852237368,1.0879235793698119,1.0302180929708091,1.0733283955673936,1.120111500507991,1.0830643049983506,1.064363355196752,1.0802518540694908,1.041589032978945,.9919232580210122,1.022099439527628,1.1250405134681603,1.2159162308259517,1.2971210208273432,1.3456850465918873,1.3827042026278467,1.3439406549516193,1.380993026919894,1.4079829174362646,1.2847675583970273,1.1113644512973218,1.0234120651483405,1.037034949797621,1.1608200421540755,1.2731074422819904,1.178895317852637],der:[{s:1856.0077690877713,l:23.848061446877733,f:3.408798296149332,st:.5768805290873538,sg:1}],t:30.94,cp:[13.07,22.2],ghost:[[0,14.46,6.01,0,0,0,1],[0,14.47,6.02,0,0,0,1],[0,14.47,6.05,0,-.001,0,1],[0,14.47,6.09,-.001,-.001,0,1],[0,14.47,6.14,-.001,-.002,0,1],[-.01,14.47,6.2,-.001,-.003,0,1],[-.01,14.47,6.28,-.001,-.004,0,1],[-.01,14.47,6.36,-.001,-.005,0,1],[-.02,14.47,6.45,-.001,-.006,0,1],[-.02,14.47,6.56,-.001,-.007,0,1],[-.03,14.47,6.68,-.001,-.009,0,1],[-.04,14.47,6.8,-.001,-.01,0,1],[-.04,14.47,6.94,-.001,-.012,0,1],[-.05,14.47,7.09,-.001,-.014,0,1],[-.06,14.47,7.25,-.001,-.016,0,1],[-.07,14.47,7.42,-.001,-.017,0,1],[-.08,14.47,7.6,-.001,-.019,0,1],[-.1,14.47,7.79,-.001,-.021,0,1],[-.11,14.47,7.99,-.001,-.023,0,1],[-.12,14.47,8.21,-.001,-.024,0,1],[-.13,14.47,8.43,-.001,-.025,0,1],[-.15,14.47,8.67,-.001,-.026,0,1],[-.16,14.47,8.91,-.001,-.027,0,1],[-.17,14.47,9.17,-.001,-.028,0,1],[-.19,14.47,9.43,-.001,-.029,0,1],[-.21,14.47,9.71,-.001,-.03,0,1],[-.22,14.47,10,-.001,-.03,0,1],[-.24,14.47,10.3,-.001,-.031,0,1],[-.26,14.47,10.6,-.001,-.031,0,1],[-.28,14.47,10.92,-.001,-.032,0,.999],[-.3,14.47,11.25,-.001,-.032,0,.999],[-.32,14.47,11.59,-.001,-.032,0,.999],[-.35,14.47,11.94,-.001,-.032,0,.999],[-.37,14.47,12.3,-.001,-.032,0,.999],[-.39,14.47,12.67,-.001,-.032,0,.999],[-.42,14.47,13.06,-.001,-.032,0,.999],[-.44,14.47,13.45,-.001,-.032,0,.999],[-.47,14.47,13.85,-.001,-.032,0,.999],[-.49,14.47,14.26,-.001,-.032,0,.999],[-.52,14.47,14.69,-.001,-.032,0,.999],[-.55,14.47,15.12,-.001,-.032,0,.999],[-.58,14.47,15.56,-.001,-.032,0,.999],[-.61,14.47,16.02,-.001,-.032,0,.999],[-.64,14.47,16.48,-.001,-.032,0,.999],[-.67,14.47,16.95,-.001,-.032,0,1],[-.7,14.47,17.44,-.001,-.031,0,1],[-.73,14.47,17.93,-.001,-.03,0,1],[-.76,14.47,18.44,-.001,-.029,0,1],[-.79,14.47,18.95,-.001,-.029,0,1],[-.82,14.47,19.48,-.001,-.028,0,1],[-.85,14.47,20.01,-.001,-.027,0,1],[-.88,14.47,20.56,-.001,-.026,0,1],[-.91,14.47,21.11,-.001,-.025,0,1],[-.93,14.47,21.68,-.001,-.024,0,1],[-.96,14.47,22.25,-.001,-.023,0,1],[-.99,14.47,22.84,-.001,-.022,0,1],[-1.02,14.47,23.43,-.001,-.021,0,1],[-1.04,14.47,24.04,-.001,-.02,0,1],[-1.07,14.47,24.66,-.001,-.02,0,1],[-1.09,14.47,25.28,-.001,-.019,0,1],[-1.12,14.47,25.92,-.001,-.018,0,1],[-1.14,14.47,26.56,-.001,-.017,0,1],[-1.16,14.47,27.22,-.001,-.016,0,1],[-1.18,14.47,27.88,-.001,-.016,0,1],[-1.21,14.47,28.56,-.001,-.016,0,1],[-1.23,14.47,29.24,-.001,-.016,0,1],[-1.25,14.47,29.94,-.001,-.016,0,1],[-1.27,14.47,30.64,-.001,-.016,0,1],[-1.29,14.47,31.36,-.001,-.016,0,1],[-1.32,14.47,32.08,-.001,-.016,0,1],[-1.34,14.47,32.81,-.001,-.016,0,1],[-1.36,14.47,33.56,-.001,-.016,0,1],[-1.39,14.47,34.31,-.001,-.016,0,1],[-1.41,14.47,35.07,0,-.016,0,1],[-1.44,14.47,35.84,0,-.016,0,1],[-1.46,14.47,36.63,0,-.016,0,1],[-1.49,14.47,37.42,0,-.016,0,1],[-1.51,14.47,38.21,0,-.016,0,1],[-1.54,14.47,39.02,0,-.016,0,1],[-1.56,14.47,39.84,0,-.016,0,1],[-1.59,14.47,40.66,0,-.016,0,1],[-1.61,14.47,41.5,0,-.016,0,1],[-1.64,14.47,42.34,0,-.016,0,1],[-1.67,14.47,43.19,0,-.016,0,1],[-1.69,14.47,44.05,0,-.016,0,1],[-1.72,14.47,44.92,0,-.016,0,1],[-1.75,14.47,45.79,0,-.016,0,1],[-1.78,14.47,46.67,0,-.016,0,1],[-1.8,14.47,47.57,0,-.016,0,1],[-1.83,14.47,48.46,0,-.016,0,1],[-1.86,14.47,49.37,0,-.016,0,1],[-1.89,14.47,50.28,0,-.016,0,1],[-1.92,14.47,51.2,0,-.017,0,1],[-1.95,14.47,52.13,0,-.018,0,1],[-1.99,14.47,53.07,0,-.019,0,1],[-2.02,14.47,54.01,0,-.02,0,1],[-2.06,14.47,54.95,0,-.021,0,1],[-2.1,14.47,55.9,0,-.022,0,1],[-2.14,14.47,56.86,0,-.022,0,1],[-2.18,14.47,57.82,0,-.023,0,1],[-2.22,14.47,58.79,0,-.024,0,1],[-2.27,14.47,59.77,0,-.025,0,1],[-2.32,14.47,60.75,0,-.026,0,1],[-2.37,14.47,61.74,0,-.026,0,1],[-2.42,14.47,62.74,0,-.027,0,1],[-2.47,14.47,63.74,0,-.028,0,1],[-2.53,14.47,64.75,-.001,-.028,0,1],[-2.59,14.47,65.81,-.001,-.029,0,1],[-2.65,14.47,66.9,-.002,-.029,0,1],[-2.71,14.47,68.03,-.002,-.03,0,1],[-2.78,14.47,69.19,-.002,-.03,0,1],[-2.86,14.47,70.4,-.002,-.031,0,1],[-2.93,14.47,71.64,-.002,-.032,0,.999],[-3.01,14.47,72.92,-.002,-.032,0,.999],[-3.1,14.47,74.23,-.002,-.033,0,.999],[-3.18,14.47,75.58,-.002,-.033,0,.999],[-3.28,14.47,76.97,-.002,-.033,0,.999],[-3.37,14.47,78.4,-.002,-.034,0,.999],[-3.47,14.47,79.87,-.002,-.034,0,.999],[-3.57,14.47,81.37,-.002,-.034,0,.999],[-3.68,14.47,82.9,-.002,-.035,0,.999],[-3.79,14.46,84.47,-.002,-.035,0,.999],[-3.9,14.46,86.08,-.002,-.035,0,.999],[-4.01,14.46,87.72,-.002,-.036,0,.999],[-4.13,14.46,89.4,-.002,-.036,0,.999],[-4.26,14.46,91.11,-.002,-.037,0,.999],[-4.38,14.46,92.86,-.002,-.037,0,.999],[-4.52,14.46,94.65,-.002,-.038,0,.999],[-4.65,14.46,96.47,-.002,-.039,0,.999],[-4.8,14.46,98.33,-.002,-.04,0,.999],[-4.95,14.46,100.23,-.002,-.041,0,.999],[-5.1,14.46,102.16,-.002,-.042,0,.999],[-5.26,14.46,104.13,-.002,-.042,0,.999],[-5.43,14.46,106.13,-.002,-.043,0,.999],[-5.61,14.46,108.17,-.002,-.044,0,.999],[-5.79,14.46,110.24,-.002,-.045,0,.999],[-5.97,14.46,112.35,-.002,-.045,0,.999],[-6.17,14.46,114.49,-.002,-.045,0,.999],[-6.36,14.46,116.67,-.002,-.045,0,.999],[-6.56,14.46,118.88,-.002,-.045,0,.999],[-6.77,14.46,121.13,-.002,-.045,0,.999],[-6.97,14.46,123.41,-.002,-.044,0,.999],[-7.18,14.46,125.72,-.002,-.043,0,.999],[-7.38,14.46,128.08,-.002,-.041,.001,.999],[-7.58,14.46,130.46,-.002,-.04,.001,.999],[-7.78,14.46,132.89,-.002,-.038,.001,.999],[-7.97,14.46,135.33,-.001,-.036,.001,.999],[-8.15,14.46,137.77,-.001,-.034,.001,.999],[-8.32,14.46,140.22,0,-.033,.001,.999],[-8.49,14.45,142.67,.003,-.032,.002,.999],[-8.65,14.43,145.13,.008,-.032,.003,.999],[-8.81,14.38,147.58,.015,-.033,.005,.999],[-8.98,14.29,150.04,.022,-.036,.01,.999],[-9.16,14.17,152.5,.027,-.04,.016,.999],[-9.35,14.02,154.97,.03,-.046,.023,.998],[-9.57,13.85,157.43,.029,-.053,.03,.998],[-9.82,13.69,159.89,.024,-.061,.037,.997],[-10.11,13.55,162.36,.017,-.069,.042,.997],[-10.46,13.46,164.82,.008,-.078,.046,.996],[-10.85,13.42,167.28,0,-.087,.048,.995],[-11.29,13.42,169.74,-.004,-.096,.049,.994],[-11.78,13.45,172.18,-.005,-.106,.049,.993],[-12.31,13.47,174.62,-.006,-.116,.049,.992],[-12.88,13.48,177.06,-.007,-.126,.048,.991],[-13.49,13.5,179.49,-.008,-.136,.047,.99],[-14.14,13.51,181.9,-.009,-.145,.047,.988],[-14.84,13.53,184.31,-.01,-.154,.047,.987],[-15.58,13.54,186.7,-.011,-.162,.046,.986],[-16.37,13.56,189.08,-.012,-.17,.046,.984],[-17.19,13.59,191.45,-.013,-.178,.046,.983],[-18.05,13.61,193.81,-.014,-.185,.046,.981],[-18.95,13.64,196.16,-.014,-.193,.046,.98],[-19.89,13.68,198.49,-.015,-.201,.046,.978],[-20.87,13.71,200.81,-.016,-.209,.045,.977],[-21.89,13.75,203.11,-.017,-.216,.045,.975],[-22.94,13.79,205.4,-.018,-.224,.045,.973],[-24.03,13.84,207.68,-.021,-.232,.043,.972],[-25.16,13.9,209.93,-.024,-.239,.04,.97],[-26.33,13.98,212.17,-.027,-.247,.035,.968],[-27.53,14.07,214.38,-.027,-.253,.029,.967],[-28.76,14.18,216.59,-.025,-.26,.022,.965],[-30.02,14.27,218.77,-.021,-.267,.016,.963],[-31.31,14.36,220.95,-.015,-.273,.01,.962],[-32.61,14.41,223.12,-.01,-.278,.005,.961],[-33.93,14.45,225.28,-.005,-.282,.002,.959],[-35.27,14.47,227.43,-.002,-.285,0,.958],[-36.63,14.47,229.58,0,-.287,-.002,.958],[-38,14.46,231.71,0,-.286,-.002,.958],[-39.38,14.46,233.85,0,-.283,-.001,.959],[-40.75,14.45,236,.001,-.279,0,.96],[-42.1,14.44,238.16,.003,-.274,-.001,.962],[-43.44,14.42,240.33,.007,-.267,-.003,.964],[-44.76,14.38,242.51,.013,-.26,-.007,.966],[-46.05,14.32,244.72,.018,-.251,-.012,.968],[-47.31,14.24,246.94,.023,-.241,-.017,.97],[-48.54,14.14,249.19,.026,-.231,-.023,.972],[-49.73,14.03,251.45,.027,-.221,-.029,.974],[-50.87,13.93,253.75,.026,-.212,-.035,.976],[-51.98,13.84,256.06,.023,-.205,-.039,.978],[-53.04,13.77,258.4,.02,-.2,-.043,.979],[-54.07,13.72,260.76,.019,-.196,-.045,.979],[-55.07,13.68,263.13,.018,-.191,-.046,.98],[-56.05,13.65,265.52,.017,-.187,-.047,.981],[-57.01,13.62,267.91,.016,-.182,-.047,.982],[-57.94,13.59,270.32,.015,-.177,-.047,.983],[-58.85,13.56,272.74,.013,-.171,-.047,.984],[-59.73,13.54,275.18,.012,-.165,-.047,.985],[-60.58,13.52,277.62,.011,-.158,-.047,.986],[-61.4,13.51,280.09,.01,-.151,-.048,.987],[-62.19,13.5,282.56,.009,-.144,-.048,.988],[-62.94,13.5,285.05,.008,-.138,-.048,.989],[-63.67,13.5,287.54,.007,-.132,-.048,.99],[-64.36,13.5,290.05,.006,-.125,-.048,.991],[-65.02,13.51,292.57,.005,-.119,-.048,.992],[-65.65,13.52,295.1,.003,-.112,-.048,.992],[-66.24,13.54,297.64,-.002,-.106,-.048,.993],[-66.8,13.59,300.19,-.01,-.1,-.046,.994],[-67.32,13.67,302.75,-.018,-.093,-.042,.995],[-67.8,13.8,305.32,-.023,-.088,-.036,.995],[-68.26,13.96,307.89,-.025,-.082,-.028,.996],[-68.69,14.12,310.46,-.024,-.078,-.02,.996],[-69.1,14.26,313.04,-.02,-.073,-.012,.997],[-69.51,14.37,315.63,-.015,-.069,-.006,.997],[-69.9,14.45,318.22,-.009,-.065,-.002,.998],[-70.28,14.48,320.81,-.004,-.062,0,.998],[-70.66,14.49,323.41,-.001,-.06,.001,.998],[-71.01,14.48,326.01,-.001,-.059,.003,.998],[-71.35,14.46,328.62,0,-.059,.003,.998],[-71.67,14.46,331.23,0,-.061,.002,.998],[-72,14.45,333.84,0,-.063,.001,.998],[-72.33,14.45,336.46,0,-.064,0,.998],[-72.67,14.45,339.08,0,-.066,0,.998],[-73.01,14.46,341.7,0,-.068,-.001,.998],[-73.36,14.46,344.32,0,-.068,-.001,.998],[-73.72,14.46,346.94,0,-.069,-.001,.998],[-74.08,14.46,349.57,0,-.068,0,.998],[-74.44,14.46,352.2,0,-.067,0,.998],[-74.79,14.46,354.83,0,-.065,.001,.998],[-75.13,14.46,357.46,0,-.062,.001,.998],[-75.46,14.46,360.1,0,-.058,.002,.998],[-75.78,14.46,362.75,0,-.054,.002,.999],[-76.07,14.46,365.4,0,-.05,.002,.999],[-76.35,14.46,368.05,0,-.045,.003,.999],[-76.6,14.46,370.71,0,-.04,.003,.999],[-76.83,14.46,373.37,0,-.035,.003,.999],[-77.04,14.46,376.04,0,-.03,.003,1],[-77.23,14.46,378.71,0,-.026,.003,1],[-77.39,14.46,381.39,0,-.021,.003,1],[-77.53,14.46,384.07,0,-.017,.003,1],[-77.64,14.46,386.75,0,-.014,.003,1],[-77.74,14.46,389.43,0,-.011,.003,1],[-77.82,14.46,392.12,0,-.008,.002,1],[-77.89,14.46,394.81,0,-.006,.002,1],[-77.94,14.46,397.5,0,-.005,.002,1],[-77.98,14.46,400.2,0,-.004,.002,1],[-78.01,14.46,402.9,0,-.004,.001,1],[-78.03,14.46,405.6,0,-.005,.001,1],[-78.06,14.46,408.31,0,-.007,0,1],[-78.1,14.46,411.01,0,-.009,0,1],[-78.15,14.46,413.72,0,-.011,-.001,1],[-78.2,14.46,416.43,0,-.013,-.001,1],[-78.26,14.46,419.15,0,-.015,-.001,1],[-78.34,14.46,421.87,0,-.017,-.001,1],[-78.42,14.46,424.58,0,-.019,-.001,1],[-78.52,14.46,427.3,0,-.021,-.001,1],[-78.62,14.46,430.03,0,-.023,-.001,1],[-78.74,14.46,432.75,0,-.025,-.001,1],[-78.86,14.46,435.48,0,-.027,-.001,1],[-79,14.46,438.21,0,-.028,-.001,1],[-79.15,14.46,440.94,0,-.029,-.001,1],[-79.3,14.46,443.68,0,-.031,-.001,1],[-79.46,14.46,446.41,0,-.032,-.001,.999],[-79.63,14.46,449.15,0,-.033,-.001,.999],[-79.81,14.46,451.89,0,-.034,-.001,.999],[-79.99,14.46,454.63,0,-.035,-.001,.999],[-80.18,14.46,457.38,0,-.036,-.001,.999],[-80.38,14.46,460.12,0,-.038,-.001,.999],[-80.58,14.46,462.87,0,-.039,-.001,.999],[-80.79,14.46,465.62,0,-.041,-.001,.999],[-81.01,14.46,468.37,0,-.042,-.001,.999],[-81.24,14.46,471.13,0,-.044,-.001,.999],[-81.48,14.46,473.88,0,-.046,-.001,.999],[-81.72,14.46,476.64,0,-.048,-.001,.999],[-81.98,14.46,479.4,0,-.05,-.001,.999],[-82.25,14.46,482.16,0,-.052,-.001,.999],[-82.53,14.45,484.92,0,-.055,-.001,.998],[-82.83,14.45,487.69,.002,-.057,-.001,.998],[-83.13,14.42,490.45,.007,-.059,.001,.998],[-83.45,14.38,493.22,.012,-.061,.005,.998],[-83.77,14.3,495.99,.019,-.063,.011,.998],[-84.1,14.18,498.76,.026,-.065,.019,.997],[-84.43,14.01,501.53,.032,-.067,.029,.997],[-84.77,13.8,504.3,.037,-.07,.042,.996],[-85.12,13.55,507.07,.041,-.073,.056,.995],[-85.48,13.27,509.84,.043,-.078,.074,.993],[-85.87,12.97,512.61,.044,-.085,.091,.991],[-86.3,12.68,515.38,.04,-.092,.107,.989],[-86.78,12.4,518.14,.033,-.1,.123,.987],[-87.31,12.15,520.91,.023,-.109,.137,.984],[-87.91,11.96,523.66,.01,-.119,.15,.981],[-88.59,11.84,526.41,-.005,-.13,.159,.979],[-89.34,11.79,529.14,-.018,-.142,.163,.976],[-90.18,11.81,531.85,-.031,-.155,.165,.974],[-91.1,11.89,534.54,-.042,-.169,.164,.971],[-92.1,12,537.19,-.05,-.183,.163,.968],[-93.18,12.14,539.82,-.054,-.198,.162,.965],[-94.33,12.28,542.41,-.058,-.213,.16,.962],[-95.56,12.43,544.96,-.062,-.229,.158,.958],[-96.88,12.58,547.47,-.065,-.246,.156,.954],[-98.27,12.73,549.93,-.068,-.263,.154,.95],[-99.75,12.89,552.35,-.071,-.28,.153,.945],[-101.31,13.05,554.71,-.074,-.296,.151,.94],[-102.95,13.22,557.01,-.077,-.313,.15,.935],[-104.67,13.39,559.25,-.08,-.33,.149,.929],[-106.47,13.55,561.42,-.082,-.347,.147,.923],[-108.35,13.72,563.53,-.085,-.364,.146,.916],[-110.29,13.88,565.57,-.087,-.38,.144,.91],[-112.31,14.04,567.53,-.089,-.396,.143,.903],[-114.39,14.2,569.43,-.091,-.412,.141,.895],[-116.54,14.35,571.24,-.093,-.428,.14,.888],[-118.75,14.5,572.98,-.095,-.443,.139,.88],[-121.01,14.65,574.64,-.097,-.459,.137,.873],[-123.33,14.8,576.23,-.099,-.474,.136,.865],[-125.7,14.94,577.73,-.1,-.488,.135,.856],[-128.12,15.07,579.15,-.102,-.502,.134,.848],[-130.58,15.2,580.49,-.104,-.516,.132,.84],[-133.09,15.33,581.75,-.105,-.528,.131,.832],[-135.63,15.46,582.94,-.107,-.54,.13,.825],[-138.2,15.58,584.05,-.109,-.551,.128,.817],[-140.8,15.71,585.09,-.112,-.562,.126,.81],[-143.43,15.84,586.05,-.117,-.573,.121,.802],[-146.08,16,586.94,-.122,-.583,.113,.795],[-148.76,16.21,587.74,-.127,-.593,.104,.788],[-151.45,16.46,588.47,-.129,-.603,.091,.782],[-154.16,16.76,589.12,-.128,-.613,.076,.776],[-156.88,17.1,589.7,-.124,-.623,.062,.77],[-159.6,17.44,590.24,-.116,-.632,.048,.765],[-162.34,17.79,590.73,-.105,-.64,.035,.76],[-165.08,18.13,591.18,-.092,-.648,.023,.755],[-167.82,18.44,591.6,-.078,-.656,.014,.751],[-170.57,18.72,592,-.064,-.662,.006,.746],[-173.33,18.96,592.38,-.05,-.668,0,.742],[-176.09,19.16,592.74,-.036,-.673,-.003,.739],[-178.86,19.31,593.11,-.024,-.676,-.005,.736],[-181.63,19.41,593.47,-.014,-.678,-.005,.735],[-184.4,19.47,593.83,-.007,-.679,-.004,.734],[-187.18,19.49,594.19,-.003,-.681,-.002,.733],[-189.96,19.49,594.51,0,-.682,-.002,.732],[-192.74,19.47,594.81,.002,-.682,-.003,.732],[-195.53,19.46,595.07,.003,-.682,-.004,.732],[-198.33,19.45,595.3,.003,-.681,-.003,.732],[-201.12,19.45,595.52,.001,-.68,-.002,.734],[-203.92,19.46,595.75,-.001,-.678,-.001,.735],[-206.72,19.47,595.98,-.002,-.676,-.001,.737],[-209.53,19.48,596.22,-.002,-.674,-.001,.739],[-212.33,19.49,596.47,-.003,-.672,-.001,.74],[-215.14,19.51,596.74,-.003,-.671,-.002,.741],[-217.95,19.53,597.01,-.004,-.67,-.002,.742],[-220.76,19.56,597.29,-.004,-.669,-.003,.743],[-223.57,19.59,597.58,-.005,-.669,-.004,.744],[-226.38,19.63,597.87,-.006,-.668,-.005,.744],[-229.19,19.67,598.17,-.006,-.668,-.006,.744],[-232.01,19.72,598.47,-.007,-.668,-.007,.744],[-234.82,19.78,598.77,-.007,-.669,-.008,.744],[-237.64,19.84,599.07,-.008,-.669,-.009,.743],[-240.46,19.91,599.37,-.008,-.67,-.009,.743],[-243.28,19.99,599.67,-.009,-.67,-.01,.742],[-246.11,20.07,599.96,-.01,-.671,-.011,.741],[-248.94,20.16,600.24,-.011,-.672,-.012,.741],[-251.77,20.25,600.53,-.011,-.672,-.013,.74],[-254.6,20.35,600.8,-.012,-.673,-.014,.739],[-257.43,20.46,601.07,-.013,-.674,-.015,.739],[-260.26,20.58,601.34,-.014,-.674,-.016,.738],[-263.1,20.7,601.6,-.014,-.675,-.016,.738],[-265.93,20.82,601.86,-.015,-.675,-.017,.737],[-268.77,20.96,602.11,-.016,-.676,-.018,.737],[-271.61,21.09,602.36,-.016,-.676,-.018,.736],[-274.45,21.24,602.61,-.017,-.677,-.019,.736],[-277.29,21.39,602.85,-.018,-.677,-.02,.736],[-280.14,21.54,603.09,-.018,-.677,-.02,.735],[-282.98,21.7,603.32,-.019,-.678,-.021,.735],[-285.83,21.86,603.56,-.02,-.678,-.021,.735],[-288.67,22.03,603.79,-.02,-.678,-.022,.734],[-291.52,22.2,604.02,-.02,-.678,-.022,.734],[-294.37,22.38,604.24,-.021,-.679,-.023,.734],[-297.21,22.56,604.47,-.021,-.679,-.023,.733],[-300.06,22.74,604.69,-.022,-.679,-.023,.733],[-302.91,22.92,604.91,-.022,-.68,-.024,.733],[-305.76,23.11,605.13,-.022,-.68,-.024,.732],[-308.61,23.3,605.34,-.022,-.681,-.024,.732],[-311.47,23.48,605.55,-.022,-.681,-.024,.731],[-314.32,23.67,605.75,-.023,-.681,-.024,.731],[-317.17,23.86,605.96,-.023,-.681,-.024,.731],[-320.03,24.06,606.16,-.023,-.682,-.024,.731],[-322.88,24.25,606.36,-.023,-.682,-.024,.731],[-325.74,24.44,606.56,-.023,-.682,-.024,.731],[-328.6,24.62,606.76,-.022,-.683,-.024,.73],[-331.45,24.81,606.95,-.022,-.684,-.024,.729],[-334.31,25,607.14,-.022,-.686,-.024,.727],[-337.17,25.18,607.31,-.021,-.688,-.024,.725],[-340.04,25.36,607.47,-.021,-.69,-.024,.723],[-342.9,25.54,607.61,-.02,-.692,-.023,.721],[-345.77,25.72,607.74,-.02,-.695,-.023,.719],[-348.63,25.89,607.85,-.019,-.697,-.023,.717],[-351.5,26.06,607.95,-.019,-.699,-.022,.715],[-354.37,26.22,608.04,-.019,-.701,-.021,.713],[-357.24,26.38,608.1,-.018,-.702,-.021,.711],[-360.12,26.54,608.16,-.018,-.704,-.02,.71],[-362.99,26.69,608.2,-.017,-.705,-.019,.709],[-365.86,26.83,608.23,-.016,-.706,-.019,.707],[-368.74,26.97,608.24,-.016,-.707,-.018,.707],[-371.62,27.1,608.25,-.015,-.708,-.017,.706],[-374.5,27.23,608.25,-.015,-.708,-.016,.706],[-377.38,27.35,608.24,-.014,-.708,-.015,.705],[-380.26,27.46,608.23,-.014,-.708,-.014,.705],[-383.15,27.57,608.22,-.013,-.708,-.013,.705],[-386.04,27.67,608.21,-.012,-.709,-.012,.705],[-388.92,27.77,608.2,-.011,-.709,-.011,.705],[-391.81,27.86,608.18,-.01,-.71,-.011,.704],[-394.7,27.94,608.16,-.009,-.712,-.01,.702],[-397.6,28.01,608.12,-.008,-.714,-.01,.7],[-400.49,28.08,608.07,-.007,-.717,-.009,.697],[-403.39,28.14,607.99,-.006,-.72,-.009,.694],[-406.29,28.2,607.9,-.005,-.724,-.008,.69],[-409.18,28.25,607.77,-.004,-.728,-.008,.686],[-412.08,28.29,607.62,-.003,-.732,-.007,.682],[-414.98,28.33,607.44,-.002,-.736,-.007,.677],[-417.88,28.36,607.23,-.001,-.741,-.006,.672],[-420.77,28.39,606.97,0,-.745,-.006,.667],[-423.67,28.41,606.69,.001,-.75,-.005,.662],[-426.56,28.42,606.36,.001,-.754,-.005,.656],[-429.44,28.43,606,.002,-.759,-.004,.651],[-432.33,28.44,605.6,.002,-.763,-.004,.646],[-435.21,28.45,605.16,.003,-.767,-.003,.641],[-438.08,28.45,604.69,.003,-.772,-.003,.636],[-440.95,28.45,604.18,.003,-.776,-.003,.631],[-443.82,28.45,603.63,.004,-.78,-.003,.626],[-446.67,28.45,603.04,.003,-.784,-.003,.621],[-449.53,28.45,602.41,.003,-.788,-.003,.616],[-452.37,28.46,601.75,.002,-.792,-.003,.61],[-455.2,28.46,601.04,.001,-.797,-.002,.604],[-458.03,28.46,600.29,0,-.801,0,.598],[-460.84,28.46,599.5,-.001,-.807,.002,.591],[-463.64,28.45,598.66,-.002,-.813,.005,.583],[-466.43,28.43,597.77,-.003,-.819,.008,.574],[-469.19,28.4,596.81,-.005,-.826,.012,.563],[-471.93,28.35,595.79,-.007,-.834,.015,.551],[-474.65,28.29,594.71,-.009,-.843,.019,.538],[-477.33,28.23,593.54,-.011,-.852,.022,.524],[-479.97,28.16,592.31,-.014,-.86,.024,.509],[-482.57,28.09,590.99,-.017,-.869,.025,.494],[-485.11,28.02,589.58,-.019,-.878,.024,.478],[-487.6,27.96,588.07,-.021,-.887,.023,.46],[-490.01,27.91,586.46,-.022,-.897,.022,.441],[-492.35,27.87,584.75,-.024,-.906,.021,.422],[-494.61,27.83,582.94,-.025,-.915,.02,.403],[-496.79,27.81,581.05,-.026,-.923,.019,.384],[-498.9,27.78,579.08,-.027,-.931,.018,.364],[-500.92,27.75,577.03,-.027,-.938,.017,.345],[-502.85,27.73,574.91,-.027,-.945,.016,.326],[-504.69,27.71,572.71,-.028,-.951,.015,.306],[-506.44,27.69,570.44,-.028,-.958,.014,.286],[-508.09,27.68,568.11,-.028,-.963,.013,.266],[-509.63,27.67,565.71,-.029,-.969,.012,.245],[-511.07,27.66,563.26,-.029,-.974,.011,.224],[-512.4,27.65,560.75,-.029,-.979,.01,.202],[-513.62,27.65,558.2,-.03,-.983,.009,.181],[-514.72,27.65,555.6,-.03,-.987,.008,.159],[-515.71,27.65,552.96,-.03,-.99,.007,.138],[-516.58,27.66,550.28,-.03,-.993,.006,.116],[-517.33,27.66,547.58,-.03,-.995,.004,.094],[-517.97,27.67,544.86,-.031,-.997,.003,.073],[-518.48,27.68,542.11,-.031,-.998,.002,.051],[-518.87,27.7,539.36,-.031,-.999,.001,.029],[-519.14,27.71,536.59,-.031,-.999,0,.008],[-519.3,27.73,533.83,-.031,-.999,-.001,-.014],[-519.33,27.75,531.06,-.03,-.999,-.003,-.036],[-519.23,27.78,528.31,-.029,-.998,-.006,-.058],[-519,27.82,525.57,-.027,-.996,-.009,-.079],[-518.65,27.87,522.85,-.025,-.995,-.011,-.098],[-518.19,27.94,520.15,-.023,-.993,-.013,-.116],[-517.63,28.02,517.48,-.019,-.991,-.014,-.131],[-516.99,28.1,514.82,-.015,-.989,-.014,-.146],[-516.27,28.18,512.19,-.011,-.987,-.013,-.16],[-515.49,28.25,509.58,-.008,-.985,-.012,-.173],[-514.65,28.31,506.98,-.004,-.983,-.01,-.184],[-513.76,28.36,504.41,-.001,-.981,-.008,-.194],[-512.81,28.4,501.85,.002,-.98,-.006,-.201],[-511.82,28.42,499.31,.003,-.978,-.003,-.207],[-510.79,28.44,496.79,.004,-.977,-.002,-.212],[-509.73,28.45,494.28,.004,-.976,0,-.216],[-508.63,28.45,491.78,.004,-.976,0,-.219],[-507.51,28.46,489.29,.003,-.975,.001,-.222],[-506.37,28.45,486.8,.002,-.975,.002,-.224],[-505.21,28.43,484.33,0,-.974,.007,-.225],[-504.04,28.38,481.85,-.003,-.974,.016,-.227],[-502.86,28.28,479.38,-.006,-.973,.026,-.229],[-501.68,28.14,476.9,-.007,-.973,.031,-.23],[-500.5,27.97,474.43,-.007,-.972,.031,-.231],[-499.32,27.78,471.96,-.007,-.972,.031,-.233],[-498.15,27.55,469.49,-.007,-.972,.031,-.234],[-496.97,27.3,467.03,-.006,-.971,.03,-.235],[-495.8,27.02,464.57,-.006,-.971,.03,-.237],[-494.62,26.71,462.11,-.006,-.971,.029,-.238],[-493.45,26.38,459.65,-.006,-.971,.029,-.239],[-492.28,26.02,457.19,-.005,-.97,.028,-.24],[-491.11,25.63,454.74,-.005,-.97,.028,-.242],[-489.87,25.42,452.31,-.003,-.968,.015,-.249],[-488.57,25.39,449.91,.001,-.967,.007,-.255],[-487.25,25.4,447.51,.002,-.967,.002,-.256],[-485.9,25.43,445.12,.001,-.967,0,-.255],[-484.54,25.44,442.69,.001,-.967,-.001,-.253],[-483.16,25.45,440.23,0,-.968,-.001,-.252],[-481.76,25.46,437.74,0,-.968,-.002,-.251],[-480.36,25.46,435.22,0,-.968,-.002,-.25],[-478.94,25.46,432.67,0,-.968,-.002,-.25],[-477.52,25.45,430.1,0,-.968,-.002,-.25],[-476.09,25.45,427.52,0,-.968,-.001,-.251],[-474.66,25.45,424.95,0,-.968,0,-.252],[-473.23,25.45,422.38,0,-.968,0,-.253],[-471.79,25.45,419.8,0,-.967,0,-.254],[-470.34,25.45,417.23,.001,-.967,0,-.255],[-468.89,25.45,414.66,.001,-.967,0,-.256],[-467.43,25.45,412.09,.001,-.966,0,-.257],[-465.96,25.45,409.52,.001,-.966,0,-.257],[-464.49,25.45,406.95,0,-.966,0,-.258],[-463.02,25.45,404.38,0,-.966,0,-.258],[-461.54,25.45,401.81,0,-.966,0,-.257],[-460.07,25.45,399.23,0,-.966,0,-.257],[-458.59,25.45,396.65,0,-.967,0,-.257],[-457.12,25.45,394.07,0,-.967,0,-.256],[-455.64,25.45,391.49,-.001,-.967,0,-.255],[-454.17,25.45,388.9,-.001,-.967,0,-.254],[-452.7,25.45,386.31,-.001,-.967,0,-.254],[-451.24,25.45,383.71,-.001,-.967,-.001,-.253],[-449.77,25.46,381.11,0,-.968,-.003,-.252],[-448.31,25.48,378.51,.001,-.968,-.006,-.252],[-446.85,25.51,375.9,.002,-.968,-.008,-.252],[-445.39,25.57,373.29,.002,-.968,-.01,-.252],[-443.93,25.64,370.68,.003,-.968,-.013,-.252],[-442.47,25.74,368.07,.004,-.968,-.015,-.252],[-441.01,25.84,365.45,.005,-.967,-.018,-.253],[-439.55,25.96,362.84,.006,-.967,-.02,-.253],[-438.08,26.1,360.23,.006,-.967,-.023,-.254],[-436.61,26.25,357.62,.007,-.966,-.025,-.255],[-435.13,26.42,355.01,.008,-.966,-.028,-.257],[-433.65,26.61,352.41,.009,-.966,-.03,-.258],[-432.16,26.8,349.81,.009,-.965,-.032,-.259],[-430.67,26.99,347.22,.007,-.965,-.025,-.26],[-429.18,27.15,344.62,.005,-.965,-.017,-.261],[-427.69,27.29,342.03,.003,-.965,-.009,-.261],[-426.2,27.39,339.44,.001,-.965,-.002,-.262],[-424.71,27.47,336.85,-.001,-.965,.006,-.263],[-423.23,27.52,334.27,-.004,-.965,.013,-.263],[-421.75,27.54,331.69,-.006,-.964,.021,-.264],[-420.26,27.53,329.11,-.008,-.964,.028,-.265],[-418.78,27.5,326.53,-.01,-.963,.036,-.265],[-417.3,27.43,323.96,-.012,-.963,.043,-.266],[-415.83,27.35,321.38,-.014,-.963,.05,-.266],[-414.35,27.23,318.81,-.016,-.962,.056,-.267],[-412.88,27.08,316.25,-.017,-.961,.063,-.267],[-411.4,26.91,313.68,-.019,-.961,.07,-.268],[-409.93,26.71,311.12,-.021,-.96,.076,-.268],[-408.46,26.48,308.56,-.023,-.959,.082,-.269],[-406.99,26.23,306.01,-.024,-.959,.088,-.269],[-405.53,25.94,303.45,-.026,-.958,.093,-.269],[-404.06,25.63,300.9,-.027,-.957,.099,-.27],[-402.6,25.3,298.36,-.029,-.957,.104,-.27],[-401.13,24.93,295.81,-.03,-.956,.109,-.27],[-399.67,24.54,293.27,-.032,-.955,.114,-.271],[-398.21,24.12,290.73,-.033,-.955,.118,-.271],[-396.75,23.67,288.19,-.034,-.954,.122,-.271],[-395.3,23.2,285.65,-.035,-.954,.126,-.271],[-393.84,22.69,283.12,-.036,-.953,.13,-.271],[-392.39,22.17,280.59,-.037,-.953,.133,-.271],[-390.93,21.61,278.06,-.038,-.952,.136,-.271],[-389.48,21.03,275.53,-.039,-.952,.139,-.271],[-388.03,20.41,273.01,-.04,-.951,.142,-.271],[-386.58,19.93,270.48,-.026,-.958,.083,-.273],[-385.13,19.65,267.94,.002,-.964,.015,-.266],[-383.69,19.58,265.37,-.001,-.968,.01,-.251],[-382.27,19.49,262.79,-.004,-.97,.012,-.245],[-380.86,19.39,260.21,-.005,-.97,.013,-.241],[-379.46,19.3,257.61,-.006,-.971,.014,-.239],[-378.08,19.21,255,-.006,-.971,.013,-.237],[-376.71,19.14,252.38,-.005,-.971,.012,-.237],[-375.34,19.07,249.75,-.004,-.971,.01,-.237],[-373.98,19.01,247.12,-.003,-.972,.009,-.237],[-372.61,18.96,244.49,-.003,-.972,.007,-.237],[-371.24,18.92,241.86,-.002,-.972,.006,-.237],[-369.88,18.89,239.22,-.002,-.972,.005,-.236],[-368.51,18.86,236.57,-.002,-.972,.003,-.234],[-367.16,18.85,233.92,-.002,-.973,.002,-.232],[-365.81,18.84,231.26,-.002,-.974,0,-.229],[-364.49,18.84,228.59,-.002,-.974,0,-.224],[-363.18,18.85,225.91,-.002,-.976,-.001,-.22],[-361.89,18.85,223.22,-.003,-.977,-.001,-.214],[-360.63,18.85,220.51,-.004,-.978,-.001,-.207],[-359.4,18.85,217.78,-.004,-.98,-.001,-.199],[-358.2,18.85,215.04,-.005,-.982,-.001,-.19],[-357.06,18.85,212.28,-.006,-.984,-.001,-.18],[-355.96,18.84,209.5,-.007,-.985,.003,-.17],[-354.9,18.81,206.7,-.006,-.987,.011,-.158],[-353.87,18.73,203.89,-.001,-.989,.02,-.148],[-352.85,18.61,201.07,.007,-.99,.027,-.141],[-351.83,18.44,198.26,.019,-.99,.028,-.137],[-350.86,18.28,195.42,.028,-.991,.022,-.132],[-350,18.16,192.55,.031,-.992,.012,-.121],[-349.25,18.12,189.65,.037,-.994,.008,-.107],[-348.6,18.12,186.73,.038,-.995,.007,-.091],[-348.03,18.14,183.79,.037,-.996,.005,-.075],[-347.54,18.15,180.84,.036,-.998,.004,-.059],[-347.13,18.15,177.87,.035,-.998,.003,-.042],[-346.81,18.16,174.9,.035,-.999,.001,-.028],[-346.57,18.17,171.92,.034,-.999,0,-.014],[-346.41,18.19,168.94,.034,-.999,-.002,-.002],[-346.33,18.21,165.96,.035,-.999,-.003,.01],[-346.33,18.24,162.97,.035,-.999,-.005,.022],[-346.41,18.28,159.99,.034,-.999,-.01,.032],[-346.55,18.35,157.01,.029,-.999,-.018,.042],[-346.77,18.46,154.04,.022,-.998,-.022,.051],[-347.05,18.61,151.08,.013,-.998,-.021,.059],[-347.37,18.74,148.12,.005,-.998,-.015,.067],[-347.72,18.84,145.15,0,-.997,-.008,.076],[-348.08,18.88,142.19,-.003,-.997,-.002,.083],[-348.45,18.89,139.23,-.003,-.996,0,.088],[-348.86,18.88,136.27,-.004,-.996,0,.093],[-349.3,18.86,133.32,-.006,-.995,0,.097],[-349.79,18.85,130.37,-.006,-.995,0,.099],[-350.31,18.85,127.43,-.005,-.995,.001,.101],[-350.87,18.85,124.49,-.004,-.995,0,.103],[-351.44,18.85,121.55,-.003,-.994,0,.105],[-352.04,18.85,118.62,-.003,-.994,0,.106],[-352.65,18.85,115.69,-.002,-.994,0,.108],[-353.28,18.85,112.76,-.002,-.994,0,.108],[-353.92,18.85,109.83,-.002,-.994,0,.109],[-354.56,18.85,106.89,-.001,-.994,0,.109],[-355.21,18.85,103.96,-.001,-.994,0,.11],[-355.86,18.85,101.02,-.001,-.994,0,.111],[-356.52,18.85,98.08,-.001,-.994,0,.112],[-357.19,18.85,95.15,-.001,-.994,0,.114],[-357.87,18.85,92.21,-.001,-.993,0,.116],[-358.55,18.85,89.27,-.001,-.993,0,.118],[-359.25,18.85,86.33,-.002,-.993,0,.12],[-359.96,18.85,83.4,-.002,-.992,0,.123],[-360.69,18.85,80.46,-.002,-.992,0,.125],[-361.43,18.85,77.53,-.002,-.992,0,.128],[-362.18,18.85,74.59,-.002,-.991,0,.131],[-362.95,18.85,71.66,-.002,-.991,0,.134],[-363.75,18.85,68.74,-.003,-.99,0,.138],[-364.59,18.85,65.82,-.006,-.989,-.003,.147],[-365.5,18.87,62.93,-.009,-.987,-.01,.157],[-366.46,18.96,60.05,-.009,-.986,-.022,.165],[-367.45,19.14,57.18,-.007,-.985,-.038,.17],[-368.48,19.45,54.34,-.011,-.983,-.058,.174],[-369.51,19.89,51.51,-.015,-.981,-.081,.176],[-370.54,20.49,48.71,-.019,-.978,-.109,.176],[-371.56,21.26,45.96,-.025,-.974,-.14,.175],[-372.55,22.24,43.25,-.031,-.969,-.175,.172],[-373.51,23.44,40.63,-.038,-.961,-.214,.169],[-374.41,24.87,38.11,-.047,-.951,-.256,.164],[-375.24,26.55,35.72,-.056,-.938,-.302,.159],[-376,28.47,33.5,-.066,-.922,-.35,.153],[-376.65,30.63,31.49,-.077,-.901,-.401,.147],[-377.2,33.02,29.72,-.088,-.877,-.451,.14],[-377.63,35.59,28.21,-.099,-.85,-.499,.132],[-377.93,38.32,26.98,-.111,-.821,-.546,.124],[-378.11,41.16,26.04,-.122,-.789,-.591,.116],[-378.14,44.09,25.4,-.133,-.755,-.633,.108],[-378.05,47.05,25.06,-.144,-.718,-.673,.099],[-377.81,50.03,25.03,-.154,-.68,-.711,.09],[-377.44,52.96,25.3,-.165,-.639,-.747,.081],[-376.94,55.83,25.87,-.175,-.597,-.78,.072],[-376.31,58.59,26.72,-.185,-.553,-.81,.063],[-375.56,61.22,27.84,-.195,-.507,-.838,.056],[-374.7,63.68,29.22,-.205,-.46,-.863,.05],[-373.73,65.94,30.83,-.214,-.411,-.885,.045],[-372.67,67.99,32.64,-.222,-.36,-.905,.04],[-371.52,69.8,34.65,-.229,-.308,-.923,.033],[-370.3,71.34,36.82,-.235,-.256,-.937,.027],[-369.01,72.61,39.12,-.24,-.203,-.949,.021],[-367.68,73.58,41.54,-.244,-.15,-.958,.015],[-366.3,74.25,44.03,-.247,-.096,-.964,.01],[-364.9,74.62,46.57,-.249,-.043,-.967,.004],[-363.48,74.67,49.14,-.251,.012,-.968,-.001],[-362.06,74.4,51.69,-.251,.066,-.966,-.007],[-360.65,73.82,54.2,-.25,.12,-.961,-.012],[-359.27,72.94,56.63,-.248,.174,-.953,-.017],[-357.92,71.76,58.97,-.245,.227,-.942,-.022],[-356.62,70.29,61.18,-.241,.28,-.929,-.027],[-355.38,68.54,63.22,-.236,.332,-.913,-.033],[-354.21,66.55,65.09,-.23,.383,-.894,-.038],[-353.13,64.32,66.74,-.224,.433,-.872,-.043],[-352.14,61.88,68.15,-.216,.482,-.848,-.049],[-351.25,59.27,69.31,-.207,.53,-.821,-.055],[-350.47,56.5,70.2,-.198,.576,-.791,-.061],[-349.81,53.61,70.79,-.188,.621,-.758,-.067],[-349.27,50.64,71.09,-.177,.663,-.723,-.073],[-348.87,47.62,71.06,-.165,.704,-.686,-.079],[-348.6,44.6,70.73,-.153,.743,-.646,-.086],[-348.47,41.6,70.07,-.141,.779,-.603,-.092],[-348.47,38.68,69.09,-.127,.813,-.559,-.099],[-348.6,35.87,67.81,-.113,.845,-.512,-.105],[-348.86,33.21,66.23,-.1,.873,-.464,-.111],[-349.25,30.74,64.38,-.087,.898,-.414,-.118],[-349.75,28.5,62.26,-.075,.92,-.363,-.125],[-350.35,26.52,59.92,-.064,.939,-.312,-.131],[-351.05,24.79,57.39,-.054,.953,-.264,-.136],[-351.81,23.32,54.72,-.045,.964,-.22,-.141],[-352.64,22.1,51.93,-.036,.972,-.179,-.145],[-353.51,21.11,49.06,-.028,.978,-.143,-.148],[-354.42,20.34,46.13,-.022,.982,-.11,-.151],[-355.35,19.75,43.16,-.016,.985,-.082,-.153],[-356.31,19.33,40.17,-.011,.986,-.057,-.155],[-357.28,19.05,37.16,-.007,.987,-.037,-.156],[-358.25,18.88,34.14,-.004,.987,-.022,-.157],[-359.24,18.79,31.12,-.002,.988,-.011,-.157],[-360.22,18.77,28.09,0,.988,-.004,-.157],[-361.21,18.79,25.06,0,.988,-.001,-.156],[-362.18,18.82,22.03,0,.988,0,-.153],[-363.14,18.84,18.99,-.001,.989,0,-.149],[-364.08,18.85,15.94,-.001,.99,0,-.144],[-365.01,18.85,12.89,-.002,.99,0,-.14],[-365.92,18.85,9.83,-.002,.99,0,-.138],[-366.82,18.85,6.76,-.002,.991,0,-.136],[-367.7,18.85,3.68,-.002,.991,0,-.136],[-368.57,18.85,.6,-.001,.991,0,-.137],[-369.45,18.85,-2.48,0,.99,0,-.139],[-370.33,18.85,-5.56,.001,.99,0,-.141],[-371.23,18.85,-8.64,.001,.99,0,-.144],[-372.14,18.85,-11.72,.002,.989,0,-.147],[-373.06,18.85,-14.79,.002,.989,0,-.149],[-373.99,18.85,-17.87,.002,.989,0,-.151],[-374.94,18.85,-20.94,.002,.988,0,-.152],[-375.89,18.85,-24.01,.002,.988,0,-.153],[-376.86,18.85,-27.08,.001,.988,0,-.152],[-377.82,18.85,-30.15,0,.989,0,-.15],[-378.75,18.85,-33.21,-.002,.99,-.001,-.144],[-379.65,18.85,-36.27,-.003,.991,0,-.13],[-380.49,18.85,-39.34,-.005,.994,0,-.112],[-381.27,18.84,-42.43,-.005,.996,-.001,-.09],[-381.97,18.83,-45.54,-.005,.998,-.002,-.064],[-382.56,18.81,-48.66,-.005,.999,-.004,-.035],[-383.04,18.78,-51.8,-.003,1,-.006,-.005],[-383.42,18.74,-54.95,.001,1,-.008,.027],[-383.69,18.7,-58.1,.005,.998,-.01,.056],[-383.85,18.64,-61.25,.009,.996,-.012,.083],[-383.9,18.59,-64.4,.013,.994,-.012,.107],[-383.84,18.53,-67.53,.016,.992,-.012,.127],[-383.64,18.48,-70.65,.017,.989,-.01,.145],[-383.29,18.43,-73.74,.018,.986,-.008,.163],[-382.78,18.4,-76.8,.019,.983,-.006,.18],[-382.12,18.38,-79.81,.019,.98,-.005,.198],[-381.31,18.36,-82.78,.02,.976,-.004,.216],[-380.36,18.34,-85.69,.02,.972,-.003,.235],[-379.29,18.32,-88.56,.021,.967,-.002,.255],[-378.1,18.3,-91.36,.021,.961,-.002,.275],[-376.78,18.29,-94.11,.021,.955,-.001,.295],[-375.35,18.27,-96.78,.021,.949,0,.315],[-373.8,18.26,-99.39,.02,.942,.001,.335],[-372.13,18.25,-101.91,.02,.935,.002,.355],[-370.36,18.24,-104.34,.02,.927,.003,.374],[-368.48,18.23,-106.69,.02,.919,.003,.394],[-366.49,18.23,-108.94,.02,.91,.004,.413],[-364.41,18.22,-111.1,.02,.901,.005,.432],[-362.24,18.22,-113.15,.019,.892,.006,.452],[-359.99,18.22,-115.1,.019,.882,.007,.471],[-357.65,18.22,-116.94,.019,.871,.007,.49],[-355.23,18.23,-118.66,.019,.86,.008,.509],[-352.74,18.23,-120.28,.019,.85,.009,.526],[-350.2,18.24,-121.81,.02,.844,.011,.536],[-347.61,18.25,-123.24,.02,.842,.014,.539],[-344.98,18.28,-124.6,.019,.841,.017,.541],[-342.32,18.31,-125.9,.017,.839,.02,.543],[-339.64,18.37,-127.15,.015,.837,.022,.547],[-336.93,18.44,-128.35,.012,.832,.023,.554],[-334.21,18.53,-129.51,.008,.827,.021,.562],[-331.46,18.62,-130.61,.005,.82,.018,.572],[-328.69,18.69,-131.66,.002,.812,.014,.584],[-325.9,18.75,-132.65,-.001,.803,.009,.597],[-323.09,18.8,-133.56,-.004,.793,.005,.609],[-320.26,18.83,-134.4,-.005,.784,.001,.621],[-317.4,18.84,-135.17,-.006,.775,-.002,.632],[-314.54,18.85,-135.86,-.007,.767,-.004,.641],[-311.65,18.85,-136.48,-.007,.76,-.005,.65],[-308.76,18.85,-137.03,-.007,.754,-.006,.657],[-305.85,18.85,-137.52,-.006,.749,-.006,.662],[-302.94,18.85,-137.95,-.004,.745,-.006,.667],[-300.01,18.83,-138.33,.001,.742,-.009,.671],[-297.09,18.77,-138.68,.008,.738,-.014,.674],[-294.16,18.67,-139.02,.015,.736,-.021,.677],[-291.22,18.52,-139.36,.021,.734,-.027,.678],[-288.29,18.34,-139.7,.02,.732,-.027,.68],[-285.36,18.13,-140.03,.02,.731,-.027,.682],[-282.44,17.89,-140.37,.02,.729,-.027,.683],[-279.52,17.63,-140.7,.019,.728,-.027,.685],[-276.6,17.34,-141.04,.019,.727,-.027,.686],[-273.68,17.02,-141.37,.018,.725,-.027,.688],[-270.77,16.68,-141.71,.018,.724,-.027,.689],[-267.86,16.3,-142.04,.017,.723,-.026,.691],[-264.95,15.9,-142.38,.017,.721,-.026,.692],[-262.05,15.48,-142.71,.016,.72,-.026,.693],[-259.14,15.02,-143.04,.015,.719,-.026,.695],[-256.24,14.57,-143.36,.016,.717,-.02,.696],[-253.32,14.46,-143.56,.007,.715,-.006,.699],[-250.39,14.42,-143.68,0,.714,-.004,.7],[-247.45,14.41,-143.8,-.001,.717,-.001,.697],[-244.51,14.42,-143.92,.003,.723,-.003,.691],[-241.58,14.39,-144.07,.012,.728,-.017,.685],[-238.63,14.32,-144.23,.016,.733,-.028,.68],[-235.69,14.22,-144.39,.018,.736,-.027,.676],[-232.76,14.11,-144.56,.011,.74,-.029,.672],[-229.82,14,-144.73,-.018,.742,-.027,.669],[-226.89,13.97,-144.99,-.03,.751,-.016,.66],[-223.98,14.01,-145.38,-.029,.764,-.014,.645],[-221.09,14.07,-145.89,-.025,.779,-.013,.626],[-218.22,14.12,-146.5,-.023,.794,-.012,.607],[-215.37,14.17,-147.19,-.023,.807,-.011,.59],[-212.56,14.21,-147.97,-.023,.818,-.005,.575],[-209.77,14.28,-148.86,-.019,.825,.005,.565],[-207.02,14.37,-149.81,-.009,.829,.007,.56],[-204.28,14.44,-150.82,0,.831,.004,.556],[-201.54,14.47,-151.84,.003,.834,.002,.552],[-198.81,14.48,-152.87,.004,.834,.002,.552],[-196.07,14.46,-153.89,.01,.83,.002,.558],[-193.33,14.42,-154.91,.02,.824,.002,.567],[-190.57,14.35,-155.9,.027,.816,.006,.577],[-187.8,14.28,-156.85,.027,.807,.011,.59],[-185.01,14.23,-157.73,.025,.797,.012,.603],[-182.19,14.2,-158.53,.024,.786,.012,.617],[-179.35,14.18,-159.24,.023,.775,.013,.631],[-176.49,14.17,-159.86,.022,.764,.014,.645],[-173.62,14.16,-160.4,.021,.752,.014,.659],[-170.73,14.16,-160.85,.021,.741,.015,.671],[-167.83,14.16,-161.21,.016,.731,.018,.682],[-164.92,14.19,-161.48,.004,.723,.022,.691],[-162.01,14.28,-161.66,-.005,.716,.018,.697],[-159.1,14.39,-161.78,-.006,.711,.007,.703],[-156.18,14.47,-161.87,-.003,.704,-.001,.71],[-153.26,14.49,-161.94,-.003,.699,-.003,.715],[-150.34,14.49,-162,-.003,.695,-.002,.719],[-147.42,14.48,-162.03,-.004,.691,-.003,.723],[-144.5,14.46,-162,-.004,.687,-.004,.726],[-141.58,14.45,-161.93,-.005,.684,-.005,.73],[-138.66,14.45,-161.81,-.004,.68,-.004,.733],[-135.74,14.45,-161.64,-.003,.677,-.004,.736],[-132.82,14.45,-161.45,-.003,.673,-.003,.739],[-129.9,14.45,-161.22,-.003,.67,-.003,.743],[-126.98,14.45,-160.96,-.002,.666,-.003,.746],[-124.07,14.45,-160.67,-.002,.663,-.003,.749],[-121.15,14.45,-160.36,-.001,.66,-.004,.752],[-118.24,14.43,-160.01,.003,.656,-.005,.755],[-115.32,14.39,-159.64,.009,.653,-.005,.758],[-112.41,14.32,-159.25,.016,.649,-.006,.76],[-109.5,14.21,-158.85,.026,.646,-.004,.763],[-106.59,14.07,-158.43,.037,.642,-.002,.765],[-103.68,13.88,-158,.049,.639,.002,.768],[-100.77,13.64,-157.56,.062,.635,.008,.77],[-97.86,13.37,-157.11,.075,.631,.016,.772],[-94.95,13.08,-156.62,.088,.626,.026,.774],[-92.05,12.76,-156.1,.098,.622,.037,.776],[-89.16,12.45,-155.54,.106,.617,.05,.778],[-86.26,12.15,-154.93,.111,.612,.065,.781],[-83.38,11.88,-154.27,.114,.605,.08,.784],[-80.49,11.65,-153.55,.114,.597,.095,.788],[-77.62,11.47,-152.75,.111,.589,.109,.793],[-74.77,11.36,-151.89,.106,.58,.119,.799],[-71.93,11.31,-150.95,.099,.57,.126,.806],[-69.12,11.3,-149.93,.094,.559,.131,.813],[-66.33,11.31,-148.84,.091,.548,.133,.821],[-63.58,11.33,-147.67,.088,.536,.134,.829],[-60.85,11.35,-146.43,.085,.523,.135,.837],[-58.16,11.37,-145.11,.082,.509,.136,.846],[-55.52,11.39,-143.71,.08,.495,.137,.855],[-52.92,11.41,-142.23,.077,.48,.137,.863],[-50.38,11.43,-140.66,.075,.465,.139,.871],[-47.88,11.45,-139,.073,.45,.14,.879],[-45.45,11.46,-137.26,.071,.434,.141,.887],[-43.08,11.48,-135.44,.069,.419,.142,.894],[-40.78,11.49,-133.54,.067,.403,.143,.902],[-38.54,11.51,-131.56,.064,.387,.143,.909],[-36.38,11.52,-129.51,.062,.371,.144,.915],[-34.28,11.52,-127.38,.06,.355,.145,.921],[-32.26,11.53,-125.18,.058,.34,.146,.927],[-30.32,11.53,-122.92,.055,.324,.147,.933],[-28.46,11.54,-120.59,.053,.308,.148,.938],[-26.68,11.54,-118.2,.051,.292,.149,.943],[-24.97,11.54,-115.76,.048,.277,.15,.948],[-23.35,11.54,-113.25,.046,.261,.151,.952],[-21.82,11.54,-110.7,.044,.245,.152,.957],[-20.37,11.54,-108.1,.041,.23,.152,.96],[-19.01,11.54,-105.45,.039,.214,.153,.964],[-17.73,11.54,-102.76,.036,.198,.154,.967],[-16.54,11.53,-100.04,.034,.183,.154,.97],[-15.44,11.53,-97.27,.031,.168,.155,.973],[-14.43,11.54,-94.47,.026,.152,.156,.976],[-13.51,11.56,-91.64,.018,.138,.156,.978],[-12.68,11.62,-88.79,.008,.124,.155,.98],[-11.95,11.74,-85.91,-.003,.113,.151,.982],[-11.28,11.91,-83.01,-.015,.104,.144,.984],[-10.69,12.13,-80.1,-.025,.097,.133,.986],[-10.13,12.39,-77.19,-.033,.091,.12,.988],[-9.62,12.68,-74.28,-.038,.087,.106,.99],[-9.12,12.98,-71.36,-.04,.083,.091,.992],[-8.65,13.28,-68.43,-.04,.079,.075,.993],[-8.19,13.56,-65.51,-.038,.076,.059,.995],[-7.74,13.81,-62.58,-.034,.073,.045,.996],[-7.3,14.03,-59.65,-.029,.07,.032,.997],[-6.87,14.2,-56.71,-.023,.067,.021,.997],[-6.44,14.33,-53.77,-.017,.064,.013,.998],[-6.02,14.42,-50.82,-.011,.061,.007,.998],[-5.6,14.47,-47.87,-.007,.058,.002,.998],[-5.2,14.48,-44.92,-.003,.055,0,.998],[-4.81,14.48,-41.96,-.001,.054,-.002,.999],[-4.45,14.46,-39,0,.053,-.002,.999],[-4.1,14.45,-36.03,0,.052,-.003,.999],[-3.77,14.45,-33.06,0,.051,-.002,.999],[-3.45,14.45,-30.09,0,.05,-.002,.999],[-3.14,14.45,-27.11,0,.049,-.001,.999],[-2.84,14.45,-24.13,0,.047,-.001,.999],[-2.56,14.45,-21.15,0,.044,-.001,.999],[-2.29,14.45,-18.16,0,.041,-.002,.999],[-2.03,14.45,-15.17,0,.036,-.002,.999],[-1.8,14.45,-12.18,0,.031,-.002,1],[-1.6,14.45,-9.18,0,.027,-.003,1],[-1.42,14.45,-6.18,0,.022,-.003,1],[-1.26,14.45,-3.17,0,.017,-.003,1],[-1.13,14.45,-.16,0,.012,-.003,1]]};var he=i=>document.querySelector(i),Dr=matchMedia("(pointer: coarse)").matches,Tc=(i,t)=>{try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}},Fs=(i,t)=>{try{localStorage.setItem(i,JSON.stringify(t))}catch{}},gn=i=>i==null?"--.--":i.toFixed(2),Ni=i=>i.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),b0=["#d4001c","#0a4dff","#ffc000","#12b83a","#7a1fe0","#ff5a00","#00b8c4","#f0308c"],T0=["#ff4a5e","#5a90ff","#ffc933","#3ddc64","#b07aff","#ff8a3d","#2fe0ea","#ff6fb4"],mn=(i,t,e)=>i<t?t:i>e?e:i,Ga=(i,t,e)=>i+(t-i)*e,Re=Object.assign({names:["Jugador 1","Jugador 2"],fuel:120,quality:"auto"},Tc("ca.cfg",null)||(i=>i?{names:i.names,fuel:i.fuel}:{})(Tc("ul.cfg",null))),Pn=Xf(),Ec=(document.querySelector('script[src*="juego."]')?.getAttribute("src").match(/juego\.([0-9a-f]{8})\.js/)||[])[1]||"",E0="ca.record."+(()=>{let i=7;for(let t of JSON.stringify([Jh,yt]))i=i*31+t.charCodeAt(0)|0;return(i>>>0).toString(36)})(),_n=Tc(E0,null),bu=()=>_n||ss,xn=new ec({canvas:he("#c"),antialias:!0,powerPreference:"high-performance"});xn.toneMapping=Ss;xn.toneMappingExposure=1.05;xn.shadowMap.enabled=!0;xn.shadowMap.type=ys;var Au=r0(xn,Pn),Nr=Au.scene,ke=new sn(70,1,.5,6e3),Rr=h0();Nr.add(Rr.root);var as=u0();as.root.visible=!1;Nr.add(as.root);var Kn=d0(Nr),Qx={uniforms:{tDiffuse:{value:null},amt:{value:0},time:{value:0},boost:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float amt,time,boost;varying vec2 v;
  float h(float n){return fract(sin(n*91.3458)*47453.5453);}
  void main(){vec2 d=v-vec2(.5,.46);float r=length(d);float k=amt*smoothstep(.16,.72,r)*.055;
  vec3 c=vec3(0.);for(int i=0;i<10;i++){float s=1.-k*float(i)/9.;c+=texture2D(tDiffuse,vec2(.5,.46)+d*s).rgb;}c/=10.;
  float a=atan(d.y,d.x)*38.;float id=floor(a);float line=step(.86,h(id+floor(time*18.)))*smoothstep(.5,.0,abs(fract(a)-.5))*smoothstep(.3,.66,r);
  c+=vec3(.7,.85,1.)*line*boost*.55;c*=1.-.32*smoothstep(.38,.85,r);gl_FragColor=vec4(c,1.);}`},pn,g0,Xa,Fn=0,os=1,jx={ultra:3,alta:2,baja:0};function Cr(i){Fn=i??(Re.quality==="auto"?Tc("ca.nivel",Dr?2:3):jx[Re.quality]??2);let t=Math.min(devicePixelRatio||1,[1.25,1.4,1.7,2][Fn])*os;xn.setPixelRatio(t);let e=[1024,1024,2048,4096][Fn],n=Au.sun.shadow;n.mapSize.x!==e&&(n.mapSize.set(e,e),n.map?.dispose(),n.map=null),pn?.dispose(),pn=null,Fn>0&&(pn=new ac(xn,new Le(1,1,{type:Oe,samples:Fn>1?4:0})),pn.setPixelRatio(t),pn.addPass(new oc(Nr,ke)),g0=new yr(new Et(256,256),.38,.5,1.1),pn.addPass(g0),Xa=new vr(Qx),pn.addPass(Xa),pn.addPass(new lc)),w0()}var Rn={t:0,n:0,malo:0};function tv(i){if(Re.quality!=="auto"||document.hidden||i<=0||(Rn.t+=i,Rn.n++,Rn.t<1))return;let t=Rn.n/Rn.t;Rn.t=Rn.n=0,Rn.malo=t<50?Rn.malo+1:Math.max(0,Rn.malo-1),!(Rn.malo<2)&&(Rn.malo=0,os>.8?(os-=.12,Cr(Fn)):Fn>0?(os=1,Cr(Fn-1),Fs("ca.nivel",Fn)):os>.6&&(os-=.1,Cr(0)))}function w0(){let i=innerWidth,t=innerHeight;xn.setSize(i,t),pn?.setSize(i,t),ke.aspect=i/t,ke.updateProjectionMatrix()}addEventListener("resize",()=>{w0(),Pc(0,1)});var Pt="menu",ce=null,tt=fc(Pn),Mc=0,Ru=[],Sc=0,Ns=0,Cu=[],je=!1,wc=0,Ac=-1,gi={steer:0,gas:0,brake:0,digital:!0},_0=[Pn.length/3,Pn.length*2/3],Ui={p:new I,q:new Xe},jn={p:new I,q:new Xe},cs=i=>{i.p.set(...tt.p),i.q.set(...tt.q)},ev=iu(Pn,()=>0,.96),nv=jf(Pn,ss),_u=0,x0=0;function Fi(i){let t=he("#over");t.innerHTML=i?`<div class="card">${i}</div>`:"",t.style.display=i?"flex":"none",Dr&&(he("#touch").style.display=!i&&ce&&Pt!=="end"?"block":"none"),he("#time").style.visibility=i?"hidden":"visible",he("#pop").style.transition=i?"none":"",i&&(he("#pop").className=""),t.className=i&&(Pt==="ready"||Pt==="end")?"lado":"",Qn=0,setTimeout(()=>Ir(!1),0)}var Rc=i=>{he("#hud").style.display=i?"block":"none",i||(he("#touch").style.display="none")};function Pr(){Pt="menu",ce=null,Ac=-1,Rc(!1),je=!1,is(null),U0();let i=(t,e,n)=>`<button class="nav opt ${Re[t]===e?"on":""}" data-k="${t}" data-v="${e}">${n}</button>`;Fi(`<h1>CARRE<b>RITAS</b></h1>
  <p class="sub">Un circuito, un mando. Gana la vuelta m\xE1s r\xE1pida antes de quedarte sin gasolina.</p>
  <p class="sub" id="turn">\u{1F4F1}\u21BB Gira el m\xF3vil para jugar en horizontal</p>
  <div class="dos"><div><label>Pilotos (${Re.names.length})</label>
  <div id="names">${Re.names.map((t,e)=>`<input class="nav" maxlength="12" value="${Ni(t)}" data-i="${e}" style="border-color:${T0[e%8]}">`).join("")}</div>
  <div class="row"><button class="nav" data-a="minus">\u2212 piloto</button><button class="nav" data-a="plus">+ piloto</button></div></div>
  <div><label>Dep\xF3sito de cada uno</label><div class="row">${i("fuel",60,"1 min")}${i("fuel",120,"2 min")}${i("fuel",180,"3 min")}${i("fuel",300,"5 min")}</div>
  <label>Gr\xE1ficos</label><div class="row">${i("quality","auto","Auto")}${i("quality","ultra","Ultra")}${i("quality","alta","Altos")}${i("quality","baja","Ligeros")}</div></div></div>
  <button class="nav big" data-a="start">\u25B6 CORRER</button>
  <div class="pie"><p class="sub">${_n?`\u{1F3C6} R\xE9cord: <b>${gn(_n.t)} s</b> (${Ni(_n.name)})`:`Todav\xEDa no hay r\xE9cord. La casa hace <b>${gn(ss.t)} s</b>`}</p>
  <button class="nav" data-a="ayuda">\u{1F3AE} C\xF3mo se conduce</button></div>
  ${Ec?`<p class="sub" id="ver" style="opacity:.55;font-size:12px">versi\xF3n ${Ec}</p>`:""}
  ${Tu?'<p class="sub">Aqu\xED dentro el navegador no deja usar el mando. En la p\xE1gina web s\xED se podr\xE1.</p>':""}`)}function iv(){Fi(`<h2 style="font-size:28px">C\xF3mo se conduce</h2>
  <ul class="lista"><li><b>Derrapar:</b> en las curvas cerradas, gira y da un toque corto de freno <b>sin soltar el gas</b>. El derrape dura mientras sigas girando: cuanto m\xE1s giras, m\xE1s cierra la curva y m\xE1s velocidad pierdes.</li>
  <li><b>Frenar:</b> mant\xE9n el freno. Frena a tope, tambi\xE9n girando, y no se queda derrapando.</li>
  <li><b>Salir del derrape:</b> suelta el volante y recupera agarre, o da un golpe hacia el otro lado para salir antes.</li>
  <li><b>Muros:</b> rozarlos cuesta un poco; chocar de frente, mucho.</li>
  <li><b>Al soltar el volante:</b> el coche sigue recto hacia donde apunta. Nada lo endereza por ti.</li>
  <li><b>En el aire:</b> el coche sigue girando como despeg\xF3. Un toque de freno lo deja quieto para caer plano.</li></ul>
  <table class="mandos"><tr><td></td><td>Mando de PS4</td><td>Teclado</td><td>M\xF3vil</td></tr>
  <tr><td>Girar</td><td>Palanca izquierda</td><td>\u2190 \u2192</td><td>Barra \u25C0 \u25B6 (se puede deslizar)</td></tr>
  <tr><td>Acelerar</td><td>R2 o \u2715</td><td>\u2191</td><td>Solo</td></tr>
  <tr><td>Frenar / derrapar</td><td>L2 o \u25A2</td><td>\u2193 o espacio</td><td>FRENO</td></tr>
  <tr><td>Dejar el intento</td><td>\u25B3</td><td>R</td><td>\u21BA</td></tr>
  <tr><td>Pausa</td><td>OPTIONS</td><td>Esc</td><td>\u275A\u275A</td></tr></table>
  <button class="nav big" data-a="menu">Volver</button>
  <p class="help">Coche: adaptado de <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">\xABCar Concept\xBB</a> de Eric Chadwick (Darmstadt Graphics Group), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, sobre un modelo libre de Unity Fan; pintura y kit de carreras propios.${hu||""}</p>`)}function sv(){Tr(),Ac=-1,ce={players:Re.names.map((i,t)=>({name:i.trim()||`Jugador ${t+1}`,color:T0[t%8],num:t+1,fuel:Re.fuel,best:null,tries:0,laps:0})),cur:-1},A0()}function A0(){let i=ce.players.length;for(let t=1;t<=i;t++){let e=(ce.cur+t)%i;if(ce.players[e].fuel>0)return ce.cur=e,e===Ac?(Pu(),R0(),Rc(!0),Za(),P0(1.6)):C0()}rv()}function Pu(){tt=fc(Pn),Ru=[],Sc=0,Ns=0,Cu=[],cs(jn),cs(Ui),$a=!0,Kn.limpia(),wu=0}var R0=()=>{let i=ce.players[ce.cur];Rr.viste(b0[(i.num-1)%8],i.num)};function C0(){Pt="ready",Pu(),R0(),Rc(!0),Za(),Ac=ce.cur;let i=ce.players[ce.cur],t=[...ce.players].filter(e=>e.best!=null).sort((e,n)=>e.best-n.best)[0];Fi(`<p class="sub">${ce.players.length>1?"Pasa el mando a":"Al volante"}</p><h2 style="color:${i.color}">${Ni(i.name)}</h2>
  <p>\u26FD Te quedan <b>${i.fuel.toFixed(1)} s</b> de gasolina</p>
  <p class="sub">${t?`A batir: <b>${gn(t.best)} s</b> de ${Ni(t.name)}`:_n?`R\xE9cord: <b>${gn(_n.t)} s</b> de ${Ni(_n.name)}`:`Nadie ha marcado tiempo todav\xEDa. El coche transparente es el de la casa: <b>${gn(ss.t)} s</b>`}</p>
  ${i.tries?"":`<p class="truco">En las curvas con flechas amarillas, gira y da un toque corto de ${Dr?"FRENO":Ya?"L2":"\u2193"} para derrapar, sin soltar el gas. Si lo mantienes, frena.</p>`}
  <button class="nav big" data-a="go">${Ya?"\u2715 ":""}SALIR</button>`)}function P0(i=3){Tr(),Pt="count",Mc=i,Fi(""),Li(440,.2),he("#count").textContent=Math.ceil(i)}function Us(i,t="#fff",e=1600){let n=he("#pop");n.textContent=i,n.style.color=t,n.className="",n.offsetWidth,n.className="show",clearTimeout(Us.t),Us.t=setTimeout(()=>n.className="",e)}function Lr(i){let t=ce.players[ce.cur];t.tries++;let e,n="";if(is(null),i==="lap"){let r=Math.round(tt.t*100)/100;t.laps++;let a=t.best,o=a==null||r<a;o&&(t.best=r),e=`<h2>${gn(r)} s</h2>`,n=o?a==null?"Tu primera vuelta":`Bajas ${(a-r).toFixed(2)} s`:`Tu mejor sigue en ${gn(t.best)} s`,(!_n||r<_n.t)&&(_n={t:r,name:t.name,ghost:Ru,cp:Cu},Fs(E0,_n),n="\u{1F3C6} \xA1R\xC9CORD DEL CIRCUITO!"),r<ss.t&&(a==null||a>=ss.t)&&(n+="<br>\xA1Has ganado a la casa!"),_c()}else i==="fuel"?(t.fuel=0,e="<h2>\u26FD Sin gasolina</h2>",n="La vuelta a medias no cuenta",Li(160,.6,"sawtooth",.25)):(e="<h2>Intento abandonado</h2>",n="La gasolina gastada no vuelve");t.fuel<.5&&(t.fuel=0),Pt="result",wc=0,Za();let s=[...ce.players].sort((r,a)=>(r.best??1e9)-(a.best??1e9)).map((r,a)=>`<tr><td>${a+1}</td><td style="color:${r.color}">${Ni(r.name)}</td><td>${gn(r.best)}</td><td>${r.fuel>0?"\u26FD "+Math.ceil(r.fuel)+" s":"fuera"}</td></tr>`).join("");Fi(`<p class="sub" style="color:${t.color}">${Ni(t.name)}</p>${e}<p>${n}</p><table>${s}</table><button class="nav big" data-a="next">Siguiente \u25B6</button>`)}function rv(){Pt="end",Rc(!1),Pu();let i=[...ce.players].sort((e,n)=>(e.best??1e9)-(n.best??1e9)),t=i[0];t.best!=null&&(_c(),Rr.viste(b0[(t.num-1)%8],t.num)),Fi(`<p class="sub">Todos sin gasolina</p><h2 style="color:${t.best!=null?t.color:"#fff"}">${t.best!=null?"\u{1F3C6} "+Ni(t.name):"Nadie complet\xF3 la vuelta"}</h2>
  <table>${i.map((e,n)=>`<tr><td>${["\u{1F947}","\u{1F948}","\u{1F949}"][n]||n+1}</td><td style="color:${e.color}">${Ni(e.name)}</td><td>${gn(e.best)}</td><td>${e.laps} de ${e.tries} intentos</td></tr>`).join("")}</table>
  <button class="nav big" data-a="start">Revancha</button><button class="nav" data-a="menu">Men\xFA</button>`)}function Cc(){Pt!=="run"&&Pt!=="count"||(je=!0,is(null),Fi('<h2>Pausa</h2><button class="nav big" data-a="resume">Seguir</button><button class="nav" data-a="retry">Abandonar intento</button><button class="nav" data-a="mute">\u{1F50A} Sonido s\xED/no</button><button class="nav" data-a="menu">Salir al men\xFA</button>'))}function qa(i){Tr(),i==="start"?sv():i==="go"?P0():i==="next"?A0():i==="menu"?Pr():i==="ayuda"?iv():i==="resume"?(je=!1,Fi("")):i==="retry"?(je=!1,Fi(""),Pt==="run"?Lr("quit"):C0()):i==="mute"?Us(mu()?"Sonido apagado":"Sonido encendido"):i==="plus"&&Re.names.length<16?(Re.names.push(`Jugador ${Re.names.length+1}`),Fs("ca.cfg",Re),Pr()):i==="minus"&&Re.names.length>1&&(Re.names.pop(),Fs("ca.cfg",Re),Pr())}he("#over").addEventListener("click",i=>{let t=i.target.closest("button");if(t)if(t.dataset.k){let e=t.dataset.k;Re[e]=e==="fuel"?+t.dataset.v:t.dataset.v,Fs("ca.cfg",Re),e==="quality"&&(os=1,Rn.malo=0,Re.quality==="auto"&&Fs("ca.nivel",Dr?2:3),Cr());let n=Qn,s=he(".card")?.scrollTop;Pr(),he(".card")&&(he(".card").scrollTop=s),setTimeout(()=>{Qn=n,Ir(!1,!0)},5)}else qa(t.dataset.a)});he("#over").addEventListener("input",i=>{i.target.dataset.i!=null&&(Re.names[+i.target.dataset.i]=i.target.value,Fs("ca.cfg",Re))});var Qn=0,I0=()=>[...document.querySelectorAll("#over .nav")];function Ir(i=!0,t){let e=I0();if(e.length){if(e.forEach(n=>n.classList.remove("foc")),!i&&!t){let n=e.findIndex(s=>s.classList.contains("big"));n>=0&&(Qn=n)}Qn=(Qn+e.length)%e.length,Ya&&(e[Qn].classList.add("foc"),e[Qn].scrollIntoView({block:"nearest"}))}}var Cn={},ls={x:0,b:0};addEventListener("keydown",i=>{if(i.target.tagName!=="INPUT"&&(Cn[i.code]=1,/Arrow|Space/.test(i.code)&&i.preventDefault(),i.code==="Escape"&&(je?qa("resume"):Cc()),i.code==="KeyR"&&Pt==="run"&&!je&&Lr("quit"),(i.code==="Enter"||i.code==="Space")&&!i.repeat)){let t=he("#over .big");t&&Pt!=="menu"&&!(Pt==="result"&&wc<.6)&&(i.preventDefault(),qa(t.dataset.a))}});addEventListener("keyup",i=>Cn[i.code]=0);addEventListener("blur",()=>{for(let i in Cn)Cn[i]=0});document.addEventListener("visibilitychange",()=>{document.hidden&&Cc()});{let i=he("#vol"),t=he("#pomo"),e=null,n=a=>{let o=i.getBoundingClientRect(),l=a.clientX-o.left-o.width/2;ls.x=Math.abs(l)<8?0:mn(Math.sign(l)*(Math.abs(l)-8)/46,-1,1),t.style.transform=`translateX(${mn(l,-o.width*.34,o.width*.34)}px)`,i.classList.add("on")},s=a=>{a.pointerId===e&&(e=null,ls.x=0,t.style.transform="",i.classList.remove("on"))};i.addEventListener("pointerdown",a=>{a.preventDefault(),e=a.pointerId,i.setPointerCapture(e),Tr(),n(a)}),i.addEventListener("pointermove",a=>{a.pointerId===e&&n(a)});for(let a of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(a,s);let r=he("#tb");r.addEventListener("pointerdown",a=>{a.preventDefault(),r.setPointerCapture(a.pointerId),ls.b=1,r.classList.add("on")});for(let a of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(a,()=>{ls.b=0,r.classList.remove("on")})}he("#tx").addEventListener("click",()=>{Pt==="run"&&Lr("quit")});he("#tp").addEventListener("click",()=>Cc());document.addEventListener("contextmenu",i=>i.preventDefault());async function L0(){if(!(!Ec||!/^https?:$/.test(location.protocol)||Pt==="run"||Pt==="count"))try{let i=(await(await fetch("version.json?"+Date.now(),{cache:"no-store"})).json()).juego;if(!/^[0-9a-f]{8}$/.test(i)||i===Ec||sessionStorage.getItem("ca.ver")===i||ce||Pt!=="menu")return;sessionStorage.setItem("ca.ver",i);let t=new URL(location.href);t.searchParams.set("v",i),location.replace(t)}catch{}}setTimeout(L0,1500);setInterval(L0,6e4);var Ya=!1,v0=[],Tu=!1;function D0(){if(Tu)return null;try{return[...navigator.getGamepads?.()||[]].find(i=>i&&i.connected)||null}catch{return Tu=!0,Pt==="menu"&&Pr(),null}}addEventListener("gamepadconnected",()=>{Ya=!0,Us("\u{1F3AE} Mando conectado","#8cff2e"),Ir()});function av(){let i=(Cn.ArrowRight||Cn.KeyD||0)-(Cn.ArrowLeft||Cn.KeyA||0),t=!0;ls.x&&(i=ls.x);let e=Cn.ArrowUp||Cn.KeyW?1:0,n=Cn.ArrowDown||Cn.KeyS||Cn.Space||ls.b?1:0;Dr&&(e=ls.b&&(tt.vel<4||tt.frenoD>.28)?0:1);let s=D0();if(s){Ya=!0;let r=s.axes[0]||0,a=.08,o=c=>s.buttons[c]?s.buttons[c].value:0;Math.abs(r)>a&&(i=Math.sign(r)*Math.pow(Math.min(1,(Math.abs(r)-a)/(.96-a)),1.35),t=!1),o(14)&&(i=-1,t=!0),o(15)&&(i=1,t=!0),i||(t=!1),e=Math.max(e,o(7),o(0)>.5?1:0),n=Math.max(n,o(6),o(2)>.5?1:0,o(1)>.5?1:0);let l=c=>o(c)>.5&&!v0[c];if(he("#over").style.display==="flex"&&((l(12)||l(14))&&(Qn--,Ir()),(l(13)||l(15))&&(Qn++,Ir()),l(0)&&!(Pt==="result"&&wc<.8))){Ir();let c=I0()[Qn];c?.tagName==="BUTTON"&&c.click()}l(9)&&(je?qa("resume"):Cc()),l(3)&&Pt==="run"&&!je&&Lr("quit"),v0=s.buttons.map(c=>c.value>.5)}gi.steer=mn(i,-1,1),gi.gas=Math.min(1,e),gi.brake=Math.min(1,n),gi.digital=t}var Eu=!1,wu=0,xu=0,ov=!1,y0=!1,bc=0,vu=1,Wa={steer:0,gas:1,brake:0};function N0(i){if(!je)if(Pt==="count"){let t=Math.ceil(Mc);Mc-=i;let e=Math.ceil(Mc);e!==t&&(he("#count").textContent=e>0?e:"",e>0?Li(440,.2):(Li(880,.5),Pt="run",Us("\xA1YA!","#8cff2e",700)))}else if(Pt==="run"){let t=ce.players[ce.cur];if(Eu&&(Wa=pc(Pn,tt,ev)),yu(Eu?Wa:gi,i),t.fuel-=i,Sc+=i,Sc>=1/30&&(Sc-=1/30,Ru.push([...tt.p,...tt.q].map(e=>Math.round(e*1e3)/1e3))),Ns<_0.length&&tt.sTot>=_0[Ns]){if(Cu.push(Math.round(tt.t*100)/100),bu().cp?.[Ns]!=null){let e=tt.t-bu().cp[Ns];Us((e<=0?"\u2212":"+")+Math.abs(e).toFixed(2),e<=0?"#8cff2e":"#ff4d4d")}else Us(gn(tt.t));Li(700+Ns*120,.12,"triangle",.2),Ns++}tt.done?Lr("lap"):t.fuel<=0&&(t.fuel=0,Lr("fuel"))}else if(Pt==="result"){if(wc+=i,tt.vel>.5){tt.done=!1;let t=tt.t,e=tt.sTot;tt.sTot=0,yu({...pc(Pn,tt),gas:0,brake:.35},i),tt.t=t,tt.sTot=e}}else Pt==="menu"&&(Wa=nv(tt),yu(Wa,i),tt.done&&U0())}function yu(i,t){let e=tt.fell;tt.recoloca=0,Qf(Pn,tt,i,t),(tt.fell!==e||tt.recoloca)&&(cs(jn),cs(Ui),$a=!0,Kn.limpia(),Pt==="run"&&tt.fell!==e&&Ls(900,.3,.25,200)),lv(t)}function U0(){tt=fc(Pn),cs(jn),cs(Ui),$a=!0,Kn.limpia()}var xc=0,Mu=0,mi={a:0,t:0},Jn=i=>new I(i[0],i[1],i[2]);function lv(i){_u-=i,xc-=i,Mu-=i;let t=Jn(tt.n),e=Jn(tt.v);if(tt.hit>2?(mi.a=Math.max(mi.a,Math.min(1.2,tt.hit/22)),_u<=0&&(uu(Math.min(1,tt.hit/25)),_u=.18,vc(Math.min(1,tt.hit/18),90+tt.hit*6)),Kn.chispa(Jn(nu(tt,-tt.raspaLado*1.05,-.05,1.8)),t,e,Math.min(3,tt.hit/6))):tt.raspa>.8&&tt.vel>15&&Mu<=0&&(Mu=.016,Kn.chispa(Jn(nu(tt,-tt.raspaLado*1.05,-.1+Math.random()*.3,Math.random()*3.6-1.8)),t,e,.35),vc(.22,40)),tt.landed>4){let c=Math.min(1,tt.landed/24);if(mi.a=Math.max(mi.a,c*.9),du(c),vc(c,160),c>.3)for(let h=0;h<4;h++)Kn.golpe(Jn(eu(tt,h)),t,e,c)}tt.boostT>0&&!y0&&(pu(),vc(.35,260)),y0=tt.boostT>0,ov=tt.air,tt.marcha!==vu&&(tt.marcha>vu&&tt.gas>.5&&(bc=1,fu()),vu=tt.marcha),bc=Math.max(0,bc-i*7);let n=Jn(tt.l),s=mn((tt.dr-.15)*1.2,0,1)*mn(tt.vel/25,0,1),r=tt.gas>.6&&tt.vel<15&&Pt==="run"?1-tt.vel/15:0,a=tt.brake>.6&&tt.vel>8&&tt.dr<.3?.5:0,o=Math.max(s,r*.8,a,mn((tt.patina[1]-1.15)*.8,0,.7)),l=Math.max(s*.35,a,mn((tt.patina[0]-.97)*6,0,.22)*mn(tt.vel/40,0,1));tt.chirria=tt.air?0:Math.max(o,l*1.3);for(let c=0;c<4;c++){let h=tt.toca[c]?c<2?l:o:0,f=Jn(eu(tt,c));Kn.marca(c,f,t,n,h,c<2?.13:.16),xc<=0&&h>.22&&Kn.humo(f,e,t,Math.min(1,h*1.1))}xc<=0&&(xc=Fn>1?1/70:1/45)}function vc(i,t){let e=D0();try{e?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:mn(i,0,1),weakMagnitude:mn(i*.7,0,1)})?.catch?.(()=>{}),Dr&&i>.3&&Pt==="run"&&performance.now()-x0>120&&(x0=performance.now(),navigator.vibrate?.(Math.min(60,t*i*.4)))}catch{}}var $a=!0,Ds=0,We={d:new I(0,0,1),u:new I(0,1,0),dist:6.3,lat:0,roll:0,mezcla:1,p:new I},Di=new I,Er=new Xe,rs=new I,Su=new I,wr=new I,Ar=(i,t)=>1-Math.exp(-i*t);function Pc(i,t=1){Ds+=i,Di.lerpVectors(Ui.p,jn.p,t),Er.slerpQuaternions(Ui.q,jn.q,t),Rr.root.position.copy(Di),Rr.root.quaternion.copy(Er);let e=Pt==="run"||Pt==="menu",n=tt.q2||Un(Pn,tt.s),s=Jn(n.n),r=Jn(tt.v),a=Math.min(1,tt.vel/91),o=mn(tt.boostT*2.5,0,1);i>0&&(xu+=((tt.vel-wu)/i-xu)*Ar(i,8),wu=tt.vel),Rr.mueve({comp:tt.comp,delta:Pt==="ready"?Math.sin(Ds*.8)*.35:tt.delta,vel:e||Pt==="result"?tt.vel:0,brake:Pt==="count"||Pt==="ready"?0:Pt==="menu"?Wa.brake:Pt==="result"?.4:gi.brake,boost:Math.max(o,bc*.45),dr:tt.dr},i,Ds);let l=bu().ghost,c=Math.floor(tt.t*30);if(as.root.visible=Pt==="run"&&!!l&&c<l.length,as.root.visible){let y=l[c],b=l[Math.min(l.length-1,c+1)],M=tt.t*30-c;as.root.position.set(Ga(y[0],b[0],M),Ga(y[1],b[1],M),Ga(y[2],b[2],M)),as.root.quaternion.set(y[3],y[4],y[5],y[6]).slerp(cv.set(b[3],b[4],b[5],b[6]),M),as.mat.uniforms.a.value=mn((as.root.position.distanceTo(Di)-2)/7,.12,1)}let h=ke.aspect<1,f=wr.set(0,0,1).applyQuaternion(Er).clone(),u=tt.air?1:0,_=u?new I(0,1,0).applyQuaternion(Er).multiplyScalar(.45).add(new I(0,.55,0)).normalize():s,d=tt.vel<6?0:u?.85:Ga(0,.78,tt.dr);if(d){let y=r.clone().normalize();y.dot(f)>.2&&f.lerp(y,d).normalize()}Su.crossVectors(f,_).normalize(),$a?(We.d.copy(f),We.u.copy(_),We.dist=6.3,We.lat=0):(We.d.lerp(f,Ar(i,n.loop?16:Ga(9,13,a))).normalize(),We.u.lerp(_,Ar(i,u?2.2:n.loop?14:7)).normalize());let x=(h?9.6:6.1)+mn(xu*.022,-.55,.8)+o*.9;We.dist+=(x-We.dist)*Ar(i,4);let p=Di.clone();u||p.addScaledVector(s,-(tt.h-Sr)*.8),We.lat+=((u?0:mn(tt.giro*tt.vel*4e-4,-.025,.025))-We.lat)*Ar(i,4),mi.a=Math.max(0,mi.a-i*2.6),mi.t+=i;let m=mi.a*mi.a*.22+a*a*.006+o*.02,v=mi.t;if(Pt==="ready"||Pt==="end"){let y=Ds*.32+2.4,b=wr.set(0,0,1).applyQuaternion(Er).clone(),M=new I().crossVectors(b,s),g=h?9.5:6.4;ke.position.copy(Di).addScaledVector(M,Math.sin(y)*g).addScaledVector(b,Math.cos(y)*g).addScaledVector(s,1.15+.5*Math.sin(Ds*.21)),ke.up.copy(s),ke.lookAt(wr.copy(Di).addScaledVector(s,.1))}else{rs.copy(p).addScaledVector(We.d,-We.dist).addScaledVector(We.u,h?3.3:1.95);let y=As(Pn,[rs.x,rs.y,rs.z],tt.i);if(!y.gap&&Math.abs(y.d)<15&&y.h>-6){y.h<1&&rs.addScaledVector(Jn(y.up),1-y.h);let b=Math.abs(y.d)-(10.5-.5);b>0&&y.h<4&&!tt.air&&rs.addScaledVector(Jn(y.r),-b*Math.sign(y.d))}rs.addScaledVector(Su,Math.sin(v*71)*m).addScaledVector(We.u,Math.sin(v*83+1)*m),ke.position.copy(rs),ke.up.copy(We.u).addScaledVector(Su,We.lat),ke.lookAt(wr.copy(p).addScaledVector(We.d,7).addScaledVector(We.u,h?.9:.78))}if($a=!1,Pt==="ready"||Pt==="end"){let y=innerWidth,b=innerHeight;ke.setViewOffset(y,b,h?0:-y*.2,h?b*.2:0,y,b)}else ke.view?.enabled&&ke.clearViewOffset();let S=Pt==="ready"||Pt==="end"?h?52:40:(h?70:52)+15*Math.pow(a,1.6)+o*7;if(Math.abs(ke.fov-S)>.03&&(ke.fov+=(S-ke.fov)*(i?Ar(i,5):1),ke.updateProjectionMatrix()),Au.update(Ds,Di),!tt.air||tt.h<6?Kn.sombra(Di.clone().addScaledVector(s,-tt.h),s,wr.set(0,0,1).applyQuaternion(Er).clone().addScaledVector(s,-wr.dot(s)).normalize(),Math.max(0,tt.h-Sr)):Kn.sombra(Di,s,new I(0,0,1),9),Kn.paso(je?0:i,xn.domElement.height),pn){let y=e?1:0;Xa.uniforms.amt.value=y*(Math.max(0,a-.45)*.8+o*.5),Xa.uniforms.boost.value=y*o,Xa.uniforms.time.value=Ds,pn.render(i)}else xn.render(Nr,ke)}var cv=new Xe;function Za(){if(!ce)return;let i=ce.players[ce.cur],t=(s,r)=>{let a=he(s);a.textContent!==r&&(a.textContent=r)};t("#who",i.name),he("#who").style.color=i.color,t("#best","Tu mejor "+gn(i.best)),t("#rec",_n?"\u{1F3C6} "+gn(_n.t):"\u{1F3C1} "+gn(ss.t)),t("#time",gn(Pt==="run"||Pt==="result"?tt.t:0)),t("#kmh",String(Math.round(tt.vel*3.6))),t("#mar",Pt==="run"&&tt.vel>2?tt.marcha+"\xAA":"N");let e=i.fuel/Re.fuel,n=he("#fuelbar");n.style.transform=`scaleX(${e.toFixed(3)})`,n.style.background=e>.35?"linear-gradient(90deg,#1ed760,#8cff2e)":e>.15?"#ffc400":"#ff3b3b",t("#fuels",i.fuel.toFixed(1)+" s"),he("#fuel").classList.toggle("low",Pt==="run"&&i.fuel<10)}function F0(){Pt==="run"&&!je?is({v:tt.vel,gas:gi.gas,marcha:tt.marcha,aire:tt.air,chirria:tt.chirria||0,raspa:tt.raspa,cambio:tt.cambio,turbo:tt.boostT}):Pt==="count"&&!je?is({v:0,gas:gi.gas,marcha:1,aire:!1,chirria:0,raspa:0,parado:!0}):is(null)}var M0=0,yc=0,O0=!1,S0=0;function Zn(i){requestAnimationFrame(Zn);let t=Math.min(.1,(i-M0)/1e3||0);if(M0=i,!O0){if(av(),tv(t),!je)for(yc+=t;yc>=Pi;)Ui.p.copy(jn.p),Ui.q.copy(jn.q),N0(Pi),cs(jn),yc-=Pi;if(Pt==="run"&&!je){let e=ce.players[ce.cur];e.fuel<10&&(S0-=t)<=0&&(Li(990,.08,"square",.12),S0=Math.max(.25,e.fuel/10))}F0(),ce&&Za(),Pc(je?0:t,je?1:yc/Pi),/[?&]diag/.test(location.search)&&(Zn.n=(Zn.n||0)+1,Zn.a=(Zn.a||0)+t,Zn.a>1&&(he("#diag").textContent=Math.round(Zn.n/Zn.a)+" fps \xB7 calidad "+Fn+" \xB7 nitidez "+os.toFixed(2),Zn.n=Zn.a=0))}}Cr();Pr();requestAnimationFrame(Zn);window.__ca={get state(){return Pt},get G(){return ce},get car(){return tt},get record(){return _n},get nivel(){return Fn},action:qa,cfg:Re,inp:gi,scene:Nr,camera:ke,renderer:xn,A:gu,stop(i=!0){O0=i},auto(i){Eu=i},quality(i){Re.quality=i,Cr()},manda(i){Object.assign(gi,i)},run(i,t=!0){let e=Math.round(i/Pi),n=Math.round(1/60/Pi);for(let s=0;s<e;s++)Ui.p.copy(jn.p),Ui.q.copy(jn.q),N0(Pi),cs(jn),s%n===0&&(Is.t+=1/60,F0(),(e-s)/n<150&&hv(1/60));ce&&Za(),t&&Pc(1/60)}};function hv(i){let t=xn.render,e=pn;pn=null,xn.render=()=>{},Pc(i),xn.render=t,pn=e}})();
