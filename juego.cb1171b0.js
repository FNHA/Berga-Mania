(()=>{var Og=Object.defineProperty;var Hg=(n,e)=>{for(var t in e)Og(n,t,{get:e[t],enumerable:!0})};var Lp=0,Fh=1,Np=2;var rr=1,Fp=2,na=3,Fi=0,tn=1,Yt=2,ar=0,Bs=1,Ai=2,Ph=3,Uh=4,Pp=5;var or=100,Up=101,Op=102,Hp=103,Gp=104,kp=200,Qp=201,zp=202,Vp=203,Oh=204,Hh=205,Jp=206,Wp=207,Kp=208,Xp=209,qp=210,Yp=211,jp=212,Zp=213,$p=214,Il=0,Rl=1,Dl=2,Ms=3,Ll=4,Nl=5,Fl=6,Pl=7,Gh=0,em=1,tm=2,$n=0,kh=1,Qh=2,zh=3,Vh=4,Jh=5,Wh=6,Kh=7;var Xh=300,ss=301,Ts=302,io=303,so=304,Kr=1e3,Ti=1001,Ul=1002,Nt=1003,hc=1004;var qh=1005;var Ht=1006,nm=1007;var rs=1008;var Tn=1009,Yh=1010,jh=1011,ia=1012,dc=1013,xi=1014,Hn=1015,bn=1016,fc=1017,pc=1018,lr=1020,Zh=35902,ro=35899,$h=1021,ao=1022,Gn=1023,Ri=1026,Pi=1027,mc=1028,gc=1029,Is=1030,Ac=1031;var xc=1033,oo=33776,lo=33777,co=33778,uo=33779,vc=35840,Mc=35841,yc=35842,wc=35843,Cc=36196,bc=37492,_c=37496,Sc=37488,Ec=37489,ho=37490,Bc=37491,Tc=37808,Ic=37809,Rc=37810,Dc=37811,Lc=37812,Nc=37813,Fc=37814,Pc=37815,Uc=37816,Oc=37817,Hc=37818,Gc=37819,kc=37820,Qc=37821,zc=36492,Vc=36494,Jc=36495,Wc=36283,Kc=36284,fo=36285,Xc=36286;var Pa=2300,Ol=2301,Bl=2302,Eh=2303,Bh=2400,Th=2401,Ih=2402;var im=3200;var ed=0,sm=1,as="",rn="srgb",Ua="srgb-linear",Oa="linear",At="srgb";var Tl=7680;var rm=519,am=512,om=513,lm=514,td=515,cm=516,um=517,nd=518,id=519,sd=35044,sa=35048;var rd="300 es",jn=2e3,Xr=2001;function Gg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var kg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kg.Float16Array=Float16Array);function Qg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hm(){let n=Ha("canvas");return n.style.display="block",n}var Zf={},qr=null;function Ga(...n){let e="THREE."+n.shift();qr?qr("log",e,...n):console.log(e,...n)}function dm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=dm(n);let e="THREE."+n.shift();if(qr)qr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=dm(n);let e="THREE."+n.shift();if(qr)qr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ii(...n){let e=n.join(" ");e in Zf||(Zf[e]=!0,He(...n))}function fm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var pm={[Il]:Il,[Dl]:Fl,[Ll]:Ll,[Ms]:Nl,[Rl]:Rl,[Fl]:Dl,[Pl]:Pl,[Nl]:Ms},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nh=Math.PI/180,Hl=180/Math.PI;function cr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function zg(n,e){return(n%e+e)%e}function ih(n,e,t){return(1-t)*n+t*e}function qc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Yc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function gm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],m=r[a+1],A=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==m||u!==A){let p=l*h+c*m+u*A+d*x;p<0&&(h=-h,m=-m,A=-A,x=-x,p=-p);let f=1-o;if(p<.9995){let v=Math.acos(p),_=Math.sin(v);f=Math.sin(f*v)/_,o=Math.sin(o*v)/_,l=l*f+h*o,c=c*f+m*o,u=u*f+A*o,d=d*f+x*o}else{l=l*f+h*o,c=c*f+m*o,u=u*f+A*o,d=d*f+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],m=r[a+2],A=r[a+3];return e[t]=o*A+u*d+l*m-c*h,e[t+1]=l*A+u*h+c*d-o*m,e[t+2]=c*A+u*m+o*h-l*d,e[t+3]=u*A-o*d-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),m=l(s/2),A=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*m*A,this._y=c*m*d-h*u*A,this._z=c*u*A+h*m*d,this._w=c*u*d-h*m*A;break;case"YXZ":this._x=h*u*d+c*m*A,this._y=c*m*d-h*u*A,this._z=c*u*A-h*m*d,this._w=c*u*d+h*m*A;break;case"ZXY":this._x=h*u*d-c*m*A,this._y=c*m*d+h*u*A,this._z=c*u*A+h*m*d,this._w=c*u*d-h*m*A;break;case"ZYX":this._x=h*u*d-c*m*A,this._y=c*m*d+h*u*A,this._z=c*u*A-h*m*d,this._w=c*u*d+h*m*A;break;case"YZX":this._x=h*u*d+c*m*A,this._y=c*m*d+h*u*A,this._z=c*u*A-h*m*d,this._w=c*u*d-h*m*A;break;case"XZY":this._x=h*u*d-c*m*A,this._y=c*m*d-h*u*A,this._z=c*u*A+h*m*d,this._w=c*u*d+h*m*A;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sh.copy(this).projectOnVector(e),this.sub(sh)}reflect(e){return this.sub(sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sh=new H,$f=new qt,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],m=i[5],A=i[8],x=s[0],p=s[3],f=s[6],v=s[1],_=s[4],w=s[7],C=s[2],y=s[5],g=s[8];return r[0]=a*x+o*v+l*C,r[3]=a*p+o*_+l*y,r[6]=a*f+o*w+l*g,r[1]=c*x+u*v+d*C,r[4]=c*p+u*_+d*y,r[7]=c*f+u*w+d*g,r[2]=h*x+m*v+A*C,r[5]=h*p+m*_+A*y,r[8]=h*f+m*w+A*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,m=c*r-a*l,A=t*d+i*h+s*m;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/A;return e[0]=d*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rh.makeScale(e,t)),this}rotate(e){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rh.makeRotation(-e)),this}translate(e,t){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rh=new Ke,ep=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tp=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vg(){let n={enabled:!0,workingColorSpace:Ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?Oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ua]:{primaries:e,whitePoint:i,transfer:Oa,toXYZ:ep,fromXYZ:tp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:At,toXYZ:ep,fromXYZ:tp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var rt=Vg();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Dr,Gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Dr===void 0&&(Dr=Ha("canvas")),Dr.width=e.width,Dr.height=e.height;let s=Dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Dr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ha("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jg=0,Yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ah(s[a].image)):r.push(ah(s[a]))}else r=ah(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ah(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var Wg=0,oh=new H,wn=class n extends Di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=Ht,a=rs,o=Gn,l=Tn,c=n.DEFAULT_ANISOTROPY,u=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=cr(),this.name="",this.source=new Yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kr:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case Ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kr:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case Ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Xh;wn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],A=l[9],x=l[2],p=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(A-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(A+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,w=(m+1)/2,C=(f+1)/2,y=(u+h)/4,g=(d+x)/4,M=(A+p)/4;return _>w&&_>C?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=y/i,r=g/i):w>C?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=y/s,r=M/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=g/r,s=M/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-A)*(p-A)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-A)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends kl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ka=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,d,h,m,A,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,m,A,x,p)}set(e,t,i,s,r,a,o,l,c,u,d,h,m,A,x,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=m,f[7]=A,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Lr.setFromMatrixColumn(e,0).length(),r=1/Lr.setFromMatrixColumn(e,1).length(),a=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*d,A=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+A*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=A+m*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,m=l*d,A=c*u,x=c*d;t[0]=h+x*o,t[4]=A*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-A,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,m=l*d,A=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=A+m*o,t[1]=m+A*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,m=a*d,A=o*u,x=o*d;t[0]=l*u,t[4]=A*c-m,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=m*c-A,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,m=a*c,A=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=A*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+A,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,m=a*c,A=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=m*d-A,t[2]=A*d-m,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kg,e,Xg)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),gs.crossVectors(i,Pn),gs.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),gs.crossVectors(i,Pn)),gs.normalize(),Zo.crossVectors(Pn,gs),s[0]=gs.x,s[4]=Zo.x,s[8]=Pn.x,s[1]=gs.y,s[5]=Zo.y,s[9]=Pn.y,s[2]=gs.z,s[6]=Zo.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],m=i[13],A=i[2],x=i[6],p=i[10],f=i[14],v=i[3],_=i[7],w=i[11],C=i[15],y=s[0],g=s[4],M=s[8],T=s[12],B=s[1],D=s[5],U=s[9],b=s[13],I=s[2],N=s[6],F=s[10],P=s[14],k=s[3],L=s[7],V=s[11],ee=s[15];return r[0]=a*y+o*B+l*I+c*k,r[4]=a*g+o*D+l*N+c*L,r[8]=a*M+o*U+l*F+c*V,r[12]=a*T+o*b+l*P+c*ee,r[1]=u*y+d*B+h*I+m*k,r[5]=u*g+d*D+h*N+m*L,r[9]=u*M+d*U+h*F+m*V,r[13]=u*T+d*b+h*P+m*ee,r[2]=A*y+x*B+p*I+f*k,r[6]=A*g+x*D+p*N+f*L,r[10]=A*M+x*U+p*F+f*V,r[14]=A*T+x*b+p*P+f*ee,r[3]=v*y+_*B+w*I+C*k,r[7]=v*g+_*D+w*N+C*L,r[11]=v*M+_*U+w*F+C*V,r[15]=v*T+_*b+w*P+C*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],m=e[14],A=e[3],x=e[7],p=e[11],f=e[15],v=l*m-c*h,_=o*m-c*d,w=o*h-l*d,C=a*m-c*u,y=a*h-l*u,g=a*d-o*u;return t*(x*v-p*_+f*w)-i*(A*v-p*C+f*y)+s*(A*_-x*C+f*g)-r*(A*w-x*y+p*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],m=e[11],A=e[12],x=e[13],p=e[14],f=e[15],v=t*o-i*a,_=t*l-s*a,w=t*c-r*a,C=i*l-s*o,y=i*c-r*o,g=s*c-r*l,M=u*x-d*A,T=u*p-h*A,B=u*f-m*A,D=d*p-h*x,U=d*f-m*x,b=h*f-m*p,I=v*b-_*U+w*D+C*B-y*T+g*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return e[0]=(o*b-l*U+c*D)*N,e[1]=(s*U-i*b-r*D)*N,e[2]=(x*g-p*y+f*C)*N,e[3]=(h*y-d*g-m*C)*N,e[4]=(l*B-a*b-c*T)*N,e[5]=(t*b-s*B+r*T)*N,e[6]=(p*w-A*g-f*_)*N,e[7]=(u*g-h*w+m*_)*N,e[8]=(a*U-o*B+c*M)*N,e[9]=(i*B-t*U-r*M)*N,e[10]=(A*y-x*w+f*v)*N,e[11]=(d*w-u*y-m*v)*N,e[12]=(o*T-a*D-l*M)*N,e[13]=(t*D-i*T+s*M)*N,e[14]=(x*_-A*C-p*v)*N,e[15]=(u*C-d*_+h*v)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,m=r*u,A=r*d,x=a*u,p=a*d,f=o*d,v=l*c,_=l*u,w=l*d,C=i.x,y=i.y,g=i.z;return s[0]=(1-(x+f))*C,s[1]=(m+w)*C,s[2]=(A-_)*C,s[3]=0,s[4]=(m-w)*y,s[5]=(1-(h+f))*y,s[6]=(p+v)*y,s[7]=0,s[8]=(A+_)*g,s[9]=(p-v)*g,s[10]=(1-(h+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),l=Lr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,u=1/o,d=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,t.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=jn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s),A,x;if(l)A=r/(a-r),x=a*r/(a-r);else if(o===jn)A=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Xr)A=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=jn,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),m=-(i+s)/(i-s),A,x;if(l)A=1/(a-r),x=a/(a-r);else if(o===jn)A=-2/(a-r),x=-(a+r)/(a-r);else if(o===Xr)A=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=A,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Lr=new H,hi=new je,Kg=new H(0,0,0),Xg=new H(1,1,1),gs=new H,Zo=new H,Pn=new H,np=new je,ip=new qt,Zn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return np.makeRotationFromQuaternion(e),this.setFromRotationMatrix(np,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ip.setFromEuler(this),this.setFromQuaternion(ip,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qg=0,sp=new H,Nr=new qt,Xi=new je,$o=new H,Ta=new H,Yg=new H,jg=new qt,rp=new H(1,0,0),ap=new H(0,1,0),op=new H(0,0,1),lp={type:"added"},Zg={type:"removed"},Fr={type:"childadded",child:null},lh={type:"childremoved",child:null},ch=!0,uh=!0,Cn=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Zn,i=new qt,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Ke}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=ch,this.matrixWorldAutoUpdate=uh,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(rp,e)}rotateY(e){return this.rotateOnAxis(ap,e)}rotateZ(e){return this.rotateOnAxis(op,e)}translateOnAxis(e,t){return sp.copy(e).applyQuaternion(this.quaternion),this.position.add(sp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rp,e)}translateY(e){return this.translateOnAxis(ap,e)}translateZ(e){return this.translateOnAxis(op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$o.copy(e):$o.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ta,$o,this.up):Xi.lookAt($o,Ta,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(Xi),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lp),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zg),lh.child=e,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lp),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,Yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,jg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),m=a(e.animations),A=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),A.length>0&&(i.nodes=A)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ch}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ch=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh=e}};Cn.DEFAULT_UP=new H(0,1,0);var fn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$g={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),f=this._getHandJoint(c,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,A=.005;c.inputState.pinching&&h>m+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function hh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var _e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=zg(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=hh(a,r,e+1/3),this.g=hh(a,r,e),this.b=hh(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let i=Am[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return rt.workingToColorSpace(dn.copy(this),e),Math.round(at(dn.r*255,0,255))*65536+Math.round(at(dn.g*255,0,255))*256+Math.round(at(dn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(dn.copy(this),t);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=rn){rt.workingToColorSpace(dn.copy(this),e);let t=dn.r,i=dn.g,s=dn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Ys),di.s===0&&(di.h=Ys.h),Ys.s===0&&(Ys.h=di.h);let i=ih(di.h,Ys.h,t),s=ih(di.s,Ys.s,t),r=ih(di.l,Ys.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new _e;_e.NAMES=Am;var Li=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new H,qi=new H,dh=new H,Yi=new H,Pr=new H,Ur=new H,cp=new H,fh=new H,ph=new H,mh=new H,gh=new yt,Ah=new yt,xh=new yt,za=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){fi.subVectors(s,t),qi.subVectors(i,t),dh.subVectors(e,t);let a=fi.dot(fi),o=fi.dot(qi),l=fi.dot(dh),c=qi.dot(qi),u=qi.dot(dh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(c*l-o*u)*h,A=(a*u-o*l)*h;return r.set(1-m-A,A,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return gh.setScalar(0),Ah.setScalar(0),xh.setScalar(0),gh.fromBufferAttribute(e,t),Ah.fromBufferAttribute(e,i),xh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gh,r.x),a.addScaledVector(Ah,r.y),a.addScaledVector(xh,r.z),a}static isFrontFacing(e,t,i,s){return fi.subVectors(i,t),qi.subVectors(e,t),fi.cross(qi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),fi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Pr.subVectors(s,i),Ur.subVectors(r,i),fh.subVectors(e,i);let l=Pr.dot(fh),c=Ur.dot(fh);if(l<=0&&c<=0)return t.copy(i);ph.subVectors(e,s);let u=Pr.dot(ph),d=Ur.dot(ph);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Pr,a);mh.subVectors(e,r);let m=Pr.dot(mh),A=Ur.dot(mh);if(A>=0&&m<=A)return t.copy(r);let x=m*c-l*A;if(x<=0&&c>=0&&A<=0)return o=c/(c-A),t.copy(i).addScaledVector(Ur,o);let p=u*A-m*d;if(p<=0&&d-u>=0&&m-A>=0)return cp.subVectors(r,s),o=(d-u)/(d-u+(m-A)),t.copy(s).addScaledVector(cp,o);let f=1/(p+x+h);return a=x*f,o=h*f,t.copy(i).addScaledVector(Pr,a).addScaledVector(Ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ni=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),el.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),el.copy(i.boundingBox)),el.applyMatrix4(e.matrixWorld),this.union(el)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ia),tl.subVectors(this.max,Ia),Or.subVectors(e.a,Ia),Hr.subVectors(e.b,Ia),Gr.subVectors(e.c,Ia),!vh(eA,Or,Hr,Gr,tl)))return!1;As.subVectors(Hr,Or),xs.subVectors(Gr,Hr),js.subVectors(Or,Gr);let t=[0,-As.z,As.y,0,-xs.z,xs.y,0,-js.z,js.y,As.z,0,-As.x,xs.z,0,-xs.x,js.z,0,-js.x,-As.y,As.x,0,-xs.y,xs.x,0,-js.y,js.x,0];return vh(t,Or,Hr,Gr,tl)?(nl.crossVectors(As,xs),t=[nl.x,nl.y,nl.z],vh(t,Or,Hr,Gr,tl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new H,new H,new H,new H,new H,new H,new H,new H],pi=new H,el=new Ni,Or=new H,Hr=new H,Gr=new H,As=new H,xs=new H,js=new H,Ia=new H,tl=new H,nl=new H,Zs=new H,eA=[1,0,0,0,1,0,0,0,1];function vh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Zs.fromArray(n,r);let o=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),u=i.dot(Zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Wt=new H,il=new We,tA=0,dt=class extends Di{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tA++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sd,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?Yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)il.fromBufferAttribute(this,t),il.applyMatrix3(e),this.setXY(t,il.x,il.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gm(e,this.array)}};var Va=class extends dt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ja=class extends dt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends dt{constructor(e,t,i){super(new Float32Array(e),t,i)}},nA=new Ni,Ra=new H,Mh=new H,En=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):nA.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ra.subVectors(e,this.center);let t=Ra.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ra,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ra.copy(e.center).add(Mh)),this.expandByPoint(Ra.copy(e.center).sub(Mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},iA=0,Yn=new je,yh=new Cn,kr=new H,Un=new Ni,Da=new Ni,Ei=new H,sl=new H,rl=new H,gt=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iA++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gg(e)?Ja:Va)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return yh.lookAt(e),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(sl.addVectors(this.boundingBox.min,Un.min),rl.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(sl),this.boundingBox.expandByPoint(rl)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(sl.addVectors(Un.min,Da.min),rl.addVectors(Un.max,Da.max),Un.expandByPoint(sl),Un.expandByPoint(rl)):(Un.expandByPoint(Da.min),Un.expandByPoint(Da.max))}Un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ei.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ei));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ei.fromBufferAttribute(o,c),l&&(kr.fromBufferAttribute(e,c),Ei.add(kr)),s=Math.max(s,i.distanceToSquared(Ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new dt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new H,l[T]=new H;let u=new H,d=new H,h=new H,m=new We,A=new We,x=new We,p=new H,f=new H;function v(T,B,D){c[T]=c[B]=c[D]=1,u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,B),h.fromBufferAttribute(i,D),m.fromBufferAttribute(r,T),A.fromBufferAttribute(r,B),x.fromBufferAttribute(r,D),d.sub(u),h.sub(u),A.sub(m),x.sub(m);let U=1/(A.x*x.y-x.x*A.y);isFinite(U)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(h,-A.y).multiplyScalar(U),f.copy(h).multiplyScalar(A.x).addScaledVector(d,-x.x).multiplyScalar(U),o[T].add(p),o[B].add(p),o[D].add(p),l[T].add(f),l[B].add(f),l[D].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,B=_.length;T<B;++T){let D=_[T],U=D.start,b=D.count;for(let I=U,N=Math.min(e.count,U+b);I<N;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let w=new H,C=new H,y=new H,g=new H;function M(T){y.fromBufferAttribute(s,T),g.copy(y);let B=o[T];w.copy(B),w.sub(y.multiplyScalar(y.dot(B))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),C.crossVectors(g,B);let U=C.dot(l[T])<0?-1:1;a.setXYZW(T,w.x,w.y,w.z,U)}for(let T=0,B=i.count;T<B;++T)c[T]&&M(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,d=new H;if(e)for(let h=0,m=e.count;h<m;h+=3){let A=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,A),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,A),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(A,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ei.fromBufferAttribute(e,t),Ei.normalize(),e.setXYZ(t,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),m=0,A=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let f=0;f<u;f++)h[A++]=c[m++]}return new dt(h,u,d)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],m=e(h,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sd,this.updateRanges=[],this.version=0,this.uuid=cr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=up(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=up(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function up(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=cr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Mn=new H,ys=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Yc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gm(e,this.data.array)}},wh=new H,sA=new H,rA=new Ke,mi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wh.subVectors(i,t).cross(sA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||rA.getNormalMatrix(e),s=this.coplanarPoint(wh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},aA=0,es=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:aA++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=Bs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=Hh,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new We().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new H,Ch=new H,al=new H,ol=new H,$r=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ch.copy(e).add(t).multiplyScalar(.5),al.copy(t).sub(e).normalize(),ol.copy(this.origin).sub(Ch);let r=e.distanceTo(t)*.5,a=-this.direction.dot(al),o=ol.dot(this.direction),l=-ol.dot(al),c=ol.lengthSq(),u=Math.abs(1-a*a),d,h,m,A;if(u>0)if(d=a*l-o,h=a*o-l,A=r*u,d>=0)if(h>=-A)if(h<=A){let x=1/u;d*=x,h*=x,m=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h<=-A?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=A?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ch).addScaledVector(al,h),m}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,m=e.z-a.z,A=t.x-a.x,x=t.y-a.y,p=t.z-a.z,f=i.x-a.x,v=i.y-a.y,_=i.z-a.z,w=Math.abs(l),C=Math.abs(c),y=Math.abs(u),g,M,T,B,D,U,b,I,N,F,P,k;if(w>=C&&w>=y?(T=l,U=d,N=A,k=f,l>=0?(g=c,M=u,B=h,D=m,b=x,I=p,F=v,P=_):(g=u,M=c,B=m,D=h,b=p,I=x,F=_,P=v)):C>=y?(T=c,U=h,N=x,k=v,c>=0?(g=u,M=l,B=m,D=d,b=p,I=A,F=_,P=f):(g=l,M=u,B=d,D=m,b=A,I=p,F=f,P=_)):(T=u,U=m,N=p,k=_,u>=0?(g=l,M=c,B=d,D=h,b=A,I=x,F=f,P=v):(g=c,M=l,B=h,D=d,b=x,I=A,F=v,P=f)),T===0)return null;let L=g/T,V=M/T,ee=1/T,ie=B-L*U,Me=D-V*U,Q=b-L*N,J=I-V*N,Y=F-L*k,ae=P-V*k,Z=Y*J-ae*Q,se=ie*ae-Me*Y,ye=Q*Me-J*ie;if(s){if(Z<0||se<0||ye<0)return null}else if((Z<0||se<0||ye<0)&&(Z>0||se>0||ye>0))return null;let re=Z+se+ye;if(re===0)return null;let Ne=ee*(Z*U+se*N+ye*k);return(re>0?Ne<0:Ne>0)?null:this.at(Ne/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ws=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hp=new je,$s=new $r,ll=new En,dp=new H,cl=new H,ul=new H,hl=new H,fp=new H,pp=new H,mp=new H,dl=new We,fl=new We,pl=new We,bh=new yt,ml=new yt,gp=new H,gl=new H,lt=class extends Cn{constructor(e=new gt,t=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ml.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(bh.fromBufferAttribute(a[c],t),o?ml.addScaledVector(bh,d):ml.addScaledVector(bh.sub(i),d))}i.add(ml)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ll.copy(i.boundingSphere),ll.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(ll.containsPoint($s.origin)===!1&&($s.intersectSphere(ll,dp)===null||$s.origin.distanceToSquared(dp)>(e.far-e.near)**2))&&(hp.copy(r).invert(),$s.copy(e.ray).applyMatrix4(hp),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,x=h.length;A<x;A++){let p=h[A],f=a[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let w=v,C=_;w<C;w+=3){let y=o.getX(w),g=o.getX(w+1),M=o.getX(w+2);s=Al(this,f,e,i,c,u,d,y,g,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let A=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=A,f=x;p<f;p+=3){let v=o.getX(p),_=o.getX(p+1),w=o.getX(p+2);s=Al(this,a,e,i,c,u,d,v,_,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let A=0,x=h.length;A<x;A++){let p=h[A],f=a[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let w=v,C=_;w<C;w+=3){let y=w,g=w+1,M=w+2;s=Al(this,f,e,i,c,u,d,y,g,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let A=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=A,f=x;p<f;p+=3){let v=p,_=p+1,w=p+2;s=Al(this,a,e,i,c,u,d,v,_,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function oA(n,e,t,i,s,r,a,o){let l;if(e.side===tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Fi,o),l===null)return null;gl.copy(o),gl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(gl);return c<t.near||c>t.far?null:{distance:c,point:gl.clone(),object:n}}function Al(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,cl),n.getVertexAttribute("position",l,ul),n.getVertexAttribute("position",c,hl);let u=oA(n,e,t,i,cl,ul,hl,gp);if(u){let d=new H;za.getBarycoord(gp,cl,ul,hl,d),s&&(n.getVertexAttribute("uv",o,dl),n.getVertexAttribute("uv",l,fl),n.getVertexAttribute("uv",c,pl),u.uv=new We().addScaledVector(dl,d.x).addScaledVector(fl,d.y).addScaledVector(pl,d.z)),r&&(n.getVertexAttribute("uv1",o,dl),n.getVertexAttribute("uv1",l,fl),n.getVertexAttribute("uv1",c,pl),u.uv1=new We().addScaledVector(dl,d.x).addScaledVector(fl,d.y).addScaledVector(pl,d.z)),a&&(n.getVertexAttribute("normal",o,fp),n.getVertexAttribute("normal",l,pp),n.getVertexAttribute("normal",c,mp),u.normal=new H().addScaledVector(fp,d.x).addScaledVector(pp,d.y).addScaledVector(mp,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new H,materialIndex:0};za.getNormal(cl,ul,hl,h.normal),u.face=h,u.barycoord=d}return u}var Wa=class extends wn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Nt,u=Nt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class extends dt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new je,Ap=new je,xl=[],xp=new Ni,lA=new je,La=new lt,Na=new En,tr=class extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,lA)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qr),xp.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(xp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qr),Na.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(i),e.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),Ap.multiplyMatrices(i,Qr),La.matrixWorld=Ap,La.raycast(e,xl);for(let a=0,o=xl.length;a<o;a++){let l=xl[a];l.instanceId=r,l.object=this,t.push(l)}xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(s*this.count),s,this.count,mc,Hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},er=new En,cA=new We(.5,.5),vl=new H,Cs=class{constructor(e=new mi,t=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],m=r[7],A=r[8],x=r[9],p=r[10],f=r[11],v=r[12],_=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-a,m-u,f-A,C-v).normalize(),s[1].setComponents(c+a,m+u,f+A,C+v).normalize(),s[2].setComponents(c+o,m+d,f+x,C+_).normalize(),s[3].setComponents(c-o,m-d,f-x,C-_).normalize(),i)s[4].setComponents(l,h,p,w).normalize(),s[5].setComponents(c-l,m-h,f-p,C-w).normalize();else if(s[4].setComponents(c-l,m-h,f-p,C-w).normalize(),t===jn)s[5].setComponents(c+l,m+h,f+p,C+w).normalize();else if(t===Xr)s[5].setComponents(l,h,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=cA.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(vl.x=s.normal.x>0?e.max.x:e.min.x,vl.y=s.normal.y>0?e.max.y:e.min.y,vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vp=new je,zl=class n{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Cs),i[s].setFromProjectionMatrix(vp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ea=class extends es{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vl=new H,Jl=new H,Mp=new je,Fa=new $r,Ml=new En,_h=new H,yp=new H,Wl=class extends Cn{constructor(e=new gt,t=new ea){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Vl.fromBufferAttribute(t,s-1),Jl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Vl.distanceTo(Jl);e.setAttribute("lineDistance",new ut(i,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,e.ray.intersectsSphere(Ml)===!1)return;Mp.copy(s).invert(),Fa.copy(e.ray).applyMatrix4(Mp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let m=Math.max(0,a.start),A=Math.min(u.count,a.start+a.count);for(let x=m,p=A-1;x<p;x+=c){let f=u.getX(x),v=u.getX(x+1),_=yl(this,e,Fa,l,f,v,x);_&&t.push(_)}if(this.isLineLoop){let x=u.getX(A-1),p=u.getX(m),f=yl(this,e,Fa,l,x,p,A-1);f&&t.push(f)}}else{let m=Math.max(0,a.start),A=Math.min(h.count,a.start+a.count);for(let x=m,p=A-1;x<p;x+=c){let f=yl(this,e,Fa,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=yl(this,e,Fa,l,A-1,m,A-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Vl.fromBufferAttribute(o,s),Jl.fromBufferAttribute(o,r),t.distanceSqToSegment(Vl,Jl,_h,yp)>i)return;_h.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(_h);if(!(c<e.near||c>e.far))return{distance:c,point:yp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var wp=new H,Cp=new H,Ka=class extends Wl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)wp.fromBufferAttribute(t,s),Cp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+wp.distanceTo(Cp);e.setAttribute("lineDistance",new ut(i,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kl=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bp=new je,Rh=new $r,wl=new En,Cl=new H,Xa=class extends Cn{constructor(e=new gt,t=new Kl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,e.ray.intersectsSphere(wl)===!1)return;bp.copy(s).invert(),Rh.copy(e.ray).applyMatrix4(bp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let A=h,x=m;A<x;A++){let p=c.getX(A);Cl.fromBufferAttribute(d,p),_p(Cl,p,l,s,e,t,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let A=h,x=m;A<x;A++)Cl.fromBufferAttribute(d,A),_p(Cl,A,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _p(n,e,t,i,s,r,a){let o=Rh.distanceSqToPoint(n);if(o<t){let l=new H;Rh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qa=class extends wn{constructor(e=[],t=ss,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nr=class extends wn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends wn{constructor(e,t,i=xi,s,r,a,o=Nt,l=Nt,c,u=Ri,d=1){if(u!==Ri&&u!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ya=class extends ns{constructor(e,t=xi,i=ss,s,r,a=Nt,o=Nt,l,c=Ri){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ja=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gi=class n extends gt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,m=0;A("z","y","x",-1,-1,i,t,e,a,r,0),A("z","y","x",1,-1,i,t,-e,a,r,1),A("x","z","y",1,1,e,i,t,s,a,2),A("x","z","y",1,-1,e,i,-t,s,a,3),A("x","y","z",1,-1,e,t,i,s,r,4),A("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2));function A(x,p,f,v,_,w,C,y,g,M,T){let B=w/g,D=C/M,U=w/2,b=C/2,I=y/2,N=g+1,F=M+1,P=0,k=0,L=new H;for(let V=0;V<F;V++){let ee=V*D-b;for(let ie=0;ie<N;ie++){let Me=ie*B-U;L[x]=Me*v,L[p]=ee*_,L[f]=I,c.push(L.x,L.y,L.z),L[x]=0,L[p]=0,L[f]=y>0?1:-1,u.push(L.x,L.y,L.z),d.push(ie/g),d.push(1-V/M),P+=1}}for(let V=0;V<M;V++)for(let ee=0;ee<g;ee++){let ie=h+ee+N*V,Me=h+ee+N*(V+1),Q=h+(ee+1)+N*(V+1),J=h+(ee+1)+N*V;l.push(ie,Me,J),l.push(Me,Q,J),k+=6}o.addGroup(m,k,T),m+=k,h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Za=class n extends gt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,m=2*d+h,A=i*2+r,x=s+1,p=new H,f=new H;for(let v=0;v<=A;v++){let _=0,w=0,C=0,y=0;if(v<=i){let T=v/i,B=T*Math.PI/2;w=-u-e*Math.cos(B),C=e*Math.sin(B),y=-e*Math.cos(B),_=T*d}else if(v<=i+r){let T=(v-i)/r;w=-u+T*t,C=e,y=0,_=d+T*h}else{let T=(v-i-r)/i,B=T*Math.PI/2;w=u+e*Math.sin(B),C=e*Math.cos(B),y=e*Math.sin(B),_=d+h+T*d}let g=Math.max(0,Math.min(1,_/m)),M=0;v===0?M=-.5/s:v===A&&(M=.5/s);for(let T=0;T<=s;T++){let B=T/s,D=B*Math.PI*2,U=Math.sin(D),b=Math.cos(D);f.x=-C*b,f.y=w,f.z=C*U,o.push(f.x,f.y,f.z),p.set(-C*b,y,C*U),p.normalize(),l.push(p.x,p.y,p.z),c.push(B+M,g)}if(v>0){let T=(v-1)*x;for(let B=0;B<s;B++){let D=T+B,U=T+B+1,b=v*x+B,I=v*x+B+1;a.push(D,U,b),a.push(U,I,b)}}}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Bn=class n extends gt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],m=[],A=0,x=[],p=i/2,f=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(m,2));function v(){let w=new H,C=new H,y=0,g=(t-e)/i;for(let M=0;M<=r;M++){let T=[],B=M/r,D=B*(t-e)+e;for(let U=0;U<=s;U++){let b=U/s,I=b*l+o,N=Math.sin(I),F=Math.cos(I);C.x=D*N,C.y=-B*i+p,C.z=D*F,d.push(C.x,C.y,C.z),w.set(N,g,F).normalize(),h.push(w.x,w.y,w.z),m.push(b,1-B),T.push(A++)}x.push(T)}for(let M=0;M<s;M++)for(let T=0;T<r;T++){let B=x[T][M],D=x[T+1][M],U=x[T+1][M+1],b=x[T][M+1];(e>0||T!==0)&&(u.push(B,D,b),y+=3),(t>0||T!==r-1)&&(u.push(D,U,b),y+=3)}c.addGroup(f,y,0),f+=y}function _(w){let C=A,y=new We,g=new H,M=0,T=w===!0?e:t,B=w===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,p*B,0),h.push(0,B,0),m.push(.5,.5),A++;let D=A;for(let U=0;U<=s;U++){let I=U/s*l+o,N=Math.cos(I),F=Math.sin(I);g.x=T*F,g.y=p*B,g.z=T*N,d.push(g.x,g.y,g.z),h.push(0,B,0),y.x=N*.5+.5,y.y=F*.5*B+.5,m.push(y.x,y.y),A++}for(let U=0;U<s;U++){let b=C+U,I=D+U;w===!0?u.push(I,I+1,b):u.push(I+1,I,b),M+=3}c.addGroup(f,M,w===!0?1:2),f+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ir=class n extends Bn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xl=class n extends gt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new H,w=new H,C=new H;for(let y=0;y<t.length;y+=3)m(t[y+0],_),m(t[y+1],w),m(t[y+2],C),l(_,w,C,v)}function l(v,_,w,C){let y=C+1,g=[];for(let M=0;M<=y;M++){g[M]=[];let T=v.clone().lerp(w,M/y),B=_.clone().lerp(w,M/y),D=y-M;for(let U=0;U<=D;U++)U===0&&M===y?g[M][U]=T:g[M][U]=T.clone().lerp(B,U/D)}for(let M=0;M<y;M++)for(let T=0;T<2*(y-M)-1;T++){let B=Math.floor(T/2);T%2===0?(h(g[M][B+1]),h(g[M+1][B]),h(g[M][B])):(h(g[M][B+1]),h(g[M+1][B+1]),h(g[M+1][B]))}}function c(v){let _=new H;for(let w=0;w<r.length;w+=3)_.x=r[w+0],_.y=r[w+1],_.z=r[w+2],_.normalize().multiplyScalar(v),r[w+0]=_.x,r[w+1]=_.y,r[w+2]=_.z}function u(){let v=new H;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let w=p(v)/2/Math.PI+.5,C=f(v)/Math.PI+.5;a.push(w,1-C)}A(),d()}function d(){for(let v=0;v<a.length;v+=6){let _=a[v+0],w=a[v+2],C=a[v+4],y=Math.max(_,w,C),g=Math.min(_,w,C);y>.9&&g<.1&&(_<.2&&(a[v+0]+=1),w<.2&&(a[v+2]+=1),C<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function m(v,_){let w=v*3;_.x=e[w+0],_.y=e[w+1],_.z=e[w+2]}function A(){let v=new H,_=new H,w=new H,C=new H,y=new We,g=new We,M=new We;for(let T=0,B=0;T<r.length;T+=9,B+=6){v.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),w.set(r[T+6],r[T+7],r[T+8]),y.set(a[B+0],a[B+1]),g.set(a[B+2],a[B+3]),M.set(a[B+4],a[B+5]),C.copy(v).add(_).add(w).divideScalar(3);let D=p(C);x(y,B+0,v,D),x(g,B+2,_,D),x(M,B+4,w,D)}}function x(v,_,w,C){C<0&&v.x===1&&(a[_]=v.x-1),w.x===0&&w.z===0&&(a[_]=C/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var $a=class n extends Xl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var an=class n extends gt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,m=[],A=[],x=[],p=[];for(let f=0;f<u;f++){let v=f*h-a;for(let _=0;_<c;_++){let w=_*d-r;A.push(w,-v,0),x.push(0,0,1),p.push(_/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){let _=v+c*f,w=v+c*(f+1),C=v+1+c*(f+1),y=v+1+c*f;m.push(_,w,y),m.push(w,C,y)}this.setIndex(m),this.setAttribute("position",new ut(A,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var eo=class n extends gt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new H,h=new H,m=[],A=[],x=[],p=[];for(let f=0;f<=i;f++){let v=[],_=f/i,w=a+_*o,C=e*Math.cos(w),y=Math.sqrt(e*e-C*C),g=0;f===0&&a===0?g=.5/t:f===i&&l===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let T=M/t,B=s+T*r;d.x=-y*Math.cos(B),d.y=C,d.z=y*Math.sin(B),A.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),p.push(T+g,1-_),v.push(c++)}u.push(v)}for(let f=0;f<i;f++)for(let v=0;v<t;v++){let _=u[f][v+1],w=u[f][v],C=u[f+1][v],y=u[f+1][v+1];(f!==0||a>0)&&m.push(_,w,y),(f!==i-1||l<Math.PI)&&m.push(w,C,y)}this.setIndex(m),this.setAttribute("position",new ut(A,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ta=class n extends gt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new H,m=new H,A=new H;for(let x=0;x<=i;x++){let p=a+x/i*o;for(let f=0;f<=s;f++){let v=f/s*r;m.x=(e+t*Math.cos(p))*Math.cos(v),m.y=(e+t*Math.cos(p))*Math.sin(v),m.z=t*Math.sin(p),c.push(m.x,m.y,m.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),A.subVectors(m,h).normalize(),u.push(A.x,A.y,A.z),d.push(f/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let f=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,_=(s+1)*(x-1)+p,w=(s+1)*x+p;l.push(f,v,w),l.push(v,_,w)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Sp(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Sp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function Sp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function uA(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ad(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var xm={clone:ur,merge:pn},hA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hA,this.fragmentShader=dA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=uA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new _e().setHex(s.value);break;case"v2":this.uniforms[i].value=new We().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new je().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ql=class extends It{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Yl=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function bl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var bs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zl=class extends bs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Th:r=e,o=2*t-i;break;case Ih:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:a=e,l=2*i-t;break;case Ih:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,A=(i-t)/(s-t),x=A*A,p=x*A,f=-h*p+2*h*x-h*A,v=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*A+1,_=(-1-m)*p+(1.5+m)*x+.5*A,w=m*p-m*x;for(let C=0;C!==o;++C)r[C]=f*a[u+C]+v*a[c+C]+_*a[l+C]+w*a[d+C];return r}},$l=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},ec=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tc=class extends bs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let A=(i-t)/(s-t),x=1-A;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*A;return r}let h=o*2,m=e-1;for(let A=0;A!==o;++A){let x=a[c+A],p=a[l+A],f=m*h+A*2,v=d[f],_=d[f+1],w=e*h+A*2,C=u[w],y=u[w+1],g=pA(i,t,v,C,s);r[A]=vm(g,x,_,y,p)}return r}};function vm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function fA(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function pA(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=vm(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=fA(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var On=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zr(t,this.TimeBufferType),this.values=zr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zr(e.times,Array),values:zr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),bl(e.settings)&&(i.settings={inTangents:zr(e.settings.inTangents,Array),outTangents:zr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case Ol:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth;break;case Eh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Bl;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;bl(this.settings)&&(Ep(this.settings.inTangents,e),Ep(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;bl(this.settings)&&(Bp(this.settings.inTangents,e),Bp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Qg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,h=d-i,m=d+i;for(let A=0;A!==i;++A){let x=t[d+A];if(x!==t[h+A]||x!==t[m+A]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let m=0;m!==i;++m)t[h+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,bl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ep(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Bp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Ol;var _s=class extends On{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Pa;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};nc.prototype.ValueTypeName="color";var ic=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};ic.prototype.ValueTypeName="number";var sc=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)qt.slerpFlat(r,0,a,c-o,a,c,l);return r}},to=class extends On{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends On{constructor(e,t,i){super(e,t,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Pa;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};rc.prototype.ValueTypeName="vector";var ac=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let m=c[d],A=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mm=new ac,oc=class{constructor(e){this.manager=e!==void 0?e:Mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var lc=class extends Cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Sh=new je,Tp=new H,Ip=new H,cc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tp),Ip.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ip),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Xr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_l=new H,Sl=new qt,Bi=new H,is=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_l,Sl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,Sl,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(_l,Sl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,Sl,Bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vs=new H,Rp=new We,Dp=new We,yn=class extends is{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hl*2*Math.atan(Math.tan(nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,Rp,Dp),t.subVectors(Dp,Rp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var sr=class extends is{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dh=class extends cc{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends lc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vr=-90,Jr=1,Es=class extends Cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Vr,Jr,e,t);s.layers=this.layers,this.add(s);let r=new yn(Vr,Jr,e,t);r.layers=this.layers,this.add(r);let a=new yn(Vr,Jr,e,t);a.layers=this.layers,this.add(a);let o=new yn(Vr,Jr,e,t);o.layers=this.layers,this.add(o);let l=new yn(Vr,Jr,e,t);l.layers=this.layers,this.add(l);let c=new yn(Vr,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=A,i.texture.needsPMREMUpdate=!0}},uc=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var od="\\[\\]\\.:\\/",mA=new RegExp("["+od+"]","g"),ld="[^"+od+"]",gA="[^"+od.replace("\\.","")+"]",AA=/((?:WC+[\/:])*)/.source.replace("WC",ld),xA=/(WCOD+)?/.source.replace("WCOD",gA),vA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ld),MA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ld),yA=new RegExp("^"+AA+xA+vA+MA+"$"),wA=["material","materials","bones","map"],El=["__proto__","constructor","prototype"],Lh=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mA,"")}static parseTrackName(e){let t=yA.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);wA.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(El.includes(i)||El.includes(t.objectIndex)||El.includes(s)||El.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Lh;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qw=new Float32Array(1);var Nh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function cd(n,e,t,i){let s=CA(i);switch(t){case $h:return n*e;case mc:return n*e/s.components*s.byteLength;case gc:return n*e/s.components*s.byteLength;case Is:return n*e*2/s.components*s.byteLength;case Ac:return n*e*2/s.components*s.byteLength;case ao:return n*e*3/s.components*s.byteLength;case Gn:return n*e*4/s.components*s.byteLength;case xc:return n*e*4/s.components*s.byteLength;case oo:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case co:case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:case wc:return Math.max(n,16)*Math.max(e,8)/4;case vc:case yc:return Math.max(n,8)*Math.max(e,8)/2;case Cc:case bc:case Sc:case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _c:case ho:case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zc:case Vc:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wc:case Kc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fo:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function CA(n){switch(n){case Tn:case Yh:return{byteLength:1,components:1};case ia:case jh:case bn:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case xi:case dc:case Hn:return{byteLength:4,components:1};case Zh:case ro:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _A(n){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,u,d),l.onUploadCallback();let A;if(u instanceof Float32Array)A=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)A=n.HALF_FLOAT;else if(u instanceof Uint16Array)A=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)A=n.SHORT;else if(u instanceof Uint32Array)A=n.UNSIGNED_INT;else if(u instanceof Int32Array)A=n.INT;else if(u instanceof Int8Array)A=n.BYTE;else if(u instanceof Uint8Array)A=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)A=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:A,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let m=0;for(let A=1;A<h.length;A++){let x=h[m],p=h[A];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++m,h[m]=p)}h.length=m+1;for(let A=0,x=h.length;A<x;A++){let p=h[A];n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var SA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,EA=`#ifdef USE_ALPHAHASH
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
#endif`,BA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,IA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,RA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,DA=`#ifdef USE_AOMAP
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
#endif`,LA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NA=`#ifdef USE_BATCHING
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
#endif`,FA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,PA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,UA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,OA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,HA=`#ifdef USE_IRIDESCENCE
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
#endif`,GA=`#ifdef USE_BUMPMAP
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
#endif`,kA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,VA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,WA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,KA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,XA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qA=`#define PI 3.141592653589793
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
} // validated`,YA=`vec3 transformedNormal = objectNormal;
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
#endif`,jA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ZA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$A=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ax=`#ifdef USE_ANISOTROPY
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
#endif`,xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wx=`PhysicalMaterial material;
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
#endif`,Cx=`uniform sampler2D dfgLUT;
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
}`,bx=`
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,Px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xx=`#ifdef USE_NORMALMAP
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
#endif`,qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ev=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uv=`float getShadowMask() {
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
}`,hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dv=`#ifdef USE_SKINNING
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
#endif`,fv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sv=`uniform sampler2D t2D;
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`uniform float backgroundBlurriness;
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`#include <common>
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
}`,Dv=`#if DEPTH_PACKING == 3200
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
}`,Lv=`#define DISTANCE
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
}`,Nv=`#define DISTANCE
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Gv=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,Qv=`#define LAMBERT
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
}`,zv=`#define MATCAP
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
}`,Vv=`#define MATCAP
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
}`,Jv=`#define NORMAL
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
}`,Wv=`#define NORMAL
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
}`,Kv=`#define PHONG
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
}`,Xv=`#define PHONG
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define STANDARD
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
}`,jv=`#define TOON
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
}`,Zv=`#define TOON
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
}`,$v=`uniform float size;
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
}`,e1=`uniform vec3 diffuse;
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
}`,t1=`#include <common>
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
}`,n1=`uniform vec3 color;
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
}`,i1=`uniform float rotation;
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
}`,s1=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:SA,alphahash_pars_fragment:EA,alphamap_fragment:BA,alphamap_pars_fragment:TA,alphatest_fragment:IA,alphatest_pars_fragment:RA,aomap_fragment:DA,aomap_pars_fragment:LA,batching_pars_vertex:NA,batching_vertex:FA,begin_vertex:PA,beginnormal_vertex:UA,bsdfs:OA,iridescence_fragment:HA,bumpmap_pars_fragment:GA,clipping_planes_fragment:kA,clipping_planes_pars_fragment:QA,clipping_planes_pars_vertex:zA,clipping_planes_vertex:VA,color_fragment:JA,color_pars_fragment:WA,color_pars_vertex:KA,color_vertex:XA,common:qA,defaultnormal_vertex:YA,displacementmap_pars_vertex:jA,displacementmap_vertex:ZA,emissivemap_fragment:$A,emissivemap_pars_fragment:ex,colorspace_fragment:tx,colorspace_pars_fragment:nx,envmap_fragment:ix,envmap_common_pars_fragment:sx,envmap_pars_fragment:rx,envmap_pars_vertex:ax,envmap_physical_pars_fragment:Ax,envmap_vertex:ox,fog_vertex:lx,fog_pars_vertex:cx,fog_fragment:ux,fog_pars_fragment:hx,gradientmap_pars_fragment:dx,lightmap_pars_fragment:fx,lights_lambert_fragment:px,lights_lambert_pars_fragment:mx,lights_pars_begin:gx,lights_toon_fragment:xx,lights_toon_pars_fragment:vx,lights_phong_fragment:Mx,lights_phong_pars_fragment:yx,lights_physical_fragment:wx,lights_physical_pars_fragment:Cx,lights_fragment_begin:bx,lights_fragment_maps:_x,lights_fragment_end:Sx,lightprobes_pars_fragment:Ex,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Rx,map_fragment:Dx,map_pars_fragment:Lx,map_particle_fragment:Nx,map_particle_pars_fragment:Fx,metalnessmap_fragment:Px,metalnessmap_pars_fragment:Ux,morphinstance_vertex:Ox,morphcolor_vertex:Hx,morphnormal_vertex:Gx,morphtarget_pars_vertex:kx,morphtarget_vertex:Qx,normal_fragment_begin:zx,normal_fragment_maps:Vx,normal_pars_fragment:Jx,normal_pars_vertex:Wx,normal_vertex:Kx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Zx,opaque_fragment:$x,packing:ev,premultiplied_alpha_fragment:tv,project_vertex:nv,dithering_fragment:iv,dithering_pars_fragment:sv,roughnessmap_fragment:rv,roughnessmap_pars_fragment:av,shadowmap_pars_fragment:ov,shadowmap_pars_vertex:lv,shadowmap_vertex:cv,shadowmask_pars_fragment:uv,skinbase_vertex:hv,skinning_pars_vertex:dv,skinning_vertex:fv,skinnormal_vertex:pv,specularmap_fragment:mv,specularmap_pars_fragment:gv,tonemapping_fragment:Av,tonemapping_pars_fragment:xv,transmission_fragment:vv,transmission_pars_fragment:Mv,uv_pars_fragment:yv,uv_pars_vertex:wv,uv_vertex:Cv,worldpos_vertex:bv,background_vert:_v,background_frag:Sv,backgroundCube_vert:Ev,backgroundCube_frag:Bv,cube_vert:Tv,cube_frag:Iv,depth_vert:Rv,depth_frag:Dv,distance_vert:Lv,distance_frag:Nv,equirect_vert:Fv,equirect_frag:Pv,linedashed_vert:Uv,linedashed_frag:Ov,meshbasic_vert:Hv,meshbasic_frag:Gv,meshlambert_vert:kv,meshlambert_frag:Qv,meshmatcap_vert:zv,meshmatcap_frag:Vv,meshnormal_vert:Jv,meshnormal_frag:Wv,meshphong_vert:Kv,meshphong_frag:Xv,meshphysical_vert:qv,meshphysical_frag:Yv,meshtoon_vert:jv,meshtoon_frag:Zv,points_vert:$v,points_frag:e1,shadow_vert:t1,shadow_frag:n1,sprite_vert:i1,sprite_frag:s1},hr=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gi(5,5,5),r=new It({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:ar});r.uniforms.tEquirect.value=t;let a=new lt(s,r),o=t.minFilter;return t.minFilter===rs&&(t.minFilter=Ht),new Es(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},$c=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Es(1,10,null),this._boxMesh=new lt(new gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ss||e.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=wm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ym(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function eu(n,e,t){return new hr(n,{minFilter:rs,generateMipmaps:e,type:bn,colorSpace:Ua,depthBuffer:t})}function aa(n,e,t){return new It({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:tn,blending:ar,depthTest:!1,depthWrite:!1})}function ym(n){return aa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wm(n){return aa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r1=256,Cm=256,a1=512,dd=class{constructor(e){this._cubeMapGenerator=new $c(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qc(6/r),16),r1),o=Math.min(2*a,Cm),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=eu(a,!1,!1),i.texture.minFilter=Ht);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=o1());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ss||e.mapping===Ts?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(qc(s),Cm),a1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function o1(){return aa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Oi={basic:{uniforms:pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:pn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:pn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new _e(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:pn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:pn([be.points,be.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:pn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:pn([be.common,be.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:pn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:pn([be.sprite,be.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:pn([be.common,be.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:pn([be.lights,be.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Oi.physical={uniforms:pn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var jc={r:0,b:0,g:0},l1=new je,zm=new Ke;zm.set(-1,0,0,0,1,0,0,0,1);function c1(n,e,t,i,s,r){let a=new _e(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,m=new WeakMap,A=null;function x(C){let y=C.isScene===!0?C.background:null;if(y&&y.isTexture){let g=y.mapping;(g===ss||g===Ts||g===io||g===so)&&C.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(C):y=e.get(y)}return y}function p(C){let y=C.background,g=m.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(C,g));let M=C.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==M){let T=y.image;if(!(T&&(y.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;A===null&&(A=new dd(n)),g.renderTarget=A.fromTexture(y,M,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function f(C){let y=!1,g=x(C);g===null?_(a,o):g&&g.isColor&&(_(g,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(C,y){let g=x(y);g&&g.isCubeTexture?(c===void 0&&(c=new lt(new gi(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:ur(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l1.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zm),c.material.toneMapped=rt.getTransfer(g.colorSpace)!==At,(u!==g||d!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new lt(new an(2,2),new It({name:"BackgroundMaterial",uniforms:ur(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=rt.getTransfer(g.colorSpace)!==At,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function _(C,y){C.getRGB(jc,ad(n)),t.buffers.color.setClear(jc.r,jc.g,jc.b,y,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,A!==null&&(A.dispose(),A=null)}return{getClearColor:function(){return a},setClearColor:function(C,y=1){a.set(C),o=y,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,_(a,o)},render:f,addToRenderList:v,dispose:w}}function u1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(D,U,b,I,N){let F=!1,P=d(D,I,b,U);r!==P&&(r=P,c(r.object)),F=m(D,I,b,N),F&&A(D,I,b,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,w(D,U,b,I),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function d(D,U,b,I){let N=I.wireframe===!0,F=i[U.id];F===void 0&&(F={},i[U.id]=F);let P=D.isInstancedMesh===!0?D.id:0,k=F[P];k===void 0&&(k={},F[P]=k);let L=k[b.id];L===void 0&&(L={},k[b.id]=L);let V=L[N];return V===void 0&&(V=h(l()),L[N]=V),V}function h(D){let U=[],b=[],I=[];for(let N=0;N<t;N++)U[N]=0,b[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:b,attributeDivisors:I,object:D,attributes:{},index:null}}function m(D,U,b,I){let N=r.attributes,F=U.attributes,P=0,k=b.getAttributes();for(let L in k)if(k[L].location>=0){let ee=N[L],ie=F[L];if(ie===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor)),ee===void 0||ee.attribute!==ie||ie&&ee.data!==ie.data)return!0;P++}return r.attributesNum!==P||r.index!==I}function A(D,U,b,I){let N={},F=U.attributes,P=0,k=b.getAttributes();for(let L in k)if(k[L].location>=0){let ee=F[L];ee===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor));let ie={};ie.attribute=ee,ee&&ee.data&&(ie.data=ee.data),N[L]=ie,P++}r.attributes=N,r.attributesNum=P,r.index=I}function x(){let D=r.newAttributes;for(let U=0,b=D.length;U<b;U++)D[U]=0}function p(D){f(D,0)}function f(D,U){let b=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;b[D]=1,I[D]===0&&(n.enableVertexAttribArray(D),I[D]=1),N[D]!==U&&(n.vertexAttribDivisor(D,U),N[D]=U)}function v(){let D=r.newAttributes,U=r.enabledAttributes;for(let b=0,I=U.length;b<I;b++)U[b]!==D[b]&&(n.disableVertexAttribArray(b),U[b]=0)}function _(D,U,b,I,N,F,P){P===!0?n.vertexAttribIPointer(D,U,b,N,F):n.vertexAttribPointer(D,U,b,I,N,F)}function w(D,U,b,I){x();let N=I.attributes,F=b.getAttributes(),P=U.defaultAttributeValues;for(let k in F){let L=F[k];if(L.location>=0){let V=N[k];if(V===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),V!==void 0){let ee=V.normalized,ie=V.itemSize,Me=e.get(V);if(Me===void 0)continue;let Q=Me.buffer,J=Me.type,Y=Me.bytesPerElement,ae=J===n.INT||J===n.UNSIGNED_INT||V.gpuType===dc;if(V.isInterleavedBufferAttribute){let Z=V.data,se=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,ye=V.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let re=0;re<L.locationSize;re++)f(L.location+re,Z.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let re=0;re<L.locationSize;re++)p(L.location+re);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let re=0;re<L.locationSize;re++)_(L.location+re,ie/L.locationSize,J,ee,se*Y,(ye+ie/L.locationSize*re)*Y,ae)}else{if(V.isInstancedBufferAttribute){for(let Z=0;Z<L.locationSize;Z++)f(L.location+Z,V.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Z=0;Z<L.locationSize;Z++)p(L.location+Z);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Z=0;Z<L.locationSize;Z++)_(L.location+Z,ie/L.locationSize,J,ee,ie*Y,ie/L.locationSize*Z*Y,ae)}}else if(P!==void 0){let ee=P[k];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(L.location,ee);break;case 3:n.vertexAttrib3fv(L.location,ee);break;case 4:n.vertexAttrib4fv(L.location,ee);break;default:n.vertexAttrib1fv(L.location,ee)}}}}v()}function C(){T();for(let D in i){let U=i[D];for(let b in U){let I=U[b];for(let N in I){let F=I[N];for(let P in F)u(F[P].object),delete F[P];delete I[N]}}delete i[D]}}function y(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let b in U){let I=U[b];for(let N in I){let F=I[N];for(let P in F)u(F[P].object),delete F[P];delete I[N]}}delete i[D.id]}function g(D){for(let U in i){let b=i[U];for(let I in b){let N=b[I];if(N[D.id]===void 0)continue;let F=N[D.id];for(let P in F)u(F[P].object),delete F[P];delete N[D.id]}}}function M(D){for(let U in i){let b=i[U],I=D.isInstancedMesh===!0?D.id:0,N=b[I];if(N!==void 0){for(let F in N){let P=N[F];for(let k in P)u(P[k].object),delete P[k];delete N[F]}delete b[I],Object.keys(b).length===0&&delete i[U]}}}function T(){B(),a=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:B,dispose:C,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function h1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Gn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Tn&&g!==Hn&&!M&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(He("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:A,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:w,maxSamples:C,samples:y}}function f1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new mi,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||i!==0||s;return s=h,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){let A=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,f=n.get(d);if(!s||A===null||A.length===0||r&&!p)r?u(null):c();else{let v=r?0:i,_=v*4,w=f.clippingState||null;l.value=w,w=u(A,h,_,m);for(let C=0;C!==_;++C)w[C]=t[C];f.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,m,A){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,A!==!0||p===null){let f=m+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<f)&&(p=new Float32Array(f));for(let _=0,w=m;_!==x;++_,w+=4)a.copy(d[_]).applyMatrix4(v,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var bm=256,p1=3,m1=20,Vm=256,Jm=16,g1=3,A1=new H,x1=new _e,tu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $c(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=A1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,A=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(x1));let p=new Es(i,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=A,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bm,qc(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===Ts?this._setSize(e.image.length===0?bm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=eu(e,!1,!1),i=Math.log2(e)-p1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=eu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=v1(),this._integrationMaterial=M1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-g1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Vm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=y1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function v1(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vm}u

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
	`)}function M1(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jm}},`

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
	`)}function y1(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m1}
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
	`)}function w1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===io||m===so)if(e.has(h)){let A=e.get(h).texture;return o(A,h.mapping)}else{let A=h.image;if(A&&A.height>0){let x=new hr(A.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,A=m===io||m===so,x=m===ss||m===Ts;if(A||x){let p=t.get(h),f=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new tu(n)),p=A?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return A&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new tu(n)),p=A?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,m){return m===io?h.mapping=ss:m===so&&(h.mapping=Ts),h}function l(h){let m=0,A=6;for(let x=0;x<A;x++)h[x]!==void 0&&m++;return m===A}function c(h){let m=h.target;m.removeEventListener("dispose",c);let A=e.get(m);A!==void 0&&(e.delete(m),A.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let A=t.get(m);A!==void 0&&(t.delete(m),A.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function C1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ii("WebGLRenderer: "+i+" extension not supported."),s}}}function b1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(A=>delete s[A]);function o(A){l(A.target)}function l(A){A.index!==null&&e.remove(A.index);for(let p in A.attributes)e.remove(A.attributes[p]);A.removeEventListener("dispose",o),delete s[A.id],a.unregister(A);let x=r.get(A);x&&(e.remove(x),r.delete(A)),i.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,t.memory.geometries--}function c(A,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(A){let x=A.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function d(A){let x=A.index,p=A.attributes.position,f=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,_=p.count>=65535?Ja:Va,w=new _(Math.ceil(v/3)*6,1),C=w.array;if(x!==null){let g=x.array;f=x.version;for(let M=0,T=0;M<v;M+=3){let B=g[M+0],D=g[M+1],U=g[M+2];C[T++]=B,C[T++]=D,C[T++]=D,C[T++]=U,C[T++]=U,C[T++]=B}}else{f=p.version;for(let g=0,M=0;g<v;g+=3){let T=g+0,B=g+1,D=g+2;C[M++]=T,C[M++]=B,C[M++]=B,C[M++]=D,C[M++]=D,C[M++]=T}}w.version=f;let y=r.get(A);y&&e.remove(y),r.set(A,w)}function h(A){let x=r.get(A);if(x){let p=A.index;p!==null&&x.version<p.version&&d(A)}else d(A);return r.get(A)}function m(){for(let A in s){let x=s[A].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function _1(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,d*a,m),t.update(h,i,m))}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=h[p];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function S1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function E1(n,e,t){let i=new WeakMap,s=new yt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let T=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;m===!0&&(_=1),A===!0&&(_=2),x===!0&&(_=3);let w=o.attributes.position.count*_,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let y=new Float32Array(w*C*4*d),g=new ka(y,w,C,d);g.type=Hn,g.needsUpdate=!0;let M=_*4;for(let B=0;B<d;B++){let D=p[B],U=f[B],b=v[B],I=w*C*4*B;for(let N=0;N<D.count;N++){let F=N*M;m===!0&&(s.fromBufferAttribute(D,N),y[I+F+0]=s.x,y[I+F+1]=s.y,y[I+F+2]=s.z,y[I+F+3]=0),A===!0&&(s.fromBufferAttribute(U,N),y[I+F+4]=s.x,y[I+F+5]=s.y,y[I+F+6]=s.z,y[I+F+7]=0),x===!0&&(s.fromBufferAttribute(b,N),y[I+F+8]=s.x,y[I+F+9]=s.y,y[I+F+10]=s.z,y[I+F+11]=b.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new We(w,C)},i.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let A=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",A),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function B1(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var T1={[kh]:"LINEAR_TONE_MAPPING",[Qh]:"REINHARD_TONE_MAPPING",[zh]:"CINEON_TONE_MAPPING",[Vh]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function I1(n,e,t,i,s,r){let a=new Gt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new gt;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let d=new ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new lt(u,d),m=new sr(-1,1,1,-1,0,1),A=null,x=null,p=!1,f,v=null,_=[],w=!1,C=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),l!==null&&l.setSize(y,g);for(let M=0;M<_.length;M++){let T=_[M];T.setSize&&T.setSize(y,g)}},this.setEffects=function(y){_=y,w=_.length>0&&_[0].isRenderPass===!0;let g=a.width,M=a.height;_.length>0&&o===null&&(o=new Gt(g,M,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new Gt(g,M,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&_.some(B=>B.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new ns(g,M),r===!0&&(c.format=Pi,c.type=lr)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let B=0;B<_.length;B++){let D=_[B];D.setSize&&D.setSize(g,M),T&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(y,g){if(p||y.toneMapping===$n&&_.length===0)return!1;if(v=g,g!==null){let M=g.width,T=g.height;(a.width!==M||a.height!==T)&&this.setSize(M,T)}return w===!1&&y.setRenderTarget(a),f=y.toneMapping,y.toneMapping=$n,!0},this.hasRenderPass=function(){return w},this.end=function(y){y.toneMapping=f,p=!0;let g=performance.now(),M=(g-C)/1e3;C=g;let T=a,B=o;for(let D=0;D<_.length;D++){let U=_[D];U.enabled!==!1&&(U.render(y,B,T,M),U.needsSwap!==!1&&(T=B,B=B===o?l:o))}if(A!==y.outputColorSpace||x!==y.toneMapping){A=y.outputColorSpace,x=y.toneMapping,d.defines={},rt.getTransfer(A)===At&&(d.defines.SRGB_TRANSFER="");let D=T1[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,y.setRenderTarget(v),y.render(h,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Wm=new wn,Km=new ns(1,1),Xm=new Ya(1),qm=new ka,Ym=new Ql,jm=new qa,_m=[],Sm=[],Em=new Float32Array(16),Bm=new Float32Array(9),Tm=new Float32Array(4);function oa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=_m[s];if(r===void 0&&(r=new Float32Array(s),_m[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function iu(n,e){let t=Sm[e];t===void 0&&(t=new Int32Array(e),Sm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function R1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function D1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function L1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function N1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function F1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,i))return;Tm.set(i),n.uniformMatrix2fv(this.addr,!1,Tm),Zt(t,i)}}function P1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,i))return;Bm.set(i),n.uniformMatrix3fv(this.addr,!1,Bm),Zt(t,i)}}function U1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,i))return;Em.set(i),n.uniformMatrix4fv(this.addr,!1,Em),Zt(t,i)}}function O1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function H1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function G1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function Q1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function V1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function su(n){return n.version===0&&(n.compareFunction=id,n.needsUpdate=!0),n}function W1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=su(Km):r=Wm,t.setTexture2D(e||r,s)}function K1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ym,s)}function X1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=su(Xm):r=jm,t.setTextureCube(e||r,s)}function q1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qm,s)}function Y1(n){switch(n){case 5126:return R1;case 35664:return D1;case 35665:return L1;case 35666:return N1;case 35674:return F1;case 35675:return P1;case 35676:return U1;case 5124:case 35670:return O1;case 35667:case 35671:return H1;case 35668:case 35672:return G1;case 35669:case 35673:return k1;case 5125:return Q1;case 36294:return z1;case 36295:return V1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}function j1(n,e){n.uniform1fv(this.addr,e)}function Z1(n,e){let t=oa(e,this.size,2);n.uniform2fv(this.addr,t)}function $1(n,e){let t=oa(e,this.size,3);n.uniform3fv(this.addr,t)}function eM(n,e){let t=oa(e,this.size,4);n.uniform4fv(this.addr,t)}function tM(n,e){let t=oa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function nM(n,e){let t=oa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function iM(n,e){let t=oa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sM(n,e){n.uniform1iv(this.addr,e)}function rM(n,e){n.uniform2iv(this.addr,e)}function aM(n,e){n.uniform3iv(this.addr,e)}function oM(n,e){n.uniform4iv(this.addr,e)}function lM(n,e){n.uniform1uiv(this.addr,e)}function cM(n,e){n.uniform2uiv(this.addr,e)}function uM(n,e){n.uniform3uiv(this.addr,e)}function hM(n,e){n.uniform4uiv(this.addr,e)}function dM(n,e,t){let i=this.cache,s=e.length,r=iu(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=su(Km):a=Wm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function fM(n,e,t){let i=this.cache,s=e.length,r=iu(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ym,r[a])}function pM(n,e,t){let i=this.cache,s=e.length,r=iu(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=su(Xm):a=jm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function mM(n,e,t){let i=this.cache,s=e.length,r=iu(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qm,r[a])}function gM(n){switch(n){case 5126:return j1;case 35664:return Z1;case 35665:return $1;case 35666:return eM;case 35674:return tM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return sM;case 35667:case 35671:return rM;case 35668:case 35672:return aM;case 35669:case 35673:return oM;case 5125:return lM;case 36294:return cM;case 36295:return uM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}var fd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Y1(t.type)}},pd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gM(t.type)}},md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ud=/(\w+)(\])?(\[|\.)?/g;function Im(n,e){n.seq.push(e),n.map[e.id]=e}function AM(n,e,t){let i=n.name,s=i.length;for(ud.lastIndex=0;;){let r=ud.exec(i),a=ud.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Im(t,c===void 0?new fd(o,n,e):new pd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new md(o),Im(t,d)),t=d}}}var ra=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);AM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Rm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var xM=37297,vM=0;function MM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Dm=new Ke;function yM(n){rt._getMatrix(Dm,rt.workingColorSpace,n);let e=`mat3( ${Dm.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case Oa:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Lm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+MM(n.getShaderSource(e),o)}else return r}function wM(n,e){let t=yM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var CM={[kh]:"Linear",[Qh]:"Reinhard",[zh]:"Cineon",[Vh]:"ACESFilmic",[Wh]:"AgX",[Kh]:"Neutral",[Jh]:"Custom"};function bM(n,e){let t=CM[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new H;function _M(){rt.getLuminanceCoefficients(Zc);let n=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function EM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function BM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function mo(n){return n!==""}function Nm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var TM=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(n){return n.replace(TM,IM)}function IM(n,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gd(t)}var RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(n){return n.replace(RM,DM)}function DM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Um(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var LM={[rr]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};function NM(n){return LM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var FM={[Ts]:"ENVMAP_MODE_REFRACTION"};function PM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":FM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var UM={[Gh]:"ENVMAP_BLENDING_MULTIPLY",[em]:"ENVMAP_BLENDING_MIX",[tm]:"ENVMAP_BLENDING_ADD"};function OM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":UM[n.combine]||"ENVMAP_BLENDING_NONE"}function HM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=NM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=PM(t),d=OM(t),h=SM(t),m=EM(r),A=s.createProgram(),x,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(x=[Um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[Um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?tt.tonemapping_pars_fragment:"",t.toneMapping!==$n?bM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,wM("linearToOutputTexel",t.outputColorSpace),_M(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),a=gd(a),a=Nm(a,t),a=Fm(a,t),o=gd(o),o=Nm(o,t),o=Fm(o,t),a=Pm(a),o=Pm(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=f+x+a,_=f+p+o,w=Rm(s,s.VERTEX_SHADER,v),C=Rm(s,s.FRAGMENT_SHADER,_);s.attachShader(A,w),s.attachShader(A,C),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function y(B){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(A)||"",U=s.getShaderInfoLog(w)||"",b=s.getShaderInfoLog(C)||"",I=D.trim(),N=U.trim(),F=b.trim(),P=!0,k=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,A,w,C);else{let L=Lm(s,w,"vertex"),V=Lm(s,C,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+I+`
`+L+`
`+V)}else I!==""?He("WebGLProgram: Program Info Log:",I):(N===""||F==="")&&(k=!1);k&&(B.diagnostics={runnable:P,programLog:I,vertexShader:{log:N,prefix:x},fragmentShader:{log:F,prefix:p}})}s.deleteShader(w),s.deleteShader(C),g=new ra(s,A),M=BM(s,A)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(A,xM)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vM++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=w,this.fragmentShader=C,this}var GM=0,Ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xd(e),t.set(e,i)),i}},xd=class{constructor(e){this.id=GM++,this.code=e,this.usedTimes=0}};function kM(n){return n===Is||n===ho||n===fo}function QM(n,e,t,i,s,r){let a=new Qa,o=new Ad,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function A(g,M,T,B,D,U){let b=B.fog,I=D.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?B.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,P=e.get(g.envMap||N,F),k=h[g.type],L=i.precision;g.precision!==null&&(L=i.getMaxPrecision(g.precision),L!==g.precision&&He("WebGLProgram.getParameters:",g.precision,"not supported, using",L,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ee=V!==void 0?V.length:0,ie=0;I.morphAttributes.position!==void 0&&(ie=1),I.morphAttributes.normal!==void 0&&(ie=2),I.morphAttributes.color!==void 0&&(ie=3);let Me,Q,J,Y;if(k){let Ce=Oi[k];Me=Ce.vertexShader,Q=Ce.fragmentShader}else{Me=g.vertexShader,Q=g.fragmentShader;let Ce=o.getVertexShaderStage(g),et=o.getFragmentShaderStage(g);o.update(g,Ce,et),J=Ce.id,Y=et.id}let ae=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),se=D.isInstancedMesh===!0,ye=D.isBatchedMesh===!0,re=!!g.map,Ne=!!g.matcap,Fe=!!P,Ye=Fe&&P.isPMREMTexture===!0,ft=!!g.aoMap,_t=!!g.lightMap,ln=!!g.bumpMap&&g.wireframe===!1,Mt=!!g.normalMap,xn=!!g.displacementMap,Vt=!!g.emissiveMap,Fn=!!g.metalnessMap,Kn=!!g.roughnessMap,Xn=g.anisotropy>0,z=g.clearcoat>0,qn=g.diffuseRoughness>0,Dt=g.dispersion>0,Lt=g.retroreflectivity>0,me=g.iridescence>0,Kt=g.sheen>0,Ge=g.transmission>0,Xe=Xn&&!!g.anisotropyMap,R=z&&!!g.clearcoatMap,S=z&&!!g.clearcoatNormalMap,W=z&&!!g.clearcoatRoughnessMap,le=qn&&!!g.diffuseRoughnessMap,ne=me&&!!g.iridescenceMap,fe=me&&!!g.iridescenceThicknessMap,ge=Kt&&!!g.sheenColorMap,$=Kt&&!!g.sheenRoughnessMap,te=!!g.specularMap,pe=!!g.specularColorMap,Be=!!g.specularIntensityMap,O=Ge&&!!g.transmissionMap,j=Ge&&!!g.thicknessMap,ce=!!g.gradientMap,de=!!g.alphaMap,ve=g.alphaTest>0,we=!!g.alphaHash,ke=!!g.extensions,ue=$n;g.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ue=n.toneMapping);let Ze=Ye?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Le={shaderID:k,shaderType:g.type,shaderName:g.name,vertexShader:Me,fragmentShader:Q,defines:g.defines,customVertexShaderID:J,customFragmentShaderID:Y,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:L,batching:ye,batchingColor:ye&&D._colorsTexture!==null,instancing:se,instancingColor:se&&D.instanceColor!==null,instancingMorph:se&&D.morphTexture!==null,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:re,matcap:Ne,envMap:Fe,envMapMode:Fe&&P.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?Ze.length-1:null,envMapSize:Ye?Ze[0].width:null,aoMap:ft,lightMap:_t,bumpMap:ln,normalMap:Mt,displacementMap:xn,emissiveMap:Vt,normalMapObjectSpace:Mt&&g.normalMapType===sm,normalMapTangentSpace:Mt&&g.normalMapType===ed,packedNormalMap:Mt&&g.normalMapType===ed&&kM(g.normalMap.format),metalnessMap:Fn,roughnessMap:Kn,anisotropy:Xn,anisotropyMap:Xe,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:qn,diffuseRoughnessMap:le,dispersion:Dt,retroreflection:Lt,iridescence:me,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:Kt,sheenColorMap:ge,sheenRoughnessMap:$,specularMap:te,specularColorMap:pe,specularIntensityMap:Be,transmission:Ge,transmissionMap:O,thicknessMap:j,gradientMap:ce,opaque:g.transparent===!1&&g.blending===Bs&&g.alphaToCoverage===!1,alphaMap:de,alphaTest:ve,alphaHash:we,combine:g.combine,mapUv:re&&m(g.map.channel),aoMapUv:ft&&m(g.aoMap.channel),lightMapUv:_t&&m(g.lightMap.channel),bumpMapUv:ln&&m(g.bumpMap.channel),normalMapUv:Mt&&m(g.normalMap.channel),displacementMapUv:xn&&m(g.displacementMap.channel),emissiveMapUv:Vt&&m(g.emissiveMap.channel),metalnessMapUv:Fn&&m(g.metalnessMap.channel),roughnessMapUv:Kn&&m(g.roughnessMap.channel),anisotropyMapUv:Xe&&m(g.anisotropyMap.channel),clearcoatMapUv:R&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&m(g.sheenRoughnessMap.channel),specularMapUv:te&&m(g.specularMap.channel),specularColorMapUv:pe&&m(g.specularColorMap.channel),specularIntensityMapUv:Be&&m(g.specularIntensityMap.channel),transmissionMapUv:O&&m(g.transmissionMap.channel),thicknessMapUv:j&&m(g.thicknessMap.channel),alphaMapUv:de&&m(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Mt||Xn),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(re||de),fog:!!b,useFog:g.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&Mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Z,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ie,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:re&&g.map.isVideoTexture===!0&&rt.getTransfer(g.map.colorSpace)===At,decodeVideoTextureEmissive:Vt&&g.emissiveMap.isVideoTexture===!0&&rt.getTransfer(g.emissiveMap.colorSpace)===At,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Yt,flipSided:g.side===tn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ke&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&g.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function x(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let T in g.defines)M.push(T),M.push(g.defines[T]);return g.isRawShaderMaterial===!1&&(p(M,g),f(M,g)),M.push(g.customProgramCacheKey),M.join()}function p(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function f(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let M=h[g.type],T;if(M){let B=Oi[M];T=xm.clone(B.uniforms)}else T=g.uniforms;return T}function _(g,M){let T=u.get(M);return T!==void 0?++T.usedTimes:(T=new HM(n,M,g,s),c.push(T),u.set(M,T)),T}function w(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function y(){o.dispose()}return{getParameters:A,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:y}}function zM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function VM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Om(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,A,x,p,f){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:m,material:A,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:f},n[e]=v):(v.id=h.id,v.object=h,v.geometry=m,v.material=A,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=p,v.group=f),e++,v}function l(h,m,A,x,p,f,v){v.reversedDepth===!0&&(p=-p);let _=o(h,m,A,x,p,f);A.transmission>0?i.push(_):A.transparent===!0?s.push(_):t.push(_)}function c(h,m,A,x,p,f){let v=o(h,m,A,x,p,f);A.transmission>0?i.unshift(v):A.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,m){t.length>1&&t.sort(h||VM),i.length>1&&i.sort(m||Om),s.length>1&&s.sort(m||Om)}function d(){for(let h=e,m=n.length;h<m;h++){let A=n[h];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function JM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Hm,n.set(i,[a])):s>=r.length?(a=new Hm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function WM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new _e};break;case"SpotLight":t={position:new H,direction:new H,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function KM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var XM=0;function qM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function YM(n){let e=new WM,t=KM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new je,a=new je;function o(c){let u=0,d=0,h=0,m=0,A=0,x=0,p=0,f=0,v=0,_=0,w=0,C=0,y=0,g=0,M=0,T=0;c.sort(qM);for(let D=0,U=c.length;D<U;D++){let b=c[D],I=b.color,N=b.intensity,F=b.distance,P=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Is?P=b.shadow.map.texture:P=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)u+=I.r*N,d+=I.g*N,h+=I.b*N;else if(b.isSunLight){let k=e.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let L=b.shadow,V=t.get(b);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[A]=V,i.sunShadowMap[A]=P;let ee=L.getViewportCount();for(let ie=0;ie<ee;ie++)i.sunShadowMatrix[x+ie]=L.getMatrix(ie),i.sunShadowCascade[x+ie]=L._cascadeData[ie];x+=ee,A++}i.sun[m]=k,m++}else if(b.isDirectionalLight){let k=e.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let L=b.shadow,V=t.get(b);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize=L.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=P,i.directionalShadowMatrix[p]=b.shadow.matrix,C++}i.directional[p]=k,p++}else if(b.isSpotLight){let k=e.get(b);k.position.setFromMatrixPosition(b.matrixWorld),k.color.copy(I).multiplyScalar(N),k.distance=F,k.coneCos=Math.cos(b.angle),k.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),k.decay=b.decay,i.spot[v]=k;let L=b.shadow;if(b.map&&(i.spotLightMap[M]=b.map,M++,L.updateMatrices(b),b.castShadow&&T++),i.spotLightMatrix[v]=L.matrix,b.castShadow){let V=t.get(b);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize=L.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=P,g++}v++}else if(b.isRectAreaLight){let k=e.get(b);k.color.copy(I).multiplyScalar(N),k.halfWidth.set(b.width*.5,0,0),k.halfHeight.set(0,b.height*.5,0),i.rectArea[_]=k,_++}else if(b.isPointLight){let k=e.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),k.distance=b.distance,k.decay=b.decay,b.castShadow){let L=b.shadow,V=t.get(b);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize=L.mapSize,V.shadowCameraNear=L.camera.near,V.shadowCameraFar=L.camera.far,i.pointShadow[f]=V,i.pointShadowMap[f]=P,i.pointShadowMatrix[f]=b.shadow.matrix,y++}i.point[f]=k,f++}else if(b.isHemisphereLight){let k=e.get(b);k.skyColor.copy(b.color).multiplyScalar(N),k.groundColor.copy(b.groundColor).multiplyScalar(N),i.hemi[w]=k,w++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let B=i.hash;(B.sunLength!==m||B.directionalLength!==p||B.pointLength!==f||B.spotLength!==v||B.rectAreaLength!==_||B.hemiLength!==w||B.numSunShadows!==A||B.numDirectionalShadows!==C||B.numPointShadows!==y||B.numSpotShadows!==g||B.numSpotMaps!==M)&&(i.sun.length=m,i.directional.length=p,i.spot.length=v,i.rectArea.length=_,i.point.length=f,i.hemi.length=w,i.sunShadow.length=A,i.sunShadowMap.length=A,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,B.sunLength=m,B.directionalLength=p,B.pointLength=f,B.spotLength=v,B.rectAreaLength=_,B.hemiLength=w,B.numSunShadows=A,B.numDirectionalShadows=C,B.numPointShadows=y,B.numSpotShadows=g,B.numSpotMaps=M,i.version=XM++)}function l(c,u){let d=0,h=0,m=0,A=0,x=0,p=0,f=u.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let w=c[v];if(w.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(f),d++}else if(w.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),h++}else if(w.isSpotLight){let C=i.spot[A];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),A++}else if(w.isRectAreaLight){let C=i.rectArea[x];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let C=i.point[m];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(f),m++}else if(w.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:i}}function Gm(n){let e=new YM(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Gm(n),e.set(s,[o])):r>=a.length?(o=new Gm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$M=`uniform sampler2D shadow_pass;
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
}`,ey=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],ty=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],km=new je,po=new H,hd=new H;function ny(n,e,t){let i=new Cs,s=new We,r=new We,a=new yt,o=new Yl,l=new jl,c={},u=t.maxTextureSize,d={[Fi]:tn,[tn]:Fi,[Yt]:Yt},h=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:ZM,fragmentShader:$M}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let A=new gt;A.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(A,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let f=this.type;this.render=function(y,g,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Fp&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let T=n.getRenderTarget(),B=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ar),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let b=f!==this.type;b&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(N=>N.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,N=y.length;I<N;I++){let F=y[I],P=F.shadow;if(P===void 0){He("WebGLShadowMap:",F,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let k=P.getFrameExtents();s.multiply(k),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,P.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(P.camera._reversedDepth=L,P.map===null||b===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===na){if(F.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Gt(s.x,s.y,{format:Is,type:bn,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),P.map.texture.name=F.name+".shadowMap",P.map.depthTexture=new ns(s.x,s.y,Hn),P.map.depthTexture.name=F.name+".shadowMapDepth",P.map.depthTexture.format=Ri,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Nt,P.map.depthTexture.magFilter=Nt}else F.isPointLight?(P.map=new hr(s.x),P.map.depthTexture=new Ya(s.x,xi)):(P.map=new Gt(s.x,s.y),P.map.depthTexture=new ns(s.x,s.y,xi)),P.map.depthTexture.name=F.name+".shadowMap",P.map.depthTexture.format=Ri,this.type===rr?(P.map.depthTexture.compareFunction=L?nd:td,P.map.depthTexture.minFilter=Ht,P.map.depthTexture.magFilter=Ht):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Nt,P.map.depthTexture.magFilter=Nt);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let V=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();F.isPointLight!==!0&&P.updateMatrices(F,M);let ee=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:M.layers;for(let ie=0;ie<V;ie++){let Me=P.getCamera(ie);if(F.isPointLight){let Q=P.camera,J=P.matrix,Y=F.distance||Q.far;Y!==Q.far&&(Q.far=Y,Q.updateProjectionMatrix()),po.setFromMatrixPosition(F.matrixWorld),Q.position.copy(po),hd.copy(Q.position),hd.add(ey[ie]),Q.up.copy(ty[ie]),Q.lookAt(hd),Q.updateMatrixWorld(),J.makeTranslation(-po.x,-po.y,-po.z),km.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),P._frustum.setFromProjectionMatrix(km,Q.coordinateSystem,Q.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)n.setRenderTarget(P.map,ie),n.clear();else{ie===0&&(n.setRenderTarget(P.map),n.clear());let Q=P.getViewport(ie);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),U.viewport(a)}i=P.getFrustum(ie),w(g,M,Me,F,ee,this.type)}P.isPointLightShadow!==!0&&this.type===na&&v(P,M),P.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(T,B,D)};function v(y,g){let M=e.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null?y.mapPass=new Gt(s.x,s.y,{format:Is,type:bn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(g,null,M,h,x,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(g,null,M,m,x,null)}function _(y,g,M,T){let B=null,D=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)B=D;else if(B=M.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=B.uuid,b=g.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let N=I[b];N===void 0&&(N=B.clone(),I[b]=N,g.addEventListener("dispose",C)),B=N}if(B.visible=g.visible,B.wireframe=g.wireframe,T===na?B.side=g.shadowSide!==null?g.shadowSide:g.side:B.side=g.shadowSide!==null?g.shadowSide:d[g.side],B.alphaMap=g.alphaMap,B.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,B.map=g.map,B.clipShadows=g.clipShadows,B.clippingPlanes=g.clippingPlanes,B.clipIntersection=g.clipIntersection,B.displacementMap=g.displacementMap,B.displacementScale=g.displacementScale,B.displacementBias=g.displacementBias,B.wireframeLinewidth=g.wireframeLinewidth,B.linewidth=g.linewidth,M.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let U=n.properties.get(B);U.light=M}return B}function w(y,g,M,T,B,D){if(y.visible===!1)return;if(y.layers.test(B)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===na)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let I=e.update(y),N=y.material;if(Array.isArray(N)){let F=I.groups;for(let P=0,k=F.length;P<k;P++){let L=F[P],V=N[L.materialIndex];if(V&&V.visible){let ee=_(y,V,T,D);y.onBeforeShadow(n,y,g,M,I,ee,L),n.renderBufferDirect(M,null,I,ee,y,L),y.onAfterShadow(n,y,g,M,I,ee,L)}}}else if(N.visible){let F=_(y,N,T,D);y.onBeforeShadow(n,y,g,M,I,F,null),n.renderBufferDirect(M,null,I,F,y,null),y.onAfterShadow(n,y,g,M,I,F,null)}}let b=y.children;for(let I=0,N=b.length;I<N;I++)w(b[I],g,M,T,B,D)}function C(y){y.target.removeEventListener("dispose",C);for(let M in c){let T=c[M],B=y.target.uuid;B in T&&(T[B].dispose(),delete T[B])}}}function iy(n,e){function t(){let O=!1,j=new yt,ce=null,de=new yt(0,0,0,0);return{setMask:function(ve){ce!==ve&&!O&&(n.colorMask(ve,ve,ve,ve),ce=ve)},setLocked:function(ve){O=ve},setClear:function(ve,we,ke,ue,Ze){Ze===!0&&(ve*=ue,we*=ue,ke*=ue),j.set(ve,we,ke,ue),de.equals(j)===!1&&(n.clearColor(ve,we,ke,ue),de.copy(j))},reset:function(){O=!1,ce=null,de.set(-1,0,0,0)}}}function i(){let O=!1,j=!1,ce=null,de=null,ve=null;return{setReversed:function(we){if(j!==we){let ke=e.get("EXT_clip_control");we?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),j=we;let ue=ve;ve=null,this.setClear(ue)}},getReversed:function(){return j},setTest:function(we){we?Z(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(we){ce!==we&&!O&&(n.depthMask(we),ce=we)},setFunc:function(we){if(j&&(we=pm[we]),de!==we){switch(we){case Il:n.depthFunc(n.NEVER);break;case Rl:n.depthFunc(n.ALWAYS);break;case Dl:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case Ll:n.depthFunc(n.EQUAL);break;case Nl:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case Pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=we}},setLocked:function(we){O=we},setClear:function(we){ve!==we&&(ve=we,j&&(we=1-we),n.clearDepth(we))},reset:function(){O=!1,ce=null,de=null,ve=null,j=!1}}}function s(){let O=!1,j=null,ce=null,de=null,ve=null,we=null,ke=null,ue=null,Ze=null;return{setTest:function(Le){O||(Le?Z(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(Le){j!==Le&&!O&&(n.stencilMask(Le),j=Le)},setFunc:function(Le,Ce,et){(ce!==Le||de!==Ce||ve!==et)&&(n.stencilFunc(Le,Ce,et),ce=Le,de=Ce,ve=et)},setOp:function(Le,Ce,et){(we!==Le||ke!==Ce||ue!==et)&&(n.stencilOp(Le,Ce,et),we=Le,ke=Ce,ue=et)},setLocked:function(Le){O=Le},setClear:function(Le){Ze!==Le&&(n.clearStencil(Le),Ze=Le)},reset:function(){O=!1,j=null,ce=null,de=null,ve=null,we=null,ke=null,ue=null,Ze=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},m=new WeakMap,A=[],x=null,p=!1,f=null,v=null,_=null,w=null,C=null,y=null,g=null,M=new _e(0,0,0),T=0,B=!1,D=null,U=null,b=null,I=null,N=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,k=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(L)[1]),P=k>=1):L.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),P=k>=2);let V=null,ee={},ie=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),Q=new yt().fromArray(ie),J=new yt().fromArray(Me);function Y(O,j,ce,de){let ve=new Uint8Array(4),we=n.createTexture();n.bindTexture(O,we),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ce;ke++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(j+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return we}let ae={};ae[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),a.setFunc(Ms),Mt(!1),xn(Fh),Z(n.CULL_FACE),_t(ar);function Z(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function se(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function ye(O,j){return O===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===j&&h[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),h[n.DRAW_FRAMEBUFFER]=j,h[n.READ_FRAMEBUFFER]=j,!0):h[O]===j?!1:(n.bindFramebuffer(O,j),h[O]=j,!0)}function re(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),h[O]||null}function Ne(O,j){let ce=A,de=!1;if(O){ce=m.get(j),ce===void 0&&(ce=[],m.set(j,ce));let ve=O.textures;if(ce.length!==ve.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let we=0,ke=ve.length;we<ke;we++)ce[we]=n.COLOR_ATTACHMENT0+we;ce.length=ve.length,de=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,de=!0);de&&n.drawBuffers(ce)}function Fe(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let Ye={[or]:n.FUNC_ADD,[Up]:n.FUNC_SUBTRACT,[Op]:n.FUNC_REVERSE_SUBTRACT};Ye[Hp]=n.MIN,Ye[Gp]=n.MAX;let ft={[kp]:n.ZERO,[Qp]:n.ONE,[zp]:n.SRC_COLOR,[Oh]:n.SRC_ALPHA,[qp]:n.SRC_ALPHA_SATURATE,[Kp]:n.DST_COLOR,[Jp]:n.DST_ALPHA,[Vp]:n.ONE_MINUS_SRC_COLOR,[Hh]:n.ONE_MINUS_SRC_ALPHA,[Xp]:n.ONE_MINUS_DST_COLOR,[Wp]:n.ONE_MINUS_DST_ALPHA,[Yp]:n.CONSTANT_COLOR,[jp]:n.ONE_MINUS_CONSTANT_COLOR,[Zp]:n.CONSTANT_ALPHA,[$p]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(O,j,ce,de,ve,we,ke,ue,Ze,Le){if(O===ar){p===!0&&(se(n.BLEND),p=!1);return}if(p===!1&&(Z(n.BLEND),p=!0),O!==Pp){if(O!==f||Le!==B){if((v!==or||C!==or)&&(n.blendEquation(n.FUNC_ADD),v=or,C=or),Le)switch(O){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ai:n.blendFunc(n.ONE,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",O);break}else switch(O){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ai:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ph:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",O);break}_=null,w=null,y=null,g=null,M.set(0,0,0),T=0,f=O,B=Le}return}ve=ve||j,we=we||ce,ke=ke||de,(j!==v||ve!==C)&&(n.blendEquationSeparate(Ye[j],Ye[ve]),v=j,C=ve),(ce!==_||de!==w||we!==y||ke!==g)&&(n.blendFuncSeparate(ft[ce],ft[de],ft[we],ft[ke]),_=ce,w=de,y=we,g=ke),(ue.equals(M)===!1||Ze!==T)&&(n.blendColor(ue.r,ue.g,ue.b,Ze),M.copy(ue),T=Ze),f=O,B=!1}function ln(O,j){O.side===Yt?se(n.CULL_FACE):Z(n.CULL_FACE);let ce=O.side===tn;j&&(ce=!ce),Mt(ce),O.blending===Bs&&O.transparent===!1?_t(ar):_t(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let de=O.stencilWrite;o.setTest(de),de&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Fn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(O){D!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),D=O)}function xn(O){O!==Lp?(Z(n.CULL_FACE),O!==U&&(O===Fh?n.cullFace(n.BACK):O===Np?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),U=O}function Vt(O){O!==b&&(P&&n.lineWidth(O),b=O)}function Fn(O,j,ce){O?(Z(n.POLYGON_OFFSET_FILL),(I!==j||N!==ce)&&(I=j,N=ce,a.getReversed()&&(j=-j,ce=-ce),n.polygonOffset(j,ce))):se(n.POLYGON_OFFSET_FILL)}function Kn(O){O?Z(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function Xn(O){O===void 0&&(O=n.TEXTURE0+F-1),V!==O&&(n.activeTexture(O),V=O)}function z(O,j,ce){ce===void 0&&(V===null?ce=n.TEXTURE0+F-1:ce=V);let de=ee[ce];de===void 0&&(de={type:void 0,texture:void 0},ee[ce]=de),(de.type!==O||de.texture!==j)&&(V!==ce&&(n.activeTexture(ce),V=ce),n.bindTexture(O,j||ae[O]),de.type=O,de.texture=j)}function qn(){let O=ee[V];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Lt(){try{n.compressedTexImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function me(){try{n.texSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Kt(){try{n.texSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Ge(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function R(){try{n.texStorage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function S(){try{n.texStorage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function W(){try{n.texImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function le(){try{n.texImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function ne(O){return d[O]!==void 0?d[O]:n.getParameter(O)}function fe(O,j){d[O]!==j&&(n.pixelStorei(O,j),d[O]=j)}function ge(O){Q.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Q.copy(O))}function $(O){J.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function te(O,j){let ce=c.get(j);ce===void 0&&(ce=new WeakMap,c.set(j,ce));let de=ce.get(O);de===void 0&&(de=n.getUniformBlockIndex(j,O.name),n.uniformBlockBinding(j,de,de),ce.set(O,de))}function pe(O,j,ce){let ve=c.get(j).get(O);l[ve]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,ce),l[ve]=ce)}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},V=null,ee={},h={},l={},m=new WeakMap,A=[],x=null,p=!1,f=null,v=null,_=null,w=null,C=null,y=null,g=null,M=new _e(0,0,0),T=0,B=!1,D=null,U=null,b=null,I=null,N=null,Q.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:se,bindFramebuffer:ye,getBoundFramebuffer:re,drawBuffers:Ne,useProgram:Fe,setBlending:_t,setMaterial:ln,setFlipSided:Mt,setCullFace:xn,setLineWidth:Vt,setPolygonOffset:Fn,setScissorTest:Kn,activeTexture:Xn,bindTexture:z,unbindTexture:qn,compressedTexImage2D:Dt,compressedTexImage3D:Lt,texImage2D:W,texImage3D:le,pixelStorei:fe,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:pe,texStorage2D:R,texStorage3D:S,texSubImage2D:me,texSubImage3D:Kt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Xe,scissor:ge,viewport:$,reset:Be}}function sy(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,d=new Set,h,m=new WeakMap,A=new Set,x=new FinalizationRegistry(R=>A.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,S){return p?new OffscreenCanvas(R,S):Ha("canvas")}function v(R,S,W){let le=1,ne=Xe(R);if((ne.width>W||ne.height>W)&&(le=W/Math.max(ne.width,ne.height)),le<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let fe=Math.floor(le*ne.width),ge=Math.floor(le*ne.height);h===void 0&&(h=f(fe,ge));let $=S?f(fe,ge):h;return $.width=fe,$.height=ge,$.getContext("2d").drawImage(R,0,0,fe,ge),He("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+ge+")."),$}else return"data"in R&&He("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function _(R){return R.type===Hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function w(R){n.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,S,W,le,ne,fe=!1){if(R!==null){if(n[R]!==void 0)return n[R];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge;le&&(ge=e.get("EXT_texture_norm16"),ge||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===n.RED&&(W===n.FLOAT&&($=n.R32F),W===n.HALF_FLOAT&&($=n.R16F),W===n.UNSIGNED_BYTE&&($=n.R8),W===n.UNSIGNED_SHORT&&ge&&($=ge.R16_EXT),W===n.SHORT&&ge&&($=ge.R16_SNORM_EXT)),S===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.R8UI),W===n.UNSIGNED_SHORT&&($=n.R16UI),W===n.UNSIGNED_INT&&($=n.R32UI),W===n.BYTE&&($=n.R8I),W===n.SHORT&&($=n.R16I),W===n.INT&&($=n.R32I)),S===n.RG&&(W===n.FLOAT&&($=n.RG32F),W===n.HALF_FLOAT&&($=n.RG16F),W===n.UNSIGNED_BYTE&&($=n.RG8),W===n.UNSIGNED_SHORT&&ge&&($=ge.RG16_EXT),W===n.SHORT&&ge&&($=ge.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RG8UI),W===n.UNSIGNED_SHORT&&($=n.RG16UI),W===n.UNSIGNED_INT&&($=n.RG32UI),W===n.BYTE&&($=n.RG8I),W===n.SHORT&&($=n.RG16I),W===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGB8UI),W===n.UNSIGNED_SHORT&&($=n.RGB16UI),W===n.UNSIGNED_INT&&($=n.RGB32UI),W===n.BYTE&&($=n.RGB8I),W===n.SHORT&&($=n.RGB16I),W===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGBA8UI),W===n.UNSIGNED_SHORT&&($=n.RGBA16UI),W===n.UNSIGNED_INT&&($=n.RGBA32UI),W===n.BYTE&&($=n.RGBA8I),W===n.SHORT&&($=n.RGBA16I),W===n.INT&&($=n.RGBA32I)),S===n.RGB&&(W===n.UNSIGNED_SHORT&&ge&&($=ge.RGB16_EXT),W===n.SHORT&&ge&&($=ge.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),S===n.RGBA){let te=fe?Oa:rt.getTransfer(ne);W===n.FLOAT&&($=n.RGBA32F),W===n.HALF_FLOAT&&($=n.RGBA16F),W===n.UNSIGNED_BYTE&&($=te===At?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&ge&&($=ge.RGBA16_EXT),W===n.SHORT&&ge&&($=ge.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function g(R,S){let W;return R?S===null||S===xi||S===lr?W=n.DEPTH24_STENCIL8:S===Hn?W=n.DEPTH32F_STENCIL8:S===ia&&(W=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xi||S===lr?W=n.DEPTH_COMPONENT24:S===Hn?W=n.DEPTH_COMPONENT32F:S===ia&&(W=n.DEPTH_COMPONENT16),W}function M(R,S){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==Nt&&R.minFilter!==Ht?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function T(R){let S=new WeakRef(R);i.get(R).__ref=S,A.add(S),x.register(R,S,S)}function B(R){let S=i.get(R).__ref;S!==void 0&&(A.delete(S),x.unregister(S))}function D(R){b(R.target)}function U(R){I(R.target)}function b(R){R.removeEventListener("dispose",D),B(R),F(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function I(R){R.removeEventListener("dispose",U),B(R),k(R)}function N(){for(let R of A){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):b(S))}A.clear(),d.clear()}function F(R){let S=i.get(R);if(S.__webglInit===void 0)return;let W=R.source,le=m.get(W);if(le){let ne=le[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&P(R),Object.keys(le).length===0&&m.delete(W)}i.remove(R)}function P(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let W=R.source,le=m.get(W);delete le[S.__cacheKey],a.memory.textures--}function k(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&b(W),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let fe=0;fe<S.__webglFramebuffer[ne].length;fe++)n.deleteFramebuffer(S.__webglFramebuffer[ne][fe]);else n.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)n.deleteFramebuffer(S.__webglFramebuffer[ne]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let le=R.textures;for(let ne=0,fe=le.length;ne<fe;ne++){let ge=i.get(le[ne]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(le[ne])}i.remove(R)}let L=0;function V(){L=0}function ee(){return L}function ie(R){L=R}function Me(){let R=L;return R>=s.maxTextures&&He("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function Q(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function J(R,S){let W=i.get(R);if(R.isVideoTexture&&Kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let le=R.image;if(le===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(W,R,S);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+S)}function Y(R,S){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){_t(W,R,S);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+S)}function ae(R,S){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){_t(W,R,S);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+S)}function Z(R,S){let W=i.get(R);if(R.version>0&&W.__version!==R.version){ln(W,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+S)}let se={[Kr]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[Ul]:n.MIRRORED_REPEAT},ye={[Nt]:n.NEAREST,[hc]:n.NEAREST_MIPMAP_NEAREST,[qh]:n.NEAREST_MIPMAP_LINEAR,[Ht]:n.LINEAR,[nm]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},re={[am]:n.NEVER,[id]:n.ALWAYS,[om]:n.LESS,[td]:n.LEQUAL,[lm]:n.EQUAL,[nd]:n.GEQUAL,[cm]:n.GREATER,[um]:n.NOTEQUAL};function Ne(R,S){let W=S.magFilter,le=S.minFilter;if(S.type===Hn&&S.format!==Ri&&S.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((W!==Nt||le!==Nt&&le!==hc)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Nt,le=le!==Nt&&le!==Ht&&S.mipmaps.length>0?hc:Nt),n.texParameteri(R,n.TEXTURE_WRAP_S,se[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,se[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,se[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ye[W]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ye[le]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,re[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nt||S.minFilter!==qh&&S.minFilter!==rs||S.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Fe(R,S){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",D),T(S));let le=S.source,ne=m.get(le);ne===void 0&&(ne={},m.set(le,ne));let fe=Q(S);if(fe!==R.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[fe].usedTimes++;let ge=ne[R.__cacheKey];ge!==void 0&&(ne[R.__cacheKey].usedTimes--,ge.usedTimes===0&&P(S)),R.__cacheKey=fe,R.__webglTexture=ne[fe].texture}return W}function Ye(R,S,W){return Math.floor(Math.floor(R/W)/S)}function ft(R,S,W,le){let fe=R.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,W,le,S.data);else{fe.sort((Be,O)=>Be.start-O.start);let ge=0;for(let Be=1;Be<fe.length;Be++){let O=fe[ge],j=fe[Be],ce=O.start+O.count,de=Ye(j.start,S.width,4),ve=Ye(O.start,S.width,4);j.start<=ce+1&&de===ve&&Ye(j.start+j.count-1,S.width,4)===de?O.count=Math.max(O.count,j.start+j.count-O.start):(++ge,fe[ge]=j)}fe.length=ge+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Be=0,O=fe.length;Be<O;Be++){let j=fe[Be],ce=Math.floor(j.start/4),de=Math.ceil(j.count/4),ve=ce%S.width,we=Math.floor(ce/S.width),ke=de,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,we),t.texSubImage2D(n.TEXTURE_2D,0,ve,we,ke,ue,W,le,S.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function _t(R,S,W){let le=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(le=n.TEXTURE_3D);let ne=Fe(R,S),fe=S.source;t.bindTexture(le,R.__webglTexture,n.TEXTURE0+W);let ge=i.get(fe);if(fe.version!==ge.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ue=rt.getPrimaries(rt.workingColorSpace),Ze=S.colorSpace===as?null:rt.getPrimaries(S.colorSpace),Le=S.colorSpace===as||ue===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let te=v(S.image,!1,s.maxTextureSize);te=Ge(S,te);let pe=r.convert(S.format,S.colorSpace),Be=r.convert(S.type),O=y(S.internalFormat,pe,Be,S.normalized,S.colorSpace,S.isVideoTexture);Ne(le,S);let j,ce=S.mipmaps,de=S.isVideoTexture!==!0,ve=ge.__version===void 0||ne===!0,we=fe.dataReady,ke=M(S,te);if(S.isDepthTexture)O=g(S.format===Pi,S.type),ve&&(de?t.texStorage2D(n.TEXTURE_2D,1,O,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,O,te.width,te.height,0,pe,Be,null));else if(S.isDataTexture)if(ce.length>0){de&&ve&&t.texStorage2D(n.TEXTURE_2D,ke,O,ce[0].width,ce[0].height);for(let ue=0,Ze=ce.length;ue<Ze;ue++)j=ce[ue],de?we&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,j.width,j.height,pe,Be,j.data):t.texImage2D(n.TEXTURE_2D,ue,O,j.width,j.height,0,pe,Be,j.data);S.generateMipmaps=!1}else de?(ve&&t.texStorage2D(n.TEXTURE_2D,ke,O,te.width,te.height),we&&ft(S,te,pe,Be)):t.texImage2D(n.TEXTURE_2D,0,O,te.width,te.height,0,pe,Be,te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){de&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,O,ce[0].width,ce[0].height,te.depth);for(let ue=0,Ze=ce.length;ue<Ze;ue++)if(j=ce[ue],S.format!==Gn)if(pe!==null)if(de){if(we)if(S.layerUpdates.size>0){let Le=cd(j.width,j.height,S.format,S.type);for(let Ce of S.layerUpdates){let et=j.data.subarray(Ce*Le/j.data.BYTES_PER_ELEMENT,(Ce+1)*Le/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Ce,j.width,j.height,1,pe,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,te.depth,pe,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,O,j.width,j.height,te.depth,0,j.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,te.depth,pe,Be,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,O,j.width,j.height,te.depth,0,pe,Be,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{de&&ve&&t.texStorage2D(n.TEXTURE_2D,ke,O,ce[0].width,ce[0].height);for(let ue=0,Ze=ce.length;ue<Ze;ue++)j=ce[ue],S.format!==Gn?pe!==null?de?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,j.width,j.height,pe,j.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,O,j.width,j.height,0,j.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?we&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,j.width,j.height,pe,Be,j.data):t.texImage2D(n.TEXTURE_2D,ue,O,j.width,j.height,0,pe,Be,j.data)}else if(S.isDataArrayTexture)if(de){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,O,te.width,te.height,te.depth),we)if(S.layerUpdates.size>0){let ue=cd(te.width,te.height,S.format,S.type);for(let Ze of S.layerUpdates){let Le=te.data.subarray(Ze*ue/te.data.BYTES_PER_ELEMENT,(Ze+1)*ue/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,te.width,te.height,1,pe,Be,Le)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,pe,Be,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,te.width,te.height,te.depth,0,pe,Be,te.data);else if(S.isData3DTexture)de?(ve&&t.texStorage3D(n.TEXTURE_3D,ke,O,te.width,te.height,te.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,pe,Be,te.data)):t.texImage3D(n.TEXTURE_3D,0,O,te.width,te.height,te.depth,0,pe,Be,te.data);else if(S.isFramebufferTexture){if(ve)if(de)t.texStorage2D(n.TEXTURE_2D,ke,O,te.width,te.height);else{let ue=te.width,Ze=te.height;for(let Le=0;Le<ke;Le++)t.texImage2D(n.TEXTURE_2D,Le,O,ue,Ze,0,pe,Be,null),ue>>=1,Ze>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==ue){ue.appendChild(te),d.add(S),ue.onpaint=et=>{let Jt=et.changedElements;for(let ci of d)Jt.includes(ci.image)&&(ci.needsUpdate=!0)},ue.requestPaint();return}let Ze;try{Ze=ue.getElementImageDefaultSize(te)}catch(et){if(et.name!=="InvalidStateError")throw et;ue.requestPaint();return}let Le=Math.ceil(Ze.width),Ce=Math.ceil(Ze.height);if(Le===0||Ce===0)return;(ve||R.__width!==Le||R.__height!==Ce)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Le,Ce,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Le,R.__height=Ce),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:Le,height:Ce}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(de&&ve){let ue=Xe(ce[0]);t.texStorage2D(n.TEXTURE_2D,ke,O,ue.width,ue.height)}for(let ue=0,Ze=ce.length;ue<Ze;ue++)j=ce[ue],de?we&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,pe,Be,j):t.texImage2D(n.TEXTURE_2D,ue,O,pe,Be,j);S.generateMipmaps=!1}else if(de){if(ve){let ue=Xe(te);t.texStorage2D(n.TEXTURE_2D,ke,O,ue.width,ue.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Be,te)}else t.texImage2D(n.TEXTURE_2D,0,O,pe,Be,te);_(S)&&S.mipmapsAutoUpdate===!0&&w(le),ge.__version=fe.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ln(R,S,W){if(S.image.length!==6)return;let le=Fe(R,S),ne=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);let fe=i.get(ne);if(ne.version!==fe.__version||le===!0){t.activeTexture(n.TEXTURE0+W);let ge=rt.getPrimaries(rt.workingColorSpace),$=S.colorSpace===as?null:rt.getPrimaries(S.colorSpace),te=S.colorSpace===as||ge===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let pe=S.isCompressedTexture||S.image[0].isCompressedTexture,Be=S.image[0]&&S.image[0].isDataTexture,O=[];for(let Ce=0;Ce<6;Ce++)!pe&&!Be?O[Ce]=v(S.image[Ce],!0,s.maxCubemapSize):O[Ce]=Be?S.image[Ce].image:S.image[Ce],O[Ce]=Ge(S,O[Ce]);let j=O[0],ce=r.convert(S.format,S.colorSpace),de=r.convert(S.type),ve=y(S.internalFormat,ce,de,S.normalized,S.colorSpace),we=S.isVideoTexture!==!0,ke=fe.__version===void 0||le===!0,ue=ne.dataReady,Ze=M(S,j);Ne(n.TEXTURE_CUBE_MAP,S);let Le;if(S.isDepthTexture){if(ve=g(S.format===Pi,S.type),ke)if(we)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,j.width,j.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ve,j.width,j.height,0,ce,de,null)}else if(pe){we&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,ve,j.width,j.height);for(let Ce=0;Ce<6;Ce++){Le=O[Ce].mipmaps;for(let et=0;et<Le.length;et++){let Jt=Le[et];S.format!==Gn?ce!==null?we?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et,0,0,Jt.width,Jt.height,ce,Jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et,ve,Jt.width,Jt.height,0,Jt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et,0,0,Jt.width,Jt.height,ce,de,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et,ve,Jt.width,Jt.height,0,ce,de,Jt.data)}}}else{if(Le=S.mipmaps,we&&ke){Le.length>0&&Ze++;let Ce=Xe(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,ve,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Be){we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,O[Ce].width,O[Ce].height,ce,de,O[Ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ve,O[Ce].width,O[Ce].height,0,ce,de,O[Ce].data);for(let et=0;et<Le.length;et++){let ci=Le[et].image[Ce].image;we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et+1,0,0,ci.width,ci.height,ce,de,ci.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et+1,ve,ci.width,ci.height,0,ce,de,ci.data)}}else{we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ce,de,O[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ve,ce,de,O[Ce]);for(let et=0;et<Le.length;et++){let Jt=Le[et];we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et+1,0,0,ce,de,Jt.image[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,et+1,ve,ce,de,Jt.image[Ce])}}}_(S)&&S.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),fe.__version=ne.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Mt(R,S,W,le,ne,fe){let ge=r.convert(W.format,W.colorSpace),$=r.convert(W.type),te=y(W.internalFormat,ge,$,W.normalized,W.colorSpace),pe=i.get(S),Be=i.get(W);if(Be.__renderTarget=S,!pe.__hasExternalTextures){let O=Math.max(1,S.width>>fe),j=Math.max(1,S.height>>fe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,fe,te,O,j,S.depth,0,ge,$,null):t.texImage2D(ne,fe,te,O,j,0,ge,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ne,Be.__webglTexture,0,Lt(S)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ne,Be.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xn(R,S,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let le=S.depthTexture,ne=le&&le.isDepthTexture?le.type:null,fe=g(S.stencilBuffer,ne),ge=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(S),fe,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(S),fe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,fe,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,R)}else{let le=S.textures;for(let ne=0;ne<le.length;ne++){let fe=le[ne],ge=r.convert(fe.format,fe.colorSpace),$=r.convert(fe.type),te=y(fe.internalFormat,ge,$,fe.normalized,fe.colorSpace);me(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(S),te,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(S),te,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,te,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(R,S,W){let le=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(S.depthTexture);ne.__renderTarget=S;let fe=le?S.depthTexture.image[0]:S.depthTexture.image;(!ne.__webglTexture||fe.width!==S.width||fe.height!==S.height)&&(fe.width=S.width,fe.height=S.height,S.depthTexture.needsUpdate=!0),le?Z(S.depthTexture,0):J(S.depthTexture,0);let ge=ne.__webglTexture,$=Lt(S),te=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,pe=S.depthTexture.format===Pi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ri)me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,te,ge,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,pe,te,ge,0);else if(S.depthTexture.format===Pi)me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,te,ge,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,pe,te,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fn(R){let S=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let le=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),le){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,le.removeEventListener("dispose",ne)};le.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=le}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)Vt(S.__webglFramebuffer[le],R,le);else R.texture.mipmaps.length>0?Vt(S.__webglFramebuffer[0],R,0):Vt(S.__webglFramebuffer,R,0);else if(W){S.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[le]),S.__webglDepthbuffer[le]===void 0)S.__webglDepthbuffer[le]=n.createRenderbuffer(),xn(S.__webglDepthbuffer[le],R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),xn(S.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Kn(R,S,W){let le=i.get(R);S!==void 0&&Mt(le.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Fn(R)}function Xn(R){let S=R.texture,W=i.get(R),le=i.get(S);R.addEventListener("dispose",U),T(R);let ne=R.textures,fe=R.isWebGLCubeRenderTarget===!0,ge=ne.length>1;if(ge||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=S.version,a.memory.textures++),fe){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let te=0;te<S.mipmaps.length;te++)W.__webglFramebuffer[$][te]=n.createFramebuffer()}else W.__webglFramebuffer[$]=n.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)W.__webglFramebuffer[$]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ge)for(let $=0,te=ne.length;$<te;$++){let pe=i.get(ne[$]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&me(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<ne.length;$++){let te=ne[$];W.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let pe=r.convert(te.format,te.colorSpace),Be=r.convert(te.type),O=y(te.internalFormat,pe,Be,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),j=Lt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,O,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,W.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),xn(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Ne(n.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)Mt(W.__webglFramebuffer[$][te],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,te);else Mt(W.__webglFramebuffer[$],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);_(S)?w(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let $=0,te=ne.length;$<te;$++){let pe=ne[$],Be=i.get(pe),O=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,Be.__webglTexture),Ne(O,pe),Mt(W.__webglFramebuffer,R,pe,n.COLOR_ATTACHMENT0+$,O,0),_(pe)&&w(O)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,le.__webglTexture),Ne($,S),S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)Mt(W.__webglFramebuffer[te],R,S,n.COLOR_ATTACHMENT0,$,te);else Mt(W.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,$,0);_(S)?w($):S.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Fn(R)}function z(R){let S=R.textures;for(let W=0,le=S.length;W<le;W++){let ne=S[W];if(_(ne)&&ne.mipmapsAutoUpdate===!0){let fe=C(R),ge=i.get(ne).__webglTexture;t.bindTexture(fe,ge),w(fe),t.unbindTexture()}}}let qn=[];function Dt(R){if(R.samples>0){if(me(R)===!1){let S=R.textures,W=R.width,le=R.height,ne=n.COLOR_BUFFER_BIT,fe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(R),$=S.length>1;if($)for(let pe=0;pe<S.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let pe=0;pe<S.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let Be=i.get(S[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Be,0)}n.blitFramebuffer(0,0,W,le,0,0,W,le,ne,n.NEAREST),l===!0&&(qn.length=0,qn.push(n.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&qn.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let pe=0;pe<S.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let Be=i.get(S[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,Be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Lt(R){return Math.min(s.maxSamples,R.samples)}function me(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Kt(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function Ge(R,S){let W=R.colorSpace,le=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Ua&&W!==as&&(rt.getTransfer(W)===At?(le!==Gn||ne!==Tn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",W)),S}function Xe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Me,this.resetTextureUnits=V,this.getTextureUnits=ee,this.setTextureUnits=ie,this.setTexture2D=J,this.setTexture2DArray=Y,this.setTexture3D=ae,this.setTextureCube=Z,this.rebindTextures=Kn,this.setupRenderTarget=Xn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Fn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=me,this.dispose=N}function ry(n,e){function t(i,s=as){let r,a=rt.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ro)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yh)return n.BYTE;if(i===jh)return n.SHORT;if(i===ia)return n.UNSIGNED_SHORT;if(i===dc)return n.INT;if(i===xi)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===bn)return n.HALF_FLOAT;if(i===$h)return n.ALPHA;if(i===ao)return n.RGB;if(i===Gn)return n.RGBA;if(i===Ri)return n.DEPTH_COMPONENT;if(i===Pi)return n.DEPTH_STENCIL;if(i===mc)return n.RED;if(i===gc)return n.RED_INTEGER;if(i===Is)return n.RG;if(i===Ac)return n.RG_INTEGER;if(i===xc)return n.RGBA_INTEGER;if(i===oo||i===lo||i===co||i===uo)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===Mc||i===yc||i===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cc||i===bc||i===_c||i===Sc||i===Ec||i===ho||i===Bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cc||i===bc)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_c)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sc)return r.COMPRESSED_R11_EAC;if(i===Ec)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ho)return r.COMPRESSED_RG11_EAC;if(i===Bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Tc||i===Ic||i===Rc||i===Dc||i===Lc||i===Nc||i===Fc||i===Pc||i===Uc||i===Oc||i===Hc||i===Gc||i===kc||i===Qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ic)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zc||i===Vc||i===Jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zc)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wc||i===Kc||i===fo||i===Xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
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

}`,vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new It({vertexShader:ay,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new an(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Md=class extends Di{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,m=null,A=null,x=typeof XRWebGLBinding<"u",p=new vd,f={},v=t.getContextAttributes(),_=null,w=null,C=[],y=[],g=new We,M=null,T=null,B=new yn;B.viewport=new yt;let D=new yn;D.viewport=new yt;let U=[B,D],b=new uc,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let J=C[Q];return J===void 0&&(J=new jr,C[Q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Q){let J=C[Q];return J===void 0&&(J=new jr,C[Q]=J),J.getGripSpace()},this.getHand=function(Q){let J=C[Q];return J===void 0&&(J=new jr,C[Q]=J),J.getHandSpace()};function F(Q){let J=y.indexOf(Q.inputSource);if(J===-1)return;let Y=C[J];Y!==void 0&&(Y.update(Q.inputSource,Q.frame,c||a),Y.dispatchEvent({type:Q.type,data:Q.inputSource}))}function P(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",k);for(let Q=0;Q<C.length;Q++){let J=y[Q];J!==null&&(y[Q]=null,C[Q].disconnect(J))}I=null,N=null,p.reset();for(let Q in f)delete f[Q];if(e.setRenderTarget(_),m=null,h=null,d=null,s=null,w=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),T!==null){let Q=T.camera;Q.fov=T.fov,Q.zoom=T.zoom,Q.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",P),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,ae=null,Z=null;v.depth&&(Z=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=v.stencil?Pi:Ri,ae=v.stencil?lr:xi);let se={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(se),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Gt(h.textureWidth,h.textureHeight,{format:Gn,type:Tn,depthTexture:new ns(h.textureWidth,h.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Y={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Gt(m.framebufferWidth,m.framebufferHeight,{format:Gn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(Q){for(let J=0;J<Q.removed.length;J++){let Y=Q.removed[J],ae=y.indexOf(Y);ae>=0&&(y[ae]=null,C[ae].disconnect(Y))}for(let J=0;J<Q.added.length;J++){let Y=Q.added[J],ae=y.indexOf(Y);if(ae===-1){for(let se=0;se<C.length;se++)if(se>=y.length){y.push(Y),ae=se;break}else if(y[se]===null){y[se]=Y,ae=se;break}if(ae===-1)break}let Z=C[ae];Z&&Z.connect(Y)}}function L(Q,J){J===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(J.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let J=Q.near,Y=Q.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(Y=p.depthFar)),b.near=D.near=B.near=J,b.far=D.far=B.far=Y,(I!==b.near||N!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,N=b.far),b.layers.mask=Q.layers.mask|6,B.layers.mask=b.layers.mask&-5,D.layers.mask=b.layers.mask&-3;let ae=Q.parent,Z=b.cameras;L(b,ae);for(let se=0;se<Z.length;se++)L(Z[se],ae);b.projectionMatrix.copy(B.projectionMatrix),b.projectionMatrixInverse.copy(B.projectionMatrixInverse),T===null&&Q.isPerspectiveCamera&&(T={camera:Q,fov:Q.fov,zoom:Q.zoom}),V(Q,b,ae)};function V(Q,J,Y){Y===null?Q.matrix.copy(J.matrixWorld):(Q.matrix.copy(Y.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(J.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(J.projectionMatrix),Q.projectionMatrixInverse.copy(J.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Hl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(b)},this.getCameraTexture=function(Q){return f[Q]};let ee=null;function ie(Q,J){if(u=J.getViewerPose(c||a),A=J,u!==null){let Y=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let ae=!1;Y.length!==b.cameras.length&&(b.cameras.length=0,ae=!0);for(let re=0;re<Y.length;re++){let Ne=Y[re],Fe=null;if(m!==null)Fe=m.getViewport(Ne);else{let ft=d.getViewSubImage(h,Ne);Fe=ft.viewport,re===0&&(e.setRenderTargetTextures(w,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(w))}let Ye=U[re];Ye===void 0&&(Ye=new yn,Ye.layers.enable(re),Ye.viewport=new yt,U[re]=Ye),Ye.matrix.fromArray(Ne.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Ne.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),re===0&&(b.matrix.copy(Ye.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ae===!0&&b.cameras.push(Ye)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let re=d.getDepthInformation(Y[0]);re&&re.isValid&&re.texture&&p.init(re,s.renderState)}if(Z&&Z.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let re=0;re<Y.length;re++){let Ne=Y[re].camera;if(Ne){let Fe=f[Ne];Fe||(Fe=new ja,f[Ne]=Fe);let Ye=d.getCameraImage(Ne);Fe.sourceTexture=Ye}}}}for(let Y=0;Y<C.length;Y++){let ae=y[Y],Z=C[Y];ae!==null&&Z!==void 0&&Z.update(ae,J,c||a)}ee&&ee(Q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),A=null}let Me=new Qm;Me.setAnimationLoop(ie),this.setAnimationLoop=function(Q){ee=Q},this.dispose=function(){}}},ly=new je,Zm=new Ke;Zm.set(-1,0,0,0,1,0,0,0,1);function cy(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,ad(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,v,_,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),h(p,f),f.isMeshPhysicalMaterial&&m(p,f,w)):f.isMeshMatcapMaterial?(r(p,f),A(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,v,_):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===tn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===tn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let v=e.get(f),_=v.envMap,w=v.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(w)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zm),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,v,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*v,p.scale.value=_*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,v){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let v=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uy(n,e,t,i){let s={},r={};function a(v,_){let w=_.program;i.uniformBlockBinding(v,w,s[v.id])}function o(v,_){let w=s[v.id];w===void 0&&(A(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",p));let C=_.program;i.updateUBOMapping(v,C);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let _=n.createBuffer(),w=v.__size,C=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,C),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],w=v.uniforms,C=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let y=0,g=w.length;y<g;y++){let M=w[y];if(Array.isArray(M))for(let T=0,B=M.length;T<B;T++)u(M[T],y,T,C);else u(M,y,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,_,w,C){if(h(v,_,w,C)===!0){let y=v.__offset,g=v.value;if(Array.isArray(g)){let M=0;for(let T=0;T<g.length;T++){let B=g[T],D=x(B,!0);d(B,v.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function d(v,_,w){typeof v=="number"||typeof v=="boolean"?_[w]=v:v.isMatrix3?(_[w]=v.elements[0],_[w+1]=v.elements[1],_[w+2]=v.elements[2],_[w+3]=0,_[w+4]=v.elements[3],_[w+5]=v.elements[4],_[w+6]=v.elements[5],_[w+7]=0,_[w+8]=v.elements[6],_[w+9]=v.elements[7],_[w+10]=v.elements[8],_[w+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-w),w):v.toArray(_,w)}function h(v,_,w,C){let y=v.value,g=_+"_"+w;if(Array.isArray(y)){C[g]===void 0&&(C[g]=[]);let M=C[g],T=!1;for(let B=0;B<y.length;B++)m(y[B],M,B)===!0&&(T=!0);return T}return m(y,C,g)}function m(v,_,w){if(_[w]===void 0)return typeof v=="number"||typeof v=="boolean"?_[w]=v:ArrayBuffer.isView(v)?_[w]=v.slice():_[w]=v.clone(),!0;{let C=_[w];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return _[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function A(v){let _=v.uniforms,w=0,C=16;for(let g=0,M=_.length;g<M;g++){let T=Array.isArray(_[g])?_[g]:[_[g]];for(let B=0,D=T.length;B<D;B++){let U=T[B],b=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(_[g])||Array.isArray(U.value),N=w;for(let P=0,k=b.length;P<k;P++){let L=b[P],V=x(L,I),ee=w%C,ie=ee%V.boundary,Me=ee+ie;w+=ie,Me!==0&&C-Me<V.storage&&(w+=C-Me),P===0&&(N=w),w+=V.storage}let F=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new F((w-N)/Float32Array.BYTES_PER_ELEMENT),U.__offset=N}}let y=w%C;return y>0&&(w+=C-y),v.__size=w,v.__cache={},this}function x(v,_){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):He("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(v){let _=v.target;_.removeEventListener("dispose",p),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}var hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function dy(){return Ui===null&&(Ui=new Wa(hy,16,16,Is,bn),Ui.name="DFG_LUT",Ui.minFilter=Ht,Ui.magFilter=Ht,Ui.wrapS=Ti,Ui.wrapT=Ti,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var nu=class{constructor(e={}){let{canvas:t=hm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Tn}=e;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=a;let x=m,p=new Set([xc,Ac,gc]),f=new Set([Tn,xi,ia,lr,fc,pc]),v=new Uint32Array(4),_=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,y=null,g=[],M=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,D=!1,U=null,b=null,I=null,N=null;this._outputColorSpace=rn;let F=0,P=0,k=null,L=-1,V=null,ee=new yt,ie=new yt,Me=null,Q=new _e(0),J=0,Y=t.width,ae=t.height,Z=1,se=null,ye=null,re=new yt(0,0,Y,ae),Ne=new yt(0,0,Y,ae),Fe=!1,Ye=new Cs,ft=new zl,_t=!1,ln=!1,Mt=new je,xn=new H,Vt=new yt,Fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kn=!1;function Xn(){return k===null?Z:1}let z=i;function qn(E,G){return t.getContext(E,G)}let Dt,Lt,me,Kt,Ge,Xe,R,S,W,le,ne,fe,ge,$,te,pe,Be,O,j,ce,de,ve,we;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),z===null){let G="webgl2";if(z=qn(G,E),z===null)throw qn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(E){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Qe("WebGLRenderer: "+E.message),E}function ke(){Dt=new C1(z),Dt.init(),de=new ry(z,Dt),Lt=new d1(z,Dt,e,de),me=new iy(z,Dt),Lt.reversedDepthBuffer&&h&&me.buffers.depth.setReversed(!0),b=z.createFramebuffer(),I=z.createFramebuffer(),N=z.createFramebuffer(),Kt=new S1(z),Ge=new zM,Xe=new sy(z,Dt,me,Ge,Lt,de,Kt),R=new w1(B),S=new _A(z),ve=new u1(z,S),W=new b1(z,S,Kt,ve),le=new B1(z,W,S,ve,Kt),O=new E1(z,Lt,Xe),te=new f1(Ge),ne=new QM(B,R,Dt,Lt,ve,te),fe=new cy(B,Ge),ge=new JM,$=new jM(Dt),Be=new c1(B,R,me,le,A,l),pe=new ny(B,le,Lt),we=new uy(z,Kt,Lt,me),j=new h1(z,Dt,Kt),ce=new _1(z,Dt,Kt),Kt.programs=ne.programs,B.capabilities=Lt,B.extensions=Dt,B.properties=Ge,B.renderLists=ge,B.shadowMap=pe,B.state=me,B.info=Kt}x!==Tn&&(T=new I1(x,t.width,t.height,o,s,r));let ue=new Md(B,z);this.xr=ue,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=Dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(E){E===void 0||E===Z||(Z=E,this.setSize(Y,ae,!1))},this.getSize=function(E){return E.set(Y,ae)},this.setSize=function(E,G,q=!0){if(ue.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,ae=G,t.width=Math.floor(E*Z),t.height=Math.floor(G*Z),q===!0&&(t.style.width=E+"px",t.style.height=G+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(Y*Z,ae*Z).floor()},this.setDrawingBufferSize=function(E,G,q){Y=E,ae=G,Z=q,t.width=Math.floor(E*q),t.height=Math.floor(G*q),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(x===Tn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ee)},this.getViewport=function(E){return E.copy(re)},this.setViewport=function(E,G,q,K){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,G,q,K),me.viewport(ee.copy(re).multiplyScalar(Xn()).round())},this.getScissor=function(E){return E.copy(Ne)},this.setScissor=function(E,G,q,K){E.isVector4?Ne.set(E.x,E.y,E.z,E.w):Ne.set(E,G,q,K),me.scissor(ie.copy(Ne).multiplyScalar(Xn()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(E){me.setScissorTest(Fe=E)},this.setOpaqueSort=function(E){se=E},this.setTransparentSort=function(E){ye=E},this.getClearColor=function(E){return E.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,q=!0){let K=0;if(E){let X=!1;if(k!==null){let Ae=k.texture.format;X=p.has(Ae)}if(X){let Ae=k.texture.type,Te=f.has(Ae),xe=Be.getClearColor(),Se=Be.getClearAlpha(),Oe=xe.r,Je=xe.g,st=xe.b;Te?(v[0]=Oe,v[1]=Je,v[2]=st,v[3]=Se,z.clearBufferuiv(z.COLOR,0,v)):(_[0]=Oe,_[1]=Je,_[2]=st,_[3]=Se,z.clearBufferiv(z.COLOR,0,_))}else K|=z.COLOR_BUFFER_BIT}G&&(K|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),T!==null&&T.dispose(),Be.dispose(),ge.dispose(),$.dispose(),Xe.dispose(),Ge.dispose(),R.dispose(),le.dispose(),W.dispose(),ve.dispose(),we.dispose(),ne.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Qf),ue.removeEventListener("sessionend",zf),Ks.stop()};function Ze(E){E.preventDefault(),Ga("WebGLRenderer: Context Lost."),D=!0}function Le(){Ga("WebGLRenderer: Context Restored."),D=!1;let E=Kt.autoReset,G=pe.enabled,q=pe.autoUpdate,K=pe.needsUpdate,X=pe.type;ke(),Kt.autoReset=E,pe.enabled=G,pe.autoUpdate=q,pe.needsUpdate=K,pe.type=X}function Ce(E){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function et(E){let G=E.target;G.removeEventListener("dispose",et),Jt(G)}function Jt(E){ci(E),Ge.remove(E)}function ci(E){let G=Ge.get(E).programs;G!==void 0&&(G.forEach(function(q){ne.releaseProgram(q)}),(E.isShaderMaterial||E.isNodeMaterial)&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,q,K,X,Ae){G===null&&(G=Fn);let Te=X.isMesh&&X.matrixWorld.determinantAffine()<0,xe=Fg(E,G,q,K,X);me.setMaterial(K,Te);let Se=q.index,Oe=1;if(K.wireframe===!0){if(Se=W.getWireframeAttribute(q),Se===void 0)return;Oe=2}let Je=q.drawRange,st=q.attributes.position,De=Je.start*Oe,nt=(Je.start+Je.count)*Oe;Ae!==null&&(De=Math.max(De,Ae.start*Oe),nt=Math.min(nt,(Ae.start+Ae.count)*Oe)),Se!==null?(De=Math.max(De,0),nt=Math.min(nt,Se.count)):st!=null&&(De=Math.max(De,0),nt=Math.min(nt,st.count));let Ot=nt-De;if(Ot<0||Ot===1/0)return;ve.setup(X,K,xe,q,Se);let St,Ct=j;if(Se!==null&&(St=S.get(Se),Ct=ce,Ct.setIndex(St)),X.isMesh)K.wireframe===!0?(me.setLineWidth(K.wireframeLinewidth*Xn()),Ct.setMode(z.LINES)):Ct.setMode(z.TRIANGLES);else if(X.isLine){let cn=K.linewidth;cn===void 0&&(cn=1),me.setLineWidth(cn*Xn()),X.isLineSegments?Ct.setMode(z.LINES):X.isLineLoop?Ct.setMode(z.LINE_LOOP):Ct.setMode(z.LINE_STRIP)}else X.isPoints?Ct.setMode(z.POINTS):X.isSprite&&Ct.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let cn=X._multiDrawStarts,Ie=X._multiDrawCounts,vn=X._multiDrawCount,mt=Se?S.get(Se).bytesPerElement:1,Xs=Ge.get(K).currentProgram.getUniforms();for(let un=0;un<vn;un++)Xs.setValue(z,"_gl_DrawID",un),Ct.render(cn[un]/mt,Ie[un])}else if(X.isInstancedMesh)Ct.renderInstances(De,Ot,X.count);else if(q.isInstancedBufferGeometry){let cn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ie=Math.min(q.instanceCount,cn);Ct.renderInstances(De,Ot,Ie)}else Ct.render(De,Ot)};function kf(E,G,q,K){U!==null&&E.isNodeMaterial&&U.setObject(K,E),_t===!0&&te.setState(E,q,!1),E.transparent===!0&&E.side===Yt&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,Ba(E,G,K),E.side=Fi,E.needsUpdate=!0,Ba(E,G,K),E.side=Yt):Ba(E,G,K)}this.compile=function(E,G,q=null){q===null&&(q=E),U!==null&&U.renderStart(E,G,q),y=$.get(q),y.init(G),M.push(y),q.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),E!==q&&E.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),ln=this.localClippingEnabled,_t=te.init(this.clippingPlanes,ln),_t===!0&&te.setGlobalState(this.clippingPlanes,G),U!==null&&pe.render(y.state.shadowsArray,q,G);let K=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let Te=0;Te<Ae.length;Te++){let xe=Ae[Te];kf(xe,q,G,X),K.add(xe)}else kf(Ae,q,G,X),K.add(Ae)}),y=M.pop(),U!==null&&U.renderEnd(),K},this.compileAsync=function(E,G,q=null){let K=this.compile(E,G,q);return new Promise(X=>{function Ae(){if(K.forEach(function(Te){let Se=Ge.get(Te).currentProgram;(Se===void 0||Se.isReady())&&K.delete(Te)}),K.size===0){X(E);return}setTimeout(Ae,10)}Dt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let eh=null;function Lg(E){eh&&eh(E)}function Qf(){Ks.stop()}function zf(){Ks.start()}let Ks=new Qm;Ks.setAnimationLoop(Lg),typeof self<"u"&&Ks.setContext(self),this.setAnimationLoop=function(E){eh=E,ue.setAnimationLoop(E),E===null?Ks.stop():Ks.start()},ue.addEventListener("sessionstart",Qf),ue.addEventListener("sessionend",zf),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(E,G);let q=ue.enabled===!0&&ue.isPresenting===!0,K=T!==null&&(k===null||q)&&T.begin(B,k);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(G),G=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(B,E,G,k),y=$.get(E,M.length),y.init(G),y.state.textureUnits=Xe.getTextureUnits(),M.push(y),Mt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ft.setFromArrayCamera(G):Ye.setFromProjectionMatrix(Mt,jn,G.reversedDepth),ln=this.localClippingEnabled,_t=te.init(this.clippingPlanes,ln),C=ge.get(E,g.length),C.init(),g.push(C),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Te=B.xr.getDepthSensingMesh();Te!==null&&th(Te,G,-1/0,B.sortObjects)}th(E,G,0,B.sortObjects),C.finish(),U!==null&&U.updateLights(y.state.lightsArray),B.sortObjects===!0&&C.sort(se,ye),Kn=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Kn&&Be.addToRenderList(C,E),this.info.autoReset===!0&&this.info.reset(),_t===!0&&te.beginShadows();let X=y.state.shadowsArray;if(pe.render(X,E,G),_t===!0&&te.endShadows(),(K&&T.hasRenderPass())===!1){let Te=C.opaque,xe=C.transmissive;if(y.setupLights(),G.isArrayCamera){let Se=G.cameras;if(xe.length>0)for(let Oe=0,Je=Se.length;Oe<Je;Oe++){let st=Se[Oe];Jf(Te,xe,E,st)}Kn&&Be.render(E);for(let Oe=0,Je=Se.length;Oe<Je;Oe++){let st=Se[Oe];Vf(C,E,st,st.viewport)}}else xe.length>0&&Jf(Te,xe,E,G),Kn&&Be.render(E),Vf(C,E,G)}k!==null&&P===0&&(Xe.updateMultisampleRenderTarget(k),Xe.updateRenderTargetMipmap(k)),K&&T.end(B),E.isScene===!0&&E.onAfterRender(B,E,G),ve.resetDefaultState(),L=-1,V=null,M.pop(),M.length>0?(y=M[M.length-1],Xe.setTextureUnits(y.state.textureUnits),_t===!0&&te.setGlobalState(B.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,U!==null&&U.renderEnd()};function th(E,G,q,K){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let Te=G.isArrayCamera?ft:Ye;if(!E.frustumCulled||E.intersectsFrustum(Te)){K&&Vt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);let xe=le.update(E),Se=E.material;Se.visible&&C.push(E,xe,Se,q,Vt.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let Te=G.isArrayCamera?ft:Ye;if(!E.frustumCulled||E.intersectsFrustum(Te)){let xe=le.update(E),Se=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Vt.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Vt.copy(xe.boundingSphere.center)),Vt.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(Se)){let Oe=xe.groups;for(let Je=0,st=Oe.length;Je<st;Je++){let De=Oe[Je],nt=Se[De.materialIndex];nt&&nt.visible&&C.push(E,xe,nt,q,Vt.z,De,G)}}else Se.visible&&C.push(E,xe,Se,q,Vt.z,null,G)}}}let Ae=E.children;for(let Te=0,xe=Ae.length;Te<xe;Te++)th(Ae[Te],G,q,K)}function Vf(E,G,q,K){let{opaque:X,transmissive:Ae,transparent:Te}=E;y.setupLightsView(q),_t===!0&&te.setGlobalState(B.clippingPlanes,q),K&&me.viewport(ee.copy(K)),X.length>0&&Yo(X,G,q),Ae.length>0&&Yo(Ae,G,q),Te.length>0&&Yo(Te,G,q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Jf(E,G,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[K.id]===void 0){let De=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[K.id]=new Gt(1,1,{generateMipmaps:!0,type:De?bn:Tn,minFilter:rs,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Ae=y.state.transmissionRenderTarget[K.id],Te=K.viewport||ee;Ae.setSize(Te.z*B.transmissionResolutionScale,Te.w*B.transmissionResolutionScale);let xe=B.getRenderTarget(),Se=B.getActiveCubeFace(),Oe=B.getActiveMipmapLevel();B.setRenderTarget(Ae),B.getClearColor(Q),J=B.getClearAlpha(),J<1&&B.setClearColor(16777215,.5),B.clear(),Kn&&Be.render(q);let Je=B.toneMapping;B.toneMapping=$n;let st=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),y.setupLightsView(K),_t===!0&&te.setGlobalState(B.clippingPlanes,K),Yo(E,q,K),Xe.updateMultisampleRenderTarget(Ae),Xe.updateRenderTargetMipmap(Ae),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let nt=0,Ot=G.length;nt<Ot;nt++){let St=G[nt],{object:Ct,geometry:cn,material:Ie,group:vn}=St;if(Ie.side===Yt&&Ct.layers.test(K.layers)){let mt=Ie.side;Ie.side=tn,Ie.needsUpdate=!0,Wf(Ct,q,K,cn,Ie,vn),Ie.side=mt,Ie.needsUpdate=!0,De=!0}}De===!0&&(Xe.updateMultisampleRenderTarget(Ae),Xe.updateRenderTargetMipmap(Ae))}B.setRenderTarget(xe,Se,Oe),B.setClearColor(Q,J),st!==void 0&&(K.viewport=st),B.toneMapping=Je}function Yo(E,G,q){let K=G.isScene===!0?G.overrideMaterial:null;for(let X=0,Ae=E.length;X<Ae;X++){let Te=E[X],{object:xe,geometry:Se,group:Oe}=Te,Je=Te.material;Je.allowOverride===!0&&K!==null&&(Je=K),xe.layers.test(q.layers)&&Wf(xe,G,q,Se,Je,Oe)}}function Wf(E,G,q,K,X,Ae){U!==null&&X.isNodeMaterial&&U.setObject(E,X),E.onBeforeRender(B,G,q,K,X,Ae),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(B,G,q,K,E,Ae),X.transparent===!0&&X.side===Yt&&X.forceSinglePass===!1?(X.side=tn,X.needsUpdate=!0,B.renderBufferDirect(q,G,K,X,E,Ae),X.side=Fi,X.needsUpdate=!0,B.renderBufferDirect(q,G,K,X,E,Ae),X.side=Yt):B.renderBufferDirect(q,G,K,X,E,Ae),E.onAfterRender(B,G,q,K,X,Ae)}function Kf(E){let G=0;for(let q of E)q.texture!==null&&G++;return G}function Ba(E,G,q){G.isScene!==!0&&(G=Fn);let K=Ge.get(E),X=y.state.lights,Ae=y.state.shadowsArray,Te=X.state.version,xe=ne.getParameters(E,X.state,Ae,G,q,y.state.lightProbeGridArray),Se=ne.getProgramCacheKey(xe),Oe=K.programs;K.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;let Je=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;K.envMap=R.get(E.envMap||K.environment,Je),K.envMapRotation=K.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",et),Oe=new Map,K.programs=Oe,K.programVariants=new Map);let st=Oe.get(Se);if(st!==void 0){if(K.currentProgram===st&&K.lightsStateVersion===Te)return qf(E,xe),st}else xe.uniforms=ne.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,q,xe),E.onBeforeCompile(xe,B),st=ne.acquireProgram(xe,Se),Oe.set(Se,st),K.uniforms=xe.uniforms;let De=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(De.clippingPlanes=te.uniform),qf(E,xe),K.needsLights=Ug(E),K.lightsStateVersion=Te,K.needsLights&&(De.ambientLightColor.value=X.state.ambient,De.sunLights.value=X.state.sun,De.sunLightShadows.value=X.state.sunShadow,De.directionalLights.value=X.state.directional,De.directionalLightShadows.value=X.state.directionalShadow,De.spotLights.value=X.state.spot,De.spotLightShadows.value=X.state.spotShadow,De.rectAreaLights.value=X.state.rectArea,De.ltc_1.value=X.state.rectAreaLTC1,De.ltc_2.value=X.state.rectAreaLTC2,De.pointLights.value=X.state.point,De.pointLightShadows.value=X.state.pointShadow,De.hemisphereLights.value=X.state.hemi,De.sunShadowMatrix.value=X.state.sunShadowMatrix,De.sunShadowCascade.value=X.state.sunShadowCascade,De.directionalShadowMatrix.value=X.state.directionalShadowMatrix,De.spotLightMatrix.value=X.state.spotLightMatrix,De.spotLightMap.value=X.state.spotLightMap,De.pointShadowMatrix.value=X.state.pointShadowMatrix),K.numLightProbeGrids=Kf(y.state.lightProbeGridArray),K.currentProgram=st,K.uniformsList=null,st}function Ng(E,G,q,K,X){let Ae=Ge.get(E),Te=Ae.currentProgram.id+","+K+","+X,xe=Ae.programVariants.get(Te);return xe===void 0?(xe=Ba(E,G,q),Ae.programVariants.set(Te,xe)):(Ae.currentProgram=xe,Ae.uniformsList=null,Ae.outputColorSpace=K,Ae.toneMapping=X),xe}function Xf(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=ra.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function qf(E,G){let q=Ge.get(E);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function Fg(E,G,q,K,X){G.isScene!==!0&&(G=Fn),Xe.resetTextureUnits();let Ae=G.fog,Te=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,xe=k===null?B.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:rt.workingColorSpace,Se=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Oe=R.get(K.envMap||Te,Se),Je=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,st=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),De=!!q.morphAttributes.position,nt=!!q.morphAttributes.normal,Ot=!!q.morphAttributes.color,St=$n;K.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(St=B.toneMapping);let Ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,cn=Ct!==void 0?Ct.length:0,Ie=Ge.get(K),vn=y.state.lights;if(_t===!0&&(ln===!0||E!==V)){let Bt=E===V&&K.id===L;te.setState(K,E,Bt)}let mt=!1,Xs=!1;K.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==vn.state.version||X.isBatchedMesh&&Ie.batching===!1||!X.isBatchedMesh&&Ie.batching===!0||X.isBatchedMesh&&Ie.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ie.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ie.instancing===!1||!X.isInstancedMesh&&Ie.instancing===!0||X.isSkinnedMesh&&Ie.skinning===!1||!X.isSkinnedMesh&&Ie.skinning===!0||X.isInstancedMesh&&Ie.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ie.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ie.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ie.instancingMorph===!1&&X.morphTexture!==null||Ie.envMap!==Oe||K.fog===!0&&Ie.fog!==Ae||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==te.numPlanes||Ie.numIntersection!==te.numIntersection)||Ie.vertexAlphas!==Je||Ie.vertexTangents!==st||Ie.morphTargets!==De||Ie.morphNormals!==nt||Ie.morphColors!==Ot||Ie.morphTargetsCount!==cn||Ie.numLightProbeGrids!==Kf(y.state.lightProbeGridArray)?mt=!0:(Ie.outputColorSpace!==xe||Ie.toneMapping!==St)&&(Xs=!0):(mt=!0,Ie.__version=K.version);let un=Ie.currentProgram;(mt===!0||Xs===!0)&&(un=Xs===!0?Ng(K,G,X,xe,St):Ba(K,G,X),U&&K.isNodeMaterial&&U.onUpdateProgram(K,un,Ie));let jo=!1,ms=!1,qs=!1,ht=un.getUniforms(),en=Ie.uniforms;if(me.useProgram(un.program)&&(jo=!0,ms=!0,qs=!0),K.id!==L&&(L=K.id,ms=!0),jo||V!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ht.setValue(z,"projectionMatrix",E.projectionMatrix),ht.setValue(z,"viewMatrix",E.matrixWorldInverse);let Xt=ht.map.cameraPosition;Xt!==void 0&&Xt.setValue(z,xn.setFromMatrixPosition(E.matrixWorld)),Lt.logarithmicDepthBuffer&&ht.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ht.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),V!==E&&(V=E,ms=!0,qs=!0)}if(Ie.needsLights&&(vn.state.sunShadowMap.length>0&&ht.setValue(z,"sunShadowMap",vn.state.sunShadowMap,Xe),vn.state.directionalShadowMap.length>0&&ht.setValue(z,"directionalShadowMap",vn.state.directionalShadowMap,Xe),vn.state.spotShadowMap.length>0&&ht.setValue(z,"spotShadowMap",vn.state.spotShadowMap,Xe),vn.state.pointShadowMap.length>0&&ht.setValue(z,"pointShadowMap",vn.state.pointShadowMap,Xe)),X.isSkinnedMesh){ht.setOptional(z,X,"bindMatrix"),ht.setOptional(z,X,"bindMatrixInverse");let Bt=X.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),ht.setValue(z,"boneTexture",Bt.boneTexture,Xe))}X.isBatchedMesh&&(ht.setOptional(z,X,"batchingTexture"),ht.setValue(z,"batchingTexture",X._matricesTexture,Xe),ht.setOptional(z,X,"batchingIdTexture"),ht.setValue(z,"batchingIdTexture",X._indirectTexture,Xe),ht.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&ht.setValue(z,"batchingColorTexture",X._colorsTexture,Xe));let ui=q.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&O.update(X,q,un),(ms||Ie.receiveShadow!==X.receiveShadow)&&(Ie.receiveShadow=X.receiveShadow,ht.setValue(z,"receiveShadow",X.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(en.envMapIntensity.value=G.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=dy()),ms){if(ht.setValue(z,"toneMappingExposure",B.toneMappingExposure),Ie.needsLights&&Pg(en,qs),Ae&&K.fog===!0&&fe.refreshFogUniforms(en,Ae),fe.refreshMaterialUniforms(en,K,Z,ae,y.state.transmissionRenderTarget[E.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Bt=w,Xt=0;for(let Si of y.state.lightProbeGridArray)Si.texture!==null&&(Bt.textures[Xt]=Si.texture,Bt.min[Xt]=Si.boundingBox.min,Bt.max[Xt]=Si.boundingBox.max,Bt.resolution[Xt]=Si.resolution,Bt.intensity[Xt]=Si.intensity,Xt++);for(let Si in Bt)Bt[Si].length=Xt;en.probesSH.value=Bt.textures,en.probesMin.value=Bt.min,en.probesMax.value=Bt.max,en.probesResolution.value=Bt.resolution,en.probesIntensity.value=Bt.intensity}ra.upload(z,Xf(Ie),en,Xe)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ra.upload(z,Xf(Ie),en,Xe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ht.setValue(z,"center",X.center),ht.setValue(z,"modelViewMatrix",X.modelViewMatrix),ht.setValue(z,"normalMatrix",X.normalMatrix),ht.setValue(z,"modelMatrix",X.matrixWorld),K.uniformsGroups!==void 0){let Bt=K.uniformsGroups;for(let Xt=0,Si=Bt.length;Xt<Si;Xt++){let jf=Bt[Xt];we.update(jf,un),we.bind(jf,un)}}return un}function Pg(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function Ug(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(E,G,q){let K=Ge.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ge.get(E.texture).__webglTexture=G,Ge.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let q=Ge.get(E);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,q=0){k=E,F=G,P=q;let K=null,X=!1,Ae=!1;if(E){let xe=Ge.get(E);if(xe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(z.FRAMEBUFFER,xe.__webglFramebuffer),ee.copy(E.viewport),ie.copy(E.scissor),Me=E.scissorTest,me.viewport(ee),me.scissor(ie),me.setScissorTest(Me),L=-1;return}else if(xe.__webglFramebuffer===void 0)Xe.setupRenderTarget(E);else if(xe.__hasExternalTextures)Xe.rebindTextures(E,Ge.get(E.texture).__webglTexture,Ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Je=E.depthTexture;if(xe.__boundDepthTexture!==Je){if(Je!==null&&Ge.has(Je)&&(E.width!==Je.image.width||E.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(E)}}let Se=E.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(Ae=!0);let Oe=Ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[G])?K=Oe[G][q]:K=Oe[G],X=!0):E.samples>0&&Xe.useMultisampledRTT(E)===!1?K=Ge.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?K=Oe[q]:K=Oe,ee.copy(E.viewport),ie.copy(E.scissor),Me=E.scissorTest}else ee.copy(re).multiplyScalar(Z).round(),ie.copy(Ne).multiplyScalar(Z).round(),Me=Fe;if(q!==0&&(K=b),me.bindFramebuffer(z.FRAMEBUFFER,K)&&me.drawBuffers(E,K),me.viewport(ee),me.scissor(ie),me.setScissorTest(Me),X){let xe=Ge.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,xe.__webglTexture,q)}else if(Ae){let xe=G;for(let Se=0;Se<E.textures.length;Se++){let Oe=Ge.get(E.textures[Se]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Se,Oe.__webglTexture,q,xe)}}else if(E!==null&&q!==0){let xe=Ge.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xe.__webglTexture,q)}L=-1};function Yf(E){let G=Ge.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=Lt.textureFormatReadable(E.format),G.__typeReadable=Lt.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,q,K,X,Ae,Te,xe=0){if(!(E&&E.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se){let Oe=me.getBoundFramebuffer(z.READ_FRAMEBUFFER);me.bindFramebuffer(z.READ_FRAMEBUFFER,Se);try{let Je=E.textures[xe],st=Je.format,De=Je.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xe);let nt=Yf(Je);if(nt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-K&&q>=0&&q<=E.height-X&&z.readPixels(G,q,K,X,de.convert(st),de.convert(De),Ae)}finally{me.bindFramebuffer(z.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,G,q,K,X,Ae,Te,xe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se)if(G>=0&&G<=E.width-K&&q>=0&&q<=E.height-X){let Oe=me.getBoundFramebuffer(z.READ_FRAMEBUFFER);me.bindFramebuffer(z.READ_FRAMEBUFFER,Se);let Je=E.textures[xe],st=Je.format,De=Je.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xe);let nt=Yf(Je);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ot),z.bufferData(z.PIXEL_PACK_BUFFER,Ae.byteLength,z.STREAM_READ),z.readPixels(G,q,K,X,de.convert(st),de.convert(De),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(z.READ_FRAMEBUFFER,Oe);let St=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await fm(z,St,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ot),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ae),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ot),z.deleteSync(St),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,q=0){let K=Math.pow(2,-q),X=Math.floor(E.image.width*K),Ae=Math.floor(E.image.height*K),Te=G!==null?G.x:0,xe=G!==null?G.y:0;Xe.setTexture2D(E,0),me.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,Te,xe,X,Ae),me.unbindTexture()},this.copyTextureToTexture=function(E,G,q=null,K=null,X=0,Ae=0){let Te,xe,Se,Oe,Je,st,De,nt,Ot,St=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if(q!==null)Te=q.max.x-q.min.x,xe=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,Oe=q.min.x,Je=q.min.y,st=q.isBox3?q.min.z:0;else{let ht=Math.pow(2,-X);Te=Math.floor(E.width*ht),xe=Math.floor(E.height*ht),E.isDataArrayTexture?Se=St.depth:E.isData3DTexture?Se=Math.floor(St.depth*ht):Se=1,Oe=0,Je=0,st=0}K!==null?(De=K.x,nt=K.y,Ot=K.z):(De=0,nt=0,Ot=0);let Ct=de.convert(G.format),cn=de.convert(G.type),Ie;G.isData3DTexture?(Xe.setTexture3D(G,0),Ie=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Xe.setTexture2DArray(G,0),Ie=z.TEXTURE_2D_ARRAY):(Xe.setTexture2D(G,0),Ie=z.TEXTURE_2D),me.activeTexture(z.TEXTURE0),me.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),me.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),me.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let vn=me.getParameter(z.UNPACK_ROW_LENGTH),mt=me.getParameter(z.UNPACK_IMAGE_HEIGHT),Xs=me.getParameter(z.UNPACK_SKIP_PIXELS),un=me.getParameter(z.UNPACK_SKIP_ROWS),jo=me.getParameter(z.UNPACK_SKIP_IMAGES);me.pixelStorei(z.UNPACK_ROW_LENGTH,St.width),me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,St.height),me.pixelStorei(z.UNPACK_SKIP_PIXELS,Oe),me.pixelStorei(z.UNPACK_SKIP_ROWS,Je),me.pixelStorei(z.UNPACK_SKIP_IMAGES,st);let ms=E.isDataArrayTexture||E.isData3DTexture,qs=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let ht=Ge.get(E),en=Ge.get(G),ui=Ge.get(ht.__renderTarget),Bt=Ge.get(en.__renderTarget);me.bindFramebuffer(z.READ_FRAMEBUFFER,ui.__webglFramebuffer),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Xt=0;Xt<Se;Xt++)ms&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ge.get(E).__webglTexture,X,st+Xt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ge.get(G).__webglTexture,Ae,Ot+Xt)),z.blitFramebuffer(Oe,Je,Oe+Te,Je+xe,De,nt,De+Te,nt+xe,z.DEPTH_BUFFER_BIT,z.NEAREST);me.bindFramebuffer(z.READ_FRAMEBUFFER,null),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Ge.has(E)){let ht=Ge.get(E),en=Ge.get(G);me.bindFramebuffer(z.READ_FRAMEBUFFER,I),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let ui=0;ui<Se;ui++)ms?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.__webglTexture,X,st+ui):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ht.__webglTexture,X),qs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,en.__webglTexture,Ae,Ot+ui):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,en.__webglTexture,Ae),X!==0?z.blitFramebuffer(Oe,Je,Oe+Te,Je+xe,De,nt,De+Te,nt+xe,z.COLOR_BUFFER_BIT,z.NEAREST):qs?z.copyTexSubImage3D(Ie,Ae,De,nt,Ot+ui,Oe,Je,Te,xe):z.copyTexSubImage2D(Ie,Ae,De,nt,Oe,Je,Te,xe);me.bindFramebuffer(z.READ_FRAMEBUFFER,null),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else qs?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ie,Ae,De,nt,Ot,Te,xe,Se,Ct,cn,St.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Ie,Ae,De,nt,Ot,St.width,St.height,Se,Ct,St.data):z.texSubImage3D(Ie,Ae,De,nt,Ot,Te,xe,Se,Ct,cn,St):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ae,De,nt,Te,xe,Ct,cn,St.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ae,De,nt,St.width,St.height,Ct,St.data):z.texSubImage2D(z.TEXTURE_2D,Ae,De,nt,Te,xe,Ct,cn,St);me.pixelStorei(z.UNPACK_ROW_LENGTH,vn),me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,mt),me.pixelStorei(z.UNPACK_SKIP_PIXELS,Xs),me.pixelStorei(z.UNPACK_SKIP_ROWS,un),me.pixelStorei(z.UNPACK_SKIP_IMAGES,jo),Ae===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&z.generateMipmap(Ie),me.unbindTexture()},this.initRenderTarget=function(E){Ge.get(E).__webglFramebuffer===void 0&&Xe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xe.setTextureCube(E,0):E.isData3DTexture?Xe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xe.setTexture2DArray(E,0):Xe.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){F=0,P=0,k=null,me.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var yd=Math.PI/180,go=n=>n*n*n*(n*(6*n-15)+10),xo=(n,e,t)=>n<e?e:n>t?t:n,In=(n,e,t=1)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],Ao=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Et=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],la=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Gi=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},wd=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function vo(n,e,t=[0,e,0],i=0){let s=[],r=[],a=t,o=i,l=0,c=h=>[Math.sin(h),0,Math.cos(h)],u=h=>[-Math.cos(h),0,Math.sin(h)],d=(h,m)=>s.push({p:h,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,pz:l,...m});return n.forEach(([h,m,A,x],p)=>{if(r.push(s.length),l=p,h==="S"||h==="R"||h==="G"||h==="L"){let f=(h==="S"?A:{})||{},v=h==="S"?f.dy||0:A,_=Math.max(3,m),w=n[p-1],C=h==="G"?(2*w[2]/w[1]-v/_)*_/Math.PI:0,y=Math.max(2,Math.round(_/1.5)),g=a,M=c(o);for(let T=0;T<y;T++){let B=T/y,D=h==="R"?v*B*B:h==="L"?v*(2*B-B*B):h==="G"?v*B+Math.sin(Math.PI*B)*C:v*go(B);f.baches&&(D+=f.alto*.5*(1-Math.cos(2*Math.PI*f.baches*B))*go(xo(Math.min(B,1-B)*f.baches,0,1))),d(In(In(g,M,_*B),[0,1,0],D),{gap:h==="G"?1:0,boost:f.turbo||0,rampa:h==="R"||h==="L"?1:0,malla:h==="G"||h==="L"&&_*B<84||h==="R"&&B>.7?1:0})}a=In(In(g,M,_),[0,1,0],v)}else if(h==="C"){let f=x||{},v=.24,_=A*yd,w=Math.sign(_),C=Math.abs(_)*m/(1-v),y=Math.round(C/1.5),g=C/y,M=6,T=a[1],B=b=>xo(Math.min(b,1-b)/v,0,1)/m,D=a,U=o;for(let b=0;b<y;b++){let I=b/y;d([D[0],T+(f.dy||0)*go(I),D[2]],{boost:f.turbo||0,bank:w*(f.peralte||0)*yd*go(xo(Math.min(I,1-I)/.3,0,1))});for(let N=0;N<M;N++){let F=(b+(N+.5)/M)/y,P=w*B(F)*g/M;U-=P/2,D=In(D,c(U),g/M),U-=P/2}}o=U,a=[D[0],T+(f.dy||0),D[2]]}else if(h==="O"){let f=m,v=.2,_=2*Math.PI*f/(1-v),w=Math.round(_/1.5),C=_/w,y=6,g=c(o),M=u(o),T=b=>xo(Math.min(b,1-b)/v,0,1)/f,B=0,D=0,U=0;for(let b=0;b<w;b++){let I=b/w,N=A*go(I);d(In(In(In(a,g,B),[0,1,0],D),M,N),{up:Gi(In([-g[0]*Math.sin(U),0,-g[2]*Math.sin(U)],[0,1,0],Math.cos(U))),loop:1});for(let F=0;F<y;F++){let P=T((b+(F+.5)/y)/w)*C/y;U+=P/2,B+=Math.cos(U)*C/y,D+=Math.sin(U)*C/y,U+=P/2}}a=In(In(In(a,g,B),[0,1,0],D),M,A)}}),{pts:s,p:a,yaw:o,bordes:r}}function os(n,e,t,i,s,r,a=10.5+2,o=46){let{pts:l,N:c,length:u}=n,d=a*a;for(let h=0;h<c;h+=2){let m=l[h],A=m.p[0]-e,x=m.p[2]-t;if(A*A+x*x>d)continue;let p=Math.abs(m.s-r);if(n.abierta||(p=Math.min(p,u-p)),p>o&&s>m.p[1]-2.6&&i<m.p[1]+7)return!0}return!1}function ca(n=wd,e=14){n=n.map(h=>h.map(m=>typeof m=="object"?{...m}:m));let t=n.some(h=>h[2]&&h[2].meta);if(!t){let h=n.findIndex(p=>p[2]&&p[2].x),m=n.findIndex(p=>p[2]&&p[2].y),A=n.findIndex(p=>p[2]&&p[2].cierra),x=n.reduce((p,f)=>p+(f[0]==="C"?f[2]:0),0);if(Math.abs(x)!==360)throw new Error("el circuito gira "+x+"\xB0");if(h>=0&&m>=0){let p=f=>n.slice(0,f).reduce((v,_)=>v-(_[0]==="C"?_[2]*yd:0),0);for(let f=0;f<3;f++){let v=vo(n,e).p,_=p(h),w=p(m),C=Math.sin(_)*Math.cos(w)-Math.sin(w)*Math.cos(_);n[h][1]+=(-v[0]*Math.cos(w)+v[2]*Math.sin(w))/C,n[m][1]+=(-Math.sin(_)*v[2]+Math.cos(_)*v[0])/C}A>=0&&(n[A][2].dy=(n[A][2].dy||0)+e-vo(n,e).p[1])}}let{pts:i,p:s,bordes:r}=vo(n,e),a=i.length,o=t?h=>i[h<0?0:h>=a?a-1:h]:h=>i[(h+a)%a],l=0;i.forEach((h,m)=>{h.t=Gi(Ao(o(m+1).p,o(m-1).p));let A=h.up||[0,1,0];if(A=Gi(In(A,h.t,-Et(A,h.t))),h.bank){let x=la(h.t,A);A=Gi(In([A[0]*Math.cos(h.bank),A[1]*Math.cos(h.bank),A[2]*Math.cos(h.bank)],x,Math.sin(h.bank)))}h.up=A,h.r=Gi(la(h.t,A)),h.s=l,h.len=Math.hypot(...Ao(o(m+1).p,h.p))||1.5,l+=h.len}),i.forEach((h,m)=>{let A=o(m-1),x=o(m+1),p=A.len+h.len,f=Ao(x.t,A.t);h.kr=Et(f,h.r)/p,h.ku=Et(f,h.up)/p,h.tw=Et(Ao(x.r,A.r),h.up)/p});let c=n.findIndex(h=>h[2]&&h[2].meta),u={pts:i,length:l,N:a,layout:n,bordes:r,abierta:t,y0:e,error:t?0:Math.hypot(...Ao(s,[0,e,0]))};u.s0=t?26:6,u.meta=t?i[r[c]].s:l;let d=Math.max(2,Math.min(4,Math.round((u.meta-u.s0)/850)));u.cps=[];for(let h=1;h<=d;h++){let m=u.s0+(u.meta-u.s0)*h/(d+1),A=i.findIndex(x=>x.s>=m);for(let x=0;x<200;x++){let p=[i[A+x],i[A-x]].find(f=>f&&!f.gap&&!f.loop&&!f.rampa&&!f.malla&&f.s>80&&f.s<u.meta-80&&!os(u,f.p[0],f.p[2],f.p[1]-1,f.p[1]+14,f.s,25,60));if(p){u.cps.push(p.s);break}}}return u.cps=u.cps.filter((h,m,A)=>!m||h-A[m-1]>120),u}var Cd=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0});function $m(n,e,t,i){let{pts:s,N:r}=n,a=s[e],o=s[e+1<r?e+1:n.abierta?r-1:0],l=a.len,c=t*t,u=c*t,d=2*u-3*c+1,h=(u-2*c+t)*l,m=3*c-2*u,A=(u-c)*l,x=1-t,p=i.p,f=i.t,v=i.up,_=i.r;p[0]=a.p[0]*d+a.t[0]*h+o.p[0]*m+o.t[0]*A,p[1]=a.p[1]*d+a.t[1]*h+o.p[1]*m+o.t[1]*A,p[2]=a.p[2]*d+a.t[2]*h+o.p[2]*m+o.t[2]*A;let w=a.t[0]*x+o.t[0]*t,C=a.t[1]*x+o.t[1]*t,y=a.t[2]*x+o.t[2]*t,g=1/(Math.sqrt(w*w+C*C+y*y)||1);f[0]=w*g,f[1]=C*g,f[2]=y*g,w=a.up[0]*x+o.up[0]*t,C=a.up[1]*x+o.up[1]*t,y=a.up[2]*x+o.up[2]*t;let M=w*f[0]+C*f[1]+y*f[2];w-=f[0]*M,C-=f[1]*M,y-=f[2]*M,g=1/(Math.sqrt(w*w+C*C+y*y)||1),v[0]=w*g,v[1]=C*g,v[2]=y*g,_[0]=f[1]*v[2]-f[2]*v[1],_[1]=f[2]*v[0]-f[0]*v[2],_[2]=f[0]*v[1]-f[1]*v[0];let T=i.n;return T[0]=v[0],T[1]=v[1],T[2]=v[2],i.i=e,i.k=t,i.s=a.s+l*t,i.d=i.h=0,i.kr=a.kr*x+o.kr*t,i.ku=a.ku*x+o.ku*t,i.tw=a.tw*x+o.tw*t,i.gap=a.gap,i.boost=a.boost,i.loop=a.loop,i.rampa=a.rampa,i.malla=a.malla,i}function Rn(n,e,t=Cd()){let{pts:i,N:s,length:r}=n;e=n.abierta?xo(e,0,r-.01):(e%r+r)%r;let a=Math.min(s-1,Math.floor(e/r*s));for(;a>0&&i[a].s>e;)a--;for(;a<s-1&&i[a+1].s<=e;)a++;return $m(n,a,Math.min(1,(e-i[a].s)/i[a].len),t)}function dr(n,e,t,i=Cd()){let{pts:s,N:r,abierta:a}=n,o=t|0,l,c,u,d,h,m=0,A=0;for(let g=0;g<80;g++){if(l=s[o],c=s[o+1<r?o+1:a?r-1:0],u=e[0]-c.p[0],d=e[1]-c.p[1],h=e[2]-c.p[2],A=u*c.t[0]+d*c.t[1]+h*c.t[2],A>0){if(a&&o>=r-2){m=1,A=0;break}o=o+1<r?o+1:0;continue}if(u=e[0]-l.p[0],d=e[1]-l.p[1],h=e[2]-l.p[2],m=u*l.t[0]+d*l.t[1]+h*l.t[2],m<0){if(a&&o<=0){m=0,A=-1;break}if(o=o>0?o-1:r-1,g>40)break;continue}break}let x=m/(m-A||1);$m(n,o,x>=0?Math.min(x,1):0,i);let p=e[0]-i.p[0],f=e[1]-i.p[1],v=e[2]-i.p[2],_=i.r,w=i.up,C=i.t;i.d=p*_[0]+f*_[1]+v*_[2],i.h=p*w[0]+f*w[1]+v*w[2];let y=-i.d*i.tw/Math.max(.4,1-i.kr*i.d);if(Math.abs(y)>1e-5){u=w[0]+C[0]*y,d=w[1]+C[1]*y,h=w[2]+C[2]*y;let g=1/Math.sqrt(u*u+d*d+h*h);i.n[0]=u*g,i.n[1]=d*g,i.n[2]=h*g}return i}var ua=Cd;var ru=n=>e=>{let t=n.length-1;if(e<=n[0][0])return n[0][1];if(e>=n[t][0])return n[t][1];for(t=1;e>n[t][0];)t++;let[i,s]=n[t-1],[r,a]=n[t];return s+(a-s)*(e-i)/(r-i)},e0=n=>e=>{let t=n.length-1;for(;t&&e<n[t][0];)t--;return n[t][1]},Pe={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},fy=ru(Pe.lado),t0=ru(Pe.gira),py=e0(Pe.motor),my=e0(Pe.pared),gy=ru(Pe.atras),Ay=ru(Pe.carga),bd=3.6,xy=(n,e)=>n>e?e:n<-e?-e:n,vy=n=>Ay(1-Math.max(0,Pe.extiende-n/Pe.muelle)/Pe.recorre),au=n=>2*Pe.palanca*t0(n*bd)/(4*Pe.palanca*Pe.palanca*Pe.par*Pe.rigidez)*Math.sin(Math.min(1,n/Pe.despacio)*Math.PI/2),_d=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function My(n,e,t,i,s,r){let a=(n.reversa?i:t)>.1;if(n.espera>0&&(n.espera-=r),!s||n.espera>0)n.rpm+=(a?6e3:-3e3)*r;else{let o=Math.abs(e)*Pe.rel[1];if(n.modo===2?a&&e<3&&e>-2?n.rpm+=1e4*r:(n.rpm-=4e3*r,n.rpm<=o&&(n.rpm=o,n.modo=0)):(n.embrague=n.traza&&a?Math.min(1.15,n.embrague+(1.15-n.embrague)*.3*r):1,o=!n.reversa==!n.marcha?0:Math.abs(e)*n.embrague*Pe.rel[n.marcha],o<=n.rpm?(n.rpm-=(a?n.traza?3e3:17e3:4e3)*r,n.rpm<o&&(n.modo=0)):(n.rpm+=11500*r,n.rpm>o&&(n.modo=0)),a&&!n.reversa&&!n.modo&&e>-2&&e<3&&(n.modo=2,n.marcha||(n.marcha=1,n.espera=.025))),n.modo<2){let l=c=>{n.marcha=c,n.modo=1,n.espera=.025};n.reversa?n.marcha&&(n.modo=1,n.rpm<1e3&&l(0)):n.marcha?o>Pe.sube[n.marcha]*Pe.rpm?l(n.marcha+1):n.marcha>1&&o<Pe.baja[n.marcha]*Pe.rpm&&l(n.marcha-1):(n.modo=1,n.rpm<1e3&&l(1))}}n.rpm=n.rpm<0?0:n.rpm>Pe.rpm?Pe.rpm:n.rpm}var Rs=[0,0,0];function Sd(n,e,t,i,s,r,a,o,l,c=1,u=1){let d=o[0]+o[1]+o[2]+o[3]>0;if(My(n,e,r,a,d,l),Rs[0]=Rs[1]=Rs[2]=0,!d)return n.traza=0,n.exige=0,n.frenoF=0,Rs;let h=e*bd,m=Math.hypot(e,t),A=fy(h),x=s*Math.asin(1/(Math.abs(e)*Pe.dir1+Pe.dir0)),p=Math.cos(x),f=Math.sin(x),v=0,_=0,w=0,C=0,y=0,g=0,M=0,T=0;for(let k=0;k<4;k++){if(!(o[k]>0)){n.desl[k]=0;continue}let L=k<2,V=L?t*p-e*f:t,ee=-Pe.rigidez*V,ie=A*c*vy(o[k])*(n.desl[k]?Pe.desliza*(a>.1?Pe.bloquea:1):1),Me=ee;n.desl[k]=0,Math.abs(ee)>ie&&(n.desl[k]=v=1,Me=(1-Pe.sobra)*(ee>0?ie:-ie)+Pe.sobra*ee),ie>0&&(y=Math.max(y,Math.abs(ee)/ie)),M+=L?Me*p:Me,L&&(g-=Me*f)}let B=m<.7?0:m<Pe.despacio?Math.sin(m/Pe.despacio*Math.PI/2):1,D=n.reversa?-1:1;for(let k of[Pe.palanca,-Pe.palanca]){let L=-Pe.rigidez*(t+i*k);Math.abs(L)>A&&(_+=2*Math.abs(L),w+=2*A,C=1),T+=2*k*(Pe.par*L+(k>0?D*B*s*t0(h):0))}a>.1&&e<Pe.vReversa&&Math.abs(t)<2&&(n.reversa=1),r>.1&&(e>0||Math.abs(t)>2)&&(n.reversa=0),r<.1&&a<.1&&(n.reversa=e>0||Math.abs(e)<2?0:1),e>0&&n.turboT>0&&(n.reversa=0);let U=w?xy((_-w)/w,1):0,b=n.reversa?gy(h):py(h),I=n.modo===1?0:U*Pe.patina+(1-U)*b;g+=(n.turboT>0?Pe.turbo*b:0)*u+(n.reversa?-a:r)*I*u;let N=0,F=Math.abs(e),P=e>0?a:r>.1?r:0;if(P>0&&F>0&&!(n.reversa&&e<=0&&!r)){N=(Pe.freno1*F+Pe.freno0)*P;for(let L of n.desl)L&&(N*=Pe.porRueda);let k=(e>0?Pe.freno:Pe.frenoAtras)*(v?2:1);N>k&&(N=k,C=1,n.desl[0]=n.desl[1]=n.desl[2]=n.desl[3]=1),N=Math.min(N,F/l),g-=Math.sign(e)*N*u}return n.traza=C,n.exige=y,n.frenoF=N,Rs[0]=g,Rs[1]=M,Rs[2]=T*Pe.inercia,Rs}function n0(n,e,t,i){if(e<.001)return 0;let s=0;return(n.reversa?i:t)<.001&&(s+=Pe.suelto0/e+Pe.suelto1),n.paredT>0&&(s+=my(e*bd)/e),s}var Ls=1/240,Mo=30,yy=25,$e={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},ei=(n,e,t)=>n<e?e:n>t?t:n,wy=(n,e,t)=>n+(e-n)*t,ou=[[1,1],[-1,1],[1,-1],[-1,-1]],o0=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],l0=$e.hc+Mo/(4*$e.k+1);function fr(n,e=n.s0??6,t=0){let i={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:e,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:_d(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:e,v:30},segT:0,q2:null,T:ua(),W:ua()};return yo(n,i,e,0,t),i}function yo(n,e,t,i,s){let r=Rn(n,t);for(let a=0;a<3;a++)e.p[a]=r.p[a]+r.r[a]*i+r.up[a]*$e.hc,e.v[a]=r.t[a]*s,e.w[a]=0;e.f=r.t.slice(),e.u=r.up.slice(),e.l=la(e.u,e.f),e.q=Cy(e.l,e.u,e.f),e.i=r.i,e.s=t,e.d=i,e.n=r.up.slice(),e.np=null,e.suelo=4,e.air=!1,e.airT=0,e.dr=e.drOn=0,e.boostT=0,e.st=0,e.vel=s,e.fuera=e.volcado=e.parado=0,e.comp=[.06,.06,.06,.06],e.sTot=e.sTot??t,e.q2=r,e.aireG=0,e.e=_d();for(let a of[2,3,4,5])s*Pe.rel[a-1]>Pe.sube[a-1]*Pe.rpm&&(e.e.marcha=a);e.e.rpm=s*Pe.rel[e.e.marcha],e.marcha=e.e.marcha,e.cambio=0}function Cy(n,e,t){let i=n[0]+e[1]+t[2],s,r,a,o,l;return i>0?(l=.5/Math.sqrt(i+1),o=.25/l,s=(e[2]-t[1])*l,r=(t[0]-n[2])*l,a=(n[1]-e[0])*l):n[0]>e[1]&&n[0]>t[2]?(l=2*Math.sqrt(1+n[0]-e[1]-t[2]),o=(e[2]-t[1])/l,s=.25*l,r=(e[0]+n[1])/l,a=(t[0]+n[2])/l):e[1]>t[2]?(l=2*Math.sqrt(1+e[1]-n[0]-t[2]),o=(t[0]-n[2])/l,s=(e[0]+n[1])/l,r=.25*l,a=(t[1]+e[2])/l):(l=2*Math.sqrt(1+t[2]-n[0]-e[1]),o=(n[1]-e[0])/l,s=(t[0]+n[2])/l,r=(t[1]+e[2])/l,a=.25*l),[s,r,a,o]}function i0(n){let[e,t,i,s]=n.q;n.l[0]=1-2*(t*t+i*i),n.l[1]=2*(e*t+s*i),n.l[2]=2*(e*i-s*t),n.u[0]=2*(e*t-s*i),n.u[1]=1-2*(e*e+i*i),n.u[2]=2*(t*i+s*e),n.f[0]=2*(e*i+s*t),n.f[1]=2*(t*i-s*e),n.f[2]=1-2*(e*e+t*t)}function s0(n,e,t,i){let[s,r,a,o]=n.q,l=e/2,c=t/2,u=i/2,d=s+l*o+c*a-u*r,h=r+c*o+u*s-l*a,m=a+u*o+l*r-c*s,A=o-l*s-c*r-u*a,x=1/Math.hypot(d,h,m,A);n.q[0]=d*x,n.q[1]=h*x,n.q[2]=m*x,n.q[3]=A*x}function by(n,e,t,i){let s=(e*n.l[0]+t*n.l[1]+i*n.l[2])/$e.Ix,r=(e*n.u[0]+t*n.u[1]+i*n.u[2])/$e.Iy,a=(e*n.f[0]+t*n.f[1]+i*n.f[2])/$e.Iz;n.w[0]+=s*n.l[0]+r*n.u[0]+a*n.f[0],n.w[1]+=s*n.l[1]+r*n.u[1]+a*n.f[1],n.w[2]+=s*n.l[2]+r*n.u[2]+a*n.f[2]}function Ds(n,e,t,i,s,r=1){n.v[0]+=t,n.v[1]+=i,n.v[2]+=s,by(n,(e[1]*s-e[2]*i)*r,(e[2]*t-e[0]*s)*r,(e[0]*i-e[1]*t)*r)}function lu(n,e,t){let i=n.w[0]+n.wt[0],s=n.w[1]+n.wt[1],r=n.w[2]+n.wt[2];return(n.v[0]+s*e[2]-r*e[1])*t[0]+(n.v[1]+r*e[0]-i*e[2])*t[1]+(n.v[2]+i*e[1]-s*e[0])*t[2]}function Ed(n,e,t){let i=e[1]*t[2]-e[2]*t[1],s=e[2]*t[0]-e[0]*t[2],r=e[0]*t[1]-e[1]*t[0],a=i*n.l[0]+s*n.l[1]+r*n.l[2],o=i*n.u[0]+s*n.u[1]+r*n.u[2],l=i*n.f[0]+s*n.f[1]+r*n.f[2];return 1+a*a/$e.Ix+o*o/$e.Iy+l*l/$e.Iz}var wo=(n,e,t,i)=>[n.l[0]*e+n.u[0]*t+n.f[0]*i,n.l[1]*e+n.u[1]*t+n.f[1]*i,n.l[2]*e+n.u[2]*t+n.f[2]*i],r0=(n,e,t)=>n<e?0:n>t?1:1-Math.cos((n-e)/(t-e)*Math.PI/2),vi=10.5,ti=[0,0,0];function cu(n,e,t,i=Ls){if(e.done)return;vi=n.half||10.5,e.t+=i,e.hit=0,e.landed=0,e.raspa=Math.max(0,e.raspa-i*8);let s=ei(+t.steer||0,-1,1),r=Pe.volante*i;e.st+=ei(s-e.st,-r,r),e.gas=t.gas,e.brake=t.brake,i0(e);let a=dr(n,e.p,e.i,e.T);e.i=a.i,e.q2=a,e.h=a.h,e.d=a.d;let o=a.s-e.s;n.abierta||(o<-n.length/2&&(o+=n.length),o>n.length/2&&(o-=n.length)),e.s=a.s,e.sTot+=o;let l=a.n,c=e.suelo>=2;e.n=l;let u=0;if(e.wt[0]=e.wt[1]=e.wt[2]=0,c&&e.np){let _=e.np[1]*l[2]-e.np[2]*l[1],w=e.np[2]*l[0]-e.np[0]*l[2],C=e.np[0]*l[1]-e.np[1]*l[0],y=Et(e.np,l);if(Math.abs(_)+Math.abs(w)+Math.abs(C)>1e-9&&y>.5){let g=1/(1+y),M=D=>{let U=w*D[2]-C*D[1],b=C*D[0]-_*D[2],I=_*D[1]-w*D[0];return[D[0]+U+g*(w*I-C*b),D[1]+b+g*(C*U-_*I),D[2]+I+g*(_*b-w*U)]},T=M(e.v);u=((T[0]-e.v[0])*l[0]+(T[1]-e.v[1])*l[1]+(T[2]-e.v[2])*l[2])/i,e.v=T,e.w=M(e.w),s0(e,_,w,C),i0(e),e.wt[0]=_/i,e.wt[1]=w/i,e.wt[2]=C/i;let B=-ei(u,-1e9,$e.cargaMax)*i;e.v[0]+=l[0]*B,e.v[1]+=l[1]*B,e.v[2]+=l[2]*B}}if(e.nc=u,e.np=c?[l[0],l[1],l[2]]:null,a.loop&&c){let _=-Mo*l[1],w=.35;e.v[0]+=l[0]*(_*(1-w)-12)*i,e.v[1]+=(-Mo*w+l[1]*(_*(1-w)-12))*i,e.v[2]+=l[2]*(_*(1-w)-12)*i}else e.v[1]-=(e.suelo?Mo:yy)*i;e.vel=Math.hypot(e.v[0],e.v[1],e.v[2]);let d=0,h=[],m=e.comp.slice();for(let _=0;_<4;_++){let w=wo(e,ou[_][0]*$e.via,0,ou[_][1]*$e.a);ti[0]=e.p[0]+w[0],ti[1]=e.p[1]+w[1],ti[2]=e.p[2]+w[2];let C=dr(n,ti,e.i,e.W),y=Et(e.u,C.n),g=-1;if(!C.gap&&Math.abs(C.d)<vi+.4&&C.h>-.9&&y>.35&&(g=l0-C.h/y),g>0){d++;let M=lu(e,w,C.n),T=Math.max(0,$e.k*Math.min(g,$e.tope)+$e.k3*Math.pow(Math.min(g,$e.tope),3)*.5-(M<0?$e.cb:$e.cr)*M);Ds(e,w,C.n[0]*T*i,C.n[1]*T*i,C.n[2]*T*i),e.carga[_]+=(T-e.carga[_])*Math.min(1,i*45),g>$e.tope&&h.push([w,C.n.slice(),g-$e.tope,Ed(e,w,C.n)])}else e.carga[_]*=Math.max(0,1-i*30);e.toca[_]=g>0?1:0,e.comp[_]=ei(g,-.06,$e.tope+.02)}let A=e.air;e.suelo=d,e.air=d===0,e.air&&(e.airT+=i),d>=1?Sy(e,t,a,i):Ey(e,t,i);let x=Math.min(1,n0(e.e,e.vel,t.gas,t.brake)*i);e.v[0]-=e.v[0]*x,e.v[1]-=e.v[1]*x,e.v[2]-=e.v[2]*x,e.e.turboT=Math.max(0,e.e.turboT-i),e.e.paredT=Math.max(0,e.e.paredT-i),e.boostT=e.e.turboT,A&&!e.air&&e.airT>.12&&(e.landed=Math.max(e.landed,-Et(e.v,l)));let p=-Et(e.v,l);for(let _=0;_<5&&h.length;_++)for(let[w,C,y,g]of h){let M=lu(e,w,C),T=Math.min(2.5,y*14);if(M<T){let B=(T-M)/g;Ds(e,w,C[0]*B,C[1]*B,C[2]*B)}}h.length&&p>6&&(e.landed=Math.max(e.landed,p)),e.air||(e.airT=0),(Et(e.u,l)<.75||e.air)&&By(n,e,i),Ty(n,e,a,i);let f=Math.hypot(e.w[0],e.w[1],e.w[2]);if(f>9)for(let _=0;_<3;_++)e.w[_]*=9/f;for(let _=0;_<3;_++)e.p[_]+=e.v[_]*i;s0(e,e.w[0]*i,e.w[1]*i,e.w[2]*i),Iy(n,e,t,a,i);let v=n.meta??n.length;e.sTot>=v&&(e.done=!0,e.t-=(e.sTot-v)/Math.max(5,Et(e.v,a.t)))}var _y=(n,e,t)=>{n.w[0]-=e[0]*t,n.w[1]-=e[1]*t,n.w[2]-=e[2]*t},a0=[0,0,0,0];function Sy(n,e,t,i){let s=t.n,r=n.e,a=Et(n.f,s),o=Gi([n.f[0]-s[0]*a,n.f[1]-s[1]*a,n.f[2]-s[2]*a]),l=la(o,s),c=Et(n.v,o),u=Et(n.v,l),d=-Et(n.w,s),h=Math.hypot(c,u),m=e.brake>.1;t.boost&&Math.abs(t.d)<6&&c>0&&(r.turboT=Pe.turboT);for(let T=0;T<4;T++)a0[T]=n.toca[T]?Math.max(.01,n.carga[T]):0;let A=t.loop?1:Math.abs(n.u[1]),x=Sd(r,c,u,d,n.st,e.gas,e.brake,a0,i,r0(A,.3,.7),r0(A,.4,.7)),p=x[0],f=x[1],v=x[2],_=au(h);if(n.amax=Math.max(8,h*_),t.loop&&c>12){let T=Math.atan2(Et(n.v,t.r),Et(n.v,t.t));f=ei(h*h*t.kr+h*5*(ei(n.st*.16-t.d*.012,-.2,.2)-T)+Mo*l[1]*.35,-90,90),v=ei((f/h+6*Math.atan2(u,c)-d)*45,-40,40),n.amax=60}let w=-$e.bajaD,C=-$e.bajaF,y=p*i,g=f*i;Ds(n,[s[0]*C,s[1]*C,s[2]*C],o[0]*y,o[1]*y,o[2]*y),Ds(n,[s[0]*w,s[1]*w,s[2]*w],l[0]*g,l[1]*g,l[2]*g),_y(n,s,v*i);let M=r.desl[0]+r.desl[1]+r.desl[2]+r.desl[3]>1&&h>8?ei(Math.abs(u)/7,0,1):0;n.frenoD=m?n.frenoD+i:0,n.beta=h>3?Math.atan2(u,c):0,n.giro=n.aireG=d,n.dr+=(M-n.dr)*Math.min(1,i*14),n.drOn=M>.15?1:0,n.patina[0]=n.patina[1]=t.loop?0:r.exige,n.delta+=(n.st*wy(.46,.17,Math.min(1,h/60))-n.delta)*Math.min(1,i*30),n.marcha=Math.max(1,r.marcha),n.cambio=r.modo===1?1:0,n.rpm=r.rpm/Pe.rpm}function Ey(n,e,t){let i=n.e;Sd(i,n.vel,0,0,0,e.gas,e.brake,[0,0,0,0],t),n.marcha=Math.max(1,i.marcha),n.cambio=0,n.rpm=i.rpm/Pe.rpm;let s=Et(n.w,n.l),r=-Et(n.w,n.u),a=Et(n.w,n.f),o=1,l=n.st;l*n.aireG>1e-4&&Math.abs(r)<3.14?r=n.aireG:(Math.abs(l)>.01&&Math.abs(n.aireG)>.001&&(o=3),n.aireG=r),e.brake>.01&&s>0&&(s=0);let c=o*($e.aire1+$e.aire2*Math.hypot(s,r,a))*t;s-=s*c/$e.Ix,r-=l*n.aireG>1e-4&&o===1?0:r*c/$e.Iy,a-=a*c/$e.Iz;for(let u=0;u<3;u++)n.w[u]=n.l[u]*s-n.u[u]*r+n.f[u]*a,n.v[u]*=1-$e.aireV*t;n.frenoD=e.brake>.1?n.frenoD+t:0,n.giro=r,n.dr=Math.max(0,n.dr-t*2),n.drOn=0,n.patina[0]=n.patina[1]=0,n.beta=0}function By(n,e,t){for(let[i,s]of o0)for(let r of[-.28,.55]){let a=wo(e,i*.85,r,s);ti[0]=e.p[0]+a[0],ti[1]=e.p[1]+a[1],ti[2]=e.p[2]+a[2];let o=dr(n,ti,e.i,e.W);if(o.gap||o.h>0||o.h<-1.1||Math.abs(o.d)>vi+.3)continue;let l=lu(e,a,o.n),c=Math.min(3,-o.h*12);if(l>=c)continue;let u=(c-l)/Ed(e,a,o.n);Ds(e,a,o.n[0]*u,o.n[1]*u,o.n[2]*u,$e.giroGolpe);let d=[e.v[0]-o.n[0]*l,e.v[1]-o.n[1]*l,e.v[2]-o.n[2]*l],h=Math.hypot(...d)||1,m=-Math.min($e.roceGolpe*u,h*.3)/h;Ds(e,a,d[0]*m,d[1]*m,d[2]*m,$e.giroGolpe),e.landed=Math.max(e.landed,-l),e.raspa=Math.max(e.raspa,.5)}}function Ty(n,e,t,i){if(t.gap&&!t.malla||Math.abs(t.d)<vi-2.9||Math.abs(t.d)>vi+.6)return;let s=vi-.05;for(let r=0;r<2;r++)for(let[a,o]of o0){let l=wo(e,a,-.1,o);ti[0]=e.p[0]+l[0],ti[1]=e.p[1]+l[1],ti[2]=e.p[2]+l[2];let c=dr(n,ti,e.i,e.W),u=Math.abs(c.d)-s;if(u<=0||u>2.6||c.gap&&!c.malla||c.h<(c.malla?-2:-.8)||c.h>(c.malla?7.5:2.6))continue;let d=-Math.sign(c.d),h=[c.r[0]*d,c.r[1]*d,c.r[2]*d],m=lu(e,l,h);if(!r){let A=Math.min(u,.5)*.25;for(let x=0;x<3;x++)e.p[x]+=h[x]*A}if(m<0){if(c.malla&&e.air){e.raspa=1,e.raspaLado=Math.sign(c.d);for(let f=0;f<3;f++)e.v[f]-=h[f]*m,e.w[f]*=.8;continue}let A=-m/Ed(e,l,h);Ds(e,l,h[0]*A,h[1]*A,h[2]*A,$e.giroGolpe);let x=Et(e.v,c.t),p=-Math.sign(x)*Math.min(Math.abs(x),$e.roceGolpe*A);Ds(e,l,c.t[0]*p,c.t[1]*p,c.t[2]*p,$e.giroGolpe),c.malla||(e.e.paredT=Pe.paredT),-m>1.2&&(e.hit=Math.max(e.hit,-m)),e.raspa=1,e.raspaLado=Math.sign(c.d)}}}function Iy(n,e,t,i,s){e.suelo===4&&!i.loop&&!i.gap&&!i.rampa&&Math.abs(e.d)<vi-1.5&&e.v[0]*i.t[0]+e.v[1]*i.t[1]+e.v[2]*i.t[2]>12&&(e.segT+=s,e.segT>.25&&(e.segT=0,e.seguro={s:e.s,v:e.vel})),e.fuera=i.h<-4||Math.abs(i.d)>vi+9||e.p[1]<-4.3?e.fuera+s:0,e.volcado=!e.air&&e.suelo<3||Et(e.u,i.n)<.2&&i.h<1.6?e.volcado+s:0;let r=Et(e.f,i.t);if(e.parado=(e.vel<2.5&&e.t>1.5||e.vel<14&&r<.4||r<-.3&&Et(e.v,i.t)<-3)&&t.gas>.3&&!e.air?e.parado+s:0,e.parado>.7&&Math.abs(i.d)<vi&&!i.loop&&!i.gap){let a=e.sTot;yo(n,e,e.s,ei(i.d,-vi+3,vi-3),16),e.sTot=a,e.recoloca=1}else(e.fuera>.3||e.volcado>1.3||e.parado>.7||e.airT>4.5)&&Ry(n,e)}function Ry(n,e){let t=Math.max(6,e.seguro.s-45),i=Rn(n,t).i,s=ei(e.seguro.v*.8,25,62);for(let o=0;o<110;o++){let l=n.pts[n.abierta?Math.min(i+o,n.N-1):(i+o)%n.N];if(l.gap||l.loop){s=Math.max(s,64);break}}let r=e.sTot-e.s,a=t-e.s;n.abierta||(a>n.length/2&&(a-=n.length),a<-n.length/2&&(a+=n.length)),yo(n,e,t,0,s),e.sTot=r+(t-a)+a,e.fell++}function Bd(n,e){let t=wo(n,ou[e][0]*$e.via,-(l0-Math.max(0,n.comp[e])),ou[e][1]*$e.a);return[n.p[0]+t[0],n.p[1]+t[1],n.p[2]+t[2]]}var Td=(n,e,t,i)=>{let s=wo(n,e,t,i);return[n.p[0]+s[0],n.p[1]+s[1],n.p[2]+s[2]]};function ha(n,e=()=>0,t=1){let i=n.N,s=n.abierta?l=>l<0?0:l>=i?i-1:l:l=>(l+i)%i,r=n.pts.map(l=>{let c=e(l.s);return[l.p[0]+l.r[0]*c,l.p[1]+l.r[1]*c,l.p[2]+l.r[2]*c]}),a=n.pts.map((l,c)=>{let d=r[s(c-5)],h=r[c],m=r[s(c+5)],A=Gi([h[0]-d[0],h[1]-d[1],h[2]-d[2]]),x=Gi([m[0]-h[0],m[1]-h[1],m[2]-h[2]]),p=(Math.hypot(h[0]-d[0],h[1]-d[1],h[2]-d[2])+Math.hypot(m[0]-h[0],m[1]-h[1],m[2]-h[2]))/2;return Et([x[0]-A[0],x[1]-A[1],x[2]-A[2]],l.r)/p}),o=n.pts.map((l,c)=>{let u=Math.abs(a[c]);if(l.loop||l.gap||u<1e-4)return 150;let d=14;for(;d<150&&d*u<au(d)*t*.97;)d++;return d});for(let l=0;l<2;l++)for(let c=i-1;c>=0;c--){let u=o[s(c+1)];o[c]=Math.min(o[c],Math.sqrt(u*u+80*n.pts[c].len))}return{d:n.pts.map(l=>e(l.s)),kap:a,vm:o}}function da(n,e,t){let i=Math.max(e.vel,8),s=6+i*.2,r=Rn(n,e.s+s),a=r.i,o=t?t.d[a]:0,l=[r.p[0]+r.r[0]*o-e.p[0],r.p[1]+r.r[1]*o-e.p[1],r.p[2]+r.r[2]*o-e.p[2]],c=e.q2,u=la(Gi(e.v[0]||e.v[1]||e.v[2]?e.v:e.f),c.n),d=Math.hypot(...l)||1,h=2*i*ei(Et(l,u)/d,-1,1)/d,m=ei((h+(h-e.giro)*.7)/Math.max(.3,au(i)),-1,1),A=e.vel-(t?t.vm[Math.min(n.N-1,e.i+2)]:200);return{steer:Math.abs(m)<.015?0:m,gas:A>.8?0:1,brake:A>3?1:0,digital:!1}}var Dy=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},fa=["desierto","valle","costa","noche"],Ly={desierto:[["Barranco","Ca\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\xE1mpago","sin Frenos","del B\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\xFAnel"],["de Ne\xF3n","del Gato","de la Luna","del V\xE9rtigo","sin Sem\xE1foros","de Medianoche","de los Focos","del Eclipse"]]},Rd={salida:"Salida",recta:"Recta",turbo:"Turbo",rapida:"Curva r\xE1pida",chicane:"Chicane",media:"Curva",horquilla:"Horquilla",bol:"Peralte",cuesta:"Cuesta",cresta:"Cresta",salto:"Salto",gran:"Gran salto",looping:"Looping",baches:"Baches",eses:"Eses",meta:"Meta"};function u0(n,e){let t=(l,c)=>l+n()*(c-l),i=(l,c,u=1)=>Math.round(t(l,c)/u)*u,s=n()<.5?-1:1,r=(l,c)=>["S",i(l[0],l[1],2),c],a=(l,c,u=.75)=>u*30*l*l/(5.77*c*c),o=e.y;return{recta:()=>[r([40,90])],turbo:()=>[["S",36,{turbo:1}],r([30,60])],rapida:()=>[["C",i(92,130,2),s*i(35,100,5),{peralte:i(8,20)}],r([16,40])],chicane:()=>{let l=i(74,96,2),c=i(35,60,5);return[["C",l,s*c,{peralte:i(5,10)}],["C",l,-s*c,{peralte:i(5,10)}],r([20,40])]},media:()=>[r([36,60]),["C",i(60,80,2),s*i(60,130,5),{peralte:i(5,14)}],r([20,40])],horquilla:()=>[r([56,80]),["C",i(44,54,2),s*i(120,180,5),{peralte:i(5,12)}],r([24,44])],bol:()=>{let l=i(160,270,10),c=o>24?-1:o<19?1:s,u=i(68,88,2);return[r([30,50]),["C",u,s*l,{peralte:i(28,38),dy:c*i(9,13)}],r([24,44])]},cuesta:()=>{let l=i(90,140,5),c=Math.min(12,a(l,88)),u=(o>30?-1:o<16?1:s)*t(.6,1)*c;return[["S",l,{dy:Math.round(u*10)/10}]]},cresta:()=>{let l=i(56,70,2),c=t(3.2,4.6);return[["S",l,{dy:Math.round(c*10)/10}],["S",l+14,{dy:-Math.round(c*10)/10}],r([30,50])]},salto:()=>[["S",36,{turbo:1}],r([26,40]),["R",40,i(9,13)/10],["G",i(22,30,2),-i(12,18)/10],["L",i(100,114,2),-i(38,52)/10],r([50,70])],gran:()=>[["S",36,{turbo:1}],r([26,36]),["R",44,i(14,18)/10],["G",i(40,52,2),-i(50,80)/10],["L",130,-i(50,64)/10],r([70,90])],looping:()=>[["S",34,{turbo:1}],r([14,26]),["O",i(24,28),s*27],r([90,110])],baches:()=>{let l=i(3,5);return[["S",l*20,{baches:l,alto:i(6,9)/10}],r([24,40])]},eses:()=>{let l=i(62,78,2),c=i(28,42,2);return[["C",l,s*c,{peralte:6}],["C",l,-s*2*c,{peralte:8}],["C",l,s*c,{peralte:6}],r([20,40])]}}}var Ny={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:14,gran:10,looping:9,baches:5,eses:8},Fy={looping:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2};function Py(n,e){for(let t=0;t<e.length;t+=3){let i=e[t];for(let s=0;s<n.length-45+t&&!(s>=n.length);s+=3){let r=n[s],a=r.p[0]-i.p[0],o=r.p[2]-i.p[2];if(a*a+o*o<676&&Math.abs(r.p[1]-i.p[1])<9.5)return!0}}for(let t=0;t<e.length;t+=3)for(let i=t+60;i<e.length;i+=3){let s=e[t],r=e[i],a=Math.hypot(s.p[0]-r.p[0],s.p[2]-r.p[2]);if(a<24.5&&Math.abs(s.p[1]-r.p[1])<9.5&&!(s.loop&&r.loop&&a>20))return!0}return!1}function Uy(n,e=1500){let t=13+n()*13,i=[],s=[],r=[],a=[0,t,0],o=0,l=0,c="",u={},d=0,h=(m,A)=>{let x=vo(A,0,a,o);if(Py(s,x.pts)||x.pts.some(p=>p.p[1]<7||p.p[1]>46&&!p.loop||Math.abs(p.p[0])>620||Math.abs(p.p[2])>620))return!1;for(let p of x.pts)s.push(p);return a=x.p,o=x.yaw,l=s.length*1.5,r.push([m,i.length,A.length]),i.push(...A),!0};for(h("salida",[["S",60,{salida:1}]]),h(n()<.55?"turbo":"recta",n()<.55?[["S",36,{turbo:1}],["S",40]]:[["S",60]]);l<e;){let m=u0(n,{y:a[1]}),A=l>e*.45&&!d,x=!1;for(let p=0;p<14&&!x;p++){let f=Object.entries(Ny).filter(([w])=>w!==c&&!((u[w]||0)>=(Fy[w]??9))&&!(w==="salto"&&c==="gran")&&!(w==="gran"&&c==="salto")&&!(/turbo|salto|gran|looping/.test(w)&&/turbo|salto|gran|looping/.test(c))&&!(A&&!/salto|gran|looping|bol/.test(w))),v=n()*f.reduce((w,C)=>w+C[1],0),_=f[0][0];for(let w of f)if(v-=w[1],v<=0){_=w[0];break}h(_,u0(n,{y:a[1]})[_]())&&(x=!0,c=_,u[_]=(u[_]||0)+1,/salto|gran|looping|bol/.test(_)&&d++)}if(!x)return null}return h("meta",[["S",60],["S",210,{meta:1}]])?{layout:i,y0:Math.round(t*10)/10,plan:r}:null}function Dd(n,e=2.4){let t=10.5-e,i=n.N,s=n.length,r=null,a=null,o=0,l=c=>{if(!a)return 0;let u=a.length,d=Math.max(0,Math.min(u-1.001,c/s*i/o)),h=Math.floor(d),m=d-h,A=_=>a[_<0?0:_>=u?u-1:_],x=A(h-1),p=A(h),f=A(h+1),v=A(h+2);return Math.max(-t,Math.min(t,.5*(2*p+(f-x)*m+(2*x-5*p+4*f-v)*m*m+(3*p-x-3*f+v)*m*m*m)))};for(let[c,u]of[[32,150],[16,120],[8,60]]){let d=Math.ceil(i/c),h=new Float64Array(d),m=[];for(let p=0;p<d;p++){let f=n.pts[Math.min(i-1,p*c)];m.push(f),h[p]=l(f.s)}a=h,o=c,r=m;let A=n.abierta?p=>p<0?0:p>=d?d-1:p:p=>(p+d)%d,x=m.map((p,f)=>[p.p[0]+p.r[0]*h[f],p.p[1]+p.r[1]*h[f],p.p[2]+p.r[2]*h[f]]);for(let p=0;p<u;p++)for(let f=0;f<d;f++){let v=m[f],_=0;if(!(v.loop||v.gap||v.malla)){let w=x[A(f-2)],C=x[A(f-1)],y=x[A(f+1)],g=x[A(f+2)];for(let M=0;M<3;M++)_+=((4*(C[M]+y[M])-w[M]-g[M])/6-v.p[M])*v.r[M];_=h[f]+(_-h[f])*1.25,_=_<-t?-t:_>t?t:_}h[f]=_;for(let w=0;w<3;w++)x[f][w]=v.p[w]+v.r[w]*_}}return l}function Id(n,e,{gas:t=1,graba:i=0,max:s=75}={}){let r=fr(n),a=[],o=[],l=0,c=0,u=0,d=-9;for(;!r.done&&r.t<s;){let h=da(n,r,e);if(h.gas*=t,cu(n,r,h),r.hit>2&&r.t-d>.3&&(c++,d=r.t,u=Math.max(u,r.hit)),o.length<n.cps.length&&r.sTot>=n.cps[o.length]&&o.push(Math.round(r.t*100)/100),i&&(l+=Ls,l>=1/30&&(l-=1/30,a.push([Math.round(r.p[0]*100)/100,Math.round(r.p[1]*100)/100,Math.round(r.p[2]*100)/100,...r.q.map(m=>Math.round(m*1e3)/1e3)]))),r.fell>2)break}return{t:r.done?Math.round(r.t*100)/100:99,golpes:c,peor:u,caidas:r.fell,cp:o,ghost:a}}function Ld(n){let e=Dd(n,3),t=null,i=null;for(let[o,l]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(t&&l<1)break;let c=ha(n,d=>e(d)*o,l),u=Id(n,c,{max:t?t.t:75});u.caidas||u.golpes||t&&u.t>=t.t||(t=u,i=[o,l])}let[s,r]=i||[0,.8],a=Id(n,ha(n,o=>e(o)*s,r),{graba:1});return{t:a.t,cp:a.cp,ghost:a.ghost,golpes:a.golpes,caidas:a.caidas,f:s,k:r}}var h0=n=>[["\u{1F48E}",n],["\u{1F947}",Math.ceil(n*10.6)/10],["\u{1F948}",Math.ceil(n*11.7)/10],["\u{1F949}",Math.ceil(n*13.5)/10]];function*d0(n,{tema:e,largo:t}={}){let i=Dy(n);e||=fa[Math.floor(i()*fa.length)];let[s,r]=Ly[e],a=s[Math.floor(i()*s.length)]+" "+r[Math.floor(i()*r.length)];for(let o=0;o<400;o++){let l=Uy(i,t||1500+i()*750);if(!l)continue;yield o;let c=ca(l.layout,l.y0),u=Id(c,ha(c,()=>0,.72),{gas:.8});if(yield o,u.caidas||u.golpes>1||u.t>60)continue;let d=Ld(c);if(!(d.caidas||d.golpes||d.t<21||d.t>35))return{semilla:n,nombre:a,tema:e,layout:l.layout,y0:l.y0,plan:l.plan,casa:d,intentos:o+1}}return null}var f0=`(()=>{var pa=Math.PI/180,X=t=>t*t*t*(t*(6*t-15)+10),_=(t,a,o)=>t<a?a:t>o?o:t,N=(t,a,o=1)=>[t[0]+a[0]*o,t[1]+a[1]*o,t[2]+a[2]*o],Y=(t,a)=>[t[0]-a[0],t[1]-a[1],t[2]-a[2]],F=(t,a)=>t[0]*a[0]+t[1]*a[1]+t[2]*a[2],Q=(t,a)=>[t[1]*a[2]-t[2]*a[1],t[2]*a[0]-t[0]*a[2],t[0]*a[1]-t[1]*a[0]],H=t=>{let a=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/a,t[1]/a,t[2]/a]},Pa=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function J(t,a,o=[0,a,0],e=0){let p=[],n=[],s=o,i=e,r=0,h=l=>[Math.sin(l),0,Math.cos(l)],f=l=>[-Math.cos(l),0,Math.sin(l)],M=(l,m)=>p.push({p:l,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,pz:r,...m});return t.forEach(([l,m,v,x],g)=>{if(n.push(p.length),r=g,l==="S"||l==="R"||l==="G"||l==="L"){let u=(l==="S"?v:{})||{},c=l==="S"?u.dy||0:v,d=Math.max(3,m),b=t[g-1],w=l==="G"?(2*b[2]/b[1]-c/d)*d/Math.PI:0,C=Math.max(2,Math.round(d/1.5)),k=s,y=h(i);for(let G=0;G<C;G++){let L=G/C,A=l==="R"?c*L*L:l==="L"?c*(2*L-L*L):l==="G"?c*L+Math.sin(Math.PI*L)*w:c*X(L);u.baches&&(A+=u.alto*.5*(1-Math.cos(2*Math.PI*u.baches*L))*X(_(Math.min(L,1-L)*u.baches,0,1))),M(N(N(k,y,d*L),[0,1,0],A),{gap:l==="G"?1:0,boost:u.turbo||0,rampa:l==="R"||l==="L"?1:0,malla:l==="G"||l==="L"&&d*L<84||l==="R"&&L>.7?1:0})}s=N(N(k,y,d),[0,1,0],c)}else if(l==="C"){let u=x||{},c=.24,d=v*pa,b=Math.sign(d),w=Math.abs(d)*m/(1-c),C=Math.round(w/1.5),k=w/C,y=6,G=s[1],L=j=>_(Math.min(j,1-j)/c,0,1)/m,A=s,R=i;for(let j=0;j<C;j++){let P=j/C;M([A[0],G+(u.dy||0)*X(P),A[2]],{boost:u.turbo||0,bank:b*(u.peralte||0)*pa*X(_(Math.min(P,1-P)/.3,0,1))});for(let E=0;E<y;E++){let W=(j+(E+.5)/y)/C,K=b*L(W)*k/y;R-=K/2,A=N(A,h(R),k/y),R-=K/2}}i=R,s=[A[0],G+(u.dy||0),A[2]]}else if(l==="O"){let u=m,c=.2,d=2*Math.PI*u/(1-c),b=Math.round(d/1.5),w=d/b,C=6,k=h(i),y=f(i),G=j=>_(Math.min(j,1-j)/c,0,1)/u,L=0,A=0,R=0;for(let j=0;j<b;j++){let P=j/b,E=v*X(P);M(N(N(N(s,k,L),[0,1,0],A),y,E),{up:H(N([-k[0]*Math.sin(R),0,-k[2]*Math.sin(R)],[0,1,0],Math.cos(R))),loop:1});for(let W=0;W<C;W++){let K=G((j+(W+.5)/C)/b)*w/C;R+=K/2,L+=Math.cos(R)*w/C,A+=Math.sin(R)*w/C,R+=K/2}}s=N(N(N(s,k,L),[0,1,0],A),y,v)}}),{pts:p,p:s,yaw:i,bordes:n}}function Oa(t,a,o,e,p,n,s=10.5+2,i=46){let{pts:r,N:h,length:f}=t,M=s*s;for(let l=0;l<h;l+=2){let m=r[l],v=m.p[0]-a,x=m.p[2]-o;if(v*v+x*x>M)continue;let g=Math.abs(m.s-n);if(t.abierta||(g=Math.min(g,f-g)),g>i&&p>m.p[1]-2.6&&e<m.p[1]+7)return!0}return!1}function ea(t=Pa,a=14){t=t.map(l=>l.map(m=>typeof m=="object"?{...m}:m));let o=t.some(l=>l[2]&&l[2].meta);if(!o){let l=t.findIndex(g=>g[2]&&g[2].x),m=t.findIndex(g=>g[2]&&g[2].y),v=t.findIndex(g=>g[2]&&g[2].cierra),x=t.reduce((g,u)=>g+(u[0]==="C"?u[2]:0),0);if(Math.abs(x)!==360)throw new Error("el circuito gira "+x+"\\xB0");if(l>=0&&m>=0){let g=u=>t.slice(0,u).reduce((c,d)=>c-(d[0]==="C"?d[2]*pa:0),0);for(let u=0;u<3;u++){let c=J(t,a).p,d=g(l),b=g(m),w=Math.sin(d)*Math.cos(b)-Math.sin(b)*Math.cos(d);t[l][1]+=(-c[0]*Math.cos(b)+c[2]*Math.sin(b))/w,t[m][1]+=(-Math.sin(d)*c[2]+Math.cos(d)*c[0])/w}v>=0&&(t[v][2].dy=(t[v][2].dy||0)+a-J(t,a).p[1])}}let{pts:e,p,bordes:n}=J(t,a),s=e.length,i=o?l=>e[l<0?0:l>=s?s-1:l]:l=>e[(l+s)%s],r=0;e.forEach((l,m)=>{l.t=H(Y(i(m+1).p,i(m-1).p));let v=l.up||[0,1,0];if(v=H(N(v,l.t,-F(v,l.t))),l.bank){let x=Q(l.t,v);v=H(N([v[0]*Math.cos(l.bank),v[1]*Math.cos(l.bank),v[2]*Math.cos(l.bank)],x,Math.sin(l.bank)))}l.up=v,l.r=H(Q(l.t,v)),l.s=r,l.len=Math.hypot(...Y(i(m+1).p,l.p))||1.5,r+=l.len}),e.forEach((l,m)=>{let v=i(m-1),x=i(m+1),g=v.len+l.len,u=Y(x.t,v.t);l.kr=F(u,l.r)/g,l.ku=F(u,l.up)/g,l.tw=F(Y(x.r,v.r),l.up)/g});let h=t.findIndex(l=>l[2]&&l[2].meta),f={pts:e,length:r,N:s,layout:t,bordes:n,abierta:o,y0:a,error:o?0:Math.hypot(...Y(p,[0,a,0]))};f.s0=o?26:6,f.meta=o?e[n[h]].s:r;let M=Math.max(2,Math.min(4,Math.round((f.meta-f.s0)/850)));f.cps=[];for(let l=1;l<=M;l++){let m=f.s0+(f.meta-f.s0)*l/(M+1),v=e.findIndex(x=>x.s>=m);for(let x=0;x<200;x++){let g=[e[v+x],e[v-x]].find(u=>u&&!u.gap&&!u.loop&&!u.rampa&&!u.malla&&u.s>80&&u.s<f.meta-80&&!Oa(f,u.p[0],u.p[2],u.p[1]-1,u.p[1]+14,u.s,25,60));if(g){f.cps.push(g.s);break}}}return f.cps=f.cps.filter((l,m,v)=>!m||l-v[m-1]>120),f}var ha=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0});function ca(t,a,o,e){let{pts:p,N:n}=t,s=p[a],i=p[a+1<n?a+1:t.abierta?n-1:0],r=s.len,h=o*o,f=h*o,M=2*f-3*h+1,l=(f-2*h+o)*r,m=3*h-2*f,v=(f-h)*r,x=1-o,g=e.p,u=e.t,c=e.up,d=e.r;g[0]=s.p[0]*M+s.t[0]*l+i.p[0]*m+i.t[0]*v,g[1]=s.p[1]*M+s.t[1]*l+i.p[1]*m+i.t[1]*v,g[2]=s.p[2]*M+s.t[2]*l+i.p[2]*m+i.t[2]*v;let b=s.t[0]*x+i.t[0]*o,w=s.t[1]*x+i.t[1]*o,C=s.t[2]*x+i.t[2]*o,k=1/(Math.sqrt(b*b+w*w+C*C)||1);u[0]=b*k,u[1]=w*k,u[2]=C*k,b=s.up[0]*x+i.up[0]*o,w=s.up[1]*x+i.up[1]*o,C=s.up[2]*x+i.up[2]*o;let y=b*u[0]+w*u[1]+C*u[2];b-=u[0]*y,w-=u[1]*y,C-=u[2]*y,k=1/(Math.sqrt(b*b+w*w+C*C)||1),c[0]=b*k,c[1]=w*k,c[2]=C*k,d[0]=u[1]*c[2]-u[2]*c[1],d[1]=u[2]*c[0]-u[0]*c[2],d[2]=u[0]*c[1]-u[1]*c[0];let G=e.n;return G[0]=c[0],G[1]=c[1],G[2]=c[2],e.i=a,e.k=o,e.s=s.s+r*o,e.d=e.h=0,e.kr=s.kr*x+i.kr*o,e.ku=s.ku*x+i.ku*o,e.tw=s.tw*x+i.tw*o,e.gap=s.gap,e.boost=s.boost,e.loop=s.loop,e.rampa=s.rampa,e.malla=s.malla,e}function oa(t,a,o=ha()){let{pts:e,N:p,length:n}=t;a=t.abierta?_(a,0,n-.01):(a%n+n)%n;let s=Math.min(p-1,Math.floor(a/n*p));for(;s>0&&e[s].s>a;)s--;for(;s<p-1&&e[s+1].s<=a;)s++;return ca(t,s,Math.min(1,(a-e[s].s)/e[s].len),o)}function $(t,a,o,e=ha()){let{pts:p,N:n,abierta:s}=t,i=o|0,r,h,f,M,l,m=0,v=0;for(let k=0;k<80;k++){if(r=p[i],h=p[i+1<n?i+1:s?n-1:0],f=a[0]-h.p[0],M=a[1]-h.p[1],l=a[2]-h.p[2],v=f*h.t[0]+M*h.t[1]+l*h.t[2],v>0){if(s&&i>=n-2){m=1,v=0;break}i=i+1<n?i+1:0;continue}if(f=a[0]-r.p[0],M=a[1]-r.p[1],l=a[2]-r.p[2],m=f*r.t[0]+M*r.t[1]+l*r.t[2],m<0){if(s&&i<=0){m=0,v=-1;break}if(i=i>0?i-1:n-1,k>40)break;continue}break}let x=m/(m-v||1);ca(t,i,x>=0?Math.min(x,1):0,e);let g=a[0]-e.p[0],u=a[1]-e.p[1],c=a[2]-e.p[2],d=e.r,b=e.up,w=e.t;e.d=g*d[0]+u*d[1]+c*d[2],e.h=g*b[0]+u*b[1]+c*b[2];let C=-e.d*e.tw/Math.max(.4,1-e.kr*e.d);if(Math.abs(C)>1e-5){f=b[0]+w[0]*C,M=b[1]+w[1]*C,l=b[2]+w[2]*C;let k=1/Math.sqrt(f*f+M*M+l*l);e.n[0]=f*k,e.n[1]=M*k,e.n[2]=l*k}return e}var fa=ha;var ra=t=>a=>{let o=t.length-1;if(a<=t[0][0])return t[0][1];if(a>=t[o][0])return t[o][1];for(o=1;a>t[o][0];)o++;let[e,p]=t[o-1],[n,s]=t[o];return p+(s-p)*(a-e)/(n-e)},Sa=t=>a=>{let o=t.length-1;for(;o&&a<t[o][0];)o--;return t[o][1]},S={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},Ha=ra(S.lado),ka=ra(S.gira),Wa=Sa(S.motor),Ba=Sa(S.pared),Ka=ra(S.atras),Ua=ra(S.carga),ua=3.6,Va=(t,a)=>t>a?a:t<-a?-a:t,Qa=t=>Ua(1-Math.max(0,S.extiende-t/S.muelle)/S.recorre),na=t=>2*S.palanca*ka(t*ua)/(4*S.palanca*S.palanca*S.par*S.rigidez)*Math.sin(Math.min(1,t/S.despacio)*Math.PI/2),ma=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function Za(t,a,o,e,p,n){let s=(t.reversa?e:o)>.1;if(t.espera>0&&(t.espera-=n),!p||t.espera>0)t.rpm+=(s?6e3:-3e3)*n;else{let i=Math.abs(a)*S.rel[1];if(t.modo===2?s&&a<3&&a>-2?t.rpm+=1e4*n:(t.rpm-=4e3*n,t.rpm<=i&&(t.rpm=i,t.modo=0)):(t.embrague=t.traza&&s?Math.min(1.15,t.embrague+(1.15-t.embrague)*.3*n):1,i=!t.reversa==!t.marcha?0:Math.abs(a)*t.embrague*S.rel[t.marcha],i<=t.rpm?(t.rpm-=(s?t.traza?3e3:17e3:4e3)*n,t.rpm<i&&(t.modo=0)):(t.rpm+=11500*n,t.rpm>i&&(t.modo=0)),s&&!t.reversa&&!t.modo&&a>-2&&a<3&&(t.modo=2,t.marcha||(t.marcha=1,t.espera=.025))),t.modo<2){let r=h=>{t.marcha=h,t.modo=1,t.espera=.025};t.reversa?t.marcha&&(t.modo=1,t.rpm<1e3&&r(0)):t.marcha?i>S.sube[t.marcha]*S.rpm?r(t.marcha+1):t.marcha>1&&i<S.baja[t.marcha]*S.rpm&&r(t.marcha-1):(t.modo=1,t.rpm<1e3&&r(1))}}t.rpm=t.rpm<0?0:t.rpm>S.rpm?S.rpm:t.rpm}var U=[0,0,0];function da(t,a,o,e,p,n,s,i,r,h=1,f=1){let M=i[0]+i[1]+i[2]+i[3]>0;if(Za(t,a,n,s,M,r),U[0]=U[1]=U[2]=0,!M)return t.traza=0,t.exige=0,t.frenoF=0,U;let l=a*ua,m=Math.hypot(a,o),v=Ha(l),x=p*Math.asin(1/(Math.abs(a)*S.dir1+S.dir0)),g=Math.cos(x),u=Math.sin(x),c=0,d=0,b=0,w=0,C=0,k=0,y=0,G=0;for(let T=0;T<4;T++){if(!(i[T]>0)){t.desl[T]=0;continue}let B=T<2,Da=B?o*g-a*u:o,Z=-S.rigidez*Da,q=v*h*Qa(i[T])*(t.desl[T]?S.desliza*(s>.1?S.bloquea:1):1),ta=Z;t.desl[T]=0,Math.abs(Z)>q&&(t.desl[T]=c=1,ta=(1-S.sobra)*(Z>0?q:-q)+S.sobra*Z),q>0&&(C=Math.max(C,Math.abs(Z)/q)),y+=B?ta*g:ta,B&&(k-=ta*u)}let L=m<.7?0:m<S.despacio?Math.sin(m/S.despacio*Math.PI/2):1,A=t.reversa?-1:1;for(let T of[S.palanca,-S.palanca]){let B=-S.rigidez*(o+e*T);Math.abs(B)>v&&(d+=2*Math.abs(B),b+=2*v,w=1),G+=2*T*(S.par*B+(T>0?A*L*p*ka(l):0))}s>.1&&a<S.vReversa&&Math.abs(o)<2&&(t.reversa=1),n>.1&&(a>0||Math.abs(o)>2)&&(t.reversa=0),n<.1&&s<.1&&(t.reversa=a>0||Math.abs(a)<2?0:1),a>0&&t.turboT>0&&(t.reversa=0);let R=b?Va((d-b)/b,1):0,j=t.reversa?Ka(l):Wa(l),P=t.modo===1?0:R*S.patina+(1-R)*j;k+=(t.turboT>0?S.turbo*j:0)*f+(t.reversa?-s:n)*P*f;let E=0,W=Math.abs(a),K=a>0?s:n>.1?n:0;if(K>0&&W>0&&!(t.reversa&&a<=0&&!n)){E=(S.freno1*W+S.freno0)*K;for(let B of t.desl)B&&(E*=S.porRueda);let T=(a>0?S.freno:S.frenoAtras)*(c?2:1);E>T&&(E=T,w=1,t.desl[0]=t.desl[1]=t.desl[2]=t.desl[3]=1),E=Math.min(E,W/r),k-=Math.sign(a)*E*f}return t.traza=w,t.exige=C,t.frenoF=E,U[0]=k,U[1]=y,U[2]=G*S.inercia,U}function Ca(t,a,o,e){if(a<.001)return 0;let p=0;return(t.reversa?e:o)<.001&&(p+=S.suelto0/a+S.suelto1),t.paredT>0&&(p+=Ba(a*ua)/a),p}var Ma=1/240,aa=30,qa=25,I={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},z=(t,a,o)=>t<a?a:t>o?o:t,Xa=(t,a,o)=>t+(a-t)*o,ya=[[1,1],[-1,1],[1,-1],[-1,-1]],Aa=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],Ya=I.hc+aa/(4*I.k+1);function ja(t,a=t.s0??6,o=0){let e={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:a,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:ma(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:a,v:30},segT:0,q2:null,T:fa(),W:fa()};return ba(t,e,a,0,o),e}function ba(t,a,o,e,p){let n=oa(t,o);for(let s=0;s<3;s++)a.p[s]=n.p[s]+n.r[s]*e+n.up[s]*I.hc,a.v[s]=n.t[s]*p,a.w[s]=0;a.f=n.t.slice(),a.u=n.up.slice(),a.l=Q(a.u,a.f),a.q=_a(a.l,a.u,a.f),a.i=n.i,a.s=o,a.d=e,a.n=n.up.slice(),a.np=null,a.suelo=4,a.air=!1,a.airT=0,a.dr=a.drOn=0,a.boostT=0,a.st=0,a.vel=p,a.fuera=a.volcado=a.parado=0,a.comp=[.06,.06,.06,.06],a.sTot=a.sTot??o,a.q2=n,a.aireG=0,a.e=ma();for(let s of[2,3,4,5])p*S.rel[s-1]>S.sube[s-1]*S.rpm&&(a.e.marcha=s);a.e.rpm=p*S.rel[a.e.marcha],a.marcha=a.e.marcha,a.cambio=0}function _a(t,a,o){let e=t[0]+a[1]+o[2],p,n,s,i,r;return e>0?(r=.5/Math.sqrt(e+1),i=.25/r,p=(a[2]-o[1])*r,n=(o[0]-t[2])*r,s=(t[1]-a[0])*r):t[0]>a[1]&&t[0]>o[2]?(r=2*Math.sqrt(1+t[0]-a[1]-o[2]),i=(a[2]-o[1])/r,p=.25*r,n=(a[0]+t[1])/r,s=(o[0]+t[2])/r):a[1]>o[2]?(r=2*Math.sqrt(1+a[1]-t[0]-o[2]),i=(o[0]-t[2])/r,p=(a[0]+t[1])/r,n=.25*r,s=(o[1]+a[2])/r):(r=2*Math.sqrt(1+o[2]-t[0]-a[1]),i=(t[1]-a[0])/r,p=(o[0]+t[2])/r,n=(o[1]+a[2])/r,s=.25*r),[p,n,s,i]}function Ga(t){let[a,o,e,p]=t.q;t.l[0]=1-2*(o*o+e*e),t.l[1]=2*(a*o+p*e),t.l[2]=2*(a*e-p*o),t.u[0]=2*(a*o-p*e),t.u[1]=1-2*(a*a+e*e),t.u[2]=2*(o*e+p*a),t.f[0]=2*(a*e+p*o),t.f[1]=2*(o*e-p*a),t.f[2]=1-2*(a*a+o*o)}function Ia(t,a,o,e){let[p,n,s,i]=t.q,r=a/2,h=o/2,f=e/2,M=p+r*i+h*s-f*n,l=n+h*i+f*p-r*s,m=s+f*i+r*n-h*p,v=i-r*p-h*n-f*s,x=1/Math.hypot(M,l,m,v);t.q[0]=M*x,t.q[1]=l*x,t.q[2]=m*x,t.q[3]=v*x}function Ja(t,a,o,e){let p=(a*t.l[0]+o*t.l[1]+e*t.l[2])/I.Ix,n=(a*t.u[0]+o*t.u[1]+e*t.u[2])/I.Iy,s=(a*t.f[0]+o*t.f[1]+e*t.f[2])/I.Iz;t.w[0]+=p*t.l[0]+n*t.u[0]+s*t.f[0],t.w[1]+=p*t.l[1]+n*t.u[1]+s*t.f[1],t.w[2]+=p*t.l[2]+n*t.u[2]+s*t.f[2]}function V(t,a,o,e,p,n=1){t.v[0]+=o,t.v[1]+=e,t.v[2]+=p,Ja(t,(a[1]*p-a[2]*e)*n,(a[2]*o-a[0]*p)*n,(a[0]*e-a[1]*o)*n)}function sa(t,a,o){let e=t.w[0]+t.wt[0],p=t.w[1]+t.wt[1],n=t.w[2]+t.wt[2];return(t.v[0]+p*a[2]-n*a[1])*o[0]+(t.v[1]+n*a[0]-e*a[2])*o[1]+(t.v[2]+e*a[1]-p*a[0])*o[2]}function ga(t,a,o){let e=a[1]*o[2]-a[2]*o[1],p=a[2]*o[0]-a[0]*o[2],n=a[0]*o[1]-a[1]*o[0],s=e*t.l[0]+p*t.l[1]+n*t.l[2],i=e*t.u[0]+p*t.u[1]+n*t.u[2],r=e*t.f[0]+p*t.f[1]+n*t.f[2];return 1+s*s/I.Ix+i*i/I.Iy+r*r/I.Iz}var va=(t,a,o,e)=>[t.l[0]*a+t.u[0]*o+t.f[0]*e,t.l[1]*a+t.u[1]*o+t.f[1]*e,t.l[2]*a+t.u[2]*o+t.f[2]*e],La=(t,a,o)=>t<a?0:t>o?1:1-Math.cos((t-a)/(o-a)*Math.PI/2),O=10.5,D=[0,0,0];function Ra(t,a,o,e=Ma){if(a.done)return;O=t.half||10.5,a.t+=e,a.hit=0,a.landed=0,a.raspa=Math.max(0,a.raspa-e*8);let p=z(+o.steer||0,-1,1),n=S.volante*e;a.st+=z(p-a.st,-n,n),a.gas=o.gas,a.brake=o.brake,Ga(a);let s=$(t,a.p,a.i,a.T);a.i=s.i,a.q2=s,a.h=s.h,a.d=s.d;let i=s.s-a.s;t.abierta||(i<-t.length/2&&(i+=t.length),i>t.length/2&&(i-=t.length)),a.s=s.s,a.sTot+=i;let r=s.n,h=a.suelo>=2;a.n=r;let f=0;if(a.wt[0]=a.wt[1]=a.wt[2]=0,h&&a.np){let d=a.np[1]*r[2]-a.np[2]*r[1],b=a.np[2]*r[0]-a.np[0]*r[2],w=a.np[0]*r[1]-a.np[1]*r[0],C=F(a.np,r);if(Math.abs(d)+Math.abs(b)+Math.abs(w)>1e-9&&C>.5){let k=1/(1+C),y=A=>{let R=b*A[2]-w*A[1],j=w*A[0]-d*A[2],P=d*A[1]-b*A[0];return[A[0]+R+k*(b*P-w*j),A[1]+j+k*(w*R-d*P),A[2]+P+k*(d*j-b*R)]},G=y(a.v);f=((G[0]-a.v[0])*r[0]+(G[1]-a.v[1])*r[1]+(G[2]-a.v[2])*r[2])/e,a.v=G,a.w=y(a.w),Ia(a,d,b,w),Ga(a),a.wt[0]=d/e,a.wt[1]=b/e,a.wt[2]=w/e;let L=-z(f,-1e9,I.cargaMax)*e;a.v[0]+=r[0]*L,a.v[1]+=r[1]*L,a.v[2]+=r[2]*L}}if(a.nc=f,a.np=h?[r[0],r[1],r[2]]:null,s.loop&&h){let d=-aa*r[1],b=.35;a.v[0]+=r[0]*(d*(1-b)-12)*e,a.v[1]+=(-aa*b+r[1]*(d*(1-b)-12))*e,a.v[2]+=r[2]*(d*(1-b)-12)*e}else a.v[1]-=(a.suelo?aa:qa)*e;a.vel=Math.hypot(a.v[0],a.v[1],a.v[2]);let M=0,l=[],m=a.comp.slice();for(let d=0;d<4;d++){let b=va(a,ya[d][0]*I.via,0,ya[d][1]*I.a);D[0]=a.p[0]+b[0],D[1]=a.p[1]+b[1],D[2]=a.p[2]+b[2];let w=$(t,D,a.i,a.W),C=F(a.u,w.n),k=-1;if(!w.gap&&Math.abs(w.d)<O+.4&&w.h>-.9&&C>.35&&(k=Ya-w.h/C),k>0){M++;let y=sa(a,b,w.n),G=Math.max(0,I.k*Math.min(k,I.tope)+I.k3*Math.pow(Math.min(k,I.tope),3)*.5-(y<0?I.cb:I.cr)*y);V(a,b,w.n[0]*G*e,w.n[1]*G*e,w.n[2]*G*e),a.carga[d]+=(G-a.carga[d])*Math.min(1,e*45),k>I.tope&&l.push([b,w.n.slice(),k-I.tope,ga(a,b,w.n)])}else a.carga[d]*=Math.max(0,1-e*30);a.toca[d]=k>0?1:0,a.comp[d]=z(k,-.06,I.tope+.02)}let v=a.air;a.suelo=M,a.air=M===0,a.air&&(a.airT+=e),M>=1?at(a,o,s,e):tt(a,o,e);let x=Math.min(1,Ca(a.e,a.vel,o.gas,o.brake)*e);a.v[0]-=a.v[0]*x,a.v[1]-=a.v[1]*x,a.v[2]-=a.v[2]*x,a.e.turboT=Math.max(0,a.e.turboT-e),a.e.paredT=Math.max(0,a.e.paredT-e),a.boostT=a.e.turboT,v&&!a.air&&a.airT>.12&&(a.landed=Math.max(a.landed,-F(a.v,r)));let g=-F(a.v,r);for(let d=0;d<5&&l.length;d++)for(let[b,w,C,k]of l){let y=sa(a,b,w),G=Math.min(2.5,C*14);if(y<G){let L=(G-y)/k;V(a,b,w[0]*L,w[1]*L,w[2]*L)}}l.length&&g>6&&(a.landed=Math.max(a.landed,g)),a.air||(a.airT=0),(F(a.u,r)<.75||a.air)&&et(t,a,e),ot(t,a,s,e);let u=Math.hypot(a.w[0],a.w[1],a.w[2]);if(u>9)for(let d=0;d<3;d++)a.w[d]*=9/u;for(let d=0;d<3;d++)a.p[d]+=a.v[d]*e;Ia(a,a.w[0]*e,a.w[1]*e,a.w[2]*e),rt(t,a,o,s,e);let c=t.meta??t.length;a.sTot>=c&&(a.done=!0,a.t-=(a.sTot-c)/Math.max(5,F(a.v,s.t)))}var $a=(t,a,o)=>{t.w[0]-=a[0]*o,t.w[1]-=a[1]*o,t.w[2]-=a[2]*o},Fa=[0,0,0,0];function at(t,a,o,e){let p=o.n,n=t.e,s=F(t.f,p),i=H([t.f[0]-p[0]*s,t.f[1]-p[1]*s,t.f[2]-p[2]*s]),r=Q(i,p),h=F(t.v,i),f=F(t.v,r),M=-F(t.w,p),l=Math.hypot(h,f),m=a.brake>.1;o.boost&&Math.abs(o.d)<6&&h>0&&(n.turboT=S.turboT);for(let G=0;G<4;G++)Fa[G]=t.toca[G]?Math.max(.01,t.carga[G]):0;let v=o.loop?1:Math.abs(t.u[1]),x=da(n,h,f,M,t.st,a.gas,a.brake,Fa,e,La(v,.3,.7),La(v,.4,.7)),g=x[0],u=x[1],c=x[2],d=na(l);if(t.amax=Math.max(8,l*d),o.loop&&h>12){let G=Math.atan2(F(t.v,o.r),F(t.v,o.t));u=z(l*l*o.kr+l*5*(z(t.st*.16-o.d*.012,-.2,.2)-G)+aa*r[1]*.35,-90,90),c=z((u/l+6*Math.atan2(f,h)-M)*45,-40,40),t.amax=60}let b=-I.bajaD,w=-I.bajaF,C=g*e,k=u*e;V(t,[p[0]*w,p[1]*w,p[2]*w],i[0]*C,i[1]*C,i[2]*C),V(t,[p[0]*b,p[1]*b,p[2]*b],r[0]*k,r[1]*k,r[2]*k),$a(t,p,c*e);let y=n.desl[0]+n.desl[1]+n.desl[2]+n.desl[3]>1&&l>8?z(Math.abs(f)/7,0,1):0;t.frenoD=m?t.frenoD+e:0,t.beta=l>3?Math.atan2(f,h):0,t.giro=t.aireG=M,t.dr+=(y-t.dr)*Math.min(1,e*14),t.drOn=y>.15?1:0,t.patina[0]=t.patina[1]=o.loop?0:n.exige,t.delta+=(t.st*Xa(.46,.17,Math.min(1,l/60))-t.delta)*Math.min(1,e*30),t.marcha=Math.max(1,n.marcha),t.cambio=n.modo===1?1:0,t.rpm=n.rpm/S.rpm}function tt(t,a,o){let e=t.e;da(e,t.vel,0,0,0,a.gas,a.brake,[0,0,0,0],o),t.marcha=Math.max(1,e.marcha),t.cambio=0,t.rpm=e.rpm/S.rpm;let p=F(t.w,t.l),n=-F(t.w,t.u),s=F(t.w,t.f),i=1,r=t.st;r*t.aireG>1e-4&&Math.abs(n)<3.14?n=t.aireG:(Math.abs(r)>.01&&Math.abs(t.aireG)>.001&&(i=3),t.aireG=n),a.brake>.01&&p>0&&(p=0);let h=i*(I.aire1+I.aire2*Math.hypot(p,n,s))*o;p-=p*h/I.Ix,n-=r*t.aireG>1e-4&&i===1?0:n*h/I.Iy,s-=s*h/I.Iz;for(let f=0;f<3;f++)t.w[f]=t.l[f]*p-t.u[f]*n+t.f[f]*s,t.v[f]*=1-I.aireV*o;t.frenoD=a.brake>.1?t.frenoD+o:0,t.giro=n,t.dr=Math.max(0,t.dr-o*2),t.drOn=0,t.patina[0]=t.patina[1]=0,t.beta=0}function et(t,a,o){for(let[e,p]of Aa)for(let n of[-.28,.55]){let s=va(a,e*.85,n,p);D[0]=a.p[0]+s[0],D[1]=a.p[1]+s[1],D[2]=a.p[2]+s[2];let i=$(t,D,a.i,a.W);if(i.gap||i.h>0||i.h<-1.1||Math.abs(i.d)>O+.3)continue;let r=sa(a,s,i.n),h=Math.min(3,-i.h*12);if(r>=h)continue;let f=(h-r)/ga(a,s,i.n);V(a,s,i.n[0]*f,i.n[1]*f,i.n[2]*f,I.giroGolpe);let M=[a.v[0]-i.n[0]*r,a.v[1]-i.n[1]*r,a.v[2]-i.n[2]*r],l=Math.hypot(...M)||1,m=-Math.min(I.roceGolpe*f,l*.3)/l;V(a,s,M[0]*m,M[1]*m,M[2]*m,I.giroGolpe),a.landed=Math.max(a.landed,-r),a.raspa=Math.max(a.raspa,.5)}}function ot(t,a,o,e){if(o.gap&&!o.malla||Math.abs(o.d)<O-2.9||Math.abs(o.d)>O+.6)return;let p=O-.05;for(let n=0;n<2;n++)for(let[s,i]of Aa){let r=va(a,s,-.1,i);D[0]=a.p[0]+r[0],D[1]=a.p[1]+r[1],D[2]=a.p[2]+r[2];let h=$(t,D,a.i,a.W),f=Math.abs(h.d)-p;if(f<=0||f>2.6||h.gap&&!h.malla||h.h<(h.malla?-2:-.8)||h.h>(h.malla?7.5:2.6))continue;let M=-Math.sign(h.d),l=[h.r[0]*M,h.r[1]*M,h.r[2]*M],m=sa(a,r,l);if(!n){let v=Math.min(f,.5)*.25;for(let x=0;x<3;x++)a.p[x]+=l[x]*v}if(m<0){if(h.malla&&a.air){a.raspa=1,a.raspaLado=Math.sign(h.d);for(let u=0;u<3;u++)a.v[u]-=l[u]*m,a.w[u]*=.8;continue}let v=-m/ga(a,r,l);V(a,r,l[0]*v,l[1]*v,l[2]*v,I.giroGolpe);let x=F(a.v,h.t),g=-Math.sign(x)*Math.min(Math.abs(x),I.roceGolpe*v);V(a,r,h.t[0]*g,h.t[1]*g,h.t[2]*g,I.giroGolpe),h.malla||(a.e.paredT=S.paredT),-m>1.2&&(a.hit=Math.max(a.hit,-m)),a.raspa=1,a.raspaLado=Math.sign(h.d)}}}function rt(t,a,o,e,p){a.suelo===4&&!e.loop&&!e.gap&&!e.rampa&&Math.abs(a.d)<O-1.5&&a.v[0]*e.t[0]+a.v[1]*e.t[1]+a.v[2]*e.t[2]>12&&(a.segT+=p,a.segT>.25&&(a.segT=0,a.seguro={s:a.s,v:a.vel})),a.fuera=e.h<-4||Math.abs(e.d)>O+9||a.p[1]<-4.3?a.fuera+p:0,a.volcado=!a.air&&a.suelo<3||F(a.u,e.n)<.2&&e.h<1.6?a.volcado+p:0;let n=F(a.f,e.t);if(a.parado=(a.vel<2.5&&a.t>1.5||a.vel<14&&n<.4||n<-.3&&F(a.v,e.t)<-3)&&o.gas>.3&&!a.air?a.parado+p:0,a.parado>.7&&Math.abs(e.d)<O&&!e.loop&&!e.gap){let s=a.sTot;ba(t,a,a.s,z(e.d,-O+3,O-3),16),a.sTot=s,a.recoloca=1}else(a.fuera>.3||a.volcado>1.3||a.parado>.7||a.airT>4.5)&&nt(t,a)}function nt(t,a){let o=Math.max(6,a.seguro.s-45),e=oa(t,o).i,p=z(a.seguro.v*.8,25,62);for(let i=0;i<110;i++){let r=t.pts[t.abierta?Math.min(e+i,t.N-1):(e+i)%t.N];if(r.gap||r.loop){p=Math.max(p,64);break}}let n=a.sTot-a.s,s=o-a.s;t.abierta||(s>t.length/2&&(s-=t.length),s<-t.length/2&&(s+=t.length)),ba(t,a,o,0,p),a.sTot=n+(o-s)+s,a.fell++}function ia(t,a=()=>0,o=1){let e=t.N,p=t.abierta?r=>r<0?0:r>=e?e-1:r:r=>(r+e)%e,n=t.pts.map(r=>{let h=a(r.s);return[r.p[0]+r.r[0]*h,r.p[1]+r.r[1]*h,r.p[2]+r.r[2]*h]}),s=t.pts.map((r,h)=>{let M=n[p(h-5)],l=n[h],m=n[p(h+5)],v=H([l[0]-M[0],l[1]-M[1],l[2]-M[2]]),x=H([m[0]-l[0],m[1]-l[1],m[2]-l[2]]),g=(Math.hypot(l[0]-M[0],l[1]-M[1],l[2]-M[2])+Math.hypot(m[0]-l[0],m[1]-l[1],m[2]-l[2]))/2;return F([x[0]-v[0],x[1]-v[1],x[2]-v[2]],r.r)/g}),i=t.pts.map((r,h)=>{let f=Math.abs(s[h]);if(r.loop||r.gap||f<1e-4)return 150;let M=14;for(;M<150&&M*f<na(M)*o*.97;)M++;return M});for(let r=0;r<2;r++)for(let h=e-1;h>=0;h--){let f=i[p(h+1)];i[h]=Math.min(i[h],Math.sqrt(f*f+80*t.pts[h].len))}return{d:t.pts.map(r=>a(r.s)),kap:s,vm:i}}function Ta(t,a,o){let e=Math.max(a.vel,8),p=6+e*.2,n=oa(t,a.s+p),s=n.i,i=o?o.d[s]:0,r=[n.p[0]+n.r[0]*i-a.p[0],n.p[1]+n.r[1]*i-a.p[1],n.p[2]+n.r[2]*i-a.p[2]],h=a.q2,f=Q(H(a.v[0]||a.v[1]||a.v[2]?a.v:a.f),h.n),M=Math.hypot(...r)||1,l=2*e*z(F(r,f)/M,-1,1)/M,m=z((l+(l-a.giro)*.7)/Math.max(.3,na(e)),-1,1),v=a.vel-(o?o.vm[Math.min(t.N-1,a.i+2)]:200);return{steer:Math.abs(m)<.015?0:m,gas:v>.8?0:1,brake:v>3?1:0,digital:!1}}var lt=t=>()=>{t=t+1831565813|0;let a=Math.imul(t^t>>>15,1|t);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296},Ea=["desierto","valle","costa","noche"],it={desierto:[["Barranco","Ca\\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\\xE1mpago","sin Frenos","del B\\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\\xFAnel"],["de Ne\\xF3n","del Gato","de la Luna","del V\\xE9rtigo","sin Sem\\xE1foros","de Medianoche","de los Focos","del Eclipse"]]};function Na(t,a){let o=(r,h)=>r+t()*(h-r),e=(r,h,f=1)=>Math.round(o(r,h)/f)*f,p=t()<.5?-1:1,n=(r,h)=>["S",e(r[0],r[1],2),h],s=(r,h,f=.75)=>f*30*r*r/(5.77*h*h),i=a.y;return{recta:()=>[n([40,90])],turbo:()=>[["S",36,{turbo:1}],n([30,60])],rapida:()=>[["C",e(92,130,2),p*e(35,100,5),{peralte:e(8,20)}],n([16,40])],chicane:()=>{let r=e(74,96,2),h=e(35,60,5);return[["C",r,p*h,{peralte:e(5,10)}],["C",r,-p*h,{peralte:e(5,10)}],n([20,40])]},media:()=>[n([36,60]),["C",e(60,80,2),p*e(60,130,5),{peralte:e(5,14)}],n([20,40])],horquilla:()=>[n([56,80]),["C",e(44,54,2),p*e(120,180,5),{peralte:e(5,12)}],n([24,44])],bol:()=>{let r=e(160,270,10),h=i>24?-1:i<19?1:p,f=e(68,88,2);return[n([30,50]),["C",f,p*r,{peralte:e(28,38),dy:h*e(9,13)}],n([24,44])]},cuesta:()=>{let r=e(90,140,5),h=Math.min(12,s(r,88)),f=(i>30?-1:i<16?1:p)*o(.6,1)*h;return[["S",r,{dy:Math.round(f*10)/10}]]},cresta:()=>{let r=e(56,70,2),h=o(3.2,4.6);return[["S",r,{dy:Math.round(h*10)/10}],["S",r+14,{dy:-Math.round(h*10)/10}],n([30,50])]},salto:()=>[["S",36,{turbo:1}],n([26,40]),["R",40,e(9,13)/10],["G",e(22,30,2),-e(12,18)/10],["L",e(100,114,2),-e(38,52)/10],n([50,70])],gran:()=>[["S",36,{turbo:1}],n([26,36]),["R",44,e(14,18)/10],["G",e(40,52,2),-e(50,80)/10],["L",130,-e(50,64)/10],n([70,90])],looping:()=>[["S",34,{turbo:1}],n([14,26]),["O",e(24,28),p*27],n([90,110])],baches:()=>{let r=e(3,5);return[["S",r*20,{baches:r,alto:e(6,9)/10}],n([24,40])]},eses:()=>{let r=e(62,78,2),h=e(28,42,2);return[["C",r,p*h,{peralte:6}],["C",r,-p*2*h,{peralte:8}],["C",r,p*h,{peralte:6}],n([20,40])]}}}var pt={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:14,gran:10,looping:9,baches:5,eses:8},ht={looping:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2};function ft(t,a){for(let o=0;o<a.length;o+=3){let e=a[o];for(let p=0;p<t.length-45+o&&!(p>=t.length);p+=3){let n=t[p],s=n.p[0]-e.p[0],i=n.p[2]-e.p[2];if(s*s+i*i<676&&Math.abs(n.p[1]-e.p[1])<9.5)return!0}}for(let o=0;o<a.length;o+=3)for(let e=o+60;e<a.length;e+=3){let p=a[o],n=a[e],s=Math.hypot(p.p[0]-n.p[0],p.p[2]-n.p[2]);if(s<24.5&&Math.abs(p.p[1]-n.p[1])<9.5&&!(p.loop&&n.loop&&s>20))return!0}return!1}function ut(t,a=1500){let o=13+t()*13,e=[],p=[],n=[],s=[0,o,0],i=0,r=0,h="",f={},M=0,l=(m,v)=>{let x=J(v,0,s,i);if(ft(p,x.pts)||x.pts.some(g=>g.p[1]<7||g.p[1]>46&&!g.loop||Math.abs(g.p[0])>620||Math.abs(g.p[2])>620))return!1;for(let g of x.pts)p.push(g);return s=x.p,i=x.yaw,r=p.length*1.5,n.push([m,e.length,v.length]),e.push(...v),!0};for(l("salida",[["S",60,{salida:1}]]),l(t()<.55?"turbo":"recta",t()<.55?[["S",36,{turbo:1}],["S",40]]:[["S",60]]);r<a;){let m=Na(t,{y:s[1]}),v=r>a*.45&&!M,x=!1;for(let g=0;g<14&&!x;g++){let u=Object.entries(pt).filter(([b])=>b!==h&&!((f[b]||0)>=(ht[b]??9))&&!(b==="salto"&&h==="gran")&&!(b==="gran"&&h==="salto")&&!(/turbo|salto|gran|looping/.test(b)&&/turbo|salto|gran|looping/.test(h))&&!(v&&!/salto|gran|looping|bol/.test(b))),c=t()*u.reduce((b,w)=>b+w[1],0),d=u[0][0];for(let b of u)if(c-=b[1],c<=0){d=b[0];break}l(d,Na(t,{y:s[1]})[d]())&&(x=!0,h=d,f[d]=(f[d]||0)+1,/salto|gran|looping|bol/.test(d)&&M++)}if(!x)return null}return l("meta",[["S",60],["S",210,{meta:1}]])?{layout:e,y0:Math.round(o*10)/10,plan:n}:null}function mt(t,a=2.4){let o=10.5-a,e=t.N,p=t.length,n=null,s=null,i=0,r=h=>{if(!s)return 0;let f=s.length,M=Math.max(0,Math.min(f-1.001,h/p*e/i)),l=Math.floor(M),m=M-l,v=d=>s[d<0?0:d>=f?f-1:d],x=v(l-1),g=v(l),u=v(l+1),c=v(l+2);return Math.max(-o,Math.min(o,.5*(2*g+(u-x)*m+(2*x-5*g+4*u-c)*m*m+(3*g-x-3*u+c)*m*m*m)))};for(let[h,f]of[[32,150],[16,120],[8,60]]){let M=Math.ceil(e/h),l=new Float64Array(M),m=[];for(let g=0;g<M;g++){let u=t.pts[Math.min(e-1,g*h)];m.push(u),l[g]=r(u.s)}s=l,i=h,n=m;let v=t.abierta?g=>g<0?0:g>=M?M-1:g:g=>(g+M)%M,x=m.map((g,u)=>[g.p[0]+g.r[0]*l[u],g.p[1]+g.r[1]*l[u],g.p[2]+g.r[2]*l[u]]);for(let g=0;g<f;g++)for(let u=0;u<M;u++){let c=m[u],d=0;if(!(c.loop||c.gap||c.malla)){let b=x[v(u-2)],w=x[v(u-1)],C=x[v(u+1)],k=x[v(u+2)];for(let y=0;y<3;y++)d+=((4*(w[y]+C[y])-b[y]-k[y])/6-c.p[y])*c.r[y];d=l[u]+(d-l[u])*1.25,d=d<-o?-o:d>o?o:d}l[u]=d;for(let b=0;b<3;b++)x[u][b]=c.p[b]+c.r[b]*d}}return r}function xa(t,a,{gas:o=1,graba:e=0,max:p=75}={}){let n=ja(t),s=[],i=[],r=0,h=0,f=0,M=-9;for(;!n.done&&n.t<p;){let l=Ta(t,n,a);if(l.gas*=o,Ra(t,n,l),n.hit>2&&n.t-M>.3&&(h++,M=n.t,f=Math.max(f,n.hit)),i.length<t.cps.length&&n.sTot>=t.cps[i.length]&&i.push(Math.round(n.t*100)/100),e&&(r+=Ma,r>=1/30&&(r-=1/30,s.push([Math.round(n.p[0]*100)/100,Math.round(n.p[1]*100)/100,Math.round(n.p[2]*100)/100,...n.q.map(m=>Math.round(m*1e3)/1e3)]))),n.fell>2)break}return{t:n.done?Math.round(n.t*100)/100:99,golpes:h,peor:f,caidas:n.fell,cp:i,ghost:s}}function wa(t){let a=mt(t,3),o=null,e=null;for(let[i,r]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(o&&r<1)break;let h=ia(t,M=>a(M)*i,r),f=xa(t,h,{max:o?o.t:75});f.caidas||f.golpes||o&&f.t>=o.t||(o=f,e=[i,r])}let[p,n]=e||[0,.8],s=xa(t,ia(t,i=>a(i)*p,n),{graba:1});return{t:s.t,cp:s.cp,ghost:s.ghost,golpes:s.golpes,caidas:s.caidas,f:p,k:n}}function*dt(t,{tema:a,largo:o}={}){let e=lt(t);a||=Ea[Math.floor(e()*Ea.length)];let[p,n]=it[a],s=p[Math.floor(e()*p.length)]+" "+n[Math.floor(e()*n.length)];for(let i=0;i<400;i++){let r=ut(e,o||1500+e()*750);if(!r)continue;yield i;let h=ea(r.layout,r.y0),f=xa(h,ia(h,()=>0,.72),{gas:.8});if(yield i,f.caidas||f.golpes>1||f.t>60)continue;let M=wa(h);if(!(M.caidas||M.golpes||M.t<21||M.t>35))return{semilla:t,nombre:s,tema:a,layout:r.layout,y0:r.y0,plan:r.plan,casa:M,intentos:i+1}}return null}function za(t,a){let o=dt(t,a);for(let e;;)if(e=o.next(),e.done)return e.value}self.onmessage=t=>{let{id:a,que:o,semilla:e,tema:p,layout:n,y0:s}=t.data,i=null;try{i=o==="genera"?za(e,{tema:p}):wa(ea(n,s))}catch(r){i={error:String(r)}}self.postMessage({id:a,r:i})};})();
`;var Ns=null,Hy=0,pa=new Map,p0=()=>new Promise(n=>setTimeout(n,0));function Gy(){if(Ns!==null)return Ns;try{Ns=new Worker(URL.createObjectURL(new Blob([f0],{type:"text/javascript"}))),Ns.onmessage=n=>{let e=pa.get(n.data.id);pa.delete(n.data.id),e?.(n.data.r)},Ns.onerror=()=>{Ns=!1;for(let[n,e]of pa)pa.delete(n),e({error:1})}}catch{Ns=!1}return Ns}var m0=n=>{let e=Gy();return e?new Promise(t=>{let i=++Hy,s=setTimeout(()=>{pa.delete(i)&&t({error:1})},12e3);pa.set(i,r=>{clearTimeout(s),t(r)}),e.postMessage({id:i,...n})}):Promise.resolve({error:1})};async function g0(n,e){let t=await m0({que:"genera",semilla:n,tema:e});if(t&&!t.error)return t;let i=d0(n,{tema:e});for(let s,r=performance.now();;){if(s=i.next(),s.done)return s.value;performance.now()-r>10&&(await p0(),r=performance.now())}}async function Nd(n,e){let t=await m0({que:"casa",layout:n,y0:e});return t&&!t.error?t:(await p0(),Ld(ca(n,e)))}var ki=[{nombre:"Ca\xF1\xF3n Rojo",tema:"desierto",semilla:3,clasico:1},{nombre:"Muelle de Sal",tema:"costa",semilla:1034,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",30,null],["R",40,1.3],["G",28,-1.4],["L",112,-4.1],["S",68,null],["C",122,-95,{peralte:10}],["S",32,null],["S",34,null],["C",76,-200,{peralte:36,dy:-13}],["S",38,null],["C",78,42,{peralte:6}],["C",78,-84,{peralte:8}],["C",78,42,{peralte:6}],["S",30,null],["C",124,45,{peralte:15}],["S",26,null],["S",48,null],["C",76,95,{peralte:11}],["S",26,null],["S",66,{dy:4.4}],["S",80,{dy:-4.4}],["S",50,null],["S",34,{turbo:1}],["S",22,null],["O",26,-27],["S",94,null],["S",60],["S",210,{meta:1}]],y0:25.2,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["rapida",9,2],["bol",11,3],["eses",14,4],["rapida",18,2],["media",20,3],["cresta",23,3],["looping",26,4],["meta",30,2]],t:27.43},{nombre:"Autopista de la Luna",tema:"noche",semilla:1251,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,null],["C",72,-250,{peralte:33,dy:-12}],["S",44,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",58,{dy:3.6}],["S",72,{dy:-3.6}],["S",38,null],["C",78,32,{peralte:6}],["C",78,-64,{peralte:8}],["C",78,32,{peralte:6}],["S",36,null],["S",42,null],["C",68,120,{peralte:12}],["S",30,null],["C",102,70,{peralte:16}],["S",18,null],["S",60,null],["C",50,-155,{peralte:11}],["S",26,null],["S",60],["S",210,{meta:1}]],y0:19.1,plan:[["salida",0,1],["turbo",1,2],["bol",3,3],["baches",6,2],["cresta",8,3],["eses",11,4],["media",15,3],["rapida",18,2],["horquilla",20,3],["meta",23,2]],t:25.31},{nombre:"Ladera del Oso",tema:"valle",semilla:1141,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["C",118,45,{peralte:15}],["S",18,null],["S",34,{turbo:1}],["S",20,null],["O",28,-27],["S",100,null],["S",60,null],["C",50,145,{peralte:5}],["S",34,null],["S",58,{dy:4}],["S",72,{dy:-4}],["S",48,null],["S",38,null],["C",86,180,{peralte:36,dy:11}],["S",26,null],["C",80,40,{peralte:6}],["C",80,-40,{peralte:9}],["S",22,null],["S",48,null],["C",68,65,{peralte:5}],["S",22,null],["S",36,{turbo:1}],["S",46,null],["S",60],["S",210,{meta:1}]],y0:17.8,plan:[["salida",0,1],["turbo",1,2],["rapida",3,2],["looping",5,4],["horquilla",9,3],["cresta",12,3],["bol",15,3],["chicane",18,3],["media",21,3],["turbo",24,2],["meta",26,2]],t:24.5},{nombre:"Paso del Trueno",tema:"desierto",semilla:1220,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",110,{dy:5.1}],["S",80,{baches:4,alto:.9}],["S",34,null],["S",76,null],["C",48,-125,{peralte:7}],["S",34,null],["S",36,{turbo:1}],["S",30,null],["R",40,1.1],["G",26,-1.2],["L",110,-5.2],["S",60,null],["S",38,null],["C",68,-60,{peralte:5}],["S",32,null],["S",34,{turbo:1}],["S",20,null],["O",25,-27],["S",108,null],["S",38,null],["C",84,-190,{peralte:32,dy:10}],["S",36,null],["S",60,null],["C",70,120,{peralte:12}],["S",38,null],["S",60],["S",210,{meta:1}]],y0:14.4,plan:[["salida",0,1],["recta",1,2],["cuesta",3,1],["baches",4,2],["horquilla",6,3],["salto",9,6],["media",15,3],["looping",18,4],["bol",22,3],["media",25,3],["meta",28,2]],t:26.19},{nombre:"Faro del Pirata",tema:"costa",semilla:1066,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",46,null],["C",86,-210,{peralte:29,dy:-9}],["S",42,null],["S",34,{turbo:1}],["S",24,null],["O",25,-27],["S",90,null],["C",92,40,{peralte:5}],["C",92,-40,{peralte:9}],["S",30,null],["S",58,null],["C",50,170,{peralte:8}],["S",44,null],["S",36,{turbo:1}],["S",34,null],["R",40,1.3],["G",26,-1.6],["L",110,-4.6],["S",56,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",54,null],["C",70,-120,{peralte:13}],["S",22,null],["S",60],["S",210,{meta:1}]],y0:21.6,plan:[["salida",0,1],["recta",1,2],["bol",3,3],["looping",6,4],["chicane",10,3],["horquilla",13,3],["salto",16,6],["baches",22,2],["media",24,3],["meta",27,2]],t:26.14},{nombre:"Terraza del Eclipse",tema:"noche",semilla:1111,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",34,{turbo:1}],["S",18,null],["O",25,-27],["S",106,null],["S",62,null],["C",50,-130,{peralte:10}],["S",26,null],["S",36,{turbo:1}],["S",32,null],["R",40,1.2],["G",30,-1.2],["L",102,-4.2],["S",58,null],["S",32,null],["C",74,-170,{peralte:37,dy:12}],["S",26,null],["S",140,{dy:7.2}],["S",80,{baches:4,alto:.6}],["S",38,null],["C",100,-50,{peralte:12}],["S",36,null],["S",56,null],["C",80,-130,{peralte:9}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:16.1,plan:[["salida",0,1],["recta",1,2],["looping",3,4],["horquilla",7,3],["salto",10,6],["bol",16,3],["cuesta",19,1],["baches",20,2],["rapida",22,2],["media",24,3],["meta",27,2]],t:25.28},{nombre:"Molino del Rel\xE1mpago",tema:"valle",semilla:1269,layout:[["S",60,{salida:1}],["S",60],["C",64,-40,{peralte:6}],["C",64,80,{peralte:8}],["C",64,-40,{peralte:6}],["S",40,null],["S",48,null],["C",70,-190,{peralte:38,dy:-11}],["S",28,null],["S",66,{dy:4.3}],["S",80,{dy:-4.3}],["S",50,null],["S",60,null],["C",44,-135,{peralte:8}],["S",34,null],["S",60,{baches:3,alto:.9}],["S",26,null],["S",34,{turbo:1}],["S",16,null],["O",28,-27],["S",108,null],["S",78,null],["C",52,160,{peralte:6}],["S",32,null],["S",130,{dy:5.5}],["S",60],["S",210,{meta:1}]],y0:19.9,plan:[["salida",0,1],["turbo",1,1],["eses",2,4],["bol",6,3],["cresta",9,3],["horquilla",12,3],["baches",15,2],["looping",17,4],["horquilla",21,3],["cuesta",24,1],["meta",25,2]],t:29.76},{nombre:"Ca\xF1ada del Coyote",tema:"desierto",semilla:1272,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",28,null],["R",40,1.1],["G",24,-1.5],["L",112,-4.1],["S",56,null],["S",44,null],["C",70,65,{peralte:10}],["S",26,null],["S",80,null],["C",48,145,{peralte:7}],["S",38,null],["C",74,-30,{peralte:6}],["C",74,60,{peralte:8}],["C",74,-30,{peralte:6}],["S",26,null],["S",44,null],["C",74,-100,{peralte:12}],["S",38,null],["S",36,{turbo:1}],["S",38,null],["S",36,null],["C",78,250,{peralte:29,dy:12}],["S",34,null],["C",92,-55,{peralte:7}],["C",92,55,{peralte:7}],["S",28,null],["S",60],["S",210,{meta:1}]],y0:23.3,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["media",9,3],["horquilla",12,3],["eses",15,4],["media",19,3],["turbo",22,2],["bol",24,3],["chicane",27,3],["meta",30,2]],t:27.84},{nombre:"Bah\xEDa del Pulpo",tema:"costa",semilla:1222,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",40,null],["S",74,null],["C",46,-170,{peralte:6}],["S",38,null],["S",34,{turbo:1}],["S",16,null],["O",24,-27],["S",100,null],["C",80,35,{peralte:9}],["C",80,-35,{peralte:6}],["S",22,null],["S",56,{dy:3.4}],["S",70,{dy:-3.4}],["S",32,null],["S",100,{baches:5,alto:.6}],["S",28,null],["S",54,null],["C",72,-120,{peralte:6}],["S",30,null],["C",64,38,{peralte:6}],["C",64,-76,{peralte:8}],["C",64,38,{peralte:6}],["S",26,null],["S",36,{turbo:1}],["S",40,null],["S",40,null],["C",72,250,{peralte:37,dy:-11}],["S",36,null],["S",60],["S",210,{meta:1}]],y0:25.6,plan:[["salida",0,1],["recta",1,1],["turbo",2,2],["horquilla",4,3],["looping",7,4],["chicane",11,3],["cresta",14,3],["baches",17,2],["media",19,3],["eses",22,4],["turbo",26,2],["bol",28,3],["meta",31,2]],t:33.28},{nombre:"Azotea de Ne\xF3n",tema:"noche",semilla:1199,layout:[["S",60,{salida:1}],["S",60],["S",30,null],["C",70,-260,{peralte:37,dy:13}],["S",28,null],["S",46,null],["S",34,{turbo:1}],["S",26,null],["O",24,27],["S",104,null],["C",88,-55,{peralte:6}],["C",88,55,{peralte:5}],["S",28,null],["S",66,null],["C",44,-170,{peralte:5}],["S",28,null],["S",56,null],["C",60,-70,{peralte:14}],["S",30,null],["C",98,60,{peralte:13}],["S",36,null],["S",115,{dy:5.6}],["S",64,null],["C",52,120,{peralte:10}],["S",44,null],["S",60],["S",210,{meta:1}]],y0:16,plan:[["salida",0,1],["turbo",1,1],["bol",2,3],["recta",5,1],["looping",6,4],["chicane",10,3],["horquilla",13,3],["media",16,3],["rapida",19,2],["cuesta",21,1],["horquilla",22,3],["meta",25,2]],t:30.89},{nombre:"Pradera del B\xFAho",tema:"valle",semilla:1061,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",34,null],["R",44,1.7],["G",48,-6.1],["L",130,-5],["S",70,null],["S",76,null],["C",44,-120,{peralte:6}],["S",34,null],["C",66,-32,{peralte:6}],["C",66,64,{peralte:8}],["C",66,-32,{peralte:6}],["S",36,null],["S",80,{baches:4,alto:.8}],["S",38,null],["S",56,null],["C",72,-80,{peralte:9}],["S",38,null],["S",36,{turbo:1}],["S",50,null],["S",38,null],["C",82,260,{peralte:35,dy:11}],["S",32,null],["S",62,{dy:3.3}],["S",76,{dy:-3.3}],["S",34,null],["S",34,null],["C",70,-270,{peralte:38,dy:-12}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:24.3,plan:[["salida",0,1],["turbo",1,1],["gran",2,6],["horquilla",8,3],["eses",11,4],["baches",15,2],["media",17,3],["turbo",20,2],["bol",22,3],["cresta",25,3],["bol",28,3],["meta",31,2]],t:33.06}];var Qy=[10,6,4,3,2,1];function x0(n,{mapas:e=3,gasolina:t=120,modo:i="azar"}={}){return{v:1,mapas:e,gasolina:t,modo:i,n:0,jug:n.map((s,r)=>({nombre:s,num:r+1,puntos:0,victorias:0,oro:0,suma:0})),m:null}}function v0(n){n.n++;let e=n.jug.map((t,i)=>i);return n.n>1&&e.sort((t,i)=>n.jug[t].puntos-n.jug[i].puntos||n.jug[t].victorias-n.jug[i].victorias||t-i),n.m={orden:e,cur:-1,lider:-1,listo:!1,j:n.jug.map(()=>({fuel:n.gasolina,best:null,cp:null,vueltas:0,salidas:0,salto:0}))},n.m}var A0=(n,e,t)=>n.j[e].fuel>0&&(t||e!==n.lider);function uu(n){let e=n.m,t=e.orden,i=t.length,s=i===1,r=e.cur<0?-1:t.indexOf(e.cur),a=-1;for(let o=1;o<=i&&a<0;o++){let l=t[(r+o+i)%i];A0(e,l,s)&&!e.j[l].salidas&&(a=l)}for(let o=1;o<=i&&a<0;o++){let l=t[(r+o+i)%i];A0(e,l,s)&&(a=l)}return a<0?e.listo=!0:e.cur=a,a}var M0=n=>{n.m.j[n.m.cur].salidas++};function y0(n,e,t){let i=n.m,s=i.cur,r=i.j[s],a=i.lider,o=a>=0?i.j[a].best:null,l=r.best;r.vueltas++;let c=l==null||e<l;c&&(r.best=e,r.cp=t);let u=o==null||e<o;return u&&(i.lider=s),{t:e,antes:l,mejora:c,lider:u,eraLider:a===s,ref:o,dif:o==null?null:Math.round((e-o)*100)/100,puesto:zy(n,s)}}function w0(n){n.m.j[n.m.cur].fuel=0}var Co=n=>n.jug.map((e,t)=>t).sort((e,t)=>(n.m.j[e].best??1e9)-(n.m.j[t].best??1e9)||(e===n.m.lider?-1:t===n.m.lider?1:0)||e-t),zy=(n,e)=>Co(n).indexOf(e)+1;function C0(n,e=0){if(n.m.cerrado)return Co(n);n.m.cerrado=!0;let t=Co(n);return t.forEach((i,s)=>{let r=n.jug[i],a=n.m.j[i].best;r.ult=0,a!=null&&(r.ult=Qy[s]??1,r.puntos+=r.ult,r.suma+=a,s===0&&r.victorias++,e&&a<=e&&r.oro++)}),t}var b0=n=>n.jug.map((e,t)=>t).sort((e,t)=>n.jug[t].puntos-n.jug[e].puntos||n.jug[t].victorias-n.jug[e].victorias||n.jug[t].oro-n.jug[e].oro||n.jug[e].suma-n.jug[t].suma||e-t),hu=n=>n.n<n.mapas;var Fs=()=>({value:new _e}),ze={uSol:{value:new H(0,1,0)},uLuz:Fs(),uAlto:Fs(),uBajo:Fs(),uNiebla:Fs(),uNieblaSol:Fs(),uNieblaK:{value:.001},uCenit:Fs(),uHoriz:Fs(),uSombra:{value:null},uMSombra:{value:new je},uTexel:{value:1/2048},uSombraK:{value:0},uCoche:{value:null},uMCoche:{value:new je},uCocheN:{value:0},uMSuelo:{value:new je},uObra:{value:1e9},uT:{value:0},uFaro:{value:0},uCielo:{value:null},uCieloK:{value:1},uPiso:Fs(),uNorte:{value:new H(0,1,0)}},_0=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*nz(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}`;function vt(n={}){let e={},t={...ze,uColor:{value:new _e(n.color??16777215)}};n.map&&(e.MAPA=1,t.uMap={value:n.map}),n.mapaMundo&&(e.MUNDO=n.mapaMundo.toFixed(5)),n.brillo&&(e.BRILLO=1,t.uBrillo={value:new H(...n.brillo)}),n.emite&&(e.EMITE=1,t.uEmite={value:n.emite});for(let[s,r]of[["plano","PLANO"],["col","COLOR"],["obra","OBRA"],["coche","COCHE"],["sinSombra","SINSOMBRA"],["agua","AGUA"],["gente","GENTE"],["ventanas","VENTANAS"],["solo","SOLO"],["suave","SUAVE"]])n[s]&&(e[r]=1);n.viento!==void 0&&(e.VIENTO=n.viento.toFixed(3)),n.mueve&&(e.MUEVE=1,t.uMueve=n.mueve);let i=new It({defines:e,uniforms:t,side:n.doble?Yt:Fi,transparent:!!n.transparente,depthWrite:!n.transparente,polygonOffset:!!n.encima,polygonOffsetFactor:-(n.encima||0),polygonOffsetUnits:-(n.encima||0),blending:n.suma?Ai:Bs,vertexShader:`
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
    uniform vec3 uColor,uSol,uLuz,uAlto,uBajo,uNiebla,uNieblaSol,uCenit,uHoriz;uniform float uNieblaK,uTexel,uSombraK,uT;uniform highp float uObra;uniform sampler2DShadow uSombra;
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
    ${n.agua||n.suelo?_0:"float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}"}
    vec3 cieloDe(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHoriz,uCenit,1.-exp(-h*3.2));return c+uNieblaSol*pow(max(dot(d,uSol),0.),24.)*.5;}
    float sombra(){
      #ifdef SINSOMBRA
      return 1.;
      #else
      if(uSombraK<=0.||vS.x<0.||vS.x>1.||vS.y<0.||vS.y>1.||vS.z>1.)return 1.;
      float z=vS.z-.0004;
      #if CALIDAD>0
      float a=h21(gl_FragCoord.xy)*6.283;vec2 r=vec2(cos(a),sin(a))*uTexel*1.15,q=vec2(-r.y,r.x);
      float s=(texture(uSombra,vec3(vS.xy+r,z))+texture(uSombra,vec3(vS.xy-r,z))+texture(uSombra,vec3(vS.xy+q,z))+texture(uSombra,vec3(vS.xy-q,z)))*.25;
      #else
      float s=texture(uSombra,vec3(vS.xy,z));
      #endif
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
      #ifdef GENTE
      {vec2 g=vU,c=floor(g);float a=h21(c+3.),f=h21(c+9.),sal=abs(sin(uT*(4.+f*4.)+a*6.3))*step(.45,f)*.10;vec2 q=(fract(g)-vec2(.5,.40+sal))*vec2(.66,1.5);q.x+=(a-.5)*.12;
       float w=fwidth(q.y)+.006,cab=1.-smoothstep(.125-w,.125+w,length(q-vec2(0.,.30))),hom=1.-smoothstep(.0,w*1.5,length(max(abs(q-vec2(0.,-.34))-vec2(.11,.38),0.))-.12),bra=step(.72,f)*(1.-smoothstep(.045,.045+w,abs(abs(q.x)-.22+q.y*.12)))*step(abs(q.y-.22),.24);
       vec3 ro=.35+.65*cos(6.283*(a+vec3(0.,.33,.67))),pi=mix(vec3(.90,.62,.44),vec3(.42,.24,.15),step(.6,h21(c+5.)));b.rgb=mix(b.rgb*vec3(.16,.17,.21),mix(ro*ro,pi,max(cab,bra)),max(max(cab,hom),bra));if(q.y>.335&&cab>.5)b.rgb=mix(vec3(.05,.03,.02),ro.gbr,step(.5,a));}
      #endif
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
      #ifdef VENTANAS
      {vec2 w0=fwidth(vU);float lo=exp2(floor(max(0.,log2(max(w0.x,w0.y)*3.4))));vec2 g=vU/lo,cc=floor(g),w=w0/lo,f=fract(g),e=.5*w+.015;float h=h21(cc+floor(vC.r*91.)),on=step(.54,h)*(.5+.9*h21(cc+2.));vec2 a=smoothstep(vec2(.18,.22)-e,vec2(.18,.22)+e,f)*(1.-smoothstep(vec2(.82,.80)-e,vec2(.82,.80)+e,f));c=mix(c,mix(vec3(1.,.74,.38),vec3(.45,.75,1.),step(.62,h21(cc+7.)))*on*1.35+.010,a.x*a.y*step(abs(N.y),.5));}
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
    }`});return i.defines.CALIDAD=Dn.n,Dn.lista.add(i),i.addEventListener?.("dispose",()=>Dn.lista.delete(i)),i}var Dn={n:1,aniso:8,lista:new Set,tex:new Set};function S0(n){if(Dn.aniso!==n){Dn.aniso=n;for(let e of Dn.tex)e.anisotropy=Math.min(n,e.userData.tope),e.needsUpdate=!0}}function E0(n){if(Dn.n!==n){Dn.n=n;for(let e of Dn.lista)e.defines.CALIDAD=n,e.needsUpdate=!0}}function Qn(n,e,t,{srgb:i=!0,rep:s=!0,aniso:r=8}={}){let a=document.createElement("canvas");a.width=n,a.height=e,t(a.getContext("2d",{willReadFrequently:!1}),n,e);let o=new nr(a);return s&&(o.wrapS=o.wrapT=Kr),i&&(o.colorSpace=rn),o.userData.tope=r,o.anisotropy=Math.min(r,Dn.aniso),r>1&&(Dn.tex.add(o),o.addEventListener("dispose",()=>Dn.tex.delete(o))),o}var Jy=`
uniform vec3 uSol,cenit,medio,horiz,halo,nubeC,nubeS,monteC;uniform float cubre,estrellas,monte,altoNube;varying vec3 vD;${_0}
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
 gl_FragColor=vec4(c,1.);}`,du=class{constructor(e,t=768){this.r=e,this.rt=new hr(t,{type:bn,generateMipmaps:!0,minFilter:rs}),this.cam=new Es(.1,10,this.rt);let i=s=>({value:new H});this.m=new It({side:tn,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uSol:ze.uSol,cenit:i(),medio:i(),horiz:i(),halo:i(),nubeC:i(),nubeS:i(),monteC:i(),cubre:{value:.5},estrellas:{value:0},monte:{value:.1},altoNube:{value:1}},vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Jy}),this.es=new Li,this.es.add(new lt(new gi(2,2,2),this.m)),this.malla=new lt(new gi(2,2,2),new It({side:tn,depthWrite:!1,depthFunc:Ms,uniforms:{t:{value:this.rt.texture}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform samplerCube t;varying vec3 d;void main(){gl_FragColor=vec4(textureCube(t,vec3(-d.x,d.yz)).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.malla.frustumCulled=!1,this.malla.renderOrder=40}pon(e){let t=this.m.uniforms;for(let i of["cenit","medio","horiz","halo","monteC"])t[i].value.set(...e[i]);t.nubeC.value.set(...e.nubes[1]),t.nubeS.value.set(...e.nubes[2]),t.cubre.value=e.nubes[0],t.estrellas.value=e.estrellas||0,t.monte.value=e.monte,this.cam.update(this.r,this.es),ze.uCielo.value=this.rt.texture}},fu=class{constructor(e,t){let i={minFilter:Ht,magFilter:Ht,depthBuffer:!1,generateMipmaps:!1};this.r=e,this.a=new Gt(128,128,i),this.b=new Gt(128,128,i),this.cam=new sr(-4.2,4.2,4.2,-4.2,0,30),this.es=new Li,this.obj=new lt(t,new ws({color:16777215,side:Yt,toneMapped:!1})),this.es.add(this.obj),this.es.background=new _e(0),this.q=new Li,this.qm=new It({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:new We}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){float s=texture2D(t,v).r*.25+(texture2D(t,v+d*1.4).r+texture2D(t,v-d*1.4).r)*.24+(texture2D(t,v+d*3.2).r+texture2D(t,v-d*3.2).r)*.135;gl_FragColor=vec4(s);}"}),this.q.add(new lt(new an(2,2),this.qm)),this.qc=new is,ze.uCoche.value=this.a.texture,this.B=new je().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}pinta(e,t){let i=this.cam,s=ze.uSol.value;i.position.copy(e).addScaledVector(s,3),i.up.set(Math.abs(s.y)>.95?1:0,Math.abs(s.y)>.95?0:1,0),i.lookAt(e),i.updateMatrixWorld(),this.obj.position.copy(e),this.obj.quaternion.copy(t),ze.uMSuelo.value.compose(e,t,new H(1,1,1)).invert(),ze.uCocheN.value=1,ze.uMCoche.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).premultiply(this.B);let r=this.r,a=this.qm.uniforms,o=r.getRenderTarget();r.setRenderTarget(this.a),r.render(this.es,i);for(let[l,c,u,d]of[[this.a,this.b,1/128,0],[this.b,this.a,0,1/128]])a.t.value=l.texture,a.d.value.set(u,d),r.setRenderTarget(c),r.render(this.q,this.qc);r.setRenderTarget(o)}};var ma={desierto:{nombre:"Desierto",sol:[-.5,.58,.52],luz:[2.05,1.62,1.14],alto:[.27,.38,.62],bajo:[.42,.24,.14],cenit:[.018,.1,.46],medio:[.075,.31,.86],horiz:[.7,.72,.72],halo:[1,.72,.4],nubes:[.5,[1.05,1.02,.98],[.52,.56,.72]],monteC:[.6,.34,.26],monte:.12,niebla:[.74,.66,.6],nieblaSol:[1.1,.82,.54],nieblaK:5e-4,expo:.92,suelo:[12608826,14256722,9388584],borde:["#d8232a","#f6f3ee"],chapa:["#e9e4da","#c3142b","#20304f"],neon:[1689855,10116351,16738842,16761370],arco:16756768,asfalto:"#706a66",polvo:[.86,.6,.42],amplitud:7},valle:{nombre:"Valle",sol:[.56,.55,.42],luz:[1.95,1.68,1.22],alto:[.25,.38,.58],bajo:[.2,.25,.12],cenit:[.022,.13,.48],medio:[.11,.38,.88],horiz:[.66,.78,.88],halo:[1,.84,.56],nubes:[.56,[1.05,1.04,1.02],[.55,.61,.74]],monteC:[.24,.38,.42],monte:.17,niebla:[.6,.74,.86],nieblaSol:[1,.9,.72],nieblaK:5e-4,expo:.92,suelo:[6262580,8826179,7035450],borde:["#f5a21a","#f7f5ee"],chapa:["#eef0ea","#1f7a3d","#24302a"],neon:[9240378,3137728,16765466,16742954],arco:9240378,asfalto:"#66686c",polvo:[.62,.56,.42],amplitud:15},costa:{nombre:"Costa",sol:[.35,.68,-.48],luz:[2.05,1.8,1.38],alto:[.3,.45,.68],bajo:[.42,.39,.3],cenit:[.014,.15,.55],medio:[.075,.42,.94],horiz:[.62,.86,.98],halo:[1,.9,.66],nubes:[.44,[1.08,1.07,1.05],[.6,.7,.84]],monteC:[.36,.54,.66],monte:.055,niebla:[.6,.82,.95],nieblaSol:[1.05,1,.84],nieblaK:42e-5,expo:.92,suelo:[15785134,14861450,6199880],borde:["#ff5a3c","#fffaf0"],chapa:["#f7f7f2","#0f8fb8","#ff7a4a"],neon:[2156287,3832831,16736168,16762938],arco:16736168,asfalto:"#6e7076",polvo:[.95,.86,.68],amplitud:8,agua:-3.4},noche:{nombre:"Noche",sol:[-.42,.52,-.6],luz:[.52,.68,1.2],alto:[.13,.16,.36],bajo:[.12,.09,.17],cenit:[.004,.006,.03],medio:[.018,.022,.085],horiz:[.16,.085,.2],halo:[.42,.52,.85],nubes:[.34,[.1,.11,.2],[.03,.034,.075]],monteC:[.05,.035,.085],monte:.06,estrellas:1,niebla:[.105,.062,.145],nieblaSol:[.17,.16,.3],nieblaK:8e-4,expo:1.3,suelo:[2898476,3819062,2763830],borde:["#ff2d78","#e8ecff"],chapa:["#c9d0e8","#4a1f8a","#141a34"],neon:[1630463,4877311,16723354,11820287],arco:1630463,asfalto:"#565a68",polvo:[.4,.4,.52],amplitud:3,faros:1}};var ls=new _e,pu=new H,mu=new H,B0=new Ke,ct=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.o=[],this.i=[]}get cuenta(){return this.p.length/3}vert(e,t,i,s,r,a,o,l,c,u,d,h){return this.p.push(e,t,i),this.n.push(s,r,a),this.u.push(o,l),this.c.push(c,u,d),h&&this.o.push(h[0],h[1],h[2],h[3]),this.p.length/3-1}mete(e,t,i,s){let r=e.attributes.position,a=e.attributes.normal,o=e.attributes.uv,l=e.attributes.color,c=this.cuenta;i!=null&&ls.set(i),B0.getNormalMatrix(t);for(let u=0;u<r.count;u++){pu.fromBufferAttribute(r,u).applyMatrix4(t),mu.fromBufferAttribute(a,u).applyMatrix3(B0).normalize();let d=l&&i==null;this.vert(pu.x,pu.y,pu.z,mu.x,mu.y,mu.z,o?o.getX(u):0,o?o.getY(u):0,d?l.getX(u):ls.r,d?l.getY(u):ls.g,d?l.getZ(u):ls.b,s)}if(e.index)for(let u=0;u<e.index.count;u++)this.i.push(c+e.index.getX(u));else for(let u=0;u<r.count;u++)this.i.push(c+u);return this}geo(){let e=new gt,t=(i,s)=>new dt(new Float32Array(i),s);return e.setAttribute("position",t(this.p,3)),e.setAttribute("normal",t(this.n,3)),e.setAttribute("uv",t(this.u,2)),e.setAttribute("color",t(this.c,3)),this.o.length&&e.setAttribute("obra",t(this.o,4)),e.setIndex(new dt(this.cuenta>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),e}},LS=new je,Wy=new qt,Ky=new Zn,Xy=new H,qy=new H,Ee=(n,e,t,i=0,s=0,r=0,a=1,o=a,l=a)=>new je().compose(Xy.set(n,e,t),Wy.setFromEuler(Ky.set(i,s,r)),qy.set(a,o,l)),xt=(n,e,t)=>new gi(n,e,t),bo=(n,e,t=8)=>new ir(n,e,t,1,!0),ni=(n,e,t,i=8,s=!0)=>new Bn(n,e,t,i,1,s),ga=(n,e=1)=>new $a(n,e);function Ps(n,e){let t=n.attributes.position;for(let i=0;i<t.count;i++)t.setXYZ(i,...e(t.getX(i),t.getY(i),t.getZ(i)));return n.computeVertexNormals(),n}function gu(n,e){let t=n.attributes.position,i=new Float32Array(t.count*3);for(let s=0;s<t.count;s++)ls.set(e(t.getX(s),t.getY(s),t.getZ(s))),i.set([ls.r,ls.g,ls.b],s*3);return n.setAttribute("color",new dt(i,3)),n}function Mi(n,e,t,i){let s=new tr(n,e,Math.max(1,t.length));if(s.count=t.length,t.forEach((r,a)=>{s.setMatrixAt(a,r.m),r.c!==void 0&&s.setColorAt(a,ls.set(r.c))}),s.instanceMatrix.needsUpdate=!0,i){let r=new Float32Array(Math.max(1,t.length)*4);t.forEach((a,o)=>r.set(a.o,o*4)),n.setAttribute("obra",new ts(r,4))}return s.frustumCulled=!1,s}var Us=n=>new H(n[0],n[1],n[2]),pr=16,_o=new _e,Yy=n=>()=>(n=n*16807%2147483647)/2147483647,cs=n=>new je().makeBasis(Us(n.r),Us(n.up),Us(n.t).negate()).setPosition(Us(n.p));function jy(n){let e=Yy(77);return Qn(1024,1024,(t,i,s)=>{t.fillStyle=n,t.fillRect(0,0,i,s);for(let o=0;o<80;o++){let l=e()*i,c=e()*s,u=40+e()*170,d=e()<.55?"rgba(14,14,20,.15)":"rgba(136,134,130,.09)";for(let h of[-s,0,s]){let m=t.createRadialGradient(l,c+h,0,l,c+h,u);m.addColorStop(0,d),m.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=m,t.fillRect(l-u,c+h-u,u*2,u*2)}}let r=t.getImageData(0,0,i,s),a=r.data;for(let o=0;o<a.length;o+=4){let l=(e()-.5)*24+(e()<.025?26:0)-(e()<.02?20:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}t.putImageData(r,0,0);for(let[o,l,c]of[[.29,.1,.26],[.41,.08,.34],[.59,.08,.34],[.71,.1,.26]]){let u=t.createLinearGradient((o-l)*i,0,(o+l)*i,0);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.5,`rgba(5,5,9,${c})`),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.fillRect((o-l)*i,0,2*l*i,s)}for(let o of[0,.5])t.strokeStyle="rgba(6,6,10,.6)",t.lineWidth=4,t.beginPath(),t.moveTo(0,s*o+2),t.lineTo(i,s*o+2),t.stroke(),t.strokeStyle="rgba(180,180,186,.14)",t.lineWidth=2,t.beginPath(),t.moveTo(0,s*o+6),t.lineTo(i,s*o+6),t.stroke();for(let o=0;o<7;o++){t.strokeStyle="rgba(8,8,12,.4)",t.lineWidth=1.5,t.beginPath();let l=e()*i,c=e()*s;t.moveTo(l,c);for(let u=0;u<9;u++)t.lineTo(l+=(e()-.5)*60,c+=e()*34);t.stroke()}t.fillStyle="#f2f4f7",t.fillRect(47,0,15,s),t.fillRect(i-62,0,15,s),t.fillStyle="rgba(242,244,247,.92)",t.fillRect(i/2-6,0,12,s*.25),t.fillRect(i/2-6,s*.5,12,s*.25),t.globalCompositeOperation="source-atop";for(let o=0;o<900;o++){t.fillStyle=`rgba(60,62,68,${e()*.5})`;let l=[47,i-62,i/2-6][o%3];t.fillRect(l+e()*13,e()*s,1+e()*3,1+e()*5)}},{aniso:16})}var Zy=n=>Qn(256,32,(e,t,i)=>{for(let r=0;r<2;r++)e.fillStyle=n.borde[r],e.fillRect(r*t/2,0,t/2,i);let s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,"rgba(0,0,0,.22)"),s.addColorStop(.3,"rgba(255,255,255,.10)"),s.addColorStop(1,"rgba(0,0,0,.16)"),e.fillStyle=s,e.fillRect(0,0,t,i)}),$y=n=>Qn(2048,128,(e,t,i)=>{let r=t/16,[a,o,l]=n.chapa;e.fillStyle=a,e.fillRect(0,0,t,i);for(let u=0;u<16;u++){let d=u*r;u%8===2||u%8===3?(e.fillStyle=o,e.fillRect(d,0,r,i)):u%8===6&&(e.fillStyle=l,e.fillRect(d,0,r,i))}e.fillStyle="#fff";for(let u of[2,10])for(let d=0;d<4;d++){let h=u*r+26+d*r*.47;e.beginPath(),e.moveTo(h,i*.24),e.lineTo(h+22,i*.24),e.lineTo(h+44,i*.5),e.lineTo(h+22,i*.76),e.lineTo(h,i*.76),e.lineTo(h+22,i*.5),e.fill()}e.fillStyle=l,e.fillRect(0,i*.86,t,i*.14),e.fillStyle=o,e.fillRect(0,i*.8,t,i*.05);for(let u=0;u<16;u++){let d=u*r;e.fillStyle="rgba(0,0,0,.42)",e.fillRect(d,0,3,i),e.fillStyle="rgba(255,255,255,.4)",e.fillRect(d+3,0,2,i),e.fillStyle="rgba(0,0,0,.35)";for(let h of[12,i-30])for(let m of[10,r-10])e.fillRect(d+m,h,4,4)}let c=e.createLinearGradient(0,0,0,i);c.addColorStop(0,"rgba(255,255,255,.16)"),c.addColorStop(.5,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(20,14,10,.42)"),e.fillStyle=c,e.fillRect(0,0,t,i)},{aniso:16}),ew=()=>Qn(256,256,(n,e,t)=>{n.clearRect(0,0,e,t),n.lineJoin="miter";for(let i of[64,192])n.strokeStyle="rgba(255,255,255,.95)",n.lineWidth=26,n.beginPath(),n.moveTo(14,i+40),n.lineTo(128,i-34),n.lineTo(242,i+40),n.stroke()}),tw=()=>Qn(128,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="rgba(214,224,240,.9)",n.lineWidth=6,n.beginPath(),n.moveTo(0,0),n.lineTo(e,t),n.moveTo(e,0),n.lineTo(0,t),n.stroke()}),nw=()=>Qn(256,256,(n,e,t)=>{n.fillStyle="#0d1016",n.fillRect(0,0,e,t),n.strokeStyle="#ffd21a",n.lineWidth=44,n.lineJoin="miter";for(let i of[66,152])n.beginPath(),n.moveTo(i-26,36),n.lineTo(i+50,128),n.lineTo(i-26,220),n.stroke();n.lineWidth=9,n.strokeRect(7,7,e-14,t-14)},{rep:!1});function iw(n,e,t){return Qn(1024,160,(i,s,r)=>{let a=i.createLinearGradient(0,0,s,0);if(a.addColorStop(0,e[0]),a.addColorStop(1,e[1]),i.fillStyle=a,i.fillRect(0,0,s,r),t)for(let o=0;o<8;o++)for(let l=0;l<4;l++)i.fillStyle=(o+l)%2?"#fff":"#101218",i.fillRect(o*20,l*40,20,40),i.fillRect(s-160+o*20,l*40,20,40);i.fillStyle="rgba(255,255,255,.18)";for(let o=0;o<5;o++)i.beginPath(),i.moveTo(170+o*24,0),i.lineTo(186+o*24,0),i.lineTo(106+o*24+40,r),i.lineTo(90+o*24+40,r),i.fill();i.fillStyle="#fff",i.font='italic 900 112px "Arial Black",Arial,sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(n,s/2,r/2+8,s-360)},{rep:!1})}var sw={},Au=(n,e)=>sw[n]||=e();function T0(n,e,t){let i=new fn,{pts:s,N:r}=n,a=[],o=!n.abierta,l=[Zy(e),$y(e)],c=Au("asf"+e.asfalto,()=>jy(e.asfalto)),u=b=>s[o?b%r:Math.min(b,r-1)],d=b=>b>=r?n.length:s[b].s,h=Math.ceil((o?r:r-1)/pr),m=[];for(let b=0;b<h;b++){let I=u(Math.min(r-1,b*pr+pr/2));m.push([I.p[0],I.p[1],I.p[2],d(b*pr)])}let A=b=>m[Math.min(h-1,Math.floor(b/pr))],x=(b,I,N,{vl:F=12,color:P,si:k,tumbada:L,partes:V=1,v0:ee=0,v1:ie=1}={})=>{let Me=N[0]-I[0],Q=N[1]-I[1],J=Math.hypot(Me,Q)||1,Y=-Q/J,ae=Me/J;for(let Z=0;Z<h;Z++){let se=Z*pr,ye=Math.min(se+pr,o?r:r-1),re=b.cuenta;for(let Ne=se;Ne<=ye;Ne++){let Fe=u(Ne),Ye=d(Ne),ft=null;P&&(ft=P(Ye,_o));for(let _t=0;_t<=V;_t++){let ln=_t/V,Mt=I[0]+Me*ln,xn=I[1]+Q*ln,Vt=ee+(ie-ee)*ln;b.vert(Fe.p[0]+Fe.r[0]*Mt+Fe.up[0]*xn,Fe.p[1]+Fe.r[1]*Mt+Fe.up[1]*xn,Fe.p[2]+Fe.r[2]*Mt+Fe.up[2]*xn,Fe.r[0]*Y+Fe.up[0]*ae,Fe.r[1]*Y+Fe.up[1]*ae,Fe.r[2]*Y+Fe.up[2]*ae,L?Ye/F:Vt,L?Vt:Ye/F,ft?ft.r:1,ft?ft.g:1,ft?ft.b:1,m[Z])}}for(let Ne=se;Ne<ye;Ne++){let Fe=u(Ne);if(!(Fe.gap||k&&!k(Fe)))for(let Ye=0;Ye<V;Ye++){let ft=re+(Ne-se)*(V+1)+Ye;b.i.push(ft,ft+1,ft+V+1,ft+1,ft+V+2,ft+V+1)}}}},p=(b,I,N={})=>{if(!b.i.length)return null;let F=new lt(b.geo(),I);return F.frustumCulled=!1,F.castShadow=!!N.sombra,F.renderOrder=N.orden||0,i.add(F),F},f=10.5,v={doble:!0,obra:!0};{let b=new ct;x(b,[-f,0],[f,0],{vl:24,partes:2}),p(b,vt({...v,map:c,coche:!0,brillo:[26,.16,.16]}))}{let b=new ct;for(let I of[-1,1])x(b,I<0?[-f,.07]:[f-1,.035],I<0?[-f+1,.035]:[f,.07],{vl:6,tumbada:!0});p(b,vt({...v,map:l[0],coche:!0,brillo:[50,.5,.25],encima:1}))}{let b=new ct;x(b,[-f-.35,1.15],[-f,0],{vl:32,tumbada:!0,v0:1,v1:0}),x(b,[f,0],[f+.35,1.15],{vl:32,tumbada:!0}),p(b,vt({...v,map:l[1],coche:!0,brillo:[60,.35,.12]}))}{let b=new ct,I=new _e(e.chapa[2]),N=new _e(e.chapa[1]),F=new _e(10133676),P=k=>(L,V)=>V.copy(k);for(let k of[-1,1]){let L=(V,ee,ie)=>k>0?x(b,V,ee,{color:P(ie)}):x(b,[-ee[0],ee[1]],[-V[0],V[1]],{color:P(ie)});L([f+.35,1.15],[f+.75,1.12],F),L([f+.75,1.12],[f+.95,-.35],I),L([f+.95,-.35],[f+1,-.62],N),L([f+1,-.62],[f+.7,-1.35],I)}x(b,[f+.7,-1.35],[-f-.7,-1.35],{color:P(new _e(4869720))}),p(b,vt({...v,col:!0,brillo:[40,.5,.3]}),{sombra:!0})}{let b=new ct,I=e.neon.map(N=>new _e(N));for(let N of[-1,1]){let F=I[N<0?0:2],P=I[N<0?1:3],k=(L,V)=>V.copy(F).lerp(P,.5+.5*Math.sin(L/90));N>0?(x(b,[f+.3,1.13],[f+.42,1.36],{color:k}),x(b,[f+.42,1.36],[f+.62,1.13],{color:k})):(x(b,[-f-.42,1.36],[-f-.3,1.13],{color:k}),x(b,[-f-.62,1.13],[-f-.42,1.36],{color:k}))}p(b,vt({...v,col:!0,solo:!0,emite:1.9}))}let _={value:new We(0,-2.4)};{let b=new ct;x(b,[-5.4,.05],[5.4,.05],{si:F=>F.boost}),p(b,vt({...v,color:1840914,coche:!0,brillo:[30,.2,.1],encima:2}));let I=new ct;x(I,[-4.7,.07],[4.7,.07],{vl:9,si:F=>F.boost}),p(I,vt({...v,map:Au("turbo",ew),color:16751112,solo:!0,emite:1.75,transparente:!0,encima:4,mueve:_}),{orden:2});let N=new ct;for(let F of[-1,1])x(N,F<0?[-5.7,.07]:[5.35,.07],F<0?[-5.35,.07]:[5.7,.07],{si:P=>P.boost,color:(P,k)=>k.set(16765040)});p(N,vt({...v,col:!0,solo:!0,emite:1.7,encima:3}))}{let b=new ct,I=new ct,N=F=>F.malla;for(let F of[-1,1]){let P=F*(f+.4);x(b,[P,1.2],[P,7.6],{vl:1.6,si:N,v1:4}),x(I,[P-.12,7.6],[P+.12,7.8],{si:N,color:(k,L)=>L.set(e.chapa[1])})}for(let[F,P]of[[b,[[1.2,0],[7.6,4]]],[I,[[7.6,0],[7.8,1]]]])for(let k of[-1,1])for(let L=0;L<r-1;L++)if(s[L].gap&&s[L].malla){let V=F.cuenta,ee=A(L);for(let ie of[s[L],u(L+1)])for(let[Me,Q]of P){let J=k*(f+.4)+(F===I?Q?.12:-.12:0);_o.set(e.chapa[1]),F.vert(ie.p[0]+ie.r[0]*J+ie.up[0]*Me,ie.p[1]+ie.r[1]*J+ie.up[1]*Me,ie.p[2]+ie.r[2]*J+ie.up[2]*Me,-k*ie.r[0],-k*ie.r[1],-k*ie.r[2],Q,ie.s/1.6,_o.r,_o.g,_o.b,ee)}k<0?F.i.push(V,V+2,V+1,V+1,V+2,V+3):F.i.push(V,V+1,V+2,V+1,V+3,V+2)}p(b,vt({...v,map:Au("malla",tw),transparente:!0,sinSombra:!0}),{orden:3}),p(I,vt({...v,col:!0}))}let w=vt({obra:!0,col:!0,brillo:[36,.5,.3]}),C=[],y=[],g=[],M=[];{let b=new ct,I=5988460;b.mete(xt(22.6,.42,.6),Ee(0,-1.62,0),I);for(let F of[-1,1])b.mete(xt(.34,1.5,.5),Ee(F*11.45,-.95,0,0,0,F*.16),e.chapa[1]),b.mete(xt(4.2,.26,.4),Ee(F*9.2,-2.05,0,0,0,F*.22),I);for(let F=5;F<r-1;F+=7){let P=s[F];if(P.gap)continue;let k=A(F);y.push({m:cs(P),o:[k[0],k[1],k[2],k[3]+14]})}let N=Mi(b.geo(),w,y,!0);N.castShadow=!0,i.add(N)}{let b=new ct;b.mete(new Bn(.85,1.15,1,10,1,!0),Ee(0,.5,0),11841963);let I=new ct;I.mete(xt(13,.8,1.7),Ee(0,-.4,0),11052447),I.mete(xt(9,.7,1.5),Ee(0,-1.1,0),10065551);let N=[];for(let k=10;k<r-1;k+=20){let L=s[k];if(L.gap||L.loop||L.up[1]<.72)continue;let V=A(k),ee=[V[0],V[1],V[2],V[3]+26],ie=0;for(let Me of[-4.6,4.6]){let Q=L.p[0]+L.r[0]*Me,J=L.p[1]+L.r[1]*Me-L.up[1]*2.6,Y=L.p[2]+L.r[2]*Me,ae=t(Q,Y);J-ae<1.2||s.some((Z,se)=>se%3===0&&Math.abs(se-k)>24&&Z.p[1]<J&&Math.hypot(Z.p[0]-Q,Z.p[2]-Y)<13.5)||(ie=1,C.push({m:Ee(Q,ae-1.5,Y,0,0,0,1,J-ae+1.5,1),o:ee}))}ie&&N.push({m:cs(L).multiply(Ee(0,-1.9,0)),o:ee})}let F=Mi(b.geo(),w,C,!0),P=Mi(I.geo(),w,N,!0);F.castShadow=P.castShadow=!0,i.add(F,P)}{let b=-99;for(let[F,P]of s.entries()){let k=Math.abs(P.kr);if(k<1/97||P.loop||P.s-b<(k>1/70?11:16))continue;b=P.s;let L=-Math.sign(P.kr);if(os(n,P.p[0]+P.r[0]*L*(f+1.7),P.p[2]+P.r[2]*L*(f+1.7),P.p[1]-1,P.p[1]+5,P.s))continue;let V=Us(P.up),ee=Us(P.r),ie=Us(P.t).negate().addScaledVector(ee,-L*.75).normalize(),Me=new H().crossVectors(V,ie).normalize(),Q=Math.sign(Me.dot(ee))*-L,J=Us(P.p).addScaledVector(ee,L*(f+1.7)).addScaledVector(V,2.95),Y=A(F),ae=[Y[0],Y[1],Y[2],Y[3]+30];g.push({p:J,x:Me,up:V,z:ie,sg:Q,w:ae})}let I=new an(3.1,3.1),N=new ct;N.mete(xt(3.3,3.3,.16),Ee(0,0,-.1),1711914);for(let F of[-1,1])N.mete(xt(.18,2.4,.18),Ee(F*1.1,-2.6,-.1),3817807);i.add(Mi(I,vt({obra:!0,map:Au("flecha",nw),emite:e.faros?.95:.35,doble:!0}),g.map(F=>({m:new je().makeBasis(F.sg>0?F.x:F.x.clone().negate(),F.sg>0?F.up:F.up.clone().negate(),F.z).setPosition(F.p),o:F.w})),!0),Mi(N.geo(),w,g.map(F=>({m:new je().makeBasis(F.x,F.up,F.z).setPosition(F.p),o:F.w})),!0))}{let b=40,I=0,N=[e.chapa[1],e.borde[0],e.arco,e.chapa[2]];for(let[k,L]of s.entries()){if(L.s-b<34||Math.abs(L.kr)>1/200||L.gap||L.loop||L.malla||L.up[1]<.97||L.s>n.meta+60)continue;b=L.s;let V=A(k);for(let ee of[-1,1])os(n,L.p[0]+L.r[0]*ee*(f+1.3),L.p[2]+L.r[2]*ee*(f+1.3),L.p[1],L.p[1]+6.6,L.s)||M.push({m:cs(L).multiply(Ee(ee*(f+1.25),0,0)),c:new _e(N[I%4]),o:[V[0],V[1],V[2],V[3]+34]});I++}let F=new ct;F.mete(new Bn(.055,.08,6.4,6,1,!0),Ee(0,3.2,0),13949152),i.add(Mi(F.geo(),w,M.map(k=>({m:k.m,o:k.o})),!0));let P=new an(1.15,3.6,5,6);P.translate(.62,4.4,0),i.add(Mi(P,vt({obra:!0,doble:!0,suave:!0,pinta:"b.rgb*=.86+.3*step(.5,fract(vU.y*2.+vU.x*.35));"}),M,!0))}let T=new ct,B=new ct,D=[],U=(b,I,N,F,P)=>{let k=Rn(n,b),L=cs(k),V=A(k.i),ee=[V[0],V[1],V[2],V[3]+40];for(let J of[-1,1])B.mete(xt(1.5,12.4,1.5),L.clone().multiply(Ee(J*(f+2),4.6,0)),2106927,ee),B.mete(xt(2.2,.6,2.2),L.clone().multiply(Ee(J*(f+2),10.6,0)),N[0],ee),T.mete(xt(.3,8.6,.3),L.clone().multiply(Ee(J*(f+1.1),5,.7)),F,ee);B.mete(xt(f*2+5.6,3.1,1.5),L.clone().multiply(Ee(0,11.9,0)),2106927,ee),B.mete(xt(f*2+6.2,.35,1.9),L.clone().multiply(Ee(0,13.6,0)),N[0],ee),T.mete(xt(f*2+2.4,.26,.3),L.clone().multiply(Ee(0,10.15,.7)),F,ee);let ie=iw(I,N,P);l.push(ie);let Me=new an(f*2+2,(f*2+2)*160/1024),Q=new Float32Array(16);for(let J=0;J<4;J++)Q.set(ee,J*4);Me.applyMatrix4(L.clone().multiply(Ee(0,11.9,.8))),Me.setAttribute("obra",new dt(Q,4)),D.push(new lt(Me,vt({obra:!0,map:ie,solo:!0,emite:e.faros?1.25:1.05})))};U(n.s0+3,"SALIDA",["#c4162a","#ff6a1a"],16777215,!0),n.cps.forEach((b,I)=>U(b,"CONTROL "+(I+1),["#0b4f8a","#12a5d8"],3528447)),n.abierta&&U(n.meta,"META",["#141824","#3a4258"],16777215,!0);for(let b=150,I=0;b<n.meta-60;b+=140,I++){let N=Rn(n,b);if(N.gap||N.loop||N.malla||[n.s0,...n.cps,n.meta].some(L=>Math.abs(L-b)<60)||os(n,N.p[0],N.p[2],N.p[1]-1,N.p[1]+13.5,b,2*f+5,60))continue;let F=cs(N),P=A(N.i),k=[P[0],P[1],P[2],P[3]+40];B.mete(new ta(f+2.6,.5,6,28,Math.PI),F,2304566,k),T.mete(new ta(f+2,.15,5,28,Math.PI),F,e.neon[I%4],k)}return p(B,vt({obra:!0,col:!0,brillo:[36,.5,.3]}),{sombra:!0}),p(T,vt({obra:!0,col:!0,solo:!0,emite:2.2})),i.add(...D),D.forEach(b=>b.frustumCulled=!1),{grupo:i,suelta(){i.traverse(b=>{b.isMesh&&(b.geometry.dispose(),b.material.dispose(),b.dispose?.())}),l.forEach(b=>b.dispose())}}}var gr=(n,e,t)=>n+(e-n)*t,xu=(n,e=0,t=1)=>n<e?e:n>t?t:n,_n=(n,e,t)=>(t=xu((t-n)/(e-n)),t*t*(3-2*t)),So=(n,e)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},rw=(n,e)=>{let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return gr(gr(So(t,i),So(t+1,i),a),gr(So(t,i+1),So(t+1,i+1),a),o)},mr=(n,e,t=4)=>{let i=0,s=.5;for(let r=0;r<t;r++)i+=s*rw(n,e),n=n*2.03+17,e=e*2.03+9,s*=.5;return i},R0={},Ft=(n,e)=>R0[n]||=e(),aw=()=>Qn(512,512,(n,e,t)=>{let i=11,s=()=>(i=i*16807%2147483647)/2147483647;n.fillStyle="#c4c4c4",n.fillRect(0,0,e,t);for(let o=0;o<420;o++){let l=s()*e,c=s()*t,u=8+s()*46,d=s()<.5?"rgba(60,60,60,.16)":"rgba(255,255,255,.18)";for(let h of[-e,0,e])for(let m of[-t,0,t]){if(l+h<-u||l+h>e+u||c+m<-u||c+m>t+u)continue;let A=n.createRadialGradient(l+h,c+m,0,l+h,c+m,u);A.addColorStop(0,d),A.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=A,n.fillRect(l+h-u,c+m-u,2*u,2*u)}}let r=n.getImageData(0,0,e,t),a=r.data;for(let o=0;o<a.length;o+=4){let l=(s()-.5)*46+(s()<.02?-50:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}n.putImageData(r,0,0)},{srgb:!1});function D0(n,e,t,i){let{pts:s,N:r}=n,a=i%997*.37,o=i%787*.53,l=1e9,c=-1e9,u=1e9,d=-1e9;for(let Q of s)l=Math.min(l,Q.p[0]),c=Math.max(c,Q.p[0]),u=Math.min(u,Q.p[2]),d=Math.max(d,Q.p[2]);let h=(l+c)/2,m=(u+d)/2,A=(c-l)/2+150,x=(d-u)/2+150,p=150,f=2300,v=(Q,J)=>{let Y=Math.abs(Q);return Math.sign(Q)*(Y<.72?Y/.72*J:J+(f-J)*Math.pow((Y-.72)/.28,2.1))},_=(Q,J)=>{let Y=e.amplitud,ae=mr(Q*.0075+a,J*.0075+o),Z=mr(Q*.0021+o,J*.0021+a,3),se=Math.hypot((Q-h)/A,(J-m)/x),ye=_n(1.05,3.2,se);if(t==="costa"){let re=Z*2.2-.62-.22*se*se;return gr(-9,5+Y*ae,_n(-.1,.42,re))-ye*6}return t==="valle"?-5+Y*(ae*1.5-.3)+ye*120*Math.pow(Z+.12,1.6)*1.5:t==="noche"?-5+Y*ae*.5:-5+Y*(ae-.2)+ye*40*_n(.45,.8,Z)+12*_n(.6,.72,Z)*(1-ye)},w=[];for(let Q=0;Q<r;Q+=4){let J=s[Q];(!J.loop||J.up[1]>.4&&J.p[1]<n.y0+60)&&w.push(J.p[0],J.p[2],J.p[1]-2.4-Math.abs(J.r[1])*11-(J.gap||J.malla?3.5:0))}let C=(Q,J)=>{let Y=1e9,ae=1e9;for(let Z=0;Z<w.length;Z+=3){let se=w[Z]-Q,ye=w[Z+1]-J,re=se*se+ye*ye;if(re>9e4)continue;let Ne=Math.sqrt(re),Fe=w[Z+2]+Math.max(0,Ne-19)*.55;Fe<Y&&(Y=Fe),Ne<ae&&(ae=Ne)}return[Y,ae]},y=new Float32Array((p+1)*(p+1)),g=new Float32Array(y.length),M=new Float32Array(p+1),T=new Float32Array(p+1);for(let Q=0;Q<=p;Q++)M[Q]=h+v(Q/p*2-1,A),T[Q]=m+v(Q/p*2-1,x);for(let Q=0;Q<=p;Q++)for(let J=0;J<=p;J++){let Y=Q*(p+1)+J,ae=M[J],Z=T[Q],se=_(ae,Z),[ye,re]=C(ae,Z);if(re<300){let Ne=t==="costa"&&se<-3||t==="noche"?0:10*_n(70,14,re);se=Math.min(ye,se+Ne)}y[Y]=se,g[Y]=re}let B=(Q,J)=>{let Y=0,ae=p;for(;ae-Y>1;){let Z=Y+ae>>1;Q[Z]>J?ae=Z:Y=Z}return Y},D=Q=>(J,Y)=>{let ae=B(M,J),Z=B(T,Y),se=xu((J-M[ae])/(M[ae+1]-M[ae])),ye=xu((Y-T[Z])/(T[Z+1]-T[Z])),re=Z*(p+1)+ae;return gr(gr(Q[re],Q[re+1],se),gr(Q[re+p+1],Q[re+p+2],se),ye)},U=D(y),b=D(g),I=new gt,N=new Float32Array(y.length*3),F=new Float32Array(y.length*3),P=e.suelo.map(Q=>new _e(Q)),k=new _e,L=new _e,V=new _e(4160056),ee=[];for(let Q=0;Q<=p;Q++)for(let J=0;J<=p;J++){let Y=Q*(p+1)+J;N.set([M[J],y[Y],T[Q]],Y*3)}for(let Q=0;Q<p;Q++)for(let J=0;J<p;J++){let Y=Q*(p+1)+J;(J+Q)%2?ee.push(Y,Y+p+1,Y+1,Y+1,Y+p+1,Y+p+2):ee.push(Y,Y+p+1,Y+p+2,Y,Y+p+2,Y+1)}I.setAttribute("position",new dt(N,3)),I.setIndex(new dt(new Uint32Array(ee),1)),I.computeVertexNormals();let ie=I.attributes.normal;for(let Q=0;Q<y.length;Q++){let J=N[Q*3],Y=N[Q*3+1],ae=N[Q*3+2],Z=mr(J*.02+5,ae*.02+3,3),se=1-ie.getY(Q);k.copy(P[0]).lerp(P[1],_n(.35,.62,Z)),t==="costa"?(k.lerp(L.copy(P[2]).lerp(V,_n(.42,.66,mr(J*.011+40,ae*.011,3))),_n(1.2,4.5,Y)*_n(.25,.5,Z+.15)),Y<-2.2&&k.lerp(new _e(8370600),_n(-2.2,-7,Y))):k.lerp(P[2],t==="valle"?_n(.16,.36,se):_n(.1,.34,se)),t==="valle"&&(k.lerp(new _e(3959349),_n(.5,.7,mr(J*.006+9,ae*.006,3))*.7),Y>60&&k.lerp(new _e(9080716),_n(60,110,Y)));let ye=_n(34,12,g[Q]);t!=="costa"&&k.lerp(new _e(t==="desierto"?11561540:t==="valle"?10127970:3816776),ye*.45),F.set([k.r,k.g,k.b],Q*3)}I.setAttribute("color",new dt(F,3)),I.setAttribute("uv",new dt(new Float32Array(y.length*2),2));let Me=new lt(I,vt({col:!0,map:Ft("suelo",aw),mapaMundo:1/26,pinta:"b.rgb*=.55+.62*texture2D(uMap,vW.xz*.0061+.37).g;b.rgb*=1.34;"}));return Me.frustumCulled=!1,Me.castShadow=!0,Me.renderOrder=5,{malla:Me,alto:U,lejos:b,cx:h,cz:m,rx:A,rz:x}}var Aa=(n,e,t)=>Math.sin(n*2.1+t*1.3)*.5+Math.sin(t*3.7-e*2.2)*.3+Math.sin(n*5.3+e*4.1)*.2;function I0(n,e){let t=new Bn(e?.86:.7,1,1,30,11),i=[9057568,12145197,13988671,10240295,15112796,12738618].map(a=>new _e(a)),s=t.attributes.position,r=new Float32Array(s.count*3);for(let a=0;a<s.count;a++){let o=s.getX(a),l=s.getY(a),c=s.getZ(a),u=Math.atan2(c,o),d=l+.5,h=Math.hypot(o,c),m=1+.17*Aa(Math.cos(u)*2+n,d*1.2,Math.sin(u)*2)+.06*Aa(Math.cos(u)*8,d*6+n,Math.sin(u)*8)+(.055*(Math.floor(d*5+.3)%2)-.02)+.24*Math.pow(1-d,4);h>.01&&(o*=m,c*=m),s.setXYZ(a,o,d+(h<.5?.02:0)+.02*Aa(o*3,n,c*3),c);let A=i[Math.floor((d*8+n*3+.35*Aa(u,d*3,n))%6+6)%6];r.set([A.r,A.g,A.b],a*3)}return t.setAttribute("color",new dt(r,3)),t.computeVertexNormals(),t}var Fd=n=>Ps(ga(1,1),(e,t,i)=>{let s=.78+.3*Aa(e*1.3+n,t*1.5,i*1.3-n);return[e*s*1.15,t*s*.8,i*s]}),Ln={cactus(){let n=new ct,e=5212741,t=(i,s,r,a,o,l={})=>n.mete(Ps(new Za(a,o,3,8),(c,u,d)=>[c,u,d]),Ee(i,s,r,l.x||0,0,l.z||0),l.c||e);return t(0,2.1,0,.36,3.6),t(.75,1.9,0,.23,.5,{z:1.57}),t(1.12,2.7,0,.23,1.3),t(-.66,2.5,0,.21,.4,{z:1.57}),t(-.98,3.15,0,.21,1),n.geo()},matojo(){return gu(Ps(ga(.8,1),(n,e,t)=>{let i=.8+.5*So(n*9+t,e*7);return[n*i*1.2,Math.max(-.2,e*i*.75),t*i*1.2]}),(n,e)=>e>.2?10521164:7232052)},pino(){let n=new ct;return n.mete(ni(.16,.3,2.4,6),Ee(0,1,0),5913894),[[2.3,3.4,2.7,2842164],[1.85,3,4.4,3436604],[1.35,2.6,6,4162118],[.8,1.9,7.5,5018704]].forEach(([e,t,i,s],r)=>n.mete(Ps(bo(e,t,9),(a,o,l)=>{let c=Math.atan2(l,a),u=o<0?1+.13*Math.sin(c*5+r*2):1;return[a*u,o-(o<0?.22*Math.sin(c*5+r*2):0),l*u]}),Ee(0,i,0),s)),n.geo()},arbol(n=6265400,e=8238404){let t=new ct;t.mete(ni(.2,.38,3.2,6),Ee(0,1.5,0),5980208);let i=(s,r,a,o,l)=>t.mete(Ps(ga(o,1),(c,u,d)=>{let h=.86+.26*Aa(c*1.1+s,u*1.1,d*1.1+a);return[c*h,u*h*.9,d*h]}),Ee(s,r,a),l);return i(0,4.5,0,2,n),i(1.2,3.9,.5,1.35,n),i(-1.05,4.2,-.6,1.4,e),i(.2,5.9,-.2,1.35,e),t.geo()},palmera(){let n=new ct,e=s=>.055*s*s;for(let s=0;s<6;s++){let r=s*1.25;n.mete(ni(.17-s*.008,.22-s*.01,1.42,7),Ee(e(r+.6),r+.62,0,0,0,-.11*(r+.6)),s%2?9400138:10715994)}let t=e(7.5),i=7.45;for(let s=0;s<9;s++){let r=s/9*6.283,a=.9+.35*(s%3),o=new an(3.7,1,6,2);o.translate(1.85,0,0),Ps(o,(l,c,u)=>{let d=l/3.7;return[l*(1-.16*d*a),.75*Math.sin(d*2.2)*.9-a*2*d*d-Math.abs(c)*.55,c*(1-Math.pow(Math.abs(d-.42)*1.6,2))*1.05]}),n.mete(o,Ee(t,i,0,0,r,0),s%2?5085758:6729802)}for(let s=0;s<4;s++)n.mete(ga(.19,0),Ee(t+.25*Math.cos(s*1.6),i-.2,.25*Math.sin(s*1.6)),7162410);return n.geo()},sombrilla(){let n=new ct;n.mete(ni(.05,.05,2.6,5),Ee(0,1.3,0),15921906);for(let e=0;e<8;e++)n.mete(new ir(1.5,.65,1,1,!0,e*Math.PI/4,Math.PI/4),Ee(0,2.6,0),e%2?16777215:16730684);return n.mete(xt(.75,.12,1.9),Ee(1.3,.3,0),2795224),n.mete(xt(.75,.12,.7),Ee(1.3,.55,-1.1,.7),2795224),n.geo()},barco(){let n=new ct;n.mete(Ps(xt(2.4,1.3,7.5).toNonIndexed(),(t,i,s)=>{let r=xu((s+1)/4.7);return[t*(1-r*.92)*(i<0?.72:1),i+(r>.5?.35*r:0),s]}),Ee(0,.5,0),16448250),n.mete(xt(1.6,.9,2.2),Ee(0,1.5,-1),14174511),n.mete(ni(.07,.09,8.5,6),Ee(0,5,.6),9071176);let e=new gt;return e.setAttribute("position",new ut([.05,1.8,.4,.05,8.8,.5,.8,2,-3.4,-.05,1.9,.9,-.05,7.6,.7,-.6,1.9,3.4],3)),e.setIndex([0,1,2,2,1,0,3,4,5,5,4,3]),e.computeVertexNormals(),n.mete(e,Ee(0,0,0),16774370),n.geo()},fardo(){return gu(new Bn(1.05,1.05,1.5,14).rotateZ(Math.PI/2).translate(0,1,0),n=>Math.abs(n)>.7?13081157:14727516)},farola(){let n=new ct;return n.mete(ni(.09,.16,9.5,7),Ee(0,4.75,0),4014930),n.mete(xt(2.6,.16,.22),Ee(1.1,9.4,0,0,0,.1),4014930),n.geo()},granero(){let n=new ct;n.mete(xt(10,6,14),Ee(0,3,0),10697260);for(let t of[-1,1])n.mete(xt(6.6,.4,15),Ee(t*2.7,7.6,0,0,0,-t*.62),4869975);let e=new gt;return e.setAttribute("position",new ut([-5,6,7,5,6,7,0,9.6,7,5,6,-7,-5,6,-7,0,9.6,-7],3)),e.setIndex([0,1,2,3,4,5]),e.computeVertexNormals(),n.mete(e,Ee(0,0,0),10697260),n.mete(xt(3.6,4.2,.2),Ee(0,2.1,7.05),15789280),n.mete(ni(2,2,11,12),Ee(8.6,5.5,-2),13225170),n.mete(ga(2.05,2),Ee(8.6,11,-2),12106948),n.geo()},faro(){let n=new ct;for(let e=0;e<6;e++)n.mete(ni(3.4-(e+1)*.27,3.4-e*.27,4,18),Ee(0,2+e*4,0),e%2?15220783:16448250);return n.mete(ni(2.6,2.6,.5,18,!1),Ee(0,24.2,0),2765122),n.mete(ni(1.3,1.3,2.4,12),Ee(0,25.6,0),16773808),n.mete(bo(1.9,1.6,14),Ee(0,27.6,0),15220783),n.geo()}},ow=[16727406,16761856,1692671,9240366,11561983];function lw(){let n=new ct,e=16;for(let i=0;i<e;i++)n.mete(new eo(10,2,14,i/e*6.2832,6.2832/e),Ee(0,0,0,0,0,0,1,1.12,1),i%4<2?16777215:12567762);let t=new ct;t.mete(n.geo(),Ee(0,0,0)),t.mete(bo(4.6,5.5,14),Ee(0,-11.4,0,Math.PI),15132910),t.mete(xt(3,2.4,3),Ee(0,-17,0),8015660);for(let i of[-1,1])for(let s of[-1,1])t.mete(ni(.06,.06,4.5,4),Ee(i*1.3,-14.2,s*1.3),3811868);return t.geo()}function L0(n,e,t,i,s){let r=new fn,{alto:a,lejos:o,cx:l,cz:c,rx:u,rz:d}=s,h=(i*7919+131)%2147483647||7,m=()=>(h=h*16807%2147483647)/2147483647,A=(C,y)=>C+m()*(y-C),x=(C,y,g={})=>{let M=[];for(let T=0;T<C*14&&M.length<C;T++){let B=g.lejos||1,D=l+(m()*2-1)*u*B,U=c+(m()*2-1)*d*B,b=o(D,U);if(b<y||g.max&&b>g.max)continue;let I=a(D,U);g.min!==void 0&&I<g.min||g.tope!==void 0&&I>g.tope||g.si&&!g.si(D,U)||M.push([D,I,U,b])}return M},p=(C,y=.5,g=0)=>(M,T)=>mr(M*C+g,T*C-g,3)>y,f=(C,y,g,M={})=>{let T=Mi(C,y,g,!1);return T.castShadow=M.sombra!==!1,T.renderOrder=M.orden??1,r.add(T),T},v=(C={})=>vt({col:!0,...C}),_=(C,y,g,M={})=>C.map(([T,B,D])=>{let U=A(y,g);return{m:Ee(T,B-(M.hunde||.1)*U,D,M.vuelca?A(-.4,.4):0,m()*6.28,M.vuelca?A(-.4,.4):0,U,U*A(M.y0||.9,M.y1||1.1),U),c:M.tono?new _e().setHSL(0,0,1).multiplyScalar(A(.72,1.12)):void 0}}),w=()=>new _e(1,1,1).multiplyScalar(A(.74,1.14));if(t==="desierto"){let C=v({plano:!0}),y=[0,1,2,3,4].map(T=>Ft("mesa"+T,()=>I0(T*1.7+.4,T>2))),g=[[],[],[],[],[]],M=[];for(let[T,B,D,U]of x(60,34,{lejos:1.25})){let b=Math.min(A(13,46),(U-17)/1.35),I=A(18,70)*(.6+b/60);b<9||M.some(N=>Math.hypot(N[0]-T,N[1]-D)<N[2]+b*.7)||(M.push([T,D,b]),g[Math.floor(m()*5)].push({m:Ee(T,B-3,D,0,m()*6.28,0,b,I,b),c:w()}))}for(let T=0;T<40;T++){let B=T/40*6.283+m()*.1,D=A(780,1700),U=l+Math.cos(B)*(D+u*.4),b=c+Math.sin(B)*(D+d*.4),I=A(70,210);g[T%5].push({m:Ee(U,a(U,b)-6,b,0,m()*6.28,0,I,A(90,240),I),c:w()})}y.forEach((T,B)=>f(T,C,g[B])),f(Ft("roca",()=>Fd(1)),vt({plano:!0,color:11096879}),_(x(420,15.5,{}),.4,2.6,{hunde:.15,vuelca:1,tono:1})),f(Ft("cactus",Ln.cactus),v(),_(x(190,17,{max:170}),.8,1.7,{tono:1})),f(Ft("matojo",Ln.matojo),v({plano:!0}),_(x(700,14.5,{max:120}),.5,1.5,{tono:1}))}else if(t==="valle"){let C={viento:1.5};f(Ft("pino",Ln.pino),v(C),_(x(900,17,{si:p(.007,.46),lejos:1.2}),.9,2.1,{tono:1,y1:1.3})),f(Ft("arbol",()=>Ln.arbol()),v(C),_(x(240,18,{si:p(.009,.42,30)}),.9,1.7,{tono:1})),f(Ft("arbol2",()=>Ln.arbol(14251819,15770938)),v(C),_(x(150,18,{si:p(.011,.46,70)}),.9,1.6,{tono:1})),f(Ft("roca",()=>Fd(1)),vt({plano:!0,color:9278092}),_(x(190,16,{}),.5,2.6,{hunde:.2,vuelca:1,tono:1})),f(Ft("fardo",Ln.fardo),v(),_(x(70,17,{max:90,si:(y,g)=>mr(y*.012,g*.012,2)<.42}),.9,1.2)),f(Ft("granero",Ln.granero),v(),_(x(6,34,{max:150}),.9,1.2,{hunde:1})),f(Ft("pinoL",()=>{let y=new ct;return y.mete(bo(2.4,8,5),Ee(0,4,0),3105336),y.geo()}),v(),_(x(900,200,{lejos:3.4,si:p(.004,.46)}),1.6,3.2,{tono:1}),{sombra:!1})}else if(t==="costa"){let C=new lt(new an(5200,5200).rotateX(-Math.PI/2),vt({agua:!0,color:1019816,brillo:[220,2.4,.95],transparente:!1,pinta:"float ho=clamp(length(vW.xz-cameraPosition.xz)*.0012,0.,1.);b.rgb=mix(vec3(.05,.52,.54),vec3(.01,.17,.34),ho);"}));C.position.set(l,e.agua,c),C.frustumCulled=!1,C.renderOrder=6,r.add(C),f(Ft("palmera",Ln.palmera),v({doble:!0,viento:3}),_(x(560,16.5,{min:-1.6,si:p(.013,.38)}),.85,1.5,{tono:1,y1:1.25})),f(Ft("roca",()=>Fd(1)),vt({plano:!0,color:12167052}),_(x(230,16,{min:-7}),.6,3.4,{hunde:.3,vuelca:1,tono:1})),f(Ft("sombrilla",Ln.sombrilla),v({doble:!0}),_(x(80,17,{min:-2.6,tope:1.2,max:160}),.95,1.15)),f(Ft("matojo",Ln.matojo),vt({plano:!0,color:6270537}),_(x(760,15,{min:1,max:190}),.6,2.1,{tono:1}));let y=x(26,60,{tope:-6,lejos:1.5}).map(T=>[T[0],e.agua,T[2]]);f(Ft("barco",Ln.barco),v({doble:!0}),_(y,1,2.1,{hunde:.2}),{sombra:!1});let g=x(1,46,{min:-4,tope:3});f(Ft("faro",Ln.faro),v(),_(g,1.1,1.3));let M=[];for(let T=0;T<16;T++){let B=m()*6.283,D=A(900,1900);M.push({m:Ee(l+Math.cos(B)*D,e.agua-4,c+Math.sin(B)*D,0,m()*6,0,A(60,190),A(26,90),A(60,150)),c:w()})}f(Ft("isla",()=>gu(I0(2.2,!1),(T,B)=>B<.12?15325614:B<.5?6265424:4161349)),v({plano:!0}),M,{sombra:!1})}else{let C=Ft("edificio",()=>{let T=xt(1,1,1);return T.translate(0,.5,0),T}),y=vt({ventanas:!0,plano:!0,color:2304572,pinta:"b.rgb*=1.;"}),g=[],M=(T,B,D,U)=>g.push({m:Ee(T,a(T,B)-2,B,0,Math.round(m()*3)*.3,0,D,U,D*A(.7,1.3)),c:new _e(A(.5,1.2),A(.5,1.2),A(.6,1.4))});for(let[T,,B,D]of x(120,46,{lejos:1.15})){let U=Math.min(A(14,30),D-28);U>9&&M(T,B,U,A(16,95)*(D>120?1.4:.8))}for(let T=0;T<150;T++){let B=m()*6.283,D=A(620,1500);M(l+Math.cos(B)*(D+u*.3),c+Math.sin(B)*(D+d*.3),A(30,70),A(60,260))}y.vertexShader=y.vertexShader.replace("vW=p;","vW=p;{vec3 a=abs(normal);vec3 e=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz))*position;vU=vec2(a.x>.5?e.z:e.x,e.y)/vec2(3.,3.6);}").replace("vC=c;vU=uv;","vC=c;"),f(C,y,g),f(Ft("arbol3",()=>Ln.arbol(3103292,3960904)),v({viento:2}),_(x(190,18,{max:90}),.8,1.5,{tono:1}))}{let C=[],y=10.5,g=[];for(let M=null,T=70,B=0;T<n.meta;T+=e.faros?46:92,B++){if(M=Rn(n,T),M.gap||M.loop||M.malla||M.up[1]<.95)continue;let D=B%2?1:-1;if(os(n,M.p[0]+M.r[0]*D*(y+1.5),M.p[2]+M.r[2]*D*(y+1.5),M.p[1]-1,M.p[1]+10,T))continue;let U=cs(M).multiply(Ee(D*(y+2.2),-.6,0,0,D>0?Math.PI:0));C.push({m:U,o:[M.p[0],M.p[1],M.p[2],M.s+30]}),g.push(new H(2.2,9.2,0).applyMatrix4(U))}{let M=Mi(Ln.farola(),v({obra:!0,brillo:[30,.4,.3]}),C,!0);M.castShadow=!0,M.renderOrder=1,r.add(M)}if(e.faros){let M=new an(1,1),T=Ft("halo",()=>Qn(128,128,(I,N,F)=>{let P=I.createRadialGradient(64,64,0,64,64,64);P.addColorStop(0,"rgba(255,255,255,1)"),P.addColorStop(.12,"rgba(255,240,210,.55)"),P.addColorStop(.4,"rgba(255,220,170,.12)"),P.addColorStop(1,"rgba(0,0,0,0)"),I.fillStyle=P,I.fillRect(0,0,N,F)},{rep:!1})),B=vt({map:T,solo:!0,emite:1.5,transparente:!0,suma:!0,color:16768168,pinta:"b.rgb*=step(9e8,uObra);"});B.vertexShader=B.vertexShader.replace("gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);","{vec4 c4=viewMatrix*vec4(instanceMatrix[3].xyz,1.);c4.xy+=position.xy*length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*c4;}"),f(M,B,g.map(I=>({m:Ee(I.x,I.y,I.z,0,0,0,7)})),{sombra:!1,orden:45});let D=new an(1,1).rotateX(-Math.PI/2),U=vt({map:T,solo:!0,emite:.34,transparente:!0,suma:!0,color:16767392,encima:6,pinta:"b.rgb*=step(9e8,uObra);"}),b=[];for(let I=70,N=0;I<n.meta;I+=46,N++){let F=Rn(n,I),P=N%2?1:-1;F.gap||F.loop||F.malla||F.up[1]<.95||os(n,F.p[0]+F.r[0]*P*(y+1.5),F.p[2]+F.r[2]*P*(y+1.5),F.p[1]-1,F.p[1]+10,I)||b.push({m:cs(F).multiply(Ee((N%2?1:-1)*6.5,.06,0,0,0,0,21,1,26))})}f(D,U,b,{sombra:!1,orden:7})}}{let C=[];if(t!=="noche")for(let y=0;y<8;y++)C.push({m:Ee(l+A(-1,1)*u*1.2,A(70,170),c+A(-1,1)*d*1.2,0,m()*6,0,A(.8,1.6)),c:new _e(ow[y%5])});f(Ft("globo",lw),v(),C,{sombra:!1})}{let C=new ct,y=new ct,g=(D,U,b)=>{let I=Rn(n,D);if(I.gap||I.loop||I.up[1]<.93)return;let N=[I.p[0],I.p[1],I.p[2],I.s+20],F=cs(I).multiply(Ee(U*(10.5+5.5),0,0,0,U>0?Math.PI/2:-Math.PI/2)),P=new H(0,0,9).applyMatrix4(F),k=a(P.x,P.z)-I.p[1];for(let V=-.5;V<=.5;V+=.125)for(let ee of[0,6,12])if(P.set(V*b,0,ee).applyMatrix4(F),os(n,P.x,P.z,I.p[1]+Math.min(0,k),I.p[1]+12.5,D,10.5+3.5,b/2+14))return;let L=(V,ee,ie)=>C.mete(V,F.clone().multiply(ee),ie,N);for(let V=0;V<6;V++){L(xt(b,.9,1.9),Ee(0,.1+V*.95,V*1.7),V%2?10134453:8621214);let ee=new an(b-1,1.5),ie=ee.attributes.uv;for(let Me=0;Me<ie.count;Me++)ie.setXY(Me,ie.getX(Me)*Math.round((b-1)/.66)+V*13+D,ie.getY(Me)+V);y.mete(ee,F.clone().multiply(Ee(0,1.28+V*.95,V*1.7+.1,0,Math.PI)),16777215,N)}L(xt(b+.6,.35,7.5),Ee(0,11.2,6.4,-.12),e.chapa[1]);for(let V of[-1,0,1])L(xt(.4,12-k*.5,.4),Ee(V*b*.47,5.6+k*.25,10.2),5002082);k<-2&&L(xt(b,-k,.5),Ee(0,k/2,.2),6054771),L(xt(b,.9,.16),Ee(0,.85,-1.1),e.borde[0])};for(let D of[-1,1])g(n.s0+26,D,46),n.abierta&&(g(n.meta-26,D,46),g(n.meta+34,D,46));let M=-300;for(let D of n.pts)if((D.gap||D.loop)&&D.s-M>260){M=D.s;for(let U of[-1,1])g(D.s-62,U,38)}let T=new lt(C.geo(),v({obra:!0,brillo:[30,.3,.2]})),B=new lt(y.geo(),vt({obra:!0,gente:!0,doble:!0}));T.frustumCulled=B.frustumCulled=!1,T.castShadow=!0,r.add(T,B)}return{grupo:r,suelta(){r.traverse(C=>{C.isMesh&&(Object.values(R0).includes(C.geometry)||C.geometry.dispose(),C.material.dispose(),C.dispose?.())})}}}var vu=H,cw="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Mu=(n,e,t={})=>new It({vertexShader:cw,fragmentShader:n,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1,...t}),Pd=[{dpr:1,ms:0,som:2048,brillo:0,taps:0,af:2},{dpr:1.25,ms:2,som:2048,brillo:1,taps:4,af:4},{dpr:1.5,ms:4,som:4096,brillo:1,taps:6,af:6},{dpr:2,ms:4,som:4096,brillo:1,taps:10,af:16}],yu=class{constructor(e,t){let i=this.r=new nu({canvas:e,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});this.gl=i.getContext(),i.toneMapping=$n,i.shadowMap.enabled=!0,i.shadowMap.type=rr,i.info.autoReset=!1,i.sortObjects=!0,this.es=new Li,this.es.matrixWorldAutoUpdate=!0,this.sol=new no(16777215,3),this.sol.castShadow=!0,this.sol.shadow.autoUpdate=!1,this.es.add(this.sol,this.sol.target),this.cielo=new du(i,768),this.es.add(this.cielo.malla),this.somCoche=new fu(i,t),this.fmt=this.formato(),this.q=new Li;let s=new gt;s.setAttribute("position",new ut([-1,-1,0,3,-1,0,-1,3,0],3)),this.tri=new lt(s),this.tri.frustumCulled=!1,this.q.add(this.tri),this.qc=new is,this.mini=new Gt(4,4),this.escala=1,this.nivel=-1,this.w=this.h=1,this.bl=[];let r=()=>({value:null}),a=()=>({value:new We});this.mPre=Mu(`uniform sampler2D t;uniform vec2 px,k;varying vec2 v;vec3 s(vec2 o){return min(texture2D(t,min(v*k+o*px,k-px)).rgb,vec3(24.));}
      void main(){vec3 a=s(vec2(-1.,-1.)),b=s(vec2(1.,-1.)),c=s(vec2(-1.,1.)),d=s(vec2(1.,1.));vec4 w=1./(1.+vec4(max(a.r,max(a.g,a.b)),max(b.r,max(b.g,b.b)),max(c.r,max(c.g,c.b)),max(d.r,max(d.g,d.b))));vec3 e=(a*w.x+b*w.y+c*w.z+d*w.w)/(w.x+w.y+w.z+w.w);float m=max(e.r,max(e.g,e.b)),sa=1.-min(e.r,min(e.g,e.b))/max(m,.001);gl_FragColor=vec4(e*smoothstep(.95,2.1,m)*mix(.16,1.,smoothstep(.12,.6,sa))+e*smoothstep(5.,9.,m)*.6,1.);}`,{t:r(),px:a(),k:a()}),this.mBaja=Mu("uniform sampler2D t;uniform vec2 px;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c*.125,1.);}",{t:r(),px:a()}),this.mSube=Mu("uniform sampler2D t;uniform vec2 px;uniform float f;varying vec2 v;void main(){vec3 c=texture2D(t,v+vec2(-px.x*2.,0.)).rgb+texture2D(t,v+vec2(px.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,px.y*2.)).rgb+texture2D(t,v-vec2(0.,px.y*2.)).rgb+(texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb)*2.;gl_FragColor=vec4(c*.08333*f,1.);}",{t:r(),px:a(),f:{value:1}},{blending:Ai,transparent:!0}),this.mFin=Mu(`uniform sampler2D t,b;uniform vec2 px,k,ct;uniform float vel,turbo,tm,expo,brillo,nit,asp,velo,golpe;varying vec2 v;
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
      c=mix(c,vec3(1.),golpe);c*=1.-velo;gl_FragColor=vec4(c+(ru-.5)/255.,1.);}`,{t:r(),b:r(),px:a(),k:a(),ct:{value:new We(.5,.47)},vel:{value:0},turbo:{value:0},tm:{value:0},expo:{value:1},brillo:{value:.55},nit:{value:0},asp:{value:1},velo:{value:0},golpe:{value:0}},{defines:{TAPS:6}}),this.reloj=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.pend=[],this.gpu=0}formato(){let e=this.r,t=this.gl;for(let i of[{format:ao,type:ro},{format:Gn,type:bn}])try{for(;t.getError(););let s=new Gt(8,8,{...i,samples:4,depthBuffer:!0});e.setRenderTarget(s);let r=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE&&!t.getError();if(e.setRenderTarget(null),s.dispose(),r)return i}catch{e.setRenderTarget(null)}return{}}calidad(e){if(e===this.nivel)return;this.nivel=e;let t=Pd[e];E0(e>1?1:0),S0(t.af),this.mFin.defines={TAPS:t.taps,...t.brillo?{BRILLO:1}:{}},this.mFin.needsUpdate=!0;let i=this.sol.shadow;i.mapSize.x!==t.som&&(i.mapSize.set(t.som,t.som),i.map?.dispose(),i.map=null,this.sombra()),this.tam()}tam(){let e=innerWidth,t=innerHeight,i=Pd[Math.max(0,this.nivel)],s=Math.min(devicePixelRatio||1,i.dpr);s=Math.min(s,Math.sqrt([16e5,24e5,38e5,84e5][Math.max(0,this.nivel)]/(e*t)));let r=Math.max(2,Math.round(e*s)),a=Math.max(2,Math.round(t*s));this.r.setPixelRatio(1),this.r.setSize(r,a,!1);let o=this.r.domElement.style;o.width=e+"px",o.height=t+"px",this.w=r,this.h=a,this.rt?.dispose();for(let c of this.bl)c.dispose();let l={...this.fmt,minFilter:Ht,magFilter:Ht,generateMipmaps:!1};if(this.rt=new Gt(r,a,{...l,samples:i.ms,depthBuffer:!0,stencilBuffer:!1}),this.bl=[],i.brillo)for(let c=0,u=r>>2,d=a>>2;c<5&&u>4&&d>4;c++,u>>=1,d>>=1)this.bl.push(new Gt(u,d,{...l,depthBuffer:!1}));this.aspecto=e/t}async pon(e,t,i=1,s){let r=ma[t],a=this.turno=(this.turno||0)+1,o=async()=>(await s?.(),this.turno===a),l=D0(e,r,t,i);if(!await o())return l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let c=T0(e,r,l.alto);if(!await o())return c.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let u=L0(e,r,t,i,l);if(!await o())return c.suelta(),u.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;this.quita(),this.mapa={tr:e,T:r,tema:t,terr:l,pista:c,deco:u},this.es.add(c.grupo,u.grupo,l.malla);for(let d of[c.grupo,u.grupo])d.traverse(h=>{h.matrixAutoUpdate=!1});if(l.malla.matrixAutoUpdate=!1,this.tema!==t){this.tema=t;let d=(h,m)=>h.value.setRGB(...m);ze.uSol.value.set(...r.sol).normalize(),d(ze.uLuz,r.luz),d(ze.uAlto,r.alto),d(ze.uBajo,r.bajo),d(ze.uNiebla,r.niebla),d(ze.uNieblaSol,r.nieblaSol),d(ze.uCenit,r.cenit),d(ze.uHoriz,r.horiz),ze.uNieblaK.value=r.nieblaK,this.mFin.uniforms.expo.value=r.expo,ze.uFaro.value=r.faros?3.2:0,this.cielo.pon(r),ze.uCieloK.value=r.faros?1.8:1,ze.uPiso.value.set(r.asfalto).multiplyScalar(r.faros?.55:1.35)}return this.encaja(e),this.sombra(),!0}quita(){let e=this.mapa;e&&(this.es.remove(e.pista.grupo,e.deco.grupo,e.terr.malla),e.pista.suelta(),e.deco.suelta(),e.terr.malla.geometry.dispose(),e.terr.malla.material.dispose(),this.mapa=null)}encaja(e){let t=ze.uSol.value,i=new vu().crossVectors(new vu(0,1,0),t).normalize(),s=new vu().crossVectors(t,i),r=[1e9,-1e9,1e9,-1e9,1e9,-1e9],a=new vu;for(let h=0;h<e.N;h+=6)a.set(...e.pts[h].p),[a.dot(i),a.dot(s),a.dot(t)].forEach((m,A)=>{r[A*2]=Math.min(r[A*2],m),r[A*2+1]=Math.max(r[A*2+1],m)});let o=34,l=i.clone().multiplyScalar((r[0]+r[1])/2).addScaledVector(s,(r[2]+r[3])/2).addScaledVector(t,r[5]),c=this.sol.shadow.camera,u=(r[1]-r[0])/2+o,d=(r[3]-r[2])/2+o;c.left=-u,c.right=u,c.top=d,c.bottom=-d,c.near=1,c.far=260+r[5]-r[4]+160,this.sol.position.copy(l).addScaledVector(t,260),this.sol.target.position.copy(l),c.updateProjectionMatrix(),this.sol.updateMatrixWorld(),this.sol.target.updateMatrixWorld()}sombra(){this.pideSombra=1}pintaSombra(e){if(this.pideSombra=0,!this.mapa)return;let t=this.r,i=ze.uSombraK.value,s=ze.uObra.value;ze.uSombraK.value=0,ze.uObra.value=1e9,this.sol.shadow.needsUpdate=!0,t.shadowMap.needsUpdate=!0,t.setRenderTarget(this.mini),t.render(this.es,e),t.setRenderTarget(null);let r=this.sol.shadow;ze.uSombra.value=r.map.depthTexture,ze.uMSombra.value=r.matrix,ze.uTexel.value=1/r.mapSize.x,ze.uSombraK.value=i,ze.uObra.value=s}async calienta(e){let t=this.r;try{t.setRenderTarget(this.rt);let i=t.compileAsync(this.es,e);t.setRenderTarget(null),await Promise.race([i,new Promise(s=>setTimeout(s,3e3))])}catch{t.setRenderTarget(null)}}pasa(e,t){let i=this.r;this.tri.material=e,i.setRenderTarget(t),i.render(this.q,this.qc)}dibuja(e,t){let i=this.r,s=this.gl,r=Pd[this.nivel];i.info.reset(),this.pideSombra&&this.pintaSombra(e),ze.uT.value=t.t%1e3;let a=null;this.reloj&&!this.mide&&(this.recoge(),this.pend.length<4&&(a=s.createQuery(),s.beginQuery(this.reloj.TIME_ELAPSED_EXT,a))),t.coche&&this.somCoche.pinta(t.coche.position,t.coche.quaternion);let o=Math.max(2,Math.round(this.w*this.escala)),l=Math.max(2,Math.round(this.h*this.escala)),c=this.rt;c.viewport.set(0,0,o,l),c.scissor.set(0,0,o,l),c.scissorTest=!0,i.setRenderTarget(c),i.render(this.es,e);let u=this.mFin.uniforms,d=this.bl;if(u.k.value.set(o/this.w,l/this.h),u.px.value.set(1/this.w,1/this.h),d.length){let h=this.mPre.uniforms;h.t.value=c.texture,h.k.value.copy(u.k.value),h.px.value.copy(u.px.value),this.pasa(this.mPre,d[0]);let m=this.mBaja.uniforms,A=this.mSube.uniforms;for(let x=1;x<d.length;x++)m.t.value=d[x-1].texture,m.px.value.set(.5/d[x].width,.5/d[x].height),this.pasa(this.mBaja,d[x]);i.autoClear=!1;for(let x=d.length-1;x>0;x--)A.t.value=d[x].texture,A.px.value.set(.5/d[x].width,.5/d[x].height),A.f.value=.85,this.pasa(this.mSube,d[x-1]);i.autoClear=!0,u.b.value=d[0].texture}u.t.value=c.texture,u.vel.value=t.vel||0,u.turbo.value=t.turbo||0,u.velo.value=t.velo||0,u.golpe.value=t.golpe||0,u.tm.value=t.t%100,u.asp.value=Math.min(1.8,this.aspecto),u.nit.value=this.escala<.97?.16:.09,this.pasa(this.mFin,null),a&&(s.endQuery(this.reloj.TIME_ELAPSED_EXT),this.pend.push(a))}recoge(){let e=this.gl;for(;this.pend.length;){let t=this.pend[0];if(!e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE))break;if(!e.getParameter(this.reloj.GPU_DISJOINT_EXT)){let i=e.getQueryParameter(t,e.QUERY_RESULT)/1e6;i>0&&i<400&&(this.gpu=this.gpu?this.gpu+(i-this.gpu)*.15:i)}e.deleteQuery(t),this.pend.shift()}}};var Qi=()=>new H,Ud=(n,e,t)=>n<e?e:n>t?t:n,wu=(n,e,t)=>n+(e-n)*t,zn=(n,e)=>1-Math.exp(-n*e),ii=Qi(),Vn=Qi(),si=Qi(),Pt=Qi(),Cu=Qi(),mn=Qi(),Os=Qi(),Od=Qi(),uw=ua(),N0=ua(),F0=[0,0,0],bu=class{constructor(){this.c=new yn(62,1,.4,5200),this.d=new H(0,0,1),this.u=new H(0,1,0),this.p=Qi(),this.m=Qi(),this.dist=6.3,this.lat=0,this.modo=0,this.fov=0,this.snap=!0,this.sac=0,this.t=0,this.ac=0,this.v0=0}aspecto(e){this.c.aspect=e,this.c.updateProjectionMatrix()}sacude(e){this.sac=Math.max(this.sac,e)}abre(e,t){let i=this.c;this.snap||!t?this.fov=e:this.fov+=(e-this.fov)*zn(t,5),Math.abs(i.fov-this.fov)>.02&&(i.fov=this.fov,i.updateProjectionMatrix())}lado(e){let t=this.c,i=innerWidth,s=innerHeight,r=t.aspect<1;e?t.setViewOffset(i,s,r?0:-i*.2*e,r?s*.2*e:0,i,s):t.view?.enabled&&t.clearViewOffset()}carrera(e,t,i,s,r,a){let o=this.c,l=o.aspect<1,c=s.q2,u=Math.min(1,s.vel/91),d=s.air?1:0;this.t+=e,Os.set(c.n[0],c.n[1],c.n[2]),e>0&&(this.ac+=((s.vel-this.v0)/e-this.ac)*zn(e,8),this.v0=s.vel),ii.set(0,0,1).applyQuaternion(i),Vn.set(0,1,0).applyQuaternion(i),this.sac=Math.max(0,this.sac-e*2.6);let h=this.sac*this.sac*.22+u*u*.005+a*.016;if(this.modo===1){o.position.copy(t).addScaledVector(Vn,.52).addScaledVector(ii,.62),o.up.copy(Vn),mn.copy(o.position).addScaledVector(ii,10).addScaledVector(Vn,-.35),o.position.addScaledVector(Vn,Math.sin(this.t*83)*h*.35),o.lookAt(mn),this.abre((l?84:68)+13*Math.pow(u,1.6)+a*6,e),this.snap=!1,this.d.copy(ii),this.u.copy(Vn);return}d?(Vn.multiplyScalar(.45),Vn.y+=.55,Vn.normalize()):Vn.copy(Os);let m=s.vel<6?0:d?.85:.78*s.dr;m&&(Od.set(s.v[0],s.v[1],s.v[2]).normalize(),Od.dot(ii)>.2&&ii.lerp(Od,m).normalize()),si.crossVectors(ii,Vn).normalize(),this.snap?(this.d.copy(ii),this.u.copy(Vn),this.dist=6.3,this.lat=this.ac=0,this.v0=s.vel):(this.d.lerp(ii,zn(e,c.loop?16:wu(9,13,u))).normalize(),this.u.lerp(Vn,zn(e,d?2.2:c.loop?14:7)).normalize()),this.dist+=((l?9.6:6.1)+Ud(this.ac*.022,-.55,.8)+a*.9-this.dist)*zn(e,4),Cu.copy(t),d||Cu.addScaledVector(Os,-(s.h-.46)*.8),this.lat+=((d?0:Ud(s.giro*s.vel*4e-4,-.025,.025))-this.lat)*zn(e,4),Pt.copy(Cu).addScaledVector(this.d,-this.dist).addScaledVector(this.u,l?3.3:2),Pt.toArray(F0);let A=dr(r,F0,s.i,uw);if(!A.gap&&Math.abs(A.d)<15&&A.h>-6){A.h<1&&(Pt.x+=A.up[0]*(1-A.h),Pt.y+=A.up[1]*(1-A.h),Pt.z+=A.up[2]*(1-A.h));let x=Math.abs(A.d)-(10.5-.5);if(x>0&&A.h<4&&!d){let p=-x*Math.sign(A.d);Pt.x+=A.r[0]*p,Pt.y+=A.r[1]*p,Pt.z+=A.r[2]*p}}Pt.addScaledVector(si,Math.sin(this.t*71)*h).addScaledVector(this.u,Math.sin(this.t*83+1)*h),o.position.copy(Pt),o.up.copy(this.u).addScaledVector(si,this.lat),o.lookAt(mn.copy(Cu).addScaledVector(this.d,7).addScaledVector(this.u,l?.9:.8)),this.abre((l?70:54)+15*Math.pow(u,1.6)+a*7,e),this.snap=!1}escaparate(e,t,i,s,r){let a=this.c,o=a.aspect<1,l=r*.32+2.4,c=o?9.5:6.4,u=s.q2.n;Os.set(u[0],u[1],u[2]),ii.set(0,0,1).applyQuaternion(i),si.crossVectors(ii,Os),a.position.copy(t).addScaledVector(si,Math.sin(l)*c).addScaledVector(ii,Math.cos(l)*c).addScaledVector(Os,1.15+.5*Math.sin(r*.21)),a.up.copy(Os),a.lookAt(mn.copy(t).addScaledVector(Os,.1)),this.snap=!0,this.abre(o?52:40,0),this.snap=!0}dron(e,t,i,s,{alto:r=30,atras:a=62,lado:o=26,mira:l=26,fov:c=58}={}){let u=Rn(t,Math.max(0,i-a),N0),d=Math.sin(s*.35)*o;Pt.set(u.p[0]+u.r[0]*d,Math.max(u.p[1],6)+r,u.p[2]+u.r[2]*d);let h=Rn(t,Math.min(t.length-1,i+l),N0);mn.set(h.p[0],Math.min(h.p[1],40)*.8+4,h.p[2]),this.snap?(this.p.copy(Pt),this.m.copy(mn)):(this.p.lerp(Pt,zn(e,2.1)),this.m.lerp(mn,zn(e,3))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?c+22:c,e),this.snap=!1}obra(e,t,i,s){if(!t.lisa){let o=t.N,l=34,c=t.lisa=new Float32Array(o*3);for(let u=0;u<3;u++){let d=0,h=m=>t.pts[m<0?0:m>=o?o-1:m].p[u];for(let m=-l;m<=l;m++)d+=h(m);for(let m=0;m<o;m++)c[m*3+u]=d/(2*l+1),d+=h(m+l+1)-h(m-l)}}this.snap?this.so=i:this.so+=(i-this.so)*zn(e,3.4);let r=t.lisa,a=(o,l)=>{o=Ud(o/t.length*t.N,0,t.N-1.01);let c=Math.floor(o),u=o-c;return l.set(wu(r[c*3],r[c*3+3],u),wu(r[c*3+1],r[c*3+4],u),wu(r[c*3+2],r[c*3+5],u))};a(this.so-12,Pt),a(this.so+74,mn),si.copy(mn).sub(Pt),si.set(-si.z,0,si.x),si.lengthSq()>1&&si.normalize(),Pt.addScaledVector(si,Math.sin(s*.5)*20),Pt.y=Math.max(Pt.y,8)+29+5*Math.sin(s*.37),mn.y=mn.y*.85+5,this.snap?(this.p.copy(Pt),this.m.copy(mn)):(this.p.lerp(Pt,zn(e,6)),this.m.lerp(mn,zn(e,7))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?82:60,e),this.snap=!1}general(e,t,i){let[s,r,a,o]=t,l=(s+r)/2,c=(a+o)/2,u=Math.max(r-s,o-a)*(this.c.aspect<1?.95:.56)+70,d=i*.1+1;Pt.set(l+Math.cos(d)*u,u*.52+20,c+Math.sin(d)*u),mn.set(l,6,c),this.snap?(this.p.copy(Pt),this.m.copy(mn)):(this.p.lerp(Pt,zn(e,1.6)),this.m.lerp(mn,zn(e,1.8))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(56,e),this.snap=!1}},P0=n=>{let e=1e9,t=-1e9,i=1e9,s=-1e9;for(let r of n.pts)e=Math.min(e,r.p[0]),t=Math.max(t,r.p[0]),i=Math.min(i,r.p[2]),s=Math.max(s,r.p[2]);return[e,t,i,s]};var Eo=(n,e,t)=>n<e?e:n>t?t:n;var _u=class{constructor(){this.T=1/60,this.ref=1/50,this.h=new Float64Array(60),this.o=new Float64Array(60),this.n=0,this.deuda=0,this.fps=60,this.lentos=this.total=0,this.t=0,this.techo=1,this.techoT=0,this.bien=this.mal=this.holgado=0,this.media0=0,this.rendido=!1}medio(e,t,i){let s=0,r=0;for(let a=0;a<t;a++)e[a]>i*.8&&e[a]<i*1.2&&(s+=e[a],r++);return r>t*.1?s/r:0}suaviza(e){if(!(e>0))return 0;if(e>.12)return this.deuda=0,.05;if(this.h[this.n++%60]=e,this.n>=24&&this.n%15===0){let a=Math.min(60,this.n),o=this.o.subarray(0,a);o.set(this.h.subarray(0,a)),o.sort();let l=this.medio(o,a,o[a>>1]),c=this.medio(o,a,o[Math.floor(a*.1)]);l&&(this.T=Eo(l,1/250,1/20)),c&&c<this.ref&&(this.ref=Math.max(c,1/250))}let t=this.T,i=Math.max(1,Math.round(e/t));if(Math.abs(e-i*t)>t*.3)return this.deuda=0,e;let s=i*t;this.deuda+=e-s;let r=Eo(this.deuda,-.02*t,.02*t);return this.deuda-=r,s+r}vigila(e,t,i){if(!(e>0)||e>.25)return 0;let s=Eo(this.ref,1/75,1/50);if(this.t+=e,this.total++,e>s*1.45&&this.lentos++,this.techoT-=e,this.t<.5)return 0;let r=this.t/this.total,a=this.lentos/this.total,o=t.gpu;if(this.fps=1/r,this.t=this.lentos=this.total=0,this.rendido)return 0;let l=t.escala;if(o){let u=o/(s*800);u>1.04||a>.12&&u>.85?l*=Eo(Math.sqrt(1/Math.max(u,1.06)),.82,.97):u<.82&&a<.05&&(l*=1.03)}else a>.08?(l>.97&&(this.media0=r),l-=a>.5?.13:.06,this.techo=Math.max(.6,l+.02),this.techoT=40,this.bien=0):++this.bien>6&&a===0&&(l+=.03,this.bien=0);this.techoT<0&&(this.techo=1),t.escala=Eo(l,.6,o?1:this.techo);let c=t.escala<=.6+.001&&(o?o>s*900:a>.1);return this.mal=c?this.mal+1:0,this.holgado=o&&t.escala>=.999&&o<s*420&&a<.03?this.holgado+1:0,this.mal>(i?2:6)?(this.mal=0,!o&&t.nivel===0&&r>this.media0*.9?(this.rendido=!0,t.escala=1,2):-1):i&&this.holgado>12?(this.holgado=0,1):0}};var hw=[[.975,1.486,.3],[-.975,1.486,.3],[.955,-1.314,.37],[-.955,-1.314,.37]],Hd=[[14684202,.45,.32,1,.03],[723983,.3,.4,.9,.12],[1382172,.4,.42,.9,.1],[526603,.2,.72,0,1],[263690,0,.05,1,0],[16777215,.05,.35,1,.06],[11901574,1,.3,0,1],[658190,.2,.35,1,.08],[10133933,1,.27,0,1],[15988218,1,.18,0,1],[9146262,1,.45,0,1],[16761856,.1,.35,1,.1],[1381914,0,.82,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1]],dw=`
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
vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=mat3(modelMatrix)*n;vS=(uMSombra*vec4(vW+normalize(vN)*.12,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fw=`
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
 #if CALIDAD>=0
 if(m.z>0.){float f=(.04+.96*pow(1.-nv,5.))*m.z,g=smoothstep(.05,.75,vA);col=col*(1.-f)+cie(R,max(0.,log2(1.+1000.*m.w*m.w)))*f*g+L*min(ggx(nh,.02),60.)*(.04+.96*pow(1.-vh,5.))*.25*m.z;}
 #endif
 col+=uEmi[vI];gl_FragColor=vec4(col,al);}`;function O0(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new nr(i);return s.colorSpace=rn,s.anisotropy=4,s}var Ar;function pw(){if(Ar)return Ar;Ar={};let n=window.COCHE,e=Uint8Array.from(atob(n.d),t=>t.charCodeAt(0)).buffer;window.COCHE=null;for(let t of["cuerpo","rueda","rotulo","dorsal"]){let i=n.c[t],s=new Zr(new Int16Array(e,i.p,i.v*4),4),r=new Zr(new Int8Array(e,i.n,i.v*4),4),a=i.b===2?Uint16Array:Uint32Array,o=i.u===void 0?null:new dt(new Float32Array(e,i.u,i.v*2),2),l=[new ys(s,3,0,!0),new ys(s,1,3,!1),new ys(r,3,0,!0),new ys(r,1,3,!0)];Ar[t]=[[i.x,i.i,i.ci],[i.y,i.l,i.cl]].map(([c,u,d])=>{let h=new gt;return h.setAttribute("position",l[0]),h.setAttribute("pid",l[1]),h.setAttribute("normal",l[2]),h.setAttribute("ao",l[3]),o&&h.setAttribute("uv",o),h.setIndex(new dt(new a(e,c,u),1)),d&&(h.addGroup(0,d,0),h.addGroup(d,u-d,1)),h.boundingSphere=new En(new H,4),h})}return Ar.e=n.c.e,Ar.w=n.c.w,Ar}function H0(){let n=pw(),e=new fn,t=new fn;t.position.set(0,-.46,-.086),e.add(t);let i={value:new _e(1,1,1)},s={value:Hd.map(b=>new _e(b[0]))},r={value:Hd.map(b=>new yt(b[1],b[2],b[3],b[4]))},a={value:Hd.map(()=>new _e(0,0,0))},o=a.value,l=(b={},I={},N={})=>new It({vertexShader:dw,fragmentShader:fw,uniforms:{...ze,uAc:i,uCol:s,uMat:r,uEmi:a,...N},defines:{ESC:n.e.toFixed(4),CALIDAD:Dn.n,...b},...I}),c=(b,I,N=-1,F=t)=>{let P=new lt(b[1],I);return P.renderOrder=N,P.frustumCulled=!1,P.geos=b,F.add(P),P},u=c(n.cuerpo,[l(),l({},{side:Yt})]),d={value:O0(1024,152,(b,I,N)=>{b.clearRect(0,0,I,N),b.fillStyle="#fff",b.font='italic 900 132px Titulos,"Arial Black",Arial,sans-serif',b.textAlign="center",b.textBaseline="middle",b.fillText("CARRERITAS",I/2,N/2+8,I-20)})},h={value:null},m={transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2},A=c(n.rotulo,l({DIBUJO:1},m,{uMap:d}),1),x=c(n.dorsal,l({DIBUJO:1},m,{uMap:h}),1),p=new ts(new Float32Array(4),1).setUsage(sa);for(let b of n.rueda)b.setAttribute("giro",p);let f=new tr(n.rueda[1],l({RUEDA:1},{side:Yt}),4);f.geos=n.rueda,f.renderOrder=-1,f.frustumCulled=!1,f.instanceMatrix.setUsage(sa),t.add(f);let v=new It({transparent:!0,depthWrite:!1,blending:Ai,side:Yt,toneMapped:!1,uniforms:{k:{value:0},t:{value:0}},vertexShader:"varying vec2 v;uniform float k,t;void main(){v=uv;vec3 p=position;p.xy*=1.+.25*sin(t*70.+p.z*9.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;uniform float k;void main(){float a=pow(clamp(1.-v.y,0.,1.),1.4);vec3 c=mix(vec3(1.,.32,.05),vec3(.25,.55,1.),1.-smoothstep(.0,.35,v.y));gl_FragColor=vec4(c*a*k*3.2,1.);}"}),_=[-1,1].map(b=>{let I=new Bn(.012,.062,1,12,6,!0);I.translate(0,.5,0),I.rotateX(-Math.PI/2);let N=new lt(I,v);return N.position.set(b*.115,.405,-2.06),N.visible=!1,N.renderOrder=46,t.add(N),N}),w=new je,C=new qt,y=new Zn,g=new H,M=new H,T=[0,0,0,0],B=[u,A,x,f],D=!1;o[16].setRGB(.87,.92,1).multiplyScalar(4);let U={root:e,body:t,detalle(b){if(b!==D){D=b;for(let I of B)I.geometry=I.geos[b?0:1]}},viste(b,I,N){let F=new _e(b),P=.3*F.r+.59*F.g+.11*F.b,k=N?new _e(N):P>.42?new _e(789777):new _e(16053492);s.value[0].copy(F),i.value.copy(k),s.value[5].copy(k),h.value?.dispose(),h.value=O0(256,256,(L,V,ee)=>{L.clearRect(0,0,V,ee),L.fillStyle="#fff",L.beginPath(),L.arc(128,128,122,0,7),L.fill(),L.lineWidth=10,L.strokeStyle="#111",L.beginPath(),L.arc(128,128,110,0,7),L.stroke(),L.fillStyle="#111",L.font='italic 900 160px Titulos,"Arial Black",Arial,sans-serif',L.textAlign="center",L.textBaseline="middle",L.fillText(String(I),124,138,190)})},calor:0,mueve(b,I,N){let F=0;for(let L=0;L<4;L++){let V=(b.comp?.[L]??.06)-.06,ee=Math.max(-.075,Math.min(.045,V)),[ie,Me,Q]=hw[L],J=Math.sign(ie);F+=(V-ee)/4,T[L]=(T[L]+(L<2?b.vel:b.brake>.3&&b.dr>.4?b.vel*.25:b.vel*(1+(b.dr||0)*.5))*I/.375)%6.28318,p.array[L]=T[L]*J,f.setMatrixAt(L,w.compose(g.set(ie,.375+ee,Me),C.setFromEuler(y.set(0,(L<2?-b.delta:0)+(J<0?Math.PI:0),0)),M.set(Q/n.w,1,1)))}p.needsUpdate=f.instanceMatrix.needsUpdate=!0,t.position.y=-.46+Math.max(-.02,Math.min(.12,F)),this.calor=Math.max(0,Math.min(1,this.calor+(b.brake*Math.min(1,b.vel/40)*1.6-.55)*I)),o[10].setRGB(1,.07,.005).multiplyScalar(this.calor*this.calor*5);let P=b.brake>.1?1:0,k=b.boost||0;o[13].setRGB(1,.07,.03).multiplyScalar(1.3+P*4.2),o[14].setRGB(1,.1,.05).multiplyScalar(.1+P*3.4),o[15].setRGB(1,.07,.03).multiplyScalar(.7+P*3),o[17].setRGB(1,.4,.1).multiplyScalar(k*5),v.uniforms.k.value=k,v.uniforms.t.value=N%100;for(let L of _)L.visible=k>.02,L.scale.set(1,1,(.35+.75*k)*(1+.22*Math.sin(N*91+L.position.x*9)))}};return U.viste("#e0102a",1),U}var Su={e:2.7,p:"XxpYLFKyoBlILPmxixc9LJux9BpeLHiygByhK3WvbRF9KzGuRBUqLCSx7xEVLKSwhBEXLI+wGxEuLJ2woBBXLKmw7w+rLAqx3AzvLTOyugr4LSGy4Qv5LTeywQn4LROycQHpLbKxMwf3LfaxAADwLcSxbvfjLcixOvruLdOxQ/XwLQqyLfP3LUqym/P7LUayvOoqLCSxEe4VLKSwLe4WK2utNtOCLUu+MtxOLsy50N0sLke4QNtMLuS6M9lKLnm9ZNUoLgHHGdVDLqrJPdUiLqzJ8dQ5LnDM9tQdLpjJ1dQsLkXPidTiLXvbnNT5LUPYwNQdLinSYtSzLV/hydUqLojEZ9b/LVfCxtBYLcTFNtSFLe/lWtM0LdDlCdEILF7lTdLCLKTlTc3lKTXPYtCRKzLl3tIDLb3lKM36JybWU81cJ7DjVc2RJ8Djes0CKOPjLs98Ksvkws8LKwHlVc0WLBLFL89OLFO9PM4PLFzHAQ+3JqOn5xxvKFWq1hrkIzanlCWKJ/6rRSCYKwauXh6tK8ytRCC/LKqvUh9sLWOxECSvLL6x+iWQLfS1di3FKS2zGSE8Lmi3px8+LoG2yyNULu+5NyoqLojEeStsLci72SZFLl69xiVJLha8wCRMLuS60ycVLuK+MCr6LYnEnCooLgHHCisdLpjJ6Co+LqTJpTJZLMW+uiqHJ4Kuqi/QKru2Oi9YLcTFtzJXLOzB5CTHJKCpWzINJB6ueDISJs+vmTIwKeWzszLlKTXPHDJhKR/ZpywzLeblni+RKzLlPjALKwHloitlLaTlpythLe7l4Ct6LQLmuyuPLaTlnCtsLenkrCuhLYnjkit4LYjjniuzLV/huCuZLYjjiyvKLZvedyviLXvbRivSLUPYZCv5LUPYwyoiLqzJQCsdLinSKyssLkXPsy3CLLnlIy0DLdPl+C4ILHPlAACUKsSqAxE0KeupxA0MJZGmPPIMJZGm//C3JqOn6fDFK2+s2fH9LIOugQ1dLYuv3w5vLH+tFPCyLByxfu4bLJ+weuhBLKqxCOVbLGmybOZRLCKymORqLKOyB+TNKyuwKuSFLOay++IHLfazh+4HKcmppOLDKZarruBsLWOxYOAwLma2D+AvLte2g91yLXyyVtDQKru2odgRLCizvNC8Kf6zbNqKJ/6rdM3GJ7yxA9kdJZ+qZ95YJIqopc0NJB6u880mH3KrvN+/LKqvwxwjKjKsaBtqLKOy1huFLOayBR0HLfaz8R8vLte2nzJMK+y48uLbIc+mouGtK8yte811LMvBYc36K8O7Ys1bKkq2I8uHJkTEfszCJza1MMurJAK6Msu2JfG9QMuVHpqxZMvYHHWwOsvGJCnIEMugIXq0e8wMGeTfjcwsGe3fnMzsGR3elsxuGf3fQMzVGOHfVczmGOXfFMy0GNnf58uOGNHfhsu4GAzVkssnGKrfq8tSGLbfRcvSHyPQM808JL/iR839JPTizMypIMbhscxAH2fhGCsxLmzMMCTNMzLf9SP6Mynf7yMINFHhrCNDNEPjkiR4Mwfd4yQwM+HaaCb0MXDVvSpWLnnIsCfDLznD4yfOMC/ROiHGLzC55SAeMNW6YB+pMuHKzB7hM53TxR4zNEvWZR4aNeXgjh64NKTbZB60NJXbWR4/NTfjQB5bNTblQB5yNdrmQh6CNSToSx6ZNf7pRh6ONRPpSB6VNavpqh6gNRzqTh6bNSLqVx5rNS/qbh+1NRbqgSGyNdzp9x/CNQfqgyHiNcrpryHdNdHpFyKhNaXp9CLtNG7p1SLING/pISPGNFzpESPUNFXpJCPENE3pFiPONOXoDCOYNFTpTCOdNH/nfSNvNPXkASNgNE3akx5HNO3Y0NvNMzLfEdwINFHhVNxDNEPjp9wINCDYHdjOMC/RmNn0MXDVUNjDLznD1N7QLz25XdiILxjDwt6ZL1S5697aL1C5oOCpMuHKreFyNdnmm+EaNeXgcuG4NKTbm+G8NFXep+E/NTfjwOFbNTblh+GdNSDqvuGCNSToouGbNSLquOGVNavpCeDBNffpVuGgNRzqfd7iNcrptd7gNdLpUd7cNcHp6d2hNaXpz9y2NFfoNN0PNXzpqd1wNZHpC93sNF/p39zGNFzpldx9NPbkbtt4MwfdQ9VWLnnINOHhM53TO+EzNEvWM+F8NPvY6yUdMi7XoCpALuzI9yd7L6PDPiGZL1S5XB95MujKZR68NFXeFdodMi7X7dySNEfpidVLLgbIEN2wNGXpXd6uNdTpneFrNTLqeOAEMtzHbeFHNO3YqzHtGc2pfjMsEgutQzFlFTepwTMvFdWtEzOVEKiscDNPERmtrDCTEHyppCc2Eaan9jGAEAWrOjOVEOSsWzPREA6tkSVEHVenDTImH3KrnDTYHHWwzTTpJfe/3TSHJkTExjTGJCnIijTsGPvUzzRBGbzUrzTDGGjVgjMXGXvfVzRxGHLZNjR2GJjfYjRCGH7fcDQkGJbfZDQ8GLHfbjQnGKrfRDRkGMjfMDR5GMzfAzShGNXfxzPRGMXf1TPFGN3fkzP9GNPfmTP2GOrfdDMrGfnfcTMyGcLfajNtGQngZzNyGa7fajPXGSLgazN7GkrgbDNnG4LgaTONHMrgzTI+JNLiNDOqINfhRDMOISraUDNBH3fhuTL+JAjjrjKGJS/jhzIBKPPjrDKPJ8/jnzLIJ9DjrTJaJ7/j0jB7Kt7k0DTRIx249DSDIZi0uzTSHyPQYTPcHR3h1TPKGI7fKRbUIfulHA6FHZukXv65H62kXPQ4Im+lC/mcGRWk5PGFHZukZuJdG7Wlb9pEHVenVc7tGc2p7c6fEzWpH9l7GCKnddybE6Cmpt9xFf+lKdvOEu2mUNm0EWSnFNC9EEqpWthVEaGn19heEbmn4t7+FCSm9/cjFiSkPPVCFjOk9O48FnSkLew9Fp6klvNHFkCk3eT9FUKlqODPFdOlWumVGMmk6OYMFgulaOksFtKkXvgSFiOkAAABFEGknfwQFEKkWgMnFD+kVSU7IpOoxTSAHrqxeB1rHeylrBtTGEilIiESFSSmiyObE6Cm1yTOEu2mriaVEWinWiBxFf+lWB/PFdOlIxv9FUKlCQgjFiSkogcSFiOkagxHFkCk0xM9Fp6kDBE8FnSkmBYsFtKkGBkMFgulpjI7JmTjpzLWJpXjXzJTKADkI8+PEJepbcwrEjStCs6AEAWrxsyVEOSs4cyBEBqtl8zYGRbglcx8Gj3glcxnG3Xgl8yOHLvgn8zcHR3hWc3ZJofjsjQTIBazKjOLECqtwDRdIhzNUydOEcenyh+0FRemshzyFaOlwwpEFmOkTwf3FVSk/ADtE3SkBP/tE3SkKvuHFGmk+PcmFlWksODSFQOmrd90FS+mFdThEMyoo86OEHuq9cx9EPusPMuAIZy0NMvoJQfCQMtdIhzN0QzJLVqyAADDLdSxfBHtK6uwaxs7LK2yL/PJLVqyhO7tK6uwleQ7LK2yOtkaLn69cTK3J9/jnTI5JNLi9TGsKDnkRTMcGfrfgC9qK0Xl4zN8GNPfDjRWGMrf4MtDGMbfXtRlLaTlWdRhLe7lUc9aKt3khM2IJ8/jgs2CJS7joczuGPDftSvqKq4ltSv6KlQnfivrKisp4ilgKjgyoijTKzwtvSkzKlUyciZ7LsgjOyeBLVUngR+aNdr/NiLENQn+pSEnNoz3MCH3M1sMziJEMr8U4CVeMccVjiCtNAwIqSHuNdvreyEFNmntgyHhNS3qSiHgNTXq3CHFNQbqFiKfNfbpHiPDNKTpyiIMNb3p6CL6NBrvGSPJNHfqHiPHNHLr0yIONTb0tSIsNRn3MiOcNDn9IiOuNEX9fyNENLoAWiYKMTsQhyX5MTwMFigVL8cXBCgmL9oXhiVyL0MgsiNZMbsYINpeMccVttkaMUwQ6tcVL8cXVtQGKy0n693PNSH+iNoIMkwMwNyONC/9B93fNAf6Ht0ANTL0BN3mNAntCN3sNBbv4NzCNLXpfd7hNS3qhd4FNmnttt7gNTXqCd/YNT7qhuHZNU3yy+GZNY7qoeGZNYnqU+HkNTb1IuHkNXn46+DONRH8jtl7LsgjCNiZLI4qxdiBLVUnZ9fPK1gtWNZBKjEyHtZgKjgyUdTyKn8lbN06Nc7p692fNQnqJN7GNRnqjuCZNeT/BuGmNWPqb9p0LzIgQtxbMawYJt1GMq8Uwt74M0wMaTQBJlRCcTQ0JXc/LTRMJhJCVzQeJjxC4jOUJuFBdzP0JoJBejLMJ6VA+TJhJxRBlTCsKNw+ezF0KMg/ujFZKP8/kixnKZw6ZS1UKQs1KCqIKQg4vymTKZs3/yvnKiMmtSqRKpYu+zNGGKItgTQgHMg0dzRDGBozfjR5Hw43pjLDI6Y1fzQgIuc5cTFyJzQ6DDIjKEVAlS4jKbs8eTAqKIkxyDGuJjcxuzE4J4ArXDJVJXYshzCKKGAqRTPFIS0uljPZHmEvMS7eKTwolzPhHkIvnDOaHlsvnTOeHk8vpTMpHjovmjOPHoUvoTNZHlIvpDMjHlYvrDPRHSMv7DPqGQ4uBDRlFhYt2zNMG3MuJjM9Cmoq5zLTCE0q7jL0CDIqqDJ4Bw8qkTIABwMqljIaB/4pFjJdBTQrhTLJBiMqdDJ7BmEqSTKLBUswLjJHBUQwbzP5C54q+jMyEu4rBTRYFIEsyDNqHMMuqjPKHVYvtzNBHf0usTNKHZkvUDQPFOsxsTPnDf0q5DLUCHUw+zPaEX0xljEaJ2crbTBiKEUqCCylKism8zF2BZkrVjLUBiQqZzIkB/4pADJbBVUwf8zyDfMqO8yLDycxsMsRFMgxictDGBozN8xjFEoskcz5C54q9MynIakzf8sgHMg0gst5Hw03gcsgIuc5j8s0JXc/HsyUJuFBhs3MJ6VAJc6jJgE5l8sBJlRCxcv1JWVCYs4yKAVA9M0jKEVARs5ZKP8/wM6DKI8/a8+sKNw+OMxoHM8uY8yeHk8vW8wmHkYvvMzDITwuA82FI2gtaczeHk8vQ843J2krJM/NJ703m9JUKQs1a9EjKbs81NWJKe83atNnKYM6PNaVKYE3vNZ7Kf82S9WRKpYuzNHeKSEoAdTnKiMmd8+JKEcqFMzqGRsuJcxLG4AuScw+HQovVMzOHTAv2s13BT0r2808BVYw0s1HBUQwHM3UCHUwe83JBiMqt82LBUswmc0kB/4pEs30CDIqTDT6I+88TzTeIHM4UDQcHM40ODQ0FnYyCDQxJilCnjEyKAVAlC0dKbU7RCl7Kf82bzN5HkkvFTO9ISou0zNkFgst+DJQCl8qsssjI3E7sctyHxU3sMscHM404MsSFOwxbNIdKbU7D9S3Khgmkcx5HkkvNcxEGJUtMs16I2Utas4aJ2crk89iKEUqxx7lNTD1ix7aNUvyJB/PNQr8dh7KNcjvah65Nb3tZB6rNTnsbh+yNWnqXx6cNcDqYB6hNUTrXx6ZNYnq+h6mNWPq9yDXNSzqoSsCK0EleiMCNJ4AyCLSNAP32CLINBbvDiORNLLp7SKtNKjpoCGrNRTqWB5oNX/qWh6INcDtch9pNeD/fiB7NBMIrCMqMbEYXNuwMjsI4txsNC798tyRNLLpvdS6Khwq6uCeNQ/8ruFpNY7qgt97NBMIats5MIYcgN6wNR3qBSbrKKJC/RxGKIhI0jA8KfxGNimIKQI4XSfiKOs9ZRcbJ35NfRhsJwxLIBhVJ9hLmhhyJ/xKBRsQKMFJUhYNJslasi82KJdOsSb1JuZVVhyUIeplYyaWIt5hniQjJC1fWB2HH+RoPiSvIHZlVRmSHnBq6yJyIENmWR/PHxNoTB1eH/No5BSEHetrVxReHRhsnBRWHQVsZRWkHcJrJxR5HQtsSRbbHXhroRctHgZr9BJyI+5iLw/qHxppdg27Gl9uNxQvHSNsaBQ5HRNsuBQ2He5rCfPQGmNuAAAvFZByAADmF+5w/+7HFa9xrPRZFEhy+fzgD5ZxkvTnHEpsMg08H1tpARZlFSZxRRF3FNNxbQ8rG5JtCRb8GXJtYfTpCvpv6RjrDkhv5A15Ctxv0xOVCUBvDQ/RCElwLhCaCEhwdRHOCA9wyxLOCOZviBYCDPFuwRimDKZuexebDO9uRRdoDOpuqhmfCxpuWBkLDExupCDeBiZtUhpgCq5tHB3nBoFudR2oBlJuvh2yBkNu/h2yBi1uWR6yBg5u3x6yBt1tViCKCrhrniFFEwptrh6rFZtu0RuIFiVv3iGPFzxsswCRH09o8Pv6IIllYfF7IQtlO/CzIP1nLew4HUFsWut0Hf9rqOKHH+RoUOtLHftrIOs9Hd1rM+tSHbZr0uovHalrN+kXHY5q9eYNHQZp8ecNHcNpZucMHXVpS+YZHepoVOotHOpqgOoKHVtrguUWHZZoG+nCGnVsQeSQFaxv0enzE/1wS+xcDitwXetXCu9u8/DRCElwcu3MCPBv0u+aCEhwNe3OCOZv2ug+DORuKekUDOdueOkCDPFuKuWZCbltHOYRC8RtaOTkCP1t4eMvCCxuQuKyBkNuruKpBl5uAuKyBi1up+GyBg5uIeGyBt1t1NyqBvNr5NxAC3BqotdmCvdmHtr6FOVqQNaYFUpnsNheFrtpFtcuGlhmkNHyGrdeidQFITtewtZNIIRgvdnKGDxpQdy8GglpwtvrHiZkRN1OHgdlc9yqHn1kVdsjH/djd9zZHpNkY92KHvtkft5BHoBlieNeHblnluQuHTNopOQ9HS9o79zHFZtsqQ7PI6BdOQqCIR5kpANIIABnXwxjI9peWgbRIp9giQo0I19fiAtOIxRfegkhI5dfEQ16I5xeqA2TI1ReKw6wI/5dpA7RI5RdFQ/4IxddjQ8fJJNcaRB9JDpb9A9NJOpb7xKDJcNWfRHtJHNZ2xSiJclY6xCxJG1aoBQqJltTxRPXJRlVLBa2JhNQcBV0JqZRewgRI8lfpwcFI/BfFAf9Igpgvgb/IgpgNgYBIy1ghgYAIxJg4AUNIztgDQYGIzNgqwUWI0Rg/gM2I5xgbAUgI09gpgQ4I2lgNQNMI4NgOgJRI41gJAFTI5NgAABTI5Zg2/5YI4VgxP1WI35gyPxSI3RghvttIYBkVvs9I1pgkPolI0BgUPobIzVgVfoWI0RgHPoTIytg7vkLIyNgQvn/IgpgoPkCIxhg5/gCI/pfVfgKI+BfgvcWI7hfg/YmI4dfdvU5I09fePROIxRfofNjI9peWPKTI1Re7/J6I5xe1fGwI/5dXPHRI5RdV/HPI6Bd6/D4Ixddc/AfJJNcDPBNJOpbl+99JDpb8e6XJAFbFe+xJG1aEe2DJcNWg+7tJHNZO+zXJRlVYOsqJltTZOpzJgZSkOp0JqZR1Om2JhNQqegYJ35N8edSJ95LludoJxxL8ucDJ2VVxfkGIx1gqwOdIFdmrukNJsla1O1xIjNllOt2JGtggALpH7dnWv+rHyVoiydoIeFiICXQIN1kwyXoIGVkyiYeIZRjwCYRIZpjDic2IVljJCraIS9gtRb3HIdqLBn8HC1pmhgMHXVpDxj6HL1ptRkZHepogBw6HdhnXBs9HS9ogxxQHcBngyFcHoZl6x6vHXtmjSEgHo1lnSKKHvtkViDUHTJmqCJfHv1khyPIHopkMyT7HjVk5CfJH7BhqyQjH/djDCaWHrRj+yz1IStczidCG3Vm0yOqGxholSfjGENogCTTFc9rjSiQFbJoLydwCvdnbOedDHpuvOVHED1vauaOCxxu4d8tEBdtcSPuHm5kcSW3H4JjRSV2H7xjjCWeH6FjGCb9H3JjsSafIGdjtiYDIVpjyibPIG9j1ibzIHtjftEhKfI8zM4YKRpFp9NkKa06otD3KN09ytaIKQI4qNaUKXU3+9nrKKJCodm2KIs/a88jKUJJA+NGKIhInN1HKEpEZOdwJ89K8uTgJ8FJA9AlKINOkdsWJcNc3dkEIgJj69X4ISFg1N40Iihkp+DPHxNoHtOHIiNcm9dSIRZiINnTIF1j4tgkIUljzthgISljKtnzIHtjFdkcIXZjQNkRIZpjPtroIGVkwtuvIHZltOJeH/Noq+aSHnBqFd1yIENm4NrQIN1kcc+wKCk/js6BKBhADM+YKIE/VegjHgNrq+nPHXVrk+qXHcJrgjDgJqtQ3S7qI0RXXCxjKZo6Xi/3KN09hS4gKd88ZCJHKEpEeCmJKdg3WCmUKXU3kTCtKBY/DjDNKIU+aTLgJ99AKjRbJmtCbTMBJ7pBbDQEJrFCVTQqJoVCaDQQJq9CbjQaJnRDbDRFJs1EZDRnJs9FbTRLJtVFaTRVJiJHHjRMJrNKbjT+JbVINDQQJVNMSjSyIzZQ1TMgHXtX8DP7HOdWJjRzIYRTNzMPFmZaMTPtFcRZuTLLD6taiDJIDsZaUTJcDtVaayuZBkZjkisJBwpjHStaBsJjOCskBnhjTytWBmljOysxBnxj6ic9Bk9ooB+xBpNtLCOqBvNrwCVrBkhqqSqfCHJkpC1gC5tgKi7fC/1fFyx0CEtiVicTIQ9jAyoIGc5lWy+rGrVd3S2tFdJgSi68H+NbkzEEDv9b6TC4DbpcbzF/KAVAqTFpKDxAtwjQCKZw9wXOCLxwBwOmCNlwCfrOCLxw+fzLCMlwAACRCLFwSffQCKZwAADKCM1wMylpKWU3DhvgJ8FJpxhBJ9FKGA/JIwtdDg1PI4FefgjoIqpfMwbZIgxgFQUEIzpgBgQcI1dg+vscI1dg6/oEIzpgRPnRIvpfdvULI0Bf6PDJIwtd5RQuHdFrKhUjHaJrzRRSHbZrhBgRHUtpxiG1Bmxs6RzcBmButxiTDG5u9hY7DLluahKbCNRvVhCbCA5wlu2bCNRv5OhMDLdu9uK9BlFu7NyoBsNrW9p6BiNqFtg9Bk9oONhLBi9o/dQvBnFj19QvBpxjutQ0Bmpjl9NzCZVhYtQJB/Vi2tNyCDRiTNJXC4Ng/dHjC+FfFc+cDbVcr81cDtVabc4EDv9bbs2IDr1aAysvBnFj/St1CBli3dEtFzpgCNmDBldpJ83MEvFao8y/F0dZQMz7HORWSsx0G3ZYO8zDIfxTA8xHISBTyMuoIu5R4stMJrNK1stbJC5Oksv+JbVInMtnJs9Fkss3JiJHk8tLJtVFlMtFJs1EqsssJpVCk8swJgRElMsEJrFC1stbJmtCk8wFJ8tBmM3kJ/BAV85sKE5AO9GJItZYDswcJJFQetchKdE6zdZpKWU3O+dGJ7tKk+9OJDBbrtpvH6xjZdqYH5Bj1tn8H2FjqtkyIGZj1zOIHshVDjR0IplRPjQ1Js5EkDFAKENAGSSqIFRlwcsvJiJHwss1Js5E0ssOJopCcM5AKENAT9kSIWVjleNDHZNnHttrH7ljks1uB8kpjc2FB9ApYs1kB8kpX814B58pYMx4DDYkjs2CB58plsxeDB0kyMu8EVkZussKGAvgucsGGCXgjcsbGBfgRc40Jygre8x6H9cu68tAItEfQMxJJScHZsyPHgsvbsz0HgEveM+HKB0qcM4bJz0rqs1YJUssVc2qB8wpTM3aB9MpsMvGFWAGf8uqFrYBsMubF7D2lcsuGA3gHNRzLUjmVNMsLUbmHNRyLWPm0dPoLHH3OtSALd7mstOyLAH9SdK7LP3liNP0K4QNmdN2LJoCttBUKf0oKs90KiLli82wJyPkT82EJzPkV815JtXjEs1AI97iMc1CJCbjVM3cJZzjkMyHHB3hlMs6F1386swGChoqucwvC0EqgcymDHgqTcxdDsUqKMxFECsrDcxNGFUtGszzGc0tYMw6HvkuK8xYGzEuqtJEKgInRNOBKmwmrNOtKg0m/tPrKrEl4dPTKtUljsx0Gp3gOMzKGDLgj8xlGVzgG8y0GCzg18t8GBzgHNTNKkYl+NOmKvMlmM9jKBsqU9RYLWvmRdRRLU3mfcxdDtMqf818JXHjfNBkK4nls8wRGTvgyMjKLT4O98jGLdYOQMnDLYwPNc67LQAXdtKqLfIb1dLBLRMcT9CyL4AWitNIL9EYbNALMPITcNEDMPwUFM/8L48Sjc3WL/0Q+stYL6YRC8yeL3EPt8pcL04O4cn2LjoNQsmvLq8Mq8gNLmEMychALmwMxcgiLk4MnMj7LYAMl8jyLbgMoMjkLWMNodMNL40ZJ9LqL7YVF9O9LSocrdMdLn8bStO7LTYco9PhLewbddOpLUocstNnLu8asdOxLkQawNMzL2oYmdNmL9EXwNNLL/cXuNNHL5gXudNSL50Xo9NdL1cXftNvLxcXptLALyIWR9N+L8UWANOcL3wWu9NKL5UXWyxHLJkC5CvNKkYlAizrKrEleCz0K4QNIizPKvclTiyyLAH9titTLVDmty27LP3lPSzjLHb30it5LdvmxSuCLWvmqywtLSrmLDL8J8gMszBTKiLlijCHKAQquzE0JykrTS9UKeIouSyAKoomUy1DKiAnaDBjKBsq8Cu5KtMlhDN2H+ouaTOHHhwvkjPvHhQvUiysKiwmEzQNI3Uc4zPkJCkMwjOLH0kr8zNNGFUtnDNuHgUv1TNYGzEu5jPzGc0t2DNFECsrRzMvC0EqFjMGChoqHTMrCvYp8jIzCf8puzIACOUpwTIiCMwp2TKoCO0ptDLaB9MpnTJgB8QpqzKqB80poTJ4B58pqTKdB4EpkjR2Fl4GUDTGFWAGbTQMF178dTT6F53hUDSbF7D2czQZGDrgazQqGFDgbDQpGDjgZDQ3GDXgaTQyGATgOjRsGBjgKTR6GEngADSgGCXgyDPKGDPg0DPCGF3gljPzGHTgqTPkGCngcTNlGVzgVTM9H/DhcjN0Gp3gcDOHHB3h7jJAI97izzJCJCbjvDL8JFrjrDLcJZzjsTJ+JZbjqTJ8Jr7jtjPJITEQsDKGJxPkfzToGuwKajNeDB0ksjNkDpwqSzSWEusWfzOmDHgqszNdDsUqmTOKHh8vpjKMCLwowDIRCTwocjKCB58pbjJsB7MpODS8EVkZYzRCFB4RRjQCGK7gSTTmFw3gczKFB9ApyjNrFt0sgzNdDtMqdTKwJyPkjDL3JEzjTTMRGTvg7zNvGBLgEjRPGAvg5zb3LQQPzTaNLiEOyzG7LQAXBjRYL6YRvjavLq8MVTcNLmEMOzciLk8MHzb2LjoNSTVcL04O8DOXL2EPlC8LMPITnC5OL3EYwDbDLYwPkC4DMPwUdixIL9EYmiw5LmwbsyykLU4ckC3FLdQbVzDCLboYCTfGLdYOODfKLT4OaTfyLbgMZDf7LYEMiyypLUocXSzhLewbUywdLn8bUSxkLusaTyyxLkQaTSzyLpcZPCxBL/YXQCwzL2oYZyxmL9EXRyxSL50XYSxPL1UXXCxVL0gXgixvLxcXAC2cL3wWuSx+L8UWWi3ALyIW2C3iL6IVVB7INaXvmx7lNZ/26R7WNRn7ix8iNQoDPR6gNUXrOR6bNcPqNh5oNZDqKh6YNX/qjB9tNQUCjh9TNQ8DFx06Ne4DvB1kNbEDXR1oNdQDGx1qNfMDzxxfNZ8EohwrNawGWhzrNFgHlhwiNf8GgRwdNTUH6BsWNeMHUBnuNO4I0xcfNYwJ/xMeNd0KqQ8cNQcMNgvsNNcMcg0cNXwMNwscNd4MvAYeNW4Nwf3wNLQNPwIgNbsNwf0gNbsNRPkeNW4Nj/LsNHYMyfQcNd4MjvIcNXwMV/AcNQcMAeweNd0KpuPrNFgHLegfNYwJ3OMbNYgHoxm/NeTqyRf2NeT/CR6ZNZDqTA1TNmbzi+BTNRsDF+HWNRn7deAiNQoDZeG1NZ/2P+HiNe74ZeHlNZ/2yuFoNZDq+OGYNX7qL+KZNYTq8uOoNbHqXubANffq5eneNSHrGu7NNV/r8+vwNVPrSvAKNnbrvPQdNp7rOvkpNszrhQT7NcPrxgYoNrnrRAsdNp7rtg8KNnbrGxbeNSHr5eJqNfMDL+z2NRICcwQfNjYDf+MdNTUHXuMrNawGauMiNf8G6eI6Ne4DQNQPBkFi39MNBolhUtIuBp5ex9QZBktjozBPDn/XlDI/Em7kKzIZEWTl8zCYDWLo2DALDhXoBDHeDPnoUTHUC9XppDFMCg3r1jFPChTrXjK2CNTpsTEkChnr7TEJCvzq+jHhCc7qETKcCZfqLzJDCV7qTjJOCHnpcjJ7CKnpfDJeCHjpgDJPCDjpgTJJCNrodzJhCGHoeTJRCJ/nbzJVCIPlYDJbCGjiUjJfCIXegTFCC3rVVDJbCADXSDFLDKHVbjEBEOLVGDLkEfzVOTFJD/vVtzHlEOjVbDOvFGXizTPKFYzhHDSxFszgbjS1F/LfdjTwF6vfCDR0FynVqDSpGAzVUzJTCGXcUjJWCFPaUDJrCArWVjJiCDvVUTJtCH3VUzJyCBrVYcuNGDjV6M3kEfzVXc9PDn/Xksu4F97fWMupGAzVv84PENfVTM7kEPnVmM7+D/LVv85JD+DV3s7DDgHW7c7WDffVCM8uDbfVuM5LDKHVhM4/C5vV3M1jCBnVuM2TCBrVrs1wCDnVqs1fCHzVrs1fCIXe/M7eDPnohM1bCDXpiM1qCHPpks2HCKPpI848Chrr5MuxFrng1c0ZEWTlDs+ZDUvoejS4GAzVQTEPENfV+DAuDbfVJDJjCBnVJjJCCGXcJzJNCAjWPM88DaroWM5AChXru81rCKrphzJDCMvpQzIOCaPqFTLZCUzx8TEECnzrBDL1Cdbu7jELCknrVjJBCTv+JzK+Cdf0WTOTBRX2cDOeBS3pdjJ2CP/pITJxCdHqcjNmBQPnajNlBZnkcTNRBUHpcjNnBa7vdDNWBUjrajN4BXryvTIrBn8I5TIDBrUDPDO4BU36kTI7BjwNhzIuBjkNaDI3BuIRUTI1BmgWSDIhBmoWPjILBroaNDL4BcQaKjLDBcEeIjI+BaUmPDJmBVwodjIcCF0NZDIECWgDazLGCIIIazKLCGUNYzIhCBMWWDKPBzUibDJkB3EkdDJHB0kldzJaBzAlgjJPBwImmTIyBzwojDJEB80mmjIrB8comjIvB28olzIhB4IpmTImByspTjLhBZMqODKgBcYqJTJLBZApITIwBTcoCDJBBdwqEzI6BRgqazIjCHPVaTIgCPrWbjIiCA7VZzIeCHXYgDIRCKjjZzIbCFHaaDIZCF3cbDIXCGzekTIkCJTpljIUCEvpUjNGBVTYUzNGBbTWSzNRBQnVSTNSBb/USDNTBZ7UYTNnBQ3iTzMuBUrpRzNABdfcTjNDBW3fRzM+BWzakDN9BVLrLDOnBSD2SzNTBYry4zFqBV8rCTJMBV8rCDKyBUQiIjJABmsWysxXBhHpjsxmBQPnlsx4BXryq8xLBWrfj8xRBUHpjMxWBUjrjsxnBZ7vxMy4BU366szkBen+Ps08BoEIp8yTBRX2G80DBrUDec0uBjkNb807BjwNmM03BuIRqM1SBmQWuM0hBmoWws0LBroazM34BcQa1s3DBcEe3s0+BaUmnc0hCBMWqM2PBzUils2YCGYNGM4cClXrqM3LCDfq783mCUnxn80RCWgDrs1PCTn+rcxGBbTWrsxGBVTYlM0jCC3Vec1DCMvpb80kCJTpas0UCEvpns0oCFHat8xSBb/UuMxTBZ7UusxDBaDVAc4+BSQr981MBV8r7c06BRgq480vBZ8oqMxHBQriucxABdfctcxTBYryw81QBt8R+M3lBdEeHc5qBV8rccx+BVLrrMwqBUnpQDNsBZvkJjN2BanUQDISCA3VVTI/CMLpujELCk3rLTKKBxQjwMxsBZvk2sx2BanUwM0SCA3Voc0gCI7pR84RClXr3c1DCTr+fxwbEfilcwvkEOekUQmxC2mmnx+RFeClPeCxFeOlzMycDx2ttcxjEBKt+M3jB2Kuc87cB9Sty9gFCBOqatDfByisvc/IB7usY9pkDG2oQ+YLDyimNDOcDx2tKDNQEN6sIzMREEKteDI1CuWtCTIgCCuuPi/5BzSsDydECOyp4ibmCLepqyaBCX+pnSVkDG2o2CTjDeOnjiQQDsynoCM0Dp+nBCM4DoenaCI1DnGnXhkPCq6npAsnCu+mTQnuDLWmJQkTEZSlgSETDlqnbiD2C9entR0tCCaoYx+VCGSoPx80CGao3xZDCFSnEBRFCCGnHxFGCPimQw5ICNmmrAtKCMSmVPRKCMSmIOlXCFGnweA0CGaojuCUCGeoxvEmCgSn8OtdCB6n4e5iCPSmvfFnCNWmOODfCXCorB9pCa+or/axC2mms/buDLWmjfTkEOek2/YTEZSlyt9FCwuoNScFCBOqxzHNBxuu9THjBz2uCDLpB1Wud94HDl6nlt0oDnWnYNw0Dp+netsEDs6nMdvZDeSnrdoXDS6oCzJ+CFyuKScXCECqhAVSCNmmDRRMCFGnDx8uCJKoVvRRCPSmJelKCISnw+AzCJeogiEUDoynXB9uCJWofyQQDvynrdhOEcenH878B3Cu3CbHCPGpwtD5BzSs19gXCECqft4UDoynONvlDROoVOBpCa+o6jApBjZbRy8jBvFchjAjBqBbYzFHBp9aTDE7Br5a2ysgBjZiISwNBolhOSsZBktjudAjBvFces8jBqBbDNAjBjRcnc5HBp9aFs8pBjZbtM47Br5aUDF6BotaYi4vBqldsM56BotaiQ9uCG1wwQ9uCGhw+Q2zBj9xxRJ7CNhvWg9hCHdwGA9WCIJwww45CJZw5gU0CARx+vwzCBBxE/rnBqZxGvo0CARx2/BCCIpwtvMbCNFw2OzeBsZwlvBPCH9wP/BuCGhwkurfBm5wzwqxBm5x/vGpBi9xy+reBndwNRXeBndwbhXfBm5wZxXgBj5wChW4BnZwqBS4BoVw7QWrBpBxcRKoBr1waROqBqFwBwOqBplxAACpBpxx+fykBoxxE/qlBoNxLvWoBmBxj+2oBr1wl+yqBqFwm+zSBoZw0evSBmpwWOu4BoVw5erTBkZw4OquBmVwsOrSBj5wquqzBmNwlerVBj5wcBW4BmZwUBXSBj5wGxXTBkZwLxTSBmpwZRPSBoZwbRLSBqRwAA7RBhRxLQ/SBv5wmAzRBi1x0ArRBkZxkAjRBl5x7AXMBm1xBwPMBndx+fzSBnpxFPrMBm1xcffMBlxxMPXRBkZxaPPRBi1xAPLRBhRx0/DSBv5wr+3OBqhwZA0xCH5whfc0CLxw+O+JCB9wIRhRJ1lLMBhTJy5LJBhPJxNLDhIwJSlY1BKAJapWghQiJkZTSBB3JEBbZg8bJJNc0w9HJPVb/Q70Ixxdjwo+Iz5fuAcQI85fiQgcI6ZfbwYHIwhgGARWI0pgRAJkI2FgQQNaI2RgKQFlI2hgv/xaI2RgvfxfI1dg6PtWI0pggvorIzBgjfkMI/tfCPvxJMVaZvkKI/RfRfH0Iw5dRPgUI8BfcPVDIzBfdPcgI5hfDPH2IxVdpfAcJItcOPBIJO1b++0yJRtYieshJj1TNe2AJZ5WlvzSJuJQ3fnCJrFQn/zMJmhRQP7TJvNQvwHWJgxRIAbEJs9QPAlMJkxQsAemJqhQBAl9Jn5QOwl2JnVQlgluJmdQQApxJiNQIhcHJ55NoRbdJr5OjQccJDdcBRapJhRQIgRkJQVZTPinJpBQvvZ7JlVQ9vaBJl1QwPVxJiNQvOpqJpJRh+glJ7xMa+nbJrtO0OdTJy5L3OdPJxNLwAGjJvlQAvZAJilQLhggJxVL0ucgJxVLm+66JF5Zkc1yB54p+cx1E8HjLszHFebhOM+eDajo0M0WEb3lMM4PEJrmCM+WDaboHc5uDbf9Q86iCirrWs5UCpvrNM54CmHrJ85YCubrG85DCjvt6c1yCTj+us1+CTj+qs1ACWsDoc0CCYsIpM24B7Ui1M3CB7gip8twEz0Uh8vlFw/g28uVDwYebc2QB6smucyzCkMmC8yeDwce6My+CkQm2dSYLQjn1ddqMKXo1NdpMPro2dSXLYznq9eGMHLoltTeLQHn2dPELMkX3NPnLMwX4NOhLJ8X3dNFLc4X/dNFLbwXy9PzLa0Xs9IpLH0WatHQK20VFdIELBMW1NGvK7kVetC4K4QUsc6WK7cSBdQKLsQXktP7LjsZCdSiLNsXbNPALIsbC9M9K84YW9NwK6IZ4tKmK4sabtO1LgwXFNLLL24VxdJDL/kVd9GhL/kWJs+IL18SF87DL/ERWctBL68OJc5vL1sR3cxBLw8QPtMLK/4a7s2ULxgTAsmxLXEMU8kQLdYMXMrwKwAOJ8rAK9kPXNCXKzIZws2hLWcWIM9TK2oW+c/LKs8XudKdLQockdC9KkwZyM+GKaAZedDBKT0bHdBeKkAW7s+TKRAW6NAcK0EWaNDmKcsVDtGBK3QZRMxWKxcQq81WK4cRG9P1K3sXoNIPKy0Zn9LxKi0b9dAwKm0aC9FcKogXacllLuUMUNNAK5gZbzJyB54pHzR4D+8dVzQrF6TjfDEuD1fnnjJmB+oovzIZCNIoQDOZCjYmazNxCxElXDIyCJQZszLYB9QonjJoB8IoJjLLB9wheTTqFx3gIDStFibh0jPHFebhcTOrFNLiBzN0E9XjMTIVEdDlyDCeDajo0DEPEJrmOTF8Duzn+DCWDaboDDH6DWnoCDHgDDvppjFUCpvrKDFnDKDpfjFaC4TqozHsCuTqvTGiCirrzDF4CmHr2TFYCubr0DFvCqDr5TFDCjvt8TExCsTuAjIVCjzxLzL7CIsIFTL6Ccn0VjJACWsDXzICCYsIYjKQCP0RYjLVCHINuDG1CnrrQjOVCyIlJyuYLQjnJyuXLYznOiheMAbpTSgrMFroMChDMK7oaiveLQHnbSvbLZLnIyxFLc4XJyzELMkXICyhLKAXKCyiLbYXeCyLLHwXTS0pLH0WUDJ/K3wRSS+9K78Uhi+4K4QU8CscLi8Y4Sy0LLob9yuiLNsXpSxwK6IZ6StALeoXkiy1LgwXciwdL0IXbiz7LjsZ7C3LL24ViS6hL/kWYS3xKi0bby3ZK2wawiwLK/4azzQ5L/sP3DG4L4cRxy6cLbQauS8DKxQZBzDLKs8X+zCBKwEX2TXAK9kPrTYQLdYM/jaxLXEM4y9eKkAWODCGKaAZEjCTKRAWmC/mKcsVby+9KkwZhy/BKT0bvDNWKxcQvy8tK8sULC6vK7kVTC+kKmYWDy9CKogX0S35K/0V9Sw9K84YpDXwKwEOKDcBLnIMIzNBLw8Q2zFvL1sR2jCIL18Sgi+VL6oTYC0PKy0ZCy8wKm0aaTKJK5URZdnMLUEmKNwTMUQaLdzkMDoalt6XM5oOWN8wNBkKFOAcNekEVeAZNU4DYOBGNXgDXOBKNUoDrOBLNW8DSuFRNZ8DNOMmNccG/eJXNcUE8OJeNXIEgeJhNfYD6eIzNTAEVuMZNU8HGOQWNeMHrOTnNDAIduUXNawIouYbNSAJ9ukdNWMKI+4bNa0LVfDrNDEMi/IbNa0MmwRBNKUTxvQcNQ8Nwf3xNOUNBPcdNV8NQvkfNZ8NgfsgNc4NAAAhNfYN+wjtNFkNfwQgNc4NvgYfNZ8N/AgdNV8NOgscNQ8NdQ0bNa0M3REbNa0LCBbtNF0KChYdNWMKXhkbNSAJihoXNawIqhwZNU8HzBwmNccGFx0zNTAE1xwyNVAG+BxZNbwEgSCMNAQJBR1gNWkEfx1hNfYDRR5YNbMDkx8bNUYDsR5TNZEDUR9NNV8DlR9LNUsDmh9KNVgDwB9ANbQDDSD/NNcF2SD7M1YLaiGXM5oOvSToLz4ekiYNLggmKSnMKhMxVCjNKkkzoSeoKuk0VCTOKQc7yx28KIJCbR9IKXFArB4oKTtBzR3sKIxCWR2gKAhELB11KN5EuBzZJ4RH2hwSKNdGvhwIKF9HsRwJKH9Hzxv2JyNI5xZHJ7FKeOdvJ6ZJCfHXJmdNDP2hJoVPvOY1M88Ul/EjMkIdPQcGMg8fABmwM1wS9AKiJoVPZtZOKs8yp9k+KbY9891nKGJDkCtwLf3llyuoLQ7m4yoTLlXmRiv0LTfmryqKLnzmQirxLq3mPCNxNG/pdCiDMGrnfSvdLZPb9Sa7MQDoOSZSMkvoviouLsjJiiXdMpLoaCTBMwzpBStELojMhiNzNGfptyozLqPJaiOJNCTpNCN3NCvpGSkMMDrg/CP+M3rhtyM9NObjPCNvNJ/obCOENJjniSNoNP3lQtUuLsjJSdUzLqPJBNz+M3rhZ9wWNOfjldxCNP7lzNx3NCvpmNyLNF7pzNx3NGPptNxkNG/pC9m7MQDocNRwLf3ljNeDMFXnu9T1LSHmadSoLQ7mg9TdLZPbLh6bNTHq0B2cNUTqIx5qNTnq3RykNV3qDxyrNXHqMx6NNRPppRnCNaTqMB6CNSHoLB5xNdXmABjRNcLq6BHRNR/rLB5aNS7lMR49NS7jEBTyNQDrPB4YNdng6REBNhzruA8ONjbrRgsgNl7rhQQvNoHrmR4vNDrWGO7RNR/rQwIxNoXrAAAyNofrjR80MtXHvf0xNoXr0h+6McnEe/svNoHrFiBIMf3B+fYnNm3rDCGsL1m5uvQgNl7rSPAONjbr/iD8Lwy6F+4BNhzr8OvyNQDrGSHRLyy5AOjRNcLq3eFqNTnq8eOrNXHqFSGnL+G4I+OkNV3q3eGbNTfq0OGCNSHo1OFaNS7lz+E9NS7jxOEYNdngnOG0NJXbZ+EvNDrWFfSaNIjWc+A0MtXHLuC6McnE6t9IMf3B9N6sL1m5uOGUL3u3597RLyy5A9+HL/y4+N7TLyW5KArXMoXIYSDdL/O4CCHTLyW5DSG9L/W4byC1L4W4YSCCL5C4qBteL3K2SB6UL3u37RklLwq21hUdL960ARhfL5e1wgXZLviyMw4EL7qz5BD2LvizmgiuLiyz4gLVLuGyAADELsqyHv2iLvKyHv3FLtGyPvrZLviy0PHDLryzHO/2LvizzfEEL7qzKuodL960WOReL3K2n9+CL5C4Pd+1L7W4/+dfL5e1lPQGL4KzAAD+Lh2zbAsGL4KzDvitMevA4BAxL0e0ywvpNKXZLNJZL8AVe9FoLwoVR8ytK0QQY8oILEcOF8nsLa4MrtH4K74VjdJpLJEWCdIoLBQW09NJLb4XntBpLygUUdBoL9kTCM9wL4cSwdyONOPr2dyiNPjr8NyGNPjrwNvAM3zrJ92xNH/3ONtUM0Xr5NlEMrvqZdX5K9QhLdyLMzUDy9xCNOH9sdm7MJYQ+dx4NIj72NNdK9wXxNOWLOr9wtM8LEoDBdT7LEX0M9RXLYroOtRcLVToTtQ9LVPoUtRsLVDomtSpLXzoy9SkLXnoW9VkLtroxdXKLv7oStZDL0npnNdlMMzpKyxhLb0XUiy5LK0Xci1JLJcWSTG5K78S4TTJKxEPhzC4K4UT6TbsLa4M+DBYL4sSgDTMLgQPVzBkLy4T9C9nL5ITLS5zL2IVKSx3LbsXfCyXLWIX5SzTLBMXwC/IK08UIiOmNArsMCObNO3rKCNyNOPrCyOKNArs1iMVNKfrOSOTNALsQCTAM33ryCRUM0XrTShKMMzpHCZEMrvqFCO0NHTtoycGMRzqDyO5NCfuByPANBDvGCnNL47p3Cr8LaXotilELzvp9iLPNGbxOyrKLv/opSplLszoTyu/LXnoZSupLW7oXit+LWXoiCuJLV3omStOLVDovCtiLU7otys6LWXotCtnLW/onSt3LXjoLSvfLa7o3CaoMY/qaCXVMhLrNiOWNEvs7COlMzYDICOTNIn7TiNcNOL9iiuGLafojiuALUvptytjLdLouis4LYro0itRLTDp1ytLLfDp3ys/LUHrzyssLWXwEizwLEz0KCxdK9wXPCyWLOr9FixfK74bNixmLD4DFiwsKycfsSviKksljysCK/QkZyspK3ckmyr5K9QhDifiL/IT3iU7MXwO/yviKxsTDSytLM79iit8LVnrpytLLWLw0SsWLTf0TtGRP5efTtHmPvGkrN8sPhmjTtH3PgOpTtGUP8msROOMPsmsTtGGQGqvrN8bQBqwTtGQQU+vovEHQAywTtFTQVGwovF2PQOpc+pDPpefOfV3PRmjAAD2PVaf0fhaPxqwxwqjPf6qXg6JPkquXg50PtakxwrBP1GwvByAQAyw9hF9PfGkjRVQPlafvBwtPv6qVCAsPhmjsi5TQVGwsi71P9aksi6gP5Wfsi7mPvGksi6UP8msFxaaQYSwUxalPVmyUxZ6OjKzUxZ+RMysUxbyQN6nUxZLQTOkUxbKRKCobBaQLKC0UxaoQYiqUxZtQPKsUxYHPmKuUxb7O7yubBaQLJ6rShXqNs6zShWlPVmyShWYQpavShXmRFCpShUQRMCmShVLQTOkShV+RMysShXyQN6nMRWQLKC0ShV+QWWrShXxPgSuShX7O7yuMRWQLJ6rUxavQzimShWTQZSpturyQN6ntupLQTOkeup2REuntup6OjKzturMLNe0z+qQLKC0tuqAQ5yutuqMQXCwturtRLmqtup+QWWrturxPgSutuqqOaSuz+qQLJ6rrenqNs6zremMQXCwrel+RMysremvQzimrelLQTOkremlQRGqlOmQLKC0rekWQTGsrenxPgSurenbOr2ulOmQLJ6rremQLAS9remlPVmyeuqWRNWsrenyRAOqrenyQN6nuS98BRpi5DR8BbFSHMt8BbFSHMt8BQdd4Qh8BYF31xQ3BTB2dih8BdVrWeJ8BV9zy/J8BTB3HNF8BRNj/dZ8BT5rHMt5BLFS5DR5BLFS5DR5BAddHMt5BAddxSJ5BHxwLhh5BFB1pwZ5BJx37915BPJwsth5BO5sHNF5BBNjiyl5BKBqA/a+BI13A+d5BBZ1Ei55BCtkADU3BRNdBit8Ba1ozCR8BQVvdR43BR5zQg95BPd2Lut8BRR24jQOBQBY9DT1CaZY9DQCCdBe4jQcBd5hQzQqCeheQzQlCoFYQzQOBQBYQzQcBd5h9SuRD1FqSzS5D1xpVDNqEeFe9SwvEhlaVDPeEMpeSzQtD0Zp9SsGDztq9SykEQNa9Su6FWtoSzTrFXhnVDMHGBBd9Sz9GFFYVDN8F/RcWjR/FW9n9SsvFU9o9SxyGDVYOzDUBakwUzXUBbcr8DfUBejZNi/UBfbW8DfjBOjZUzXjBLcrOzDjBKkwNi/jBPbW1csOBQBY58v1CaZY58sCCdBe1cscBd5hNssqCeheNsslCoFYNssOBQBYJMs3Bahhtcu5D1xpC9SRD1FqrMxqEeFeC9MvEhlatcstD0ZprMzeEMpeC9QGDztq99KPESxatcvrFXhnC9S6FWtorMwHGBBdC9P9GFFYpst/FW9nrMx8F/RcC9QvFU9oC9NyGDVYrcrUBbcrxc/UBakwEMjUBejZytDUBfbWrcrjBLcrEMjjBOjZxc/jBKkwytDjBPbWbQC+BOS4WwAABpihWwBqCbGdbQClD9GeWwBKEN+npf9qCbGdpf8ABpihpf+qBB65pf9KEN+nk/+lD9Gez//fD52ezgu+BOS4vAsABpihvAtqCbGdzgulD9GevAtKEN+nBQtqCbGdBQsABpih8wq+BOS4BQtKEN+n8wqlD9GeMAvfD52eDfW+BOS4+/QABpih+/RqCbGdDfWlD9Ge+/RKEN+nRPRqCbGdRPQABpihMvS+BOS4RPRKEN+nMvSlD9Geb/TfD52eIRi+BOS4DxgABpihDxhqCbGdIRilD9GeDxhKEN+nWRdqCbGdWRcABpihRxe+BOS4WRdKEN+nRxelD9GegxffD52euei+BOS4p+gABpihp+hqCbGdueilD9Gep+hKEN+n8edqCbGd8ecABpih3+e+BOS48edKEN+n3+elD9GeG+jfD52edSS+BOS4YyQABpihYyRqCbGddSSlD9GeYyRKEN+nrCNqCbGdrCMABpihmiO+BOS4rCNKEN+nmiOlD9Ge1yPfD52eZty+BOS4VNwABpihVNxqCbGdZtylD9GeVNxKEN+nndtqCbGdndsABpihi9u+BOS4ndtKEN+ni9ulD9GeyNvfD52eBdc0Bgu65dkVDMGfGyYVDMGf+yg0Bgu6GybYDO2f5dnYDO2fBdf3Bje6+yj3Bje61QapObsB1QZ6M44AHAcYNd7d1Qa7ORnx5PgYNd7dK/l6M44AK/mpObsBK/luOgH7K/ndOKnr1QZ6MzPdK/l6MzPdKgbhOQ4C1vmeOjX91QZoOrD41vmNOjz2KgYBOg/xKgYFOATm1QaeNTPdK/meNTPdTtEIRk+gTtH0RfKf5tTTRU+gTtGrRRygfdihRU+gROMERUigTtFDRDKeFdx0RU+grN9LRU+gTtEzQ7mbc+rqRE+g2+bqQomdROMmRU+g2+YGRU+g0fifQQqbOfWpQ1yfCu7SRE+govG/RE+gAACIRPKfOfWwRE+g0filRE+gaPyeRE+gAACcRE+gjRUlQzKeLweDREigmAOeRE+g9hH9QbmbLwelRE+gxwqwRE+gjRXWRPKfXg6/RE+g9hHSRE+gJRnkREigjRXqRE+gJRkGRU+gvBwmRU+gsi4hQ0absi6rRRygVCBLRU+g6yN0RU+ggyehRU+gsi6iRNGeGivTRU+gsi4IRk+gIi/KNmqZIi9NRXOYIi9ESOibIi8NPnWyIi/KNpWuIi/VRouuIi9oQ3WyQi5ESOibQi5NRXOYQi7KNmqZQi7KNpWuQi4NPnWyQi5oQ3WyQi7VRouuvtHKNmqZvtFNRXOYvtFESOibvtENPnWyvtHKNpWuvtHVRouuvtFoQ3Wy3tBESOib3tBNRXOY3tDKNmqZ3tDKNpWu3tANPnWy3tBoQ3Wy3tDVRouuijcMBQPYijdoDgjYijfzDOreijccBbfk6zbzDOre6zZoDgjY6zYMBQPY6zYcBbfkFckMBQPYFcloDgjYFcnzDOreFckcBbfkdsjzDOredshoDgjYdsgMBQPYdsgcBbfkHCfHETlYVTXHETlYHCfbFydXVTXbFydXHCc0HRBUVTU0HRBUHCcsIVVPVTUsIVVPHCdJI4hJVTVJI4hJHCdJI1xDVTVJI1xDHCcsIY49VTUsIY49HCc0HdQ4VTU0HdQ4HCfbF701VTXbF701HCfHEas0VTXHEas0HCeyC701VTWyC701HCdaBtQ4VTVaBtQ4HCdiAo49VTViAo49HCdFAFxDVTVFAFxDHCdFAIhJVTVFAIhJHCdiAlVPVTViAlVPHCdaBhBUVTVaBhBUHCeyCydXVTWyCydXHCfHETlYVTXHETlYHCfHETlYHCfbFydXHCfHEXJGHCc0HRBUHCfHEXJGHCcsIVVPHCfHEXJGHCdJI4hJHCfHEXJGHCdJI1xDHCfHEXJGHCcsIY49HCfHEXJGHCc0HdQ4HCfHEXJGHCfbF701HCfHEXJGHCfHEas0HCfHEXJGHCeyC701HCfHEXJGHCdaBtQ4HCfHEXJGHCdiAo49HCfHEXJGHCdFAFxDHCfHEXJGHCdFAIhJHCfHEXJGHCdiAlVPHCfHEXJGHCdaBhBUHCfHEXJGHCeyCydXHCfHEXJGHCfHETlYHCfHEXJGVTXbFydXVTXHETlYVTXHEXJGVTU0HRBUVTXHEXJGVTUsIVVPVTXHEXJGVTVJI4hJVTXHEXJGVTVJI1xDVTXHEXJGVTUsIY49VTXHEXJGVTU0HdQ4VTXHEXJGVTXbF701VTXHEXJGVTXHEas0VTXHEXJGVTWyC701VTXHEXJGVTVaBtQ4VTXHEXJGVTViAo49VTXHEXJGVTVFAFxDVTXHEXJGVTVFAIhJVTXHEXJGVTViAlVPVTXHEXJGVTVaBhBUVTXHEXJGVTWyCydXVTXHEXJGVTXHETlYVTXHEXJGq8rHETlY5NjHETlYq8rbFydX5NjbFydXq8o0HRBU5Ng0HRBUq8osIVVP5NgsIVVPq8pJI4hJ5NhJI4hJq8pJI1xD5NhJI1xDq8osIY495NgsIY49q8o0HdQ45Ng0HdQ4q8rbF7015NjbF701q8rHEas05NjHEas0q8qyC7015NiyC701q8paBtQ45NhaBtQ4q8piAo495NhiAo49q8pFAFxD5NhFAFxDq8pFAIhJ5NhFAIhJq8piAlVP5NhiAlVPq8paBhBU5NhaBhBUq8qyCydX5NiyCydXq8rHETlY5NjHETlYq8rHETlYq8rbFydXq8rHEXJGq8o0HRBUq8rHEXJGq8osIVVPq8rHEXJGq8pJI4hJq8rHEXJGq8pJI1xDq8rHEXJGq8osIY49q8rHEXJGq8o0HdQ4q8rHEXJGq8rbF701q8rHEXJGq8rHEas0q8rHEXJGq8qyC701q8rHEXJGq8paBtQ4q8rHEXJGq8piAo49q8rHEXJGq8pFAFxDq8rHEXJGq8pFAIhJq8rHEXJGq8piAlVPq8rHEXJGq8paBhBUq8rHEXJGq8qyCydXq8rHEXJGq8rHETlYq8rHEXJG5NjbFydX5NjHETlY5NjHEXJG5Ng0HRBU5NjHEXJG5NgsIVVP5NjHEXJG5NhJI4hJ5NjHEXJG5NhJI1xD5NjHEXJG5NgsIY495NjHEXJG5Ng0HdQ45NjHEXJG5NjbF7015NjHEXJG5NjHEas05NjHEXJG5NiyC7015NjHEXJG5NhaBtQ45NjHEXJG5NhiAo495NjHEXJG5NhFAFxD5NjHEXJG5NhFAIhJ5NjHEXJG5NhiAlVP5NjHEXJG5NhaBhBU5NjHEXJG5NiyCydX5NjHEXJG5NjHETlY5NjHEXJGgSTHEXzTCzbHEXzTgSTbF2rSCzbbF2rSgSQ0HVTPCzY0HVTPgSQsIZnKCzYsIZnKgSRJI8zECzZJI8zEgSRJI5++CzZJI5++gSQsIdK4CzYsIdK4gSQ0HRe0CzY0HRe0gSTbFwGxCzbbFwGxgSTHEe6vCzbHEe6vgSSyCwGxCzayCwGxgSRaBhe0CzZaBhe0gSRiAtK4CzZiAtK4gSRFAJ++CzZFAJ++gSRFAMzECzZFAMzEgSRiApnKCzZiApnKgSRaBlTPCzZaBlTPgSSyC2rSCzayC2rSgSTHEXzTCzbHEXzTgSTHEXzTgSTbF2rSgSTHEbXBgSQ0HVTPgSTHEbXBgSQsIZnKgSTHEbXBgSRJI8zEgSTHEbXBgSRJI5++gSTHEbXBgSQsIdK4gSTHEbXBgSQ0HRe0gSTHEbXBgSTbFwGxgSTHEbXBgSTHEe6vgSTHEbXBgSSyCwGxgSTHEbXBgSRaBhe0gSTHEbXBgSRiAtK4gSTHEbXBgSRFAJ++gSTHEbXBgSRFAMzEgSTHEbXBgSRiApnKgSTHEbXBgSRaBlTPgSTHEbXBgSSyC2rSgSTHEbXBgSTHEXzTgSTHEbXBCzbbF2rSCzbHEXzTCzbHEbXBCzY0HVTPCzbHEbXBCzYsIZnKCzbHEbXBCzZJI8zECzbHEbXBCzZJI5++CzbHEbXBCzYsIdK4CzbHEbXBCzY0HRe0CzbHEbXBCzbbFwGxCzbHEbXBCzbHEe6vCzbHEbXBCzayCwGxCzbHEbXBCzZaBhe0CzbHEbXBCzZiAtK4CzbHEbXBCzZFAJ++CzbHEbXBCzZFAMzECzbHEbXBCzZiApnKCzbHEbXBCzZaBlTPCzbHEbXBCzayC2rSCzbHEbXBCzbHEXzTCzbHEbXB9cnHEXzTf9vHEXzT9cnbF2rSf9vbF2rS9ck0HVTPf9s0HVTP9cksIZnKf9ssIZnK9clJI8zEf9tJI8zE9clJI5++f9tJI5++9cksIdK4f9ssIdK49ck0HRe0f9s0HRe09cnbFwGxf9vbFwGx9cnHEe6vf9vHEe6v9cmyCwGxf9uyCwGx9claBhe0f9taBhe09cliAtK4f9tiAtK49clFAJ++f9tFAJ++9clFAMzEf9tFAMzE9cliApnKf9tiApnK9claBlTPf9taBlTP9cmyC2rSf9uyC2rS9cnHEXzTf9vHEXzT9cnHEXzT9cnbF2rS9cnHEbXB9ck0HVTP9cnHEbXB9cksIZnK9cnHEbXB9clJI8zE9cnHEbXB9clJI5++9cnHEbXB9cksIdK49cnHEbXB9ck0HRe09cnHEbXB9cnbFwGx9cnHEbXB9cnHEe6v9cnHEbXB9cmyCwGx9cnHEbXB9claBhe09cnHEbXB9cliAtK49cnHEbXB9clFAJ++9cnHEbXB9clFAMzE9cnHEbXB9cliApnK9cnHEbXB9claBlTP9cnHEbXB9cmyC2rS9cnHEbXB9cnHEXzT9cnHEbXBf9vbF2rSf9vHEXzTf9vHEbXBf9s0HVTPf9vHEbXBf9ssIZnKf9vHEbXBf9tJI8zEf9vHEbXBf9tJI5++f9vHEbXBf9ssIdK4f9vHEbXBf9s0HRe0f9vHEbXBf9vbFwGxf9vHEbXBf9vHEe6vf9vHEbXBf9uyCwGxf9vHEbXBf9taBhe0f9vHEbXBf9tiAtK4f9vHEbXBf9tFAJ++f9vHEbXBf9tFAMzEf9vHEbXBf9tiApnKf9vHEbXBf9taBlTPf9vHEbXBf9uyC2rSf9vHEbXBf9vHEXzTf9vHEbXB",i:"AAABAAIAAQAAAAMABAABAAMAAgABAAUABQAGAAIABgAFAAcABQAIAAcACAAFAAkACgALAAkADAALAAoADQAOAAwADwAQABEAEgAQABMAEwAUABIAFAATABUAFgAVABMAFgAXABUAGAAZABoAGwAcAB0AGwAeABwAHgAbAB8AIAAhACIAIQAjACIAIAAkACEAIwAhACQAJAAlACMAJgAnACgAKAApACYAJAAoACUAKgAkACAAKgArABsAHwAbACsAJAAqABsAGwAsACQAKAAkACwAKAAtACkALAAtACgALAAuAC0ALwAwACwAMQAyAC8ALAAzAC4AMwAsADAANAA1ADYANgA3ADQANAA3ADgAMQA4ADkAMgAxADkALwAsADEALAAbADoAOwA6ABsAOgA8ACwALAA8ADEANAA4ADEAPQA+AD8AQAA+AEEAPgBCAEEAQwBBAEIAQgBEAEMAQQBDAEUAQABBAEUARABFAEMARABGAEUARgBHAEUASABEAEkASABGAEQARgBIAEoASwBMAEYATQBLAEYATQBGAE4ATgBGAE8ASwBNAFAAUABRAEsAUgBLAFEAUgBTAEsAUwBSAFQARgBMAFUARQBHAFYARgBXAEcAVQBXAEYASwBYAEwATABZAFUARQBWAEAAWgBAAFYAVgBbAFoAWwBWAFwAXABWAF0AXgBZAFgAWABfAF4AYABhAFgAYQBiAFgAYwBkAGUAZQBmAGMAZwBjAGYAZwBoAGkAaABqAGkAawBoAGcAZwBmAGsAaABrAGoAagBsAGkAbABtAGkAbgBpAG0AbQBvAG4AcABuAG8AbwBxAHAAcQByAHAAcgBxAFMAcQBvAG0AbQBsAHEAbABqAGsAZQBsAGsAZgBlAGsAYABsAGUAWABLAFMAWABTAHEAcQBsAFgAbABgAFgAYABzAGEAYAB0AHMAcwB1AGEAdgB3AD0AeAB5AD0AeQB6AD0AdgA9AHoAegB7AHYAdgB8AH0AdgB+AHcAfQB+AHYAfQB8ABAAfAB2AHsAfAATABAAfAAWABMAfAB/ABYAgAB/AHwAgAAaABkAgQAYABoAGgCCAIEAgwCBAIIAhACCAIUAhQCGAIQAhwCGAIUAggAaAIUAgAB8ABoAfAB7ABoAGgB7AIgAGgCJAIUAigCLAIcAigCMAIsAjQCMAIoAjACNAB0AHQCNABsAOwAbAI0AjQCOADsAjgCPAJAAjwCOAI0AkQCQAI8AkgCQAJEAkgCRAJMAlACVAJMAlQCUAJYAkwCRAJQAjwCXAJEAjQCXAI8AdwCYAD4APQB3AD4AAQCYAAUACQB+AAoACgB+AAwABQB+AAkABQB3AH4ADAB+AH0AfQAQAAwADAAPAA0AEAAPAAwAdwAFAJgAAQAEAJgABAADAJkABACZAJoAmwCcAEkASABJAJwABACaAJsAVQCdAFcARwBXAJ0AnQBdAEcAVgBHAF0ATABYAFkATQBOAFAATgBPAFAASABQAE8ATwBKAEgASgBPAEYARACbAEkAmwBEAAQAQgAEAEQAmAAEAEIAQgA+AJgAngCUAHoAiQB6AJQAkQCJAJQAlwCJAJEAjQCKAJcAlwCKAJ8AlwCfAIkAhQCKAIcAigCFAJ8AiQCfAIUAiAB6AIkAiQAaAIgAegCIAHsAeQCeAHoAkgCTAJUAPAA6ADEAOwCgADoAOwChAKAAjgChADsANAAxADoAjgCiAKEAkACiAI4AogCQAJIAOgCgAKEAOgCjADQAogCkAKEApACiAJIApQChAKQAoQClAKYApgA6AKEAOgCmAKMAlQCnAJIApwCVAJYAlgCoAKcAowCmAKkANACjAKkApACqAKUAqgCkAJIAqgCSAKcAqwCsAK0ArgCtAKwAqwCvALAAqwCxAK8AsQCrALIAswC0ALUAswC1AKsAsgCrALUAswCtALYANACpALYANAC3ALgAtwA0ALkANAC6ALkArQCzAKsArQA0ALYAVABSAFEAUQBwAFQAuwBUAHAAcgC7AHAAvAC9AL4AvwC+AL0AvADAAL0AwQC9AMAAwgDBAMAAwwDEAMUAxgDHAMgAyADJAMoAywDMAM0AzADLAM4AzwDQANEA0gDPANEA0wDUANEA0gDRANQA1QDSANYA1QDWANcA2ADVANcA1wDZANgA2gDYANkA2wDaANkA3ADbANkA3QDcANkA3gDdANkA2QDfAN4A4ADeAN8A3gDgAOEA4gDhAOAA3gDhAOMA4ADkAOIA4QDiAOMA4wDiAOUA5QDeAOMA3gDlAOYAvwC9AOYA5gDdAN4A3QDmAL0A2wDSANoA2gDSANgA1QDYANIA2wDPANIA2wDOAM8A2wDMAM4AygDnAMgAxgDIAOcA5wDEAMYA5wDCAMQAxADCAMUA5wDdAL0A3QDnANwA6ADMANsA6ADnAMoA5wDoANsA5wDbANwAvQDBAOcAwQDCAOcA6QDqAOsA7ADtAO4A7wDtAOwA7wDwAPEA8gDxAPAA7ADzAPAA8wDsAPQA9QD2APcA+AD3APYA9QD5APYA+gD5APUA9QD7APwA/AD9AP4A/wAAAfsA9QD/APsAAQECAf8A7AADAQEBAwHsAAQBBQEGAQcBCAEGAQkBBQEJAQYBBQEHAQoBBwHrAAoB6QDrAAcBBAHsAAcB7ADpAAcB7AALAekA7ADuAAsB7QDvAAwB/wD1AAEB7AABAfUA8ADvAOwA7AANAfQADQHsAA4B7AAPAQ4B9wDsAPUA7AD3AA8B/QD8APsAxQDCABABwgDAABABvgAQAcAAwAC8AL4AwwDFABEBvgC/AOUAvwDmAOUA5QDiAOQAwwASAcQAEgETAcQAxgDEABMBxwDGABMByADHABMBEwEUAcgAyQDIABQBFAHoAMkAygDJAOgAzQDMAOgA6AAVAc0AywDNABUBzgDLABUBzwDOABUBFQHXAM8A0ADPANcA0QDQANcA0wDRANcA1ADTANcA0gDUANcA1gDSANcA7QAWAe4ACwHuABYB6QALARYB6gDpABYB6gAXAesACgHrABcBBQEKARcBCQEFARcB8QAYAQwBCQEZAQgBDAHvAPEABgEIARkBBwEGARkBBAEHARkBGQEaAQQBAwEEARoBAQEDARoBAgEBARoB/wACARoBGgEbAf8AAAH/ABsB+wAAARsB/QD7ABsB8ADzAPIAHAHyAPMA8wD0ABwBHQEcAfQA9AANAR0BDQEOAR0BDgEPAR0BDwH3AB0B+AAdAfcA9gD5APgAGwH4APkA+QD6ABsB+gD1ABsB9QD8ABsB/AD+ABsB/gD9ABsBHgEfASABHgEhAR8BHwEiASABIwEfASEBJAEgASIBIAEkASUBIgEmASQBIgEfASMBIwEnASIBJwEjASgBIAEpAR4BHgEqASsBKwEhAR4BLAEtAS4BLwEwATEBMAEyATEBMwExATQBNQE2ATMBMwE0ATUBNgE1ATcBNwE4ATYBOQE3ATUBNQE6ATkBNQE0AToBOwE6ATwBPAE6ATQBOwE8AT0BPAE+AT0BPwE9AT4BQAE/AT4BPgFBAUABQgFAAUEBQgFDAUQBRQFEAUMBRgFFAUMBRwFGAUMBSAFJAUoBSwFKAUkBTAFIAUoBSgFNAUwBTgFPAVABUAFPAVEBUgFfAGIAYgBfAFgAWQBeAC0BVQBZAC0BVQBTAZ0AnQBTAV0AVAFdAFMBLQEsAVUAUwFVACwBVQEuAV4ALQFeAC4BXgBKAVUBVQFKATABSgEyATABMQEyATQBQwEyAUoBMgFDAUEBQQE+ATIBQQFDAUIBVgFHAUMBQwFLAVYBVwE+ATwBMgE+AVcBNAEyAVcBNAFXATwBeAA9AD8AeAA/AFgBWAFZAXgAWQFaAXgAeQB4AFsBWwF4AFoBXAFaAVkBWwFaAV0BXAFdAVoBeQBbAZ4AWwFdAZ4AXgGeAF0BngBfAZQAlABfAZYAXwFgAZYAYAFfAWEBYgFhAV8BYQFiAWMBXgFiAV8BYgFkAWMBZAFiAV4BZQFmAWMBYQFjAWYBYQFmAWcBZgFoAWcBZgFpAWgBagFjAWQBXAFrAWwBbQFuAW8BcAFxAV4BcAFyAXMBcwFyAXQBdQFrAVwBcgFuAXQBbgFyAW8BXAFsAW8BbwFyAVwBdgF3AXgBXAF4AXcBdwF1AVwBXQFcAXIBcgFeAV0BcgFwAV4BXwGeAF4BZAFeAXEBKgEpAXkBKgF5AVoAKgFaAFsAKgEeASkBXABdAFQBWwBcAFQBWwArASoBKwFbAHoBVAF6AVsAewE/AHkBeQEpAXsBfAF7ASkBWQFYAXsBPwB7AVgBWgA/AD4AWgB5AT8APgBAAFoAIAF8ASkBfAEgAX0BJQF9ASABJQF+AX0BfgElAX8BfwElAYABgQF8AX0BfAGBAYIBggGDAXwBhAGFAVwBXAGGAYQBhgGHAYgBiQF8AYoBfAGDAYoBiQGHAXwBfAGGAXsBWQF7AYYBhgFcAVkBhgF8AYcBQwFKAUsBiwFNAUoBiwFKAV4AiwFQAYwBUQGMAVABjQFfAFIBjQFOAV4AXwCNAV4AXgBOAVABXgBQAYsBeAFcAYUBZwGOAWEBUwBUALsAuwByAFMAYAGPAagAYQGPAWABqACWAGABjgGQAWEBkQFhAZABYQGRAY8BkQGSAY8BrQCuAJMBrQCUATQArQCTAZQBNACUAZUBlgE0AJUBNACWAZcBNACXAboAuACYATQANACYATUAKwF6AZkBegFUAZkBIQGaASMBUwGZAVQBKAEjAZoBJwEoAZoBIgEnAZoBJgEiAZoBLgFVAZsBJgGcASQBJQEkAZwBgAElAZwBfwGAAZwBfgF/AZwBfQF+AZwBgQF9AZwBnAGdAYEBggGBAZ0BnQGeAYIBgwGCAZ4BigGDAZ4BhwGJAYoBiAGfAYYBhAGGAZ8BnwGFAYQBeAGFAaABdgF4AaEBoQGiAXYBdwF2AaIBdQF3AaMBdQGkAWsBbAFrAaQBbwFsAaQBbQFvAaQBdAFuAW0BbQFzAXQBcwGlAXABcQFwAaUBpQGmAXEBZAFxAaYBagFkAaYBYwFqAaYBZQFjAaYBZgFlAaYBpgFpAWYBaQGnAWgBZwFoAacBjgFnAacBpwGoAY4BkAGOAagBkAGpAZEBqQGSAZEBkgGoAI8BqACqAacAqgCnAKoBqgGlAKoAqQCmAKsBtgCpAKwBMwEvATEBOAEzATYBDAAOAK0BDgANAK4BDQAPAK4BCwAMAK0BDwARAK4BrQGvAQsACQALAK8BCAAJAK8BEQAQAK4BBwAIAK8BEAASAK4BBgAHAK8BEgAUAK4BrwGwAQYAAgAGALABAAACALABFAAVAK4BFQAXAK4BAwAAALABmQADALABmgCZALABFwAWALEBmwCaALABFgB/ALEBsgGxAX8AfwCAALIBgAAZALIBGQAYALIBGACBALIBgQCDALIBswGyAYMAgwCCALMBggCEALMBhACGALMBhwCzAYYAhwCLAIwAHQAcALQBHAAeALQBHgAfALQBKwC0AR8AKgAgACsATQGLAbUBiwGMAbUBTAFNAbUBjAFRAbUBUQFPAbUBTAG2AUgBSQFIAbYBTgG1AU8BTgGNAbcBSwFJAbYBtgG4AUsBVgFLAbgBjQFSAbcBRwFWAbgBuQG3AVIBRgFHAbgBRQFGAbgBUgFiALkBRAFFAbgBYgBhALkBQgFEAbgBYQB1ALkBQAFCAbgBPwFAAbgBdQBzALkBZAC5AXMAcwB0AGQAPQE/AbgBdABgAGQAYABlAGQAOwE9AbgBuAG6ATsBOgE7AboBugG7AToBOQE6AbsBNwE5AbsBOAE3AbsBtAC8AbUAIgArACAAKQAtAL0BvgG9AS0ALQAuAL4BLgAzAL4BMwAwAL4BvwG+ATAAMAAvAL8BLwAyAL8BMgA5AL8BOQA4AL8BOAA3AL8BwAG/ATcANwA2AMABNgA1AMABNQCYAcABwQHAAZgBmAG4AMEBuAC3AMEBtwC5AMEBwgHBAbkAuQC6AMIBugCXAcIBlwGWAcIBlgGVAcIBlQGUAcIBlAGTAcIBkwGuAMIBrgCsAMIBrACrAMIBqwCwAMIBsACvALwBrwCxALwBsQCyALwBsgC1ALwBJgApAL0BJwAmAL0BKAAnAL0BJQAoAL0BvQEiACUAIwAlACIAwwHEAcUBxgHHAcgBxgHJAccBygHHAckBywHMAc0BzgHPAdABzgHMAdEB0QHMAcsB0AHMAc4B0gHTAc0B1AHVAdIB1gHUAdIB1wHYAdkB2gHbAdgB3AHbAdoBzAHaAdgBzAHdAdoB3QHMAd4B3wHdAeAB3QHeAeAB3wHgAeEB4gHjAcwB5AHiAeUB4QHMAeMB5QHiAcwB5AHlAcQBxAHDAeQBxQHQAcYBxAHQAcUBzAHQAeUBxAHlAdAB0AHJAcYB5gHJAdABzwHnAeYBzwHmAdAB6AHpAeoB6AHqAesB6QHoAewB7QHpAewB7AHuAe0B7wHuAewB8AHxAfIB8QHzAfIB9AH1AfYB9QH3AfYB+AH5AfoB+AH7AfwB/QH8AewB+wHsAfwB/gH/AQAC/wEBAgICAQIDAgIC6wHqAQQC8AHvAewB8wHxAQUC8AEFAvEB7AEFAvABAwL/AesB6wH/Af4B/gHoAesB7AEGAgUC7AH1AQYCBwIGAvUB/QHsAQgC+wH4AfUB9QHsAfsB9QH0AQcC9wH1AfgB+AEJAvcB+AH6AQkC/wEDAgECCgLoAf4BCwLoAQoC6AELAgwCDQLsAegB6AEMAg0C7AENAggCDgIPAhACEQIQAg4CEgIOAhACDgIQAhECEwIUAhUCFgIXAhgCGQIaAhsCHAIbAhoCHQIeAhwCGgIdAhwCHQLFAR4CHwIgAiECIAIfAiICIgIjAiQCJQIPAiQCDwIlAhMCJAIjAiUCEwIQAg8CEAITAhICJgIUAhMCJgIlAhgCEwIlAiYCFgIYAiUCGQInAhoCGgInAigCFgIoAicCIwIpAiUCJQIpAhYCKAIWAikCKQIqAigCKwIqAikCKgIsAigCGgIoAiwCKQIjAisCLQIrAiMCLgItAiMCLAIvAhoCMAIxAjICLQIuAjACMQIwAi4CMwIyAjECLgI0AjECMQI1AjMCNQIxAjQCNQI2AjMCNwIzAjYCOAIfAjkCOgIfAjgCOwI8Aj0CPgI/AkACQQJCAj8CPwJDAkECQwI/Aj4CQwI+AjwCQQJDAkQCRAJFAkECQwJGAkQCQwI8AkYCPAI+Aj0CPAI7AkYCRwJIAjkCOgJJAkoCHwI6AkoCSQJLAkoCSwI3AkoCNgJKAjcCNAJKAjYCNgI1AjQCIwI0AjUCNQI0AiMCNAIuAiMCIwJKAjQCTAJKAiMCTAIfAkoCTAIjAh8CIgIfAiMCHwJNAjkCRgJOAk8CTgJHAk0COQJNAkcCTQJQAk4CRAJGAk8CTgJQAk8CIQJNAh8CHQIaAi8CUQJSAiwCLwIsAlICHQIvAlICUgJTAh0CVAJVAkECQgJBAlUCVQJWAkICPwJCAlYCVwJUAkECQQJFAlcCWAJZAloCWwJcAloCWAJaAlwCXQJZAlgCXgJbAl8CXwJgAl4CYQJeAmACYgJeAmECYgJjAmQCZAJlAmICYwJmAmcCYgJmAmMCZwJoAmMCZAJjAmgCaQJkAmgCagJpAmgCawJqAmgCagJrAmwCagJsAmUCZQJpAmoCZQJkAmkCXgJiAmUCWwJeAm0CXgJuAm8CcAJeAnECcAJyAl4CbgJeAnICZQJzAnECcQJeAmUCdAJzAmUCcwJ0AnUCdAJ2AnUCdwJ1AngCdwJ5AnUCegJ7AnkCfAJ7An0CewJ8AnUCdQJ8An4CdQJ+AnMCeQJ7AnUCWwJ/AlwCbQKAAlsCfwJbAoACXgKBAm0CgQJeAoICbwKCAl4CbAJ0AmUCdAJsAnYCdQJ2AngCgwKEAoUChgKHAogCWQKHAoYChwJZAl0CiQKDAocCigKHAl0CiAKHAoMCgwKFAogCJAIPAosCiwKMAiQCDgKLAg8CIgIkAowCjAKNAiICIAIiAo0CjQKOAiACIQIgAo4CTQIhAo4CjgJQAk0CDgISAo8CkAKPAhICEgITApACTwJQAlcCEwIVApACFQIUApACRAJPAlcCFAImApACJgIYApACGAIXApACRQJEAlcCkQKQAhcCFwIWApECFgInApECJwIZApECGQIbApECkgKRAhsCGwIcApICHAIeApICHgLFAVMCxQEdAlMCMgIzApMCMAIyApMCMwI3ApMCNwJLApMCSwJJApMCkwKUAjACLQIwApQCSQI6ApMClQKTAjoCKwItApQCOgI4ApUCOAI5ApUCKwJRAioCLAIqAlECOQJIApUCSAJHApUCRwJOApUClgKVAk4CTgJGApYCRgI7ApYCPAKWAjsCOwI9AjwCVgI8Aj0CPQI+AlYCPgJAAlYCQAI/AlYCYgJhApcClwJmAmICmAKXAmECYQJgApgCmQKYAmACYAJfApkCmgKZAl8CXwJbApoCWwJaApoCWQKaAloCWQKGAoQChgKIAoQCiAKFAoQCaAKbAmsCbAJrApsCdgJsApsCeAJ2ApsCdwJ4ApsCmwJ6AncCeQJ3AnoCewKcAn0CbwJuAp0CggJvAp0CbgJyAp0CgQKCAp0CcgJwAp0CbQKBAp0CgAJtAp0CnQKeAoACnwKdAnACfwKAAp4CcAJxAp8CoAKfAnECcQJzAqACXAJ/Ap4CoQKgAnMCWAJcAp4CcwJ+AqECfgJ8AqECnAKhAnwCfAJ9ApwCigJdAlgCWAKJAooChwKKAokC4AHMAeEBzAHgAd4BzQHMAdIB0gHMAdgB1wHWAdIB0gHYAdcBogKjAqQCzQGiAqQCogLNAaMCzQGkAssB0wGlAs0BpQLTAdIBowLNAaUCpgKlAqcCqAKnAqUCqQKqAqcCqAKpAqcCqQKoAqsCrAKrAqgCrQKoAqUCrQLSAdUB0gGtAqUC5AHDAa4C5AGvAuIB4wHiAa8C4QHjAa8C3wHhAa8CrwKwAt8B3QHfAbAC2gHdAbACsAKxAtoB3AHaAbEC2AHbAdwB3AGyAtgBsgKzAtgB2QHYAbMC1wHZAbMC1gHXAbMCswK0AtYB1AHWAbQC1QHUAbQCrQLVAbQCtAK1Aq0CqAKtArUCrAKoArUCqwKsArUCpAKjArYCtgK3AqQCywGkArcCowKlArYCpQKmArYC0QHLAbcCpgKnArYCtwK4AtEBtQK2AqcCzgHRAbgCpwKqArUCqgKpArUCuAK5As4BzwHOAbkCqQKrArUC5wHPAbkC5gHnAbkCyQHmAbkCygHJAbkCuQLIAcoBxwHKAcgB6gHpAboC6QHtAboCuwK6Au0B7QHuAbsC7gHvAbsC7wHwAbsCvAK7AvAB8AHyAbwCBAK9AusB8gHzAbwCAwLrAb0CvgK/AvwB+AH8Ab8C/AH9Ab4C/QEIAr4CwAK+AggC+QH4Ab8CCAINAsACwQLAAg0CDQIMAsEC+gH5Ab8CDAILAsECCQL6Ab8CCwIKAsECCgL+AcEC/gEAAsECAgLBAgACAAL/AQIC9wEJAr8CvwLCAvcB9gH3AcIC9AH2AcICBwL0AcICBgIHAsICBQIGAsICwgK8AgUC8wEFArwCwwLEAsUCxgLHAsMCyALJAsoCyALLAskCxALMAsUCxQLNAs4CxQLMAs0CzQLPAs4C0ALRAtIC0wLUAtEC0QLQAtMC0ALVAtMC1ALTAtYC1gLTAtcC1wLTAtgC2ALTAtUC2QLaAtsC3ALdAtkC3QLcAt4C3QLaAtkC3gLfAt0C3QLfAtUC4ALQAtIC4QLVAtAC0gLPAuACzQLgAs8C4QLQAuAC1QLhAt0C4QLiAt0C2gLdAuMC4wLkAtoC5ALlAtsC2wLaAuQC5gLnAugC5gLpAucC6QLqAucC6wLnAuoC5gLoAuIC7ALmAuIC5wLiAugC7ALiAu0C5wLuAuIC7gLnAu8C8ALiAu4C7gLxAvAC6wLvAucC6gLyAusC7wLzAu4C7wL0AvMC9ALvAusC9QL2AvcC9wL4AvUC9QL4AvkC9QL6AvQC9AL6AvMC+wLzAvwC8wL9AvwC+wL8Av0C/gL/AvsCAAMBAwIDAgMDAwQDBAMFAwIDBgMAAwUDAAMGAwcDAgMFAwADCAP+AgED8wL7Av8C/gLzAv8CCAPzAv4C8wIIAwkDCgPuAvMCCQMKA/MC7gIKAwsDDAMLAwoD4gLwAt0C4gLhAu0CDQPsAu0C7AIOAw8DDwMQA+wCEAMRA+wCEgMQAxMDEQMSAxQDFQMUAxIDEgMWAxUDFwMVAxYDGAMXAxYDFgMZAxgDGgMYAxkDGwMaAxkDHAMbAxkDHQMYAxoDGwMdAxoDHgMUAxUDHAMfAxsDHQMbAx8DHQPmAhEDIAPmAh0DIQPmAiADIQPpAuYCIgPpAiED6gLpAiIDIwPqAiID8gIjAyQDJAMlA/ICJgMnAyUDKAMlAyQDKQMqAysDLAMtAy4DLAMuAy8DMAMxAy8DMgMwAy8DMwMyAy8DNAMzAy8DNQM0Ay8DNQM2AzcDNgM4AzcDOQM3AzgDOAM6AzkDOQM7AzwDPAM7Az0DPgM9AzsDOgM7AzkDPwM7AzoDOwM/A0ADQAM+AzsDPgNAA0EDQgNBA0ADQgNDA0EDRANBA0MDQwNFA0QDRQNDA0YDQgNGA0MDQgNHA0YDRwNCAx0DSANHAx0DSANJA0oDSQMfAxwDSQNIAx0DSQMdAx8DIAMdA0IDIANAAyEDQANLAyEDIANCA0AD7QLhAuAC4AJMA+0CTANNA+0C7QJNA04DTwNQA00DUANPA1EDTwNSA1EDUQNTA1ADTwNNA1QDVQNUA00DVgNVA00DVgNMA1cDWANXA0wDTANWA00DWQNaA1sDXANdA14DXwNeA10DXANgA2EDXgPIAmIDYgNjA14DYwNgA14DXANeA2ADXgNfA1oDTANZA1gDTANeA1kDWgNZA14D4AJeA0wDzQJeA+ACzQLMAl4DUANOA00DUwNkA1ADZANlA1ADZQNmA1ADZgNnA1ADaANnA2kDZwNoA1ADagNoA2sDagNsA20DbANuA20DagNtA1ADbgNvA20DcANtA28DcQNtA3ADcgNtA3EDcwN0A3UDdgN3A3UDdwN2A3gDdwN4A3kDegN7A3kDewN6A3wDdwN5A3sDewN9A3cDfQN7A3wDfgN3A38DdwN+A4ADgQN3A4ADdwOBA4IDdwOCA4MDdwODA4QDhAOFA3cDdwOFA4YDhwMPA4gDDwOHA4kDiAMPA4YDigOLA4kDiwOKA4wDDwOJA4sDiwOMA40DjgOPA40DjwOQA40DkAOPA5EDkgOQA5MDkwOQA5EDkAOSA5QDkAOUA5UDlQOWA5ADlgOVA5cDlgOXA5gDlgOYA5kDmgObA5kDkAOWA5wDjQOQA5wDDwOLA40DdwOdA38DfQOdA3cDcwN1A3cDbQNyA3MDdwOeA3MDDwN3A4YDdwMPAw4DDwONA5wDDwOcA58DEAMPA6ADoAMPA6EDnwOhAw8DUANoA2oDUAOeA04DngNQA20D7QKiAw0DTgOiA+0CogNOA54DowPsAg0D7AKjAw4DowMNA6ID1AKkA9EC1AKlA6YDpgOkA9QCpAOmA6cDpwOmA6gDpwOpA6QD0QKkA6oD8QLuAgsDqwPwAqwDrAOtA64DrwOtA6wDqwOsA64DsAOxA68DsQOwA7IDsgOzA7QDswOyA7UDtgOzA7UDsgO3A7UDtQO4A7YDuQO2A7gDugO5A7gDuAO7A7oDvAO6A7sDuAO9A7sDvgO7A70DvwO+A70DvQPAA78DwQO/A8ADwAMMA8EDwgPDA8EDDAPCA8EDCQPEA8IDCQMIA8QDwgMKAwkDwgMMAwoDDAPAAwsDCwPAA/ECtwO9A7gDvQO3A8ADtwO4A7UDtwOyA7ADrAOwA68D8QLAA/ACtwPwAsADsAPwArcDrAPwArAD3QLwAuMCyAJeA8sCzALLAl4D8wL6Av0CngNtA3MDowOiA54DngN3Aw4DowOeAw4DIwMrAyQDKwMjAykDxQMpA8YDxQPGA8cDNgMtA8cDNgM1Ay8DNgMuAy0DLgM2Ay8DEQPmAuwCEgMRAxADOgM4A0sDPwM6A0sDQAM/A0sDNgPHA8gDyAPHA8YDyANLAzYDNgNLAzgDIQPIA8YDyAMhA0sDxgMiAyEDxgMjAyID6gIjA/ICIwPGAykDJgMlAygDswO2A7QDyQO0A7YDygPJA7wDvAPLA8oDywPMA8oDzAPNA8oDzQPOA8oDzwPKA84DzgPQA88D0APRA88D0gPTA9QD1QPTA9ID1gPXA9QD1gPUA9gD2QPWA9gD2gPYA9QDnAPbA9oDnAPaA58D2APaA9sD3APYA9sDmQObA90D3QOcA5kDlgOZA5wDnAPdA94DnAPeA9sD3wOfA9oD4AOfA98D3wPhA+AD3wPiA+ED4QPjA+AD4APjA6ED4AOhA58D5APjA+ED4wPkAxMDPQPiA+UDPQPmA+ID5wPoA+YD4gPpA+ED6QPiA+YD5gPoA+kD6APnA+oD6APrA+kD6gPrA+gD6wPsA+kD6gPsA+sD7APtA+kD7QPuA+kD4QPpA+4D4QPuA+QDEwPvA/ADoAOhA+MD4wMQA6ADEAPjAxMDEgMTA/AD7wMTA+QD8QPkA+4D7gPtA/ID1APTA9oD0wPVA/MD9APzA/UD8wP0A9MD9gP3A/gD+APwA/YD8AP4AxIDHgMRAxQDzgLPAtIC+QPSAtEC0gL5A84C0QKqA/kDqgP6A/kDwwLFAsYCxgLFAvsDxQL8A/sD+wP8A/0DwwLHAv4D/wPGAvsD/wMABMYC+wMABP8D/AMBBAIEAwQEBAUEBgQHBAgEBAQIBAcECAQJBAYECQQIBAoEBAQKBAgECwQMBAoEDAQLBA0ECgQEBAsEDQQLBA4EDgQPBA0EEAQPBBEEDgQRBA8EEgQTBBQEEwQSBBUEFQQWBBMEFQQXBBYEFwQVBBgEGAQZBBcEGgQbBBwEHQQeBB8EGgQfBB4EHwQaBBwEHQQfBBwEIAQdBBwEAAMhBCIEAAMHAyEECAMBAwADxAMIAyMEIwQIAwADIwQAAyIEIwQgBMQDJATEAyAEJQQmBCQEJAQnBCUEJAQgBCcEJwQgBBwEGwQnBBwEuwOqA6QDpAMoBLsD0AO7AygEpAOpAygE0QMoBKkDqQOnA9ED0AMoBNEDuwO+A6oDvwMpBCoEvwPBAykEKQTBA8MDKwQpBMMDvwMqBL4DwwPCA8QDxAMkBMMDJAQmBMMDwwMmBCsEKQQrBCoEvgMqBCwE+gMsBBQEDgTOAvkDDgTFAs4CxQIOBAsE+QMRBA4EEQT5AxQE+gMUBPkDLAQSBBQEEgQsBCoEKgQVBBIEFQQqBCsELQQrBCYELQQYBCsEKwQYBBUELgQtBCYEBATFAgsELwQBBPwDxQIvBPwDLwTFAjAEAwQwBMUCxQIEBAME+gO+AywEqgO+A/oDpwOoA9ED9ALrAvIC9QL0AvYC9gL0AjEEMgQxBPQCMwQyBPQCJQM0BDUEJQM2BDcEJQM3BDQEOAQlAzUE8gIlAzgEOAQzBPIC9ALyAjMEOQTHAsYCxgIABDkEwwL+A8QCzALEAv4D/gM6BMwCOgQ7BMwCywLMAjsEyQLLAjsEygLJAjsEyALKAjsEYgPIAjsEOwRfA2IDYwNiA18DYANjA18DYQNgA18DXANhA18DXQNcA18DWwNaA18DWQNbA18DWQM8BFgDVwNYAzwEVgNXAzwEPAQ9BFYDVQNWAz0EVANVAz0ETwNUAz0EUgNPAz0EPQQ+BFIDUQNSAz4EUwNRAz4EZANTAz4EZQNkAz4EPgQ/BGUDZgNlAz8EZwNmAz8EaQNnAz8EaANpAz8EawNoAz8EagNrAz8EbANqAz8EbgNsAz8EPwRABG4DbwNuA0AEQARBBG8DcANvA0EEcQNwA0EEcgNxA0EEcwNyA0EEdANzA0EEdQN0A0EEdgN1A0EEQQRCBHYDeAN2A0IEQgRDBHgDeQN4A0MEegN5A0MEfAN6A0MEfQN8A0MEnQN9A0MEfwOdA0MEQwREBH8DfgN/A0QEgAN+A0QEgQOAA0QERARFBIEDggOBA0UEgwOCA0UEhAODA0UEhQOEA0UEhgOFA0UEiAOGA0UEhwOIA0UEiQOHA0UERQRGBIkD5AJHBOUCSARHBOQCRwRIBEkE5QJHBEkESQTbAuUCSgRJBEgESASrA0oEqwOuA0oErgOtA0oE8ALkAuMCqwPkAvAC5AKrA0gEuwPQA84DuwPOA80DzQPMA7sDuwPMA8sDywO8A7sDuQO6A7wDvAPJA7kDtgO5A8kDIQQHA0sEBwMGA0sEBgMFA0sETARLBAUDBQMEA0wEBAMDA0wEAwMCA0wEAQNMBAIDAQP+Ak0E/gL7Ak0E+wL9Ak0ETgRNBP0C/QL6Ak4E9QJOBPoCTwT1AvkC+QL4Ak8EUARPBPgC+AL3AlAE9wL2AlAE9gIxBFAEMQQyBFAENgRQBDIEMgQzBDYEMwQ4BDYEOAQ1BDYENQQ0BDYENAQ3BDYENgQlA1EEJQMnA1EEJwMmA1EEJgMoA1EEJANRBCgDJAMrA1IEKwMqA1IEKgMpA1IExQNSBCkDLQPFA8cDUwQsAy8DLwMxA1MEMQMwA1MEMAMyA1MEMgMzA1MEMwM0A1MEVARTBDQDNAM1A1QEVQRUBDUDVQRWBFcEWARXBFYEVgRZBFgEWQRaBFgEWwRYBFoEWgRcBFsEXARdBFsEXQReBFsEXwRbBF4EXgRgBF8EYQRfBGAEYARiBGEEYgRjBGEEIgQhBEsEIwQiBEsEIwRkBCAEHQQgBGQEHgQdBGQEZARlBB4EGgQeBGUEGwQaBGUEJwQbBGUEJQQnBGUEJgQlBGUEJgQtBC4EGAQtBBkEOQM8A2YENwM5A14EZgReBDkDNwNnBDUDNQNnBFUEVgRVBGcEVgRaBFkEYgRgBF4EaARjBGIEaQRjBGgEagRpBGsEawRpBGgEawRsBGoEbQRqBGwEbARuBG0EbgRvBHAEcQRwBG8EbwRyBHEEcwRxBHIEcwRyBHQEdQR0BHIEcgR2BHUEdwR1BHYEeAR3BHYEeQR2BNMD0wN6BHkE0wN7BHoEewTTA3wEfQTfA34EfgRsBH0EPAPlA30E5QPfA30E3wPlA+ID5QM8Az0DcgTTA3YE9AN8BNMD0wNvBNoDbwTTA3IE3wPaA28EbwR+BN8DfQRsBDwDbARrBDwDbAR+BG4EbwRuBH4EawRoBDwDZgQ8A2gEYgReBGgEXgRmBGgENwNWBGcEXgRdBDcDVgQ3A10EXARWBF0EVgRcBFoE2QPYA9wD3APbA94D1gPZA38EfwSABNYD1wPWA4AEgQTeA90D3QObA4EEmwOaA4EEkQOBBJoDmgOZA5EDmQOYA5EDmAOXA5EDlwOVA5EDlQOUA5EDlAOSA5EDkgOTA5EDkQOPA4IEjwOOA4IEjQOCBI4DjQOMA0YEjAOKA0YEigOJA0YEEQMeAx0DPgPmAz0DgwQ+A0EDQQNEA4MEgwSEBD4DhQQ+A4QEhQSGBOcD5wM+A4UE5gM+A+cDHQMeAxgDGAMeAxcDHgMVAxcDFAMVAx4DHgMVAxQDFgSHBBMEFAQTBIcEhwSIBBQEEQQUBIgEEAQRBIgEDAQNBA8EDASJBAoECQQKBIkEBAQHBAYEBQQEBAYEAwQFBAYEBgSKBAMEMAQDBIoELwQwBIoEigSRAi8EAQQvBJECAgQBBJEC/AMCBJEC/QP8A5EC+wP9A5ECkQI5BPsDAAT7AzkE1gLXAtgC2AKLBNYC2ALVAkkE1ALWAosE1QLfAkkEpQPUAosE3wLeAkkEpgOlA4sE3gLcAkkE3ALZAkkE2wJJBNkCqAPPA9EDsQOyA7QDsQNKBK8DrQOvA0oEYwRpBGEEcARtBG4EcQRzBIwEdASMBHMEdAR1BI0EdwSNBHUEeAR2BI4EdgR5BI4EeQR6BI4EjwSOBHoEegR7BI8EewR8BI8EfAT0A48EmwKPBPQD9AP1A5sC9QPzA5sC8wPVA5sC1QPSA5sC0gPUA5sCgASbAtQD1APXA4AE7wPkA+0D5APxA+0D7wMWA/AD9gPwAxYD8QPuA+0D9wP2AxYD7gPyA+0D+AP3AxYDEgP4AxYD7APqA5AE6gPnA5AERwNIA5EERgNHA5EESgORBEgDRQNGA5EESgNJAxkDRQOSBEQDSQMcAxkDgwREA5IEhASDBJIEhQSEBJIEhgSFBJIEhgSQBOcDkwSUBJUElgSXBJgEmQSYBJcEmgSZBJcElQSWBJgEmASTBJUEmwScBJ0EcAJxAp4EcAKeBJ8EoASfBJ4EoQSgBJ4EoASiBJ8EogSjBJ8EoAKeBHECpASeBKUEpgSlBJ4EngSgAqYEnwKmBKACoAJxAp8CnQKfAnECcQJwAp0CcAKfBJ0CnwSjBJ0CowSiBJ0CpwSVBKgElgSVBKcEpwSoBJYEqASXBJYEqQSqBJwEqwScBKoEnASsBJ0ErQSuBK8ErgSwBK8ErwSwBLEEsgSwBLMEtAS1BLMEtQSyBLMEtASzBLYEswSwBK4EtgSzBKQEpASzBLcEuAShBLcEngS3BKEEuQShBLgEoQS5BKAEmgRcAqAEugSgBLkEuwSgBLoEvAS7BLoEugS9BLwEvgSrBLsEvwSgBLsEuwSrBL8EvwSqBKAEqQSgBKoEmgSgBKkEqATABJcEwQSXBMAElwTBBMIEwwSXBMIElwTDBMQEXALFBKAEoATFBMYEmgSXBFwCxARcApcExwSiBKAExwSgBMgEoATGBMgEpAS3BJ4EtAS2BMkEygTLBMwEzAS0BMoEyQTKBLQEzQTMBMsEqgS/BKsEzgSrBL4EqwTPBJwEzwSrBNAEzgTQBKsE0QScBM8EnATRBNIE0gSsBJwEtATMBNMEtQS0BNMEzATNBNQEzQTLBNQEywTKBNQE1QTUBMoEygTJBNUEyQS2BNUEtgSkBNUEpQTVBKQEsASyBLUEsQSwBLUEtQTWBLEErwSxBNYE1gTXBK0ErQSvBNYEXAKdAscEogTHBJ0CxwTIBFwCyATGBFwCxgTFBFwCXALEBNgExATDBNgEwwTCBNgEwgTBBNgEwQTABNgElATYBMAEwASoBJQEqASVBJQEugS5BLgEvQS6BLgEuATZBL0EvAS9BNkEuwS8BNkE2gS4BLcEtwSzBNoE2QTbBLsEvgS7BNsE1wTaBLMEzgS+BNsEswSuBNcE0ATOBNsErgStBNcEzwTQBNsE2wSbBM8E0QTPBJsE0gTRBJsErATSBJsEnQSsBJsE3ATdBN4E3wTgBOEE4gTfBOEE4QTjBOIE5ATiBOME4wTlBOQE4gTkBOYE5wToBOYE6ATnBOkE4gTmBOgE6ATpBOoE6QTrBOoE3wToBN4E6gTeBOgE3wTiBOgE6gTrBOwE7QTuBO8E8ATuBO0E8QTyBPAE3ATwBPIE3ATuBPAE3gTqBNwE3ATsBO4E7ATcBOoE4wThBPME4wT0BOUE9QT2BOEE9QThBOAE9gT1BPcE8wThBPYE+AT3BPkE+AT2BPcE8wT2BPoE+gT7BPME8wT8BOME4wT8BP0E/AT+BP0E/gT/BAAFAAX9BP4E/QQABQEFAQUABf8E/QQBBQIFAwUCBQQFBAUFBQMF9ATjBAMF4wQCBQMF/QQCBeME9QTgBOEE9wT1BOEE4QT5BPcE7gTsBOsE7wTuBOsE5QT0BAMFAgUBBf8EBgX+BP8EAQUGBf8EBwUIBQkFCQUKBQcFCwUKBQkFBwUMBQ0FBwUKBQwFDgUMBQoFDAUPBQ0FDwUQBQ0FEAURBQ0FEgURBRAFEwUUBRUFDgUVBRQFCgUVBQ4FFQUWBRMFFwUYBRkFFQUXBRoFGwUaBRcFFwUZBRsFFgUVBRoFKwIWBRoFKwKUAhwFMAIcBZQCHAUwApQClAIdBRwFHgUcBR0FDAUOBRIFDwUMBRIFDwUSBRAFGAUKBQsFFQUKBRcFFwUKBRgFCwUJBRsFHwULBRsFGAUfBRsFGQUYBRsFGAULBR8FKwIgBSEFFgUrAiEFKwIiBSAFIwUkBSUFJQUmBSMFIwUiBSQFOQInBSMFKAUpBSoFKgUpBSsFLAUtBS4FLgUtBSsFLwUwBTEFMQUwBTIFMQUyBTMFLwUxBTMFLAUvBTMFNAU1BTYFNQU3BTYFNgU3BTgFNwU5BToFOQU7BToFPAU6BTsFOQU8BTsFOQU9BTwFPQU+BTwFPgU6BTwFOgU+BT8FNwU6BT8FQAU/BT4FQAVBBUIFQwVCBUEFQAVCBTcFPwVABTcFQgU4BTcFOAVCBUMFQwVBBUQFRQVDBUQFRgVDBUUFRQVHBUYFRgVHBUgFSAVJBUYFSQVKBUYFSwVGBUoFSwVMBU0FTgVNBUwFRgVLBU0FTQVPBUYFTQVOBVAFUAVPBU0FTwVRBUYFUQU4BUYFRgU4BUMFOAVRBTQFNAU2BTgFMwVSBSoFUwUqBVIFUQVUBTQFUwVSBVQFLAUzBS0FKgUrBS0FLQUzBSoFVAUjBVMFUwUjBScFKgVTBSgFUwVVBSgFVQVTBVYFJwVWBVMFIgUrAhwFIgUcBR4FHgVXBSIFVwUkBSIFUAUiBU8FUAUhBSIFTwUiBVEFIgUjBVEFUQUjBVQFIQUgBSIFEwUhBVAFIQUTBRYFEwVQBRQFWAVZBTMFWgVYBTMFUgUzBVkFMwUyBVoFWwVaBTIFMgUwBVsFVAVSBVwFXAVdBVQFNAVUBV0FNQU0BV0FNQVeBTcFOQU3BV4FXgU6BTkFOgU7BTkFOwVfBTkFYAVbBTAFJQUkBR0FJgUlBR0FJAVXBR0FHQVhBSYFIwUmBWEFVwUeBR0FOQIjBWEFJwU5AmEFYQViBScFVgUnBWIFVQVWBWIFKAVVBWIFKQUoBWIFKwUpBWIFYgVgBSsFLgUrBWAFLAUuBWAFLwUsBWAFMAUvBWAFUAVOBWMFTgVMBWMFZAVjBUwFFAVQBWMFTAVLBWQFSwVKBWQFSgVJBWQFZQVkBUkFSQVIBWUFFAUNBQ4FSAVHBWUFEgUOBQ0FRwVFBWUFEQUSBQ0FRQVEBWUFRAVBBWYFQQVABWYFQAU+BWYFZwVmBT4FXwVnBT4FPgU9BV8FPQU5BV8FaAVpBWoFawVqBWkFbAVpBW0FbAVtBW4FbAVvBWkFcAVpBW8FbwVxBXAFcAVxBXIFcAVyBWsFawVpBXAFcwVqBWsFagV0BWgFcgV1BXMFcwVrBXIFdgVzBXUFcwV3BXgFcwV4BXkFeQV6BXMFagVzBXoFdAV7BWgFewV8BWgFaAV8BX0FfQVpBWgFaQV9BW0FbQV9BX4FdwV/BXgFgAV/BXcFdwWBBYAFdwWCBYEFggV3BYMFhAWDBXcFhQWGBXYFdgWHBYUFhQWIBYkFigWJBYgFiAWLBYoFiwWMBY0FjgWMBYsFhwV2BYsFjgWLBXYFjwWOBXYFdQWPBXYFcwV2BXcFdgWEBXcFhAV2BYYFiwWIBYcFiAWFBYcFbwVsBW4FjgWPBXUFiwWJBYoFkAWRBbYCpgKQBbYCpwKmArYCkQWSBbYCkwW2ApIFlAWnArYClQWUBbYCtgKWBZUFlwWVBZYFkgWYBZMFmAWZBZMFmgWTBZkFmQWbBZoFmwWcBZoFnAWdBZoFnQWeBZoFngWfBZoFoAWaBZ8FnwWhBaAFoQWiBaAFogWjBaAFpAWgBaMFowWlBaQFpQWmBaQFpgWnBaQFqAWkBacFpwWpBagFqQWqBagFqgWrBagFrAWoBasFqwWtBawFrQWuBawFrgWvBawFsAWsBa8FrwWxBbAFsQWyBbAFsgWzBbAFswW0BbAFtQWwBbQFtAW2BbUFtgW3BbUFkAW4BZEFkgWRBbkFmwWZBZgFnAWYBZIFkAWmAqcCkAW6BbgFuwWRBbgFkgW5BZwFnAWbBZgFuQWdBZwFnQW5BZ4FuQWhBZ4FngWhBZ8FpwWqBakFqwWuBa0FswWxBa8FswWyBbEFvAW9Bb4FvwW+Bb0FvQXABb8FwAXBBb8FwgW/BcEFwQX5AcIF+QHDBcIFwwXEBcIFwwX5AcQFxAXFBcIFxQXGBcIFxgXHBcIFyAXCBccFyQXHBcYFxwXJBcgFyQXKBcgFygXLBcgFywXKBcwFywXMBcgFzQXIBcwFzAXOBc0FzgXMBbsFzgXPBc0FzwXQBc0F0AXRBc0FlgXNBdEF0QW4BZYFuAW6BZYFugWXBZYFlwW6BZUFlQW6BZAFlAWVBZAFkAWnApQFuwXPBc4FzAXKBbsFxQXBBcYFxQXEBfkBxQX5AcEFvAXSBb0FwAW9BdMFxgXBBckFwQXABckFyQXABcoFwAXTBcoF1AXKBdMFygXUBbsFrwXUBdMF0AXPBbsFuwXRBdAFkQW7BdQF0QW7BbgFuQWRBdQFuQXUBasFqwXUBa4F1AWvBa4FswWvBdMF0gXTBb0F0gW0BdMF0wW0BbMFtAW3BbYF0gW3BbQF0gXVBbcF1QXSBdYF1gXXBdUFowWiBaEFoQWlBaMFpQWnBaYFqwWqBacFqwWnBbkFuQWlBaEFuQWnBaUF0gW8Bb4FvgXYBdIF1gXSBdgF2AW1BdYF1wXWBbUF1QXXBbUFtwXVBbUF2QXaBdsF3AXZBdsF2wVYBNwFWgTcBVgEWARbBFoEXgRaBFsE3QXeBd8F4AXfBeEF4AXdBd8F4gXdBeAF4gXgBeEF4wXiBeQF4wXlBeYF5QXjBeQF5AXnBeUF6AXlBecF5QXoBekF6QXoBecF6gXpBecF6wXqBecF5gXrBecF5wXsBeYF7QXmBewF5gXqBesF5gXpBeoF5gXlBekF7QXuBe8F5gXtBfAF7wXwBe0F8AXxBeYF8QXyBeYF8gXzBeYF9AXmBfMF5gX0BeMF4wX1BeIF9QXjBfQF3QXiBfYF4gX1BfYF9wX2BfUF+AXdBfYF+QX6Bd0F3QX7BfkF+wXdBfgF/AX6BfkF3gXdBfoF3wXeBeEFOAHhBd4F3gX9BTgB/QX+BTgB/gX/BTgB/wX+Bf0FAAb/Bf0F/wUABjgBAAYBBjgBAQY2ATgBAQYzATYBAAYzAQEGMwEABgIGAgYABv0FAgYDBjMB+gUCBv0F/QXeBfoF9QUEBgUG9QUFBvcFBgYHBggG9gX3BQYGBgYIBvYFCAYHBgkGCQb2BQgGCgYLBgwGCgYNBrQAtAAOBgoGswAPBg4GCwYOBg8GDgYLBgoGCwYQBgwGEAYLBg8GEQYMBhAGEQYQBg8GEgYRBg8GEQYSBhMGFAYSBg8GFAYTBhIGDwYVBhQGFgYUBhUGFwYWBhUGFQYYBhcGGQYXBhgGGQYaBhsGGgYZBhgGGwYcBh0GHgYfBiAGIAYhBh4GHQYXBhsGGwYXBhkGFwYUBhYGFwYMBhQGFwYdBgwGFAYMBhMGEQYTBgwGCgYiBg0GDAYjBiIGDAYdBiQGHQYcBiEGDAYkBiMGCgYMBiIGIQYcBh4GMwEDBiUGMwE4ATYBAwYCBiUGJgYCBvoF+gX8BSYG/AX5BSYG+QX7BSYGJwYmBvsF+wX4BScG+AX2BScGKAYnBvYF9gUJBigG9QUpBgQG7AX1BfQFBQYEBikG9AXzBewF9wUFBikG8wXyBewFBgb3BSkGKQYqBgYGBwYGBioG8gXxBewFKgYIBgcG8QXwBewF8AXvBewFBwYoBgkG7wXuBewF7gXtBewFDga0ALMADQYiBisGIgYjBisGIwYkBisGJAYdBisGHQYhBiwGIQYgBiwGLQYsBiAGIAYfBi0GHwYeBi0GHAYtBh4GLgYvBjAGMQYyBi8GMgYxBjMGLwYyBjAGNAYwBjUGMAY2BjcGNgYwBjQGLgYwBjcGLwYuBjgGLwY5BjEGOQYzBjEGNwY6BjsGNwY8BjoGNwY9BjwGPgY8Bj0GNwY/Bj0GPwY3BjYGQAZBBkIGQQZABkMGQwZEBkEGRAZDBkUGRgZHBkUGRwZGBkgGSAZJBkcGSAZKBkkGSgZIBksGTAZLBkgGRQZNBkYGTQZFBkMGRgZNBkgGQwZABk0GTQZABkIGNgY0BkIGQgY0Bk0GNAZOBk0GTQZOBk8GTwZQBk0GUAZRBk0GUgZTBlQGUwZVBlQGVgZUBlUGVwZYBlYGWAZXBlkGWQZXBloGWwZAAkICQgJDAlsGXAZdBlkGQwJcBlsGXQZMBlkGTAZYBlkGVAZWBlgGTAZdBl4GQwJdBlwGXgZfBkwGVAZYBkwGUgZUBkwGTAZgBksGUgZMBlEGTAZIBk0GUQZMBk0GXwZeBmEGTAZfBmAGYAZfBmIGXwZhBmIGXgZBAmEGQQJeBl0GQQJdBkMCYwZkBmUGZgZlBmQGZwZoBmkGaQZqBmcGawYuBjcGNwZsBmsGbQZuBm8GbwZwBm0GcQZtBnAGcgZtBjcGcQZmBmgGcQZlBmYGNwY7BnIGcwY7BjoGOwZzBnIGdAZyBnUGcgZ0BnYGdgZtBnIGcQY3Bm0GcQZoBjcGZwZsBjcGZwY3BmgGOgY8BnMGdwZzBjwGPwY2BngGNgZCBngGQQZ4BkIGeAZ5Bj8GPQY/BnkGYgZhBnoGYAZiBnoGYQZBAnoGQQJ7BnoGSwZgBnoGSwZ8BkoGSQZKBnwGfAZ9BkkGRwZJBn0GRQZHBn0GRAZFBn0GPgY9BncGPAY+BncGfgZ/BoAGgQZ/Bn4GggaDBn8GgAZ/BoMGgwaEBoAGhQaGBoAGhwaABoYGiAaFBoAGhwaGBokGiQaKBocGiwaHBooGjAaLBooGiwaMBo0GjQaHBosGjAaOBo0GjwaNBo4GjgaQBo8GkQaPBpAGkgaPBpEGkgaNBo8GkgaTBo0GkwaSBpQGkwaHBo0GhwaTBpUGlgaXBpgGgAaYBpcGhwaZBpoGhwaVBpkGgAaHBpoGmgaYBoAGgAaXBn4GmwaBBn4GnAaBBpsGfgadBpsGngafBn4GfgafBqAGfgagBqEGogabBqMGmwadBqMGogakBpsGoQadBn4GpQamBoMCgwKnBqUGgwKSBqcGhwKSBoMCkgaHApQGqAanBpIGfwaBBqkGgQacBqoGfgaXBp4GiAaABqsGhAarBoAGhQaIBqsGhgaFBqsGiQaGBqsGigasBowGjgaMBqwGrAatBo4GkAaOBq0GkQaQBq0GkgaRBq0GkgauBqgGpwaoBq4GpQanBq4GpwalBq4GpQanBq4GpgalBq4GhAaDBq8GsAavBoMGcgZzBrEGdQZyBrEGsQZ0BnUGbgZtBnYGdgayBm4GbwZuBrIGcAZvBrIGcQZwBrIGZQZxBrIGsgazBmUGYwZlBrMGZAZjBrMGZgZkBrMGaAZmBrMGaQZoBrMGagZpBrMGZwZqBrMGswa0BmcGbAZnBrQGawZsBrQGLgZrBrQGOAYuBrQGLwY4BrQGOQYvBrQGtAa1BjkGMwY5BrUGUQZQBjUGUgZRBjUGUAZPBjUGUwZSBrYGVQZTBrYGtgZWAlUGVgZVBlYCVwZWBlYCWgZXBlYCWQZaBlYCXAZZBlYCWwZcBlYCQAJbBlYCTwZOBjUGTgY0BjUGNQYwBrUGMAYyBrUGMgYzBrUGewZBAnoGVQJ6BkECQQJDAlUCQwJCAlUCVgJVAkICQgJAAlYCggZ/BrcGtwawBoIGgwaCBrAGfwapBrcGqga3BqkGqQaBBqoGqgacBqQGnAabBqQGpAaiBrgGogajBrgGowadBrgGuQa4Bp0GnQahBrkGoQagBrkGuga5BqAGoAafBroGnwaeBroGlwa6Bp4GuwaXBpYGlgaYBrsGvAa7BpgGmAaaBrwGmgaZBrwGmQaVBrwGlQaTBrwGlAa8BpMGlAaHAokCgwKmBq4GgwKJAocCiAG9Br4Gvwa+Br0GvgaEAYgBigG9BogBiAGEAYYBgwG9BooBwAa9BoMBhwGJAYgBigGIAYkBdQFsAWsBagFxAXABagHBBnEBjgFnAWgBkAGOAcIGwgaRAZABkQHCBsMGxAaOAcUGjgHEBsIGxgbHBo4ByAbFBo4BxwbIBo4BjgHJBsYGyQaOAWgBygZoAWoBywYmAcwGJgEnAcwGzQbMBicBzQbLBswGywbOBiQBJAEmAcsGJAHOBs8G0AYkAc8GJAHQBtEGJAHRBtIGJAHSBtMG1AYkAdMGJAHVBpwB1AbVBiQB1QbWBpwB1wacAdYGvQbXBtgG2AbZBr0GvQacAdcGfQGcAcAGggHABoMBwAacAb0G2ga/Br0GvwbaBtsGvga/BtwG3AbdBr4G3gbfBr0G4AbhBuIG4AbaBuEG2gbgBuMG2gbjBuQG5AblBtoG5gbbBuUG2wbmBucG5wboBtsG6QbqBusG6QbsBu0G7gbtBuwG7wbuBuwG7AboBu8G8AbsBukG8QbhBtoG2wbaBuUG2wboBuwGvQbxBtoG8Qa9Bt8GvQbZBt4G8gbzBtwG3Aa/BvIGvwbbBvIG7AbyBtsGvgZ2AXgBdgG+BncB9Aa+BvUGvgb0BncB9AZ1AXcBbAF1AW8B9AZvAXUBbgFtAcoGygZ0AW4BdAHKBnMBbQFvAfQG9QbcBvMG3Ab1Bt0GvgbdBvUG9Ab1BvMG9AbKBm0Bygb0BvIGcwHKBnAB8wbyBvQGygbyBvAG9gbKBvAG8AbyBuwGeAGFAb4GvgaFAYQB9wbRBtAG+AbQBvkG0AbPBvkGzgb6Bs8G+QbPBvoG9gb7BsoGygb7BvwG/QZoAcoGaAH9Bv4Gygb8Bv0G/wZoAf4GaAH/BgAHyQZoAQAHcAHKBmoB6wbwBukG+Qb6BgEH+gbOBgEH+QbQBvgGzQYBB84GzgbLBs0G0AYCB/cG6AbnBgMH5wbmBgMHBAcDB+YG5gblBgQH5QbkBgQH5AbjBgQHBQcEB+MG4wbgBgUHAwcGB+gG7wboBgYH4AbiBgUH7gbvBgYH7QbuBgYHBgcHB+0G6QbtBgcHBwcIB+kG6gbpBggHCQfxBt8G3wbeBgkH8QYKB+EG4gbhBgoHCgcFB+IG3gbZBgkH2QbYBgkHCwcJB9gG2AbXBgsH1wbWBgsH1gbVBgsHnQGcAX0BfQHABp0BwAaCAZ0BngGdAYIBggGDAZ4BigGeAYMBhwGKAYkBnwGIAYYBhgGEAZ8BhQGfAYQBhQF4AaABeAF2AaEBogGhAXYBdgF3AaIBdwF1AaMBdQFrAaQBawFsAaQBbAFvAaQBbQGkAW8BcwFtAW4BbgF0AXMBcwFwAaUBcAFxAaUBcQHBBqUBpgGlAcEGwQZqAaYBDAemAWoBagFoAQwHpwEMB2gBJwEmAZoBzQYnAZoBnAEmASQBDQfDBsQGwgbEBsMGkQHDBpIBkgGpAZEBkAGRAakBqQGoAZABjgGQAagBZwGOAagBqAGnAWcBaAFnAacB1QbUBgsHDgcLB9QG1AbTBg4H0wbSBg4H0gbRBg4HAgcOB9EG0Qb3BgIHxAbFBg0HDwcNB8UGxQbIBg8HyAbHBg8HxwbGBg8HEAcPB8YG/Ab7BhEH/Qb8BhEHEQcSB/0G/gb9BhIH/wb+BhIHAAf/BhIHyQYABxIHxgbJBhIHEgcQB8YG9gbwBhMH8AbrBhMHEwcRB/YG+wb2BhEHCAcTB+sG6wbqBggHFAcVBxYHFAcXBxUHFAcYBxcHFQcZBxoHGgcZB2QEGQcbB2QEGgQeBBsHLQRlBBUHLQQlBGUEJgQlBC4ELQQXBxgEFwctBBUHGQcVB2UEGQdlBBoEGwcZBxoEJQQtBC4EHAfbBdoFHQceBx8HHwcgBx0HHwchByAHHwdiBGMEYgQfB2AE2gVaBBwHWgTaBdkF2QXcBVoEYAQfBx4HYAQeBxwHWgRgBBwHYARaBF4EGAQXByIHIgcZBBgEFwcYByIHIwciBxgHGAcUByMHFAcWByMHFQcaB2QEZAQjBxUHFgcVByMHLQQYBBkELQQmBC4EJgRlBCUEHgQaBGUEZQRkBB4EGwceBGQEYQQkB2MEHwdjBCQHIQcfByQHIAchByQHHQcgByQHHgcdByQHHAceByQH2wUcByQHYwRiBGEEYgRgBGEEXwRhBGAEYAReBF8EWwRfBF4E+AL3AiUHJQcmB/gCJgcnB/gCJwcoB/gCJgclBykHKQcnByYHJwcpByoHJwcqBysHLActBy4HLwctBzAHLgctBy8HMAcxBy8HLwcxBy4HMAcyBzEHMwcyBzAHNAcnAyYDNAcyBzMHNQcyBzQHKwcsBycHNgcnBywHNgcsBy4HMgc3By4HMgc1BzgHNAcmAzUHMgcuBzEHOQc6BygHOwcoBzoHKAc8BzkHPAcoBz0HJwc9BygHLgc+BzYHJwc/B0AHJwdABz0HLgdBBz4HLgdCB0EHQwdCBy4HRAdDBy4HRQdEBy4HRgc3BzIHRgdHB0gHSQdIB0cHRwdGBzIHSgdHBzIHRwdKB0kHSwdJB0oHSgdMB0sHTQdLB0wHTAdOB00HTAc4B04HTwdNB04HOAc1B04HTgc1B08HUAc6BzkHUQc7B1AHUgdRB1AHUAc5BzwHUAc8B1IHPAc9B1IHUwdSBz0HVAdTBz0HPQdAB1QHVQdUB0AHMgc4B0wHTAdKBzIHNwdFBy4HOgdQBzsHVgdXBycHPwcnB1cHVwdVBz8HQAc/B1UHWAdWBycHWQdYBycHJwc2B1kHWgdZBzYHWwdaBzYHNgc+B1sHXAdbBz4HPgdBB1wHXQdcB0EHQQdCB10HQgdDB10HXgddB0MHQwdEB14HXwdeB0QHYAdfB0QHRAdFB2AHYQdgB0UHRQc3B2EHYgdhBzcHYwdiBzcHZAdjBzcHNwdGB2QHSAdkB0YH9wL4AigHKAdQBPcCJQf3AlAEKQclB1AEKgcpB1AEUARlByoHKwcqB2UHLAcrB2UHZQdmBywHLQcsB2YHMActB2YHZgdnBzAHMwcwB2cHNAczB2cHJwM0B2cHJgMnA2cHZwdRBCYDNQcmA1EEUQRPBzUHaAdpB2oHawdsB20HawduB18DbgdvB3AHbwdXA3EHVANVA1cDTwNyB1IDcwd0B3IHawNoA3UHdQdqA2sDbANrA2oDbANqA3UHbAN2B28Ddwd4B3YHdgd5B3cHegd7B3wHewd4A3wHfAN9B3gDfAN6A30HfQN8A34HfgedA30DfweAB34HgAd/B34DgQeCB34DggeBB4MHgweEB4IHhQODB4YDgweBB4YDiAOGA4cDhwOGA4EHhwOBB4oDgQeFB4oDhQeBB4YHhweGB4EHkQOHB4gHiQeKB4gHiweMB40HiweNB44HjQePB44HjweNB5AHkQeSB5MHlAeVB5YHageWB20HageXB2gHmAeXB2oHbQeWB5kHlgeVB5kHbQeZB24HbQeYB2oHbQeaB5gHbQduB2sHbwdUA1cDVANyB08DVANzB3IHdQdnA3MHcwdUA28HcwdvB5kHdQdzB5kHbAN1B5kHdgdsA5kHmQebB3YHeQd2B5sHewd6B3kHewd/B3gDfwd7B3kHfwd+B3wDfgN/B4EHhweBB38HnAedB38HnQecB54HnQefB38HfweIB4cHnweIB38HoAeJB6EHogegB6EHowehB6QHoQeJB6QHiAefB4kHiQefB6QHkweUB5EHkQelB5IHkAeSB6UHlAeWB5EHjweQB6UHjgePB6UHiweOB6UHjAeLB6UHpQemB4wHpweRB5YHnAeMB6YHngecB6YHlgdqB6cHnQeeB6YHnwedB6YHpgeoB58HpAefB6gHowekB6gHagdpB6cHmweQB40HkAebB5IHkgebB5kHmQeTB5IHmQeUB5MHmQeVB5QHbwduB5kHmweNB38HjQecB38HnAeNB4wHfwd8A3gDeQebB38HawNsA0AEaANrA0AEbANvA0AEQQRABG8DdQdoA0AEQAQ+BHUHZwN1Bz4EbwN2B0EEeAdBBHYHcwdnAz4EeAd3B3oHdwd5B3oHdAdzBz4Ecgd0Bz4EUgNyBz4ETwNSAz4Eegd8B0IEPgQ9BE8DVANPAz0EfAd4A0IEQwRCBHgDVQNUAz0EfQdDBHgDVwNVAz0EPQQ8BFcDcQdXAzwEegN8A30HbwdxBzwEfAN9A30HRAR9B30DcAdvBzwEfQOdA0QEbgdwBzwEnQN+B0QEXwNuBzwEfgeAB0QEawdfAzwEgAd+A0QEfgOCB0QEbAdrBzwEbQdsBzwEggeEB0QERQREBIQHPASnB20HhAeDB0UEmgdtB6cHgweFA0UEmAeaB6cHhQOGA0UElweYB6cHhgOIA0UEiAOHA0UERgRFBIcDhwOKA0YEigOFB0YEhQeGB0YEhgeHB0YEqQdGBIcHhweRA6kHkQOIB6kHaAeXB6cHaQdoB6cHoQejB6gHogehB6gHoAeiB6gHqAepB6AHiQegB6kHigeJB6kHiAeKB6kHqgeYBJYEqwesB5sEmwStB6sHrgerB60HrweuB60HsAevB60HsAexB68HsgewB60HrQezB7IHtAeyB7MHtQe0B7MHtge1B7MHswe3B7YHuAe2B7cHuQe4B7cHuge5B7cHuwe6B7cHtwe8B7sHvQepBJoEsge1B7YHtAe1B7IHtge4B7IHugexB7kHsQe6B7sHuQexB7gHsge4B7AHsAe4B7EHrwexB64HqweuB7EHsQesB6sHrAexB74HqQS+B7EHnQS+B6kEmgSpBL8HwAeWBMEHwAfBB7sHvwe7B8EHvwexB7sHsQe/B6kErAe+B5sEwge9B5oEmgS/B8IHnQSpBJwEvwfBB8IHwwfCB8EHmATDB8EHwQeWBJgEvgedBJwEnASbBL4HwAe7B7wHvAeqB8AHlgTAB6oHxAfFB8YHxgfHB8QHxQfIB8YHyAfFB8QHxwfGB8kHxAfJB8gHyAfJB8YHyQfEB8cHygfLB8wHywfNB8wHzgfMB80HzwfOB80H0AfKB8wH0QfSB9MH1AfRB9MH1QfUB9MH9wTWB9cH1gfOB88HzgfWB9gH2AfMB84H2AfZB9oH2wfaB9wH2gfZB9wH2Af3BNkH9wTYB9YH1wfWB90HzwfdB9YH1wfdB94H3gfdB98H3gfgB9cH3gffB+EH4QfiB94H4gfhB+MH5AfjB+EH4wfkB+UH5gfbB9wH8ATcBOwE7gTwBOwE5wfsBN4E3ATeBOwE5wfjB+wE7ATjB+4E7wTwBO4E6AfwBO8E8AToB+kH6QfqB/AE3ATwBOoH6gfrB9wE3gTcBOsH6wfsB+0H6wfuB+wH7gfvB+wH7QfeBOsH3gTtB+cH7QfwB+cH5wfgB+IH4AfnB/AH7AfcB/AH8AftB+wH7wfxB+wH8QfyB/MH7wf0B/EH8gfxB/QH9Af1B/IH9gf0B+8H9Af3B/UH4AfwB/cE4Af3BNcH3AfsB/gH8Qf4B+wH9wTwB9wH3AfZB/cE+QfuB+sH9gfvB+4H9gfuB/kH0wf2B/kH6wfqB/kH+Qf6B9MH0wf4B/EH8Qf2B9MH0wfSB9AH0wfcB/gH0wfQB8wHzAf7B9MH+wfcB9MH/AfcB/sHzAfYB/sH/Af7B9gH2AfaB/wH3gfiB+AH5wfiB+MH7gTjB+8E/QfcB/wH8QfzB/4H/wf2B/4H/gf2B/EH3Af9B+YH9gf/B/cH9gf3B/QH5QcACOMH7wTjBwAI6AfvBAAI6gfpB+gH+gf5B+oH0wf6B+oH6gfVB9MH5gcBCNsH2gfbBwEIWAVaBTMFMgUzBVoFWgUCCDIFVAUDCDUFBAg1BQUIMwUyBQYIBggzBQcIBwgzBQYIBwgICDMFAwgJCAgICAgKCAMICwgHCDMFCwgzBQYICwgGCAwIBwgLCAwIBwgMCAgICAgMCAoIAggNCAwIDAgGCAIIBggyBQIINQUOCDcFDgg1BQQIDwgOCAQIBAgQCA8IEAgECBEIEggRCAQIEwgSCAQIEggTCBQIEQgSCBQIFAhfBREIEwgVCBQIFQgTCAQIFQgFCBQIBAgFCBUIBQgWCBQIFggXCBQIFwgWCBgIGAgWCAUIFwgZCBQIGggUCBkIGQgbCBoIGwgcCBoIHAgdCBoIHQgeCBoIHggfCBoIHwggCBoIIQggCB8IIAgiCBoIIggjCBoIIwgkCBoIJQgaCCQIIgggCCQIJggnCCQIJAgnCCUIJwgoCCUIKAgpCCUIKAgqCCkIDQglCCkIKQgKCA0ICggMCA0IKAgnCCoIJwgmCCoIGwgZCCYIKggmCBkIKggZCAoIKQgqCAoICggYCAMIAwgYCDUFBQg1BRgIGwgdCBwIHQgbCCsIKwgeCB0IGwgmCCsIKwgfCB4IHwgrCCEIIQgrCCAIJAggCCsIJggkCCsIGQgXCBgIGAgKCBkIOQU3BQ4IDggPCF8FDwgQCF8FEAgRCF8FIwgiCCQIVAUsCAMIXgU1BTcFCQgDCCwICAgJCCwILAhZBQgINwU5BV4FOwVeBTkFMwUICFkFXwU7BTkFOQUOCF8FWQVYBTMFLQguCC8ILwgwCC0ILwgxCDAIMAgyCC0IMwgyCDAILwgzCDAILwgwCDEIMwgvCC4IMggzCC4ILggtCDIINAg1CDYINgg3CDQINQg4CDYIOQg2CDgIOgg7CDwIPQg+CHgFPQg/CD4IPgg/CEAIPwhBCDYINwg2CEEIPwg9CEEIQQg9CDcIQgg3CD0IPQhDCEIIQwg9CEQIQghDCEUIeAVECD0IeAVGCEQIRAhGCEMIRQhDCEYIQAhHCEgIRwhACEkIaAV7BX0FSgh6BWgFSghoBWwFSwhKCGwFRghKCEsISwhFCEYIRgh4BXoFTAh6BXgFTQh6BUwITghPCE0ITwh6BU0IegVPCFAIUAhoBXoFUAh7BWgFewVQCH0FfQVQCFEIUQhSCH0FUghuBX0FaAV9BW4FbgVtBWgFbAVoBW0FbQVuBWwFegVKCEYIUwhNCFQIVAhVCFMIVQhWCFMIUwhOCE0ITQhXCFgIVAhNCFgITwhZCFAIWQhPCFoITwhOCFoIWghOCFMIWQhaCFsIOwg6CFsIWwhaCFMIeAVICE0ISAh4BT4IPghACEgIXAhdCFcIVwhNCFsIVwhbCFwIUwhcCFsIXgg7CFsIOQheCFsISAhbCE0INgg5CFsINghbCEgINghICF8INghACD8IQAg2CF8IWwg6CFkIWQhgCFAIYAhRCFAITAh4BU0IYQhiCGwFSwhsBWIIYghjCEsIYwhkCEsIZAhlCEsIRQhLCGUIbAVuBWEIXwhICEcIRwhmCF8IZwhYCFcIXQhnCFcIXQhcCFYIXAhTCFYIUghhCG4FZQhCCEUIUghRCGAIYAhZCGgIWQg6CGgIPAhoCDoIXwhJCEAIaQhqCGsIaghsCGsIbQhrCGwIbQhuCG8IbghwCG8IcAhxCG8IcQhwCHIIcAhuCHMIbghtCHQIbgh0CHMIcwh0CHUIdQh2CHMIcQhyCG8IcghwCHMIcghzCG8Icwh3CG8IeAhvCHcIdwjSBXgI0gV2CHgIdgh1CHgI0gV3CHYItQV4CHUIdQh0CLUFdAh5CLUFdAhtCHkIeQjVBbUFegh5CG0IeQh6CNUF1QV6CLUFewi1BXoIegi3BXsItwV8CHsItwV6CHwIfAh9CHsIfQh+CHsIfgh/CHsIgAh7CH8IfwiBCIAIggiBCH8IgQiDCIAIhAiACIMIgwiFCIQIhQiGCIQIhgiHCIQIhwiICIQIiQiECIgIiAiKCIkIigiLCIkIiwiMCIkIjAiNCIkIjQiOCIkIjgiPCIkIkAiJCI8IjwiRCJAIkQiSCJAIkgiTCJAIoAWQCJMIkwijBaAFowWUCKAFlAiVCKAFlgigBZUIlQiXCJYIlwiYCJYIlwiZCJgImAiaCJYImgidBZYInQWbCJYInQWaCJsImwicCJYInQiWCJwInAieCJ0IngifCJ0InwigCJ0InwihCKAIoAihCJ0IoQiiCJ0IogijCJ0IpAidCKMIowiZCKQImQilCKQIpgikCKUIpQinCKYIqAimCKcIqQiqCKgIqwioCKoIrAirCK0IrQiuCKwIrgivCKwIrwiwCKwIsAixCKwIsgisCLEIsQizCLIIswi0CLIItAi1CLIItQi0CLMItQi2CLIIswi2CLUItwiyCLYItgizCLcIuAi5CLoIuwhsCGoIbAi7CG0IuwhqCGkIaQi4CLsIvAi7CLgIvAiCCLsIuwh9CHwIuwh8CG0Iggi8CL0IeghtCHwIfgh9CLsIuwh/CH4Ifwi7CIIIggiDCIEIgwiCCIUIhgiFCIIIggiHCIYIhwiCCIgIigiCCIsIjAiLCIIIiAiCCIoIjQiMCIIIggiOCI0IkQiPCL4IkgiRCL4ImQijBZMImQiUCKMFlAiZCJUIlQiZCJcImQiaCJgImQifCJoImgifCJsImwieCJwImwifCJ4InwiiCKEIowiiCJ8InwiZCKMIqQioCKcIqQirCKoIsAivCL0IsQiwCL0IvQivCK4IvQiuCK0IqQinCKsIvQitCKsIvgirCKcIvQizCLEIqwi+CL0IpwilCL4ImQiTCKUIvgilCJMItwizCL0Ivwi3CLoIuAi6CLwIugi9CLwIugi3CL0IvgiCCL0Iggi+CI4Ijgi+CI8IkwiSCL4IaQjACMEIwghpCMEIaQjCCLgIcwh2CHcIwwjECMUIxAjDCGUAxAjGCMUIZgBlAMMIxAhlAGYAwwhjAGYAxgjECGgAZgBoAMQIxgjHCMUIYwBpAGYAxwjICMUIaABmAGkAyQjFCMgIyAjKCMkIywhoAGkAaQBuAMsIygjMCMkIbwDLCG4AzAjNCMkIbgDOCG8AzQjPCMkIzwjQCMkI0QhvAM4IVADRCM4I0AjSCMkIzgjTCFQA0wjOCFQAyQjSCNQI1AjVCMkI0gjQCNQIzwjUCNAI1AjPCM0I1gjNCMwIygjWCMwIxwjGCGgAxwhoANYI1ghoAMsIwgBUAM4IzggQAcIAwgAQAdcI2AjXCBAB2QjaCNsI1AjZCNUI2QjUCNoI2AjbCNoI2AjaCNQIzQjWCNQIyAjWCMoIxwjWCMgIbwDWCMsIbwDRCNYI1AjWCNcI1wjYCNQIwgDXCFQAVADWCNEI1ghUANcIJwAhANwI3QjcCCEA3AjdCCEAIQDuANwIFgHcCO4A7gDeCBYB3wgWAd4I4AjfCN4I4QjgCOII3gjiCOAI4wjhCOII4wjiCOQI4gjlCOQI5gjkCOUIJwDnCOUI5QjnCOYI5wjoCOYI6AjpCOYILQDmCOkI5ggtAL0BLQDqCL0B3Ai9AeoI6ggtAOkI6ggnANwI6gjpCOgIJwDoCOcIJwDqCOgIJwDuACEAJwDlCOIIJwDiCN4IJwDeCO4A6wjsCO0I7AjuCO0I7gjvCO0I8AjrCO0I7wjxCO0I8gjwCO0I8wjyCO0I8Qj0CO0I9QjtCPQI9gjzCO0I7QgVAfYI9wj2CBUB9Aj4CPUI+Qj3CBUB+Aj6CPUIzQD5CBUB+gj7CPUIFQHoAM0A+wj8CPUI/Aj9CPUIyQD+COgAyADJAOgA6AAUAcgA/wj1CP0I/QgACf8IAAkBCf8IAgnIABQBAQkDCf8IBAkCCRQBAwkFCf8IBgkECRQBBQkHCf8IFAEICQYJBwkJCf8IxwAGCQgJCQkKCf8ICwnHAAgJCgkMCf8IDAkNCf8IDgkLCQgJDQkPCf8IEAn/CA8JDwkRCRAJEgkOCQgJEQkTCRAJEwkUCRAJFAkVCRAJFQkWCRAJ+AAQCRYJFgkXCfgAFwkYCfgAHQH4ABkJGQkPAR0BDwEaCR0BGwn4ABgJGgkNAR0BHAEdAQ0B+AAbCRkJDQH0ABwB9AAcCRwBHAkdCRwBHQkeCRwBHwkcAR4JHgnzAB8JHgkgCfMA8wAhCR8JIgkfCSEJ8wAjCSEJIgkhCSMJIAkeCR0JHQkcCSAJGgkPARkJGwkYCRcJGQkbCRoJEwkWCRUJEwkVCRQJFgkTCREJDQkRCQ8JBwkKCQkJ/Aj7CPoI7wj4CPQI9AjxCO8I7wjuCPII7AjyCO4I7AjrCPAI8gjsCPAI7wjzCPYI8gjzCO8IAgkECSQJBAkGCSQJJQkGCccAJAkGCSUJJQnHAAsJDgkmCQsJJQkLCSYJDgknCSYJDgkSCScJKAknCRIJEgkpCSgJJwkoCSYJJQkmCSgJKgkoCSkJKgkrCSgJKQksCSoJLQkqCSwJKgktCS4JLwkwCTEJLwkxCS0JLQkyCS8JMwkvCTIJNAkzCTIJMgk1CTQJNgk0CTUJNwk2CTUJNQk4CTcJOQk3CTgJOQk6CTcJOwk5CTgJIAk8CTsJOwk9CSAJPgkgCT0JIgk+CT0JIgkjCT4J8wA+CSMJ8wAgCT4JPAkgCT8JPwk7CTwJPwk5CTsJOQk/CToJOgk/CUAJQAk3CToJQQk2CTcJNwlACUEJQQk0CTYJMwk0CUEJLwkzCUEJQQlCCS8JIAkcCfQAFwkWCRsJQwn0AA0B9ABDCSAJGgkbCQ0BGwlDCQ0BQAk/CUEJQwlBCT8JMAkvCUIJQglECTAJLQkxCTAJMAkuCS0JLgkwCUQJQQlECUIJQQlDCUQJPwkgCUMJLgkrCSoJKwkuCUQJKwklCSgJRAklCSsJJQlECSQJRAlDCSQJJAlDCRsJFgkNCRsJAwlFCRsJGwlFCSQJyQAkCUUJJAnIAAIJzQBFCfkI9wj5CEUJ6ABFCc0A7wj2CPcI/QgBCQAJRQkBCf0IAwkBCUUJBwkFCQMJCgkHCQwJDQkMCQcJGwkNCQcJGwkHCQMJyQBFCf4IJAnJAMgA6AD+CEUJ9wj4CO8I/AhFCf0I/Aj6CEUJ+gj3CEUJ+gj4CPcIEQkNCRYJRgnPB0cJSAlJCUoJ0QfUB0sJSAnUB9UHTAlLCdQHTAlNCUsJywfKB04JTAlOCcoHTglMCc8H3QfPB0YJTwlHCVAJSglRCUgJ1AdICVEJUQlMCdQHUQlQCUwJzwdQCUcJUAnPB0wJUglTCVQJVQlSCVQJUwlWCVQJVwlVCVQJWAlXCVQJ0wRZCQQCWglbCVwJWwldCVYJ0wQEAl4JWQlcCQQCXgkEAlwJXglfCWAJYQlfCV4JXwlhCWAJYQliCWAJYgljCWQJYwllCWQJZAllCWMJZQlkCWYJZQlmCWQJZwlkCWYJZgloCWcJaAlpCWcJaQlqCWcJaglrCWcJVAlnCWsJawlYCVQJWAlrCVcJUglVCVMJUwlVCVcJVwlWCVMJVglrCVsJVglXCWsJawlqCVsJWwlqCWkJYQlbCWkJaAlhCWkJYglkCWMJYglmCWQJZgliCWEJaAlmCWEJYQleCVsJXAlbCV4JNQhsCTQIbQluCTgIaAhvCXAJaAhxCW8JcglwCW8JbwlzCXIJcglzCXQJbwl1CXMJdgl1CW8JNwhCCHcJeAk3CGwJNwh5CWwJNwh3CXkJdwl6CXkJegl3CW4JbAl5CXoJNAhsCXoJNQg0CHoJegltCTUIbgltCXoJXghuCXcJdwk7CF4IOwh3CTwIewk8CHcJdwlxCXsJdwlvCXEJdglvCXcJfAl9CX4Jfgl/CXwJfQmACX4JfAmBCX0JgAmCCX4JggmDCX4JhAl+CYMJgwmFCYQJhgl8CX8JfwmxAoYJhQmHCYQJiAmGCbECiQmICbEChAmKCYsJigmMCYsJjQmJCbECjAmOCYsJjgmPCYsJjwmQCYsJkAmRCZIJkQmTCZIJlAmSCZMJkwmVCZQJlgmUCZUJlQmTCZQJlQmUCZcJlwmWCZUJmAmXCZQJlAmTCZgJkgmYCZMJkQmSCZMJmQmSCZEJkQmQCZkJjwmZCZAJigmOCYwJmgmKCYQJhAmHCZoJhwmFCZoJmgmFCZsJhQmDCZsJfQmCCYAJfAmcCYEJfQmBCZwJnAl8CYYJnAmGCYgJnQmeCZ8JjQmICYkJmwmcCYgJfQmcCYIJgwmCCZwJnAmbCYMJigmPCY4JmQmgCZIJmAmSCaAJmQmhCaAJlwmYCaAJlwmgCaEJlgmXCaIJoQmiCZcJlgmiCaMJogmkCaMJoQmkCaIJpAmlCaMJpQmmCaMJoQmlCaQJoQmmCaUJpgmhCacJpgmoCaMJqAmmCacJqQmjCagJqAmqCakJqgmrCakJqgmsCasJqQmtCQgFqwmtCakJCAWuAq4JrwmuCa4CCAWvCa4CrwkIBbAJsQmwCbIJsgmdCbMJnQmyCbQJngmdCYoJnQm0CYoJsAkIBbIJtAmyCQgFtQmKCbQJjQmeCYoJjQmbCYgJmwmNCZoJmgmNCYoJjwmKCZkJqwm0CQgFqwkIBa0JtQm0CawJtAmrCawJoQmZCbYJoQm3CacJtwmhCbYJuAmnCbcJtQmnCbgJpwm1CagJqgmoCbUJrAmqCbUJtwm1CbgJmQm3CbYJmQm1CbcJmQmKCbUJuQm6CbsJvAm9Cb4Jugm8CbsJvwnACb0JwQm5CcIJwwnACb8JvQnACb4JvgnECbwJwwnBCcAJuQnFCcIJuQm7CcUJwQnCCcAJuwnGCcUJuwm8CcYJvAnECcYJxQnHCcIJxQnGCccJwAnICb4JxAm+CckJvgnICcoJwgnHCcsJvgnKCckJwAnCCcwJwgnLCc0JxAnOCcYJxAnJCc4JwAnMCcgJwgnNCcwJyAnMCcoJxwnGCc8JxwnPCcsJxgnOCc8JygnQCckJzwnOCdEJyQnQCc4JzAnNCdIJywnTCc0JywnPCdMJzgnQCdEJzwnUCdMJzwnRCdQJ0AnVCdEJygnWCdAJzAnSCcoJ0QnVCdQJ0AnWCdUJygnSCdYJzQnTCdIJuQnBCcMJuQm8CboJuQm9CbwJuQm/Cb0JuQnDCb8J0gnTCdQJ0gnUCdUJ0gnVCdYJ1wnYCdkJ2gnXCdkJ2wncCd0J2gnZCd4J2wndCdoJ3wnbCdoJ4AnfCdoJ4QngCdoJ4QnaCd4J4gnhCd4J4wniCd4J5AnlCeYJ5wnoCekJ5AnmCeoJ5wnpCesJ7AnkCeoJ6gnnCesJ6gnrCe0J6gntCe4J6gnuCe8J7AnqCe8J7AnvCfAJ3gnZCewJ2QnkCewJ2QnYCeQJ2AnlCeQJ2AnXCeUJ1wnmCeUJ1wnaCeYJ2gnqCeYJ2gndCeoJ3QnnCeoJ3QnoCecJ3QnxCegJ3QncCfEJ8QncCegJ3AnpCegJ3AnbCekJ2wnrCekJ2wnyCesJ2wnfCfIJ8gntCesJ3wntCfIJ3wngCe0J4AnuCe0J4AnhCe4J4QniCe4J4gnvCe4J4gnjCe8J4wnwCe8J4wneCfAJ3gnsCfAJ8wn0CfUJ9gn3CfgJ+Qn6CfYJ9Qn7CfkJ+Qn2CfgJ8wn1CfkJ/AnzCfkJ/Qn8CfkJ/Qn5CfgJ/gn9CfgJ/wn+CfgJAAoBCgIKAwoECgUKBgoACgIKAgoDCgUKAgoFCgcKAgoHCggKBgoCCggKBgoICgkKBgoJCgoK+An3CQsK9wkGCgsK9wkACgYK9wn2CQAK9gkMCgAKDAoBCgAK9gn6CQwK+gkBCgwK+gn5CQEK+QkCCgEK+QkNCgIK+Qn7CQ0KDQr7CQIK+wkOCgIKDgoDCgIK+wn1CQ4K9QkDCg4K9Qn0CQMK9AkECgMK9AnzCQQK8wkPCgQKDwoFCgQK8wn8CQ8K/AkFCg8K/AkHCgUK/An9CQcK/QkICgcK/Qn+CQgK/gkJCggK/gn/CQkK/wkKCgkK/wn4CQoK+AkLCgoKCwoGCgoKEAoRChIKEAoSChMKFAoVChYKFwoYChQKGQoaChcKEAoTChkKFwoUChYKGQoXChYKGQoWChAKGwocCh0KHgobCh0KHwogCiEKIgojCiQKJQofCiEKIQomCicKJwoiCiQKJQohCicKJQonCiQKKAolCiQKJAoeCh0KHQooCiQKEgoRChsKEQocChsKEAopChEKEQopChwKKQodChwKKQoQCh0KHQoQCigKEAoqCigKKgolCigKEAoWCioKKgoWCiUKFgorCiUKKwofCiUKFgosCisKKwosCh8KLAogCh8KLAoVCiAKFgoVCiwKFQotCiAKLQohCiAKFQoUCi0KFAohCi0KFAomCiEKFAoYCiYKGAouCiYKGAoXCi4KLgonCiYKLgoXCicKFwoiCicKFwoaCiIKGgojCiIKGgokCiMKGgoZCiQKGQoTCiQKEwoeCiQKEwoSCh4KEgobCh4KLwowCjEKMQoyCi8KMwo0CjUKNQo2CjMKLwoyCjUKMgo2CjUKMQozCjIKMgozCjYKMQowCjMKMAo0CjMKMAovCjQKLwo1CjQKNwo4CjkKOQo6CjcKOwo8Cj0KPQo+CjsKNwo6Cj0KOgo+Cj0KOgo5Cj4KOQo7Cj4KOQo4CjsKOAo8CjsKOAo3CjwKNwo9CjwKPwpACkEKQQpCCj8KQwpECkUKRQpGCkMKPwpCCkUKQgpGCkUKQgpBCkYKQQpDCkYKQQpACkMKQApECkMKQAo/CkQKPwpFCkQKRwpICkkKSQpKCkcKSwpMCk0KTQpOCksKRwpKCk0KSgpOCk0KSgpJCk4KSQpLCk4KSQpICksKSApMCksKSApHCkwKRwpNCkwKTwpQClEKUQpSCk8KUwpUClUKVQpWClMKTwpSClUKUgpWClUKUgpRClYKUQpTClYKUQpQClMKUApUClMKUApPClQKTwpVClQKVwpYClkKWgpZClgKWwpcCl0KXgpdClwKWgpYCl0KXgpaCl0KXApZCloKXApaCl4KVwpZClwKWwpXClwKXQpYClcKXQpXClsKXwpgCmEKYgphCmAKYwpkCmUKZgplCmQKZgpiCmAKZgpgCmUKYQpiCmYKZAphCmYKXwphCmQKYwpfCmQKYApfCmMKZQpgCmMKZwpoCmkKagppCmgKawpsCm0KbgptCmwKagpoCm0KbgpqCm0KaQpqCm4KbAppCm4KZwppCmwKawpnCmwKaApnCmsKbQpoCmsKbwpwCnEKcgpzCm8KbwpxCnIKdAp1CnYKdgp3CngKeAp0CnYKbwpzCnYKcwp3CnYKcgp5CnMKcwp5CncKeQp4CncKcgpxCnkKcQp0CnkKeQp0CngKcQpwCnQKcAp1CnQKcApvCnUKbwp2CnUKegp7CnwKfQp+CnoKegp8Cn0KfwqACoEKgQqCCoMKgwp/CoEKegp+CoEKfgqCCoEKfQqECn4KfgqECoIKhAqDCoIKfQp8CoQKfAp/CoQKhAp/CoMKfAp7Cn8KewqACn8Kewp6CoAKegqBCoAKhQqGCocKiAqJCoUKhQqHCogKigqLCowKjAqNCo4KjgqKCowKhQqJCowKiQqNCowKiAqPCokKiQqPCo0KjwqOCo0KiAqHCo8KhwqKCo8KjwqKCo4KhwqGCooKhgqLCooKhgqFCosKhQqMCosKkAqRCpIKkwqUCpAKkAqSCpMKlQqWCpcKlwqYCpkKmQqVCpcKkAqUCpcKlAqYCpcKkwqaCpQKlAqaCpgKmgqZCpgKkwqSCpoKkgqVCpoKmgqVCpkKkgqRCpUKkQqWCpUKkQqQCpYKkAqXCpYKmwqcCp0KngqfCpsKmwqdCp4KoAqhCqIKogqjCqQKpAqgCqIKmwqfCqIKnwqjCqIKngqlCp8KnwqlCqMKpQqkCqMKngqdCqUKnQqgCqUKpQqgCqQKnQqcCqAKnAqhCqAKnAqbCqEKmwqiCqEKpgqnCqgKqQqqCqYKpgqoCqkKqwqsCq0KrQquCq8KrwqrCq0KpgqqCq0KqgquCq0KqQqwCqoKqgqwCq4KsAqvCq4KqQqoCrAKqAqrCrAKsAqrCq8KqAqnCqsKpwqsCqsKpwqmCqwKpgqtCqwKsQqyCrMKtAq1CrEKsQqzCrQKtgq3CrgKuAq5CroKugq2CrgKsQq1CrgKtQq5CrgKtAq7CrUKtQq7CrkKuwq6CrkKtAqzCrsKswq2CrsKuwq2CroKswqyCrYKsgq3CrYKsgqxCrcKsQq4CrcKvAq9Cr4Kvgq/CrwKwArBCsIKwgrDCsAKvAq/CsIKvwrDCsIKvwq+CsMKvgrACsMKvgq9CsAKvQrBCsAKvQq8CsEKvArCCsEKxArFCsYKxwrECsYKyArJCsoKyArKCssKyArLCswKxgrFCs0KzQrFCs4KxQrJCs4KzgrJCsgKxArPCsUKxQrPCskKzwrKCskKzwrQCsoKxArRCs8K0ArLCsoKxArHCtEKzwrRCtAK0QrSCtAK0ArSCssK0QrTCtIK0QrHCtMK0grMCssK0wrMCtIKxwrUCtMK0wrUCswKxwrVCtQKxwrGCtUK1ArWCswK1ArVCtYK1grICswKxgrNCtUK1QrNCtYKzQrOCtYK1grOCsgK1wrYCtkK1wrZCtoK2QrYCtsK2grcCt0K2grbCtwK2grZCtsK2wrYCt4K2ArfCt4K2ArgCuEK3QriCuAK3QrcCuIK2wreCtwK3grfCtwK3wrhCuMK3wrYCuEK3wrjCtwK4wrhCuQK4wrkCtwK4ArlCuEK3ArhCuYK3ArkCuEK4AriCuUK4grcCuYK4QrnCuYK5wrhCugK4QrpCugK5wroCuYK6ArpCuoK5groCuoK6grpCusK4QrlCukK4grmCuUK6grrCuYK6wrpCuwK6wrsCuYK7ArpCu0K5gruCuUK5grsCu8K7ArtCu8K7QrpCvAK5QrxCukK7QrwCu8K8ArpCvIK5QruCvEK8AryCu8K8grpCvMK6Qr0CvMK5grvCu4K7wryCvMK8wr0CvUK8wr1Cu8K9Qr0CvYK7wr3Cu4K9Qr2Cu8K9gr0CvgK6QrxCvQK7wr4CvcK7wr2CvgK+Ar0CvkK+Ar5CvcK+Qr0CvoK9ArxCvsK9wr8Cu4K+Qr6CvcK+gr0Cv0K9wr9CvwK9wr6Cv0K/Qr0Cv4K/Qr+CvwK/gr0Cv8K7goAC/EK7gr8CgAL/gr/CvwK/wr0CgEL9AoCCwEL9Ar7CgIL8QoAC/sK/woBC/wKAQsCC/wK4ArYCtcK4AraCt0K4ArXCtoK+woAC/wK+wr8CgILAwsECwULBgsHCwMLCAsJCwYLAwsFCwgLCAsGCwMLCgsLCwwLDAsNCw4LDgsPCxALEAsKCwwLDAsOCxALAwsHCwwLBwsNCwwLBwsGCw0LBgsOCw0LBgsJCw4LCQsPCw4LCQsICw8LCAsQCw8LCAsFCxALBQsKCxALBQsECwoLBAsLCwoLBAsDCwsLAwsMCwsLEQsSCxMLFAsVCxELFgsXCxQLEQsTCxYLFgsUCxELGAsZCxoLGgsbCxwLHAsdCx4LHgsYCxoLGgscCx4LEQsVCxoLFQsbCxoLFQsUCxsLFAscCxsLFAsXCxwLFwsdCxwLFwsWCx0LFgseCx0LFgsTCx4LEwsYCx4LEwsSCxgLEgsZCxgLEgsRCxkLEQsaCxkLHwsgCyELIQsiCx8LIwskCyULJQsmCyMLHwsiCyULIgsmCyULIgshCyYLIQsjCyYLIQsgCyMLIAskCyMLIAsfCyQLHwslCyQLJwsoCykLKQsqCycLKwssCy0LLQsuCysLJwsqCy0LKgsuCy0LKgspCy4LKQsrCy4LKQsoCysLKAssCysLKAsnCywLJwstCywLLwswCzELMAsyCzELMQsyCzMLMgs0CzMLMws0CzULNAs2CzULNQs2CzcLNgs4CzcLNws4CzkLOAs6CzkLOQs6CzsLOgs8CzsLOws8Cz0LPAs+Cz0LPQs+Cz8LPgtACz8LPwtAC0ELQAtCC0ELQQtCC0MLQgtEC0MLQwtEC0ULRAtGC0ULRQtGC0cLRgtIC0cLRwtIC0kLSAtKC0kLSQtKC0sLSgtMC0sLSwtMC00LTAtOC00LTQtOC08LTgtQC08LTwtQC1ELUAtSC1ELUQtSC1MLUgtUC1MLVQtWC1cLVgtYC1kLWAtaC1sLWgtcC10LXAteC18LXgtgC2ELYAtiC2MLYgtkC2ULZAtmC2cLZgtoC2kLaAtqC2sLagtsC20LbAtuC28LbgtwC3ELcAtyC3MLcgt0C3ULdAt2C3cLdgt4C3kLegt7C3wLfQt6C34Lfwt9C4ALgQt/C4ILgwuBC4QLhQuDC4YLhwuFC4gLiQuHC4oLiwuJC4wLjQuLC44LjwuNC5ALkQuPC5ILkwuRC5QLlQuTC5YLlwuVC5gLmQuXC5oLmwuZC5wLnQubC54LnwugC6ELoAuiC6ELoQuiC6MLogukC6MLowukC6ULpAumC6ULpQumC6cLpguoC6cLpwuoC6kLqAuqC6kLqQuqC6sLqgusC6sLqwusC60LrAuuC60LrQuuC68LrguwC68LrwuwC7ELsAuyC7ELsQuyC7MLsgu0C7MLswu0C7ULtAu2C7ULtQu2C7cLtgu4C7cLtwu4C7kLuAu6C7kLuQu6C7sLugu8C7sLuwu8C70LvAu+C70LvQu+C78LvgvAC78LvwvAC8ELwAvCC8ELwQvCC8MLwgvEC8MLxQvGC8cLxgvIC8kLyAvKC8sLygvMC80LzAvOC88LzgvQC9EL0AvSC9ML0gvUC9UL1AvWC9cL1gvYC9kL2AvaC9sL2gvcC90L3AveC98L3gvgC+EL4AviC+ML4gvkC+UL5AvmC+cL5gvoC+kL6gvrC+wL7QvqC+4L7wvtC/AL8QvvC/IL8wvxC/QL9QvzC/YL9wv1C/gL+Qv3C/oL+wv5C/wL/Qv7C/4L/wv9CwAMAQz/CwIMAwwBDAQMBQwDDAYMBwwFDAgMCQwHDAoMCwwJDAwMDQwLDA4MDwwQDBEMEAwSDBEMEQwSDBMMEgwUDBMMEwwUDBUMFAwWDBUMFQwWDBcMFgwYDBcMFwwYDBkMGAwaDBkMGQwaDBsMGgwcDBsMGwwcDB0MHAweDB0MHQweDB8MHgwgDB8MHwwgDCEMIAwiDCEMIQwiDCMMIgwkDCMMIwwkDCUMJAwmDCUMJQwmDCcMJgwoDCcMJwwoDCkMKAwqDCkMKQwqDCsMKgwsDCsMKwwsDC0MLAwuDC0MLQwuDC8MLgwwDC8MLwwwDDEMMAwyDDEMMQwyDDMMMgw0DDMMNQw2DDcMNgw4DDkMOAw6DDsMOgw8DD0MPAw+DD8MPgxADEEMQAxCDEMMQgxEDEUMRAxGDEcMRgxIDEkMSAxKDEsMSgxMDE0MTAxODE8MTgxQDFEMUAxSDFMMUgxUDFUMVAxWDFcMVgxYDFkMWgxbDFwMXQxaDF4MXwxdDGAMYQxfDGIMYwxhDGQMZQxjDGYMZwxlDGgMaQxnDGoMawxpDGwMbQxrDG4MbwxtDHAMcQxvDHIMcwxxDHQMdQxzDHYMdwx1DHgMeQx3DHoMewx5DHwMfQx7DH4MfwyADIEMgAyCDIEMgQyCDIMMggyEDIMMgwyEDIUMhAyGDIUMhQyGDIcMhgyIDIcMhwyIDIkMiAyKDIkMiQyKDIsMigyMDIsMiwyMDI0MjAyODI0MjQyODI8MjgyQDI8MjwyQDJEMkAySDJEMkQySDJMMkgyUDJMMkwyUDJUMlAyWDJUMlQyWDJcMlgyYDJcMlwyYDJkMmAyaDJkMmQyaDJsMmgycDJsMmwycDJ0MnAyeDJ0MnQyeDJ8MngygDJ8MnwygDKEMoAyiDKEMoQyiDKMMogykDKMMpQymDKcMpgyoDKkMqAyqDKsMqgysDK0MrAyuDK8MrgywDLEMsAyyDLMMsgy0DLUMtAy2DLcMtgy4DLkMuAy6DLsMugy8DL0MvAy+DL8MvgzADMEMwAzCDMMMwgzEDMUMxAzGDMcMxgzIDMkMygzLDMwMzQzKDM4MzwzNDNAM0QzPDNIM0wzRDNQM1QzTDNYM1wzVDNgM2QzXDNoM2wzZDNwM3QzbDN4M3wzdDOAM4QzfDOIM4wzhDOQM5QzjDOYM5wzlDOgM6QznDOoM6wzpDOwM7QzrDO4M"};var Hs;function kd(){if(Hs)return Hs;let n=i=>Uint8Array.from(atob(i),s=>s.charCodeAt(0)).buffer,e=new Int16Array(n(Su.p)),t=new Float32Array(e.length);for(let i=0;i<t.length;i++)t[i]=e[i]/32767*Su.e;for(let i=0;i<t.length;i+=3)t[i+1]-=.46,t[i+2]+=-.086;return Hs=new gt,Hs.setAttribute("position",new dt(t,3)),Hs.setIndex(new dt(new Uint16Array(n(Su.i)),1)),Hs.computeVertexNormals(),Hs.computeBoundingSphere(),Hs}function G0(){let n=kd(),e=new fn,t=new It({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{c:{value:new _e(.35,.85,1.2)},a:{value:1}},vertexShader:"varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=pow(1.-abs(dot(n,normalize(p.xyz))),1.6);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float f;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c*(.40+1.7*f),(.13+.60*f)*a);}"}),i=new lt(n,new ws({colorWrite:!1})),s=new lt(n,t);return i.renderOrder=43,i.material.transparent=!0,s.renderOrder=44,e.add(i,s),{root:e,mat:t,color(r){t.uniforms.c.value.set(r).multiplyScalar(1.25)}}}var yi=()=>new H,kt=Math.random;function mw(){let n=9,e=()=>(n=n*16807%2147483647)/2147483647,t=128;return Qn(t*2,t*2,(i,s,r)=>{let a=i.createImageData(s,r),o=Array.from({length:4096},e),l=(c,u)=>{let d=Math.floor(c),h=Math.floor(u),m=c-d,A=u-h,x=m*m*(3-2*m),p=A*A*(3-2*A),f=(v,_)=>o[(v&63)+(_&63)*64];return(f(d,h)*(1-x)+f(d+1,h)*x)*(1-p)+(f(d,h+1)*(1-x)+f(d+1,h+1)*x)*p};for(let c=0;c<4;c++)for(let u=0;u<t;u++)for(let d=0;d<t;d++){let h=(d+.5)/t-.5,m=(u+.5)/t-.5,A=Math.hypot(h,m),x=l(h*6+c*13+20,m*6+20)*.5+l(h*13+c*7+20,m*13+30)*.3+l(h*27+40,m*27+c*11+20)*.2,p=Math.max(0,Math.min(1,(.47-A-(x-.5)*.34)/.3))*Math.max(0,Math.min(1,(.485-A)/.12)),f=(((c>>1)*t+u)*s+(c&1)*t+d)*4,v=255*Math.min(1,.62+.5*x-m*.42);a.data[f]=a.data[f+1]=a.data[f+2]=v,a.data[f+3]=255*p*p*(3-2*p)}i.putImageData(a,0,0)},{srgb:!1,rep:!1,aniso:1})}function k0(n){let t=new Float32Array(900),i=new Float32Array(300*4),s=new Float32Array(300*3),r=Array.from({length:300},()=>({v:0,vida:1,p:yi(),d:yi(),s0:1,s1:3,a:.5,r:0,g:0})),a=sa,o=(J,Y)=>new dt(J,Y).setUsage(a),l=new En(yi(),1e9),c=0,u=0,d=new gt;d.setAttribute("position",o(t,3)),d.setAttribute("dat",o(i,4)),d.setAttribute("col",o(s,3)),d.boundingSphere=l;let h=new It({transparent:!0,depthWrite:!1,uniforms:{t:{value:mw()},luz:{value:1},alto:{value:800},tope:{value:512}},vertexShader:"attribute vec4 dat;attribute vec3 col;varying vec4 k;varying vec2 q;varying vec3 c;uniform float alto,tope,luz;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float a=dat.y*smoothstep(1.4,5.,-p.z);k=vec4(sin(dat.z),cos(dat.z),a,0.);q=vec2(mod(dat.w,2.),floor(dat.w*.5));c=col*luz;gl_Position=a<.004?vec4(2.,2.,2.,1.):projectionMatrix*p;gl_PointSize=min(tope,dat.x*alto*projectionMatrix[1][1]/-p.z);}",fragmentShader:"uniform sampler2D t;varying vec4 k;varying vec2 q;varying vec3 c;void main(){vec2 u=gl_PointCoord-.5;u=mat2(k.y,k.x,-k.x,k.y)*u;if(max(abs(u.x),abs(u.y))>.5)discard;vec4 x=texture2D(t,(u+.5+q)*.5);gl_FragColor=vec4(c*x.rgb,x.a*k.z);}"}),m=new Xa(d,h);m.renderOrder=50,m.frustumCulled=!1,n.add(m);let A=(J,Y,ae,Z,se,ye,re)=>{let Ne=r[c];Ne.p.copy(J),Ne.d.copy(Y),Ne.s0=ae,Ne.s1=Z,Ne.vida=Ne.v=se,Ne.a=ye,Ne.r=kt()*6.3,Ne.g=(kt()-.5)*1.4,s[c*3]=re[0],s[c*3+1]=re[1],s[c*3+2]=re[2],i[c*4+3]=Math.floor(kt()*4),c=(c+1)%300,u=1},x=220,p=new Float32Array(x*6),f=new Float32Array(x*6),v=Array.from({length:x},()=>({v:0,vida:1,p:yi(),d:yi()})),_=0,w=0,C=new gt;C.setAttribute("position",o(p,3)),C.setAttribute("color",o(f,3)),C.boundingSphere=l;let y=new Ka(C,new ea({vertexColors:!0,transparent:!0,blending:Ai,depthWrite:!1,toneMapped:!1}));y.frustumCulled=!1,y.renderOrder=51,n.add(y);let g=420,M=new Float32Array(g*48),T=new Float32Array(g*16),B=new Uint32Array(g*24),D=[0,1,2,3].map(J=>({n:0,on:0,a:yi(),b:yi(),f:0,base:J*g}));for(let J=0;J<g*4;J++)B.set([J*4,J*4+1,J*4+2,J*4+1,J*4+3,J*4+2],J*6);let U=new gt,b=o(M,3),I=o(T,1);U.setAttribute("position",b),U.setAttribute("al",I),U.setIndex(new dt(B,1)),U.boundingSphere=l;let N=new lt(U,new It({transparent:!0,depthWrite:!1,side:Yt,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.010,.010,.013,a);}"}));N.frustumCulled=!1,N.renderOrder=42,n.add(N);let F=yi(),P=yi(),k=yi(),L=yi(),V=[.82,.81,.8],ee=[.86,.62,.45],ie=0,Me=1;return I.onUpload(()=>{Me=0}),{tema(J){h.uniforms.luz.value=J.faros?.3:1,ee=J.polvo.map(Y=>Y*Y)},limpia(){for(let J of r)J.v=0;for(let J of v)J.v=0;u=w=1,ie&&(T.fill(0),I.clearUpdateRanges(),I.needsUpdate=!0,Me=1,ie=0);for(let J of D)J.on=0},marca(J,Y,ae,Z,se,ye){let re=D[J];if(se<.05){re.on=0;return}k.copy(Y).addScaledVector(Z,ye).addScaledVector(ae,.02),L.copy(Y).addScaledVector(Z,-ye).addScaledVector(ae,.02);let Ne=re.a.distanceToSquared(k);if(!re.on||Ne>60){re.on=1,re.a.copy(k),re.b.copy(L),re.f=se;return}if(Ne<.5)return;let Fe=(re.base+re.n)*4;re.n=(re.n+1)%g,re.a.toArray(M,Fe*3),re.b.toArray(M,Fe*3+3),k.toArray(M,Fe*3+6),L.toArray(M,Fe*3+9),T[Fe]=T[Fe+1]=re.f*.62,T[Fe+2]=T[Fe+3]=se*.62,re.a.copy(k),re.b.copy(L),re.f=se,b.addUpdateRange(Fe*3,12),Me||I.addUpdateRange(Fe,4),b.needsUpdate=I.needsUpdate=!0,ie=1},humo(J,Y,ae,Z,se){F.copy(Y).multiplyScalar(.16+kt()*.12).addScaledVector(ae,.8+kt()*1.6),F.x+=(kt()-.5)*2.2,F.z+=(kt()-.5)*2.2,A(P.copy(J).addScaledVector(ae,.18),F,.5+kt()*.35,2.6+kt()*2.4*Z,.55+kt()*.7,.34*Z,se?ee:V)},golpe(J,Y,ae,Z){for(let se=0;se<12*Z;se++)F.set(kt()-.5,kt()*.25,kt()-.5).multiplyScalar(9*Z).addScaledVector(ae,.25+kt()*.2).addScaledVector(Y,1),A(J,F,.5,2.4+2*Z,.5+kt()*.5,.3,ee)},chispa(J,Y,ae,Z){let se=Math.ceil(9*Z);w=1;for(let ye=0;ye<se;ye++){let re=v[_];_=(_+1)%x,re.p.copy(J),re.d.copy(ae).multiplyScalar(.45+kt()*.45).addScaledVector(Y,2+kt()*7),re.d.y+=kt()*6,re.d.x+=(kt()-.5)*6,re.d.z+=(kt()-.5)*6,re.v=re.vida=.18+kt()*.4}},paso(J,Y){if(h.uniforms.alto.value=Y*.5,h.uniforms.tope.value=Math.min(1e3,Y*.6),u){let ae=0,Z=Math.exp(-2.4*J);for(let se=0;se<300;se++){let ye=r[se];if(ye.v<=0){i[se*4+1]=0;continue}ae++,ye.v-=J;let re=1-Math.max(0,ye.v)/ye.vida;ye.d.multiplyScalar(Z),ye.d.y+=.9*J,ye.p.addScaledVector(ye.d,J),ye.r+=ye.g*J,t[se*3]=ye.p.x,t[se*3+1]=ye.p.y,t[se*3+2]=ye.p.z,i[se*4]=ye.s0+(ye.s1-ye.s0)*Math.sqrt(re),i[se*4+1]=ye.v>0?ye.a*Math.min(1,re*7)*(1-re)*(1-re*.3):0,i[se*4+2]=ye.r}d.attributes.position.needsUpdate=d.attributes.dat.needsUpdate=d.attributes.col.needsUpdate=!0,u=ae}if(m.visible=u>0,w){let ae=0;for(let Z=0;Z<x;Z++){let se=v[Z],ye=Z*6;if(se.v<=0){f[ye]=f[ye+1]=f[ye+2]=0;continue}ae++,se.v-=J,se.d.y-=22*J,se.p.addScaledVector(se.d,J);let re=Math.max(0,se.v/se.vida);p[ye]=se.p.x,p[ye+1]=se.p.y,p[ye+2]=se.p.z,p[ye+3]=se.p.x-se.d.x*.022,p[ye+4]=se.p.y-se.d.y*.022,p[ye+5]=se.p.z-se.d.z*.022,f[ye]=5*re,f[ye+1]=2.6*re*re,f[ye+2]=.7*re*re*re}C.attributes.position.needsUpdate=C.attributes.color.needsUpdate=!0,w=ae}y.visible=w>0,N.visible=ie>0}}}var pt={steer:0,gas:0,brake:0,digital:!0,visto:!1,sin:!1,nombre:"",pad:null,m:null},Vi=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,vr=(n,e,t)=>n<e?e:n>t?t:n,zi=[],va={},Gs={x:0,b:0},Vd=n=>zi.push(n),wt=(n,e)=>{let t=n.buttons[e];return t===void 0?0:typeof t=="number"?t:t.value||(t.pressed?1:0)},ri=(n,e)=>n.axes[e]||0,Q0={},Eu=(n,e,t)=>{let i=ri(n,e),s=n.index+":"+e;return Math.abs(i)>.02&&(Q0[s]=1),Math.max(wt(n,t),Q0[s]?(i+1)/2:0)};function Qd(n){let e=/054c|sony|playstation|dualshock|dualsense|^wireless controller/i.test(n.id||"");if(n.mapping!=="standard"&&e&&n.axes.length>=10){let t=ri(n,9),i=t>1.05||t<-1.05||t===0?-1:Math.round((t+1)*3.5),s=(...r)=>r.includes(i)?1:0;return{x:ri(n,0),y:ri(n,1),gas:Eu(n,4,7),freno:Eu(n,3,6),equis:wt(n,1),o:wt(n,2),cuadrado:wt(n,0),triangulo:wt(n,3),l1:wt(n,4),r1:wt(n,5),opciones:wt(n,9),arriba:s(0,1,7),der:s(1,2,3),abajo:s(3,4,5),izq:s(5,6,7)}}return n.mapping!=="standard"&&e&&n.axes.length>=6?{x:ri(n,0),y:ri(n,1),gas:Eu(n,5,7),freno:Eu(n,2,6),equis:wt(n,0),o:wt(n,1),cuadrado:wt(n,3),triangulo:wt(n,2),l1:wt(n,4),r1:wt(n,5),opciones:wt(n,9),arriba:ri(n,7)<-.5?1:0,abajo:ri(n,7)>.5?1:0,izq:ri(n,6)<-.5?1:0,der:ri(n,6)>.5?1:0}:{x:ri(n,0),y:ri(n,1),gas:wt(n,7),freno:wt(n,6),equis:wt(n,0),o:wt(n,1),cuadrado:wt(n,2),triangulo:wt(n,3),l1:wt(n,4),r1:wt(n,5),opciones:wt(n,9),arriba:wt(n,12),abajo:wt(n,13),izq:wt(n,14),der:wt(n,15)}}var zd=n=>Math.abs(n.x)>.3||Math.abs(n.y)>.3||n.gas>.2||n.freno>.2||n.equis||n.o||n.cuadrado||n.triangulo||n.opciones||n.arriba||n.abajo||n.izq||n.der||n.r1||n.l1,xr=-1,gw={},Bo={};function Aw(){if(pt.sin)return[];try{let n=navigator.getGamepads?navigator.getGamepads():[],e=[];for(let t of n)t&&t.connected!==!1&&t.buttons.length>5&&e.push(t);return e}catch{return pt.sin=!0,zi.push("sinmando"),[]}}var xw=[["equis","ok"],["o","o"],["cuadrado","control"],["triangulo","control"],["opciones","pausa"],["r1","camara"],["l1","camara"]],vw=["arriba","abajo","izq","der"];typeof addEventListener<"u"&&(addEventListener("gamepadconnected",n=>{zi.push("conectado"),pt.nombre=n.gamepad.id}),addEventListener("gamepaddisconnected",n=>{n.gamepad.index===xr&&(xr=-1,zi.push("desconectado"))}),addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"){(n.code==="Enter"||n.code==="Escape")&&n.target.blur();return}if(n.ctrlKey||n.metaKey||n.altKey)return;let e=n.code;/^(Arrow|Space|Backspace|Tab$)/.test(e)&&n.preventDefault(),n.repeat||(va[e]=1);let t={ArrowUp:"arriba",ArrowDown:"abajo",ArrowLeft:"izq",ArrowRight:"der",KeyW:"arriba",KeyS:"abajo",KeyA:"izq",KeyD:"der"}[e]||!n.repeat&&{Enter:"enter",NumpadEnter:"enter",Space:"espacio",KeyR:"reinicia",Delete:"reinicia",Backspace:"borra",Escape:"escape",KeyP:"pausa",KeyC:"camara",KeyM:"mudo",KeyF:"pantalla"}[e];t&&zi.push(t)}),addEventListener("keyup",n=>{va[n.code]=0}),addEventListener("blur",()=>{for(let n in va)va[n]=0}));function z0(n,e,t,i){let s=null,r=l=>{let c=n.getBoundingClientRect(),u=l.clientX-c.left-c.width/2;Gs.x=Math.abs(u)<8?0:vr(Math.sign(u)*(Math.abs(u)-8)/46,-1,1),e.style.transform=`translateX(${vr(u,-c.width*.34,c.width*.34)}px)`,n.classList.add("on")},a=l=>{l.pointerId===s&&(s=null,Gs.x=0,e.style.transform="",n.classList.remove("on"))},o=["pointerup","pointercancel","lostpointercapture"];n.addEventListener("pointerdown",l=>{l.preventDefault(),s=l.pointerId,n.setPointerCapture(s),i(),r(l)}),n.addEventListener("pointermove",l=>{l.pointerId===s&&r(l)});for(let l of o)n.addEventListener(l,a);t.addEventListener("pointerdown",l=>{l.preventDefault(),t.setPointerCapture(l.pointerId),Gs.b=1,t.classList.add("on")});for(let l of o)t.addEventListener(l,()=>{Gs.b=0,t.classList.remove("on")})}var To=(n,e)=>va[n]||va[e]?1:0;function V0(n){let e=To("ArrowRight","KeyD")-To("ArrowLeft","KeyA"),t=!0,i=To("ArrowUp","KeyW"),s=Math.max(To("ArrowDown","KeyS"),To("Space"),Gs.b);Gs.x&&(e=Gs.x,t=!1),Vi&&!i&&(i=Gs.b?0:1);let r=Aw(),a=null,o=null;if(pt.pad=pt.m=null,r.length){for(let x of r){let p=Qd(x);zd(p)&&(xr<0||x.index!==xr&&!r.some(f=>f.index===xr&&zd(Qd(f))))&&(xr=x.index),x.index===xr&&(a=x,o=p)}o||(a=r[0],o=Qd(a)),pt.pad=a,pt.m=o,pt.nombre=a.id,zd(o)&&(pt.visto=!0);let l=.08,c=Math.abs(o.x);c>l&&(e=Math.sign(o.x)*Math.min(1,(c-l)/(.95-l)),t=!1),(o.izq||o.der)&&(e=(o.der?1:0)-(o.izq?1:0),t=!0);let u=x=>x<.06?0:Math.min(1,(x-.06)/.7),d=u(o.gas),h=u(o.freno);Vi&&(d||h||c>l)&&(i=0),i=Math.max(i,d),s=Math.max(s,h);let m=gw[a.index]||={};for(let[x,p]of xw){let f=o[x]>.5;f&&!m[x]&&zi.push(p),m[x]=f}let A={arriba:o.arriba||o.y<-.6,abajo:o.abajo||o.y>.6,izq:o.izq||o.x<-.6,der:o.der||o.x>.6};for(let x of vw){if(!A[x]){Bo[x]=0;continue}let p=Bo[x]||0;p?(Bo[x]=p-n)<=0&&(zi.push(x),Bo[x]=.11):(zi.push(x),Bo[x]=.42)}}return pt.steer=vr(e,-1,1),pt.gas=vr(i,0,1),pt.brake=vr(s,0,1),pt.digital=t,zi.length?zi.splice(0):Mw}var Mw=[];function J0(n,e){try{pt.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:e,strongMagnitude:vr(n,0,1),weakMagnitude:vr(n*.7,0,1)})?.catch?.(()=>{})}catch{}}var W0=()=>/054c|sony|playstation|dualshock|dualsense|wireless controller/i.test(pt.nombre),us=()=>/045e|xbox|xinput/i.test(pt.nombre);var cf={};Hg(cf,{_estado:()=>lf,ambiente:()=>af,beep:()=>nn,burst:()=>Wi,cae:()=>Yd,cambia:()=>jd,control:()=>nf,creditos:()=>Xd,elige:()=>$d,engine:()=>Cr,fanfare:()=>Z0,golpe:()=>qd,llega:()=>sf,musica:()=>rf,pasa:()=>Iu,reg:()=>yr,reinicia:()=>Ru,remate:()=>tf,tic:()=>ef,toggleMute:()=>of,turbo:()=>Zd,unlock:()=>wr,victoria:()=>Lo});var bt,Bu,Io=!1,Kd,Do,Tu=!1,qe=null,Wn=(n,e=Bu)=>{let t=bt.createGain();return t.gain.value=n,t.connect(e),t},Y0=(n,e,t)=>{let i=bt.createOscillator();return i.type=n,i.frequency.value=e,i.connect(t),i.start(),i},Jd;function Ro(n=1){let e=bt.createBufferSource();return e.buffer=Jd,e.loop=!0,e.playbackRate.value=n,e.start(0,Math.random()),e}var Ji=(n,e,t,i)=>{let s=bt.createBiquadFilter();return s.type=n,s.frequency.value=e,s.Q.value=t,s.connect(i),s},Xd=" Neum\xE1ticos y golpes: grabaciones libres (CC0) de Landeplage y Kenney; motor y m\xFAsica, hechos para el juego.",yr={l:null,t:0},hs=(n,...e)=>yr.l?(yr.l.push([yr.t,n,...e]),!0):!1;function wr(){if(yr.l)return;if(bt){bt.state!=="running"&&bt.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;bt=new n({latencyHint:"interactive"});let e=bt.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.attack.value=.004,e.release.value=.16,e.connect(bt.destination),Bu=Wn(Io?0:.8,e),Jd=bt.createBuffer(1,bt.sampleRate*2,bt.sampleRate);let t=Jd.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;ww();let i=window.SONIDO;if(i){Do=i.i;let s=Uint8Array.from(atob(i.d),r=>r.charCodeAt(0)).buffer;new Promise((r,a)=>{bt.decodeAudioData(s,r,a)?.then?.(r,a)}).then(r=>{Kd=r,yw()}).catch(()=>{})}}var K0=(n,e)=>{let t=bt.createBufferSource(),[i,s]=Do[n];return t.buffer=Kd,t.loop=!0,t.loopStart=i,t.loopEnd=i+s,t.connect(e),t.start(0,i+Math.random()*s),t};function yw(){let n=Wn(0),e=Ji("lowpass",9e3,.3,n),t=Ji("peaking",180,.8,e);t.gain.value=3,qe={sal:n,tono:e,on:[],off:[],rpm:1300,gas:0};for(let i in Do)if(/^[ab]\d/.test(i)){let s=Wn(0,t);(i[0]==="a"?qe.on:qe.off).push({r:+i.slice(1),g:s,s:K0(i,s)})}qe.on.sort((i,s)=>i.r-s.r),qe.off.sort((i,s)=>i.r-s.r),qe.goma=Wn(0),qe.gomaF=Ji("bandpass",1300,.5,qe.goma),qe.gomaS=K0("goma",qe.gomaF),qe.gomaS.connect(qe.goma),qe.viento=Wn(0),Ro(.5).connect(qe.vientoF=Ji("bandpass",500,.5,qe.viento)),qe.muro=Wn(0);{let i=Ji("bandpass",1900,.7,qe.muro);Ro(.8).connect(i);let s=Ji("bandpass",620,2.5,qe.muro);Ro(.33).connect(s)}qe.rodar=Wn(0),Ro(.22).connect(Ji("lowpass",260,.4,qe.rodar)),Tu=!0}var Mr=(n,e,t)=>n<e?e:n>t?t:n;function Cr(n){if(hs("engine",n)||!Tu)return;let e=bt.currentTime,t=(o,l,c=.04)=>o.setTargetAtTime(l,e,c);if(!n){t(qe.sal.gain,0,.09);for(let o of[qe.goma,qe.viento,qe.muro,qe.rodar])t(o.gain,0,.06);return}let s=1300+(n.parado?n.gas?.62+.05*Math.sin(e*31):.05:Mr(n.rpm||0,0,1))*7600;n.v<3&&!n.parado&&(s=Math.max(s,1300+2600*n.gas)),qe.rpm+=(s-qe.rpm)*.35,qe.gas+=((n.cambio>0?.12:n.gas)-qe.gas)*.3,s=qe.rpm;for(let[o,l]of[[qe.on,Math.sqrt(qe.gas)],[qe.off,Math.sqrt(1-qe.gas)*.75]])for(let c=0;c<o.length;c++){let u=o[c],d=o[c+1],h=o[c-1],m=0;s>=u.r&&(!d||s<d.r)?m=d?Math.cos((s-u.r)/(d.r-u.r)*Math.PI/2):1:s<u.r&&(!h||s>=h.r)&&(m=h?Math.sin((s-h.r)/(u.r-h.r)*Math.PI/2):1),t(u.g.gain,m*l,.025),t(u.s.playbackRate,Mr(s/u.r,.5,2),.025)}t(qe.sal.gain,.34+.22*qe.gas+.08*s/9e3),t(qe.tono.frequency,3200+7e3*qe.gas);let r=Mr(n.chirria||0,0,1);t(qe.goma.gain,r>.12?.16+.36*r:0,.05),t(qe.gomaS.playbackRate,.82+.16*r+.12*Mr(n.v/80,0,1),.08);let a=Mr(n.v/95,0,1.2);t(qe.viento.gain,a*a*.3+(n.aire?.06:0),.1),t(qe.vientoF.frequency,350+900*a,.1),t(qe.rodar.gain,n.aire?0:a*.3,.06),t(qe.muro.gain,n.raspa>.5&&n.v>5?.28+.25*a:0,.03)}var j0=(n,e,t=1)=>{if(!Tu)return;let i=bt.createBufferSource();i.buffer=Kd,i.playbackRate.value=t,i.connect(Wn(e)),i.start(0,Do[n][0],Do[n][1])},qd=n=>{hs("golpe",n)||(j0("golpe",.5+.7*n,1.15-.4*n),Wi(700,.18,.25*n,200))},Yd=n=>{hs("cae",n)||(j0("golpe",.35+.6*n,.62),Wi(140,.22,.32*n,60))},jd=()=>{hs("cambia")||Wi(260,.09,.16,900)},Zd=()=>{if(!hs("turbo")&&(Wi(420,1,.42,3600),bt)){let n=bt.currentTime,e=Wn(0),t=Y0("sawtooth",90,Ji("lowpass",900,2,e));e.gain.setValueAtTime(1e-4,n),e.gain.exponentialRampToValueAtTime(.16,n+.06),e.gain.exponentialRampToValueAtTime(.001,n+.8),t.frequency.exponentialRampToValueAtTime(320,n+.5),t.stop(n+.9)}};function nn(n=660,e=.15,t="square",i=.18,s=0){if(hs("beep",n,e,t,i,s)||!bt)return;let r=bt.currentTime+s,a=Wn(0),o=Y0(t,n,a);a.gain.setValueAtTime(i,r),a.gain.exponentialRampToValueAtTime(.001,r+e),o.stop(r+e+.05)}function Wi(n,e,t,i=0){if(!bt)return;let s=bt.currentTime,r=Wn(t),a=Ji("bandpass",n,1,r),o=Ro();i&&a.frequency.exponentialRampToValueAtTime(i,s+e),o.connect(a),r.gain.exponentialRampToValueAtTime(.001,s+e),o.stop(s+e+.05)}var Iu=()=>nn(620,.05,"triangle",.1),$d=()=>{nn(520,.06,"triangle",.14),nn(780,.09,"triangle",.14,.05)},Ru=()=>{hs("reinicia")||Wi(1800,.16,.22,420)},ef=n=>{if(hs("tic",n))return;let e=[0,2,4,7,9][n%5]+12*Math.floor(n/5%2),t=294*Math.pow(2,e/12);nn(t,.16,"triangle",.2),nn(t*2,.08,"square",.035),Wi(240,.12,.3,90)},tf=()=>{[294,370,440,587].forEach((n,e)=>nn(n,.5,"triangle",.16,e*.05)),Wi(160,.3,.35,60)},nf=(n,e)=>{let t=587*Math.pow(2,n*2/12);nn(t,.1,"triangle",.22),nn(t*(e?1.5:.75),.2,"triangle",.22,.09)},sf=()=>{nn(523,.16,"triangle",.22),nn(440,.26,"triangle",.2,.13)},Lo=()=>Z0(),Z0=()=>[523,659,784,1047].forEach((n,e)=>nn(n,.35,"triangle",.25,e*.11)),Jn=null,X0=!1,$0=!0,Wd=0,Ma=(n,e,t)=>(t=Mr((t-n)/(e-n),0,1),t*t*(3-2*t));function ww(){if(window.MUSICA)return q0();if(X0||!window.MUSICA_URL)return;X0=!0;let n=document.createElement("script");n.src=window.MUSICA_URL,n.onload=()=>q0(),document.head.append(n)}async function q0(){if(Jn||!bt)return;let n=bt,e=window.MUSICA,t=Wn(0),i=Ji("lowpass",500,.7,t);Jn={bus:t,f:i,g:{},listo:!1};try{let s=await Promise.all(Object.entries(e.c).map(async([a,o])=>{let l=Uint8Array.from(atob(o.d),c=>c.charCodeAt(0)).buffer;return[a,o.l,await new Promise((c,u)=>{n.decodeAudioData(l,c,u)?.then?.(c,u)})]})),r=n.currentTime+.08;for(let[a,o,l]of s){let c=n.createBufferSource(),u=Wn(0,i);c.buffer=l,c.loop=!0,c.loopStart=e.m,c.loopEnd=e.m+o,c.connect(u),c.start(r,e.m),Jn.g[a]=u}Jn.listo=!0,window.MUSICA=null}catch{Jn={listo:!1}}}function rf(n){$0=n,Wd=0}function af(n){if(hs("ambiente",{...n})||!Jn?.listo)return;let e=bt.currentTime;if(e-Wd<.06)return;Wd=e;let t=0,i=0,s=0,r=0,a=900,o=.2,l=n.v/91;n.state==="run"?(t=.95,i=Ma(.03,.3,l),s=Ma(.28,.66,l)*.85,r=Ma(.6,.86,l)*(n.delante?1:.55),a=420*Math.pow(42,Ma(0,.5,l)),o=.25+.05*n.turbo):n.state==="result"?(t=.95,i=1,s=.9,r=n.delante?1:0,a=n.delante?16e3:900,o=.26):n.state==="count"?(i=.5,s=.7,a=700,o=.2):n.state==="obra"?(t=Ma(.05,.25,n.obra),i=Ma(.3,.5,n.obra),s=.8,a=700*Math.pow(18,n.obra),o=.25):n.state==="final"?(t=.9,i=1,s=.9,r=1,a=16e3,o=.26):n.state==="menu"?(i=.55,s=.95,a=2200,o=.22):(i=.5,s=.8,a=1100,o=.2),n.paused&&(o*=.45,a=500),(!n.on||!$0)&&(o=0);let c=(d,h,m)=>d.setTargetAtTime(h,e,m),u=n.state==="run"?.22:.5;c(Jn.g.bateria.gain,t,.08),c(Jn.g.bajo.gain,i,u),c(Jn.g.acordes.gain,s,u),c(Jn.g.melodia.gain,r,u),c(Jn.f.frequency,Mr(a,80,18e3),n.state==="run"?.12:.35),c(Jn.bus.gain,o,.25)}function of(){return Io=!Io,Bu&&(Bu.gain.value=Io?0:.8),Io}var lf=()=>({ac:bt?.state,listo:Tu,rpm:qe?.rpm,musica:!!Jn?.listo});var Ve=n=>document.querySelector(n),Ki=(n,e,t)=>n<e?e:n>t?t:n,uf=(n,e,t)=>n+(e-n)*t,Ku=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},ba=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},li=n=>n==null?"--.--":n.toFixed(2),$t=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),cg=n=>(n<=0?"\u2212":"+")+Math.abs(n).toFixed(2),Cw=["#d4001c","#0a4dff","#ffc000","#12b83a","#7a1fe0","#ff5a00","#00b8c4","#f0308c"],ug=["#ff3b50","#3f7dff","#f2b200","#22c24a","#9a5cff","#ff7a1f","#12c4d2","#ff5cab"],Xu=n=>Cw[(n-1)%8],_i=n=>ug[(n-1)%8],Ue=Object.assign({names:["Jugador 1","Jugador 2"],fuel:120,maps:3,modo:"azar",tema:"todos",circ:0,quality:"auto",music:!0},Ku("ca.cfg",{}));(!Array.isArray(Ue.names)||!Ue.names.length)&&(Ue.names=["Jugador 1","Jugador 2"]);var If=()=>ba("ca.cfg",Ue),Gu=(document.querySelector('script[src*="juego."]')?.getAttribute("src").match(/juego\.([0-9a-f]{8})\.js/)||[])[1]||"",bw=n=>"ca.record."+(()=>{let e=7;for(let t of JSON.stringify([n,$e]))e=e*31+t.charCodeAt(0)|0;return(e>>>0).toString(36)})(),ot=new yu(Ve("#c"),kd()),Qt=new bu,wa=new _u,Ci=H0(),wi=G0(),fs=k0(ot.es);ot.es.add(Ci.root,wi.root);wi.root.visible=!1;var _w={ultra:3,alta:2,media:1,baja:0},Fu=(()=>{try{let n=ot.gl.getExtension("WEBGL_debug_renderer_info");return String(ot.gl.getParameter(n?n.UNMASKED_RENDERER_WEBGL:ot.gl.RENDERER))}catch{return""}})(),hg=()=>/swiftshader|llvmpipe|basic render/i.test(Fu)?0:Vi?/Adreno.* [3-5]\d\d|Mali-[T4]|Mali-G[35]|PowerVR/i.test(Fu)?1:2:/RTX|GTX|Radeon RX|Radeon Pro|Apple M|Arc/i.test(Fu)?3:2;function Rf(){let n=Ue.quality==="auto"?Ku("ca.cal",hg()):_w[Ue.quality]??2;ot.escala=1,wa.techo=1,ot.calidad(n),dg()}function dg(){ot.tam(),Qt.aspecto(innerWidth/innerHeight)}addEventListener("resize",()=>{dg(),Qo(0,1)});var Re="carga",oe=null,Rt=null,it=null,he=null,Cf=null,fg=null,Po=0,ku=[],Pu=0,Qs=0,Qu=[],ds=null,sn=!1,An=0,zt=null,Sn=null,pg=0,on=null,ai=0,hf=1,Vs=0,Uo=0,zo={p:new H,q:new qt},Ca={p:new H,q:new qt},No=new H,Du=new qt,Sw=new qt,bi={steer:0,gas:0,brake:0,digital:!0},bf=n=>{n.p.fromArray(he.p),n.q.fromArray(he.q)},Sa=()=>{bf(Ca),bf(zo),Qt.snap=!0,fs.limpia(),zs=0},ps=()=>oe.m.j[oe.m.cur],Vo=()=>oe.jug[oe.m.cur],Ew=()=>new Promise(n=>setTimeout(n,0));async function qu(n){let e=ki[n%ki.length],t={...e,fijo:n%ki.length,layout:e.layout||wd,y0:e.y0||14};return t.casa=await Nd(t.layout,t.y0),t}async function Ea(n){let e=ca(n.layout,n.y0);if(!await ot.pon(e,n.tema,n.semilla||1,Ew))return!1;it=e,Rt=n,fg=P0(it);let t=Dd(it,3),i=n.casa||{};return Cf=ha(it,s=>t(s)*(i.f??.5),i.k??.96),fs.tema(ma[n.tema]),he=fr(it),Sa(),n.oro=h0(n.casa.t),n.firma=bw(n.layout),on=n.fijo!==void 0?Ku(n.firma,null):null,await ot.calienta(Qt.c),!0}function Ko(){if(oe?.m?.lider>=0&&oe.m.ghost){let n=oe.jug[oe.m.lider];return{t:oe.m.j[oe.m.lider].best,nombre:n.nombre,cp:oe.m.j[oe.m.lider].cp,ghost:oe.m.ghost,color:_i(n.num)}}return on?{t:on.t,nombre:"\u{1F3C6} "+on.name,cp:on.cp,ghost:on.ghost,color:"#ffd35a"}:{t:Rt.casa.t,nombre:"la casa",cp:Rt.casa.cp,ghost:Rt.casa.ghost,color:"#59d9ff"}}var Tr=0,Go=!1,_f=null,Yu=!1,Df=()=>[...document.querySelectorAll("#over .nav")];function Nn(n,e="",t=null){let i=Ve("#over");i.className=e,i.innerHTML=n?`<div class="card">${n}</div>`:"",i.style.display=n?"flex":"none",_f=t,Yu=!1,mg();let s=Df(),r=s.findIndex(a=>a.classList.contains("big"));Tr=Math.max(0,r),Uu()}var ju=()=>Ve("#over").style.display==="flex",mg=()=>{Ve("#touch").style.display=Vi&&!ju()&&/run|count|result/.test(Re)?"block":"none"};function Uu(){let n=Df();n.length&&(Tr=(Tr+n.length)%n.length,n.forEach((e,t)=>e.classList.toggle("foc",Go&&t===Tr)),Go&&n[Tr].scrollIntoView({block:"nearest"}))}var Ut=(n,e,t)=>`<button class="nav${t?" big":""}" data-a="${n}"><span>${e}</span></button>`;var Ws=n=>{Ve("#hud").style.display=n?"block":"none",mg()},eg=[["auto","Auto"],["ultra","Ultra"],["alta","Altos"],["media","Medios"],["baja","Ligeros"]],df=[60,90,120,180,300],Bw=["todos",...fa],tg=(n,e,t)=>n[(Math.max(0,n.indexOf(e))+t+n.length)%n.length],Tw=n=>n<60?n+" s":(n/60).toString().replace(".",",")+" min",zu={jug:["Jugadores",()=>Ue.names.length,n=>{let e=Ki(Ue.names.length+n,1,16);for(;Ue.names.length<e;)Ue.names.push("Jugador "+(Ue.names.length+1));Ue.names.length=e}],maps:["Mapas",()=>Ue.maps,n=>{Ue.maps=Ki(Ue.maps+n,1,12)}],modo:["Tipo de mapas",()=>Ue.modo==="azar"?"Al azar \u{1F3B2}":"Circuitos",()=>{Ue.modo=Ue.modo==="azar"?"fijos":"azar",ig()}],sitio:[()=>Ue.modo==="azar"?"Paisaje":"Empezar en",()=>Ue.modo==="azar"?Ue.tema==="todos"?"Todos":ma[Ue.tema].nombre:ki[Ue.circ].nombre,n=>{Ue.modo==="azar"?Ue.tema=tg(Bw,Ue.tema,n):Ue.circ=(Ue.circ+n+ki.length)%ki.length,ig()}],fuel:["Gasolina por mapa",()=>Tw(Ue.fuel),n=>{Ue.fuel=df[Ki(Math.max(0,df.indexOf(Ue.fuel))+n,0,df.length-1)]}],cal:["Gr\xE1ficos",()=>eg.find(n=>n[0]===Ue.quality)?.[1]||"Auto",n=>{Ue.quality=tg(eg.map(e=>e[0]),Ue.quality,n),Rf()}]},gg=n=>typeof n[0]=="function"?n[0]():n[0],ya=n=>`<div class="nav fila" data-f="${n}"><span>${gg(zu[n])}</span><button data-d="-1" tabindex="-1">\u25C0</button><b>${$t(zu[n][1]())}</b><button data-d="1" tabindex="-1">\u25B6</button></div>`;function Sf(n,e){zu[n][2](e),If(),Iu();for(let t of document.querySelectorAll("#over [data-f]")){let i=zu[t.dataset.f];t.firstChild.textContent=gg(i),t.querySelector("b").textContent=i[1]()}}var ng=0;function ig(){clearTimeout(ng),Ue.modo==="fijos"&&(ng=setTimeout(async()=>{let n=An;if(Re!=="menu"||Rt?.fijo===Ue.circ)return;let e=await qu(Ue.circ);n===An&&Re==="menu"&&await Ea(e)&&Lf()},450))}var Ag=()=>{let n=Ku("ca.partida",null);return n&&n.v===1&&n.fis===$e.ver&&Date.now()-n.cuando<12*36e5&&n.P?.m&&!n.P.m.cerrado?n:null};function Js(){An++,Re="menu",oe=null,Ws(!1),Jo(!1),sn=!1,Sn=null,ze.uObra.value=1e9,ze.uSombraK.value=1;let n=Ag();Lf(),Nn(`<div><h1>CARRE<b>RITAS</b></h1><p class="sub">Un solo mando y un dep\xF3sito para cada uno. Quien va ganando descansa; los dem\xE1s gastan gasolina para batirle.</p><p class="sub" id="turn">\u{1F4F1}\u21BB Gira el m\xF3vil para jugar en horizontal</p>
  ${Ut("start","\u25B6 CORRER",1)}${n?Ut("sigue",`\u21A9 Seguir la partida (mapa ${n.P.n} de ${n.P.mapas})`):""}</div><div>${ya("jug")}${ya("maps")}${ya("modo")}${ya("sitio")}${ya("fuel")}${ya("cal")}</div>
  <div><div class="dosb">${Ut("nombres","\u270E Nombres")}${Ut("ayuda","\u{1F3AE} Mando y reglas")}${document.fullscreenEnabled&&!document.fullscreenElement?Ut("pantalla","\u26F6 Pantalla completa"):""}</div>
  <p class="mini">${Gu?"versi\xF3n "+Gu:""}${pt.sin?" \xB7 Aqu\xED dentro el navegador no deja usar el mando; en la p\xE1gina web s\xED.":""}</p></div>`,"ini")}function Lf(){it&&(he=fr(it),Sa(),Ci.viste(Xu(1+Math.floor(Math.random()*8)),1+Math.floor(Math.random()*16)))}function Iw(){Nn(`<h2>Nombres</h2><div id="names">${Ue.names.map((n,e)=>`<input maxlength="14" value="${$t(n)}" data-i="${e}" style="border-left-color:${_i(e+1)}">`).join("")}</div>${Ut("menu","Listo",1)}`,"lado","menu")}function xg(){let n=(t,i,s,r)=>`<tr><td>${t}</td><td>${i}</td><td>${s}</td><td>${r}</td></tr>`,e=us();Nn(`<h2>Mando y reglas</h2><table class="mandos"><tr><td></td><td>${e?"Mando de Xbox":"Mando de PS4"}</td><td>Teclado</td><td>M\xF3vil</td></tr>
  ${n("Acelerar",e?"RT":"R2","\u2191","Solo")}${n("Frenar",e?"LT":"L2","\u2193 o espacio","FRENO")}${n("Girar","Palanca izquierda o cruceta","\u2190 \u2192","Barra \u25C0 \u25B6")}${n("Reiniciar vuelta",e?"B":"\u25CB","R","\u21BA")}${n("Volver al \xFAltimo control",e?"X o Y":"\u25B3 o \u25A2","Intro","En la pausa")}${n("C\xE1mara",e?"RB":"R1","C","En la pausa")}${n("Pausa",e?"Men\xFA":"OPTIONS","Esc","\u275A\u275A")}</table>
  <ul class="lista"><li>Al reiniciar sigues t\xFA, con la gasolina que te queda. El mando cambia de manos al acabar una vuelta o al quedarte sin gasolina.</li><li>El que va primero descansa. El mapa acaba cuando nadie puede retarle.</li><li>Puntos por mapa: 10, 6, 4, 3, 2 y 1.</li><li>Frena recto, antes de la curva. A m\xE1s de 210 km/h, si giras y frenas, el coche derrapa mientras lo pisas.</li><li>Sal recto en los saltos: en el aire sigue girando. Los muros te frenan medio segundo.</li></ul>
  <div class="dosb">${Ut("prueba","Probar el mando")}${Ut("volver","Volver",1)}</div>
  <p class="mini">Coche: adaptado de <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">\xABCar Concept\xBB</a> de Eric Chadwick (Darmstadt Graphics Group), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, sobre un modelo libre de Unity Fan; pintura y kit de carreras propios. Letra: Barlow, de Jeremy Tribby (licencia OFL).${Xd||""}</p>`,"lado ancho","volver")}function Rw(){Nn(`<h2>Probar el mando</h2><p class="sub" id="pn"></p><div id="prueba"><div>${us()?"RT":"R2"} \xB7 Acelerar<div class="ba"><i id="pg"></i></div></div><div>${us()?"LT":"L2"} \xB7 Frenar<div class="ba"><i id="pf"></i></div></div><div>Girar<div class="ba ej"><i id="px" style="height:100%"></i></div></div><div id="pb">${[["equis","\u2715"],["o","\u25CB Reiniciar"],["cuadrado","\u25A2"],["triangulo","\u25B3 Control"],["r1","R1"],["opciones","OPTIONS"]].map(n=>`<span class="bot" data-b="${n[0]}">${n[1]}</span>`).join("")}</div></div>
  <p class="sub">Pulsa y mira si se mueve lo que toca. Para salir, mant\xE9n \u25CB un segundo.</p>${Ut("ayuda","Volver",1)}`,"lado","ayuda"),Yu=!0,Oo=0}var Oo=0;function Dw(n){let e=pt.m,t=(a,o)=>{let l=Ve(a);l&&(l.style.transform=o)},i=Ve("#pn"),s=e?W0()?"Mando de PlayStation detectado":us()?"Mando de Xbox detectado":"Mando detectado: "+pt.nombre.slice(0,40):pt.sin?"Aqu\xED dentro el navegador no deja usar el mando.":"No llega ning\xFAn mando. Con\xE9ctalo por Bluetooth y pulsa un bot\xF3n.";i&&i.textContent!==s&&(i.textContent=s),t("#pg",`scaleX(${pt.gas.toFixed(3)})`),t("#pf",`scaleX(${pt.brake.toFixed(3)})`);let r=Ve("#px");if(r&&(r.style.left=50+pt.steer*47+"%"),e)for(let a of document.querySelectorAll("[data-b]"))a.classList.toggle("on",e[a.dataset.b]>.5);Oo=e&&e.o>.5?Oo+n:0,Oo>1&&(Oo=0,xg())}function oi(n,e="#fff",t=1500,i=""){let s=Ve("#pop");s.innerHTML=$t(n)+(i?`<small>${$t(i)}</small>`:""),s.style.color=e,s.className="show",clearTimeout(oi.t),oi.t=setTimeout(()=>{s.className=""},t)}function Ef(n,e,t,i=1900){let s=Ve("#parcial");s.innerHTML=`<small>${$t(n)}</small>${$t(e)}`,s.style.color=t,s.className="show",clearTimeout(Ef.t),Ef.t=setTimeout(()=>{s.className=""},i)}var Vu=(n,e)=>{n.textContent=e,n.className="",n.offsetWidth,n.className="bum"},Rr=()=>{Ve("#pop").className="",Ve("#parcial").className="",Ve("#count").textContent=""},Jo=n=>{Ve("#obra").style.display=n?"block":"none"};function Lw(){for(let n=0;n<70;n++){let e=document.createElement("div");e.className="conf",e.style.cssText=`left:${Math.random()*100}vw;background:${ug[n%8]};--x:${(Math.random()-.5)*30}vw;--g:${Math.random()*1400-700}deg;animation-duration:${2.6+Math.random()*2.6}s;animation-delay:${Math.random()*.9}s`,e.addEventListener("animationend",()=>e.remove()),document.body.append(e)}}var ff=null;async function Nf(){try{(!ff||ff.released)&&(ff=await navigator.wakeLock?.request("screen"))}catch{}}async function Zu(n){try{document.fullscreenElement||await document.documentElement.requestFullscreen({navigationUI:"hide"}),Vi&&await screen.orientation?.lock?.("landscape")}catch{}!n&&Re==="menu"&&Js()}document.addEventListener("fullscreenchange",()=>{Re==="menu"&&ju()&&Ve(".ini")&&Js()});function Nw(){wr(),Nf(),Vi&&Zu(1),oe=x0(Ue.names.map((n,e)=>n.trim()||"Jugador "+(e+1)),{mapas:Ue.maps,gasolina:Ue.fuel,modo:Ue.modo}),oe.circ=Ue.circ,oe.tema=Ue.tema,vg(),setTimeout(()=>{let n=lf().ac;n&&n!=="running"&&oi("\u{1F507} Pulsa una tecla del ordenador","#ffc21a",4500,"El navegador la pide una vez para dejar sonar el juego")},1500)}function vg(){v0(oe),Ws(!1),Rr(),oe.modo==="azar"?Ff():Pw()}var Fw=()=>{if(oe.tema!=="todos")return oe.tema;let n=fa.filter(e=>!(oe.vistos||[]).includes(e));return n.length||(oe.vistos=oe.vistos.slice(-1),n=fa.filter(e=>!oe.vistos.includes(e))),n[Math.floor(Math.random()*n.length)]};async function Ff(n=Fw(),e=Math.floor(Math.random()*2**31)){let t=++An;Re="obra",Nn(""),Ws(!1),Rr(),zt={fase:"busca",t:0},Jo(!0),Ve("#obrat").textContent=`Mapa ${oe.n} de ${oe.mapas}`,Ve("#pieza").textContent="Buscando un trazado\u2026",Ve("#obrab").style.visibility="hidden",Qt.snap=!1;let i=await g0(e,n);if(t!==An||!i||(Vs=1,await Ju(260),t!==An)||!await Ea(i)||t!==An)return;oe.vistos=[...oe.vistos||[],i.tema],ze.uObra.value=0,ze.uSombraK.value=0;let s=i.plan.map(([r,a,o])=>[r,it.pts[it.bordes[a]].s,a+o<it.bordes.length?it.pts[it.bordes[a+o]].s:it.length]);await Ju(60),t===An&&(zt={fase:"sube",i:-1,t:0,dur:0,a:0,b:0,s:0,tramos:s},Qt.snap=!0,Vs=0,Ve("#obrat").textContent=`Construyendo \xAB${i.nombre}\xBB`,Ve("#obrab").style.visibility="visible")}var Ju=n=>new Promise(e=>setTimeout(e,Mg?0:n)),Mg=!1;async function Pw(){let n=++An;Re="obra",Nn(""),Ws(!1),Rr(),zt={fase:"busca",t:0};let e=(oe.circ+oe.n-1)%ki.length;if(Rt?.fijo!==e){Jo(!0),Ve("#obrat").textContent=`Mapa ${oe.n} de ${oe.mapas}`,Ve("#pieza").textContent=ki[e].nombre,Ve("#obrab").style.visibility="hidden";let t=await qu(e);if(n!==An||(Vs=1,await Ju(260),n!==An||!await Ea(t)||n!==An))return}ze.uObra.value=1e9,ze.uSombraK.value=1,Jo(!1),zt={fase:"paseo",t:0,s:60},Qt.snap=!0,Vs=0,yg()}function Uw(n){let e=zt;if(e.t+=n,e.fase==="sube"){for(;e.t>=e.dur;){if(e.t-=e.dur,++e.i>=e.tramos.length){e.fase="remata",e.t=0,tf();break}let[t,i,s]=e.tramos[e.i];e.a=i,e.b=s,e.dur=.32+(s-i)/430,Vu(Ve("#pieza"),Rd[t]||t),ef(e.i)}if(e.fase==="sube"){let t=e.t/e.dur,i=1-(1-t)*(1-t);e.s=e.a+(e.b-e.a)*i,ze.uObra.value=e.s+40,Ve("#obrab i").style.transform=`scaleX(${(e.s/it.length).toFixed(3)})`}}else e.fase==="remata"?(ze.uObra.value=it.length+40+e.t*160,ze.uSombraK.value=Ki((e.t-.15)/.8,0,1),e.t>.95&&(ze.uObra.value=1e9,ze.uSombraK.value=1,e.fase="lista",e.t=0,Jo(!1),yg(!0))):e.fase==="paseo"&&(e.s=60+e.t*95%Math.max(200,it.length-160))}function Ow(){zt?.fase==="sube"&&(zt.i=zt.tramos.length-1,zt.t=zt.dur)}function yg(n){let e=[...new Set((Rt.plan||[]).map(t=>t[0]))].filter(t=>/looping|gran|salto|bol|cresta|baches|eses|horquilla/.test(t)).slice(0,5).map(t=>Rd[t]).join(" \xB7 ");Nn(`<p class="sub">Mapa ${oe.n} de ${oe.mapas} \xB7 ${ma[Rt.tema].nombre}</p><h2>${$t(Rt.nombre)}</h2><p>${Math.round(it.meta-it.s0)} m${e?" \xB7 "+e:""}</p><div class="med">${Rt.oro.map(([t,i])=>`<span>${t} ${li(i)}</span>`).join("")}</div>${on?`<p class="sub">R\xE9cord: ${li(on.t)} de ${$t(on.name)}</p>`:""}${n?"<h3>\xBFOs gusta?</h3>":""}${Ut("turno","\u25B6 A CORRER",1)}${n?Ut("otro","\u{1F3B2} Otro mapa"):""}`,"lado")}function Xo(){he=fr(it),ku=[],Pu=0,Qs=0,Qu=[],ds=null,Gf=0,Sa()}var wg=()=>Ci.viste(Xu(Vo().num),Vo().num);function qo(){let n=oe.m.cur,e=uu(oe);if(Sn=null,e<0)return Hw();if(Hf(),e===n&&oe.m.j[e].salidas)return Xo(),wg(),Uf(1.2);Pf()}function Pf(){Re="ready",Xo(),wg(),Ws(!1),Rr();let n=Vo(),e=ps(),t=Ko(),i=oe.jug.length===1;Ve("#quien").style.setProperty("--jug",_i(n.num)),Nn(`<p class="sub">${i?"Al volante":"Pasa el mando a"}</p><h2 style="color:${_i(n.num)}">${$t(n.nombre)}</h2><p>\u26FD ${e.salidas?"Te quedan":"Tienes"} <b>${Math.ceil(e.fuel)} s</b> de gasolina</p><p>A batir: <b>${li(t.t)}</b> de ${$t(t.nombre)}</p>${oe.n===1&&!e.salidas?`<p class="mini">${pt.visto?us()?"RT acelera \xB7 LT frena \xB7 B reinicia la vuelta":"R2 acelera \xB7 L2 frena \xB7 \u25CB reinicia la vuelta":Vi?"El gas va solo \xB7 FRENO frena \xB7 \u21BA reinicia la vuelta":"\u2191 acelera \xB7 \u2193 frena \xB7 R reinicia la vuelta"}</p>`:""}${Ut("go",(pt.visto?us()?"A ":"\u2715 ":"")+"SALIR",1)}`,"lado")}function Uf(n=2.4){wr(),M0(oe),Re="count",Po=n,sn=!1,Nn(""),Ws(!0),Rr(),Tf=9,Jw(),n>2&&(Vu(Ve("#count"),"3"),nn(440,.16))}var Cg=n=>n.fuel<Rt.casa.t*.8;function Of(){if(Re==="result"&&Sn){Sn.sigue&&qo();return}if(!(Re!=="run"||ps().fuel<=0)){if(Cg(ps()))return Bf("corta");pg++,Xo(),Ru(),Uf(1)}}function bg(){if(Re!=="run"||he.done)return;if(!ds)return Of();let n=he.t,e=he.fell;yo(it,he,ds.s,ds.d,ds.v),he.t=n,he.fell=e,he.sTot=ds.s,he.seguro={s:ds.s,v:ds.v},Sa(),Ru()}function Bf(n){let e=Vo(),t=ps();Cr(null),Sn={t:0,como:n};let i;if(Ve("#parcial").className="",n==="vuelta"){let s=Math.round(he.t*100)/100,r=Ko(),a=Rt.oro.findIndex(m=>s<=m[1]),o=t.best==null?9:Rt.oro.findIndex(m=>t.best<=m[1]),l=y0(oe,s,Qu),c=Cg(t)?Math.ceil(t.fuel):0;c&&(t.fuel=0),l.lider&&(oe.m.ghost=ku);let u="",d="#fff",h=li(s);if(he.t=s,on&&s<on.t&&(u="\u{1F3C6} \xA1R\xE9cord del circuito!",d="#ffd35a"),Rt.fijo!==void 0&&(!on||s<on.t)&&(on||(u="\u{1F3C6} Primer r\xE9cord del circuito"),on={t:s,name:e.nombre,ghost:ku,cp:Qu},ba(Rt.firma,on)),l.lider){d="#8cff2e",h=(oe.jug.length>1?"\u{1F451} ":"")+h;let m=oe.jug.length>1?"Vas primero":"Tu mejor vuelta";u=u||(l.ref!=null?`${m}: ${cg(l.dif)}`:m)}else l.dif!=null&&(d="#ff6b5e",u=`Te faltan ${l.dif===0?"0.01":l.dif.toFixed(2)} s para ganar a ${oe.jug[oe.m.lider].nombre}`,oe.jug.length===1&&(u=`A ${l.dif.toFixed(2)} s de tu mejor vuelta`));a>=0&&(o<0||a<o)&&(u+=` \xB7 ${Rt.oro[a][0]} ${["Diamante","Oro","Plata","Bronce"][a]}`),c&&!l.lider&&(u+=` \xB7 \u26FD Con ${c} s no da para otra`),oi(h,d,2600,u),l.lider?Lo():sf(),Uo=.35,Sn.x=l}else{let s=Math.ceil(t.fuel);w0(oe),oi(n==="corta"?`\u26FD ${s} s no dan para otra vuelta`:"\u26FD Sin gasolina","#ff6b5e",2300,t.best!=null?"Tu mejor: "+li(t.best):"La vuelta a medias no cuenta"),nn(160,.6,"sawtooth",.25)}Re="result";{let s=structuredClone(oe.m);i=uu({jug:oe.jug,m:s})}Sn.sigue=i===oe.m.cur,Sn.dura=Sn.sigue?2.3:2.7,Bg(),$u(1)}function Hw(){let n=C0(oe,Rt.oro[1][1]),e=n[0];Re="podio",Ws(!1),Rr(),Hf(1),Xo();let t=oe.m.j[e].best!=null,i=oe.jug.length===1;t&&(Ci.viste(Xu(oe.jug[e].num),oe.jug[e].num),Lo());let s=r=>r==null?"":Rt.oro.find(a=>r<=a[1])?.[0]||"";Nn(`<p class="sub">Mapa ${oe.n} de ${oe.mapas} \xB7 ${$t(Rt.nombre)}</p><h2 style="color:${t?_i(oe.jug[e].num):"#fff"}">${t?(i?"":"\u{1F3C1} ")+$t(oe.jug[e].nombre):"Nadie ha acabado"}</h2><table>${n.map((r,a)=>{let o=oe.jug[r],l=oe.m.j[r];return`<tr><td>${a+1}</td><td style="color:${_i(o.num)}">${$t(o.nombre)}</td><td>${li(l.best)} ${s(l.best)}</td>${i?"":`<td>+${o.ult}</td><td><b>${o.puntos}</b></td>`}</tr>`}).join("")}</table>${Ut(hu(oe)?"sigmapa":"final",hu(oe)?"Siguiente mapa \u25B6":i?"Terminar \u25B6":"Ver el podio \u25B6",1)}`,"lado")}function Gw(){let n=b0(oe),e=n.map(r=>oe.jug[r]),t=e.length===1;Re="final",Ws(!1),Rr();try{localStorage.removeItem("ca.partida")}catch{}Xo();let i=e[0];i.puntos&&(Ci.viste(Xu(i.num),i.num),Lo(),Lw());let s=(r,a)=>e[r]?`<div><b>${$t(e[r].nombre)}</b><i style="--c:${_i(e[r].num)};height:${a}%">${r+1}</i></div>`:"<div></div>";Nn(`<p class="sub">Final \xB7 ${oe.mapas} ${oe.mapas===1?"mapa":"mapas"}</p><h2 style="color:${_i(i.num)}">${i.puntos?(t?"":"\u{1F3C6} ")+$t(i.nombre):"Sin ganador"}</h2>${t?"":`<div class="podio">${s(1,58)}${s(0,78)}${s(2,42)}</div>`}<table>${e.map((r,a)=>`<tr><td>${a+1}</td><td style="color:${_i(r.num)}">${$t(r.nombre)}</td><td>${r.victorias} ${r.victorias===1?"mapa":"mapas"}</td><td><b>${r.puntos}</b> puntos</td></tr>`).join("")}</table>${Ut("start","Revancha",1)}${Ut("menu","Men\xFA")}`,"lado","menu")}function Hf(n){if(!oe?.m||n&&!hu(oe))return;let{casa:e,oro:t,firma:i,...s}=Rt,r={v:1,fis:$e.ver,cuando:Date.now(),P:oe,mapa:{...s,casa:{t:e.t,cp:e.cp,f:e.f,k:e.k}}};ba("ca.partida",r)||ba("ca.partida",{...r,P:{...oe,m:{...oe.m,ghost:null}}})}async function kw(){let n=Ag();if(!n)return Js();wr(),Nf(),Vi&&Zu(1);let e=++An;oe=n.P,Nn(""),Re="obra",zt={fase:"busca",t:0},Vs=1;let t=n.mapa;t.casa=await Nd(t.layout,t.y0),e===An&&(await Ju(200),!(!await Ea(t)||e!==An)&&(Vs=0,oe.m.cur>=0&&oe.m.j[oe.m.cur].fuel>0&&oe.m.cur!==oe.m.lider||oe.jug.length===1&&oe.m.j[0].fuel>0?Pf():qo()))}function Wu(){if(sn||Re!=="run"&&Re!=="count")return;sn=!0,Cr(null);let n=(e,t,i)=>Ut(e,t+(i&&pt.visto?` <small>${i}</small>`:""));Nn(`<h2>Pausa</h2>${Ut("resume","Seguir",1)}${n("retry","Reiniciar vuelta",us()?"B":"\u25CB")}${n("control","Volver al \xFAltimo control",us()?"Y":"\u25B3")}${oe.jug.length>1?Ut("pasa","Pasar el mando sin gastar m\xE1s"):""}<div class="dosb">${Ut("camara","\u{1F4F7} C\xE1mara")}${Ut("mute","\u{1F50A} Sonido")}${Ut("musica","\u{1F3B5} M\xFAsica")}</div>${Ut("ayuda","\u{1F3AE} Mando y reglas")}${Ut("menu","Salir al men\xFA")}`,"lado","resume")}function ko(){sn=!1,Nn(""),Ho=0}function Qw(){sn=!1;let n=oe.m.cur,e=uu(oe);if(e===n||e<0)return oe.m.cur=n,oe.m.listo=!1,oi("No hay a qui\xE9n pas\xE1rselo"),ko();Hf(),Pf()}function Br(n){wr(),n!=="ayuda"&&n!=="camara"&&$d(),{start:Nw,sigue:kw,nombres:Iw,ayuda:xg,prueba:Rw,menu:Js,final:Gw,turno:qo,go:()=>Uf(2.4),otro:()=>{oe.vistos?.pop(),Ff()},sigmapa:vg,resume:ko,retry:()=>{ko(),Re==="run"&&Of()},control:()=>{ko(),bg()},pasa:Qw,pantalla:()=>Zu(),volver:()=>{sn?(sn=!1,Wu()):Js()},camara:()=>{Qt.modo^=1,oi(Qt.modo?"C\xE1mara en el cap\xF3":"C\xE1mara de detr\xE1s","#fff",900)},mute:()=>oi(of()?"Sonido apagado":"Sonido encendido"),musica:()=>{Ue.music=!Ue.music,If(),rf(Ue.music),oi(Ue.music?"M\xFAsica encendida":"M\xFAsica apagada")}}[n]?.()}Ve("#over").addEventListener("click",n=>{let e=n.target.closest("[data-f]");if(e){Sf(e.dataset.f,+(n.target.closest("[data-d]")?.dataset.d||1));return}let t=n.target.closest("[data-a]");t&&Br(t.dataset.a)});Ve("#over").addEventListener("input",n=>{n.target.dataset.i!=null&&(Ue.names[+n.target.dataset.i]=n.target.value,If())});function _g(n){if(n==="sinmando"){Re==="menu"&&Js();return}if(n==="conectado"){oi("\u{1F3AE} Mando conectado","#8cff2e"),Go=!0,Uu();return}if(n==="desconectado")return oi("\u{1F3AE} Mando desconectado","#ffc21a"),Wu();if(n==="mudo")return Br("mute");if(n==="pantalla")return Zu();if(ju()){if(Yu){(n==="escape"||n==="enter")&&Br("ayuda");return}let e=Df(),t=e[Tr];if(/^(arriba|abajo|izq|der)$/.test(n))return Go=!0,/izq|der/.test(n)&&t?.dataset.f?Sf(t.dataset.f,n==="der"?1:-1):(Tr+=/arriba|izq/.test(n)?-1:1,Iu()),Uu();if(/^(ok|enter|espacio)$/.test(n)){let i=Go||n==="ok"?t:e.find(s=>s.classList.contains("big"));return i?i.dataset.f?(Sf(i.dataset.f,1),Uu()):Br(i.dataset.a):void 0}if(/^(o|escape|borra)$/.test(n)){_f&&Br(_f);return}n==="pausa"&&(sn?ko():e.find(i=>i.classList.contains("big"))?.click());return}if(Re==="obra"){/^(ok|enter|espacio|o)$/.test(n)&&Ow();return}if(Re==="result"){Sn.t>.55&&/^(ok|enter|espacio|o|reinicia|borra)$/.test(n)&&qo();return}/^(o|reinicia|borra)$/.test(n)?Of():/^(control|enter)$/.test(n)?bg():/^(pausa|escape)$/.test(n)?Wu():n==="camara"&&Br("camara")}z0(Ve("#vol"),Ve("#pomo"),Ve("#tb"),()=>wr());Ve("#tx").addEventListener("click",()=>Vd("reinicia"));Ve("#tp").addEventListener("click",()=>Vd("pausa"));document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("visibilitychange",()=>{document.hidden?Wu():oe&&Nf()});async function Sg(){if(!(!Gu||!/^https?:$/.test(location.protocol)||Re!=="menu"))try{let n=(await(await fetch("version.json?"+Date.now(),{cache:"no-store"})).json()).juego;if(!/^[0-9a-f]{8}$/.test(n)||n===Gu||sessionStorage.getItem("ca.ver")===n||Re!=="menu")return;sessionStorage.setItem("ca.ver",n);let e=new URL(location.href);e.searchParams.set("v",n),location.replace(e)}catch{}}setTimeout(Sg,1500);setInterval(Sg,6e4);var Wo=!1,zs=0,Gf=0,Ou=0,pf=!1,mf=1,gf=0,Af=0,xf=0,Ir={steer:0,gas:1,brake:0};var Tf=0,gn={hit:0,lado:0,cae:0},vf={steer:0,gas:0,brake:.35,digital:!1};function Mf(n,e){let t=he.fell;he.recoloca=0,cu(it,he,n,e),he.hit>gn.hit&&(gn.hit=he.hit,gn.lado=he.raspaLado),he.landed>gn.cae&&(gn.cae=he.landed),(he.fell!==t||he.recoloca)&&(Sa(),Re==="run"&&he.fell!==t&&Wi(900,.3,.25,200))}function zw(n){if(Re==="count"){let e=Math.ceil(Po/.8);Po-=n;let t=Math.ceil(Po/.8);Po<=0?(Re="run",Vu(Ve("#count"),""),nn(880,.45),oi("\xA1YA!","#8cff2e",550)):t!==e&&t>0&&(Vu(Ve("#count"),t),nn(440,.16))}else if(Re==="run"){let e=ps();if(Wo&&(Ir=da(it,he,Cf)),Mf(Wo?Ir:bi,n),e.fuel-=n,Pu+=n,Pu>=1/30){Pu-=1/30;let t=he.p,i=he.q,s=Math.round;ku.push([s(t[0]*100)/100,s(t[1]*100)/100,s(t[2]*100)/100,s(i[0]*1e3)/1e3,s(i[1]*1e3)/1e3,s(i[2]*1e3)/1e3,s(i[3]*1e3)/1e3])}if(Qs<it.cps.length&&he.sTot>=it.cps[Qs]){let t=Ko(),i=Math.round(he.t*100)/100,s=t.cp&&t.cp.length===it.cps.length?t.cp[Qs]:null,r=s==null?null:i-s;r!=null&&(Gf=r),Qu.push(i),ds={s:it.cps[Qs],d:Ki(he.d,-6,6),v:Math.max(18,he.vel)},Ef("CONTROL "+(Qs+1),r==null?li(i):cg(r),r==null?"#fff":r<=0?"#8cff2e":"#ff6b5e"),nf(Qs,r==null||r<=0),Qs++}he.done?(e.fuel<=0&&(e.fuel=0),Bf("vuelta")):e.fuel<=0&&(e.fuel=0,Bf("seca"))}else if(Re==="result"){if(he.vel>.5){he.done=!1;let e=he.t,t=he.sTot;he.sTot=0;let i=da(it,he);vf.steer=i.steer,vf.brake=he.vel>14?.35:0,Mf(vf,n),he.t=e,he.sTot=t}}else Re==="menu"&&(Ir=da(it,he,Cf),Mf(Ir,n),he.done&&(he=fr(it),Sa()))}function Eg(n){if(!(sn||!it)){if(Re==="obra"&&Uw(n),Re==="result"&&(Sn.t+=n,Sn.t>Sn.dura))return qo();if(/run|count|result|menu/.test(Re)){for(Hu+=n;Hu>=Ls;)zo.p.copy(Ca.p),zo.q.copy(Ca.q),zw(Ls),bf(Ca),Hu-=Ls;Vw(n)}}}var br=new H,Fo=new H,yf=new H,_r=new H,wf=[0,0,0,0],sg=0;function Lu(n,e){if(Re==="run"&&(J0(n,e),Vi&&n>.3&&ai-sg>.12)){sg=ai;try{navigator.vibrate?.(Math.min(60,e*n*.4))}catch{}}}function Vw(n){if(gf-=n,Af-=n,xf-=n,br.fromArray(he.n),Fo.fromArray(he.v),gn.hit>2?(Qt.sacude(Math.min(1.2,gn.hit/22)),gf<=0&&(qd(Math.min(1,gn.hit/25)),gf=.18,Lu(Math.min(1,gn.hit/18),90+gn.hit*6)),fs.chispa(_r.fromArray(Td(he,-gn.lado*1.05,-.05,1.8)),br,Fo,Math.min(3,gn.hit/6))):he.raspa>.8&&he.vel>15&&xf<=0&&(xf=.03,fs.chispa(_r.fromArray(Td(he,-he.raspaLado*1.05,-.1+Math.random()*.3,Math.random()*3.6-1.8)),br,Fo,.5),Lu(.22,40)),gn.cae>4){let a=Math.min(1,gn.cae/24);if(Qt.sacude(a*.9),Yd(a),Lu(a,160),a>.3)for(let o=0;o<4;o++)fs.golpe(_r.fromArray(Bd(he,o)),br,Fo,a)}gn.hit=gn.cae=0,he.boostT>0&&!pf&&(Zd(),Lu(.35,260)),pf=he.boostT>0,zs=pf?1:Math.max(0,zs-n*2.2),he.marcha!==mf&&(he.marcha>mf&&he.gas>.5&&(Ou=1,jd()),mf=he.marcha),Ou=Math.max(0,Ou-n*7);let e=Ki((he.dr-.15)*1.2,0,1)*Ki(he.vel/25,0,1),t=he.gas>.6&&he.vel<9&&Re==="run"?1-he.vel/9:0,i=he.brake>.1&&he.vel>8?.5:0,s=0;for(let a=0;a<4;a++)wf[a]=he.toca[a]?Math.max(he.e.desl[a]?Math.max(e*(a<2?.6:1),i,.16):0,a>1?t*.8:0):0,s=Math.max(s,wf[a]);he.chirria=he.air?0:s*1.15;let r=Af<=0;s>.05&&yf.fromArray(he.l);for(let a=0;a<4;a++){let o=wf[a];if(o<.05){fs.marca(a,_r,br,yf,0,0);continue}_r.fromArray(Bd(he,a)),fs.marca(a,_r,br,yf,o,a<2?.13:.16),r&&o>.22&&fs.humo(_r,Fo,br,Math.min(1,o*1.1))}r&&(Af=1/48)}var Sr={comp:null,delta:0,vel:0,brake:0,boost:0,dr:0},Er={vel:0,turbo:0,velo:0,golpe:0,t:0,coche:null};function Qo(n,e){if(!it)return;ai+=n,hf+=Ki(Vs-hf,-n*4.2,n*4.2),Uo=Math.max(0,Uo-n*1.6);let t=Re==="run"||Re==="menu",i=Re==="obra";No.lerpVectors(zo.p,Ca.p,e),Du.slerpQuaternions(zo.q,Ca.q,e),Ci.root.position.copy(No),Ci.root.quaternion.copy(Du),i?(zt.fase==="sube"||zt.fase==="remata"?Qt.obra(n,it,Math.min(zt.s,it.length-60),ai):zt.fase==="paseo"?Qt.dron(n,it,zt.s,ai,{alto:24,atras:70}):Qt.general(n,fg,ai),Qt.lado(ju()&&innerWidth>innerHeight?.55:0)):/ready|podio|final/.test(Re)?(Qt.escaparate(n,No,Du,he,ai),Qt.lado(1)):(Qt.carrera(n,No,Du,he,it,zs),Qt.lado(Re==="menu"?.75:0));let s=!i&&!(Qt.modo===1&&/run|count|result/.test(Re));Ci.root.visible=s,Ci.detalle(/ready|podio|final/.test(Re)),ze.uNorte.value.fromArray(he.q2.n),s&&(Sr.comp=he.comp,Sr.delta=Re==="ready"?Math.sin(ai*.8)*.35:he.delta,Sr.vel=t||Re==="result"?he.vel:0,Sr.brake=Re==="menu"?Ir.brake:Re==="result"?.4:Re==="run"?Wo?Ir.brake:bi.brake:0,Sr.boost=Math.max(zs,Ou*.45),Sr.dr=he.dr,Ci.mueve(Sr,n,ai));let r=Re==="run"?Ko():null,a=r?.ghost,o=Math.floor(he.t*30);if(wi.root.visible=!!a&&o<a.length,wi.root.visible){let c=a[o],u=a[Math.min(a.length-1,o+1)],d=he.t*30-o;wi.root.position.set(uf(c[0],u[0],d),uf(c[1],u[1],d),uf(c[2],u[2],d)),wi.root.quaternion.set(c[3],c[4],c[5],c[6]).slerp(Sw.set(u[3],u[4],u[5],u[6]),d),wi.mat.uniforms.a.value=Ki((wi.root.position.distanceTo(No)-2)/7,.1,1),wi.col!==r.color&&wi.color(wi.col=r.color)}fs.paso(sn?0:n,ot.h);let l=he.vel/91;Er.vel=t?Math.max(0,l-.42)*.95+zs*.45:0,Er.turbo=t?zs:0,Er.velo=hf,Er.golpe=Uo*Uo,Er.t=ai,Er.coche=s?Ci.root:null,s||(ze.uCocheN.value=0),ot.dibuja(Qt.c,Er)}var _a={},Nu=(n,e)=>{_a[n]!==e&&(_a[n]=e,Ve(n).textContent=e)},rg=(n,e)=>{let t=n+"~";_a[t]!==e&&(_a[t]=e,Ve(n).style.transform=e)};function Jw(){let n=Vo(),e=Ko();Ve("#hud").style.setProperty("--jug",_i(n.num)),Ve("#quien b").textContent=n.nombre,Ve("#mapa div").innerHTML=`<small>Mapa ${oe.n} de ${oe.mapas}</small>${$t(Rt.nombre)}`,Ve("#rivalt div").innerHTML=`<small>A batir</small> ${li(e.t)} <small>${$t(e.nombre)}</small>`;let t=ps().best,i=t==null?4:Rt.oro.findIndex(r=>t<=r[1]),s=Rt.oro.slice(0,i<0?4:i).slice(-2);Ve("#meds div").textContent=s.length?s.map(r=>r[0]+" "+li(r[1])).join("  "):"\u{1F48E} \xA1Todas las medallas!",Bg(),$u(1)}function Bg(){let n=Co(oe),e=oe.m.cur,t=n;if(n.length>8){let i=n.indexOf(e);t=n.slice(0,8),i>7&&(t=[...n.slice(0,7),e])}Ve("#tabla").innerHTML=oe.jug.length===1?`<div class="tf yo"><em>Tu mejor</em>${li(ps().best)}</div>`:t.map(i=>{let s=oe.jug[i],r=oe.m.j[i];return`<div class="tf${i===e?" yo":""}${r.fuel<=0&&i!==oe.m.lider?" no":""}"><span>${r.best==null?"\xB7":n.indexOf(i)+1}</span><em style="color:${_i(s.num)}">${i===oe.m.lider?"\u{1F451} ":""}${$t(s.nombre)}</em>${li(r.best)}<u><i data-g="${i}" style="transform:scaleX(${(r.fuel/oe.gasolina).toFixed(3)})"></i></u></div>`}).join("")}function $u(n){if(!oe?.m||oe.m.cur<0||!/run|count|result/.test(Re))return;let e=ps(),t=e.fuel/oe.gasolina;Nu("#time",li(Re==="count"?0:he.t)),Nu("#kmh",String(Math.round(he.vel*3.6))),Nu("#mar",Re!=="count"&&he.vel>2?he.marcha+"\xAA":"N"),rg("#rpm i",`scaleX(${Ki(Re==="count"?bi.gas*.6:he.rpm,.04,1).toFixed(2)})`),rg("#fuelbar",`scaleX(${t.toFixed(4)})`),Nu("#fuels",(e.fuel<10?e.fuel.toFixed(1):Math.ceil(e.fuel))+" s");let i=e.fuel<10?"low":t<.35?"med":"";if(_a.dep!==i&&(Ve("#dep").className=_a.dep=i),n||ai-Tf>.5){Tf=ai;let s=Ve(`[data-g="${oe.m.cur}"]`);s&&(s.style.transform=`scaleX(${t.toFixed(3)})`)}}function Tg(){Re==="run"&&!sn?Cr({v:he.vel,gas:Wo?Ir.gas:bi.gas,marcha:he.marcha,aire:he.air,chirria:he.chirria||0,raspa:he.raspa,cambio:he.cambio,turbo:he.boostT,rpm:he.rpm}):Re==="count"&&!sn?Cr({v:0,gas:bi.gas,marcha:1,aire:!1,chirria:0,raspa:0,parado:!0}):Cr(null),ks.state=Re,ks.paused=sn,ks.v=Re==="run"?he.vel:0,ks.turbo=zs,ks.on=Ue.music,ks.obra=zt&&Re==="obra"?zt.fase==="sube"?zt.s/it.length:zt.fase==="busca"?0:1:0,ks.delante=Re==="result"?!!Sn?.x?.lider:Gf<=0,af(ks)}var ks={},Ho=0,Hu=0,Ig=!1,ag=0,Ww=/[?&]diag/.test(location.search),og=0;function Rg(n){if(requestAnimationFrame(Rg),Dg++,Ig){Ho=n;return}let e=Ho?(n-Ho)/1e3:1/60;Ho=n;let t=V0(Math.min(.1,e));bi.steer=pt.steer,bi.gas=pt.gas,bi.brake=pt.brake,bi.digital=pt.digital;for(let s=0;s<t.length;s++)_g(t[s]);if(Yu&&Dw(Math.min(.1,e)),!it)return;let i=wa.suaviza(e);if(Ue.quality==="auto"&&!document.hidden&&e<.25){let s=wa.vigila(e,ot,Re!=="run");s===2?(ot.calidad(hg()),ba("ca.cal",ot.nivel)):s&&ot.nivel+s>=0&&ot.nivel+s<=3&&(s<0||!lg)&&(s>0&&(lg=!0),ot.escala=1,ot.calidad(ot.nivel+s),ba("ca.cal",ot.nivel))}if(Eg(i),Re==="run"&&!sn){let s=ps().fuel;s<10&&(ag-=i)<=0&&(nn(990,.08,"square",.1),ag=Math.max(.25,s/10))}Tg(),$u(),Qo(sn?0:i,sn?1:Hu/Ls),Ww&&(og+=e)>.5&&(og=0,Ve("#diag").textContent=`${wa.fps.toFixed(0)} fps \xB7 refresco ${(1/wa.T).toFixed(0)} Hz \xB7 gr\xE1fica ${ot.gpu?ot.gpu.toFixed(1)+" ms":"sin medir"}
calidad ${ot.nivel} \xB7 nitidez ${ot.escala.toFixed(2)} \xB7 ${ot.w}\xD7${ot.h}
${ot.r.info.render.calls} dibujos \xB7 ${(ot.r.info.render.triangles/1e3).toFixed(0)}k tri\xE1ngulos
${Fu.slice(0,70)}`)}var lg=!1,Dg=0;async function Kw(){Rf();let n=await qu(Ue.modo==="fijos"?Ue.circ:Math.floor(Math.random()*ki.length));await Ea(n),Vs=0,Js(),requestAnimationFrame(Rg)}window.__ca={get state(){return Re},get P(){return oe},get car(){return he},get tr(){return it},get mapa(){return Rt},get record(){return on},get nivel(){return ot.nivel},get obra(){return zt},get fin(){return Sn},get reinicios(){return pg},get cuadros(){return Dg},get paused(){return sn},action:Br,suceso:_g,cfg:Ue,inp:bi,ent:pt,scene:ot.es,cam:Qt,renderer:ot.r,M:ot,U:ze,A:cf,ritmo:wa,menu:Js,stop(n=!0){Ig=n},auto(n){Wo=n},quality(n){Ue.quality=n,Rf()},manda(n){Object.assign(bi,n)},prisa(n=!0){Mg=n},async mapaFijo(n){An++;let e=await qu(n);return await Ea(e),Re==="menu"&&Lf(),e.nombre},async azar(n,e){return await Ff(n,e),Rt.nombre},dibuja:()=>Qo(1/60,1),run(n,e=!0){let t=Math.max(1,Math.round(n*60));for(let i=0;i<t;i++)if(yr.t+=1/60,Eg(1/60),Tg(),t-i<150){let s=ot.dibuja;ot.dibuja=()=>{},Qo(1/60,1),ot.dibuja=s}$u(1),e&&Qo(1/60,1)}};Kw().catch(n=>{let e=Ve("#over .sub");throw e&&(e.textContent="El juego no ha podido arrancar ("+(n?.message||"error")+"). Recarga la p\xE1gina."),n});})();
