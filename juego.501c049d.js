(()=>{var H0=Object.defineProperty;var V0=(i,t)=>{for(var e in t)H0(i,e,{get:t[e],enumerable:!0})};var Sd=0,fh=1,bd=2;var xs=1,Td=2,ur=3,ci=0,Xe=1,be=2,Ti=0,dr=1,Ei=2,ph=3,mh=4,Ed=5;var vs=100,wd=101,Ad=102,Rd=103,Cd=104,Pd=200,Id=201,Ld=202,Dd=203,gh=204,_h=205,Nd=206,Ud=207,Fd=208,Od=209,Bd=210,zd=211,kd=212,Hd=213,Vd=214,Po=0,Io=1,Lo=2,Qs=3,Do=4,No=5,Uo=6,Fo=7,xh=0,Gd=1,Wd=2,hi=0,ga=1,_a=2,xa=3,ys=4,va=5,ya=6,Ma=7;var vh=300,wi=301,$i=302,Sa=303,ba=304,gs=1e3,ii=1001,Oo=1002,we=1003,cl=1004;var yh=1005;var nn=1006,Xd=1007;var Ms=1008;var cn=1009,Mh=1010,Sh=1011,fr=1012,hl=1013,qn=1014,Sn=1015,Oe=1016,ul=1017,dl=1018,Ss=1020,bh=35902,Th=35899,Eh=1021,wh=1022,Yn=1023,si=1026,ui=1027,fl=1028,pl=1029,Zi=1030,ml=1031;var gl=1033,Ta=33776,Ea=33777,wa=33778,Aa=33779,_l=35840,xl=35841,vl=35842,yl=35843,Ml=36196,Sl=37492,bl=37496,Tl=37488,El=37489,Ra=37490,wl=37491,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Nl=37815,Ul=37816,Fl=37817,Ol=37818,Bl=37819,zl=37820,kl=37821,Hl=36492,Vl=36494,Gl=36495,Wl=36283,Xl=36284,Ca=36285,ql=36286;var Vr=2300,Bo=2301,Ro=2302,rh=2303,ah=2400,oh=2401,lh=2402;var qd=3200;var Yl=0,Yd=1,Ai="",Ve="srgb",Gr="srgb-linear",Wr="linear",ne="srgb";var Co=7680;var $d=519,Zd=512,Jd=513,Kd=514,Ah=515,Qd=516,jd=517,Rh=518,Ch=519,Ph=35044,Ri=35048;var Ih="300 es",Ln=2e3,js=2001;function G0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var W0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(W0.Float16Array=Float16Array);function X0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){let i=Xr("canvas");return i.style.display="block",i}var Hu={},tr=null;function qr(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function ef(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=ef(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Nt(...i){i=ef(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){let t=i.join(" ");t in Hu||(Hu[t]=!0,It(...i))}function nf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sf={[Po]:Po,[Lo]:Uo,[Do]:Do,[Qs]:No,[Io]:Io,[Uo]:Lo,[Fo]:Fo,[No]:Qs},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nc=Math.PI/180,zo=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function q0(i,t){return(i%t+t)%t}function Uc(i,t,e){return(1-e)*i+e*t}function $l(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(f!==x||l!==h||c!==d||u!==g){let m=l*h+c*d+u*g+f*x;m<0&&(h=-h,d=-d,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);p=Math.sin(p*v)/w,o=Math.sin(o*v)/w,l=l*p+h*o,c=c*p+d*o,u=u*p+g*o,f=f*p+x*o}else{l=l*p+h*o,c=c*p+d*o,u=u*p+g*o,f=f*p+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+u*f+l*d-c*h,t[e+1]=l*g+u*h+c*f-o*d,t[e+2]=c*g+u*d+o*h-l*f,t[e+3]=u*g-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fc.copy(this).projectOnVector(t),this.sub(Fc)}reflect(t){return this.sub(Fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new L,Vu=new Ge,zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],w=s[4],y=s[7],T=s[2],M=s[5],_=s[8];return r[0]=a*x+o*v+l*T,r[3]=a*m+o*w+l*M,r[6]=a*p+o*y+l*_,r[1]=c*x+u*v+f*T,r[4]=c*m+u*w+f*M,r[7]=c*p+u*y+f*_,r[2]=h*x+d*v+g*T,r[5]=h*m+d*w+g*M,r[8]=h*p+d*y+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,g=e*f+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oc.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oc.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oc=new zt,Gu=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y0(){let i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:Gu,fromXYZ:Wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:Gu,fromXYZ:Wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var $t=Y0();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=Xr("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$0=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bc(s[a].image)):r.push(Bc(s[a]))}else r=Bc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Z0=0,zc=new L,sn=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=nn,a=Ms,o=Yn,l=cn,c=i.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=bs(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=vh;sn.DEFAULT_ANISOTROPY=1;var de=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(d+1)/2,T=(p+1)/2,M=(u+h)/4,_=(f+x)/4,E=(g+m)/4;return w>y&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=_/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=E/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pe=class extends Ho{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yr=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var jt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,f,h,d,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,d,g,x,m)}set(t,e,n,s,r,a,o,l,c,u,f,h,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,g=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,g=c*u,x=c*f;e[0]=h+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-g,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,g=c*u,x=c*f;e[0]=h-x*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,g=o*u,x=o*f;e[0]=l*u,e[4]=g*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-h*f,e[8]=g*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+g,e[10]=h-x*f}else if(t.order==="XZY"){let h=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=a*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(J0,t,K0)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Bi.crossVectors(n,xn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Bi.crossVectors(n,xn)),Bi.normalize(),Ka.crossVectors(xn,Bi),s[0]=Bi.x,s[4]=Ka.x,s[8]=xn.x,s[1]=Bi.y,s[5]=Ka.y,s[9]=xn.y,s[2]=Bi.z,s[6]=Ka.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],w=n[7],y=n[11],T=n[15],M=s[0],_=s[4],E=s[8],P=s[12],R=s[1],D=s[5],B=s[9],I=s[13],k=s[2],F=s[6],Y=s[10],z=s[14],X=s[3],O=s[7],G=s[11],j=s[15];return r[0]=a*M+o*R+l*k+c*X,r[4]=a*_+o*D+l*F+c*O,r[8]=a*E+o*B+l*Y+c*G,r[12]=a*P+o*I+l*z+c*j,r[1]=u*M+f*R+h*k+d*X,r[5]=u*_+f*D+h*F+d*O,r[9]=u*E+f*B+h*Y+d*G,r[13]=u*P+f*I+h*z+d*j,r[2]=g*M+x*R+m*k+p*X,r[6]=g*_+x*D+m*F+p*O,r[10]=g*E+x*B+m*Y+p*G,r[14]=g*P+x*I+m*z+p*j,r[3]=v*M+w*R+y*k+T*X,r[7]=v*_+w*D+y*F+T*O,r[11]=v*E+w*B+y*Y+T*G,r[15]=v*P+w*I+y*z+T*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15],v=l*d-c*h,w=o*d-c*f,y=o*h-l*f,T=a*d-c*u,M=a*h-l*u,_=a*f-o*u;return e*(x*v-m*w+p*y)-n*(g*v-m*T+p*M)+s*(g*w-x*T+p*_)-r*(g*y-x*M+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=e*o-n*a,w=e*l-s*a,y=e*c-r*a,T=n*l-s*o,M=n*c-r*o,_=s*c-r*l,E=u*x-f*g,P=u*m-h*g,R=u*p-d*g,D=f*m-h*x,B=f*p-d*x,I=h*p-d*m,k=v*I-w*B+y*D+T*R-M*P+_*E;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/k;return t[0]=(o*I-l*B+c*D)*F,t[1]=(s*B-n*I-r*D)*F,t[2]=(x*_-m*M+p*T)*F,t[3]=(h*M-f*_-d*T)*F,t[4]=(l*R-a*I-c*P)*F,t[5]=(e*I-s*R+r*P)*F,t[6]=(m*y-g*_-p*w)*F,t[7]=(u*_-h*y+d*w)*F,t[8]=(a*B-o*R+c*E)*F,t[9]=(n*R-e*B-r*E)*F,t[10]=(g*M-x*y+p*v)*F,t[11]=(f*y-u*M-d*v)*F,t[12]=(o*P-a*D-l*E)*F,t[13]=(e*D-n*P+s*E)*F,t[14]=(x*w-g*T-m*v)*F,t[15]=(u*T-f*w+h*v)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,g=r*f,x=a*u,m=a*f,p=o*f,v=l*c,w=l*u,y=l*f,T=n.x,M=n.y,_=n.z;return s[0]=(1-(x+p))*T,s[1]=(d+y)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(h+p))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(g+w)*_,s[9]=(m-v)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,u=1/o,f=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,e.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Ln)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===js)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Ln)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===js)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new L,zn=new jt,J0=new L(0,0,0),K0=new L(1,1,1),Bi=new L,Ka=new L,xn=new L,Xu=new jt,qu=new Ge,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qu.setFromEuler(this),this.setFromQuaternion(qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Q0=0,Yu=new L,zs=new Ge,_i=new jt,Qa=new L,Ur=new L,j0=new L,tp=new Ge,$u=new L(1,0,0),Zu=new L(0,1,0),Ju=new L(0,0,1),Ku={type:"added"},ep={type:"removed"},ks={type:"childadded",child:null},kc={type:"childremoved",child:null},Hc=!0,Vc=!0,Je=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Wn,n=new Ge,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new zt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Hc,this.matrixWorldAutoUpdate=Vc,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis($u,t)}rotateY(t){return this.rotateOnAxis(Zu,t)}rotateZ(t){return this.rotateOnAxis(Ju,t)}translateOnAxis(t,e){return Yu.copy(t).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($u,t)}translateY(t){return this.translateOnAxis(Zu,t)}translateZ(t){return this.translateOnAxis(Ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Ur,Qa,this.up):_i.lookAt(Qa,Ur,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(_i),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),ks.child=t,this.dispatchEvent(ks),ks.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ep),kc.child=t,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,j0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vc=t}};Je.DEFAULT_UP=new L(0,1,0);var Ce=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},np={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(np)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},us={h:0,s:0,l:0};function Gc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=q0(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Gc(a,r,t+1/3),this.g=Gc(a,r,t),this.b=Gc(a,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return $t.workingToColorSpace(Ze.copy(this),t),Math.round(Zt(Ze.r*255,0,255))*65536+Math.round(Zt(Ze.g*255,0,255))*256+Math.round(Zt(Ze.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Ve){$t.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(us),kn.s===0&&(kn.h=us.h),us.s===0&&(us.h=kn.h);let n=Uc(kn.h,us.h,e),s=Uc(kn.s,us.s,e),r=Uc(kn.l,us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Mt;Mt.NAMES=of;var Zr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Mt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ir=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new L,xi=new L,Wc=new L,vi=new L,Hs=new L,Vs=new L,Qu=new L,Xc=new L,qc=new L,Yc=new L,$c=new de,Zc=new de,Jc=new de,Jr=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),xi.subVectors(n,e),Wc.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(xi),l=Hn.dot(Wc),c=xi.dot(xi),u=xi.dot(Wc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return $c.setScalar(0),Zc.setScalar(0),Jc.setScalar(0),$c.fromBufferAttribute(t,e),Zc.fromBufferAttribute(t,n),Jc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($c,r.x),a.addScaledVector(Zc,r.y),a.addScaledVector(Jc,r.z),a}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),xi.subVectors(t,e),Hn.cross(xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Hn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Vs.subVectors(r,n),Xc.subVectors(t,n);let l=Hs.dot(Xc),c=Vs.dot(Xc);if(l<=0&&c<=0)return e.copy(n);qc.subVectors(t,s);let u=Hs.dot(qc),f=Vs.dot(qc);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Hs,a);Yc.subVectors(t,r);let d=Hs.dot(Yc),g=Vs.dot(Yc);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Vs,o);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Qu.subVectors(r,s),o=(f-u)/(f-u+(d-g)),e.copy(s).addScaledVector(Qu,o);let p=1/(m+x+h);return a=x*p,o=h*p,e.copy(n).addScaledVector(Hs,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ai=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fr),to.subVectors(this.max,Fr),Gs.subVectors(t.a,Fr),Ws.subVectors(t.b,Fr),Xs.subVectors(t.c,Fr),!Kc(ip,Gs,Ws,Xs,to)))return!1;zi.subVectors(Ws,Gs),ki.subVectors(Xs,Ws),ds.subVectors(Gs,Xs);let e=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-ds.z,ds.y,zi.z,0,-zi.x,ki.z,0,-ki.x,ds.z,0,-ds.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-ds.y,ds.x,0];return Kc(e,Gs,Ws,Xs,to)?(eo.crossVectors(zi,ki),e=[eo.x,eo.y,eo.z],Kc(e,Gs,Ws,Xs,to)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new L,new L,new L,new L,new L,new L,new L,new L],Vn=new L,ja=new ai,Gs=new L,Ws=new L,Xs=new L,zi=new L,ki=new L,ds=new L,Fr=new L,to=new L,eo=new L,fs=new L,ip=[1,0,0,0,1,0,0,0,1];function Kc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),u=n.dot(fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var De=new L,no=new Et,sp=0,ue=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ph,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?Zl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):af(t,this.array)}};var Kr=class extends ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qr=class extends ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},rp=new ai,Or=new L,Qc=new L,Nn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Qc)),this.expandByPoint(Or.copy(t.center).sub(Qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ap=0,In=new jt,jc=new Je,qs=new L,vn=new ai,Br=new ai,ei=new L,io=new L,so=new L,xe=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(G0(t)?Qr:Kr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return jc.lookAt(t),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,vn.min),so.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(io),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(io.addVectors(vn.min,Br.min),so.addVectors(vn.max,Br.max),vn.expandByPoint(io),vn.expandByPoint(so)):(vn.expandByPoint(Br.min),vn.expandByPoint(Br.max))}vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ei.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(t,c),ei.add(qs)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;let u=new L,f=new L,h=new L,d=new Et,g=new Et,x=new Et,m=new L,p=new L;function v(P,R,D){c[P]=c[R]=c[D]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),h.fromBufferAttribute(n,D),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),f.sub(u),h.sub(u),g.sub(d),x.sub(d);let B=1/(g.x*x.y-x.x*g.y);isFinite(B)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(B),p.copy(h).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(B),o[P].add(m),o[R].add(m),o[D].add(m),l[P].add(p),l[R].add(p),l[D].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,R=w.length;P<R;++P){let D=w[P],B=D.start,I=D.count;for(let k=B,F=Math.min(t.count,B+I);k<F;k+=3)v(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new L,T=new L,M=new L,_=new L;function E(P){M.fromBufferAttribute(s,P),_.copy(M);let R=o[P];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),T.crossVectors(_,R);let B=T.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,B)}for(let P=0,R=n.count;P<R;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,f=new L;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let p=0;p<u;p++)h[g++]=c[d++]}return new ue(h,u,f)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ph,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ju(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ju(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ju(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var tn=new L,sr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Zl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):af(t,this.data.array)}},th=new L,op=new L,lp=new zt,Gn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=th.subVectors(n,e).cross(op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lp.getNormalMatrix(t),s=this.coplanarPoint(th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cp=0,oi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=dr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=_h,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mi=new L,eh=new L,ro=new L,ao=new L,rr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){eh.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),ao.copy(this.origin).sub(eh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ro),o=ao.dot(this.direction),l=-ao.dot(ro),c=ao.lengthSq(),u=Math.abs(1-a*a),f,h,d,g;if(u>0)if(f=a*l-o,h=a*o-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(eh).addScaledVector(ro,h),d}intersectSphere(t,e){if(t.radius<0)return null;Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,g=e.x-a.x,x=e.y-a.y,m=e.z-a.z,p=n.x-a.x,v=n.y-a.y,w=n.z-a.z,y=Math.abs(l),T=Math.abs(c),M=Math.abs(u),_,E,P,R,D,B,I,k,F,Y,z,X;if(y>=T&&y>=M?(P=l,B=f,F=g,X=p,l>=0?(_=c,E=u,R=h,D=d,I=x,k=m,Y=v,z=w):(_=u,E=c,R=d,D=h,I=m,k=x,Y=w,z=v)):T>=M?(P=c,B=h,F=x,X=v,c>=0?(_=u,E=l,R=d,D=f,I=m,k=g,Y=w,z=p):(_=l,E=u,R=f,D=d,I=g,k=m,Y=p,z=w)):(P=u,B=d,F=m,X=w,u>=0?(_=l,E=c,R=f,D=h,I=g,k=x,Y=p,z=v):(_=c,E=l,R=h,D=f,I=x,k=g,Y=v,z=p)),P===0)return null;let O=_/P,G=E/P,j=1/P,st=R-O*B,Bt=D-G*B,$=I-O*F,at=k-G*F,vt=Y-O*X,Rt=z-G*X,ct=vt*at-Rt*$,Ot=st*Rt-Bt*vt,ve=$*Bt-at*st;if(s){if(ct<0||Ot<0||ve<0)return null}else if((ct<0||Ot<0||ve<0)&&(ct>0||Ot>0||ve>0))return null;let Ct=ct+Ot+ve;if(Ct===0)return null;let Xt=j*(ct*B+Ot*F+ve*X);return(Ct>0?Xt<0:Xt>0)?null:this.at(Xt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},td=new jt,ps=new rr,oo=new Nn,ed=new L,lo=new L,co=new L,ho=new L,nd=new L,id=new L,sd=new L,uo=new Et,fo=new Et,po=new Et,nh=new de,mo=new de,rd=new L,go=new L,Kt=class extends Je{constructor(t=new xe,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){mo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(nh.fromBufferAttribute(a[c],e),o?mo.addScaledVector(nh,f):mo.addScaledVector(nh.sub(n),f))}n.add(mo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(oo.containsPoint(ps.origin)===!1&&(ps.intersectSphere(oo,ed)===null||ps.origin.distanceToSquared(ed)>(t.far-t.near)**2))&&(td.copy(r).invert(),ps.copy(t.ray).applyMatrix4(td),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=w;y<T;y+=3){let M=o.getX(y),_=o.getX(y+1),E=o.getX(y+2);s=_o(this,p,t,n,c,u,f,M,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);s=_o(this,a,t,n,c,u,f,v,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=w;y<T;y+=3){let M=y,_=y+1,E=y+2;s=_o(this,p,t,n,c,u,f,M,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,w=m+1,y=m+2;s=_o(this,a,t,n,c,u,f,v,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function hp(i,t,e,n,s,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ci,o),l===null)return null;go.copy(o),go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:i}}function _o(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,lo),i.getVertexAttribute("position",l,co),i.getVertexAttribute("position",c,ho);let u=hp(i,t,e,n,lo,co,ho,rd);if(u){let f=new L;Jr.getBarycoord(rd,lo,co,ho,f),s&&(i.getVertexAttribute("uv",o,uo),i.getVertexAttribute("uv",l,fo),i.getVertexAttribute("uv",c,po),u.uv=new Et().addScaledVector(uo,f.x).addScaledVector(fo,f.y).addScaledVector(po,f.z)),r&&(i.getVertexAttribute("uv1",o,uo),i.getVertexAttribute("uv1",l,fo),i.getVertexAttribute("uv1",c,po),u.uv1=new Et().addScaledVector(uo,f.x).addScaledVector(fo,f.y).addScaledVector(po,f.z)),a&&(i.getVertexAttribute("normal",o,nd),i.getVertexAttribute("normal",l,id),i.getVertexAttribute("normal",c,sd),u.normal=new L().addScaledVector(nd,f.x).addScaledVector(id,f.y).addScaledVector(sd,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new L,materialIndex:0};Jr.getNormal(lo,co,ho,h.normal),u.face=h,u.barycoord=f}return u}var ta=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=we,u=we,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ea=class extends ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new jt,ad=new jt,xo=[],od=new ai,up=new jt,zr=new Kt,kr=new Nn,Vi=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,up)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),od.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),kr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),ad.multiplyMatrices(n,Ys),zr.matrixWorld=ad,zr.raycast(t,xo);for(let a=0,o=xo.length;a<o;a++){let l=xo[a];l.instanceId=r,l.object=this,e.push(l)}xo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(s*this.count),s,this.count,fl,Sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ms=new Nn,dp=new Et(.5,.5),vo=new L,Gi=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],w=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,d-u,p-g,T-v).normalize(),s[1].setComponents(c+a,d+u,p+g,T+v).normalize(),s[2].setComponents(c+o,d+f,p+x,T+w).normalize(),s[3].setComponents(c-o,d-f,p-x,T-w).normalize(),n)s[4].setComponents(l,h,m,y).normalize(),s[5].setComponents(c-l,d-h,p-m,T-y).normalize();else if(s[4].setComponents(c-l,d-h,p-m,T-y).normalize(),e===Ln)s[5].setComponents(c+l,d+h,p+m,T+y).normalize();else if(e===js)s[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=dp.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(vo.x=s.normal.x>0?t.max.x:t.min.x,vo.y=s.normal.y>0?t.max.y:t.min.y,vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ld=new jt,Go=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ar=class extends oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wo=new L,Xo=new L,cd=new jt,Hr=new rr,yo=new Nn,ih=new L,hd=new L,qo=class extends Je{constructor(t=new xe,e=new ar){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wo.fromBufferAttribute(e,s-1),Xo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wo.distanceTo(Xo);t.setAttribute("lineDistance",new Jt(n,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;cd.copy(s).invert(),Hr.copy(t.ray).applyMatrix4(cd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=u.getX(x),v=u.getX(x+1),w=Mo(this,t,Hr,l,p,v,x);w&&e.push(w)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=Mo(this,t,Hr,l,x,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=Mo(this,t,Hr,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Mo(this,t,Hr,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Wo.fromBufferAttribute(o,s),Xo.fromBufferAttribute(o,r),e.distanceSqToSegment(Wo,Xo,ih,hd)>n)return;ih.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ih);if(!(c<t.near||c>t.far))return{distance:c,point:hd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ud=new L,dd=new L,na=class extends qo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ud.fromBufferAttribute(e,s),dd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ud.distanceTo(dd);t.setAttribute("lineDistance",new Jt(n,1))}else It("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Yo=class extends oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fd=new jt,ch=new rr,So=new Nn,bo=new L,ia=class extends Je{constructor(t=new xe,e=new Yo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,t.ray.intersectsSphere(So)===!1)return;fd.copy(s).invert(),ch.copy(t.ray).applyMatrix4(fd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=h,x=d;g<x;g++){let m=c.getX(g);bo.fromBufferAttribute(f,m),pd(bo,m,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=h,x=d;g<x;g++)bo.fromBufferAttribute(f,g),pd(bo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pd(i,t,e,n,s,r,a){let o=ch.distanceSqToPoint(i);if(o<e){let l=new L;ch.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sa=class extends sn{constructor(t=[],e=wi,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},li=class extends sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends sn{constructor(t,e,n=qn,s,r,a,o=we,l=we,c,u=si,f=1){if(u!==si&&u!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends bi{constructor(t,e=qn,n=wi,s,r,a=we,o=we,l,c=si){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},aa=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yn=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(f,2));function g(x,m,p,v,w,y,T,M,_,E,P){let R=y/_,D=T/E,B=y/2,I=T/2,k=M/2,F=_+1,Y=E+1,z=0,X=0,O=new L;for(let G=0;G<Y;G++){let j=G*D-I;for(let st=0;st<F;st++){let Bt=st*R-B;O[x]=Bt*v,O[m]=j*w,O[p]=k,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[p]=M>0?1:-1,u.push(O.x,O.y,O.z),f.push(st/_),f.push(1-G/E),z+=1}}for(let G=0;G<E;G++)for(let j=0;j<_;j++){let st=h+j+F*G,Bt=h+j+F*(G+1),$=h+(j+1)+F*(G+1),at=h+(j+1)+F*G;l.push(st,Bt,at),l.push(Bt,$,at),X+=6}o.addGroup(d,X,P),d+=X,h+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wi=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],g=0,x=[],m=n/2,p=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function v(){let y=new L,T=new L,M=0,_=(e-t)/n;for(let E=0;E<=r;E++){let P=[],R=E/r,D=R*(e-t)+t;for(let B=0;B<=s;B++){let I=B/s,k=I*l+o,F=Math.sin(k),Y=Math.cos(k);T.x=D*F,T.y=-R*n+m,T.z=D*Y,f.push(T.x,T.y,T.z),y.set(F,_,Y).normalize(),h.push(y.x,y.y,y.z),d.push(I,1-R),P.push(g++)}x.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let R=x[P][E],D=x[P+1][E],B=x[P+1][E+1],I=x[P][E+1];(t>0||P!==0)&&(u.push(R,D,I),M+=3),(e>0||P!==r-1)&&(u.push(D,B,I),M+=3)}c.addGroup(p,M,0),p+=M}function w(y){let T=g,M=new Et,_=new L,E=0,P=y===!0?t:e,R=y===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*R,0),h.push(0,R,0),d.push(.5,.5),g++;let D=g;for(let B=0;B<=s;B++){let k=B/s*l+o,F=Math.cos(k),Y=Math.sin(k);_.x=P*Y,_.y=m*R,_.z=P*F,f.push(_.x,_.y,_.z),h.push(0,R,0),M.x=F*.5+.5,M.y=Y*.5*R+.5,d.push(M.x,M.y),g++}for(let B=0;B<s;B++){let I=T+B,k=D+B;y===!0?u.push(k,k+1,I):u.push(k+1,k,I),E+=3}c.addGroup(p,E,y===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $o=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new L,y=new L,T=new L;for(let M=0;M<e.length;M+=3)d(e[M+0],w),d(e[M+1],y),d(e[M+2],T),l(w,y,T,v)}function l(v,w,y,T){let M=T+1,_=[];for(let E=0;E<=M;E++){_[E]=[];let P=v.clone().lerp(y,E/M),R=w.clone().lerp(y,E/M),D=M-E;for(let B=0;B<=D;B++)B===0&&E===M?_[E][B]=P:_[E][B]=P.clone().lerp(R,B/D)}for(let E=0;E<M;E++)for(let P=0;P<2*(M-E)-1;P++){let R=Math.floor(P/2);P%2===0?(h(_[E][R+1]),h(_[E+1][R]),h(_[E][R])):(h(_[E][R+1]),h(_[E+1][R+1]),h(_[E+1][R]))}}function c(v){let w=new L;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(v),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function u(){let v=new L;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let y=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;a.push(y,1-T)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){let w=a[v+0],y=a[v+2],T=a[v+4],M=Math.max(w,y,T),_=Math.min(w,y,T);M>.9&&_<.1&&(w<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function d(v,w){let y=v*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function g(){let v=new L,w=new L,y=new L,T=new L,M=new Et,_=new Et,E=new Et;for(let P=0,R=0;P<r.length;P+=9,R+=6){v.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),M.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),T.copy(v).add(w).add(y).divideScalar(3);let D=m(T);x(M,R+0,v,D),x(_,R+2,w,D),x(E,R+4,y,D)}}function x(v,w,y,T){T<0&&v.x===1&&(a[w]=v.x-1),y.x===0&&y.z===0&&(a[w]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},oa=class i extends $o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var la=class i extends xe{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new L,h=new Et,d=new L,g=new L,x=new L,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){let w=n+v*u*s,y=Math.sin(w),T=Math.cos(w);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*T,a.push(f.x,f.y,f.z),h.x=v/e,h.y=M/(t.length-1),o.push(h.x,h.y);let _=l[3*M+0]*y,E=l[3*M+1],P=l[3*M+0]*T;c.push(_,E,P)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let y=w+v*t.length,T=y,M=y+t.length,_=y+t.length+1,E=y+1;r.push(T,M,E),r.push(_,E,M)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Xn=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*h-a;for(let w=0;w<c;w++){let y=w*f-r;g.push(y,-v,0),x.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let w=v+c*p,y=v+c*(p+1),T=v+1+c*(p+1),M=v+1+c*p;d.push(w,y,M),d.push(y,T,M)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var or=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new L,h=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],w=p/n,y=a+w*o,T=t*Math.cos(y),M=Math.sqrt(t*t-T*T),_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let P=E/e,R=s+P*r;f.x=-M*Math.cos(R),f.y=T,f.z=M*Math.sin(R),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(P+_,1-w),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let w=u[p][v+1],y=u[p][v],T=u[p+1][v],M=u[p+1][v+1];(p!==0||a>0)&&d.push(w,y,M),(p!==n-1||l<Math.PI)&&d.push(y,T,M)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var lr=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new L,d=new L,g=new L;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),g.subVectors(d,h).normalize(),u.push(g.x,g.y,g.z),f.push(p/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(p,v,y),l.push(v,w,y)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(md(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(md(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var Ci={clone:Ts,merge:Ke},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fe=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cr=class extends fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ca=class extends ln{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Zo=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jo=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function To(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ko=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oh:r=t,o=2*e-n;break;case lh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oh:a=t,l=2*n-e;break;case lh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,w=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+v*a[c+T]+w*a[l+T]+y*a[f+T];return r}},Qo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},jo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tl=class extends Xi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-e)/(s-e),x=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*g;return r}let h=o*2,d=t-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],p=d*h+g*2,v=f[p],w=f[p+1],y=t*h+g*2,T=u[y],M=u[y+1],_=_p(n,e,v,T,s);r[g]=lf(_,x,w,M,m)}return r}};function lf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function gp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _p(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=lf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=gp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),To(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Bo:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break;case rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;To(this.settings)&&(gd(this.settings.inTangents,t),gd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;To(this.settings)&&(_d(this.settings.inTangents,t),_d(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&X0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ro,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[h+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,To(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _d(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Bo;var qi=class extends Mn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Vr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="color";var nl=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="number";var il=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Ge.slerpFlat(r,0,a,c-o,a,c,l);return r}},ha=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Vr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="vector";var rl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cf=new rl,al=class{constructor(t){this.manager=t!==void 0?t:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},da=class extends ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},sh=new jt,xd=new L,vd=new L,ol=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(xd),vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(sh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Eo=new L,wo=new Ge,ni=new L,fa=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Eo,wo,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,wo,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Eo,wo,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,wo,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new L,yd=new Et,Md=new Et,en=class extends fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(Nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,yd,Md),e.subVectors(Md,yd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _s=class extends fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hh=class extends ol{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new hh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zs=-90,Js=1,hr=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new en(Zs,Js,t,e);r.layers=this.layers,this.add(r);let a=new en(Zs,Js,t,e);a.layers=this.layers,this.add(a);let o=new en(Zs,Js,t,e);o.layers=this.layers,this.add(o);let l=new en(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new en(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ll=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ma=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=xp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function xp(){this._document.hidden===!1&&this.reset()}var Dh="\\[\\]\\.:\\/",vp=new RegExp("["+Dh+"]","g"),Nh="[^"+Dh+"]",yp="[^"+Dh.replace("\\.","")+"]",Mp=/((?:WC+[\/:])*)/.source.replace("WC",Nh),Sp=/(WCOD+)?/.source.replace("WCOD",yp),bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),Tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),Ep=new RegExp("^"+Mp+Sp+bp+Tp+"$"),wp=["material","materials","bones","map"],Ao=["__proto__","constructor","prototype"],uh=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(t){let e=Ep.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ao.includes(n)||Ao.includes(e.objectIndex)||Ao.includes(s)||Ao.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=uh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hv=new Float32Array(1);var dh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Uh(i,t,e,n){let s=Ap(n);switch(e){case Eh:return i*t;case fl:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case Zi:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case wh:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case Ta:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case yl:return Math.max(i,16)*Math.max(t,8)/4;case _l:case vl:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case Sl:case Tl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:case Ra:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hl:case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ca:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ap(i){switch(i){case cn:case Mh:return{byteLength:1,components:1};case fr:case Sh:case Oe:return{byteLength:2,components:1};case ul:case dl:return{byteLength:2,components:4};case qn:case hl:case Sn:return{byteLength:4,components:1};case bh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function If(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cp(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let g=1;g<h.length;g++){let x=h[d],m=h[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let g=0,x=h.length;g<x;g++){let m=h[g];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ip=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jp=`#define PI 3.141592653589793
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
} // validated`,tm=`vec3 transformedNormal = objectNormal;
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
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gm=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ym=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mm=`#ifdef USE_ANISOTROPY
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
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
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
#endif`,Am=`uniform sampler2D dfgLUT;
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
}`,Rm=`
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pg=`float getShadowMask() {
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
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform float backgroundBlurriness;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,Bg=`#define DISTANCE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#define LAMBERT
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
}`,qg=`#define LAMBERT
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
}`,Yg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,Kg=`#define PHONG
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
}`,Qg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,t1=`#define STANDARD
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
}`,e1=`#define TOON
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
}`,n1=`#define TOON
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
}`,i1=`uniform float size;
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,a1=`uniform vec3 color;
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
}`,o1=`uniform float rotation;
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
}`,l1=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Pp,alphahash_pars_fragment:Ip,alphamap_fragment:Lp,alphamap_pars_fragment:Dp,alphatest_fragment:Np,alphatest_pars_fragment:Up,aomap_fragment:Fp,aomap_pars_fragment:Op,batching_pars_vertex:Bp,batching_vertex:zp,begin_vertex:kp,beginnormal_vertex:Hp,bsdfs:Vp,iridescence_fragment:Gp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:$p,color_fragment:Zp,color_pars_fragment:Jp,color_pars_vertex:Kp,color_vertex:Qp,common:jp,defaultnormal_vertex:tm,displacementmap_pars_vertex:em,displacementmap_vertex:nm,emissivemap_fragment:im,emissivemap_pars_fragment:sm,colorspace_fragment:rm,colorspace_pars_fragment:am,envmap_fragment:om,envmap_common_pars_fragment:lm,envmap_pars_fragment:cm,envmap_pars_vertex:hm,envmap_physical_pars_fragment:Mm,envmap_vertex:um,fog_vertex:dm,fog_pars_vertex:fm,fog_fragment:pm,fog_pars_fragment:mm,gradientmap_pars_fragment:gm,lightmap_pars_fragment:_m,lights_lambert_fragment:xm,lights_lambert_pars_fragment:vm,lights_pars_begin:ym,lights_toon_fragment:Sm,lights_toon_pars_fragment:bm,lights_phong_fragment:Tm,lights_phong_pars_fragment:Em,lights_physical_fragment:wm,lights_physical_pars_fragment:Am,lights_fragment_begin:Rm,lights_fragment_maps:Cm,lights_fragment_end:Pm,lightprobes_pars_fragment:Im,logdepthbuf_fragment:Lm,logdepthbuf_pars_fragment:Dm,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Um,map_fragment:Fm,map_pars_fragment:Om,map_particle_fragment:Bm,map_particle_pars_fragment:zm,metalnessmap_fragment:km,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Vm,morphcolor_vertex:Gm,morphnormal_vertex:Wm,morphtarget_pars_vertex:Xm,morphtarget_vertex:qm,normal_fragment_begin:Ym,normal_fragment_maps:$m,normal_pars_fragment:Zm,normal_pars_vertex:Jm,normal_vertex:Km,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:tg,clearcoat_pars_fragment:eg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:sg,premultiplied_alpha_fragment:rg,project_vertex:ag,dithering_fragment:og,dithering_pars_fragment:lg,roughnessmap_fragment:cg,roughnessmap_pars_fragment:hg,shadowmap_pars_fragment:ug,shadowmap_pars_vertex:dg,shadowmap_vertex:fg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:_g,skinnormal_vertex:xg,specularmap_fragment:vg,specularmap_pars_fragment:yg,tonemapping_fragment:Mg,tonemapping_pars_fragment:Sg,transmission_fragment:bg,transmission_pars_fragment:Tg,uv_pars_fragment:Eg,uv_pars_vertex:wg,uv_vertex:Ag,worldpos_vertex:Rg,background_vert:Cg,background_frag:Pg,backgroundCube_vert:Ig,backgroundCube_frag:Lg,cube_vert:Dg,cube_frag:Ng,depth_vert:Ug,depth_frag:Fg,distance_vert:Og,distance_frag:Bg,equirect_vert:zg,equirect_frag:kg,linedashed_vert:Hg,linedashed_frag:Vg,meshbasic_vert:Gg,meshbasic_frag:Wg,meshlambert_vert:Xg,meshlambert_frag:qg,meshmatcap_vert:Yg,meshmatcap_frag:$g,meshnormal_vert:Zg,meshnormal_frag:Jg,meshphong_vert:Kg,meshphong_frag:Qg,meshphysical_vert:jg,meshphysical_frag:t1,meshtoon_vert:e1,meshtoon_frag:n1,points_vert:i1,points_frag:s1,shadow_vert:r1,shadow_frag:a1,sprite_vert:o1,sprite_frag:l1},La=class extends Pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new fe({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Ti});r.uniforms.tEquirect.value=e;let a=new Kt(s,r),o=e.minFilter;return e.minFilter===Ms&&(e.minFilter=nn),new hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ql=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hr(1,10,null),this._boxMesh=new Kt(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===wi||t.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jl(i,t,e){return new La(i,{minFilter:Ms,generateMipmaps:t,type:Oe,colorSpace:Gr,depthBuffer:e})}function gr(i,t,e){return new fe({name:i,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:Xe,blending:Ti,depthTest:!1,depthWrite:!1})}function hf(i){return gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uf(i){return gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var c1=256,df=256,h1=512,Bh=class{constructor(t){this._cubeMapGenerator=new Ql(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($l(6/r),16),c1),o=Math.min(2*a,df),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jl(a,!1,!1),n.texture.minFilter=nn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=u1());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===wi||t.mapping===$i?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($l(s),df),h1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function u1(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},fi={basic:{uniforms:Ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ke([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ke([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ke([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ke([_t.points,_t.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ke([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ke([_t.common,_t.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ke([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ke([_t.sprite,_t.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:Ke([_t.common,_t.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:Ke([_t.lights,_t.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};fi.physical={uniforms:Ke([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Jl={r:0,b:0,g:0},d1=new jt,Lf=new zt;Lf.set(-1,0,0,0,1,0,0,0,1);function f1(i,t,e,n,s,r){let a=new Mt(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,g=null;function x(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let _=M.mapping;(_===wi||_===$i||_===Sa||_===ba)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=t.get(M)}return M}function m(T){let M=T.background,_=d.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(T,_));let E=T.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==E){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Bh(i)),_.renderTarget=g.fromTexture(M,E,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function p(T){let M=!1,_=x(T);_===null?w(a,o):_&&_.isColor&&(w(_,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new Kt(new yn(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:Ts(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(d1.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lf),c.material.toneMapped=$t.getTransfer(_.colorSpace)!==ne,(u!==_||f!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Kt(new Xn(2,2),new fe({name:"BackgroundMaterial",uniforms:Ts(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=$t.getTransfer(_.colorSpace)!==ne,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,M){T.getRGB(Jl,Lh(i)),e.buffers.color.setClear(Jl.r,Jl.g,Jl.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:p,addToRenderList:v,dispose:y}}function p1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(D,B,I,k,F){let Y=!1,z=f(D,k,I,B);r!==z&&(r=z,c(r.object)),Y=d(D,k,I,F),Y&&g(D,k,I,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(D,B,I,k),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function f(D,B,I,k){let F=k.wireframe===!0,Y=n[B.id];Y===void 0&&(Y={},n[B.id]=Y);let z=D.isInstancedMesh===!0?D.id:0,X=Y[z];X===void 0&&(X={},Y[z]=X);let O=X[I.id];O===void 0&&(O={},X[I.id]=O);let G=O[F];return G===void 0&&(G=h(l()),O[F]=G),G}function h(D){let B=[],I=[],k=[];for(let F=0;F<e;F++)B[F]=0,I[F]=0,k[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:I,attributeDivisors:k,object:D,attributes:{},index:null}}function d(D,B,I,k){let F=r.attributes,Y=B.attributes,z=0,X=I.getAttributes();for(let O in X)if(X[O].location>=0){let j=F[O],st=Y[O];if(st===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(st=D.instanceColor)),j===void 0||j.attribute!==st||st&&j.data!==st.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function g(D,B,I,k){let F={},Y=B.attributes,z=0,X=I.getAttributes();for(let O in X)if(X[O].location>=0){let j=Y[O];j===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(j=D.instanceColor));let st={};st.attribute=j,j&&j.data&&(st.data=j.data),F[O]=st,z++}r.attributes=F,r.attributesNum=z,r.index=k}function x(){let D=r.newAttributes;for(let B=0,I=D.length;B<I;B++)D[B]=0}function m(D){p(D,0)}function p(D,B){let I=r.newAttributes,k=r.enabledAttributes,F=r.attributeDivisors;I[D]=1,k[D]===0&&(i.enableVertexAttribArray(D),k[D]=1),F[D]!==B&&(i.vertexAttribDivisor(D,B),F[D]=B)}function v(){let D=r.newAttributes,B=r.enabledAttributes;for(let I=0,k=B.length;I<k;I++)B[I]!==D[I]&&(i.disableVertexAttribArray(I),B[I]=0)}function w(D,B,I,k,F,Y,z){z===!0?i.vertexAttribIPointer(D,B,I,F,Y):i.vertexAttribPointer(D,B,I,k,F,Y)}function y(D,B,I,k){x();let F=k.attributes,Y=I.getAttributes(),z=B.defaultAttributeValues;for(let X in Y){let O=Y[X];if(O.location>=0){let G=F[X];if(G===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(G=D.instanceColor)),G!==void 0){let j=G.normalized,st=G.itemSize,Bt=t.get(G);if(Bt===void 0)continue;let $=Bt.buffer,at=Bt.type,vt=Bt.bytesPerElement,Rt=at===i.INT||at===i.UNSIGNED_INT||G.gpuType===hl;if(G.isInterleavedBufferAttribute){let ct=G.data,Ot=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,ve=G.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Ct=0;Ct<O.locationSize;Ct++)p(O.location+Ct,ct.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ct=0;Ct<O.locationSize;Ct++)m(O.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ct=0;Ct<O.locationSize;Ct++)w(O.location+Ct,st/O.locationSize,at,j,Ot*vt,(ve+st/O.locationSize*Ct)*vt,Rt)}else{if(G.isInstancedBufferAttribute){for(let ct=0;ct<O.locationSize;ct++)p(O.location+ct,G.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ct=0;ct<O.locationSize;ct++)m(O.location+ct);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ct=0;ct<O.locationSize;ct++)w(O.location+ct,st/O.locationSize,at,j,st*vt,st/O.locationSize*ct*vt,Rt)}}else if(z!==void 0){let j=z[X];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(O.location,j);break;case 3:i.vertexAttrib3fv(O.location,j);break;case 4:i.vertexAttrib4fv(O.location,j);break;default:i.vertexAttrib1fv(O.location,j)}}}}v()}function T(){P();for(let D in n){let B=n[D];for(let I in B){let k=B[I];for(let F in k){let Y=k[F];for(let z in Y)u(Y[z].object),delete Y[z];delete k[F]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let B=n[D.id];for(let I in B){let k=B[I];for(let F in k){let Y=k[F];for(let z in Y)u(Y[z].object),delete Y[z];delete k[F]}}delete n[D.id]}function _(D){for(let B in n){let I=n[B];for(let k in I){let F=I[k];if(F[D.id]===void 0)continue;let Y=F[D.id];for(let z in Y)u(Y[z].object),delete Y[z];delete F[D.id]}}}function E(D){for(let B in n){let I=n[B],k=D.isInstancedMesh===!0?D.id:0,F=I[k];if(F!==void 0){for(let Y in F){let z=F[Y];for(let X in z)u(z[X].object),delete z[X];delete F[Y]}delete I[k],Object.keys(I).length===0&&delete n[B]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function m1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function g1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Yn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===Oe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==cn&&_!==Sn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(It("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:T,samples:M}}function _1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Gn,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,w=v*4,y=p.clippingState||null;l.value=y,y=u(g,h,w,d);for(let T=0;T!==w;++T)y[T]=e[T];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,y=d;w!==x;++w,y+=4)a.copy(f[w]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ff=256,x1=3,v1=20,Df=256,Nf=16,y1=3,M1=new L,S1=new Mt,mr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ql(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=M1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(S1));let m=new hr(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=g,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ff,$l(t))}_fromTexture(t,e){t.mapping===wi||t.mapping===$i?this._setSize(t.image.length===0?ff:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jl(t,!1,!1),n=Math.log2(t)-x1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=b1(),this._integrationMaterial=T1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-y1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Df*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=E1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function b1(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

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
	`)}function T1(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nf}},`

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
	`)}function E1(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v1}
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
	`)}function w1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Sa||d===ba)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new La(g.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===Sa||d===ba,x=d===wi||d===$i;if(g||x){let m=e.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new mr(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new mr(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===Sa?h.mapping=wi:d===ba&&(h.mapping=$i),h}function l(h){let d=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function A1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function R1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(g){let x=g.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,w=m.count>=65535?Qr:Kr,y=new w(Math.ceil(v/3)*6,1),T=y.array;if(x!==null){let _=x.array;p=x.version;for(let E=0,P=0;E<v;E+=3){let R=_[E+0],D=_[E+1],B=_[E+2];T[P++]=R,T[P++]=D,T[P++]=D,T[P++]=B,T[P++]=B,T[P++]=R}}else{p=m.version;for(let _=0,E=0;_<v;_+=3){let P=_+0,R=_+1,D=_+2;T[E++]=P,T[E++]=R,T[E++]=R,T[E++]=D,T[E++]=D,T[E++]=P}}y.version=p;let M=r.get(g);M&&t.remove(M),r.set(g,y)}function h(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function C1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function P1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function I1(i,t,e){let n=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*T*4*f),_=new Yr(M,y,T,f);_.type=Sn,_.needsUpdate=!0;let E=w*4;for(let R=0;R<f;R++){let D=m[R],B=p[R],I=v[R],k=y*T*4*R;for(let F=0;F<D.count;F++){let Y=F*E;d===!0&&(s.fromBufferAttribute(D,F),M[k+Y+0]=s.x,M[k+Y+1]=s.y,M[k+Y+2]=s.z,M[k+Y+3]=0),g===!0&&(s.fromBufferAttribute(B,F),M[k+Y+4]=s.x,M[k+Y+5]=s.y,M[k+Y+6]=s.z,M[k+Y+7]=0),x===!0&&(s.fromBufferAttribute(I,F),M[k+Y+8]=s.x,M[k+Y+9]=s.y,M[k+Y+10]=s.z,M[k+Y+11]=I.itemSize===4?s.w:1)}}h={count:f,texture:_,size:new Et(y,T)},n.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function L1(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var D1={[ga]:"LINEAR_TONE_MAPPING",[_a]:"REINHARD_TONE_MAPPING",[xa]:"CINEON_TONE_MAPPING",[ys]:"ACES_FILMIC_TONE_MAPPING",[ya]:"AGX_TONE_MAPPING",[Ma]:"NEUTRAL_TONE_MAPPING",[va]:"CUSTOM_TONE_MAPPING"};function N1(i,t,e,n,s,r){let a=new Pe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new xe;u.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let f=new cr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Kt(u,f),d=new _s(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,v=null,w=[],y=!1,T=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let E=0;E<w.length;E++){let P=w[E];P.setSize&&P.setSize(M,_)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let _=a.width,E=a.height;w.length>0&&o===null&&(o=new Pe(_,E,{type:Oe,depthBuffer:!1,stencilBuffer:!1}),l=new Pe(_,E,{type:Oe,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new bi(_,E),r===!0&&(c.format=ui,c.type=Ss)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<w.length;R++){let D=w[R];D.setSize&&D.setSize(_,E),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===hi&&w.length===0)return!1;if(v=_,_!==null){let E=_.width,P=_.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return y===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=hi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=p,m=!0;let _=performance.now(),E=(_-T)/1e3;T=_;let P=a,R=o;for(let D=0;D<w.length;D++){let B=w[D];B.enabled!==!1&&(B.render(M,R,P,E),B.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(g!==M.outputColorSpace||x!==M.toneMapping){g=M.outputColorSpace,x=M.toneMapping,f.defines={},$t.getTransfer(g)===ne&&(f.defines.SRGB_TRANSFER="");let D=D1[x];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(v),M.render(h,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Uf=new sn,Ff=new bi(1,1),Of=new ra(1),Bf=new Yr,zf=new Vo,kf=new sa,pf=[],mf=[],gf=new Float32Array(16),_f=new Float32Array(9),xf=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ec(i,t){let e=mf[t];e===void 0&&(e=new Int32Array(t),mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function U1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;xf.set(n),i.uniformMatrix2fv(this.addr,!1,xf),ze(e,n)}}function k1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),ze(e,n)}}function H1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;gf.set(n),i.uniformMatrix4fv(this.addr,!1,gf),ze(e,n)}}function V1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function q1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function nc(i){return i.version===0&&(i.compareFunction=Ch,i.needsUpdate=!0),i}function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nc(Ff):r=Uf,e.setTexture2D(t||r,s)}function K1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zf,s)}function Q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nc(Of):r=kf,e.setTextureCube(t||r,s)}function j1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bf,s)}function t_(i){switch(i){case 5126:return U1;case 35664:return F1;case 35665:return O1;case 35666:return B1;case 35674:return z1;case 35675:return k1;case 35676:return H1;case 5124:case 35670:return V1;case 35667:case 35671:return G1;case 35668:case 35672:return W1;case 35669:case 35673:return X1;case 5125:return q1;case 36294:return Y1;case 36295:return $1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return j1}}function e_(i,t){i.uniform1fv(this.addr,t)}function n_(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function i_(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function s_(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function r_(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function a_(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function o_(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l_(i,t){i.uniform1iv(this.addr,t)}function c_(i,t){i.uniform2iv(this.addr,t)}function h_(i,t){i.uniform3iv(this.addr,t)}function u_(i,t){i.uniform4iv(this.addr,t)}function d_(i,t){i.uniform1uiv(this.addr,t)}function f_(i,t){i.uniform2uiv(this.addr,t)}function p_(i,t){i.uniform3uiv(this.addr,t)}function m_(i,t){i.uniform4uiv(this.addr,t)}function g_(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=nc(Ff):a=Uf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function __(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zf,r[a])}function x_(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nc(Of):a=kf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function v_(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bf,r[a])}function y_(i){switch(i){case 5126:return e_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return a_;case 35676:return o_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return v_}}var zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=t_(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y_(e.type)}},Hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function vf(i,t){i.seq.push(t),i.map[t.id]=t}function M_(i,t,e){let n=i.name,s=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),a=Fh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vf(e,c===void 0?new zh(o,i,t):new kh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Hh(o),vf(e,f)),e=f}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);M_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function yf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var S_=37297,b_=0;function T_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Mf=new zt;function E_(i){$t._getMatrix(Mf,$t.workingColorSpace,i);let t=`mat3( ${Mf.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+T_(i.getShaderSource(t),o)}else return r}function w_(i,t){let e=E_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var A_={[ga]:"Linear",[_a]:"Reinhard",[xa]:"Cineon",[ys]:"ACESFilmic",[ya]:"AgX",[Ma]:"Neutral",[va]:"Custom"};function R_(i,t){let e=A_[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kl=new L;function C_(){$t.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),t=Kl.y.toFixed(4),e=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function I_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ia(i){return i!==""}function bf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(i){return i.replace(D_,N_)}function N_(i,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vh(e)}var U_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(i){return i.replace(U_,F_)}function F_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var O_={[xs]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function B_(i){return O_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z_={[$i]:"ENVMAP_MODE_REFRACTION"};function k_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":z_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H_={[xh]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[Wd]:"ENVMAP_BLENDING_ADD"};function V_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":H_[i.combine]||"ENVMAP_BLENDING_NONE"}function G_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=B_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=k_(e),f=V_(e),h=P_(e),d=I_(r),g=s.createProgram(),x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ia).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ia).join(`
`),m.length>0&&(m+=`
`)):(x=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),m=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==hi?R_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,w_("linearToOutputTexel",e.outputColorSpace),C_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),a=Vh(a),a=bf(a,e),a=Tf(a,e),o=Vh(o),o=bf(o,e),o=Tf(o,e),a=Ef(a),o=Ef(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+x+a,w=p+m+o,y=yf(s,s.VERTEX_SHADER,v),T=yf(s,s.FRAGMENT_SHADER,w);s.attachShader(g,y),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(T)||"",k=D.trim(),F=B.trim(),Y=I.trim(),z=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,T);else{let O=Sf(s,y,"vertex"),G=Sf(s,T,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+O+`
`+G)}else k!==""?It("WebGLProgram: Program Info Log:",k):(F===""||Y==="")&&(X=!1);X&&(R.diagnostics={runnable:z,programLog:k,vertexShader:{log:F,prefix:x},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(y),s.deleteShader(T),_=new pr(s,g),E=L_(s,g)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,S_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var W_=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wh(t),e.set(t,n)),n}},Wh=class{constructor(t){this.id=W_++,this.code=t,this.usedTimes=0}};function X_(i){return i===Zi||i===Ra||i===Ca}function q_(i,t,e,n,s,r){let a=new $r,o=new Gh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,E,P,R,D,B){let I=R.fog,k=D.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||F,Y),X=h[_.type],O=n.precision;_.precision!==null&&(O=n.getMaxPrecision(_.precision),O!==_.precision&&It("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));let G=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,j=G!==void 0?G.length:0,st=0;k.morphAttributes.position!==void 0&&(st=1),k.morphAttributes.normal!==void 0&&(st=2),k.morphAttributes.color!==void 0&&(st=3);let Bt,$,at,vt;if(X){let gt=fi[X];Bt=gt.vertexShader,$=gt.fragmentShader}else{Bt=_.vertexShader,$=_.fragmentShader;let gt=o.getVertexShaderStage(_),Gt=o.getFragmentShaderStage(_);o.update(_,gt,Gt),at=gt.id,vt=Gt.id}let Rt=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Ot=D.isInstancedMesh===!0,ve=D.isBatchedMesh===!0,Ct=!!_.map,Xt=!!_.matcap,te=!!z,qt=te&&z.isPMREMTexture===!0,Ee=!!_.aoMap,ye=!!_.lightMap,gn=!!_.bumpMap&&_.wireframe===!1,ce=!!_.normalMap,on=!!_.displacementMap,Ne=!!_.emissiveMap,_n=!!_.metalnessMap,Rn=!!_.roughnessMap,Cn=_.anisotropy>0,U=_.clearcoat>0,Pn=_.diffuseRoughness>0,Me=_.dispersion>0,Se=_.retroreflectivity>0,ht=_.iridescence>0,Ue=_.sheen>0,Lt=_.transmission>0,kt=Cn&&!!_.anisotropyMap,A=U&&!!_.clearcoatMap,S=U&&!!_.clearcoatNormalMap,H=U&&!!_.clearcoatRoughnessMap,et=Pn&&!!_.diffuseRoughnessMap,Q=ht&&!!_.iridescenceMap,ot=ht&&!!_.iridescenceThicknessMap,ut=Ue&&!!_.sheenColorMap,J=Ue&&!!_.sheenRoughnessMap,K=!!_.specularMap,lt=!!_.specularColorMap,St=!!_.specularIntensityMap,C=Lt&&!!_.transmissionMap,Z=Lt&&!!_.thicknessMap,nt=!!_.gradientMap,rt=!!_.alphaMap,pt=_.alphaTest>0,mt=!!_.alphaHash,Dt=!!_.extensions,it=hi;_.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Vt=qt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,At={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:Bt,fragmentShader:$,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:vt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:ve,batchingColor:ve&&D._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&D.instanceColor!==null,instancingMorph:Ot&&D.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ct,matcap:Xt,envMap:te,envMapMode:te&&z.mapping,envMapPMREM:qt,envMapMaxLod:qt?Vt.length-1:null,envMapSize:qt?Vt[0].width:null,aoMap:Ee,lightMap:ye,bumpMap:gn,normalMap:ce,displacementMap:on,emissiveMap:Ne,normalMapObjectSpace:ce&&_.normalMapType===Yd,normalMapTangentSpace:ce&&_.normalMapType===Yl,packedNormalMap:ce&&_.normalMapType===Yl&&X_(_.normalMap.format),metalnessMap:_n,roughnessMap:Rn,anisotropy:Cn,anisotropyMap:kt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:Pn,diffuseRoughnessMap:et,dispersion:Me,retroreflection:Se,iridescence:ht,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:Ue,sheenColorMap:ut,sheenRoughnessMap:J,specularMap:K,specularColorMap:lt,specularIntensityMap:St,transmission:Lt,transmissionMap:C,thicknessMap:Z,gradientMap:nt,opaque:_.transparent===!1&&_.blending===dr&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:pt,alphaHash:mt,combine:_.combine,mapUv:Ct&&d(_.map.channel),aoMapUv:Ee&&d(_.aoMap.channel),lightMapUv:ye&&d(_.lightMap.channel),bumpMapUv:gn&&d(_.bumpMap.channel),normalMapUv:ce&&d(_.normalMap.channel),displacementMapUv:on&&d(_.displacementMap.channel),emissiveMapUv:Ne&&d(_.emissiveMap.channel),metalnessMapUv:_n&&d(_.metalnessMap.channel),roughnessMapUv:Rn&&d(_.roughnessMap.channel),anisotropyMapUv:kt&&d(_.anisotropyMap.channel),clearcoatMapUv:A&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(_.sheenRoughnessMap.channel),specularMapUv:K&&d(_.specularMap.channel),specularColorMapUv:lt&&d(_.specularColorMap.channel),specularIntensityMapUv:St&&d(_.specularIntensityMap.channel),transmissionMapUv:C&&d(_.transmissionMap.channel),thicknessMapUv:Z&&d(_.thicknessMap.channel),alphaMapUv:rt&&d(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ce||Cn),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(Ct||rt),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&ce===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:st,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ct&&_.map.isVideoTexture===!0&&$t.getTransfer(_.map.colorSpace)===ne,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&$t.getTransfer(_.emissiveMap.colorSpace)===ne,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===be,flipSided:_.side===Xe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Dt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&_.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)E.push(P),E.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(E,_),p(E,_)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function p(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let E=h[_.type],P;if(E){let R=fi[E];P=Ci.clone(R.uniforms)}else P=_.uniforms;return P}function w(_,E){let P=u.get(E);return P!==void 0?++P.usedTimes:(P=new G_(i,E,_,s),c.push(P),u.set(E,P)),P}function y(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:M}}function Y_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Af(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,g,x,m,p){let v=i[t];return v===void 0?(v={id:h.id,object:h,geometry:d,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:p},i[t]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=g,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=p),t++,v}function l(h,d,g,x,m,p,v){v.reversedDepth===!0&&(m=-m);let w=o(h,d,g,x,m,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(h,d,g,x,m,p){let v=o(h,d,g,x,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function u(h,d){e.length>1&&e.sort(h||$_),n.length>1&&n.sort(d||Af),s.length>1&&s.sort(d||Af)}function f(){for(let h=t,d=i.length;h<d;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Z_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Rf,i.set(n,[a])):s>=r.length?(a=new Rf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function J_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Mt};break;case"SpotLight":e={position:new L,direction:new L,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function K_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Q_=0;function j_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tx(i){let t=new J_,e=K_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new jt,a=new jt;function o(c){let u=0,f=0,h=0,d=0,g=0,x=0,m=0,p=0,v=0,w=0,y=0,T=0,M=0,_=0,E=0,P=0;c.sort(j_);for(let D=0,B=c.length;D<B;D++){let I=c[D],k=I.color,F=I.intensity,Y=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Zi?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=k.r*F,f+=k.g*F,h+=k.b*F;else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,G=e.get(I);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=G,n.sunShadowMap[g]=z;let j=O.getViewportCount();for(let st=0;st<j;st++)n.sunShadowMatrix[x+st]=O.getMatrix(st),n.sunShadowCascade[x+st]=O._cascadeData[st];x+=j,g++}n.sun[d]=X,d++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,G=e.get(I);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=X,m++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(k).multiplyScalar(F),X.distance=Y,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[v]=X;let O=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,O.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[v]=O.matrix,I.castShadow){let G=e.get(I);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=z,_++}v++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(k).multiplyScalar(F),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=X,w++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let O=I.shadow,G=e.get(I);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,G.shadowCameraNear=O.camera.near,G.shadowCameraFar=O.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=I.shadow.matrix,M++}n.point[p]=X,p++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(F),X.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[y]=X,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==w||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=m,R.pointLength=p,R.spotLength=v,R.rectAreaLength=w,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=E,n.version=Q_++)}function l(c,u){let f=0,h=0,d=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let y=c[v];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),h++}else if(y.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Cf(i){let t=new tx(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ex(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Cf(i),t.set(s,[o])):r>=a.length?(o=new Cf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`,sx=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],rx=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Pf=new jt,Pa=new L,Oh=new L;function ax(i,t,e){let n=new Gi,s=new Et,r=new Et,a=new de,o=new Zo,l=new Jo,c={},u=e.maxTextureSize,f={[ci]:Xe,[Xe]:ci,[be]:be},h=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Kt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xs;let p=this.type;this.render=function(M,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Td&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xs);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ti),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=p!==this.type;I&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(F=>F.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,F=M.length;k<F;k++){let Y=M[k],z=Y.shadow;if(z===void 0){It("WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let X=z.getFrameExtents();s.multiply(X),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,z.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ur){if(Y.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Pe(s.x,s.y,{format:Zi,type:Oe,minFilter:nn,magFilter:nn,generateMipmaps:!1}),z.map.texture.name=Y.name+".shadowMap",z.map.depthTexture=new bi(s.x,s.y,Sn),z.map.depthTexture.name=Y.name+".shadowMapDepth",z.map.depthTexture.format=si,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=we,z.map.depthTexture.magFilter=we}else Y.isPointLight?(z.map=new La(s.x),z.map.depthTexture=new ra(s.x,qn)):(z.map=new Pe(s.x,s.y),z.map.depthTexture=new bi(s.x,s.y,qn)),z.map.depthTexture.name=Y.name+".shadowMap",z.map.depthTexture.format=si,this.type===xs?(z.map.depthTexture.compareFunction=O?Rh:Ah,z.map.depthTexture.minFilter=nn,z.map.depthTexture.magFilter=nn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=we,z.map.depthTexture.magFilter=we);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let G=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Y.isPointLight!==!0&&z.updateMatrices(Y,E);let j=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let st=0;st<G;st++){let Bt=z.getCamera(st);if(Y.isPointLight){let $=z.camera,at=z.matrix,vt=Y.distance||$.far;vt!==$.far&&($.far=vt,$.updateProjectionMatrix()),Pa.setFromMatrixPosition(Y.matrixWorld),$.position.copy(Pa),Oh.copy($.position),Oh.add(sx[st]),$.up.copy(rx[st]),$.lookAt(Oh),$.updateMatrixWorld(),at.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Pf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Pf,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,st),i.clear();else{st===0&&(i.setRenderTarget(z.map),i.clear());let $=z.getViewport(st);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),B.viewport(a)}n=z.getFrustum(st),y(_,E,Bt,Y,j,this.type)}z.isPointLightShadow!==!0&&this.type===ur&&v(z,E),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,D)};function v(M,_){let E=t.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Pe(s.x,s.y,{format:Zi,type:Oe}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,E,h,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,E,d,x,null)}function w(M,_,E,P){let R=null,D=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)R=D;else if(R=E.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=R.uuid,I=_.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let F=k[I];F===void 0&&(F=R.clone(),k[I]=F,_.addEventListener("dispose",T)),R=F}if(R.visible=_.visible,R.wireframe=_.wireframe,P===ur?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=E}return R}function y(M,_,E,P,R,D){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===ur)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let k=t.update(M),F=M.material;if(Array.isArray(F)){let Y=k.groups;for(let z=0,X=Y.length;z<X;z++){let O=Y[z],G=F[O.materialIndex];if(G&&G.visible){let j=w(M,G,P,D);M.onBeforeShadow(i,M,_,E,k,j,O),i.renderBufferDirect(E,null,k,j,M,O),M.onAfterShadow(i,M,_,E,k,j,O)}}}else if(F.visible){let Y=w(M,F,P,D);M.onBeforeShadow(i,M,_,E,k,Y,null),i.renderBufferDirect(E,null,k,Y,M,null),M.onAfterShadow(i,M,_,E,k,Y,null)}}let I=M.children;for(let k=0,F=I.length;k<F;k++)y(I[k],_,E,P,R,D)}function T(M){M.target.removeEventListener("dispose",T);for(let E in c){let P=c[E],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function ox(i,t){function e(){let C=!1,Z=new de,nt=null,rt=new de(0,0,0,0);return{setMask:function(pt){nt!==pt&&!C&&(i.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){C=pt},setClear:function(pt,mt,Dt,it,Vt){Vt===!0&&(pt*=it,mt*=it,Dt*=it),Z.set(pt,mt,Dt,it),rt.equals(Z)===!1&&(i.clearColor(pt,mt,Dt,it),rt.copy(Z))},reset:function(){C=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let C=!1,Z=!1,nt=null,rt=null,pt=null;return{setReversed:function(mt){if(Z!==mt){let Dt=t.get("EXT_clip_control");mt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Z=mt;let it=pt;pt=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(mt){mt?ct(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(mt){nt!==mt&&!C&&(i.depthMask(mt),nt=mt)},setFunc:function(mt){if(Z&&(mt=sf[mt]),rt!==mt){switch(mt){case Po:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=mt}},setLocked:function(mt){C=mt},setClear:function(mt){pt!==mt&&(pt=mt,Z&&(mt=1-mt),i.clearDepth(mt))},reset:function(){C=!1,nt=null,rt=null,pt=null,Z=!1}}}function s(){let C=!1,Z=null,nt=null,rt=null,pt=null,mt=null,Dt=null,it=null,Vt=null;return{setTest:function(At){C||(At?ct(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(At){Z!==At&&!C&&(i.stencilMask(At),Z=At)},setFunc:function(At,gt,Gt){(nt!==At||rt!==gt||pt!==Gt)&&(i.stencilFunc(At,gt,Gt),nt=At,rt=gt,pt=Gt)},setOp:function(At,gt,Gt){(mt!==At||Dt!==gt||it!==Gt)&&(i.stencilOp(At,gt,Gt),mt=At,Dt=gt,it=Gt)},setLocked:function(At){C=At},setClear:function(At){Vt!==At&&(i.clearStencil(At),Vt=At)},reset:function(){C=!1,Z=null,nt=null,rt=null,pt=null,mt=null,Dt=null,it=null,Vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,g=[],x=null,m=!1,p=null,v=null,w=null,y=null,T=null,M=null,_=null,E=new Mt(0,0,0),P=0,R=!1,D=null,B=null,I=null,k=null,F=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,X=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=X>=2);let G=null,j={},st=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),$=new de().fromArray(st),at=new de().fromArray(Bt);function vt(C,Z,nt,rt){let pt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(C,mt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<nt;Dt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(Z+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return mt}let Rt={};Rt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(Qs),ce(!1),on(fh),ct(i.CULL_FACE),ye(Ti);function ct(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Ot(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function ve(C,Z){return C===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Z&&h[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),h[i.DRAW_FRAMEBUFFER]=Z,h[i.READ_FRAMEBUFFER]=Z,!0):h[C]===Z?!1:(i.bindFramebuffer(C,Z),h[C]=Z,!0)}function Ct(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),h[C]||null}function Xt(C,Z){let nt=g,rt=!1;if(C){nt=d.get(Z),nt===void 0&&(nt=[],d.set(Z,nt));let pt=C.textures;if(nt.length!==pt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Dt=pt.length;mt<Dt;mt++)nt[mt]=i.COLOR_ATTACHMENT0+mt;nt.length=pt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function te(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let qt={[vs]:i.FUNC_ADD,[wd]:i.FUNC_SUBTRACT,[Ad]:i.FUNC_REVERSE_SUBTRACT};qt[Rd]=i.MIN,qt[Cd]=i.MAX;let Ee={[Pd]:i.ZERO,[Id]:i.ONE,[Ld]:i.SRC_COLOR,[gh]:i.SRC_ALPHA,[Bd]:i.SRC_ALPHA_SATURATE,[Fd]:i.DST_COLOR,[Nd]:i.DST_ALPHA,[Dd]:i.ONE_MINUS_SRC_COLOR,[_h]:i.ONE_MINUS_SRC_ALPHA,[Od]:i.ONE_MINUS_DST_COLOR,[Ud]:i.ONE_MINUS_DST_ALPHA,[zd]:i.CONSTANT_COLOR,[kd]:i.ONE_MINUS_CONSTANT_COLOR,[Hd]:i.CONSTANT_ALPHA,[Vd]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(C,Z,nt,rt,pt,mt,Dt,it,Vt,At){if(C===Ti){m===!0&&(Ot(i.BLEND),m=!1);return}if(m===!1&&(ct(i.BLEND),m=!0),C!==Ed){if(C!==p||At!==R){if((v!==vs||T!==vs)&&(i.blendEquation(i.FUNC_ADD),v=vs,T=vs),At)switch(C){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",C);break}else switch(C){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ph:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",C);break}w=null,y=null,M=null,_=null,E.set(0,0,0),P=0,p=C,R=At}return}pt=pt||Z,mt=mt||nt,Dt=Dt||rt,(Z!==v||pt!==T)&&(i.blendEquationSeparate(qt[Z],qt[pt]),v=Z,T=pt),(nt!==w||rt!==y||mt!==M||Dt!==_)&&(i.blendFuncSeparate(Ee[nt],Ee[rt],Ee[mt],Ee[Dt]),w=nt,y=rt,M=mt,_=Dt),(it.equals(E)===!1||Vt!==P)&&(i.blendColor(it.r,it.g,it.b,Vt),E.copy(it),P=Vt),p=C,R=!1}function gn(C,Z){C.side===be?Ot(i.CULL_FACE):ct(i.CULL_FACE);let nt=C.side===Xe;Z&&(nt=!nt),ce(nt),C.blending===dr&&C.transparent===!1?ye(Ti):ye(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let rt=C.stencilWrite;o.setTest(rt),rt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),_n(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function on(C){C!==Sd?(ct(i.CULL_FACE),C!==B&&(C===fh?i.cullFace(i.BACK):C===bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),B=C}function Ne(C){C!==I&&(z&&i.lineWidth(C),I=C)}function _n(C,Z,nt){C?(ct(i.POLYGON_OFFSET_FILL),(k!==Z||F!==nt)&&(k=Z,F=nt,a.getReversed()&&(Z=-Z,nt=-nt),i.polygonOffset(Z,nt))):Ot(i.POLYGON_OFFSET_FILL)}function Rn(C){C?ct(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function Cn(C){C===void 0&&(C=i.TEXTURE0+Y-1),G!==C&&(i.activeTexture(C),G=C)}function U(C,Z,nt){nt===void 0&&(G===null?nt=i.TEXTURE0+Y-1:nt=G);let rt=j[nt];rt===void 0&&(rt={type:void 0,texture:void 0},j[nt]=rt),(rt.type!==C||rt.texture!==Z)&&(G!==nt&&(i.activeTexture(nt),G=nt),i.bindTexture(C,Z||Rt[C]),rt.type=C,rt.texture=Z)}function Pn(){let C=j[G];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function ht(){try{i.texSubImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function S(){try{i.texStorage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function H(){try{i.texImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function et(){try{i.texImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Q(C){return f[C]!==void 0?f[C]:i.getParameter(C)}function ot(C,Z){f[C]!==Z&&(i.pixelStorei(C,Z),f[C]=Z)}function ut(C){$.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function J(C){at.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),at.copy(C))}function K(C,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let rt=nt.get(C);rt===void 0&&(rt=i.getUniformBlockIndex(Z,C.name),i.uniformBlockBinding(Z,rt,rt),nt.set(C,rt))}function lt(C,Z,nt){let pt=c.get(Z).get(C);l[pt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,nt),l[pt]=nt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},G=null,j={},h={},l={},d=new WeakMap,g=[],x=null,m=!1,p=null,v=null,w=null,y=null,T=null,M=null,_=null,E=new Mt(0,0,0),P=0,R=!1,D=null,B=null,I=null,k=null,F=null,$.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Ot,bindFramebuffer:ve,getBoundFramebuffer:Ct,drawBuffers:Xt,useProgram:te,setBlending:ye,setMaterial:gn,setFlipSided:ce,setCullFace:on,setLineWidth:Ne,setPolygonOffset:_n,setScissorTest:Rn,activeTexture:Cn,bindTexture:U,unbindTexture:Pn,compressedTexImage2D:Me,compressedTexImage3D:Se,texImage2D:H,texImage3D:et,pixelStorei:ot,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:lt,texStorage2D:A,texStorage3D:S,texSubImage2D:ht,texSubImage3D:Ue,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:ut,viewport:J,reset:St}}function lx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,u=new WeakMap,f=new Set,h,d=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return m?new OffscreenCanvas(A,S):Xr("canvas")}function v(A,S,H){let et=1,Q=kt(A);if((Q.width>H||Q.height>H)&&(et=H/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(et*Q.width),ut=Math.floor(et*Q.height);h===void 0&&(h=p(ot,ut));let J=S?p(ot,ut):h;return J.width=ot,J.height=ut,J.getContext("2d").drawImage(A,0,0,ot,ut),It("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+ut+")."),J}else return"data"in A&&It("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function w(A){return A.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,S,H,et,Q,ot=!1){if(A!==null){if(i[A]!==void 0)return i[A];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8),H===i.UNSIGNED_SHORT&&ut&&(J=ut.R16_EXT),H===i.SHORT&&ut&&(J=ut.R16_SNORM_EXT)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),S===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8),H===i.UNSIGNED_SHORT&&ut&&(J=ut.RG16_EXT),H===i.SHORT&&ut&&(J=ut.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(H===i.UNSIGNED_SHORT&&ut&&(J=ut.RGB16_EXT),H===i.SHORT&&ut&&(J=ut.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let K=ot?Wr:$t.getTransfer(Q);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=K===ne?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ut&&(J=ut.RGBA16_EXT),H===i.SHORT&&ut&&(J=ut.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(A,S){let H;return A?S===null||S===qn||S===Ss?H=i.DEPTH24_STENCIL8:S===Sn?H=i.DEPTH32F_STENCIL8:S===fr&&(H=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===qn||S===Ss?H=i.DEPTH_COMPONENT24:S===Sn?H=i.DEPTH_COMPONENT32F:S===fr&&(H=i.DEPTH_COMPONENT16),H}function E(A,S){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==we&&A.minFilter!==nn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function P(A){let S=new WeakRef(A);n.get(A).__ref=S,g.add(S),x.register(A,S,S)}function R(A){let S=n.get(A).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function D(A){I(A.target)}function B(A){k(A.target)}function I(A){A.removeEventListener("dispose",D),R(A),Y(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&f.delete(A)}function k(A){A.removeEventListener("dispose",B),R(A),X(A)}function F(){for(let A of g){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?k(S):I(S))}g.clear(),f.clear()}function Y(A){let S=n.get(A);if(S.__webglInit===void 0)return;let H=A.source,et=d.get(H);if(et){let Q=et[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(A),Object.keys(et).length===0&&d.delete(H)}n.remove(A)}function z(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let H=A.source,et=d.get(H);delete et[S.__cacheKey],a.memory.textures--}function X(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&I(H),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ot=0;ot<S.__webglFramebuffer[Q].length;ot++)i.deleteFramebuffer(S.__webglFramebuffer[Q][ot]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let et=A.textures;for(let Q=0,ot=et.length;Q<ot;Q++){let ut=n.get(et[Q]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(A)}let O=0;function G(){O=0}function j(){return O}function st(A){O=A}function Bt(){let A=O;return A>=s.maxTextures&&It("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,A}function $(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function at(A,S){let H=n.get(A);if(A.isVideoTexture&&Ue(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let et=A.image;if(et===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(H,A,S);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function vt(A,S){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ye(H,A,S);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function Rt(A,S){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ye(H,A,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function ct(A,S){let H=n.get(A);if(A.version>0&&H.__version!==A.version){gn(H,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let Ot={[gs]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},ve={[we]:i.NEAREST,[cl]:i.NEAREST_MIPMAP_NEAREST,[yh]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Xd]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},Ct={[Zd]:i.NEVER,[Ch]:i.ALWAYS,[Jd]:i.LESS,[Ah]:i.LEQUAL,[Kd]:i.EQUAL,[Rh]:i.GEQUAL,[Qd]:i.GREATER,[jd]:i.NOTEQUAL};function Xt(A,S){let H=S.magFilter,et=S.minFilter;if(S.type===Sn&&S.format!==si&&S.format!==ui&&t.has("OES_texture_float_linear")===!1&&((H!==we||et!==we&&et!==cl)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=we,et=et!==we&&et!==nn&&S.mipmaps.length>0?cl:we),i.texParameteri(A,i.TEXTURE_WRAP_S,Ot[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ot[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ot[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ve[H]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ve[et]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===we||S.minFilter!==yh&&S.minFilter!==Ms||S.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function te(A,S){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",D),P(S));let et=S.source,Q=d.get(et);Q===void 0&&(Q={},d.set(et,Q));let ot=$(S);if(ot!==A.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[ot].usedTimes++;let ut=Q[A.__cacheKey];ut!==void 0&&(Q[A.__cacheKey].usedTimes--,ut.usedTimes===0&&z(S)),A.__cacheKey=ot,A.__webglTexture=Q[ot].texture}return H}function qt(A,S,H){return Math.floor(Math.floor(A/H)/S)}function Ee(A,S,H,et){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,H,et,S.data);else{ot.sort((St,C)=>St.start-C.start);let ut=0;for(let St=1;St<ot.length;St++){let C=ot[ut],Z=ot[St],nt=C.start+C.count,rt=qt(Z.start,S.width,4),pt=qt(C.start,S.width,4);Z.start<=nt+1&&rt===pt&&qt(Z.start+Z.count-1,S.width,4)===rt?C.count=Math.max(C.count,Z.start+Z.count-C.start):(++ut,ot[ut]=Z)}ot.length=ut+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let St=0,C=ot.length;St<C;St++){let Z=ot[St],nt=Math.floor(Z.start/4),rt=Math.ceil(Z.count/4),pt=nt%S.width,mt=Math.floor(nt/S.width),Dt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,pt,mt,Dt,it,H,et,S.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function ye(A,S,H){let et=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=i.TEXTURE_3D);let Q=te(A,S),ot=S.source;e.bindTexture(et,A.__webglTexture,i.TEXTURE0+H);let ut=n.get(ot);if(ot.version!==ut.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let it=$t.getPrimaries($t.workingColorSpace),Vt=S.colorSpace===Ai?null:$t.getPrimaries(S.colorSpace),At=S.colorSpace===Ai||it===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let K=v(S.image,!1,s.maxTextureSize);K=Lt(S,K);let lt=r.convert(S.format,S.colorSpace),St=r.convert(S.type),C=M(S.internalFormat,lt,St,S.normalized,S.colorSpace,S.isVideoTexture);Xt(et,S);let Z,nt=S.mipmaps,rt=S.isVideoTexture!==!0,pt=ut.__version===void 0||Q===!0,mt=ot.dataReady,Dt=E(S,K);if(S.isDepthTexture)C=_(S.format===ui,S.type),pt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,C,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,lt,St,null));else if(S.isDataTexture)if(nt.length>0){rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Dt,C,nt[0].width,nt[0].height);for(let it=0,Vt=nt.length;it<Vt;it++)Z=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,St,Z.data):e.texImage2D(i.TEXTURE_2D,it,C,Z.width,Z.height,0,lt,St,Z.data);S.generateMipmaps=!1}else rt?(pt&&e.texStorage2D(i.TEXTURE_2D,Dt,C,K.width,K.height),mt&&Ee(S,K,lt,St)):e.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,lt,St,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){rt&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,C,nt[0].width,nt[0].height,K.depth);for(let it=0,Vt=nt.length;it<Vt;it++)if(Z=nt[it],S.format!==Yn)if(lt!==null)if(rt){if(mt)if(S.layerUpdates.size>0){let At=Uh(Z.width,Z.height,S.format,S.type);for(let gt of S.layerUpdates){let Gt=Z.data.subarray(gt*At/Z.data.BYTES_PER_ELEMENT,(gt+1)*At/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,gt,Z.width,Z.height,1,lt,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,K.depth,lt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,C,Z.width,Z.height,K.depth,0,Z.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,K.depth,lt,St,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,C,Z.width,Z.height,K.depth,0,lt,St,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Dt,C,nt[0].width,nt[0].height);for(let it=0,Vt=nt.length;it<Vt;it++)Z=nt[it],S.format!==Yn?lt!==null?rt?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,C,Z.width,Z.height,0,Z.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,St,Z.data):e.texImage2D(i.TEXTURE_2D,it,C,Z.width,Z.height,0,lt,St,Z.data)}else if(S.isDataArrayTexture)if(rt){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,C,K.width,K.height,K.depth),mt)if(S.layerUpdates.size>0){let it=Uh(K.width,K.height,S.format,S.type);for(let Vt of S.layerUpdates){let At=K.data.subarray(Vt*it/K.data.BYTES_PER_ELEMENT,(Vt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,K.width,K.height,1,lt,St,At)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,St,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,lt,St,K.data);else if(S.isData3DTexture)rt?(pt&&e.texStorage3D(i.TEXTURE_3D,Dt,C,K.width,K.height,K.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,St,K.data)):e.texImage3D(i.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,lt,St,K.data);else if(S.isFramebufferTexture){if(pt)if(rt)e.texStorage2D(i.TEXTURE_2D,Dt,C,K.width,K.height);else{let it=K.width,Vt=K.height;for(let At=0;At<Dt;At++)e.texImage2D(i.TEXTURE_2D,At,C,it,Vt,0,lt,St,null),it>>=1,Vt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),f.add(S),it.onpaint=Gt=>{let Le=Gt.changedElements;for(let On of f)Le.includes(On.image)&&(On.needsUpdate=!0)},it.requestPaint();return}let Vt;try{Vt=it.getElementImageDefaultSize(K)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;it.requestPaint();return}let At=Math.ceil(Vt.width),gt=Math.ceil(Vt.height);if(At===0||gt===0)return;(pt||A.__width!==At||A.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=At,A.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:At,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&pt){let it=kt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,C,it.width,it.height)}for(let it=0,Vt=nt.length;it<Vt;it++)Z=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,St,Z):e.texImage2D(i.TEXTURE_2D,it,C,lt,St,Z);S.generateMipmaps=!1}else if(rt){if(pt){let it=kt(K);e.texStorage2D(i.TEXTURE_2D,Dt,C,it.width,it.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,St,K)}else e.texImage2D(i.TEXTURE_2D,0,C,lt,St,K);w(S)&&S.mipmapsAutoUpdate===!0&&y(et),ut.__version=ot.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function gn(A,S,H){if(S.image.length!==6)return;let et=te(A,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let ot=n.get(Q);if(Q.version!==ot.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let ut=$t.getPrimaries($t.workingColorSpace),J=S.colorSpace===Ai?null:$t.getPrimaries(S.colorSpace),K=S.colorSpace===Ai||ut===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let lt=S.isCompressedTexture||S.image[0].isCompressedTexture,St=S.image[0]&&S.image[0].isDataTexture,C=[];for(let gt=0;gt<6;gt++)!lt&&!St?C[gt]=v(S.image[gt],!0,s.maxCubemapSize):C[gt]=St?S.image[gt].image:S.image[gt],C[gt]=Lt(S,C[gt]);let Z=C[0],nt=r.convert(S.format,S.colorSpace),rt=r.convert(S.type),pt=M(S.internalFormat,nt,rt,S.normalized,S.colorSpace),mt=S.isVideoTexture!==!0,Dt=ot.__version===void 0||et===!0,it=Q.dataReady,Vt=E(S,Z);Xt(i.TEXTURE_CUBE_MAP,S);let At;if(S.isDepthTexture){if(pt=_(S.format===ui,S.type),Dt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,Z.width,Z.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,Z.width,Z.height,0,nt,rt,null)}else if(lt){mt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,pt,Z.width,Z.height);for(let gt=0;gt<6;gt++){At=C[gt].mipmaps;for(let Gt=0;Gt<At.length;Gt++){let Le=At[Gt];S.format!==Yn?nt!==null?mt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,Le.width,Le.height,nt,Le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,pt,Le.width,Le.height,0,Le.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,Le.width,Le.height,nt,rt,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,pt,Le.width,Le.height,0,nt,rt,Le.data)}}}else{if(At=S.mipmaps,mt&&Dt){At.length>0&&Vt++;let gt=kt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,pt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(St){mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,C[gt].width,C[gt].height,nt,rt,C[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,C[gt].width,C[gt].height,0,nt,rt,C[gt].data);for(let Gt=0;Gt<At.length;Gt++){let On=At[Gt].image[gt].image;mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,On.width,On.height,nt,rt,On.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,pt,On.width,On.height,0,nt,rt,On.data)}}else{mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt,rt,C[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,nt,rt,C[gt]);for(let Gt=0;Gt<At.length;Gt++){let Le=At[Gt];mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,nt,rt,Le.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,pt,nt,rt,Le.image[gt])}}}w(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ot.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ce(A,S,H,et,Q,ot){let ut=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=M(H.internalFormat,ut,J,H.normalized,H.colorSpace),lt=n.get(S),St=n.get(H);if(St.__renderTarget=S,!lt.__hasExternalTextures){let C=Math.max(1,S.width>>ot),Z=Math.max(1,S.height>>ot);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,K,C,Z,S.depth,0,ut,J,null):e.texImage2D(Q,ot,K,C,Z,0,ut,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ht(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,St.__webglTexture,0,Se(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,St.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function on(A,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let et=S.depthTexture,Q=et&&et.isDepthTexture?et.type:null,ot=_(S.stencilBuffer,Q),ut=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(S),ot,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(S),ot,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ot,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,A)}else{let et=S.textures;for(let Q=0;Q<et.length;Q++){let ot=et[Q],ut=r.convert(ot.format,ot.colorSpace),J=r.convert(ot.type),K=M(ot.internalFormat,ut,J,ot.normalized,ot.colorSpace);ht(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(S),K,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(S),K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(A,S,H){let et=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(S.depthTexture);Q.__renderTarget=S;let ot=et?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||ot.width!==S.width||ot.height!==S.height)&&(ot.width=S.width,ot.height=S.height,S.depthTexture.needsUpdate=!0),et?ct(S.depthTexture,0):at(S.depthTexture,0);let ut=Q.__webglTexture,J=Se(S),K=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,lt=S.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===si)ht(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,ut,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,ut,0);else if(S.depthTexture.format===ui)ht(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,ut,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(A){let S=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=et}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let et=0;et<6;et++)Ne(S.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?Ne(S.__webglFramebuffer[0],A,0):Ne(S.__webglFramebuffer,A,0);else if(H){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=i.createRenderbuffer(),on(S.__webglDepthbuffer[et],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),on(S.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(A,S,H){let et=n.get(A);S!==void 0&&ce(et.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&_n(A)}function Cn(A){let S=A.texture,H=n.get(A),et=n.get(S);A.addEventListener("dispose",B),P(A);let Q=A.textures,ot=A.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=S.version,a.memory.textures++),ot){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<S.mipmaps.length;K++)H.__webglFramebuffer[J][K]=i.createFramebuffer()}else H.__webglFramebuffer[J]=i.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)H.__webglFramebuffer[J]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ut)for(let J=0,K=Q.length;J<K;J++){let lt=n.get(Q[J]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ht(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];H.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let lt=r.convert(K.format,K.colorSpace),St=r.convert(K.type),C=M(K.internalFormat,lt,St,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Z=Se(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,H.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),on(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)ce(H.__webglFramebuffer[J][K],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else ce(H.__webglFramebuffer[J],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let J=0,K=Q.length;J<K;J++){let lt=Q[J],St=n.get(lt),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,St.__webglTexture),Xt(C,lt),ce(H.__webglFramebuffer,A,lt,i.COLOR_ATTACHMENT0+J,C,0),w(lt)&&y(C)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Xt(J,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)ce(H.__webglFramebuffer[K],A,S,i.COLOR_ATTACHMENT0,J,K);else ce(H.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,J,0);w(S)?y(J):S.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&_n(A)}function U(A){let S=A.textures;for(let H=0,et=S.length;H<et;H++){let Q=S[H];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let ot=T(A),ut=n.get(Q).__webglTexture;e.bindTexture(ot,ut),y(ot),e.unbindTexture()}}}let Pn=[];function Me(A){if(A.samples>0){if(ht(A)===!1){let S=A.textures,H=A.width,et=A.height,Q=i.COLOR_BUFFER_BIT,ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(A),J=S.length>1;if(J)for(let lt=0;lt<S.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<S.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let St=n.get(S[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,H,et,0,0,H,et,Q,i.NEAREST),l===!0&&(Pn.length=0,Pn.push(i.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Pn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let lt=0;lt<S.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let St=n.get(S[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Se(A){return Math.min(s.maxSamples,A.samples)}function ht(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ue(A){let S=a.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function Lt(A,S){let H=A.colorSpace,et=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Gr&&H!==Ai&&($t.getTransfer(H)===ne?(et!==Yn||Q!==cn)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",H)),S}function kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=G,this.getTextureUnits=j,this.setTextureUnits=st,this.setTexture2D=at,this.setTexture2DArray=vt,this.setTexture3D=Rt,this.setTextureCube=ct,this.rebindTextures=Rn,this.setupRenderTarget=Cn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ht,this.dispose=F}function cx(i,t){function e(n,s=Ai){let r,a=$t.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Oe)return i.HALF_FLOAT;if(n===Eh)return i.ALPHA;if(n===wh)return i.RGB;if(n===Yn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Ta||n===Ea||n===wa||n===Aa)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===xl||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===Sl||n===bl||n===Tl||n===El||n===Ra||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===Sl)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return r.COMPRESSED_RG11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Vl||n===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===Xl||n===Ca||n===ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ux=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fe({vertexShader:hx,fragmentShader:ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Xh,p={},v=e.getContextAttributes(),w=null,y=null,T=[],M=[],_=new Et,E=null,P=null,R=new en;R.viewport=new de;let D=new en;D.viewport=new de;let B=[R,D],I=new ll,k=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let at=T[$];return at===void 0&&(at=new nr,T[$]=at),at.getTargetRaySpace()},this.getControllerGrip=function($){let at=T[$];return at===void 0&&(at=new nr,T[$]=at),at.getGripSpace()},this.getHand=function($){let at=T[$];return at===void 0&&(at=new nr,T[$]=at),at.getHandSpace()};function Y($){let at=M.indexOf($.inputSource);if(at===-1)return;let vt=T[at];vt!==void 0&&(vt.update($.inputSource,$.frame,c||a),vt.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",X);for(let $=0;$<T.length;$++){let at=M[$];at!==null&&(M[$]=null,T[$].disconnect(at))}k=null,F=null,m.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(w),d=null,h=null,f=null,s=null,y=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",z),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Rt=null,ct=null;v.depth&&(ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?ui:si,Rt=v.stencil?Ss:qn);let Ot={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ot),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new Pe(h.textureWidth,h.textureHeight,{format:Yn,type:cn,depthTexture:new bi(h.textureWidth,h.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Pe(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X($){for(let at=0;at<$.removed.length;at++){let vt=$.removed[at],Rt=M.indexOf(vt);Rt>=0&&(M[Rt]=null,T[Rt].disconnect(vt))}for(let at=0;at<$.added.length;at++){let vt=$.added[at],Rt=M.indexOf(vt);if(Rt===-1){for(let Ot=0;Ot<T.length;Ot++)if(Ot>=M.length){M.push(vt),Rt=Ot;break}else if(M[Ot]===null){M[Ot]=vt,Rt=Ot;break}if(Rt===-1)break}let ct=T[Rt];ct&&ct.connect(vt)}}function O($,at){at===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(at.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let at=$.near,vt=$.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),I.near=D.near=R.near=at,I.far=D.far=R.far=vt,(k!==I.near||F!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,F=I.far),I.layers.mask=$.layers.mask|6,R.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let Rt=$.parent,ct=I.cameras;O(I,Rt);for(let Ot=0;Ot<ct.length;Ot++)O(ct[Ot],Rt);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),G($,I,Rt)};function G($,at,vt){vt===null?$.matrix.copy(at.matrixWorld):($.matrix.copy(vt.matrixWorld),$.matrix.invert(),$.matrix.multiply(at.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=zo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return p[$]};let j=null;function st($,at){if(u=at.getViewerPose(c||a),g=at,u!==null){let vt=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Rt=!1;vt.length!==I.cameras.length&&(I.cameras.length=0,Rt=!0);for(let Ct=0;Ct<vt.length;Ct++){let Xt=vt[Ct],te=null;if(d!==null)te=d.getViewport(Xt);else{let Ee=f.getViewSubImage(h,Xt);te=Ee.viewport,Ct===0&&(t.setRenderTargetTextures(y,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(y))}let qt=B[Ct];qt===void 0&&(qt=new en,qt.layers.enable(Ct),qt.viewport=new de,B[Ct]=qt),qt.matrix.fromArray(Xt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Xt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(te.x,te.y,te.width,te.height),Ct===0&&(I.matrix.copy(qt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Rt===!0&&I.cameras.push(qt)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Ct=f.getDepthInformation(vt[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(Ct,s.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Ct=0;Ct<vt.length;Ct++){let Xt=vt[Ct].camera;if(Xt){let te=p[Xt];te||(te=new aa,p[Xt]=te);let qt=f.getCameraImage(Xt);te.sourceTexture=qt}}}}for(let vt=0;vt<T.length;vt++){let Rt=M[vt],ct=T[vt];Rt!==null&&ct!==void 0&&ct.update(Rt,at,c||a)}j&&j($,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}let Bt=new If;Bt.setAnimationLoop(st),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}},dx=new jt,Hf=new zt;Hf.set(-1,0,0,0,1,0,0,0,1);function fx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,w,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),w=v.envMap,y=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function px(i,t,e,n){let s={},r={};function a(v,w){let y=w.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,w){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let T=w.program;n.updateUBOMapping(v,T);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let w=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,_=y.length;M<_;M++){let E=y[M];if(Array.isArray(E))for(let P=0,R=E.length;P<R;P++)u(E[P],M,P,T);else u(E,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,w,y,T){if(h(v,w,y,T)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let E=0;for(let P=0;P<_.length;P++){let R=_[P],D=x(R,!0);f(R,v.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function f(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function h(v,w,y,T){let M=v.value,_=w+"_"+y;if(Array.isArray(M)){T[_]===void 0&&(T[_]=[]);let E=T[_],P=!1;for(let R=0;R<M.length;R++)d(M[R],E,R)===!0&&(P=!0);return P}return d(M,T,_)}function d(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let T=w[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let w=v.uniforms,y=0,T=16;for(let _=0,E=w.length;_<E;_++){let P=Array.isArray(w[_])?w[_]:[w[_]];for(let R=0,D=P.length;R<D;R++){let B=P[R],I=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(w[_])||Array.isArray(B.value),F=y;for(let z=0,X=I.length;z<X;z++){let O=I[z],G=x(O,k),j=y%T,st=j%G.boundary,Bt=j+st;y+=st,Bt!==0&&T-Bt<G.storage&&(y+=T-Bt),z===0&&(F=y),y+=G.storage}let Y=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Y((y-F)/Float32Array.BYTES_PER_ELEMENT),B.__offset=F}}let M=y%T;return M>0&&(y+=T-M),v.__size=y,v.__cache={},this}function x(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):It("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let w=v.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var mx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function gx(){return di===null&&(di=new ta(mx,16,16,Zi,Oe),di.name="DFG_LUT",di.minFilter=nn,di.magFilter=nn,di.wrapS=ii,di.wrapT=ii,di.generateMipmaps=!1,di.needsUpdate=!0),di}var tc=class{constructor(t={}){let{canvas:e=tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=cn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=d,m=new Set([gl,ml,pl]),p=new Set([cn,qn,fr,Ss,ul,dl]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,_=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,B=null,I=null,k=null,F=null;this._outputColorSpace=Ve;let Y=0,z=0,X=null,O=-1,G=null,j=new de,st=new de,Bt=null,$=new Mt(0),at=0,vt=e.width,Rt=e.height,ct=1,Ot=null,ve=null,Ct=new de(0,0,vt,Rt),Xt=new de(0,0,vt,Rt),te=!1,qt=new Gi,Ee=new Go,ye=!1,gn=!1,ce=new jt,on=new L,Ne=new de,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rn=!1;function Cn(){return X===null?ct:1}let U=n;function Pn(b,N){return e.getContext(b,N)}let Me,Se,ht,Ue,Lt,kt,A,S,H,et,Q,ot,ut,J,K,lt,St,C,Z,nt,rt,pt,mt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",gt,!1),U===null){let N="webgl2";if(U=Pn(N,b),U===null)throw Pn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(b){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Nt("WebGLRenderer: "+b.message),b}function Dt(){Me=new A1(U),Me.init(),rt=new cx(U,Me),Se=new g1(U,Me,t,rt),ht=new ox(U,Me),Se.reversedDepthBuffer&&h&&ht.buffers.depth.setReversed(!0),I=U.createFramebuffer(),k=U.createFramebuffer(),F=U.createFramebuffer(),Ue=new P1(U),Lt=new Y_,kt=new lx(U,Me,ht,Lt,Se,rt,Ue),A=new w1(R),S=new Cp(U),pt=new p1(U,S),H=new R1(U,S,Ue,pt),et=new L1(U,H,S,pt,Ue),C=new I1(U,Se,kt),K=new _1(Lt),Q=new q_(R,A,Me,Se,pt,K),ot=new fx(R,Lt),ut=new Z_,J=new ex(Me),St=new f1(R,A,ht,et,g,l),lt=new ax(R,et,Se),mt=new px(U,Ue,Se,ht),Z=new m1(U,Me,Ue),nt=new C1(U,Me,Ue),Ue.programs=Q.programs,R.capabilities=Se,R.extensions=Me,R.properties=Lt,R.renderLists=ut,R.shadowMap=lt,R.state=ht,R.info=Ue}x!==cn&&(P=new N1(x,e.width,e.height,o,s,r));let it=new qh(R,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=Me.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Me.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(b){b===void 0||b===ct||(ct=b,this.setSize(vt,Rt,!1))},this.getSize=function(b){return b.set(vt,Rt)},this.setSize=function(b,N,q=!0){if(it.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=b,Rt=N,e.width=Math.floor(b*ct),e.height=Math.floor(N*ct),q===!0&&(e.style.width=b+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(vt*ct,Rt*ct).floor()},this.setDrawingBufferSize=function(b,N,q){vt=b,Rt=N,ct=q,e.width=Math.floor(b*q),e.height=Math.floor(N*q),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(x===cn){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(j)},this.getViewport=function(b){return b.copy(Ct)},this.setViewport=function(b,N,q,V){b.isVector4?Ct.set(b.x,b.y,b.z,b.w):Ct.set(b,N,q,V),ht.viewport(j.copy(Ct).multiplyScalar(Cn()).round())},this.getScissor=function(b){return b.copy(Xt)},this.setScissor=function(b,N,q,V){b.isVector4?Xt.set(b.x,b.y,b.z,b.w):Xt.set(b,N,q,V),ht.scissor(st.copy(Xt).multiplyScalar(Cn()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(b){ht.setScissorTest(te=b)},this.setOpaqueSort=function(b){Ot=b},this.setTransparentSort=function(b){ve=b},this.getClearColor=function(b){return b.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,q=!0){let V=0;if(b){let W=!1;if(X!==null){let dt=X.texture.format;W=m.has(dt)}if(W){let dt=X.texture.type,bt=p.has(dt),ft=St.getClearColor(),xt=St.getClearAlpha(),Pt=ft.r,Ft=ft.g,Qt=ft.b;bt?(v[0]=Pt,v[1]=Ft,v[2]=Qt,v[3]=xt,U.clearBufferuiv(U.COLOR,0,v)):(w[0]=Pt,w[1]=Ft,w[2]=Qt,w[3]=xt,U.clearBufferiv(U.COLOR,0,w))}else V|=U.COLOR_BUFFER_BIT}N&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),B=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),P!==null&&P.dispose(),St.dispose(),ut.dispose(),J.dispose(),kt.dispose(),Lt.dispose(),A.dispose(),et.dispose(),H.dispose(),pt.dispose(),mt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Iu),it.removeEventListener("sessionend",Lu),ls.stop()};function Vt(b){b.preventDefault(),qr("WebGLRenderer: Context Lost."),D=!0}function At(){qr("WebGLRenderer: Context Restored."),D=!1;let b=Ue.autoReset,N=lt.enabled,q=lt.autoUpdate,V=lt.needsUpdate,W=lt.type;Dt(),Ue.autoReset=b,lt.enabled=N,lt.autoUpdate=q,lt.needsUpdate=V,lt.type=W}function gt(b){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Gt(b){let N=b.target;N.removeEventListener("dispose",Gt),Le(N)}function Le(b){On(b),Lt.remove(b)}function On(b){let N=Lt.get(b).programs;N!==void 0&&(N.forEach(function(q){Q.releaseProgram(q)}),(b.isShaderMaterial||b.isNodeMaterial)&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,q,V,W,dt){N===null&&(N=_n);let bt=W.isMesh&&W.matrixWorld.determinantAffine()<0,ft=B0(b,N,q,V,W);ht.setMaterial(V,bt);let xt=q.index,Pt=1;if(V.wireframe===!0){if(xt=H.getWireframeAttribute(q),xt===void 0)return;Pt=2}let Ft=q.drawRange,Qt=q.attributes.position,wt=Ft.start*Pt,Yt=(Ft.start+Ft.count)*Pt;dt!==null&&(wt=Math.max(wt,dt.start*Pt),Yt=Math.min(Yt,(dt.start+dt.count)*Pt)),xt!==null?(wt=Math.max(wt,0),Yt=Math.min(Yt,xt.count)):Qt!=null&&(wt=Math.max(wt,0),Yt=Math.min(Yt,Qt.count));let Re=Yt-wt;if(Re<0||Re===1/0)return;pt.setup(W,V,ft,q,xt);let he,le=Z;if(xt!==null&&(he=S.get(xt),le=nt,le.setIndex(he)),W.isMesh)V.wireframe===!0?(ht.setLineWidth(V.wireframeLinewidth*Cn()),le.setMode(U.LINES)):le.setMode(U.TRIANGLES);else if(W.isLine){let qe=V.linewidth;qe===void 0&&(qe=1),ht.setLineWidth(qe*Cn()),W.isLineSegments?le.setMode(U.LINES):W.isLineLoop?le.setMode(U.LINE_LOOP):le.setMode(U.LINE_STRIP)}else W.isPoints?le.setMode(U.POINTS):W.isSprite&&le.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))le.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qe=W._multiDrawStarts,Tt=W._multiDrawCounts,je=W._multiDrawCount,se=xt?S.get(xt).bytesPerElement:1,cs=Lt.get(V).currentProgram.getUniforms();for(let Ye=0;Ye<je;Ye++)cs.setValue(U,"_gl_DrawID",Ye),le.render(qe[Ye]/se,Tt[Ye])}else if(W.isInstancedMesh)le.renderInstances(wt,Re,W.count);else if(q.isInstancedBufferGeometry){let qe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Tt=Math.min(q.instanceCount,qe);le.renderInstances(wt,Re,Tt)}else le.render(wt,Re)};function Pu(b,N,q,V){B!==null&&b.isNodeMaterial&&B.setObject(V,b),ye===!0&&K.setState(b,q,!1),b.transparent===!0&&b.side===be&&b.forceSinglePass===!1?(b.side=Xe,b.needsUpdate=!0,Nr(b,N,V),b.side=ci,b.needsUpdate=!0,Nr(b,N,V),b.side=be):Nr(b,N,V)}this.compile=function(b,N,q=null){q===null&&(q=b),B!==null&&B.renderStart(b,N,q),M=J.get(q),M.init(N),E.push(M),q.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),b!==q&&b.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),gn=this.localClippingEnabled,ye=K.init(this.clippingPlanes,gn),ye===!0&&K.setGlobalState(this.clippingPlanes,N),B!==null&&lt.render(M.state.shadowsArray,q,N);let V=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let dt=W.material;if(dt)if(Array.isArray(dt))for(let bt=0;bt<dt.length;bt++){let ft=dt[bt];Pu(ft,q,N,W),V.add(ft)}else Pu(dt,q,N,W),V.add(dt)}),M=E.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(b,N,q=null){let V=this.compile(b,N,q);return new Promise(W=>{function dt(){if(V.forEach(function(bt){let xt=Lt.get(bt).currentProgram;(xt===void 0||xt.isReady())&&V.delete(bt)}),V.size===0){W(b);return}setTimeout(dt,10)}Me.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Lc=null;function F0(b){Lc&&Lc(b)}function Iu(){ls.stop()}function Lu(){ls.start()}let ls=new If;ls.setAnimationLoop(F0),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(b){Lc=b,it.setAnimationLoop(b),b===null?ls.stop():ls.start()},it.addEventListener("sessionstart",Iu),it.addEventListener("sessionend",Lu),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(b,N);let q=it.enabled===!0&&it.isPresenting===!0,V=P!==null&&(X===null||q)&&P.begin(R,X);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,N,X),M=J.get(b,E.length),M.init(N),M.state.textureUnits=kt.getTextureUnits(),E.push(M),ce.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ee.setFromArrayCamera(N):qt.setFromProjectionMatrix(ce,Ln,N.reversedDepth),gn=this.localClippingEnabled,ye=K.init(this.clippingPlanes,gn),T=ut.get(b,_.length),T.init(),_.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let bt=R.xr.getDepthSensingMesh();bt!==null&&Dc(bt,N,-1/0,R.sortObjects)}Dc(b,N,0,R.sortObjects),T.finish(),B!==null&&B.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(Ot,ve),Rn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Rn&&St.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),ye===!0&&K.beginShadows();let W=M.state.shadowsArray;if(lt.render(W,b,N),ye===!0&&K.endShadows(),(V&&P.hasRenderPass())===!1){let bt=T.opaque,ft=T.transmissive;if(M.setupLights(),N.isArrayCamera){let xt=N.cameras;if(ft.length>0)for(let Pt=0,Ft=xt.length;Pt<Ft;Pt++){let Qt=xt[Pt];Nu(bt,ft,b,Qt)}Rn&&St.render(b);for(let Pt=0,Ft=xt.length;Pt<Ft;Pt++){let Qt=xt[Pt];Du(T,b,Qt,Qt.viewport)}}else ft.length>0&&Nu(bt,ft,b,N),Rn&&St.render(b),Du(T,b,N)}X!==null&&z===0&&(kt.updateMultisampleRenderTarget(X),kt.updateRenderTargetMipmap(X)),V&&P.end(R),b.isScene===!0&&b.onAfterRender(R,b,N),pt.resetDefaultState(),O=-1,G=null,E.pop(),E.length>0?(M=E[E.length-1],kt.setTextureUnits(M.state.textureUnits),ye===!0&&K.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,B!==null&&B.renderEnd()};function Dc(b,N,q,V){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let bt=N.isArrayCamera?Ee:qt;if(!b.frustumCulled||b.intersectsFrustum(bt)){V&&Ne.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ce);let ft=et.update(b),xt=b.material;xt.visible&&T.push(b,ft,xt,q,Ne.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let bt=N.isArrayCamera?Ee:qt;if(!b.frustumCulled||b.intersectsFrustum(bt)){let ft=et.update(b),xt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ne.copy(b.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ne.copy(ft.boundingSphere.center)),Ne.applyMatrix4(b.matrixWorld).applyMatrix4(ce)),Array.isArray(xt)){let Pt=ft.groups;for(let Ft=0,Qt=Pt.length;Ft<Qt;Ft++){let wt=Pt[Ft],Yt=xt[wt.materialIndex];Yt&&Yt.visible&&T.push(b,ft,Yt,q,Ne.z,wt,N)}}else xt.visible&&T.push(b,ft,xt,q,Ne.z,null,N)}}}let dt=b.children;for(let bt=0,ft=dt.length;bt<ft;bt++)Dc(dt[bt],N,q,V)}function Du(b,N,q,V){let{opaque:W,transmissive:dt,transparent:bt}=b;M.setupLightsView(q),ye===!0&&K.setGlobalState(R.clippingPlanes,q),V&&ht.viewport(j.copy(V)),W.length>0&&Za(W,N,q),dt.length>0&&Za(dt,N,q),bt.length>0&&Za(bt,N,q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Nu(b,N,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let wt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new Pe(1,1,{generateMipmaps:!0,type:wt?Oe:cn,minFilter:Ms,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}let dt=M.state.transmissionRenderTarget[V.id],bt=V.viewport||j;dt.setSize(bt.z*R.transmissionResolutionScale,bt.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),xt=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor($),at=R.getClearAlpha(),at<1&&R.setClearColor(16777215,.5),R.clear(),Rn&&St.render(q);let Ft=R.toneMapping;R.toneMapping=hi;let Qt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),ye===!0&&K.setGlobalState(R.clippingPlanes,V),Za(b,q,V),kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Yt=0,Re=N.length;Yt<Re;Yt++){let he=N[Yt],{object:le,geometry:qe,material:Tt,group:je}=he;if(Tt.side===be&&le.layers.test(V.layers)){let se=Tt.side;Tt.side=Xe,Tt.needsUpdate=!0,Uu(le,q,V,qe,Tt,je),Tt.side=se,Tt.needsUpdate=!0,wt=!0}}wt===!0&&(kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt))}R.setRenderTarget(ft,xt,Pt),R.setClearColor($,at),Qt!==void 0&&(V.viewport=Qt),R.toneMapping=Ft}function Za(b,N,q){let V=N.isScene===!0?N.overrideMaterial:null;for(let W=0,dt=b.length;W<dt;W++){let bt=b[W],{object:ft,geometry:xt,group:Pt}=bt,Ft=bt.material;Ft.allowOverride===!0&&V!==null&&(Ft=V),ft.layers.test(q.layers)&&Uu(ft,N,q,xt,Ft,Pt)}}function Uu(b,N,q,V,W,dt){B!==null&&W.isNodeMaterial&&B.setObject(b,W),b.onBeforeRender(R,N,q,V,W,dt),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(R,N,q,V,b,dt),W.transparent===!0&&W.side===be&&W.forceSinglePass===!1?(W.side=Xe,W.needsUpdate=!0,R.renderBufferDirect(q,N,V,W,b,dt),W.side=ci,W.needsUpdate=!0,R.renderBufferDirect(q,N,V,W,b,dt),W.side=be):R.renderBufferDirect(q,N,V,W,b,dt),b.onAfterRender(R,N,q,V,W,dt)}function Fu(b){let N=0;for(let q of b)q.texture!==null&&N++;return N}function Nr(b,N,q){N.isScene!==!0&&(N=_n);let V=Lt.get(b),W=M.state.lights,dt=M.state.shadowsArray,bt=W.state.version,ft=Q.getParameters(b,W.state,dt,N,q,M.state.lightProbeGridArray),xt=Q.getProgramCacheKey(ft),Pt=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let Ft=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=A.get(b.envMap||V.environment,Ft),V.envMapRotation=V.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Pt===void 0&&(b.addEventListener("dispose",Gt),Pt=new Map,V.programs=Pt,V.programVariants=new Map);let Qt=Pt.get(xt);if(Qt!==void 0){if(V.currentProgram===Qt&&V.lightsStateVersion===bt)return Bu(b,ft),Qt}else ft.uniforms=Q.getUniforms(b),B!==null&&b.isNodeMaterial&&B.build(b,q,ft),b.onBeforeCompile(ft,R),Qt=Q.acquireProgram(ft,xt),Pt.set(xt,Qt),V.uniforms=ft.uniforms;let wt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(wt.clippingPlanes=K.uniform),Bu(b,ft),V.needsLights=k0(b),V.lightsStateVersion=bt,V.needsLights&&(wt.ambientLightColor.value=W.state.ambient,wt.sunLights.value=W.state.sun,wt.sunLightShadows.value=W.state.sunShadow,wt.directionalLights.value=W.state.directional,wt.directionalLightShadows.value=W.state.directionalShadow,wt.spotLights.value=W.state.spot,wt.spotLightShadows.value=W.state.spotShadow,wt.rectAreaLights.value=W.state.rectArea,wt.ltc_1.value=W.state.rectAreaLTC1,wt.ltc_2.value=W.state.rectAreaLTC2,wt.pointLights.value=W.state.point,wt.pointLightShadows.value=W.state.pointShadow,wt.hemisphereLights.value=W.state.hemi,wt.sunShadowMatrix.value=W.state.sunShadowMatrix,wt.sunShadowCascade.value=W.state.sunShadowCascade,wt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,wt.spotLightMatrix.value=W.state.spotLightMatrix,wt.spotLightMap.value=W.state.spotLightMap,wt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Fu(M.state.lightProbeGridArray),V.currentProgram=Qt,V.uniformsList=null,Qt}function O0(b,N,q,V,W){let dt=Lt.get(b),bt=dt.currentProgram.id+","+V+","+W,ft=dt.programVariants.get(bt);return ft===void 0?(ft=Nr(b,N,q),dt.programVariants.set(bt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=V,dt.toneMapping=W),ft}function Ou(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=pr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Bu(b,N){let q=Lt.get(b);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function B0(b,N,q,V,W){N.isScene!==!0&&(N=_n),kt.resetTextureUnits();let dt=N.fog,bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,ft=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:$t.workingColorSpace,xt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Pt=A.get(V.envMap||bt,xt),Ft=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Qt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),wt=!!q.morphAttributes.position,Yt=!!q.morphAttributes.normal,Re=!!q.morphAttributes.color,he=hi;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(he=R.toneMapping);let le=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,qe=le!==void 0?le.length:0,Tt=Lt.get(V),je=M.state.lights;if(ye===!0&&(gn===!0||b!==G)){let ge=b===G&&V.id===O;K.setState(V,b,ge)}let se=!1,cs=!1;V.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==je.state.version||W.isBatchedMesh&&Tt.batching===!1||!W.isBatchedMesh&&Tt.batching===!0||W.isBatchedMesh&&Tt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Tt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Tt.instancing===!1||!W.isInstancedMesh&&Tt.instancing===!0||W.isSkinnedMesh&&Tt.skinning===!1||!W.isSkinnedMesh&&Tt.skinning===!0||W.isInstancedMesh&&Tt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Tt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Tt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Tt.instancingMorph===!1&&W.morphTexture!==null||Tt.envMap!==Pt||V.fog===!0&&Tt.fog!==dt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==K.numPlanes||Tt.numIntersection!==K.numIntersection)||Tt.vertexAlphas!==Ft||Tt.vertexTangents!==Qt||Tt.morphTargets!==wt||Tt.morphNormals!==Yt||Tt.morphColors!==Re||Tt.morphTargetsCount!==qe||Tt.numLightProbeGrids!==Fu(M.state.lightProbeGridArray)?se=!0:(Tt.outputColorSpace!==ft||Tt.toneMapping!==he)&&(cs=!0):(se=!0,Tt.__version=V.version);let Ye=Tt.currentProgram;(se===!0||cs===!0)&&(Ye=cs===!0?O0(V,N,W,ft,he):Nr(V,N,W),B&&V.isNodeMaterial&&B.onUpdateProgram(V,Ye,Tt));let Ja=!1,Oi=!1,hs=!1,ee=Ye.getUniforms(),He=Tt.uniforms;if(ht.useProgram(Ye.program)&&(Ja=!0,Oi=!0,hs=!0),V.id!==O&&(O=V.id,Oi=!0),Ja||G!==b){ht.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ee.setValue(U,"projectionMatrix",b.projectionMatrix),ee.setValue(U,"viewMatrix",b.matrixWorldInverse);let Fe=ee.map.cameraPosition;Fe!==void 0&&Fe.setValue(U,on.setFromMatrixPosition(b.matrixWorld)),Se.logarithmicDepthBuffer&&ee.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ee.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),G!==b&&(G=b,Oi=!0,hs=!0)}if(Tt.needsLights&&(je.state.sunShadowMap.length>0&&ee.setValue(U,"sunShadowMap",je.state.sunShadowMap,kt),je.state.directionalShadowMap.length>0&&ee.setValue(U,"directionalShadowMap",je.state.directionalShadowMap,kt),je.state.spotShadowMap.length>0&&ee.setValue(U,"spotShadowMap",je.state.spotShadowMap,kt),je.state.pointShadowMap.length>0&&ee.setValue(U,"pointShadowMap",je.state.pointShadowMap,kt)),W.isSkinnedMesh){ee.setOptional(U,W,"bindMatrix"),ee.setOptional(U,W,"bindMatrixInverse");let ge=W.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),ee.setValue(U,"boneTexture",ge.boneTexture,kt))}W.isBatchedMesh&&(ee.setOptional(U,W,"batchingTexture"),ee.setValue(U,"batchingTexture",W._matricesTexture,kt),ee.setOptional(U,W,"batchingIdTexture"),ee.setValue(U,"batchingIdTexture",W._indirectTexture,kt),ee.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&ee.setValue(U,"batchingColorTexture",W._colorsTexture,kt));let Bn=q.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&C.update(W,q,Ye),(Oi||Tt.receiveShadow!==W.receiveShadow)&&(Tt.receiveShadow=W.receiveShadow,ee.setValue(U,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(He.envMapIntensity.value=N.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=gx()),Oi){if(ee.setValue(U,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&z0(He,hs),dt&&V.fog===!0&&ot.refreshFogUniforms(He,dt),ot.refreshMaterialUniforms(He,V,ct,Rt,M.state.transmissionRenderTarget[b.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ge=y,Fe=0;for(let ti of M.state.lightProbeGridArray)ti.texture!==null&&(ge.textures[Fe]=ti.texture,ge.min[Fe]=ti.boundingBox.min,ge.max[Fe]=ti.boundingBox.max,ge.resolution[Fe]=ti.resolution,ge.intensity[Fe]=ti.intensity,Fe++);for(let ti in ge)ge[ti].length=Fe;He.probesSH.value=ge.textures,He.probesMin.value=ge.min,He.probesMax.value=ge.max,He.probesResolution.value=ge.resolution,He.probesIntensity.value=ge.intensity}pr.upload(U,Ou(Tt),He,kt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(pr.upload(U,Ou(Tt),He,kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ee.setValue(U,"center",W.center),ee.setValue(U,"modelViewMatrix",W.modelViewMatrix),ee.setValue(U,"normalMatrix",W.normalMatrix),ee.setValue(U,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let ge=V.uniformsGroups;for(let Fe=0,ti=ge.length;Fe<ti;Fe++){let ku=ge[Fe];mt.update(ku,Ye),mt.bind(ku,Ye)}}return Ye}function z0(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function k0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(b,N,q){let V=Lt.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Lt.get(b.texture).__webglTexture=N,Lt.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let q=Lt.get(b);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,q=0){X=b,Y=N,z=q;let V=null,W=!1,dt=!1;if(b){let ft=Lt.get(b);if(ft.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(U.FRAMEBUFFER,ft.__webglFramebuffer),j.copy(b.viewport),st.copy(b.scissor),Bt=b.scissorTest,ht.viewport(j),ht.scissor(st),ht.setScissorTest(Bt),O=-1;return}else if(ft.__webglFramebuffer===void 0)kt.setupRenderTarget(b);else if(ft.__hasExternalTextures)kt.rebindTextures(b,Lt.get(b.texture).__webglTexture,Lt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ft=b.depthTexture;if(ft.__boundDepthTexture!==Ft){if(Ft!==null&&Lt.has(Ft)&&(b.width!==Ft.image.width||b.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(b)}}let xt=b.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(dt=!0);let Pt=Lt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pt[N])?V=Pt[N][q]:V=Pt[N],W=!0):b.samples>0&&kt.useMultisampledRTT(b)===!1?V=Lt.get(b).__webglMultisampledFramebuffer:Array.isArray(Pt)?V=Pt[q]:V=Pt,j.copy(b.viewport),st.copy(b.scissor),Bt=b.scissorTest}else j.copy(Ct).multiplyScalar(ct).round(),st.copy(Xt).multiplyScalar(ct).round(),Bt=te;if(q!==0&&(V=I),ht.bindFramebuffer(U.FRAMEBUFFER,V)&&ht.drawBuffers(b,V),ht.viewport(j),ht.scissor(st),ht.setScissorTest(Bt),W){let ft=Lt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,q)}else if(dt){let ft=N;for(let xt=0;xt<b.textures.length;xt++){let Pt=Lt.get(b.textures[xt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xt,Pt.__webglTexture,q,ft)}}else if(b!==null&&q!==0){let ft=Lt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ft.__webglTexture,q)}O=-1};function zu(b){let N=Lt.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=Se.textureFormatReadable(b.format),N.__typeReadable=Se.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,q,V,W,dt,bt,ft=0){if(!(b&&b.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Pt=ht.getBoundFramebuffer(U.READ_FRAMEBUFFER);ht.bindFramebuffer(U.READ_FRAMEBUFFER,xt);try{let Ft=b.textures[ft],Qt=Ft.format,wt=Ft.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);let Yt=zu(Ft);if(Yt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-V&&q>=0&&q<=b.height-W&&U.readPixels(N,q,V,W,rt.convert(Qt),rt.convert(wt),dt)}finally{ht.bindFramebuffer(U.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(b,N,q,V,W,dt,bt,ft=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(N>=0&&N<=b.width-V&&q>=0&&q<=b.height-W){let Pt=ht.getBoundFramebuffer(U.READ_FRAMEBUFFER);ht.bindFramebuffer(U.READ_FRAMEBUFFER,xt);let Ft=b.textures[ft],Qt=Ft.format,wt=Ft.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);let Yt=zu(Ft);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),U.readPixels(N,q,V,W,rt.convert(Qt),rt.convert(wt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(U.READ_FRAMEBUFFER,Pt);let he=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await nf(U,he,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Re),U.deleteSync(he),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,q=0){let V=Math.pow(2,-q),W=Math.floor(b.image.width*V),dt=Math.floor(b.image.height*V),bt=N!==null?N.x:0,ft=N!==null?N.y:0;kt.setTexture2D(b,0),ht.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,bt,ft,W,dt),ht.unbindTexture()},this.copyTextureToTexture=function(b,N,q=null,V=null,W=0,dt=0){let bt,ft,xt,Pt,Ft,Qt,wt,Yt,Re,he=b.isCompressedTexture?b.mipmaps[dt]:b.image;if(q!==null)bt=q.max.x-q.min.x,ft=q.max.y-q.min.y,xt=q.isBox3?q.max.z-q.min.z:1,Pt=q.min.x,Ft=q.min.y,Qt=q.isBox3?q.min.z:0;else{let ee=Math.pow(2,-W);bt=Math.floor(b.width*ee),ft=Math.floor(b.height*ee),b.isDataArrayTexture?xt=he.depth:b.isData3DTexture?xt=Math.floor(he.depth*ee):xt=1,Pt=0,Ft=0,Qt=0}V!==null?(wt=V.x,Yt=V.y,Re=V.z):(wt=0,Yt=0,Re=0);let le=rt.convert(N.format),qe=rt.convert(N.type),Tt;N.isData3DTexture?(kt.setTexture3D(N,0),Tt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(kt.setTexture2DArray(N,0),Tt=U.TEXTURE_2D_ARRAY):(kt.setTexture2D(N,0),Tt=U.TEXTURE_2D),ht.activeTexture(U.TEXTURE0),ht.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ht.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ht.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let je=ht.getParameter(U.UNPACK_ROW_LENGTH),se=ht.getParameter(U.UNPACK_IMAGE_HEIGHT),cs=ht.getParameter(U.UNPACK_SKIP_PIXELS),Ye=ht.getParameter(U.UNPACK_SKIP_ROWS),Ja=ht.getParameter(U.UNPACK_SKIP_IMAGES);ht.pixelStorei(U.UNPACK_ROW_LENGTH,he.width),ht.pixelStorei(U.UNPACK_IMAGE_HEIGHT,he.height),ht.pixelStorei(U.UNPACK_SKIP_PIXELS,Pt),ht.pixelStorei(U.UNPACK_SKIP_ROWS,Ft),ht.pixelStorei(U.UNPACK_SKIP_IMAGES,Qt);let Oi=b.isDataArrayTexture||b.isData3DTexture,hs=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let ee=Lt.get(b),He=Lt.get(N),Bn=Lt.get(ee.__renderTarget),ge=Lt.get(He.__renderTarget);ht.bindFramebuffer(U.READ_FRAMEBUFFER,Bn.__webglFramebuffer),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Fe=0;Fe<xt;Fe++)Oi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(b).__webglTexture,W,Qt+Fe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,dt,Re+Fe)),U.blitFramebuffer(Pt,Ft,Pt+bt,Ft+ft,wt,Yt,wt+bt,Yt+ft,U.DEPTH_BUFFER_BIT,U.NEAREST);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Lt.has(b)){let ee=Lt.get(b),He=Lt.get(N);ht.bindFramebuffer(U.READ_FRAMEBUFFER,k),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let Bn=0;Bn<xt;Bn++)Oi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ee.__webglTexture,W,Qt+Bn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ee.__webglTexture,W),hs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.__webglTexture,dt,Re+Bn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,He.__webglTexture,dt),W!==0?U.blitFramebuffer(Pt,Ft,Pt+bt,Ft+ft,wt,Yt,wt+bt,Yt+ft,U.COLOR_BUFFER_BIT,U.NEAREST):hs?U.copyTexSubImage3D(Tt,dt,wt,Yt,Re+Bn,Pt,Ft,bt,ft):U.copyTexSubImage2D(Tt,dt,wt,Yt,Pt,Ft,bt,ft);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else hs?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Tt,dt,wt,Yt,Re,bt,ft,xt,le,qe,he.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,dt,wt,Yt,Re,he.width,he.height,xt,le,he.data):U.texSubImage3D(Tt,dt,wt,Yt,Re,bt,ft,xt,le,qe,he):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,dt,wt,Yt,bt,ft,le,qe,he.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,dt,wt,Yt,he.width,he.height,le,he.data):U.texSubImage2D(U.TEXTURE_2D,dt,wt,Yt,bt,ft,le,qe,he);ht.pixelStorei(U.UNPACK_ROW_LENGTH,je),ht.pixelStorei(U.UNPACK_IMAGE_HEIGHT,se),ht.pixelStorei(U.UNPACK_SKIP_PIXELS,cs),ht.pixelStorei(U.UNPACK_SKIP_ROWS,Ye),ht.pixelStorei(U.UNPACK_SKIP_IMAGES,Ja),dt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Tt),ht.unbindTexture()},this.initRenderTarget=function(b){Lt.get(b).__webglFramebuffer===void 0&&kt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?kt.setTextureCube(b,0):b.isData3DTexture?kt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?kt.setTexture2DArray(b,0):kt.setTexture2D(b,0),ht.unbindTexture()},this.resetState=function(){Y=0,z=0,X=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var xr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var bn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_x=new _s(-1,1,1,-1,0,1),Yh=class extends xe{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},xx=new Yh,Ji=class{constructor(t){this._mesh=new Kt(xx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,_x)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var vr=class extends bn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ci.clone(t.uniforms),this.material=new fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ji(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Da=class extends bn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},sc=class extends bn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var rc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Et);this._width=n.width,this._height=n.height,e=new Pe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Oe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vr(xr),this.copyPass.material.blending=Ti,this.timer=new ma}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Da!==void 0&&(a instanceof Da?n=!0:a instanceof sc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ac=class extends bn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Mt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Vf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var yr=class i extends bn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new Mt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Pe(r,a,{type:Oe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Pe(r,a,{type:Oe,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new Pe(r,a,{type:Oe,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=Vf;this.highPassUniforms=Ci.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new fe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ci.clone(xr.uniforms),this.blendMaterial=new fe({uniforms:this.copyUniforms,vertexShader:xr.vertexShader,fragmentShader:xr.fragmentShader,premultipliedAlpha:!0,blending:Ei,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Mt,this._oldClearAlpha=1,this._basic=new We,this._fsQuad=new Ji(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Et(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new fe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};yr.BlurDirectionX=new Et(1,0);yr.BlurDirectionY=new Et(0,1);var Na={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var oc=class extends bn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ci.clone(Na.uniforms),this.material=new cr({name:Na.name,uniforms:this.uniforms,vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader}),this._fsQuad=new Ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ga?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ys?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ma?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===va&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zh=Math.PI/180,lc=i=>i*i*i*(i*(6*i-15)+10),cc=(i,t,e)=>i<t?t:i>e?e:i,rn=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Ua=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],pe=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Ki=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],hn=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Jh=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:9,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-3}],["S",36,{turbo:1}],["S",36],["R",40,1.4],["G",26,-2],["L",110,-6],["S",20],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",60],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function $h(i,t){let e=[],n=[],s=[0,t,0],r=0,a=c=>[Math.sin(c),0,Math.cos(c)],o=c=>[-Math.cos(c),0,Math.sin(c)],l=(c,u)=>e.push({p:c,bank:0,up:null,gap:0,boost:0,loop:0,...u});return i.forEach(([c,u,f,h],d)=>{if(n.push(e.length),"SRGL".includes(c)){let g=(c==="S"?f:{})||{},x=c==="S"?g.dy||0:f,m=Math.max(3,u),p=i[d-1],v=c==="G"?(2*p[2]/p[1]-x/m)*m/Math.PI:0,w=Math.max(2,Math.round(m/1.5)),y=s,T=a(r);for(let M=0;M<w;M++){let _=M/w,E=c==="R"?x*_*_:c==="L"?x*(2*_-_*_):c==="G"?x*_+Math.sin(Math.PI*_)*v:x*lc(_);l(rn(rn(y,T,m*_),[0,1,0],E),{gap:c==="G"?1:0,boost:g.turbo||0,rampa:c==="R"||c==="L"?1:0})}s=rn(rn(y,T,m),[0,1,0],x)}else if(c==="C"){let g=h||{},x=.24,m=f*Zh,p=Math.sign(m),v=Math.abs(m)*u/(1-x),w=Math.round(v/1.5),y=v/w,T=6,M=s[1],_=R=>cc(Math.min(R,1-R)/x,0,1)/u,E=s,P=r;for(let R=0;R<w;R++){let D=R/w;l([E[0],M+(g.dy||0)*lc(D),E[2]],{bank:p*(g.peralte||0)*Zh*lc(cc(Math.min(D,1-D)/.3,0,1))});for(let B=0;B<T;B++){let I=(R+(B+.5)/T)/w,k=p*_(I)*y/T;P-=k/2,E=rn(E,a(P),y/T),P-=k/2}}r=P,s=[E[0],M+(g.dy||0),E[2]]}else if(c==="O"){let g=u,x=.2,m=2*Math.PI*g/(1-x),p=Math.round(m/1.5),v=m/p,w=6,y=a(r),T=o(r),M=R=>cc(Math.min(R,1-R)/x,0,1)/g,_=0,E=0,P=0;for(let R=0;R<p;R++){let D=R/p,B=f*lc(D);l(rn(rn(rn(s,y,_),[0,1,0],E),T,B),{up:hn(rn([-y[0]*Math.sin(P),0,-y[2]*Math.sin(P)],[0,1,0],Math.cos(P))),loop:1});for(let I=0;I<w;I++){let k=M((R+(I+.5)/w)/p)*v/w;P+=k/2,_+=Math.cos(P)*v/w,E+=Math.sin(P)*v/w,P+=k/2}}s=rn(rn(rn(s,y,_),[0,1,0],E),T,f)}}),{pts:e,p:s,yaw:r,bordes:n}}function Wf(i=Jh,t=14){i=i.map(h=>h.map(d=>typeof d=="object"?{...d}:d));let e=i.findIndex(h=>h[2]&&h[2].x),n=i.findIndex(h=>h[2]&&h[2].y),s=i.findIndex(h=>h[2]&&h[2].cierra),r=i.reduce((h,d)=>h+(d[0]==="C"?d[2]:0),0);if(Math.abs(r)!==360)throw new Error("el circuito gira "+r+"\xB0");if(e>=0&&n>=0){let h=d=>i.slice(0,d).reduce((g,x)=>g-(x[0]==="C"?x[2]*Zh:0),0);for(let d=0;d<3;d++){let g=$h(i,t).p,x=h(e),m=h(n),p=Math.sin(x)*Math.cos(m)-Math.sin(m)*Math.cos(x);i[e][1]+=(-g[0]*Math.cos(m)+g[2]*Math.sin(m))/p,i[n][1]+=(-Math.sin(x)*g[2]+Math.cos(x)*g[0])/p}s>=0&&(i[s][2].dy=(i[s][2].dy||0)+t-$h(i,t).p[1])}let{pts:a,p:o,bordes:l}=$h(i,t),c=a.length,u=h=>a[(h+c)%c],f=0;return a.forEach((h,d)=>{h.t=hn(Ua(u(d+1).p,u(d-1).p));let g=h.up||[0,1,0];if(g=hn(rn(g,h.t,-pe(g,h.t))),h.bank){let x=Ki(h.t,g);g=hn(rn([g[0]*Math.cos(h.bank),g[1]*Math.cos(h.bank),g[2]*Math.cos(h.bank)],x,Math.sin(h.bank)))}h.up=g,h.r=hn(Ki(h.t,g)),h.s=f,h.len=Math.hypot(...Ua(u(d+1).p,h.p)),f+=h.len}),a.forEach((h,d)=>{let g=u(d-1),x=u(d+1),m=g.len+h.len,p=Ua(x.t,g.t);h.kr=pe(p,h.r)/m,h.ku=pe(p,h.up)/m,h.tw=pe(Ua(x.r,g.r),h.up)/m}),{pts:a,length:f,N:c,layout:i,bordes:l,error:Math.hypot(...Ua(o,[0,t,0]))}}var Gf=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function vx(i,t,e){let n=i.len,s=e*e,r=s*e,a=2*r-3*s+1,o=(r-2*s+e)*n,l=3*s-2*r,c=(r-s)*n;return[i.p[0]*a+i.t[0]*o+t.p[0]*l+t.t[0]*c,i.p[1]*a+i.t[1]*o+t.p[1]*l+t.t[1]*c,i.p[2]*a+i.t[2]*o+t.p[2]*l+t.t[2]*c]}function Un(i,t){let{pts:e,N:n,length:s}=i;t=(t%s+s)%s;let r=Math.min(n-1,Math.floor(t/s*n));for(;r>0&&e[r].s>t;)r--;for(;r<n-1&&e[r+1].s<=t;)r++;return Xf(i,r,(t-e[r].s)/e[r].len)}function Xf(i,t,e){let n=i.pts[t],s=i.pts[(t+1)%i.N],r=(l,c)=>l+(c-l)*e,a=hn(Gf(n.t,s.t,e)),o=Gf(n.up,s.up,e);return o=hn(rn(o,a,-pe(o,a))),{i:t,k:e,s:n.s+n.len*e,p:vx(n,s,e),t:a,up:o,n:o,r:Ki(a,o),d:0,h:0,kr:r(n.kr,s.kr),ku:r(n.ku,s.ku),tw:r(n.tw,s.tw),gap:n.gap,boost:n.boost,loop:n.loop,rampa:n.rampa}}function Es(i,t,e){let{pts:n,N:s}=i,r=e|0,a,o,l,c,u,f,h;for(let v=0;v<80;v++){if(a=n[r],o=n[(r+1)%s],l=t[0]-o.p[0],c=t[1]-o.p[1],u=t[2]-o.p[2],h=l*o.t[0]+c*o.t[1]+u*o.t[2],h>0){r=(r+1)%s;continue}if(l=t[0]-a.p[0],c=t[1]-a.p[1],u=t[2]-a.p[2],f=l*a.t[0]+c*a.t[1]+u*a.t[2],f<0){if(r=(r-1+s)%s,v>40)break;continue}break}let d=Xf(i,r,cc(f/(f-h||1),0,1)),g=t[0]-d.p[0],x=t[1]-d.p[1],m=t[2]-d.p[2];d.d=g*d.r[0]+x*d.r[1]+m*d.r[2],d.h=g*d.up[0]+x*d.up[1]+m*d.up[2];let p=-d.d*d.tw/Math.max(.4,1-d.kr*d.d);return d.n=Math.abs(p)>1e-5?hn([d.up[0]+d.t[0]*p,d.up[1]+d.t[1]*p,d.up[2]+d.t[2]*p]):d.up,d}var Pi=1/240,pi=25,yt={ver:5,a:1.4,via:.94,hc:.46,Ix:1.7,Iy:1.75,Iz:.5,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,mu:1.8,aero:.0012,carga0:26,cargaMax:62,pico:.105,desliza:.84,desliza2:1.12,giroMax:2.1,sub:.97,vtope:88,turbo:29,turboT:.5,retiene:5,tauG:.06,kG:45,parG:40,bMax0:.66,bMax1:.43,kB:6.5,kW:15,par:11,alivio:.85,sostiene:1,rebote:.18,roceMuro:1,golpe1:.2,golpe2:.08,golpeMax:.62,giraVol:20,adhesion:9,aireAyuda:1.6},me=(i,t,e)=>i<t?t:i>e?e:i,uc=(i,t,e)=>i+(t-i)*e,dc=[[1,1],[-1,1],[1,-1],[-1,-1]],$f=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],Zf=yt.hc+pi/(4*yt.k+1);function pc(i,t=6,e=0){let n={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:t,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[6.5,6.5,6.5,6.5],suelo:4,air:!1,airT:0,st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,drS:0,drT:0,drPico:0,patina:[0,0],amax:45,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:t,v:30},segT:0,muroT:0,q2:null};return Qh(i,n,t,0,e),n}function Qh(i,t,e,n,s){let r=Un(i,e);for(let a=0;a<3;a++)t.p[a]=r.p[a]+r.r[a]*n+r.up[a]*yt.hc,t.v[a]=r.t[a]*s,t.w[a]=0;t.f=r.t.slice(),t.u=r.up.slice(),t.l=Ki(t.u,t.f),t.q=yx(t.l,t.u,t.f),t.i=r.i,t.s=e,t.d=n,t.n=r.up.slice(),t.np=null,t.suelo=4,t.air=!1,t.airT=0,t.dr=t.drOn=0,t.boostT=0,t.st=0,t.vel=s,t.fuera=t.volcado=t.parado=0,t.comp=[.06,.06,.06,.06],t.sTot=t.sTot??e,t.q2=r}function yx(i,t,e){let n=i[0]+t[1]+e[2],s,r,a,o,l;return n>0?(l=.5/Math.sqrt(n+1),o=.25/l,s=(t[2]-e[1])*l,r=(e[0]-i[2])*l,a=(i[1]-t[0])*l):i[0]>t[1]&&i[0]>e[2]?(l=2*Math.sqrt(1+i[0]-t[1]-e[2]),o=(t[2]-e[1])/l,s=.25*l,r=(t[0]+i[1])/l,a=(e[0]+i[2])/l):t[1]>e[2]?(l=2*Math.sqrt(1+t[1]-i[0]-e[2]),o=(e[0]-i[2])/l,s=(t[0]+i[1])/l,r=.25*l,a=(e[1]+t[2])/l):(l=2*Math.sqrt(1+e[2]-i[0]-t[1]),o=(i[1]-t[0])/l,s=(e[0]+i[2])/l,r=(e[1]+t[2])/l,a=.25*l),[s,r,a,o]}function qf(i){let[t,e,n,s]=i.q;i.l[0]=1-2*(e*e+n*n),i.l[1]=2*(t*e+s*n),i.l[2]=2*(t*n-s*e),i.u[0]=2*(t*e-s*n),i.u[1]=1-2*(t*t+n*n),i.u[2]=2*(e*n+s*t),i.f[0]=2*(t*n+s*e),i.f[1]=2*(e*n-s*t),i.f[2]=1-2*(t*t+e*e)}function Yf(i,t,e,n){let[s,r,a,o]=i.q,l=t/2,c=e/2,u=n/2,f=s+l*o+c*a-u*r,h=r+c*o+u*s-l*a,d=a+u*o+l*r-c*s,g=o-l*s-c*r-u*a,x=1/Math.hypot(f,h,d,g);i.q[0]=f*x,i.q[1]=h*x,i.q[2]=d*x,i.q[3]=g*x}function Mx(i,t,e,n){let s=(t*i.l[0]+e*i.l[1]+n*i.l[2])/yt.Ix,r=(t*i.u[0]+e*i.u[1]+n*i.u[2])/yt.Iy,a=(t*i.f[0]+e*i.f[1]+n*i.f[2])/yt.Iz;i.w[0]+=s*i.l[0]+r*i.u[0]+a*i.f[0],i.w[1]+=s*i.l[1]+r*i.u[1]+a*i.f[1],i.w[2]+=s*i.l[2]+r*i.u[2]+a*i.f[2]}function ws(i,t,e,n,s){i.v[0]+=e,i.v[1]+=n,i.v[2]+=s,Mx(i,t[1]*s-t[2]*n,t[2]*e-t[0]*s,t[0]*n-t[1]*e)}function fc(i,t,e){let n=i.w[0]+i.wt[0],s=i.w[1]+i.wt[1],r=i.w[2]+i.wt[2];return(i.v[0]+s*t[2]-r*t[1])*e[0]+(i.v[1]+r*t[0]-n*t[2])*e[1]+(i.v[2]+n*t[1]-s*t[0])*e[2]}function jh(i,t,e){let n=t[1]*e[2]-t[2]*e[1],s=t[2]*e[0]-t[0]*e[2],r=t[0]*e[1]-t[1]*e[0],a=n*i.l[0]+s*i.l[1]+r*i.l[2],o=n*i.u[0]+s*i.u[1]+r*i.u[2],l=n*i.f[0]+s*i.f[1]+r*i.f[2];return 1+a*a/yt.Ix+o*o/yt.Iy+l*l/yt.Iz}var Fa=(i,t,e,n)=>[i.l[0]*t+i.u[0]*e+i.f[0]*n,i.l[1]*t+i.u[1]*e+i.f[1]*n,i.l[2]*t+i.u[2]*e+i.f[2]*n],Sx=(i,t)=>i<1?i*(1.5-.5*i*i):1-(1-t)*(()=>{let e=me((i-1)/2.4,0,1);return e*e*(3-2*e)})(),Kh=i=>i<yt.carga0?i:yt.carga0+(i-yt.carga0)*.3,tu=i=>t=>{let e=1;for(;e<i.length-1&&t>i[e][0];)e++;let[n,s]=i[e-1],[r,a]=i[e];return uc(s,a,me((t-n)/(r-n),0,1))},bx=tu([[0,20],[22,17.5],[32,10.2],[55,7.3],[70,5.4],[97,3.9],[111,3],[121,0]]),Tx=tu([[0,24],[17,34],[30,40],[49,45],[67,51],[83,54],[139,60]]),Ex=tu([[0,50],[30,55],[44,64],[58,68],[72,75],[86,81],[114,99],[128,107]]),Jf=i=>Ex(i)/(yt.sub*(pi+yt.aero*i*i)),wx=[0,28,44.5,65,95,200],Tn=10.5;function Kf(i,t,e,n=Pi){if(t.done)return;Tn=i.half||10.5,t.t+=n,t.hit=0,t.landed=0,t.raspa=Math.max(0,t.raspa-n*8);let s=me(+e.steer||0,-1,1),r=yt.giraVol*n;t.st+=me(s-t.st,-r,r),t.gas=e.gas,t.brake=e.brake,qf(t);let a=Es(i,t.p,t.i);t.i=a.i,t.q2=a,t.h=a.h,t.d=a.d;let o=a.s-t.s;o<-i.length/2&&(o+=i.length),o>i.length/2&&(o-=i.length),t.s=a.s,t.sTot+=o;let l=a.n,c=t.suelo>=2;t.n=l;let u=0;if(t.wt[0]=t.wt[1]=t.wt[2]=0,c&&t.np){let v=t.np[1]*l[2]-t.np[2]*l[1],w=t.np[2]*l[0]-t.np[0]*l[2],y=t.np[0]*l[1]-t.np[1]*l[0],T=pe(t.np,l);if(Math.abs(v)+Math.abs(w)+Math.abs(y)>1e-9&&T>.5){let M=1/(1+T),_=D=>{let B=w*D[2]-y*D[1],I=y*D[0]-v*D[2],k=v*D[1]-w*D[0];return[D[0]+B+M*(w*k-y*I),D[1]+I+M*(y*B-v*k),D[2]+k+M*(v*I-w*B)]},E=_(t.v);u=((E[0]-t.v[0])*l[0]+(E[1]-t.v[1])*l[1]+(E[2]-t.v[2])*l[2])/n,t.v=E,t.w=_(t.w),Yf(t,v,w,y),qf(t),t.wt[0]=v/n,t.wt[1]=w/n,t.wt[2]=y/n;let P=u<0&&t.suelo>=3?Math.min(yt.adhesion,-u):0,R=-(me(u,-1e9,yt.cargaMax)+P)*n;t.v[0]+=l[0]*R,t.v[1]+=l[1]*R,t.v[2]+=l[2]*R}}if(t.nc=u,t.np=c?[l[0],l[1],l[2]]:null,a.loop&&c){let v=-pi*l[1],w=.35;t.v[0]+=l[0]*v*(1-w)*n,t.v[1]+=(-pi*w+l[1]*v*(1-w))*n,t.v[2]+=l[2]*v*(1-w)*n}else t.v[1]-=pi*n;let f=pe(t.v,t.v);if(t.vel=Math.sqrt(f),c){let v=-(yt.aero*f+(a.loop?12:0))*n;t.v[0]+=l[0]*v,t.v[1]+=l[1]*v,t.v[2]+=l[2]*v}let h=0,d=[],g=t.comp.slice();for(let v=0;v<4;v++){let w=Fa(t,dc[v][0]*yt.via,0,dc[v][1]*yt.a),y=Es(i,[t.p[0]+w[0],t.p[1]+w[1],t.p[2]+w[2]],t.i),T=pe(t.u,y.n),M=-1;if(!y.gap&&Math.abs(y.d)<Tn+.4&&y.h>-.9&&T>.35&&(M=Zf-y.h/T),M>0){h++;let _=fc(t,w,y.n),E=Math.max(0,yt.k*Math.min(M,yt.tope)+yt.k3*Math.pow(Math.min(M,yt.tope),3)*.5-(_<0?yt.cb:yt.cr)*_);ws(t,w,y.n[0]*E*n,y.n[1]*E*n,y.n[2]*E*n),t.carga[v]+=(E-t.carga[v])*Math.min(1,n*45),M>yt.tope&&d.push([w,y.n,M-yt.tope,jh(t,w,y.n)])}else t.carga[v]*=Math.max(0,1-n*30);t.toca[v]=M>0?1:0,t.comp[v]=me(M,-.06,yt.tope+.02)}let x=t.air;t.suelo=h,t.air=h===0,t.air&&(t.airT+=n),h>=1?Ax(i,t,e,a,n):Cx(i,t,e,a,n),x&&!t.air&&t.airT>.12&&(t.landed=Math.max(t.landed,-pe(t.v,l)));let m=-pe(t.v,l);for(let v=0;v<5&&d.length;v++)for(let[w,y,T,M]of d){let _=fc(t,w,y),E=Math.min(2.5,T*14);if(_<E){let P=(E-_)/M;ws(t,w,y[0]*P,y[1]*P,y[2]*P)}}d.length&&m>6&&(t.landed=Math.max(t.landed,m)),t.air||(t.airT=0),(pe(t.u,l)<.75||t.air)&&Px(i,t,n),Ix(i,t,a,n);let p=Math.hypot(t.w[0],t.w[1],t.w[2]);if(p>9)for(let v=0;v<3;v++)t.w[v]*=9/p;for(let v=0;v<3;v++)t.p[v]+=t.v[v]*n;Yf(t,t.w[0]*n,t.w[1]*n,t.w[2]*n),Lx(i,t,e,a,n),t.sTot>=i.length&&(t.done=!0,t.t-=(t.sTot-i.length)/Math.max(5,pe(t.v,a.t)))}function Ax(i,t,e,n,s){let r=n.n,a=t.st,o=pe(t.f,r),l=hn([t.f[0]-r[0]*o,t.f[1]-r[1]*o,t.f[2]-r[2]*o]),c=Ki(l,r),u=pe(t.v,l),f=pe(t.v,c),h=-pe(t.w,r),d=Math.abs(u),g=Math.hypot(u,f),x=Jf(g),m=t.carga[0]+t.carga[1],p=t.carga[2]+t.carga[3],v=Kh(m),w=Kh(p),y=yt.a;n.boost&&Math.abs(n.d)<6&&u>0&&(t.boostT=yt.turboT);let T=0;e.gas>0&&(T+=e.gas*bx(g)*(t.cambio>0?.6:1)),e.brake>0&&(T+=u>1.5?-e.brake*(t.dr>.5?20:Tx(g)):u>-13?-e.brake*16:0),!e.gas&&!e.brake&&(T-=me(u,-1,1)*yt.retiene),t.boostT>0&&(t.boostT-=s,g<yt.vtope&&(T+=yt.turbo)),g>121&&(T-=(g-121)*.8);let M=d>3||g>6?Math.atan2(f,u):0;if(t.beta=M,!t.drOn&&u>0&&t.suelo>=3&&!n.loop&&(e.brake>.25&&Math.abs(a)>.3&&g>24?(t.drOn=1,t.drS=Math.sign(a),t.drT=0,t.drPico=0):Math.abs(M)>.24&&g>20&&t.muroT<=0&&(t.drOn=1,t.drS=-Math.sign(M),t.drT=0,t.drPico=Math.abs(M))),t.frenoT=e.brake>.25?.4:Math.max(0,(t.frenoT||0)-s),t.drOn){t.drT+=s;let Xt=-M*t.drS,te=a*t.drS;t.drPico=Math.max(t.drPico,Xt),te<-.25&&Xt<.08?t.frenoT>0&&g>24?(t.drS=-t.drS,t.drT=0,t.drPico=0):t.drOn=0:(g<16||u<0||t.drT>.22&&Xt<.055&&e.brake<.25||t.drT>.5&&t.drPico<.08)&&(t.drOn=0)}t.dr+=(t.drOn-t.dr)*Math.min(1,s*(t.drOn?16:6));let _=Math.max(d,9),E=f-h*y,P=f+h*y,R=Math.atan2(E,_),D=Math.abs(R)/yt.pico,B=uc(Sx(D,yt.desliza),Math.min(1,D*.9)*yt.desliza2*(e.brake>.25?.82:1),t.dr),I=-Math.sign(R)*x*w*B*(n.loop?2:1),k=(n.loop?2:1)*x*Math.min(v,w*yt.sub),F=Math.min(2*k,Math.max(yt.giroMax*Math.max(d,2),3));t.amax=F;let Y=u<-.5?-1:1,z=a*F;if(Math.abs(a)<.12&&u>12&&!t.drOn&&!n.loop&&(z+=pi*c[1]*.6),n.rampa&&(t.drOn=0),n.loop&&u>12){let Xt=Math.atan2(pe(t.v,n.r),pe(t.v,n.t));z=me(g*g*n.kr+g*5*(me(a*.16-n.d*.012,-.2,.2)-Xt)+pi*c[1]*.35,-90,90),t.drOn=0}let X=z/2,O=n.loop?60:x*v,G=(X+I)/Math.max(g,6);if(t.dr>.02){let Xt=-M*t.drS,te=me(a*t.drS,-1,1),qt=uc(yt.bMax0,yt.bMax1,me((g-30)/60,0,1))*(e.brake>.25?1.12:1),Ee=te>.05?qt*Math.pow(te,.75):0;t.drT<.05&&(t.bT=Ee),t.bT=te<-.05?0:Ee>=(t.bT||0)?Ee:Ee+(t.bT-Ee)*Math.exp(-s/(te>.15?.15:yt.sostiene));let ye=t.bT,gn=(X*0+I+O*.95*t.drS*Math.max(.25,te))/Math.max(g,8),ce=Rx(t,c,s,g)+t.drS*me(yt.kB*(ye-Xt),-3.4,3),on=yt.kW*(ce-h),Ne=me((yt.Iy*on+I*y)/y,-O*1.06,O*1.06);X=uc(X,Ne,t.dr),hc(t,r,me(on-(X*y-I*y)/yt.Iy,-yt.par,yt.par)*t.dr*s)}if(t.dr<.98&&d>=6?(t.wd=(t.wd??0)+(z/Math.max(g,6)-(t.wd??0))*Math.min(1,s/yt.tauG),hc(t,r,me((t.wd-h)*yt.kG,-yt.parG,yt.parG)*(1-t.dr)*Math.min(1,(d-6)/8)*s)):t.wd=h,t.dr<.02&&d<14){let Xt=1-d/14,te=Y*a*Math.min(yt.giroMax,d*.42);hc(t,r,me((te-h)*14,-30,30)*Xt*s)}let j=Math.atan2(P,_);t.delta+=(me(j+(Math.abs(O)>1?X/O:0)*yt.pico*1.2+a*.06,-.62,.62)-t.delta)*Math.min(1,s*30),t.giro=h,t.patina[0]=Math.abs(X)/Math.max(4,O),t.patina[1]=D*(.35+.65*Math.min(1,g/25)),t.dr>.3&&(T+=Math.abs(I*Math.sin(M))*yt.alivio),t.muroT>0&&(t.muroT-=s,hc(t,r,-h*5*s));let st=Math.cos(t.delta*.5),Bt=Math.sin(t.delta*.5),$=.13,at=Math.min(1,t.suelo/3),vt=[l[0]*y-r[0]*$,l[1]*y-r[1]*$,l[2]*y-r[2]*$],Rt=[-l[0]*y-r[0]*$,-l[1]*y-r[1]*$,-l[2]*y-r[2]*$],ct=X*s*at*(t.toca[0]+t.toca[1]?1:0),Ot=I*s*at*(t.toca[2]+t.toca[3]?1:0),ve=T*s*at;ws(t,vt,c[0]*ct*st-l[0]*ct*Bt*.5,c[1]*ct*st-l[1]*ct*Bt*.5,c[2]*ct*st-l[2]*ct*Bt*.5),ws(t,Rt,c[0]*Ot+l[0]*ve,c[1]*Ot+l[1]*ve,c[2]*Ot+l[2]*ve);let Ct=1;for(;Ct<5&&g>wx[Ct]*(Ct<t.marcha?.9:1);)Ct++;t.cambio>0&&(t.cambio-=s),Ct!==t.marcha&&(Ct>t.marcha&&(t.cambio=.09),t.marcha=Ct)}var hc=(i,t,e)=>{i.w[0]-=t[0]*e,i.w[1]-=t[1]*e,i.w[2]-=t[2]*e};function Rx(i,t,e,n){let s=i.latF??0,r=i.v,a=i.vp||r,o=((r[0]-a[0])*t[0]+(r[1]-a[1])*t[1]+(r[2]-a[2])*t[2])/e;return i.latF=s+(me(o,-110,110)-s)*Math.min(1,e*25),i.vp=[r[0],r[1],r[2]],i.latF/Math.max(n,8)}function Cx(i,t,e,n,s){let r=Un(i,t.s+Math.min(60,t.vel*.35)),a=hn([r.up[0]*.8,r.up[1]*.8+.2,r.up[2]*.8]),o=Ki(t.u,a),l=e.brake>.3?16:.5;for(let f=0;f<3;f++)t.w[f]+=(o[f]*yt.aireAyuda-t.w[f]*l)*s;let c=-pe(t.w,t.u);if(t.st*c<0&&Math.abs(t.st)>.1){let f=Math.min(1,s*4)*c;for(let h=0;h<3;h++)t.w[h]+=t.u[h]*f}let u=1-(.03+(e.brake>.3?.1:0))*s;t.v[0]*=u,t.v[1]*=u,t.v[2]*=u,t.dr=Math.max(0,t.dr-s*2),t.vp=null,t.boostT>0&&(t.boostT-=s),t.patina[0]=t.patina[1]=0,t.beta=0}function Px(i,t,e){for(let[n,s]of $f)for(let r of[-.28,.55]){let a=Fa(t,n*.85,r,s),o=Es(i,[t.p[0]+a[0],t.p[1]+a[1],t.p[2]+a[2]],t.i);if(o.gap||o.h>0||o.h<-1.1||Math.abs(o.d)>Tn+.3)continue;let l=fc(t,a,o.n),c=Math.min(3,-o.h*12);if(l>=c)continue;let u=(c-l)/jh(t,a,o.n);ws(t,a,o.n[0]*u,o.n[1]*u,o.n[2]*u);let f=[t.v[0]-o.n[0]*l,t.v[1]-o.n[1]*l,t.v[2]-o.n[2]*l],h=Math.hypot(...f)||1,d=-Math.min(.35*u,h*.3)/h;ws(t,a,f[0]*d,f[1]*d,f[2]*d),t.landed=Math.max(t.landed,-l),t.raspa=Math.max(t.raspa,.5)}}function Ix(i,t,e,n){if(e.gap||Math.abs(e.d)<Tn-2.9||Math.abs(e.d)>Tn+.6)return;let s=Tn-.05;for(let r=0;r<2;r++)for(let[a,o]of $f){let l=Fa(t,a,-.1,o),c=Es(i,[t.p[0]+l[0],t.p[1]+l[1],t.p[2]+l[2]],t.i),u=Math.abs(c.d)-s;if(u<=0||u>2.6||c.gap||c.h<-.8||c.h>2.6)continue;let f=-Math.sign(c.d),h=[c.r[0]*f,c.r[1]*f,c.r[2]*f],d=fc(t,l,h);if(!r){let g=Math.min(u,.5)*.25;for(let x=0;x<3;x++)t.p[x]+=h[x]*g}if(d<0){let g=-(1+(d<-3?yt.rebote:0))*d/jh(t,l,h);ws(t,l,h[0]*g,h[1]*g,h[2]*g);let x=pe(t.v,c.t),m=Math.abs(x);t.muroT<=0&&(t.muroV=0,t.muroTope=m*yt.golpeMax);let p=Math.min(t.muroTope,d*d*yt.golpe2-d*yt.golpe1),v=-d>2?Math.max(0,p-t.muroV):0;t.muroV=Math.max(t.muroV,-d>2?p:0);let w=-Math.sign(x)*Math.min(m,v+(-d>2?0:yt.roceMuro*g));t.v[0]+=c.t[0]*w,t.v[1]+=c.t[1]*w,t.v[2]+=c.t[2]*w,-d>1.2&&(t.hit=Math.max(t.hit,-d),t.muroT=.3),t.raspa=1,t.raspaLado=Math.sign(c.d),t.drOn=0}}}function Lx(i,t,e,n,s){t.suelo===4&&!n.loop&&!n.gap&&!n.rampa&&Math.abs(t.d)<Tn-1.5&&t.v[0]*n.t[0]+t.v[1]*n.t[1]+t.v[2]*n.t[2]>12&&(t.segT+=s,t.segT>.25&&(t.segT=0,t.seguro={s:t.s,v:t.vel})),t.fuera=n.h<-4||Math.abs(n.d)>Tn+9||t.p[1]<-4.3?t.fuera+s:0,t.volcado=!t.air&&t.suelo<3||pe(t.u,n.n)<.2&&n.h<1.6?t.volcado+s:0;let r=pe(t.f,n.t);if(t.parado=(t.vel<2.5&&t.t>1.5||t.vel<14&&r<.4||r<-.3&&pe(t.v,n.t)<-3)&&e.gas>.3&&!t.air?t.parado+s:0,t.parado>.7&&Math.abs(n.d)<Tn&&!n.loop&&!n.gap){let a=t.sTot;Qh(i,t,t.s,me(n.d,-Tn+3,Tn-3),16),t.sTot=a,t.vp=null,t.recoloca=1}else(t.fuera>.3||t.volcado>1.3||t.parado>.7||t.airT>4.5)&&Dx(i,t)}function Dx(i,t){let e=Math.max(6,t.seguro.s-45),n=Un(i,e).i,s=me(t.seguro.v*.8,25,62);for(let o=0;o<110;o++){let l=i.pts[(n+o)%i.N];if(l.gap||l.loop){s=Math.max(s,64);break}}let r=t.sTot-t.s,a=e-t.s;a>i.length/2&&(a-=i.length),a<-i.length/2&&(a+=i.length),Qh(i,t,e,0,s),t.sTot=r+(e-a)+a,t.fell++,t.muroT=0,t.vp=null}function eu(i,t){let e=Fa(i,dc[t][0]*yt.via,-(Zf-Math.max(0,i.comp[t])),dc[t][1]*yt.a);return[i.p[0]+e[0],i.p[1]+e[1],i.p[2]+e[2]]}var nu=(i,t,e,n)=>{let s=Fa(i,t,e,n);return[i.p[0]+s[0],i.p[1]+s[1],i.p[2]+s[2]]};function iu(i,t=()=>0,e=1){let n=i.N,s=i.pts.map(o=>{let l=t(o.s);return[o.p[0]+o.r[0]*l,o.p[1]+o.r[1]*l,o.p[2]+o.r[2]*l]}),r=i.pts.map((o,l)=>{let u=s[(l-5+n)%n],f=s[l],h=s[(l+5)%n],d=hn([f[0]-u[0],f[1]-u[1],f[2]-u[2]]),g=hn([h[0]-f[0],h[1]-f[1],h[2]-f[2]]),x=(Math.hypot(f[0]-u[0],f[1]-u[1],f[2]-u[2])+Math.hypot(h[0]-f[0],h[1]-f[1],h[2]-f[2]))/2;return pe([g[0]-d[0],g[1]-d[1],g[2]-d[2]],o.r)/x}),a=i.pts.map((o,l)=>{let c=Math.abs(r[l]);if(o.loop||o.gap||c<1e-4)return 140;let u=20;for(;u<140;u+=1){let f=-pi*o.r[1]*Math.sign(r[l]),h=pi*o.up[1]+yt.aero*u*u+Math.max(0,u*u*r[l]*-Math.sign(1)*0)+u*u*c*Math.sqrt(Math.max(0,1-o.up[1]*o.up[1]));if(u*u*c*o.up[1]-f>2*Jf(u)*Kh(h/2)*yt.sub*e)break}return u});for(let o=0;o<2;o++)for(let l=n-1;l>=0;l--){let c=a[(l+1)%n];a[l]=Math.min(a[l],Math.sqrt(c*c+88*i.pts[l].len))}return{d:i.pts.map(o=>t(o.s)),kap:r,vm:a}}function mc(i,t,e){let n=Math.max(t.vel,8),s=7+n*.24,r=Un(i,t.s+s),a=r.i,o=e?e.d[a]:0,l=[r.p[0]+r.r[0]*o-t.p[0],r.p[1]+r.r[1]*o-t.p[1],r.p[2]+r.r[2]*o-t.p[2]],c=t.q2,u=Ki(hn(t.v[0]||t.v[1]||t.v[2]?t.v:t.f),c.n),f=Math.hypot(...l)||1,h=me(pe(l,u)/f,-1,1),d=2*n*n*h/f+pi*u[1],g=me(d/Math.max(10,t.amax),-1,1),x=e?e.vm[Math.min(i.N-1,t.i+2)]:200;return{steer:Math.abs(g)<.02?0:g,gas:t.vel>x+1?0:1,brake:t.vel>x+2.5&&Math.abs(g)<.28?me((t.vel-x)/6,.2,1):t.vel>x+2.5?.2:0,digital:!1}}function Qf(i,t){let e=t.d.length,n=(r,a)=>{let o=Math.floor(a),l=a-o,c=g=>r[me(g,0,e-1)],u=c(o-1),f=c(o),h=c(o+1),d=c(o+2);return .5*(2*f+(h-u)*l+(2*u-5*f+4*h-d)*l*l+(3*f-u-3*h+d)*l*l*l)},s=iu(i,r=>me(n(t.d,r/i.length*(e-1)),-Tn+1.6,Tn-1.6),1);for(let r=0;r<i.N;r++)s.vm[r]*=me(n(t.v,i.pts[r].s/i.length*(e-1)),.7,1.4);return r=>{let a=mc(i,r,s);a.gas*=t.gas;for(let o of t.der)r.s>o.s&&r.s<o.s+o.l&&(a.brake=r.s<o.s+o.f?1:0,a.gas=t.gas,a.steer=o.st*o.sg);return a}}var ts=i=>new L(i[0],i[1],i[2]),As=-5,jf=7,ie=()=>(jf=jf*16807%2147483647)/2147483647;function Rs(i,t,e,n=1,s=1){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new li(r);return a.wrapS=a.wrapT=gs,a.repeat.set(n,s),a.colorSpace=Ve,a.anisotropy=16,a}var Ux=(i,t,e,n,s)=>{for(let r=0;r<n;r++)i.fillStyle=`rgba(${ie()<.5?"0,0,0":"255,255,255"},${ie()*s})`,i.fillRect(ie()*t,ie()*e,2,2)},Fx=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*nz(p);p*=2.03;a*=.5;}return v;}`,n0=new L(-.45,.42,.55).normalize();function t0(){return new Kt(new or(2600,48,24),new fe({side:Xe,depthWrite:!1,fog:!1,uniforms:{sun:{value:n0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 sun;varying vec3 d;${Fx}
    void main(){vec3 n=normalize(d);float h=max(n.y,0.);
    vec3 c=mix(vec3(1.0,.62,.34),vec3(.30,.55,.92),smoothstep(0.,.28,h));c=mix(c,vec3(.06,.17,.48),smoothstep(.25,.9,h));
    float s=max(dot(n,sun),0.);c+=vec3(1.,.72,.4)*pow(s,8.)*.35+vec3(1.,.9,.7)*pow(s,900.)*9.;
    float cl=fbm(n.xz/(h+.12)*1.7);cl=smoothstep(.5,.82,cl)*smoothstep(.02,.14,h);
    c=mix(c,vec3(1.,.86,.74)+vec3(.3,.15,0.)*pow(s,4.),cl*.85);
    if(n.y<0.)c=mix(vec3(1.0,.62,.34),vec3(.30,.17,.10),min(1.,-n.y*5.));
    gl_FragColor=vec4(c,1.);}`}))}function Qi(i,t,e,n,{vlen:s=12,color:r,skip:a}={}){let o=[],l=[],c=[],u=[],f=i.N;for(let g=0;g<=f;g++){let x=i.pts[g%f],m=g===f?i.length:x.s;for(let[p,[v,w]]of[t,e].entries())if(o.push(x.p[0]+x.r[0]*v+x.up[0]*w,x.p[1]+x.r[1]*v+x.up[1]*w,x.p[2]+x.r[2]*v+x.up[2]*w),l.push(p,m/s),r){let y=r(m);c.push(y.r,y.g,y.b)}}for(let g=0;g<f;g++){if(i.pts[g].gap||a&&a(i.pts[g]))continue;let x=g*2;u.push(x,x+1,x+2,x+1,x+3,x+2)}let h=new xe;h.setAttribute("position",new Jt(o,3)),h.setAttribute("uv",new Jt(l,2)),r&&h.setAttribute("color",new Jt(c,3)),h.setIndex(u),h.computeVertexNormals();let d=new Kt(h,n);return d.receiveShadow=!0,d}function Ox(i,t){let e=document.createElement("canvas"),n=i.image;e.width=n.height,e.height=n.width;let s=e.getContext("2d");t>0?(s.translate(0,e.height),s.rotate(-Math.PI/2)):(s.translate(e.width,0),s.rotate(Math.PI/2),s.translate(0,e.width),s.scale(1,-1)),s.drawImage(n,0,0);let r=new li(e);return r.wrapS=r.wrapT=gs,r.colorSpace=Ve,r.anisotropy=16,r}var ji=i=>new ln({side:be,...i}),au=(i,t)=>new We({color:new Mt(i).multiplyScalar(t),side:be,toneMapped:!1});function Bx(i,t){let e=Rs(1024,1024,(h,d,g)=>{h.fillStyle="#3a3c42",h.fillRect(0,0,d,g);for(let p=0;p<90;p++){let v=ie()*d,w=ie()*g,y=40+ie()*160;for(let T of[-g,0,g]){let M=h.createRadialGradient(v,w+T,0,v,w+T,y);M.addColorStop(0,ie()<.5?"rgba(20,20,26,.16)":"rgba(120,118,112,.10)"),M.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=M,h.fillRect(v-y,w+T-y,y*2,y*2)}}let x=h.getImageData(0,0,d,g),m=x.data;for(let p=0;p<m.length;p+=4){let v=(ie()-.5)*26+(ie()<.02?22:0);m[p]+=v,m[p+1]+=v,m[p+2]+=v}h.putImageData(x,0,0);for(let[p,v,w]of[[.3,.1,.3],[.42,.07,.34],[.58,.07,.34],[.7,.1,.3]]){let y=h.createLinearGradient((p-v)*d,0,(p+v)*d,0);y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(.5,`rgba(6,6,10,${w})`),y.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=y,h.fillRect((p-v)*d,0,2*v*d,g)}h.strokeStyle="rgba(8,8,12,.55)",h.lineWidth=3,h.beginPath(),h.moveTo(0,g*.5),h.lineTo(d,g*.5),h.stroke(),h.strokeStyle="rgba(160,160,165,.16)",h.lineWidth=2,h.beginPath(),h.moveTo(0,g*.5+3),h.lineTo(d,g*.5+3),h.stroke(),h.fillStyle="#e9ecf0",h.fillRect(50,0,13,g),h.fillRect(d-63,0,13,g),h.fillStyle="rgba(233,236,240,.9)",h.fillRect(d/2-5,0,10,g*.25),h.fillRect(d/2-5,g*.5,10,g*.25)}),n=ji({map:e,roughness:.74,metalness:0,envMapIntensity:.55});i.add(Qi(t,[-10.5,0],[10.5,0],n,{vlen:24}));let s=Rs(2048,256,(h,d,g)=>{h.fillStyle="#dfe3ea",h.fillRect(0,0,d,g);let x=16;for(let p=0;p<x;p++){let v=p*d/x;p%4===2?(h.fillStyle="#c3142b",h.fillRect(v,0,d/x,g)):p%4===0&&(h.fillStyle="#1b2740",h.fillRect(v,0,d/x,g)),h.fillStyle="rgba(0,0,0,.5)",h.fillRect(v,0,4,g),h.fillStyle="rgba(255,255,255,.35)",h.fillRect(v+4,0,2,g)}let m=h.createLinearGradient(0,0,0,g);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(.62,"rgba(20,14,10,.05)"),m.addColorStop(1,"rgba(24,16,12,.6)"),h.fillStyle=m,h.fillRect(0,0,d,g),h.fillStyle="#1b2740",h.font='italic 900 118px "Arial Black",Arial,sans-serif',h.textAlign="center",h.textBaseline="middle";for(let p of[1.5,9.5])h.fillText("\u25E2\u25E2\u25E2",p*d/x,g*.46);h.fillStyle="#fff"}),r=ji({color:3752013,roughness:.45,metalness:.8});i.add(Qi(t,[-10.5-1,-1.3],[10.5+1,-1.3],r));for(let h of[-1,1]){i.add(Qi(t,[h*(10.5+1),-1.3],[h*(10.5+.7),.15],r));let d=Rs(64,128,m=>{m.fillStyle="#d8232a",m.fillRect(0,0,64,64),m.fillStyle="#f4f4f4",m.fillRect(0,64,64,64)});i.add(Qi(t,[h*(10.5-.9),.04],[h*10.5,.06],ji({map:d,roughness:.5}),{vlen:6})),i.add(Qi(t,[h*(10.5+.35),1.15],[h*10.5,0],ji({map:Ox(s,h),roughness:.42,metalness:.25}),{vlen:32})),i.add(Qi(t,[h*(10.5+.35),1.15],[h*(10.5+.7),.15],r));let g=new Mt(h<0?54783:16734740),x=new Mt(h<0?10112511:16761856);i.add(Qi(t,[h*(10.5+.27),1],[h*(10.5+.4),1.34],new We({vertexColors:!0,side:be,toneMapped:!1}),{color:m=>g.clone().lerp(x,.5+.5*Math.sin(m/t.length*Math.PI*6)).multiplyScalar(1.25)}))}let a=Rs(256,256,h=>{h.clearRect(0,0,256,256),h.strokeStyle="#fff",h.lineWidth=34;for(let d of[60,180])h.beginPath(),h.moveTo(30,d-30),h.lineTo(128,d+45),h.lineTo(226,d-30),h.stroke()}),o=new We({map:a,color:new Mt(1238720).multiplyScalar(1.02),opacity:.9,transparent:!0,depthWrite:!1,side:be,toneMapped:!1});i.add(Qi(t,[-5,.09],[5,.09],o,{vlen:9,skip:h=>!h.boost}));let l=new Wi(1.1,1.5,1,12);l.translate(0,.5,0);let c=t.pts.filter((h,d)=>d%22===0&&!h.gap&&!h.loop&&h.p[1]-As>3&&h.up[1]>.8),u=new Vi(l,ji({color:9146265,roughness:.7,metalness:.3}),c.length),f=new jt;return c.forEach((h,d)=>{f.makeScale(1,h.p[1]-As-1.4,1),f.setPosition(h.p[0],As,h.p[2]),u.setMatrixAt(d,f)}),u.castShadow=!0,i.add(u),o}function zx(i,t){let e=Rs(256,256,(f,h,d)=>{f.fillStyle="#10131a",f.fillRect(0,0,h,d),f.strokeStyle="#ffd21a",f.lineWidth=46,f.lineJoin="miter";for(let g of[70,156])f.beginPath(),f.moveTo(g-26,34),f.lineTo(g+48,128),f.lineTo(g-26,222),f.stroke();f.strokeStyle="#ffd21a",f.lineWidth=8,f.strokeRect(6,6,h-12,d-12)}),n=[],s=-99;for(let f of t.pts)Math.abs(f.kr)<1/92||f.loop||f.s-s<11||(s=f.s,n.push(f));let r=new Xn(3,3),a=new ln({map:e,roughness:.5,emissive:16777215,emissiveMap:e,emissiveIntensity:.55,side:ci}),o=ji({color:2304310,metalness:.8,roughness:.4}),l=new Vi(r,a,n.length),c=new Vi(new yn(3.1,3.1,.14),o,n.length),u=new jt;n.forEach((f,h)=>{let d=-Math.sign(f.kr),g=ts(f.up),x=ts(f.r),m=ts(f.t),p=ts(f.p).addScaledVector(x,d*(10.5+1.5)).addScaledVector(g,2.9),v=m.clone().negate().addScaledVector(x,-d*.75).normalize(),w=new L().crossVectors(g,v).normalize(),y=Math.sign(w.dot(x))*-d;u.makeBasis(y>0?w:w.clone().negate(),y>0?g:g.clone().negate(),v).setPosition(p),l.setMatrixAt(h,u),u.makeBasis(w,g,v).setPosition(p.clone().addScaledVector(v,-.09)),c.setMatrixAt(h,u)}),c.castShadow=!0,i.add(l,c)}function i0(i){return new jt().makeBasis(ts(i.r),ts(i.up),ts(i.t).negate()).setPosition(ts(i.p))}function kx(i,t){return Rs(1024,160,(e,n,s)=>{e.fillStyle=t,e.fillRect(0,0,n,s);for(let r=0;r<8;r++)for(let a=0;a<4;a++)(r+a)%2&&(e.fillStyle="#fff",e.fillRect(r*20,a*40,20,40),e.fillRect(n-160+r*20,a*40,20,40));e.fillStyle="#fff",e.font="italic 900 104px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,n/2,s/2+6)})}function su(i,t,e,n,s){let r=new Ce,a=ji({color:2304310,metalness:.85,roughness:.35});for(let c of[-1,1]){let u=new Kt(new yn(1.2,10,1.2),a);u.position.set(c*(10.5+1.6),4,0),u.castShadow=!0,r.add(u);let f=new Kt(new yn(.28,9,.28),au(e,2.6));f.position.set(c*(10.5+.9),4.3,.65),r.add(f)}let o=new Kt(new yn(10.5*2+4.4,2.6,1.3),a);o.position.y=10,o.castShadow=!0,r.add(o);let l=new Kt(new yn(10.5*2+2,.28,.28),au(e,2.6));if(l.position.set(0,8.55,.65),r.add(l),n){let c=new Kt(new Xn(10.5*1.7,10.5*1.7*160/1024),new We({map:kx(n,s),toneMapped:!1}));c.position.set(0,10,.68),r.add(c)}r.applyMatrix4(i0(t)),i.add(r)}function Hx(i,t,e){let n=new Ce;n.add(new Kt(new lr(10.5+2.5,.55,10,48,Math.PI),ji({color:2435896,metalness:.85,roughness:.3})));let s=new Kt(new lr(10.5+1.9,.16,8,48,Math.PI),au(e,1.45));n.add(s),n.applyMatrix4(i0(t)),i.add(n)}function ru(i,t,e){return Math.sin(i*2.1+e*1.3)*.5+Math.sin(e*3.7-t*2.2)*.3+Math.sin(i*5.3+t*4.1)*.2}function e0(i,t){let e=new Wi(i*.72,i,t,40,22),n=e.attributes.position,s=[],r=[8007453,11094058,13068346,9386532,14257234,11818031].map(l=>new Mt(l)),a=ie()*10;for(let l=0;l<n.count;l++){let c=n.getX(l),u=n.getY(l),f=n.getZ(l),h=Math.atan2(f,c),d=u/t+.5,g=1+.2*ru(Math.cos(h)*2+a,d*1.2,Math.sin(h)*2)+.07*ru(Math.cos(h)*9,d*6+a,Math.sin(h)*9)+.09*(Math.floor(d*6)%2);n.setX(l,c*g),n.setZ(l,f*g);let x=r[Math.floor((d*9+a+.35*ru(h,d*3,a))%r.length)]||r[0];s.push(x.r,x.g,x.b)}e.setAttribute("color",new Jt(s,3));let o=e.toNonIndexed();return o.computeVertexNormals(),o}function Vx(i,t){let e=Rs(512,512,(m,p,v)=>{m.fillStyle="#b9693c",m.fillRect(0,0,p,v);for(let w=0;w<260;w++){let y=ie()*p,T=ie()*v,M=10+ie()*60,_=m.createRadialGradient(y,T,0,y,T,M);_.addColorStop(0,ie()<.5?"rgba(120,56,30,.35)":"rgba(236,166,100,.35)"),_.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=_,m.fillRect(y-M,T-M,M*2,M*2)}Ux(m,p,v,22e3,.16)},60,60),n=new Kt(new Xn(6e3,6e3),new ln({map:e,roughness:1}));n.rotation.x=-Math.PI/2,n.position.y=As,n.receiveShadow=!0,i.add(n);let s=t.pts.map(m=>m.p[0]),r=t.pts.map(m=>m.p[2]),a=(Math.min(...s)+Math.max(...s))/2,o=(Math.min(...r)+Math.max(...r))/2,l=(m,p,v)=>t.pts.every((w,y)=>y%6||Math.hypot(w.p[0]-m,w.p[2]-p)>v),c=new ln({vertexColors:!0,roughness:.95,flatShading:!0}),u=0;for(let m=0;m<900&&u<70;m++){let p=a+(ie()-.5)*1700,v=o+(ie()-.5)*1700,w=14+ie()*34,y=18+ie()*80;if(!l(p,v,w*1.45+22))continue;let T=new Kt(e0(w,y),c);T.position.set(p,As+y/2-1,v),T.rotation.y=ie()*6,T.castShadow=T.receiveShadow=!0,i.add(T),u++}for(let m=0;m<36;m++){let p=m/36*Math.PI*2,v=1500+ie()*300,w=120+ie()*220,y=new Kt(e0(90+ie()*130,w),c);y.position.set(a+Math.cos(p)*v,As+w/2-3,o+Math.sin(p)*v),i.add(y)}let f=new Vi(new oa(1,0),new ln({color:9258282,roughness:1,flatShading:!0}),1200),h=new jt,d=new Ge,g=new Wn;for(let m=0,p=0;p<1200&&m<5e3;m++){let v=a+(ie()-.5)*1100,w=o+(ie()-.5)*1100;if(!l(v,w,16))continue;let y=.4+Math.pow(ie(),3)*5;h.compose(new L(v,As+y*.3,w),d.setFromEuler(g.set(ie()*3,ie()*3,ie()*3)),new L(y,y*.7,y)),f.setMatrixAt(p++,h)}f.castShadow=!0,i.add(f);let x=[16727406,16761856,1692671,9240366,11561983];for(let m=0;m<9;m++){let p=new Ce,v=x[m%x.length],w=new Kt(new or(11,24,18),new ln({color:v,roughness:.4,emissive:v,emissiveIntensity:.15}));w.scale.y=1.2,p.add(w);let y=new Kt(new yn(3.5,3,3.5),new ln({color:5913122}));y.position.y=-18,p.add(y),p.position.set(a+(ie()-.5)*900,90+ie()*90,o+(ie()-.5)*900),i.add(p)}}function s0(i,t){let e=new ir,n=t0();e.add(n);let s=new mr(i),r=new ir;r.add(t0()),e.environment=s.fromScene(r,0,1,4e3).texture,s.dispose(),e.fog=new Zr(15178346,320,2300),e.add(new da(11127039,9062954,.85));let a=new pa(16767406,2.7);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-4e-4,a.shadow.normalBias=.05,Object.assign(a.shadow.camera,{left:-70,right:70,top:70,bottom:-70,near:1,far:420}),e.add(a,a.target);let o=Bx(e,t);zx(e,t),Vx(e,t),su(e,Un(t,8),16777215,"CARRERITAS","#c4162a"),su(e,Un(t,t.length/3),1692671,"CONTROL 1","#0d5c8c"),su(e,Un(t,t.length*2/3),16761856,"CONTROL 2","#8a5a00");let l=[54783,16723320,16761856,9240366];for(let u=140,f=0;u<t.length-60;u+=95,f++){let h=Un(t,u);!h.gap&&!h.loop&&Math.abs(u-t.length/3)>50&&Math.abs(u-t.length*2/3)>50&&Hx(e,h,l[f%4])}return{scene:e,sun:a,update:(u,f)=>{o.map.offset.y=u*2.2%1,n.position.copy(f),a.target.position.copy(f),a.position.copy(f).addScaledVector(n0,200)}}}var Sr=.46,Ba=.375,a0=-.086,o0=[[.975,1.486,.3],[-.975,1.486,.3],[.955,-1.314,.37],[-.955,-1.314,.37]],Mr;function l0(){if(Mr)return Mr;Mr={};let i=window.COCHE,t=Uint8Array.from(atob(i.d),e=>e.charCodeAt(0)).buffer;for(let e in i.c){let n=i.c[e],s=new xe,r=new jr(new Int8Array(t,n.n,n.v*4),4),a=new Int16Array(t,n.p,n.v*3),o=new Float32Array(n.v*3);for(let l=0;l<o.length;l++)o[l]=a[l]/32767*i.e;s.setAttribute("position",new ue(o,3)),s.setAttribute("normal",new sr(r,3,0,!0)),s.setAttribute("ao",new sr(r,1,3,!0)),n.u!==void 0&&s.setAttribute("uv",new ue(new Float32Array(t,n.u,n.v*2),2)),s.setIndex(new ue(n.b===2?new Uint16Array(t,n.x,n.i):new Uint32Array(t,n.x,n.i),1)),Mr[e]=s}for(let e of[.3,.37]){let n=Ba,s=[[.262,-e/2+.02],[.275,-e/2+.004],[.31,-e/2-.004],[.345,-e/2+.006],[.365,-e/2+.028],[n,-e/2+.065],[n,0],[n,e/2-.065],[.365,e/2-.028],[.345,e/2-.006],[.31,e/2+.004],[.275,e/2-.004],[.262,e/2-.02]].map(a=>new Et(...a)),r=new la(s,44);r.rotateZ(-Math.PI/2),r.setAttribute("ao",new ue(new Float32Array(r.attributes.position.count).fill(1),1)),Mr["goma"+e]=r}return Mr}function un(i,t="",e="",n={}){return i.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float ao;varying float vAo;varying vec3 vP;varying vec3 vNo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAo=ao;vP=position;vNo=normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vAo;varying vec3 vP;varying vec3 vNo;
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <aomap_fragment>",`float oA=clamp(vAo,0.,1.);reflectedLight.indirectDiffuse*=oA;reflectedLight.indirectSpecular*=mix(oA,1.,.12);reflectedLight.directDiffuse*=mix(1.,oA,.35);
      #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect*=smoothstep(.05,.75,oA);
      #endif`)},i.customProgramCacheKey=()=>"ao"+t.length+"_"+e.length+e.slice(0,40),i}var Gx="uniform vec3 uAc;float ln(float d){return clamp(.5-d/max(fwidth(d),1e-5),0.,1.);}",Wx=`{float a=abs(vP.x),fr=ln(abs(a-.21)-.10)*smoothstep(.62,.66,vP.y)*step(.12,vNo.y+step(vP.z,-1.5)*.4);
 float t=vP.z*.86+vP.y*.62,lat=smoothstep(.55,.62,abs(vNo.x)),z=(t+.98)/.17,b=ln(abs(fract(z)-.5)-.27)*step(0.,z)*step(z,3.)*ln(vP.y-.885);
 float k=max(fr,lat*b);diffuseColor.rgb=mix(diffuseColor.rgb,uAc,k);}`,r0="{vec2 q=(abs(vNo.y)>.6?vP.xz:abs(vNo.x)>.6?vP.zy:vP.xy)*115.;float w=max(fwidth(q.x),fwidth(q.y));vec2 c=floor(q);float h=mod(c.x+c.y,4.)<2.?fract(q.x):fract(q.y);diffuseColor.rgb*=1.+(smoothstep(0.,.5,h)*smoothstep(1.,.5,h)*2.2-.6)*(1.-smoothstep(.35,.9,w));}",Xx="{vec2 q=vP.xy*46.;q.x*=1.1547;q.y+=mod(floor(q.x),2.)*.5;q=abs(fract(q)-.5);float e=abs(max(q.x*1.5+q.y,q.y*2.)-1.);diffuseColor.rgb*=mix(.35,1.6,1.-smoothstep(.0,.22,e));}";function ou(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new li(n);return r.colorSpace=Ve,r.anisotropy=8,r}var Oa=(i,t)=>new We({color:new Mt(i).multiplyScalar(t),toneMapped:!1});function c0(){let i=l0(),t=new Ce,e=new Ce;e.position.set(0,-Sr,a0),t.add(e);let n={value:new Mt(1,1,1)},s=x=>new ln(x),r=x=>new ca(x),a={pintura:un(r({color:14684202,metalness:.55,roughness:.3,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.15}),Gx,Wx,{uAc:n}),negro:un(r({color:723983,metalness:.3,roughness:.4,clearcoat:.9,clearcoatRoughness:.12}),"",r0),carbono:un(r({color:1382172,metalness:.4,roughness:.42,clearcoat:.9,clearcoatRoughness:.1,side:be}),"",r0),mate:un(s({color:526603,metalness:.2,roughness:.72,side:be})),cristal:un(r({color:197895,metalness:0,roughness:.03,clearcoat:1,clearcoatRoughness:0,envMapIntensity:1.5,side:be})),acento:un(r({color:16777215,metalness:.1,roughness:.35,clearcoat:1,clearcoatRoughness:.06,side:be})),metal:un(s({color:11901574,metalness:1,roughness:.28,side:be})),panel:un(r({color:658190,metalness:.2,roughness:.35,clearcoat:1,clearcoatRoughness:.08}),"",Xx),luz:Oa(16717320,1.6),luz2:Oa(16722448,.12),piloto:Oa(16717320,1.2),faro:Oa(14674687,4),fuego:Oa(16742944,0),llanta:un(s({color:10133933,metalness:1,roughness:.27})),llanta2:un(s({color:15988218,metalness:1,roughness:.16})),disco:un(s({color:9146262,metalness:1,roughness:.45,emissive:16730640,emissiveIntensity:0})),pinza:un(r({color:16761856,metalness:.1,roughness:.35,clearcoat:1}))};a.rotulo=new We({transparent:!0,depthWrite:!1,toneMapped:!1,map:ou(1024,152,(x,m,p)=>{x.clearRect(0,0,m,p),x.fillStyle="#fff",x.font='italic 900 132px "Arial Black",Arial,sans-serif',x.textAlign="center",x.textBaseline="middle",x.fillText("CARRERITAS",m/2,p/2+8,m-20)})}),a.dorsal=un(r({transparent:!0,roughness:.4,clearcoat:1,clearcoatRoughness:.06,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}));let o=(x,m=e)=>{let p=new Kt(i[x],a[x]);return p.castShadow=/pintura|negro|carbono|acento|cristal|mate/.test(x),p.receiveShadow=!/luz|faro|fuego|piloto|rotulo/.test(x),m.add(p),p};for(let x of["pintura","negro","mate","cristal","carbono","acento","metal","panel","luz","luz2","piloto","faro","fuego","rotulo","dorsal"])o(x);let l=ou(512,128,(x,m,p)=>{x.fillStyle="#121316",x.fillRect(0,0,m,p)}),c=un(s({color:1381914,roughness:.82,metalness:0}),"uniform vec3 uAc;uniform float uGiro;",`{float r=length(vP.yz),x=abs(vP.x),e=1.-smoothstep(.0,.0015+fwidth(r),abs(r-.326)-.0065);diffuseColor.rgb=mix(diffuseColor.rgb,uAc,e*step(.12,x)*.95);
   if(r>.36){float s=1.-smoothstep(.0,.004+fwidth(x),abs(mod(x,.075)-.0375)-.004);diffuseColor.rgb*=1.-.7*s*step(x,.13);}}`,{uAc:{value:new Mt(1,.75,0)}});l.dispose();let u=o0.map(([x,m,p])=>{let v=new Ce;v.position.set(x,Ba,m),e.add(v);let w=new Ce;x<0&&(w.rotation.y=Math.PI),v.add(w);let y=new Ce;w.add(y);let T=new Kt(i["goma"+p],c);T.castShadow=T.receiveShadow=!0,y.add(T);let M=new Ce;M.scale.set(p/.29,.92,.92),y.add(M),o("llanta",M).castShadow=!1,o("llanta2",M).castShadow=!1,o("disco",M);let _=new Ce;return _.scale.copy(M.scale),w.add(_),o("pinza",_),{piv:v,gira:y,s:Math.sign(x),x,z:m}}),f=new fe({transparent:!0,depthWrite:!1,blending:Ei,side:be,toneMapped:!1,uniforms:{k:{value:0},t:{value:0}},vertexShader:"varying vec2 v;uniform float k,t;void main(){v=uv;vec3 p=position;p.xy*=1.+.25*sin(t*70.+p.z*9.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;uniform float k;void main(){float a=pow(clamp(1.-v.y,0.,1.),1.4);vec3 c=mix(vec3(1.,.32,.05),vec3(.25,.55,1.),smoothstep(.35,0.,v.y));gl_FragColor=vec4(c*a*k*3.2,1.);}"}),h=[-1,1].map(x=>{let m=new Wi(.012,.062,1,14,8,!0);m.translate(0,.5,0),m.rotateX(-Math.PI/2);let p=new Kt(m,f);return p.position.set(x*.115,.405,-2.06),p.visible=!1,e.add(p),p}),d,g={root:t,body:e,ruedas:u,M:a,viste(x,m,p){let v=new Mt(x),w=.3*v.r+.59*v.g+.11*v.b,y=p?new Mt(p):w>.42?new Mt(789777):new Mt(16777215);a.pintura.color.copy(v),n.value.copy(y),a.acento.color.copy(y),d?.dispose(),d=ou(256,256,(T,M,_)=>{T.clearRect(0,0,M,_),T.fillStyle="#fff",T.beginPath(),T.arc(128,128,122,0,7),T.fill(),T.lineWidth=10,T.strokeStyle="#111",T.beginPath(),T.arc(128,128,110,0,7),T.stroke(),T.fillStyle="#111",T.font='italic 900 150px "Arial Black",Arial,sans-serif',T.textAlign="center",T.textBaseline="middle",T.fillText(String(m),124,138,190)}),a.dorsal.map=d,a.dorsal.needsUpdate=!0},calor:0,giroR:[0,0,0,0],mueve(x,m,p){let v=0;for(let T=0;T<4;T++){let M=(x.comp[T]??.06)-.06,_=Math.max(-.075,Math.min(.045,M));v+=(M-_)/4,u[T].piv.position.y=Ba+_}e.position.y=-Sr+Math.max(-.02,Math.min(.12,v));for(let T=0;T<4;T++){let M=u[T],_=T<2?x.vel:x.brake>.3&&x.dr>.4?x.vel*.25:x.vel*(1+(x.dr||0)*.5);this.giroR[T]=(this.giroR[T]+_*m/Ba)%6.28318,M.gira.rotation.x=this.giroR[T]*M.s,T<2&&(M.piv.rotation.y=-x.delta)}this.calor=Math.max(0,Math.min(1,this.calor+(x.brake*Math.min(1,x.vel/40)*1.6-.55)*m)),a.disco.emissiveIntensity=this.calor*this.calor*5;let w=x.brake>.1?1:0;a.luz.color.setRGB(1,.07,.03).multiplyScalar(1.3+w*4.2),a.luz2.color.setRGB(1,.1,.05).multiplyScalar(.1+w*3.4),a.piloto.color.setRGB(1,.07,.03).multiplyScalar(.7+w*3);let y=x.boost||0;f.uniforms.k.value=y,f.uniforms.t.value=p,h.forEach(T=>{T.visible=y>.02,T.scale.set(1,1,(.35+.75*y)*(1+.22*Math.sin(p*91+T.position.x*9)))}),a.fuego.color.setRGB(1,.4,.1).multiplyScalar(y*5)}};return g.viste("#e0102a",1),g}function h0(){let i=l0(),t=new Ce,e=new Ce;e.position.set(0,-Sr,a0),t.add(e);let n=new fe({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{c:{value:new Mt(.35,.85,1.2)},a:{value:1}},vertexShader:"varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=pow(1.-abs(dot(n,normalize(p.xyz))),1.6);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float f;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c*(.35+1.5*f),(.10+.62*f)*a);}"}),s=new We({colorWrite:!1}),r=(a,o,l,c)=>[s,n].forEach((u,f)=>{let h=new Kt(a,u);h.renderOrder=8+f,o!==void 0&&h.position.set(o,Ba,l),e.add(h)});for(let a of["pintura","negro","cristal","carbono","acento"])r(i[a]);for(let[a,o,l]of o0)r(i["goma"+l],a,o);return{root:t,mat:n}}function u0(i){let e=new Float32Array(1260),n=new Float32Array(420*4),s=new Float32Array(420*3),r=Array.from({length:420},()=>({v:0,vida:1,p:new L,d:new L,s0:1,s1:3,a:.5,r:0})),a=0,o=new xe;o.setAttribute("position",new ue(e,3).setUsage(Ri)),o.setAttribute("dat",new ue(n,4).setUsage(Ri)),o.setAttribute("col",new ue(s,3).setUsage(Ri)),o.boundingSphere=new Nn(new L,1e9);let l=new fe({transparent:!0,depthWrite:!1,uniforms:{alto:{value:800},tope:{value:512}},vertexShader:"attribute vec4 dat;attribute vec3 col;varying float a,r,z;varying vec3 c;uniform float alto,tope;void main(){vec4 p=modelViewMatrix*vec4(position,1.);a=dat.y*smoothstep(1.2,4.5,-p.z);r=dat.z;z=dat.w;c=col;gl_Position=projectionMatrix*p;gl_PointSize=a<.004?0.:min(tope,dat.x*alto*projectionMatrix[1][1]/-p.z);}",fragmentShader:`varying float a,r,z;varying vec3 c;float h(vec2 p){p=fract(p*vec2(123.3,456.2));p+=dot(p,p+45.3);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec2 q=gl_PointCoord-.5;float s=sin(r),k=cos(r);q=mat2(k,s,-s,k)*q;float l=length(q),f=n(q*5.+z)*.6+n(q*11.+z)*.4,x=smoothstep(.5,.12,l+(f-.5)*.32);if(x*a<.004)discard;vec3 o=c*(.72+.5*f-q.y*.35);gl_FragColor=vec4(o,x*a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),c=new ia(o,l);c.renderOrder=6,c.frustumCulled=!1,i.add(c);let u=(F,Y,z,X,O,G,j)=>{let st=r[a];st.p.copy(F),st.d.copy(Y),st.s0=z,st.s1=X,st.vida=O,st.v=O,st.a=G,st.r=Math.random()*6.3,st.g=(Math.random()-.5)*1.4,s.set(j,a*3),n[a*4+3]=Math.random()*40,a=(a+1)%420},f=260,h=new Float32Array(f*6),d=new Float32Array(f*6),g=Array.from({length:f},()=>({v:0,vida:1,p:new L,d:new L})),x=0,m=new xe;m.setAttribute("position",new ue(h,3).setUsage(Ri)),m.setAttribute("color",new ue(d,3).setUsage(Ri)),m.boundingSphere=o.boundingSphere;let p=new na(m,new ar({vertexColors:!0,transparent:!0,blending:Ei,depthWrite:!1,toneMapped:!1}));p.frustumCulled=!1,p.renderOrder=7,i.add(p);let v=520,w=new Float32Array(v*4*3*4),y=new Float32Array(v*4*4),T=new Uint32Array(v*6*4),M=[0,1,2,3].map(F=>({n:0,on:!1,ult:null,base:F*v}));for(let F=0;F<v*4;F++)T.set([F*4,F*4+1,F*4+2,F*4+1,F*4+3,F*4+2],F*6);let _=new xe;_.setAttribute("position",new ue(w,3).setUsage(Ri)),_.setAttribute("al",new ue(y,1).setUsage(Ri)),_.setIndex(new ue(T,1)),_.boundingSphere=o.boundingSphere;let E=new Kt(_,new fe({transparent:!0,depthWrite:!1,side:be,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.016,a);}"}));E.frustumCulled=!1,E.renderOrder=2,i.add(E);let P=document.createElement("canvas");P.width=64,P.height=128;{let F=P.getContext("2d"),Y=F.createImageData(64,128);for(let z=0;z<128;z++)for(let X=0;X<64;X++){let O=Math.abs(X-31.5)/32,G=Math.abs(z-63.5)/64,j=Math.max(0,1-Math.pow(Math.pow(O/.82,4)+Math.pow(G/.86,5),.55));Y.data[(z*64+X)*4+3]=255*Math.min(1,j*1.7)*.82}F.putImageData(Y,0,0)}let R=new Kt(new Xn(2.75,5.5),new We({map:new li(P),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1}));R.renderOrder=3,i.add(R);let D=new L,B=new L,I=[.93,.9,.88],k=[.86,.62,.45];return{limpia(){r.forEach(F=>F.v=0),g.forEach(F=>F.v=0),y.fill(0),_.attributes.al.needsUpdate=!0,M.forEach(F=>{F.on=!1,F.ult=null})},marca(F,Y,z,X,O,G=.15){let j=M[F];if(O<.05){j.on=!1,j.ult=null;return}let st=Y.clone().addScaledVector(X,G).addScaledVector(z,.02),Bt=Y.clone().addScaledVector(X,-G).addScaledVector(z,.02),$=j.ult;if(!$){j.ult=[st,Bt,O];return}if($[0].distanceToSquared(st)<.5)return;if($[0].distanceToSquared(st)>60){j.ult=[st,Bt,O];return}let at=(j.base+j.n)*4;j.n=(j.n+1)%v,[$[0],$[1],st,Bt].forEach((vt,Rt)=>{w[(at+Rt)*3]=vt.x,w[(at+Rt)*3+1]=vt.y,w[(at+Rt)*3+2]=vt.z}),y[at]=y[at+1]=$[2]*.62,y[at+2]=y[at+3]=O*.62,j.ult=[st,Bt,O],_.attributes.position.needsUpdate=_.attributes.al.needsUpdate=!0},humo(F,Y,z,X,O){D.copy(Y).multiplyScalar(.16+Math.random()*.12).addScaledVector(z,.8+Math.random()*1.6),D.x+=(Math.random()-.5)*2.2,D.z+=(Math.random()-.5)*2.2,u(B.copy(F).addScaledVector(z,.18),D,.5+Math.random()*.35,2.6+Math.random()*2.4*X,.55+Math.random()*.7,.34*X,O?k:I)},golpe(F,Y,z,X){for(let O=0;O<16*X;O++)D.set(Math.random()-.5,Math.random()*.25,Math.random()-.5).multiplyScalar(9*X).addScaledVector(z,.25+Math.random()*.2).addScaledVector(Y,1),u(F,D,.5,2.4+2*X,.5+Math.random()*.5,.3,k)},chispa(F,Y,z,X){let O=Math.ceil(9*X);for(let G=0;G<O;G++){let j=g[x];x=(x+1)%f,j.p.copy(F),j.d.copy(z).multiplyScalar(.45+Math.random()*.45),j.d.addScaledVector(Y,2+Math.random()*7),j.d.y+=Math.random()*6,j.d.x+=(Math.random()-.5)*6,j.d.z+=(Math.random()-.5)*6,j.v=j.vida=.18+Math.random()*.4}},sombra(F,Y,z,X){D.crossVectors(Y,z).normalize();let O=new jt().makeBasis(D,z,Y);R.quaternion.setFromRotationMatrix(O),R.position.copy(F).addScaledVector(Y,.025);let G=Math.max(0,1-X/5);R.material.opacity=G*G,R.visible=G>.02,R.scale.setScalar(1+X*.12)},paso(F,Y){l.uniforms.alto.value=Y*.5,l.uniforms.tope.value=Y*.6;let z=!1;for(let O=0;O<420;O++){let G=r[O];if(G.v<=0){n[O*4+1]&&(n[O*4+1]=0,z=!0);continue}z=!0,G.v-=F;let j=1-Math.max(0,G.v)/G.vida,st=Math.exp(-2.4*F);G.d.multiplyScalar(st),G.d.y+=.9*F,G.p.addScaledVector(G.d,F),G.r+=G.g*F,e[O*3]=G.p.x,e[O*3+1]=G.p.y,e[O*3+2]=G.p.z,n[O*4]=G.s0+(G.s1-G.s0)*Math.sqrt(j),n[O*4+1]=G.v>0?G.a*Math.min(1,j*7)*(1-j)*(1-j*.3):0,n[O*4+2]=G.r}z&&(o.attributes.position.needsUpdate=o.attributes.dat.needsUpdate=o.attributes.col.needsUpdate=!0),c.visible=z;let X=!1;for(let O=0;O<f;O++){let G=g[O];if(G.v<=0){d.fill(0,O*6,O*6+6);continue}X=!0,G.v-=F,G.d.y-=22*F,G.p.addScaledVector(G.d,F);let j=Math.max(0,G.v/G.vida),st=.022;h[O*6]=G.p.x,h[O*6+1]=G.p.y,h[O*6+2]=G.p.z,h[O*6+3]=G.p.x-G.d.x*st,h[O*6+4]=G.p.y-G.d.y*st,h[O*6+5]=G.p.z-G.d.z*st,d[O*6]=5*j,d[O*6+1]=2.6*j*j,d[O*6+2]=.7*j*j*j}p.visible=X,X&&(m.attributes.position.needsUpdate=m.attributes.color.needsUpdate=!0)}}}var gu={};V0(gu,{_estado:()=>$x,beep:()=>Li,burst:()=>Is,cae:()=>du,cambia:()=>fu,creditos:()=>hu,engine:()=>es,fanfare:()=>xc,golpe:()=>uu,reg:()=>Ps,toggleMute:()=>mu,turbo:()=>pu,unlock:()=>Tr});var Te,gc,za=!1,cu,Ha,_c=!1,Ht=null,$n=(i,t=gc)=>{let e=Te.createGain();return e.gain.value=i,e.connect(t),e},f0=(i,t,e)=>{let n=Te.createOscillator();return n.type=i,n.frequency.value=t,n.connect(e),n.start(),n},lu;function ka(i=1){let t=Te.createBufferSource();return t.buffer=lu,t.loop=!0,t.playbackRate.value=i,t.start(0,Math.random()),t}var Ii=(i,t,e,n)=>{let s=Te.createBiquadFilter();return s.type=i,s.frequency.value=t,s.Q.value=e,s.connect(n),s},hu=" Neum\xE1ticos y golpes: grabaciones libres (CC0) de Landeplage y Kenney; motor sintetizado para el juego.",Ps={l:null,t:0},br=(i,...t)=>Ps.l?(Ps.l.push([Ps.t,i,...t]),!0):!1;function Tr(){if(Ps.l)return;if(Te){Te.state!=="running"&&Te.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Te=new i({latencyHint:"interactive"});let t=Te.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,t.connect(Te.destination),gc=$n(za?0:.8,t),lu=Te.createBuffer(1,Te.sampleRate*2,Te.sampleRate);let e=lu.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let n=window.SONIDO;if(n){Ha=n.i;let s=Uint8Array.from(atob(n.d),r=>r.charCodeAt(0)).buffer;new Promise((r,a)=>{Te.decodeAudioData(s,r,a)?.then?.(r,a)}).then(r=>{cu=r,qx()}).catch(()=>{})}}var d0=(i,t)=>{let e=Te.createBufferSource(),[n,s]=Ha[i];return e.buffer=cu,e.loop=!0,e.loopStart=n,e.loopEnd=n+s,e.connect(t),e.start(0,n+Math.random()*s),e};function qx(){let i=$n(0),t=Ii("lowpass",9e3,.3,i),e=Ii("peaking",180,.8,t);e.gain.value=3,Ht={sal:i,tono:t,on:[],off:[],rpm:1300,gas:0};for(let n in Ha)if(/^[ab]\d/.test(n)){let s=$n(0,e);(n[0]==="a"?Ht.on:Ht.off).push({r:+n.slice(1),g:s,s:d0(n,s)})}Ht.on.sort((n,s)=>n.r-s.r),Ht.off.sort((n,s)=>n.r-s.r),Ht.goma=$n(0),Ht.gomaF=Ii("bandpass",1300,.5,Ht.goma),Ht.gomaS=d0("goma",Ht.gomaF),Ht.gomaS.connect(Ht.goma),Ht.viento=$n(0),ka(.5).connect(Ht.vientoF=Ii("bandpass",500,.5,Ht.viento)),Ht.muro=$n(0);{let n=Ii("bandpass",1900,.7,Ht.muro);ka(.8).connect(n);let s=Ii("bandpass",620,2.5,Ht.muro);ka(.33).connect(s)}Ht.rodar=$n(0),ka(.22).connect(Ii("lowpass",260,.4,Ht.rodar)),_c=!0}var Yx=[0,28,44.5,65,95,125],Cs=(i,t,e)=>i<t?t:i>e?e:i;function es(i){if(br("engine",i)||!_c)return;let t=Te.currentTime,e=(l,c,u=.04)=>l.setTargetAtTime(c,t,u);if(!i){e(Ht.sal.gain,0,.09);for(let l of[Ht.goma,Ht.viento,Ht.muro,Ht.rodar])e(l.gain,0,.06);return}let n=Cs(i.marcha,1,5),s=i.parado?i.gas?.62+.05*Math.sin(t*31):.05:Cs(i.v/Yx[n],0,1.12),r=1300+(i.parado||n>1?1:Cs(i.v/6,.75,1))*s*7250;i.aire&&i.gas&&(r=Math.min(8900,r*1.12)),i.marcha===1&&!i.parado&&(r=Math.max(r,i.gas?4200:1300)),Ht.rpm+=(r-Ht.rpm)*.35,Ht.gas+=((i.cambio>0?.12:i.gas)-Ht.gas)*.3,r=Ht.rpm;for(let[l,c]of[[Ht.on,Math.sqrt(Ht.gas)],[Ht.off,Math.sqrt(1-Ht.gas)*.75]])for(let u=0;u<l.length;u++){let f=l[u],h=l[u+1],d=l[u-1],g=0;r>=f.r&&(!h||r<h.r)?g=h?Math.cos((r-f.r)/(h.r-f.r)*Math.PI/2):1:r<f.r&&(!d||r>=d.r)&&(g=d?Math.sin((r-d.r)/(f.r-d.r)*Math.PI/2):1),e(f.g.gain,g*c,.025),e(f.s.playbackRate,Cs(r/f.r,.5,2),.025)}e(Ht.sal.gain,.34+.22*Ht.gas+.08*r/9e3),e(Ht.tono.frequency,3200+7e3*Ht.gas);let a=Cs(i.chirria||0,0,1);e(Ht.goma.gain,a>.12?.16+.36*a:0,.05),e(Ht.gomaS.playbackRate,.82+.16*a+.12*Cs(i.v/80,0,1),.08);let o=Cs(i.v/95,0,1.2);e(Ht.viento.gain,o*o*.3+(i.aire?.06:0),.1),e(Ht.vientoF.frequency,350+900*o,.1),e(Ht.rodar.gain,i.aire?0:o*.3,.06),e(Ht.muro.gain,i.raspa>.5&&i.v>5?.28+.25*o:0,.03)}var p0=(i,t,e=1)=>{if(!_c)return;let n=Te.createBufferSource();n.buffer=cu,n.playbackRate.value=e,n.connect($n(t)),n.start(0,Ha[i][0],Ha[i][1])},uu=i=>{br("golpe",i)||(p0("golpe",.5+.7*i,1.15-.4*i),Is(700,.18,.25*i,200))},du=i=>{br("cae",i)||(p0("golpe",.35+.6*i,.62),Is(140,.22,.32*i,60))},fu=()=>{br("cambia")||Is(260,.09,.16,900)},pu=()=>{if(!br("turbo")&&(Is(420,1,.42,3600),Te)){let i=Te.currentTime,t=$n(0),e=f0("sawtooth",90,Ii("lowpass",900,2,t));t.gain.setValueAtTime(1e-4,i),t.gain.exponentialRampToValueAtTime(.16,i+.06),t.gain.exponentialRampToValueAtTime(.001,i+.8),e.frequency.exponentialRampToValueAtTime(320,i+.5),e.stop(i+.9)}};function Li(i=660,t=.15,e="square",n=.18,s=0){if(br("beep",i,t,e,n,s)||!Te)return;let r=Te.currentTime+s,a=$n(0),o=f0(e,i,a);a.gain.setValueAtTime(n,r),a.gain.exponentialRampToValueAtTime(.001,r+t),o.stop(r+t+.05)}function Is(i,t,e,n=0){if(!Te)return;let s=Te.currentTime,r=$n(e),a=Ii("bandpass",i,1,r),o=ka();n&&a.frequency.exponentialRampToValueAtTime(n,s+t),o.connect(a),r.gain.exponentialRampToValueAtTime(.001,s+t),o.stop(s+t+.05)}var xc=()=>[523,659,784,1047].forEach((i,t)=>Li(i,.35,"triangle",.25,t*.11));function mu(){return za=!za,gc&&(gc.gain.value=za?0:.8),za}var $x=()=>({ac:Te?.state,listo:_c,rpm:Ht?.rpm});var ns={d:[.47658357603695234,1.7171744006618266,5.630275862769075,9.52765070593857,8.140150657358735,-.8158159439247165,-9.017461967659651,-5.727743514854406,3.7712770655974066,6.073302738531031,7.045056863428588,9.423284717414026,9.625434775351131,9.03140109768858,5.243479890670822,.5688366778558283,-4.075080891312806,-7.093958381813235,-7.857040114619132,-5.232220780029301,3.3741082083619913,9.986910927816513,6.5047897102788514,-.4490244452002682,-4.426135595331828,-2.6897312155896027,-1.3716307202188391,.4596631638003634,-.516449256274455,-2.443261510406942,-8.884759748267806,-1.7404830569086664,5.565918843358934,8.693674021060831,-.47606975876403546,-5.5284883087400125,-5.337779540303291,-.6463511217920419,.2033689639199898,2.3259195703789057,4.698505835508931,1.1546036665625528,-2.414204176163818,-3.8467070148984748,2.470077627559172,3.6192929309610156,10.861625838247695,16.39876041530473,12.035114894995369,5.324855387790224,.6280824190800499],gas:.5,v:[1,1,1,1,1,1,1,1,1.000000000000001,1.000000000001886,1.0000000012544876,1.0000003069626129,1.0000276316506782,1.0009149761736422,1.0111416944368385,1.0497918597332883,1.0811648777311467,1.055258879122461,1.0746038117638776,1.1740093800455198,1.2636896520928544,1.3188657557601418,1.3295401436470156,1.3823397144498017,1.4047278654145108,1.2588524852237368,1.0879235793698119,1.0302180929708091,1.0733283955673936,1.120111500507991,1.0830643049983484,1.0643633551926164,1.0802518513186905,1.0415883598803233,.9918626676139978,1.020092960814985,1.1005965986691082,1.1063662050347645,1.1165035630996651,1.2361350208007,1.3582602878287946,1.341934176238974,1.3809324365087798,1.4079822416105725,1.2847668883541128,1.1113043835713252,1.02142289539078,1.0128019012393559,1.0522150532895271,1.094048087036859,1.0702903289880885],der:[{s:1856.7912438623762,l:49.376982851895505,f:9.074905903914686,st:.6691004929165865,sg:1},{s:1862.2387637154916,l:69.77517240171508,f:3.441403301700367,st:.2,sg:1}],t:31.01,cp:[13.08,22.23],ghost:[[0,14.46,6.01,0,0,0,1],[0,14.47,6.02,0,0,0,1],[0,14.47,6.05,0,0,0,1],[0,14.47,6.09,-.001,-.001,0,1],[0,14.47,6.14,-.001,-.001,0,1],[0,14.47,6.2,-.001,-.002,0,1],[-.01,14.47,6.28,-.001,-.003,0,1],[-.01,14.47,6.36,-.001,-.003,0,1],[-.01,14.47,6.45,-.001,-.004,0,1],[-.02,14.47,6.56,-.001,-.005,0,1],[-.02,14.47,6.68,-.001,-.006,0,1],[-.03,14.47,6.8,-.001,-.007,0,1],[-.03,14.47,6.94,-.001,-.009,0,1],[-.04,14.47,7.09,-.001,-.01,0,1],[-.04,14.47,7.25,-.001,-.011,0,1],[-.05,14.47,7.42,-.001,-.012,0,1],[-.06,14.47,7.6,-.001,-.014,0,1],[-.07,14.47,7.79,-.001,-.015,0,1],[-.08,14.47,7.99,-.001,-.016,0,1],[-.09,14.47,8.21,-.001,-.017,0,1],[-.1,14.47,8.43,-.001,-.018,0,1],[-.11,14.47,8.67,-.001,-.019,0,1],[-.12,14.47,8.91,-.001,-.02,0,1],[-.13,14.47,9.17,-.001,-.02,0,1],[-.14,14.47,9.43,-.001,-.021,0,1],[-.16,14.47,9.71,-.001,-.021,0,1],[-.17,14.47,10,-.001,-.021,0,1],[-.18,14.47,10.3,-.001,-.021,0,1],[-.2,14.47,10.61,-.001,-.021,0,1],[-.21,14.47,10.92,-.001,-.021,0,1],[-.22,14.47,11.25,-.001,-.021,0,1],[-.24,14.47,11.59,-.001,-.021,0,1],[-.25,14.47,11.95,-.001,-.021,0,1],[-.27,14.47,12.31,-.001,-.021,0,1],[-.28,14.47,12.68,-.001,-.021,0,1],[-.3,14.47,13.06,-.001,-.021,0,1],[-.32,14.47,13.45,-.001,-.021,0,1],[-.33,14.47,13.85,-.001,-.021,0,1],[-.35,14.47,14.27,-.001,-.021,0,1],[-.37,14.47,14.69,-.001,-.021,0,1],[-.39,14.47,15.12,-.001,-.021,0,1],[-.41,14.47,15.57,-.001,-.021,0,1],[-.43,14.47,16.02,-.001,-.021,0,1],[-.45,14.47,16.49,-.001,-.021,0,1],[-.47,14.47,16.96,-.001,-.021,0,1],[-.49,14.47,17.45,-.001,-.021,0,1],[-.51,14.47,17.94,-.001,-.021,0,1],[-.53,14.47,18.45,-.001,-.021,0,1],[-.55,14.47,18.96,-.001,-.021,0,1],[-.57,14.47,19.49,-.001,-.021,0,1],[-.6,14.47,20.02,-.001,-.021,0,1],[-.62,14.47,20.57,-.001,-.021,0,1],[-.64,14.47,21.12,-.001,-.021,0,1],[-.67,14.47,21.69,-.001,-.021,0,1],[-.69,14.47,22.26,-.001,-.021,0,1],[-.72,14.47,22.85,-.001,-.021,0,1],[-.74,14.47,23.45,-.001,-.021,0,1],[-.77,14.47,24.05,-.001,-.021,0,1],[-.8,14.47,24.67,-.001,-.021,0,1],[-.82,14.47,25.29,-.001,-.021,0,1],[-.85,14.47,25.93,-.001,-.021,0,1],[-.87,14.47,26.57,-.001,-.021,0,1],[-.9,14.47,27.23,-.001,-.02,0,1],[-.93,14.47,27.89,-.001,-.02,0,1],[-.95,14.47,28.57,-.001,-.02,0,1],[-.98,14.47,29.25,-.001,-.02,0,1],[-1.01,14.47,29.95,-.001,-.02,0,1],[-1.04,14.47,30.65,-.001,-.019,0,1],[-1.06,14.47,31.37,-.001,-.019,0,1],[-1.09,14.47,32.09,-.001,-.019,0,1],[-1.12,14.47,32.82,-.001,-.019,0,1],[-1.15,14.47,33.57,-.001,-.019,0,1],[-1.18,14.47,34.32,-.001,-.019,0,1],[-1.21,14.47,35.08,0,-.019,0,1],[-1.23,14.47,35.85,0,-.019,0,1],[-1.26,14.47,36.63,0,-.019,0,1],[-1.29,14.47,37.42,0,-.019,0,1],[-1.33,14.47,38.22,0,-.019,0,1],[-1.36,14.47,39.03,0,-.019,0,1],[-1.39,14.47,39.84,0,-.019,0,1],[-1.42,14.47,40.67,0,-.019,0,1],[-1.45,14.47,41.5,0,-.019,0,1],[-1.48,14.47,42.35,0,-.019,0,1],[-1.52,14.47,43.2,0,-.019,0,1],[-1.55,14.47,44.05,0,-.019,0,1],[-1.58,14.47,44.92,0,-.019,0,1],[-1.62,14.47,45.8,0,-.019,0,1],[-1.65,14.47,46.68,0,-.02,0,1],[-1.69,14.47,47.57,0,-.02,0,1],[-1.72,14.47,48.47,0,-.021,0,1],[-1.76,14.47,49.37,0,-.022,0,1],[-1.8,14.47,50.29,0,-.022,0,1],[-1.85,14.47,51.21,0,-.023,0,1],[-1.89,14.47,52.13,0,-.024,0,1],[-1.94,14.47,53.07,0,-.025,0,1],[-1.99,14.47,54.01,0,-.027,0,1],[-2.04,14.47,54.95,0,-.028,0,1],[-2.1,14.47,55.9,0,-.029,0,1],[-2.15,14.47,56.85,0,-.03,0,1],[-2.21,14.47,57.82,0,-.031,0,1],[-2.28,14.47,58.79,0,-.032,0,.999],[-2.34,14.47,59.76,0,-.033,0,.999],[-2.41,14.47,60.74,0,-.034,0,.999],[-2.47,14.47,61.73,0,-.035,0,.999],[-2.54,14.47,62.73,0,-.035,0,.999],[-2.62,14.47,63.73,0,-.036,0,.999],[-2.69,14.47,64.74,-.001,-.037,0,.999],[-2.77,14.47,65.8,-.001,-.038,0,.999],[-2.85,14.47,66.89,-.002,-.038,0,.999],[-2.94,14.47,68.01,-.002,-.039,0,.999],[-3.04,14.47,69.18,-.002,-.04,0,.999],[-3.13,14.47,70.38,-.002,-.04,0,.999],[-3.23,14.47,71.62,-.002,-.041,0,.999],[-3.34,14.47,72.89,-.002,-.042,0,.999],[-3.45,14.47,74.21,-.002,-.042,0,.999],[-3.56,14.47,75.56,-.002,-.043,0,.999],[-3.68,14.47,76.95,-.002,-.043,0,.999],[-3.81,14.47,78.37,-.002,-.043,0,.999],[-3.93,14.47,79.83,-.002,-.043,0,.999],[-4.06,14.47,81.33,-.002,-.044,0,.999],[-4.2,14.47,82.86,-.002,-.044,0,.999],[-4.33,14.46,84.43,-.002,-.044,0,.999],[-4.47,14.46,86.03,-.002,-.044,0,.999],[-4.62,14.46,87.67,-.002,-.044,0,.999],[-4.76,14.46,89.35,-.002,-.044,0,.999],[-4.91,14.46,91.06,-.002,-.044,0,.999],[-5.07,14.46,92.81,-.002,-.044,0,.999],[-5.22,14.46,94.6,-.002,-.044,0,.999],[-5.38,14.46,96.42,-.002,-.044,0,.999],[-5.55,14.46,98.28,-.002,-.044,0,.999],[-5.72,14.46,100.17,-.002,-.045,0,.999],[-5.89,14.46,102.1,-.002,-.045,0,.999],[-6.07,14.46,104.07,-.002,-.045,0,.999],[-6.25,14.46,106.07,-.002,-.046,0,.999],[-6.43,14.46,108.1,-.002,-.046,0,.999],[-6.62,14.46,110.18,-.002,-.046,0,.999],[-6.82,14.46,112.28,-.002,-.046,0,.999],[-7.01,14.46,114.43,-.002,-.046,0,.999],[-7.21,14.46,116.61,-.002,-.046,0,.999],[-7.41,14.46,118.82,-.002,-.044,0,.999],[-7.61,14.46,121.07,-.002,-.042,.001,.999],[-7.8,14.46,123.35,-.002,-.039,.001,.999],[-7.98,14.46,125.67,-.002,-.036,.001,.999],[-8.15,14.46,128.02,-.002,-.033,.002,.999],[-8.31,14.46,130.41,-.002,-.029,.002,1],[-8.45,14.46,132.84,-.002,-.026,.002,1],[-8.59,14.46,135.28,-.001,-.023,.002,1],[-8.71,14.46,137.73,-.001,-.02,.002,1],[-8.82,14.46,140.18,0,-.019,.002,1],[-8.93,14.45,142.63,.003,-.018,.002,1],[-9.04,14.43,145.09,.008,-.019,.003,1],[-9.15,14.38,147.55,.016,-.021,.005,1],[-9.26,14.29,150.01,.023,-.024,.01,.999],[-9.39,14.16,152.48,.028,-.028,.016,.999],[-9.53,14.01,154.94,.03,-.035,.023,.999],[-9.7,13.84,157.41,.029,-.044,.03,.998],[-9.91,13.68,159.87,.024,-.053,.037,.998],[-10.16,13.55,162.34,.017,-.063,.042,.997],[-10.48,13.46,164.81,.007,-.073,.046,.996],[-10.84,13.42,167.27,0,-.083,.048,.995],[-11.26,13.43,169.72,-.004,-.093,.049,.994],[-11.73,13.45,172.17,-.005,-.103,.049,.994],[-12.24,13.47,174.62,-.006,-.113,.048,.992],[-12.79,13.49,177.06,-.007,-.123,.048,.991],[-13.38,13.51,179.48,-.008,-.132,.047,.99],[-14.02,13.52,181.9,-.009,-.141,.047,.989],[-14.7,13.54,184.31,-.01,-.15,.047,.988],[-15.42,13.56,186.71,-.011,-.158,.046,.986],[-16.18,13.58,189.1,-.012,-.165,.046,.985],[-16.97,13.61,191.48,-.013,-.172,.046,.984],[-17.81,13.64,193.84,-.014,-.179,.046,.983],[-18.68,13.67,196.2,-.015,-.187,.046,.981],[-19.59,13.71,198.54,-.016,-.194,.046,.98],[-20.54,13.75,200.87,-.017,-.202,.045,.978],[-21.52,13.79,203.18,-.018,-.209,.045,.977],[-22.54,13.83,205.49,-.019,-.217,.045,.975],[-23.6,13.88,207.77,-.021,-.225,.043,.973],[-24.7,13.94,210.04,-.024,-.233,.04,.971],[-25.83,14.02,212.29,-.026,-.24,.035,.97],[-27,14.11,214.52,-.026,-.247,.03,.968],[-28.21,14.21,216.74,-.024,-.255,.024,.966],[-29.44,14.3,218.94,-.02,-.262,.017,.965],[-30.7,14.37,221.13,-.014,-.269,.011,.963],[-31.99,14.42,223.31,-.009,-.275,.006,.961],[-33.29,14.46,225.48,-.005,-.281,.002,.96],[-34.62,14.47,227.63,-.001,-.285,0,.959],[-35.96,14.47,229.78,0,-.287,-.002,.958],[-37.32,14.46,231.93,0,-.288,-.002,.958],[-38.69,14.46,234.07,0,-.287,-.002,.958],[-40.06,14.45,236.21,.002,-.284,-.001,.959],[-41.43,14.44,238.36,.004,-.281,-.002,.96],[-42.79,14.41,240.51,.008,-.276,-.004,.961],[-44.13,14.37,242.68,.014,-.27,-.007,.963],[-45.46,14.31,244.86,.019,-.263,-.012,.965],[-46.77,14.22,247.06,.024,-.254,-.017,.967],[-48.05,14.11,249.27,.027,-.245,-.023,.969],[-49.29,14,251.51,.028,-.236,-.029,.971],[-50.49,13.9,253.77,.026,-.227,-.035,.973],[-51.65,13.81,256.06,.023,-.219,-.039,.975],[-52.77,13.74,258.37,.02,-.213,-.043,.976],[-53.86,13.7,260.71,.018,-.206,-.045,.977],[-54.91,13.67,263.06,.017,-.2,-.046,.979],[-55.93,13.64,265.43,.016,-.194,-.046,.98],[-56.92,13.62,267.81,.015,-.188,-.046,.981],[-57.89,13.59,270.2,.014,-.181,-.047,.982],[-58.82,13.57,272.61,.013,-.174,-.047,.984],[-59.73,13.55,275.04,.012,-.167,-.047,.985],[-60.6,13.53,277.48,.011,-.16,-.047,.986],[-61.43,13.52,279.93,.01,-.154,-.047,.987],[-62.24,13.51,282.4,.009,-.147,-.048,.988],[-63.01,13.51,284.88,.008,-.141,-.048,.989],[-63.75,13.51,287.37,.007,-.134,-.048,.99],[-64.45,13.51,289.88,.006,-.128,-.048,.991],[-65.12,13.52,292.39,.004,-.121,-.048,.991],[-65.76,13.54,294.92,.003,-.115,-.048,.992],[-66.37,13.56,297.46,-.001,-.108,-.048,.993],[-66.94,13.6,300,-.009,-.102,-.046,.994],[-67.48,13.68,302.56,-.017,-.097,-.042,.994],[-67.98,13.81,305.12,-.022,-.092,-.036,.995],[-68.46,13.96,307.68,-.025,-.088,-.029,.995],[-68.92,14.12,310.25,-.024,-.084,-.02,.996],[-69.36,14.26,312.83,-.02,-.082,-.013,.996],[-69.81,14.37,315.4,-.015,-.08,-.007,.997],[-70.25,14.44,317.98,-.009,-.079,-.003,.997],[-70.69,14.48,320.57,-.004,-.078,0,.997],[-71.13,14.49,323.16,-.001,-.079,0,.997],[-71.57,14.48,325.75,0,-.081,0,.997],[-72.01,14.46,328.34,0,-.084,0,.996],[-72.46,14.46,330.93,0,-.087,0,.996],[-72.92,14.45,333.52,0,-.09,-.001,.996],[-73.39,14.45,336.12,0,-.092,-.001,.996],[-73.87,14.45,338.72,0,-.095,-.001,.996],[-74.36,14.46,341.31,0,-.096,-.001,.995],[-74.86,14.46,343.91,0,-.097,-.001,.995],[-75.36,14.46,346.51,0,-.098,-.001,.995],[-75.87,14.46,349.11,0,-.097,0,.995],[-76.37,14.46,351.72,0,-.096,0,.995],[-76.86,14.46,354.33,0,-.093,.001,.996],[-77.35,14.46,356.94,0,-.09,.001,.996],[-77.82,14.46,359.56,0,-.086,.002,.996],[-78.28,14.46,362.19,0,-.081,.002,.997],[-78.72,14.46,364.82,0,-.076,.003,.997],[-79.13,14.46,367.45,0,-.07,.003,.998],[-79.52,14.46,370.1,0,-.064,.003,.998],[-79.88,14.46,372.75,0,-.058,.004,.998],[-80.21,14.46,375.4,0,-.052,.004,.999],[-80.51,14.46,378.06,0,-.046,.004,.999],[-80.79,14.46,380.72,0,-.04,.004,.999],[-81.03,14.46,383.39,0,-.035,.004,.999],[-81.25,14.46,386.07,0,-.03,.004,1],[-81.45,14.46,388.75,0,-.025,.004,1],[-81.61,14.46,391.43,0,-.021,.003,1],[-81.76,14.46,394.12,0,-.018,.003,1],[-81.88,14.46,396.8,0,-.015,.003,1],[-81.99,14.46,399.5,0,-.013,.002,1],[-82.09,14.46,402.19,0,-.011,.002,1],[-82.17,14.46,404.89,0,-.01,.002,1],[-82.24,14.46,407.59,0,-.009,.002,1],[-82.31,14.46,410.3,0,-.008,.001,1],[-82.36,14.46,413,0,-.007,.001,1],[-82.41,14.46,415.71,0,-.007,.001,1],[-82.46,14.46,418.42,0,-.007,.001,1],[-82.51,14.46,421.14,0,-.006,.001,1],[-82.55,14.46,423.86,0,-.007,0,1],[-82.59,14.46,426.58,0,-.007,0,1],[-82.63,14.46,429.3,0,-.007,0,1],[-82.67,14.46,432.02,0,-.007,0,1],[-82.71,14.46,434.75,0,-.007,0,1],[-82.75,14.46,437.48,0,-.007,0,1],[-82.78,14.46,440.22,0,-.007,0,1],[-82.82,14.46,442.95,0,-.007,0,1],[-82.86,14.46,445.69,0,-.007,0,1],[-82.9,14.46,448.43,0,-.008,0,1],[-82.95,14.46,451.17,0,-.009,0,1],[-83,14.46,453.92,0,-.01,0,1],[-83.05,14.46,456.67,0,-.011,0,1],[-83.11,14.46,459.42,0,-.013,-.001,1],[-83.18,14.46,462.17,0,-.014,-.001,1],[-83.25,14.46,464.93,0,-.016,-.001,1],[-83.34,14.46,467.69,0,-.018,-.001,1],[-83.43,14.46,470.45,0,-.02,-.001,1],[-83.53,14.46,473.21,0,-.022,-.001,1],[-83.64,14.46,475.98,0,-.024,-.001,1],[-83.76,14.46,478.74,0,-.026,-.001,1],[-83.9,14.46,481.51,0,-.028,-.001,1],[-84.04,14.45,484.28,0,-.03,-.001,1],[-84.19,14.45,487.06,.002,-.032,-.001,.999],[-84.36,14.43,489.83,.007,-.033,.001,.999],[-84.53,14.38,492.61,.013,-.035,.004,.999],[-84.71,14.3,495.39,.02,-.037,.01,.999],[-84.9,14.17,498.17,.027,-.041,.017,.999],[-85.09,14.01,500.95,.033,-.044,.027,.998],[-85.29,13.79,503.73,.038,-.046,.039,.997],[-85.5,13.54,506.52,.041,-.05,.054,.996],[-85.73,13.27,509.3,.044,-.056,.071,.995],[-86,12.98,512.08,.044,-.065,.088,.993],[-86.32,12.7,514.86,.04,-.076,.103,.991],[-86.71,12.43,517.64,.033,-.087,.119,.989],[-87.17,12.2,520.41,.023,-.098,.133,.986],[-87.71,12.02,523.18,.011,-.111,.148,.983],[-88.34,11.9,525.93,-.003,-.124,.157,.98],[-89.05,11.85,528.66,-.016,-.138,.162,.977],[-89.86,11.86,531.38,-.029,-.152,.164,.974],[-90.76,11.93,534.06,-.04,-.167,.164,.971],[-91.74,12.03,536.71,-.048,-.182,.163,.968],[-92.8,12.16,539.34,-.053,-.197,.162,.965],[-93.95,12.3,541.92,-.057,-.213,.16,.962],[-95.17,12.44,544.47,-.06,-.229,.158,.959],[-96.48,12.59,546.98,-.064,-.245,.157,.955],[-97.86,12.74,549.44,-.067,-.262,.155,.95],[-99.33,12.89,551.85,-.07,-.279,.153,.946],[-100.88,13.04,554.21,-.073,-.295,.152,.94],[-102.51,13.2,556.51,-.076,-.312,.151,.935],[-104.22,13.36,558.75,-.079,-.328,.149,.929],[-106.01,13.52,560.93,-.081,-.345,.148,.923],[-107.87,13.68,563.04,-.084,-.361,.146,.917],[-109.8,13.84,565.08,-.086,-.377,.145,.911],[-111.8,14,567.06,-.088,-.393,.143,.904],[-113.86,14.16,568.96,-.091,-.409,.142,.897],[-115.99,14.31,570.79,-.093,-.424,.141,.89],[-118.18,14.46,572.54,-.095,-.439,.139,.882],[-120.43,14.61,574.22,-.096,-.455,.138,.875],[-122.73,14.76,575.82,-.098,-.469,.137,.867],[-125.08,14.9,577.34,-.1,-.483,.135,.859],[-127.48,15.04,578.78,-.102,-.496,.134,.852],[-129.92,15.18,580.15,-.104,-.509,.133,.844],[-132.4,15.31,581.45,-.106,-.521,.131,.837],[-134.92,15.45,582.68,-.108,-.532,.13,.83],[-137.46,15.58,583.84,-.11,-.542,.128,.823],[-140.04,15.72,584.92,-.112,-.553,.127,.816],[-142.64,15.86,585.94,-.117,-.563,.122,.809],[-145.27,16.03,586.89,-.122,-.573,.115,.802],[-147.93,16.23,587.76,-.127,-.583,.106,.795],[-150.6,16.48,588.55,-.129,-.593,.094,.789],[-153.29,16.78,589.27,-.129,-.603,.08,.783],[-155.99,17.11,589.93,-.124,-.613,.066,.778],[-158.69,17.45,590.53,-.117,-.622,.053,.772],[-161.41,17.79,591.08,-.107,-.631,.04,.767],[-164.14,18.12,591.59,-.094,-.64,.028,.762],[-166.87,18.43,592.07,-.08,-.649,.018,.757],[-169.61,18.7,592.52,-.066,-.657,.01,.751],[-172.36,18.94,592.94,-.052,-.664,.004,.746],[-175.11,19.14,593.34,-.038,-.67,0,.742],[-177.87,19.29,593.74,-.026,-.674,-.003,.738],[-180.63,19.39,594.13,-.017,-.677,-.003,.736],[-183.39,19.46,594.52,-.009,-.679,-.003,.734],[-186.16,19.48,594.89,-.003,-.681,-.003,.732],[-188.93,19.49,595.23,.001,-.684,-.003,.73],[-191.71,19.47,595.53,.003,-.685,-.004,.728],[-194.49,19.46,595.79,.003,-.686,-.004,.728],[-197.28,19.45,596.03,.003,-.686,-.003,.728],[-200.07,19.45,596.24,.002,-.686,-.003,.728],[-202.86,19.46,596.44,.001,-.685,-.002,.728],[-205.65,19.46,596.64,0,-.685,-.002,.729],[-208.45,19.47,596.83,-.001,-.684,-.002,.73],[-211.25,19.49,597.03,-.002,-.683,-.002,.73],[-214.05,19.5,597.22,-.003,-.682,-.002,.731],[-216.86,19.52,597.43,-.003,-.681,-.003,.733],[-219.67,19.55,597.63,-.004,-.679,-.003,.734],[-222.47,19.58,597.85,-.005,-.678,-.004,.735],[-225.28,19.61,598.07,-.005,-.677,-.004,.736],[-228.09,19.66,598.3,-.006,-.676,-.005,.737],[-230.91,19.7,598.54,-.007,-.675,-.006,.738],[-233.72,19.76,598.78,-.007,-.674,-.007,.739],[-236.54,19.82,599.03,-.008,-.673,-.007,.739],[-239.35,19.88,599.29,-.009,-.672,-.008,.74],[-242.17,19.96,599.55,-.01,-.672,-.009,.74],[-244.99,20.04,599.82,-.01,-.672,-.01,.741],[-247.81,20.12,600.09,-.011,-.671,-.011,.741],[-250.63,20.21,600.37,-.012,-.671,-.012,.741],[-253.45,20.31,600.64,-.012,-.671,-.013,.741],[-256.27,20.42,600.92,-.013,-.672,-.014,.741],[-259.1,20.53,601.19,-.014,-.672,-.015,.74],[-261.92,20.65,601.46,-.014,-.672,-.016,.74],[-264.75,20.77,601.74,-.015,-.673,-.017,.739],[-267.58,20.9,602,-.016,-.674,-.017,.739],[-270.41,21.04,602.26,-.016,-.674,-.018,.738],[-273.24,21.18,602.52,-.017,-.675,-.019,.737],[-276.08,21.32,602.78,-.017,-.676,-.02,.736],[-278.91,21.47,603.02,-.018,-.677,-.02,.736],[-281.74,21.63,603.26,-.019,-.678,-.021,.735],[-284.58,21.79,603.5,-.019,-.679,-.021,.734],[-287.42,21.96,603.73,-.02,-.679,-.022,.733],[-290.26,22.13,603.95,-.02,-.68,-.022,.732],[-293.1,22.3,604.16,-.02,-.681,-.023,.731],[-295.94,22.48,604.37,-.021,-.682,-.023,.731],[-298.78,22.66,604.57,-.021,-.683,-.024,.73],[-301.62,22.84,604.77,-.022,-.684,-.024,.729],[-304.47,23.02,604.96,-.022,-.685,-.024,.728],[-307.31,23.21,605.14,-.022,-.686,-.024,.727],[-310.16,23.4,605.31,-.022,-.687,-.025,.726],[-313.01,23.59,605.48,-.022,-.688,-.025,.725],[-315.86,23.78,605.63,-.022,-.689,-.025,.724],[-318.71,23.97,605.78,-.022,-.69,-.025,.723],[-321.56,24.16,605.93,-.022,-.691,-.025,.722],[-324.41,24.35,606.07,-.022,-.692,-.025,.721],[-327.26,24.54,606.19,-.022,-.693,-.024,.721],[-330.11,24.72,606.32,-.022,-.693,-.024,.72],[-332.97,24.91,606.43,-.022,-.694,-.024,.719],[-335.82,25.1,606.54,-.022,-.695,-.024,.718],[-338.68,25.28,606.64,-.022,-.696,-.023,.717],[-341.54,25.46,606.73,-.021,-.697,-.023,.716],[-344.4,25.63,606.82,-.021,-.698,-.023,.715],[-347.26,25.81,606.89,-.02,-.699,-.022,.714],[-350.12,25.98,606.96,-.02,-.7,-.022,.713],[-352.98,26.14,607.02,-.019,-.702,-.021,.712],[-355.84,26.3,607.07,-.019,-.703,-.021,.711],[-358.71,26.46,607.11,-.018,-.704,-.02,.71],[-361.58,26.61,607.14,-.018,-.705,-.019,.708],[-364.44,26.76,607.16,-.017,-.707,-.019,.707],[-367.31,26.9,607.18,-.016,-.708,-.018,.706],[-370.18,27.04,607.18,-.016,-.709,-.017,.704],[-373.06,27.17,607.17,-.015,-.711,-.016,.703],[-375.93,27.29,607.15,-.014,-.712,-.016,.702],[-378.8,27.41,607.12,-.014,-.713,-.015,.701],[-381.68,27.52,607.08,-.013,-.715,-.014,.699],[-384.56,27.62,607.02,-.012,-.716,-.013,.698],[-387.44,27.72,606.96,-.011,-.717,-.012,.697],[-390.32,27.81,606.89,-.01,-.719,-.012,.695],[-393.2,27.9,606.8,-.009,-.72,-.011,.693],[-396.08,27.98,606.71,-.009,-.722,-.01,.692],[-398.97,28.05,606.59,-.008,-.724,-.009,.69],[-401.85,28.11,606.47,-.007,-.726,-.009,.688],[-404.74,28.17,606.33,-.006,-.728,-.008,.686],[-407.63,28.22,606.17,-.005,-.73,-.007,.684],[-410.52,28.27,606,-.004,-.732,-.007,.681],[-413.41,28.31,605.8,-.003,-.735,-.006,.678],[-416.3,28.34,605.59,-.002,-.738,-.005,.675],[-419.19,28.37,605.35,-.002,-.741,-.005,.672],[-422.08,28.4,605.08,-.001,-.744,-.004,.668],[-424.97,28.41,604.8,0,-.747,-.004,.664],[-427.86,28.43,604.48,.001,-.751,-.004,.661],[-430.74,28.44,604.14,.001,-.754,-.003,.657],[-433.63,28.45,603.77,.002,-.757,-.003,.653],[-436.51,28.45,603.37,.002,-.761,-.003,.649],[-439.39,28.45,602.94,.002,-.765,-.003,.644],[-442.27,28.45,602.47,.003,-.768,-.002,.64],[-445.14,28.45,601.98,.003,-.772,-.003,.635],[-448.01,28.45,601.45,.003,-.776,-.003,.63],[-450.87,28.46,600.88,.003,-.781,-.003,.625],[-453.73,28.46,600.28,.002,-.785,-.002,.619],[-456.58,28.46,599.63,.001,-.79,-.001,.612],[-459.42,28.45,598.94,.001,-.796,.001,.605],[-462.25,28.44,598.19,0,-.802,.004,.597],[-465.06,28.42,597.4,-.002,-.809,.007,.587],[-467.85,28.39,596.54,-.003,-.817,.01,.576],[-470.62,28.34,595.61,-.005,-.826,.014,.563],[-473.36,28.29,594.6,-.007,-.835,.017,.55],[-476.07,28.22,593.52,-.009,-.844,.021,.535],[-478.75,28.16,592.37,-.012,-.853,.023,.521],[-481.38,28.08,591.13,-.015,-.862,.024,.506],[-483.97,28.01,589.8,-.018,-.871,.024,.49],[-486.49,27.95,588.37,-.02,-.881,.023,.473],[-488.95,27.9,586.83,-.022,-.89,.022,.454],[-491.33,27.86,585.19,-.023,-.9,.021,.435],[-493.64,27.83,583.45,-.025,-.909,.02,.415],[-495.87,27.8,581.62,-.026,-.918,.019,.396],[-498.02,27.77,579.71,-.026,-.926,.018,.376],[-500.08,27.75,577.71,-.027,-.934,.017,.356],[-502.07,27.73,575.64,-.027,-.941,.016,.336],[-503.96,27.71,573.49,-.027,-.948,.015,.316],[-505.75,27.69,571.27,-.028,-.955,.014,.296],[-507.45,27.68,568.98,-.028,-.961,.013,.275],[-509.04,27.67,566.63,-.028,-.967,.012,.255],[-510.53,27.66,564.21,-.029,-.972,.011,.233],[-511.9,27.65,561.74,-.029,-.977,.01,.212],[-513.17,27.65,559.21,-.03,-.981,.009,.191],[-514.33,27.65,556.65,-.03,-.985,.008,.17],[-515.37,27.65,554.04,-.03,-.988,.007,.15],[-516.31,27.66,551.39,-.031,-.991,.006,.13],[-517.13,27.67,548.72,-.031,-.993,.005,.111],[-517.85,27.68,546.02,-.031,-.995,.003,.092],[-518.45,27.69,543.3,-.032,-.997,.002,.072],[-518.94,27.71,540.56,-.032,-.998,.001,.053],[-519.32,27.73,537.8,-.032,-.999,0,.033],[-519.59,27.75,535.04,-.032,-.999,-.001,.013],[-519.75,27.78,532.28,-.032,-.999,-.003,-.007],[-519.8,27.81,529.52,-.031,-.999,-.005,-.026],[-519.74,27.85,526.76,-.03,-.999,-.008,-.043],[-519.57,27.91,524.01,-.028,-.998,-.011,-.059],[-519.3,27.98,521.27,-.026,-.997,-.013,-.075],[-518.94,28.05,518.55,-.022,-.996,-.014,-.09],[-518.5,28.13,515.84,-.019,-.994,-.014,-.105],[-517.99,28.21,513.14,-.014,-.993,-.013,-.119],[-517.41,28.28,510.46,-.01,-.991,-.011,-.134],[-516.77,28.33,507.79,-.006,-.989,-.009,-.147],[-516.07,28.38,505.14,-.003,-.987,-.007,-.159],[-515.3,28.41,502.51,0,-.986,-.005,-.169],[-514.48,28.43,499.9,.003,-.984,-.003,-.178],[-513.6,28.44,497.3,.004,-.983,-.001,-.186],[-512.68,28.45,494.72,.005,-.981,0,-.193],[-511.72,28.45,492.16,.005,-.98,.001,-.198],[-510.72,28.46,489.61,.005,-.979,.001,-.203],[-509.69,28.46,487.07,.004,-.978,.001,-.206],[-508.63,28.45,484.53,.003,-.978,.003,-.209],[-507.55,28.42,482.01,0,-.977,.01,-.212],[-506.46,28.36,479.49,-.003,-.976,.019,-.215],[-505.36,28.24,476.97,-.006,-.975,.03,-.218],[-504.26,28.09,474.44,-.006,-.975,.032,-.221],[-503.16,27.92,471.92,-.006,-.974,.032,-.223],[-502.06,27.71,469.41,-.005,-.974,.032,-.225],[-500.96,27.48,466.89,-.005,-.973,.031,-.227],[-499.86,27.22,464.38,-.004,-.973,.031,-.229],[-498.77,26.93,461.87,-.003,-.972,.031,-.232],[-497.67,26.61,459.37,-.003,-.972,.03,-.234],[-496.58,26.27,456.86,-.002,-.971,.03,-.236],[-495.49,25.9,454.36,-.002,-.971,.029,-.238],[-494.38,25.53,451.87,-.004,-.97,.024,-.24],[-493.18,25.42,449.41,-.002,-.969,.008,-.245],[-491.91,25.4,446.98,.002,-.969,.002,-.249],[-490.61,25.41,444.57,.002,-.968,0,-.252],[-489.28,25.43,442.14,.002,-.967,0,-.256],[-487.92,25.45,439.7,.002,-.966,0,-.259],[-486.52,25.45,437.24,.002,-.965,-.001,-.262],[-485.09,25.46,434.75,.002,-.964,-.001,-.265],[-483.63,25.46,432.24,.002,-.963,-.001,-.268],[-482.14,25.46,429.72,.002,-.963,-.001,-.27],[-480.63,25.45,427.2,.002,-.962,-.001,-.273],[-479.1,25.45,424.68,.002,-.961,0,-.275],[-477.56,25.45,422.17,.002,-.961,0,-.277],[-476.01,25.45,419.67,.001,-.96,.001,-.279],[-474.45,25.45,417.17,.001,-.96,0,-.281],[-472.87,25.45,414.67,.001,-.96,0,-.282],[-471.29,25.45,412.18,.001,-.959,0,-.282],[-469.7,25.45,409.69,.001,-.959,0,-.283],[-468.11,25.45,407.19,0,-.959,0,-.283],[-466.51,25.45,404.7,0,-.959,0,-.282],[-464.92,25.45,402.2,0,-.96,0,-.282],[-463.32,25.45,399.71,0,-.96,0,-.281],[-461.72,25.45,397.2,0,-.96,0,-.28],[-460.13,25.45,394.7,-.001,-.96,0,-.279],[-458.53,25.45,392.19,-.001,-.961,0,-.278],[-456.94,25.45,389.67,-.001,-.961,0,-.277],[-455.36,25.45,387.15,-.001,-.961,0,-.275],[-453.77,25.45,384.63,-.001,-.962,0,-.275],[-452.19,25.45,382.1,-.001,-.962,-.001,-.274],[-450.62,25.46,379.57,0,-.962,-.004,-.273],[-449.04,25.49,377.03,.001,-.962,-.006,-.272],[-447.47,25.53,374.49,.002,-.962,-.009,-.272],[-445.9,25.59,371.94,.002,-.962,-.011,-.272],[-444.33,25.67,369.39,.003,-.962,-.014,-.272],[-442.76,25.77,366.85,.004,-.962,-.016,-.272],[-441.19,25.88,364.3,.005,-.962,-.019,-.272],[-439.62,26,361.75,.005,-.962,-.021,-.272],[-438.05,26.15,359.2,.006,-.962,-.024,-.273],[-436.48,26.3,356.65,.007,-.962,-.026,-.273],[-434.91,26.48,354.1,.007,-.961,-.029,-.274],[-433.33,26.66,351.56,.008,-.961,-.031,-.275],[-431.75,26.86,349.02,.008,-.961,-.031,-.275],[-430.16,27.04,346.47,.005,-.961,-.021,-.276],[-428.58,27.19,343.93,.002,-.961,-.012,-.276],[-427.01,27.31,341.4,0,-.961,-.004,-.277],[-425.43,27.41,338.86,-.003,-.961,.005,-.277],[-423.85,27.47,336.33,-.005,-.961,.014,-.278],[-422.28,27.51,333.8,-.008,-.96,.022,-.278],[-420.71,27.52,331.27,-.01,-.96,.03,-.278],[-419.13,27.51,328.75,-.013,-.96,.039,-.279],[-417.56,27.46,326.23,-.015,-.959,.047,-.279],[-416,27.39,323.71,-.017,-.959,.055,-.279],[-414.43,27.29,321.19,-.02,-.958,.062,-.279],[-412.87,27.16,318.68,-.022,-.957,.07,-.279],[-411.3,27.01,316.16,-.024,-.957,.077,-.28],[-409.74,26.83,313.66,-.026,-.956,.084,-.28],[-408.18,26.62,311.15,-.028,-.955,.091,-.28],[-406.62,26.38,308.64,-.03,-.955,.098,-.28],[-405.06,26.11,306.14,-.032,-.954,.104,-.279],[-403.51,25.82,303.64,-.034,-.953,.11,-.279],[-401.96,25.5,301.15,-.035,-.953,.116,-.279],[-400.4,25.15,298.65,-.037,-.952,.122,-.279],[-398.85,24.78,296.16,-.039,-.951,.127,-.279],[-397.3,24.37,293.67,-.04,-.95,.132,-.279],[-395.76,23.94,291.18,-.041,-.95,.137,-.279],[-394.21,23.49,288.7,-.043,-.949,.141,-.279],[-392.66,23,286.22,-.044,-.948,.145,-.278],[-391.12,22.49,283.74,-.045,-.948,.149,-.278],[-389.58,21.95,281.26,-.046,-.947,.153,-.278],[-388.04,21.39,278.79,-.047,-.947,.156,-.278],[-386.5,20.79,276.31,-.048,-.946,.159,-.278],[-384.96,20.2,273.84,-.035,-.948,.152,-.278],[-383.42,19.82,271.36,-.002,-.958,.05,-.283],[-381.89,19.63,268.86,-.004,-.962,.015,-.272],[-380.4,19.54,266.32,-.008,-.966,.016,-.257],[-378.94,19.45,263.76,-.009,-.97,.016,-.243],[-377.54,19.36,261.17,-.01,-.973,.015,-.23],[-376.17,19.28,258.56,-.01,-.975,.013,-.22],[-374.85,19.19,255.92,-.01,-.977,.012,-.212],[-373.57,19.12,253.26,-.009,-.978,.01,-.207],[-372.32,19.05,250.59,-.008,-.979,.009,-.203],[-371.1,19,247.9,-.007,-.979,.008,-.201],[-369.89,18.95,245.2,-.005,-.98,.006,-.2],[-368.7,18.91,242.49,-.004,-.98,.005,-.2],[-367.52,18.88,239.77,-.003,-.98,.004,-.2],[-366.34,18.86,237.05,-.002,-.98,.003,-.199],[-365.17,18.85,234.32,-.002,-.98,.001,-.199],[-364.01,18.84,231.59,-.001,-.98,0,-.198],[-362.85,18.84,228.85,-.001,-.981,0,-.196],[-361.7,18.85,226.1,-.001,-.981,0,-.193],[-360.57,18.85,223.35,-.002,-.982,0,-.19],[-359.45,18.85,220.58,-.002,-.983,0,-.185],[-358.36,18.85,217.81,-.003,-.984,-.001,-.18],[-357.29,18.85,215.02,-.004,-.985,-.001,-.173],[-356.26,18.85,212.22,-.004,-.986,0,-.165],[-355.26,18.84,209.4,-.005,-.988,.003,-.155],[-354.31,18.81,206.57,-.004,-.989,.011,-.145],[-353.38,18.73,203.73,.001,-.991,.02,-.136],[-352.45,18.6,200.89,.009,-.991,.026,-.13],[-351.53,18.44,198.04,.021,-.991,.027,-.126],[-350.67,18.27,195.18,.029,-.992,.021,-.12],[-349.9,18.16,192.28,.032,-.994,.012,-.109],[-349.23,18.11,189.37,.037,-.995,.008,-.096],[-348.64,18.12,186.43,.038,-.996,.007,-.082],[-348.13,18.13,183.48,.038,-.997,.005,-.068],[-347.69,18.13,180.52,.037,-.998,.004,-.053],[-347.32,18.13,177.55,.036,-.999,.003,-.039],[-347.03,18.14,174.57,.035,-.999,.001,-.026],[-346.81,18.15,171.59,.035,-.999,0,-.013],[-346.67,18.17,168.6,.035,-.999,-.002,-.002],[-346.6,18.19,165.61,.035,-.999,-.003,.01],[-346.61,18.22,162.62,.035,-.999,-.005,.021],[-346.69,18.26,159.63,.034,-.999,-.011,.032],[-346.84,18.34,156.65,.028,-.999,-.02,.042],[-347.06,18.46,153.67,.021,-.998,-.023,.05],[-347.34,18.62,150.7,.012,-.998,-.021,.059],[-347.66,18.75,147.73,.004,-.998,-.015,.068],[-348.01,18.85,144.77,-.001,-.997,-.007,.077],[-348.36,18.89,141.8,-.004,-.997,-.002,.083],[-348.73,18.89,138.83,-.004,-.996,0,.087],[-349.12,18.88,135.86,-.005,-.996,0,.092],[-349.56,18.86,132.9,-.006,-.995,0,.097],[-350.05,18.85,129.95,-.006,-.995,.001,.1],[-350.58,18.85,127,-.006,-.995,.001,.103],[-351.14,18.85,124.06,-.005,-.994,.001,.106],[-351.73,18.85,121.12,-.004,-.994,0,.109],[-352.33,18.85,118.18,-.003,-.994,0,.111],[-352.96,18.85,115.25,-.002,-.994,0,.112],[-353.6,18.85,112.31,-.002,-.994,0,.113],[-354.25,18.85,109.38,-.002,-.993,0,.114],[-354.91,18.85,106.45,-.002,-.993,0,.115],[-355.58,18.85,103.51,-.001,-.993,0,.116],[-356.26,18.85,100.58,-.001,-.993,0,.116],[-356.95,18.85,97.64,-.001,-.993,0,.117],[-357.64,18.85,94.7,-.001,-.993,0,.118],[-358.33,18.85,91.77,-.001,-.993,0,.118],[-359.04,18.85,88.83,-.001,-.993,0,.118],[-359.74,18.85,85.89,-.001,-.993,0,.119],[-360.45,18.85,82.94,-.001,-.993,0,.12],[-361.17,18.85,80,-.001,-.993,0,.12],[-361.89,18.85,77.06,-.001,-.993,0,.121],[-362.61,18.85,74.11,-.001,-.992,0,.122],[-363.35,18.85,71.17,-.001,-.992,0,.124],[-364.1,18.85,68.22,-.002,-.992,-.001,.129],[-364.91,18.85,65.29,-.006,-.99,-.004,.14],[-365.78,18.88,62.38,-.009,-.988,-.012,.151],[-366.7,18.98,59.48,-.007,-.987,-.025,.159],[-367.67,19.2,56.6,-.008,-.985,-.042,.165],[-368.66,19.53,53.74,-.012,-.984,-.062,.169],[-369.66,20,50.91,-.016,-.981,-.086,.171],[-370.66,20.63,48.1,-.021,-.978,-.115,.171],[-371.65,21.45,45.34,-.027,-.974,-.147,.17],[-372.62,22.48,42.64,-.033,-.968,-.183,.168],[-373.54,23.73,40.02,-.041,-.96,-.222,.165],[-374.42,25.21,37.52,-.05,-.949,-.266,.161],[-375.22,26.94,35.15,-.059,-.935,-.312,.156],[-375.94,28.92,32.97,-.069,-.918,-.361,.15],[-376.57,31.14,31,-.08,-.896,-.412,.144],[-377.08,33.57,29.28,-.091,-.872,-.462,.137],[-377.48,36.19,27.83,-.102,-.844,-.51,.13],[-377.76,38.95,26.66,-.113,-.814,-.556,.123],[-377.9,41.82,25.78,-.125,-.782,-.6,.115],[-377.91,44.77,25.21,-.135,-.747,-.643,.106],[-377.79,47.74,24.94,-.146,-.709,-.682,.098],[-377.52,50.71,24.98,-.156,-.67,-.72,.089],[-377.13,53.64,25.33,-.166,-.629,-.755,.08],[-376.6,56.5,25.97,-.176,-.586,-.788,.071],[-375.95,59.23,26.89,-.186,-.542,-.817,.063],[-375.18,61.83,28.08,-.196,-.496,-.844,.056],[-374.3,64.25,29.53,-.206,-.448,-.869,.05],[-373.31,66.47,31.19,-.215,-.398,-.891,.045],[-372.24,68.46,33.07,-.222,-.347,-.91,.039],[-371.08,70.21,35.13,-.229,-.295,-.927,.033],[-369.85,71.69,37.34,-.234,-.243,-.941,.026],[-368.56,72.88,39.69,-.239,-.19,-.952,.02],[-367.22,73.78,42.14,-.243,-.136,-.96,.014],[-365.85,74.38,44.66,-.246,-.082,-.966,.008],[-364.45,74.66,47.22,-.248,-.028,-.968,.003],[-363.04,74.63,49.79,-.248,.026,-.968,-.003],[-361.63,74.28,52.35,-.248,.08,-.965,-.008],[-360.24,73.62,54.85,-.247,.134,-.959,-.013],[-358.87,72.65,57.28,-.245,.188,-.951,-.019],[-357.54,71.38,59.59,-.242,.241,-.939,-.024],[-356.27,69.83,61.76,-.238,.294,-.925,-.029],[-355.06,68.01,63.77,-.233,.346,-.908,-.035],[-353.92,65.94,65.58,-.227,.397,-.888,-.04],[-352.86,63.65,67.18,-.22,.447,-.866,-.046],[-351.9,61.15,68.53,-.213,.496,-.84,-.051],[-351.05,58.48,69.61,-.204,.543,-.812,-.057],[-350.31,55.67,70.42,-.194,.589,-.782,-.063],[-349.69,52.75,70.93,-.184,.633,-.748,-.069],[-349.2,49.75,71.13,-.173,.676,-.713,-.075],[-348.83,46.72,71.02,-.162,.716,-.674,-.082],[-348.6,43.7,70.58,-.15,.754,-.633,-.088],[-348.51,40.71,69.83,-.137,.79,-.59,-.094],[-348.55,37.82,68.76,-.123,.823,-.545,-.101],[-348.72,35.05,67.38,-.109,.854,-.498,-.107],[-349.02,32.44,65.72,-.096,.881,-.449,-.113],[-349.44,30.03,63.77,-.084,.905,-.398,-.12],[-349.97,27.86,61.58,-.072,.927,-.347,-.126],[-350.6,25.95,59.17,-.061,.944,-.297,-.132],[-351.32,24.3,56.59,-.051,.957,-.25,-.137],[-352.1,22.91,53.87,-.042,.967,-.207,-.142],[-352.94,21.77,51.05,-.034,.974,-.168,-.146],[-353.83,20.84,48.15,-.026,.98,-.132,-.149],[-354.75,20.13,45.21,-.02,.983,-.101,-.151],[-355.69,19.6,42.22,-.014,.985,-.073,-.153],[-356.65,19.23,39.22,-.01,.987,-.051,-.155],[-357.62,18.98,36.2,-.006,.987,-.032,-.156],[-358.61,18.84,33.18,-.003,.987,-.018,-.157],[-359.59,18.78,30.15,-.001,.988,-.008,-.157],[-360.58,18.77,27.12,0,.988,-.003,-.157],[-361.57,18.8,24.09,0,.988,-.001,-.156],[-362.55,18.83,21.05,0,.988,0,-.154],[-363.51,18.84,18,-.001,.989,0,-.15],[-364.47,18.85,14.95,-.001,.989,0,-.147],[-365.42,18.85,11.9,-.001,.989,0,-.145],[-366.36,18.85,8.84,-.001,.99,0,-.144],[-367.29,18.85,5.78,-.001,.99,0,-.144],[-368.22,18.85,2.71,0,.989,0,-.145],[-369.16,18.85,-.36,0,.989,0,-.147],[-370.1,18.85,-3.42,.001,.989,0,-.149],[-371.05,18.85,-6.49,.001,.988,0,-.152],[-372.01,18.85,-9.56,.001,.988,0,-.154],[-372.98,18.85,-12.62,.001,.988,0,-.156],[-373.96,18.85,-15.69,.001,.988,0,-.158],[-374.95,18.85,-18.75,.001,.987,0,-.159],[-375.95,18.85,-21.82,.001,.987,0,-.159],[-376.94,18.85,-24.88,.001,.987,0,-.158],[-377.94,18.85,-27.95,0,.988,0,-.156],[-378.92,18.85,-31.02,-.001,.988,0,-.152],[-379.85,18.85,-34.04,-.003,.99,-.001,-.141],[-380.72,18.85,-37.04,-.005,.992,-.002,-.123],[-381.54,18.85,-40.05,-.005,.995,-.002,-.102],[-382.28,18.85,-43.06,-.006,.997,-.002,-.078],[-382.93,18.84,-46.1,-.005,.999,-.002,-.052],[-383.48,18.82,-49.15,-.004,1,-.003,-.026],[-383.92,18.8,-52.21,-.002,1,-.005,0],[-384.26,18.76,-55.29,.002,1,-.007,.025],[-384.49,18.72,-58.36,.006,.999,-.009,.048],[-384.61,18.68,-61.44,.01,.997,-.01,.07],[-384.63,18.63,-64.51,.013,.996,-.011,.09],[-384.52,18.57,-67.57,.016,.994,-.01,.108],[-384.3,18.52,-70.62,.018,.992,-.009,.126],[-383.93,18.48,-73.64,.019,.989,-.007,.144],[-383.4,18.45,-76.63,.019,.986,-.006,.163],[-382.73,18.42,-79.58,.019,.983,-.005,.183],[-381.91,18.4,-82.49,.02,.979,-.004,.203],[-380.95,18.38,-85.35,.02,.974,-.003,.224],[-379.87,18.35,-88.16,.021,.969,-.002,.245],[-378.68,18.33,-90.91,.021,.963,-.002,.267],[-377.36,18.31,-93.6,.021,.957,-.001,.289],[-375.93,18.29,-96.22,.021,.95,0,.31],[-374.38,18.27,-98.77,.021,.943,.001,.332],[-372.72,18.26,-101.24,.02,.935,.001,.353],[-370.95,18.25,-103.63,.02,.927,.002,.374],[-369.08,18.23,-105.93,.02,.919,.003,.395],[-367.11,18.22,-108.14,.02,.91,.004,.415],[-365.04,18.21,-110.25,.02,.901,.004,.434],[-362.89,18.21,-112.26,.02,.893,.005,.45],[-360.66,18.2,-114.18,.02,.886,.007,.463],[-358.35,18.2,-116.01,.021,.88,.008,.474],[-355.99,18.2,-117.76,.021,.874,.01,.485],[-353.57,18.21,-119.43,.022,.868,.012,.496],[-351.11,18.22,-121.03,.022,.861,.013,.508],[-348.59,18.24,-122.54,.021,.851,.014,.524],[-346.03,18.26,-123.96,.019,.84,.015,.542],[-343.41,18.29,-125.28,.015,.827,.016,.561],[-340.74,18.33,-126.47,.011,.813,.017,.583],[-338.02,18.39,-127.53,.007,.797,.016,.604],[-335.25,18.46,-128.45,.004,.78,.015,.625],[-332.45,18.54,-129.24,.001,.764,.013,.645],[-329.63,18.61,-129.93,-.002,.751,.011,.66],[-326.79,18.68,-130.53,-.004,.741,.008,.671],[-323.93,18.74,-131.04,-.005,.734,.006,.679],[-321.07,18.78,-131.48,-.006,.728,.003,.686],[-318.19,18.81,-131.84,-.007,.723,0,.691],[-315.31,18.83,-132.15,-.006,.72,-.001,.694],[-312.42,18.85,-132.41,-.005,.722,-.002,.691],[-309.53,18.85,-132.66,-.003,.729,-.002,.685],[-306.63,18.85,-132.91,-.001,.738,0,.675],[-303.74,18.85,-133.19,.002,.747,.001,.664],[-300.85,18.83,-133.51,.007,.756,-.001,.655],[-297.96,18.79,-133.87,.014,.763,-.006,.646],[-295.07,18.7,-134.24,.021,.769,-.011,.639],[-292.18,18.57,-134.62,.029,.773,-.017,.634],[-289.29,18.4,-135,.032,.775,-.018,.631],[-286.41,18.2,-135.38,.033,.778,-.017,.627],[-283.53,17.97,-135.77,.033,.78,-.016,.624],[-280.65,17.72,-136.15,.034,.783,-.016,.621],[-277.77,17.43,-136.53,.035,.785,-.015,.618],[-274.9,17.12,-136.9,.035,.788,-.014,.615],[-272.03,16.79,-137.28,.035,.79,-.013,.612],[-269.16,16.42,-137.66,.036,.792,-.013,.609],[-266.29,16.03,-138.04,.036,.794,-.012,.606],[-263.43,15.61,-138.42,.036,.796,-.011,.604],[-260.57,15.16,-138.8,.036,.797,-.01,.602],[-257.72,14.7,-139.17,.033,.798,-.012,.602],[-254.85,14.5,-139.58,.015,.78,-.011,.625],[-251.98,14.43,-140.02,.009,.759,-.006,.651],[-249.11,14.41,-140.43,.003,.752,-.003,.659],[-246.23,14.41,-140.83,0,.751,-.001,.66],[-243.34,14.42,-141.23,.003,.753,-.005,.658],[-240.46,14.39,-141.64,.005,.755,-.017,.655],[-237.57,14.31,-142.06,0,.758,-.029,.652],[-234.69,14.2,-142.48,-.014,.759,-.029,.65],[-231.8,14.11,-142.94,-.022,.766,-.022,.642],[-228.93,14.06,-143.47,-.022,.775,-.019,.631],[-226.07,14.07,-144.07,-.022,.784,-.017,.62],[-223.23,14.1,-144.76,-.023,.794,-.016,.607],[-220.41,14.13,-145.51,-.023,.804,-.015,.594],[-217.6,14.15,-146.33,-.024,.813,-.014,.581],[-214.82,14.18,-147.23,-.024,.822,-.012,.57],[-212.07,14.22,-148.19,-.025,.828,-.005,.561],[-209.34,14.29,-149.21,-.021,.831,.004,.555],[-206.62,14.38,-150.28,-.01,.833,.006,.553],[-203.91,14.45,-151.37,-.002,.834,.003,.551],[-201.2,14.47,-152.46,.001,.835,.001,.55],[-198.48,14.48,-153.55,.002,.833,.002,.553],[-195.76,14.46,-154.62,.01,.829,.003,.56],[-193.03,14.43,-155.68,.02,.822,.004,.569],[-190.28,14.38,-156.69,.026,.815,.008,.579],[-187.51,14.32,-157.66,.025,.806,.011,.592],[-184.72,14.28,-158.55,.024,.797,.012,.604],[-181.91,14.25,-159.37,.023,.788,.013,.616],[-179.07,14.24,-160.1,.023,.778,.014,.628],[-176.22,14.23,-160.75,.022,.768,.015,.64],[-173.34,14.22,-161.33,.022,.758,.015,.652],[-170.46,14.22,-161.82,.021,.748,.016,.663],[-167.56,14.23,-162.23,.016,.739,.019,.673],[-164.66,14.26,-162.56,.005,.732,.02,.681],[-161.75,14.34,-162.82,-.003,.726,.014,.688],[-158.83,14.42,-163.02,-.004,.72,.004,.694],[-155.91,14.46,-163.18,-.003,.713,-.002,.701],[-152.99,14.47,-163.31,-.003,.707,-.003,.707],[-150.06,14.47,-163.41,-.003,.701,-.003,.713],[-147.14,14.46,-163.46,-.004,.696,-.004,.718],[-144.21,14.46,-163.46,-.004,.691,-.005,.723],[-141.28,14.45,-163.41,-.004,.687,-.005,.727],[-138.36,14.45,-163.31,-.004,.683,-.004,.731],[-135.43,14.45,-163.17,-.004,.678,-.004,.735],[-132.51,14.45,-162.99,-.003,.674,-.004,.739],[-129.59,14.45,-162.77,-.003,.669,-.004,.743],[-126.67,14.45,-162.52,-.003,.664,-.004,.748],[-123.75,14.45,-162.22,-.003,.659,-.004,.752],[-120.84,14.45,-161.88,-.002,.654,-.004,.757],[-117.92,14.43,-161.5,.001,.648,-.005,.761],[-115.02,14.4,-161.08,.006,.643,-.005,.766],[-112.12,14.34,-160.63,.014,.636,-.005,.771],[-109.22,14.25,-160.14,.023,.63,-.003,.776],[-106.32,14.12,-159.64,.034,.625,0,.78],[-103.43,13.95,-159.11,.046,.619,.004,.784],[-100.54,13.74,-158.57,.059,.614,.01,.787],[-97.65,13.49,-158,.072,.61,.018,.789],[-94.77,13.21,-157.41,.085,.605,.027,.791],[-91.9,12.91,-156.79,.096,.602,.037,.792],[-89.03,12.59,-156.12,.105,.599,.05,.793],[-86.17,12.29,-155.4,.111,.595,.064,.793],[-83.31,12,-154.64,.115,.591,.079,.794],[-80.46,11.75,-153.83,.115,.586,.094,.797],[-77.62,11.55,-152.97,.113,.579,.107,.8],[-74.79,11.41,-152.04,.107,.571,.118,.805],[-71.98,11.34,-151.05,.101,.563,.126,.81],[-69.19,11.31,-149.99,.096,.554,.131,.816],[-66.42,11.31,-148.87,.092,.544,.133,.823],[-63.67,11.32,-147.68,.089,.533,.135,.83],[-60.96,11.33,-146.42,.086,.522,.136,.838],[-58.28,11.35,-145.09,.083,.509,.136,.846],[-55.64,11.36,-143.69,.08,.495,.137,.854],[-53.04,11.38,-142.2,.077,.481,.138,.862],[-50.5,11.4,-140.64,.075,.467,.139,.87],[-48,11.42,-138.98,.073,.452,.14,.878],[-45.57,11.44,-137.25,.071,.436,.141,.886],[-43.19,11.46,-135.44,.069,.421,.142,.893],[-40.88,11.47,-133.55,.066,.405,.143,.901],[-38.63,11.49,-131.58,.064,.389,.144,.908],[-36.46,11.5,-129.53,.062,.373,.145,.914],[-34.36,11.51,-127.41,.06,.357,.145,.921],[-32.33,11.52,-125.22,.058,.341,.146,.927],[-30.39,11.53,-122.96,.055,.325,.147,.932],[-28.52,11.53,-120.64,.053,.309,.148,.938],[-26.73,11.54,-118.26,.051,.293,.149,.943],[-25.02,11.54,-115.82,.048,.278,.15,.948],[-23.4,11.54,-113.32,.046,.262,.151,.952],[-21.86,11.54,-110.77,.044,.246,.151,.956],[-20.4,11.54,-108.17,.041,.23,.152,.96],[-19.04,11.54,-105.53,.039,.214,.153,.964],[-17.76,11.54,-102.84,.036,.199,.154,.967],[-16.57,11.54,-100.11,.034,.183,.154,.97],[-15.46,11.54,-97.35,.031,.168,.155,.973],[-14.45,11.54,-94.56,.026,.154,.156,.975],[-13.51,11.57,-91.73,.017,.141,.156,.977],[-12.66,11.63,-88.88,.007,.13,.156,.979],[-11.89,11.76,-86.01,-.004,.122,.152,.981],[-11.19,11.94,-83.12,-.015,.114,.144,.983],[-10.54,12.17,-80.23,-.025,.107,.133,.985],[-9.94,12.44,-77.33,-.033,.101,.121,.987],[-9.38,12.73,-74.42,-.037,.095,.106,.989],[-8.84,13.03,-71.51,-.039,.09,.091,.991],[-8.33,13.32,-68.59,-.039,.084,.075,.993],[-7.84,13.6,-65.67,-.037,.079,.059,.994],[-7.36,13.84,-62.74,-.033,.074,.045,.996],[-6.9,14.05,-59.81,-.028,.069,.032,.997],[-6.45,14.21,-56.88,-.022,.065,.021,.997],[-6.01,14.34,-53.94,-.016,.06,.013,.998],[-5.58,14.42,-50.99,-.011,.056,.006,.998],[-5.17,14.47,-48.04,-.006,.051,.002,.999],[-4.77,14.48,-45.09,-.003,.048,-.001,.999],[-4.4,14.48,-42.13,-.001,.046,-.003,.999],[-4.05,14.46,-39.17,0,.045,-.003,.999],[-3.73,14.45,-36.21,0,.045,-.003,.999],[-3.42,14.45,-33.24,0,.045,-.002,.999],[-3.13,14.45,-30.26,0,.044,-.002,.999],[-2.84,14.45,-27.29,0,.043,-.001,.999],[-2.57,14.45,-24.31,0,.042,-.001,.999],[-2.3,14.45,-21.33,0,.041,-.001,.999],[-2.05,14.45,-18.34,0,.038,-.001,.999],[-1.81,14.45,-15.35,0,.035,-.002,.999],[-1.59,14.45,-12.36,0,.031,-.002,1],[-1.39,14.45,-9.36,0,.027,-.002,1],[-1.22,14.45,-6.36,0,.022,-.002,1],[-1.07,14.45,-3.37,0,.018,-.003,1],[-.94,14.45,-.4,.001,.013,-.003,1]]};var ae=i=>document.querySelector(i),Lr=matchMedia("(pointer: coarse)").matches,wc=(i,t)=>{try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}},Fs=(i,t)=>{try{localStorage.setItem(i,JSON.stringify(t))}catch{}},fn=i=>i==null?"--.--":i.toFixed(2),Ni=i=>i.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),S0=["#d4001c","#0a4dff","#ffc000","#12b83a","#7a1fe0","#ff5a00","#00b8c4","#f0308c"],b0=["#ff4a5e","#5a90ff","#ffc933","#3ddc64","#b07aff","#ff8a3d","#2fe0ea","#ff6fb4"],an=(i,t,e)=>i<t?t:i>e?e:i,Va=(i,t,e)=>i+(t-i)*e,Ae=Object.assign({names:["Jugador 1","Jugador 2"],fuel:120,quality:"auto"},wc("ca.cfg",null)||(i=>i?{names:i.names,fuel:i.fuel}:{})(wc("ul.cfg",null))),An=Wf(),T0="ca.record."+(()=>{let i=7;for(let t of JSON.stringify([Jh,yt]))i=i*31+t.charCodeAt(0)|0;return(i>>>0).toString(36)})(),pn=wc(T0,null),Su=()=>pn||ns,mn=new tc({canvas:ae("#c"),antialias:!0,powerPreference:"high-performance"});mn.toneMapping=ys;mn.toneMappingExposure=1.05;mn.shadowMap.enabled=!0;mn.shadowMap.type=xs;var wu=s0(mn,An),Dr=wu.scene,ke=new en(70,1,.5,6e3),Ar=c0();Dr.add(Ar.root);var ss=h0();ss.root.visible=!1;Dr.add(ss.root);var Kn=u0(Dr),Jx={uniforms:{tDiffuse:{value:null},amt:{value:0},time:{value:0},boost:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float amt,time,boost;varying vec2 v;
  float h(float n){return fract(sin(n*91.3458)*47453.5453);}
  void main(){vec2 d=v-vec2(.5,.46);float r=length(d);float k=amt*smoothstep(.16,.72,r)*.055;
  vec3 c=vec3(0.);for(int i=0;i<10;i++){float s=1.-k*float(i)/9.;c+=texture2D(tDiffuse,vec2(.5,.46)+d*s).rgb;}c/=10.;
  float a=atan(d.y,d.x)*38.;float id=floor(a);float line=step(.86,h(id+floor(time*18.)))*smoothstep(.5,.0,abs(fract(a)-.5))*smoothstep(.3,.66,r);
  c+=vec3(.7,.85,1.)*line*boost*.55;c*=1.-.32*smoothstep(.38,.85,r);gl_FragColor=vec4(c,1.);}`},dn,m0,Wa,Fn=0,rs=1,Kx={ultra:3,alta:2,baja:0};function Rr(i){Fn=i??(Ae.quality==="auto"?wc("ca.nivel",Lr?2:3):Kx[Ae.quality]??2);let t=Math.min(devicePixelRatio||1,[1.25,1.4,1.7,2][Fn])*rs;mn.setPixelRatio(t);let e=[1024,1024,2048,4096][Fn],n=wu.sun.shadow;n.mapSize.x!==e&&(n.mapSize.set(e,e),n.map?.dispose(),n.map=null),dn?.dispose(),dn=null,Fn>0&&(dn=new rc(mn,new Pe(1,1,{type:Oe,samples:Fn>1?4:0})),dn.setPixelRatio(t),dn.addPass(new ac(Dr,ke)),m0=new yr(new Et(256,256),.38,.5,1.1),dn.addPass(m0),Wa=new vr(Jx),dn.addPass(Wa),dn.addPass(new oc)),E0()}var En={t:0,n:0,malo:0};function Qx(i){if(Ae.quality!=="auto"||document.hidden||i<=0||(En.t+=i,En.n++,En.t<1))return;let t=En.n/En.t;En.t=En.n=0,En.malo=t<50?En.malo+1:Math.max(0,En.malo-1),!(En.malo<2)&&(En.malo=0,rs>.8?(rs-=.12,Rr(Fn)):Fn>0?(rs=1,Rr(Fn-1),Fs("ca.nivel",Fn)):rs>.6&&(rs-=.1,Rr(0)))}function E0(){let i=innerWidth,t=innerHeight;mn.setSize(i,t),dn?.setSize(i,t),ke.aspect=i/t,ke.updateProjectionMatrix()}addEventListener("resize",()=>{E0(),Ic(0,1)});var Ut="menu",oe=null,tt=pc(An),bc=0,Au=[],Tc=0,Ns=0,Ru=[],Qe=!1,Ac=0,Rc=-1,gi={steer:0,gas:0,brake:0,digital:!0},g0=[An.length/3,An.length*2/3],Ui={p:new L,q:new Ge},jn={p:new L,q:new Ge},os=i=>{i.p.set(...tt.p),i.q.set(...tt.q)},jx=iu(An,()=>0,.96),tv=Qf(An,ns),_u=0,_0=0;function Fi(i){let t=ae("#over");t.innerHTML=i?`<div class="card">${i}</div>`:"",t.style.display=i?"flex":"none",Lr&&(ae("#touch").style.display=!i&&oe&&Ut!=="end"?"block":"none"),ae("#time").style.visibility=i?"hidden":"visible",ae("#pop").style.transition=i?"none":"",i&&(ae("#pop").className=""),t.className=i&&(Ut==="ready"||Ut==="end")?"lado":"",Qn=0,setTimeout(()=>Pr(!1),0)}var Cc=i=>{ae("#hud").style.display=i?"block":"none",i||(ae("#touch").style.display="none")};function Cr(){Ut="menu",oe=null,Rc=-1,Cc(!1),Qe=!1,es(null),D0();let i=(t,e,n)=>`<button class="nav opt ${Ae[t]===e?"on":""}" data-k="${t}" data-v="${e}">${n}</button>`;Fi(`<h1>CARRE<b>RITAS</b></h1>
  <p class="sub">Un circuito, un mando. Gana la vuelta m\xE1s r\xE1pida antes de quedarte sin gasolina.</p>
  <p class="sub" id="turn">\u{1F4F1}\u21BB Gira el m\xF3vil para jugar en horizontal</p>
  <div class="dos"><div><label>Pilotos (${Ae.names.length})</label>
  <div id="names">${Ae.names.map((t,e)=>`<input class="nav" maxlength="12" value="${Ni(t)}" data-i="${e}" style="border-color:${b0[e%8]}">`).join("")}</div>
  <div class="row"><button class="nav" data-a="minus">\u2212 piloto</button><button class="nav" data-a="plus">+ piloto</button></div></div>
  <div><label>Dep\xF3sito de cada uno</label><div class="row">${i("fuel",60,"1 min")}${i("fuel",120,"2 min")}${i("fuel",180,"3 min")}${i("fuel",300,"5 min")}</div>
  <label>Gr\xE1ficos</label><div class="row">${i("quality","auto","Auto")}${i("quality","ultra","Ultra")}${i("quality","alta","Altos")}${i("quality","baja","Ligeros")}</div></div></div>
  <button class="nav big" data-a="start">\u25B6 CORRER</button>
  <div class="pie"><p class="sub">${pn?`\u{1F3C6} R\xE9cord: <b>${fn(pn.t)} s</b> (${Ni(pn.name)})`:`Todav\xEDa no hay r\xE9cord. La casa hace <b>${fn(ns.t)} s</b>`}</p>
  <button class="nav" data-a="ayuda">\u{1F3AE} C\xF3mo se conduce</button></div>
  ${bu?'<p class="sub">Aqu\xED dentro el navegador no deja usar el mando. En la p\xE1gina web s\xED se podr\xE1.</p>':""}`)}function ev(){Fi(`<h2 style="font-size:28px">C\xF3mo se conduce</h2>
  <ul class="lista"><li><b>Derrapar:</b> en las curvas cerradas, gira y da un toque corto de freno <b>sin soltar el gas</b>. El derrape se mantiene solo: si giras m\xE1s, la curva se cierra, pero pierdes velocidad.</li>
  <li><b>Salir del derrape:</b> da un golpe de volante hacia el otro lado. Si no tocas nada, se va cerrando poco a poco.</li>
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
  <p class="help">Coche: adaptado de <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">\xABCar Concept\xBB</a> de Eric Chadwick (Darmstadt Graphics Group), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, sobre un modelo libre de Unity Fan; pintura y kit de carreras propios.${hu||""}</p>`)}function nv(){Tr(),Rc=-1,oe={players:Ae.names.map((i,t)=>({name:i.trim()||`Jugador ${t+1}`,color:b0[t%8],num:t+1,fuel:Ae.fuel,best:null,tries:0,laps:0})),cur:-1},w0()}function w0(){let i=oe.players.length;for(let t=1;t<=i;t++){let e=(oe.cur+t)%i;if(oe.players[e].fuel>0)return oe.cur=e,e===Rc?(Cu(),A0(),Cc(!0),$a(),C0(1.6)):R0()}iv()}function Cu(){tt=pc(An),Au=[],Tc=0,Ns=0,Ru=[],os(jn),os(Ui),Ya=!0,Kn.limpia(),Eu=0}var A0=()=>{let i=oe.players[oe.cur];Ar.viste(S0[(i.num-1)%8],i.num)};function R0(){Ut="ready",Cu(),A0(),Cc(!0),$a(),Rc=oe.cur;let i=oe.players[oe.cur],t=[...oe.players].filter(e=>e.best!=null).sort((e,n)=>e.best-n.best)[0];Fi(`<p class="sub">${oe.players.length>1?"Pasa el mando a":"Al volante"}</p><h2 style="color:${i.color}">${Ni(i.name)}</h2>
  <p>\u26FD Te quedan <b>${i.fuel.toFixed(1)} s</b> de gasolina</p>
  <p class="sub">${t?`A batir: <b>${fn(t.best)} s</b> de ${Ni(t.name)}`:pn?`R\xE9cord: <b>${fn(pn.t)} s</b> de ${Ni(pn.name)}`:`Nadie ha marcado tiempo todav\xEDa. El coche transparente es el de la casa: <b>${fn(ns.t)} s</b>`}</p>
  ${i.tries?"":`<p class="truco">En las curvas con flechas amarillas, gira y da un toque corto de ${Lr?"FRENO":qa?"L2":"\u2193"} para derrapar, sin soltar el gas. Contravolante para salir.</p>`}
  <button class="nav big" data-a="go">${qa?"\u2715 ":""}SALIR</button>`)}function C0(i=3){Tr(),Ut="count",bc=i,Fi(""),Li(440,.2),ae("#count").textContent=Math.ceil(i)}function Us(i,t="#fff",e=1600){let n=ae("#pop");n.textContent=i,n.style.color=t,n.className="",n.offsetWidth,n.className="show",clearTimeout(Us.t),Us.t=setTimeout(()=>n.className="",e)}function Ir(i){let t=oe.players[oe.cur];t.tries++;let e,n="";if(es(null),i==="lap"){let r=Math.round(tt.t*100)/100;t.laps++;let a=t.best,o=a==null||r<a;o&&(t.best=r),e=`<h2>${fn(r)} s</h2>`,n=o?a==null?"Tu primera vuelta":`Bajas ${(a-r).toFixed(2)} s`:`Tu mejor sigue en ${fn(t.best)} s`,(!pn||r<pn.t)&&(pn={t:r,name:t.name,ghost:Au,cp:Ru},Fs(T0,pn),n="\u{1F3C6} \xA1R\xC9CORD DEL CIRCUITO!"),r<ns.t&&(a==null||a>=ns.t)&&(n+="<br>\xA1Has ganado a la casa!"),xc()}else i==="fuel"?(t.fuel=0,e="<h2>\u26FD Sin gasolina</h2>",n="La vuelta a medias no cuenta",Li(160,.6,"sawtooth",.25)):(e="<h2>Intento abandonado</h2>",n="La gasolina gastada no vuelve");t.fuel<.5&&(t.fuel=0),Ut="result",Ac=0,$a();let s=[...oe.players].sort((r,a)=>(r.best??1e9)-(a.best??1e9)).map((r,a)=>`<tr><td>${a+1}</td><td style="color:${r.color}">${Ni(r.name)}</td><td>${fn(r.best)}</td><td>${r.fuel>0?"\u26FD "+Math.ceil(r.fuel)+" s":"fuera"}</td></tr>`).join("");Fi(`<p class="sub" style="color:${t.color}">${Ni(t.name)}</p>${e}<p>${n}</p><table>${s}</table><button class="nav big" data-a="next">Siguiente \u25B6</button>`)}function iv(){Ut="end",Cc(!1),Cu();let i=[...oe.players].sort((e,n)=>(e.best??1e9)-(n.best??1e9)),t=i[0];t.best!=null&&(xc(),Ar.viste(S0[(t.num-1)%8],t.num)),Fi(`<p class="sub">Todos sin gasolina</p><h2 style="color:${t.best!=null?t.color:"#fff"}">${t.best!=null?"\u{1F3C6} "+Ni(t.name):"Nadie complet\xF3 la vuelta"}</h2>
  <table>${i.map((e,n)=>`<tr><td>${["\u{1F947}","\u{1F948}","\u{1F949}"][n]||n+1}</td><td style="color:${e.color}">${Ni(e.name)}</td><td>${fn(e.best)}</td><td>${e.laps} de ${e.tries} intentos</td></tr>`).join("")}</table>
  <button class="nav big" data-a="start">Revancha</button><button class="nav" data-a="menu">Men\xFA</button>`)}function Pc(){Ut!=="run"&&Ut!=="count"||(Qe=!0,es(null),Fi('<h2>Pausa</h2><button class="nav big" data-a="resume">Seguir</button><button class="nav" data-a="retry">Abandonar intento</button><button class="nav" data-a="mute">\u{1F50A} Sonido s\xED/no</button><button class="nav" data-a="menu">Salir al men\xFA</button>'))}function Xa(i){Tr(),i==="start"?nv():i==="go"?C0():i==="next"?w0():i==="menu"?Cr():i==="ayuda"?ev():i==="resume"?(Qe=!1,Fi("")):i==="retry"?(Qe=!1,Fi(""),Ut==="run"?Ir("quit"):R0()):i==="mute"?Us(mu()?"Sonido apagado":"Sonido encendido"):i==="plus"&&Ae.names.length<16?(Ae.names.push(`Jugador ${Ae.names.length+1}`),Fs("ca.cfg",Ae),Cr()):i==="minus"&&Ae.names.length>1&&(Ae.names.pop(),Fs("ca.cfg",Ae),Cr())}ae("#over").addEventListener("click",i=>{let t=i.target.closest("button");if(t)if(t.dataset.k){let e=t.dataset.k;Ae[e]=e==="fuel"?+t.dataset.v:t.dataset.v,Fs("ca.cfg",Ae),e==="quality"&&(rs=1,En.malo=0,Ae.quality==="auto"&&Fs("ca.nivel",Lr?2:3),Rr());let n=Qn,s=ae(".card")?.scrollTop;Cr(),ae(".card")&&(ae(".card").scrollTop=s),setTimeout(()=>{Qn=n,Pr(!1,!0)},5)}else Xa(t.dataset.a)});ae("#over").addEventListener("input",i=>{i.target.dataset.i!=null&&(Ae.names[+i.target.dataset.i]=i.target.value,Fs("ca.cfg",Ae))});var Qn=0,P0=()=>[...document.querySelectorAll("#over .nav")];function Pr(i=!0,t){let e=P0();if(e.length){if(e.forEach(n=>n.classList.remove("foc")),!i&&!t){let n=e.findIndex(s=>s.classList.contains("big"));n>=0&&(Qn=n)}Qn=(Qn+e.length)%e.length,qa&&(e[Qn].classList.add("foc"),e[Qn].scrollIntoView({block:"nearest"}))}}var wn={},as={x:0,b:0};addEventListener("keydown",i=>{if(i.target.tagName!=="INPUT"&&(wn[i.code]=1,/Arrow|Space/.test(i.code)&&i.preventDefault(),i.code==="Escape"&&(Qe?Xa("resume"):Pc()),i.code==="KeyR"&&Ut==="run"&&!Qe&&Ir("quit"),(i.code==="Enter"||i.code==="Space")&&!i.repeat)){let t=ae("#over .big");t&&Ut!=="menu"&&!(Ut==="result"&&Ac<.6)&&(i.preventDefault(),Xa(t.dataset.a))}});addEventListener("keyup",i=>wn[i.code]=0);addEventListener("blur",()=>{for(let i in wn)wn[i]=0});document.addEventListener("visibilitychange",()=>{document.hidden&&Pc()});{let i=ae("#vol"),t=ae("#pomo"),e=null,n=a=>{let o=i.getBoundingClientRect(),l=a.clientX-o.left-o.width/2;as.x=Math.abs(l)<8?0:an(Math.sign(l)*(Math.abs(l)-8)/46,-1,1),t.style.transform=`translateX(${an(l,-o.width*.34,o.width*.34)}px)`,i.classList.add("on")},s=a=>{a.pointerId===e&&(e=null,as.x=0,t.style.transform="",i.classList.remove("on"))};i.addEventListener("pointerdown",a=>{a.preventDefault(),e=a.pointerId,i.setPointerCapture(e),Tr(),n(a)}),i.addEventListener("pointermove",a=>{a.pointerId===e&&n(a)});for(let a of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(a,s);let r=ae("#tb");r.addEventListener("pointerdown",a=>{a.preventDefault(),r.setPointerCapture(a.pointerId),as.b=1,r.classList.add("on")});for(let a of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(a,()=>{as.b=0,r.classList.remove("on")})}ae("#tx").addEventListener("click",()=>{Ut==="run"&&Ir("quit")});ae("#tp").addEventListener("click",()=>Pc());document.addEventListener("contextmenu",i=>i.preventDefault());var qa=!1,x0=[],bu=!1;function I0(){if(bu)return null;try{return[...navigator.getGamepads?.()||[]].find(i=>i&&i.connected)||null}catch{return bu=!0,Ut==="menu"&&Cr(),null}}addEventListener("gamepadconnected",()=>{qa=!0,Us("\u{1F3AE} Mando conectado","#8cff2e"),Pr()});function sv(){let i=(wn.ArrowRight||wn.KeyD||0)-(wn.ArrowLeft||wn.KeyA||0),t=!0;as.x&&(i=as.x);let e=wn.ArrowUp||wn.KeyW?1:0,n=wn.ArrowDown||wn.KeyS||wn.Space||as.b?1:0;Lr&&(e=as.b&&tt.vel<4?0:1);let s=I0();if(s){qa=!0;let r=s.axes[0]||0,a=.08,o=c=>s.buttons[c]?s.buttons[c].value:0;Math.abs(r)>a&&(i=Math.sign(r)*Math.pow(Math.min(1,(Math.abs(r)-a)/(.96-a)),1.35),t=!1),o(14)&&(i=-1,t=!0),o(15)&&(i=1,t=!0),i||(t=!1),e=Math.max(e,o(7),o(0)>.5?1:0),n=Math.max(n,o(6),o(2)>.5?1:0,o(1)>.5?1:0);let l=c=>o(c)>.5&&!x0[c];if(ae("#over").style.display==="flex"&&((l(12)||l(14))&&(Qn--,Pr()),(l(13)||l(15))&&(Qn++,Pr()),l(0)&&!(Ut==="result"&&Ac<.8))){Pr();let c=P0()[Qn];c?.tagName==="BUTTON"&&c.click()}l(9)&&(Qe?Xa("resume"):Pc()),l(3)&&Ut==="run"&&!Qe&&Ir("quit"),x0=s.buttons.map(c=>c.value>.5)}gi.steer=an(i,-1,1),gi.gas=Math.min(1,e),gi.brake=Math.min(1,n),gi.digital=t}var Tu=!1,Eu=0,xu=0,rv=!1,v0=!1,Ec=0,vu=1,Ga={steer:0,gas:1,brake:0};function L0(i){if(!Qe)if(Ut==="count"){let t=Math.ceil(bc);bc-=i;let e=Math.ceil(bc);e!==t&&(ae("#count").textContent=e>0?e:"",e>0?Li(440,.2):(Li(880,.5),Ut="run",Us("\xA1YA!","#8cff2e",700)))}else if(Ut==="run"){let t=oe.players[oe.cur];if(Tu&&(Ga=mc(An,tt,jx)),yu(Tu?Ga:gi,i),t.fuel-=i,Tc+=i,Tc>=1/30&&(Tc-=1/30,Au.push([...tt.p,...tt.q].map(e=>Math.round(e*1e3)/1e3))),Ns<g0.length&&tt.sTot>=g0[Ns]){if(Ru.push(Math.round(tt.t*100)/100),Su().cp?.[Ns]!=null){let e=tt.t-Su().cp[Ns];Us((e<=0?"\u2212":"+")+Math.abs(e).toFixed(2),e<=0?"#8cff2e":"#ff4d4d")}else Us(fn(tt.t));Li(700+Ns*120,.12,"triangle",.2),Ns++}tt.done?Ir("lap"):t.fuel<=0&&(t.fuel=0,Ir("fuel"))}else if(Ut==="result"){if(Ac+=i,tt.vel>.5){tt.done=!1;let t=tt.t,e=tt.sTot;tt.sTot=0,yu({...mc(An,tt),gas:0,brake:.35},i),tt.t=t,tt.sTot=e}}else Ut==="menu"&&(Ga=tv(tt),yu(Ga,i),tt.done&&D0())}function yu(i,t){let e=tt.fell;tt.recoloca=0,Kf(An,tt,i,t),(tt.fell!==e||tt.recoloca)&&(os(jn),os(Ui),Ya=!0,Kn.limpia(),Ut==="run"&&tt.fell!==e&&Is(900,.3,.25,200)),av(t)}function D0(){tt=pc(An),os(jn),os(Ui),Ya=!0,Kn.limpia()}var vc=0,Mu=0,mi={a:0,t:0},Jn=i=>new L(i[0],i[1],i[2]);function av(i){_u-=i,vc-=i,Mu-=i;let t=Jn(tt.n),e=Jn(tt.v);if(tt.hit>2?(mi.a=Math.max(mi.a,Math.min(1.2,tt.hit/22)),_u<=0&&(uu(Math.min(1,tt.hit/25)),_u=.18,yc(Math.min(1,tt.hit/18),90+tt.hit*6)),Kn.chispa(Jn(nu(tt,-tt.raspaLado*1.05,-.05,1.8)),t,e,Math.min(3,tt.hit/6))):tt.raspa>.8&&tt.vel>15&&Mu<=0&&(Mu=.016,Kn.chispa(Jn(nu(tt,-tt.raspaLado*1.05,-.1+Math.random()*.3,Math.random()*3.6-1.8)),t,e,.35),yc(.22,40)),tt.landed>4){let c=Math.min(1,tt.landed/24);if(mi.a=Math.max(mi.a,c*.9),du(c),yc(c,160),c>.3)for(let u=0;u<4;u++)Kn.golpe(Jn(eu(tt,u)),t,e,c)}tt.boostT>0&&!v0&&(pu(),yc(.35,260)),v0=tt.boostT>0,rv=tt.air,tt.marcha!==vu&&(tt.marcha>vu&&tt.gas>.5&&(Ec=1,fu()),vu=tt.marcha),Ec=Math.max(0,Ec-i*7);let n=Jn(tt.l),s=an((tt.dr-.15)*1.2,0,1)*an(tt.vel/25,0,1),r=tt.gas>.6&&tt.vel<15&&Ut==="run"?1-tt.vel/15:0,a=tt.brake>.6&&tt.vel>8&&tt.dr<.3?.5:0,o=Math.max(s,r*.8,a,an((tt.patina[1]-1.15)*.8,0,.7)),l=Math.max(s*.35,a,an((tt.patina[0]-.97)*6,0,.22)*an(tt.vel/40,0,1));tt.chirria=tt.air?0:Math.max(o,l*1.3);for(let c=0;c<4;c++){let u=tt.toca[c]?c<2?l:o:0,f=Jn(eu(tt,c));Kn.marca(c,f,t,n,u,c<2?.13:.16),vc<=0&&u>.22&&Kn.humo(f,e,t,Math.min(1,u*1.1))}vc<=0&&(vc=Fn>1?1/70:1/45)}function yc(i,t){let e=I0();try{e?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:an(i,0,1),weakMagnitude:an(i*.7,0,1)})?.catch?.(()=>{}),Lr&&i>.3&&Ut==="run"&&performance.now()-_0>120&&(_0=performance.now(),navigator.vibrate?.(Math.min(60,t*i*.4)))}catch{}}var Ya=!0,Ls=0,Ie={d:new L(0,0,1),u:new L(0,1,0),dist:6.3,lat:0,roll:0,mira:0,mezcla:1,p:new L},Di=new L,Er=new Ge,is=new L,Mc=new L,wr=new L,Ds=(i,t)=>1-Math.exp(-i*t);function Ic(i,t=1){Ls+=i,Di.lerpVectors(Ui.p,jn.p,t),Er.slerpQuaternions(Ui.q,jn.q,t),Ar.root.position.copy(Di),Ar.root.quaternion.copy(Er);let e=Ut==="run"||Ut==="menu",n=tt.q2||Un(An,tt.s),s=Jn(n.n),r=Jn(tt.v),a=Math.min(1,tt.vel/91),o=an(tt.boostT*2.5,0,1);i>0&&(xu+=((tt.vel-Eu)/i-xu)*Ds(i,8),Eu=tt.vel),Ar.mueve({comp:tt.comp,delta:Ut==="ready"?Math.sin(Ls*.8)*.35:tt.delta,vel:e||Ut==="result"?tt.vel:0,brake:Ut==="count"||Ut==="ready"?0:Ut==="menu"?Ga.brake:Ut==="result"?.4:gi.brake,boost:Math.max(o,Ec*.45),dr:tt.dr},i,Ls);let l=Su().ghost,c=Math.floor(tt.t*30);if(ss.root.visible=Ut==="run"&&!!l&&c<l.length,ss.root.visible){let y=l[c],T=l[Math.min(l.length-1,c+1)],M=tt.t*30-c;ss.root.position.set(Va(y[0],T[0],M),Va(y[1],T[1],M),Va(y[2],T[2],M)),ss.root.quaternion.set(y[3],y[4],y[5],y[6]).slerp(ov.set(T[3],T[4],T[5],T[6]),M),ss.mat.uniforms.a.value=an((ss.root.position.distanceTo(Di)-2)/7,.12,1)}let u=ke.aspect<1,f=wr.set(0,0,1).applyQuaternion(Er).clone(),h=tt.air?1:0,d=h?new L(0,1,0).applyQuaternion(Er).multiplyScalar(.45).add(new L(0,.55,0)).normalize():s,g=tt.vel<6?0:h?.85:Va(.3,.78,tt.dr);if(g){let y=r.clone().normalize();y.dot(f)>.2&&f.lerp(y,g).normalize()}Mc.crossVectors(f,d).normalize(),h||(Ie.mira+=(an(tt.giro*.055,-.075,.075)-Ie.mira)*Ds(i,5),f.addScaledVector(Mc,Ie.mira).normalize()),Ya?(Ie.d.copy(f),Ie.u.copy(d),Ie.dist=6.3,Ie.lat=0):(Ie.d.lerp(f,Ds(i,n.loop?16:Va(9,13,a))).normalize(),Ie.u.lerp(d,Ds(i,h?2.2:n.loop?14:7)).normalize());let x=(u?9.6:6.1)+an(xu*.022,-.55,.8)+o*.9;Ie.dist+=(x-Ie.dist)*Ds(i,4);let m=Di.clone();h||m.addScaledVector(s,-(tt.h-Sr)*.8),Ie.lat+=((h?0:an(tt.giro*tt.vel*7e-4,-.045,.045))-Ie.lat)*Ds(i,4),mi.a=Math.max(0,mi.a-i*2.6),mi.t+=i;let p=mi.a*mi.a*.22+a*a*.006+o*.02,v=mi.t;if(Ut==="ready"||Ut==="end"){let y=Ls*.32+2.4,T=wr.set(0,0,1).applyQuaternion(Er).clone(),M=new L().crossVectors(T,s),_=u?9.5:6.4;ke.position.copy(Di).addScaledVector(M,Math.sin(y)*_).addScaledVector(T,Math.cos(y)*_).addScaledVector(s,1.15+.5*Math.sin(Ls*.21)),ke.up.copy(s),ke.lookAt(wr.copy(Di).addScaledVector(s,.1))}else{is.copy(m).addScaledVector(Ie.d,-Ie.dist).addScaledVector(Ie.u,u?3.3:1.95);let y=Es(An,[is.x,is.y,is.z],tt.i);if(!y.gap&&Math.abs(y.d)<15&&y.h>-6){y.h<1&&is.addScaledVector(Jn(y.up),1-y.h);let T=Math.abs(y.d)-(10.5-.5);T>0&&y.h<4&&!tt.air&&is.addScaledVector(Jn(y.r),-T*Math.sign(y.d))}is.addScaledVector(Mc,Math.sin(v*71)*p).addScaledVector(Ie.u,Math.sin(v*83+1)*p),ke.position.copy(is),ke.up.copy(Ie.u).addScaledVector(Mc,Ie.lat),ke.lookAt(wr.copy(m).addScaledVector(Ie.d,7).addScaledVector(Ie.u,u?.9:.78))}if(Ya=!1,Ut==="ready"||Ut==="end"){let y=innerWidth,T=innerHeight;ke.setViewOffset(y,T,u?0:-y*.2,u?T*.2:0,y,T)}else ke.view?.enabled&&ke.clearViewOffset();let w=Ut==="ready"||Ut==="end"?u?52:40:(u?70:52)+15*Math.pow(a,1.6)+o*7;if(Math.abs(ke.fov-w)>.03&&(ke.fov+=(w-ke.fov)*(i?Ds(i,5):1),ke.updateProjectionMatrix()),wu.update(Ls,Di),!tt.air||tt.h<6?Kn.sombra(Di.clone().addScaledVector(s,-tt.h),s,wr.set(0,0,1).applyQuaternion(Er).clone().addScaledVector(s,-wr.dot(s)).normalize(),Math.max(0,tt.h-Sr)):Kn.sombra(Di,s,new L(0,0,1),9),Kn.paso(Qe?0:i,mn.domElement.height),dn){let y=e?1:0;Wa.uniforms.amt.value=y*(Math.max(0,a-.45)*.8+o*.5),Wa.uniforms.boost.value=y*o,Wa.uniforms.time.value=Ls,dn.render(i)}else mn.render(Dr,ke)}var ov=new Ge;function $a(){if(!oe)return;let i=oe.players[oe.cur],t=(s,r)=>{let a=ae(s);a.textContent!==r&&(a.textContent=r)};t("#who",i.name),ae("#who").style.color=i.color,t("#best","Tu mejor "+fn(i.best)),t("#rec",pn?"\u{1F3C6} "+fn(pn.t):"\u{1F3C1} "+fn(ns.t)),t("#time",fn(Ut==="run"||Ut==="result"?tt.t:0)),t("#kmh",String(Math.round(tt.vel*3.6))),t("#mar",Ut==="run"&&tt.vel>2?tt.marcha+"\xAA":"N");let e=i.fuel/Ae.fuel,n=ae("#fuelbar");n.style.transform=`scaleX(${e.toFixed(3)})`,n.style.background=e>.35?"linear-gradient(90deg,#1ed760,#8cff2e)":e>.15?"#ffc400":"#ff3b3b",t("#fuels",i.fuel.toFixed(1)+" s"),ae("#fuel").classList.toggle("low",Ut==="run"&&i.fuel<10)}function N0(){Ut==="run"&&!Qe?es({v:tt.vel,gas:gi.gas,marcha:tt.marcha,aire:tt.air,chirria:tt.chirria||0,raspa:tt.raspa,cambio:tt.cambio,turbo:tt.boostT}):Ut==="count"&&!Qe?es({v:0,gas:gi.gas,marcha:1,aire:!1,chirria:0,raspa:0,parado:!0}):es(null)}var y0=0,Sc=0,U0=!1,M0=0;function Zn(i){requestAnimationFrame(Zn);let t=Math.min(.1,(i-y0)/1e3||0);if(y0=i,!U0){if(sv(),Qx(t),!Qe)for(Sc+=t;Sc>=Pi;)Ui.p.copy(jn.p),Ui.q.copy(jn.q),L0(Pi),os(jn),Sc-=Pi;if(Ut==="run"&&!Qe){let e=oe.players[oe.cur];e.fuel<10&&(M0-=t)<=0&&(Li(990,.08,"square",.12),M0=Math.max(.25,e.fuel/10))}N0(),oe&&$a(),Ic(Qe?0:t,Qe?1:Sc/Pi),/[?&]diag/.test(location.search)&&(Zn.n=(Zn.n||0)+1,Zn.a=(Zn.a||0)+t,Zn.a>1&&(ae("#diag").textContent=Math.round(Zn.n/Zn.a)+" fps \xB7 calidad "+Fn+" \xB7 nitidez "+rs.toFixed(2),Zn.n=Zn.a=0))}}Rr();Cr();requestAnimationFrame(Zn);window.__ca={get state(){return Ut},get G(){return oe},get car(){return tt},get record(){return pn},get nivel(){return Fn},action:Xa,cfg:Ae,inp:gi,scene:Dr,camera:ke,renderer:mn,A:gu,stop(i=!0){U0=i},auto(i){Tu=i},quality(i){Ae.quality=i,Rr()},manda(i){Object.assign(gi,i)},run(i,t=!0){let e=Math.round(i/Pi),n=Math.round(1/60/Pi);for(let s=0;s<e;s++)Ui.p.copy(jn.p),Ui.q.copy(jn.q),L0(Pi),os(jn),s%n===0&&(Ps.t+=1/60,N0(),(e-s)/n<150&&lv(1/60));oe&&$a(),t&&Ic(1/60)}};function lv(i){let t=mn.render,e=dn;dn=null,mn.render=()=>{},Ic(i),mn.render=t,dn=e}})();
