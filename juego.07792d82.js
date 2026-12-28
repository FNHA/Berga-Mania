(()=>{var K0=Object.defineProperty;var Q0=(n,e)=>{for(var t in e)K0(n,t,{get:e[t],enumerable:!0})};var Rd=0,mh=1,Cd=2;var ys=1,Pd=2,hr=3,ci=0,Xt=1,_t=2,Ei=0,ur=1,Ti=2,gh=3,_h=4,Id=5;var Ms=100,Ld=101,Dd=102,Nd=103,Ud=104,Fd=200,Od=201,Bd=202,zd=203,xh=204,vh=205,kd=206,Hd=207,Vd=208,Gd=209,Wd=210,Xd=211,qd=212,Yd=213,$d=214,Do=0,No=1,Uo=2,Ks=3,Fo=4,Oo=5,Bo=6,zo=7,yh=0,Zd=1,Jd=2,hi=0,ga=1,_a=2,xa=3,Ss=4,va=5,ya=6,Ma=7;var Mh=300,wi=301,$i=302,Sa=303,ba=304,xs=1e3,ii=1001,ko=1002,bt=1003,dl=1004;var Sh=1005;var nn=1006,Kd=1007;var bs=1008;var ln=1009,bh=1010,Eh=1011,dr=1012,fl=1013,Xn=1014,vn=1015,Nt=1016,pl=1017,ml=1018,Es=1020,Th=35902,wh=35899,Ah=1021,Rh=1022,qn=1023,si=1026,ui=1027,gl=1028,_l=1029,Zi=1030,xl=1031;var vl=1033,Ea=33776,Ta=33777,wa=33778,Aa=33779,yl=35840,Ml=35841,Sl=35842,bl=35843,El=36196,Tl=37492,wl=37496,Al=37488,Rl=37489,Ra=37490,Cl=37491,Pl=37808,Il=37809,Ll=37810,Dl=37811,Nl=37812,Ul=37813,Fl=37814,Ol=37815,Bl=37816,zl=37817,kl=37818,Hl=37819,Vl=37820,Gl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,$l=36284,Ca=36285,Zl=36286;var Vr=2300,Ho=2301,Io=2302,oh=2303,lh=2400,ch=2401,hh=2402;var Qd=3200;var Jl=0,jd=1,Ai="",zt="srgb",Gr="srgb-linear",Wr="linear",tt="srgb";var Lo=7680;var ef=519,tf=512,nf=513,sf=514,Ch=515,rf=516,af=517,Ph=518,Ih=519,Lh=35044,Ri=35048;var Dh="300 es",In=2e3,Qs=2001;function j0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var ep={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ep.Float16Array=Float16Array);function tp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function of(){let n=Xr("canvas");return n.style.display="block",n}var Yu={},js=null;function qr(...n){let e="THREE."+n.shift();js?js("log",e,...n):console.log(e,...n)}function lf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ie(...n){n=lf(n);let e="THREE."+n.shift();if(js)js("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ue(...n){n=lf(n);let e="THREE."+n.shift();if(js)js("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ln(...n){let e=n.join(" ");e in Yu||(Yu[e]=!0,Ie(...n))}function cf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var hf={[Do]:Do,[Uo]:Bo,[Fo]:Fo,[Ks]:Oo,[No]:No,[Bo]:Uo,[zo]:zo,[Oo]:Ks},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fc=Math.PI/180,Vo=180/Math.PI;function Ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function np(n,e){return(n%e+e)%e}function Oc(n,e,t){return(1-t)*n+t*e}function Kl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ql(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function df(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],h=r[a+0],_=r[a+1],d=r[a+2],x=r[a+3];if(p!==x||l!==h||c!==_||u!==d){let f=l*h+c*_+u*d+p*x;f<0&&(h=-h,_=-_,d=-d,x=-x,f=-f);let m=1-o;if(f<.9995){let v=Math.acos(f),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,l=l*m+h*o,c=c*m+_*o,u=u*m+d*o,p=p*m+x*o}else{l=l*m+h*o,c=c*m+_*o,u=u*m+d*o,p=p*m+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=v,c*=v,u*=v,p*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=r[a],h=r[a+1],_=r[a+2],d=r[a+3];return e[t]=o*d+u*p+l*_-c*h,e[t+1]=l*d+u*h+c*p-o*_,e[t+2]=c*d+u*_+o*h-l*p,e[t+3]=u*d-o*p-l*h-c*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),p=o(r/2),h=l(i/2),_=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=h*u*p+c*_*d,this._y=c*_*p-h*u*d,this._z=c*u*d+h*_*p,this._w=c*u*p-h*_*d;break;case"YXZ":this._x=h*u*p+c*_*d,this._y=c*_*p-h*u*d,this._z=c*u*d-h*_*p,this._w=c*u*p+h*_*d;break;case"ZXY":this._x=h*u*p-c*_*d,this._y=c*_*p+h*u*d,this._z=c*u*d+h*_*p,this._w=c*u*p-h*_*d;break;case"ZYX":this._x=h*u*p-c*_*d,this._y=c*_*p+h*u*d,this._z=c*u*d-h*_*p,this._w=c*u*p+h*_*d;break;case"YZX":this._x=h*u*p+c*_*d,this._y=c*_*p+h*u*d,this._z=c*u*d-h*_*p,this._w=c*u*p-h*_*d;break;case"XZY":this._x=h*u*p-c*_*d,this._y=c*_*p-h*u*d,this._z=c*u*d+h*_*p,this._w=c*u*p+h*_*d;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],h=i+o+p;if(h>0){let _=.5/Math.sqrt(h+1);this._w=.25/_,this._x=(u-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(i>o&&i>p){let _=2*Math.sqrt(1+i-o-p);this._w=(u-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>p){let _=2*Math.sqrt(1+o-i-p);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+u)/_}else{let _=2*Math.sqrt(1+p-i-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*u,this.y=i+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bc.copy(this).projectOnVector(e),this.sub(Bc)}reflect(e){return this.sub(Bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bc=new I,$u=new Wt,Be=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],h=i[2],_=i[5],d=i[8],x=s[0],f=s[3],m=s[6],v=s[1],S=s[4],y=s[7],E=s[2],M=s[5],g=s[8];return r[0]=a*x+o*v+l*E,r[3]=a*f+o*S+l*M,r[6]=a*m+o*y+l*g,r[1]=c*x+u*v+p*E,r[4]=c*f+u*S+p*M,r[7]=c*m+u*y+p*g,r[2]=h*x+_*v+d*E,r[5]=h*f+_*S+d*M,r[8]=h*m+_*y+d*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*a-o*c,h=o*l-u*r,_=c*r-a*l,d=t*p+i*h+s*_;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return e[0]=p*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=_*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(e,t)),this}rotate(e){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-e)),this}translate(e,t){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zc=new Be,Zu=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ju=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){let n={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gr]:{primaries:e,whitePoint:i,transfer:Wr,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}var $e=ip();function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,Go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fs===void 0&&(Fs=Xr("canvas")),Fs.width=e.width,Fs.height=e.height;let s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Si(t[i]/255)*255):t[i]=Si(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sp=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kc(s[a].image)):r.push(kc(s[a]))}else r=kc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function kc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var rp=0,Hc=new I,sn=class n extends ri{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ii,s=ii,r=nn,a=bs,o=qn,l=ln,c=n.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ts(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Mh;sn.DEFAULT_ANISOTROPY=1;var dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],p=l[8],h=l[1],_=l[5],d=l[9],x=l[2],f=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-x)<.01&&Math.abs(d-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+x)<.1&&Math.abs(d+f)<.1&&Math.abs(c+_+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(_+1)/2,E=(m+1)/2,M=(u+h)/4,g=(p+x)/4,T=(d+f)/4;return S>y&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=g/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=T/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=g/r,s=T/r),this.set(i,s,r,t),this}let v=Math.sqrt((f-d)*(f-d)+(p-x)*(p-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(f-d)/v,this.y=(p-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+_+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends ri{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new er(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rt=class extends Wo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Yr=class extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,p,h,_,d,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,p,h,_,d,x,f)}set(e,t,i,s,r,a,o,l,c,u,p,h,_,d,x,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=p,m[14]=h,m[3]=_,m[7]=d,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),a=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let h=a*u,_=a*p,d=o*u,x=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=_+d*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=d+_*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,_=l*p,d=c*u,x=c*p;t[0]=h+x*o,t[4]=d*o-_,t[8]=a*c,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=_*o-d,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,_=l*p,d=c*u,x=c*p;t[0]=h-x*o,t[4]=-a*p,t[8]=d+_*o,t[1]=_+d*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,_=a*p,d=o*u,x=o*p;t[0]=l*u,t[4]=d*c-_,t[8]=h*c+x,t[1]=l*p,t[5]=x*c+h,t[9]=_*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,_=a*c,d=o*l,x=o*c;t[0]=l*u,t[4]=x-h*p,t[8]=d*p+_,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=_*p+d,t[10]=h-x*p}else if(e.order==="XZY"){let h=a*l,_=a*c,d=o*l,x=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=h*p+x,t[5]=a*u,t[9]=_*p-d,t[2]=d*p-_,t[6]=o*u,t[10]=x*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ap,e,op)}lookAt(e,t,i){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Bi.crossVectors(i,mn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Bi.crossVectors(i,mn)),Bi.normalize(),eo.crossVectors(mn,Bi),s[0]=Bi.x,s[4]=eo.x,s[8]=mn.x,s[1]=Bi.y,s[5]=eo.y,s[9]=mn.y,s[2]=Bi.z,s[6]=eo.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],h=i[9],_=i[13],d=i[2],x=i[6],f=i[10],m=i[14],v=i[3],S=i[7],y=i[11],E=i[15],M=s[0],g=s[4],T=s[8],C=s[12],A=s[1],N=s[5],B=s[9],L=s[13],z=s[2],U=s[6],q=s[10],k=s[14],X=s[3],O=s[7],G=s[11],j=s[15];return r[0]=a*M+o*A+l*z+c*X,r[4]=a*g+o*N+l*U+c*O,r[8]=a*T+o*B+l*q+c*G,r[12]=a*C+o*L+l*k+c*j,r[1]=u*M+p*A+h*z+_*X,r[5]=u*g+p*N+h*U+_*O,r[9]=u*T+p*B+h*q+_*G,r[13]=u*C+p*L+h*k+_*j,r[2]=d*M+x*A+f*z+m*X,r[6]=d*g+x*N+f*U+m*O,r[10]=d*T+x*B+f*q+m*G,r[14]=d*C+x*L+f*k+m*j,r[3]=v*M+S*A+y*z+E*X,r[7]=v*g+S*N+y*U+E*O,r[11]=v*T+S*B+y*q+E*G,r[15]=v*C+S*L+y*k+E*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],h=e[10],_=e[14],d=e[3],x=e[7],f=e[11],m=e[15],v=l*_-c*h,S=o*_-c*p,y=o*h-l*p,E=a*_-c*u,M=a*h-l*u,g=a*p-o*u;return t*(x*v-f*S+m*y)-i*(d*v-f*E+m*M)+s*(d*S-x*E+m*g)-r*(d*y-x*M+f*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],h=e[10],_=e[11],d=e[12],x=e[13],f=e[14],m=e[15],v=t*o-i*a,S=t*l-s*a,y=t*c-r*a,E=i*l-s*o,M=i*c-r*o,g=s*c-r*l,T=u*x-p*d,C=u*f-h*d,A=u*m-_*d,N=p*f-h*x,B=p*m-_*x,L=h*m-_*f,z=v*L-S*B+y*N+E*A-M*C+g*T;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/z;return e[0]=(o*L-l*B+c*N)*U,e[1]=(s*B-i*L-r*N)*U,e[2]=(x*g-f*M+m*E)*U,e[3]=(h*M-p*g-_*E)*U,e[4]=(l*A-a*L-c*C)*U,e[5]=(t*L-s*A+r*C)*U,e[6]=(f*y-d*g-m*S)*U,e[7]=(u*g-h*y+_*S)*U,e[8]=(a*B-o*A+c*T)*U,e[9]=(i*A-t*B-r*T)*U,e[10]=(d*M-x*y+m*v)*U,e[11]=(p*y-u*M-_*v)*U,e[12]=(o*C-a*N-l*T)*U,e[13]=(t*N-i*C+s*T)*U,e[14]=(x*S-d*E-f*v)*U,e[15]=(u*E-p*S+h*v)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,p=o+o,h=r*c,_=r*u,d=r*p,x=a*u,f=a*p,m=o*p,v=l*c,S=l*u,y=l*p,E=i.x,M=i.y,g=i.z;return s[0]=(1-(x+m))*E,s[1]=(_+y)*E,s[2]=(d-S)*E,s[3]=0,s[4]=(_-y)*M,s[5]=(1-(h+m))*M,s[6]=(f+v)*M,s[7]=0,s[8]=(d+S)*g,s[9]=(f-v)*g,s[10]=(1-(h+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,u=1/o,p=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=p,Bn.elements[9]*=p,Bn.elements[10]*=p,t.setFromRotationMatrix(Bn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=In,l=!1){let c=this.elements,u=2*r/(t-e),p=2*r/(i-s),h=(t+e)/(t-e),_=(i+s)/(i-s),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===In)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Qs)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=In,l=!1){let c=this.elements,u=2/(t-e),p=2/(i-s),h=-(t+e)/(t-e),_=-(i+s)/(i-s),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===In)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===Qs)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Os=new I,Bn=new je,ap=new I(0,0,0),op=new I(1,1,1),Bi=new I,eo=new I,mn=new I,Ku=new je,Qu=new Wt,Gn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],h=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,_),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lp=0,ju=new I,Bs=new Wt,_i=new je,to=new I,Ur=new I,cp=new I,hp=new Wt,ed=new I(1,0,0),td=new I(0,1,0),nd=new I(0,0,1),id={type:"added"},up={type:"removed"},zs={type:"childadded",child:null},Vc={type:"childremoved",child:null},Gc=!0,Wc=!0,Jt=class n extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Gn,i=new Wt,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Be}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Gc,this.matrixWorldAutoUpdate=Wc,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?to.copy(e):to.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Ur,to,this.up):_i.lookAt(to,Ur,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(_i),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),zs.child=e,this.dispatchEvent(zs),zs.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(up),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),p=a(e.shapes),h=a(e.skeletons),_=a(e.animations),d=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),_.length>0&&(i.animations=_),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc=e}};Jt.DEFAULT_UP=new I(0,1,0);var At=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,i),m=this._getHandJoint(c,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),_=.02,d=.005;c.inputState.pinching&&h>_+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=_-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=$e.workingColorSpace){if(e=np(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Xc(a,r,e+1/3),this.g=Xc(a,r,e),this.b=Xc(a,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=ff[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return $e.workingToColorSpace(Zt.copy(this),e),Math.round(Ze(Zt.r*255,0,255))*65536+Math.round(Ze(Zt.g*255,0,255))*256+Math.round(Ze(Zt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Zt.copy(this),t);let i=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=zt){$e.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,s=Zt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(fs),zn.s===0&&(zn.h=fs.h),fs.s===0&&(fs.h=zn.h);let i=Oc(zn.h,fs.h,t),s=Oc(zn.s,fs.s,t),r=Oc(zn.l,fs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new ye;ye.NAMES=ff;var Zr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},nr=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new I,xi=new I,qc=new I,vi=new I,ks=new I,Hs=new I,sd=new I,Yc=new I,$c=new I,Zc=new I,Jc=new dt,Kc=new dt,Qc=new dt,Jr=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){kn.subVectors(s,t),xi.subVectors(i,t),qc.subVectors(e,t);let a=kn.dot(kn),o=kn.dot(xi),l=kn.dot(qc),c=xi.dot(xi),u=xi.dot(qc),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let h=1/p,_=(c*l-o*u)*h,d=(a*u-o*l)*h;return r.set(1-_-d,d,_)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Jc.setScalar(0),Kc.setScalar(0),Qc.setScalar(0),Jc.fromBufferAttribute(e,t),Kc.fromBufferAttribute(e,i),Qc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jc,r.x),a.addScaledVector(Kc,r.y),a.addScaledVector(Qc,r.z),a}static isFrontFacing(e,t,i,s){return kn.subVectors(i,t),xi.subVectors(e,t),kn.cross(xi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),kn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ks.subVectors(s,i),Hs.subVectors(r,i),Yc.subVectors(e,i);let l=ks.dot(Yc),c=Hs.dot(Yc);if(l<=0&&c<=0)return t.copy(i);$c.subVectors(e,s);let u=ks.dot($c),p=Hs.dot($c);if(u>=0&&p<=u)return t.copy(s);let h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(ks,a);Zc.subVectors(e,r);let _=ks.dot(Zc),d=Hs.dot(Zc);if(d>=0&&_<=d)return t.copy(r);let x=_*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(Hs,o);let f=u*d-_*p;if(f<=0&&p-u>=0&&_-d>=0)return sd.subVectors(r,s),o=(p-u)/(p-u+(_-d)),t.copy(s).addScaledVector(sd,o);let m=1/(f+x+h);return a=x*m,o=h*m,t.copy(i).addScaledVector(ks,a).addScaledVector(Hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ai=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),no.copy(i.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fr),io.subVectors(this.max,Fr),Vs.subVectors(e.a,Fr),Gs.subVectors(e.b,Fr),Ws.subVectors(e.c,Fr),!jc(fp,Vs,Gs,Ws,io)))return!1;zi.subVectors(Gs,Vs),ki.subVectors(Ws,Gs),ps.subVectors(Vs,Ws);let t=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-ps.z,ps.y,zi.z,0,-zi.x,ki.z,0,-ki.x,ps.z,0,-ps.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-ps.y,ps.x,0];return jc(t,Vs,Gs,Ws,io)?(so.crossVectors(zi,ki),t=[so.x,so.y,so.z],jc(t,Vs,Gs,Ws,io)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new I,new I,new I,new I,new I,new I,new I,new I],Hn=new I,no=new ai,Vs=new I,Gs=new I,Ws=new I,zi=new I,ki=new I,ps=new I,Fr=new I,io=new I,so=new I,ms=new I,fp=[1,0,0,0,1,0,0,0,1];function jc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ms.fromArray(n,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),u=i.dot(ms);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var It=new I,ro=new Ee,pp=0,ut=class extends ri{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lh,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?Ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):df(e,this.array)}};var Kr=class extends ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qr=class extends ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xe=class extends ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},mp=new ai,Or=new I,eh=new I,Dn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Or,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(eh)),this.expandByPoint(Or.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gp=0,Pn=new je,th=new Jt,Xs=new I,gn=new ai,Br=new ai,ti=new I,ao=new I,oo=new I,ft=class n extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(j0(e)?Qr:Kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Be().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return th.lookAt(e),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,gn.min),oo.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(ao.addVectors(gn.min,Br.min),oo.addVectors(gn.max,Br.max),gn.expandByPoint(ao),gn.expandByPoint(oo)):(gn.expandByPoint(Br.min),gn.expandByPoint(Br.max))}gn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ti.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ti));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ti.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(e,c),ti.add(Xs)),s=Math.max(s,i.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ut(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new I,l[C]=new I;let u=new I,p=new I,h=new I,_=new Ee,d=new Ee,x=new Ee,f=new I,m=new I;function v(C,A,N){c[C]=c[A]=c[N]=1,u.fromBufferAttribute(i,C),p.fromBufferAttribute(i,A),h.fromBufferAttribute(i,N),_.fromBufferAttribute(r,C),d.fromBufferAttribute(r,A),x.fromBufferAttribute(r,N),p.sub(u),h.sub(u),d.sub(_),x.sub(_);let B=1/(d.x*x.y-x.x*d.y);isFinite(B)&&(f.copy(p).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(B),m.copy(h).multiplyScalar(d.x).addScaledVector(p,-x.x).multiplyScalar(B),o[C].add(f),o[A].add(f),o[N].add(f),l[C].add(m),l[A].add(m),l[N].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,A=S.length;C<A;++C){let N=S[C],B=N.start,L=N.count;for(let z=B,U=Math.min(e.count,B+L);z<U;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new I,E=new I,M=new I,g=new I;function T(C){M.fromBufferAttribute(s,C),g.copy(M);let A=o[C];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),E.crossVectors(g,A);let B=E.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,B)}for(let C=0,A=i.count;C<A;++C)c[C]&&T(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,_=i.count;h<_;h++)i.setXYZ(h,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,p=new I;if(e)for(let h=0,_=e.count;h<_;h+=3){let d=e.getX(h+0),x=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,_=t.count;h<_;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u),_=0,d=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?_=l[x]*o.data.stride+o.offset:_=l[x]*u;for(let m=0;m<u;m++)h[d++]=c[_++]}return new ut(h,u,p)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let h=c[u],_=e(h,i);l.push(_)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){let _=c[p];u.push(_.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],p=r[c];for(let h=0,_=p.length;h<_;h++)u.push(p[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lh,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function rd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var en=new I,ir=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Ql(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):df(e,this.data.array)}},nh=new I,_p=new I,xp=new Be,Vn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=nh.subVectors(i,t).cross(_p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xp.getNormalMatrix(e),s=this.coplanarPoint(nh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vp=0,oi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=ur,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=vh,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Vn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mi=new I,ih=new I,lo=new I,co=new I,sr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ih.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),co.copy(this.origin).sub(ih);let r=e.distanceTo(t)*.5,a=-this.direction.dot(lo),o=co.dot(this.direction),l=-co.dot(lo),c=co.lengthSq(),u=Math.abs(1-a*a),p,h,_,d;if(u>0)if(p=a*l-o,h=a*o-l,d=r*u,p>=0)if(h>=-d)if(h<=d){let x=1/u;p*=x,h*=x,_=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=r,p=Math.max(0,-(a*h+o)),_=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(a*h+o)),_=-p*p+h*(h+2*l)+c;else h<=-d?(p=Math.max(0,-(-a*r+o)),h=p>0?-r:Math.min(Math.max(-r,-l),r),_=-p*p+h*(h+2*l)+c):h<=d?(p=0,h=Math.min(Math.max(-r,-l),r),_=h*(h+2*l)+c):(p=Math.max(0,-(a*r+o)),h=p>0?r:Math.min(Math.max(-r,-l),r),_=-p*p+h*(h+2*l)+c);else h=a>0?-r:r,p=Math.max(0,-(a*h+o)),_=-p*p+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ih).addScaledVector(lo,h),_}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-a.x,h=e.y-a.y,_=e.z-a.z,d=t.x-a.x,x=t.y-a.y,f=t.z-a.z,m=i.x-a.x,v=i.y-a.y,S=i.z-a.z,y=Math.abs(l),E=Math.abs(c),M=Math.abs(u),g,T,C,A,N,B,L,z,U,q,k,X;if(y>=E&&y>=M?(C=l,B=p,U=d,X=m,l>=0?(g=c,T=u,A=h,N=_,L=x,z=f,q=v,k=S):(g=u,T=c,A=_,N=h,L=f,z=x,q=S,k=v)):E>=M?(C=c,B=h,U=x,X=v,c>=0?(g=u,T=l,A=_,N=p,L=f,z=d,q=S,k=m):(g=l,T=u,A=p,N=_,L=d,z=f,q=m,k=S)):(C=u,B=_,U=f,X=S,u>=0?(g=l,T=c,A=p,N=h,L=d,z=x,q=m,k=v):(g=c,T=l,A=h,N=p,L=x,z=d,q=v,k=m)),C===0)return null;let O=g/C,G=T/C,j=1/C,se=A-O*B,Oe=N-G*B,Z=L-O*U,le=z-G*U,ve=q-O*X,Re=k-G*X,_e=ve*le-Re*Z,He=se*Re-Oe*ve,Ct=Z*Oe-le*se;if(s){if(_e<0||He<0||Ct<0)return null}else if((_e<0||He<0||Ct<0)&&(_e>0||He>0||Ct>0))return null;let Le=_e+He+Ct;if(Le===0)return null;let st=j*(_e*B+He*U+Ct*X);return(Le>0?st<0:st>0)?null:this.at(st/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ad=new je,gs=new sr,ho=new Dn,od=new I,uo=new I,fo=new I,po=new I,ld=new I,cd=new I,hd=new I,mo=new Ee,go=new Ee,_o=new Ee,sh=new dt,xo=new dt,ud=new I,vo=new I,Je=class extends Jt{constructor(e=new ft,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){xo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let p=l[c];p!==0&&(sh.fromBufferAttribute(a[c],t),o?xo.addScaledVector(sh,p):xo.addScaledVector(sh.sub(i),p))}i.add(xo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(ho.containsPoint(gs.origin)===!1&&(gs.intersectSphere(ho,od)===null||gs.origin.distanceToSquared(od)>(e.far-e.near)**2))&&(ad.copy(r).invert(),gs.copy(e.ray).applyMatrix4(ad),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=h.length;d<x;d++){let f=h[d],m=a[f.materialIndex],v=Math.max(f.start,_.start),S=Math.min(o.count,Math.min(f.start+f.count,_.start+_.count));for(let y=v,E=S;y<E;y+=3){let M=o.getX(y),g=o.getX(y+1),T=o.getX(y+2);s=yo(this,m,e,i,c,u,p,M,g,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let d=Math.max(0,_.start),x=Math.min(o.count,_.start+_.count);for(let f=d,m=x;f<m;f+=3){let v=o.getX(f),S=o.getX(f+1),y=o.getX(f+2);s=yo(this,a,e,i,c,u,p,v,S,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=h.length;d<x;d++){let f=h[d],m=a[f.materialIndex],v=Math.max(f.start,_.start),S=Math.min(l.count,Math.min(f.start+f.count,_.start+_.count));for(let y=v,E=S;y<E;y+=3){let M=y,g=y+1,T=y+2;s=yo(this,m,e,i,c,u,p,M,g,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let d=Math.max(0,_.start),x=Math.min(l.count,_.start+_.count);for(let f=d,m=x;f<m;f+=3){let v=f,S=f+1,y=f+2;s=yo(this,a,e,i,c,u,p,v,S,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function yp(n,e,t,i,s,r,a,o){let l;if(e.side===Xt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ci,o),l===null)return null;vo.copy(o),vo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(vo);return c<t.near||c>t.far?null:{distance:c,point:vo.clone(),object:n}}function yo(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,uo),n.getVertexAttribute("position",l,fo),n.getVertexAttribute("position",c,po);let u=yp(n,e,t,i,uo,fo,po,ud);if(u){let p=new I;Jr.getBarycoord(ud,uo,fo,po,p),s&&(n.getVertexAttribute("uv",o,mo),n.getVertexAttribute("uv",l,go),n.getVertexAttribute("uv",c,_o),u.uv=new Ee().addScaledVector(mo,p.x).addScaledVector(go,p.y).addScaledVector(_o,p.z)),r&&(n.getVertexAttribute("uv1",o,mo),n.getVertexAttribute("uv1",l,go),n.getVertexAttribute("uv1",c,_o),u.uv1=new Ee().addScaledVector(mo,p.x).addScaledVector(go,p.y).addScaledVector(_o,p.z)),a&&(n.getVertexAttribute("normal",o,ld),n.getVertexAttribute("normal",l,cd),n.getVertexAttribute("normal",c,hd),u.normal=new I().addScaledVector(ld,p.x).addScaledVector(cd,p.y).addScaledVector(hd,p.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};Jr.getNormal(uo,fo,po,h.normal),u.face=h,u.barycoord=p}return u}var ea=class extends sn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=bt,u=bt,p,h){super(null,a,o,l,c,u,s,r,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ta=class extends ut{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qs=new je,dd=new je,Mo=[],fd=new ai,Mp=new je,zr=new Je,kr=new Dn,Vi=class extends Je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Mp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),fd.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(fd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),kr.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(i),e.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),dd.multiplyMatrices(i,qs),zr.matrixWorld=dd,zr.raycast(e,Mo);for(let a=0,o=Mo.length;a<o;a++){let l=Mo[a];l.instanceId=r,l.object=this,t.push(l)}Mo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(s*this.count),s,this.count,gl,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Dn,Sp=new Ee(.5,.5),So=new I,Gi=class{constructor(e=new Vn,t=new Vn,i=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=In,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],h=r[6],_=r[7],d=r[8],x=r[9],f=r[10],m=r[11],v=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,_-u,m-d,E-v).normalize(),s[1].setComponents(c+a,_+u,m+d,E+v).normalize(),s[2].setComponents(c+o,_+p,m+x,E+S).normalize(),s[3].setComponents(c-o,_-p,m-x,E-S).normalize(),i)s[4].setComponents(l,h,f,y).normalize(),s[5].setComponents(c-l,_-h,m-f,E-y).normalize();else if(s[4].setComponents(c-l,_-h,m-f,E-y).normalize(),t===In)s[5].setComponents(c+l,_+h,m+f,E+y).normalize();else if(t===Qs)s[5].setComponents(l,h,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=Sp.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(So.x=s.normal.x>0?e.max.x:e.min.x,So.y=s.normal.y>0?e.max.y:e.min.y,So.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pd=new je,qo=class n{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Gi),i[s].setFromProjectionMatrix(pd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Gi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var rr=class extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yo=new I,$o=new I,md=new je,Hr=new sr,bo=new Dn,rh=new I,gd=new I,Zo=class extends Jt{constructor(e=new ft,t=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Yo.fromBufferAttribute(t,s-1),$o.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Yo.distanceTo($o);e.setAttribute("lineDistance",new Xe(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;md.copy(s).invert(),Hr.copy(e.ray).applyMatrix4(md);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let _=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let x=_,f=d-1;x<f;x+=c){let m=u.getX(x),v=u.getX(x+1),S=Eo(this,e,Hr,l,m,v,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(d-1),f=u.getX(_),m=Eo(this,e,Hr,l,x,f,d-1);m&&t.push(m)}}else{let _=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=_,f=d-1;x<f;x+=c){let m=Eo(this,e,Hr,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Eo(this,e,Hr,l,d-1,_,d-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Eo(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Yo.fromBufferAttribute(o,s),$o.fromBufferAttribute(o,r),t.distanceSqToSegment(Yo,$o,rh,gd)>i)return;rh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(rh);if(!(c<e.near||c>e.far))return{distance:c,point:gd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var _d=new I,xd=new I,na=class extends Zo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)_d.fromBufferAttribute(t,s),xd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+_d.distanceTo(xd);e.setAttribute("lineDistance",new Xe(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Jo=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vd=new je,uh=new sr,To=new Dn,wo=new I,ia=class extends Jt{constructor(e=new ft,t=new Jo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(s),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;vd.copy(s).invert(),uh.copy(e.ray).applyMatrix4(vd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),_=Math.min(c.count,a.start+a.count);for(let d=h,x=_;d<x;d++){let f=c.getX(d);wo.fromBufferAttribute(p,f),yd(wo,f,l,s,e,t,this)}}else{let h=Math.max(0,a.start),_=Math.min(p.count,a.start+a.count);for(let d=h,x=_;d<x;d++)wo.fromBufferAttribute(p,d),yd(wo,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yd(n,e,t,i,s,r,a){let o=uh.distanceSqToPoint(n);if(o<t){let l=new I;uh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var sa=class extends sn{constructor(e=[],t=wi,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},li=class extends sn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends sn{constructor(e,t,i=Xn,s,r,a,o=bt,l=bt,c,u=si,p=1){if(u!==si&&u!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ra=class extends bi{constructor(e,t=Xn,i=wi,s,r,a=bt,o=bt,l,c=si){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aa=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_n=class n extends ft{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],h=0,_=0;d("z","y","x",-1,-1,i,t,e,a,r,0),d("z","y","x",1,-1,i,t,-e,a,r,1),d("x","z","y",1,1,e,i,t,s,a,2),d("x","z","y",1,-1,e,i,-t,s,a,3),d("x","y","z",1,-1,e,t,i,s,r,4),d("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2));function d(x,f,m,v,S,y,E,M,g,T,C){let A=y/g,N=E/T,B=y/2,L=E/2,z=M/2,U=g+1,q=T+1,k=0,X=0,O=new I;for(let G=0;G<q;G++){let j=G*N-L;for(let se=0;se<U;se++){let Oe=se*A-B;O[x]=Oe*v,O[f]=j*S,O[m]=z,c.push(O.x,O.y,O.z),O[x]=0,O[f]=0,O[m]=M>0?1:-1,u.push(O.x,O.y,O.z),p.push(se/g),p.push(1-G/T),k+=1}}for(let G=0;G<T;G++)for(let j=0;j<g;j++){let se=h+j+U*G,Oe=h+j+U*(G+1),Z=h+(j+1)+U*(G+1),le=h+(j+1)+U*G;l.push(se,Oe,le),l.push(Oe,Z,le),X+=6}o.addGroup(_,X,C),_+=X,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Wi=class n extends ft{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],h=[],_=[],d=0,x=[],f=i/2,m=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(_,2));function v(){let y=new I,E=new I,M=0,g=(t-e)/i;for(let T=0;T<=r;T++){let C=[],A=T/r,N=A*(t-e)+e;for(let B=0;B<=s;B++){let L=B/s,z=L*l+o,U=Math.sin(z),q=Math.cos(z);E.x=N*U,E.y=-A*i+f,E.z=N*q,p.push(E.x,E.y,E.z),y.set(U,g,q).normalize(),h.push(y.x,y.y,y.z),_.push(L,1-A),C.push(d++)}x.push(C)}for(let T=0;T<s;T++)for(let C=0;C<r;C++){let A=x[C][T],N=x[C+1][T],B=x[C+1][T+1],L=x[C][T+1];(e>0||C!==0)&&(u.push(A,N,L),M+=3),(t>0||C!==r-1)&&(u.push(N,B,L),M+=3)}c.addGroup(m,M,0),m+=M}function S(y){let E=d,M=new Ee,g=new I,T=0,C=y===!0?e:t,A=y===!0?1:-1;for(let B=1;B<=s;B++)p.push(0,f*A,0),h.push(0,A,0),_.push(.5,.5),d++;let N=d;for(let B=0;B<=s;B++){let z=B/s*l+o,U=Math.cos(z),q=Math.sin(z);g.x=C*q,g.y=f*A,g.z=C*U,p.push(g.x,g.y,g.z),h.push(0,A,0),M.x=U*.5+.5,M.y=q*.5*A+.5,_.push(M.x,M.y),d++}for(let B=0;B<s;B++){let L=E+B,z=N+B;y===!0?u.push(z,z+1,L):u.push(z+1,z,L),T+=3}c.addGroup(m,T,y===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ko=class n extends ft{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new I,y=new I,E=new I;for(let M=0;M<t.length;M+=3)_(t[M+0],S),_(t[M+1],y),_(t[M+2],E),l(S,y,E,v)}function l(v,S,y,E){let M=E+1,g=[];for(let T=0;T<=M;T++){g[T]=[];let C=v.clone().lerp(y,T/M),A=S.clone().lerp(y,T/M),N=M-T;for(let B=0;B<=N;B++)B===0&&T===M?g[T][B]=C:g[T][B]=C.clone().lerp(A,B/N)}for(let T=0;T<M;T++)for(let C=0;C<2*(M-T)-1;C++){let A=Math.floor(C/2);C%2===0?(h(g[T][A+1]),h(g[T+1][A]),h(g[T][A])):(h(g[T][A+1]),h(g[T+1][A+1]),h(g[T+1][A]))}}function c(v){let S=new I;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let v=new I;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=f(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(y,1-E)}d(),p()}function p(){for(let v=0;v<a.length;v+=6){let S=a[v+0],y=a[v+2],E=a[v+4],M=Math.max(S,y,E),g=Math.min(S,y,E);M>.9&&g<.1&&(S<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function _(v,S){let y=v*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function d(){let v=new I,S=new I,y=new I,E=new I,M=new Ee,g=new Ee,T=new Ee;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),M.set(a[A+0],a[A+1]),g.set(a[A+2],a[A+3]),T.set(a[A+4],a[A+5]),E.copy(v).add(S).add(y).divideScalar(3);let N=f(E);x(M,A+0,v,N),x(g,A+2,S,N),x(T,A+4,y,N)}}function x(v,S,y,E){E<0&&v.x===1&&(a[S]=v.x-1),y.x===0&&y.z===0&&(a[S]=E/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},oa=class n extends Ko{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var la=class n extends ft{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,p=new I,h=new Ee,_=new I,d=new I,x=new I,f=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,_.x=m*1,_.y=-f,_.z=m*0,x.copy(_),_.normalize(),l.push(_.x,_.y,_.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:f=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,_.x=m*1,_.y=-f,_.z=m*0,d.copy(_),_.x+=x.x,_.y+=x.y,_.z+=x.z,_.normalize(),l.push(_.x,_.y,_.z),x.copy(d)}for(let v=0;v<=t;v++){let S=i+v*u*s,y=Math.sin(S),E=Math.cos(S);for(let M=0;M<=e.length-1;M++){p.x=e[M].x*y,p.y=e[M].y,p.z=e[M].x*E,a.push(p.x,p.y,p.z),h.x=v/t,h.y=M/(e.length-1),o.push(h.x,h.y);let g=l[3*M+0]*y,T=l[3*M+1],C=l[3*M+0]*E;c.push(g,T,C)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let y=S+v*e.length,E=y,M=y+e.length,g=y+e.length+1,T=y+1;r.push(E,M,T),r.push(g,T,M)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Wn=class n extends ft{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,p=e/o,h=t/l,_=[],d=[],x=[],f=[];for(let m=0;m<u;m++){let v=m*h-a;for(let S=0;S<c;S++){let y=S*p-r;d.push(y,-v,0),x.push(0,0,1),f.push(S/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let S=v+c*m,y=v+c*(m+1),E=v+1+c*(m+1),M=v+1+c*m;_.push(S,y,M),_.push(y,E,M)}this.setIndex(_),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ar=class n extends ft{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],p=new I,h=new I,_=[],d=[],x=[],f=[];for(let m=0;m<=i;m++){let v=[],S=m/i,y=a+S*o,E=e*Math.cos(y),M=Math.sqrt(e*e-E*E),g=0;m===0&&a===0?g=.5/t:m===i&&l===Math.PI&&(g=-.5/t);for(let T=0;T<=t;T++){let C=T/t,A=s+C*r;p.x=-M*Math.cos(A),p.y=E,p.z=M*Math.sin(A),d.push(p.x,p.y,p.z),h.copy(p).normalize(),x.push(h.x,h.y,h.z),f.push(C+g,1-S),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let S=u[m][v+1],y=u[m][v],E=u[m+1][v],M=u[m+1][v+1];(m!==0||a>0)&&_.push(S,y,M),(m!==i-1||l<Math.PI)&&_.push(y,E,M)}this.setIndex(_),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var or=class n extends ft{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],p=[],h=new I,_=new I,d=new I;for(let x=0;x<=i;x++){let f=a+x/i*o;for(let m=0;m<=s;m++){let v=m/s*r;_.x=(e+t*Math.cos(f))*Math.cos(v),_.y=(e+t*Math.cos(f))*Math.sin(v),_.z=t*Math.sin(f),c.push(_.x,_.y,_.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(_,h).normalize(),u.push(d.x,d.y,d.z),p.push(m/s),p.push(x/i)}}for(let x=1;x<=i;x++)for(let f=1;f<=s;f++){let m=(s+1)*x+f-1,v=(s+1)*(x-1)+f-1,S=(s+1)*(x-1)+f,y=(s+1)*x+f;l.push(m,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Md(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Md(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Kt(n){let e={};for(let t=0;t<n.length;t++){let i=ws(n[t]);for(let s in i)e[s]=i[s]}return e}function Md(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function bp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Nh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Ci={clone:ws,merge:Kt},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[i].value=new je().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lr=class extends pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ca=class extends on{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qo=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jo=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ao(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Xi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},el=class extends Xi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ch:r=e,o=2*t-i;break;case hh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:a=e,l=2*i-t;break;case hh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,_=this._weightNext,d=(i-t)/(s-t),x=d*d,f=x*d,m=-h*f+2*h*x-h*d,v=(1+h)*f+(-1.5-2*h)*x+(-.5+h)*d+1,S=(-1-_)*f+(1.5+_)*x+.5*d,y=_*f-_*x;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+v*a[c+E]+S*a[l+E]+y*a[p+E];return r}},tl=class extends Xi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),p=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*p+a[l+h]*u;return r}},nl=class extends Xi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},il=class extends Xi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let d=(i-t)/(s-t),x=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*d;return r}let h=o*2,_=e-1;for(let d=0;d!==o;++d){let x=a[c+d],f=a[l+d],m=_*h+d*2,v=p[m],S=p[m+1],y=e*h+d*2,E=u[y],M=u[y+1],g=Ap(i,t,v,E,s);r[d]=pf(g,x,S,M,f)}return r}};function pf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function wp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Ap(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=pf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=wp(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ao(e.settings)&&(i.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new il(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Io:t=this.InterpolantFactoryMethodSmooth;break;case oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Io;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ao(this.settings)&&(Sd(this.settings.inTangents,e),Sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ao(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&tp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Io,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,h=p-i,_=p+i;for(let d=0;d!==i;++d){let x=t[p+d];if(x!==t[h+d]||x!==t[_+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,h=a*i;for(let _=0;_!==i;++_)t[h+_]=t[p+_]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function bd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Ho;var qi=class extends xn{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Vr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends xn{constructor(e,t,i,s){super(e,t,i,s)}};sl.prototype.ValueTypeName="color";var rl=class extends xn{constructor(e,t,i,s){super(e,t,i,s)}};rl.prototype.ValueTypeName="number";var al=class extends Xi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},ha=class extends xn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends xn{constructor(e,t,i){super(e,t,i)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Vr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends xn{constructor(e,t,i,s){super(e,t,i,s)}};ol.prototype.ValueTypeName="vector";var ll=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let _=c[p],d=c[p+1];if(_.global&&(_.lastIndex=0),_.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new ll,cl=class{constructor(e){this.manager=e!==void 0?e:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},da=class extends ua{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ah=new je,Ed=new I,Td=new I,hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),Td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Td),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ah,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ro=new I,Co=new Wt,ni=new I,fa=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ro,Co,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ro,Co,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new I,wd=new Ee,Ad=new Ee,tn=class extends fa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,wd,Ad),t.subVectors(Ad,wd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var vs=class extends fa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dh=class extends hl{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new dh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $s=-90,Zs=1,cr=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn($s,Zs,e,t);s.layers=this.layers,this.add(s);let r=new tn($s,Zs,e,t);r.layers=this.layers,this.add(r);let a=new tn($s,Zs,e,t);a.layers=this.layers,this.add(a);let o=new tn($s,Zs,e,t);o.layers=this.layers,this.add(o);let l=new tn($s,Zs,e,t);l.layers=this.layers,this.add(l);let c=new tn($s,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===In)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,_),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},ul=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ma=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Rp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Rp(){this._document.hidden===!1&&this.reset()}var Uh="\\[\\]\\.:\\/",Cp=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",Pp="[^"+Uh.replace("\\.","")+"]",Ip=/((?:WC+[\/:])*)/.source.replace("WC",Fh),Lp=/(WCOD+)?/.source.replace("WCOD",Pp),Dp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Np=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Up=new RegExp("^"+Ip+Lp+Dp+Np+"$"),Fp=["material","materials","bones","map"],Po=["__proto__","constructor","prototype"],fh=class{constructor(e,t,i){let s=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cp,"")}static parseTrackName(e){let t=Up.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Fp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Po.includes(i)||Po.includes(t.objectIndex)||Po.includes(s)||Po.includes(r)){Ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=fh;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ev=new Float32Array(1);var ph=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Oh(n,e,t,i){let s=Op(i);switch(t){case Ah:return n*e;case gl:return n*e/s.components*s.byteLength;case _l:return n*e/s.components*s.byteLength;case Zi:return n*e*2/s.components*s.byteLength;case xl:return n*e*2/s.components*s.byteLength;case Rh:return n*e*3/s.components*s.byteLength;case qn:return n*e*4/s.components*s.byteLength;case vl:return n*e*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wa:case Aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ml:case bl:return Math.max(n,16)*Math.max(e,8)/4;case yl:case Sl:return Math.max(n,8)*Math.max(e,8)/2;case El:case Tl:case Al:case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wl:case Ra:case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yl:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ca:case Zl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Op(n){switch(n){case ln:case bh:return{byteLength:1,components:1};case dr:case Eh:case Nt:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Xn:case fl:case vn:return{byteLength:4,components:1};case Th:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Of(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function zp(n){let e=new WeakMap;function t(l,c){let u=l.array,p=l.usage,h=u.byteLength,_=n.createBuffer();n.bindBuffer(c,_),n.bufferData(c,u,p),l.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let p=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,p);else{h.sort(s);let _=0;for(let d=1;d<h.length;d++){let x=h[_],f=h[d];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++_,h[_]=f)}h.length=_+1;for(let d=0,x=h.length;d<x;d++){let f=h[d];n.bufferSubData(u,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jp=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cm=`#define PI 3.141592653589793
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
} // validated`,hm=`vec3 transformedNormal = objectNormal;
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
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Im=`#ifdef USE_ANISOTROPY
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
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
#endif`,Om=`uniform sampler2D dfgLUT;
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
}`,Bm=`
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zm=`#if defined( USE_POINTS_UV )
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
#endif`,Jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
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
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform float backgroundBlurriness;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,$g=`#define DISTANCE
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,e1=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define MATCAP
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
}`,s1=`#define MATCAP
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
}`,r1=`#define NORMAL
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
}`,a1=`#define NORMAL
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
}`,o1=`#define PHONG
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
}`,l1=`#define PHONG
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
}`,c1=`#define STANDARD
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
}`,h1=`#define STANDARD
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
}`,u1=`#define TOON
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
}`,d1=`#define TOON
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
}`,f1=`uniform float size;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 color;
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
}`,_1=`uniform float rotation;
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
}`,x1=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:kp,alphahash_pars_fragment:Hp,alphamap_fragment:Vp,alphamap_pars_fragment:Gp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:qp,aomap_pars_fragment:Yp,batching_pars_vertex:$p,batching_vertex:Zp,begin_vertex:Jp,beginnormal_vertex:Kp,bsdfs:Qp,iridescence_fragment:jp,bumpmap_pars_fragment:em,clipping_planes_fragment:tm,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:am,color_pars_vertex:om,color_vertex:lm,common:cm,defaultnormal_vertex:hm,displacementmap_pars_vertex:um,displacementmap_vertex:dm,emissivemap_fragment:fm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:_m,envmap_common_pars_fragment:xm,envmap_pars_fragment:vm,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Im,envmap_vertex:Mm,fog_vertex:Sm,fog_pars_vertex:bm,fog_fragment:Em,fog_pars_fragment:Tm,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Am,lights_lambert_fragment:Rm,lights_lambert_pars_fragment:Cm,lights_pars_begin:Pm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Dm,lights_phong_fragment:Nm,lights_phong_pars_fragment:Um,lights_physical_fragment:Fm,lights_physical_pars_fragment:Om,lights_fragment_begin:Bm,lights_fragment_maps:zm,lights_fragment_end:km,lightprobes_pars_fragment:Hm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:Xm,map_fragment:qm,map_pars_fragment:Ym,map_particle_fragment:$m,map_particle_pars_fragment:Zm,metalnessmap_fragment:Jm,metalnessmap_pars_fragment:Km,morphinstance_vertex:Qm,morphcolor_vertex:jm,morphnormal_vertex:eg,morphtarget_pars_vertex:tg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:ag,normal_vertex:og,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:dg,opaque_fragment:fg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:_g,dithering_pars_fragment:xg,roughnessmap_fragment:vg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:Sg,shadowmap_vertex:bg,shadowmask_pars_fragment:Eg,skinbase_vertex:Tg,skinning_pars_vertex:wg,skinning_vertex:Ag,skinnormal_vertex:Rg,specularmap_fragment:Cg,specularmap_pars_fragment:Pg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Lg,transmission_fragment:Dg,transmission_pars_fragment:Ng,uv_pars_fragment:Ug,uv_pars_vertex:Fg,uv_vertex:Og,worldpos_vertex:Bg,background_vert:zg,background_frag:kg,backgroundCube_vert:Hg,backgroundCube_frag:Vg,cube_vert:Gg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distance_vert:Yg,distance_frag:$g,equirect_vert:Zg,equirect_frag:Jg,linedashed_vert:Kg,linedashed_frag:Qg,meshbasic_vert:jg,meshbasic_frag:e1,meshlambert_vert:t1,meshlambert_frag:n1,meshmatcap_vert:i1,meshmatcap_frag:s1,meshnormal_vert:r1,meshnormal_frag:a1,meshphong_vert:o1,meshphong_frag:l1,meshphysical_vert:c1,meshphysical_frag:h1,meshtoon_vert:u1,meshtoon_frag:d1,points_vert:f1,points_frag:p1,shadow_vert:m1,shadow_frag:g1,sprite_vert:_1,sprite_frag:x1},La=class extends Rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new pt({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Ei});r.uniforms.tEquirect.value=t;let a=new Je(s,r),o=t.minFilter;return t.minFilter===bs&&(t.minFilter=nn),new cr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},tc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cr(1,10,null),this._boxMesh=new Je(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===wi||e.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(n,e,t){return new La(n,{minFilter:bs,generateMipmaps:e,type:Nt,colorSpace:Gr,depthBuffer:t})}function mr(n,e,t){return new pt({name:n,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:Xt,blending:Ei,depthTest:!1,depthWrite:!1})}function gf(n){return mr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(n){return mr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var v1=256,xf=256,y1=512,kh=class{constructor(e){this._cubeMapGenerator=new tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Kl(6/r),16),v1),o=Math.min(2*a,xf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=nc(a,!1,!1),i.texture.minFilter=nn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=M1());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(p.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===wi||e.mapping===$i?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Kl(s),xf),y1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function M1(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ge={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},fi={basic:{uniforms:Kt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Kt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Kt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Kt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Kt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ye(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Kt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Kt([ge.points,ge.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Kt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Kt([ge.common,ge.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Kt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Kt([ge.sprite,ge.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Kt([ge.common,ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Kt([ge.lights,ge.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};fi.physical={uniforms:Kt([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var jl={r:0,b:0,g:0},S1=new je,Bf=new Be;Bf.set(-1,0,0,0,1,0,0,0,1);function b1(n,e,t,i,s,r){let a=new ye(0),o=s===!0?0:1,l,c,u=null,p=0,h=null,_=new WeakMap,d=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let g=M.mapping;(g===wi||g===$i||g===Sa||g===ba)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(E):M=e.get(M)}return M}function f(E){let M=E.background,g=_.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},_.set(E,g));let T=E.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==T){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;d===null&&(d=new kh(n)),g.renderTarget=d.fromTexture(M,T,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function m(E){let M=!1,g=x(E);g===null?S(a,o):g&&g.isColor&&(S(g,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,M){let g=x(M);g&&g.isCubeTexture?(c===void 0&&(c=new Je(new _n(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:ws(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bf),c.material.toneMapped=$e.getTransfer(g.colorSpace)!==tt,(u!==g||p!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,p=g.version,h=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Je(new Wn(2,2),new pt({name:"BackgroundMaterial",uniforms:ws(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=$e.getTransfer(g.colorSpace)!==tt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||p!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,p=g.version,h=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,M){E.getRGB(jl,Nh(n)),t.buffers.color.setClear(jl.r,jl.g,jl.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:m,addToRenderList:v,dispose:y}}function E1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(N,B,L,z,U){let q=!1,k=p(N,z,L,B);r!==k&&(r=k,c(r.object)),q=_(N,z,L,U),q&&d(N,z,L,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(N,B,L,z),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function p(N,B,L,z){let U=z.wireframe===!0,q=i[B.id];q===void 0&&(q={},i[B.id]=q);let k=N.isInstancedMesh===!0?N.id:0,X=q[k];X===void 0&&(X={},q[k]=X);let O=X[L.id];O===void 0&&(O={},X[L.id]=O);let G=O[U];return G===void 0&&(G=h(l()),O[U]=G),G}function h(N){let B=[],L=[],z=[];for(let U=0;U<t;U++)B[U]=0,L[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:z,object:N,attributes:{},index:null}}function _(N,B,L,z){let U=r.attributes,q=B.attributes,k=0,X=L.getAttributes();for(let O in X)if(X[O].location>=0){let j=U[O],se=q[O];if(se===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(se=N.instanceColor)),j===void 0||j.attribute!==se||se&&j.data!==se.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function d(N,B,L,z){let U={},q=B.attributes,k=0,X=L.getAttributes();for(let O in X)if(X[O].location>=0){let j=q[O];j===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(j=N.instanceColor));let se={};se.attribute=j,j&&j.data&&(se.data=j.data),U[O]=se,k++}r.attributes=U,r.attributesNum=k,r.index=z}function x(){let N=r.newAttributes;for(let B=0,L=N.length;B<L;B++)N[B]=0}function f(N){m(N,0)}function m(N,B){let L=r.newAttributes,z=r.enabledAttributes,U=r.attributeDivisors;L[N]=1,z[N]===0&&(n.enableVertexAttribArray(N),z[N]=1),U[N]!==B&&(n.vertexAttribDivisor(N,B),U[N]=B)}function v(){let N=r.newAttributes,B=r.enabledAttributes;for(let L=0,z=B.length;L<z;L++)B[L]!==N[L]&&(n.disableVertexAttribArray(L),B[L]=0)}function S(N,B,L,z,U,q,k){k===!0?n.vertexAttribIPointer(N,B,L,U,q):n.vertexAttribPointer(N,B,L,z,U,q)}function y(N,B,L,z){x();let U=z.attributes,q=L.getAttributes(),k=B.defaultAttributeValues;for(let X in q){let O=q[X];if(O.location>=0){let G=U[X];if(G===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(G=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(G=N.instanceColor)),G!==void 0){let j=G.normalized,se=G.itemSize,Oe=e.get(G);if(Oe===void 0)continue;let Z=Oe.buffer,le=Oe.type,ve=Oe.bytesPerElement,Re=le===n.INT||le===n.UNSIGNED_INT||G.gpuType===fl;if(G.isInterleavedBufferAttribute){let _e=G.data,He=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Ct=G.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Le=0;Le<O.locationSize;Le++)m(O.location+Le,_e.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Le=0;Le<O.locationSize;Le++)f(O.location+Le);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Le=0;Le<O.locationSize;Le++)S(O.location+Le,se/O.locationSize,le,j,He*ve,(Ct+se/O.locationSize*Le)*ve,Re)}else{if(G.isInstancedBufferAttribute){for(let _e=0;_e<O.locationSize;_e++)m(O.location+_e,G.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let _e=0;_e<O.locationSize;_e++)f(O.location+_e);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let _e=0;_e<O.locationSize;_e++)S(O.location+_e,se/O.locationSize,le,j,se*ve,se/O.locationSize*_e*ve,Re)}}else if(k!==void 0){let j=k[X];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(O.location,j);break;case 3:n.vertexAttrib3fv(O.location,j);break;case 4:n.vertexAttrib4fv(O.location,j);break;default:n.vertexAttrib1fv(O.location,j)}}}}v()}function E(){C();for(let N in i){let B=i[N];for(let L in B){let z=B[L];for(let U in z){let q=z[U];for(let k in q)u(q[k].object),delete q[k];delete z[U]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let B=i[N.id];for(let L in B){let z=B[L];for(let U in z){let q=z[U];for(let k in q)u(q[k].object),delete q[k];delete z[U]}}delete i[N.id]}function g(N){for(let B in i){let L=i[B];for(let z in L){let U=L[z];if(U[N.id]===void 0)continue;let q=U[N.id];for(let k in q)u(q[k].object),delete q[k];delete U[N.id]}}}function T(N){for(let B in i){let L=i[B],z=N.isInstancedMesh===!0?N.id:0,U=L[z];if(U!==void 0){for(let q in U){let k=U[q];for(let X in k)u(k[X].object),delete k[X];delete U[q]}delete L[z],Object.keys(L).length===0&&delete i[B]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:f,disableUnusedAttributes:v}}function T1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let _=0;_<u;_++)h+=c[_];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function w1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==qn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let T=g===Nt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ln&&g!==vn&&!T&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ie("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:_,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:M}}function A1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Vn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let _=p.length!==0||h||i!==0||s;return s=h,i=p.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,_){let d=p.clippingPlanes,x=p.clipIntersection,f=p.clipShadows,m=n.get(p);if(!s||d===null||d.length===0||r&&!f)r?u(null):c();else{let v=r?0:i,S=v*4,y=m.clippingState||null;l.value=y,y=u(d,h,S,_);for(let E=0;E!==S;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,_,d){let x=p!==null?p.length:0,f=null;if(x!==0){if(f=l.value,d!==!0||f===null){let m=_+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let S=0,y=_;S!==x;++S,y+=4)a.copy(p[S]).applyMatrix4(v,o),a.normal.toArray(f,y),f[y+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}var vf=256,R1=3,C1=20,zf=256,kf=16,P1=3,I1=new I,L1=new ye,pr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=I1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,_=l.autoClearDepth,d=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(L1));let f=new cr(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=_,l.autoClearStencil=d,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vf,Kl(e))}_fromTexture(e,t){e.mapping===wi||e.mapping===$i?this._setSize(e.image.length===0?vf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=nc(e,!1,!1),i=Math.log2(e)-R1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=D1(),this._integrationMaterial=N1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-P1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(zf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=U1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function D1(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zf}u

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
	`)}function N1(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function U1(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C1}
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
	`)}function F1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,_=!1){return h==null?null:_?a(h):r(h)}function r(h){if(h&&h.isTexture){let _=h.mapping;if(_===Sa||_===ba)if(e.has(h)){let d=e.get(h).texture;return o(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let x=new La(d.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let _=h.mapping,d=_===Sa||_===ba,x=_===wi||_===$i;if(d||x){let f=t.get(h),m=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new pr(n)),f=d?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let v=h.image;return d&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new pr(n)),f=d?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,_){return _===Sa?h.mapping=wi:_===ba&&(h.mapping=$i),h}function l(h){let _=0,d=6;for(let x=0;x<d;x++)h[x]!==void 0&&_++;return _===d}function c(h){let _=h.target;_.removeEventListener("dispose",c);let d=e.get(_);d!==void 0&&(e.delete(_),d.dispose())}function u(h){let _=h.target;_.removeEventListener("dispose",u);let d=t.get(_);d!==void 0&&(t.delete(_),d.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function O1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ln("WebGLRenderer: "+i+" extension not supported."),s}}}function B1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let f in d.attributes)e.remove(d.attributes[f]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let x=r.get(d);x&&(e.remove(x),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(d){let x=d.attributes;for(let f in x)e.update(x[f],n.ARRAY_BUFFER)}function p(d){let x=d.index,f=d.attributes.position,m=0;if(f===void 0)return;let v=x!==null?x.count:f.count-1,S=f.count>=65535?Qr:Kr,y=new S(Math.ceil(v/3)*6,1),E=y.array;if(x!==null){let g=x.array;m=x.version;for(let T=0,C=0;T<v;T+=3){let A=g[T+0],N=g[T+1],B=g[T+2];E[C++]=A,E[C++]=N,E[C++]=N,E[C++]=B,E[C++]=B,E[C++]=A}}else{m=f.version;for(let g=0,T=0;g<v;g+=3){let C=g+0,A=g+1,N=g+2;E[T++]=C,E[T++]=A,E[T++]=A,E[T++]=N,E[T++]=N,E[T++]=C}}y.version=m;let M=r.get(d);M&&e.remove(M),r.set(d,y)}function h(d){let x=r.get(d);if(x){let f=d.index;f!==null&&x.version<f.version&&p(d)}else p(d);return r.get(d)}function _(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:_}}function z1(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){n.drawElements(i,h,r,p*a),t.update(h,i,1)}function c(p,h,_){_!==0&&(n.drawElementsInstanced(i,h,r,p*a,_),t.update(h,i,_))}function u(p,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,p,0,_);let x=0;for(let f=0;f<_;f++)x+=h[f];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function k1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function H1(n,e,t){let i=new WeakMap,s=new dt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==p){let C=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let _=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;_===!0&&(S=1),d===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*E*4*p),g=new Yr(M,y,E,p);g.type=vn,g.needsUpdate=!0;let T=S*4;for(let A=0;A<p;A++){let N=f[A],B=m[A],L=v[A],z=y*E*4*A;for(let U=0;U<N.count;U++){let q=U*T;_===!0&&(s.fromBufferAttribute(N,U),M[z+q+0]=s.x,M[z+q+1]=s.y,M[z+q+2]=s.z,M[z+q+3]=0),d===!0&&(s.fromBufferAttribute(B,U),M[z+q+4]=s.x,M[z+q+5]=s.y,M[z+q+6]=s.z,M[z+q+7]=0),x===!0&&(s.fromBufferAttribute(L,U),M[z+q+8]=s.x,M[z+q+9]=s.y,M[z+q+10]=s.z,M[z+q+11]=L.itemSize===4?s.w:1)}}h={count:p,texture:g,size:new Ee(y,E)},i.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let x=0;x<c.length;x++)_+=c[x];let d=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function V1(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,h=e.get(c,p);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let _=c.skeleton;r.get(_)!==u&&(_.update(),r.set(_,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var G1={[ga]:"LINEAR_TONE_MAPPING",[_a]:"REINHARD_TONE_MAPPING",[xa]:"CINEON_TONE_MAPPING",[Ss]:"ACES_FILMIC_TONE_MAPPING",[ya]:"AGX_TONE_MAPPING",[Ma]:"NEUTRAL_TONE_MAPPING",[va]:"CUSTOM_TONE_MAPPING"};function W1(n,e,t,i,s,r){let a=new Rt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ft;u.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let p=new lr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Je(u,p),_=new vs(-1,1,1,-1,0,1),d=null,x=null,f=!1,m,v=null,S=[],y=!1,E=performance.now();this.setSize=function(M,g){a.setSize(M,g),o!==null&&o.setSize(M,g),l!==null&&l.setSize(M,g);for(let T=0;T<S.length;T++){let C=S[T];C.setSize&&C.setSize(M,g)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let g=a.width,T=a.height;S.length>0&&o===null&&(o=new Rt(g,T,{type:Nt,depthBuffer:!1,stencilBuffer:!1}),l=new Rt(g,T,{type:Nt,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new bi(g,T),r===!0&&(c.format=ui,c.type=Es)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<S.length;A++){let N=S[A];N.setSize&&N.setSize(g,T),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,g){if(f||M.toneMapping===hi&&S.length===0)return!1;if(v=g,g!==null){let T=g.width,C=g.height;(a.width!==T||a.height!==C)&&this.setSize(T,C)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=hi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,f=!0;let g=performance.now(),T=(g-E)/1e3;E=g;let C=a,A=o;for(let N=0;N<S.length;N++){let B=S[N];B.enabled!==!1&&(B.render(M,A,C,T),B.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(d!==M.outputColorSpace||x!==M.toneMapping){d=M.outputColorSpace,x=M.toneMapping,p.defines={},$e.getTransfer(d)===tt&&(p.defines.SRGB_TRANSFER="");let N=G1[x];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(v),M.render(h,_),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}var Hf=new sn,Vf=new bi(1,1),Gf=new ra(1),Wf=new Yr,Xf=new Xo,qf=new sa,yf=[],Mf=[],Sf=new Float32Array(16),bf=new Float32Array(9),Ef=new Float32Array(4);function gr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=yf[s];if(r===void 0&&(r=new Float32Array(s),yf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sc(n,e){let t=Mf[e];t===void 0&&(t=new Int32Array(e),Mf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function X1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function Y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function $1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function Z1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,i))return;Ef.set(i),n.uniformMatrix2fv(this.addr,!1,Ef),Ft(t,i)}}function J1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,i))return;bf.set(i),n.uniformMatrix3fv(this.addr,!1,bf),Ft(t,i)}}function K1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,i))return;Sf.set(i),n.uniformMatrix4fv(this.addr,!1,Sf),Ft(t,i)}}function Q1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function j1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function n_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function rc(n){return n.version===0&&(n.compareFunction=Ih,n.needsUpdate=!0),n}function a_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=rc(Vf):r=Hf,t.setTexture2D(e||r,s)}function o_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Xf,s)}function l_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=rc(Gf):r=qf,t.setTextureCube(e||r,s)}function c_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Wf,s)}function h_(n){switch(n){case 5126:return X1;case 35664:return q1;case 35665:return Y1;case 35666:return $1;case 35674:return Z1;case 35675:return J1;case 35676:return K1;case 5124:case 35670:return Q1;case 35667:case 35671:return j1;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function u_(n,e){n.uniform1fv(this.addr,e)}function d_(n,e){let t=gr(e,this.size,2);n.uniform2fv(this.addr,t)}function f_(n,e){let t=gr(e,this.size,3);n.uniform3fv(this.addr,t)}function p_(n,e){let t=gr(e,this.size,4);n.uniform4fv(this.addr,t)}function m_(n,e){let t=gr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function g_(n,e){let t=gr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function __(n,e){let t=gr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function x_(n,e){n.uniform1iv(this.addr,e)}function v_(n,e){n.uniform2iv(this.addr,e)}function y_(n,e){n.uniform3iv(this.addr,e)}function M_(n,e){n.uniform4iv(this.addr,e)}function S_(n,e){n.uniform1uiv(this.addr,e)}function b_(n,e){n.uniform2uiv(this.addr,e)}function E_(n,e){n.uniform3uiv(this.addr,e)}function T_(n,e){n.uniform4uiv(this.addr,e)}function w_(n,e,t){let i=this.cache,s=e.length,r=sc(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=rc(Vf):a=Hf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function A_(n,e,t){let i=this.cache,s=e.length,r=sc(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xf,r[a])}function R_(n,e,t){let i=this.cache,s=e.length,r=sc(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=rc(Gf):a=qf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function C_(n,e,t){let i=this.cache,s=e.length,r=sc(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wf,r[a])}function P_(n){switch(n){case 5126:return u_;case 35664:return d_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return __;case 5124:case 35670:return x_;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return b_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}var Hh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h_(t.type)}},Vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P_(t.type)}},Gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function Tf(n,e){n.seq.push(e),n.map[e.id]=e}function I_(n,e,t){let i=n.name,s=i.length;for(Bh.lastIndex=0;;){let r=Bh.exec(i),a=Bh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tf(t,c===void 0?new Hh(o,n,e):new Vh(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Gh(o),Tf(t,p)),t=p}}}var fr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);I_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function wf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var L_=37297,D_=0;function N_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Af=new Be;function U_(n){$e._getMatrix(Af,$e.workingColorSpace,n);let e=`mat3( ${Af.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case Wr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+N_(n.getShaderSource(e),o)}else return r}function F_(n,e){let t=U_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O_={[ga]:"Linear",[_a]:"Reinhard",[xa]:"Cineon",[Ss]:"ACESFilmic",[ya]:"AgX",[Ma]:"Neutral",[va]:"Custom"};function B_(n,e){let t=O_[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ec=new I;function z_(){$e.getLuminanceCoefficients(ec);let n=ec.x.toFixed(4),e=ec.y.toFixed(4),t=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function H_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function V_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ia(n){return n!==""}function Cf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(n){return n.replace(G_,W_)}function W_(n,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wh(t)}var X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(n){return n.replace(X_,q_)}function q_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Y_={[ys]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function $_(n){return Y_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z_={[$i]:"ENVMAP_MODE_REFRACTION"};function J_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Z_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K_={[yh]:"ENVMAP_BLENDING_MULTIPLY",[Zd]:"ENVMAP_BLENDING_MIX",[Jd]:"ENVMAP_BLENDING_ADD"};function Q_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":K_[n.combine]||"ENVMAP_BLENDING_NONE"}function j_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=$_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=J_(t),p=Q_(t),h=k_(t),_=H_(r),d=s.createProgram(),x,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ia).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ia).join(`
`),f.length>0&&(f+=`
`)):(x=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),f=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?We.tonemapping_pars_fragment:"",t.toneMapping!==hi?B_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,F_("linearToOutputTexel",t.outputColorSpace),z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),a=Wh(a),a=Cf(a,t),a=Pf(a,t),o=Wh(o),o=Cf(o,t),o=Pf(o,t),a=If(a),o=If(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=m+x+a,S=m+f+o,y=wf(s,s.VERTEX_SHADER,v),E=wf(s,s.FRAGMENT_SHADER,S);s.attachShader(d,y),s.attachShader(d,E),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(A){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(d)||"",B=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(E)||"",z=N.trim(),U=B.trim(),q=L.trim(),k=!0,X=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,y,E);else{let O=Rf(s,y,"vertex"),G=Rf(s,E,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+O+`
`+G)}else z!==""?Ie("WebGLProgram: Program Info Log:",z):(U===""||q==="")&&(X=!1);X&&(A.diagnostics={runnable:k,programLog:z,vertexShader:{log:U,prefix:x},fragmentShader:{log:q,prefix:f}})}s.deleteShader(y),s.deleteShader(E),g=new fr(s,d),T=V_(s,d)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,L_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D_++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=E,this}var ex=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new qh(e),t.set(e,i)),i}},qh=class{constructor(e){this.id=ex++,this.code=e,this.usedTimes=0}};function tx(n){return n===Zi||n===Ra||n===Ca}function nx(n,e,t,i,s,r){let a=new $r,o=new Xh,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return l.add(g),g===0?"uv":`uv${g}`}function d(g,T,C,A,N,B){let L=A.fog,z=N.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=e.get(g.envMap||U,q),X=h[g.type],O=i.precision;g.precision!==null&&(O=i.getMaxPrecision(g.precision),O!==g.precision&&Ie("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let G=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,j=G!==void 0?G.length:0,se=0;z.morphAttributes.position!==void 0&&(se=1),z.morphAttributes.normal!==void 0&&(se=2),z.morphAttributes.color!==void 0&&(se=3);let Oe,Z,le,ve;if(X){let me=fi[X];Oe=me.vertexShader,Z=me.fragmentShader}else{Oe=g.vertexShader,Z=g.fragmentShader;let me=o.getVertexShaderStage(g),Ge=o.getFragmentShaderStage(g);o.update(g,me,Ge),le=me.id,ve=Ge.id}let Re=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),He=N.isInstancedMesh===!0,Ct=N.isBatchedMesh===!0,Le=!!g.map,st=!!g.matcap,xt=!!k,Ke=xt&&k.isPMREMTexture===!0,Vt=!!g.aoMap,Tt=!!g.lightMap,wn=!!g.bumpMap&&g.wireframe===!1,vt=!!g.normalMap,Un=!!g.displacementMap,Gt=!!g.emissiveMap,pn=!!g.metalnessMap,An=!!g.roughnessMap,Rn=g.anisotropy>0,F=g.clearcoat>0,Cn=g.diffuseRoughness>0,yt=g.dispersion>0,Mt=g.retroreflectivity>0,ce=g.iridescence>0,Lt=g.sheen>0,De=g.transmission>0,ze=Rn&&!!g.anisotropyMap,R=F&&!!g.clearcoatMap,b=F&&!!g.clearcoatNormalMap,H=F&&!!g.clearcoatRoughnessMap,te=Cn&&!!g.diffuseRoughnessMap,Q=ce&&!!g.iridescenceMap,ae=ce&&!!g.iridescenceThicknessMap,he=Lt&&!!g.sheenColorMap,J=Lt&&!!g.sheenRoughnessMap,K=!!g.specularMap,oe=!!g.specularColorMap,Me=!!g.specularIntensityMap,P=De&&!!g.transmissionMap,$=De&&!!g.thicknessMap,ne=!!g.gradientMap,re=!!g.alphaMap,fe=g.alphaTest>0,pe=!!g.alphaHash,Ne=!!g.extensions,ie=hi;g.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ie=n.toneMapping);let Ve=Ke?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,we={shaderID:X,shaderType:g.type,shaderName:g.name,vertexShader:Oe,fragmentShader:Z,defines:g.defines,customVertexShaderID:le,customFragmentShaderID:ve,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:Ct,batchingColor:Ct&&N._colorsTexture!==null,instancing:He,instancingColor:He&&N.instanceColor!==null,instancingMorph:He&&N.morphTexture!==null,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Le,matcap:st,envMap:xt,envMapMode:xt&&k.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?Ve.length-1:null,envMapSize:Ke?Ve[0].width:null,aoMap:Vt,lightMap:Tt,bumpMap:wn,normalMap:vt,displacementMap:Un,emissiveMap:Gt,normalMapObjectSpace:vt&&g.normalMapType===jd,normalMapTangentSpace:vt&&g.normalMapType===Jl,packedNormalMap:vt&&g.normalMapType===Jl&&tx(g.normalMap.format),metalnessMap:pn,roughnessMap:An,anisotropy:Rn,anisotropyMap:ze,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:Cn,diffuseRoughnessMap:te,dispersion:yt,retroreflection:Mt,iridescence:ce,iridescenceMap:Q,iridescenceThicknessMap:ae,sheen:Lt,sheenColorMap:he,sheenRoughnessMap:J,specularMap:K,specularColorMap:oe,specularIntensityMap:Me,transmission:De,transmissionMap:P,thicknessMap:$,gradientMap:ne,opaque:g.transparent===!1&&g.blending===ur&&g.alphaToCoverage===!1,alphaMap:re,alphaTest:fe,alphaHash:pe,combine:g.combine,mapUv:Le&&_(g.map.channel),aoMapUv:Vt&&_(g.aoMap.channel),lightMapUv:Tt&&_(g.lightMap.channel),bumpMapUv:wn&&_(g.bumpMap.channel),normalMapUv:vt&&_(g.normalMap.channel),displacementMapUv:Un&&_(g.displacementMap.channel),emissiveMapUv:Gt&&_(g.emissiveMap.channel),metalnessMapUv:pn&&_(g.metalnessMap.channel),roughnessMapUv:An&&_(g.roughnessMap.channel),anisotropyMapUv:ze&&_(g.anisotropyMap.channel),clearcoatMapUv:R&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&_(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&_(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:he&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&_(g.sheenRoughnessMap.channel),specularMapUv:K&&_(g.specularMap.channel),specularColorMapUv:oe&&_(g.specularColorMap.channel),specularIntensityMapUv:Me&&_(g.specularIntensityMap.channel),transmissionMapUv:P&&_(g.transmissionMap.channel),thicknessMapUv:$&&_(g.thicknessMap.channel),alphaMapUv:re&&_(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(vt||Rn),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Le||re),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&vt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:se,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:Le&&g.map.isVideoTexture===!0&&$e.getTransfer(g.map.colorSpace)===tt,decodeVideoTextureEmissive:Gt&&g.emissiveMap.isVideoTexture===!0&&$e.getTransfer(g.emissiveMap.colorSpace)===tt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===_t,flipSided:g.side===Xt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ne&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&g.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function x(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)T.push(C),T.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(f(T,g),m(T,g)),T.push(g.customProgramCacheKey),T.join()}function f(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function m(g,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let T=h[g.type],C;if(T){let A=fi[T];C=Ci.clone(A.uniforms)}else C=g.uniforms;return C}function S(g,T){let C=u.get(T);return C!==void 0?++C.usedTimes:(C=new j_(n,T,g,s),c.push(C),u.set(T,C)),C}function y(g){if(--g.usedTimes===0){let T=c.indexOf(g);c[T]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function M(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:M}}function ix(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function sx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Df(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let _=0;return h.isInstancedMesh&&(_+=2),h.isSkinnedMesh&&(_+=1),_}function o(h,_,d,x,f,m){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:_,material:d,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:f,group:m},n[e]=v):(v.id=h.id,v.object=h,v.geometry=_,v.material=d,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=f,v.group=m),e++,v}function l(h,_,d,x,f,m,v){v.reversedDepth===!0&&(f=-f);let S=o(h,_,d,x,f,m);d.transmission>0?i.push(S):d.transparent===!0?s.push(S):t.push(S)}function c(h,_,d,x,f,m){let v=o(h,_,d,x,f,m);d.transmission>0?i.unshift(v):d.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,_){t.length>1&&t.sort(h||sx),i.length>1&&i.sort(_||Df),s.length>1&&s.sort(_||Df)}function p(){for(let h=e,_=n.length;h<_;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function rx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Nf,n.set(i,[a])):s>=r.length?(a=new Nf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ax(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new ye};break;case"SpotLight":t={position:new I,direction:new I,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function ox(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var lx=0;function cx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hx(n){let e=new ax,t=ox(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new je,a=new je;function o(c){let u=0,p=0,h=0,_=0,d=0,x=0,f=0,m=0,v=0,S=0,y=0,E=0,M=0,g=0,T=0,C=0;c.sort(cx);for(let N=0,B=c.length;N<B;N++){let L=c[N],z=L.color,U=L.intensity,q=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Zi?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=z.r*U,p+=z.g*U,h+=z.b*U;else if(L.isSunLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,G=t.get(L);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[d]=G,i.sunShadowMap[d]=k;let j=O.getViewportCount();for(let se=0;se<j;se++)i.sunShadowMatrix[x+se]=O.getMatrix(se),i.sunShadowCascade[x+se]=O._cascadeData[se];x+=j,d++}i.sun[_]=X,_++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,G=t.get(L);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=L.shadow.matrix,E++}i.directional[f]=X,f++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(z).multiplyScalar(U),X.distance=q,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[v]=X;let O=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,O.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[v]=O.matrix,L.castShadow){let G=t.get(L);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=k,g++}v++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(z).multiplyScalar(U),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=X,S++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let O=L.shadow,G=t.get(L);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,G.shadowCameraNear=O.camera.near,G.shadowCameraFar=O.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=L.shadow.matrix,M++}i.point[m]=X,m++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(U),X.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[y]=X,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;let A=i.hash;(A.sunLength!==_||A.directionalLength!==f||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==S||A.hemiLength!==y||A.numSunShadows!==d||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==g||A.numSpotMaps!==T)&&(i.sun.length=_,i.directional.length=f,i.spot.length=v,i.rectArea.length=S,i.point.length=m,i.hemi.length=y,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+T-C,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=C,A.sunLength=_,A.directionalLength=f,A.pointLength=m,A.spotLength=v,A.rectAreaLength=S,A.hemiLength=y,A.numSunShadows=d,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=g,A.numSpotMaps=T,i.version=lx++)}function l(c,u){let p=0,h=0,_=0,d=0,x=0,f=0,m=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),p++}else if(y.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),h++}else if(y.isSpotLight){let E=i.spot[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let E=i.point[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),_++}else if(y.isHemisphereLight){let E=i.hemi[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function Uf(n){let e=new hx(n),t=[],i=[],s=[];function r(p){u.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ux(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Uf(n),e.set(s,[o])):r>=a.length?(o=new Uf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`,px=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],mx=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ff=new je,Pa=new I,zh=new I;function gx(n,e,t){let i=new Gi,s=new Ee,r=new Ee,a=new dt,o=new Qo,l=new jo,c={},u=t.maxTextureSize,p={[ci]:Xt,[Xt]:ci,[_t]:_t},h=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:dx,fragmentShader:fx}),_=h.clone();_.defines.HORIZONTAL_PASS=1;let d=new ft;d.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Je(d,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ys;let m=this.type;this.render=function(M,g,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===Pd&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ys);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ei),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=m!==this.type;L&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(U=>U.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,U=M.length;z<U;z++){let q=M[z],k=q.shadow;if(k===void 0){Ie("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let X=k.getFrameExtents();s.multiply(X),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,k.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=O,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===hr){if(q.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Rt(s.x,s.y,{format:Zi,type:Nt,minFilter:nn,magFilter:nn,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new bi(s.x,s.y,vn),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=si,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=bt,k.map.depthTexture.magFilter=bt}else q.isPointLight?(k.map=new La(s.x),k.map.depthTexture=new ra(s.x,Xn)):(k.map=new Rt(s.x,s.y),k.map.depthTexture=new bi(s.x,s.y,Xn)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=si,this.type===ys?(k.map.depthTexture.compareFunction=O?Ph:Ch,k.map.depthTexture.minFilter=nn,k.map.depthTexture.magFilter=nn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=bt,k.map.depthTexture.magFilter=bt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let G=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,T);let j=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let se=0;se<G;se++){let Oe=k.getCamera(se);if(q.isPointLight){let Z=k.camera,le=k.matrix,ve=q.distance||Z.far;ve!==Z.far&&(Z.far=ve,Z.updateProjectionMatrix()),Pa.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Pa),zh.copy(Z.position),zh.add(px[se]),Z.up.copy(mx[se]),Z.lookAt(zh),Z.updateMatrixWorld(),le.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Ff.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Ff,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,se),n.clear();else{se===0&&(n.setRenderTarget(k.map),n.clear());let Z=k.getViewport(se);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(a)}i=k.getFrustum(se),y(g,T,Oe,q,j,this.type)}k.isPointLightShadow!==!0&&this.type===hr&&v(k,T),k.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(C,A,N)};function v(M,g){let T=e.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,_.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),M.mapPass===null?M.mapPass=new Rt(s.x,s.y,{format:Zi,type:Nt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(g,null,T,h,x,null),_.uniforms.shadow_pass.value=M.mapPass.texture,_.uniforms.resolution.value.set(M.map.width,M.map.height),_.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(g,null,T,_,x,null)}function S(M,g,T,C){let A=null,N=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)A=N;else if(A=T.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=A.uuid,L=g.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let U=z[L];U===void 0&&(U=A.clone(),z[L]=U,g.addEventListener("dispose",E)),A=U}if(A.visible=g.visible,A.wireframe=g.wireframe,C===hr?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:p[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=n.properties.get(A);B.light=T}return A}function y(M,g,T,C,A,N){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===hr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let z=e.update(M),U=M.material;if(Array.isArray(U)){let q=z.groups;for(let k=0,X=q.length;k<X;k++){let O=q[k],G=U[O.materialIndex];if(G&&G.visible){let j=S(M,G,C,N);M.onBeforeShadow(n,M,g,T,z,j,O),n.renderBufferDirect(T,null,z,j,M,O),M.onAfterShadow(n,M,g,T,z,j,O)}}}else if(U.visible){let q=S(M,U,C,N);M.onBeforeShadow(n,M,g,T,z,q,null),n.renderBufferDirect(T,null,z,q,M,null),M.onAfterShadow(n,M,g,T,z,q,null)}}let L=M.children;for(let z=0,U=L.length;z<U;z++)y(L[z],g,T,C,A,N)}function E(M){M.target.removeEventListener("dispose",E);for(let T in c){let C=c[T],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function _x(n,e){function t(){let P=!1,$=new dt,ne=null,re=new dt(0,0,0,0);return{setMask:function(fe){ne!==fe&&!P&&(n.colorMask(fe,fe,fe,fe),ne=fe)},setLocked:function(fe){P=fe},setClear:function(fe,pe,Ne,ie,Ve){Ve===!0&&(fe*=ie,pe*=ie,Ne*=ie),$.set(fe,pe,Ne,ie),re.equals($)===!1&&(n.clearColor(fe,pe,Ne,ie),re.copy($))},reset:function(){P=!1,ne=null,re.set(-1,0,0,0)}}}function i(){let P=!1,$=!1,ne=null,re=null,fe=null;return{setReversed:function(pe){if($!==pe){let Ne=e.get("EXT_clip_control");pe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),$=pe;let ie=fe;fe=null,this.setClear(ie)}},getReversed:function(){return $},setTest:function(pe){pe?_e(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(pe){ne!==pe&&!P&&(n.depthMask(pe),ne=pe)},setFunc:function(pe){if($&&(pe=hf[pe]),re!==pe){switch(pe){case Do:n.depthFunc(n.NEVER);break;case No:n.depthFunc(n.ALWAYS);break;case Uo:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case Fo:n.depthFunc(n.EQUAL);break;case Oo:n.depthFunc(n.GEQUAL);break;case Bo:n.depthFunc(n.GREATER);break;case zo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=pe}},setLocked:function(pe){P=pe},setClear:function(pe){fe!==pe&&(fe=pe,$&&(pe=1-pe),n.clearDepth(pe))},reset:function(){P=!1,ne=null,re=null,fe=null,$=!1}}}function s(){let P=!1,$=null,ne=null,re=null,fe=null,pe=null,Ne=null,ie=null,Ve=null;return{setTest:function(we){P||(we?_e(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(we){$!==we&&!P&&(n.stencilMask(we),$=we)},setFunc:function(we,me,Ge){(ne!==we||re!==me||fe!==Ge)&&(n.stencilFunc(we,me,Ge),ne=we,re=me,fe=Ge)},setOp:function(we,me,Ge){(pe!==we||Ne!==me||ie!==Ge)&&(n.stencilOp(we,me,Ge),pe=we,Ne=me,ie=Ge)},setLocked:function(we){P=we},setClear:function(we){Ve!==we&&(n.clearStencil(we),Ve=we)},reset:function(){P=!1,$=null,ne=null,re=null,fe=null,pe=null,Ne=null,ie=null,Ve=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},p={},h={},_=new WeakMap,d=[],x=null,f=!1,m=null,v=null,S=null,y=null,E=null,M=null,g=null,T=new ye(0,0,0),C=0,A=!1,N=null,B=null,L=null,z=null,U=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=X>=2);let G=null,j={},se=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),Z=new dt().fromArray(se),le=new dt().fromArray(Oe);function ve(P,$,ne,re){let fe=new Uint8Array(4),pe=n.createTexture();n.bindTexture(P,pe),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<ne;Ne++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D($+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return pe}let Re={};Re[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),a.setFunc(Ks),vt(!1),Un(mh),_e(n.CULL_FACE),Tt(Ei);function _e(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function He(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Ct(P,$){return P===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===$&&h[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),h[n.DRAW_FRAMEBUFFER]=$,h[n.READ_FRAMEBUFFER]=$,!0):h[P]===$?!1:(n.bindFramebuffer(P,$),h[P]=$,!0)}function Le(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),h[P]||null}function st(P,$){let ne=d,re=!1;if(P){ne=_.get($),ne===void 0&&(ne=[],_.set($,ne));let fe=P.textures;if(ne.length!==fe.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Ne=fe.length;pe<Ne;pe++)ne[pe]=n.COLOR_ATTACHMENT0+pe;ne.length=fe.length,re=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,re=!0);re&&n.drawBuffers(ne)}function xt(P){return x!==P?(n.useProgram(P),x=P,!0):!1}let Ke={[Ms]:n.FUNC_ADD,[Ld]:n.FUNC_SUBTRACT,[Dd]:n.FUNC_REVERSE_SUBTRACT};Ke[Nd]=n.MIN,Ke[Ud]=n.MAX;let Vt={[Fd]:n.ZERO,[Od]:n.ONE,[Bd]:n.SRC_COLOR,[xh]:n.SRC_ALPHA,[Wd]:n.SRC_ALPHA_SATURATE,[Vd]:n.DST_COLOR,[kd]:n.DST_ALPHA,[zd]:n.ONE_MINUS_SRC_COLOR,[vh]:n.ONE_MINUS_SRC_ALPHA,[Gd]:n.ONE_MINUS_DST_COLOR,[Hd]:n.ONE_MINUS_DST_ALPHA,[Xd]:n.CONSTANT_COLOR,[qd]:n.ONE_MINUS_CONSTANT_COLOR,[Yd]:n.CONSTANT_ALPHA,[$d]:n.ONE_MINUS_CONSTANT_ALPHA};function Tt(P,$,ne,re,fe,pe,Ne,ie,Ve,we){if(P===Ei){f===!0&&(He(n.BLEND),f=!1);return}if(f===!1&&(_e(n.BLEND),f=!0),P!==Id){if(P!==m||we!==A){if((v!==Ms||E!==Ms)&&(n.blendEquation(n.FUNC_ADD),v=Ms,E=Ms),we)switch(P){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFunc(n.ONE,n.ONE);break;case gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _h:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ue("WebGLState: Invalid blending: ",P);break}else switch(P){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gh:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",P);break}S=null,y=null,M=null,g=null,T.set(0,0,0),C=0,m=P,A=we}return}fe=fe||$,pe=pe||ne,Ne=Ne||re,($!==v||fe!==E)&&(n.blendEquationSeparate(Ke[$],Ke[fe]),v=$,E=fe),(ne!==S||re!==y||pe!==M||Ne!==g)&&(n.blendFuncSeparate(Vt[ne],Vt[re],Vt[pe],Vt[Ne]),S=ne,y=re,M=pe,g=Ne),(ie.equals(T)===!1||Ve!==C)&&(n.blendColor(ie.r,ie.g,ie.b,Ve),T.copy(ie),C=Ve),m=P,A=!1}function wn(P,$){P.side===_t?He(n.CULL_FACE):_e(n.CULL_FACE);let ne=P.side===Xt;$&&(ne=!ne),vt(ne),P.blending===ur&&P.transparent===!1?Tt(Ei):Tt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let re=P.stencilWrite;o.setTest(re),re&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),pn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function vt(P){N!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),N=P)}function Un(P){P!==Rd?(_e(n.CULL_FACE),P!==B&&(P===mh?n.cullFace(n.BACK):P===Cd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),B=P}function Gt(P){P!==L&&(k&&n.lineWidth(P),L=P)}function pn(P,$,ne){P?(_e(n.POLYGON_OFFSET_FILL),(z!==$||U!==ne)&&(z=$,U=ne,a.getReversed()&&($=-$,ne=-ne),n.polygonOffset($,ne))):He(n.POLYGON_OFFSET_FILL)}function An(P){P?_e(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function Rn(P){P===void 0&&(P=n.TEXTURE0+q-1),G!==P&&(n.activeTexture(P),G=P)}function F(P,$,ne){ne===void 0&&(G===null?ne=n.TEXTURE0+q-1:ne=G);let re=j[ne];re===void 0&&(re={type:void 0,texture:void 0},j[ne]=re),(re.type!==P||re.texture!==$)&&(G!==ne&&(n.activeTexture(ne),G=ne),n.bindTexture(P,$||Re[P]),re.type=P,re.texture=$)}function Cn(){let P=j[G];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function yt(){try{n.compressedTexImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Mt(){try{n.compressedTexImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ce(){try{n.texSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Lt(){try{n.texSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function De(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function R(){try{n.texStorage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function b(){try{n.texStorage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function H(){try{n.texImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function te(){try{n.texImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Q(P){return p[P]!==void 0?p[P]:n.getParameter(P)}function ae(P,$){p[P]!==$&&(n.pixelStorei(P,$),p[P]=$)}function he(P){Z.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function J(P){le.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),le.copy(P))}function K(P,$){let ne=c.get($);ne===void 0&&(ne=new WeakMap,c.set($,ne));let re=ne.get(P);re===void 0&&(re=n.getUniformBlockIndex($,P.name),n.uniformBlockBinding($,re,re),ne.set(P,re))}function oe(P,$,ne){let fe=c.get($).get(P);l[fe]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,ne),l[fe]=ne)}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},G=null,j={},h={},l={},_=new WeakMap,d=[],x=null,f=!1,m=null,v=null,S=null,y=null,E=null,M=null,g=null,T=new ye(0,0,0),C=0,A=!1,N=null,B=null,L=null,z=null,U=null,Z.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:He,bindFramebuffer:Ct,getBoundFramebuffer:Le,drawBuffers:st,useProgram:xt,setBlending:Tt,setMaterial:wn,setFlipSided:vt,setCullFace:Un,setLineWidth:Gt,setPolygonOffset:pn,setScissorTest:An,activeTexture:Rn,bindTexture:F,unbindTexture:Cn,compressedTexImage2D:yt,compressedTexImage3D:Mt,texImage2D:H,texImage3D:te,pixelStorei:ae,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:oe,texStorage2D:R,texStorage3D:b,texSubImage2D:ce,texSubImage3D:Lt,compressedTexSubImage2D:De,compressedTexSubImage3D:ze,scissor:he,viewport:J,reset:Me}}function xx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,u=new WeakMap,p=new Set,h,_=new WeakMap,d=new Set,x=new FinalizationRegistry(R=>d.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return f?new OffscreenCanvas(R,b):Xr("canvas")}function v(R,b,H){let te=1,Q=ze(R);if((Q.width>H||Q.height>H)&&(te=H/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ae=Math.floor(te*Q.width),he=Math.floor(te*Q.height);h===void 0&&(h=m(ae,he));let J=b?m(ae,he):h;return J.width=ae,J.height=he,J.getContext("2d").drawImage(R,0,0,ae,he),Ie("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ae+"x"+he+")."),J}else return"data"in R&&Ie("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function S(R){return R.type===vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,b,H,te,Q,ae=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let he;te&&(he=e.get("EXT_texture_norm16"),he||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8),H===n.UNSIGNED_SHORT&&he&&(J=he.R16_EXT),H===n.SHORT&&he&&(J=he.R16_SNORM_EXT)),b===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),b===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8),H===n.UNSIGNED_SHORT&&he&&(J=he.RG16_EXT),H===n.SHORT&&he&&(J=he.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),b===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),b===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),b===n.RGB&&(H===n.UNSIGNED_SHORT&&he&&(J=he.RGB16_EXT),H===n.SHORT&&he&&(J=he.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),b===n.RGBA){let K=ae?Wr:$e.getTransfer(Q);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=K===tt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&he&&(J=he.RGBA16_EXT),H===n.SHORT&&he&&(J=he.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function g(R,b){let H;return R?b===null||b===Xn||b===Es?H=n.DEPTH24_STENCIL8:b===vn?H=n.DEPTH32F_STENCIL8:b===dr&&(H=n.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xn||b===Es?H=n.DEPTH_COMPONENT24:b===vn?H=n.DEPTH_COMPONENT32F:b===dr&&(H=n.DEPTH_COMPONENT16),H}function T(R,b){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==bt&&R.minFilter!==nn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function C(R){let b=new WeakRef(R);i.get(R).__ref=b,d.add(b),x.register(R,b,b)}function A(R){let b=i.get(R).__ref;b!==void 0&&(d.delete(b),x.unregister(b))}function N(R){L(R.target)}function B(R){z(R.target)}function L(R){R.removeEventListener("dispose",N),A(R),q(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&p.delete(R)}function z(R){R.removeEventListener("dispose",B),A(R),X(R)}function U(){for(let R of d){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):L(b))}d.clear(),p.clear()}function q(R){let b=i.get(R);if(b.__webglInit===void 0)return;let H=R.source,te=_.get(H);if(te){let Q=te[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(R),Object.keys(te).length===0&&_.delete(H)}i.remove(R)}function k(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let H=R.source,te=_.get(H);delete te[b.__cacheKey],a.memory.textures--}function X(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&L(H),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let ae=0;ae<b.__webglFramebuffer[Q].length;ae++)n.deleteFramebuffer(b.__webglFramebuffer[Q][ae]);else n.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[Q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let te=R.textures;for(let Q=0,ae=te.length;Q<ae;Q++){let he=i.get(te[Q]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(te[Q])}i.remove(R)}let O=0;function G(){O=0}function j(){return O}function se(R){O=R}function Oe(){let R=O;return R>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,R}function Z(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function le(R,b){let H=i.get(R);if(R.isVideoTexture&&Lt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let te=R.image;if(te===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(H,R,b);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+b)}function ve(R,b){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Tt(H,R,b);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+b)}function Re(R,b){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Tt(H,R,b);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+b)}function _e(R,b){let H=i.get(R);if(R.version>0&&H.__version!==R.version){wn(H,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+b)}let He={[xs]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[ko]:n.MIRRORED_REPEAT},Ct={[bt]:n.NEAREST,[dl]:n.NEAREST_MIPMAP_NEAREST,[Sh]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[Kd]:n.LINEAR_MIPMAP_NEAREST,[bs]:n.LINEAR_MIPMAP_LINEAR},Le={[tf]:n.NEVER,[Ih]:n.ALWAYS,[nf]:n.LESS,[Ch]:n.LEQUAL,[sf]:n.EQUAL,[Ph]:n.GEQUAL,[rf]:n.GREATER,[af]:n.NOTEQUAL};function st(R,b){let H=b.magFilter,te=b.minFilter;if(b.type===vn&&b.format!==si&&b.format!==ui&&e.has("OES_texture_float_linear")===!1&&((H!==bt||te!==bt&&te!==dl)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=bt,te=te!==bt&&te!==nn&&b.mipmaps.length>0?dl:bt),n.texParameteri(R,n.TEXTURE_WRAP_S,He[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,He[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,He[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ct[H]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ct[te]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===bt||b.minFilter!==Sh&&b.minFilter!==bs||b.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function xt(R,b){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",N),C(b));let te=b.source,Q=_.get(te);Q===void 0&&(Q={},_.set(te,Q));let ae=Z(b);if(ae!==R.__cacheKey){Q[ae]===void 0&&(Q[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[ae].usedTimes++;let he=Q[R.__cacheKey];he!==void 0&&(Q[R.__cacheKey].usedTimes--,he.usedTimes===0&&k(b)),R.__cacheKey=ae,R.__webglTexture=Q[ae].texture}return H}function Ke(R,b,H){return Math.floor(Math.floor(R/H)/b)}function Vt(R,b,H,te){let ae=R.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,H,te,b.data);else{ae.sort((Me,P)=>Me.start-P.start);let he=0;for(let Me=1;Me<ae.length;Me++){let P=ae[he],$=ae[Me],ne=P.start+P.count,re=Ke($.start,b.width,4),fe=Ke(P.start,b.width,4);$.start<=ne+1&&re===fe&&Ke($.start+$.count-1,b.width,4)===re?P.count=Math.max(P.count,$.start+$.count-P.start):(++he,ae[he]=$)}ae.length=he+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Me=0,P=ae.length;Me<P;Me++){let $=ae[Me],ne=Math.floor($.start/4),re=Math.ceil($.count/4),fe=ne%b.width,pe=Math.floor(ne/b.width),Ne=re,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(n.TEXTURE_2D,0,fe,pe,Ne,ie,H,te,b.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}}function Tt(R,b,H){let te=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=n.TEXTURE_3D);let Q=xt(R,b),ae=b.source;t.bindTexture(te,R.__webglTexture,n.TEXTURE0+H);let he=i.get(ae);if(ae.version!==he.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ie=$e.getPrimaries($e.workingColorSpace),Ve=b.colorSpace===Ai?null:$e.getPrimaries(b.colorSpace),we=b.colorSpace===Ai||ie===Ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let K=v(b.image,!1,s.maxTextureSize);K=De(b,K);let oe=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),P=M(b.internalFormat,oe,Me,b.normalized,b.colorSpace,b.isVideoTexture);st(te,b);let $,ne=b.mipmaps,re=b.isVideoTexture!==!0,fe=he.__version===void 0||Q===!0,pe=ae.dataReady,Ne=T(b,K);if(b.isDepthTexture)P=g(b.format===ui,b.type),fe&&(re?t.texStorage2D(n.TEXTURE_2D,1,P,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,P,K.width,K.height,0,oe,Me,null));else if(b.isDataTexture)if(ne.length>0){re&&fe&&t.texStorage2D(n.TEXTURE_2D,Ne,P,ne[0].width,ne[0].height);for(let ie=0,Ve=ne.length;ie<Ve;ie++)$=ne[ie],re?pe&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,$.width,$.height,oe,Me,$.data):t.texImage2D(n.TEXTURE_2D,ie,P,$.width,$.height,0,oe,Me,$.data);b.generateMipmaps=!1}else re?(fe&&t.texStorage2D(n.TEXTURE_2D,Ne,P,K.width,K.height),pe&&Vt(b,K,oe,Me)):t.texImage2D(n.TEXTURE_2D,0,P,K.width,K.height,0,oe,Me,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,P,ne[0].width,ne[0].height,K.depth);for(let ie=0,Ve=ne.length;ie<Ve;ie++)if($=ne[ie],b.format!==qn)if(oe!==null)if(re){if(pe)if(b.layerUpdates.size>0){let we=Oh($.width,$.height,b.format,b.type);for(let me of b.layerUpdates){let Ge=$.data.subarray(me*we/$.data.BYTES_PER_ELEMENT,(me+1)*we/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,me,$.width,$.height,1,oe,Ge)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,K.depth,oe,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,P,$.width,$.height,K.depth,0,$.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,K.depth,oe,Me,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,P,$.width,$.height,K.depth,0,oe,Me,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{re&&fe&&t.texStorage2D(n.TEXTURE_2D,Ne,P,ne[0].width,ne[0].height);for(let ie=0,Ve=ne.length;ie<Ve;ie++)$=ne[ie],b.format!==qn?oe!==null?re?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,$.width,$.height,oe,$.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,P,$.width,$.height,0,$.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?pe&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,$.width,$.height,oe,Me,$.data):t.texImage2D(n.TEXTURE_2D,ie,P,$.width,$.height,0,oe,Me,$.data)}else if(b.isDataArrayTexture)if(re){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,P,K.width,K.height,K.depth),pe)if(b.layerUpdates.size>0){let ie=Oh(K.width,K.height,b.format,b.type);for(let Ve of b.layerUpdates){let we=K.data.subarray(Ve*ie/K.data.BYTES_PER_ELEMENT,(Ve+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ve,K.width,K.height,1,oe,Me,we)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,oe,Me,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,oe,Me,K.data);else if(b.isData3DTexture)re?(fe&&t.texStorage3D(n.TEXTURE_3D,Ne,P,K.width,K.height,K.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,oe,Me,K.data)):t.texImage3D(n.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,oe,Me,K.data);else if(b.isFramebufferTexture){if(fe)if(re)t.texStorage2D(n.TEXTURE_2D,Ne,P,K.width,K.height);else{let ie=K.width,Ve=K.height;for(let we=0;we<Ne;we++)t.texImage2D(n.TEXTURE_2D,we,P,ie,Ve,0,oe,Me,null),ie>>=1,Ve>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ie=n.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ie){ie.appendChild(K),p.add(b),ie.onpaint=Ge=>{let Pt=Ge.changedElements;for(let Fn of p)Pt.includes(Fn.image)&&(Fn.needsUpdate=!0)},ie.requestPaint();return}let Ve;try{Ve=ie.getElementImageDefaultSize(K)}catch(Ge){if(Ge.name!=="InvalidStateError")throw Ge;ie.requestPaint();return}let we=Math.ceil(Ve.width),me=Math.ceil(Ve.height);if(we===0||me===0)return;(fe||R.__width!==we||R.__height!==me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,we,me,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=we,R.__height=me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:we,height:me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ne.length>0){if(re&&fe){let ie=ze(ne[0]);t.texStorage2D(n.TEXTURE_2D,Ne,P,ie.width,ie.height)}for(let ie=0,Ve=ne.length;ie<Ve;ie++)$=ne[ie],re?pe&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,oe,Me,$):t.texImage2D(n.TEXTURE_2D,ie,P,oe,Me,$);b.generateMipmaps=!1}else if(re){if(fe){let ie=ze(K);t.texStorage2D(n.TEXTURE_2D,Ne,P,ie.width,ie.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,Me,K)}else t.texImage2D(n.TEXTURE_2D,0,P,oe,Me,K);S(b)&&b.mipmapsAutoUpdate===!0&&y(te),he.__version=ae.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function wn(R,b,H){if(b.image.length!==6)return;let te=xt(R,b),Q=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let ae=i.get(Q);if(Q.version!==ae.__version||te===!0){t.activeTexture(n.TEXTURE0+H);let he=$e.getPrimaries($e.workingColorSpace),J=b.colorSpace===Ai?null:$e.getPrimaries(b.colorSpace),K=b.colorSpace===Ai||he===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let oe=b.isCompressedTexture||b.image[0].isCompressedTexture,Me=b.image[0]&&b.image[0].isDataTexture,P=[];for(let me=0;me<6;me++)!oe&&!Me?P[me]=v(b.image[me],!0,s.maxCubemapSize):P[me]=Me?b.image[me].image:b.image[me],P[me]=De(b,P[me]);let $=P[0],ne=r.convert(b.format,b.colorSpace),re=r.convert(b.type),fe=M(b.internalFormat,ne,re,b.normalized,b.colorSpace),pe=b.isVideoTexture!==!0,Ne=ae.__version===void 0||te===!0,ie=Q.dataReady,Ve=T(b,$);st(n.TEXTURE_CUBE_MAP,b);let we;if(b.isDepthTexture){if(fe=g(b.format===ui,b.type),Ne)if(pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,$.width,$.height);else for(let me=0;me<6;me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,$.width,$.height,0,ne,re,null)}else if(oe){pe&&Ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ve,fe,$.width,$.height);for(let me=0;me<6;me++){we=P[me].mipmaps;for(let Ge=0;Ge<we.length;Ge++){let Pt=we[Ge];b.format!==qn?ne!==null?pe?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge,0,0,Pt.width,Pt.height,ne,Pt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge,fe,Pt.width,Pt.height,0,Pt.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge,0,0,Pt.width,Pt.height,ne,re,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge,fe,Pt.width,Pt.height,0,ne,re,Pt.data)}}}else{if(we=b.mipmaps,pe&&Ne){we.length>0&&Ve++;let me=ze(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ve,fe,me.width,me.height)}for(let me=0;me<6;me++)if(Me){pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,P[me].width,P[me].height,ne,re,P[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,P[me].width,P[me].height,0,ne,re,P[me].data);for(let Ge=0;Ge<we.length;Ge++){let Fn=we[Ge].image[me].image;pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge+1,0,0,Fn.width,Fn.height,ne,re,Fn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge+1,fe,Fn.width,Fn.height,0,ne,re,Fn.data)}}else{pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ne,re,P[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,ne,re,P[me]);for(let Ge=0;Ge<we.length;Ge++){let Pt=we[Ge];pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge+1,0,0,ne,re,Pt.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge+1,fe,ne,re,Pt.image[me])}}}S(b)&&b.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ae.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function vt(R,b,H,te,Q,ae){let he=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=M(H.internalFormat,he,J,H.normalized,H.colorSpace),oe=i.get(b),Me=i.get(H);if(Me.__renderTarget=b,!oe.__hasExternalTextures){let P=Math.max(1,b.width>>ae),$=Math.max(1,b.height>>ae);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ae,K,P,$,b.depth,0,he,J,null):t.texImage2D(Q,ae,K,P,$,0,he,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ce(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,Q,Me.__webglTexture,0,Mt(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,Q,Me.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Un(R,b,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let te=b.depthTexture,Q=te&&te.isDepthTexture?te.type:null,ae=g(b.stencilBuffer,Q),he=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ce(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(b),ae,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(b),ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ae,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,R)}else{let te=b.textures;for(let Q=0;Q<te.length;Q++){let ae=te[Q],he=r.convert(ae.format,ae.colorSpace),J=r.convert(ae.type),K=M(ae.internalFormat,he,J,ae.normalized,ae.colorSpace);ce(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(b),K,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(b),K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(R,b,H){let te=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(b.depthTexture);Q.__renderTarget=b;let ae=te?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||ae.width!==b.width||ae.height!==b.height)&&(ae.width=b.width,ae.height=b.height,b.depthTexture.needsUpdate=!0),te?_e(b.depthTexture,0):le(b.depthTexture,0);let he=Q.__webglTexture,J=Mt(b),K=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,oe=b.depthTexture.format===ui?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===si)ce(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,K,he,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,oe,K,he,0);else if(b.depthTexture.format===ui)ce(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,K,he,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,oe,K,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(R){let b=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=te}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let te=0;te<6;te++)Gt(b.__webglFramebuffer[te],R,te);else R.texture.mipmaps.length>0?Gt(b.__webglFramebuffer[0],R,0):Gt(b.__webglFramebuffer,R,0);else if(H){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=n.createRenderbuffer(),Un(b.__webglDepthbuffer[te],R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ae)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Un(b.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function An(R,b,H){let te=i.get(R);b!==void 0&&vt(te.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&pn(R)}function Rn(R){let b=R.texture,H=i.get(R),te=i.get(b);R.addEventListener("dispose",B),C(R);let Q=R.textures,ae=R.isWebGLCubeRenderTarget===!0,he=Q.length>1;if(he||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=b.version,a.memory.textures++),ae){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<b.mipmaps.length;K++)H.__webglFramebuffer[J][K]=n.createFramebuffer()}else H.__webglFramebuffer[J]=n.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)H.__webglFramebuffer[J]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(he)for(let J=0,K=Q.length;J<K;J++){let oe=i.get(Q[J]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ce(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];H.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let oe=r.convert(K.format,K.colorSpace),Me=r.convert(K.type),P=M(K.internalFormat,oe,Me,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),$=Mt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,P,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,H.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Un(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),st(n.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)vt(H.__webglFramebuffer[J][K],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else vt(H.__webglFramebuffer[J],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(b)?y(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(he){for(let J=0,K=Q.length;J<K;J++){let oe=Q[J],Me=i.get(oe),P=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,Me.__webglTexture),st(P,oe),vt(H.__webglFramebuffer,R,oe,n.COLOR_ATTACHMENT0+J,P,0),S(oe)&&y(P)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,te.__webglTexture),st(J,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)vt(H.__webglFramebuffer[K],R,b,n.COLOR_ATTACHMENT0,J,K);else vt(H.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,J,0);S(b)?y(J):b.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&pn(R)}function F(R){let b=R.textures;for(let H=0,te=b.length;H<te;H++){let Q=b[H];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let ae=E(R),he=i.get(Q).__webglTexture;t.bindTexture(ae,he),y(ae),t.unbindTexture()}}}let Cn=[];function yt(R){if(R.samples>0){if(ce(R)===!1){let b=R.textures,H=R.width,te=R.height,Q=n.COLOR_BUFFER_BIT,ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(R),J=b.length>1;if(J)for(let oe=0;oe<b.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let oe=0;oe<b.length;oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[oe]);let Me=i.get(b[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Me,0)}n.blitFramebuffer(0,0,H,te,0,0,H,te,Q,n.NEAREST),l===!0&&(Cn.length=0,Cn.push(n.COLOR_ATTACHMENT0+oe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Cn.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Cn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let oe=0;oe<b.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,he.__webglColorRenderbuffer[oe]);let Me=i.get(b[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,Me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Mt(R){return Math.min(s.maxSamples,R.samples)}function ce(R){let b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Lt(R){let b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function De(R,b){let H=R.colorSpace,te=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Gr&&H!==Ai&&($e.getTransfer(H)===tt?(te!==qn||Q!==ln)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",H)),b}function ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=G,this.getTextureUnits=j,this.setTextureUnits=se,this.setTexture2D=le,this.setTexture2DArray=ve,this.setTexture3D=Re,this.setTextureCube=_e,this.rebindTextures=An,this.setupRenderTarget=Rn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ce,this.dispose=U}function vx(n,e){function t(i,s=Ai){let r,a=$e.getTransfer(s);if(i===ln)return n.UNSIGNED_BYTE;if(i===pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Th)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bh)return n.BYTE;if(i===Eh)return n.SHORT;if(i===dr)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===Xn)return n.UNSIGNED_INT;if(i===vn)return n.FLOAT;if(i===Nt)return n.HALF_FLOAT;if(i===Ah)return n.ALPHA;if(i===Rh)return n.RGB;if(i===qn)return n.RGBA;if(i===si)return n.DEPTH_COMPONENT;if(i===ui)return n.DEPTH_STENCIL;if(i===gl)return n.RED;if(i===_l)return n.RED_INTEGER;if(i===Zi)return n.RG;if(i===xl)return n.RG_INTEGER;if(i===vl)return n.RGBA_INTEGER;if(i===Ea||i===Ta||i===wa||i===Aa)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yl||i===Ml||i===Sl||i===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===El||i===Tl||i===wl||i===Al||i===Rl||i===Ra||i===Cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===El||i===Tl)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Al)return r.COMPRESSED_R11_EAC;if(i===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ra)return r.COMPRESSED_RG11_EAC;if(i===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Hl||i===Vl||i===Gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Il)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ul)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ol)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gl)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wl||i===Xl||i===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Wl)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yl||i===$l||i===Ca||i===Zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pt({vertexShader:yx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends ri{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,_=null,d=null,x=typeof XRWebGLBinding<"u",f=new Yh,m={},v=t.getContextAttributes(),S=null,y=null,E=[],M=[],g=new Ee,T=null,C=null,A=new tn;A.viewport=new dt;let N=new tn;N.viewport=new dt;let B=[A,N],L=new ul,z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let le=E[Z];return le===void 0&&(le=new tr,E[Z]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Z){let le=E[Z];return le===void 0&&(le=new tr,E[Z]=le),le.getGripSpace()},this.getHand=function(Z){let le=E[Z];return le===void 0&&(le=new tr,E[Z]=le),le.getHandSpace()};function q(Z){let le=M.indexOf(Z.inputSource);if(le===-1)return;let ve=E[le];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,c||a),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<E.length;Z++){let le=M[Z];le!==null&&(M[Z]=null,E[Z].disconnect(le))}z=null,U=null,f.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(S),_=null,h=null,p=null,s=null,y=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(g.width,g.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:_},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Re=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?ui:si,Re=v.stencil?Es:Xn);let He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(He),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Rt(h.textureWidth,h.textureHeight,{format:qn,type:ln,depthTexture:new bi(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),y=new Rt(_.framebufferWidth,_.framebufferHeight,{format:qn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function X(Z){for(let le=0;le<Z.removed.length;le++){let ve=Z.removed[le],Re=M.indexOf(ve);Re>=0&&(M[Re]=null,E[Re].disconnect(ve))}for(let le=0;le<Z.added.length;le++){let ve=Z.added[le],Re=M.indexOf(ve);if(Re===-1){for(let He=0;He<E.length;He++)if(He>=M.length){M.push(ve),Re=He;break}else if(M[He]===null){M[He]=ve,Re=He;break}if(Re===-1)break}let _e=E[Re];_e&&_e.connect(ve)}}function O(Z,le){le===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(le.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let le=Z.near,ve=Z.far;f.texture!==null&&(f.depthNear>0&&(le=f.depthNear),f.depthFar>0&&(ve=f.depthFar)),L.near=N.near=A.near=le,L.far=N.far=A.far=ve,(z!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,U=L.far),L.layers.mask=Z.layers.mask|6,A.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Re=Z.parent,_e=L.cameras;O(L,Re);for(let He=0;He<_e.length;He++)O(_e[He],Re);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),G(Z,L,Re)};function G(Z,le,ve){ve===null?Z.matrix.copy(le.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(le.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Vo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&_===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(Z){return m[Z]};let j=null;function se(Z,le){if(u=le.getViewerPose(c||a),d=le,u!==null){let ve=u.views;_!==null&&(e.setRenderTargetFramebuffer(y,_.framebuffer),e.setRenderTarget(y));let Re=!1;ve.length!==L.cameras.length&&(L.cameras.length=0,Re=!0);for(let Le=0;Le<ve.length;Le++){let st=ve[Le],xt=null;if(_!==null)xt=_.getViewport(st);else{let Vt=p.getViewSubImage(h,st);xt=Vt.viewport,Le===0&&(e.setRenderTargetTextures(y,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(y))}let Ke=B[Le];Ke===void 0&&(Ke=new tn,Ke.layers.enable(Le),Ke.viewport=new dt,B[Le]=Ke),Ke.matrix.fromArray(st.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(st.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(xt.x,xt.y,xt.width,xt.height),Le===0&&(L.matrix.copy(Ke.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Re===!0&&L.cameras.push(Ke)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let Le=p.getDepthInformation(ve[0]);Le&&Le.isValid&&Le.texture&&f.init(Le,s.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),p=i.getBinding();for(let Le=0;Le<ve.length;Le++){let st=ve[Le].camera;if(st){let xt=m[st];xt||(xt=new aa,m[st]=xt);let Ke=p.getCameraImage(st);xt.sourceTexture=Ke}}}}for(let ve=0;ve<E.length;ve++){let Re=M[ve],_e=E[ve];Re!==null&&_e!==void 0&&_e.update(Re,le,c||a)}j&&j(Z,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),d=null}let Oe=new Of;Oe.setAnimationLoop(se),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}},Sx=new je,Yf=new Be;Yf.set(-1,0,0,0,1,0,0,0,1);function bx(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Nh(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,v,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),p(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),h(f,m),m.isMeshPhysicalMaterial&&_(f,m,y)):m.isMeshMatcapMaterial?(r(f,m),d(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,v,S):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Xt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Xt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,y=v.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Yf),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,S){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=S*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function h(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function _(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function d(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let v=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ex(n,e,t,i){let s={},r={};function a(v,S){let y=S.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,S){let y=s[v.id];y===void 0&&(d(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",f));let E=S.program;i.updateUBOMapping(v,E);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let S=n.createBuffer(),y=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],y=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,g=y.length;M<g;M++){let T=y[M];if(Array.isArray(T))for(let C=0,A=T.length;C<A;C++)u(T[C],M,C,E);else u(T,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,S,y,E){if(h(v,S,y,E)===!0){let M=v.__offset,g=v.value;if(Array.isArray(g)){let T=0;for(let C=0;C<g.length;C++){let A=g[C],N=x(A,!0);p(A,v.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function p(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function h(v,S,y,E){let M=v.value,g=S+"_"+y;if(Array.isArray(M)){E[g]===void 0&&(E[g]=[]);let T=E[g],C=!1;for(let A=0;A<M.length;A++)_(M[A],T,A)===!0&&(C=!0);return C}return _(M,E,g)}function _(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let E=S[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function d(v){let S=v.uniforms,y=0,E=16;for(let g=0,T=S.length;g<T;g++){let C=Array.isArray(S[g])?S[g]:[S[g]];for(let A=0,N=C.length;A<N;A++){let B=C[A],L=Array.isArray(B.value)?B.value:[B.value],z=Array.isArray(S[g])||Array.isArray(B.value),U=y;for(let k=0,X=L.length;k<X;k++){let O=L[k],G=x(O,z),j=y%E,se=j%G.boundary,Oe=j+se;y+=se,Oe!==0&&E-Oe<G.storage&&(y+=E-Oe),k===0&&(U=y),y+=G.storage}let q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new q((y-U)/Float32Array.BYTES_PER_ELEMENT),B.__offset=U}}let M=y%E;return M>0&&(y+=E-M),v.__size=y,v.__cache={},this}function x(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(v){let S=v.target;S.removeEventListener("dispose",f),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function wx(){return di===null&&(di=new ea(Tx,16,16,Zi,Nt),di.name="DFG_LUT",di.minFilter=nn,di.magFilter=nn,di.wrapS=ii,di.wrapT=ii,di.generateMipmaps=!1,di.needsUpdate=!0),di}var ic=class{constructor(e={}){let{canvas:t=of(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:_=ln}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let x=_,f=new Set([vl,xl,_l]),m=new Set([ln,Xn,dr,Es,pl,ml]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,g=[],T=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,B=null,L=null,z=null,U=null;this._outputColorSpace=zt;let q=0,k=0,X=null,O=-1,G=null,j=new dt,se=new dt,Oe=null,Z=new ye(0),le=0,ve=t.width,Re=t.height,_e=1,He=null,Ct=null,Le=new dt(0,0,ve,Re),st=new dt(0,0,ve,Re),xt=!1,Ke=new Gi,Vt=new qo,Tt=!1,wn=!1,vt=new je,Un=new I,Gt=new dt,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},An=!1;function Rn(){return X===null?_e:1}let F=i;function Cn(w,D){return t.getContext(w,D)}let yt,Mt,ce,Lt,De,ze,R,b,H,te,Q,ae,he,J,K,oe,Me,P,$,ne,re,fe,pe;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",me,!1),F===null){let D="webgl2";if(F=Cn(D,w),F===null)throw Cn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(w){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ue("WebGLRenderer: "+w.message),w}function Ne(){yt=new O1(F),yt.init(),re=new vx(F,yt),Mt=new w1(F,yt,e,re),ce=new _x(F,yt),Mt.reversedDepthBuffer&&h&&ce.buffers.depth.setReversed(!0),L=F.createFramebuffer(),z=F.createFramebuffer(),U=F.createFramebuffer(),Lt=new k1(F),De=new ix,ze=new xx(F,yt,ce,De,Mt,re,Lt),R=new F1(A),b=new zp(F),fe=new E1(F,b),H=new B1(F,b,Lt,fe),te=new V1(F,H,b,fe,Lt),P=new H1(F,Mt,ze),K=new A1(De),Q=new nx(A,R,yt,Mt,fe,K),ae=new bx(A,De),he=new rx,J=new ux(yt),Me=new b1(A,R,ce,te,d,l),oe=new gx(A,te,Mt),pe=new Ex(F,Lt,Mt,ce),$=new T1(F,yt,Lt),ne=new z1(F,yt,Lt),Lt.programs=Q.programs,A.capabilities=Mt,A.extensions=yt,A.properties=De,A.renderLists=he,A.shadowMap=oe,A.state=ce,A.info=Lt}x!==ln&&(C=new W1(x,t.width,t.height,o,s,r));let ie=new $h(A,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=yt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=yt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(w){w===void 0||w===_e||(_e=w,this.setSize(ve,Re,!1))},this.getSize=function(w){return w.set(ve,Re)},this.setSize=function(w,D,Y=!0){if(ie.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=w,Re=D,t.width=Math.floor(w*_e),t.height=Math.floor(D*_e),Y===!0&&(t.style.width=w+"px",t.style.height=D+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(ve*_e,Re*_e).floor()},this.setDrawingBufferSize=function(w,D,Y){ve=w,Re=D,_e=Y,t.width=Math.floor(w*Y),t.height=Math.floor(D*Y),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(x===ln){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(Le)},this.setViewport=function(w,D,Y,V){w.isVector4?Le.set(w.x,w.y,w.z,w.w):Le.set(w,D,Y,V),ce.viewport(j.copy(Le).multiplyScalar(Rn()).round())},this.getScissor=function(w){return w.copy(st)},this.setScissor=function(w,D,Y,V){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,D,Y,V),ce.scissor(se.copy(st).multiplyScalar(Rn()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(w){ce.setScissorTest(xt=w)},this.setOpaqueSort=function(w){He=w},this.setTransparentSort=function(w){Ct=w},this.getClearColor=function(w){return w.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,Y=!0){let V=0;if(w){let W=!1;if(X!==null){let ue=X.texture.format;W=f.has(ue)}if(W){let ue=X.texture.type,Se=m.has(ue),de=Me.getClearColor(),xe=Me.getClearAlpha(),Ce=de.r,Fe=de.g,Qe=de.b;Se?(v[0]=Ce,v[1]=Fe,v[2]=Qe,v[3]=xe,F.clearBufferuiv(F.COLOR,0,v)):(S[0]=Ce,S[1]=Fe,S[2]=Qe,S[3]=xe,F.clearBufferiv(F.COLOR,0,S))}else V|=F.COLOR_BUFFER_BIT}D&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",me,!1),C!==null&&C.dispose(),Me.dispose(),he.dispose(),J.dispose(),ze.dispose(),De.dispose(),R.dispose(),te.dispose(),H.dispose(),fe.dispose(),pe.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Ou),ie.removeEventListener("sessionend",Bu),hs.stop()};function Ve(w){w.preventDefault(),qr("WebGLRenderer: Context Lost."),N=!0}function we(){qr("WebGLRenderer: Context Restored."),N=!1;let w=Lt.autoReset,D=oe.enabled,Y=oe.autoUpdate,V=oe.needsUpdate,W=oe.type;Ne(),Lt.autoReset=w,oe.enabled=D,oe.autoUpdate=Y,oe.needsUpdate=V,oe.type=W}function me(w){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ge(w){let D=w.target;D.removeEventListener("dispose",Ge),Pt(D)}function Pt(w){Fn(w),De.remove(w)}function Fn(w){let D=De.get(w).programs;D!==void 0&&(D.forEach(function(Y){Q.releaseProgram(Y)}),(w.isShaderMaterial||w.isNodeMaterial)&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,Y,V,W,ue){D===null&&(D=pn);let Se=W.isMesh&&W.matrixWorld.determinantAffine()<0,de=$0(w,D,Y,V,W);ce.setMaterial(V,Se);let xe=Y.index,Ce=1;if(V.wireframe===!0){if(xe=H.getWireframeAttribute(Y),xe===void 0)return;Ce=2}let Fe=Y.drawRange,Qe=Y.attributes.position,Te=Fe.start*Ce,Ye=(Fe.start+Fe.count)*Ce;ue!==null&&(Te=Math.max(Te,ue.start*Ce),Ye=Math.min(Ye,(ue.start+ue.count)*Ce)),xe!==null?(Te=Math.max(Te,0),Ye=Math.min(Ye,xe.count)):Qe!=null&&(Te=Math.max(Te,0),Ye=Math.min(Ye,Qe.count));let wt=Ye-Te;if(wt<0||wt===1/0)return;fe.setup(W,V,de,Y,xe);let ht,lt=$;if(xe!==null&&(ht=b.get(xe),lt=ne,lt.setIndex(ht)),W.isMesh)V.wireframe===!0?(ce.setLineWidth(V.wireframeLinewidth*Rn()),lt.setMode(F.LINES)):lt.setMode(F.TRIANGLES);else if(W.isLine){let qt=V.linewidth;qt===void 0&&(qt=1),ce.setLineWidth(qt*Rn()),W.isLineSegments?lt.setMode(F.LINES):W.isLineLoop?lt.setMode(F.LINE_LOOP):lt.setMode(F.LINE_STRIP)}else W.isPoints?lt.setMode(F.POINTS):W.isSprite&&lt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))lt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qt=W._multiDrawStarts,be=W._multiDrawCounts,jt=W._multiDrawCount,it=xe?b.get(xe).bytesPerElement:1,us=De.get(V).currentProgram.getUniforms();for(let Yt=0;Yt<jt;Yt++)us.setValue(F,"_gl_DrawID",Yt),lt.render(qt[Yt]/it,be[Yt])}else if(W.isInstancedMesh)lt.renderInstances(Te,wt,W.count);else if(Y.isInstancedBufferGeometry){let qt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,be=Math.min(Y.instanceCount,qt);lt.renderInstances(Te,wt,be)}else lt.render(Te,wt)};function Fu(w,D,Y,V){B!==null&&w.isNodeMaterial&&B.setObject(V,w),Tt===!0&&K.setState(w,Y,!1),w.transparent===!0&&w.side===_t&&w.forceSinglePass===!1?(w.side=Xt,w.needsUpdate=!0,Nr(w,D,V),w.side=ci,w.needsUpdate=!0,Nr(w,D,V),w.side=_t):Nr(w,D,V)}this.compile=function(w,D,Y=null){Y===null&&(Y=w),B!==null&&B.renderStart(w,D,Y),M=J.get(Y),M.init(D),T.push(M),Y.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),w!==Y&&w.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),wn=this.localClippingEnabled,Tt=K.init(this.clippingPlanes,wn),Tt===!0&&K.setGlobalState(this.clippingPlanes,D),B!==null&&oe.render(M.state.shadowsArray,Y,D);let V=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ue=W.material;if(ue)if(Array.isArray(ue))for(let Se=0;Se<ue.length;Se++){let de=ue[Se];Fu(de,Y,D,W),V.add(de)}else Fu(ue,Y,D,W),V.add(ue)}),M=T.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(w,D,Y=null){let V=this.compile(w,D,Y);return new Promise(W=>{function ue(){if(V.forEach(function(Se){let xe=De.get(Se).currentProgram;(xe===void 0||xe.isReady())&&V.delete(Se)}),V.size===0){W(w);return}setTimeout(ue,10)}yt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Nc=null;function q0(w){Nc&&Nc(w)}function Ou(){hs.stop()}function Bu(){hs.start()}let hs=new Of;hs.setAnimationLoop(q0),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(w){Nc=w,ie.setAnimationLoop(w),w===null?hs.stop():hs.start()},ie.addEventListener("sessionstart",Ou),ie.addEventListener("sessionend",Bu),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(w,D);let Y=ie.enabled===!0&&ie.isPresenting===!0,V=C!==null&&(X===null||Y)&&C.begin(A,X);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(D),D=ie.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,D,X),M=J.get(w,T.length),M.init(D),M.state.textureUnits=ze.getTextureUnits(),T.push(M),vt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Vt.setFromArrayCamera(D):Ke.setFromProjectionMatrix(vt,In,D.reversedDepth),wn=this.localClippingEnabled,Tt=K.init(this.clippingPlanes,wn),E=he.get(w,g.length),E.init(),g.push(E),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Se=A.xr.getDepthSensingMesh();Se!==null&&Uc(Se,D,-1/0,A.sortObjects)}Uc(w,D,0,A.sortObjects),E.finish(),B!==null&&B.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(He,Ct),An=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,An&&Me.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&K.beginShadows();let W=M.state.shadowsArray;if(oe.render(W,w,D),Tt===!0&&K.endShadows(),(V&&C.hasRenderPass())===!1){let Se=E.opaque,de=E.transmissive;if(M.setupLights(),D.isArrayCamera){let xe=D.cameras;if(de.length>0)for(let Ce=0,Fe=xe.length;Ce<Fe;Ce++){let Qe=xe[Ce];ku(Se,de,w,Qe)}An&&Me.render(w);for(let Ce=0,Fe=xe.length;Ce<Fe;Ce++){let Qe=xe[Ce];zu(E,w,Qe,Qe.viewport)}}else de.length>0&&ku(Se,de,w,D),An&&Me.render(w),zu(E,w,D)}X!==null&&k===0&&(ze.updateMultisampleRenderTarget(X),ze.updateRenderTargetMipmap(X)),V&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,D),fe.resetDefaultState(),O=-1,G=null,T.pop(),T.length>0?(M=T[T.length-1],ze.setTextureUnits(M.state.textureUnits),Tt===!0&&K.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,B!==null&&B.renderEnd()};function Uc(w,D,Y,V){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Se=D.isArrayCamera?Vt:Ke;if(!w.frustumCulled||w.intersectsFrustum(Se)){V&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(vt);let de=te.update(w),xe=w.material;xe.visible&&E.push(w,de,xe,Y,Gt.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let Se=D.isArrayCamera?Vt:Ke;if(!w.frustumCulled||w.intersectsFrustum(Se)){let de=te.update(w),xe=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Gt.copy(de.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(vt)),Array.isArray(xe)){let Ce=de.groups;for(let Fe=0,Qe=Ce.length;Fe<Qe;Fe++){let Te=Ce[Fe],Ye=xe[Te.materialIndex];Ye&&Ye.visible&&E.push(w,de,Ye,Y,Gt.z,Te,D)}}else xe.visible&&E.push(w,de,xe,Y,Gt.z,null,D)}}}let ue=w.children;for(let Se=0,de=ue.length;Se<de;Se++)Uc(ue[Se],D,Y,V)}function zu(w,D,Y,V){let{opaque:W,transmissive:ue,transparent:Se}=w;M.setupLightsView(Y),Tt===!0&&K.setGlobalState(A.clippingPlanes,Y),V&&ce.viewport(j.copy(V)),W.length>0&&Qa(W,D,Y),ue.length>0&&Qa(ue,D,Y),Se.length>0&&Qa(Se,D,Y),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function ku(w,D,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Te=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new Rt(1,1,{generateMipmaps:!0,type:Te?Nt:ln,minFilter:bs,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let ue=M.state.transmissionRenderTarget[V.id],Se=V.viewport||j;ue.setSize(Se.z*A.transmissionResolutionScale,Se.w*A.transmissionResolutionScale);let de=A.getRenderTarget(),xe=A.getActiveCubeFace(),Ce=A.getActiveMipmapLevel();A.setRenderTarget(ue),A.getClearColor(Z),le=A.getClearAlpha(),le<1&&A.setClearColor(16777215,.5),A.clear(),An&&Me.render(Y);let Fe=A.toneMapping;A.toneMapping=hi;let Qe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),Tt===!0&&K.setGlobalState(A.clippingPlanes,V),Qa(w,Y,V),ze.updateMultisampleRenderTarget(ue),ze.updateRenderTargetMipmap(ue),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Ye=0,wt=D.length;Ye<wt;Ye++){let ht=D[Ye],{object:lt,geometry:qt,material:be,group:jt}=ht;if(be.side===_t&&lt.layers.test(V.layers)){let it=be.side;be.side=Xt,be.needsUpdate=!0,Hu(lt,Y,V,qt,be,jt),be.side=it,be.needsUpdate=!0,Te=!0}}Te===!0&&(ze.updateMultisampleRenderTarget(ue),ze.updateRenderTargetMipmap(ue))}A.setRenderTarget(de,xe,Ce),A.setClearColor(Z,le),Qe!==void 0&&(V.viewport=Qe),A.toneMapping=Fe}function Qa(w,D,Y){let V=D.isScene===!0?D.overrideMaterial:null;for(let W=0,ue=w.length;W<ue;W++){let Se=w[W],{object:de,geometry:xe,group:Ce}=Se,Fe=Se.material;Fe.allowOverride===!0&&V!==null&&(Fe=V),de.layers.test(Y.layers)&&Hu(de,D,Y,xe,Fe,Ce)}}function Hu(w,D,Y,V,W,ue){B!==null&&W.isNodeMaterial&&B.setObject(w,W),w.onBeforeRender(A,D,Y,V,W,ue),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(A,D,Y,V,w,ue),W.transparent===!0&&W.side===_t&&W.forceSinglePass===!1?(W.side=Xt,W.needsUpdate=!0,A.renderBufferDirect(Y,D,V,W,w,ue),W.side=ci,W.needsUpdate=!0,A.renderBufferDirect(Y,D,V,W,w,ue),W.side=_t):A.renderBufferDirect(Y,D,V,W,w,ue),w.onAfterRender(A,D,Y,V,W,ue)}function Vu(w){let D=0;for(let Y of w)Y.texture!==null&&D++;return D}function Nr(w,D,Y){D.isScene!==!0&&(D=pn);let V=De.get(w),W=M.state.lights,ue=M.state.shadowsArray,Se=W.state.version,de=Q.getParameters(w,W.state,ue,D,Y,M.state.lightProbeGridArray),xe=Q.getProgramCacheKey(de),Ce=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let Fe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=R.get(w.envMap||V.environment,Fe),V.envMapRotation=V.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ce===void 0&&(w.addEventListener("dispose",Ge),Ce=new Map,V.programs=Ce,V.programVariants=new Map);let Qe=Ce.get(xe);if(Qe!==void 0){if(V.currentProgram===Qe&&V.lightsStateVersion===Se)return Wu(w,de),Qe}else de.uniforms=Q.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,Y,de),w.onBeforeCompile(de,A),Qe=Q.acquireProgram(de,xe),Ce.set(xe,Qe),V.uniforms=de.uniforms;let Te=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Te.clippingPlanes=K.uniform),Wu(w,de),V.needsLights=J0(w),V.lightsStateVersion=Se,V.needsLights&&(Te.ambientLightColor.value=W.state.ambient,Te.sunLights.value=W.state.sun,Te.sunLightShadows.value=W.state.sunShadow,Te.directionalLights.value=W.state.directional,Te.directionalLightShadows.value=W.state.directionalShadow,Te.spotLights.value=W.state.spot,Te.spotLightShadows.value=W.state.spotShadow,Te.rectAreaLights.value=W.state.rectArea,Te.ltc_1.value=W.state.rectAreaLTC1,Te.ltc_2.value=W.state.rectAreaLTC2,Te.pointLights.value=W.state.point,Te.pointLightShadows.value=W.state.pointShadow,Te.hemisphereLights.value=W.state.hemi,Te.sunShadowMatrix.value=W.state.sunShadowMatrix,Te.sunShadowCascade.value=W.state.sunShadowCascade,Te.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Te.spotLightMatrix.value=W.state.spotLightMatrix,Te.spotLightMap.value=W.state.spotLightMap,Te.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Vu(M.state.lightProbeGridArray),V.currentProgram=Qe,V.uniformsList=null,Qe}function Y0(w,D,Y,V,W){let ue=De.get(w),Se=ue.currentProgram.id+","+V+","+W,de=ue.programVariants.get(Se);return de===void 0?(de=Nr(w,D,Y),ue.programVariants.set(Se,de)):(ue.currentProgram=de,ue.uniformsList=null,ue.outputColorSpace=V,ue.toneMapping=W),de}function Gu(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=fr.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Wu(w,D){let Y=De.get(w);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function $0(w,D,Y,V,W){D.isScene!==!0&&(D=pn),ze.resetTextureUnits();let ue=D.fog,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,de=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:$e.workingColorSpace,xe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ce=R.get(V.envMap||Se,xe),Fe=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Qe=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!Y.morphAttributes.position,Ye=!!Y.morphAttributes.normal,wt=!!Y.morphAttributes.color,ht=hi;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ht=A.toneMapping);let lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,qt=lt!==void 0?lt.length:0,be=De.get(V),jt=M.state.lights;if(Tt===!0&&(wn===!0||w!==G)){let mt=w===G&&V.id===O;K.setState(V,w,mt)}let it=!1,us=!1;V.version===be.__version?be.needsLights&&be.lightsStateVersion!==jt.state.version||W.isBatchedMesh&&be.batching===!1||!W.isBatchedMesh&&be.batching===!0||W.isBatchedMesh&&be.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&be.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&be.instancing===!1||!W.isInstancedMesh&&be.instancing===!0||W.isSkinnedMesh&&be.skinning===!1||!W.isSkinnedMesh&&be.skinning===!0||W.isInstancedMesh&&be.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&be.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&be.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&be.instancingMorph===!1&&W.morphTexture!==null||be.envMap!==Ce||V.fog===!0&&be.fog!==ue||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==K.numPlanes||be.numIntersection!==K.numIntersection)||be.vertexAlphas!==Fe||be.vertexTangents!==Qe||be.morphTargets!==Te||be.morphNormals!==Ye||be.morphColors!==wt||be.morphTargetsCount!==qt||be.numLightProbeGrids!==Vu(M.state.lightProbeGridArray)?it=!0:(be.outputColorSpace!==de||be.toneMapping!==ht)&&(us=!0):(it=!0,be.__version=V.version);let Yt=be.currentProgram;(it===!0||us===!0)&&(Yt=us===!0?Y0(V,D,W,de,ht):Nr(V,D,W),B&&V.isNodeMaterial&&B.onUpdateProgram(V,Yt,be));let ja=!1,Oi=!1,ds=!1,et=Yt.getUniforms(),Bt=be.uniforms;if(ce.useProgram(Yt.program)&&(ja=!0,Oi=!0,ds=!0),V.id!==O&&(O=V.id,Oi=!0),ja||G!==w){ce.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),et.setValue(F,"projectionMatrix",w.projectionMatrix),et.setValue(F,"viewMatrix",w.matrixWorldInverse);let Dt=et.map.cameraPosition;Dt!==void 0&&Dt.setValue(F,Un.setFromMatrixPosition(w.matrixWorld)),Mt.logarithmicDepthBuffer&&et.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&et.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),G!==w&&(G=w,Oi=!0,ds=!0)}if(be.needsLights&&(jt.state.sunShadowMap.length>0&&et.setValue(F,"sunShadowMap",jt.state.sunShadowMap,ze),jt.state.directionalShadowMap.length>0&&et.setValue(F,"directionalShadowMap",jt.state.directionalShadowMap,ze),jt.state.spotShadowMap.length>0&&et.setValue(F,"spotShadowMap",jt.state.spotShadowMap,ze),jt.state.pointShadowMap.length>0&&et.setValue(F,"pointShadowMap",jt.state.pointShadowMap,ze)),W.isSkinnedMesh){et.setOptional(F,W,"bindMatrix"),et.setOptional(F,W,"bindMatrixInverse");let mt=W.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),et.setValue(F,"boneTexture",mt.boneTexture,ze))}W.isBatchedMesh&&(et.setOptional(F,W,"batchingTexture"),et.setValue(F,"batchingTexture",W._matricesTexture,ze),et.setOptional(F,W,"batchingIdTexture"),et.setValue(F,"batchingIdTexture",W._indirectTexture,ze),et.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&et.setValue(F,"batchingColorTexture",W._colorsTexture,ze));let On=Y.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&P.update(W,Y,Yt),(Oi||be.receiveShadow!==W.receiveShadow)&&(be.receiveShadow=W.receiveShadow,et.setValue(F,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(Bt.envMapIntensity.value=D.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=wx()),Oi){if(et.setValue(F,"toneMappingExposure",A.toneMappingExposure),be.needsLights&&Z0(Bt,ds),ue&&V.fog===!0&&ae.refreshFogUniforms(Bt,ue),ae.refreshMaterialUniforms(Bt,V,_e,Re,M.state.transmissionRenderTarget[w.id]),be.needsLights&&be.numLightProbeGrids>0){let mt=y,Dt=0;for(let ei of M.state.lightProbeGridArray)ei.texture!==null&&(mt.textures[Dt]=ei.texture,mt.min[Dt]=ei.boundingBox.min,mt.max[Dt]=ei.boundingBox.max,mt.resolution[Dt]=ei.resolution,mt.intensity[Dt]=ei.intensity,Dt++);for(let ei in mt)mt[ei].length=Dt;Bt.probesSH.value=mt.textures,Bt.probesMin.value=mt.min,Bt.probesMax.value=mt.max,Bt.probesResolution.value=mt.resolution,Bt.probesIntensity.value=mt.intensity}fr.upload(F,Gu(be),Bt,ze)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(fr.upload(F,Gu(be),Bt,ze),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&et.setValue(F,"center",W.center),et.setValue(F,"modelViewMatrix",W.modelViewMatrix),et.setValue(F,"normalMatrix",W.normalMatrix),et.setValue(F,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let mt=V.uniformsGroups;for(let Dt=0,ei=mt.length;Dt<ei;Dt++){let qu=mt[Dt];pe.update(qu,Yt),pe.bind(qu,Yt)}}return Yt}function Z0(w,D){w.ambientLightColor.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function J0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(w,D,Y){let V=De.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),De.get(w.texture).__webglTexture=D,De.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let Y=De.get(w);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,Y=0){X=w,q=D,k=Y;let V=null,W=!1,ue=!1;if(w){let de=De.get(w);if(de.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(F.FRAMEBUFFER,de.__webglFramebuffer),j.copy(w.viewport),se.copy(w.scissor),Oe=w.scissorTest,ce.viewport(j),ce.scissor(se),ce.setScissorTest(Oe),O=-1;return}else if(de.__webglFramebuffer===void 0)ze.setupRenderTarget(w);else if(de.__hasExternalTextures)ze.rebindTextures(w,De.get(w.texture).__webglTexture,De.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Fe=w.depthTexture;if(de.__boundDepthTexture!==Fe){if(Fe!==null&&De.has(Fe)&&(w.width!==Fe.image.width||w.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(w)}}let xe=w.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ue=!0);let Ce=De.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ce[D])?V=Ce[D][Y]:V=Ce[D],W=!0):w.samples>0&&ze.useMultisampledRTT(w)===!1?V=De.get(w).__webglMultisampledFramebuffer:Array.isArray(Ce)?V=Ce[Y]:V=Ce,j.copy(w.viewport),se.copy(w.scissor),Oe=w.scissorTest}else j.copy(Le).multiplyScalar(_e).round(),se.copy(st).multiplyScalar(_e).round(),Oe=xt;if(Y!==0&&(V=L),ce.bindFramebuffer(F.FRAMEBUFFER,V)&&ce.drawBuffers(w,V),ce.viewport(j),ce.scissor(se),ce.setScissorTest(Oe),W){let de=De.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,de.__webglTexture,Y)}else if(ue){let de=D;for(let xe=0;xe<w.textures.length;xe++){let Ce=De.get(w.textures[xe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+xe,Ce.__webglTexture,Y,de)}}else if(w!==null&&Y!==0){let de=De.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,de.__webglTexture,Y)}O=-1};function Xu(w){let D=De.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=Mt.textureFormatReadable(w.format),D.__typeReadable=Mt.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,Y,V,W,ue,Se,de=0){if(!(w&&w.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(xe=xe[Se]),Array.isArray(xe)&&(xe=xe[0]),xe){let Ce=ce.getBoundFramebuffer(F.READ_FRAMEBUFFER);ce.bindFramebuffer(F.READ_FRAMEBUFFER,xe);try{let Fe=w.textures[de],Qe=Fe.format,Te=Fe.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);let Ye=Xu(Fe);if(Ye.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-V&&Y>=0&&Y<=w.height-W&&F.readPixels(D,Y,V,W,re.convert(Qe),re.convert(Te),ue)}finally{ce.bindFramebuffer(F.READ_FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(w,D,Y,V,W,ue,Se,de=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(xe=xe[Se]),Array.isArray(xe)&&(xe=xe[0]),xe)if(D>=0&&D<=w.width-V&&Y>=0&&Y<=w.height-W){let Ce=ce.getBoundFramebuffer(F.READ_FRAMEBUFFER);ce.bindFramebuffer(F.READ_FRAMEBUFFER,xe);let Fe=w.textures[de],Qe=Fe.format,Te=Fe.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);let Ye=Xu(Fe);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,wt),F.bufferData(F.PIXEL_PACK_BUFFER,ue.byteLength,F.STREAM_READ),F.readPixels(D,Y,V,W,re.convert(Qe),re.convert(Te),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(F.READ_FRAMEBUFFER,Ce);let ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cf(F,ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,wt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ue),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(wt),F.deleteSync(ht),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(w.image.width*V),ue=Math.floor(w.image.height*V),Se=D!==null?D.x:0,de=D!==null?D.y:0;ze.setTexture2D(w,0),ce.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Se,de,W,ue),ce.unbindTexture()},this.copyTextureToTexture=function(w,D,Y=null,V=null,W=0,ue=0){let Se,de,xe,Ce,Fe,Qe,Te,Ye,wt,ht=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(Y!==null)Se=Y.max.x-Y.min.x,de=Y.max.y-Y.min.y,xe=Y.isBox3?Y.max.z-Y.min.z:1,Ce=Y.min.x,Fe=Y.min.y,Qe=Y.isBox3?Y.min.z:0;else{let et=Math.pow(2,-W);Se=Math.floor(w.width*et),de=Math.floor(w.height*et),w.isDataArrayTexture?xe=ht.depth:w.isData3DTexture?xe=Math.floor(ht.depth*et):xe=1,Ce=0,Fe=0,Qe=0}V!==null?(Te=V.x,Ye=V.y,wt=V.z):(Te=0,Ye=0,wt=0);let lt=re.convert(D.format),qt=re.convert(D.type),be;D.isData3DTexture?(ze.setTexture3D(D,0),be=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(ze.setTexture2DArray(D,0),be=F.TEXTURE_2D_ARRAY):(ze.setTexture2D(D,0),be=F.TEXTURE_2D),ce.activeTexture(F.TEXTURE0),ce.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),ce.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ce.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let jt=ce.getParameter(F.UNPACK_ROW_LENGTH),it=ce.getParameter(F.UNPACK_IMAGE_HEIGHT),us=ce.getParameter(F.UNPACK_SKIP_PIXELS),Yt=ce.getParameter(F.UNPACK_SKIP_ROWS),ja=ce.getParameter(F.UNPACK_SKIP_IMAGES);ce.pixelStorei(F.UNPACK_ROW_LENGTH,ht.width),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht.height),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,Ce),ce.pixelStorei(F.UNPACK_SKIP_ROWS,Fe),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,Qe);let Oi=w.isDataArrayTexture||w.isData3DTexture,ds=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let et=De.get(w),Bt=De.get(D),On=De.get(et.__renderTarget),mt=De.get(Bt.__renderTarget);ce.bindFramebuffer(F.READ_FRAMEBUFFER,On.__webglFramebuffer),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Dt=0;Dt<xe;Dt++)Oi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(w).__webglTexture,W,Qe+Dt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(D).__webglTexture,ue,wt+Dt)),F.blitFramebuffer(Ce,Fe,Ce+Se,Fe+de,Te,Ye,Te+Se,Ye+de,F.DEPTH_BUFFER_BIT,F.NEAREST);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||De.has(w)){let et=De.get(w),Bt=De.get(D);ce.bindFramebuffer(F.READ_FRAMEBUFFER,z),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,U);for(let On=0;On<xe;On++)Oi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,et.__webglTexture,W,Qe+On):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,et.__webglTexture,W),ds?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.__webglTexture,ue,wt+On):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Bt.__webglTexture,ue),W!==0?F.blitFramebuffer(Ce,Fe,Ce+Se,Fe+de,Te,Ye,Te+Se,Ye+de,F.COLOR_BUFFER_BIT,F.NEAREST):ds?F.copyTexSubImage3D(be,ue,Te,Ye,wt+On,Ce,Fe,Se,de):F.copyTexSubImage2D(be,ue,Te,Ye,Ce,Fe,Se,de);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ds?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(be,ue,Te,Ye,wt,Se,de,xe,lt,qt,ht.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(be,ue,Te,Ye,wt,ht.width,ht.height,xe,lt,ht.data):F.texSubImage3D(be,ue,Te,Ye,wt,Se,de,xe,lt,qt,ht):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ue,Te,Ye,Se,de,lt,qt,ht.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ue,Te,Ye,ht.width,ht.height,lt,ht.data):F.texSubImage2D(F.TEXTURE_2D,ue,Te,Ye,Se,de,lt,qt,ht);ce.pixelStorei(F.UNPACK_ROW_LENGTH,jt),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,it),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,us),ce.pixelStorei(F.UNPACK_SKIP_ROWS,Yt),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,ja),ue===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(be),ce.unbindTexture()},this.initRenderTarget=function(w){De.get(w).__webglFramebuffer===void 0&&ze.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ze.setTextureCube(w,0):w.isData3DTexture?ze.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ze.setTexture2DArray(w,0):ze.setTexture2D(w,0),ce.unbindTexture()},this.resetState=function(){q=0,k=0,X=null,ce.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var _r={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var yn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ax=new vs(-1,1,1,-1,0,1),Zh=class extends ft{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},Rx=new Zh,Ji=class{constructor(e){this._mesh=new Je(Rx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ax)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xr=class extends yn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ci.clone(e.uniforms),this.material=new pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ji(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Da=class extends yn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},oc=class extends yn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var lc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ee);this._width=i.width,this._height=i.height,t=new Rt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xr(_r),this.copyPass.material.blending=Ei,this.timer=new ma}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Da!==void 0&&(a instanceof Da?i=!0:a instanceof oc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var cc=class extends yn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ye}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var $f={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var vr=class n extends yn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new ye(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Rt(r,a,{type:Nt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let p=new Rt(r,a,{type:Nt,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let h=new Rt(r,a,{type:Nt,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=$f;this.highPassUniforms=Ci.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ci.clone(_r.uniforms),this.blendMaterial=new pt({uniforms:this.copyUniforms,vertexShader:_r.vertexShader,fragmentShader:_r.fragmentShader,premultipliedAlpha:!0,blending:Ti,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ye,this._oldClearAlpha=1,this._basic=new kt,this._fsQuad=new Ji(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new pt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new pt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};vr.BlurDirectionX=new Ee(1,0);vr.BlurDirectionY=new Ee(0,1);var Na={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var hc=class extends yn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ci.clone(Na.uniforms),this.material=new lr({name:Na.name,uniforms:this.uniforms,vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader}),this._fsQuad=new Ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ga?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ss?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ma?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===va&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Qh=Math.PI/180,uc=n=>n*n*n*(n*(6*n-15)+10),Jh=(n,e,t)=>n<e?e:n>t?t:n,rn=(n,e,t=1)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],Ua=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],ct=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],As=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Mn=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},jh=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function Kh(n,e){let t=[],i=[],s=[0,e,0],r=0,a=c=>[Math.sin(c),0,Math.cos(c)],o=c=>[-Math.cos(c),0,Math.sin(c)],l=(c,u)=>t.push({p:c,bank:0,up:null,gap:0,boost:0,loop:0,...u});return n.forEach(([c,u,p,h],_)=>{if(i.push(t.length),"SRGL".includes(c)){let d=(c==="S"?p:{})||{},x=c==="S"?d.dy||0:p,f=Math.max(3,u),m=n[_-1],v=c==="G"?(2*m[2]/m[1]-x/f)*f/Math.PI:0,S=Math.max(2,Math.round(f/1.5)),y=s,E=a(r);for(let M=0;M<S;M++){let g=M/S,T=c==="R"?x*g*g:c==="L"?x*(2*g-g*g):c==="G"?x*g+Math.sin(Math.PI*g)*v:x*uc(g);l(rn(rn(y,E,f*g),[0,1,0],T),{gap:c==="G"?1:0,boost:d.turbo||0,rampa:c==="R"||c==="L"?1:0,malla:c==="G"||c==="L"&&f*g<84||c==="R"&&g>.7?1:0})}s=rn(rn(y,E,f),[0,1,0],x)}else if(c==="C"){let d=h||{},x=.24,f=p*Qh,m=Math.sign(f),v=Math.abs(f)*u/(1-x),S=Math.round(v/1.5),y=v/S,E=6,M=s[1],g=A=>Jh(Math.min(A,1-A)/x,0,1)/u,T=s,C=r;for(let A=0;A<S;A++){let N=A/S;l([T[0],M+(d.dy||0)*uc(N),T[2]],{bank:m*(d.peralte||0)*Qh*uc(Jh(Math.min(N,1-N)/.3,0,1))});for(let B=0;B<E;B++){let L=(A+(B+.5)/E)/S,z=m*g(L)*y/E;C-=z/2,T=rn(T,a(C),y/E),C-=z/2}}r=C,s=[T[0],M+(d.dy||0),T[2]]}else if(c==="O"){let d=u,x=.2,f=2*Math.PI*d/(1-x),m=Math.round(f/1.5),v=f/m,S=6,y=a(r),E=o(r),M=A=>Jh(Math.min(A,1-A)/x,0,1)/d,g=0,T=0,C=0;for(let A=0;A<m;A++){let N=A/m,B=p*uc(N);l(rn(rn(rn(s,y,g),[0,1,0],T),E,B),{up:Mn(rn([-y[0]*Math.sin(C),0,-y[2]*Math.sin(C)],[0,1,0],Math.cos(C))),loop:1});for(let L=0;L<S;L++){let z=M((A+(L+.5)/S)/m)*v/S;C+=z/2,g+=Math.cos(C)*v/S,T+=Math.sin(C)*v/S,C+=z/2}}s=rn(rn(rn(s,y,g),[0,1,0],T),E,p)}}),{pts:t,p:s,yaw:r,bordes:i}}function Jf(n=jh,e=14){n=n.map(h=>h.map(_=>typeof _=="object"?{..._}:_));let t=n.findIndex(h=>h[2]&&h[2].x),i=n.findIndex(h=>h[2]&&h[2].y),s=n.findIndex(h=>h[2]&&h[2].cierra),r=n.reduce((h,_)=>h+(_[0]==="C"?_[2]:0),0);if(Math.abs(r)!==360)throw new Error("el circuito gira "+r+"\xB0");if(t>=0&&i>=0){let h=_=>n.slice(0,_).reduce((d,x)=>d-(x[0]==="C"?x[2]*Qh:0),0);for(let _=0;_<3;_++){let d=Kh(n,e).p,x=h(t),f=h(i),m=Math.sin(x)*Math.cos(f)-Math.sin(f)*Math.cos(x);n[t][1]+=(-d[0]*Math.cos(f)+d[2]*Math.sin(f))/m,n[i][1]+=(-Math.sin(x)*d[2]+Math.cos(x)*d[0])/m}s>=0&&(n[s][2].dy=(n[s][2].dy||0)+e-Kh(n,e).p[1])}let{pts:a,p:o,bordes:l}=Kh(n,e),c=a.length,u=h=>a[(h+c)%c],p=0;return a.forEach((h,_)=>{h.t=Mn(Ua(u(_+1).p,u(_-1).p));let d=h.up||[0,1,0];if(d=Mn(rn(d,h.t,-ct(d,h.t))),h.bank){let x=As(h.t,d);d=Mn(rn([d[0]*Math.cos(h.bank),d[1]*Math.cos(h.bank),d[2]*Math.cos(h.bank)],x,Math.sin(h.bank)))}h.up=d,h.r=Mn(As(h.t,d)),h.s=p,h.len=Math.hypot(...Ua(u(_+1).p,h.p)),p+=h.len}),a.forEach((h,_)=>{let d=u(_-1),x=u(_+1),f=d.len+h.len,m=Ua(x.t,d.t);h.kr=ct(m,h.r)/f,h.ku=ct(m,h.up)/f,h.tw=ct(Ua(x.r,d.r),h.up)/f}),{pts:a,length:p,N:c,layout:n,bordes:l,error:Math.hypot(...Ua(o,[0,e,0]))}}var Zf=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t];function Cx(n,e,t){let i=n.len,s=t*t,r=s*t,a=2*r-3*s+1,o=(r-2*s+t)*i,l=3*s-2*r,c=(r-s)*i;return[n.p[0]*a+n.t[0]*o+e.p[0]*l+e.t[0]*c,n.p[1]*a+n.t[1]*o+e.p[1]*l+e.t[1]*c,n.p[2]*a+n.t[2]*o+e.p[2]*l+e.t[2]*c]}function Yn(n,e){let{pts:t,N:i,length:s}=n;e=(e%s+s)%s;let r=Math.min(i-1,Math.floor(e/s*i));for(;r>0&&t[r].s>e;)r--;for(;r<i-1&&t[r+1].s<=e;)r++;return Kf(n,r,(e-t[r].s)/t[r].len)}function Kf(n,e,t){let i=n.pts[e],s=n.pts[(e+1)%n.N],r=(l,c)=>l+(c-l)*t,a=Mn(Zf(i.t,s.t,t)),o=Zf(i.up,s.up,t);return o=Mn(rn(o,a,-ct(o,a))),{i:e,k:t,s:i.s+i.len*t,p:Cx(i,s,t),t:a,up:o,n:o,r:As(a,o),d:0,h:0,kr:r(i.kr,s.kr),ku:r(i.ku,s.ku),tw:r(i.tw,s.tw),gap:i.gap,boost:i.boost,loop:i.loop,rampa:i.rampa,malla:i.malla}}function Rs(n,e,t){let{pts:i,N:s}=n,r=t|0,a,o,l,c,u,p,h;for(let S=0;S<80;S++){if(a=i[r],o=i[(r+1)%s],l=e[0]-o.p[0],c=e[1]-o.p[1],u=e[2]-o.p[2],h=l*o.t[0]+c*o.t[1]+u*o.t[2],h>0){r=(r+1)%s;continue}if(l=e[0]-a.p[0],c=e[1]-a.p[1],u=e[2]-a.p[2],p=l*a.t[0]+c*a.t[1]+u*a.t[2],p<0){if(r=(r-1+s)%s,S>40)break;continue}break}let _=p/(p-h||1),d=Kf(n,r,_>=0?Math.min(_,1):0),x=e[0]-d.p[0],f=e[1]-d.p[1],m=e[2]-d.p[2];d.d=x*d.r[0]+f*d.r[1]+m*d.r[2],d.h=x*d.up[0]+f*d.up[1]+m*d.up[2];let v=-d.d*d.tw/Math.max(.4,1-d.kr*d.d);return d.n=Math.abs(v)>1e-5?Mn([d.up[0]+d.t[0]*v,d.up[1]+d.t[1]*v,d.up[2]+d.t[2]*v]):d.up,d}var dc=n=>e=>{let t=n.length-1;if(e<=n[0][0])return n[0][1];if(e>=n[t][0])return n[t][1];for(t=1;e>n[t][0];)t++;let[i,s]=n[t-1],[r,a]=n[t];return s+(a-s)*(e-i)/(r-i)},Qf=n=>e=>{let t=n.length-1;for(;t&&e<n[t][0];)t--;return n[t][1]},Ae={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},Px=dc(Ae.lado),jf=dc(Ae.gira),Ix=Qf(Ae.motor),Lx=Qf(Ae.pared),Dx=dc(Ae.atras),Nx=dc(Ae.carga),eu=3.6,Ux=(n,e)=>n>e?e:n<-e?-e:n,Fx=n=>Nx(1-Math.max(0,Ae.extiende-n/Ae.muelle)/Ae.recorre),fc=n=>2*Ae.palanca*jf(n*eu)/(4*Ae.palanca*Ae.palanca*Ae.par*Ae.rigidez)*Math.sin(Math.min(1,n/Ae.despacio)*Math.PI/2),tu=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function Ox(n,e,t,i,s,r){let a=(n.reversa?i:t)>.1;if(n.espera>0&&(n.espera-=r),!s||n.espera>0)n.rpm+=(a?6e3:-3e3)*r;else{let o=Math.abs(e)*Ae.rel[1];if(n.modo===2?a&&e<3&&e>-2?n.rpm+=1e4*r:(n.rpm-=4e3*r,n.rpm<=o&&(n.rpm=o,n.modo=0)):(n.embrague=n.traza&&a?Math.min(1.15,n.embrague+(1.15-n.embrague)*.3*r):1,o=!n.reversa==!n.marcha?0:Math.abs(e)*n.embrague*Ae.rel[n.marcha],o<=n.rpm?(n.rpm-=(a?n.traza?3e3:17e3:4e3)*r,n.rpm<o&&(n.modo=0)):(n.rpm+=11500*r,n.rpm>o&&(n.modo=0)),a&&!n.reversa&&!n.modo&&e>-2&&e<3&&(n.modo=2,n.marcha||(n.marcha=1,n.espera=.025))),n.modo<2){let l=c=>{n.marcha=c,n.modo=1,n.espera=.025};n.reversa?n.marcha&&(n.modo=1,n.rpm<1e3&&l(0)):n.marcha?o>Ae.sube[n.marcha]*Ae.rpm?l(n.marcha+1):n.marcha>1&&o<Ae.baja[n.marcha]*Ae.rpm&&l(n.marcha-1):(n.modo=1,n.rpm<1e3&&l(1))}}n.rpm=n.rpm<0?0:n.rpm>Ae.rpm?Ae.rpm:n.rpm}var Ki=[0,0,0];function nu(n,e,t,i,s,r,a,o,l,c=1,u=1){let p=o[0]+o[1]+o[2]+o[3]>0;if(Ox(n,e,r,a,p,l),Ki[0]=Ki[1]=Ki[2]=0,!p)return n.traza=0,n.exige=0,n.frenoF=0,Ki;let h=e*eu,_=Math.hypot(e,t),d=Px(h),x=s*Math.asin(1/(Math.abs(e)*Ae.dir1+Ae.dir0)),f=Math.cos(x),m=Math.sin(x),v=0,S=0,y=0,E=0,M=0,g=0,T=0,C=0;for(let X=0;X<4;X++){if(!(o[X]>0)){n.desl[X]=0;continue}let O=X<2,G=O?t*f-e*m:t,j=-Ae.rigidez*G,se=d*c*Fx(o[X])*(n.desl[X]?Ae.desliza*(a>.1?Ae.bloquea:1):1),Oe=j;n.desl[X]=0,Math.abs(j)>se&&(n.desl[X]=v=1,Oe=(1-Ae.sobra)*(j>0?se:-se)+Ae.sobra*j),se>0&&(M=Math.max(M,Math.abs(j)/se)),T+=O?Oe*f:Oe,O&&(g-=Oe*m)}let A=_<.7?0:_<Ae.despacio?Math.sin(_/Ae.despacio*Math.PI/2):1,N=n.reversa?-1:1;for(let X of[Ae.palanca,-Ae.palanca]){let O=-Ae.rigidez*(t+i*X);Math.abs(O)>d&&(S+=2*Math.abs(O),y+=2*d,E=1),C+=2*X*(Ae.par*O+(X>0?N*A*s*jf(h):0))}a>.1&&e<Ae.vReversa&&Math.abs(t)<2&&(n.reversa=1),r>.1&&(e>0||Math.abs(t)>2)&&(n.reversa=0),r<.1&&a<.1&&(n.reversa=e>0||Math.abs(e)<2?0:1),e>0&&n.turboT>0&&(n.reversa=0);let B=y?Ux((S-y)/y,1):0,L=n.reversa?Dx(h):Ix(h),z=n.modo===1?0:B*Ae.patina+(1-B)*L;g+=(n.turboT>0?Ae.turbo*L:0)*u+(n.reversa?-a:r)*z*u;let U=0,q=Math.abs(e),k=e>0?a:r>.1?r:0;if(k>0&&q>0&&!(n.reversa&&e<=0&&!r)){U=(Ae.freno1*q+Ae.freno0)*k;for(let O of n.desl)O&&(U*=Ae.porRueda);let X=(e>0?Ae.freno:Ae.frenoAtras)*(v?2:1);U>X&&(U=X,E=1,n.desl[0]=n.desl[1]=n.desl[2]=n.desl[3]=1),U=Math.min(U,q/l),g-=Math.sign(e)*U*u}return n.traza=E,n.exige=M,n.frenoF=U,Ki[0]=g,Ki[1]=T,Ki[2]=C*Ae.inercia,Ki}function e0(n,e,t,i){if(e<.001)return 0;let s=0;return(n.reversa?i:t)<.001&&(s+=Ae.suelto0/e+Ae.suelto1),n.paredT>0&&(s+=Lx(e*eu)/e),s}var Pi=1/240,Fa=30,Bx=25,qe={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},an=(n,e,t)=>n<e?e:n>t?t:n,zx=(n,e,t)=>n+(e-n)*t,pc=[[1,1],[-1,1],[1,-1],[-1,-1]],r0=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],a0=qe.hc+Fa/(4*qe.k+1);function gc(n,e=6,t=0){let i={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:e,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:tu(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:e,v:30},segT:0,muroT:0,q2:null};return iu(n,i,e,0,t),i}function iu(n,e,t,i,s){let r=Yn(n,t);for(let a=0;a<3;a++)e.p[a]=r.p[a]+r.r[a]*i+r.up[a]*qe.hc,e.v[a]=r.t[a]*s,e.w[a]=0;e.f=r.t.slice(),e.u=r.up.slice(),e.l=As(e.u,e.f),e.q=kx(e.l,e.u,e.f),e.i=r.i,e.s=t,e.d=i,e.n=r.up.slice(),e.np=null,e.suelo=4,e.air=!1,e.airT=0,e.dr=e.drOn=0,e.boostT=0,e.st=0,e.vel=s,e.fuera=e.volcado=e.parado=0,e.comp=[.06,.06,.06,.06],e.sTot=e.sTot??t,e.q2=r,e.aireG=0,e.e=tu();for(let a of[2,3,4,5])s*Ae.rel[a-1]>Ae.sube[a-1]*Ae.rpm&&(e.e.marcha=a);e.e.rpm=s*Ae.rel[e.e.marcha],e.marcha=e.e.marcha,e.cambio=0}function kx(n,e,t){let i=n[0]+e[1]+t[2],s,r,a,o,l;return i>0?(l=.5/Math.sqrt(i+1),o=.25/l,s=(e[2]-t[1])*l,r=(t[0]-n[2])*l,a=(n[1]-e[0])*l):n[0]>e[1]&&n[0]>t[2]?(l=2*Math.sqrt(1+n[0]-e[1]-t[2]),o=(e[2]-t[1])/l,s=.25*l,r=(e[0]+n[1])/l,a=(t[0]+n[2])/l):e[1]>t[2]?(l=2*Math.sqrt(1+e[1]-n[0]-t[2]),o=(t[0]-n[2])/l,s=(e[0]+n[1])/l,r=.25*l,a=(t[1]+e[2])/l):(l=2*Math.sqrt(1+t[2]-n[0]-e[1]),o=(n[1]-e[0])/l,s=(t[0]+n[2])/l,r=(t[1]+e[2])/l,a=.25*l),[s,r,a,o]}function t0(n){let[e,t,i,s]=n.q;n.l[0]=1-2*(t*t+i*i),n.l[1]=2*(e*t+s*i),n.l[2]=2*(e*i-s*t),n.u[0]=2*(e*t-s*i),n.u[1]=1-2*(e*e+i*i),n.u[2]=2*(t*i+s*e),n.f[0]=2*(e*i+s*t),n.f[1]=2*(t*i-s*e),n.f[2]=1-2*(e*e+t*t)}function n0(n,e,t,i){let[s,r,a,o]=n.q,l=e/2,c=t/2,u=i/2,p=s+l*o+c*a-u*r,h=r+c*o+u*s-l*a,_=a+u*o+l*r-c*s,d=o-l*s-c*r-u*a,x=1/Math.hypot(p,h,_,d);n.q[0]=p*x,n.q[1]=h*x,n.q[2]=_*x,n.q[3]=d*x}function Hx(n,e,t,i){let s=(e*n.l[0]+t*n.l[1]+i*n.l[2])/qe.Ix,r=(e*n.u[0]+t*n.u[1]+i*n.u[2])/qe.Iy,a=(e*n.f[0]+t*n.f[1]+i*n.f[2])/qe.Iz;n.w[0]+=s*n.l[0]+r*n.u[0]+a*n.f[0],n.w[1]+=s*n.l[1]+r*n.u[1]+a*n.f[1],n.w[2]+=s*n.l[2]+r*n.u[2]+a*n.f[2]}function Qi(n,e,t,i,s,r=1){n.v[0]+=t,n.v[1]+=i,n.v[2]+=s,Hx(n,(e[1]*s-e[2]*i)*r,(e[2]*t-e[0]*s)*r,(e[0]*i-e[1]*t)*r)}function mc(n,e,t){let i=n.w[0]+n.wt[0],s=n.w[1]+n.wt[1],r=n.w[2]+n.wt[2];return(n.v[0]+s*e[2]-r*e[1])*t[0]+(n.v[1]+r*e[0]-i*e[2])*t[1]+(n.v[2]+i*e[1]-s*e[0])*t[2]}function su(n,e,t){let i=e[1]*t[2]-e[2]*t[1],s=e[2]*t[0]-e[0]*t[2],r=e[0]*t[1]-e[1]*t[0],a=i*n.l[0]+s*n.l[1]+r*n.l[2],o=i*n.u[0]+s*n.u[1]+r*n.u[2],l=i*n.f[0]+s*n.f[1]+r*n.f[2];return 1+a*a/qe.Ix+o*o/qe.Iy+l*l/qe.Iz}var Oa=(n,e,t,i)=>[n.l[0]*e+n.u[0]*t+n.f[0]*i,n.l[1]*e+n.u[1]*t+n.f[1]*i,n.l[2]*e+n.u[2]*t+n.f[2]*i],i0=(n,e,t)=>n<e?0:n>t?1:1-Math.cos((n-e)/(t-e)*Math.PI/2),Sn=10.5;function o0(n,e,t,i=Pi){if(e.done)return;Sn=n.half||10.5,e.t+=i,e.hit=0,e.landed=0,e.raspa=Math.max(0,e.raspa-i*8);let s=an(+t.steer||0,-1,1),r=Ae.volante*i;e.st+=an(s-e.st,-r,r),e.gas=t.gas,e.brake=t.brake,t0(e);let a=Rs(n,e.p,e.i);e.i=a.i,e.q2=a,e.h=a.h,e.d=a.d;let o=a.s-e.s;o<-n.length/2&&(o+=n.length),o>n.length/2&&(o-=n.length),e.s=a.s,e.sTot+=o;let l=a.n,c=e.suelo>=2;e.n=l;let u=0;if(e.wt[0]=e.wt[1]=e.wt[2]=0,c&&e.np){let v=e.np[1]*l[2]-e.np[2]*l[1],S=e.np[2]*l[0]-e.np[0]*l[2],y=e.np[0]*l[1]-e.np[1]*l[0],E=ct(e.np,l);if(Math.abs(v)+Math.abs(S)+Math.abs(y)>1e-9&&E>.5){let M=1/(1+E),g=A=>{let N=S*A[2]-y*A[1],B=y*A[0]-v*A[2],L=v*A[1]-S*A[0];return[A[0]+N+M*(S*L-y*B),A[1]+B+M*(y*N-v*L),A[2]+L+M*(v*B-S*N)]},T=g(e.v);u=((T[0]-e.v[0])*l[0]+(T[1]-e.v[1])*l[1]+(T[2]-e.v[2])*l[2])/i,e.v=T,e.w=g(e.w),n0(e,v,S,y),t0(e),e.wt[0]=v/i,e.wt[1]=S/i,e.wt[2]=y/i;let C=-an(u,-1e9,qe.cargaMax)*i;e.v[0]+=l[0]*C,e.v[1]+=l[1]*C,e.v[2]+=l[2]*C}}if(e.nc=u,e.np=c?[l[0],l[1],l[2]]:null,a.loop&&c){let v=-Fa*l[1],S=.35;e.v[0]+=l[0]*(v*(1-S)-12)*i,e.v[1]+=(-Fa*S+l[1]*(v*(1-S)-12))*i,e.v[2]+=l[2]*(v*(1-S)-12)*i}else e.v[1]-=(e.suelo?Fa:Bx)*i;e.vel=Math.hypot(e.v[0],e.v[1],e.v[2]);let p=0,h=[],_=e.comp.slice();for(let v=0;v<4;v++){let S=Oa(e,pc[v][0]*qe.via,0,pc[v][1]*qe.a),y=Rs(n,[e.p[0]+S[0],e.p[1]+S[1],e.p[2]+S[2]],e.i),E=ct(e.u,y.n),M=-1;if(!y.gap&&Math.abs(y.d)<Sn+.4&&y.h>-.9&&E>.35&&(M=a0-y.h/E),M>0){p++;let g=mc(e,S,y.n),T=Math.max(0,qe.k*Math.min(M,qe.tope)+qe.k3*Math.pow(Math.min(M,qe.tope),3)*.5-(g<0?qe.cb:qe.cr)*g);Qi(e,S,y.n[0]*T*i,y.n[1]*T*i,y.n[2]*T*i),e.carga[v]+=(T-e.carga[v])*Math.min(1,i*45),M>qe.tope&&h.push([S,y.n,M-qe.tope,su(e,S,y.n)])}else e.carga[v]*=Math.max(0,1-i*30);e.toca[v]=M>0?1:0,e.comp[v]=an(M,-.06,qe.tope+.02)}let d=e.air;e.suelo=p,e.air=p===0,e.air&&(e.airT+=i),p>=1?Gx(e,t,a,i):Wx(e,t,i);let x=Math.min(1,e0(e.e,e.vel,t.gas,t.brake)*i);e.v[0]-=e.v[0]*x,e.v[1]-=e.v[1]*x,e.v[2]-=e.v[2]*x,e.e.turboT=Math.max(0,e.e.turboT-i),e.e.paredT=Math.max(0,e.e.paredT-i),e.boostT=e.e.turboT,d&&!e.air&&e.airT>.12&&(e.landed=Math.max(e.landed,-ct(e.v,l)));let f=-ct(e.v,l);for(let v=0;v<5&&h.length;v++)for(let[S,y,E,M]of h){let g=mc(e,S,y),T=Math.min(2.5,E*14);if(g<T){let C=(T-g)/M;Qi(e,S,y[0]*C,y[1]*C,y[2]*C)}}h.length&&f>6&&(e.landed=Math.max(e.landed,f)),e.air||(e.airT=0),(ct(e.u,l)<.75||e.air)&&Xx(n,e,i),qx(n,e,a,i);let m=Math.hypot(e.w[0],e.w[1],e.w[2]);if(m>9)for(let v=0;v<3;v++)e.w[v]*=9/m;for(let v=0;v<3;v++)e.p[v]+=e.v[v]*i;n0(e,e.w[0]*i,e.w[1]*i,e.w[2]*i),Yx(n,e,t,a,i),e.sTot>=n.length&&(e.done=!0,e.t-=(e.sTot-n.length)/Math.max(5,ct(e.v,a.t)))}var Vx=(n,e,t)=>{n.w[0]-=e[0]*t,n.w[1]-=e[1]*t,n.w[2]-=e[2]*t},s0=[0,0,0,0];function Gx(n,e,t,i){let s=t.n,r=n.e,a=ct(n.f,s),o=Mn([n.f[0]-s[0]*a,n.f[1]-s[1]*a,n.f[2]-s[2]*a]),l=As(o,s),c=ct(n.v,o),u=ct(n.v,l),p=-ct(n.w,s),h=Math.hypot(c,u),_=e.brake>.1;t.boost&&Math.abs(t.d)<6&&c>0&&(r.turboT=Ae.turboT);for(let C=0;C<4;C++)s0[C]=n.toca[C]?Math.max(.01,n.carga[C]):0;let d=t.loop?1:Math.abs(n.u[1]),x=nu(r,c,u,p,n.st,e.gas,e.brake,s0,i,i0(d,.3,.7),i0(d,.4,.7)),f=x[0],m=x[1],v=x[2],S=fc(h);if(n.amax=Math.max(8,h*S),t.loop&&c>12){let C=Math.atan2(ct(n.v,t.r),ct(n.v,t.t));m=an(h*h*t.kr+h*5*(an(n.st*.16-t.d*.012,-.2,.2)-C)+Fa*l[1]*.35,-90,90),v=an((m/h+6*Math.atan2(u,c)-p)*45,-40,40),n.amax=60}let y=-qe.bajaD,E=-qe.bajaF,M=f*i,g=m*i;Qi(n,[s[0]*E,s[1]*E,s[2]*E],o[0]*M,o[1]*M,o[2]*M),Qi(n,[s[0]*y,s[1]*y,s[2]*y],l[0]*g,l[1]*g,l[2]*g),Vx(n,s,v*i);let T=r.desl[0]+r.desl[1]+r.desl[2]+r.desl[3]>1&&h>8?an(Math.abs(u)/7,0,1):0;n.frenoD=_?n.frenoD+i:0,n.beta=h>3?Math.atan2(u,c):0,n.giro=n.aireG=p,n.dr+=(T-n.dr)*Math.min(1,i*14),n.drOn=T>.15?1:0,n.patina[0]=n.patina[1]=t.loop?0:r.exige,n.delta+=(n.st*zx(.46,.17,Math.min(1,h/60))-n.delta)*Math.min(1,i*30),n.marcha=Math.max(1,r.marcha),n.cambio=r.modo===1?1:0,n.rpm=r.rpm/Ae.rpm}function Wx(n,e,t){let i=n.e;nu(i,n.vel,0,0,0,e.gas,e.brake,[0,0,0,0],t),n.marcha=Math.max(1,i.marcha),n.cambio=0,n.rpm=i.rpm/Ae.rpm;let s=ct(n.w,n.l),r=-ct(n.w,n.u),a=ct(n.w,n.f),o=1,l=n.st;l*n.aireG>1e-4&&Math.abs(r)<3.14?r=n.aireG:(Math.abs(l)>.01&&Math.abs(n.aireG)>.001&&(o=3),n.aireG=r),e.brake>.01&&s>0&&(s=0);let c=o*(qe.aire1+qe.aire2*Math.hypot(s,r,a))*t;s-=s*c/qe.Ix,r-=l*n.aireG>1e-4&&o===1?0:r*c/qe.Iy,a-=a*c/qe.Iz;for(let u=0;u<3;u++)n.w[u]=n.l[u]*s-n.u[u]*r+n.f[u]*a,n.v[u]*=1-qe.aireV*t;n.frenoD=e.brake>.1?n.frenoD+t:0,n.giro=r,n.dr=Math.max(0,n.dr-t*2),n.drOn=0,n.patina[0]=n.patina[1]=0,n.beta=0}function Xx(n,e,t){for(let[i,s]of r0)for(let r of[-.28,.55]){let a=Oa(e,i*.85,r,s),o=Rs(n,[e.p[0]+a[0],e.p[1]+a[1],e.p[2]+a[2]],e.i);if(o.gap||o.h>0||o.h<-1.1||Math.abs(o.d)>Sn+.3)continue;let l=mc(e,a,o.n),c=Math.min(3,-o.h*12);if(l>=c)continue;let u=(c-l)/su(e,a,o.n);Qi(e,a,o.n[0]*u,o.n[1]*u,o.n[2]*u,qe.giroGolpe);let p=[e.v[0]-o.n[0]*l,e.v[1]-o.n[1]*l,e.v[2]-o.n[2]*l],h=Math.hypot(...p)||1,_=-Math.min(qe.roceGolpe*u,h*.3)/h;Qi(e,a,p[0]*_,p[1]*_,p[2]*_,qe.giroGolpe),e.landed=Math.max(e.landed,-l),e.raspa=Math.max(e.raspa,.5)}}function qx(n,e,t,i){if(t.gap&&!t.malla||Math.abs(t.d)<Sn-2.9||Math.abs(t.d)>Sn+.6)return;let s=Sn-.05;for(let r=0;r<2;r++)for(let[a,o]of r0){let l=Oa(e,a,-.1,o),c=Rs(n,[e.p[0]+l[0],e.p[1]+l[1],e.p[2]+l[2]],e.i),u=Math.abs(c.d)-s;if(u<=0||u>2.6||c.gap&&!c.malla||c.h<(c.malla?-2:-.8)||c.h>(c.malla?7.5:2.6))continue;let p=-Math.sign(c.d),h=[c.r[0]*p,c.r[1]*p,c.r[2]*p],_=mc(e,l,h);if(!r){let d=Math.min(u,.5)*.25;for(let x=0;x<3;x++)e.p[x]+=h[x]*d}if(_<0){if(c.malla&&e.air){e.raspa=1,e.raspaLado=Math.sign(c.d);for(let m=0;m<3;m++)e.v[m]-=h[m]*_,e.w[m]*=.8;continue}let d=-_/su(e,l,h);Qi(e,l,h[0]*d,h[1]*d,h[2]*d,qe.giroGolpe);let x=ct(e.v,c.t),f=-Math.sign(x)*Math.min(Math.abs(x),qe.roceGolpe*d);Qi(e,l,c.t[0]*f,c.t[1]*f,c.t[2]*f,qe.giroGolpe),c.malla||(e.e.paredT=Ae.paredT),-_>1.2&&(e.hit=Math.max(e.hit,-_)),e.raspa=1,e.raspaLado=Math.sign(c.d)}}}function Yx(n,e,t,i,s){e.suelo===4&&!i.loop&&!i.gap&&!i.rampa&&Math.abs(e.d)<Sn-1.5&&e.v[0]*i.t[0]+e.v[1]*i.t[1]+e.v[2]*i.t[2]>12&&(e.segT+=s,e.segT>.25&&(e.segT=0,e.seguro={s:e.s,v:e.vel})),e.fuera=i.h<-4||Math.abs(i.d)>Sn+9||e.p[1]<-4.3?e.fuera+s:0,e.volcado=!e.air&&e.suelo<3||ct(e.u,i.n)<.2&&i.h<1.6?e.volcado+s:0;let r=ct(e.f,i.t);if(e.parado=(e.vel<2.5&&e.t>1.5||e.vel<14&&r<.4||r<-.3&&ct(e.v,i.t)<-3)&&t.gas>.3&&!e.air?e.parado+s:0,e.parado>.7&&Math.abs(i.d)<Sn&&!i.loop&&!i.gap){let a=e.sTot;iu(n,e,e.s,an(i.d,-Sn+3,Sn-3),16),e.sTot=a,e.recoloca=1}else(e.fuera>.3||e.volcado>1.3||e.parado>.7||e.airT>4.5)&&$x(n,e)}function $x(n,e){let t=Math.max(6,e.seguro.s-45),i=Yn(n,t).i,s=an(e.seguro.v*.8,25,62);for(let o=0;o<110;o++){let l=n.pts[(i+o)%n.N];if(l.gap||l.loop){s=Math.max(s,64);break}}let r=e.sTot-e.s,a=t-e.s;a>n.length/2&&(a-=n.length),a<-n.length/2&&(a+=n.length),iu(n,e,t,0,s),e.sTot=r+(t-a)+a,e.fell++}function ru(n,e){let t=Oa(n,pc[e][0]*qe.via,-(a0-Math.max(0,n.comp[e])),pc[e][1]*qe.a);return[n.p[0]+t[0],n.p[1]+t[1],n.p[2]+t[2]]}var au=(n,e,t,i)=>{let s=Oa(n,e,t,i);return[n.p[0]+s[0],n.p[1]+s[1],n.p[2]+s[2]]};function ou(n,e=()=>0,t=1){let i=n.N,s=n.pts.map(o=>{let l=e(o.s);return[o.p[0]+o.r[0]*l,o.p[1]+o.r[1]*l,o.p[2]+o.r[2]*l]}),r=n.pts.map((o,l)=>{let u=s[(l-5+i)%i],p=s[l],h=s[(l+5)%i],_=Mn([p[0]-u[0],p[1]-u[1],p[2]-u[2]]),d=Mn([h[0]-p[0],h[1]-p[1],h[2]-p[2]]),x=(Math.hypot(p[0]-u[0],p[1]-u[1],p[2]-u[2])+Math.hypot(h[0]-p[0],h[1]-p[1],h[2]-p[2]))/2;return ct([d[0]-_[0],d[1]-_[1],d[2]-_[2]],o.r)/x}),a=n.pts.map((o,l)=>{let c=Math.abs(r[l]);if(o.loop||o.gap||c<1e-4)return 150;let u=14;for(;u<150&&u*c<fc(u)*t*.97;)u++;return u});for(let o=0;o<2;o++)for(let l=i-1;l>=0;l--){let c=a[(l+1)%i];a[l]=Math.min(a[l],Math.sqrt(c*c+80*n.pts[l].len))}return{d:n.pts.map(o=>e(o.s)),kap:r,vm:a}}function _c(n,e,t){let i=Math.max(e.vel,8),s=6+i*.2,r=Yn(n,e.s+s),a=r.i,o=t?t.d[a]:0,l=[r.p[0]+r.r[0]*o-e.p[0],r.p[1]+r.r[1]*o-e.p[1],r.p[2]+r.r[2]*o-e.p[2]],c=e.q2,u=As(Mn(e.v[0]||e.v[1]||e.v[2]?e.v:e.f),c.n),p=Math.hypot(...l)||1,h=2*i*an(ct(l,u)/p,-1,1)/p,_=an((h+(h-e.giro)*.7)/Math.max(.3,fc(i)),-1,1),d=e.vel-(t?t.vm[Math.min(n.N-1,e.i+2)]:200);return{steer:Math.abs(_)<.015?0:_,gas:d>.8?0:1,brake:d>3?1:0,digital:!1}}function l0(n,e){let t=e.d.length,i=(r,a)=>{let o=Math.floor(a),l=a-o,c=d=>r[an(d,0,t-1)],u=c(o-1),p=c(o),h=c(o+1),_=c(o+2);return .5*(2*p+(h-u)*l+(2*u-5*p+4*h-_)*l*l+(3*p-u-3*h+_)*l*l*l)},s=ou(n,r=>an(i(e.d,r/n.length*(t-1)),-Sn+1.6,Sn-1.6),1);for(let r=0;r<n.N;r++)s.vm[r]*=an(i(e.v,n.pts[r].s/n.length*(t-1)),.7,1.4);return r=>{let a=_c(n,r,s);a.gas*=e.gas;for(let o of e.der)r.s>o.s&&r.s<o.s+o.l&&(a.brake=r.s<o.s+o.f?1:0,a.gas=e.gas,a.steer=o.st*o.sg);return a}}var ns=n=>new I(n[0],n[1],n[2]),Cs=-5,c0=7,nt=()=>(c0=c0*16807%2147483647)/2147483647;function es(n,e,t,i=1,s=1){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new li(r);return a.wrapS=a.wrapT=xs,a.repeat.set(i,s),a.colorSpace=zt,a.anisotropy=16,a}var Jx=(n,e,t,i,s)=>{for(let r=0;r<i;r++)n.fillStyle=`rgba(${nt()<.5?"0,0,0":"255,255,255"},${nt()*s})`,n.fillRect(nt()*e,nt()*t,2,2)},Kx=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*nz(p);p*=2.03;a*=.5;}return v;}`,d0=new I(-.45,.42,.55).normalize();function h0(){return new Je(new ar(2600,48,24),new pt({side:Xt,depthWrite:!1,fog:!1,uniforms:{sun:{value:d0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 sun;varying vec3 d;${Kx}
    void main(){vec3 n=normalize(d);float h=max(n.y,0.);
    vec3 c=mix(vec3(1.0,.62,.34),vec3(.30,.55,.92),smoothstep(0.,.28,h));c=mix(c,vec3(.06,.17,.48),smoothstep(.25,.9,h));
    float s=max(dot(n,sun),0.);c+=vec3(1.,.72,.4)*pow(s,8.)*.35+vec3(1.,.9,.7)*pow(s,900.)*9.;
    float cl=fbm(n.xz/(h+.12)*1.7);cl=smoothstep(.5,.82,cl)*smoothstep(.02,.14,h);
    c=mix(c,vec3(1.,.86,.74)+vec3(.3,.15,0.)*pow(s,4.),cl*.85);
    if(n.y<0.)c=mix(vec3(1.0,.62,.34),vec3(.30,.17,.10),min(1.,-n.y*5.));
    gl_FragColor=vec4(c,1.);}`}))}function ji(n,e,t,i,{vlen:s=12,color:r,skip:a}={}){let o=[],l=[],c=[],u=[],p=n.N;for(let d=0;d<=p;d++){let x=n.pts[d%p],f=d===p?n.length:x.s;for(let[m,[v,S]]of[e,t].entries())if(o.push(x.p[0]+x.r[0]*v+x.up[0]*S,x.p[1]+x.r[1]*v+x.up[1]*S,x.p[2]+x.r[2]*v+x.up[2]*S),l.push(m,f/s),r){let y=r(f);c.push(y.r,y.g,y.b)}}for(let d=0;d<p;d++){if(n.pts[d].gap||a&&a(n.pts[d]))continue;let x=d*2;u.push(x,x+1,x+2,x+1,x+3,x+2)}let h=new ft;h.setAttribute("position",new Xe(o,3)),h.setAttribute("uv",new Xe(l,2)),r&&h.setAttribute("color",new Xe(c,3)),h.setIndex(u),h.computeVertexNormals();let _=new Je(h,i);return _.receiveShadow=!0,_}function Qx(n,e){let t=document.createElement("canvas"),i=n.image;t.width=i.height,t.height=i.width;let s=t.getContext("2d");e>0?(s.translate(0,t.height),s.rotate(-Math.PI/2)):(s.translate(t.width,0),s.rotate(Math.PI/2),s.translate(0,t.width),s.scale(1,-1)),s.drawImage(i,0,0);let r=new li(t);return r.wrapS=r.wrapT=xs,r.colorSpace=zt,r.anisotropy=16,r}var ts=n=>new on({side:_t,...n}),hu=(n,e)=>new kt({color:new ye(n).multiplyScalar(e),side:_t,toneMapped:!1});function jx(n,e){let t=es(1024,1024,(d,x,f)=>{d.fillStyle="#3a3c42",d.fillRect(0,0,x,f);for(let S=0;S<90;S++){let y=nt()*x,E=nt()*f,M=40+nt()*160;for(let g of[-f,0,f]){let T=d.createRadialGradient(y,E+g,0,y,E+g,M);T.addColorStop(0,nt()<.5?"rgba(20,20,26,.16)":"rgba(120,118,112,.10)"),T.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=T,d.fillRect(y-M,E+g-M,M*2,M*2)}}let m=d.getImageData(0,0,x,f),v=m.data;for(let S=0;S<v.length;S+=4){let y=(nt()-.5)*26+(nt()<.02?22:0);v[S]+=y,v[S+1]+=y,v[S+2]+=y}d.putImageData(m,0,0);for(let[S,y,E]of[[.3,.1,.3],[.42,.07,.34],[.58,.07,.34],[.7,.1,.3]]){let M=d.createLinearGradient((S-y)*x,0,(S+y)*x,0);M.addColorStop(0,"rgba(0,0,0,0)"),M.addColorStop(.5,`rgba(6,6,10,${E})`),M.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=M,d.fillRect((S-y)*x,0,2*y*x,f)}d.strokeStyle="rgba(8,8,12,.55)",d.lineWidth=3,d.beginPath(),d.moveTo(0,f*.5),d.lineTo(x,f*.5),d.stroke(),d.strokeStyle="rgba(160,160,165,.16)",d.lineWidth=2,d.beginPath(),d.moveTo(0,f*.5+3),d.lineTo(x,f*.5+3),d.stroke(),d.fillStyle="#e9ecf0",d.fillRect(50,0,13,f),d.fillRect(x-63,0,13,f),d.fillStyle="rgba(233,236,240,.9)",d.fillRect(x/2-5,0,10,f*.25),d.fillRect(x/2-5,f*.5,10,f*.25)}),i=ts({map:t,roughness:.74,metalness:0,envMapIntensity:.55});n.add(ji(e,[-10.5,0],[10.5,0],i,{vlen:24}));let s=es(2048,256,(d,x,f)=>{d.fillStyle="#dfe3ea",d.fillRect(0,0,x,f);let m=16;for(let S=0;S<m;S++){let y=S*x/m;S%4===2?(d.fillStyle="#c3142b",d.fillRect(y,0,x/m,f)):S%4===0&&(d.fillStyle="#1b2740",d.fillRect(y,0,x/m,f)),d.fillStyle="rgba(0,0,0,.5)",d.fillRect(y,0,4,f),d.fillStyle="rgba(255,255,255,.35)",d.fillRect(y+4,0,2,f)}let v=d.createLinearGradient(0,0,0,f);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(.62,"rgba(20,14,10,.05)"),v.addColorStop(1,"rgba(24,16,12,.6)"),d.fillStyle=v,d.fillRect(0,0,x,f),d.fillStyle="#1b2740",d.font='italic 900 118px "Arial Black",Arial,sans-serif',d.textAlign="center",d.textBaseline="middle";for(let S of[1.5,9.5])d.fillText("\u25E2\u25E2\u25E2",S*x/m,f*.46);d.fillStyle="#fff"}),r=ts({color:3752013,roughness:.45,metalness:.8});n.add(ji(e,[-10.5-1,-1.3],[10.5+1,-1.3],r));let a=es(128,128,(d,x,f)=>{d.clearRect(0,0,x,f),d.strokeStyle="#cfd8e6",d.lineWidth=7,d.beginPath(),d.moveTo(0,0),d.lineTo(x,f),d.moveTo(x,0),d.lineTo(0,f),d.stroke(),d.fillStyle="#ffb21a",d.fillRect(0,0,10,f)}),o=new kt({map:a,transparent:!0,opacity:.5,side:_t,depthWrite:!1});a.repeat.set(5,1);for(let d of[-1,1])for(let[x,f,m]of[[1.1,7.6,o],[7.5,7.75,r]]){let v=[],S=[],y=[],E=0;e.pts.forEach((g,T)=>{if(!g.malla)return;let C=e.pts[(T+1)%e.N];for(let[A,N,B,L]of[[g,x,0,g.s],[g,f,1,g.s],[C,x,0,g.s+g.len],[C,f,1,g.s+g.len]]){let z=d*(10.5+.33);v.push(A.p[0]+A.r[0]*z+A.up[0]*N,A.p[1]+A.r[1]*z+A.up[1]*N,A.p[2]+A.r[2]*z+A.up[2]*N),S.push(B,L/1.5)}y.push(E,E+1,E+2,E+1,E+3,E+2),E+=4});let M=new ft;M.setAttribute("position",new Xe(v,3)),M.setAttribute("uv",new Xe(S,2)),M.setIndex(y),M.computeVertexNormals(),n.add(new Je(M,m))}for(let d of[-1,1]){n.add(ji(e,[d*(10.5+1),-1.3],[d*(10.5+.7),.15],r));let x=es(64,128,v=>{v.fillStyle="#d8232a",v.fillRect(0,0,64,64),v.fillStyle="#f4f4f4",v.fillRect(0,64,64,64)});n.add(ji(e,[d*(10.5-.9),.04],[d*10.5,.06],ts({map:x,roughness:.5}),{vlen:6})),n.add(ji(e,[d*(10.5+.35),1.15],[d*10.5,0],ts({map:Qx(s,d),roughness:.42,metalness:.25}),{vlen:32})),n.add(ji(e,[d*(10.5+.35),1.15],[d*(10.5+.7),.15],r));let f=new ye(d<0?54783:16734740),m=new ye(d<0?10112511:16761856);n.add(ji(e,[d*(10.5+.27),1],[d*(10.5+.4),1.34],new kt({vertexColors:!0,side:_t,toneMapped:!1}),{color:v=>f.clone().lerp(m,.5+.5*Math.sin(v/e.length*Math.PI*6)).multiplyScalar(1.25)}))}let l=es(256,256,d=>{d.clearRect(0,0,256,256),d.strokeStyle="#fff",d.lineWidth=34;for(let x of[60,180])d.beginPath(),d.moveTo(30,x-30),d.lineTo(128,x+45),d.lineTo(226,x-30),d.stroke()}),c=new kt({map:l,color:new ye(1238720).multiplyScalar(1.02),opacity:.9,transparent:!0,depthWrite:!1,side:_t,toneMapped:!1});n.add(ji(e,[-5,.09],[5,.09],c,{vlen:9,skip:d=>!d.boost}));let u=new Wi(1.1,1.5,1,12);u.translate(0,.5,0);let p=e.pts.filter((d,x)=>x%22===0&&!d.gap&&!d.loop&&d.p[1]-Cs>3&&d.up[1]>.8),h=new Vi(u,ts({color:9146265,roughness:.7,metalness:.3}),p.length),_=new je;return p.forEach((d,x)=>{_.makeScale(1,d.p[1]-Cs-1.4,1),_.setPosition(d.p[0],Cs,d.p[2]),h.setMatrixAt(x,_)}),h.castShadow=!0,n.add(h),c}function ev(n,e){let t=es(256,256,(p,h,_)=>{p.fillStyle="#10131a",p.fillRect(0,0,h,_),p.strokeStyle="#ffd21a",p.lineWidth=46,p.lineJoin="miter";for(let d of[70,156])p.beginPath(),p.moveTo(d-26,34),p.lineTo(d+48,128),p.lineTo(d-26,222),p.stroke();p.strokeStyle="#ffd21a",p.lineWidth=8,p.strokeRect(6,6,h-12,_-12)}),i=[],s=-99;for(let p of e.pts)Math.abs(p.kr)<1/92||p.loop||p.s-s<11||(s=p.s,i.push(p));let r=new Wn(3,3),a=new on({map:t,roughness:.5,emissive:16777215,emissiveMap:t,emissiveIntensity:.55,side:ci}),o=ts({color:2304310,metalness:.8,roughness:.4}),l=new Vi(r,a,i.length),c=new Vi(new _n(3.1,3.1,.14),o,i.length),u=new je;i.forEach((p,h)=>{let _=-Math.sign(p.kr),d=ns(p.up),x=ns(p.r),f=ns(p.t),m=ns(p.p).addScaledVector(x,_*(10.5+1.5)).addScaledVector(d,2.9),v=f.clone().negate().addScaledVector(x,-_*.75).normalize(),S=new I().crossVectors(d,v).normalize(),y=Math.sign(S.dot(x))*-_;u.makeBasis(y>0?S:S.clone().negate(),y>0?d:d.clone().negate(),v).setPosition(m),l.setMatrixAt(h,u),u.makeBasis(S,d,v).setPosition(m.clone().addScaledVector(v,-.09)),c.setMatrixAt(h,u)}),c.castShadow=!0,n.add(l,c)}function f0(n){return new je().makeBasis(ns(n.r),ns(n.up),ns(n.t).negate()).setPosition(ns(n.p))}function tv(n,e){return es(1024,160,(t,i,s)=>{t.fillStyle=e,t.fillRect(0,0,i,s);for(let r=0;r<8;r++)for(let a=0;a<4;a++)(r+a)%2&&(t.fillStyle="#fff",t.fillRect(r*20,a*40,20,40),t.fillRect(i-160+r*20,a*40,20,40));t.fillStyle="#fff",t.font="italic 900 104px system-ui,sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(n,i/2,s/2+6)})}function lu(n,e,t,i,s){let r=new At,a=ts({color:2304310,metalness:.85,roughness:.35});for(let c of[-1,1]){let u=new Je(new _n(1.2,10,1.2),a);u.position.set(c*(10.5+1.6),4,0),u.castShadow=!0,r.add(u);let p=new Je(new _n(.28,9,.28),hu(t,2.6));p.position.set(c*(10.5+.9),4.3,.65),r.add(p)}let o=new Je(new _n(10.5*2+4.4,2.6,1.3),a);o.position.y=10,o.castShadow=!0,r.add(o);let l=new Je(new _n(10.5*2+2,.28,.28),hu(t,2.6));if(l.position.set(0,8.55,.65),r.add(l),i){let c=new Je(new Wn(10.5*1.7,10.5*1.7*160/1024),new kt({map:tv(i,s),toneMapped:!1}));c.position.set(0,10,.68),r.add(c)}r.applyMatrix4(f0(e)),n.add(r)}function nv(n,e,t){let i=new At;i.add(new Je(new or(10.5+2.5,.55,10,48,Math.PI),ts({color:2435896,metalness:.85,roughness:.3})));let s=new Je(new or(10.5+1.9,.16,8,48,Math.PI),hu(t,1.45));i.add(s),i.applyMatrix4(f0(e)),n.add(i)}function cu(n,e,t){return Math.sin(n*2.1+t*1.3)*.5+Math.sin(t*3.7-e*2.2)*.3+Math.sin(n*5.3+e*4.1)*.2}function u0(n,e){let t=new Wi(n*.72,n,e,40,22),i=t.attributes.position,s=[],r=[8007453,11094058,13068346,9386532,14257234,11818031].map(l=>new ye(l)),a=nt()*10;for(let l=0;l<i.count;l++){let c=i.getX(l),u=i.getY(l),p=i.getZ(l),h=Math.atan2(p,c),_=u/e+.5,d=1+.2*cu(Math.cos(h)*2+a,_*1.2,Math.sin(h)*2)+.07*cu(Math.cos(h)*9,_*6+a,Math.sin(h)*9)+.09*(Math.floor(_*6)%2);i.setX(l,c*d),i.setZ(l,p*d);let x=r[Math.floor((_*9+a+.35*cu(h,_*3,a))%r.length)]||r[0];s.push(x.r,x.g,x.b)}t.setAttribute("color",new Xe(s,3));let o=t.toNonIndexed();return o.computeVertexNormals(),o}function iv(n,e){let t=es(512,512,(f,m,v)=>{f.fillStyle="#b9693c",f.fillRect(0,0,m,v);for(let S=0;S<260;S++){let y=nt()*m,E=nt()*v,M=10+nt()*60,g=f.createRadialGradient(y,E,0,y,E,M);g.addColorStop(0,nt()<.5?"rgba(120,56,30,.35)":"rgba(236,166,100,.35)"),g.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=g,f.fillRect(y-M,E-M,M*2,M*2)}Jx(f,m,v,22e3,.16)},60,60),i=new Je(new Wn(6e3,6e3),new on({map:t,roughness:1}));i.rotation.x=-Math.PI/2,i.position.y=Cs,i.receiveShadow=!0,n.add(i);let s=e.pts.map(f=>f.p[0]),r=e.pts.map(f=>f.p[2]),a=(Math.min(...s)+Math.max(...s))/2,o=(Math.min(...r)+Math.max(...r))/2,l=(f,m,v)=>e.pts.every((S,y)=>y%6||Math.hypot(S.p[0]-f,S.p[2]-m)>v),c=new on({vertexColors:!0,roughness:.95,flatShading:!0}),u=0;for(let f=0;f<900&&u<70;f++){let m=a+(nt()-.5)*1700,v=o+(nt()-.5)*1700,S=14+nt()*34,y=18+nt()*80;if(!l(m,v,S*1.45+22))continue;let E=new Je(u0(S,y),c);E.position.set(m,Cs+y/2-1,v),E.rotation.y=nt()*6,E.castShadow=E.receiveShadow=!0,n.add(E),u++}for(let f=0;f<36;f++){let m=f/36*Math.PI*2,v=1500+nt()*300,S=120+nt()*220,y=new Je(u0(90+nt()*130,S),c);y.position.set(a+Math.cos(m)*v,Cs+S/2-3,o+Math.sin(m)*v),n.add(y)}let p=new Vi(new oa(1,0),new on({color:9258282,roughness:1,flatShading:!0}),1200),h=new je,_=new Wt,d=new Gn;for(let f=0,m=0;m<1200&&f<5e3;f++){let v=a+(nt()-.5)*1100,S=o+(nt()-.5)*1100;if(!l(v,S,16))continue;let y=.4+Math.pow(nt(),3)*5;h.compose(new I(v,Cs+y*.3,S),_.setFromEuler(d.set(nt()*3,nt()*3,nt()*3)),new I(y,y*.7,y)),p.setMatrixAt(m++,h)}p.castShadow=!0,n.add(p);let x=[16727406,16761856,1692671,9240366,11561983];for(let f=0;f<9;f++){let m=new At,v=x[f%x.length],S=new Je(new ar(11,24,18),new on({color:v,roughness:.4,emissive:v,emissiveIntensity:.15}));S.scale.y=1.2,m.add(S);let y=new Je(new _n(3.5,3,3.5),new on({color:5913122}));y.position.y=-18,m.add(y),m.position.set(a+(nt()-.5)*900,90+nt()*90,o+(nt()-.5)*900),n.add(m)}}function p0(n,e){let t=new nr,i=h0();t.add(i);let s=new pr(n),r=new nr;r.add(h0()),t.environment=s.fromScene(r,0,1,4e3).texture,s.dispose(),t.fog=new Zr(15178346,320,2300),t.add(new da(11127039,9062954,.85));let a=new pa(16767406,2.7);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-4e-4,a.shadow.normalBias=.05,Object.assign(a.shadow.camera,{left:-70,right:70,top:70,bottom:-70,near:1,far:420}),t.add(a,a.target);let o=jx(t,e);ev(t,e),iv(t,e),lu(t,Yn(e,8),16777215,"CARRERITAS","#c4162a"),lu(t,Yn(e,e.length/3),1692671,"CONTROL 1","#0d5c8c"),lu(t,Yn(e,e.length*2/3),16761856,"CONTROL 2","#8a5a00");let l=[54783,16723320,16761856,9240366];for(let u=140,p=0;u<e.length-60;u+=95,p++){let h=Yn(e,u);!h.gap&&!h.loop&&Math.abs(u-e.length/3)>50&&Math.abs(u-e.length*2/3)>50&&nv(t,h,l[p%4])}return{scene:t,sun:a,update:(u,p)=>{o.map.offset.y=u*2.2%1,i.position.copy(p),a.target.position.copy(p),a.position.copy(p).addScaledVector(d0,200)}}}var Mr=.46,za=.375,g0=-.086,_0=[[.975,1.486,.3],[-.975,1.486,.3],[.955,-1.314,.37],[-.955,-1.314,.37]],yr;function x0(){if(yr)return yr;yr={};let n=window.COCHE,e=Uint8Array.from(atob(n.d),t=>t.charCodeAt(0)).buffer;for(let t in n.c){let i=n.c[t],s=new ft,r=new jr(new Int8Array(e,i.n,i.v*4),4),a=new Int16Array(e,i.p,i.v*3),o=new Float32Array(i.v*3);for(let l=0;l<o.length;l++)o[l]=a[l]/32767*n.e;s.setAttribute("position",new ut(o,3)),s.setAttribute("normal",new ir(r,3,0,!0)),s.setAttribute("ao",new ir(r,1,3,!0)),i.u!==void 0&&s.setAttribute("uv",new ut(new Float32Array(e,i.u,i.v*2),2)),s.setIndex(new ut(i.b===2?new Uint16Array(e,i.x,i.i):new Uint32Array(e,i.x,i.i),1)),yr[t]=s}for(let t of[.3,.37]){let i=za,s=[[.262,-t/2+.02],[.275,-t/2+.004],[.31,-t/2-.004],[.345,-t/2+.006],[.365,-t/2+.028],[i,-t/2+.065],[i,0],[i,t/2-.065],[.365,t/2-.028],[.345,t/2-.006],[.31,t/2+.004],[.275,t/2-.004],[.262,t/2-.02]].map(a=>new Ee(...a)),r=new la(s,44);r.rotateZ(-Math.PI/2),r.setAttribute("ao",new ut(new Float32Array(r.attributes.position.count).fill(1),1)),yr["goma"+t]=r}return yr}function cn(n,e="",t="",i={}){return n.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float ao;varying float vAo;varying vec3 vP;varying vec3 vNo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAo=ao;vP=position;vNo=normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vAo;varying vec3 vP;varying vec3 vNo;
`+e).replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <aomap_fragment>",`float oA=clamp(vAo,0.,1.);reflectedLight.indirectDiffuse*=oA;reflectedLight.indirectSpecular*=mix(oA,1.,.12);reflectedLight.directDiffuse*=mix(1.,oA,.35);
      #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect*=smoothstep(.05,.75,oA);
      #endif`)},n.customProgramCacheKey=()=>"ao"+e.length+"_"+t.length+t.slice(0,40),n}var sv="uniform vec3 uAc;float ln(float d){return clamp(.5-d/max(fwidth(d),1e-5),0.,1.);}",rv=`{float a=abs(vP.x),fr=ln(abs(a-.21)-.10)*smoothstep(.62,.66,vP.y)*step(.12,vNo.y+step(vP.z,-1.5)*.4);
 float t=vP.z*.86+vP.y*.62,lat=smoothstep(.55,.62,abs(vNo.x)),z=(t+.98)/.17,b=ln(abs(fract(z)-.5)-.27)*step(0.,z)*step(z,3.)*ln(vP.y-.885);
 float k=max(fr,lat*b);diffuseColor.rgb=mix(diffuseColor.rgb,uAc,k);}`,m0="{vec2 q=(abs(vNo.y)>.6?vP.xz:abs(vNo.x)>.6?vP.zy:vP.xy)*115.;float w=max(fwidth(q.x),fwidth(q.y));vec2 c=floor(q);float h=mod(c.x+c.y,4.)<2.?fract(q.x):fract(q.y);diffuseColor.rgb*=1.+(smoothstep(0.,.5,h)*smoothstep(1.,.5,h)*2.2-.6)*(1.-smoothstep(.35,.9,w));}",av="{vec2 q=vP.xy*46.;q.x*=1.1547;q.y+=mod(floor(q.x),2.)*.5;q=abs(fract(q)-.5);float e=abs(max(q.x*1.5+q.y,q.y*2.)-1.);diffuseColor.rgb*=mix(.35,1.6,1.-smoothstep(.0,.22,e));}";function uu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");t(s,n,e);let r=new li(i);return r.colorSpace=zt,r.anisotropy=8,r}var Ba=(n,e)=>new kt({color:new ye(n).multiplyScalar(e),toneMapped:!1});function v0(){let n=x0(),e=new At,t=new At;t.position.set(0,-Mr,g0),e.add(t);let i={value:new ye(1,1,1)},s=x=>new on(x),r=x=>new ca(x),a={pintura:cn(r({color:14684202,metalness:.55,roughness:.3,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.15}),sv,rv,{uAc:i}),negro:cn(r({color:723983,metalness:.3,roughness:.4,clearcoat:.9,clearcoatRoughness:.12}),"",m0),carbono:cn(r({color:1382172,metalness:.4,roughness:.42,clearcoat:.9,clearcoatRoughness:.1,side:_t}),"",m0),mate:cn(s({color:526603,metalness:.2,roughness:.72,side:_t})),cristal:cn(r({color:197895,metalness:0,roughness:.03,clearcoat:1,clearcoatRoughness:0,envMapIntensity:1.5,side:_t})),acento:cn(r({color:16777215,metalness:.1,roughness:.35,clearcoat:1,clearcoatRoughness:.06,side:_t})),metal:cn(s({color:11901574,metalness:1,roughness:.28,side:_t})),panel:cn(r({color:658190,metalness:.2,roughness:.35,clearcoat:1,clearcoatRoughness:.08}),"",av),luz:Ba(16717320,1.6),luz2:Ba(16722448,.12),piloto:Ba(16717320,1.2),faro:Ba(14674687,4),fuego:Ba(16742944,0),llanta:cn(s({color:10133933,metalness:1,roughness:.27})),llanta2:cn(s({color:15988218,metalness:1,roughness:.16})),disco:cn(s({color:9146262,metalness:1,roughness:.45,emissive:16730640,emissiveIntensity:0})),pinza:cn(r({color:16761856,metalness:.1,roughness:.35,clearcoat:1}))};a.rotulo=new kt({transparent:!0,depthWrite:!1,toneMapped:!1,map:uu(1024,152,(x,f,m)=>{x.clearRect(0,0,f,m),x.fillStyle="#fff",x.font='italic 900 132px "Arial Black",Arial,sans-serif',x.textAlign="center",x.textBaseline="middle",x.fillText("CARRERITAS",f/2,m/2+8,f-20)})}),a.dorsal=cn(r({transparent:!0,roughness:.4,clearcoat:1,clearcoatRoughness:.06,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}));let o=(x,f=t)=>{let m=new Je(n[x],a[x]);return m.castShadow=/pintura|negro|carbono|acento|cristal|mate/.test(x),m.receiveShadow=!/luz|faro|fuego|piloto|rotulo/.test(x),f.add(m),m};for(let x of["pintura","negro","mate","cristal","carbono","acento","metal","panel","luz","luz2","piloto","faro","fuego","rotulo","dorsal"])o(x);let l=uu(512,128,(x,f,m)=>{x.fillStyle="#121316",x.fillRect(0,0,f,m)}),c=cn(s({color:1381914,roughness:.82,metalness:0}),"uniform vec3 uAc;uniform float uGiro;",`{float r=length(vP.yz),x=abs(vP.x),e=1.-smoothstep(.0,.0015+fwidth(r),abs(r-.326)-.0065);diffuseColor.rgb=mix(diffuseColor.rgb,uAc,e*step(.12,x)*.95);
   if(r>.36){float s=1.-smoothstep(.0,.004+fwidth(x),abs(mod(x,.075)-.0375)-.004);diffuseColor.rgb*=1.-.7*s*step(x,.13);}}`,{uAc:{value:new ye(1,.75,0)}});l.dispose();let u=_0.map(([x,f,m])=>{let v=new At;v.position.set(x,za,f),t.add(v);let S=new At;x<0&&(S.rotation.y=Math.PI),v.add(S);let y=new At;S.add(y);let E=new Je(n["goma"+m],c);E.castShadow=E.receiveShadow=!0,y.add(E);let M=new At;M.scale.set(m/.29,.92,.92),y.add(M),o("llanta",M).castShadow=!1,o("llanta2",M).castShadow=!1,o("disco",M);let g=new At;return g.scale.copy(M.scale),S.add(g),o("pinza",g),{piv:v,gira:y,s:Math.sign(x),x,z:f}}),p=new pt({transparent:!0,depthWrite:!1,blending:Ti,side:_t,toneMapped:!1,uniforms:{k:{value:0},t:{value:0}},vertexShader:"varying vec2 v;uniform float k,t;void main(){v=uv;vec3 p=position;p.xy*=1.+.25*sin(t*70.+p.z*9.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;uniform float k;void main(){float a=pow(clamp(1.-v.y,0.,1.),1.4);vec3 c=mix(vec3(1.,.32,.05),vec3(.25,.55,1.),smoothstep(.35,0.,v.y));gl_FragColor=vec4(c*a*k*3.2,1.);}"}),h=[-1,1].map(x=>{let f=new Wi(.012,.062,1,14,8,!0);f.translate(0,.5,0),f.rotateX(-Math.PI/2);let m=new Je(f,p);return m.position.set(x*.115,.405,-2.06),m.visible=!1,t.add(m),m}),_,d={root:e,body:t,ruedas:u,M:a,viste(x,f,m){let v=new ye(x),S=.3*v.r+.59*v.g+.11*v.b,y=m?new ye(m):S>.42?new ye(789777):new ye(16777215);a.pintura.color.copy(v),i.value.copy(y),a.acento.color.copy(y),_?.dispose(),_=uu(256,256,(E,M,g)=>{E.clearRect(0,0,M,g),E.fillStyle="#fff",E.beginPath(),E.arc(128,128,122,0,7),E.fill(),E.lineWidth=10,E.strokeStyle="#111",E.beginPath(),E.arc(128,128,110,0,7),E.stroke(),E.fillStyle="#111",E.font='italic 900 150px "Arial Black",Arial,sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText(String(f),124,138,190)}),a.dorsal.map=_,a.dorsal.needsUpdate=!0},calor:0,giroR:[0,0,0,0],mueve(x,f,m){let v=0;for(let E=0;E<4;E++){let M=(x.comp[E]??.06)-.06,g=Math.max(-.075,Math.min(.045,M));v+=(M-g)/4,u[E].piv.position.y=za+g}t.position.y=-Mr+Math.max(-.02,Math.min(.12,v));for(let E=0;E<4;E++){let M=u[E],g=E<2?x.vel:x.brake>.3&&x.dr>.4?x.vel*.25:x.vel*(1+(x.dr||0)*.5);this.giroR[E]=(this.giroR[E]+g*f/za)%6.28318,M.gira.rotation.x=this.giroR[E]*M.s,E<2&&(M.piv.rotation.y=-x.delta)}this.calor=Math.max(0,Math.min(1,this.calor+(x.brake*Math.min(1,x.vel/40)*1.6-.55)*f)),a.disco.emissiveIntensity=this.calor*this.calor*5;let S=x.brake>.1?1:0;a.luz.color.setRGB(1,.07,.03).multiplyScalar(1.3+S*4.2),a.luz2.color.setRGB(1,.1,.05).multiplyScalar(.1+S*3.4),a.piloto.color.setRGB(1,.07,.03).multiplyScalar(.7+S*3);let y=x.boost||0;p.uniforms.k.value=y,p.uniforms.t.value=m,h.forEach(E=>{E.visible=y>.02,E.scale.set(1,1,(.35+.75*y)*(1+.22*Math.sin(m*91+E.position.x*9)))}),a.fuego.color.setRGB(1,.4,.1).multiplyScalar(y*5)}};return d.viste("#e0102a",1),d}function y0(){let n=x0(),e=new At,t=new At;t.position.set(0,-Mr,g0),e.add(t);let i=new pt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{c:{value:new ye(.35,.85,1.2)},a:{value:1}},vertexShader:"varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=pow(1.-abs(dot(n,normalize(p.xyz))),1.6);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float f;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c*(.35+1.5*f),(.10+.62*f)*a);}"}),s=new kt({colorWrite:!1}),r=(a,o,l,c)=>[s,i].forEach((u,p)=>{let h=new Je(a,u);h.renderOrder=8+p,o!==void 0&&h.position.set(o,za,l),t.add(h)});for(let a of["pintura","negro","cristal","carbono","acento"])r(n[a]);for(let[a,o,l]of _0)r(n["goma"+l],a,o);return{root:e,mat:i}}function M0(n){let t=new Float32Array(1260),i=new Float32Array(420*4),s=new Float32Array(420*3),r=Array.from({length:420},()=>({v:0,vida:1,p:new I,d:new I,s0:1,s1:3,a:.5,r:0})),a=0,o=new ft;o.setAttribute("position",new ut(t,3).setUsage(Ri)),o.setAttribute("dat",new ut(i,4).setUsage(Ri)),o.setAttribute("col",new ut(s,3).setUsage(Ri)),o.boundingSphere=new Dn(new I,1e9);let l=new pt({transparent:!0,depthWrite:!1,uniforms:{alto:{value:800},tope:{value:512}},vertexShader:"attribute vec4 dat;attribute vec3 col;varying float a,r,z;varying vec3 c;uniform float alto,tope;void main(){vec4 p=modelViewMatrix*vec4(position,1.);a=dat.y*smoothstep(1.2,4.5,-p.z);r=dat.z;z=dat.w;c=col;gl_Position=projectionMatrix*p;gl_PointSize=a<.004?0.:min(tope,dat.x*alto*projectionMatrix[1][1]/-p.z);}",fragmentShader:`varying float a,r,z;varying vec3 c;float h(vec2 p){p=fract(p*vec2(123.3,456.2));p+=dot(p,p+45.3);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec2 q=gl_PointCoord-.5;float s=sin(r),k=cos(r);q=mat2(k,s,-s,k)*q;float l=length(q),f=n(q*5.+z)*.6+n(q*11.+z)*.4,x=smoothstep(.5,.12,l+(f-.5)*.32);if(x*a<.004)discard;vec3 o=c*(.72+.5*f-q.y*.35);gl_FragColor=vec4(o,x*a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),c=new ia(o,l);c.renderOrder=6,c.frustumCulled=!1,n.add(c);let u=(U,q,k,X,O,G,j)=>{let se=r[a];se.p.copy(U),se.d.copy(q),se.s0=k,se.s1=X,se.vida=O,se.v=O,se.a=G,se.r=Math.random()*6.3,se.g=(Math.random()-.5)*1.4,s.set(j,a*3),i[a*4+3]=Math.random()*40,a=(a+1)%420},p=260,h=new Float32Array(p*6),_=new Float32Array(p*6),d=Array.from({length:p},()=>({v:0,vida:1,p:new I,d:new I})),x=0,f=new ft;f.setAttribute("position",new ut(h,3).setUsage(Ri)),f.setAttribute("color",new ut(_,3).setUsage(Ri)),f.boundingSphere=o.boundingSphere;let m=new na(f,new rr({vertexColors:!0,transparent:!0,blending:Ti,depthWrite:!1,toneMapped:!1}));m.frustumCulled=!1,m.renderOrder=7,n.add(m);let v=520,S=new Float32Array(v*4*3*4),y=new Float32Array(v*4*4),E=new Uint32Array(v*6*4),M=[0,1,2,3].map(U=>({n:0,on:!1,ult:null,base:U*v}));for(let U=0;U<v*4;U++)E.set([U*4,U*4+1,U*4+2,U*4+1,U*4+3,U*4+2],U*6);let g=new ft;g.setAttribute("position",new ut(S,3).setUsage(Ri)),g.setAttribute("al",new ut(y,1).setUsage(Ri)),g.setIndex(new ut(E,1)),g.boundingSphere=o.boundingSphere;let T=new Je(g,new pt({transparent:!0,depthWrite:!1,side:_t,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.016,a);}"}));T.frustumCulled=!1,T.renderOrder=2,n.add(T);let C=document.createElement("canvas");C.width=64,C.height=128;{let U=C.getContext("2d"),q=U.createImageData(64,128);for(let k=0;k<128;k++)for(let X=0;X<64;X++){let O=Math.abs(X-31.5)/32,G=Math.abs(k-63.5)/64,j=Math.max(0,1-Math.pow(Math.pow(O/.82,4)+Math.pow(G/.86,5),.55));q.data[(k*64+X)*4+3]=255*Math.min(1,j*1.7)*.82}U.putImageData(q,0,0)}let A=new Je(new Wn(2.75,5.5),new kt({map:new li(C),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1}));A.renderOrder=3,n.add(A);let N=new I,B=new I,L=[.93,.9,.88],z=[.86,.62,.45];return{limpia(){r.forEach(U=>U.v=0),d.forEach(U=>U.v=0),y.fill(0),g.attributes.al.needsUpdate=!0,M.forEach(U=>{U.on=!1,U.ult=null})},marca(U,q,k,X,O,G=.15){let j=M[U];if(O<.05){j.on=!1,j.ult=null;return}let se=q.clone().addScaledVector(X,G).addScaledVector(k,.02),Oe=q.clone().addScaledVector(X,-G).addScaledVector(k,.02),Z=j.ult;if(!Z){j.ult=[se,Oe,O];return}if(Z[0].distanceToSquared(se)<.5)return;if(Z[0].distanceToSquared(se)>60){j.ult=[se,Oe,O];return}let le=(j.base+j.n)*4;j.n=(j.n+1)%v,[Z[0],Z[1],se,Oe].forEach((ve,Re)=>{S[(le+Re)*3]=ve.x,S[(le+Re)*3+1]=ve.y,S[(le+Re)*3+2]=ve.z}),y[le]=y[le+1]=Z[2]*.62,y[le+2]=y[le+3]=O*.62,j.ult=[se,Oe,O],g.attributes.position.needsUpdate=g.attributes.al.needsUpdate=!0},humo(U,q,k,X,O){N.copy(q).multiplyScalar(.16+Math.random()*.12).addScaledVector(k,.8+Math.random()*1.6),N.x+=(Math.random()-.5)*2.2,N.z+=(Math.random()-.5)*2.2,u(B.copy(U).addScaledVector(k,.18),N,.5+Math.random()*.35,2.6+Math.random()*2.4*X,.55+Math.random()*.7,.34*X,O?z:L)},golpe(U,q,k,X){for(let O=0;O<16*X;O++)N.set(Math.random()-.5,Math.random()*.25,Math.random()-.5).multiplyScalar(9*X).addScaledVector(k,.25+Math.random()*.2).addScaledVector(q,1),u(U,N,.5,2.4+2*X,.5+Math.random()*.5,.3,z)},chispa(U,q,k,X){let O=Math.ceil(9*X);for(let G=0;G<O;G++){let j=d[x];x=(x+1)%p,j.p.copy(U),j.d.copy(k).multiplyScalar(.45+Math.random()*.45),j.d.addScaledVector(q,2+Math.random()*7),j.d.y+=Math.random()*6,j.d.x+=(Math.random()-.5)*6,j.d.z+=(Math.random()-.5)*6,j.v=j.vida=.18+Math.random()*.4}},sombra(U,q,k,X){N.crossVectors(q,k).normalize();let O=new je().makeBasis(N,k,q);A.quaternion.setFromRotationMatrix(O),A.position.copy(U).addScaledVector(q,.025);let G=Math.max(0,1-X/5);A.material.opacity=G*G,A.visible=G>.02,A.scale.setScalar(1+X*.12)},paso(U,q){l.uniforms.alto.value=q*.5,l.uniforms.tope.value=q*.6;let k=!1;for(let O=0;O<420;O++){let G=r[O];if(G.v<=0){i[O*4+1]&&(i[O*4+1]=0,k=!0);continue}k=!0,G.v-=U;let j=1-Math.max(0,G.v)/G.vida,se=Math.exp(-2.4*U);G.d.multiplyScalar(se),G.d.y+=.9*U,G.p.addScaledVector(G.d,U),G.r+=G.g*U,t[O*3]=G.p.x,t[O*3+1]=G.p.y,t[O*3+2]=G.p.z,i[O*4]=G.s0+(G.s1-G.s0)*Math.sqrt(j),i[O*4+1]=G.v>0?G.a*Math.min(1,j*7)*(1-j)*(1-j*.3):0,i[O*4+2]=G.r}k&&(o.attributes.position.needsUpdate=o.attributes.dat.needsUpdate=o.attributes.col.needsUpdate=!0),c.visible=k;let X=!1;for(let O=0;O<p;O++){let G=d[O];if(G.v<=0){_.fill(0,O*6,O*6+6);continue}X=!0,G.v-=U,G.d.y-=22*U,G.p.addScaledVector(G.d,U);let j=Math.max(0,G.v/G.vida),se=.022;h[O*6]=G.p.x,h[O*6+1]=G.p.y,h[O*6+2]=G.p.z,h[O*6+3]=G.p.x-G.d.x*se,h[O*6+4]=G.p.y-G.d.y*se,h[O*6+5]=G.p.z-G.d.z*se,_[O*6]=5*j,_[O*6+1]=2.6*j*j,_[O*6+2]=.7*j*j*j}m.visible=X,X&&(f.attributes.position.needsUpdate=f.attributes.color.needsUpdate=!0)}}}var yu={};Q0(yu,{_estado:()=>lv,beep:()=>Li,burst:()=>Is,cae:()=>gu,cambia:()=>_u,creditos:()=>pu,engine:()=>is,fanfare:()=>yc,golpe:()=>mu,reg:()=>Ps,toggleMute:()=>vu,turbo:()=>xu,unlock:()=>br});var St,xc,Ha=!1,fu,Ga,vc=!1,ke=null,$n=(n,e=xc)=>{let t=St.createGain();return t.gain.value=n,t.connect(e),t},b0=(n,e,t)=>{let i=St.createOscillator();return i.type=n,i.frequency.value=e,i.connect(t),i.start(),i},du;function Va(n=1){let e=St.createBufferSource();return e.buffer=du,e.loop=!0,e.playbackRate.value=n,e.start(0,Math.random()),e}var Ii=(n,e,t,i)=>{let s=St.createBiquadFilter();return s.type=n,s.frequency.value=e,s.Q.value=t,s.connect(i),s},pu=" Neum\xE1ticos y golpes: grabaciones libres (CC0) de Landeplage y Kenney; motor sintetizado para el juego.",Ps={l:null,t:0},Sr=(n,...e)=>Ps.l?(Ps.l.push([Ps.t,n,...e]),!0):!1;function br(){if(Ps.l)return;if(St){St.state!=="running"&&St.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;St=new n({latencyHint:"interactive"});let e=St.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.attack.value=.004,e.release.value=.16,e.connect(St.destination),xc=$n(Ha?0:.8,e),du=St.createBuffer(1,St.sampleRate*2,St.sampleRate);let t=du.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;let i=window.SONIDO;if(i){Ga=i.i;let s=Uint8Array.from(atob(i.d),r=>r.charCodeAt(0)).buffer;new Promise((r,a)=>{St.decodeAudioData(s,r,a)?.then?.(r,a)}).then(r=>{fu=r,ov()}).catch(()=>{})}}var S0=(n,e)=>{let t=St.createBufferSource(),[i,s]=Ga[n];return t.buffer=fu,t.loop=!0,t.loopStart=i,t.loopEnd=i+s,t.connect(e),t.start(0,i+Math.random()*s),t};function ov(){let n=$n(0),e=Ii("lowpass",9e3,.3,n),t=Ii("peaking",180,.8,e);t.gain.value=3,ke={sal:n,tono:e,on:[],off:[],rpm:1300,gas:0};for(let i in Ga)if(/^[ab]\d/.test(i)){let s=$n(0,t);(i[0]==="a"?ke.on:ke.off).push({r:+i.slice(1),g:s,s:S0(i,s)})}ke.on.sort((i,s)=>i.r-s.r),ke.off.sort((i,s)=>i.r-s.r),ke.goma=$n(0),ke.gomaF=Ii("bandpass",1300,.5,ke.goma),ke.gomaS=S0("goma",ke.gomaF),ke.gomaS.connect(ke.goma),ke.viento=$n(0),Va(.5).connect(ke.vientoF=Ii("bandpass",500,.5,ke.viento)),ke.muro=$n(0);{let i=Ii("bandpass",1900,.7,ke.muro);Va(.8).connect(i);let s=Ii("bandpass",620,2.5,ke.muro);Va(.33).connect(s)}ke.rodar=$n(0),Va(.22).connect(Ii("lowpass",260,.4,ke.rodar)),vc=!0}var ka=(n,e,t)=>n<e?e:n>t?t:n;function is(n){if(Sr("engine",n)||!vc)return;let e=St.currentTime,t=(o,l,c=.04)=>o.setTargetAtTime(l,e,c);if(!n){t(ke.sal.gain,0,.09);for(let o of[ke.goma,ke.viento,ke.muro,ke.rodar])t(o.gain,0,.06);return}let s=1300+(n.parado?n.gas?.62+.05*Math.sin(e*31):.05:ka(n.rpm||0,0,1))*7600;n.v<3&&!n.parado&&(s=Math.max(s,1300+2600*n.gas)),ke.rpm+=(s-ke.rpm)*.35,ke.gas+=((n.cambio>0?.12:n.gas)-ke.gas)*.3,s=ke.rpm;for(let[o,l]of[[ke.on,Math.sqrt(ke.gas)],[ke.off,Math.sqrt(1-ke.gas)*.75]])for(let c=0;c<o.length;c++){let u=o[c],p=o[c+1],h=o[c-1],_=0;s>=u.r&&(!p||s<p.r)?_=p?Math.cos((s-u.r)/(p.r-u.r)*Math.PI/2):1:s<u.r&&(!h||s>=h.r)&&(_=h?Math.sin((s-h.r)/(u.r-h.r)*Math.PI/2):1),t(u.g.gain,_*l,.025),t(u.s.playbackRate,ka(s/u.r,.5,2),.025)}t(ke.sal.gain,.34+.22*ke.gas+.08*s/9e3),t(ke.tono.frequency,3200+7e3*ke.gas);let r=ka(n.chirria||0,0,1);t(ke.goma.gain,r>.12?.16+.36*r:0,.05),t(ke.gomaS.playbackRate,.82+.16*r+.12*ka(n.v/80,0,1),.08);let a=ka(n.v/95,0,1.2);t(ke.viento.gain,a*a*.3+(n.aire?.06:0),.1),t(ke.vientoF.frequency,350+900*a,.1),t(ke.rodar.gain,n.aire?0:a*.3,.06),t(ke.muro.gain,n.raspa>.5&&n.v>5?.28+.25*a:0,.03)}var E0=(n,e,t=1)=>{if(!vc)return;let i=St.createBufferSource();i.buffer=fu,i.playbackRate.value=t,i.connect($n(e)),i.start(0,Ga[n][0],Ga[n][1])},mu=n=>{Sr("golpe",n)||(E0("golpe",.5+.7*n,1.15-.4*n),Is(700,.18,.25*n,200))},gu=n=>{Sr("cae",n)||(E0("golpe",.35+.6*n,.62),Is(140,.22,.32*n,60))},_u=()=>{Sr("cambia")||Is(260,.09,.16,900)},xu=()=>{if(!Sr("turbo")&&(Is(420,1,.42,3600),St)){let n=St.currentTime,e=$n(0),t=b0("sawtooth",90,Ii("lowpass",900,2,e));e.gain.setValueAtTime(1e-4,n),e.gain.exponentialRampToValueAtTime(.16,n+.06),e.gain.exponentialRampToValueAtTime(.001,n+.8),t.frequency.exponentialRampToValueAtTime(320,n+.5),t.stop(n+.9)}};function Li(n=660,e=.15,t="square",i=.18,s=0){if(Sr("beep",n,e,t,i,s)||!St)return;let r=St.currentTime+s,a=$n(0),o=b0(t,n,a);a.gain.setValueAtTime(i,r),a.gain.exponentialRampToValueAtTime(.001,r+e),o.stop(r+e+.05)}function Is(n,e,t,i=0){if(!St)return;let s=St.currentTime,r=$n(t),a=Ii("bandpass",n,1,r),o=Va();i&&a.frequency.exponentialRampToValueAtTime(i,s+e),o.connect(a),r.gain.exponentialRampToValueAtTime(.001,s+e),o.stop(s+e+.05)}var yc=()=>[523,659,784,1047].forEach((n,e)=>Li(n,.35,"triangle",.25,e*.11));function vu(){return Ha=!Ha,xc&&(xc.gain.value=Ha?0:.8),Ha}var lv=()=>({ac:St?.state,listo:vc,rpm:ke?.rpm});var ss={d:[.049814200108678215,-.3961774226351136,.11826610724463485,4.281009770263272,5.0948037741812815,.8894014915307364,-4.04835351341537,-5.007152002015674,-4.455127781838039,-5.553379890842079,-5.697545990128196,-4.197176285035929,-1.2455576737552871,4.682726439244409,5.965793654269384,1.961211695923977,-3.837059335639151,-6.495002976141896,-8.746633569998968,-5.695707670815809,-3.638680488861798,-.8806836034880743,4.054136782541398,4.593188522162686,.7244051297478982,-1.9677369405777816,-1.2414563586007141,-.7617219805939052,.46734664943248594,.9985763111296946,-.08392191497294121,.6821884687822493,-6.547847612167764,-5.234584389227591,-.7638495523191472,2.178858207870996,.44004866133824083,-3.458939575263451,-6.326382440440959,-6.486683869252531,-4.704827785456963,2.3226654734191485,7.3982182797464695,7.983780446834023,2.5056601298230587,-3.474100018180641,-3.7393333794321273,4.075857532907979,5.254429299740102,8.790115563809533,9.26607180756446,7.006039718982298,2.206269835983605,.764090675280109],gas:.5,v:[.95,.95,.9499999999999996,.9499999999995176,.9499999996791021,.9499999214841367,.9499929357334709,.9497669215691311,.9472377534436864,.940177978527204,.9649634768463253,1.0987505932589825,1.2147272761123507,1.1275764095764942,1.0618091084591927,1.0976120986313123,1.1109752303946614,1.1393675047732925,1.2176822867235468,1.2637059185405248,1.141571361940423,1.0102193796601264,.9960582342969113,1.0622675693615868,1.096897758576169,.9940922498057296,.8771734459864629,.8904563640883639,.9476294951796648,1.0061567666221283,1.0733435462547092,1.1438129285615937,1.2655384062170758,1.411945046891884,1.4995336950895537,1.3765105762603864,1.1765577981755315,1.3037066029835331,1.592938417729195,1.4728035846511471,1.1938313324118361,1.0635799330698734,1.0290951930278234,1.1021100583529453,1.2620880088224609,1.3319204319928057,1.2481520489091233,1.1893219041153478,1.1854060073072619,1.1689558084670961,1.2072977747533238,1.302592938330549,1.318629361707305,1.2299967996505587],der:[{s:1555.7674438896097,l:75.22115647839738,f:1.5,st:.9158160329554736,sg:-1}],t:32.02,cp:[13.15,22.47],ghost:[[0,14.46,6,0,0,0,1],[0,14.47,6.02,0,0,0,1],[0,14.47,6.04,0,0,0,1],[0,14.47,6.07,0,0,0,1],[0,14.47,6.11,0,0,0,1],[0,14.47,6.16,0,0,0,1],[0,14.47,6.22,0,0,0,1],[0,14.47,6.29,0,0,0,1],[0,14.47,6.36,0,0,0,1],[0,14.47,6.45,0,0,0,1],[0,14.47,6.54,0,0,0,1],[0,14.47,6.65,0,0,0,1],[0,14.47,6.76,0,.001,0,1],[0,14.47,6.88,0,.001,0,1],[0,14.47,7.01,0,.001,0,1],[0,14.47,7.15,0,.001,0,1],[0,14.47,7.29,0,.001,0,1],[0,14.47,7.45,0,.001,0,1],[0,14.47,7.61,0,.001,0,1],[.01,14.47,7.79,0,.001,0,1],[.01,14.47,7.97,0,.002,0,1],[.01,14.47,8.16,0,.002,0,1],[.01,14.47,8.36,0,.002,0,1],[.01,14.47,8.57,0,.002,0,1],[.01,14.47,8.79,0,.002,0,1],[.01,14.47,9.02,0,.002,0,1],[.01,14.47,9.25,0,.002,0,1],[.01,14.47,9.5,0,.003,0,1],[.01,14.47,9.75,0,.003,0,1],[.02,14.47,10.02,0,.003,0,1],[.02,14.47,10.29,0,.003,0,1],[.02,14.47,10.57,0,.003,0,1],[.02,14.47,10.86,0,.003,0,1],[.02,14.47,11.16,0,.003,0,1],[.03,14.47,11.46,0,.003,0,1],[.03,14.47,11.78,0,.004,0,1],[.03,14.47,12.1,0,.004,0,1],[.03,14.47,12.44,0,.004,0,1],[.04,14.47,12.78,0,.004,0,1],[.04,14.47,13.13,0,.004,0,1],[.04,14.47,13.49,0,.004,0,1],[.04,14.47,13.86,0,.004,0,1],[.05,14.47,14.24,0,.005,0,1],[.05,14.47,14.63,0,.005,0,1],[.06,14.47,15.02,0,.005,0,1],[.06,14.47,15.43,0,.005,0,1],[.06,14.47,15.84,0,.005,0,1],[.07,14.47,16.27,0,.005,0,1],[.07,14.47,16.7,0,.005,0,1],[.08,14.47,17.14,0,.005,0,1],[.08,14.47,17.59,0,.006,0,1],[.09,14.47,18.05,0,.006,0,1],[.09,14.47,18.51,0,.006,0,1],[.1,14.47,18.99,0,.006,0,1],[.1,14.47,19.47,0,.006,0,1],[.11,14.47,19.97,0,.006,0,1],[.12,14.47,20.47,0,.006,0,1],[.12,14.47,20.98,0,.006,0,1],[.13,14.47,21.5,0,.006,0,1],[.14,14.47,22.03,0,.006,0,1],[.14,14.47,22.57,0,.006,0,1],[.15,14.47,23.12,0,.006,0,1],[.16,14.47,23.67,0,.006,0,1],[.16,14.47,24.24,0,.006,0,1],[.17,14.47,24.81,0,.006,0,1],[.18,14.47,25.39,0,.006,0,1],[.19,14.47,25.99,0,.006,0,1],[.19,14.47,26.59,0,.006,0,1],[.2,14.47,27.2,0,.006,0,1],[.21,14.47,27.81,0,.006,0,1],[.22,14.47,28.44,0,.006,0,1],[.22,14.47,29.08,0,.006,0,1],[.23,14.47,29.72,0,.006,0,1],[.24,14.47,30.38,0,.006,0,1],[.25,14.47,31.04,0,.006,0,1],[.26,14.47,31.71,0,.006,0,1],[.27,14.47,32.39,0,.006,0,1],[.27,14.47,33.08,0,.006,0,1],[.28,14.47,33.78,0,.006,0,1],[.29,14.47,34.49,0,.006,0,1],[.3,14.47,35.2,0,.006,0,1],[.31,14.47,35.93,0,.006,0,1],[.32,14.47,36.66,0,.006,0,1],[.33,14.47,37.4,0,.006,0,1],[.34,14.47,38.15,0,.006,0,1],[.35,14.47,38.92,0,.005,0,1],[.35,14.47,39.68,0,.005,0,1],[.36,14.47,40.46,0,.005,0,1],[.37,14.47,41.25,0,.004,0,1],[.37,14.47,42.05,0,.004,0,1],[.38,14.47,42.85,0,.004,0,1],[.39,14.47,43.66,0,.003,0,1],[.39,14.47,44.49,0,.003,0,1],[.4,14.47,45.32,0,.003,0,1],[.4,14.47,46.16,0,.002,0,1],[.4,14.47,47.01,0,.002,0,1],[.41,14.47,47.87,0,.002,0,1],[.41,14.47,48.73,0,.002,0,1],[.41,14.47,49.61,0,.002,0,1],[.42,14.47,50.5,0,.002,0,1],[.42,14.47,51.39,0,.002,0,1],[.42,14.47,52.29,0,.002,0,1],[.43,14.47,53.2,0,.002,0,1],[.43,14.47,54.12,0,.002,0,1],[.43,14.47,55.05,0,.002,0,1],[.44,14.47,55.99,0,.002,0,1],[.44,14.47,56.93,0,.002,0,1],[.44,14.47,57.87,0,.001,0,1],[.44,14.47,58.82,0,.001,0,1],[.45,14.47,59.76,0,.001,0,1],[.45,14.47,60.7,0,.001,0,1],[.45,14.47,61.64,0,.001,0,1],[.45,14.47,62.58,0,.001,0,1],[.45,14.47,63.52,0,.001,0,1],[.46,14.47,64.47,0,.001,0,1],[.46,14.47,65.48,-.001,0,0,1],[.46,14.47,66.55,-.002,0,0,1],[.46,14.47,67.69,-.003,0,0,1],[.45,14.47,68.89,-.003,-.001,0,1],[.45,14.47,70.17,-.003,-.001,0,1],[.45,14.47,71.51,-.003,-.002,0,1],[.44,14.47,72.92,-.003,-.002,0,1],[.44,14.47,74.39,-.003,-.003,0,1],[.43,14.47,75.93,-.002,-.004,0,1],[.41,14.47,77.53,-.002,-.004,0,1],[.4,14.47,79.19,-.002,-.005,0,1],[.38,14.47,80.92,-.002,-.006,0,1],[.35,14.47,82.71,-.002,-.008,0,1],[.32,14.47,84.56,-.002,-.009,0,1],[.28,14.47,86.47,-.002,-.011,0,1],[.24,14.47,88.41,-.002,-.012,0,1],[.18,14.47,90.4,-.002,-.014,0,1],[.12,14.47,92.43,-.002,-.017,0,1],[.05,14.47,94.5,-.001,-.019,-.001,1],[-.04,14.47,96.62,-.002,-.022,-.001,1],[-.14,14.47,98.77,-.002,-.025,-.001,1],[-.26,14.47,100.97,-.002,-.028,-.001,1],[-.39,14.47,103.2,-.001,-.031,-.001,1],[-.54,14.47,105.48,-.001,-.035,-.001,.999],[-.71,14.47,107.79,-.001,-.038,-.001,.999],[-.89,14.47,110.14,-.001,-.041,-.001,.999],[-1.09,14.47,112.52,-.001,-.044,-.001,.999],[-1.31,14.47,114.95,-.001,-.046,-.001,.999],[-1.54,14.47,117.42,-.002,-.048,-.001,.999],[-1.78,14.47,119.91,-.001,-.05,-.001,.999],[-2.03,14.47,122.4,-.001,-.051,0,.999],[-2.29,14.47,124.89,0,-.052,0,.999],[-2.54,14.47,127.39,0,-.052,0,.999],[-2.8,14.47,129.9,0,-.051,0,.999],[-3.05,14.47,132.4,0,-.05,.001,.999],[-3.3,14.47,134.91,0,-.048,.001,.999],[-3.54,14.47,137.43,0,-.047,.001,.999],[-3.77,14.47,139.95,0,-.045,.001,.999],[-4,14.47,142.48,.001,-.044,.001,.999],[-4.22,14.46,145.01,.004,-.043,.003,.999],[-4.44,14.44,147.54,.007,-.042,.006,.999],[-4.66,14.4,150.08,.011,-.043,.011,.999],[-4.89,14.33,152.62,.014,-.045,.017,.999],[-5.13,14.25,155.16,.016,-.048,.024,.998],[-5.39,14.15,157.71,.015,-.053,.032,.998],[-5.68,14.06,160.26,.012,-.06,.039,.997],[-6.01,13.97,162.81,.008,-.067,.044,.997],[-6.38,13.91,165.36,.003,-.076,.047,.996],[-6.8,13.88,167.9,-.002,-.086,.049,.995],[-7.27,13.88,170.44,-.004,-.097,.049,.994],[-7.8,13.89,172.97,-.005,-.109,.049,.993],[-8.39,13.9,175.49,-.006,-.121,.049,.991],[-9.04,13.91,178,-.007,-.133,.048,.99],[-9.76,13.92,180.49,-.007,-.145,.047,.988],[-10.53,13.92,182.98,-.008,-.157,.047,.986],[-11.36,13.92,185.44,-.009,-.169,.047,.984],[-12.26,13.93,187.89,-.01,-.181,.046,.982],[-13.21,13.93,190.32,-.01,-.192,.046,.98],[-14.21,13.94,192.73,-.011,-.203,.047,.978],[-15.27,13.95,195.12,-.012,-.213,.047,.976],[-16.38,13.96,197.49,-.013,-.223,.047,.974],[-17.54,13.98,199.84,-.014,-.232,.046,.971],[-18.75,13.99,202.17,-.015,-.242,.046,.969],[-20,14.01,204.48,-.016,-.251,.046,.967],[-21.3,14.03,206.77,-.017,-.26,.046,.964],[-22.65,14.05,209.03,-.019,-.269,.045,.962],[-24.03,14.09,211.28,-.021,-.278,.041,.959],[-25.47,14.14,213.5,-.023,-.287,.036,.957],[-26.94,14.2,215.69,-.022,-.295,.03,.955],[-28.44,14.28,217.86,-.02,-.303,.023,.953],[-29.99,14.35,220.02,-.016,-.31,.016,.95],[-31.56,14.41,222.15,-.012,-.317,.009,.948],[-33.17,14.45,224.27,-.007,-.322,.004,.947],[-34.8,14.48,226.37,-.003,-.327,0,.945],[-36.44,14.49,228.46,-.001,-.331,-.001,.944],[-38.11,14.49,230.54,0,-.333,-.002,.943],[-39.78,14.48,232.63,0,-.333,-.001,.943],[-41.45,14.48,234.71,0,-.333,-.002,.943],[-43.12,14.47,236.81,.001,-.33,-.003,.944],[-44.78,14.47,238.91,.003,-.327,-.007,.945],[-46.42,14.46,241.04,.006,-.321,-.012,.947],[-48.03,14.45,243.19,.01,-.314,-.018,.949],[-49.62,14.42,245.37,.014,-.305,-.024,.952],[-51.16,14.39,247.58,.017,-.295,-.03,.955],[-52.66,14.34,249.82,.018,-.284,-.036,.958],[-54.11,14.3,252.1,.018,-.273,-.039,.961],[-55.51,14.25,254.42,.017,-.26,-.042,.965],[-56.84,14.22,256.78,.016,-.247,-.043,.968],[-58.12,14.19,259.18,.016,-.234,-.043,.971],[-59.33,14.17,261.61,.015,-.221,-.044,.974],[-60.48,14.15,264.07,.014,-.208,-.044,.977],[-61.56,14.12,266.57,.014,-.196,-.044,.98],[-62.59,14.1,269.1,.013,-.184,-.044,.982],[-63.55,14.07,271.65,.012,-.172,-.045,.984],[-64.46,14.05,274.23,.011,-.161,-.045,.986],[-65.3,14.03,276.84,.011,-.15,-.045,.988],[-66.09,14.01,279.46,.01,-.139,-.046,.989],[-66.83,13.99,282.11,.009,-.128,-.046,.991],[-67.5,13.98,284.77,.008,-.118,-.046,.992],[-68.12,13.97,287.46,.007,-.107,-.047,.993],[-68.69,13.95,290.15,.006,-.097,-.047,.994],[-69.2,13.95,292.86,.005,-.086,-.047,.995],[-69.65,13.94,295.59,.004,-.076,-.047,.996],[-70.04,13.94,298.33,0,-.065,-.046,.997],[-70.38,13.96,301.08,-.006,-.055,-.043,.998],[-70.66,14.02,303.84,-.011,-.045,-.038,.998],[-70.88,14.1,306.6,-.014,-.035,-.031,.999],[-71.06,14.2,309.37,-.015,-.026,-.022,.999],[-71.19,14.3,312.15,-.014,-.019,-.014,1],[-71.28,14.39,314.93,-.011,-.012,-.006,1],[-71.34,14.45,317.71,-.007,-.007,-.001,1],[-71.38,14.49,320.5,-.003,-.003,.002,1],[-71.39,14.5,323.29,-.001,0,.002,1],[-71.4,14.5,326.09,0,.002,.002,1],[-71.39,14.49,328.89,0,.002,.002,1],[-71.38,14.48,331.7,0,.002,.001,1],[-71.37,14.47,334.51,0,.001,.001,1],[-71.37,14.47,337.32,0,0,0,1],[-71.38,14.47,340.14,0,-.002,0,1],[-71.39,14.47,342.96,0,-.003,0,1],[-71.41,14.47,345.78,0,-.005,-.001,1],[-71.44,14.47,348.61,0,-.006,-.001,1],[-71.48,14.47,351.44,0,-.007,0,1],[-71.52,14.47,354.28,0,-.008,0,1],[-71.56,14.47,357.11,0,-.008,0,1],[-71.61,14.47,359.96,0,-.008,0,1],[-71.65,14.47,362.81,0,-.007,.001,1],[-71.68,14.47,365.66,0,-.006,.001,1],[-71.71,14.47,368.51,0,-.004,.001,1],[-71.72,14.47,371.37,0,-.002,.001,1],[-71.72,14.47,374.23,0,.001,.001,1],[-71.71,14.47,377.1,0,.003,.002,1],[-71.69,14.47,379.97,0,.006,.002,1],[-71.65,14.47,382.85,0,.008,.002,1],[-71.6,14.47,385.72,0,.011,.002,1],[-71.53,14.47,388.6,0,.012,.002,1],[-71.46,14.47,391.49,0,.014,.001,1],[-71.38,14.47,394.38,0,.015,.001,1],[-71.29,14.47,397.27,0,.016,.001,1],[-71.2,14.47,400.17,0,.016,.001,1],[-71.1,14.47,403.07,0,.016,.001,1],[-71.01,14.47,405.97,0,.016,0,1],[-70.92,14.47,408.88,0,.015,0,1],[-70.84,14.47,411.79,0,.014,0,1],[-70.76,14.47,414.71,0,.013,0,1],[-70.69,14.47,417.63,0,.011,0,1],[-70.63,14.47,420.55,0,.01,0,1],[-70.58,14.47,423.48,0,.008,0,1],[-70.54,14.47,426.41,0,.007,0,1],[-70.5,14.47,429.35,0,.005,0,1],[-70.47,14.47,432.29,0,.004,0,1],[-70.45,14.47,435.24,0,.003,0,1],[-70.44,14.47,438.18,0,.002,0,1],[-70.43,14.47,441.14,0,.001,0,1],[-70.43,14.47,444.09,0,0,0,1],[-70.44,14.47,447.05,0,-.001,0,1],[-70.44,14.47,450.02,0,-.002,0,1],[-70.46,14.47,452.98,0,-.003,0,1],[-70.48,14.47,455.95,0,-.004,0,1],[-70.5,14.47,458.93,0,-.004,0,1],[-70.53,14.47,461.91,0,-.005,0,1],[-70.56,14.47,464.89,0,-.006,0,1],[-70.6,14.47,467.88,0,-.007,0,1],[-70.65,14.47,470.87,0,-.008,0,1],[-70.7,14.47,473.86,0,-.009,0,1],[-70.76,14.47,476.86,0,-.01,0,1],[-70.82,14.47,479.86,0,-.011,0,1],[-70.89,14.47,482.87,0,-.012,0,1],[-70.97,14.47,485.88,0,-.013,0,1],[-71.05,14.47,488.89,0,-.014,0,1],[-71.14,14.47,491.91,0,-.016,0,1],[-71.24,14.47,494.93,0,-.017,0,1],[-71.34,14.47,497.95,0,-.018,0,1],[-71.45,14.47,500.98,0,-.019,0,1],[-71.56,14.47,504.01,0,-.02,0,1],[-71.68,14.47,507.05,0,-.02,0,1],[-71.81,14.47,510.09,0,-.021,0,1],[-71.94,14.47,513.13,0,-.022,0,1],[-72.08,14.47,516.18,0,-.023,0,1],[-72.22,14.47,519.23,0,-.023,0,1],[-72.36,14.47,522.28,0,-.024,0,1],[-72.51,14.47,525.34,0,-.025,0,1],[-72.66,14.47,528.4,0,-.025,0,1],[-72.82,14.47,531.46,0,-.026,0,1],[-72.98,14.47,534.53,0,-.027,0,1],[-73.15,14.47,537.6,0,-.028,0,1],[-73.33,14.47,540.68,0,-.03,0,1],[-73.52,14.47,543.76,0,-.031,-.001,1],[-73.72,14.47,546.84,0,-.034,-.001,.999],[-73.94,14.47,549.92,-.001,-.037,-.001,.999],[-74.19,14.48,553.01,-.002,-.041,0,.999],[-74.46,14.49,556.09,-.003,-.046,.003,.999],[-74.76,14.51,559.18,-.005,-.052,.009,.999],[-75.11,14.54,562.27,-.006,-.06,.017,.998],[-75.51,14.57,565.35,-.006,-.068,.028,.997],[-75.97,14.6,568.43,-.006,-.078,.042,.996],[-76.49,14.61,571.5,-.006,-.089,.057,.994],[-77.07,14.61,574.56,-.005,-.1,.074,.992],[-77.73,14.59,577.61,-.005,-.113,.09,.989],[-78.47,14.54,580.65,-.005,-.125,.107,.986],[-79.28,14.48,583.67,-.007,-.138,.122,.983],[-80.17,14.4,586.67,-.009,-.152,.136,.979],[-81.14,14.31,589.65,-.013,-.166,.148,.975],[-82.2,14.23,592.6,-.019,-.181,.157,.971],[-83.36,14.16,595.52,-.025,-.196,.163,.967],[-84.62,14.11,598.4,-.031,-.211,.166,.963],[-85.97,14.1,601.24,-.037,-.226,.167,.959],[-87.42,14.1,604.04,-.042,-.241,.166,.955],[-88.96,14.12,606.8,-.046,-.256,.165,.951],[-90.59,14.15,609.5,-.05,-.271,.163,.947],[-92.3,14.18,612.16,-.055,-.286,.162,.943],[-94.1,14.23,614.76,-.059,-.301,.16,.938],[-95.98,14.28,617.3,-.063,-.315,.159,.934],[-97.94,14.35,619.79,-.067,-.329,.158,.929],[-99.97,14.43,622.22,-.071,-.342,.156,.924],[-102.07,14.52,624.58,-.075,-.355,.154,.919],[-104.23,14.62,626.88,-.079,-.368,.153,.914],[-106.46,14.74,629.12,-.083,-.38,.151,.909],[-108.75,14.86,631.29,-.086,-.392,.149,.904],[-111.09,15,633.41,-.09,-.403,.147,.899],[-113.49,15.15,635.46,-.093,-.415,.145,.893],[-115.95,15.31,637.45,-.097,-.426,.142,.888],[-118.45,15.48,639.38,-.1,-.437,.14,.883],[-121.01,15.66,641.24,-.102,-.448,.138,.877],[-123.61,15.84,643.03,-.105,-.46,.136,.871],[-126.26,16.04,644.76,-.108,-.471,.134,.865],[-128.96,16.23,646.42,-.11,-.482,.131,.859],[-131.7,16.44,648,-.112,-.494,.129,.853],[-134.48,16.65,649.51,-.114,-.506,.127,.846],[-137.3,16.85,650.94,-.116,-.518,.125,.839],[-140.17,17.07,652.29,-.118,-.53,.122,.831],[-143.07,17.28,653.56,-.121,-.542,.117,.823],[-146.01,17.52,654.73,-.122,-.555,.11,.815],[-148.99,17.77,655.81,-.121,-.568,.101,.808],[-151.99,18.04,656.8,-.117,-.581,.091,.8],[-155.02,18.32,657.7,-.109,-.594,.08,.793],[-158.08,18.58,658.53,-.098,-.606,.068,.786],[-161.16,18.82,659.27,-.085,-.618,.055,.78],[-164.26,19.02,659.95,-.07,-.628,.044,.774],[-167.37,19.19,660.57,-.054,-.637,.032,.768],[-170.5,19.33,661.13,-.037,-.645,.021,.763],[-173.64,19.43,661.65,-.021,-.652,.011,.758],[-176.8,19.5,662.13,-.007,-.657,.001,.754],[-179.95,19.53,662.58,.005,-.661,-.007,.751],[-183.12,19.54,662.99,.011,-.663,-.012,.748],[-186.3,19.53,663.38,.012,-.665,-.013,.746],[-189.48,19.5,663.75,.006,-.667,-.007,.745],[-192.66,19.48,664.11,0,-.668,-.001,.744],[-195.85,19.46,664.46,-.002,-.668,.001,.744],[-199.05,19.46,664.8,-.002,-.669,.002,.744],[-202.25,19.47,665.14,-.002,-.669,.001,.743],[-205.45,19.47,665.47,-.001,-.669,0,.743],[-208.66,19.48,665.8,-.001,-.67,-.001,.742],[-211.87,19.49,666.13,-.001,-.671,-.002,.741],[-215.09,19.5,666.44,-.001,-.672,-.002,.74],[-218.31,19.52,666.75,-.001,-.674,-.003,.739],[-221.54,19.54,667.04,-.002,-.676,-.003,.737],[-224.77,19.56,667.31,-.002,-.678,-.004,.735],[-228.01,19.59,667.56,-.002,-.68,-.004,.733],[-231.25,19.62,667.8,-.003,-.682,-.005,.731],[-234.5,19.66,668.02,-.003,-.684,-.006,.729],[-237.75,19.7,668.22,-.004,-.686,-.006,.727],[-241.01,19.75,668.4,-.005,-.688,-.007,.725],[-244.27,19.8,668.57,-.005,-.69,-.007,.724],[-247.53,19.86,668.72,-.006,-.691,-.007,.723],[-250.8,19.92,668.87,-.007,-.692,-.008,.722],[-254.07,19.99,669.01,-.007,-.692,-.008,.721],[-257.34,20.06,669.15,-.008,-.692,-.008,.721],[-260.62,20.14,669.28,-.009,-.692,-.009,.722],[-263.9,20.23,669.43,-.01,-.691,-.009,.722],[-267.18,20.31,669.57,-.01,-.691,-.009,.723],[-270.47,20.41,669.73,-.011,-.69,-.01,.724],[-273.75,20.51,669.89,-.011,-.689,-.01,.725],[-277.04,20.61,670.06,-.012,-.688,-.011,.726],[-280.33,20.71,670.24,-.012,-.687,-.011,.726],[-283.63,20.82,670.42,-.012,-.687,-.012,.727],[-286.92,20.94,670.61,-.012,-.687,-.012,.727],[-290.22,21.05,670.79,-.013,-.687,-.013,.726],[-293.53,21.17,670.96,-.013,-.689,-.013,.725],[-296.83,21.3,671.12,-.013,-.69,-.014,.723],[-300.14,21.42,671.26,-.012,-.693,-.015,.721],[-303.45,21.55,671.37,-.012,-.696,-.015,.718],[-306.77,21.68,671.46,-.012,-.7,-.016,.714],[-310.09,21.81,671.51,-.012,-.704,-.016,.71],[-313.41,21.94,671.52,-.012,-.708,-.016,.706],[-316.73,22.07,671.49,-.012,-.712,-.016,.701],[-320.06,22.21,671.43,-.012,-.717,-.016,.697],[-323.38,22.34,671.32,-.012,-.721,-.016,.692],[-326.71,22.47,671.17,-.012,-.725,-.016,.688],[-330.04,22.6,670.98,-.012,-.729,-.016,.684],[-333.37,22.73,670.76,-.012,-.732,-.015,.681],[-336.7,22.86,670.52,-.012,-.734,-.015,.678],[-340.03,22.99,670.25,-.013,-.736,-.014,.676],[-343.36,23.12,669.97,-.013,-.737,-.014,.675],[-346.69,23.24,669.69,-.013,-.737,-.013,.675],[-350.03,23.36,669.4,-.013,-.737,-.012,.676],[-353.37,23.47,669.12,-.013,-.736,-.011,.677],[-356.72,23.59,668.85,-.013,-.734,-.011,.678],[-360.06,23.7,668.59,-.013,-.733,-.01,.681],[-363.42,23.8,668.35,-.013,-.73,-.009,.683],[-366.77,23.9,668.14,-.013,-.728,-.009,.685],[-370.13,24,667.94,-.012,-.726,-.008,.688],[-373.5,24.09,667.77,-.012,-.724,-.008,.69],[-376.87,24.18,667.61,-.011,-.722,-.007,.692],[-380.24,24.26,667.47,-.01,-.72,-.007,.694],[-383.62,24.34,667.35,-.01,-.719,-.006,.695],[-387,24.41,667.24,-.009,-.718,-.006,.696],[-390.38,24.48,667.13,-.008,-.717,-.006,.697],[-393.77,24.54,667.03,-.007,-.717,-.006,.697],[-397.16,24.59,666.93,-.006,-.717,-.005,.697],[-400.55,24.64,666.82,-.005,-.718,-.005,.696],[-403.95,24.69,666.71,-.005,-.719,-.005,.695],[-407.35,24.73,666.59,-.004,-.72,-.004,.694],[-410.75,24.76,666.47,-.003,-.721,-.004,.693],[-414.16,24.79,666.33,-.003,-.722,-.003,.692],[-417.57,24.81,666.18,-.002,-.723,-.003,.691],[-420.99,24.83,666.02,-.002,-.724,-.002,.69],[-424.4,24.85,665.86,-.001,-.725,-.002,.689],[-427.82,24.86,665.68,-.001,-.726,-.002,.688],[-431.24,24.87,665.49,0,-.727,-.001,.687],[-434.64,24.87,665.29,0,-.728,-.001,.686],[-437.98,24.87,665.09,0,-.729,0,.685],[-441.24,24.87,664.88,.001,-.73,0,.683],[-444.42,24.87,664.66,.002,-.732,0,.681],[-447.53,24.87,664.43,.002,-.734,0,.679],[-450.57,24.87,664.19,.002,-.737,0,.676],[-453.54,24.87,663.91,.002,-.741,0,.672],[-456.45,24.87,663.62,.001,-.746,.001,.667],[-459.29,24.88,663.28,0,-.751,.002,.66],[-462.07,24.88,662.92,-.002,-.757,.003,.653],[-464.79,24.88,662.5,-.004,-.764,.005,.645],[-467.44,24.87,662.04,-.006,-.771,.008,.636],[-470.04,24.86,661.53,-.008,-.779,.011,.627],[-472.57,24.85,660.97,-.01,-.787,.013,.617],[-475.04,24.83,660.35,-.013,-.795,.016,.606],[-477.44,24.8,659.67,-.016,-.804,.018,.594],[-479.78,24.78,658.95,-.018,-.812,.02,.583],[-482.06,24.75,658.17,-.021,-.821,.022,.57],[-484.26,24.73,657.34,-.024,-.83,.023,.557],[-486.4,24.7,656.44,-.026,-.838,.023,.544],[-488.49,24.68,655.49,-.027,-.847,.023,.531],[-490.54,24.66,654.46,-.029,-.855,.022,.517],[-492.57,24.65,653.36,-.031,-.864,.022,.503],[-494.56,24.63,652.2,-.031,-.872,.021,.488],[-496.51,24.62,650.97,-.032,-.88,.02,.473],[-498.42,24.61,649.67,-.032,-.888,.019,.459],[-500.29,24.6,648.31,-.033,-.895,.019,.444],[-502.11,24.59,646.88,-.033,-.903,.018,.428],[-503.88,24.59,645.4,-.033,-.91,.017,.413],[-505.59,24.58,643.87,-.034,-.917,.016,.398],[-507.22,24.58,642.3,-.034,-.923,.016,.382],[-508.8,24.57,640.67,-.034,-.93,.015,.366],[-510.32,24.57,639,-.035,-.936,.014,.35],[-511.79,24.57,637.27,-.035,-.942,.013,.334],[-513.2,24.57,635.48,-.035,-.947,.012,.318],[-514.55,24.56,633.65,-.036,-.953,.012,.301],[-515.83,24.56,631.77,-.036,-.958,.011,.285],[-517.05,24.57,629.85,-.036,-.963,.01,.268],[-518.21,24.57,627.88,-.036,-.967,.009,.252],[-519.29,24.57,625.87,-.037,-.971,.008,.235],[-520.31,24.57,623.82,-.037,-.975,.008,.218],[-521.26,24.58,621.74,-.037,-.979,.007,.201],[-522.14,24.58,619.62,-.037,-.982,.006,.185],[-522.95,24.59,617.47,-.037,-.985,.005,.168],[-523.68,24.6,615.3,-.037,-.988,.004,.151],[-524.34,24.61,613.09,-.037,-.99,.003,.134],[-524.92,24.62,610.86,-.037,-.992,.003,.117],[-525.42,24.63,608.62,-.037,-.994,.002,.1],[-525.85,24.64,606.35,-.037,-.996,.001,.083],[-526.2,24.65,604.07,-.037,-.997,0,.065],[-526.48,24.66,601.77,-.037,-.998,-.001,.048],[-526.67,24.68,599.46,-.037,-.999,-.002,.031],[-526.79,24.69,597.15,-.037,-.999,-.003,.014],[-526.82,24.71,594.83,-.037,-.999,-.003,-.003],[-526.78,24.73,592.51,-.037,-.999,-.004,-.02],[-526.66,24.74,590.19,-.036,-.999,-.005,-.037],[-526.46,24.77,587.87,-.034,-.998,-.006,-.054],[-526.18,24.79,585.56,-.032,-.997,-.007,-.071],[-525.82,24.81,583.26,-.03,-.996,-.007,-.088],[-525.38,24.83,580.96,-.027,-.994,-.006,-.105],[-524.86,24.85,578.69,-.024,-.992,-.006,-.122],[-524.27,24.86,576.42,-.021,-.99,-.005,-.138],[-523.6,24.88,574.18,-.017,-.988,-.004,-.155],[-522.86,24.88,571.96,-.013,-.985,-.003,-.172],[-522.04,24.89,569.76,-.01,-.982,-.002,-.188],[-521.15,24.89,567.59,-.006,-.979,-.001,-.204],[-520.19,24.88,565.44,-.003,-.976,0,-.22],[-519.16,24.88,563.32,-.001,-.972,0,-.233],[-518.08,24.88,561.23,.001,-.97,.001,-.244],[-516.96,24.87,559.15,.002,-.968,.001,-.253],[-515.8,24.87,557.09,.002,-.966,.001,-.259],[-514.61,24.87,555.03,.002,-.965,.001,-.263],[-513.42,24.87,552.98,.001,-.964,0,-.265],[-512.21,24.87,550.94,0,-.964,0,-.264],[-511.01,24.87,548.88,0,-.965,0,-.263],[-509.81,24.87,546.82,-.002,-.966,.002,-.259],[-508.62,24.85,544.75,-.003,-.967,.006,-.256],[-507.45,24.81,542.66,-.005,-.968,.011,-.251],[-506.29,24.75,540.56,-.006,-.969,.015,-.247],[-505.15,24.66,538.45,-.008,-.97,.02,-.242],[-504.02,24.55,536.32,-.009,-.971,.024,-.239],[-502.91,24.41,534.19,-.01,-.971,.027,-.235],[-501.81,24.26,532.04,-.011,-.972,.029,-.233],[-500.71,24.09,529.88,-.011,-.972,.03,-.231],[-499.62,23.92,527.72,-.01,-.973,.03,-.231],[-498.52,23.76,525.55,-.009,-.973,.028,-.231],[-497.42,23.61,523.37,-.008,-.972,.025,-.232],[-496.31,23.48,521.19,-.006,-.972,.021,-.234],[-495.18,23.38,519.02,-.005,-.971,.017,-.237],[-494.04,23.31,516.84,-.003,-.971,.012,-.24],[-492.88,23.26,514.67,-.001,-.97,.007,-.244],[-491.71,23.24,512.5,0,-.969,.003,-.248],[-490.51,23.24,510.33,.001,-.968,.001,-.252],[-489.29,23.25,508.17,.001,-.967,0,-.256],[-488.03,23.26,505.98,.001,-.966,0,-.26],[-486.74,23.27,503.76,.001,-.965,-.001,-.264],[-485.4,23.27,501.52,.002,-.964,-.001,-.267],[-484.04,23.27,499.24,.002,-.963,-.001,-.27],[-482.63,23.27,496.94,.002,-.962,-.001,-.272],[-481.2,23.27,494.61,.001,-.962,-.001,-.274],[-479.73,23.27,492.24,.001,-.961,-.001,-.275],[-478.24,23.27,489.84,.001,-.961,-.001,-.275],[-476.73,23.27,487.41,0,-.961,-.002,-.275],[-475.19,23.27,484.94,0,-.961,-.002,-.275],[-473.63,23.27,482.43,0,-.962,-.002,-.274],[-472.06,23.27,479.88,0,-.962,-.002,-.273],[-470.47,23.27,477.29,-.001,-.963,-.002,-.271],[-468.87,23.27,474.66,-.001,-.963,-.002,-.269],[-467.25,23.27,471.98,-.001,-.964,-.002,-.267],[-465.62,23.27,469.27,-.001,-.964,-.002,-.266],[-463.98,23.27,466.51,-.001,-.964,-.002,-.264],[-462.33,23.27,463.72,-.001,-.965,-.002,-.263],[-460.67,23.27,460.89,-.001,-.965,-.002,-.262],[-458.99,23.27,458.02,-.001,-.965,-.002,-.261],[-457.31,23.27,455.14,-.001,-.966,-.001,-.26],[-455.63,23.27,452.25,-.001,-.966,-.001,-.26],[-453.95,23.27,449.36,0,-.966,0,-.26],[-452.27,23.27,446.47,0,-.965,-.001,-.261],[-450.58,23.28,443.57,.001,-.965,-.003,-.261],[-448.88,23.3,440.68,.001,-.965,-.005,-.262],[-447.18,23.34,437.78,.002,-.965,-.008,-.264],[-445.46,23.4,434.89,.003,-.964,-.01,-.265],[-443.74,23.48,432,.003,-.964,-.012,-.266],[-442.01,23.57,429.11,.004,-.963,-.014,-.268],[-440.27,23.68,426.23,.005,-.963,-.016,-.269],[-438.51,23.81,423.35,.005,-.963,-.019,-.27],[-436.76,23.95,420.47,.006,-.962,-.021,-.272],[-434.99,24.1,417.59,.006,-.962,-.023,-.272],[-433.22,24.27,414.71,.007,-.962,-.026,-.273],[-431.44,24.45,411.84,.006,-.962,-.022,-.274],[-429.66,24.6,408.97,.005,-.962,-.016,-.274],[-427.89,24.72,406.1,.003,-.962,-.011,-.274],[-426.12,24.81,403.23,.002,-.962,-.005,-.275],[-424.35,24.88,400.37,.001,-.961,0,-.275],[-422.58,24.91,397.5,0,-.961,.005,-.275],[-420.81,24.93,394.65,-.001,-.961,.01,-.276],[-419.04,24.91,391.79,-.003,-.961,.015,-.276],[-417.28,24.86,388.94,-.004,-.961,.02,-.276],[-415.52,24.79,386.09,-.005,-.961,.025,-.276],[-413.76,24.69,383.24,-.006,-.96,.029,-.277],[-412,24.56,380.39,-.007,-.96,.034,-.277],[-410.24,24.4,377.55,-.008,-.96,.038,-.277],[-408.49,24.22,374.71,-.009,-.96,.042,-.277],[-406.73,24.01,371.88,-.01,-.96,.047,-.278],[-404.98,23.77,369.05,-.011,-.959,.051,-.278],[-403.23,23.5,366.22,-.012,-.959,.055,-.278],[-401.48,23.21,363.39,-.013,-.959,.059,-.278],[-399.74,22.89,360.56,-.014,-.958,.063,-.278],[-397.99,22.54,357.74,-.015,-.958,.066,-.279],[-396.25,22.16,354.92,-.016,-.958,.07,-.279],[-394.51,21.76,352.11,-.017,-.957,.074,-.279],[-392.77,21.33,349.29,-.018,-.957,.077,-.279],[-391.03,20.87,346.48,-.019,-.957,.081,-.279],[-389.3,20.39,343.68,-.02,-.956,.084,-.279],[-387.56,19.87,340.87,-.021,-.956,.087,-.279],[-385.83,19.34,338.07,-.021,-.956,.088,-.279],[-384.08,19.03,335.26,-.008,-.96,.014,-.279],[-382.33,18.96,332.44,.008,-.962,.01,-.274],[-380.59,18.89,329.61,.006,-.963,.01,-.268],[-378.9,18.81,326.74,.001,-.965,.01,-.261],[-377.25,18.73,323.85,-.004,-.968,.009,-.252],[-375.65,18.65,320.92,-.008,-.97,.009,-.242],[-374.1,18.58,317.96,-.009,-.973,.008,-.233],[-372.6,18.52,314.97,-.009,-.974,.007,-.225],[-371.13,18.47,311.96,-.007,-.976,.005,-.219],[-369.7,18.43,308.93,-.005,-.976,.004,-.216],[-368.27,18.4,305.89,-.003,-.976,.003,-.216],[-366.83,18.38,302.85,-.001,-.976,.002,-.218],[-365.38,18.37,299.81,0,-.975,.002,-.222],[-363.9,18.36,296.78,.002,-.974,.001,-.228],[-362.38,18.36,293.77,.003,-.972,.001,-.235],[-360.82,18.37,290.78,.003,-.97,.001,-.242],[-359.22,18.37,287.8,.004,-.968,.001,-.25],[-357.57,18.37,284.85,.004,-.967,.001,-.256],[-355.89,18.37,281.9,.003,-.965,.001,-.261],[-354.19,18.37,278.97,.003,-.965,.001,-.264],[-352.47,18.37,276.04,.002,-.964,0,-.264],[-350.76,18.37,273.11,0,-.965,0,-.262],[-349.06,18.37,270.16,-.001,-.966,0,-.258],[-347.38,18.37,267.19,-.003,-.968,-.001,-.252],[-345.75,18.37,264.2,-.004,-.97,-.001,-.244],[-344.16,18.37,261.18,-.005,-.972,-.001,-.235],[-342.63,18.37,258.13,-.006,-.974,-.002,-.225],[-341.16,18.37,255.04,-.007,-.977,-.002,-.214],[-339.77,18.37,251.91,-.007,-.979,-.002,-.202],[-338.44,18.37,248.76,-.007,-.982,0,-.19],[-337.19,18.36,245.56,-.003,-.984,.004,-.178],[-336.03,18.33,242.34,.004,-.986,.009,-.165],[-334.93,18.26,239.08,.012,-.988,.013,-.152],[-333.92,18.17,235.8,.021,-.99,.013,-.138],[-333,18.08,232.48,.028,-.992,.01,-.124],[-332.17,18.01,229.14,.032,-.993,.007,-.11],[-331.44,17.97,225.77,.035,-.995,.007,-.097],[-330.8,17.97,222.39,.037,-.996,.006,-.083],[-330.25,17.97,219,.037,-.997,.004,-.069],[-329.79,17.98,215.58,.037,-.998,.002,-.056],[-329.43,17.99,212.15,.036,-.998,0,-.042],[-329.16,18.01,208.71,.036,-.999,-.002,-.029],[-328.99,18.04,205.27,.036,-.999,-.003,-.016],[-328.9,18.07,201.81,.036,-.999,-.005,-.002],[-328.91,18.11,198.35,.035,-.999,-.007,.011],[-329.01,18.16,194.9,.032,-.999,-.01,.024],[-329.2,18.23,191.44,.025,-.999,-.011,.037],[-329.48,18.31,187.99,.015,-.999,-.008,.05],[-329.85,18.37,184.54,.005,-.998,-.003,.063],[-330.3,18.4,181.1,-.004,-.997,.001,.076],[-330.84,18.41,177.67,-.011,-.996,.001,.089],[-331.46,18.4,174.26,-.012,-.995,.001,.102],[-332.18,18.38,170.85,-.012,-.993,.001,.115],[-332.99,18.37,167.47,-.011,-.992,.001,.128],[-333.89,18.37,164.1,-.01,-.99,.001,.14],[-334.88,18.37,160.76,-.009,-.988,.001,.153],[-335.95,18.37,157.44,-.009,-.986,.001,.166],[-337.11,18.37,154.15,-.008,-.984,.001,.179],[-338.36,18.37,150.89,-.008,-.981,.002,.192],[-339.69,18.37,147.66,-.009,-.979,.002,.205],[-341.11,18.37,144.46,-.009,-.976,.002,.217],[-342.59,18.37,141.29,-.008,-.974,.002,.226],[-344.13,18.37,138.14,-.007,-.973,.001,.232],[-345.71,18.37,134.99,-.005,-.972,.001,.234],[-347.31,18.37,131.8,-.003,-.973,0,.232],[-348.91,18.37,128.58,-.001,-.974,-.001,.228],[-350.51,18.37,125.3,.001,-.975,-.002,.223],[-352.09,18.37,121.96,.003,-.977,-.002,.215],[-353.62,18.37,118.56,.004,-.978,-.003,.206],[-355.11,18.37,115.1,.005,-.98,-.003,.197],[-356.54,18.37,111.59,.006,-.983,-.003,.186],[-357.9,18.37,108.01,.007,-.985,-.004,.174],[-359.18,18.38,104.37,.006,-.987,-.011,.162],[-360.38,18.46,100.67,.002,-.989,-.023,.149],[-361.5,18.71,96.91,-.008,-.99,-.041,.138],[-362.55,19.16,93.12,-.014,-.989,-.068,.129],[-363.54,19.87,89.32,-.022,-.987,-.102,.121],[-364.46,20.88,85.55,-.032,-.983,-.142,.115],[-365.31,22.26,81.84,-.044,-.975,-.19,.109],[-366.07,24.03,78.27,-.058,-.963,-.243,.103],[-366.71,26.22,74.93,-.073,-.945,-.302,.098],[-367.21,28.85,71.9,-.09,-.921,-.367,.093],[-367.55,31.88,69.26,-.108,-.891,-.432,.087],[-367.7,35.26,67.06,-.125,-.855,-.496,.082],[-367.66,38.91,65.37,-.142,-.815,-.556,.076],[-367.41,42.74,64.2,-.157,-.771,-.613,.071],[-366.96,46.68,63.57,-.172,-.722,-.667,.065],[-366.29,50.62,63.49,-.186,-.669,-.717,.06],[-365.43,54.49,63.96,-.199,-.613,-.763,.054],[-364.37,58.2,64.94,-.211,-.553,-.805,.048],[-363.13,61.67,66.43,-.221,-.491,-.842,.043],[-361.72,64.83,68.37,-.23,-.426,-.874,.037],[-360.16,67.61,70.73,-.237,-.358,-.902,.031],[-358.48,69.96,73.43,-.243,-.289,-.926,.025],[-356.7,71.83,76.43,-.248,-.218,-.944,.019],[-354.84,73.17,79.65,-.25,-.146,-.957,.013],[-352.93,73.96,83.02,-.252,-.074,-.965,.007],[-351,74.18,86.47,-.252,-.001,-.968,.001],[-349.09,73.84,89.91,-.25,.071,-.966,-.007],[-347.21,72.94,93.28,-.246,.143,-.958,-.014],[-345.4,71.48,96.5,-.241,.215,-.946,-.022],[-343.69,69.5,99.5,-.235,.286,-.928,-.03],[-342.11,67.02,102.19,-.226,.356,-.906,-.038],[-340.69,64.11,104.53,-.216,.424,-.878,-.046],[-339.45,60.82,106.46,-.205,.49,-.845,-.055],[-338.41,57.22,107.91,-.193,.554,-.808,-.064],[-337.59,53.38,108.85,-.179,.614,-.765,-.073],[-337,49.4,109.26,-.163,.672,-.718,-.083],[-336.65,45.35,109.1,-.147,.725,-.666,-.092],[-336.55,41.34,108.38,-.13,.775,-.61,-.101],[-336.69,37.45,107.1,-.112,.819,-.551,-.11],[-337.07,33.79,105.28,-.097,.859,-.488,-.121],[-337.68,30.44,102.95,-.083,.893,-.422,-.132],[-338.49,27.49,100.17,-.068,.922,-.353,-.141],[-339.47,25,97.02,-.055,.944,-.288,-.149],[-340.59,22.96,93.57,-.042,.96,-.228,-.156],[-341.82,21.36,89.93,-.032,.971,-.174,-.161],[-343.12,20.16,86.16,-.023,.978,-.127,-.165],[-344.47,19.32,82.3,-.015,.982,-.087,-.168],[-345.86,18.77,78.39,-.009,.984,-.055,-.17],[-347.26,18.45,74.46,-.005,.985,-.03,-.171],[-348.66,18.3,70.51,-.002,.985,-.013,-.172],[-350.07,18.26,66.56,0,.985,-.003,-.171],[-351.47,18.28,62.61,.001,.985,-.001,-.17],[-352.88,18.32,58.65,.001,.985,-.001,-.17],[-354.3,18.35,54.69,0,.985,-.002,-.17],[-355.71,18.35,50.73,0,.985,-.003,-.17],[-357.12,18.33,46.76,0,.985,-.004,-.171],[-358.54,18.3,42.79,-.001,.985,-.005,-.171],[-359.95,18.25,38.82,-.001,.985,-.006,-.17],[-361.36,18.18,34.84,-.002,.986,-.008,-.169],[-362.75,18.11,30.86,-.002,.986,-.009,-.167],[-364.12,18.02,26.86,-.003,.986,-.01,-.164],[-365.47,17.93,22.85,-.004,.987,-.01,-.159],[-366.78,17.83,18.83,-.005,.988,-.01,-.154],[-368.05,17.73,14.79,-.006,.989,-.01,-.148],[-369.27,17.63,10.73,-.007,.99,-.01,-.141],[-370.43,17.54,6.66,-.007,.991,-.009,-.134],[-371.52,17.45,2.66,-.007,.992,-.009,-.126],[-372.54,17.38,-1.25,-.007,.993,-.009,-.118],[-373.47,17.32,-5.08,-.007,.994,-.008,-.111],[-374.32,17.26,-8.84,-.006,.995,-.007,-.104],[-375.09,17.23,-12.51,-.006,.995,-.006,-.097],[-375.8,17.2,-16.1,-.005,.996,-.005,-.092],[-376.46,17.18,-19.61,-.004,.996,-.004,-.089],[-377.09,17.17,-23.05,-.003,.996,-.003,-.086],[-377.68,17.16,-26.4,-.002,.996,-.002,-.085],[-378.25,17.16,-29.68,-.001,.996,-.002,-.085],[-378.8,17.17,-32.9,0,.996,-.001,-.085],[-379.34,17.17,-36.05,0,.996,-.001,-.085],[-379.86,17.17,-39.13,.001,.996,-.002,-.084],[-380.37,17.17,-42.15,.002,.997,-.003,-.083],[-380.86,17.15,-45.09,.003,.997,-.005,-.081],[-381.32,17.13,-47.96,.005,.997,-.006,-.077],[-381.74,17.11,-50.78,.007,.997,-.008,-.072],[-382.13,17.07,-53.55,.01,.998,-.009,-.065],[-382.47,17.02,-56.26,.013,.998,-.01,-.056],[-382.76,16.97,-58.92,.016,.999,-.011,-.045],[-383,16.92,-61.53,.019,.999,-.011,-.034],[-383.16,16.87,-64.08,.021,.999,-.01,-.022],[-383.27,16.83,-66.58,.024,1,-.009,-.009],[-383.3,16.79,-69.03,.026,1,-.007,.005],[-383.26,16.76,-71.45,.028,.999,-.005,.019],[-383.14,16.74,-73.83,.028,.999,-.002,.034],[-382.95,16.73,-76.2,.029,.998,0,.05],[-382.69,16.73,-78.56,.029,.997,.001,.065],[-382.35,16.73,-80.91,.029,.996,.002,.081],[-381.94,16.73,-83.25,.029,.995,.003,.097],[-381.45,16.74,-85.57,.029,.993,.003,.113],[-380.9,16.74,-87.85,.029,.991,.004,.129],[-380.28,16.74,-90.08,.028,.989,.005,.145],[-379.59,16.74,-92.28,.028,.986,.005,.162],[-378.83,16.75,-94.44,.028,.984,.006,.178],[-378,16.76,-96.59,.028,.98,.007,.195],[-377.09,16.76,-98.7,.028,.977,.007,.211],[-376.11,16.77,-100.79,.028,.973,.008,.227],[-375.07,16.78,-102.85,.027,.969,.009,.244],[-373.95,16.79,-104.87,.027,.965,.009,.26],[-372.76,16.8,-106.85,.027,.961,.01,.277],[-371.5,16.81,-108.79,.027,.956,.011,.293],[-370.18,16.82,-110.7,.026,.951,.011,.309],[-368.79,16.84,-112.56,.026,.945,.012,.325],[-367.34,16.85,-114.37,.026,.939,.012,.341],[-365.83,16.87,-116.13,.025,.934,.013,.357],[-364.25,16.88,-117.85,.025,.927,.014,.373],[-362.62,16.9,-119.51,.025,.921,.014,.389],[-360.93,16.92,-121.11,.024,.914,.015,.404],[-359.18,16.93,-122.66,.024,.907,.015,.42],[-357.39,16.95,-124.15,.024,.9,.016,.435],[-355.53,16.97,-125.58,.023,.892,.016,.45],[-353.63,16.99,-126.95,.023,.885,.017,.465],[-351.69,17.01,-128.25,.023,.877,.017,.48],[-349.69,17.03,-129.49,.022,.868,.018,.495],[-347.66,17.06,-130.66,.021,.86,.018,.51],[-345.58,17.08,-131.76,.02,.851,.018,.524],[-343.47,17.11,-132.79,.019,.842,.018,.539],[-341.32,17.13,-133.75,.018,.833,.017,.553],[-339.14,17.15,-134.64,.016,.824,.016,.567],[-336.93,17.18,-135.46,.014,.814,.014,.581],[-334.68,17.19,-136.2,.012,.804,.012,.594],[-332.42,17.2,-136.87,.01,.794,.01,.608],[-330.13,17.21,-137.47,.008,.784,.007,.621],[-327.81,17.21,-137.99,.006,.773,.005,.634],[-325.48,17.21,-138.43,.004,.763,.002,.647],[-323.14,17.2,-138.79,.002,.752,0,.659],[-320.78,17.2,-139.08,.001,.741,-.002,.672],[-318.41,17.19,-139.29,-.001,.729,-.003,.684],[-316.03,17.18,-139.42,-.002,.718,-.004,.696],[-313.64,17.17,-139.46,-.003,.706,-.005,.708],[-311.25,17.17,-139.44,-.004,.695,-.005,.719],[-308.87,17.17,-139.34,-.004,.686,-.004,.728],[-306.47,17.17,-139.2,-.004,.679,-.004,.734],[-304.08,17.17,-139.02,-.002,.675,-.003,.738],[-301.69,17.17,-138.83,0,.674,-.004,.738],[-299.29,17.15,-138.63,.003,.676,-.005,.737],[-296.89,17.12,-138.45,.007,.68,-.007,.733],[-294.48,17.06,-138.29,.011,.686,-.01,.728],[-292.07,16.98,-138.17,.016,.692,-.013,.721],[-289.65,16.88,-138.1,.02,.7,-.015,.714],[-287.22,16.74,-138.09,.025,.709,-.018,.705],[-284.8,16.58,-138.13,.029,.717,-.02,.696],[-282.37,16.4,-138.23,.032,.726,-.021,.687],[-279.93,16.2,-138.38,.034,.733,-.022,.679],[-277.5,15.99,-138.58,.036,.74,-.023,.671],[-275.07,15.78,-138.83,.036,.745,-.024,.665],[-272.63,15.57,-139.12,.035,.749,-.024,.661],[-270.19,15.36,-139.42,.032,.752,-.023,.658],[-267.74,15.17,-139.74,.029,.753,-.022,.657],[-265.28,14.99,-140.07,.026,.753,-.021,.657],[-262.82,14.83,-140.39,.021,.751,-.019,.659],[-260.35,14.7,-140.7,.017,.749,-.016,.662],[-257.87,14.6,-140.99,.013,.746,-.013,.666],[-255.38,14.52,-141.25,.009,.742,-.01,.671],[-252.88,14.48,-141.49,.005,.738,-.006,.675],[-250.38,14.45,-141.7,.002,.734,-.004,.68],[-247.87,14.45,-141.89,0,.73,-.002,.683],[-245.36,14.45,-142.06,0,.728,-.002,.686],[-242.84,14.44,-142.21,.004,.727,-.009,.687],[-240.31,14.41,-142.37,.005,.727,-.022,.686],[-237.78,14.34,-142.53,.001,.729,-.031,.683],[-235.26,14.24,-142.71,0,.732,-.031,.68],[-232.73,14.14,-142.91,-.016,.737,-.025,.675],[-230.2,14.09,-143.16,-.026,.743,-.019,.668],[-227.67,14.09,-143.46,-.029,.75,-.017,.661],[-225.15,14.13,-143.82,-.029,.757,-.016,.652],[-222.63,14.17,-144.23,-.028,.765,-.015,.643],[-220.12,14.21,-144.7,-.027,.774,-.014,.633],[-217.62,14.24,-145.25,-.026,.782,-.013,.622],[-215.14,14.28,-145.86,-.026,.791,-.012,.611],[-212.67,14.31,-146.54,-.026,.8,-.009,.599],[-210.22,14.36,-147.29,-.024,.809,-.003,.588],[-207.79,14.41,-148.12,-.015,.818,0,.576],[-205.38,14.46,-149.01,-.005,.826,.001,.563],[-203,14.49,-149.98,.003,.834,.002,.552],[-200.63,14.49,-150.99,.005,.84,.003,.542],[-198.28,14.49,-152.06,.006,.845,.003,.535],[-195.94,14.47,-153.15,.013,.847,.002,.532],[-193.6,14.43,-154.25,.022,.846,.003,.532],[-191.26,14.38,-155.35,.029,.844,.007,.535],[-188.91,14.32,-156.44,.03,.841,.013,.54],[-186.53,14.28,-157.5,.027,.836,.016,.547],[-184.14,14.27,-158.51,.027,.831,.017,.555],[-181.72,14.27,-159.48,.026,.825,.018,.564],[-179.28,14.28,-160.4,.025,.818,.019,.574],[-176.81,14.29,-161.26,.024,.811,.02,.584],[-174.32,14.31,-162.05,.023,.803,.02,.595],[-171.81,14.32,-162.78,.022,.795,.02,.606],[-169.28,14.34,-163.44,.02,.786,.021,.617],[-166.72,14.37,-164.03,.015,.777,.021,.629],[-164.15,14.4,-164.55,.008,.768,.016,.64],[-161.56,14.44,-164.99,.002,.759,.007,.651],[-158.96,14.47,-165.35,-.002,.749,0,.663],[-156.34,14.48,-165.64,-.004,.739,-.003,.674],[-153.71,14.48,-165.84,-.005,.729,-.004,.685],[-151.08,14.48,-165.97,-.006,.718,-.005,.696],[-148.44,14.48,-166.02,-.006,.708,-.005,.707],[-145.8,14.47,-165.99,-.006,.697,-.005,.717],[-143.15,14.47,-165.88,-.005,.686,-.005,.728],[-140.51,14.47,-165.69,-.005,.674,-.005,.738],[-137.87,14.47,-165.41,-.005,.663,-.005,.749],[-135.24,14.47,-165.06,-.005,.652,-.005,.758],[-132.62,14.47,-164.64,-.004,.641,-.005,.767],[-130,14.47,-164.16,-.004,.633,-.005,.774],[-127.39,14.47,-163.62,-.003,.626,-.004,.78],[-124.79,14.47,-163.05,-.003,.622,-.003,.783],[-122.18,14.47,-162.45,-.001,.62,-.002,.785],[-119.58,14.47,-161.84,.002,.619,-.002,.785],[-116.97,14.45,-161.23,.006,.621,-.002,.784],[-114.35,14.41,-160.63,.012,.624,-.002,.781],[-111.73,14.35,-160.05,.02,.628,-.001,.778],[-109.09,14.26,-159.5,.03,.632,.001,.775],[-106.45,14.13,-158.97,.043,.635,.006,.771],[-103.8,13.97,-158.45,.047,.639,.009,.768],[-101.15,13.79,-157.94,.05,.642,.012,.765],[-98.5,13.57,-157.43,.053,.646,.015,.762],[-95.86,13.33,-156.92,.056,.649,.018,.759],[-93.21,13.06,-156.42,.06,.651,.022,.756],[-90.55,12.76,-155.94,.069,.651,.028,.755],[-87.89,12.46,-155.5,.091,.646,.054,.756],[-85.21,12.18,-155.09,.115,.638,.084,.756],[-82.52,11.98,-154.63,.121,.631,.098,.76],[-79.84,11.85,-154.11,.113,.623,.103,.767],[-77.16,11.77,-153.52,.105,.614,.113,.774],[-74.5,11.73,-152.86,.099,.603,.122,.782],[-71.85,11.73,-152.12,.095,.592,.13,.79],[-69.22,11.76,-151.31,.091,.58,.134,.798],[-66.62,11.8,-150.41,.089,.569,.136,.806],[-64.04,11.85,-149.44,.086,.557,.137,.814],[-61.48,11.89,-148.4,.084,.545,.138,.822],[-58.96,11.93,-147.29,.082,.533,.139,.83],[-56.46,11.97,-146.09,.079,.521,.14,.838],[-54,12.01,-144.83,.077,.508,.141,.846],[-51.58,12.04,-143.48,.075,.495,.142,.854],[-49.2,12.08,-142.07,.073,.482,.143,.861],[-46.86,12.12,-140.58,.071,.468,.144,.869],[-44.56,12.15,-139.01,.069,.455,.145,.876],[-42.32,12.19,-137.38,.067,.441,.146,.883],[-40.12,12.22,-135.67,.065,.428,.147,.89],[-37.97,12.25,-133.9,.063,.414,.148,.896],[-35.88,12.28,-132.06,.061,.4,.149,.902],[-33.84,12.31,-130.15,.058,.386,.149,.909],[-31.87,12.34,-128.18,.056,.372,.15,.914],[-29.95,12.37,-126.14,.054,.357,.151,.92],[-28.09,12.4,-124.05,.052,.343,.152,.926],[-26.3,12.42,-121.9,.05,.328,.152,.931],[-24.58,12.45,-119.69,.048,.314,.153,.936],[-22.92,12.47,-117.42,.046,.299,.154,.941],[-21.33,12.49,-115.1,.043,.284,.154,.945],[-19.82,12.51,-112.74,.041,.27,.155,.949],[-18.38,12.53,-110.32,.039,.255,.156,.954],[-17.01,12.55,-107.86,.037,.24,.156,.957],[-15.72,12.56,-105.35,.034,.225,.157,.961],[-14.5,12.58,-102.8,.032,.21,.157,.964],[-13.37,12.59,-100.22,.03,.195,.158,.968],[-12.31,12.6,-97.59,.027,.18,.158,.971],[-11.33,12.62,-94.94,.023,.165,.158,.973],[-10.43,12.65,-92.25,.017,.151,.158,.976],[-9.61,12.7,-89.54,.011,.138,.155,.978],[-8.85,12.78,-86.8,.003,.127,.151,.98],[-8.17,12.89,-84.05,-.004,.117,.144,.983],[-7.53,13.04,-81.28,-.01,.109,.135,.985],[-6.95,13.2,-78.5,-.015,.102,.124,.987],[-6.4,13.38,-75.71,-.019,.096,.111,.989],[-5.88,13.56,-72.91,-.022,.091,.096,.991],[-5.39,13.74,-70.11,-.022,.086,.082,.993],[-4.93,13.91,-67.29,-.022,.082,.067,.994],[-4.48,14.07,-64.48,-.02,.077,.053,.995],[-4.06,14.2,-61.65,-.017,.072,.04,.996],[-3.67,14.31,-58.82,-.014,.067,.028,.997],[-3.3,14.39,-55.98,-.011,.062,.018,.998],[-2.96,14.44,-53.14,-.008,.057,.01,.998],[-2.65,14.48,-50.29,-.005,.051,.004,.999],[-2.36,14.49,-47.43,-.003,.046,0,.999],[-2.11,14.49,-44.56,-.001,.04,-.002,.999],[-1.89,14.49,-41.69,-.001,.035,-.003,.999],[-1.7,14.48,-38.81,0,.03,-.003,1],[-1.54,14.47,-35.93,0,.025,-.003,1],[-1.4,14.47,-33.04,0,.021,-.002,1],[-1.29,14.47,-30.15,0,.017,-.002,1],[-1.19,14.47,-27.25,0,.014,-.002,1],[-1.12,14.47,-24.35,0,.011,-.001,1],[-1.05,14.47,-21.44,0,.009,-.001,1],[-1,14.47,-18.53,0,.008,-.001,1],[-.94,14.47,-15.62,0,.008,0,1],[-.89,14.47,-12.7,0,.01,0,1],[-.82,14.47,-9.78,0,.011,.001,1],[-.75,14.47,-6.85,0,.013,.001,1],[-.67,14.47,-3.92,0,.015,.001,1],[-.59,14.47,-.99,0,.016,.001,1]]};var ot=n=>document.querySelector(n),Lr=matchMedia("(pointer: coarse)").matches,Ac=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},Us=(n,e)=>{try{localStorage.setItem(n,JSON.stringify(e))}catch{}},un=n=>n==null?"--.--":n.toFixed(2),Ni=n=>n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),I0=["#d4001c","#0a4dff","#ffc000","#12b83a","#7a1fe0","#ff5a00","#00b8c4","#f0308c"],L0=["#ff4a5e","#5a90ff","#ffc933","#3ddc64","#b07aff","#ff8a3d","#2fe0ea","#ff6fb4"],gi=(n,e,t)=>n<e?e:n>t?t:n,Wa=(n,e,t)=>n+(e-n)*t,Et=Object.assign({names:["Jugador 1","Jugador 2"],fuel:120,quality:"auto"},Ac("ca.cfg",null)||(n=>n?{names:n.names,fuel:n.fuel}:{})(Ac("ul.cfg",null))),Tn=Jf(),Rc=(document.querySelector('script[src*="juego."]')?.getAttribute("src").match(/juego\.([0-9a-f]{8})\.js/)||[])[1]||"",D0="ca.record."+(()=>{let n=7;for(let e of JSON.stringify([jh,qe]))n=n*31+e.charCodeAt(0)|0;return(n>>>0).toString(36)})(),dn=Ac(D0,null),Ru=()=>dn||ss,fn=new ic({canvas:ot("#c"),antialias:!0,powerPreference:"high-performance"});fn.toneMapping=Ss;fn.toneMappingExposure=1.05;fn.shadowMap.enabled=!0;fn.shadowMap.type=ys;var Lu=p0(fn,Tn),Dr=Lu.scene,Ot=new tn(70,1,.5,6e3),Ar=v0();Dr.add(Ar.root);var as=y0();as.root.visible=!1;Dr.add(as.root);var Kn=M0(Dr),hv={uniforms:{tDiffuse:{value:null},amt:{value:0},time:{value:0},boost:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float amt,time,boost;varying vec2 v;
  float h(float n){return fract(sin(n*91.3458)*47453.5453);}
  void main(){vec2 d=v-vec2(.5,.46);float r=length(d);float k=amt*smoothstep(.16,.72,r)*.055;
  vec3 c=vec3(0.);for(int i=0;i<10;i++){float s=1.-k*float(i)/9.;c+=texture2D(tDiffuse,vec2(.5,.46)+d*s).rgb;}c/=10.;
  float a=atan(d.y,d.x)*38.;float id=floor(a);float line=step(.86,h(id+floor(time*18.)))*smoothstep(.5,.0,abs(fract(a)-.5))*smoothstep(.3,.66,r);
  c+=vec3(.7,.85,1.)*line*boost*.55;c*=1.-.32*smoothstep(.38,.85,r);gl_FragColor=vec4(c,1.);}`},hn,T0,qa,Nn=0,os=1,uv={ultra:3,alta:2,baja:0};function Rr(n){Nn=n??(Et.quality==="auto"?Ac("ca.nivel",Lr?2:3):uv[Et.quality]??2);let e=Math.min(devicePixelRatio||1,[1.25,1.4,1.7,2][Nn])*os;fn.setPixelRatio(e);let t=[1024,1024,2048,4096][Nn],i=Lu.sun.shadow;i.mapSize.x!==t&&(i.mapSize.set(t,t),i.map?.dispose(),i.map=null),hn?.dispose(),hn=null,Nn>0&&(hn=new lc(fn,new Rt(1,1,{type:Nt,samples:Nn>1?4:0})),hn.setPixelRatio(e),hn.addPass(new cc(Dr,Ot)),T0=new vr(new Ee(256,256),.38,.5,1.1),hn.addPass(T0),qa=new xr(hv),hn.addPass(qa),hn.addPass(new hc)),N0()}var bn={t:0,n:0,malo:0};function dv(n){if(Et.quality!=="auto"||document.hidden||n<=0||(bn.t+=n,bn.n++,bn.t<1))return;let e=bn.n/bn.t;bn.t=bn.n=0,bn.malo=e<50?bn.malo+1:Math.max(0,bn.malo-1),!(bn.malo<2)&&(bn.malo=0,os>.8?(os-=.12,Rr(Nn)):Nn>0?(os=1,Rr(Nn-1),Us("ca.nivel",Nn)):os>.6&&(os-=.1,Rr(0)))}function N0(){let n=innerWidth,e=innerHeight;fn.setSize(n,e),hn?.setSize(n,e),Ot.aspect=n/e,Ot.updateProjectionMatrix()}addEventListener("resize",()=>{N0(),Dc(0,1)});var Pe="menu",at=null,ee=gc(Tn),Ec=0,Du=[],Tc=0,Ds=0,Nu=[],Qt=!1,Cc=0,Pc=-1,mi={steer:0,gas:0,brake:0,digital:!0},w0=[Tn.length/3,Tn.length*2/3],Ui={p:new I,q:new Wt},jn={p:new I,q:new Wt},cs=n=>{n.p.set(...ee.p),n.q.set(...ee.q)},fv=ou(Tn,()=>0,.96),pv=l0(Tn,ss),Mu=0,A0=0;function Fi(n){let e=ot("#over");e.innerHTML=n?`<div class="card">${n}</div>`:"",e.style.display=n?"flex":"none",Lr&&(ot("#touch").style.display=!n&&at&&Pe!=="end"?"block":"none"),ot("#time").style.visibility=n?"hidden":"visible",ot("#pop").style.transition=n?"none":"",n&&(ot("#pop").className=""),e.className=n&&(Pe==="ready"||Pe==="end")?"lado":"",Qn=0,setTimeout(()=>Pr(!1),0)}var Ic=n=>{ot("#hud").style.display=n?"block":"none",n||(ot("#touch").style.display="none")};function Cr(){Pe="menu",at=null,Pc=-1,Ic(!1),Qt=!1,is(null),G0();let n=(e,t,i)=>`<button class="nav opt ${Et[e]===t?"on":""}" data-k="${e}" data-v="${t}">${i}</button>`;Fi(`<h1>CARRE<b>RITAS</b></h1>
  <p class="sub">Un circuito, un mando. Gana la vuelta m\xE1s r\xE1pida antes de quedarte sin gasolina.</p>
  <p class="sub" id="turn">\u{1F4F1}\u21BB Gira el m\xF3vil para jugar en horizontal</p>
  <div class="dos"><div><label>Pilotos (${Et.names.length})</label>
  <div id="names">${Et.names.map((e,t)=>`<input class="nav" maxlength="12" value="${Ni(e)}" data-i="${t}" style="border-color:${L0[t%8]}">`).join("")}</div>
  <div class="row"><button class="nav" data-a="minus">\u2212 piloto</button><button class="nav" data-a="plus">+ piloto</button></div></div>
  <div><label>Dep\xF3sito de cada uno</label><div class="row">${n("fuel",60,"1 min")}${n("fuel",120,"2 min")}${n("fuel",180,"3 min")}${n("fuel",300,"5 min")}</div>
  <label>Gr\xE1ficos</label><div class="row">${n("quality","auto","Auto")}${n("quality","ultra","Ultra")}${n("quality","alta","Altos")}${n("quality","baja","Ligeros")}</div></div></div>
  <button class="nav big" data-a="start">\u25B6 CORRER</button>
  <div class="pie"><p class="sub">${dn?`\u{1F3C6} R\xE9cord: <b>${un(dn.t)} s</b> (${Ni(dn.name)})`:`Todav\xEDa no hay r\xE9cord. La casa hace <b>${un(ss.t)} s</b>`}</p>
  <button class="nav" data-a="ayuda">\u{1F3AE} C\xF3mo se conduce</button></div>
  ${Rc?`<p class="sub" id="ver" style="opacity:.55;font-size:12px">versi\xF3n ${Rc}</p>`:""}
  ${Cu?'<p class="sub">Aqu\xED dentro el navegador no deja usar el mando. En la p\xE1gina web s\xED se podr\xE1.</p>':""}`)}function mv(){Fi(`<h2 style="font-size:28px">C\xF3mo se conduce</h2>
  <ul class="lista"><li><b>Frenar:</b> frena recto, antes de la curva. Soltando tambi\xE9n el gas frena el doble (en el m\xF3vil se suelta solo).</li>
  <li><b>Derrapar:</b> a m\xE1s de 210 km/h, gira y mant\xE9n el freno. El coche se cruza <b>mientras lo pisas</b>; al soltarlo agarra y sale hacia donde apunta el morro.</li>
  <li><b>Soltar el gas</b> ya frena bastante, tambi\xE9n en el aire.</li>
  <li><b>Soltar el volante:</b> acaba el giro que llevaba y sigue recto. Nada lo endereza por ti.</li>
  <li><b>Muros:</b> cualquier roce frena durante medio segundo.</li>
  <li><b>Saltos:</b> sal recto, porque en el aire sigue girando. Con el freno, el morro deja de caer.</li></ul>
  <table class="mandos"><tr><td></td><td>Mando de PS4</td><td>Teclado</td><td>M\xF3vil</td></tr>
  <tr><td>Girar</td><td>Palanca izquierda</td><td>\u2190 \u2192</td><td>Barra \u25C0 \u25B6 (se puede deslizar)</td></tr>
  <tr><td>Acelerar</td><td>R2 o \u2715</td><td>\u2191</td><td>Solo</td></tr>
  <tr><td>Frenar / derrapar</td><td>L2 o \u25A2</td><td>\u2193 o espacio</td><td>FRENO</td></tr>
  <tr><td>Dejar el intento</td><td>\u25B3</td><td>R</td><td>\u21BA</td></tr>
  <tr><td>Pausa</td><td>OPTIONS</td><td>Esc</td><td>\u275A\u275A</td></tr></table>
  <button class="nav big" data-a="menu">Volver</button>
  <p class="help">Coche: adaptado de <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">\xABCar Concept\xBB</a> de Eric Chadwick (Darmstadt Graphics Group), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, sobre un modelo libre de Unity Fan; pintura y kit de carreras propios.${pu||""}</p>`)}function gv(){br(),Pc=-1,at={players:Et.names.map((n,e)=>({name:n.trim()||`Jugador ${e+1}`,color:L0[e%8],num:e+1,fuel:Et.fuel,best:null,tries:0,laps:0})),cur:-1},U0()}function U0(){let n=at.players.length;for(let e=1;e<=n;e++){let t=(at.cur+e)%n;if(at.players[t].fuel>0)return at.cur=t,t===Pc?(Uu(),F0(),Ic(!0),Ka(),B0(1.6)):O0()}_v()}function Uu(){ee=gc(Tn),Du=[],Tc=0,Ds=0,Nu=[],cs(jn),cs(Ui),Ja=!0,Kn.limpia(),Iu=Za=0}var F0=()=>{let n=at.players[at.cur];Ar.viste(I0[(n.num-1)%8],n.num)};function O0(){Pe="ready",Uu(),F0(),Ic(!0),Ka(),Pc=at.cur;let n=at.players[at.cur],e=[...at.players].filter(t=>t.best!=null).sort((t,i)=>t.best-i.best)[0];Fi(`<p class="sub">${at.players.length>1?"Pasa el mando a":"Al volante"}</p><h2 style="color:${n.color}">${Ni(n.name)}</h2>
  <p>\u26FD Te quedan <b>${n.fuel.toFixed(1)} s</b> de gasolina</p>
  <p class="sub">${e?`A batir: <b>${un(e.best)} s</b> de ${Ni(e.name)}`:dn?`R\xE9cord: <b>${un(dn.t)} s</b> de ${Ni(dn.name)}`:`Nadie ha marcado tiempo todav\xEDa. El coche transparente es el de la casa: <b>${un(ss.t)} s</b>`}</p>
  ${n.tries?"":`<p class="truco">Frena antes de las curvas con flechas amarillas. Si pisas ${Lr?"FRENO":$a?"L2":"\u2193"} girando, el coche se cruza mientras lo pisas y agarra al soltarlo.</p>`}
  <button class="nav big" data-a="go">${$a?"\u2715 ":""}SALIR</button>`)}function B0(n=3){br(),Pe="count",Ec=n,Fi(""),Li(440,.2),ot("#count").textContent=Math.ceil(n)}function Ns(n,e="#fff",t=1600){let i=ot("#pop");i.textContent=n,i.style.color=e,i.className="",i.offsetWidth,i.className="show",clearTimeout(Ns.t),Ns.t=setTimeout(()=>i.className="",t)}function Ir(n){let e=at.players[at.cur];e.tries++;let t,i="";if(is(null),n==="lap"){let r=Math.round(ee.t*100)/100;e.laps++;let a=e.best,o=a==null||r<a;o&&(e.best=r),t=`<h2>${un(r)} s</h2>`,i=o?a==null?"Tu primera vuelta":`Bajas ${(a-r).toFixed(2)} s`:`Tu mejor sigue en ${un(e.best)} s`,(!dn||r<dn.t)&&(dn={t:r,name:e.name,ghost:Du,cp:Nu},Us(D0,dn),i="\u{1F3C6} \xA1R\xC9CORD DEL CIRCUITO!"),r<ss.t&&(a==null||a>=ss.t)&&(i+="<br>\xA1Has ganado a la casa!"),yc()}else n==="fuel"?(e.fuel=0,t="<h2>\u26FD Sin gasolina</h2>",i="La vuelta a medias no cuenta",Li(160,.6,"sawtooth",.25)):(t="<h2>Intento abandonado</h2>",i="La gasolina gastada no vuelve");e.fuel<.5&&(e.fuel=0),Pe="result",Cc=0,Ka();let s=[...at.players].sort((r,a)=>(r.best??1e9)-(a.best??1e9)).map((r,a)=>`<tr><td>${a+1}</td><td style="color:${r.color}">${Ni(r.name)}</td><td>${un(r.best)}</td><td>${r.fuel>0?"\u26FD "+Math.ceil(r.fuel)+" s":"fuera"}</td></tr>`).join("");Fi(`<p class="sub" style="color:${e.color}">${Ni(e.name)}</p>${t}<p>${i}</p><table>${s}</table><button class="nav big" data-a="next">Siguiente \u25B6</button>`)}function _v(){Pe="end",Ic(!1),Uu();let n=[...at.players].sort((t,i)=>(t.best??1e9)-(i.best??1e9)),e=n[0];e.best!=null&&(yc(),Ar.viste(I0[(e.num-1)%8],e.num)),Fi(`<p class="sub">Todos sin gasolina</p><h2 style="color:${e.best!=null?e.color:"#fff"}">${e.best!=null?"\u{1F3C6} "+Ni(e.name):"Nadie complet\xF3 la vuelta"}</h2>
  <table>${n.map((t,i)=>`<tr><td>${["\u{1F947}","\u{1F948}","\u{1F949}"][i]||i+1}</td><td style="color:${t.color}">${Ni(t.name)}</td><td>${un(t.best)}</td><td>${t.laps} de ${t.tries} intentos</td></tr>`).join("")}</table>
  <button class="nav big" data-a="start">Revancha</button><button class="nav" data-a="menu">Men\xFA</button>`)}function Lc(){Pe!=="run"&&Pe!=="count"||(Qt=!0,is(null),Fi('<h2>Pausa</h2><button class="nav big" data-a="resume">Seguir</button><button class="nav" data-a="retry">Abandonar intento</button><button class="nav" data-a="mute">\u{1F50A} Sonido s\xED/no</button><button class="nav" data-a="menu">Salir al men\xFA</button>'))}function Ya(n){br(),n==="start"?gv():n==="go"?B0():n==="next"?U0():n==="menu"?Cr():n==="ayuda"?mv():n==="resume"?(Qt=!1,Fi("")):n==="retry"?(Qt=!1,Fi(""),Pe==="run"?Ir("quit"):O0()):n==="mute"?Ns(vu()?"Sonido apagado":"Sonido encendido"):n==="plus"&&Et.names.length<16?(Et.names.push(`Jugador ${Et.names.length+1}`),Us("ca.cfg",Et),Cr()):n==="minus"&&Et.names.length>1&&(Et.names.pop(),Us("ca.cfg",Et),Cr())}ot("#over").addEventListener("click",n=>{let e=n.target.closest("button");if(e)if(e.dataset.k){let t=e.dataset.k;Et[t]=t==="fuel"?+e.dataset.v:e.dataset.v,Us("ca.cfg",Et),t==="quality"&&(os=1,bn.malo=0,Et.quality==="auto"&&Us("ca.nivel",Lr?2:3),Rr());let i=Qn,s=ot(".card")?.scrollTop;Cr(),ot(".card")&&(ot(".card").scrollTop=s),setTimeout(()=>{Qn=i,Pr(!1,!0)},5)}else Ya(e.dataset.a)});ot("#over").addEventListener("input",n=>{n.target.dataset.i!=null&&(Et.names[+n.target.dataset.i]=n.target.value,Us("ca.cfg",Et))});var Qn=0,z0=()=>[...document.querySelectorAll("#over .nav")];function Pr(n=!0,e){let t=z0();if(t.length){if(t.forEach(i=>i.classList.remove("foc")),!n&&!e){let i=t.findIndex(s=>s.classList.contains("big"));i>=0&&(Qn=i)}Qn=(Qn+t.length)%t.length,$a&&(t[Qn].classList.add("foc"),t[Qn].scrollIntoView({block:"nearest"}))}}var En={},ls={x:0,b:0};addEventListener("keydown",n=>{if(n.target.tagName!=="INPUT"&&(En[n.code]=1,/Arrow|Space/.test(n.code)&&n.preventDefault(),n.code==="Escape"&&(Qt?Ya("resume"):Lc()),n.code==="KeyR"&&Pe==="run"&&!Qt&&Ir("quit"),(n.code==="Enter"||n.code==="Space")&&!n.repeat)){let e=ot("#over .big");e&&Pe!=="menu"&&!(Pe==="result"&&Cc<.6)&&(n.preventDefault(),Ya(e.dataset.a))}});addEventListener("keyup",n=>En[n.code]=0);addEventListener("blur",()=>{for(let n in En)En[n]=0});document.addEventListener("visibilitychange",()=>{document.hidden&&Lc()});{let n=ot("#vol"),e=ot("#pomo"),t=null,i=a=>{let o=n.getBoundingClientRect(),l=a.clientX-o.left-o.width/2;ls.x=Math.abs(l)<8?0:gi(Math.sign(l)*(Math.abs(l)-8)/46,-1,1),e.style.transform=`translateX(${gi(l,-o.width*.34,o.width*.34)}px)`,n.classList.add("on")},s=a=>{a.pointerId===t&&(t=null,ls.x=0,e.style.transform="",n.classList.remove("on"))};n.addEventListener("pointerdown",a=>{a.preventDefault(),t=a.pointerId,n.setPointerCapture(t),br(),i(a)}),n.addEventListener("pointermove",a=>{a.pointerId===t&&i(a)});for(let a of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(a,s);let r=ot("#tb");r.addEventListener("pointerdown",a=>{a.preventDefault(),r.setPointerCapture(a.pointerId),ls.b=1,r.classList.add("on")});for(let a of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(a,()=>{ls.b=0,r.classList.remove("on")})}ot("#tx").addEventListener("click",()=>{Pe==="run"&&Ir("quit")});ot("#tp").addEventListener("click",()=>Lc());document.addEventListener("contextmenu",n=>n.preventDefault());async function k0(){if(!(!Rc||!/^https?:$/.test(location.protocol)||Pe==="run"||Pe==="count"))try{let n=(await(await fetch("version.json?"+Date.now(),{cache:"no-store"})).json()).juego;if(!/^[0-9a-f]{8}$/.test(n)||n===Rc||sessionStorage.getItem("ca.ver")===n||at||Pe!=="menu")return;sessionStorage.setItem("ca.ver",n);let e=new URL(location.href);e.searchParams.set("v",n),location.replace(e)}catch{}}setTimeout(k0,1500);setInterval(k0,6e4);var $a=!1,R0=[],Cu=!1;function H0(){if(Cu)return null;try{return[...navigator.getGamepads?.()||[]].find(n=>n&&n.connected)||null}catch{return Cu=!0,Pe==="menu"&&Cr(),null}}addEventListener("gamepadconnected",()=>{$a=!0,Ns("\u{1F3AE} Mando conectado","#8cff2e"),Pr()});function xv(){let n=(En.ArrowRight||En.KeyD||0)-(En.ArrowLeft||En.KeyA||0),e=!0;ls.x&&(n=ls.x);let t=En.ArrowUp||En.KeyW?1:0,i=En.ArrowDown||En.KeyS||En.Space||ls.b?1:0;Lr&&(t=ls.b?0:1);let s=H0();if(s){$a=!0;let r=s.axes[0]||0,a=.08,o=c=>s.buttons[c]?s.buttons[c].value:0;Math.abs(r)>a&&(n=Math.sign(r)*Math.min(1,(Math.abs(r)-a)/(.96-a)),e=!1),o(14)&&(n=-1,e=!0),o(15)&&(n=1,e=!0),n||(e=!1),t=Math.max(t,o(7),o(0)>.5?1:0),i=Math.max(i,o(6),o(2)>.5?1:0,o(1)>.5?1:0);let l=c=>o(c)>.5&&!R0[c];if(ot("#over").style.display==="flex"&&((l(12)||l(14))&&(Qn--,Pr()),(l(13)||l(15))&&(Qn++,Pr()),l(0)&&!(Pe==="result"&&Cc<.8))){Pr();let c=z0()[Qn];c?.tagName==="BUTTON"&&c.click()}l(9)&&(Qt?Ya("resume"):Lc()),l(3)&&Pe==="run"&&!Qt&&Ir("quit"),R0=s.buttons.map(c=>c.value>.5)}mi.steer=gi(n,-1,1),mi.gas=Math.min(1,t),mi.brake=Math.min(1,i),mi.digital=e}var Pu=!1,Iu=0,Su=0,vv=!1,bu=!1,Za=0,wc=0,Eu=1,Xa={steer:0,gas:1,brake:0};function V0(n){if(!Qt)if(Pe==="count"){let e=Math.ceil(Ec);Ec-=n;let t=Math.ceil(Ec);t!==e&&(ot("#count").textContent=t>0?t:"",t>0?Li(440,.2):(Li(880,.5),Pe="run",Ns("\xA1YA!","#8cff2e",700)))}else if(Pe==="run"){let e=at.players[at.cur];if(Pu&&(Xa=_c(Tn,ee,fv)),Tu(Pu?Xa:mi,n),e.fuel-=n,Tc+=n,Tc>=1/30&&(Tc-=1/30,Du.push([...ee.p,...ee.q].map(t=>Math.round(t*1e3)/1e3))),Ds<w0.length&&ee.sTot>=w0[Ds]){if(Nu.push(Math.round(ee.t*100)/100),Ru().cp?.[Ds]!=null){let t=ee.t-Ru().cp[Ds];Ns((t<=0?"\u2212":"+")+Math.abs(t).toFixed(2),t<=0?"#8cff2e":"#ff4d4d")}else Ns(un(ee.t));Li(700+Ds*120,.12,"triangle",.2),Ds++}ee.done?Ir("lap"):e.fuel<=0&&(e.fuel=0,Ir("fuel"))}else if(Pe==="result"){if(Cc+=n,ee.vel>.5){ee.done=!1;let e=ee.t,t=ee.sTot;ee.sTot=0,Tu({..._c(Tn,ee),gas:0,brake:ee.vel>14?.35:0},n),ee.t=e,ee.sTot=t}}else Pe==="menu"&&(Xa=pv(ee),Tu(Xa,n),ee.done&&G0())}function Tu(n,e){let t=ee.fell;ee.recoloca=0,o0(Tn,ee,n,e),(ee.fell!==t||ee.recoloca)&&(cs(jn),cs(Ui),Ja=!0,Kn.limpia(),Pe==="run"&&ee.fell!==t&&Is(900,.3,.25,200)),yv(e)}function G0(){ee=gc(Tn),Za=0,cs(jn),cs(Ui),Ja=!0,Kn.limpia()}var Mc=0,wu=0,pi={a:0,t:0},Jn=n=>new I(n[0],n[1],n[2]);function yv(n){Mu-=n,Mc-=n,wu-=n;let e=Jn(ee.n),t=Jn(ee.v);if(ee.hit>2?(pi.a=Math.max(pi.a,Math.min(1.2,ee.hit/22)),Mu<=0&&(mu(Math.min(1,ee.hit/25)),Mu=.18,Sc(Math.min(1,ee.hit/18),90+ee.hit*6)),Kn.chispa(Jn(au(ee,-ee.raspaLado*1.05,-.05,1.8)),e,t,Math.min(3,ee.hit/6))):ee.raspa>.8&&ee.vel>15&&wu<=0&&(wu=.016,Kn.chispa(Jn(au(ee,-ee.raspaLado*1.05,-.1+Math.random()*.3,Math.random()*3.6-1.8)),e,t,.35),Sc(.22,40)),ee.landed>4){let c=Math.min(1,ee.landed/24);if(pi.a=Math.max(pi.a,c*.9),gu(c),Sc(c,160),c>.3)for(let u=0;u<4;u++)Kn.golpe(Jn(ru(ee,u)),e,t,c)}ee.boostT>0&&!bu&&(xu(),Sc(.35,260)),bu=ee.boostT>0,vv=ee.air,Za=bu?1:Math.max(0,Za-n*2.2),ee.marcha!==Eu&&(ee.marcha>Eu&&ee.gas>.5&&(wc=1,_u()),Eu=ee.marcha),wc=Math.max(0,wc-n*7);let i=Jn(ee.l),s=gi((ee.dr-.15)*1.2,0,1)*gi(ee.vel/25,0,1),r=ee.gas>.6&&ee.vel<9&&Pe==="run"?1-ee.vel/9:0,a=ee.brake>.1&&ee.vel>8?.5:0,o=c=>ee.toca[c]?Math.max(ee.e.desl[c]?Math.max(s*(c<2?.6:1),a,.16):0,c>1?r*.8:0):0,l=[0,1,2,3].map(o);ee.chirria=ee.air?0:Math.max(l[0],l[1],l[2],l[3])*1.15;for(let c=0;c<4;c++){let u=l[c],p=Jn(ru(ee,c));Kn.marca(c,p,e,i,u,c<2?.13:.16),Mc<=0&&u>.22&&Kn.humo(p,t,e,Math.min(1,u*1.1))}Mc<=0&&(Mc=Nn>1?1/70:1/45)}function Sc(n,e){let t=H0();try{t?.vibrationActuator?.playEffect?.("dual-rumble",{duration:e,strongMagnitude:gi(n,0,1),weakMagnitude:gi(n*.7,0,1)})?.catch?.(()=>{}),Lr&&n>.3&&Pe==="run"&&performance.now()-A0>120&&(A0=performance.now(),navigator.vibrate?.(Math.min(60,e*n*.4)))}catch{}}var Ja=!0,Ls=0,Ht={d:new I(0,0,1),u:new I(0,1,0),dist:6.3,lat:0,roll:0,mezcla:1,p:new I},Di=new I,Er=new Wt,rs=new I,Au=new I,Tr=new I,wr=(n,e)=>1-Math.exp(-n*e);function Dc(n,e=1){Ls+=n,Di.lerpVectors(Ui.p,jn.p,e),Er.slerpQuaternions(Ui.q,jn.q,e),Ar.root.position.copy(Di),Ar.root.quaternion.copy(Er);let t=Pe==="run"||Pe==="menu",i=ee.q2||Yn(Tn,ee.s),s=Jn(i.n),r=Jn(ee.v),a=Math.min(1,ee.vel/91),o=Za;n>0&&(Su+=((ee.vel-Iu)/n-Su)*wr(n,8),Iu=ee.vel),Ar.mueve({comp:ee.comp,delta:Pe==="ready"?Math.sin(Ls*.8)*.35:ee.delta,vel:t||Pe==="result"?ee.vel:0,brake:Pe==="count"||Pe==="ready"?0:Pe==="menu"?Xa.brake:Pe==="result"?.4:mi.brake,boost:Math.max(o,wc*.45),dr:ee.dr},n,Ls);let l=Ru().ghost,c=Math.floor(ee.t*30);if(as.root.visible=Pe==="run"&&!!l&&c<l.length,as.root.visible){let y=l[c],E=l[Math.min(l.length-1,c+1)],M=ee.t*30-c;as.root.position.set(Wa(y[0],E[0],M),Wa(y[1],E[1],M),Wa(y[2],E[2],M)),as.root.quaternion.set(y[3],y[4],y[5],y[6]).slerp(Mv.set(E[3],E[4],E[5],E[6]),M),as.mat.uniforms.a.value=gi((as.root.position.distanceTo(Di)-2)/7,.12,1)}let u=Ot.aspect<1,p=Tr.set(0,0,1).applyQuaternion(Er).clone(),h=ee.air?1:0,_=h?new I(0,1,0).applyQuaternion(Er).multiplyScalar(.45).add(new I(0,.55,0)).normalize():s,d=ee.vel<6?0:h?.85:Wa(0,.78,ee.dr);if(d){let y=r.clone().normalize();y.dot(p)>.2&&p.lerp(y,d).normalize()}Au.crossVectors(p,_).normalize(),Ja?(Ht.d.copy(p),Ht.u.copy(_),Ht.dist=6.3,Ht.lat=0):(Ht.d.lerp(p,wr(n,i.loop?16:Wa(9,13,a))).normalize(),Ht.u.lerp(_,wr(n,h?2.2:i.loop?14:7)).normalize());let x=(u?9.6:6.1)+gi(Su*.022,-.55,.8)+o*.9;Ht.dist+=(x-Ht.dist)*wr(n,4);let f=Di.clone();h||f.addScaledVector(s,-(ee.h-Mr)*.8),Ht.lat+=((h?0:gi(ee.giro*ee.vel*4e-4,-.025,.025))-Ht.lat)*wr(n,4),pi.a=Math.max(0,pi.a-n*2.6),pi.t+=n;let m=pi.a*pi.a*.22+a*a*.006+o*.02,v=pi.t;if(Pe==="ready"||Pe==="end"){let y=Ls*.32+2.4,E=Tr.set(0,0,1).applyQuaternion(Er).clone(),M=new I().crossVectors(E,s),g=u?9.5:6.4;Ot.position.copy(Di).addScaledVector(M,Math.sin(y)*g).addScaledVector(E,Math.cos(y)*g).addScaledVector(s,1.15+.5*Math.sin(Ls*.21)),Ot.up.copy(s),Ot.lookAt(Tr.copy(Di).addScaledVector(s,.1))}else{rs.copy(f).addScaledVector(Ht.d,-Ht.dist).addScaledVector(Ht.u,u?3.3:1.95);let y=Rs(Tn,[rs.x,rs.y,rs.z],ee.i);if(!y.gap&&Math.abs(y.d)<15&&y.h>-6){y.h<1&&rs.addScaledVector(Jn(y.up),1-y.h);let E=Math.abs(y.d)-(10.5-.5);E>0&&y.h<4&&!ee.air&&rs.addScaledVector(Jn(y.r),-E*Math.sign(y.d))}rs.addScaledVector(Au,Math.sin(v*71)*m).addScaledVector(Ht.u,Math.sin(v*83+1)*m),Ot.position.copy(rs),Ot.up.copy(Ht.u).addScaledVector(Au,Ht.lat),Ot.lookAt(Tr.copy(f).addScaledVector(Ht.d,7).addScaledVector(Ht.u,u?.9:.78))}if(Ja=!1,Pe==="ready"||Pe==="end"){let y=innerWidth,E=innerHeight;Ot.setViewOffset(y,E,u?0:-y*.2,u?E*.2:0,y,E)}else Ot.view?.enabled&&Ot.clearViewOffset();let S=Pe==="ready"||Pe==="end"?u?52:40:(u?70:52)+15*Math.pow(a,1.6)+o*7;if(Math.abs(Ot.fov-S)>.03&&(Ot.fov+=(S-Ot.fov)*(n?wr(n,5):1),Ot.updateProjectionMatrix()),Lu.update(Ls,Di),!ee.air||ee.h<6?Kn.sombra(Di.clone().addScaledVector(s,-ee.h),s,Tr.set(0,0,1).applyQuaternion(Er).clone().addScaledVector(s,-Tr.dot(s)).normalize(),Math.max(0,ee.h-Mr)):Kn.sombra(Di,s,new I(0,0,1),9),Kn.paso(Qt?0:n,fn.domElement.height),hn){let y=t?1:0;qa.uniforms.amt.value=y*(Math.max(0,a-.45)*.8+o*.5),qa.uniforms.boost.value=y*o,qa.uniforms.time.value=Ls,hn.render(n)}else fn.render(Dr,Ot)}var Mv=new Wt;function Ka(){if(!at)return;let n=at.players[at.cur],e=(s,r)=>{let a=ot(s);a.textContent!==r&&(a.textContent=r)};e("#who",n.name),ot("#who").style.color=n.color,e("#best","Tu mejor "+un(n.best)),e("#rec",dn?"\u{1F3C6} "+un(dn.t):"\u{1F3C1} "+un(ss.t)),e("#time",un(Pe==="run"||Pe==="result"?ee.t:0)),e("#kmh",String(Math.round(ee.vel*3.6))),e("#mar",Pe==="run"&&ee.vel>2?ee.marcha+"\xAA":"N");let t=n.fuel/Et.fuel,i=ot("#fuelbar");i.style.transform=`scaleX(${t.toFixed(3)})`,i.style.background=t>.35?"linear-gradient(90deg,#1ed760,#8cff2e)":t>.15?"#ffc400":"#ff3b3b",e("#fuels",n.fuel.toFixed(1)+" s"),ot("#fuel").classList.toggle("low",Pe==="run"&&n.fuel<10)}function W0(){Pe==="run"&&!Qt?is({v:ee.vel,gas:mi.gas,marcha:ee.marcha,aire:ee.air,chirria:ee.chirria||0,raspa:ee.raspa,cambio:ee.cambio,turbo:ee.boostT,rpm:ee.rpm}):Pe==="count"&&!Qt?is({v:0,gas:mi.gas,marcha:1,aire:!1,chirria:0,raspa:0,parado:!0}):is(null)}var C0=0,bc=0,X0=!1,P0=0;function Zn(n){requestAnimationFrame(Zn);let e=Math.min(.1,(n-C0)/1e3||0);if(C0=n,!X0){if(xv(),dv(e),!Qt)for(bc+=e;bc>=Pi;)Ui.p.copy(jn.p),Ui.q.copy(jn.q),V0(Pi),cs(jn),bc-=Pi;if(Pe==="run"&&!Qt){let t=at.players[at.cur];t.fuel<10&&(P0-=e)<=0&&(Li(990,.08,"square",.12),P0=Math.max(.25,t.fuel/10))}W0(),at&&Ka(),Dc(Qt?0:e,Qt?1:bc/Pi),/[?&]diag/.test(location.search)&&(Zn.n=(Zn.n||0)+1,Zn.a=(Zn.a||0)+e,Zn.a>1&&(ot("#diag").textContent=Math.round(Zn.n/Zn.a)+" fps \xB7 calidad "+Nn+" \xB7 nitidez "+os.toFixed(2),Zn.n=Zn.a=0))}}Rr();Cr();requestAnimationFrame(Zn);window.__ca={get state(){return Pe},get G(){return at},get car(){return ee},get record(){return dn},get nivel(){return Nn},action:Ya,cfg:Et,inp:mi,scene:Dr,camera:Ot,renderer:fn,A:yu,stop(n=!0){X0=n},auto(n){Pu=n},quality(n){Et.quality=n,Rr()},manda(n){Object.assign(mi,n)},run(n,e=!0){let t=Math.round(n/Pi),i=Math.round(1/60/Pi);for(let s=0;s<t;s++)Ui.p.copy(jn.p),Ui.q.copy(jn.q),V0(Pi),cs(jn),s%i===0&&(Ps.t+=1/60,W0(),(t-s)/i<150&&Sv(1/60));at&&Ka(),e&&Dc(1/60)}};function Sv(n){let e=fn.render,t=hn;hn=null,fn.render=()=>{},Dc(n),fn.render=e,hn=t}})();
