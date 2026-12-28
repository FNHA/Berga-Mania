(()=>{var Og=Object.defineProperty;var Hg=(n,t)=>{for(var e in t)Og(n,e,{get:t[e],enumerable:!0})};var Np=0,Ph=1,Fp=2;var sr=1,Pp=2,ea=3,Ni=0,en=1,Ye=2,rr=0,Es=1,gi=2,Uh=3,Oh=4,Up=5;var ar=100,Op=101,Hp=102,Gp=103,kp=104,Qp=200,zp=201,Vp=202,Jp=203,Hh=204,Gh=205,Wp=206,Kp=207,Xp=208,qp=209,Yp=210,jp=211,Zp=212,$p=213,tm=214,Dl=0,Ll=1,Nl=2,vs=3,Fl=4,Pl=5,Ul=6,Ol=7,kh=0,em=1,nm=2,Zn=0,Qh=1,zh=2,Vh=3,Jh=4,Wh=5,Kh=6,Xh=7;var qh=300,is=301,Bs=302,so=303,ro=304,Wr=1e3,Bi=1001,Hl=1002,Ne=1003,fc=1004;var Yh=1005;var He=1006,im=1007;var ss=1008;var Tn=1009,jh=1010,Zh=1011,na=1012,pc=1013,Ai=1014,On=1015,bn=1016,mc=1017,gc=1018,or=1020,$h=35902,ao=35899,td=1021,oo=1022,Hn=1023,Ii=1026,Fi=1027,Ac=1028,xc=1029,Ts=1030,vc=1031;var Mc=1033,lo=33776,co=33777,uo=33778,ho=33779,yc=35840,wc=35841,Cc=35842,bc=35843,_c=36196,Sc=37492,Ec=37496,Bc=37488,Tc=37489,fo=37490,Ic=37491,Rc=37808,Dc=37809,Lc=37810,Nc=37811,Fc=37812,Pc=37813,Uc=37814,Oc=37815,Hc=37816,Gc=37817,kc=37818,Qc=37819,zc=37820,Vc=37821,Jc=36492,Wc=36494,Kc=36495,Xc=36283,qc=36284,po=36285,Yc=36286;var Ua=2300,Gl=2301,Il=2302,Bh=2303,Th=2400,Ih=2401,Rh=2402;var sm=3200;var ed=0,rm=1,rs="",rn="srgb",Oa="srgb-linear",Ha="linear",Ae="srgb";var Rl=7680;var am=519,om=512,lm=513,cm=514,nd=515,um=516,hm=517,id=518,sd=519,rd=35044,ia=35048;var ad="300 es",Yn=2e3,Kr=2001;function Gg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var kg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kg.Float16Array=Float16Array);function Qg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dm(){let n=Ga("canvas");return n.style.display="block",n}var $f={},Xr=null;function ka(...n){let t="THREE."+n.shift();Xr?Xr("log",t,...n):console.log(t,...n)}function fm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Gt(...n){n=fm(n);let t="THREE."+n.shift();if(Xr)Xr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function zt(...n){n=fm(n);let t="THREE."+n.shift();if(Xr)Xr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ti(...n){let t=n.join(" ");t in $f||($f[t]=!0,Gt(...n))}function pm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var mm={[Dl]:Dl,[Nl]:Ul,[Fl]:Fl,[vs]:Pl,[Ll]:Ll,[Ul]:Nl,[Ol]:Ol,[Pl]:vs},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ih=Math.PI/180,kl=180/Math.PI;function lr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function zg(n,t){return(n%t+t)%t}function sh(n,t,e){return(1-e)*n+e*t}function jc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Zc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Am(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],m=r[a+1],A=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==m||u!==A){let p=l*h+c*m+u*A+d*x;p<0&&(h=-h,m=-m,A=-A,x=-x,p=-p);let f=1-o;if(p<.9995){let v=Math.acos(p),_=Math.sin(v);f=Math.sin(f*v)/_,o=Math.sin(o*v)/_,l=l*f+h*o,c=c*f+m*o,u=u*f+A*o,d=d*f+x*o}else{l=l*f+h*o,c=c*f+m*o,u=u*f+A*o,d=d*f+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],m=r[a+2],A=r[a+3];return t[e]=o*A+u*d+l*m-c*h,t[e+1]=l*A+u*h+c*d-o*m,t[e+2]=c*A+u*m+o*h-l*d,t[e+3]=u*A-o*d-l*h-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),m=l(s/2),A=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*m*A,this._y=c*m*d-h*u*A,this._z=c*u*A+h*m*d,this._w=c*u*d-h*m*A;break;case"YXZ":this._x=h*u*d+c*m*A,this._y=c*m*d-h*u*A,this._z=c*u*A-h*m*d,this._w=c*u*d+h*m*A;break;case"ZXY":this._x=h*u*d-c*m*A,this._y=c*m*d+h*u*A,this._z=c*u*A+h*m*d,this._w=c*u*d-h*m*A;break;case"ZYX":this._x=h*u*d-c*m*A,this._y=c*m*d+h*u*A,this._z=c*u*A-h*m*d,this._w=c*u*d+h*m*A;break;case"YZX":this._x=h*u*d+c*m*A,this._y=c*m*d+h*u*A,this._z=c*u*A-h*m*d,this._w=c*u*d-h*m*A;break;case"XZY":this._x=h*u*d-c*m*A,this._y=c*m*d-h*u*A,this._z=c*u*A+h*m*d,this._w=c*u*d+h*m*A;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new H,tp=new qe,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],m=i[5],A=i[8],x=s[0],p=s[3],f=s[6],v=s[1],_=s[4],w=s[7],C=s[2],y=s[5],g=s[8];return r[0]=a*x+o*v+l*C,r[3]=a*p+o*_+l*y,r[6]=a*f+o*w+l*g,r[1]=c*x+u*v+d*C,r[4]=c*p+u*_+d*y,r[7]=c*f+u*w+d*g,r[2]=h*x+m*v+A*C,r[5]=h*p+m*_+A*y,r[8]=h*f+m*w+A*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,m=c*r-a*l,A=e*d+i*h+s*m;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/A;return t[0]=d*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=m*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(t,e)),this}rotate(t){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-t)),this}translate(t,e){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ah=new Kt,ep=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),np=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vg(){let n={enabled:!0,workingColorSpace:Oa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?Ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Oa]:{primaries:t,whitePoint:i,transfer:Ha,toXYZ:ep,fromXYZ:np,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:ep,fromXYZ:np,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var ae=Vg();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rr,Ql=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Rr===void 0&&(Rr=Ga("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Rr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ga("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zi(e[i]/255)*255):e[i]=Zi(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jg=0,qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oh(s[a].image)):r.push(oh(s[a]))}else r=oh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function oh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ql.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var Wg=0,lh=new H,wn=class n extends Ri{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=He,a=ss,o=Hn,l=Tn,c=n.DEFAULT_ANISOTROPY,u=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=lr(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wr:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wr:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=qh;wn.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],A=l[9],x=l[2],p=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(A-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(A+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,w=(m+1)/2,C=(f+1)/2,y=(u+h)/4,g=(d+x)/4,M=(A+p)/4;return _>w&&_>C?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=y/i,r=g/i):w>C?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=y/s,r=M/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=g/r,s=M/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-A)*(p-A)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-A)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zl=class extends Ri{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends zl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Qa=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var jt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,d,h,m,A,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,d,h,m,A,x,p)}set(t,e,i,s,r,a,o,l,c,u,d,h,m,A,x,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=m,f[7]=A,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),a=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,m=a*d,A=o*u,x=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=m+A*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=A+m*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,m=l*d,A=c*u,x=c*d;e[0]=h+x*o,e[4]=A*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-A,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,m=l*d,A=c*u,x=c*d;e[0]=h-x*o,e[4]=-a*d,e[8]=A+m*o,e[1]=m+A*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,m=a*d,A=o*u,x=o*d;e[0]=l*u,e[4]=A*c-m,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=m*c-A,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,m=a*c,A=o*l,x=o*c;e[0]=l*u,e[4]=x-h*d,e[8]=A*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*d+A,e[10]=h-x*d}else if(t.order==="XZY"){let h=a*l,m=a*c,A=o*l,x=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=a*u,e[9]=m*d-A,e[2]=A*d-m,e[6]=o*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kg,t,Xg)}lookAt(t,e,i){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ms.crossVectors(i,Fn),ms.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ms.crossVectors(i,Fn)),ms.normalize(),tl.crossVectors(Fn,ms),s[0]=ms.x,s[4]=tl.x,s[8]=Fn.x,s[1]=ms.y,s[5]=tl.y,s[9]=Fn.y,s[2]=ms.z,s[6]=tl.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],m=i[13],A=i[2],x=i[6],p=i[10],f=i[14],v=i[3],_=i[7],w=i[11],C=i[15],y=s[0],g=s[4],M=s[8],T=s[12],B=s[1],D=s[5],U=s[9],b=s[13],I=s[2],N=s[6],F=s[10],P=s[14],k=s[3],L=s[7],V=s[11],tt=s[15];return r[0]=a*y+o*B+l*I+c*k,r[4]=a*g+o*D+l*N+c*L,r[8]=a*M+o*U+l*F+c*V,r[12]=a*T+o*b+l*P+c*tt,r[1]=u*y+d*B+h*I+m*k,r[5]=u*g+d*D+h*N+m*L,r[9]=u*M+d*U+h*F+m*V,r[13]=u*T+d*b+h*P+m*tt,r[2]=A*y+x*B+p*I+f*k,r[6]=A*g+x*D+p*N+f*L,r[10]=A*M+x*U+p*F+f*V,r[14]=A*T+x*b+p*P+f*tt,r[3]=v*y+_*B+w*I+C*k,r[7]=v*g+_*D+w*N+C*L,r[11]=v*M+_*U+w*F+C*V,r[15]=v*T+_*b+w*P+C*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],m=t[14],A=t[3],x=t[7],p=t[11],f=t[15],v=l*m-c*h,_=o*m-c*d,w=o*h-l*d,C=a*m-c*u,y=a*h-l*u,g=a*d-o*u;return e*(x*v-p*_+f*w)-i*(A*v-p*C+f*y)+s*(A*_-x*C+f*g)-r*(A*w-x*y+p*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],m=t[11],A=t[12],x=t[13],p=t[14],f=t[15],v=e*o-i*a,_=e*l-s*a,w=e*c-r*a,C=i*l-s*o,y=i*c-r*o,g=s*c-r*l,M=u*x-d*A,T=u*p-h*A,B=u*f-m*A,D=d*p-h*x,U=d*f-m*x,b=h*f-m*p,I=v*b-_*U+w*D+C*B-y*T+g*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return t[0]=(o*b-l*U+c*D)*N,t[1]=(s*U-i*b-r*D)*N,t[2]=(x*g-p*y+f*C)*N,t[3]=(h*y-d*g-m*C)*N,t[4]=(l*B-a*b-c*T)*N,t[5]=(e*b-s*B+r*T)*N,t[6]=(p*w-A*g-f*_)*N,t[7]=(u*g-h*w+m*_)*N,t[8]=(a*U-o*B+c*M)*N,t[9]=(i*B-e*U-r*M)*N,t[10]=(A*y-x*w+f*v)*N,t[11]=(d*w-u*y-m*v)*N,t[12]=(o*T-a*D-l*M)*N,t[13]=(e*D-i*T+s*M)*N,t[14]=(x*_-A*C-p*v)*N,t[15]=(u*C-d*_+h*v)*N,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,m=r*u,A=r*d,x=a*u,p=a*d,f=o*d,v=l*c,_=l*u,w=l*d,C=i.x,y=i.y,g=i.z;return s[0]=(1-(x+f))*C,s[1]=(m+w)*C,s[2]=(A-_)*C,s[3]=0,s[4]=(m-w)*y,s[5]=(1-(h+f))*y,s[6]=(p+v)*y,s[7]=0,s[8]=(A+_)*g,s[9]=(p-v)*g,s[10]=(1-(h+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ui.copy(this);let c=1/a,u=1/o,d=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=d,ui.elements[9]*=d,ui.elements[10]*=d,e.setFromRotationMatrix(ui),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Yn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),m=(i+s)/(i-s),A,x;if(l)A=r/(a-r),x=a*r/(a-r);else if(o===Yn)A=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Kr)A=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Yn,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),m=-(i+s)/(i-s),A,x;if(l)A=1/(a-r),x=a/(a-r);else if(o===Yn)A=-2/(a-r),x=-(a+r)/(a-r);else if(o===Kr)A=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=A,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Dr=new H,ui=new jt,Kg=new H(0,0,0),Xg=new H(1,1,1),ms=new H,tl=new H,Fn=new H,ip=new jt,sp=new qe,jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ip.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ip,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sp.setFromEuler(this),this.setFromQuaternion(sp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qg=0,rp=new H,Lr=new qe,Ki=new jt,el=new H,Ia=new H,Yg=new H,jg=new qe,ap=new H(1,0,0),op=new H(0,1,0),lp=new H(0,0,1),cp={type:"added"},Zg={type:"removed"},Nr={type:"childadded",child:null},ch={type:"childremoved",child:null},uh=!0,hh=!0,Cn=class n extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new jn,i=new qe,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Kt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=uh,this.matrixWorldAutoUpdate=hh,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(ap,t)}rotateY(t){return this.rotateOnAxis(op,t)}rotateZ(t){return this.rotateOnAxis(lp,t)}translateOnAxis(t,e){return rp.copy(t).applyQuaternion(this.quaternion),this.position.add(rp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ap,t)}translateY(t){return this.translateOnAxis(op,t)}translateZ(t){return this.translateOnAxis(lp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?el.copy(t):el.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Ia,el,this.up):Ki.lookAt(el,Ia,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(Ki),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cp),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zg),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cp),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,t,Yg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,jg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),m=a(t.animations),A=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),A.length>0&&(i.nodes=A)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hh=t}};Cn.DEFAULT_UP=new H(0,1,0);var fn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$g={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),f=this._getHandJoint(c,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,A=.005;c.inputState.pinching&&h>m+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=m-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},xm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},qs={h:0,s:0,l:0};function dh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var _t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=zg(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=dh(a,r,t+1/3),this.g=dh(a,r,t),this.b=dh(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=xm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ae.workingToColorSpace(dn.copy(this),t),Math.round(oe(dn.r*255,0,255))*65536+Math.round(oe(dn.g*255,0,255))*256+Math.round(oe(dn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(dn.copy(this),e);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=rn){ae.workingToColorSpace(dn.copy(this),t);let e=dn.r,i=dn.g,s=dn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(qs),hi.s===0&&(hi.h=qs.h),qs.s===0&&(qs.h=hi.h);let i=sh(hi.h,qs.h,e),s=sh(hi.s,qs.s,e),r=sh(hi.l,qs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new _t;_t.NAMES=xm;var Di=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new H,Xi=new H,fh=new H,qi=new H,Fr=new H,Pr=new H,up=new H,ph=new H,mh=new H,gh=new H,Ah=new ye,xh=new ye,vh=new ye,Va=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),Xi.subVectors(i,e),fh.subVectors(t,e);let a=di.dot(di),o=di.dot(Xi),l=di.dot(fh),c=Xi.dot(Xi),u=Xi.dot(fh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(c*l-o*u)*h,A=(a*u-o*l)*h;return r.set(1-m-A,A,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ah.setScalar(0),xh.setScalar(0),vh.setScalar(0),Ah.fromBufferAttribute(t,e),xh.fromBufferAttribute(t,i),vh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ah,r.x),a.addScaledVector(xh,r.y),a.addScaledVector(vh,r.z),a}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),Xi.subVectors(t,e),di.cross(Xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),di.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Fr.subVectors(s,i),Pr.subVectors(r,i),ph.subVectors(t,i);let l=Fr.dot(ph),c=Pr.dot(ph);if(l<=0&&c<=0)return e.copy(i);mh.subVectors(t,s);let u=Fr.dot(mh),d=Pr.dot(mh);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Fr,a);gh.subVectors(t,r);let m=Fr.dot(gh),A=Pr.dot(gh);if(A>=0&&m<=A)return e.copy(r);let x=m*c-l*A;if(x<=0&&c>=0&&A<=0)return o=c/(c-A),e.copy(i).addScaledVector(Pr,o);let p=u*A-m*d;if(p<=0&&d-u>=0&&m-A>=0)return up.subVectors(r,s),o=(d-u)/(d-u+(m-A)),e.copy(s).addScaledVector(up,o);let f=1/(p+x+h);return a=x*f,o=h*f,e.copy(i).addScaledVector(Fr,a).addScaledVector(Pr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nl.copy(i.boundingBox)),nl.applyMatrix4(t.matrixWorld),this.union(nl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ra),il.subVectors(this.max,Ra),Ur.subVectors(t.a,Ra),Or.subVectors(t.b,Ra),Hr.subVectors(t.c,Ra),!Mh(tA,Ur,Or,Hr,il)))return!1;gs.subVectors(Or,Ur),As.subVectors(Hr,Or),Ys.subVectors(Ur,Hr);let e=[0,-gs.z,gs.y,0,-As.z,As.y,0,-Ys.z,Ys.y,gs.z,0,-gs.x,As.z,0,-As.x,Ys.z,0,-Ys.x,-gs.y,gs.x,0,-As.y,As.x,0,-Ys.y,Ys.x,0];return Mh(e,Ur,Or,Hr,il)?(sl.crossVectors(gs,As),e=[sl.x,sl.y,sl.z],Mh(e,Ur,Or,Hr,il)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new H,new H,new H,new H,new H,new H,new H,new H],fi=new H,nl=new Li,Ur=new H,Or=new H,Hr=new H,gs=new H,As=new H,Ys=new H,Ra=new H,il=new H,sl=new H,js=new H,tA=[1,0,0,0,1,0,0,0,1];function Mh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){js.fromArray(n,r);let o=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),u=i.dot(js);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Je=new H,rl=new Wt,eA=0,de=class extends Ri{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eA++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rd,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?Zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)rl.fromBufferAttribute(this,e),rl.applyMatrix3(t),this.setXY(e,rl.x,rl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Am(t,this.array)}};var Ja=class extends de{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Wa=class extends de{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ue=class extends de{constructor(t,e,i){super(new Float32Array(t),e,i)}},nA=new Li,Da=new H,yh=new H,En=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):nA.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Da.subVectors(t,this.center);let e=Da.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Da,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Da.copy(t.center).add(yh)),this.expandByPoint(Da.copy(t.center).sub(yh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},iA=0,qn=new jt,wh=new Cn,Gr=new H,Pn=new Li,La=new Li,Si=new H,al=new H,ol=new H,ge=class n extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iA++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gg(t)?Wa:Ja)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,i){return qn.makeTranslation(t,e,i),this.applyMatrix4(qn),this}scale(t,e,i){return qn.makeScale(t,e,i),this.applyMatrix4(qn),this}lookAt(t){return wh.lookAt(t),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(al.addVectors(this.boundingBox.min,Pn.min),ol.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(al),this.boundingBox.expandByPoint(ol)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];La.setFromBufferAttribute(o),this.morphTargetsRelative?(al.addVectors(Pn.min,La.min),ol.addVectors(Pn.max,La.max),Pn.expandByPoint(al),Pn.expandByPoint(ol)):(Pn.expandByPoint(La.min),Pn.expandByPoint(La.max))}Pn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Si.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Si));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Si.fromBufferAttribute(o,c),l&&(Gr.fromBufferAttribute(t,c),Si.add(Gr)),s=Math.max(s,i.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new de(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new H,l[T]=new H;let u=new H,d=new H,h=new H,m=new Wt,A=new Wt,x=new Wt,p=new H,f=new H;function v(T,B,D){c[T]=c[B]=c[D]=1,u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,B),h.fromBufferAttribute(i,D),m.fromBufferAttribute(r,T),A.fromBufferAttribute(r,B),x.fromBufferAttribute(r,D),d.sub(u),h.sub(u),A.sub(m),x.sub(m);let U=1/(A.x*x.y-x.x*A.y);isFinite(U)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(h,-A.y).multiplyScalar(U),f.copy(h).multiplyScalar(A.x).addScaledVector(d,-x.x).multiplyScalar(U),o[T].add(p),o[B].add(p),o[D].add(p),l[T].add(f),l[B].add(f),l[D].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,B=_.length;T<B;++T){let D=_[T],U=D.start,b=D.count;for(let I=U,N=Math.min(t.count,U+b);I<N;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let w=new H,C=new H,y=new H,g=new H;function M(T){y.fromBufferAttribute(s,T),g.copy(y);let B=o[T];w.copy(B),w.sub(y.multiplyScalar(y.dot(B))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),C.crossVectors(g,B);let U=C.dot(l[T])<0?-1:1;a.setXYZW(T,w.x,w.y,w.z,U)}for(let T=0,B=i.count;T<B;++T)c[T]&&M(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,d=new H;if(t)for(let h=0,m=t.count;h<m;h+=3){let A=t.getX(h+0),x=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,A),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,A),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(A,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Si.fromBufferAttribute(t,e),Si.normalize(),t.setXYZ(e,Si.x,Si.y,Si.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),m=0,A=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let f=0;f<u;f++)h[A++]=c[m++]}return new de(h,u,d)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],m=t(h,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rd,this.updateRanges=[],this.version=0,this.uuid=lr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function hp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=lr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Mn=new H,Ms=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Zc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Am(t,this.data.array)}},Ch=new H,sA=new H,rA=new Kt,pi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ch.subVectors(i,e).cross(sA.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||rA.getNormalMatrix(t),s=this.coplanarPoint(Ch).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},aA=0,$i=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:aA++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=Es,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Gh,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rl,this.stencilZFail=Rl,this.stencilZPass=Rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ji=new H,bh=new H,ll=new H,cl=new H,Zr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bh.copy(t).add(e).multiplyScalar(.5),ll.copy(e).sub(t).normalize(),cl.copy(this.origin).sub(bh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ll),o=cl.dot(this.direction),l=-cl.dot(ll),c=cl.lengthSq(),u=Math.abs(1-a*a),d,h,m,A;if(u>0)if(d=a*l-o,h=a*o-l,A=r*u,d>=0)if(h>=-A)if(h<=A){let x=1/u;d*=x,h*=x,m=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h<=-A?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=A?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bh).addScaledVector(ll,h),m}intersectSphere(t,e){if(t.radius<0)return null;ji.subVectors(t.center,this.origin);let i=ji.dot(this.direction),s=ji.dot(ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,m=t.z-a.z,A=e.x-a.x,x=e.y-a.y,p=e.z-a.z,f=i.x-a.x,v=i.y-a.y,_=i.z-a.z,w=Math.abs(l),C=Math.abs(c),y=Math.abs(u),g,M,T,B,D,U,b,I,N,F,P,k;if(w>=C&&w>=y?(T=l,U=d,N=A,k=f,l>=0?(g=c,M=u,B=h,D=m,b=x,I=p,F=v,P=_):(g=u,M=c,B=m,D=h,b=p,I=x,F=_,P=v)):C>=y?(T=c,U=h,N=x,k=v,c>=0?(g=u,M=l,B=m,D=d,b=p,I=A,F=_,P=f):(g=l,M=u,B=d,D=m,b=A,I=p,F=f,P=_)):(T=u,U=m,N=p,k=_,u>=0?(g=l,M=c,B=d,D=h,b=A,I=x,F=f,P=v):(g=c,M=l,B=h,D=d,b=x,I=A,F=v,P=f)),T===0)return null;let L=g/T,V=M/T,tt=1/T,it=B-L*U,Mt=D-V*U,Q=b-L*N,J=I-V*N,Y=F-L*k,at=P-V*k,Z=Y*J-at*Q,st=it*at-Mt*Y,yt=Q*Mt-J*it;if(s){if(Z<0||st<0||yt<0)return null}else if((Z<0||st<0||yt<0)&&(Z>0||st>0||yt>0))return null;let rt=Z+st+yt;if(rt===0)return null;let Nt=tt*(Z*U+st*N+yt*k);return(rt>0?Nt<0:Nt>0)?null:this.at(Nt/rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ys=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dp=new jt,Zs=new Zr,ul=new En,fp=new H,hl=new H,dl=new H,fl=new H,pp=new H,mp=new H,gp=new H,pl=new Wt,ml=new Wt,gl=new Wt,_h=new ye,Al=new ye,Ap=new H,xl=new H,le=class extends Cn{constructor(t=new ge,e=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Al.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(_h.fromBufferAttribute(a[c],e),o?Al.addScaledVector(_h,d):Al.addScaledVector(_h.sub(i),d))}i.add(Al)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(ul.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(ul,fp)===null||Zs.origin.distanceToSquared(fp)>(t.far-t.near)**2))&&(dp.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(dp),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,x=h.length;A<x;A++){let p=h[A],f=a[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let w=v,C=_;w<C;w+=3){let y=o.getX(w),g=o.getX(w+1),M=o.getX(w+2);s=vl(this,f,t,i,c,u,d,y,g,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let A=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=A,f=x;p<f;p+=3){let v=o.getX(p),_=o.getX(p+1),w=o.getX(p+2);s=vl(this,a,t,i,c,u,d,v,_,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let A=0,x=h.length;A<x;A++){let p=h[A],f=a[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let w=v,C=_;w<C;w+=3){let y=w,g=w+1,M=w+2;s=vl(this,f,t,i,c,u,d,y,g,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let A=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=A,f=x;p<f;p+=3){let v=p,_=p+1,w=p+2;s=vl(this,a,t,i,c,u,d,v,_,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function oA(n,t,e,i,s,r,a,o){let l;if(t.side===en?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ni,o),l===null)return null;xl.copy(o),xl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(xl);return c<e.near||c>e.far?null:{distance:c,point:xl.clone(),object:n}}function vl(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,hl),n.getVertexAttribute("position",l,dl),n.getVertexAttribute("position",c,fl);let u=oA(n,t,e,i,hl,dl,fl,Ap);if(u){let d=new H;Va.getBarycoord(Ap,hl,dl,fl,d),s&&(n.getVertexAttribute("uv",o,pl),n.getVertexAttribute("uv",l,ml),n.getVertexAttribute("uv",c,gl),u.uv=new Wt().addScaledVector(pl,d.x).addScaledVector(ml,d.y).addScaledVector(gl,d.z)),r&&(n.getVertexAttribute("uv1",o,pl),n.getVertexAttribute("uv1",l,ml),n.getVertexAttribute("uv1",c,gl),u.uv1=new Wt().addScaledVector(pl,d.x).addScaledVector(ml,d.y).addScaledVector(gl,d.z)),a&&(n.getVertexAttribute("normal",o,pp),n.getVertexAttribute("normal",l,mp),n.getVertexAttribute("normal",c,gp),u.normal=new H().addScaledVector(pp,d.x).addScaledVector(mp,d.y).addScaledVector(gp,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new H,materialIndex:0};Va.getNormal(hl,dl,fl,h.normal),u.face=h,u.barycoord=d}return u}var Ka=class extends wn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ne,u=Ne,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class extends de{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new jt,xp=new jt,Ml=[],vp=new Li,lA=new jt,Na=new le,Fa=new En,tr=class extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,lA)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,kr),vp.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(vp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,kr),Fa.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Fa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(i),t.ray.intersectsSphere(Fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),xp.multiplyMatrices(i,kr),Na.matrixWorld=xp,Na.raycast(t,Ml);for(let a=0,o=Ml.length;a<o;a++){let l=Ml[a];l.instanceId=r,l.object=this,e.push(l)}Ml.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,Ac,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$s=new En,cA=new Wt(.5,.5),yl=new H,ws=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,a=new pi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],m=r[7],A=r[8],x=r[9],p=r[10],f=r[11],v=r[12],_=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-a,m-u,f-A,C-v).normalize(),s[1].setComponents(c+a,m+u,f+A,C+v).normalize(),s[2].setComponents(c+o,m+d,f+x,C+_).normalize(),s[3].setComponents(c-o,m-d,f-x,C-_).normalize(),i)s[4].setComponents(l,h,p,w).normalize(),s[5].setComponents(c-l,m-h,f-p,C-w).normalize();else if(s[4].setComponents(c-l,m-h,f-p,C-w).normalize(),e===Yn)s[5].setComponents(c+l,m+h,f+p,C+w).normalize();else if(e===Kr)s[5].setComponents(l,h,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);let e=cA.distanceTo(t.center);return $s.radius=.7071067811865476+e,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(yl.x=s.normal.x>0?t.max.x:t.min.x,yl.y=s.normal.y>0?t.max.y:t.min.y,yl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mp=new jt,Jl=class n{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Mp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ws),i[s].setFromProjectionMatrix(Mp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ws),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var $r=class extends $i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wl=new H,Kl=new H,yp=new jt,Pa=new Zr,wl=new En,Sh=new H,wp=new H,Xl=class extends Cn{constructor(t=new ge,e=new $r){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Wl.fromBufferAttribute(e,s-1),Kl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Wl.distanceTo(Kl);t.setAttribute("lineDistance",new ue(i,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,t.ray.intersectsSphere(wl)===!1)return;yp.copy(s).invert(),Pa.copy(t.ray).applyMatrix4(yp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let m=Math.max(0,a.start),A=Math.min(u.count,a.start+a.count);for(let x=m,p=A-1;x<p;x+=c){let f=u.getX(x),v=u.getX(x+1),_=Cl(this,t,Pa,l,f,v,x);_&&e.push(_)}if(this.isLineLoop){let x=u.getX(A-1),p=u.getX(m),f=Cl(this,t,Pa,l,x,p,A-1);f&&e.push(f)}}else{let m=Math.max(0,a.start),A=Math.min(h.count,a.start+a.count);for(let x=m,p=A-1;x<p;x+=c){let f=Cl(this,t,Pa,l,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){let x=Cl(this,t,Pa,l,A-1,m,A-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Wl.fromBufferAttribute(o,s),Kl.fromBufferAttribute(o,r),e.distanceSqToSegment(Wl,Kl,Sh,wp)>i)return;Sh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sh);if(!(c<t.near||c>t.far))return{distance:c,point:wp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Cp=new H,bp=new H,Xa=class extends Xl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Cp.fromBufferAttribute(e,s),bp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cp.distanceTo(bp);t.setAttribute("lineDistance",new ue(i,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ql=class extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_p=new jt,Dh=new Zr,bl=new En,_l=new H,qa=class extends Cn{constructor(t=new ge,e=new ql){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,t.ray.intersectsSphere(bl)===!1)return;_p.copy(s).invert(),Dh.copy(t.ray).applyMatrix4(_p);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let A=h,x=m;A<x;A++){let p=c.getX(A);_l.fromBufferAttribute(d,p),Sp(_l,p,l,s,t,e,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let A=h,x=m;A<x;A++)_l.fromBufferAttribute(d,A),Sp(_l,A,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sp(n,t,e,i,s,r,a){let o=Dh.distanceSqToPoint(n);if(o<e){let l=new H;Dh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ya=class extends wn{constructor(t=[],e=is,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},er=class extends wn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var es=class extends wn{constructor(t,e,i=Ai,s,r,a,o=Ne,l=Ne,c,u=Ii,d=1){if(u!==Ii&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ja=class extends es{constructor(t,e=Ai,i=is,s,r,a=Ne,o=Ne,l,c=Ii){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Za=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mi=class n extends ge{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,m=0;A("z","y","x",-1,-1,i,e,t,a,r,0),A("z","y","x",1,-1,i,e,-t,a,r,1),A("x","z","y",1,1,t,i,e,s,a,2),A("x","z","y",1,-1,t,i,-e,s,a,3),A("x","y","z",1,-1,t,e,i,s,r,4),A("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(d,2));function A(x,p,f,v,_,w,C,y,g,M,T){let B=w/g,D=C/M,U=w/2,b=C/2,I=y/2,N=g+1,F=M+1,P=0,k=0,L=new H;for(let V=0;V<F;V++){let tt=V*D-b;for(let it=0;it<N;it++){let Mt=it*B-U;L[x]=Mt*v,L[p]=tt*_,L[f]=I,c.push(L.x,L.y,L.z),L[x]=0,L[p]=0,L[f]=y>0?1:-1,u.push(L.x,L.y,L.z),d.push(it/g),d.push(1-V/M),P+=1}}for(let V=0;V<M;V++)for(let tt=0;tt<g;tt++){let it=h+tt+N*V,Mt=h+tt+N*(V+1),Q=h+(tt+1)+N*(V+1),J=h+(tt+1)+N*V;l.push(it,Mt,J),l.push(Mt,Q,J),k+=6}o.addGroup(m,k,T),m+=k,h+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},$a=class n extends ge{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,d=Math.PI/2*t,h=e,m=2*d+h,A=i*2+r,x=s+1,p=new H,f=new H;for(let v=0;v<=A;v++){let _=0,w=0,C=0,y=0;if(v<=i){let T=v/i,B=T*Math.PI/2;w=-u-t*Math.cos(B),C=t*Math.sin(B),y=-t*Math.cos(B),_=T*d}else if(v<=i+r){let T=(v-i)/r;w=-u+T*e,C=t,y=0,_=d+T*h}else{let T=(v-i-r)/i,B=T*Math.PI/2;w=u+t*Math.sin(B),C=t*Math.cos(B),y=t*Math.sin(B),_=d+h+T*d}let g=Math.max(0,Math.min(1,_/m)),M=0;v===0?M=-.5/s:v===A&&(M=.5/s);for(let T=0;T<=s;T++){let B=T/s,D=B*Math.PI*2,U=Math.sin(D),b=Math.cos(D);f.x=-C*b,f.y=w,f.z=C*U,o.push(f.x,f.y,f.z),p.set(-C*b,y,C*U),p.normalize(),l.push(p.x,p.y,p.z),c.push(B+M,g)}if(v>0){let T=(v-1)*x;for(let B=0;B<s;B++){let D=T+B,U=T+B+1,b=v*x+B,I=v*x+B+1;a.push(D,U,b),a.push(U,I,b)}}}this.setIndex(a),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Bn=class n extends ge{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],m=[],A=0,x=[],p=i/2,f=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(m,2));function v(){let w=new H,C=new H,y=0,g=(e-t)/i;for(let M=0;M<=r;M++){let T=[],B=M/r,D=B*(e-t)+t;for(let U=0;U<=s;U++){let b=U/s,I=b*l+o,N=Math.sin(I),F=Math.cos(I);C.x=D*N,C.y=-B*i+p,C.z=D*F,d.push(C.x,C.y,C.z),w.set(N,g,F).normalize(),h.push(w.x,w.y,w.z),m.push(b,1-B),T.push(A++)}x.push(T)}for(let M=0;M<s;M++)for(let T=0;T<r;T++){let B=x[T][M],D=x[T+1][M],U=x[T+1][M+1],b=x[T][M+1];(t>0||T!==0)&&(u.push(B,D,b),y+=3),(e>0||T!==r-1)&&(u.push(D,U,b),y+=3)}c.addGroup(f,y,0),f+=y}function _(w){let C=A,y=new Wt,g=new H,M=0,T=w===!0?t:e,B=w===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,p*B,0),h.push(0,B,0),m.push(.5,.5),A++;let D=A;for(let U=0;U<=s;U++){let I=U/s*l+o,N=Math.cos(I),F=Math.sin(I);g.x=T*F,g.y=p*B,g.z=T*N,d.push(g.x,g.y,g.z),h.push(0,B,0),y.x=N*.5+.5,y.y=F*.5*B+.5,m.push(y.x,y.y),A++}for(let U=0;U<s;U++){let b=C+U,I=D+U;w===!0?u.push(I,I+1,b):u.push(I+1,I,b),M+=3}c.addGroup(f,M,w===!0?1:2),f+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nr=class n extends Bn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yl=class n extends ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new H,w=new H,C=new H;for(let y=0;y<e.length;y+=3)m(e[y+0],_),m(e[y+1],w),m(e[y+2],C),l(_,w,C,v)}function l(v,_,w,C){let y=C+1,g=[];for(let M=0;M<=y;M++){g[M]=[];let T=v.clone().lerp(w,M/y),B=_.clone().lerp(w,M/y),D=y-M;for(let U=0;U<=D;U++)U===0&&M===y?g[M][U]=T:g[M][U]=T.clone().lerp(B,U/D)}for(let M=0;M<y;M++)for(let T=0;T<2*(y-M)-1;T++){let B=Math.floor(T/2);T%2===0?(h(g[M][B+1]),h(g[M+1][B]),h(g[M][B])):(h(g[M][B+1]),h(g[M+1][B+1]),h(g[M+1][B]))}}function c(v){let _=new H;for(let w=0;w<r.length;w+=3)_.x=r[w+0],_.y=r[w+1],_.z=r[w+2],_.normalize().multiplyScalar(v),r[w+0]=_.x,r[w+1]=_.y,r[w+2]=_.z}function u(){let v=new H;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let w=p(v)/2/Math.PI+.5,C=f(v)/Math.PI+.5;a.push(w,1-C)}A(),d()}function d(){for(let v=0;v<a.length;v+=6){let _=a[v+0],w=a[v+2],C=a[v+4],y=Math.max(_,w,C),g=Math.min(_,w,C);y>.9&&g<.1&&(_<.2&&(a[v+0]+=1),w<.2&&(a[v+2]+=1),C<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function m(v,_){let w=v*3;_.x=t[w+0],_.y=t[w+1],_.z=t[w+2]}function A(){let v=new H,_=new H,w=new H,C=new H,y=new Wt,g=new Wt,M=new Wt;for(let T=0,B=0;T<r.length;T+=9,B+=6){v.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),w.set(r[T+6],r[T+7],r[T+8]),y.set(a[B+0],a[B+1]),g.set(a[B+2],a[B+3]),M.set(a[B+4],a[B+5]),C.copy(v).add(_).add(w).divideScalar(3);let D=p(C);x(y,B+0,v,D),x(g,B+2,_,D),x(M,B+4,w,D)}}function x(v,_,w,C){C<0&&v.x===1&&(a[_]=v.x-1),w.x===0&&w.z===0&&(a[_]=C/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var to=class n extends Yl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var an=class n extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,m=[],A=[],x=[],p=[];for(let f=0;f<u;f++){let v=f*h-a;for(let _=0;_<c;_++){let w=_*d-r;A.push(w,-v,0),x.push(0,0,1),p.push(_/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){let _=v+c*f,w=v+c*(f+1),C=v+1+c*(f+1),y=v+1+c*f;m.push(_,w,y),m.push(w,C,y)}this.setIndex(m),this.setAttribute("position",new ue(A,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var eo=class n extends ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new H,h=new H,m=[],A=[],x=[],p=[];for(let f=0;f<=i;f++){let v=[],_=f/i,w=a+_*o,C=t*Math.cos(w),y=Math.sqrt(t*t-C*C),g=0;f===0&&a===0?g=.5/e:f===i&&l===Math.PI&&(g=-.5/e);for(let M=0;M<=e;M++){let T=M/e,B=s+T*r;d.x=-y*Math.cos(B),d.y=C,d.z=y*Math.sin(B),A.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),p.push(T+g,1-_),v.push(c++)}u.push(v)}for(let f=0;f<i;f++)for(let v=0;v<e;v++){let _=u[f][v+1],w=u[f][v],C=u[f+1][v],y=u[f+1][v+1];(f!==0||a>0)&&m.push(_,w,y),(f!==i-1||l<Math.PI)&&m.push(w,C,y)}this.setIndex(m),this.setAttribute("position",new ue(A,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ta=class n extends ge{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new H,m=new H,A=new H;for(let x=0;x<=i;x++){let p=a+x/i*o;for(let f=0;f<=s;f++){let v=f/s*r;m.x=(t+e*Math.cos(p))*Math.cos(v),m.y=(t+e*Math.cos(p))*Math.sin(v),m.z=e*Math.sin(p),c.push(m.x,m.y,m.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),A.subVectors(m,h).normalize(),u.push(A.x,A.y,A.z),d.push(f/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let f=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,_=(s+1)*(x-1)+p,w=(s+1)*x+p;l.push(f,v,w),l.push(v,_,w)}this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function cr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ep(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ep(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function pn(n){let t={};for(let e=0;e<n.length;e++){let i=cr(n[e]);for(let s in i)t[s]=i[s]}return t}function Ep(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function uA(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function od(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var vm={clone:cr,merge:pn},hA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ie=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hA,this.fragmentShader=dA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=uA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new _t().setHex(s.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jl=class extends Ie{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Zl=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$l=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Sl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Cs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,o=2*e-i;break;case Rh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:a=t,l=2*i-e;break;case Rh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,A=(i-e)/(s-e),x=A*A,p=x*A,f=-h*p+2*h*x-h*A,v=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*A+1,_=(-1-m)*p+(1.5+m)*x+.5*A,w=m*p-m*x;for(let C=0;C!==o;++C)r[C]=f*a[u+C]+v*a[c+C]+_*a[l+C]+w*a[d+C];return r}},ec=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},nc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ic=class extends Cs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let A=(i-e)/(s-e),x=1-A;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*A;return r}let h=o*2,m=t-1;for(let A=0;A!==o;++A){let x=a[c+A],p=a[l+A],f=m*h+A*2,v=d[f],_=d[f+1],w=t*h+A*2,C=u[w],y=u[w+1],g=pA(i,e,v,C,s);r[A]=Mm(g,x,_,y,p)}return r}};function Mm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function fA(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function pA(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Mm(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=fA(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Un=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Sl(t.settings)&&(i.settings={inTangents:Qr(t.settings.inTangents,Array),outTangents:Qr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ic(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ua:e=this.InterpolantFactoryMethodDiscrete;break;case Gl:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break;case Bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return Gl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return Bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Sl(this.settings)&&(Bp(this.settings.inTangents,t),Bp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Sl(this.settings)&&(Tp(this.settings.inTangents,t),Tp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Qg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,m=d+i;for(let A=0;A!==i;++A){let x=e[d+A];if(x!==e[h+A]||x!==e[m+A]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let m=0;m!==i;++m)e[h+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Tp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Gl;var bs=class extends Un{constructor(t,e,i){super(t,e,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Ua;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};sc.prototype.ValueTypeName="color";var rc=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};rc.prototype.ValueTypeName="number";var ac=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)qe.slerpFlat(r,0,a,c-o,a,c,l);return r}},no=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Un{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Ua;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};oc.prototype.ValueTypeName="vector";var lc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let m=c[d],A=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ym=new lc,cc=class{constructor(t){this.manager=t!==void 0?t:ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var uc=class extends Cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Eh=new jt,Ip=new H,Rp=new H,hc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ip.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ip),Rp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Kr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},El=new H,Bl=new qe,Ei=new H,ns=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(El,Bl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Bl,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(El,Bl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Bl,Ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xs=new H,Dp=new Wt,Lp=new Wt,yn=class extends ns{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ih*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kl*2*Math.atan(Math.tan(ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,Dp,Lp),e.subVectors(Lp,Dp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ih*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ir=class extends ns{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lh=class extends hc{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends uc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zr=-90,Vr=1,Ss=class extends Cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(zr,Vr,t,e);s.layers=this.layers,this.add(s);let r=new yn(zr,Vr,t,e);r.layers=this.layers,this.add(r);let a=new yn(zr,Vr,t,e);a.layers=this.layers,this.add(a);let o=new yn(zr,Vr,t,e);o.layers=this.layers,this.add(o);let l=new yn(zr,Vr,t,e);l.layers=this.layers,this.add(l);let c=new yn(zr,Vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,m),t.xr.enabled=A,i.texture.needsPMREMUpdate=!0}},dc=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ld="\\[\\]\\.:\\/",mA=new RegExp("["+ld+"]","g"),cd="[^"+ld+"]",gA="[^"+ld.replace("\\.","")+"]",AA=/((?:WC+[\/:])*)/.source.replace("WC",cd),xA=/(WCOD+)?/.source.replace("WCOD",gA),vA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cd),MA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cd),yA=new RegExp("^"+AA+xA+vA+MA+"$"),wA=["material","materials","bones","map"],Tl=["__proto__","constructor","prototype"],Nh=class{constructor(t,e,i){let s=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mA,"")}static parseTrackName(t){let e=yA.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);wA.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Tl.includes(i)||Tl.includes(e.objectIndex)||Tl.includes(s)||Tl.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Nh;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qw=new Float32Array(1);var Fh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function ud(n,t,e,i){let s=CA(i);switch(e){case td:return n*t;case Ac:return n*t/s.components*s.byteLength;case xc:return n*t/s.components*s.byteLength;case Ts:return n*t*2/s.components*s.byteLength;case vc:return n*t*2/s.components*s.byteLength;case oo:return n*t*3/s.components*s.byteLength;case Hn:return n*t*4/s.components*s.byteLength;case Mc:return n*t*4/s.components*s.byteLength;case lo:case co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case uo:case ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:case bc:return Math.max(n,16)*Math.max(t,8)/4;case yc:case Cc:return Math.max(n,8)*Math.max(t,8)/2;case _c:case Sc:case Bc:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ec:case fo:case Ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Jc:case Wc:case Kc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xc:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case po:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function CA(n){switch(n){case Tn:case jh:return{byteLength:1,components:1};case na:case Zh:case bn:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Ai:case pc:case On:return{byteLength:4,components:1};case $h:case ao:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _A(n){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,u,d),l.onUploadCallback();let A;if(u instanceof Float32Array)A=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)A=n.HALF_FLOAT;else if(u instanceof Uint16Array)A=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)A=n.SHORT;else if(u instanceof Uint32Array)A=n.UNSIGNED_INT;else if(u instanceof Int32Array)A=n.INT;else if(u instanceof Int8Array)A=n.BYTE;else if(u instanceof Uint8Array)A=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)A=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:A,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let m=0;for(let A=1;A<h.length;A++){let x=h[m],p=h[A];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++m,h[m]=p)}h.length=m+1;for(let A=0,x=h.length;A<x;A++){let p=h[A];n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var SA=`#ifdef USE_ALPHAHASH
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
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",nx=`vec4 LinearTransferOETF( in vec4 value ) {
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ev=`#ifdef PREMULTIPLIED_ALPHA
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,ee={alphahash_fragment:SA,alphahash_pars_fragment:EA,alphamap_fragment:BA,alphamap_pars_fragment:TA,alphatest_fragment:IA,alphatest_pars_fragment:RA,aomap_fragment:DA,aomap_pars_fragment:LA,batching_pars_vertex:NA,batching_vertex:FA,begin_vertex:PA,beginnormal_vertex:UA,bsdfs:OA,iridescence_fragment:HA,bumpmap_pars_fragment:GA,clipping_planes_fragment:kA,clipping_planes_pars_fragment:QA,clipping_planes_pars_vertex:zA,clipping_planes_vertex:VA,color_fragment:JA,color_pars_fragment:WA,color_pars_vertex:KA,color_vertex:XA,common:qA,defaultnormal_vertex:YA,displacementmap_pars_vertex:jA,displacementmap_vertex:ZA,emissivemap_fragment:$A,emissivemap_pars_fragment:tx,colorspace_fragment:ex,colorspace_pars_fragment:nx,envmap_fragment:ix,envmap_common_pars_fragment:sx,envmap_pars_fragment:rx,envmap_pars_vertex:ax,envmap_physical_pars_fragment:Ax,envmap_vertex:ox,fog_vertex:lx,fog_pars_vertex:cx,fog_fragment:ux,fog_pars_fragment:hx,gradientmap_pars_fragment:dx,lightmap_pars_fragment:fx,lights_lambert_fragment:px,lights_lambert_pars_fragment:mx,lights_pars_begin:gx,lights_toon_fragment:xx,lights_toon_pars_fragment:vx,lights_phong_fragment:Mx,lights_phong_pars_fragment:yx,lights_physical_fragment:wx,lights_physical_pars_fragment:Cx,lights_fragment_begin:bx,lights_fragment_maps:_x,lights_fragment_end:Sx,lightprobes_pars_fragment:Ex,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Rx,map_fragment:Dx,map_pars_fragment:Lx,map_particle_fragment:Nx,map_particle_pars_fragment:Fx,metalnessmap_fragment:Px,metalnessmap_pars_fragment:Ux,morphinstance_vertex:Ox,morphcolor_vertex:Hx,morphnormal_vertex:Gx,morphtarget_pars_vertex:kx,morphtarget_vertex:Qx,normal_fragment_begin:zx,normal_fragment_maps:Vx,normal_pars_fragment:Jx,normal_pars_vertex:Wx,normal_vertex:Kx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Zx,opaque_fragment:$x,packing:tv,premultiplied_alpha_fragment:ev,project_vertex:nv,dithering_fragment:iv,dithering_pars_fragment:sv,roughnessmap_fragment:rv,roughnessmap_pars_fragment:av,shadowmap_pars_fragment:ov,shadowmap_pars_vertex:lv,shadowmap_vertex:cv,shadowmask_pars_fragment:uv,skinbase_vertex:hv,skinning_pars_vertex:dv,skinning_vertex:fv,skinnormal_vertex:pv,specularmap_fragment:mv,specularmap_pars_fragment:gv,tonemapping_fragment:Av,tonemapping_pars_fragment:xv,transmission_fragment:vv,transmission_pars_fragment:Mv,uv_pars_fragment:yv,uv_pars_vertex:wv,uv_vertex:Cv,worldpos_vertex:bv,background_vert:_v,background_frag:Sv,backgroundCube_vert:Ev,backgroundCube_frag:Bv,cube_vert:Tv,cube_frag:Iv,depth_vert:Rv,depth_frag:Dv,distance_vert:Lv,distance_frag:Nv,equirect_vert:Fv,equirect_frag:Pv,linedashed_vert:Uv,linedashed_frag:Ov,meshbasic_vert:Hv,meshbasic_frag:Gv,meshlambert_vert:kv,meshlambert_frag:Qv,meshmatcap_vert:zv,meshmatcap_frag:Vv,meshnormal_vert:Jv,meshnormal_frag:Wv,meshphong_vert:Kv,meshphong_frag:Xv,meshphysical_vert:qv,meshphysical_frag:Yv,meshtoon_vert:jv,meshtoon_frag:Zv,points_vert:$v,points_frag:t1,shadow_vert:e1,shadow_frag:n1,sprite_vert:i1,sprite_frag:s1},ur=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ya(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new Ie({name:"CubemapFromEquirect",uniforms:cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:rr});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===ss&&(e.minFilter=He),new Ss(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},eu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ss(1,10,null),this._boxMesh=new le(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===is||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nu(n,t,e){return new ur(n,{minFilter:ss,generateMipmaps:t,type:bn,colorSpace:Oa,depthBuffer:e})}function ra(n,t,e){return new Ie({name:n,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:en,blending:rr,depthTest:!1,depthWrite:!1})}function wm(n){return ra(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cm(n){return ra(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r1=256,bm=256,a1=512,fd=class{constructor(t){this._cubeMapGenerator=new eu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(jc(6/r),16),r1),o=Math.min(2*a,bm),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=nu(a,!1,!1),i.texture.minFilter=He);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=o1());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===is||t.mapping===Bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(jc(s),bm),a1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function o1(){return ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Ui={basic:{uniforms:pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:pn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:pn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new _t(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:pn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:pn([bt.points,bt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:pn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:pn([bt.common,bt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:pn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:pn([bt.sprite,bt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:pn([bt.common,bt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:pn([bt.lights,bt.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Ui.physical={uniforms:pn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var $c={r:0,b:0,g:0},l1=new jt,Vm=new Kt;Vm.set(-1,0,0,0,1,0,0,0,1);function c1(n,t,e,i,s,r){let a=new _t(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,m=new WeakMap,A=null;function x(C){let y=C.isScene===!0?C.background:null;if(y&&y.isTexture){let g=y.mapping;(g===is||g===Bs||g===so||g===ro)&&C.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(C):y=t.get(y)}return y}function p(C){let y=C.background,g=m.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(C,g));let M=C.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==M){let T=y.image;if(!(T&&(y.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;A===null&&(A=new fd(n)),g.renderTarget=A.fromTexture(y,M,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function f(C){let y=!1,g=x(C);g===null?_(a,o):g&&g.isColor&&(_(g,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(C,y){let g=x(y);g&&g.isCubeTexture?(c===void 0&&(c=new le(new mi(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:cr(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l1.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vm),c.material.toneMapped=ae.getTransfer(g.colorSpace)!==Ae,(u!==g||d!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new le(new an(2,2),new Ie({name:"BackgroundMaterial",uniforms:cr(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ae.getTransfer(g.colorSpace)!==Ae,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function _(C,y){C.getRGB($c,od(n)),e.buffers.color.setClear($c.r,$c.g,$c.b,y,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,A!==null&&(A.dispose(),A=null)}return{getClearColor:function(){return a},setClearColor:function(C,y=1){a.set(C),o=y,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,_(a,o)},render:f,addToRenderList:v,dispose:w}}function u1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(D,U,b,I,N){let F=!1,P=d(D,I,b,U);r!==P&&(r=P,c(r.object)),F=m(D,I,b,N),F&&A(D,I,b,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,w(D,U,b,I),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function d(D,U,b,I){let N=I.wireframe===!0,F=i[U.id];F===void 0&&(F={},i[U.id]=F);let P=D.isInstancedMesh===!0?D.id:0,k=F[P];k===void 0&&(k={},F[P]=k);let L=k[b.id];L===void 0&&(L={},k[b.id]=L);let V=L[N];return V===void 0&&(V=h(l()),L[N]=V),V}function h(D){let U=[],b=[],I=[];for(let N=0;N<e;N++)U[N]=0,b[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:b,attributeDivisors:I,object:D,attributes:{},index:null}}function m(D,U,b,I){let N=r.attributes,F=U.attributes,P=0,k=b.getAttributes();for(let L in k)if(k[L].location>=0){let tt=N[L],it=F[L];if(it===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(it=D.instanceColor)),tt===void 0||tt.attribute!==it||it&&tt.data!==it.data)return!0;P++}return r.attributesNum!==P||r.index!==I}function A(D,U,b,I){let N={},F=U.attributes,P=0,k=b.getAttributes();for(let L in k)if(k[L].location>=0){let tt=F[L];tt===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor));let it={};it.attribute=tt,tt&&tt.data&&(it.data=tt.data),N[L]=it,P++}r.attributes=N,r.attributesNum=P,r.index=I}function x(){let D=r.newAttributes;for(let U=0,b=D.length;U<b;U++)D[U]=0}function p(D){f(D,0)}function f(D,U){let b=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;b[D]=1,I[D]===0&&(n.enableVertexAttribArray(D),I[D]=1),N[D]!==U&&(n.vertexAttribDivisor(D,U),N[D]=U)}function v(){let D=r.newAttributes,U=r.enabledAttributes;for(let b=0,I=U.length;b<I;b++)U[b]!==D[b]&&(n.disableVertexAttribArray(b),U[b]=0)}function _(D,U,b,I,N,F,P){P===!0?n.vertexAttribIPointer(D,U,b,N,F):n.vertexAttribPointer(D,U,b,I,N,F)}function w(D,U,b,I){x();let N=I.attributes,F=b.getAttributes(),P=U.defaultAttributeValues;for(let k in F){let L=F[k];if(L.location>=0){let V=N[k];if(V===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),V!==void 0){let tt=V.normalized,it=V.itemSize,Mt=t.get(V);if(Mt===void 0)continue;let Q=Mt.buffer,J=Mt.type,Y=Mt.bytesPerElement,at=J===n.INT||J===n.UNSIGNED_INT||V.gpuType===pc;if(V.isInterleavedBufferAttribute){let Z=V.data,st=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,yt=V.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let rt=0;rt<L.locationSize;rt++)f(L.location+rt,Z.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let rt=0;rt<L.locationSize;rt++)p(L.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let rt=0;rt<L.locationSize;rt++)_(L.location+rt,it/L.locationSize,J,tt,st*Y,(yt+it/L.locationSize*rt)*Y,at)}else{if(V.isInstancedBufferAttribute){for(let Z=0;Z<L.locationSize;Z++)f(L.location+Z,V.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Z=0;Z<L.locationSize;Z++)p(L.location+Z);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Z=0;Z<L.locationSize;Z++)_(L.location+Z,it/L.locationSize,J,tt,it*Y,it/L.locationSize*Z*Y,at)}}else if(P!==void 0){let tt=P[k];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(L.location,tt);break;case 3:n.vertexAttrib3fv(L.location,tt);break;case 4:n.vertexAttrib4fv(L.location,tt);break;default:n.vertexAttrib1fv(L.location,tt)}}}}v()}function C(){T();for(let D in i){let U=i[D];for(let b in U){let I=U[b];for(let N in I){let F=I[N];for(let P in F)u(F[P].object),delete F[P];delete I[N]}}delete i[D]}}function y(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let b in U){let I=U[b];for(let N in I){let F=I[N];for(let P in F)u(F[P].object),delete F[P];delete I[N]}}delete i[D.id]}function g(D){for(let U in i){let b=i[U];for(let I in b){let N=b[I];if(N[D.id]===void 0)continue;let F=N[D.id];for(let P in F)u(F[P].object),delete F[P];delete N[D.id]}}}function M(D){for(let U in i){let b=i[U],I=D.isInstancedMesh===!0?D.id:0,N=b[I];if(N!==void 0){for(let F in N){let P=N[F];for(let k in P)u(P[k].object),delete P[k];delete N[F]}delete b[I],Object.keys(b).length===0&&delete i[U]}}}function T(){B(),a=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:B,dispose:C,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function h1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Hn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Tn&&g!==On&&!M&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Gt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:A,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:w,maxSamples:C,samples:y}}function f1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new pi,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||i!==0||s;return s=h,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,m){let A=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,f=n.get(d);if(!s||A===null||A.length===0||r&&!p)r?u(null):c();else{let v=r?0:i,_=v*4,w=f.clippingState||null;l.value=w,w=u(A,h,_,m);for(let C=0;C!==_;++C)w[C]=e[C];f.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,m,A){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,A!==!0||p===null){let f=m+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<f)&&(p=new Float32Array(f));for(let _=0,w=m;_!==x;++_,w+=4)a.copy(d[_]).applyMatrix4(v,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var _m=256,p1=3,m1=20,Jm=256,Wm=16,g1=3,A1=new H,x1=new _t,iu=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=A1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,A=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(x1));let p=new Ss(i,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=A,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_m,jc(t))}_fromTexture(t,e){t.mapping===is||t.mapping===Bs?this._setSize(t.image.length===0?_m:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=nu(t,!1,!1),i=Math.log2(t)-p1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v1(),this._integrationMaterial=M1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-g1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Jm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=y1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function v1(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jm}u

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
	`)}function M1(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wm}},`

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
	`)}function y1(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function w1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===so||m===ro)if(t.has(h)){let A=t.get(h).texture;return o(A,h.mapping)}else{let A=h.image;if(A&&A.height>0){let x=new ur(A.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,A=m===so||m===ro,x=m===is||m===Bs;if(A||x){let p=e.get(h),f=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new iu(n)),p=A?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return A&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new iu(n)),p=A?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,m){return m===so?h.mapping=is:m===ro&&(h.mapping=Bs),h}function l(h){let m=0,A=6;for(let x=0;x<A;x++)h[x]!==void 0&&m++;return m===A}function c(h){let m=h.target;m.removeEventListener("dispose",c);let A=t.get(m);A!==void 0&&(t.delete(m),A.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let A=e.get(m);A!==void 0&&(e.delete(m),A.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function C1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ti("WebGLRenderer: "+i+" extension not supported."),s}}}function b1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(A=>delete s[A]);function o(A){l(A.target)}function l(A){A.index!==null&&t.remove(A.index);for(let p in A.attributes)t.remove(A.attributes[p]);A.removeEventListener("dispose",o),delete s[A.id],a.unregister(A);let x=r.get(A);x&&(t.remove(x),r.delete(A)),i.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,e.memory.geometries--}function c(A,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(A){let x=A.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function d(A){let x=A.index,p=A.attributes.position,f=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,_=p.count>=65535?Wa:Ja,w=new _(Math.ceil(v/3)*6,1),C=w.array;if(x!==null){let g=x.array;f=x.version;for(let M=0,T=0;M<v;M+=3){let B=g[M+0],D=g[M+1],U=g[M+2];C[T++]=B,C[T++]=D,C[T++]=D,C[T++]=U,C[T++]=U,C[T++]=B}}else{f=p.version;for(let g=0,M=0;g<v;g+=3){let T=g+0,B=g+1,D=g+2;C[M++]=T,C[M++]=B,C[M++]=B,C[M++]=D,C[M++]=D,C[M++]=T}}w.version=f;let y=r.get(A);y&&t.remove(y),r.set(A,w)}function h(A){let x=r.get(A);if(x){let p=A.index;p!==null&&x.version<p.version&&d(A)}else d(A);return r.get(A)}function m(){for(let A in s){let x=s[A].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function _1(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,d*a,m),e.update(h,i,m))}function u(d,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=h[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function S1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function E1(n,t,e){let i=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let T=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;m===!0&&(_=1),A===!0&&(_=2),x===!0&&(_=3);let w=o.attributes.position.count*_,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let y=new Float32Array(w*C*4*d),g=new Qa(y,w,C,d);g.type=On,g.needsUpdate=!0;let M=_*4;for(let B=0;B<d;B++){let D=p[B],U=f[B],b=v[B],I=w*C*4*B;for(let N=0;N<D.count;N++){let F=N*M;m===!0&&(s.fromBufferAttribute(D,N),y[I+F+0]=s.x,y[I+F+1]=s.y,y[I+F+2]=s.z,y[I+F+3]=0),A===!0&&(s.fromBufferAttribute(U,N),y[I+F+4]=s.x,y[I+F+5]=s.y,y[I+F+6]=s.z,y[I+F+7]=0),x===!0&&(s.fromBufferAttribute(b,N),y[I+F+8]=s.x,y[I+F+9]=s.y,y[I+F+10]=s.z,y[I+F+11]=b.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new Wt(w,C)},i.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let A=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",A),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function B1(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var T1={[Qh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[Jh]:"ACES_FILMIC_TONE_MAPPING",[Kh]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[Wh]:"CUSTOM_TONE_MAPPING"};function I1(n,t,e,i,s,r){let a=new We(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ge;u.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ue([0,2,0,0,2,0],2));let d=new jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new le(u,d),m=new ir(-1,1,1,-1,0,1),A=null,x=null,p=!1,f,v=null,_=[],w=!1,C=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),l!==null&&l.setSize(y,g);for(let M=0;M<_.length;M++){let T=_[M];T.setSize&&T.setSize(y,g)}},this.setEffects=function(y){_=y,w=_.length>0&&_[0].isRenderPass===!0;let g=a.width,M=a.height;_.length>0&&o===null&&(o=new We(g,M,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new We(g,M,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&_.some(B=>B.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new es(g,M),r===!0&&(c.format=Fi,c.type=or)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let B=0;B<_.length;B++){let D=_[B];D.setSize&&D.setSize(g,M),T&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(y,g){if(p||y.toneMapping===Zn&&_.length===0)return!1;if(v=g,g!==null){let M=g.width,T=g.height;(a.width!==M||a.height!==T)&&this.setSize(M,T)}return w===!1&&y.setRenderTarget(a),f=y.toneMapping,y.toneMapping=Zn,!0},this.hasRenderPass=function(){return w},this.end=function(y){y.toneMapping=f,p=!0;let g=performance.now(),M=(g-C)/1e3;C=g;let T=a,B=o;for(let D=0;D<_.length;D++){let U=_[D];U.enabled!==!1&&(U.render(y,B,T,M),U.needsSwap!==!1&&(T=B,B=B===o?l:o))}if(A!==y.outputColorSpace||x!==y.toneMapping){A=y.outputColorSpace,x=y.toneMapping,d.defines={},ae.getTransfer(A)===Ae&&(d.defines.SRGB_TRANSFER="");let D=T1[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,y.setRenderTarget(v),y.render(h,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Km=new wn,Xm=new es(1,1),qm=new ja(1),Ym=new Qa,jm=new Vl,Zm=new Ya,Sm=[],Em=[],Bm=new Float32Array(16),Tm=new Float32Array(9),Im=new Float32Array(4);function aa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Sm[s];if(r===void 0&&(r=new Float32Array(s),Sm[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ru(n,t){let e=Em[t];e===void 0&&(e=new Int32Array(t),Em[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function R1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function D1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Ze(e,t)}}function L1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Ze(e,t)}}function N1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Ze(e,t)}}function F1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,i))return;Im.set(i),n.uniformMatrix2fv(this.addr,!1,Im),Ze(e,i)}}function P1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,i))return;Tm.set(i),n.uniformMatrix3fv(this.addr,!1,Tm),Ze(e,i)}}function U1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,i))return;Bm.set(i),n.uniformMatrix4fv(this.addr,!1,Bm),Ze(e,i)}}function O1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function H1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Ze(e,t)}}function G1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Ze(e,t)}}function k1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Ze(e,t)}}function Q1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Ze(e,t)}}function V1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Ze(e,t)}}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Ze(e,t)}}function au(n){return n.version===0&&(n.compareFunction=sd,n.needsUpdate=!0),n}function W1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=au(Xm):r=Km,e.setTexture2D(t||r,s)}function K1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||jm,s)}function X1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=au(qm):r=Zm,e.setTextureCube(t||r,s)}function q1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ym,s)}function Y1(n){switch(n){case 5126:return R1;case 35664:return D1;case 35665:return L1;case 35666:return N1;case 35674:return F1;case 35675:return P1;case 35676:return U1;case 5124:case 35670:return O1;case 35667:case 35671:return H1;case 35668:case 35672:return G1;case 35669:case 35673:return k1;case 5125:return Q1;case 36294:return z1;case 36295:return V1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}function j1(n,t){n.uniform1fv(this.addr,t)}function Z1(n,t){let e=aa(t,this.size,2);n.uniform2fv(this.addr,e)}function $1(n,t){let e=aa(t,this.size,3);n.uniform3fv(this.addr,e)}function tM(n,t){let e=aa(t,this.size,4);n.uniform4fv(this.addr,e)}function eM(n,t){let e=aa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function nM(n,t){let e=aa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function iM(n,t){let e=aa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function sM(n,t){n.uniform1iv(this.addr,t)}function rM(n,t){n.uniform2iv(this.addr,t)}function aM(n,t){n.uniform3iv(this.addr,t)}function oM(n,t){n.uniform4iv(this.addr,t)}function lM(n,t){n.uniform1uiv(this.addr,t)}function cM(n,t){n.uniform2uiv(this.addr,t)}function uM(n,t){n.uniform3uiv(this.addr,t)}function hM(n,t){n.uniform4uiv(this.addr,t)}function dM(n,t,e){let i=this.cache,s=t.length,r=ru(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=au(Xm):a=Km;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function fM(n,t,e){let i=this.cache,s=t.length,r=ru(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||jm,r[a])}function pM(n,t,e){let i=this.cache,s=t.length,r=ru(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=au(qm):a=Zm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function mM(n,t,e){let i=this.cache,s=t.length,r=ru(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ym,r[a])}function gM(n){switch(n){case 5126:return j1;case 35664:return Z1;case 35665:return $1;case 35666:return tM;case 35674:return eM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return sM;case 35667:case 35671:return rM;case 35668:case 35672:return aM;case 35669:case 35673:return oM;case 5125:return lM;case 36294:return cM;case 36295:return uM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}var pd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Y1(e.type)}},md=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gM(e.type)}},gd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},hd=/(\w+)(\])?(\[|\.)?/g;function Rm(n,t){n.seq.push(t),n.map[t.id]=t}function AM(n,t,e){let i=n.name,s=i.length;for(hd.lastIndex=0;;){let r=hd.exec(i),a=hd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rm(e,c===void 0?new pd(o,n,t):new md(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new gd(o),Rm(e,d)),e=d}}}var sa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);AM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Dm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var xM=37297,vM=0;function MM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Lm=new Kt;function yM(n){ae._getMatrix(Lm,ae.workingColorSpace,n);let t=`mat3( ${Lm.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case Ha:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Nm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+MM(n.getShaderSource(t),o)}else return r}function wM(n,t){let e=yM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var CM={[Qh]:"Linear",[zh]:"Reinhard",[Vh]:"Cineon",[Jh]:"ACESFilmic",[Kh]:"AgX",[Xh]:"Neutral",[Wh]:"Custom"};function bM(n,t){let e=CM[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tu=new H;function _M(){ae.getLuminanceCoefficients(tu);let n=tu.x.toFixed(4),t=tu.y.toFixed(4),e=tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function EM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function BM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function go(n){return n!==""}function Fm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var TM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(n){return n.replace(TM,IM)}function IM(n,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ad(e)}var RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Um(n){return n.replace(RM,DM)}function DM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Om(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var LM={[sr]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function NM(n){return LM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var FM={[Bs]:"ENVMAP_MODE_REFRACTION"};function PM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":FM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var UM={[kh]:"ENVMAP_BLENDING_MULTIPLY",[em]:"ENVMAP_BLENDING_MIX",[nm]:"ENVMAP_BLENDING_ADD"};function OM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":UM[n.combine]||"ENVMAP_BLENDING_NONE"}function HM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=NM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=PM(e),d=OM(e),h=SM(e),m=EM(r),A=s.createProgram(),x,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(go).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(go).join(`
`),p.length>0&&(p+=`
`)):(x=[Om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),p=[Om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?ee.tonemapping_pars_fragment:"",e.toneMapping!==Zn?bM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,wM("linearToOutputTexel",e.outputColorSpace),_M(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),a=Ad(a),a=Fm(a,e),a=Pm(a,e),o=Ad(o),o=Fm(o,e),o=Pm(o,e),a=Um(a),o=Um(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=f+x+a,_=f+p+o,w=Dm(s,s.VERTEX_SHADER,v),C=Dm(s,s.FRAGMENT_SHADER,_);s.attachShader(A,w),s.attachShader(A,C),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function y(B){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(A)||"",U=s.getShaderInfoLog(w)||"",b=s.getShaderInfoLog(C)||"",I=D.trim(),N=U.trim(),F=b.trim(),P=!0,k=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,A,w,C);else{let L=Nm(s,w,"vertex"),V=Nm(s,C,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+I+`
`+L+`
`+V)}else I!==""?Gt("WebGLProgram: Program Info Log:",I):(N===""||F==="")&&(k=!1);k&&(B.diagnostics={runnable:P,programLog:I,vertexShader:{log:N,prefix:x},fragmentShader:{log:F,prefix:p}})}s.deleteShader(w),s.deleteShader(C),g=new sa(s,A),M=BM(s,A)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(A,xM)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vM++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=w,this.fragmentShader=C,this}var GM=0,xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vd(t),e.set(t,i)),i}},vd=class{constructor(t){this.id=GM++,this.code=t,this.usedTimes=0}};function kM(n){return n===Ts||n===fo||n===po}function QM(n,t,e,i,s,r){let a=new za,o=new xd,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function A(g,M,T,B,D,U){let b=B.fog,I=D.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?B.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,P=t.get(g.envMap||N,F),k=h[g.type],L=i.precision;g.precision!==null&&(L=i.getMaxPrecision(g.precision),L!==g.precision&&Gt("WebGLProgram.getParameters:",g.precision,"not supported, using",L,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,tt=V!==void 0?V.length:0,it=0;I.morphAttributes.position!==void 0&&(it=1),I.morphAttributes.normal!==void 0&&(it=2),I.morphAttributes.color!==void 0&&(it=3);let Mt,Q,J,Y;if(k){let Ct=Ui[k];Mt=Ct.vertexShader,Q=Ct.fragmentShader}else{Mt=g.vertexShader,Q=g.fragmentShader;let Ct=o.getVertexShaderStage(g),te=o.getFragmentShaderStage(g);o.update(g,Ct,te),J=Ct.id,Y=te.id}let at=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),st=D.isInstancedMesh===!0,yt=D.isBatchedMesh===!0,rt=!!g.map,Nt=!!g.matcap,Ft=!!P,Yt=Ft&&P.isPMREMTexture===!0,fe=!!g.aoMap,_e=!!g.lightMap,ln=!!g.bumpMap&&g.wireframe===!1,Me=!!g.normalMap,xn=!!g.displacementMap,ze=!!g.emissiveMap,Nn=!!g.metalnessMap,Wn=!!g.roughnessMap,Kn=g.anisotropy>0,z=g.clearcoat>0,Xn=g.diffuseRoughness>0,De=g.dispersion>0,Le=g.retroreflectivity>0,mt=g.iridescence>0,Ke=g.sheen>0,kt=g.transmission>0,Xt=Kn&&!!g.anisotropyMap,R=z&&!!g.clearcoatMap,S=z&&!!g.clearcoatNormalMap,W=z&&!!g.clearcoatRoughnessMap,lt=Xn&&!!g.diffuseRoughnessMap,nt=mt&&!!g.iridescenceMap,ft=mt&&!!g.iridescenceThicknessMap,gt=Ke&&!!g.sheenColorMap,$=Ke&&!!g.sheenRoughnessMap,et=!!g.specularMap,pt=!!g.specularColorMap,Bt=!!g.specularIntensityMap,O=kt&&!!g.transmissionMap,j=kt&&!!g.thicknessMap,ct=!!g.gradientMap,dt=!!g.alphaMap,vt=g.alphaTest>0,wt=!!g.alphaHash,Qt=!!g.extensions,ut=Zn;g.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ut=n.toneMapping);let Zt=Yt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Lt={shaderID:k,shaderType:g.type,shaderName:g.name,vertexShader:Mt,fragmentShader:Q,defines:g.defines,customVertexShaderID:J,customFragmentShaderID:Y,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:L,batching:yt,batchingColor:yt&&D._colorsTexture!==null,instancing:st,instancingColor:st&&D.instanceColor!==null,instancingMorph:st&&D.morphTexture!==null,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:rt,matcap:Nt,envMap:Ft,envMapMode:Ft&&P.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?Zt.length-1:null,envMapSize:Yt?Zt[0].width:null,aoMap:fe,lightMap:_e,bumpMap:ln,normalMap:Me,displacementMap:xn,emissiveMap:ze,normalMapObjectSpace:Me&&g.normalMapType===rm,normalMapTangentSpace:Me&&g.normalMapType===ed,packedNormalMap:Me&&g.normalMapType===ed&&kM(g.normalMap.format),metalnessMap:Nn,roughnessMap:Wn,anisotropy:Kn,anisotropyMap:Xt,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Xn,diffuseRoughnessMap:lt,dispersion:De,retroreflection:Le,iridescence:mt,iridescenceMap:nt,iridescenceThicknessMap:ft,sheen:Ke,sheenColorMap:gt,sheenRoughnessMap:$,specularMap:et,specularColorMap:pt,specularIntensityMap:Bt,transmission:kt,transmissionMap:O,thicknessMap:j,gradientMap:ct,opaque:g.transparent===!1&&g.blending===Es&&g.alphaToCoverage===!1,alphaMap:dt,alphaTest:vt,alphaHash:wt,combine:g.combine,mapUv:rt&&m(g.map.channel),aoMapUv:fe&&m(g.aoMap.channel),lightMapUv:_e&&m(g.lightMap.channel),bumpMapUv:ln&&m(g.bumpMap.channel),normalMapUv:Me&&m(g.normalMap.channel),displacementMapUv:xn&&m(g.displacementMap.channel),emissiveMapUv:ze&&m(g.emissiveMap.channel),metalnessMapUv:Nn&&m(g.metalnessMap.channel),roughnessMapUv:Wn&&m(g.roughnessMap.channel),anisotropyMapUv:Xt&&m(g.anisotropyMap.channel),clearcoatMapUv:R&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&m(g.sheenRoughnessMap.channel),specularMapUv:et&&m(g.specularMap.channel),specularColorMapUv:pt&&m(g.specularColorMap.channel),specularIntensityMapUv:Bt&&m(g.specularIntensityMap.channel),transmissionMapUv:O&&m(g.transmissionMap.channel),thicknessMapUv:j&&m(g.thicknessMap.channel),alphaMapUv:dt&&m(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Me||Kn),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(rt||dt),fog:!!b,useFog:g.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&Me===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Z,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:it,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:rt&&g.map.isVideoTexture===!0&&ae.getTransfer(g.map.colorSpace)===Ae,decodeVideoTextureEmissive:ze&&g.emissiveMap.isVideoTexture===!0&&ae.getTransfer(g.emissiveMap.colorSpace)===Ae,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ye,flipSided:g.side===en,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Qt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&g.extensions.multiDraw===!0||yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function x(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let T in g.defines)M.push(T),M.push(g.defines[T]);return g.isRawShaderMaterial===!1&&(p(M,g),f(M,g)),M.push(g.customProgramCacheKey),M.join()}function p(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function f(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let M=h[g.type],T;if(M){let B=Ui[M];T=vm.clone(B.uniforms)}else T=g.uniforms;return T}function _(g,M){let T=u.get(M);return T!==void 0?++T.usedTimes:(T=new HM(n,M,g,s),c.push(T),u.set(M,T)),T}function w(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function y(){o.dispose()}return{getParameters:A,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:y}}function zM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function VM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Hm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,A,x,p,f){let v=n[t];return v===void 0?(v={id:h.id,object:h,geometry:m,material:A,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:f},n[t]=v):(v.id=h.id,v.object=h,v.geometry=m,v.material=A,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=p,v.group=f),t++,v}function l(h,m,A,x,p,f,v){v.reversedDepth===!0&&(p=-p);let _=o(h,m,A,x,p,f);A.transmission>0?i.push(_):A.transparent===!0?s.push(_):e.push(_)}function c(h,m,A,x,p,f){let v=o(h,m,A,x,p,f);A.transmission>0?i.unshift(v):A.transparent===!0?s.unshift(v):e.unshift(v)}function u(h,m){e.length>1&&e.sort(h||VM),i.length>1&&i.sort(m||Hm),s.length>1&&s.sort(m||Hm)}function d(){for(let h=t,m=n.length;h<m;h++){let A=n[h];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function JM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Gm,n.set(i,[a])):s>=r.length?(a=new Gm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function WM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new _t};break;case"SpotLight":e={position:new H,direction:new H,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function KM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var XM=0;function qM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function YM(n){let t=new WM,e=KM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new jt,a=new jt;function o(c){let u=0,d=0,h=0,m=0,A=0,x=0,p=0,f=0,v=0,_=0,w=0,C=0,y=0,g=0,M=0,T=0;c.sort(qM);for(let D=0,U=c.length;D<U;D++){let b=c[D],I=b.color,N=b.intensity,F=b.distance,P=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Ts?P=b.shadow.map.texture:P=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)u+=I.r*N,d+=I.g*N,h+=I.b*N;else if(b.isSunLight){let k=t.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let L=b.shadow,V=e.get(b);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[A]=V,i.sunShadowMap[A]=P;let tt=L.getViewportCount();for(let it=0;it<tt;it++)i.sunShadowMatrix[x+it]=L.getMatrix(it),i.sunShadowCascade[x+it]=L._cascadeData[it];x+=tt,A++}i.sun[m]=k,m++}else if(b.isDirectionalLight){let k=t.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let L=b.shadow,V=e.get(b);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize=L.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=P,i.directionalShadowMatrix[p]=b.shadow.matrix,C++}i.directional[p]=k,p++}else if(b.isSpotLight){let k=t.get(b);k.position.setFromMatrixPosition(b.matrixWorld),k.color.copy(I).multiplyScalar(N),k.distance=F,k.coneCos=Math.cos(b.angle),k.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),k.decay=b.decay,i.spot[v]=k;let L=b.shadow;if(b.map&&(i.spotLightMap[M]=b.map,M++,L.updateMatrices(b),b.castShadow&&T++),i.spotLightMatrix[v]=L.matrix,b.castShadow){let V=e.get(b);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize=L.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=P,g++}v++}else if(b.isRectAreaLight){let k=t.get(b);k.color.copy(I).multiplyScalar(N),k.halfWidth.set(b.width*.5,0,0),k.halfHeight.set(0,b.height*.5,0),i.rectArea[_]=k,_++}else if(b.isPointLight){let k=t.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),k.distance=b.distance,k.decay=b.decay,b.castShadow){let L=b.shadow,V=e.get(b);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize=L.mapSize,V.shadowCameraNear=L.camera.near,V.shadowCameraFar=L.camera.far,i.pointShadow[f]=V,i.pointShadowMap[f]=P,i.pointShadowMatrix[f]=b.shadow.matrix,y++}i.point[f]=k,f++}else if(b.isHemisphereLight){let k=t.get(b);k.skyColor.copy(b.color).multiplyScalar(N),k.groundColor.copy(b.groundColor).multiplyScalar(N),i.hemi[w]=k,w++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let B=i.hash;(B.sunLength!==m||B.directionalLength!==p||B.pointLength!==f||B.spotLength!==v||B.rectAreaLength!==_||B.hemiLength!==w||B.numSunShadows!==A||B.numDirectionalShadows!==C||B.numPointShadows!==y||B.numSpotShadows!==g||B.numSpotMaps!==M)&&(i.sun.length=m,i.directional.length=p,i.spot.length=v,i.rectArea.length=_,i.point.length=f,i.hemi.length=w,i.sunShadow.length=A,i.sunShadowMap.length=A,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,B.sunLength=m,B.directionalLength=p,B.pointLength=f,B.spotLength=v,B.rectAreaLength=_,B.hemiLength=w,B.numSunShadows=A,B.numDirectionalShadows=C,B.numPointShadows=y,B.numSpotShadows=g,B.numSpotMaps=M,i.version=XM++)}function l(c,u){let d=0,h=0,m=0,A=0,x=0,p=0,f=u.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let w=c[v];if(w.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(f),d++}else if(w.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),h++}else if(w.isSpotLight){let C=i.spot[A];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),A++}else if(w.isRectAreaLight){let C=i.rectArea[x];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let C=i.point[m];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(f),m++}else if(w.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:i}}function km(n){let t=new YM(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new km(n),t.set(s,[o])):r>=a.length?(o=new km(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ZM=`void main() {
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
}`,ty=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],ey=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Qm=new jt,mo=new H,dd=new H;function ny(n,t,e){let i=new ws,s=new Wt,r=new Wt,a=new ye,o=new Zl,l=new $l,c={},u=e.maxTextureSize,d={[Ni]:en,[en]:Ni,[Ye]:Ye},h=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:ZM,fragmentShader:$M}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let A=new ge;A.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(A,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let f=this.type;this.render=function(y,g,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Pp&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let T=n.getRenderTarget(),B=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(rr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let b=f!==this.type;b&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(N=>N.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,N=y.length;I<N;I++){let F=y[I],P=F.shadow;if(P===void 0){Gt("WebGLShadowMap:",F,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let k=P.getFrameExtents();s.multiply(k),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,P.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(P.camera._reversedDepth=L,P.map===null||b===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===ea){if(F.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new We(s.x,s.y,{format:Ts,type:bn,minFilter:He,magFilter:He,generateMipmaps:!1}),P.map.texture.name=F.name+".shadowMap",P.map.depthTexture=new es(s.x,s.y,On),P.map.depthTexture.name=F.name+".shadowMapDepth",P.map.depthTexture.format=Ii,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ne,P.map.depthTexture.magFilter=Ne}else F.isPointLight?(P.map=new ur(s.x),P.map.depthTexture=new ja(s.x,Ai)):(P.map=new We(s.x,s.y),P.map.depthTexture=new es(s.x,s.y,Ai)),P.map.depthTexture.name=F.name+".shadowMap",P.map.depthTexture.format=Ii,this.type===sr?(P.map.depthTexture.compareFunction=L?id:nd,P.map.depthTexture.minFilter=He,P.map.depthTexture.magFilter=He):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ne,P.map.depthTexture.magFilter=Ne);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let V=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();F.isPointLight!==!0&&P.updateMatrices(F,M);let tt=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:M.layers;for(let it=0;it<V;it++){let Mt=P.getCamera(it);if(F.isPointLight){let Q=P.camera,J=P.matrix,Y=F.distance||Q.far;Y!==Q.far&&(Q.far=Y,Q.updateProjectionMatrix()),mo.setFromMatrixPosition(F.matrixWorld),Q.position.copy(mo),dd.copy(Q.position),dd.add(ty[it]),Q.up.copy(ey[it]),Q.lookAt(dd),Q.updateMatrixWorld(),J.makeTranslation(-mo.x,-mo.y,-mo.z),Qm.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Qm,Q.coordinateSystem,Q.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)n.setRenderTarget(P.map,it),n.clear();else{it===0&&(n.setRenderTarget(P.map),n.clear());let Q=P.getViewport(it);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),U.viewport(a)}i=P.getFrustum(it),w(g,M,Mt,F,tt,this.type)}P.isPointLightShadow!==!0&&this.type===ea&&v(P,M),P.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(T,B,D)};function v(y,g){let M=t.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null?y.mapPass=new We(s.x,s.y,{format:Ts,type:bn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(g,null,M,h,x,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(g,null,M,m,x,null)}function _(y,g,M,T){let B=null,D=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)B=D;else if(B=M.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=B.uuid,b=g.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let N=I[b];N===void 0&&(N=B.clone(),I[b]=N,g.addEventListener("dispose",C)),B=N}if(B.visible=g.visible,B.wireframe=g.wireframe,T===ea?B.side=g.shadowSide!==null?g.shadowSide:g.side:B.side=g.shadowSide!==null?g.shadowSide:d[g.side],B.alphaMap=g.alphaMap,B.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,B.map=g.map,B.clipShadows=g.clipShadows,B.clippingPlanes=g.clippingPlanes,B.clipIntersection=g.clipIntersection,B.displacementMap=g.displacementMap,B.displacementScale=g.displacementScale,B.displacementBias=g.displacementBias,B.wireframeLinewidth=g.wireframeLinewidth,B.linewidth=g.linewidth,M.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let U=n.properties.get(B);U.light=M}return B}function w(y,g,M,T,B,D){if(y.visible===!1)return;if(y.layers.test(B)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===ea)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let I=t.update(y),N=y.material;if(Array.isArray(N)){let F=I.groups;for(let P=0,k=F.length;P<k;P++){let L=F[P],V=N[L.materialIndex];if(V&&V.visible){let tt=_(y,V,T,D);y.onBeforeShadow(n,y,g,M,I,tt,L),n.renderBufferDirect(M,null,I,tt,y,L),y.onAfterShadow(n,y,g,M,I,tt,L)}}}else if(N.visible){let F=_(y,N,T,D);y.onBeforeShadow(n,y,g,M,I,F,null),n.renderBufferDirect(M,null,I,F,y,null),y.onAfterShadow(n,y,g,M,I,F,null)}}let b=y.children;for(let I=0,N=b.length;I<N;I++)w(b[I],g,M,T,B,D)}function C(y){y.target.removeEventListener("dispose",C);for(let M in c){let T=c[M],B=y.target.uuid;B in T&&(T[B].dispose(),delete T[B])}}}function iy(n,t){function e(){let O=!1,j=new ye,ct=null,dt=new ye(0,0,0,0);return{setMask:function(vt){ct!==vt&&!O&&(n.colorMask(vt,vt,vt,vt),ct=vt)},setLocked:function(vt){O=vt},setClear:function(vt,wt,Qt,ut,Zt){Zt===!0&&(vt*=ut,wt*=ut,Qt*=ut),j.set(vt,wt,Qt,ut),dt.equals(j)===!1&&(n.clearColor(vt,wt,Qt,ut),dt.copy(j))},reset:function(){O=!1,ct=null,dt.set(-1,0,0,0)}}}function i(){let O=!1,j=!1,ct=null,dt=null,vt=null;return{setReversed:function(wt){if(j!==wt){let Qt=t.get("EXT_clip_control");wt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),j=wt;let ut=vt;vt=null,this.setClear(ut)}},getReversed:function(){return j},setTest:function(wt){wt?Z(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(wt){ct!==wt&&!O&&(n.depthMask(wt),ct=wt)},setFunc:function(wt){if(j&&(wt=mm[wt]),dt!==wt){switch(wt){case Dl:n.depthFunc(n.NEVER);break;case Ll:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case vs:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Ul:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=wt}},setLocked:function(wt){O=wt},setClear:function(wt){vt!==wt&&(vt=wt,j&&(wt=1-wt),n.clearDepth(wt))},reset:function(){O=!1,ct=null,dt=null,vt=null,j=!1}}}function s(){let O=!1,j=null,ct=null,dt=null,vt=null,wt=null,Qt=null,ut=null,Zt=null;return{setTest:function(Lt){O||(Lt?Z(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(Lt){j!==Lt&&!O&&(n.stencilMask(Lt),j=Lt)},setFunc:function(Lt,Ct,te){(ct!==Lt||dt!==Ct||vt!==te)&&(n.stencilFunc(Lt,Ct,te),ct=Lt,dt=Ct,vt=te)},setOp:function(Lt,Ct,te){(wt!==Lt||Qt!==Ct||ut!==te)&&(n.stencilOp(Lt,Ct,te),wt=Lt,Qt=Ct,ut=te)},setLocked:function(Lt){O=Lt},setClear:function(Lt){Zt!==Lt&&(n.clearStencil(Lt),Zt=Lt)},reset:function(){O=!1,j=null,ct=null,dt=null,vt=null,wt=null,Qt=null,ut=null,Zt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},m=new WeakMap,A=[],x=null,p=!1,f=null,v=null,_=null,w=null,C=null,y=null,g=null,M=new _t(0,0,0),T=0,B=!1,D=null,U=null,b=null,I=null,N=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,k=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(L)[1]),P=k>=1):L.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),P=k>=2);let V=null,tt={},it=n.getParameter(n.SCISSOR_BOX),Mt=n.getParameter(n.VIEWPORT),Q=new ye().fromArray(it),J=new ye().fromArray(Mt);function Y(O,j,ct,dt){let vt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(O,wt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<ct;Qt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(j+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return wt}let at={};at[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),a.setFunc(vs),Me(!1),xn(Ph),Z(n.CULL_FACE),_e(rr);function Z(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function st(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function yt(O,j){return O===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===j&&h[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),h[n.DRAW_FRAMEBUFFER]=j,h[n.READ_FRAMEBUFFER]=j,!0):h[O]===j?!1:(n.bindFramebuffer(O,j),h[O]=j,!0)}function rt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),h[O]||null}function Nt(O,j){let ct=A,dt=!1;if(O){ct=m.get(j),ct===void 0&&(ct=[],m.set(j,ct));let vt=O.textures;if(ct.length!==vt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,Qt=vt.length;wt<Qt;wt++)ct[wt]=n.COLOR_ATTACHMENT0+wt;ct.length=vt.length,dt=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,dt=!0);dt&&n.drawBuffers(ct)}function Ft(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let Yt={[ar]:n.FUNC_ADD,[Op]:n.FUNC_SUBTRACT,[Hp]:n.FUNC_REVERSE_SUBTRACT};Yt[Gp]=n.MIN,Yt[kp]=n.MAX;let fe={[Qp]:n.ZERO,[zp]:n.ONE,[Vp]:n.SRC_COLOR,[Hh]:n.SRC_ALPHA,[Yp]:n.SRC_ALPHA_SATURATE,[Xp]:n.DST_COLOR,[Wp]:n.DST_ALPHA,[Jp]:n.ONE_MINUS_SRC_COLOR,[Gh]:n.ONE_MINUS_SRC_ALPHA,[qp]:n.ONE_MINUS_DST_COLOR,[Kp]:n.ONE_MINUS_DST_ALPHA,[jp]:n.CONSTANT_COLOR,[Zp]:n.ONE_MINUS_CONSTANT_COLOR,[$p]:n.CONSTANT_ALPHA,[tm]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(O,j,ct,dt,vt,wt,Qt,ut,Zt,Lt){if(O===rr){p===!0&&(st(n.BLEND),p=!1);return}if(p===!1&&(Z(n.BLEND),p=!0),O!==Up){if(O!==f||Lt!==B){if((v!==ar||C!==ar)&&(n.blendEquation(n.FUNC_ADD),v=ar,C=ar),Lt)switch(O){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gi:n.blendFunc(n.ONE,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",O);break}else switch(O){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uh:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",O);break}_=null,w=null,y=null,g=null,M.set(0,0,0),T=0,f=O,B=Lt}return}vt=vt||j,wt=wt||ct,Qt=Qt||dt,(j!==v||vt!==C)&&(n.blendEquationSeparate(Yt[j],Yt[vt]),v=j,C=vt),(ct!==_||dt!==w||wt!==y||Qt!==g)&&(n.blendFuncSeparate(fe[ct],fe[dt],fe[wt],fe[Qt]),_=ct,w=dt,y=wt,g=Qt),(ut.equals(M)===!1||Zt!==T)&&(n.blendColor(ut.r,ut.g,ut.b,Zt),M.copy(ut),T=Zt),f=O,B=!1}function ln(O,j){O.side===Ye?st(n.CULL_FACE):Z(n.CULL_FACE);let ct=O.side===en;j&&(ct=!ct),Me(ct),O.blending===Es&&O.transparent===!1?_e(rr):_e(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let dt=O.stencilWrite;o.setTest(dt),dt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Nn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(O){D!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),D=O)}function xn(O){O!==Np?(Z(n.CULL_FACE),O!==U&&(O===Ph?n.cullFace(n.BACK):O===Fp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),U=O}function ze(O){O!==b&&(P&&n.lineWidth(O),b=O)}function Nn(O,j,ct){O?(Z(n.POLYGON_OFFSET_FILL),(I!==j||N!==ct)&&(I=j,N=ct,a.getReversed()&&(j=-j,ct=-ct),n.polygonOffset(j,ct))):st(n.POLYGON_OFFSET_FILL)}function Wn(O){O?Z(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function Kn(O){O===void 0&&(O=n.TEXTURE0+F-1),V!==O&&(n.activeTexture(O),V=O)}function z(O,j,ct){ct===void 0&&(V===null?ct=n.TEXTURE0+F-1:ct=V);let dt=tt[ct];dt===void 0&&(dt={type:void 0,texture:void 0},tt[ct]=dt),(dt.type!==O||dt.texture!==j)&&(V!==ct&&(n.activeTexture(ct),V=ct),n.bindTexture(O,j||at[O]),dt.type=O,dt.texture=j)}function Xn(){let O=tt[V];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function De(){try{n.compressedTexImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function Le(){try{n.compressedTexImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function mt(){try{n.texSubImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function Ke(){try{n.texSubImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function kt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function Xt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function R(){try{n.texStorage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function S(){try{n.texStorage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function W(){try{n.texImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function lt(){try{n.texImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function nt(O){return d[O]!==void 0?d[O]:n.getParameter(O)}function ft(O,j){d[O]!==j&&(n.pixelStorei(O,j),d[O]=j)}function gt(O){Q.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Q.copy(O))}function $(O){J.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function et(O,j){let ct=c.get(j);ct===void 0&&(ct=new WeakMap,c.set(j,ct));let dt=ct.get(O);dt===void 0&&(dt=n.getUniformBlockIndex(j,O.name),n.uniformBlockBinding(j,dt,dt),ct.set(O,dt))}function pt(O,j,ct){let vt=c.get(j).get(O);l[vt]!==ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,vt,ct),l[vt]=ct)}function Bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},V=null,tt={},h={},l={},m=new WeakMap,A=[],x=null,p=!1,f=null,v=null,_=null,w=null,C=null,y=null,g=null,M=new _t(0,0,0),T=0,B=!1,D=null,U=null,b=null,I=null,N=null,Q.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:st,bindFramebuffer:yt,getBoundFramebuffer:rt,drawBuffers:Nt,useProgram:Ft,setBlending:_e,setMaterial:ln,setFlipSided:Me,setCullFace:xn,setLineWidth:ze,setPolygonOffset:Nn,setScissorTest:Wn,activeTexture:Kn,bindTexture:z,unbindTexture:Xn,compressedTexImage2D:De,compressedTexImage3D:Le,texImage2D:W,texImage3D:lt,pixelStorei:ft,getParameter:nt,updateUBOMapping:et,uniformBlockBinding:pt,texStorage2D:R,texStorage3D:S,texSubImage2D:mt,texSubImage3D:Ke,compressedTexSubImage2D:kt,compressedTexSubImage3D:Xt,scissor:gt,viewport:$,reset:Bt}}function sy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,u=new WeakMap,d=new Set,h,m=new WeakMap,A=new Set,x=new FinalizationRegistry(R=>A.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,S){return p?new OffscreenCanvas(R,S):Ga("canvas")}function v(R,S,W){let lt=1,nt=Xt(R);if((nt.width>W||nt.height>W)&&(lt=W/Math.max(nt.width,nt.height)),lt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ft=Math.floor(lt*nt.width),gt=Math.floor(lt*nt.height);h===void 0&&(h=f(ft,gt));let $=S?f(ft,gt):h;return $.width=ft,$.height=gt,$.getContext("2d").drawImage(R,0,0,ft,gt),Gt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ft+"x"+gt+")."),$}else return"data"in R&&Gt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function _(R){return R.type===On&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function w(R){n.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,S,W,lt,nt,ft=!1){if(R!==null){if(n[R]!==void 0)return n[R];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;lt&&(gt=t.get("EXT_texture_norm16"),gt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===n.RED&&(W===n.FLOAT&&($=n.R32F),W===n.HALF_FLOAT&&($=n.R16F),W===n.UNSIGNED_BYTE&&($=n.R8),W===n.UNSIGNED_SHORT&&gt&&($=gt.R16_EXT),W===n.SHORT&&gt&&($=gt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.R8UI),W===n.UNSIGNED_SHORT&&($=n.R16UI),W===n.UNSIGNED_INT&&($=n.R32UI),W===n.BYTE&&($=n.R8I),W===n.SHORT&&($=n.R16I),W===n.INT&&($=n.R32I)),S===n.RG&&(W===n.FLOAT&&($=n.RG32F),W===n.HALF_FLOAT&&($=n.RG16F),W===n.UNSIGNED_BYTE&&($=n.RG8),W===n.UNSIGNED_SHORT&&gt&&($=gt.RG16_EXT),W===n.SHORT&&gt&&($=gt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RG8UI),W===n.UNSIGNED_SHORT&&($=n.RG16UI),W===n.UNSIGNED_INT&&($=n.RG32UI),W===n.BYTE&&($=n.RG8I),W===n.SHORT&&($=n.RG16I),W===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGB8UI),W===n.UNSIGNED_SHORT&&($=n.RGB16UI),W===n.UNSIGNED_INT&&($=n.RGB32UI),W===n.BYTE&&($=n.RGB8I),W===n.SHORT&&($=n.RGB16I),W===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGBA8UI),W===n.UNSIGNED_SHORT&&($=n.RGBA16UI),W===n.UNSIGNED_INT&&($=n.RGBA32UI),W===n.BYTE&&($=n.RGBA8I),W===n.SHORT&&($=n.RGBA16I),W===n.INT&&($=n.RGBA32I)),S===n.RGB&&(W===n.UNSIGNED_SHORT&&gt&&($=gt.RGB16_EXT),W===n.SHORT&&gt&&($=gt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),S===n.RGBA){let et=ft?Ha:ae.getTransfer(nt);W===n.FLOAT&&($=n.RGBA32F),W===n.HALF_FLOAT&&($=n.RGBA16F),W===n.UNSIGNED_BYTE&&($=et===Ae?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&gt&&($=gt.RGBA16_EXT),W===n.SHORT&&gt&&($=gt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function g(R,S){let W;return R?S===null||S===Ai||S===or?W=n.DEPTH24_STENCIL8:S===On?W=n.DEPTH32F_STENCIL8:S===na&&(W=n.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ai||S===or?W=n.DEPTH_COMPONENT24:S===On?W=n.DEPTH_COMPONENT32F:S===na&&(W=n.DEPTH_COMPONENT16),W}function M(R,S){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ne&&R.minFilter!==He?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function T(R){let S=new WeakRef(R);i.get(R).__ref=S,A.add(S),x.register(R,S,S)}function B(R){let S=i.get(R).__ref;S!==void 0&&(A.delete(S),x.unregister(S))}function D(R){b(R.target)}function U(R){I(R.target)}function b(R){R.removeEventListener("dispose",D),B(R),F(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function I(R){R.removeEventListener("dispose",U),B(R),k(R)}function N(){for(let R of A){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):b(S))}A.clear(),d.clear()}function F(R){let S=i.get(R);if(S.__webglInit===void 0)return;let W=R.source,lt=m.get(W);if(lt){let nt=lt[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&P(R),Object.keys(lt).length===0&&m.delete(W)}i.remove(R)}function P(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let W=R.source,lt=m.get(W);delete lt[S.__cacheKey],a.memory.textures--}function k(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&b(W),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let ft=0;ft<S.__webglFramebuffer[nt].length;ft++)n.deleteFramebuffer(S.__webglFramebuffer[nt][ft]);else n.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[nt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let lt=R.textures;for(let nt=0,ft=lt.length;nt<ft;nt++){let gt=i.get(lt[nt]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(lt[nt])}i.remove(R)}let L=0;function V(){L=0}function tt(){return L}function it(R){L=R}function Mt(){let R=L;return R>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function Q(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function J(R,S){let W=i.get(R);if(R.isVideoTexture&&Ke(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let lt=R.image;if(lt===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(W,R,S);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+S)}function Y(R,S){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){_e(W,R,S);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+S)}function at(R,S){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){_e(W,R,S);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+S)}function Z(R,S){let W=i.get(R);if(R.version>0&&W.__version!==R.version){ln(W,R,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+S)}let st={[Wr]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[Hl]:n.MIRRORED_REPEAT},yt={[Ne]:n.NEAREST,[fc]:n.NEAREST_MIPMAP_NEAREST,[Yh]:n.NEAREST_MIPMAP_LINEAR,[He]:n.LINEAR,[im]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},rt={[om]:n.NEVER,[sd]:n.ALWAYS,[lm]:n.LESS,[nd]:n.LEQUAL,[cm]:n.EQUAL,[id]:n.GEQUAL,[um]:n.GREATER,[hm]:n.NOTEQUAL};function Nt(R,S){let W=S.magFilter,lt=S.minFilter;if(S.type===On&&S.format!==Ii&&S.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((W!==Ne||lt!==Ne&&lt!==fc)&&Ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ne,lt=lt!==Ne&&lt!==He&&S.mipmaps.length>0?fc:Ne),n.texParameteri(R,n.TEXTURE_WRAP_S,st[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,st[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,st[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,yt[W]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,yt[lt]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ne||S.minFilter!==Yh&&S.minFilter!==ss||S.type===On&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ft(R,S){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",D),T(S));let lt=S.source,nt=m.get(lt);nt===void 0&&(nt={},m.set(lt,nt));let ft=Q(S);if(ft!==R.__cacheKey){nt[ft]===void 0&&(nt[ft]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),nt[ft].usedTimes++;let gt=nt[R.__cacheKey];gt!==void 0&&(nt[R.__cacheKey].usedTimes--,gt.usedTimes===0&&P(S)),R.__cacheKey=ft,R.__webglTexture=nt[ft].texture}return W}function Yt(R,S,W){return Math.floor(Math.floor(R/W)/S)}function fe(R,S,W,lt){let ft=R.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,W,lt,S.data);else{ft.sort((Bt,O)=>Bt.start-O.start);let gt=0;for(let Bt=1;Bt<ft.length;Bt++){let O=ft[gt],j=ft[Bt],ct=O.start+O.count,dt=Yt(j.start,S.width,4),vt=Yt(O.start,S.width,4);j.start<=ct+1&&dt===vt&&Yt(j.start+j.count-1,S.width,4)===dt?O.count=Math.max(O.count,j.start+j.count-O.start):(++gt,ft[gt]=j)}ft.length=gt+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Bt=0,O=ft.length;Bt<O;Bt++){let j=ft[Bt],ct=Math.floor(j.start/4),dt=Math.ceil(j.count/4),vt=ct%S.width,wt=Math.floor(ct/S.width),Qt=dt,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(n.TEXTURE_2D,0,vt,wt,Qt,ut,W,lt,S.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function _e(R,S,W){let lt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(lt=n.TEXTURE_3D);let nt=Ft(R,S),ft=S.source;e.bindTexture(lt,R.__webglTexture,n.TEXTURE0+W);let gt=i.get(ft);if(ft.version!==gt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ut=ae.getPrimaries(ae.workingColorSpace),Zt=S.colorSpace===rs?null:ae.getPrimaries(S.colorSpace),Lt=S.colorSpace===rs||ut===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let et=v(S.image,!1,s.maxTextureSize);et=kt(S,et);let pt=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type),O=y(S.internalFormat,pt,Bt,S.normalized,S.colorSpace,S.isVideoTexture);Nt(lt,S);let j,ct=S.mipmaps,dt=S.isVideoTexture!==!0,vt=gt.__version===void 0||nt===!0,wt=ft.dataReady,Qt=M(S,et);if(S.isDepthTexture)O=g(S.format===Fi,S.type),vt&&(dt?e.texStorage2D(n.TEXTURE_2D,1,O,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,O,et.width,et.height,0,pt,Bt,null));else if(S.isDataTexture)if(ct.length>0){dt&&vt&&e.texStorage2D(n.TEXTURE_2D,Qt,O,ct[0].width,ct[0].height);for(let ut=0,Zt=ct.length;ut<Zt;ut++)j=ct[ut],dt?wt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,j.width,j.height,pt,Bt,j.data):e.texImage2D(n.TEXTURE_2D,ut,O,j.width,j.height,0,pt,Bt,j.data);S.generateMipmaps=!1}else dt?(vt&&e.texStorage2D(n.TEXTURE_2D,Qt,O,et.width,et.height),wt&&fe(S,et,pt,Bt)):e.texImage2D(n.TEXTURE_2D,0,O,et.width,et.height,0,pt,Bt,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){dt&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,O,ct[0].width,ct[0].height,et.depth);for(let ut=0,Zt=ct.length;ut<Zt;ut++)if(j=ct[ut],S.format!==Hn)if(pt!==null)if(dt){if(wt)if(S.layerUpdates.size>0){let Lt=ud(j.width,j.height,S.format,S.type);for(let Ct of S.layerUpdates){let te=j.data.subarray(Ct*Lt/j.data.BYTES_PER_ELEMENT,(Ct+1)*Lt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,Ct,j.width,j.height,1,pt,te)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,et.depth,pt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,O,j.width,j.height,et.depth,0,j.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,et.depth,pt,Bt,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,O,j.width,j.height,et.depth,0,pt,Bt,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{dt&&vt&&e.texStorage2D(n.TEXTURE_2D,Qt,O,ct[0].width,ct[0].height);for(let ut=0,Zt=ct.length;ut<Zt;ut++)j=ct[ut],S.format!==Hn?pt!==null?dt?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,j.width,j.height,pt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,O,j.width,j.height,0,j.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?wt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,j.width,j.height,pt,Bt,j.data):e.texImage2D(n.TEXTURE_2D,ut,O,j.width,j.height,0,pt,Bt,j.data)}else if(S.isDataArrayTexture)if(dt){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,O,et.width,et.height,et.depth),wt)if(S.layerUpdates.size>0){let ut=ud(et.width,et.height,S.format,S.type);for(let Zt of S.layerUpdates){let Lt=et.data.subarray(Zt*ut/et.data.BYTES_PER_ELEMENT,(Zt+1)*ut/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,et.width,et.height,1,pt,Bt,Lt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,pt,Bt,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,et.width,et.height,et.depth,0,pt,Bt,et.data);else if(S.isData3DTexture)dt?(vt&&e.texStorage3D(n.TEXTURE_3D,Qt,O,et.width,et.height,et.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,pt,Bt,et.data)):e.texImage3D(n.TEXTURE_3D,0,O,et.width,et.height,et.depth,0,pt,Bt,et.data);else if(S.isFramebufferTexture){if(vt)if(dt)e.texStorage2D(n.TEXTURE_2D,Qt,O,et.width,et.height);else{let ut=et.width,Zt=et.height;for(let Lt=0;Lt<Qt;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,O,ut,Zt,0,pt,Bt,null),ut>>=1,Zt>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ut=n.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ut){ut.appendChild(et),d.add(S),ut.onpaint=te=>{let Ve=te.changedElements;for(let li of d)Ve.includes(li.image)&&(li.needsUpdate=!0)},ut.requestPaint();return}let Zt;try{Zt=ut.getElementImageDefaultSize(et)}catch(te){if(te.name!=="InvalidStateError")throw te;ut.requestPaint();return}let Lt=Math.ceil(Zt.width),Ct=Math.ceil(Zt.height);if(Lt===0||Ct===0)return;(vt||R.__width!==Lt||R.__height!==Ct)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Lt,Ct,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Lt,R.__height=Ct),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,et,{width:Lt,height:Ct}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(dt&&vt){let ut=Xt(ct[0]);e.texStorage2D(n.TEXTURE_2D,Qt,O,ut.width,ut.height)}for(let ut=0,Zt=ct.length;ut<Zt;ut++)j=ct[ut],dt?wt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,pt,Bt,j):e.texImage2D(n.TEXTURE_2D,ut,O,pt,Bt,j);S.generateMipmaps=!1}else if(dt){if(vt){let ut=Xt(et);e.texStorage2D(n.TEXTURE_2D,Qt,O,ut.width,ut.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Bt,et)}else e.texImage2D(n.TEXTURE_2D,0,O,pt,Bt,et);_(S)&&S.mipmapsAutoUpdate===!0&&w(lt),gt.__version=ft.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ln(R,S,W){if(S.image.length!==6)return;let lt=Ft(R,S),nt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);let ft=i.get(nt);if(nt.version!==ft.__version||lt===!0){e.activeTexture(n.TEXTURE0+W);let gt=ae.getPrimaries(ae.workingColorSpace),$=S.colorSpace===rs?null:ae.getPrimaries(S.colorSpace),et=S.colorSpace===rs||gt===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let pt=S.isCompressedTexture||S.image[0].isCompressedTexture,Bt=S.image[0]&&S.image[0].isDataTexture,O=[];for(let Ct=0;Ct<6;Ct++)!pt&&!Bt?O[Ct]=v(S.image[Ct],!0,s.maxCubemapSize):O[Ct]=Bt?S.image[Ct].image:S.image[Ct],O[Ct]=kt(S,O[Ct]);let j=O[0],ct=r.convert(S.format,S.colorSpace),dt=r.convert(S.type),vt=y(S.internalFormat,ct,dt,S.normalized,S.colorSpace),wt=S.isVideoTexture!==!0,Qt=ft.__version===void 0||lt===!0,ut=nt.dataReady,Zt=M(S,j);Nt(n.TEXTURE_CUBE_MAP,S);let Lt;if(S.isDepthTexture){if(vt=g(S.format===Fi,S.type),Qt)if(wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,vt,j.width,j.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,j.width,j.height,0,ct,dt,null)}else if(pt){wt&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,vt,j.width,j.height);for(let Ct=0;Ct<6;Ct++){Lt=O[Ct].mipmaps;for(let te=0;te<Lt.length;te++){let Ve=Lt[te];S.format!==Hn?ct!==null?wt?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te,0,0,Ve.width,Ve.height,ct,Ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te,vt,Ve.width,Ve.height,0,Ve.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te,0,0,Ve.width,Ve.height,ct,dt,Ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te,vt,Ve.width,Ve.height,0,ct,dt,Ve.data)}}}else{if(Lt=S.mipmaps,wt&&Qt){Lt.length>0&&Zt++;let Ct=Xt(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,vt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Bt){wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,O[Ct].width,O[Ct].height,ct,dt,O[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,O[Ct].width,O[Ct].height,0,ct,dt,O[Ct].data);for(let te=0;te<Lt.length;te++){let li=Lt[te].image[Ct].image;wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te+1,0,0,li.width,li.height,ct,dt,li.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te+1,vt,li.width,li.height,0,ct,dt,li.data)}}else{wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ct,dt,O[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,ct,dt,O[Ct]);for(let te=0;te<Lt.length;te++){let Ve=Lt[te];wt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te+1,0,0,ct,dt,Ve.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te+1,vt,ct,dt,Ve.image[Ct])}}}_(S)&&S.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ft.__version=nt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Me(R,S,W,lt,nt,ft){let gt=r.convert(W.format,W.colorSpace),$=r.convert(W.type),et=y(W.internalFormat,gt,$,W.normalized,W.colorSpace),pt=i.get(S),Bt=i.get(W);if(Bt.__renderTarget=S,!pt.__hasExternalTextures){let O=Math.max(1,S.width>>ft),j=Math.max(1,S.height>>ft);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,ft,et,O,j,S.depth,0,gt,$,null):e.texImage2D(nt,ft,et,O,j,0,gt,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,nt,Bt.__webglTexture,0,Le(S)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,nt,Bt.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xn(R,S,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let lt=S.depthTexture,nt=lt&&lt.isDepthTexture?lt.type:null,ft=g(S.stencilBuffer,nt),gt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(S),ft,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(S),ft,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ft,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,R)}else{let lt=S.textures;for(let nt=0;nt<lt.length;nt++){let ft=lt[nt],gt=r.convert(ft.format,ft.colorSpace),$=r.convert(ft.type),et=y(ft.internalFormat,gt,$,ft.normalized,ft.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(S),et,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(S),et,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,et,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(R,S,W){let lt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(S.depthTexture);nt.__renderTarget=S;let ft=lt?S.depthTexture.image[0]:S.depthTexture.image;(!nt.__webglTexture||ft.width!==S.width||ft.height!==S.height)&&(ft.width=S.width,ft.height=S.height,S.depthTexture.needsUpdate=!0),lt?Z(S.depthTexture,0):J(S.depthTexture,0);let gt=nt.__webglTexture,$=Le(S),et=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,pt=S.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ii)mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,et,gt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,pt,et,gt,0);else if(S.depthTexture.format===Fi)mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,et,gt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,pt,et,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nn(R){let S=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let lt=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),lt){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,lt.removeEventListener("dispose",nt)};lt.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=lt}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let lt=0;lt<6;lt++)ze(S.__webglFramebuffer[lt],R,lt);else R.texture.mipmaps.length>0?ze(S.__webglFramebuffer[0],R,0):ze(S.__webglFramebuffer,R,0);else if(W){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]===void 0)S.__webglDepthbuffer[lt]=n.createRenderbuffer(),xn(S.__webglDepthbuffer[lt],R,!1);else{let nt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,ft)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),xn(S.__webglDepthbuffer,R,!1);else{let nt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wn(R,S,W){let lt=i.get(R);S!==void 0&&Me(lt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Nn(R)}function Kn(R){let S=R.texture,W=i.get(R),lt=i.get(S);R.addEventListener("dispose",U),T(R);let nt=R.textures,ft=R.isWebGLCubeRenderTarget===!0,gt=nt.length>1;if(gt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=S.version,a.memory.textures++),ft){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let et=0;et<S.mipmaps.length;et++)W.__webglFramebuffer[$][et]=n.createFramebuffer()}else W.__webglFramebuffer[$]=n.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)W.__webglFramebuffer[$]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(gt)for(let $=0,et=nt.length;$<et;$++){let pt=i.get(nt[$]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&mt(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<nt.length;$++){let et=nt[$];W.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let pt=r.convert(et.format,et.colorSpace),Bt=r.convert(et.type),O=y(et.internalFormat,pt,Bt,et.normalized,et.colorSpace,R.isXRRenderTarget===!0),j=Le(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,O,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,W.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),xn(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),Nt(n.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)Me(W.__webglFramebuffer[$][et],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,et);else Me(W.__webglFramebuffer[$],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);_(S)?w(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let $=0,et=nt.length;$<et;$++){let pt=nt[$],Bt=i.get(pt),O=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Bt.__webglTexture),Nt(O,pt),Me(W.__webglFramebuffer,R,pt,n.COLOR_ATTACHMENT0+$,O,0),_(pt)&&w(O)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,lt.__webglTexture),Nt($,S),S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)Me(W.__webglFramebuffer[et],R,S,n.COLOR_ATTACHMENT0,$,et);else Me(W.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,$,0);_(S)?w($):S.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Nn(R)}function z(R){let S=R.textures;for(let W=0,lt=S.length;W<lt;W++){let nt=S[W];if(_(nt)&&nt.mipmapsAutoUpdate===!0){let ft=C(R),gt=i.get(nt).__webglTexture;e.bindTexture(ft,gt),w(ft),e.unbindTexture()}}}let Xn=[];function De(R){if(R.samples>0){if(mt(R)===!1){let S=R.textures,W=R.width,lt=R.height,nt=n.COLOR_BUFFER_BIT,ft=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(R),$=S.length>1;if($)for(let pt=0;pt<S.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<S.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Bt=i.get(S[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Bt,0)}n.blitFramebuffer(0,0,W,lt,0,0,W,lt,nt,n.NEAREST),l===!0&&(Xn.length=0,Xn.push(n.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xn.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let pt=0;pt<S.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Bt=i.get(S[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Le(R){return Math.min(s.maxSamples,R.samples)}function mt(R){let S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ke(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function kt(R,S){let W=R.colorSpace,lt=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Oa&&W!==rs&&(ae.getTransfer(W)===Ae?(lt!==Hn||nt!==Tn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",W)),S}function Xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Mt,this.resetTextureUnits=V,this.getTextureUnits=tt,this.setTextureUnits=it,this.setTexture2D=J,this.setTexture2DArray=Y,this.setTexture3D=at,this.setTextureCube=Z,this.rebindTextures=Wn,this.setupRenderTarget=Kn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Nn,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=mt,this.dispose=N}function ry(n,t){function e(i,s=rs){let r,a=ae.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ao)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return n.BYTE;if(i===Zh)return n.SHORT;if(i===na)return n.UNSIGNED_SHORT;if(i===pc)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===bn)return n.HALF_FLOAT;if(i===td)return n.ALPHA;if(i===oo)return n.RGB;if(i===Hn)return n.RGBA;if(i===Ii)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===Ac)return n.RED;if(i===xc)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===vc)return n.RG_INTEGER;if(i===Mc)return n.RGBA_INTEGER;if(i===lo||i===co||i===uo||i===ho)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yc||i===wc||i===Cc||i===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===Sc||i===Ec||i===Bc||i===Tc||i===fo||i===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_c||i===Sc)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ec)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bc)return r.COMPRESSED_R11_EAC;if(i===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fo)return r.COMPRESSED_RG11_EAC;if(i===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rc||i===Dc||i===Lc||i===Nc||i===Fc||i===Pc||i===Uc||i===Oc||i===Hc||i===Gc||i===kc||i===Qc||i===zc||i===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jc||i===Wc||i===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jc)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xc||i===qc||i===po||i===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ay=`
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

}`,Md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ie({vertexShader:ay,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new an(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yd=class extends Ri{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,m=null,A=null,x=typeof XRWebGLBinding<"u",p=new Md,f={},v=e.getContextAttributes(),_=null,w=null,C=[],y=[],g=new Wt,M=null,T=null,B=new yn;B.viewport=new ye;let D=new yn;D.viewport=new ye;let U=[B,D],b=new dc,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let J=C[Q];return J===void 0&&(J=new Yr,C[Q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Q){let J=C[Q];return J===void 0&&(J=new Yr,C[Q]=J),J.getGripSpace()},this.getHand=function(Q){let J=C[Q];return J===void 0&&(J=new Yr,C[Q]=J),J.getHandSpace()};function F(Q){let J=y.indexOf(Q.inputSource);if(J===-1)return;let Y=C[J];Y!==void 0&&(Y.update(Q.inputSource,Q.frame,c||a),Y.dispatchEvent({type:Q.type,data:Q.inputSource}))}function P(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",k);for(let Q=0;Q<C.length;Q++){let J=y[Q];J!==null&&(y[Q]=null,C[Q].disconnect(J))}I=null,N=null,p.reset();for(let Q in f)delete f[Q];if(t.setRenderTarget(_),m=null,h=null,d=null,s=null,w=null,Mt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),T!==null){let Q=T.camera;Q.fov=T.fov,Q.zoom=T.zoom,Q.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",P),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,at=null,Z=null;v.depth&&(Z=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=v.stencil?Fi:Ii,at=v.stencil?or:Ai);let st={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(st),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new We(h.textureWidth,h.textureHeight,{format:Hn,type:Tn,depthTexture:new es(h.textureWidth,h.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Y={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new We(m.framebufferWidth,m.framebufferHeight,{format:Hn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Mt.setContext(s),Mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(Q){for(let J=0;J<Q.removed.length;J++){let Y=Q.removed[J],at=y.indexOf(Y);at>=0&&(y[at]=null,C[at].disconnect(Y))}for(let J=0;J<Q.added.length;J++){let Y=Q.added[J],at=y.indexOf(Y);if(at===-1){for(let st=0;st<C.length;st++)if(st>=y.length){y.push(Y),at=st;break}else if(y[st]===null){y[st]=Y,at=st;break}if(at===-1)break}let Z=C[at];Z&&Z.connect(Y)}}function L(Q,J){J===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(J.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let J=Q.near,Y=Q.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(Y=p.depthFar)),b.near=D.near=B.near=J,b.far=D.far=B.far=Y,(I!==b.near||N!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,N=b.far),b.layers.mask=Q.layers.mask|6,B.layers.mask=b.layers.mask&-5,D.layers.mask=b.layers.mask&-3;let at=Q.parent,Z=b.cameras;L(b,at);for(let st=0;st<Z.length;st++)L(Z[st],at);b.projectionMatrix.copy(B.projectionMatrix),b.projectionMatrixInverse.copy(B.projectionMatrixInverse),T===null&&Q.isPerspectiveCamera&&(T={camera:Q,fov:Q.fov,zoom:Q.zoom}),V(Q,b,at)};function V(Q,J,Y){Y===null?Q.matrix.copy(J.matrixWorld):(Q.matrix.copy(Y.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(J.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(J.projectionMatrix),Q.projectionMatrixInverse.copy(J.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=kl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(b)},this.getCameraTexture=function(Q){return f[Q]};let tt=null;function it(Q,J){if(u=J.getViewerPose(c||a),A=J,u!==null){let Y=u.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let at=!1;Y.length!==b.cameras.length&&(b.cameras.length=0,at=!0);for(let rt=0;rt<Y.length;rt++){let Nt=Y[rt],Ft=null;if(m!==null)Ft=m.getViewport(Nt);else{let fe=d.getViewSubImage(h,Nt);Ft=fe.viewport,rt===0&&(t.setRenderTargetTextures(w,fe.colorTexture,fe.depthStencilTexture),t.setRenderTarget(w))}let Yt=U[rt];Yt===void 0&&(Yt=new yn,Yt.layers.enable(rt),Yt.viewport=new ye,U[rt]=Yt),Yt.matrix.fromArray(Nt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Nt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),rt===0&&(b.matrix.copy(Yt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),at===!0&&b.cameras.push(Yt)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let rt=d.getDepthInformation(Y[0]);rt&&rt.isValid&&rt.texture&&p.init(rt,s.renderState)}if(Z&&Z.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let rt=0;rt<Y.length;rt++){let Nt=Y[rt].camera;if(Nt){let Ft=f[Nt];Ft||(Ft=new Za,f[Nt]=Ft);let Yt=d.getCameraImage(Nt);Ft.sourceTexture=Yt}}}}for(let Y=0;Y<C.length;Y++){let at=y[Y],Z=C[Y];at!==null&&Z!==void 0&&Z.update(at,J,c||a)}tt&&tt(Q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),A=null}let Mt=new zm;Mt.setAnimationLoop(it),this.setAnimationLoop=function(Q){tt=Q},this.dispose=function(){}}},ly=new jt,$m=new Kt;$m.set(-1,0,0,0,1,0,0,0,1);function cy(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,od(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,v,_,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),h(p,f),f.isMeshPhysicalMaterial&&m(p,f,w)):f.isMeshMatcapMaterial?(r(p,f),A(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,v,_):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===en&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===en&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let v=t.get(f),_=v.envMap,w=v.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(w)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply($m),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,v,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*v,p.scale.value=_*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,v){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===en&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let v=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uy(n,t,e,i){let s={},r={};function a(v,_){let w=_.program;i.uniformBlockBinding(v,w,s[v.id])}function o(v,_){let w=s[v.id];w===void 0&&(A(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",p));let C=_.program;i.updateUBOMapping(v,C);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let _=n.createBuffer(),w=v.__size,C=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,C),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],w=v.uniforms,C=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let y=0,g=w.length;y<g;y++){let M=w[y];if(Array.isArray(M))for(let T=0,B=M.length;T<B;T++)u(M[T],y,T,C);else u(M,y,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,_,w,C){if(h(v,_,w,C)===!0){let y=v.__offset,g=v.value;if(Array.isArray(g)){let M=0;for(let T=0;T<g.length;T++){let B=g[T],D=x(B,!0);d(B,v.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function d(v,_,w){typeof v=="number"||typeof v=="boolean"?_[w]=v:v.isMatrix3?(_[w]=v.elements[0],_[w+1]=v.elements[1],_[w+2]=v.elements[2],_[w+3]=0,_[w+4]=v.elements[3],_[w+5]=v.elements[4],_[w+6]=v.elements[5],_[w+7]=0,_[w+8]=v.elements[6],_[w+9]=v.elements[7],_[w+10]=v.elements[8],_[w+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-w),w):v.toArray(_,w)}function h(v,_,w,C){let y=v.value,g=_+"_"+w;if(Array.isArray(y)){C[g]===void 0&&(C[g]=[]);let M=C[g],T=!1;for(let B=0;B<y.length;B++)m(y[B],M,B)===!0&&(T=!0);return T}return m(y,C,g)}function m(v,_,w){if(_[w]===void 0)return typeof v=="number"||typeof v=="boolean"?_[w]=v:ArrayBuffer.isView(v)?_[w]=v.slice():_[w]=v.clone(),!0;{let C=_[w];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return _[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function A(v){let _=v.uniforms,w=0,C=16;for(let g=0,M=_.length;g<M;g++){let T=Array.isArray(_[g])?_[g]:[_[g]];for(let B=0,D=T.length;B<D;B++){let U=T[B],b=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(_[g])||Array.isArray(U.value),N=w;for(let P=0,k=b.length;P<k;P++){let L=b[P],V=x(L,I),tt=w%C,it=tt%V.boundary,Mt=tt+it;w+=it,Mt!==0&&C-Mt<V.storage&&(w+=C-Mt),P===0&&(N=w),w+=V.storage}let F=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new F((w-N)/Float32Array.BYTES_PER_ELEMENT),U.__offset=N}}let y=w%C;return y>0&&(w+=C-y),v.__size=w,v.__cache={},this}function x(v,_){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(v){let _=v.target;_.removeEventListener("dispose",p),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}var hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function dy(){return Pi===null&&(Pi=new Ka(hy,16,16,Ts,bn),Pi.name="DFG_LUT",Pi.minFilter=He,Pi.magFilter=He,Pi.wrapS=Bi,Pi.wrapT=Bi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var su=class{constructor(t={}){let{canvas:e=dm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Tn}=t;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=a;let x=m,p=new Set([Mc,vc,xc]),f=new Set([Tn,Ai,na,or,mc,gc]),v=new Uint32Array(4),_=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,y=null,g=[],M=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,D=!1,U=null,b=null,I=null,N=null;this._outputColorSpace=rn;let F=0,P=0,k=null,L=-1,V=null,tt=new ye,it=new ye,Mt=null,Q=new _t(0),J=0,Y=e.width,at=e.height,Z=1,st=null,yt=null,rt=new ye(0,0,Y,at),Nt=new ye(0,0,Y,at),Ft=!1,Yt=new ws,fe=new Jl,_e=!1,ln=!1,Me=new jt,xn=new H,ze=new ye,Nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wn=!1;function Kn(){return k===null?Z:1}let z=i;function Xn(E,G){return e.getContext(E,G)}let De,Le,mt,Ke,kt,Xt,R,S,W,lt,nt,ft,gt,$,et,pt,Bt,O,j,ct,dt,vt,wt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),z===null){let G="webgl2";if(z=Xn(G,E),z===null)throw Xn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(E){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),zt("WebGLRenderer: "+E.message),E}function Qt(){De=new C1(z),De.init(),dt=new ry(z,De),Le=new d1(z,De,t,dt),mt=new iy(z,De),Le.reversedDepthBuffer&&h&&mt.buffers.depth.setReversed(!0),b=z.createFramebuffer(),I=z.createFramebuffer(),N=z.createFramebuffer(),Ke=new S1(z),kt=new zM,Xt=new sy(z,De,mt,kt,Le,dt,Ke),R=new w1(B),S=new _A(z),vt=new u1(z,S),W=new b1(z,S,Ke,vt),lt=new B1(z,W,S,vt,Ke),O=new E1(z,Le,Xt),et=new f1(kt),nt=new QM(B,R,De,Le,vt,et),ft=new cy(B,kt),gt=new JM,$=new jM(De),Bt=new c1(B,R,mt,lt,A,l),pt=new ny(B,lt,Le),wt=new uy(z,Ke,Le,mt),j=new h1(z,De,Ke),ct=new _1(z,De,Ke),Ke.programs=nt.programs,B.capabilities=Le,B.extensions=De,B.properties=kt,B.renderLists=gt,B.shadowMap=pt,B.state=mt,B.info=Ke}x!==Tn&&(T=new I1(x,e.width,e.height,o,s,r));let ut=new yd(B,z);this.xr=ut,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=De.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=De.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(E){E===void 0||E===Z||(Z=E,this.setSize(Y,at,!1))},this.getSize=function(E){return E.set(Y,at)},this.setSize=function(E,G,q=!0){if(ut.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,at=G,e.width=Math.floor(E*Z),e.height=Math.floor(G*Z),q===!0&&(e.style.width=E+"px",e.style.height=G+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(Y*Z,at*Z).floor()},this.setDrawingBufferSize=function(E,G,q){Y=E,at=G,Z=q,e.width=Math.floor(E*q),e.height=Math.floor(G*q),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(x===Tn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(tt)},this.getViewport=function(E){return E.copy(rt)},this.setViewport=function(E,G,q,K){E.isVector4?rt.set(E.x,E.y,E.z,E.w):rt.set(E,G,q,K),mt.viewport(tt.copy(rt).multiplyScalar(Kn()).round())},this.getScissor=function(E){return E.copy(Nt)},this.setScissor=function(E,G,q,K){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,G,q,K),mt.scissor(it.copy(Nt).multiplyScalar(Kn()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(E){mt.setScissorTest(Ft=E)},this.setOpaqueSort=function(E){st=E},this.setTransparentSort=function(E){yt=E},this.getClearColor=function(E){return E.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,q=!0){let K=0;if(E){let X=!1;if(k!==null){let At=k.texture.format;X=p.has(At)}if(X){let At=k.texture.type,It=f.has(At),xt=Bt.getClearColor(),St=Bt.getClearAlpha(),Ot=xt.r,Jt=xt.g,re=xt.b;It?(v[0]=Ot,v[1]=Jt,v[2]=re,v[3]=St,z.clearBufferuiv(z.COLOR,0,v)):(_[0]=Ot,_[1]=Jt,_[2]=re,_[3]=St,z.clearBufferiv(z.COLOR,0,_))}else K|=z.COLOR_BUFFER_BIT}G&&(K|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),T!==null&&T.dispose(),Bt.dispose(),gt.dispose(),$.dispose(),Xt.dispose(),kt.dispose(),R.dispose(),lt.dispose(),W.dispose(),vt.dispose(),wt.dispose(),nt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",zf),ut.removeEventListener("sessionend",Vf),Ws.stop()};function Zt(E){E.preventDefault(),ka("WebGLRenderer: Context Lost."),D=!0}function Lt(){ka("WebGLRenderer: Context Restored."),D=!1;let E=Ke.autoReset,G=pt.enabled,q=pt.autoUpdate,K=pt.needsUpdate,X=pt.type;Qt(),Ke.autoReset=E,pt.enabled=G,pt.autoUpdate=q,pt.needsUpdate=K,pt.type=X}function Ct(E){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function te(E){let G=E.target;G.removeEventListener("dispose",te),Ve(G)}function Ve(E){li(E),kt.remove(E)}function li(E){let G=kt.get(E).programs;G!==void 0&&(G.forEach(function(q){nt.releaseProgram(q)}),(E.isShaderMaterial||E.isNodeMaterial)&&nt.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,q,K,X,At){G===null&&(G=Nn);let It=X.isMesh&&X.matrixWorld.determinantAffine()<0,xt=Fg(E,G,q,K,X);mt.setMaterial(K,It);let St=q.index,Ot=1;if(K.wireframe===!0){if(St=W.getWireframeAttribute(q),St===void 0)return;Ot=2}let Jt=q.drawRange,re=q.attributes.position,Dt=Jt.start*Ot,ne=(Jt.start+Jt.count)*Ot;At!==null&&(Dt=Math.max(Dt,At.start*Ot),ne=Math.min(ne,(At.start+At.count)*Ot)),St!==null?(Dt=Math.max(Dt,0),ne=Math.min(ne,St.count)):re!=null&&(Dt=Math.max(Dt,0),ne=Math.min(ne,re.count));let Oe=ne-Dt;if(Oe<0||Oe===1/0)return;vt.setup(X,K,xt,q,St);let Se,Ce=j;if(St!==null&&(Se=S.get(St),Ce=ct,Ce.setIndex(Se)),X.isMesh)K.wireframe===!0?(mt.setLineWidth(K.wireframeLinewidth*Kn()),Ce.setMode(z.LINES)):Ce.setMode(z.TRIANGLES);else if(X.isLine){let cn=K.linewidth;cn===void 0&&(cn=1),mt.setLineWidth(cn*Kn()),X.isLineSegments?Ce.setMode(z.LINES):X.isLineLoop?Ce.setMode(z.LINE_LOOP):Ce.setMode(z.LINE_STRIP)}else X.isPoints?Ce.setMode(z.POINTS):X.isSprite&&Ce.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Ce.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let cn=X._multiDrawStarts,Rt=X._multiDrawCounts,vn=X._multiDrawCount,me=St?S.get(St).bytesPerElement:1,Ks=kt.get(K).currentProgram.getUniforms();for(let un=0;un<vn;un++)Ks.setValue(z,"_gl_DrawID",un),Ce.render(cn[un]/me,Rt[un])}else if(X.isInstancedMesh)Ce.renderInstances(Dt,Oe,X.count);else if(q.isInstancedBufferGeometry){let cn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rt=Math.min(q.instanceCount,cn);Ce.renderInstances(Dt,Oe,Rt)}else Ce.render(Dt,Oe)};function Qf(E,G,q,K){U!==null&&E.isNodeMaterial&&U.setObject(K,E),_e===!0&&et.setState(E,q,!1),E.transparent===!0&&E.side===Ye&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,Ta(E,G,K),E.side=Ni,E.needsUpdate=!0,Ta(E,G,K),E.side=Ye):Ta(E,G,K)}this.compile=function(E,G,q=null){q===null&&(q=E),U!==null&&U.renderStart(E,G,q),y=$.get(q),y.init(G),M.push(y),q.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),E!==q&&E.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),ln=this.localClippingEnabled,_e=et.init(this.clippingPlanes,ln),_e===!0&&et.setGlobalState(this.clippingPlanes,G),U!==null&&pt.render(y.state.shadowsArray,q,G);let K=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let At=X.material;if(At)if(Array.isArray(At))for(let It=0;It<At.length;It++){let xt=At[It];Qf(xt,q,G,X),K.add(xt)}else Qf(At,q,G,X),K.add(At)}),y=M.pop(),U!==null&&U.renderEnd(),K},this.compileAsync=function(E,G,q=null){let K=this.compile(E,G,q);return new Promise(X=>{function At(){if(K.forEach(function(It){let St=kt.get(It).currentProgram;(St===void 0||St.isReady())&&K.delete(It)}),K.size===0){X(E);return}setTimeout(At,10)}De.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let eh=null;function Lg(E){eh&&eh(E)}function zf(){Ws.stop()}function Vf(){Ws.start()}let Ws=new zm;Ws.setAnimationLoop(Lg),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(E){eh=E,ut.setAnimationLoop(E),E===null?Ws.stop():Ws.start()},ut.addEventListener("sessionstart",zf),ut.addEventListener("sessionend",Vf),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(E,G);let q=ut.enabled===!0&&ut.isPresenting===!0,K=T!==null&&(k===null||q)&&T.begin(B,k);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),E.isScene===!0&&E.onBeforeRender(B,E,G,k),y=$.get(E,M.length),y.init(G),y.state.textureUnits=Xt.getTextureUnits(),M.push(y),Me.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?fe.setFromArrayCamera(G):Yt.setFromProjectionMatrix(Me,Yn,G.reversedDepth),ln=this.localClippingEnabled,_e=et.init(this.clippingPlanes,ln),C=gt.get(E,g.length),C.init(),g.push(C),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let It=B.xr.getDepthSensingMesh();It!==null&&nh(It,G,-1/0,B.sortObjects)}nh(E,G,0,B.sortObjects),C.finish(),U!==null&&U.updateLights(y.state.lightsArray),B.sortObjects===!0&&C.sort(st,yt),Wn=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Wn&&Bt.addToRenderList(C,E),this.info.autoReset===!0&&this.info.reset(),_e===!0&&et.beginShadows();let X=y.state.shadowsArray;if(pt.render(X,E,G),_e===!0&&et.endShadows(),(K&&T.hasRenderPass())===!1){let It=C.opaque,xt=C.transmissive;if(y.setupLights(),G.isArrayCamera){let St=G.cameras;if(xt.length>0)for(let Ot=0,Jt=St.length;Ot<Jt;Ot++){let re=St[Ot];Wf(It,xt,E,re)}Wn&&Bt.render(E);for(let Ot=0,Jt=St.length;Ot<Jt;Ot++){let re=St[Ot];Jf(C,E,re,re.viewport)}}else xt.length>0&&Wf(It,xt,E,G),Wn&&Bt.render(E),Jf(C,E,G)}k!==null&&P===0&&(Xt.updateMultisampleRenderTarget(k),Xt.updateRenderTargetMipmap(k)),K&&T.end(B),E.isScene===!0&&E.onAfterRender(B,E,G),vt.resetDefaultState(),L=-1,V=null,M.pop(),M.length>0?(y=M[M.length-1],Xt.setTextureUnits(y.state.textureUnits),_e===!0&&et.setGlobalState(B.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,U!==null&&U.renderEnd()};function nh(E,G,q,K){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let It=G.isArrayCamera?fe:Yt;if(!E.frustumCulled||E.intersectsFrustum(It)){K&&ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Me);let xt=lt.update(E),St=E.material;St.visible&&C.push(E,xt,St,q,ze.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let It=G.isArrayCamera?fe:Yt;if(!E.frustumCulled||E.intersectsFrustum(It)){let xt=lt.update(E),St=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ze.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),ze.copy(xt.boundingSphere.center)),ze.applyMatrix4(E.matrixWorld).applyMatrix4(Me)),Array.isArray(St)){let Ot=xt.groups;for(let Jt=0,re=Ot.length;Jt<re;Jt++){let Dt=Ot[Jt],ne=St[Dt.materialIndex];ne&&ne.visible&&C.push(E,xt,ne,q,ze.z,Dt,G)}}else St.visible&&C.push(E,xt,St,q,ze.z,null,G)}}}let At=E.children;for(let It=0,xt=At.length;It<xt;It++)nh(At[It],G,q,K)}function Jf(E,G,q,K){let{opaque:X,transmissive:At,transparent:It}=E;y.setupLightsView(q),_e===!0&&et.setGlobalState(B.clippingPlanes,q),K&&mt.viewport(tt.copy(K)),X.length>0&&Zo(X,G,q),At.length>0&&Zo(At,G,q),It.length>0&&Zo(It,G,q),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Wf(E,G,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[K.id]===void 0){let Dt=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[K.id]=new We(1,1,{generateMipmaps:!0,type:Dt?bn:Tn,minFilter:ss,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let At=y.state.transmissionRenderTarget[K.id],It=K.viewport||tt;At.setSize(It.z*B.transmissionResolutionScale,It.w*B.transmissionResolutionScale);let xt=B.getRenderTarget(),St=B.getActiveCubeFace(),Ot=B.getActiveMipmapLevel();B.setRenderTarget(At),B.getClearColor(Q),J=B.getClearAlpha(),J<1&&B.setClearColor(16777215,.5),B.clear(),Wn&&Bt.render(q);let Jt=B.toneMapping;B.toneMapping=Zn;let re=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),y.setupLightsView(K),_e===!0&&et.setGlobalState(B.clippingPlanes,K),Zo(E,q,K),Xt.updateMultisampleRenderTarget(At),Xt.updateRenderTargetMipmap(At),De.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ne=0,Oe=G.length;ne<Oe;ne++){let Se=G[ne],{object:Ce,geometry:cn,material:Rt,group:vn}=Se;if(Rt.side===Ye&&Ce.layers.test(K.layers)){let me=Rt.side;Rt.side=en,Rt.needsUpdate=!0,Kf(Ce,q,K,cn,Rt,vn),Rt.side=me,Rt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Xt.updateMultisampleRenderTarget(At),Xt.updateRenderTargetMipmap(At))}B.setRenderTarget(xt,St,Ot),B.setClearColor(Q,J),re!==void 0&&(K.viewport=re),B.toneMapping=Jt}function Zo(E,G,q){let K=G.isScene===!0?G.overrideMaterial:null;for(let X=0,At=E.length;X<At;X++){let It=E[X],{object:xt,geometry:St,group:Ot}=It,Jt=It.material;Jt.allowOverride===!0&&K!==null&&(Jt=K),xt.layers.test(q.layers)&&Kf(xt,G,q,St,Jt,Ot)}}function Kf(E,G,q,K,X,At){U!==null&&X.isNodeMaterial&&U.setObject(E,X),E.onBeforeRender(B,G,q,K,X,At),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(B,G,q,K,E,At),X.transparent===!0&&X.side===Ye&&X.forceSinglePass===!1?(X.side=en,X.needsUpdate=!0,B.renderBufferDirect(q,G,K,X,E,At),X.side=Ni,X.needsUpdate=!0,B.renderBufferDirect(q,G,K,X,E,At),X.side=Ye):B.renderBufferDirect(q,G,K,X,E,At),E.onAfterRender(B,G,q,K,X,At)}function Xf(E){let G=0;for(let q of E)q.texture!==null&&G++;return G}function Ta(E,G,q){G.isScene!==!0&&(G=Nn);let K=kt.get(E),X=y.state.lights,At=y.state.shadowsArray,It=X.state.version,xt=nt.getParameters(E,X.state,At,G,q,y.state.lightProbeGridArray),St=nt.getProgramCacheKey(xt),Ot=K.programs;K.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;let Jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;K.envMap=R.get(E.envMap||K.environment,Jt),K.envMapRotation=K.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",te),Ot=new Map,K.programs=Ot,K.programVariants=new Map);let re=Ot.get(St);if(re!==void 0){if(K.currentProgram===re&&K.lightsStateVersion===It)return Yf(E,xt),re}else xt.uniforms=nt.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,q,xt),E.onBeforeCompile(xt,B),re=nt.acquireProgram(xt,St),Ot.set(St,re),K.uniforms=xt.uniforms;let Dt=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=et.uniform),Yf(E,xt),K.needsLights=Ug(E),K.lightsStateVersion=It,K.needsLights&&(Dt.ambientLightColor.value=X.state.ambient,Dt.sunLights.value=X.state.sun,Dt.sunLightShadows.value=X.state.sunShadow,Dt.directionalLights.value=X.state.directional,Dt.directionalLightShadows.value=X.state.directionalShadow,Dt.spotLights.value=X.state.spot,Dt.spotLightShadows.value=X.state.spotShadow,Dt.rectAreaLights.value=X.state.rectArea,Dt.ltc_1.value=X.state.rectAreaLTC1,Dt.ltc_2.value=X.state.rectAreaLTC2,Dt.pointLights.value=X.state.point,Dt.pointLightShadows.value=X.state.pointShadow,Dt.hemisphereLights.value=X.state.hemi,Dt.sunShadowMatrix.value=X.state.sunShadowMatrix,Dt.sunShadowCascade.value=X.state.sunShadowCascade,Dt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Dt.spotLightMatrix.value=X.state.spotLightMatrix,Dt.spotLightMap.value=X.state.spotLightMap,Dt.pointShadowMatrix.value=X.state.pointShadowMatrix),K.numLightProbeGrids=Xf(y.state.lightProbeGridArray),K.currentProgram=re,K.uniformsList=null,re}function Ng(E,G,q,K,X){let At=kt.get(E),It=At.currentProgram.id+","+K+","+X,xt=At.programVariants.get(It);return xt===void 0?(xt=Ta(E,G,q),At.programVariants.set(It,xt)):(At.currentProgram=xt,At.uniformsList=null,At.outputColorSpace=K,At.toneMapping=X),xt}function qf(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=sa.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Yf(E,G){let q=kt.get(E);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function Fg(E,G,q,K,X){G.isScene!==!0&&(G=Nn),Xt.resetTextureUnits();let At=G.fog,It=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,xt=k===null?B.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ae.workingColorSpace,St=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ot=R.get(K.envMap||It,St),Jt=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,re=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Dt=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,Oe=!!q.morphAttributes.color,Se=Zn;K.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Se=B.toneMapping);let Ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,cn=Ce!==void 0?Ce.length:0,Rt=kt.get(K),vn=y.state.lights;if(_e===!0&&(ln===!0||E!==V)){let Be=E===V&&K.id===L;et.setState(K,E,Be)}let me=!1,Ks=!1;K.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==vn.state.version||X.isBatchedMesh&&Rt.batching===!1||!X.isBatchedMesh&&Rt.batching===!0||X.isBatchedMesh&&Rt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Rt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Rt.instancing===!1||!X.isInstancedMesh&&Rt.instancing===!0||X.isSkinnedMesh&&Rt.skinning===!1||!X.isSkinnedMesh&&Rt.skinning===!0||X.isInstancedMesh&&Rt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Rt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Rt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Rt.instancingMorph===!1&&X.morphTexture!==null||Rt.envMap!==Ot||K.fog===!0&&Rt.fog!==At||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==et.numPlanes||Rt.numIntersection!==et.numIntersection)||Rt.vertexAlphas!==Jt||Rt.vertexTangents!==re||Rt.morphTargets!==Dt||Rt.morphNormals!==ne||Rt.morphColors!==Oe||Rt.morphTargetsCount!==cn||Rt.numLightProbeGrids!==Xf(y.state.lightProbeGridArray)?me=!0:(Rt.outputColorSpace!==xt||Rt.toneMapping!==Se)&&(Ks=!0):(me=!0,Rt.__version=K.version);let un=Rt.currentProgram;(me===!0||Ks===!0)&&(un=Ks===!0?Ng(K,G,X,xt,Se):Ta(K,G,X),U&&K.isNodeMaterial&&U.onUpdateProgram(K,un,Rt));let $o=!1,ps=!1,Xs=!1,he=un.getUniforms(),tn=Rt.uniforms;if(mt.useProgram(un.program)&&($o=!0,ps=!0,Xs=!0),K.id!==L&&(L=K.id,ps=!0),$o||V!==E){mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),he.setValue(z,"projectionMatrix",E.projectionMatrix),he.setValue(z,"viewMatrix",E.matrixWorldInverse);let Xe=he.map.cameraPosition;Xe!==void 0&&Xe.setValue(z,xn.setFromMatrixPosition(E.matrixWorld)),Le.logarithmicDepthBuffer&&he.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&he.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),V!==E&&(V=E,ps=!0,Xs=!0)}if(Rt.needsLights&&(vn.state.sunShadowMap.length>0&&he.setValue(z,"sunShadowMap",vn.state.sunShadowMap,Xt),vn.state.directionalShadowMap.length>0&&he.setValue(z,"directionalShadowMap",vn.state.directionalShadowMap,Xt),vn.state.spotShadowMap.length>0&&he.setValue(z,"spotShadowMap",vn.state.spotShadowMap,Xt),vn.state.pointShadowMap.length>0&&he.setValue(z,"pointShadowMap",vn.state.pointShadowMap,Xt)),X.isSkinnedMesh){he.setOptional(z,X,"bindMatrix"),he.setOptional(z,X,"bindMatrixInverse");let Be=X.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),he.setValue(z,"boneTexture",Be.boneTexture,Xt))}X.isBatchedMesh&&(he.setOptional(z,X,"batchingTexture"),he.setValue(z,"batchingTexture",X._matricesTexture,Xt),he.setOptional(z,X,"batchingIdTexture"),he.setValue(z,"batchingIdTexture",X._indirectTexture,Xt),he.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&he.setValue(z,"batchingColorTexture",X._colorsTexture,Xt));let ci=q.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&O.update(X,q,un),(ps||Rt.receiveShadow!==X.receiveShadow)&&(Rt.receiveShadow=X.receiveShadow,he.setValue(z,"receiveShadow",X.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(tn.envMapIntensity.value=G.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=dy()),ps){if(he.setValue(z,"toneMappingExposure",B.toneMappingExposure),Rt.needsLights&&Pg(tn,Xs),At&&K.fog===!0&&ft.refreshFogUniforms(tn,At),ft.refreshMaterialUniforms(tn,K,Z,at,y.state.transmissionRenderTarget[E.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Be=w,Xe=0;for(let _i of y.state.lightProbeGridArray)_i.texture!==null&&(Be.textures[Xe]=_i.texture,Be.min[Xe]=_i.boundingBox.min,Be.max[Xe]=_i.boundingBox.max,Be.resolution[Xe]=_i.resolution,Be.intensity[Xe]=_i.intensity,Xe++);for(let _i in Be)Be[_i].length=Xe;tn.probesSH.value=Be.textures,tn.probesMin.value=Be.min,tn.probesMax.value=Be.max,tn.probesResolution.value=Be.resolution,tn.probesIntensity.value=Be.intensity}sa.upload(z,qf(Rt),tn,Xt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(sa.upload(z,qf(Rt),tn,Xt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&he.setValue(z,"center",X.center),he.setValue(z,"modelViewMatrix",X.modelViewMatrix),he.setValue(z,"normalMatrix",X.normalMatrix),he.setValue(z,"modelMatrix",X.matrixWorld),K.uniformsGroups!==void 0){let Be=K.uniformsGroups;for(let Xe=0,_i=Be.length;Xe<_i;Xe++){let Zf=Be[Xe];wt.update(Zf,un),wt.bind(Zf,un)}}return un}function Pg(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function Ug(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(E,G,q){let K=kt.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),kt.get(E.texture).__webglTexture=G,kt.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let q=kt.get(E);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,q=0){k=E,F=G,P=q;let K=null,X=!1,At=!1;if(E){let xt=kt.get(E);if(xt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(z.FRAMEBUFFER,xt.__webglFramebuffer),tt.copy(E.viewport),it.copy(E.scissor),Mt=E.scissorTest,mt.viewport(tt),mt.scissor(it),mt.setScissorTest(Mt),L=-1;return}else if(xt.__webglFramebuffer===void 0)Xt.setupRenderTarget(E);else if(xt.__hasExternalTextures)Xt.rebindTextures(E,kt.get(E.texture).__webglTexture,kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Jt=E.depthTexture;if(xt.__boundDepthTexture!==Jt){if(Jt!==null&&kt.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(E)}}let St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(At=!0);let Ot=kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ot[G])?K=Ot[G][q]:K=Ot[G],X=!0):E.samples>0&&Xt.useMultisampledRTT(E)===!1?K=kt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ot)?K=Ot[q]:K=Ot,tt.copy(E.viewport),it.copy(E.scissor),Mt=E.scissorTest}else tt.copy(rt).multiplyScalar(Z).round(),it.copy(Nt).multiplyScalar(Z).round(),Mt=Ft;if(q!==0&&(K=b),mt.bindFramebuffer(z.FRAMEBUFFER,K)&&mt.drawBuffers(E,K),mt.viewport(tt),mt.scissor(it),mt.setScissorTest(Mt),X){let xt=kt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,xt.__webglTexture,q)}else if(At){let xt=G;for(let St=0;St<E.textures.length;St++){let Ot=kt.get(E.textures[St]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+St,Ot.__webglTexture,q,xt)}}else if(E!==null&&q!==0){let xt=kt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xt.__webglTexture,q)}L=-1};function jf(E){let G=kt.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=Le.textureFormatReadable(E.format),G.__typeReadable=Le.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,q,K,X,At,It,xt=0){if(!(E&&E.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(St=St[It]),Array.isArray(St)&&(St=St[0]),St){let Ot=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,St);try{let Jt=E.textures[xt],re=Jt.format,Dt=Jt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let ne=jf(Jt);if(ne.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-K&&q>=0&&q<=E.height-X&&z.readPixels(G,q,K,X,dt.convert(re),dt.convert(Dt),At)}finally{mt.bindFramebuffer(z.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(E,G,q,K,X,At,It,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(St=St[It]),Array.isArray(St)&&(St=St[0]),St)if(G>=0&&G<=E.width-K&&q>=0&&q<=E.height-X){let Ot=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,St);let Jt=E.textures[xt],re=Jt.format,Dt=Jt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let ne=jf(Jt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.bufferData(z.PIXEL_PACK_BUFFER,At.byteLength,z.STREAM_READ),z.readPixels(G,q,K,X,dt.convert(re),dt.convert(Dt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(z.READ_FRAMEBUFFER,Ot);let Se=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await pm(z,Se,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,At),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Oe),z.deleteSync(Se),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,q=0){let K=Math.pow(2,-q),X=Math.floor(E.image.width*K),At=Math.floor(E.image.height*K),It=G!==null?G.x:0,xt=G!==null?G.y:0;Xt.setTexture2D(E,0),mt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,It,xt,X,At),mt.unbindTexture()},this.copyTextureToTexture=function(E,G,q=null,K=null,X=0,At=0){let It,xt,St,Ot,Jt,re,Dt,ne,Oe,Se=E.isCompressedTexture?E.mipmaps[At]:E.image;if(q!==null)It=q.max.x-q.min.x,xt=q.max.y-q.min.y,St=q.isBox3?q.max.z-q.min.z:1,Ot=q.min.x,Jt=q.min.y,re=q.isBox3?q.min.z:0;else{let he=Math.pow(2,-X);It=Math.floor(E.width*he),xt=Math.floor(E.height*he),E.isDataArrayTexture?St=Se.depth:E.isData3DTexture?St=Math.floor(Se.depth*he):St=1,Ot=0,Jt=0,re=0}K!==null?(Dt=K.x,ne=K.y,Oe=K.z):(Dt=0,ne=0,Oe=0);let Ce=dt.convert(G.format),cn=dt.convert(G.type),Rt;G.isData3DTexture?(Xt.setTexture3D(G,0),Rt=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Xt.setTexture2DArray(G,0),Rt=z.TEXTURE_2D_ARRAY):(Xt.setTexture2D(G,0),Rt=z.TEXTURE_2D),mt.activeTexture(z.TEXTURE0),mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),mt.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let vn=mt.getParameter(z.UNPACK_ROW_LENGTH),me=mt.getParameter(z.UNPACK_IMAGE_HEIGHT),Ks=mt.getParameter(z.UNPACK_SKIP_PIXELS),un=mt.getParameter(z.UNPACK_SKIP_ROWS),$o=mt.getParameter(z.UNPACK_SKIP_IMAGES);mt.pixelStorei(z.UNPACK_ROW_LENGTH,Se.width),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se.height),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ot),mt.pixelStorei(z.UNPACK_SKIP_ROWS,Jt),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,re);let ps=E.isDataArrayTexture||E.isData3DTexture,Xs=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let he=kt.get(E),tn=kt.get(G),ci=kt.get(he.__renderTarget),Be=kt.get(tn.__renderTarget);mt.bindFramebuffer(z.READ_FRAMEBUFFER,ci.__webglFramebuffer),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Xe=0;Xe<St;Xe++)ps&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(E).__webglTexture,X,re+Xe),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(G).__webglTexture,At,Oe+Xe)),z.blitFramebuffer(Ot,Jt,Ot+It,Jt+xt,Dt,ne,Dt+It,ne+xt,z.DEPTH_BUFFER_BIT,z.NEAREST);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||kt.has(E)){let he=kt.get(E),tn=kt.get(G);mt.bindFramebuffer(z.READ_FRAMEBUFFER,I),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let ci=0;ci<St;ci++)ps?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,he.__webglTexture,X,re+ci):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,he.__webglTexture,X),Xs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,tn.__webglTexture,At,Oe+ci):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tn.__webglTexture,At),X!==0?z.blitFramebuffer(Ot,Jt,Ot+It,Jt+xt,Dt,ne,Dt+It,ne+xt,z.COLOR_BUFFER_BIT,z.NEAREST):Xs?z.copyTexSubImage3D(Rt,At,Dt,ne,Oe+ci,Ot,Jt,It,xt):z.copyTexSubImage2D(Rt,At,Dt,ne,Ot,Jt,It,xt);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Xs?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Rt,At,Dt,ne,Oe,It,xt,St,Ce,cn,Se.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Rt,At,Dt,ne,Oe,Se.width,Se.height,St,Ce,Se.data):z.texSubImage3D(Rt,At,Dt,ne,Oe,It,xt,St,Ce,cn,Se):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,At,Dt,ne,It,xt,Ce,cn,Se.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,At,Dt,ne,Se.width,Se.height,Ce,Se.data):z.texSubImage2D(z.TEXTURE_2D,At,Dt,ne,It,xt,Ce,cn,Se);mt.pixelStorei(z.UNPACK_ROW_LENGTH,vn),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,me),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ks),mt.pixelStorei(z.UNPACK_SKIP_ROWS,un),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,$o),At===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&z.generateMipmap(Rt),mt.unbindTexture()},this.initRenderTarget=function(E){kt.get(E).__webglFramebuffer===void 0&&Xt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xt.setTextureCube(E,0):E.isData3DTexture?Xt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xt.setTexture2DArray(E,0):Xt.setTexture2D(E,0),mt.unbindTexture()},this.resetState=function(){F=0,P=0,k=null,mt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var wd=Math.PI/180,Ao=n=>n*n*n*(n*(6*n-15)+10),vo=(n,t,e)=>n<t?t:n>e?e:n,In=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],xo=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Ee=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],oa=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Hi=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},Cd=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function Mo(n,t,e=[0,t,0],i=0){let s=[],r=[],a=e,o=i,l=0,c=h=>[Math.sin(h),0,Math.cos(h)],u=h=>[-Math.cos(h),0,Math.sin(h)],d=(h,m)=>s.push({p:h,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,pz:l,...m});return n.forEach(([h,m,A,x],p)=>{if(r.push(s.length),l=p,h==="S"||h==="R"||h==="G"||h==="L"){let f=(h==="S"?A:{})||{},v=h==="S"?f.dy||0:A,_=Math.max(3,m),w=n[p-1],C=h==="G"?(2*w[2]/w[1]-v/_)*_/Math.PI:0,y=Math.max(2,Math.round(_/1.5)),g=a,M=c(o);for(let T=0;T<y;T++){let B=T/y,D=h==="R"?v*B*B:h==="L"?v*(2*B-B*B):h==="G"?v*B+Math.sin(Math.PI*B)*C:v*Ao(B);f.baches&&(D+=f.alto*.5*(1-Math.cos(2*Math.PI*f.baches*B))*Ao(vo(Math.min(B,1-B)*f.baches,0,1))),d(In(In(g,M,_*B),[0,1,0],D),{gap:h==="G"?1:0,boost:f.turbo||0,rampa:h==="R"||h==="L"?1:0,malla:h==="G"||h==="L"&&_*B<84||h==="R"&&B>.7?1:0})}a=In(In(g,M,_),[0,1,0],v)}else if(h==="C"){let f=x||{},v=.24,_=A*wd,w=Math.sign(_),C=Math.abs(_)*m/(1-v),y=Math.round(C/1.5),g=C/y,M=6,T=a[1],B=b=>vo(Math.min(b,1-b)/v,0,1)/m,D=a,U=o;for(let b=0;b<y;b++){let I=b/y;d([D[0],T+(f.dy||0)*Ao(I),D[2]],{boost:f.turbo||0,bank:w*(f.peralte||0)*wd*Ao(vo(Math.min(I,1-I)/.3,0,1))});for(let N=0;N<M;N++){let F=(b+(N+.5)/M)/y,P=w*B(F)*g/M;U-=P/2,D=In(D,c(U),g/M),U-=P/2}}o=U,a=[D[0],T+(f.dy||0),D[2]]}else if(h==="O"){let f=m,v=.2,_=2*Math.PI*f/(1-v),w=Math.round(_/1.5),C=_/w,y=6,g=c(o),M=u(o),T=b=>vo(Math.min(b,1-b)/v,0,1)/f,B=0,D=0,U=0;for(let b=0;b<w;b++){let I=b/w,N=A*Ao(I);d(In(In(In(a,g,B),[0,1,0],D),M,N),{up:Hi(In([-g[0]*Math.sin(U),0,-g[2]*Math.sin(U)],[0,1,0],Math.cos(U))),loop:1});for(let F=0;F<y;F++){let P=T((b+(F+.5)/y)/w)*C/y;U+=P/2,B+=Math.cos(U)*C/y,D+=Math.sin(U)*C/y,U+=P/2}}a=In(In(In(a,g,B),[0,1,0],D),M,A)}}),{pts:s,p:a,yaw:o,bordes:r}}function as(n,t,e,i,s,r,a=10.5+2,o=46){let{pts:l,N:c,length:u}=n,d=a*a;for(let h=0;h<c;h+=2){let m=l[h],A=m.p[0]-t,x=m.p[2]-e;if(A*A+x*x>d)continue;let p=Math.abs(m.s-r);if(n.abierta||(p=Math.min(p,u-p)),p>o&&s>m.p[1]-2.6&&i<m.p[1]+7)return!0}return!1}function la(n=Cd,t=14){n=n.map(h=>h.map(m=>typeof m=="object"?{...m}:m));let e=n.some(h=>h[2]&&h[2].meta);if(!e){let h=n.findIndex(p=>p[2]&&p[2].x),m=n.findIndex(p=>p[2]&&p[2].y),A=n.findIndex(p=>p[2]&&p[2].cierra),x=n.reduce((p,f)=>p+(f[0]==="C"?f[2]:0),0);if(Math.abs(x)!==360)throw new Error("el circuito gira "+x+"\xB0");if(h>=0&&m>=0){let p=f=>n.slice(0,f).reduce((v,_)=>v-(_[0]==="C"?_[2]*wd:0),0);for(let f=0;f<3;f++){let v=Mo(n,t).p,_=p(h),w=p(m),C=Math.sin(_)*Math.cos(w)-Math.sin(w)*Math.cos(_);n[h][1]+=(-v[0]*Math.cos(w)+v[2]*Math.sin(w))/C,n[m][1]+=(-Math.sin(_)*v[2]+Math.cos(_)*v[0])/C}A>=0&&(n[A][2].dy=(n[A][2].dy||0)+t-Mo(n,t).p[1])}}let{pts:i,p:s,bordes:r}=Mo(n,t),a=i.length,o=e?h=>i[h<0?0:h>=a?a-1:h]:h=>i[(h+a)%a],l=0;i.forEach((h,m)=>{h.t=Hi(xo(o(m+1).p,o(m-1).p));let A=h.up||[0,1,0];if(A=Hi(In(A,h.t,-Ee(A,h.t))),h.bank){let x=oa(h.t,A);A=Hi(In([A[0]*Math.cos(h.bank),A[1]*Math.cos(h.bank),A[2]*Math.cos(h.bank)],x,Math.sin(h.bank)))}h.up=A,h.r=Hi(oa(h.t,A)),h.s=l,h.len=Math.hypot(...xo(o(m+1).p,h.p))||1.5,l+=h.len}),i.forEach((h,m)=>{let A=o(m-1),x=o(m+1),p=A.len+h.len,f=xo(x.t,A.t);h.kr=Ee(f,h.r)/p,h.ku=Ee(f,h.up)/p,h.tw=Ee(xo(x.r,A.r),h.up)/p});let c=n.findIndex(h=>h[2]&&h[2].meta),u={pts:i,length:l,N:a,layout:n,bordes:r,abierta:e,y0:t,error:e?0:Math.hypot(...xo(s,[0,t,0]))};u.s0=e?26:6,u.meta=e?i[r[c]].s:l;let d=Math.max(2,Math.min(4,Math.round((u.meta-u.s0)/850)));u.cps=[];for(let h=1;h<=d;h++){let m=u.s0+(u.meta-u.s0)*h/(d+1),A=i.findIndex(x=>x.s>=m);for(let x=0;x<200;x++){let p=[i[A+x],i[A-x]].find(f=>f&&!f.gap&&!f.loop&&!f.rampa&&!f.malla&&f.s>80&&f.s<u.meta-80&&!as(u,f.p[0],f.p[2],f.p[1]-1,f.p[1]+14,f.s,25,60));if(p){u.cps.push(p.s);break}}}return u.cps=u.cps.filter((h,m,A)=>!m||h-A[m-1]>120),u}var bd=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0});function t0(n,t,e,i){let{pts:s,N:r}=n,a=s[t],o=s[t+1<r?t+1:n.abierta?r-1:0],l=a.len,c=e*e,u=c*e,d=2*u-3*c+1,h=(u-2*c+e)*l,m=3*c-2*u,A=(u-c)*l,x=1-e,p=i.p,f=i.t,v=i.up,_=i.r;p[0]=a.p[0]*d+a.t[0]*h+o.p[0]*m+o.t[0]*A,p[1]=a.p[1]*d+a.t[1]*h+o.p[1]*m+o.t[1]*A,p[2]=a.p[2]*d+a.t[2]*h+o.p[2]*m+o.t[2]*A;let w=a.t[0]*x+o.t[0]*e,C=a.t[1]*x+o.t[1]*e,y=a.t[2]*x+o.t[2]*e,g=1/(Math.sqrt(w*w+C*C+y*y)||1);f[0]=w*g,f[1]=C*g,f[2]=y*g,w=a.up[0]*x+o.up[0]*e,C=a.up[1]*x+o.up[1]*e,y=a.up[2]*x+o.up[2]*e;let M=w*f[0]+C*f[1]+y*f[2];w-=f[0]*M,C-=f[1]*M,y-=f[2]*M,g=1/(Math.sqrt(w*w+C*C+y*y)||1),v[0]=w*g,v[1]=C*g,v[2]=y*g,_[0]=f[1]*v[2]-f[2]*v[1],_[1]=f[2]*v[0]-f[0]*v[2],_[2]=f[0]*v[1]-f[1]*v[0];let T=i.n;return T[0]=v[0],T[1]=v[1],T[2]=v[2],i.i=t,i.k=e,i.s=a.s+l*e,i.d=i.h=0,i.kr=a.kr*x+o.kr*e,i.ku=a.ku*x+o.ku*e,i.tw=a.tw*x+o.tw*e,i.gap=a.gap,i.boost=a.boost,i.loop=a.loop,i.rampa=a.rampa,i.malla=a.malla,i}function Rn(n,t,e=bd()){let{pts:i,N:s,length:r}=n;t=n.abierta?vo(t,0,r-.01):(t%r+r)%r;let a=Math.min(s-1,Math.floor(t/r*s));for(;a>0&&i[a].s>t;)a--;for(;a<s-1&&i[a+1].s<=t;)a++;return t0(n,a,Math.min(1,(t-i[a].s)/i[a].len),e)}function hr(n,t,e,i=bd()){let{pts:s,N:r,abierta:a}=n,o=e|0,l,c,u,d,h,m=0,A=0;for(let g=0;g<80;g++){if(l=s[o],c=s[o+1<r?o+1:a?r-1:0],u=t[0]-c.p[0],d=t[1]-c.p[1],h=t[2]-c.p[2],A=u*c.t[0]+d*c.t[1]+h*c.t[2],A>0){if(a&&o>=r-2){m=1,A=0;break}o=o+1<r?o+1:0;continue}if(u=t[0]-l.p[0],d=t[1]-l.p[1],h=t[2]-l.p[2],m=u*l.t[0]+d*l.t[1]+h*l.t[2],m<0){if(a&&o<=0){m=0,A=-1;break}if(o=o>0?o-1:r-1,g>40)break;continue}break}let x=m/(m-A||1);t0(n,o,x>=0?Math.min(x,1):0,i);let p=t[0]-i.p[0],f=t[1]-i.p[1],v=t[2]-i.p[2],_=i.r,w=i.up,C=i.t;i.d=p*_[0]+f*_[1]+v*_[2],i.h=p*w[0]+f*w[1]+v*w[2];let y=-i.d*i.tw/Math.max(.4,1-i.kr*i.d);if(Math.abs(y)>1e-5){u=w[0]+C[0]*y,d=w[1]+C[1]*y,h=w[2]+C[2]*y;let g=1/Math.sqrt(u*u+d*d+h*h);i.n[0]=u*g,i.n[1]=d*g,i.n[2]=h*g}return i}var ca=bd;var ou=n=>t=>{let e=n.length-1;if(t<=n[0][0])return n[0][1];if(t>=n[e][0])return n[e][1];for(e=1;t>n[e][0];)e++;let[i,s]=n[e-1],[r,a]=n[e];return s+(a-s)*(t-i)/(r-i)},e0=n=>t=>{let e=n.length-1;for(;e&&t<n[e][0];)e--;return n[e][1]},Pt={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},fy=ou(Pt.lado),n0=ou(Pt.gira),py=e0(Pt.motor),my=e0(Pt.pared),gy=ou(Pt.atras),Ay=ou(Pt.carga),_d=3.6,xy=(n,t)=>n>t?t:n<-t?-t:n,vy=n=>Ay(1-Math.max(0,Pt.extiende-n/Pt.muelle)/Pt.recorre),lu=n=>2*Pt.palanca*n0(n*_d)/(4*Pt.palanca*Pt.palanca*Pt.par*Pt.rigidez)*Math.sin(Math.min(1,n/Pt.despacio)*Math.PI/2),Sd=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function My(n,t,e,i,s,r){let a=(n.reversa?i:e)>.1;if(n.espera>0&&(n.espera-=r),!s||n.espera>0)n.rpm+=(a?6e3:-3e3)*r;else{let o=Math.abs(t)*Pt.rel[1];if(n.modo===2?a&&t<3&&t>-2?n.rpm+=1e4*r:(n.rpm-=4e3*r,n.rpm<=o&&(n.rpm=o,n.modo=0)):(n.embrague=n.traza&&a?Math.min(1.15,n.embrague+(1.15-n.embrague)*.3*r):1,o=!n.reversa==!n.marcha?0:Math.abs(t)*n.embrague*Pt.rel[n.marcha],o<=n.rpm?(n.rpm-=(a?n.traza?3e3:17e3:4e3)*r,n.rpm<o&&(n.modo=0)):(n.rpm+=11500*r,n.rpm>o&&(n.modo=0)),a&&!n.reversa&&!n.modo&&t>-2&&t<3&&(n.modo=2,n.marcha||(n.marcha=1,n.espera=.025))),n.modo<2){let l=c=>{n.marcha=c,n.modo=1,n.espera=.025};n.reversa?n.marcha&&(n.modo=1,n.rpm<1e3&&l(0)):n.marcha?o>Pt.sube[n.marcha]*Pt.rpm?l(n.marcha+1):n.marcha>1&&o<Pt.baja[n.marcha]*Pt.rpm&&l(n.marcha-1):(n.modo=1,n.rpm<1e3&&l(1))}}n.rpm=n.rpm<0?0:n.rpm>Pt.rpm?Pt.rpm:n.rpm}var Is=[0,0,0];function Ed(n,t,e,i,s,r,a,o,l,c=1,u=1){let d=o[0]+o[1]+o[2]+o[3]>0;if(My(n,t,r,a,d,l),Is[0]=Is[1]=Is[2]=0,!d)return n.traza=0,n.exige=0,n.frenoF=0,Is;let h=t*_d,m=Math.hypot(t,e),A=fy(h),x=s*Math.asin(1/(Math.abs(t)*Pt.dir1+Pt.dir0)),p=Math.cos(x),f=Math.sin(x),v=0,_=0,w=0,C=0,y=0,g=0,M=0,T=0;for(let k=0;k<4;k++){if(!(o[k]>0)){n.desl[k]=0;continue}let L=k<2,V=L?e*p-t*f:e,tt=-Pt.rigidez*V,it=A*c*vy(o[k])*(n.desl[k]?Pt.desliza*(a>.1?Pt.bloquea:1):1),Mt=tt;n.desl[k]=0,Math.abs(tt)>it&&(n.desl[k]=v=1,Mt=(1-Pt.sobra)*(tt>0?it:-it)+Pt.sobra*tt),it>0&&(y=Math.max(y,Math.abs(tt)/it)),M+=L?Mt*p:Mt,L&&(g-=Mt*f)}let B=m<.7?0:m<Pt.despacio?Math.sin(m/Pt.despacio*Math.PI/2):1,D=n.reversa?-1:1;for(let k of[Pt.palanca,-Pt.palanca]){let L=-Pt.rigidez*(e+i*k);Math.abs(L)>A&&(_+=2*Math.abs(L),w+=2*A,C=1),T+=2*k*(Pt.par*L+(k>0?D*B*s*n0(h):0))}a>.1&&t<Pt.vReversa&&Math.abs(e)<2&&(n.reversa=1),r>.1&&(t>0||Math.abs(e)>2)&&(n.reversa=0),r<.1&&a<.1&&(n.reversa=t>0||Math.abs(t)<2?0:1),t>0&&n.turboT>0&&(n.reversa=0);let U=w?xy((_-w)/w,1):0,b=n.reversa?gy(h):py(h),I=n.modo===1?0:U*Pt.patina+(1-U)*b;g+=(n.turboT>0?Pt.turbo*b:0)*u+(n.reversa?-a:r)*I*u;let N=0,F=Math.abs(t),P=t>0?a:r>.1?r:0;if(P>0&&F>0&&!(n.reversa&&t<=0&&!r)){N=(Pt.freno1*F+Pt.freno0)*P;for(let L of n.desl)L&&(N*=Pt.porRueda);let k=(t>0?Pt.freno:Pt.frenoAtras)*(v?2:1);N>k&&(N=k,C=1,n.desl[0]=n.desl[1]=n.desl[2]=n.desl[3]=1),N=Math.min(N,F/l),g-=Math.sign(t)*N*u}return n.traza=C,n.exige=y,n.frenoF=N,Is[0]=g,Is[1]=M,Is[2]=T*Pt.inercia,Is}function i0(n,t,e,i){if(t<.001)return 0;let s=0;return(n.reversa?i:e)<.001&&(s+=Pt.suelto0/t+Pt.suelto1),n.paredT>0&&(s+=my(t*_d)/t),s}var Ds=1/240,yo=30,yy=25,$t={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},$n=(n,t,e)=>n<t?t:n>e?e:n,wy=(n,t,e)=>n+(t-n)*e,cu=[[1,1],[-1,1],[1,-1],[-1,-1]],l0=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],c0=$t.hc+yo/(4*$t.k+1);function dr(n,t=n.s0??6,e=0){let i={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:t,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:Sd(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:t,v:30},segT:0,q2:null,T:ca(),W:ca()};return wo(n,i,t,0,e),i}function wo(n,t,e,i,s){let r=Rn(n,e);for(let a=0;a<3;a++)t.p[a]=r.p[a]+r.r[a]*i+r.up[a]*$t.hc,t.v[a]=r.t[a]*s,t.w[a]=0;t.f=r.t.slice(),t.u=r.up.slice(),t.l=oa(t.u,t.f),t.q=Cy(t.l,t.u,t.f),t.i=r.i,t.s=e,t.d=i,t.n=r.up.slice(),t.np=null,t.suelo=4,t.air=!1,t.airT=0,t.dr=t.drOn=0,t.boostT=0,t.st=0,t.vel=s,t.fuera=t.volcado=t.parado=0,t.comp=[.06,.06,.06,.06],t.sTot=t.sTot??e,t.q2=r,t.aireG=0,t.e=Sd();for(let a of[2,3,4,5])s*Pt.rel[a-1]>Pt.sube[a-1]*Pt.rpm&&(t.e.marcha=a);t.e.rpm=s*Pt.rel[t.e.marcha],t.marcha=t.e.marcha,t.cambio=0}function Cy(n,t,e){let i=n[0]+t[1]+e[2],s,r,a,o,l;return i>0?(l=.5/Math.sqrt(i+1),o=.25/l,s=(t[2]-e[1])*l,r=(e[0]-n[2])*l,a=(n[1]-t[0])*l):n[0]>t[1]&&n[0]>e[2]?(l=2*Math.sqrt(1+n[0]-t[1]-e[2]),o=(t[2]-e[1])/l,s=.25*l,r=(t[0]+n[1])/l,a=(e[0]+n[2])/l):t[1]>e[2]?(l=2*Math.sqrt(1+t[1]-n[0]-e[2]),o=(e[0]-n[2])/l,s=(t[0]+n[1])/l,r=.25*l,a=(e[1]+t[2])/l):(l=2*Math.sqrt(1+e[2]-n[0]-t[1]),o=(n[1]-t[0])/l,s=(e[0]+n[2])/l,r=(e[1]+t[2])/l,a=.25*l),[s,r,a,o]}function s0(n){let[t,e,i,s]=n.q;n.l[0]=1-2*(e*e+i*i),n.l[1]=2*(t*e+s*i),n.l[2]=2*(t*i-s*e),n.u[0]=2*(t*e-s*i),n.u[1]=1-2*(t*t+i*i),n.u[2]=2*(e*i+s*t),n.f[0]=2*(t*i+s*e),n.f[1]=2*(e*i-s*t),n.f[2]=1-2*(t*t+e*e)}function r0(n,t,e,i){let[s,r,a,o]=n.q,l=t/2,c=e/2,u=i/2,d=s+l*o+c*a-u*r,h=r+c*o+u*s-l*a,m=a+u*o+l*r-c*s,A=o-l*s-c*r-u*a,x=1/Math.hypot(d,h,m,A);n.q[0]=d*x,n.q[1]=h*x,n.q[2]=m*x,n.q[3]=A*x}function by(n,t,e,i){let s=(t*n.l[0]+e*n.l[1]+i*n.l[2])/$t.Ix,r=(t*n.u[0]+e*n.u[1]+i*n.u[2])/$t.Iy,a=(t*n.f[0]+e*n.f[1]+i*n.f[2])/$t.Iz;n.w[0]+=s*n.l[0]+r*n.u[0]+a*n.f[0],n.w[1]+=s*n.l[1]+r*n.u[1]+a*n.f[1],n.w[2]+=s*n.l[2]+r*n.u[2]+a*n.f[2]}function Rs(n,t,e,i,s,r=1){n.v[0]+=e,n.v[1]+=i,n.v[2]+=s,by(n,(t[1]*s-t[2]*i)*r,(t[2]*e-t[0]*s)*r,(t[0]*i-t[1]*e)*r)}function uu(n,t,e){let i=n.w[0]+n.wt[0],s=n.w[1]+n.wt[1],r=n.w[2]+n.wt[2];return(n.v[0]+s*t[2]-r*t[1])*e[0]+(n.v[1]+r*t[0]-i*t[2])*e[1]+(n.v[2]+i*t[1]-s*t[0])*e[2]}function Bd(n,t,e){let i=t[1]*e[2]-t[2]*e[1],s=t[2]*e[0]-t[0]*e[2],r=t[0]*e[1]-t[1]*e[0],a=i*n.l[0]+s*n.l[1]+r*n.l[2],o=i*n.u[0]+s*n.u[1]+r*n.u[2],l=i*n.f[0]+s*n.f[1]+r*n.f[2];return 1+a*a/$t.Ix+o*o/$t.Iy+l*l/$t.Iz}var Co=(n,t,e,i)=>[n.l[0]*t+n.u[0]*e+n.f[0]*i,n.l[1]*t+n.u[1]*e+n.f[1]*i,n.l[2]*t+n.u[2]*e+n.f[2]*i],a0=(n,t,e)=>n<t?0:n>e?1:1-Math.cos((n-t)/(e-t)*Math.PI/2),xi=10.5,ti=[0,0,0];function hu(n,t,e,i=Ds){if(t.done)return;xi=n.half||10.5,t.t+=i,t.hit=0,t.landed=0,t.raspa=Math.max(0,t.raspa-i*8);let s=$n(+e.steer||0,-1,1),r=Pt.volante*i;t.st+=$n(s-t.st,-r,r),t.gas=e.gas,t.brake=e.brake,s0(t);let a=hr(n,t.p,t.i,t.T);t.i=a.i,t.q2=a,t.h=a.h,t.d=a.d;let o=a.s-t.s;n.abierta||(o<-n.length/2&&(o+=n.length),o>n.length/2&&(o-=n.length)),t.s=a.s,t.sTot+=o;let l=a.n,c=t.suelo>=2;t.n=l;let u=0;if(t.wt[0]=t.wt[1]=t.wt[2]=0,c&&t.np){let _=t.np[1]*l[2]-t.np[2]*l[1],w=t.np[2]*l[0]-t.np[0]*l[2],C=t.np[0]*l[1]-t.np[1]*l[0],y=Ee(t.np,l);if(Math.abs(_)+Math.abs(w)+Math.abs(C)>1e-9&&y>.5){let g=1/(1+y),M=D=>{let U=w*D[2]-C*D[1],b=C*D[0]-_*D[2],I=_*D[1]-w*D[0];return[D[0]+U+g*(w*I-C*b),D[1]+b+g*(C*U-_*I),D[2]+I+g*(_*b-w*U)]},T=M(t.v);u=((T[0]-t.v[0])*l[0]+(T[1]-t.v[1])*l[1]+(T[2]-t.v[2])*l[2])/i,t.v=T,t.w=M(t.w),r0(t,_,w,C),s0(t),t.wt[0]=_/i,t.wt[1]=w/i,t.wt[2]=C/i;let B=-$n(u,-1e9,$t.cargaMax)*i;t.v[0]+=l[0]*B,t.v[1]+=l[1]*B,t.v[2]+=l[2]*B}}if(t.nc=u,t.np=c?[l[0],l[1],l[2]]:null,a.loop&&c){let _=-yo*l[1],w=.35;t.v[0]+=l[0]*(_*(1-w)-12)*i,t.v[1]+=(-yo*w+l[1]*(_*(1-w)-12))*i,t.v[2]+=l[2]*(_*(1-w)-12)*i}else t.v[1]-=(t.suelo?yo:yy)*i;t.vel=Math.hypot(t.v[0],t.v[1],t.v[2]);let d=0,h=[],m=t.comp.slice();for(let _=0;_<4;_++){let w=Co(t,cu[_][0]*$t.via,0,cu[_][1]*$t.a);ti[0]=t.p[0]+w[0],ti[1]=t.p[1]+w[1],ti[2]=t.p[2]+w[2];let C=hr(n,ti,t.i,t.W),y=Ee(t.u,C.n),g=-1;if(!C.gap&&Math.abs(C.d)<xi+.4&&C.h>-.9&&y>.35&&(g=c0-C.h/y),g>0){d++;let M=uu(t,w,C.n),T=Math.max(0,$t.k*Math.min(g,$t.tope)+$t.k3*Math.pow(Math.min(g,$t.tope),3)*.5-(M<0?$t.cb:$t.cr)*M);Rs(t,w,C.n[0]*T*i,C.n[1]*T*i,C.n[2]*T*i),t.carga[_]+=(T-t.carga[_])*Math.min(1,i*45),g>$t.tope&&h.push([w,C.n.slice(),g-$t.tope,Bd(t,w,C.n)])}else t.carga[_]*=Math.max(0,1-i*30);t.toca[_]=g>0?1:0,t.comp[_]=$n(g,-.06,$t.tope+.02)}let A=t.air;t.suelo=d,t.air=d===0,t.air&&(t.airT+=i),d>=1?Sy(t,e,a,i):Ey(t,e,i);let x=Math.min(1,i0(t.e,t.vel,e.gas,e.brake)*i);t.v[0]-=t.v[0]*x,t.v[1]-=t.v[1]*x,t.v[2]-=t.v[2]*x,t.e.turboT=Math.max(0,t.e.turboT-i),t.e.paredT=Math.max(0,t.e.paredT-i),t.boostT=t.e.turboT,A&&!t.air&&t.airT>.12&&(t.landed=Math.max(t.landed,-Ee(t.v,l)));let p=-Ee(t.v,l);for(let _=0;_<5&&h.length;_++)for(let[w,C,y,g]of h){let M=uu(t,w,C),T=Math.min(2.5,y*14);if(M<T){let B=(T-M)/g;Rs(t,w,C[0]*B,C[1]*B,C[2]*B)}}h.length&&p>6&&(t.landed=Math.max(t.landed,p)),t.air||(t.airT=0),(Ee(t.u,l)<.75||t.air)&&By(n,t,i),Ty(n,t,a,i);let f=Math.hypot(t.w[0],t.w[1],t.w[2]);if(f>9)for(let _=0;_<3;_++)t.w[_]*=9/f;for(let _=0;_<3;_++)t.p[_]+=t.v[_]*i;r0(t,t.w[0]*i,t.w[1]*i,t.w[2]*i),Iy(n,t,e,a,i);let v=n.meta??n.length;t.sTot>=v&&(t.done=!0,t.t-=(t.sTot-v)/Math.max(5,Ee(t.v,a.t)))}var _y=(n,t,e)=>{n.w[0]-=t[0]*e,n.w[1]-=t[1]*e,n.w[2]-=t[2]*e},o0=[0,0,0,0];function Sy(n,t,e,i){let s=e.n,r=n.e,a=Ee(n.f,s),o=Hi([n.f[0]-s[0]*a,n.f[1]-s[1]*a,n.f[2]-s[2]*a]),l=oa(o,s),c=Ee(n.v,o),u=Ee(n.v,l),d=-Ee(n.w,s),h=Math.hypot(c,u),m=t.brake>.1;e.boost&&Math.abs(e.d)<6&&c>0&&(r.turboT=Pt.turboT);for(let T=0;T<4;T++)o0[T]=n.toca[T]?Math.max(.01,n.carga[T]):0;let A=e.loop?1:Math.abs(n.u[1]),x=Ed(r,c,u,d,n.st,t.gas,t.brake,o0,i,a0(A,.3,.7),a0(A,.4,.7)),p=x[0],f=x[1],v=x[2],_=lu(h);if(n.amax=Math.max(8,h*_),e.loop&&c>12){let T=Math.atan2(Ee(n.v,e.r),Ee(n.v,e.t));f=$n(h*h*e.kr+h*5*($n(n.st*.16-e.d*.012,-.2,.2)-T)+yo*l[1]*.35,-90,90),v=$n((f/h+6*Math.atan2(u,c)-d)*45,-40,40),n.amax=60}let w=-$t.bajaD,C=-$t.bajaF,y=p*i,g=f*i;Rs(n,[s[0]*C,s[1]*C,s[2]*C],o[0]*y,o[1]*y,o[2]*y),Rs(n,[s[0]*w,s[1]*w,s[2]*w],l[0]*g,l[1]*g,l[2]*g),_y(n,s,v*i);let M=r.desl[0]+r.desl[1]+r.desl[2]+r.desl[3]>1&&h>8?$n(Math.abs(u)/7,0,1):0;n.frenoD=m?n.frenoD+i:0,n.beta=h>3?Math.atan2(u,c):0,n.giro=n.aireG=d,n.dr+=(M-n.dr)*Math.min(1,i*14),n.drOn=M>.15?1:0,n.patina[0]=n.patina[1]=e.loop?0:r.exige,n.delta+=(n.st*wy(.46,.17,Math.min(1,h/60))-n.delta)*Math.min(1,i*30),n.marcha=Math.max(1,r.marcha),n.cambio=r.modo===1?1:0,n.rpm=r.rpm/Pt.rpm}function Ey(n,t,e){let i=n.e;Ed(i,n.vel,0,0,0,t.gas,t.brake,[0,0,0,0],e),n.marcha=Math.max(1,i.marcha),n.cambio=0,n.rpm=i.rpm/Pt.rpm;let s=Ee(n.w,n.l),r=-Ee(n.w,n.u),a=Ee(n.w,n.f),o=1,l=n.st;l*n.aireG>1e-4&&Math.abs(r)<3.14?r=n.aireG:(Math.abs(l)>.01&&Math.abs(n.aireG)>.001&&(o=3),n.aireG=r),t.brake>.01&&s>0&&(s=0);let c=o*($t.aire1+$t.aire2*Math.hypot(s,r,a))*e;s-=s*c/$t.Ix,r-=l*n.aireG>1e-4&&o===1?0:r*c/$t.Iy,a-=a*c/$t.Iz;for(let u=0;u<3;u++)n.w[u]=n.l[u]*s-n.u[u]*r+n.f[u]*a,n.v[u]*=1-$t.aireV*e;n.frenoD=t.brake>.1?n.frenoD+e:0,n.giro=r,n.dr=Math.max(0,n.dr-e*2),n.drOn=0,n.patina[0]=n.patina[1]=0,n.beta=0}function By(n,t,e){for(let[i,s]of l0)for(let r of[-.28,.55]){let a=Co(t,i*.85,r,s);ti[0]=t.p[0]+a[0],ti[1]=t.p[1]+a[1],ti[2]=t.p[2]+a[2];let o=hr(n,ti,t.i,t.W);if(o.gap||o.h>0||o.h<-1.1||Math.abs(o.d)>xi+.3)continue;let l=uu(t,a,o.n),c=Math.min(3,-o.h*12);if(l>=c)continue;let u=(c-l)/Bd(t,a,o.n);Rs(t,a,o.n[0]*u,o.n[1]*u,o.n[2]*u,$t.giroGolpe);let d=[t.v[0]-o.n[0]*l,t.v[1]-o.n[1]*l,t.v[2]-o.n[2]*l],h=Math.hypot(...d)||1,m=-Math.min($t.roceGolpe*u,h*.3)/h;Rs(t,a,d[0]*m,d[1]*m,d[2]*m,$t.giroGolpe),t.landed=Math.max(t.landed,-l),t.raspa=Math.max(t.raspa,.5)}}function Ty(n,t,e,i){if(e.gap&&!e.malla||Math.abs(e.d)<xi-2.9||Math.abs(e.d)>xi+.6)return;let s=xi-.05;for(let r=0;r<2;r++)for(let[a,o]of l0){let l=Co(t,a,-.1,o);ti[0]=t.p[0]+l[0],ti[1]=t.p[1]+l[1],ti[2]=t.p[2]+l[2];let c=hr(n,ti,t.i,t.W),u=Math.abs(c.d)-s;if(u<=0||u>2.6||c.gap&&!c.malla||c.h<(c.malla?-2:-.8)||c.h>(c.malla?7.5:2.6))continue;let d=-Math.sign(c.d),h=[c.r[0]*d,c.r[1]*d,c.r[2]*d],m=uu(t,l,h);if(!r){let A=Math.min(u,.5)*.25;for(let x=0;x<3;x++)t.p[x]+=h[x]*A}if(m<0){if(c.malla&&t.air){t.raspa=1,t.raspaLado=Math.sign(c.d);for(let f=0;f<3;f++)t.v[f]-=h[f]*m,t.w[f]*=.8;continue}let A=-m/Bd(t,l,h);Rs(t,l,h[0]*A,h[1]*A,h[2]*A,$t.giroGolpe);let x=Ee(t.v,c.t),p=-Math.sign(x)*Math.min(Math.abs(x),$t.roceGolpe*A);Rs(t,l,c.t[0]*p,c.t[1]*p,c.t[2]*p,$t.giroGolpe),c.malla||(t.e.paredT=Pt.paredT),-m>1.2&&(t.hit=Math.max(t.hit,-m)),t.raspa=1,t.raspaLado=Math.sign(c.d)}}}function Iy(n,t,e,i,s){t.suelo===4&&!i.loop&&!i.gap&&!i.rampa&&Math.abs(t.d)<xi-1.5&&t.v[0]*i.t[0]+t.v[1]*i.t[1]+t.v[2]*i.t[2]>12&&(t.segT+=s,t.segT>.25&&(t.segT=0,t.seguro={s:t.s,v:t.vel})),t.fuera=i.h<-4||Math.abs(i.d)>xi+9||t.p[1]<-4.3?t.fuera+s:0,t.volcado=!t.air&&t.suelo<3||Ee(t.u,i.n)<.2&&i.h<1.6?t.volcado+s:0;let r=Ee(t.f,i.t);if(t.parado=(t.vel<2.5&&t.t>1.5||t.vel<14&&r<.4||r<-.3&&Ee(t.v,i.t)<-3)&&e.gas>.3&&!t.air?t.parado+s:0,t.parado>.7&&Math.abs(i.d)<xi&&!i.loop&&!i.gap){let a=t.sTot;wo(n,t,t.s,$n(i.d,-xi+3,xi-3),16),t.sTot=a,t.recoloca=1}else(t.fuera>.3||t.volcado>1.3||t.parado>.7||t.airT>4.5)&&Ry(n,t)}function Ry(n,t){let e=Math.max(6,t.seguro.s-45),i=Rn(n,e).i,s=$n(t.seguro.v*.8,25,62);for(let o=0;o<110;o++){let l=n.pts[n.abierta?Math.min(i+o,n.N-1):(i+o)%n.N];if(l.gap||l.loop){s=Math.max(s,64);break}}let r=t.sTot-t.s,a=e-t.s;n.abierta||(a>n.length/2&&(a-=n.length),a<-n.length/2&&(a+=n.length)),wo(n,t,e,0,s),t.sTot=r+(e-a)+a,t.fell++}function Td(n,t){let e=Co(n,cu[t][0]*$t.via,-(c0-Math.max(0,n.comp[t])),cu[t][1]*$t.a);return[n.p[0]+e[0],n.p[1]+e[1],n.p[2]+e[2]]}var Id=(n,t,e,i)=>{let s=Co(n,t,e,i);return[n.p[0]+s[0],n.p[1]+s[1],n.p[2]+s[2]]};function ua(n,t=()=>0,e=1){let i=n.N,s=n.abierta?l=>l<0?0:l>=i?i-1:l:l=>(l+i)%i,r=n.pts.map(l=>{let c=t(l.s);return[l.p[0]+l.r[0]*c,l.p[1]+l.r[1]*c,l.p[2]+l.r[2]*c]}),a=n.pts.map((l,c)=>{let d=r[s(c-5)],h=r[c],m=r[s(c+5)],A=Hi([h[0]-d[0],h[1]-d[1],h[2]-d[2]]),x=Hi([m[0]-h[0],m[1]-h[1],m[2]-h[2]]),p=(Math.hypot(h[0]-d[0],h[1]-d[1],h[2]-d[2])+Math.hypot(m[0]-h[0],m[1]-h[1],m[2]-h[2]))/2;return Ee([x[0]-A[0],x[1]-A[1],x[2]-A[2]],l.r)/p}),o=n.pts.map((l,c)=>{let u=Math.abs(a[c]);if(l.loop||l.gap||u<1e-4)return 150;let d=14;for(;d<150&&d*u<lu(d)*e*.97;)d++;return d});for(let l=0;l<2;l++)for(let c=i-1;c>=0;c--){let u=o[s(c+1)];o[c]=Math.min(o[c],Math.sqrt(u*u+80*n.pts[c].len))}return{d:n.pts.map(l=>t(l.s)),kap:a,vm:o}}function ha(n,t,e){let i=Math.max(t.vel,8),s=6+i*.2,r=Rn(n,t.s+s),a=r.i,o=e?e.d[a]:0,l=[r.p[0]+r.r[0]*o-t.p[0],r.p[1]+r.r[1]*o-t.p[1],r.p[2]+r.r[2]*o-t.p[2]],c=t.q2,u=oa(Hi(t.v[0]||t.v[1]||t.v[2]?t.v:t.f),c.n),d=Math.hypot(...l)||1,h=2*i*$n(Ee(l,u)/d,-1,1)/d,m=$n((h+(h-t.giro)*.7)/Math.max(.3,lu(i)),-1,1),A=t.vel-(e?e.vm[Math.min(n.N-1,t.i+2)]:200);return{steer:Math.abs(m)<.015?0:m,gas:A>.8?0:1,brake:A>3?1:0,digital:!1}}var Dy=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},da=["desierto","valle","costa","noche"],Ly={desierto:[["Barranco","Ca\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\xE1mpago","sin Frenos","del B\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\xFAnel"],["de Ne\xF3n","del Gato","de la Luna","del V\xE9rtigo","sin Sem\xE1foros","de Medianoche","de los Focos","del Eclipse"]]},Dd={salida:"Salida",recta:"Recta",turbo:"Turbo",rapida:"Curva r\xE1pida",chicane:"Chicane",media:"Curva",horquilla:"Horquilla",bol:"Peralte",cuesta:"Cuesta",cresta:"Cresta",salto:"Salto",gran:"Gran salto",looping:"Looping",baches:"Baches",eses:"Eses",meta:"Meta"};function h0(n,t){let e=(l,c)=>l+n()*(c-l),i=(l,c,u=1)=>Math.round(e(l,c)/u)*u,s=n()<.5?-1:1,r=(l,c)=>["S",i(l[0],l[1],2),c],a=(l,c,u=.75)=>u*30*l*l/(5.77*c*c),o=t.y;return{recta:()=>[r([40,90])],turbo:()=>[["S",36,{turbo:1}],r([30,60])],rapida:()=>[["C",i(92,130,2),s*i(35,100,5),{peralte:i(8,20)}],r([16,40])],chicane:()=>{let l=i(74,96,2),c=i(35,60,5);return[["C",l,s*c,{peralte:i(5,10)}],["C",l,-s*c,{peralte:i(5,10)}],r([20,40])]},media:()=>[r([36,60]),["C",i(60,80,2),s*i(60,130,5),{peralte:i(5,14)}],r([20,40])],horquilla:()=>[r([56,80]),["C",i(44,54,2),s*i(120,180,5),{peralte:i(5,12)}],r([24,44])],bol:()=>{let l=i(160,270,10),c=o>24?-1:o<19?1:s,u=i(68,88,2);return[r([30,50]),["C",u,s*l,{peralte:i(28,38),dy:c*i(9,13)}],r([24,44])]},cuesta:()=>{let l=i(90,140,5),c=Math.min(12,a(l,88)),u=(o>30?-1:o<16?1:s)*e(.6,1)*c;return[["S",l,{dy:Math.round(u*10)/10}]]},cresta:()=>{let l=i(56,70,2),c=e(3.2,4.6);return[["S",l,{dy:Math.round(c*10)/10}],["S",l+14,{dy:-Math.round(c*10)/10}],r([30,50])]},salto:()=>[["S",36,{turbo:1}],r([26,40]),["R",40,i(9,13)/10],["G",i(22,30,2),-i(12,18)/10],["L",i(100,114,2),-i(38,52)/10],r([50,70])],gran:()=>[["S",36,{turbo:1}],r([26,36]),["R",44,i(14,18)/10],["G",i(40,52,2),-i(50,80)/10],["L",130,-i(50,64)/10],r([70,90])],looping:()=>[["S",34,{turbo:1}],r([14,26]),["O",i(24,28),s*27],r([90,110])],baches:()=>{let l=i(3,5);return[["S",l*20,{baches:l,alto:i(6,9)/10}],r([24,40])]},eses:()=>{let l=i(62,78,2),c=i(28,42,2);return[["C",l,s*c,{peralte:6}],["C",l,-s*2*c,{peralte:8}],["C",l,s*c,{peralte:6}],r([20,40])]}}}var Ny={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:14,gran:10,looping:9,baches:5,eses:8},Fy={looping:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2};function Py(n,t){for(let e=0;e<t.length;e+=3){let i=t[e];for(let s=0;s<n.length-45+e&&!(s>=n.length);s+=3){let r=n[s],a=r.p[0]-i.p[0],o=r.p[2]-i.p[2];if(a*a+o*o<676&&Math.abs(r.p[1]-i.p[1])<9.5)return!0}}for(let e=0;e<t.length;e+=3)for(let i=e+60;i<t.length;i+=3){let s=t[e],r=t[i],a=Math.hypot(s.p[0]-r.p[0],s.p[2]-r.p[2]);if(a<24.5&&Math.abs(s.p[1]-r.p[1])<9.5&&!(s.loop&&r.loop&&a>20))return!0}return!1}function Uy(n,t=1500){let e=13+n()*13,i=[],s=[],r=[],a=[0,e,0],o=0,l=0,c="",u={},d=0,h=(m,A)=>{let x=Mo(A,0,a,o);if(Py(s,x.pts)||x.pts.some(p=>p.p[1]<7||p.p[1]>46&&!p.loop||Math.abs(p.p[0])>620||Math.abs(p.p[2])>620))return!1;for(let p of x.pts)s.push(p);return a=x.p,o=x.yaw,l=s.length*1.5,r.push([m,i.length,A.length]),i.push(...A),!0};for(h("salida",[["S",60,{salida:1}]]),h(n()<.55?"turbo":"recta",n()<.55?[["S",36,{turbo:1}],["S",40]]:[["S",60]]);l<t;){let m=h0(n,{y:a[1]}),A=l>t*.45&&!d,x=!1;for(let p=0;p<14&&!x;p++){let f=Object.entries(Ny).filter(([w])=>w!==c&&!((u[w]||0)>=(Fy[w]??9))&&!(w==="salto"&&c==="gran")&&!(w==="gran"&&c==="salto")&&!(/turbo|salto|gran|looping/.test(w)&&/turbo|salto|gran|looping/.test(c))&&!(A&&!/salto|gran|looping|bol/.test(w))),v=n()*f.reduce((w,C)=>w+C[1],0),_=f[0][0];for(let w of f)if(v-=w[1],v<=0){_=w[0];break}h(_,h0(n,{y:a[1]})[_]())&&(x=!0,c=_,u[_]=(u[_]||0)+1,/salto|gran|looping|bol/.test(_)&&d++)}if(!x)return null}return h("meta",[["S",60],["S",210,{meta:1}]])?{layout:i,y0:Math.round(e*10)/10,plan:r}:null}function Ld(n,t=2.4){let e=10.5-t,i=n.N,s=n.length,r=null,a=null,o=0,l=c=>{if(!a)return 0;let u=a.length,d=Math.max(0,Math.min(u-1.001,c/s*i/o)),h=Math.floor(d),m=d-h,A=_=>a[_<0?0:_>=u?u-1:_],x=A(h-1),p=A(h),f=A(h+1),v=A(h+2);return Math.max(-e,Math.min(e,.5*(2*p+(f-x)*m+(2*x-5*p+4*f-v)*m*m+(3*p-x-3*f+v)*m*m*m)))};for(let[c,u]of[[32,150],[16,120],[8,60]]){let d=Math.ceil(i/c),h=new Float64Array(d),m=[];for(let p=0;p<d;p++){let f=n.pts[Math.min(i-1,p*c)];m.push(f),h[p]=l(f.s)}a=h,o=c,r=m;let A=n.abierta?p=>p<0?0:p>=d?d-1:p:p=>(p+d)%d,x=m.map((p,f)=>[p.p[0]+p.r[0]*h[f],p.p[1]+p.r[1]*h[f],p.p[2]+p.r[2]*h[f]]);for(let p=0;p<u;p++)for(let f=0;f<d;f++){let v=m[f],_=0;if(!(v.loop||v.gap||v.malla)){let w=x[A(f-2)],C=x[A(f-1)],y=x[A(f+1)],g=x[A(f+2)];for(let M=0;M<3;M++)_+=((4*(C[M]+y[M])-w[M]-g[M])/6-v.p[M])*v.r[M];_=h[f]+(_-h[f])*1.25,_=_<-e?-e:_>e?e:_}h[f]=_;for(let w=0;w<3;w++)x[f][w]=v.p[w]+v.r[w]*_}}return l}function Rd(n,t,{gas:e=1,graba:i=0,max:s=75}={}){let r=dr(n),a=[],o=[],l=0,c=0,u=0,d=-9;for(;!r.done&&r.t<s;){let h=ha(n,r,t);if(h.gas*=e,hu(n,r,h),r.hit>2&&r.t-d>.3&&(c++,d=r.t,u=Math.max(u,r.hit)),o.length<n.cps.length&&r.sTot>=n.cps[o.length]&&o.push(Math.round(r.t*100)/100),i&&(l+=Ds,l>=1/30&&(l-=1/30,a.push([Math.round(r.p[0]*100)/100,Math.round(r.p[1]*100)/100,Math.round(r.p[2]*100)/100,...r.q.map(m=>Math.round(m*1e3)/1e3)]))),r.fell>2)break}return{t:r.done?Math.round(r.t*100)/100:99,golpes:c,peor:u,caidas:r.fell,cp:o,ghost:a}}function Nd(n){let t=Ld(n,3),e=null,i=null;for(let[o,l]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(e&&l<1)break;let c=ua(n,d=>t(d)*o,l),u=Rd(n,c,{max:e?e.t:75});u.caidas||u.golpes||e&&u.t>=e.t||(e=u,i=[o,l])}let[s,r]=i||[0,.8],a=Rd(n,ua(n,o=>t(o)*s,r),{graba:1});return{t:a.t,cp:a.cp,ghost:a.ghost,golpes:a.golpes,caidas:a.caidas,f:s,k:r}}var d0=n=>[["\u{1F48E}",n],["\u{1F947}",Math.ceil(n*10.6)/10],["\u{1F948}",Math.ceil(n*11.7)/10],["\u{1F949}",Math.ceil(n*13.5)/10]];function*f0(n,{tema:t,largo:e}={}){let i=Dy(n);t||=da[Math.floor(i()*da.length)];let[s,r]=Ly[t],a=s[Math.floor(i()*s.length)]+" "+r[Math.floor(i()*r.length)];for(let o=0;o<400;o++){let l=Uy(i,e||1500+i()*750);if(!l)continue;yield o;let c=la(l.layout,l.y0),u=Rd(c,ua(c,()=>0,.72),{gas:.8});if(yield o,u.caidas||u.golpes>1||u.t>60)continue;let d=Nd(c);if(!(d.caidas||d.golpes||d.t<21||d.t>35))return{semilla:n,nombre:a,tema:t,layout:l.layout,y0:l.y0,plan:l.plan,casa:d,intentos:o+1}}return null}var p0=`(()=>{var pa=Math.PI/180,X=t=>t*t*t*(t*(6*t-15)+10),_=(t,a,o)=>t<a?a:t>o?o:t,N=(t,a,o=1)=>[t[0]+a[0]*o,t[1]+a[1]*o,t[2]+a[2]*o],Y=(t,a)=>[t[0]-a[0],t[1]-a[1],t[2]-a[2]],F=(t,a)=>t[0]*a[0]+t[1]*a[1]+t[2]*a[2],Q=(t,a)=>[t[1]*a[2]-t[2]*a[1],t[2]*a[0]-t[0]*a[2],t[0]*a[1]-t[1]*a[0]],H=t=>{let a=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/a,t[1]/a,t[2]/a]},Pa=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function J(t,a,o=[0,a,0],e=0){let p=[],n=[],s=o,i=e,r=0,h=l=>[Math.sin(l),0,Math.cos(l)],f=l=>[-Math.cos(l),0,Math.sin(l)],M=(l,m)=>p.push({p:l,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,pz:r,...m});return t.forEach(([l,m,v,x],g)=>{if(n.push(p.length),r=g,l==="S"||l==="R"||l==="G"||l==="L"){let u=(l==="S"?v:{})||{},c=l==="S"?u.dy||0:v,d=Math.max(3,m),b=t[g-1],w=l==="G"?(2*b[2]/b[1]-c/d)*d/Math.PI:0,C=Math.max(2,Math.round(d/1.5)),k=s,y=h(i);for(let G=0;G<C;G++){let L=G/C,A=l==="R"?c*L*L:l==="L"?c*(2*L-L*L):l==="G"?c*L+Math.sin(Math.PI*L)*w:c*X(L);u.baches&&(A+=u.alto*.5*(1-Math.cos(2*Math.PI*u.baches*L))*X(_(Math.min(L,1-L)*u.baches,0,1))),M(N(N(k,y,d*L),[0,1,0],A),{gap:l==="G"?1:0,boost:u.turbo||0,rampa:l==="R"||l==="L"?1:0,malla:l==="G"||l==="L"&&d*L<84||l==="R"&&L>.7?1:0})}s=N(N(k,y,d),[0,1,0],c)}else if(l==="C"){let u=x||{},c=.24,d=v*pa,b=Math.sign(d),w=Math.abs(d)*m/(1-c),C=Math.round(w/1.5),k=w/C,y=6,G=s[1],L=j=>_(Math.min(j,1-j)/c,0,1)/m,A=s,R=i;for(let j=0;j<C;j++){let P=j/C;M([A[0],G+(u.dy||0)*X(P),A[2]],{boost:u.turbo||0,bank:b*(u.peralte||0)*pa*X(_(Math.min(P,1-P)/.3,0,1))});for(let E=0;E<y;E++){let W=(j+(E+.5)/y)/C,K=b*L(W)*k/y;R-=K/2,A=N(A,h(R),k/y),R-=K/2}}i=R,s=[A[0],G+(u.dy||0),A[2]]}else if(l==="O"){let u=m,c=.2,d=2*Math.PI*u/(1-c),b=Math.round(d/1.5),w=d/b,C=6,k=h(i),y=f(i),G=j=>_(Math.min(j,1-j)/c,0,1)/u,L=0,A=0,R=0;for(let j=0;j<b;j++){let P=j/b,E=v*X(P);M(N(N(N(s,k,L),[0,1,0],A),y,E),{up:H(N([-k[0]*Math.sin(R),0,-k[2]*Math.sin(R)],[0,1,0],Math.cos(R))),loop:1});for(let W=0;W<C;W++){let K=G((j+(W+.5)/C)/b)*w/C;R+=K/2,L+=Math.cos(R)*w/C,A+=Math.sin(R)*w/C,R+=K/2}}s=N(N(N(s,k,L),[0,1,0],A),y,v)}}),{pts:p,p:s,yaw:i,bordes:n}}function Oa(t,a,o,e,p,n,s=10.5+2,i=46){let{pts:r,N:h,length:f}=t,M=s*s;for(let l=0;l<h;l+=2){let m=r[l],v=m.p[0]-a,x=m.p[2]-o;if(v*v+x*x>M)continue;let g=Math.abs(m.s-n);if(t.abierta||(g=Math.min(g,f-g)),g>i&&p>m.p[1]-2.6&&e<m.p[1]+7)return!0}return!1}function ea(t=Pa,a=14){t=t.map(l=>l.map(m=>typeof m=="object"?{...m}:m));let o=t.some(l=>l[2]&&l[2].meta);if(!o){let l=t.findIndex(g=>g[2]&&g[2].x),m=t.findIndex(g=>g[2]&&g[2].y),v=t.findIndex(g=>g[2]&&g[2].cierra),x=t.reduce((g,u)=>g+(u[0]==="C"?u[2]:0),0);if(Math.abs(x)!==360)throw new Error("el circuito gira "+x+"\\xB0");if(l>=0&&m>=0){let g=u=>t.slice(0,u).reduce((c,d)=>c-(d[0]==="C"?d[2]*pa:0),0);for(let u=0;u<3;u++){let c=J(t,a).p,d=g(l),b=g(m),w=Math.sin(d)*Math.cos(b)-Math.sin(b)*Math.cos(d);t[l][1]+=(-c[0]*Math.cos(b)+c[2]*Math.sin(b))/w,t[m][1]+=(-Math.sin(d)*c[2]+Math.cos(d)*c[0])/w}v>=0&&(t[v][2].dy=(t[v][2].dy||0)+a-J(t,a).p[1])}}let{pts:e,p,bordes:n}=J(t,a),s=e.length,i=o?l=>e[l<0?0:l>=s?s-1:l]:l=>e[(l+s)%s],r=0;e.forEach((l,m)=>{l.t=H(Y(i(m+1).p,i(m-1).p));let v=l.up||[0,1,0];if(v=H(N(v,l.t,-F(v,l.t))),l.bank){let x=Q(l.t,v);v=H(N([v[0]*Math.cos(l.bank),v[1]*Math.cos(l.bank),v[2]*Math.cos(l.bank)],x,Math.sin(l.bank)))}l.up=v,l.r=H(Q(l.t,v)),l.s=r,l.len=Math.hypot(...Y(i(m+1).p,l.p))||1.5,r+=l.len}),e.forEach((l,m)=>{let v=i(m-1),x=i(m+1),g=v.len+l.len,u=Y(x.t,v.t);l.kr=F(u,l.r)/g,l.ku=F(u,l.up)/g,l.tw=F(Y(x.r,v.r),l.up)/g});let h=t.findIndex(l=>l[2]&&l[2].meta),f={pts:e,length:r,N:s,layout:t,bordes:n,abierta:o,y0:a,error:o?0:Math.hypot(...Y(p,[0,a,0]))};f.s0=o?26:6,f.meta=o?e[n[h]].s:r;let M=Math.max(2,Math.min(4,Math.round((f.meta-f.s0)/850)));f.cps=[];for(let l=1;l<=M;l++){let m=f.s0+(f.meta-f.s0)*l/(M+1),v=e.findIndex(x=>x.s>=m);for(let x=0;x<200;x++){let g=[e[v+x],e[v-x]].find(u=>u&&!u.gap&&!u.loop&&!u.rampa&&!u.malla&&u.s>80&&u.s<f.meta-80&&!Oa(f,u.p[0],u.p[2],u.p[1]-1,u.p[1]+14,u.s,25,60));if(g){f.cps.push(g.s);break}}}return f.cps=f.cps.filter((l,m,v)=>!m||l-v[m-1]>120),f}var ha=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0});function ca(t,a,o,e){let{pts:p,N:n}=t,s=p[a],i=p[a+1<n?a+1:t.abierta?n-1:0],r=s.len,h=o*o,f=h*o,M=2*f-3*h+1,l=(f-2*h+o)*r,m=3*h-2*f,v=(f-h)*r,x=1-o,g=e.p,u=e.t,c=e.up,d=e.r;g[0]=s.p[0]*M+s.t[0]*l+i.p[0]*m+i.t[0]*v,g[1]=s.p[1]*M+s.t[1]*l+i.p[1]*m+i.t[1]*v,g[2]=s.p[2]*M+s.t[2]*l+i.p[2]*m+i.t[2]*v;let b=s.t[0]*x+i.t[0]*o,w=s.t[1]*x+i.t[1]*o,C=s.t[2]*x+i.t[2]*o,k=1/(Math.sqrt(b*b+w*w+C*C)||1);u[0]=b*k,u[1]=w*k,u[2]=C*k,b=s.up[0]*x+i.up[0]*o,w=s.up[1]*x+i.up[1]*o,C=s.up[2]*x+i.up[2]*o;let y=b*u[0]+w*u[1]+C*u[2];b-=u[0]*y,w-=u[1]*y,C-=u[2]*y,k=1/(Math.sqrt(b*b+w*w+C*C)||1),c[0]=b*k,c[1]=w*k,c[2]=C*k,d[0]=u[1]*c[2]-u[2]*c[1],d[1]=u[2]*c[0]-u[0]*c[2],d[2]=u[0]*c[1]-u[1]*c[0];let G=e.n;return G[0]=c[0],G[1]=c[1],G[2]=c[2],e.i=a,e.k=o,e.s=s.s+r*o,e.d=e.h=0,e.kr=s.kr*x+i.kr*o,e.ku=s.ku*x+i.ku*o,e.tw=s.tw*x+i.tw*o,e.gap=s.gap,e.boost=s.boost,e.loop=s.loop,e.rampa=s.rampa,e.malla=s.malla,e}function oa(t,a,o=ha()){let{pts:e,N:p,length:n}=t;a=t.abierta?_(a,0,n-.01):(a%n+n)%n;let s=Math.min(p-1,Math.floor(a/n*p));for(;s>0&&e[s].s>a;)s--;for(;s<p-1&&e[s+1].s<=a;)s++;return ca(t,s,Math.min(1,(a-e[s].s)/e[s].len),o)}function $(t,a,o,e=ha()){let{pts:p,N:n,abierta:s}=t,i=o|0,r,h,f,M,l,m=0,v=0;for(let k=0;k<80;k++){if(r=p[i],h=p[i+1<n?i+1:s?n-1:0],f=a[0]-h.p[0],M=a[1]-h.p[1],l=a[2]-h.p[2],v=f*h.t[0]+M*h.t[1]+l*h.t[2],v>0){if(s&&i>=n-2){m=1,v=0;break}i=i+1<n?i+1:0;continue}if(f=a[0]-r.p[0],M=a[1]-r.p[1],l=a[2]-r.p[2],m=f*r.t[0]+M*r.t[1]+l*r.t[2],m<0){if(s&&i<=0){m=0,v=-1;break}if(i=i>0?i-1:n-1,k>40)break;continue}break}let x=m/(m-v||1);ca(t,i,x>=0?Math.min(x,1):0,e);let g=a[0]-e.p[0],u=a[1]-e.p[1],c=a[2]-e.p[2],d=e.r,b=e.up,w=e.t;e.d=g*d[0]+u*d[1]+c*d[2],e.h=g*b[0]+u*b[1]+c*b[2];let C=-e.d*e.tw/Math.max(.4,1-e.kr*e.d);if(Math.abs(C)>1e-5){f=b[0]+w[0]*C,M=b[1]+w[1]*C,l=b[2]+w[2]*C;let k=1/Math.sqrt(f*f+M*M+l*l);e.n[0]=f*k,e.n[1]=M*k,e.n[2]=l*k}return e}var fa=ha;var ra=t=>a=>{let o=t.length-1;if(a<=t[0][0])return t[0][1];if(a>=t[o][0])return t[o][1];for(o=1;a>t[o][0];)o++;let[e,p]=t[o-1],[n,s]=t[o];return p+(s-p)*(a-e)/(n-e)},Sa=t=>a=>{let o=t.length-1;for(;o&&a<t[o][0];)o--;return t[o][1]},S={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},Ha=ra(S.lado),ka=ra(S.gira),Wa=Sa(S.motor),Ba=Sa(S.pared),Ka=ra(S.atras),Ua=ra(S.carga),ua=3.6,Va=(t,a)=>t>a?a:t<-a?-a:t,Qa=t=>Ua(1-Math.max(0,S.extiende-t/S.muelle)/S.recorre),na=t=>2*S.palanca*ka(t*ua)/(4*S.palanca*S.palanca*S.par*S.rigidez)*Math.sin(Math.min(1,t/S.despacio)*Math.PI/2),ma=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function Za(t,a,o,e,p,n){let s=(t.reversa?e:o)>.1;if(t.espera>0&&(t.espera-=n),!p||t.espera>0)t.rpm+=(s?6e3:-3e3)*n;else{let i=Math.abs(a)*S.rel[1];if(t.modo===2?s&&a<3&&a>-2?t.rpm+=1e4*n:(t.rpm-=4e3*n,t.rpm<=i&&(t.rpm=i,t.modo=0)):(t.embrague=t.traza&&s?Math.min(1.15,t.embrague+(1.15-t.embrague)*.3*n):1,i=!t.reversa==!t.marcha?0:Math.abs(a)*t.embrague*S.rel[t.marcha],i<=t.rpm?(t.rpm-=(s?t.traza?3e3:17e3:4e3)*n,t.rpm<i&&(t.modo=0)):(t.rpm+=11500*n,t.rpm>i&&(t.modo=0)),s&&!t.reversa&&!t.modo&&a>-2&&a<3&&(t.modo=2,t.marcha||(t.marcha=1,t.espera=.025))),t.modo<2){let r=h=>{t.marcha=h,t.modo=1,t.espera=.025};t.reversa?t.marcha&&(t.modo=1,t.rpm<1e3&&r(0)):t.marcha?i>S.sube[t.marcha]*S.rpm?r(t.marcha+1):t.marcha>1&&i<S.baja[t.marcha]*S.rpm&&r(t.marcha-1):(t.modo=1,t.rpm<1e3&&r(1))}}t.rpm=t.rpm<0?0:t.rpm>S.rpm?S.rpm:t.rpm}var U=[0,0,0];function da(t,a,o,e,p,n,s,i,r,h=1,f=1){let M=i[0]+i[1]+i[2]+i[3]>0;if(Za(t,a,n,s,M,r),U[0]=U[1]=U[2]=0,!M)return t.traza=0,t.exige=0,t.frenoF=0,U;let l=a*ua,m=Math.hypot(a,o),v=Ha(l),x=p*Math.asin(1/(Math.abs(a)*S.dir1+S.dir0)),g=Math.cos(x),u=Math.sin(x),c=0,d=0,b=0,w=0,C=0,k=0,y=0,G=0;for(let T=0;T<4;T++){if(!(i[T]>0)){t.desl[T]=0;continue}let B=T<2,Da=B?o*g-a*u:o,Z=-S.rigidez*Da,q=v*h*Qa(i[T])*(t.desl[T]?S.desliza*(s>.1?S.bloquea:1):1),ta=Z;t.desl[T]=0,Math.abs(Z)>q&&(t.desl[T]=c=1,ta=(1-S.sobra)*(Z>0?q:-q)+S.sobra*Z),q>0&&(C=Math.max(C,Math.abs(Z)/q)),y+=B?ta*g:ta,B&&(k-=ta*u)}let L=m<.7?0:m<S.despacio?Math.sin(m/S.despacio*Math.PI/2):1,A=t.reversa?-1:1;for(let T of[S.palanca,-S.palanca]){let B=-S.rigidez*(o+e*T);Math.abs(B)>v&&(d+=2*Math.abs(B),b+=2*v,w=1),G+=2*T*(S.par*B+(T>0?A*L*p*ka(l):0))}s>.1&&a<S.vReversa&&Math.abs(o)<2&&(t.reversa=1),n>.1&&(a>0||Math.abs(o)>2)&&(t.reversa=0),n<.1&&s<.1&&(t.reversa=a>0||Math.abs(a)<2?0:1),a>0&&t.turboT>0&&(t.reversa=0);let R=b?Va((d-b)/b,1):0,j=t.reversa?Ka(l):Wa(l),P=t.modo===1?0:R*S.patina+(1-R)*j;k+=(t.turboT>0?S.turbo*j:0)*f+(t.reversa?-s:n)*P*f;let E=0,W=Math.abs(a),K=a>0?s:n>.1?n:0;if(K>0&&W>0&&!(t.reversa&&a<=0&&!n)){E=(S.freno1*W+S.freno0)*K;for(let B of t.desl)B&&(E*=S.porRueda);let T=(a>0?S.freno:S.frenoAtras)*(c?2:1);E>T&&(E=T,w=1,t.desl[0]=t.desl[1]=t.desl[2]=t.desl[3]=1),E=Math.min(E,W/r),k-=Math.sign(a)*E*f}return t.traza=w,t.exige=C,t.frenoF=E,U[0]=k,U[1]=y,U[2]=G*S.inercia,U}function Ca(t,a,o,e){if(a<.001)return 0;let p=0;return(t.reversa?e:o)<.001&&(p+=S.suelto0/a+S.suelto1),t.paredT>0&&(p+=Ba(a*ua)/a),p}var Ma=1/240,aa=30,qa=25,I={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},z=(t,a,o)=>t<a?a:t>o?o:t,Xa=(t,a,o)=>t+(a-t)*o,ya=[[1,1],[-1,1],[1,-1],[-1,-1]],Aa=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],Ya=I.hc+aa/(4*I.k+1);function ja(t,a=t.s0??6,o=0){let e={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:a,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:ma(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:a,v:30},segT:0,q2:null,T:fa(),W:fa()};return ba(t,e,a,0,o),e}function ba(t,a,o,e,p){let n=oa(t,o);for(let s=0;s<3;s++)a.p[s]=n.p[s]+n.r[s]*e+n.up[s]*I.hc,a.v[s]=n.t[s]*p,a.w[s]=0;a.f=n.t.slice(),a.u=n.up.slice(),a.l=Q(a.u,a.f),a.q=_a(a.l,a.u,a.f),a.i=n.i,a.s=o,a.d=e,a.n=n.up.slice(),a.np=null,a.suelo=4,a.air=!1,a.airT=0,a.dr=a.drOn=0,a.boostT=0,a.st=0,a.vel=p,a.fuera=a.volcado=a.parado=0,a.comp=[.06,.06,.06,.06],a.sTot=a.sTot??o,a.q2=n,a.aireG=0,a.e=ma();for(let s of[2,3,4,5])p*S.rel[s-1]>S.sube[s-1]*S.rpm&&(a.e.marcha=s);a.e.rpm=p*S.rel[a.e.marcha],a.marcha=a.e.marcha,a.cambio=0}function _a(t,a,o){let e=t[0]+a[1]+o[2],p,n,s,i,r;return e>0?(r=.5/Math.sqrt(e+1),i=.25/r,p=(a[2]-o[1])*r,n=(o[0]-t[2])*r,s=(t[1]-a[0])*r):t[0]>a[1]&&t[0]>o[2]?(r=2*Math.sqrt(1+t[0]-a[1]-o[2]),i=(a[2]-o[1])/r,p=.25*r,n=(a[0]+t[1])/r,s=(o[0]+t[2])/r):a[1]>o[2]?(r=2*Math.sqrt(1+a[1]-t[0]-o[2]),i=(o[0]-t[2])/r,p=(a[0]+t[1])/r,n=.25*r,s=(o[1]+a[2])/r):(r=2*Math.sqrt(1+o[2]-t[0]-a[1]),i=(t[1]-a[0])/r,p=(o[0]+t[2])/r,n=(o[1]+a[2])/r,s=.25*r),[p,n,s,i]}function Ga(t){let[a,o,e,p]=t.q;t.l[0]=1-2*(o*o+e*e),t.l[1]=2*(a*o+p*e),t.l[2]=2*(a*e-p*o),t.u[0]=2*(a*o-p*e),t.u[1]=1-2*(a*a+e*e),t.u[2]=2*(o*e+p*a),t.f[0]=2*(a*e+p*o),t.f[1]=2*(o*e-p*a),t.f[2]=1-2*(a*a+o*o)}function Ia(t,a,o,e){let[p,n,s,i]=t.q,r=a/2,h=o/2,f=e/2,M=p+r*i+h*s-f*n,l=n+h*i+f*p-r*s,m=s+f*i+r*n-h*p,v=i-r*p-h*n-f*s,x=1/Math.hypot(M,l,m,v);t.q[0]=M*x,t.q[1]=l*x,t.q[2]=m*x,t.q[3]=v*x}function Ja(t,a,o,e){let p=(a*t.l[0]+o*t.l[1]+e*t.l[2])/I.Ix,n=(a*t.u[0]+o*t.u[1]+e*t.u[2])/I.Iy,s=(a*t.f[0]+o*t.f[1]+e*t.f[2])/I.Iz;t.w[0]+=p*t.l[0]+n*t.u[0]+s*t.f[0],t.w[1]+=p*t.l[1]+n*t.u[1]+s*t.f[1],t.w[2]+=p*t.l[2]+n*t.u[2]+s*t.f[2]}function V(t,a,o,e,p,n=1){t.v[0]+=o,t.v[1]+=e,t.v[2]+=p,Ja(t,(a[1]*p-a[2]*e)*n,(a[2]*o-a[0]*p)*n,(a[0]*e-a[1]*o)*n)}function sa(t,a,o){let e=t.w[0]+t.wt[0],p=t.w[1]+t.wt[1],n=t.w[2]+t.wt[2];return(t.v[0]+p*a[2]-n*a[1])*o[0]+(t.v[1]+n*a[0]-e*a[2])*o[1]+(t.v[2]+e*a[1]-p*a[0])*o[2]}function ga(t,a,o){let e=a[1]*o[2]-a[2]*o[1],p=a[2]*o[0]-a[0]*o[2],n=a[0]*o[1]-a[1]*o[0],s=e*t.l[0]+p*t.l[1]+n*t.l[2],i=e*t.u[0]+p*t.u[1]+n*t.u[2],r=e*t.f[0]+p*t.f[1]+n*t.f[2];return 1+s*s/I.Ix+i*i/I.Iy+r*r/I.Iz}var va=(t,a,o,e)=>[t.l[0]*a+t.u[0]*o+t.f[0]*e,t.l[1]*a+t.u[1]*o+t.f[1]*e,t.l[2]*a+t.u[2]*o+t.f[2]*e],La=(t,a,o)=>t<a?0:t>o?1:1-Math.cos((t-a)/(o-a)*Math.PI/2),O=10.5,D=[0,0,0];function Ra(t,a,o,e=Ma){if(a.done)return;O=t.half||10.5,a.t+=e,a.hit=0,a.landed=0,a.raspa=Math.max(0,a.raspa-e*8);let p=z(+o.steer||0,-1,1),n=S.volante*e;a.st+=z(p-a.st,-n,n),a.gas=o.gas,a.brake=o.brake,Ga(a);let s=$(t,a.p,a.i,a.T);a.i=s.i,a.q2=s,a.h=s.h,a.d=s.d;let i=s.s-a.s;t.abierta||(i<-t.length/2&&(i+=t.length),i>t.length/2&&(i-=t.length)),a.s=s.s,a.sTot+=i;let r=s.n,h=a.suelo>=2;a.n=r;let f=0;if(a.wt[0]=a.wt[1]=a.wt[2]=0,h&&a.np){let d=a.np[1]*r[2]-a.np[2]*r[1],b=a.np[2]*r[0]-a.np[0]*r[2],w=a.np[0]*r[1]-a.np[1]*r[0],C=F(a.np,r);if(Math.abs(d)+Math.abs(b)+Math.abs(w)>1e-9&&C>.5){let k=1/(1+C),y=A=>{let R=b*A[2]-w*A[1],j=w*A[0]-d*A[2],P=d*A[1]-b*A[0];return[A[0]+R+k*(b*P-w*j),A[1]+j+k*(w*R-d*P),A[2]+P+k*(d*j-b*R)]},G=y(a.v);f=((G[0]-a.v[0])*r[0]+(G[1]-a.v[1])*r[1]+(G[2]-a.v[2])*r[2])/e,a.v=G,a.w=y(a.w),Ia(a,d,b,w),Ga(a),a.wt[0]=d/e,a.wt[1]=b/e,a.wt[2]=w/e;let L=-z(f,-1e9,I.cargaMax)*e;a.v[0]+=r[0]*L,a.v[1]+=r[1]*L,a.v[2]+=r[2]*L}}if(a.nc=f,a.np=h?[r[0],r[1],r[2]]:null,s.loop&&h){let d=-aa*r[1],b=.35;a.v[0]+=r[0]*(d*(1-b)-12)*e,a.v[1]+=(-aa*b+r[1]*(d*(1-b)-12))*e,a.v[2]+=r[2]*(d*(1-b)-12)*e}else a.v[1]-=(a.suelo?aa:qa)*e;a.vel=Math.hypot(a.v[0],a.v[1],a.v[2]);let M=0,l=[],m=a.comp.slice();for(let d=0;d<4;d++){let b=va(a,ya[d][0]*I.via,0,ya[d][1]*I.a);D[0]=a.p[0]+b[0],D[1]=a.p[1]+b[1],D[2]=a.p[2]+b[2];let w=$(t,D,a.i,a.W),C=F(a.u,w.n),k=-1;if(!w.gap&&Math.abs(w.d)<O+.4&&w.h>-.9&&C>.35&&(k=Ya-w.h/C),k>0){M++;let y=sa(a,b,w.n),G=Math.max(0,I.k*Math.min(k,I.tope)+I.k3*Math.pow(Math.min(k,I.tope),3)*.5-(y<0?I.cb:I.cr)*y);V(a,b,w.n[0]*G*e,w.n[1]*G*e,w.n[2]*G*e),a.carga[d]+=(G-a.carga[d])*Math.min(1,e*45),k>I.tope&&l.push([b,w.n.slice(),k-I.tope,ga(a,b,w.n)])}else a.carga[d]*=Math.max(0,1-e*30);a.toca[d]=k>0?1:0,a.comp[d]=z(k,-.06,I.tope+.02)}let v=a.air;a.suelo=M,a.air=M===0,a.air&&(a.airT+=e),M>=1?at(a,o,s,e):tt(a,o,e);let x=Math.min(1,Ca(a.e,a.vel,o.gas,o.brake)*e);a.v[0]-=a.v[0]*x,a.v[1]-=a.v[1]*x,a.v[2]-=a.v[2]*x,a.e.turboT=Math.max(0,a.e.turboT-e),a.e.paredT=Math.max(0,a.e.paredT-e),a.boostT=a.e.turboT,v&&!a.air&&a.airT>.12&&(a.landed=Math.max(a.landed,-F(a.v,r)));let g=-F(a.v,r);for(let d=0;d<5&&l.length;d++)for(let[b,w,C,k]of l){let y=sa(a,b,w),G=Math.min(2.5,C*14);if(y<G){let L=(G-y)/k;V(a,b,w[0]*L,w[1]*L,w[2]*L)}}l.length&&g>6&&(a.landed=Math.max(a.landed,g)),a.air||(a.airT=0),(F(a.u,r)<.75||a.air)&&et(t,a,e),ot(t,a,s,e);let u=Math.hypot(a.w[0],a.w[1],a.w[2]);if(u>9)for(let d=0;d<3;d++)a.w[d]*=9/u;for(let d=0;d<3;d++)a.p[d]+=a.v[d]*e;Ia(a,a.w[0]*e,a.w[1]*e,a.w[2]*e),rt(t,a,o,s,e);let c=t.meta??t.length;a.sTot>=c&&(a.done=!0,a.t-=(a.sTot-c)/Math.max(5,F(a.v,s.t)))}var $a=(t,a,o)=>{t.w[0]-=a[0]*o,t.w[1]-=a[1]*o,t.w[2]-=a[2]*o},Fa=[0,0,0,0];function at(t,a,o,e){let p=o.n,n=t.e,s=F(t.f,p),i=H([t.f[0]-p[0]*s,t.f[1]-p[1]*s,t.f[2]-p[2]*s]),r=Q(i,p),h=F(t.v,i),f=F(t.v,r),M=-F(t.w,p),l=Math.hypot(h,f),m=a.brake>.1;o.boost&&Math.abs(o.d)<6&&h>0&&(n.turboT=S.turboT);for(let G=0;G<4;G++)Fa[G]=t.toca[G]?Math.max(.01,t.carga[G]):0;let v=o.loop?1:Math.abs(t.u[1]),x=da(n,h,f,M,t.st,a.gas,a.brake,Fa,e,La(v,.3,.7),La(v,.4,.7)),g=x[0],u=x[1],c=x[2],d=na(l);if(t.amax=Math.max(8,l*d),o.loop&&h>12){let G=Math.atan2(F(t.v,o.r),F(t.v,o.t));u=z(l*l*o.kr+l*5*(z(t.st*.16-o.d*.012,-.2,.2)-G)+aa*r[1]*.35,-90,90),c=z((u/l+6*Math.atan2(f,h)-M)*45,-40,40),t.amax=60}let b=-I.bajaD,w=-I.bajaF,C=g*e,k=u*e;V(t,[p[0]*w,p[1]*w,p[2]*w],i[0]*C,i[1]*C,i[2]*C),V(t,[p[0]*b,p[1]*b,p[2]*b],r[0]*k,r[1]*k,r[2]*k),$a(t,p,c*e);let y=n.desl[0]+n.desl[1]+n.desl[2]+n.desl[3]>1&&l>8?z(Math.abs(f)/7,0,1):0;t.frenoD=m?t.frenoD+e:0,t.beta=l>3?Math.atan2(f,h):0,t.giro=t.aireG=M,t.dr+=(y-t.dr)*Math.min(1,e*14),t.drOn=y>.15?1:0,t.patina[0]=t.patina[1]=o.loop?0:n.exige,t.delta+=(t.st*Xa(.46,.17,Math.min(1,l/60))-t.delta)*Math.min(1,e*30),t.marcha=Math.max(1,n.marcha),t.cambio=n.modo===1?1:0,t.rpm=n.rpm/S.rpm}function tt(t,a,o){let e=t.e;da(e,t.vel,0,0,0,a.gas,a.brake,[0,0,0,0],o),t.marcha=Math.max(1,e.marcha),t.cambio=0,t.rpm=e.rpm/S.rpm;let p=F(t.w,t.l),n=-F(t.w,t.u),s=F(t.w,t.f),i=1,r=t.st;r*t.aireG>1e-4&&Math.abs(n)<3.14?n=t.aireG:(Math.abs(r)>.01&&Math.abs(t.aireG)>.001&&(i=3),t.aireG=n),a.brake>.01&&p>0&&(p=0);let h=i*(I.aire1+I.aire2*Math.hypot(p,n,s))*o;p-=p*h/I.Ix,n-=r*t.aireG>1e-4&&i===1?0:n*h/I.Iy,s-=s*h/I.Iz;for(let f=0;f<3;f++)t.w[f]=t.l[f]*p-t.u[f]*n+t.f[f]*s,t.v[f]*=1-I.aireV*o;t.frenoD=a.brake>.1?t.frenoD+o:0,t.giro=n,t.dr=Math.max(0,t.dr-o*2),t.drOn=0,t.patina[0]=t.patina[1]=0,t.beta=0}function et(t,a,o){for(let[e,p]of Aa)for(let n of[-.28,.55]){let s=va(a,e*.85,n,p);D[0]=a.p[0]+s[0],D[1]=a.p[1]+s[1],D[2]=a.p[2]+s[2];let i=$(t,D,a.i,a.W);if(i.gap||i.h>0||i.h<-1.1||Math.abs(i.d)>O+.3)continue;let r=sa(a,s,i.n),h=Math.min(3,-i.h*12);if(r>=h)continue;let f=(h-r)/ga(a,s,i.n);V(a,s,i.n[0]*f,i.n[1]*f,i.n[2]*f,I.giroGolpe);let M=[a.v[0]-i.n[0]*r,a.v[1]-i.n[1]*r,a.v[2]-i.n[2]*r],l=Math.hypot(...M)||1,m=-Math.min(I.roceGolpe*f,l*.3)/l;V(a,s,M[0]*m,M[1]*m,M[2]*m,I.giroGolpe),a.landed=Math.max(a.landed,-r),a.raspa=Math.max(a.raspa,.5)}}function ot(t,a,o,e){if(o.gap&&!o.malla||Math.abs(o.d)<O-2.9||Math.abs(o.d)>O+.6)return;let p=O-.05;for(let n=0;n<2;n++)for(let[s,i]of Aa){let r=va(a,s,-.1,i);D[0]=a.p[0]+r[0],D[1]=a.p[1]+r[1],D[2]=a.p[2]+r[2];let h=$(t,D,a.i,a.W),f=Math.abs(h.d)-p;if(f<=0||f>2.6||h.gap&&!h.malla||h.h<(h.malla?-2:-.8)||h.h>(h.malla?7.5:2.6))continue;let M=-Math.sign(h.d),l=[h.r[0]*M,h.r[1]*M,h.r[2]*M],m=sa(a,r,l);if(!n){let v=Math.min(f,.5)*.25;for(let x=0;x<3;x++)a.p[x]+=l[x]*v}if(m<0){if(h.malla&&a.air){a.raspa=1,a.raspaLado=Math.sign(h.d);for(let u=0;u<3;u++)a.v[u]-=l[u]*m,a.w[u]*=.8;continue}let v=-m/ga(a,r,l);V(a,r,l[0]*v,l[1]*v,l[2]*v,I.giroGolpe);let x=F(a.v,h.t),g=-Math.sign(x)*Math.min(Math.abs(x),I.roceGolpe*v);V(a,r,h.t[0]*g,h.t[1]*g,h.t[2]*g,I.giroGolpe),h.malla||(a.e.paredT=S.paredT),-m>1.2&&(a.hit=Math.max(a.hit,-m)),a.raspa=1,a.raspaLado=Math.sign(h.d)}}}function rt(t,a,o,e,p){a.suelo===4&&!e.loop&&!e.gap&&!e.rampa&&Math.abs(a.d)<O-1.5&&a.v[0]*e.t[0]+a.v[1]*e.t[1]+a.v[2]*e.t[2]>12&&(a.segT+=p,a.segT>.25&&(a.segT=0,a.seguro={s:a.s,v:a.vel})),a.fuera=e.h<-4||Math.abs(e.d)>O+9||a.p[1]<-4.3?a.fuera+p:0,a.volcado=!a.air&&a.suelo<3||F(a.u,e.n)<.2&&e.h<1.6?a.volcado+p:0;let n=F(a.f,e.t);if(a.parado=(a.vel<2.5&&a.t>1.5||a.vel<14&&n<.4||n<-.3&&F(a.v,e.t)<-3)&&o.gas>.3&&!a.air?a.parado+p:0,a.parado>.7&&Math.abs(e.d)<O&&!e.loop&&!e.gap){let s=a.sTot;ba(t,a,a.s,z(e.d,-O+3,O-3),16),a.sTot=s,a.recoloca=1}else(a.fuera>.3||a.volcado>1.3||a.parado>.7||a.airT>4.5)&&nt(t,a)}function nt(t,a){let o=Math.max(6,a.seguro.s-45),e=oa(t,o).i,p=z(a.seguro.v*.8,25,62);for(let i=0;i<110;i++){let r=t.pts[t.abierta?Math.min(e+i,t.N-1):(e+i)%t.N];if(r.gap||r.loop){p=Math.max(p,64);break}}let n=a.sTot-a.s,s=o-a.s;t.abierta||(s>t.length/2&&(s-=t.length),s<-t.length/2&&(s+=t.length)),ba(t,a,o,0,p),a.sTot=n+(o-s)+s,a.fell++}function ia(t,a=()=>0,o=1){let e=t.N,p=t.abierta?r=>r<0?0:r>=e?e-1:r:r=>(r+e)%e,n=t.pts.map(r=>{let h=a(r.s);return[r.p[0]+r.r[0]*h,r.p[1]+r.r[1]*h,r.p[2]+r.r[2]*h]}),s=t.pts.map((r,h)=>{let M=n[p(h-5)],l=n[h],m=n[p(h+5)],v=H([l[0]-M[0],l[1]-M[1],l[2]-M[2]]),x=H([m[0]-l[0],m[1]-l[1],m[2]-l[2]]),g=(Math.hypot(l[0]-M[0],l[1]-M[1],l[2]-M[2])+Math.hypot(m[0]-l[0],m[1]-l[1],m[2]-l[2]))/2;return F([x[0]-v[0],x[1]-v[1],x[2]-v[2]],r.r)/g}),i=t.pts.map((r,h)=>{let f=Math.abs(s[h]);if(r.loop||r.gap||f<1e-4)return 150;let M=14;for(;M<150&&M*f<na(M)*o*.97;)M++;return M});for(let r=0;r<2;r++)for(let h=e-1;h>=0;h--){let f=i[p(h+1)];i[h]=Math.min(i[h],Math.sqrt(f*f+80*t.pts[h].len))}return{d:t.pts.map(r=>a(r.s)),kap:s,vm:i}}function Ta(t,a,o){let e=Math.max(a.vel,8),p=6+e*.2,n=oa(t,a.s+p),s=n.i,i=o?o.d[s]:0,r=[n.p[0]+n.r[0]*i-a.p[0],n.p[1]+n.r[1]*i-a.p[1],n.p[2]+n.r[2]*i-a.p[2]],h=a.q2,f=Q(H(a.v[0]||a.v[1]||a.v[2]?a.v:a.f),h.n),M=Math.hypot(...r)||1,l=2*e*z(F(r,f)/M,-1,1)/M,m=z((l+(l-a.giro)*.7)/Math.max(.3,na(e)),-1,1),v=a.vel-(o?o.vm[Math.min(t.N-1,a.i+2)]:200);return{steer:Math.abs(m)<.015?0:m,gas:v>.8?0:1,brake:v>3?1:0,digital:!1}}var lt=t=>()=>{t=t+1831565813|0;let a=Math.imul(t^t>>>15,1|t);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296},Ea=["desierto","valle","costa","noche"],it={desierto:[["Barranco","Ca\\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\\xE1mpago","sin Frenos","del B\\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\\xFAnel"],["de Ne\\xF3n","del Gato","de la Luna","del V\\xE9rtigo","sin Sem\\xE1foros","de Medianoche","de los Focos","del Eclipse"]]};function Na(t,a){let o=(r,h)=>r+t()*(h-r),e=(r,h,f=1)=>Math.round(o(r,h)/f)*f,p=t()<.5?-1:1,n=(r,h)=>["S",e(r[0],r[1],2),h],s=(r,h,f=.75)=>f*30*r*r/(5.77*h*h),i=a.y;return{recta:()=>[n([40,90])],turbo:()=>[["S",36,{turbo:1}],n([30,60])],rapida:()=>[["C",e(92,130,2),p*e(35,100,5),{peralte:e(8,20)}],n([16,40])],chicane:()=>{let r=e(74,96,2),h=e(35,60,5);return[["C",r,p*h,{peralte:e(5,10)}],["C",r,-p*h,{peralte:e(5,10)}],n([20,40])]},media:()=>[n([36,60]),["C",e(60,80,2),p*e(60,130,5),{peralte:e(5,14)}],n([20,40])],horquilla:()=>[n([56,80]),["C",e(44,54,2),p*e(120,180,5),{peralte:e(5,12)}],n([24,44])],bol:()=>{let r=e(160,270,10),h=i>24?-1:i<19?1:p,f=e(68,88,2);return[n([30,50]),["C",f,p*r,{peralte:e(28,38),dy:h*e(9,13)}],n([24,44])]},cuesta:()=>{let r=e(90,140,5),h=Math.min(12,s(r,88)),f=(i>30?-1:i<16?1:p)*o(.6,1)*h;return[["S",r,{dy:Math.round(f*10)/10}]]},cresta:()=>{let r=e(56,70,2),h=o(3.2,4.6);return[["S",r,{dy:Math.round(h*10)/10}],["S",r+14,{dy:-Math.round(h*10)/10}],n([30,50])]},salto:()=>[["S",36,{turbo:1}],n([26,40]),["R",40,e(9,13)/10],["G",e(22,30,2),-e(12,18)/10],["L",e(100,114,2),-e(38,52)/10],n([50,70])],gran:()=>[["S",36,{turbo:1}],n([26,36]),["R",44,e(14,18)/10],["G",e(40,52,2),-e(50,80)/10],["L",130,-e(50,64)/10],n([70,90])],looping:()=>[["S",34,{turbo:1}],n([14,26]),["O",e(24,28),p*27],n([90,110])],baches:()=>{let r=e(3,5);return[["S",r*20,{baches:r,alto:e(6,9)/10}],n([24,40])]},eses:()=>{let r=e(62,78,2),h=e(28,42,2);return[["C",r,p*h,{peralte:6}],["C",r,-p*2*h,{peralte:8}],["C",r,p*h,{peralte:6}],n([20,40])]}}}var pt={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:14,gran:10,looping:9,baches:5,eses:8},ht={looping:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2};function ft(t,a){for(let o=0;o<a.length;o+=3){let e=a[o];for(let p=0;p<t.length-45+o&&!(p>=t.length);p+=3){let n=t[p],s=n.p[0]-e.p[0],i=n.p[2]-e.p[2];if(s*s+i*i<676&&Math.abs(n.p[1]-e.p[1])<9.5)return!0}}for(let o=0;o<a.length;o+=3)for(let e=o+60;e<a.length;e+=3){let p=a[o],n=a[e],s=Math.hypot(p.p[0]-n.p[0],p.p[2]-n.p[2]);if(s<24.5&&Math.abs(p.p[1]-n.p[1])<9.5&&!(p.loop&&n.loop&&s>20))return!0}return!1}function ut(t,a=1500){let o=13+t()*13,e=[],p=[],n=[],s=[0,o,0],i=0,r=0,h="",f={},M=0,l=(m,v)=>{let x=J(v,0,s,i);if(ft(p,x.pts)||x.pts.some(g=>g.p[1]<7||g.p[1]>46&&!g.loop||Math.abs(g.p[0])>620||Math.abs(g.p[2])>620))return!1;for(let g of x.pts)p.push(g);return s=x.p,i=x.yaw,r=p.length*1.5,n.push([m,e.length,v.length]),e.push(...v),!0};for(l("salida",[["S",60,{salida:1}]]),l(t()<.55?"turbo":"recta",t()<.55?[["S",36,{turbo:1}],["S",40]]:[["S",60]]);r<a;){let m=Na(t,{y:s[1]}),v=r>a*.45&&!M,x=!1;for(let g=0;g<14&&!x;g++){let u=Object.entries(pt).filter(([b])=>b!==h&&!((f[b]||0)>=(ht[b]??9))&&!(b==="salto"&&h==="gran")&&!(b==="gran"&&h==="salto")&&!(/turbo|salto|gran|looping/.test(b)&&/turbo|salto|gran|looping/.test(h))&&!(v&&!/salto|gran|looping|bol/.test(b))),c=t()*u.reduce((b,w)=>b+w[1],0),d=u[0][0];for(let b of u)if(c-=b[1],c<=0){d=b[0];break}l(d,Na(t,{y:s[1]})[d]())&&(x=!0,h=d,f[d]=(f[d]||0)+1,/salto|gran|looping|bol/.test(d)&&M++)}if(!x)return null}return l("meta",[["S",60],["S",210,{meta:1}]])?{layout:e,y0:Math.round(o*10)/10,plan:n}:null}function mt(t,a=2.4){let o=10.5-a,e=t.N,p=t.length,n=null,s=null,i=0,r=h=>{if(!s)return 0;let f=s.length,M=Math.max(0,Math.min(f-1.001,h/p*e/i)),l=Math.floor(M),m=M-l,v=d=>s[d<0?0:d>=f?f-1:d],x=v(l-1),g=v(l),u=v(l+1),c=v(l+2);return Math.max(-o,Math.min(o,.5*(2*g+(u-x)*m+(2*x-5*g+4*u-c)*m*m+(3*g-x-3*u+c)*m*m*m)))};for(let[h,f]of[[32,150],[16,120],[8,60]]){let M=Math.ceil(e/h),l=new Float64Array(M),m=[];for(let g=0;g<M;g++){let u=t.pts[Math.min(e-1,g*h)];m.push(u),l[g]=r(u.s)}s=l,i=h,n=m;let v=t.abierta?g=>g<0?0:g>=M?M-1:g:g=>(g+M)%M,x=m.map((g,u)=>[g.p[0]+g.r[0]*l[u],g.p[1]+g.r[1]*l[u],g.p[2]+g.r[2]*l[u]]);for(let g=0;g<f;g++)for(let u=0;u<M;u++){let c=m[u],d=0;if(!(c.loop||c.gap||c.malla)){let b=x[v(u-2)],w=x[v(u-1)],C=x[v(u+1)],k=x[v(u+2)];for(let y=0;y<3;y++)d+=((4*(w[y]+C[y])-b[y]-k[y])/6-c.p[y])*c.r[y];d=l[u]+(d-l[u])*1.25,d=d<-o?-o:d>o?o:d}l[u]=d;for(let b=0;b<3;b++)x[u][b]=c.p[b]+c.r[b]*d}}return r}function xa(t,a,{gas:o=1,graba:e=0,max:p=75}={}){let n=ja(t),s=[],i=[],r=0,h=0,f=0,M=-9;for(;!n.done&&n.t<p;){let l=Ta(t,n,a);if(l.gas*=o,Ra(t,n,l),n.hit>2&&n.t-M>.3&&(h++,M=n.t,f=Math.max(f,n.hit)),i.length<t.cps.length&&n.sTot>=t.cps[i.length]&&i.push(Math.round(n.t*100)/100),e&&(r+=Ma,r>=1/30&&(r-=1/30,s.push([Math.round(n.p[0]*100)/100,Math.round(n.p[1]*100)/100,Math.round(n.p[2]*100)/100,...n.q.map(m=>Math.round(m*1e3)/1e3)]))),n.fell>2)break}return{t:n.done?Math.round(n.t*100)/100:99,golpes:h,peor:f,caidas:n.fell,cp:i,ghost:s}}function wa(t){let a=mt(t,3),o=null,e=null;for(let[i,r]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(o&&r<1)break;let h=ia(t,M=>a(M)*i,r),f=xa(t,h,{max:o?o.t:75});f.caidas||f.golpes||o&&f.t>=o.t||(o=f,e=[i,r])}let[p,n]=e||[0,.8],s=xa(t,ia(t,i=>a(i)*p,n),{graba:1});return{t:s.t,cp:s.cp,ghost:s.ghost,golpes:s.golpes,caidas:s.caidas,f:p,k:n}}function*dt(t,{tema:a,largo:o}={}){let e=lt(t);a||=Ea[Math.floor(e()*Ea.length)];let[p,n]=it[a],s=p[Math.floor(e()*p.length)]+" "+n[Math.floor(e()*n.length)];for(let i=0;i<400;i++){let r=ut(e,o||1500+e()*750);if(!r)continue;yield i;let h=ea(r.layout,r.y0),f=xa(h,ia(h,()=>0,.72),{gas:.8});if(yield i,f.caidas||f.golpes>1||f.t>60)continue;let M=wa(h);if(!(M.caidas||M.golpes||M.t<21||M.t>35))return{semilla:t,nombre:s,tema:a,layout:r.layout,y0:r.y0,plan:r.plan,casa:M,intentos:i+1}}return null}function za(t,a){let o=dt(t,a);for(let e;;)if(e=o.next(),e.done)return e.value}self.onmessage=t=>{let{id:a,que:o,semilla:e,tema:p,layout:n,y0:s}=t.data,i=null;try{i=o==="genera"?za(e,{tema:p}):wa(ea(n,s))}catch(r){i={error:String(r)}}self.postMessage({id:a,r:i})};})();
`;var Ls=null,Hy=0,fa=new Map,m0=()=>new Promise(n=>setTimeout(n,0));function Gy(){if(Ls!==null)return Ls;try{Ls=new Worker(URL.createObjectURL(new Blob([p0],{type:"text/javascript"}))),Ls.onmessage=n=>{let t=fa.get(n.data.id);fa.delete(n.data.id),t?.(n.data.r)},Ls.onerror=()=>{Ls=!1;for(let[n,t]of fa)fa.delete(n),t({error:1})}}catch{Ls=!1}return Ls}var g0=n=>{let t=Gy();return t?new Promise(e=>{let i=++Hy,s=setTimeout(()=>{fa.delete(i)&&e({error:1})},12e3);fa.set(i,r=>{clearTimeout(s),e(r)}),t.postMessage({id:i,...n})}):Promise.resolve({error:1})};async function A0(n,t){let e=await g0({que:"genera",semilla:n,tema:t});if(e&&!e.error)return e;let i=f0(n,{tema:t});for(let s,r=performance.now();;){if(s=i.next(),s.done)return s.value;performance.now()-r>10&&(await m0(),r=performance.now())}}async function Fd(n,t){let e=await g0({que:"casa",layout:n,y0:t});return e&&!e.error?e:(await m0(),Nd(la(n,t)))}var Gi=[{nombre:"Ca\xF1\xF3n Rojo",tema:"desierto",semilla:3,clasico:1},{nombre:"Muelle de Sal",tema:"costa",semilla:1034,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",30,null],["R",40,1.3],["G",28,-1.4],["L",112,-4.1],["S",68,null],["C",122,-95,{peralte:10}],["S",32,null],["S",34,null],["C",76,-200,{peralte:36,dy:-13}],["S",38,null],["C",78,42,{peralte:6}],["C",78,-84,{peralte:8}],["C",78,42,{peralte:6}],["S",30,null],["C",124,45,{peralte:15}],["S",26,null],["S",48,null],["C",76,95,{peralte:11}],["S",26,null],["S",66,{dy:4.4}],["S",80,{dy:-4.4}],["S",50,null],["S",34,{turbo:1}],["S",22,null],["O",26,-27],["S",94,null],["S",60],["S",210,{meta:1}]],y0:25.2,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["rapida",9,2],["bol",11,3],["eses",14,4],["rapida",18,2],["media",20,3],["cresta",23,3],["looping",26,4],["meta",30,2]],t:27.43},{nombre:"Autopista de la Luna",tema:"noche",semilla:1251,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,null],["C",72,-250,{peralte:33,dy:-12}],["S",44,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",58,{dy:3.6}],["S",72,{dy:-3.6}],["S",38,null],["C",78,32,{peralte:6}],["C",78,-64,{peralte:8}],["C",78,32,{peralte:6}],["S",36,null],["S",42,null],["C",68,120,{peralte:12}],["S",30,null],["C",102,70,{peralte:16}],["S",18,null],["S",60,null],["C",50,-155,{peralte:11}],["S",26,null],["S",60],["S",210,{meta:1}]],y0:19.1,plan:[["salida",0,1],["turbo",1,2],["bol",3,3],["baches",6,2],["cresta",8,3],["eses",11,4],["media",15,3],["rapida",18,2],["horquilla",20,3],["meta",23,2]],t:25.31},{nombre:"Ladera del Oso",tema:"valle",semilla:1141,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["C",118,45,{peralte:15}],["S",18,null],["S",34,{turbo:1}],["S",20,null],["O",28,-27],["S",100,null],["S",60,null],["C",50,145,{peralte:5}],["S",34,null],["S",58,{dy:4}],["S",72,{dy:-4}],["S",48,null],["S",38,null],["C",86,180,{peralte:36,dy:11}],["S",26,null],["C",80,40,{peralte:6}],["C",80,-40,{peralte:9}],["S",22,null],["S",48,null],["C",68,65,{peralte:5}],["S",22,null],["S",36,{turbo:1}],["S",46,null],["S",60],["S",210,{meta:1}]],y0:17.8,plan:[["salida",0,1],["turbo",1,2],["rapida",3,2],["looping",5,4],["horquilla",9,3],["cresta",12,3],["bol",15,3],["chicane",18,3],["media",21,3],["turbo",24,2],["meta",26,2]],t:24.5},{nombre:"Paso del Trueno",tema:"desierto",semilla:1220,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",110,{dy:5.1}],["S",80,{baches:4,alto:.9}],["S",34,null],["S",76,null],["C",48,-125,{peralte:7}],["S",34,null],["S",36,{turbo:1}],["S",30,null],["R",40,1.1],["G",26,-1.2],["L",110,-5.2],["S",60,null],["S",38,null],["C",68,-60,{peralte:5}],["S",32,null],["S",34,{turbo:1}],["S",20,null],["O",25,-27],["S",108,null],["S",38,null],["C",84,-190,{peralte:32,dy:10}],["S",36,null],["S",60,null],["C",70,120,{peralte:12}],["S",38,null],["S",60],["S",210,{meta:1}]],y0:14.4,plan:[["salida",0,1],["recta",1,2],["cuesta",3,1],["baches",4,2],["horquilla",6,3],["salto",9,6],["media",15,3],["looping",18,4],["bol",22,3],["media",25,3],["meta",28,2]],t:26.19},{nombre:"Faro del Pirata",tema:"costa",semilla:1066,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",46,null],["C",86,-210,{peralte:29,dy:-9}],["S",42,null],["S",34,{turbo:1}],["S",24,null],["O",25,-27],["S",90,null],["C",92,40,{peralte:5}],["C",92,-40,{peralte:9}],["S",30,null],["S",58,null],["C",50,170,{peralte:8}],["S",44,null],["S",36,{turbo:1}],["S",34,null],["R",40,1.3],["G",26,-1.6],["L",110,-4.6],["S",56,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",54,null],["C",70,-120,{peralte:13}],["S",22,null],["S",60],["S",210,{meta:1}]],y0:21.6,plan:[["salida",0,1],["recta",1,2],["bol",3,3],["looping",6,4],["chicane",10,3],["horquilla",13,3],["salto",16,6],["baches",22,2],["media",24,3],["meta",27,2]],t:26.14},{nombre:"Terraza del Eclipse",tema:"noche",semilla:1111,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",34,{turbo:1}],["S",18,null],["O",25,-27],["S",106,null],["S",62,null],["C",50,-130,{peralte:10}],["S",26,null],["S",36,{turbo:1}],["S",32,null],["R",40,1.2],["G",30,-1.2],["L",102,-4.2],["S",58,null],["S",32,null],["C",74,-170,{peralte:37,dy:12}],["S",26,null],["S",140,{dy:7.2}],["S",80,{baches:4,alto:.6}],["S",38,null],["C",100,-50,{peralte:12}],["S",36,null],["S",56,null],["C",80,-130,{peralte:9}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:16.1,plan:[["salida",0,1],["recta",1,2],["looping",3,4],["horquilla",7,3],["salto",10,6],["bol",16,3],["cuesta",19,1],["baches",20,2],["rapida",22,2],["media",24,3],["meta",27,2]],t:25.28},{nombre:"Molino del Rel\xE1mpago",tema:"valle",semilla:1269,layout:[["S",60,{salida:1}],["S",60],["C",64,-40,{peralte:6}],["C",64,80,{peralte:8}],["C",64,-40,{peralte:6}],["S",40,null],["S",48,null],["C",70,-190,{peralte:38,dy:-11}],["S",28,null],["S",66,{dy:4.3}],["S",80,{dy:-4.3}],["S",50,null],["S",60,null],["C",44,-135,{peralte:8}],["S",34,null],["S",60,{baches:3,alto:.9}],["S",26,null],["S",34,{turbo:1}],["S",16,null],["O",28,-27],["S",108,null],["S",78,null],["C",52,160,{peralte:6}],["S",32,null],["S",130,{dy:5.5}],["S",60],["S",210,{meta:1}]],y0:19.9,plan:[["salida",0,1],["turbo",1,1],["eses",2,4],["bol",6,3],["cresta",9,3],["horquilla",12,3],["baches",15,2],["looping",17,4],["horquilla",21,3],["cuesta",24,1],["meta",25,2]],t:29.76},{nombre:"Ca\xF1ada del Coyote",tema:"desierto",semilla:1272,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",28,null],["R",40,1.1],["G",24,-1.5],["L",112,-4.1],["S",56,null],["S",44,null],["C",70,65,{peralte:10}],["S",26,null],["S",80,null],["C",48,145,{peralte:7}],["S",38,null],["C",74,-30,{peralte:6}],["C",74,60,{peralte:8}],["C",74,-30,{peralte:6}],["S",26,null],["S",44,null],["C",74,-100,{peralte:12}],["S",38,null],["S",36,{turbo:1}],["S",38,null],["S",36,null],["C",78,250,{peralte:29,dy:12}],["S",34,null],["C",92,-55,{peralte:7}],["C",92,55,{peralte:7}],["S",28,null],["S",60],["S",210,{meta:1}]],y0:23.3,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["media",9,3],["horquilla",12,3],["eses",15,4],["media",19,3],["turbo",22,2],["bol",24,3],["chicane",27,3],["meta",30,2]],t:27.84},{nombre:"Bah\xEDa del Pulpo",tema:"costa",semilla:1222,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",40,null],["S",74,null],["C",46,-170,{peralte:6}],["S",38,null],["S",34,{turbo:1}],["S",16,null],["O",24,-27],["S",100,null],["C",80,35,{peralte:9}],["C",80,-35,{peralte:6}],["S",22,null],["S",56,{dy:3.4}],["S",70,{dy:-3.4}],["S",32,null],["S",100,{baches:5,alto:.6}],["S",28,null],["S",54,null],["C",72,-120,{peralte:6}],["S",30,null],["C",64,38,{peralte:6}],["C",64,-76,{peralte:8}],["C",64,38,{peralte:6}],["S",26,null],["S",36,{turbo:1}],["S",40,null],["S",40,null],["C",72,250,{peralte:37,dy:-11}],["S",36,null],["S",60],["S",210,{meta:1}]],y0:25.6,plan:[["salida",0,1],["recta",1,1],["turbo",2,2],["horquilla",4,3],["looping",7,4],["chicane",11,3],["cresta",14,3],["baches",17,2],["media",19,3],["eses",22,4],["turbo",26,2],["bol",28,3],["meta",31,2]],t:33.28},{nombre:"Azotea de Ne\xF3n",tema:"noche",semilla:1199,layout:[["S",60,{salida:1}],["S",60],["S",30,null],["C",70,-260,{peralte:37,dy:13}],["S",28,null],["S",46,null],["S",34,{turbo:1}],["S",26,null],["O",24,27],["S",104,null],["C",88,-55,{peralte:6}],["C",88,55,{peralte:5}],["S",28,null],["S",66,null],["C",44,-170,{peralte:5}],["S",28,null],["S",56,null],["C",60,-70,{peralte:14}],["S",30,null],["C",98,60,{peralte:13}],["S",36,null],["S",115,{dy:5.6}],["S",64,null],["C",52,120,{peralte:10}],["S",44,null],["S",60],["S",210,{meta:1}]],y0:16,plan:[["salida",0,1],["turbo",1,1],["bol",2,3],["recta",5,1],["looping",6,4],["chicane",10,3],["horquilla",13,3],["media",16,3],["rapida",19,2],["cuesta",21,1],["horquilla",22,3],["meta",25,2]],t:30.89},{nombre:"Pradera del B\xFAho",tema:"valle",semilla:1061,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",34,null],["R",44,1.7],["G",48,-6.1],["L",130,-5],["S",70,null],["S",76,null],["C",44,-120,{peralte:6}],["S",34,null],["C",66,-32,{peralte:6}],["C",66,64,{peralte:8}],["C",66,-32,{peralte:6}],["S",36,null],["S",80,{baches:4,alto:.8}],["S",38,null],["S",56,null],["C",72,-80,{peralte:9}],["S",38,null],["S",36,{turbo:1}],["S",50,null],["S",38,null],["C",82,260,{peralte:35,dy:11}],["S",32,null],["S",62,{dy:3.3}],["S",76,{dy:-3.3}],["S",34,null],["S",34,null],["C",70,-270,{peralte:38,dy:-12}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:24.3,plan:[["salida",0,1],["turbo",1,1],["gran",2,6],["horquilla",8,3],["eses",11,4],["baches",15,2],["media",17,3],["turbo",20,2],["bol",22,3],["cresta",25,3],["bol",28,3],["meta",31,2]],t:33.06}];var Qy=[10,6,4,3,2,1];function v0(n,{mapas:t=3,gasolina:e=120,modo:i="azar"}={}){return{v:1,mapas:t,gasolina:e,modo:i,n:0,jug:n.map((s,r)=>({nombre:s,num:r+1,puntos:0,victorias:0,oro:0,suma:0})),m:null}}function M0(n){n.n++;let t=n.jug.map((e,i)=>i);return n.n>1&&t.sort((e,i)=>n.jug[e].puntos-n.jug[i].puntos||n.jug[e].victorias-n.jug[i].victorias||e-i),n.m={orden:t,cur:-1,lider:-1,listo:!1,j:n.jug.map(()=>({fuel:n.gasolina,best:null,cp:null,vueltas:0,salidas:0,salto:0}))},n.m}var x0=(n,t,e)=>n.j[t].fuel>0&&(e||t!==n.lider);function du(n){let t=n.m,e=t.orden,i=e.length,s=i===1,r=t.cur<0?-1:e.indexOf(t.cur),a=-1;for(let o=1;o<=i&&a<0;o++){let l=e[(r+o+i)%i];x0(t,l,s)&&!t.j[l].salidas&&(a=l)}for(let o=1;o<=i&&a<0;o++){let l=e[(r+o+i)%i];x0(t,l,s)&&(a=l)}return a<0?t.listo=!0:t.cur=a,a}var y0=n=>{n.m.j[n.m.cur].salidas++};function w0(n,t,e){let i=n.m,s=i.cur,r=i.j[s],a=i.lider,o=a>=0?i.j[a].best:null,l=r.best;r.vueltas++;let c=l==null||t<l;c&&(r.best=t,r.cp=e);let u=o==null||t<o;return u&&(i.lider=s),{t,antes:l,mejora:c,lider:u,eraLider:a===s,ref:o,dif:o==null?null:Math.round((t-o)*100)/100,puesto:zy(n,s)}}function C0(n){n.m.j[n.m.cur].fuel=0}var bo=n=>n.jug.map((t,e)=>e).sort((t,e)=>(n.m.j[t].best??1e9)-(n.m.j[e].best??1e9)||(t===n.m.lider?-1:e===n.m.lider?1:0)||t-e),zy=(n,t)=>bo(n).indexOf(t)+1;function b0(n,t=0){if(n.m.cerrado)return bo(n);n.m.cerrado=!0;let e=bo(n);return e.forEach((i,s)=>{let r=n.jug[i],a=n.m.j[i].best;r.ult=0,a!=null&&(r.ult=Qy[s]??1,r.puntos+=r.ult,r.suma+=a,s===0&&r.victorias++,t&&a<=t&&r.oro++)}),e}var _0=n=>n.jug.map((t,e)=>e).sort((t,e)=>n.jug[e].puntos-n.jug[t].puntos||n.jug[e].victorias-n.jug[t].victorias||n.jug[e].oro-n.jug[t].oro||n.jug[t].suma-n.jug[e].suma||t-e),fu=n=>n.n<n.mapas;var Ns=()=>({value:new _t}),Ht={uSol:{value:new H(0,1,0)},uLuz:Ns(),uAlto:Ns(),uBajo:Ns(),uNiebla:Ns(),uNieblaSol:Ns(),uNieblaK:{value:.001},uCenit:Ns(),uHoriz:Ns(),uSombra:{value:null},uMSombra:{value:new jt},uTexel:{value:1/2048},uSombraK:{value:0},uCoche:{value:null},uMCoche:{value:new jt},uCocheN:{value:0},uMSuelo:{value:new jt},uObra:{value:1e9},uT:{value:0},uFaro:{value:0},uCielo:{value:null},uCieloK:{value:1},uPiso:Ns(),uTaps:{value:1},uNorte:{value:new H(0,1,0)}},S0=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*nz(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}`;function ve(n={}){let t={},e={...Ht,uColor:{value:new _t(n.color??16777215)}};n.map&&(t.MAPA=1,e.uMap={value:n.map}),n.mapaMundo&&(t.MUNDO=n.mapaMundo.toFixed(5)),n.brillo&&(t.BRILLO=1,e.uBrillo={value:new H(...n.brillo)}),n.emite&&(t.EMITE=1,e.uEmite={value:n.emite});for(let[s,r]of[["plano","PLANO"],["col","COLOR"],["obra","OBRA"],["coche","COCHE"],["sinSombra","SINSOMBRA"],["agua","AGUA"],["gente","GENTE"],["ventanas","VENTANAS"],["solo","SOLO"],["suave","SUAVE"]])n[s]&&(t[r]=1);return n.viento!==void 0&&(t.VIENTO=n.viento.toFixed(3)),n.mueve&&(t.MUEVE=1,e.uMueve=n.mueve),new Ie({defines:t,uniforms:e,side:n.doble?Ye:Ni,transparent:!!n.transparente,depthWrite:!n.transparente,polygonOffset:!!n.encima,polygonOffsetFactor:-(n.encima||0),polygonOffsetUnits:-(n.encima||0),blending:n.suma?gi:Es,vertexShader:`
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
    ${n.agua||n.suelo?S0:"float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}"}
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
    }`})}var pa={aniso:8,tex:new Set};function E0(n,t){if(pa.aniso===n)return;pa.aniso=n;let e=t.getContext(),i=e.getExtension("EXT_texture_filter_anisotropic"),s=i?e.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT):1;for(let r of pa.tex){r.anisotropy=Math.min(n,r.userData.tope);let a=t.properties.get(r).__webglTexture;a&&i&&(t.state.bindTexture(e.TEXTURE_2D,a),e.texParameterf(e.TEXTURE_2D,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s,r.anisotropy)))}t.state.unbindTexture()}function kn(n,t,e,{srgb:i=!0,rep:s=!0,aniso:r=8}={}){let a=document.createElement("canvas");a.width=n,a.height=t,e(a.getContext("2d",{willReadFrequently:!1}),n,t);let o=new er(a);return s&&(o.wrapS=o.wrapT=Wr),i&&(o.colorSpace=rn),o.userData.tope=r,o.anisotropy=Math.min(r,pa.aniso),r>1&&(pa.tex.add(o),o.addEventListener("dispose",()=>pa.tex.delete(o))),o}var Jy=`
uniform vec3 uSol,cenit,medio,horiz,halo,nubeC,nubeS,monteC;uniform float cubre,estrellas,monte,altoNube;varying vec3 vD;${S0}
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
 gl_FragColor=vec4(c,1.);}`,pu=class{constructor(t,e=768){this.r=t,this.rt=new ur(e,{type:bn,generateMipmaps:!0,minFilter:ss}),this.cam=new Ss(.1,10,this.rt);let i=s=>({value:new H});this.m=new Ie({side:en,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uSol:Ht.uSol,cenit:i(),medio:i(),horiz:i(),halo:i(),nubeC:i(),nubeS:i(),monteC:i(),cubre:{value:.5},estrellas:{value:0},monte:{value:.1},altoNube:{value:1}},vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Jy}),this.es=new Di,this.es.add(new le(new mi(2,2,2),this.m)),this.malla=new le(new mi(2,2,2),new Ie({side:en,depthWrite:!1,depthFunc:vs,uniforms:{t:{value:this.rt.texture}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform samplerCube t;varying vec3 d;void main(){gl_FragColor=vec4(textureCube(t,vec3(-d.x,d.yz)).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.malla.frustumCulled=!1,this.malla.renderOrder=40}pon(t){let e=this.m.uniforms;for(let i of["cenit","medio","horiz","halo","monteC"])e[i].value.set(...t[i]);e.nubeC.value.set(...t.nubes[1]),e.nubeS.value.set(...t.nubes[2]),e.cubre.value=t.nubes[0],e.estrellas.value=t.estrellas||0,e.monte.value=t.monte,this.cam.update(this.r,this.es),Ht.uCielo.value=this.rt.texture}},mu=class{constructor(t,e){let i={minFilter:He,magFilter:He,depthBuffer:!1,generateMipmaps:!1};this.r=t,this.a=new We(128,128,i),this.b=new We(128,128,i),this.cam=new ir(-4.2,4.2,4.2,-4.2,0,30),this.es=new Di,this.obj=new le(e,new ys({color:16777215,side:Ye,toneMapped:!1})),this.es.add(this.obj),this.es.background=new _t(0),this.q=new Di,this.qm=new Ie({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:new Wt}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){float s=texture2D(t,v).r*.25+(texture2D(t,v+d*1.4).r+texture2D(t,v-d*1.4).r)*.24+(texture2D(t,v+d*3.2).r+texture2D(t,v-d*3.2).r)*.135;gl_FragColor=vec4(s);}"}),this.q.add(new le(new an(2,2),this.qm)),this.qc=new ns,Ht.uCoche.value=this.a.texture,this.B=new jt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}pinta(t,e){let i=this.cam,s=Ht.uSol.value;i.position.copy(t).addScaledVector(s,3),i.up.set(Math.abs(s.y)>.95?1:0,Math.abs(s.y)>.95?0:1,0),i.lookAt(t),i.updateMatrixWorld(),this.obj.position.copy(t),this.obj.quaternion.copy(e),Ht.uMSuelo.value.compose(t,e,new H(1,1,1)).invert(),Ht.uCocheN.value=1,Ht.uMCoche.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).premultiply(this.B);let r=this.r,a=this.qm.uniforms,o=r.getRenderTarget();r.setRenderTarget(this.a),r.render(this.es,i);for(let[l,c,u,d]of[[this.a,this.b,1/128,0],[this.b,this.a,0,1/128]])a.t.value=l.texture,a.d.value.set(u,d),r.setRenderTarget(c),r.render(this.q,this.qc);r.setRenderTarget(o)}};var ma={desierto:{nombre:"Desierto",sol:[-.5,.58,.52],luz:[2.05,1.62,1.14],alto:[.27,.38,.62],bajo:[.42,.24,.14],cenit:[.018,.1,.46],medio:[.075,.31,.86],horiz:[.7,.72,.72],halo:[1,.72,.4],nubes:[.5,[1.05,1.02,.98],[.52,.56,.72]],monteC:[.6,.34,.26],monte:.12,niebla:[.74,.66,.6],nieblaSol:[1.1,.82,.54],nieblaK:5e-4,expo:.92,suelo:[12608826,14256722,9388584],borde:["#d8232a","#f6f3ee"],chapa:["#e9e4da","#c3142b","#20304f"],neon:[1689855,10116351,16738842,16761370],arco:16756768,asfalto:"#706a66",polvo:[.86,.6,.42],amplitud:7},valle:{nombre:"Valle",sol:[.56,.55,.42],luz:[1.95,1.68,1.22],alto:[.25,.38,.58],bajo:[.2,.25,.12],cenit:[.022,.13,.48],medio:[.11,.38,.88],horiz:[.66,.78,.88],halo:[1,.84,.56],nubes:[.56,[1.05,1.04,1.02],[.55,.61,.74]],monteC:[.24,.38,.42],monte:.17,niebla:[.6,.74,.86],nieblaSol:[1,.9,.72],nieblaK:5e-4,expo:.92,suelo:[6262580,8826179,7035450],borde:["#f5a21a","#f7f5ee"],chapa:["#eef0ea","#1f7a3d","#24302a"],neon:[9240378,3137728,16765466,16742954],arco:9240378,asfalto:"#66686c",polvo:[.62,.56,.42],amplitud:15},costa:{nombre:"Costa",sol:[.35,.68,-.48],luz:[2.05,1.8,1.38],alto:[.3,.45,.68],bajo:[.42,.39,.3],cenit:[.014,.15,.55],medio:[.075,.42,.94],horiz:[.62,.86,.98],halo:[1,.9,.66],nubes:[.44,[1.08,1.07,1.05],[.6,.7,.84]],monteC:[.36,.54,.66],monte:.055,niebla:[.6,.82,.95],nieblaSol:[1.05,1,.84],nieblaK:42e-5,expo:.92,suelo:[15785134,14861450,6199880],borde:["#ff5a3c","#fffaf0"],chapa:["#f7f7f2","#0f8fb8","#ff7a4a"],neon:[2156287,3832831,16736168,16762938],arco:16736168,asfalto:"#6e7076",polvo:[.95,.86,.68],amplitud:8,agua:-3.4},noche:{nombre:"Noche",sol:[-.42,.52,-.6],luz:[.52,.68,1.2],alto:[.13,.16,.36],bajo:[.12,.09,.17],cenit:[.004,.006,.03],medio:[.018,.022,.085],horiz:[.16,.085,.2],halo:[.42,.52,.85],nubes:[.34,[.1,.11,.2],[.03,.034,.075]],monteC:[.05,.035,.085],monte:.06,estrellas:1,niebla:[.105,.062,.145],nieblaSol:[.17,.16,.3],nieblaK:8e-4,expo:1.3,suelo:[2898476,3819062,2763830],borde:["#ff2d78","#e8ecff"],chapa:["#c9d0e8","#4a1f8a","#141a34"],neon:[1630463,4877311,16723354,11820287],arco:1630463,asfalto:"#565a68",polvo:[.4,.4,.52],amplitud:3,faros:1}};var os=new _t,gu=new H,Au=new H,B0=new Kt,ce=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.o=[],this.i=[]}get cuenta(){return this.p.length/3}vert(t,e,i,s,r,a,o,l,c,u,d,h){return this.p.push(t,e,i),this.n.push(s,r,a),this.u.push(o,l),this.c.push(c,u,d),h&&this.o.push(h[0],h[1],h[2],h[3]),this.p.length/3-1}mete(t,e,i,s){let r=t.attributes.position,a=t.attributes.normal,o=t.attributes.uv,l=t.attributes.color,c=this.cuenta;i!=null&&os.set(i),B0.getNormalMatrix(e);for(let u=0;u<r.count;u++){gu.fromBufferAttribute(r,u).applyMatrix4(e),Au.fromBufferAttribute(a,u).applyMatrix3(B0).normalize();let d=l&&i==null;this.vert(gu.x,gu.y,gu.z,Au.x,Au.y,Au.z,o?o.getX(u):0,o?o.getY(u):0,d?l.getX(u):os.r,d?l.getY(u):os.g,d?l.getZ(u):os.b,s)}if(t.index)for(let u=0;u<t.index.count;u++)this.i.push(c+t.index.getX(u));else for(let u=0;u<r.count;u++)this.i.push(c+u);return this}geo(){let t=new ge,e=(i,s)=>new de(new Float32Array(i),s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("color",e(this.c,3)),this.o.length&&t.setAttribute("obra",e(this.o,4)),t.setIndex(new de(this.cuenta>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),t}},LS=new jt,Wy=new qe,Ky=new jn,Xy=new H,qy=new H,Et=(n,t,e,i=0,s=0,r=0,a=1,o=a,l=a)=>new jt().compose(Xy.set(n,t,e),Wy.setFromEuler(Ky.set(i,s,r)),qy.set(a,o,l)),xe=(n,t,e)=>new mi(n,t,e),_o=(n,t,e=8)=>new nr(n,t,e,1,!0),ei=(n,t,e,i=8,s=!0)=>new Bn(n,t,e,i,1,s),ga=(n,t=1)=>new to(n,t);function Fs(n,t){let e=n.attributes.position;for(let i=0;i<e.count;i++)e.setXYZ(i,...t(e.getX(i),e.getY(i),e.getZ(i)));return n.computeVertexNormals(),n}function xu(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3);for(let s=0;s<e.count;s++)os.set(t(e.getX(s),e.getY(s),e.getZ(s))),i.set([os.r,os.g,os.b],s*3);return n.setAttribute("color",new de(i,3)),n}function vi(n,t,e,i){let s=new tr(n,t,Math.max(1,e.length));if(s.count=e.length,e.forEach((r,a)=>{s.setMatrixAt(a,r.m),r.c!==void 0&&s.setColorAt(a,os.set(r.c))}),s.instanceMatrix.needsUpdate=!0,i){let r=new Float32Array(Math.max(1,e.length)*4);e.forEach((a,o)=>r.set(a.o,o*4)),n.setAttribute("obra",new ts(r,4))}return s.frustumCulled=!1,s}var Ps=n=>new H(n[0],n[1],n[2]),fr=16,So=new _t,Yy=n=>()=>(n=n*16807%2147483647)/2147483647,ls=n=>new jt().makeBasis(Ps(n.r),Ps(n.up),Ps(n.t).negate()).setPosition(Ps(n.p));function jy(n){let t=Yy(77);return kn(1024,1024,(e,i,s)=>{e.fillStyle=n,e.fillRect(0,0,i,s);for(let o=0;o<80;o++){let l=t()*i,c=t()*s,u=40+t()*170,d=t()<.55?"rgba(14,14,20,.15)":"rgba(136,134,130,.09)";for(let h of[-s,0,s]){let m=e.createRadialGradient(l,c+h,0,l,c+h,u);m.addColorStop(0,d),m.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=m,e.fillRect(l-u,c+h-u,u*2,u*2)}}let r=e.getImageData(0,0,i,s),a=r.data;for(let o=0;o<a.length;o+=4){let l=(t()-.5)*24+(t()<.025?26:0)-(t()<.02?20:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}e.putImageData(r,0,0);for(let[o,l,c]of[[.29,.1,.26],[.41,.08,.34],[.59,.08,.34],[.71,.1,.26]]){let u=e.createLinearGradient((o-l)*i,0,(o+l)*i,0);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.5,`rgba(5,5,9,${c})`),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.fillRect((o-l)*i,0,2*l*i,s)}for(let o of[0,.5])e.strokeStyle="rgba(6,6,10,.6)",e.lineWidth=4,e.beginPath(),e.moveTo(0,s*o+2),e.lineTo(i,s*o+2),e.stroke(),e.strokeStyle="rgba(180,180,186,.14)",e.lineWidth=2,e.beginPath(),e.moveTo(0,s*o+6),e.lineTo(i,s*o+6),e.stroke();for(let o=0;o<7;o++){e.strokeStyle="rgba(8,8,12,.4)",e.lineWidth=1.5,e.beginPath();let l=t()*i,c=t()*s;e.moveTo(l,c);for(let u=0;u<9;u++)e.lineTo(l+=(t()-.5)*60,c+=t()*34);e.stroke()}e.fillStyle="#f2f4f7",e.fillRect(47,0,15,s),e.fillRect(i-62,0,15,s),e.fillStyle="rgba(242,244,247,.92)",e.fillRect(i/2-6,0,12,s*.25),e.fillRect(i/2-6,s*.5,12,s*.25),e.globalCompositeOperation="source-atop";for(let o=0;o<900;o++){e.fillStyle=`rgba(60,62,68,${t()*.5})`;let l=[47,i-62,i/2-6][o%3];e.fillRect(l+t()*13,t()*s,1+t()*3,1+t()*5)}},{aniso:16})}var Zy=n=>kn(256,32,(t,e,i)=>{for(let r=0;r<2;r++)t.fillStyle=n.borde[r],t.fillRect(r*e/2,0,e/2,i);let s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"rgba(0,0,0,.22)"),s.addColorStop(.3,"rgba(255,255,255,.10)"),s.addColorStop(1,"rgba(0,0,0,.16)"),t.fillStyle=s,t.fillRect(0,0,e,i)}),$y=n=>kn(2048,128,(t,e,i)=>{let r=e/16,[a,o,l]=n.chapa;t.fillStyle=a,t.fillRect(0,0,e,i);for(let u=0;u<16;u++){let d=u*r;u%8===2||u%8===3?(t.fillStyle=o,t.fillRect(d,0,r,i)):u%8===6&&(t.fillStyle=l,t.fillRect(d,0,r,i))}t.fillStyle="#fff";for(let u of[2,10])for(let d=0;d<4;d++){let h=u*r+26+d*r*.47;t.beginPath(),t.moveTo(h,i*.24),t.lineTo(h+22,i*.24),t.lineTo(h+44,i*.5),t.lineTo(h+22,i*.76),t.lineTo(h,i*.76),t.lineTo(h+22,i*.5),t.fill()}t.fillStyle=l,t.fillRect(0,i*.86,e,i*.14),t.fillStyle=o,t.fillRect(0,i*.8,e,i*.05);for(let u=0;u<16;u++){let d=u*r;t.fillStyle="rgba(0,0,0,.42)",t.fillRect(d,0,3,i),t.fillStyle="rgba(255,255,255,.4)",t.fillRect(d+3,0,2,i),t.fillStyle="rgba(0,0,0,.35)";for(let h of[12,i-30])for(let m of[10,r-10])t.fillRect(d+m,h,4,4)}let c=t.createLinearGradient(0,0,0,i);c.addColorStop(0,"rgba(255,255,255,.16)"),c.addColorStop(.5,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(20,14,10,.42)"),t.fillStyle=c,t.fillRect(0,0,e,i)},{aniso:16}),tw=()=>kn(256,256,(n,t,e)=>{n.clearRect(0,0,t,e),n.lineJoin="miter";for(let i of[64,192])n.strokeStyle="rgba(255,255,255,.95)",n.lineWidth=26,n.beginPath(),n.moveTo(14,i+40),n.lineTo(128,i-34),n.lineTo(242,i+40),n.stroke()}),ew=()=>kn(128,128,(n,t,e)=>{n.clearRect(0,0,t,e),n.strokeStyle="rgba(214,224,240,.9)",n.lineWidth=6,n.beginPath(),n.moveTo(0,0),n.lineTo(t,e),n.moveTo(t,0),n.lineTo(0,e),n.stroke()}),nw=()=>kn(256,256,(n,t,e)=>{n.fillStyle="#0d1016",n.fillRect(0,0,t,e),n.strokeStyle="#ffd21a",n.lineWidth=44,n.lineJoin="miter";for(let i of[66,152])n.beginPath(),n.moveTo(i-26,36),n.lineTo(i+50,128),n.lineTo(i-26,220),n.stroke();n.lineWidth=9,n.strokeRect(7,7,t-14,e-14)},{rep:!1});function iw(n,t,e){return kn(1024,160,(i,s,r)=>{let a=i.createLinearGradient(0,0,s,0);if(a.addColorStop(0,t[0]),a.addColorStop(1,t[1]),i.fillStyle=a,i.fillRect(0,0,s,r),e)for(let o=0;o<8;o++)for(let l=0;l<4;l++)i.fillStyle=(o+l)%2?"#fff":"#101218",i.fillRect(o*20,l*40,20,40),i.fillRect(s-160+o*20,l*40,20,40);i.fillStyle="rgba(255,255,255,.18)";for(let o=0;o<5;o++)i.beginPath(),i.moveTo(170+o*24,0),i.lineTo(186+o*24,0),i.lineTo(106+o*24+40,r),i.lineTo(90+o*24+40,r),i.fill();i.fillStyle="#fff",i.font='italic 900 112px "Arial Black",Arial,sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(n,s/2,r/2+8,s-360)},{rep:!1})}var sw={},vu=(n,t)=>sw[n]||=t();function T0(n,t,e){let i=new fn,{pts:s,N:r}=n,a=[],o=!n.abierta,l=[Zy(t),$y(t)],c=vu("asf"+t.asfalto,()=>jy(t.asfalto)),u=b=>s[o?b%r:Math.min(b,r-1)],d=b=>b>=r?n.length:s[b].s,h=Math.ceil((o?r:r-1)/fr),m=[];for(let b=0;b<h;b++){let I=u(Math.min(r-1,b*fr+fr/2));m.push([I.p[0],I.p[1],I.p[2],d(b*fr)])}let A=b=>m[Math.min(h-1,Math.floor(b/fr))],x=(b,I,N,{vl:F=12,color:P,si:k,tumbada:L,partes:V=1,v0:tt=0,v1:it=1}={})=>{let Mt=N[0]-I[0],Q=N[1]-I[1],J=Math.hypot(Mt,Q)||1,Y=-Q/J,at=Mt/J;for(let Z=0;Z<h;Z++){let st=Z*fr,yt=Math.min(st+fr,o?r:r-1),rt=b.cuenta;for(let Nt=st;Nt<=yt;Nt++){let Ft=u(Nt),Yt=d(Nt),fe=null;P&&(fe=P(Yt,So));for(let _e=0;_e<=V;_e++){let ln=_e/V,Me=I[0]+Mt*ln,xn=I[1]+Q*ln,ze=tt+(it-tt)*ln;b.vert(Ft.p[0]+Ft.r[0]*Me+Ft.up[0]*xn,Ft.p[1]+Ft.r[1]*Me+Ft.up[1]*xn,Ft.p[2]+Ft.r[2]*Me+Ft.up[2]*xn,Ft.r[0]*Y+Ft.up[0]*at,Ft.r[1]*Y+Ft.up[1]*at,Ft.r[2]*Y+Ft.up[2]*at,L?Yt/F:ze,L?ze:Yt/F,fe?fe.r:1,fe?fe.g:1,fe?fe.b:1,m[Z])}}for(let Nt=st;Nt<yt;Nt++){let Ft=u(Nt);if(!(Ft.gap||k&&!k(Ft)))for(let Yt=0;Yt<V;Yt++){let fe=rt+(Nt-st)*(V+1)+Yt;b.i.push(fe,fe+1,fe+V+1,fe+1,fe+V+2,fe+V+1)}}}},p=(b,I,N={})=>{if(!b.i.length)return null;let F=new le(b.geo(),I);return F.frustumCulled=!1,F.castShadow=!!N.sombra,F.renderOrder=N.orden||0,i.add(F),F},f=10.5,v={doble:!0,obra:!0};{let b=new ce;x(b,[-f,0],[f,0],{vl:24,partes:2}),p(b,ve({...v,map:c,coche:!0,brillo:[26,.16,.16]}))}{let b=new ce;for(let I of[-1,1])x(b,I<0?[-f,.07]:[f-1,.035],I<0?[-f+1,.035]:[f,.07],{vl:6,tumbada:!0});p(b,ve({...v,map:l[0],coche:!0,brillo:[50,.5,.25],encima:1}))}{let b=new ce;x(b,[-f-.35,1.15],[-f,0],{vl:32,tumbada:!0,v0:1,v1:0}),x(b,[f,0],[f+.35,1.15],{vl:32,tumbada:!0}),p(b,ve({...v,map:l[1],coche:!0,brillo:[60,.35,.12]}))}{let b=new ce,I=new _t(t.chapa[2]),N=new _t(t.chapa[1]),F=new _t(10133676),P=k=>(L,V)=>V.copy(k);for(let k of[-1,1]){let L=(V,tt,it)=>k>0?x(b,V,tt,{color:P(it)}):x(b,[-tt[0],tt[1]],[-V[0],V[1]],{color:P(it)});L([f+.35,1.15],[f+.75,1.12],F),L([f+.75,1.12],[f+.95,-.35],I),L([f+.95,-.35],[f+1,-.62],N),L([f+1,-.62],[f+.7,-1.35],I)}x(b,[f+.7,-1.35],[-f-.7,-1.35],{color:P(new _t(4869720))}),p(b,ve({...v,col:!0,brillo:[40,.5,.3]}),{sombra:!0})}{let b=new ce,I=t.neon.map(N=>new _t(N));for(let N of[-1,1]){let F=I[N<0?0:2],P=I[N<0?1:3],k=(L,V)=>V.copy(F).lerp(P,.5+.5*Math.sin(L/90));N>0?(x(b,[f+.3,1.13],[f+.42,1.36],{color:k}),x(b,[f+.42,1.36],[f+.62,1.13],{color:k})):(x(b,[-f-.42,1.36],[-f-.3,1.13],{color:k}),x(b,[-f-.62,1.13],[-f-.42,1.36],{color:k}))}p(b,ve({...v,col:!0,solo:!0,emite:1.9}))}let _={value:new Wt(0,-2.4)};{let b=new ce;x(b,[-5.4,.05],[5.4,.05],{si:F=>F.boost}),p(b,ve({...v,color:1840914,coche:!0,brillo:[30,.2,.1],encima:2}));let I=new ce;x(I,[-4.7,.07],[4.7,.07],{vl:9,si:F=>F.boost}),p(I,ve({...v,map:vu("turbo",tw),color:16751112,solo:!0,emite:1.75,transparente:!0,encima:4,mueve:_}),{orden:2});let N=new ce;for(let F of[-1,1])x(N,F<0?[-5.7,.07]:[5.35,.07],F<0?[-5.35,.07]:[5.7,.07],{si:P=>P.boost,color:(P,k)=>k.set(16765040)});p(N,ve({...v,col:!0,solo:!0,emite:1.7,encima:3}))}{let b=new ce,I=new ce,N=F=>F.malla;for(let F of[-1,1]){let P=F*(f+.4);x(b,[P,1.2],[P,7.6],{vl:1.6,si:N,v1:4}),x(I,[P-.12,7.6],[P+.12,7.8],{si:N,color:(k,L)=>L.set(t.chapa[1])})}for(let[F,P]of[[b,[[1.2,0],[7.6,4]]],[I,[[7.6,0],[7.8,1]]]])for(let k of[-1,1])for(let L=0;L<r-1;L++)if(s[L].gap&&s[L].malla){let V=F.cuenta,tt=A(L);for(let it of[s[L],u(L+1)])for(let[Mt,Q]of P){let J=k*(f+.4)+(F===I?Q?.12:-.12:0);So.set(t.chapa[1]),F.vert(it.p[0]+it.r[0]*J+it.up[0]*Mt,it.p[1]+it.r[1]*J+it.up[1]*Mt,it.p[2]+it.r[2]*J+it.up[2]*Mt,-k*it.r[0],-k*it.r[1],-k*it.r[2],Q,it.s/1.6,So.r,So.g,So.b,tt)}k<0?F.i.push(V,V+2,V+1,V+1,V+2,V+3):F.i.push(V,V+1,V+2,V+1,V+3,V+2)}p(b,ve({...v,map:vu("malla",ew),transparente:!0,sinSombra:!0}),{orden:3}),p(I,ve({...v,col:!0}))}let w=ve({obra:!0,col:!0,brillo:[36,.5,.3]}),C=[],y=[],g=[],M=[];{let b=new ce,I=5988460;b.mete(xe(22.6,.42,.6),Et(0,-1.62,0),I);for(let F of[-1,1])b.mete(xe(.34,1.5,.5),Et(F*11.45,-.95,0,0,0,F*.16),t.chapa[1]),b.mete(xe(4.2,.26,.4),Et(F*9.2,-2.05,0,0,0,F*.22),I);for(let F=5;F<r-1;F+=7){let P=s[F];if(P.gap)continue;let k=A(F);y.push({m:ls(P),o:[k[0],k[1],k[2],k[3]+14]})}let N=vi(b.geo(),w,y,!0);N.castShadow=!0,i.add(N)}{let b=new ce;b.mete(new Bn(.85,1.15,1,10,1,!0),Et(0,.5,0),11841963);let I=new ce;I.mete(xe(13,.8,1.7),Et(0,-.4,0),11052447),I.mete(xe(9,.7,1.5),Et(0,-1.1,0),10065551);let N=[];for(let k=10;k<r-1;k+=20){let L=s[k];if(L.gap||L.loop||L.up[1]<.72)continue;let V=A(k),tt=[V[0],V[1],V[2],V[3]+26],it=0;for(let Mt of[-4.6,4.6]){let Q=L.p[0]+L.r[0]*Mt,J=L.p[1]+L.r[1]*Mt-L.up[1]*2.6,Y=L.p[2]+L.r[2]*Mt,at=e(Q,Y);J-at<1.2||s.some((Z,st)=>st%3===0&&Math.abs(st-k)>24&&Z.p[1]<J&&Math.hypot(Z.p[0]-Q,Z.p[2]-Y)<13.5)||(it=1,C.push({m:Et(Q,at-1.5,Y,0,0,0,1,J-at+1.5,1),o:tt}))}it&&N.push({m:ls(L).multiply(Et(0,-1.9,0)),o:tt})}let F=vi(b.geo(),w,C,!0),P=vi(I.geo(),w,N,!0);F.castShadow=P.castShadow=!0,i.add(F,P)}{let b=-99;for(let[F,P]of s.entries()){let k=Math.abs(P.kr);if(k<1/97||P.loop||P.s-b<(k>1/70?11:16))continue;b=P.s;let L=-Math.sign(P.kr);if(as(n,P.p[0]+P.r[0]*L*(f+1.7),P.p[2]+P.r[2]*L*(f+1.7),P.p[1]-1,P.p[1]+5,P.s))continue;let V=Ps(P.up),tt=Ps(P.r),it=Ps(P.t).negate().addScaledVector(tt,-L*.75).normalize(),Mt=new H().crossVectors(V,it).normalize(),Q=Math.sign(Mt.dot(tt))*-L,J=Ps(P.p).addScaledVector(tt,L*(f+1.7)).addScaledVector(V,2.95),Y=A(F),at=[Y[0],Y[1],Y[2],Y[3]+30];g.push({p:J,x:Mt,up:V,z:it,sg:Q,w:at})}let I=new an(3.1,3.1),N=new ce;N.mete(xe(3.3,3.3,.16),Et(0,0,-.1),1711914);for(let F of[-1,1])N.mete(xe(.18,2.4,.18),Et(F*1.1,-2.6,-.1),3817807);i.add(vi(I,ve({obra:!0,map:vu("flecha",nw),emite:t.faros?.95:.35,doble:!0}),g.map(F=>({m:new jt().makeBasis(F.sg>0?F.x:F.x.clone().negate(),F.sg>0?F.up:F.up.clone().negate(),F.z).setPosition(F.p),o:F.w})),!0),vi(N.geo(),w,g.map(F=>({m:new jt().makeBasis(F.x,F.up,F.z).setPosition(F.p),o:F.w})),!0))}{let b=40,I=0,N=[t.chapa[1],t.borde[0],t.arco,t.chapa[2]];for(let[k,L]of s.entries()){if(L.s-b<34||Math.abs(L.kr)>1/200||L.gap||L.loop||L.malla||L.up[1]<.97||L.s>n.meta+60)continue;b=L.s;let V=A(k);for(let tt of[-1,1])as(n,L.p[0]+L.r[0]*tt*(f+1.3),L.p[2]+L.r[2]*tt*(f+1.3),L.p[1],L.p[1]+6.6,L.s)||M.push({m:ls(L).multiply(Et(tt*(f+1.25),0,0)),c:new _t(N[I%4]),o:[V[0],V[1],V[2],V[3]+34]});I++}let F=new ce;F.mete(new Bn(.055,.08,6.4,6,1,!0),Et(0,3.2,0),13949152),i.add(vi(F.geo(),w,M.map(k=>({m:k.m,o:k.o})),!0));let P=new an(1.15,3.6,5,6);P.translate(.62,4.4,0),i.add(vi(P,ve({obra:!0,doble:!0,suave:!0,pinta:"b.rgb*=.86+.3*step(.5,fract(vU.y*2.+vU.x*.35));"}),M,!0))}let T=new ce,B=new ce,D=[],U=(b,I,N,F,P)=>{let k=Rn(n,b),L=ls(k),V=A(k.i),tt=[V[0],V[1],V[2],V[3]+40];for(let J of[-1,1])B.mete(xe(1.5,12.4,1.5),L.clone().multiply(Et(J*(f+2),4.6,0)),2106927,tt),B.mete(xe(2.2,.6,2.2),L.clone().multiply(Et(J*(f+2),10.6,0)),N[0],tt),T.mete(xe(.3,8.6,.3),L.clone().multiply(Et(J*(f+1.1),5,.7)),F,tt);B.mete(xe(f*2+5.6,3.1,1.5),L.clone().multiply(Et(0,11.9,0)),2106927,tt),B.mete(xe(f*2+6.2,.35,1.9),L.clone().multiply(Et(0,13.6,0)),N[0],tt),T.mete(xe(f*2+2.4,.26,.3),L.clone().multiply(Et(0,10.15,.7)),F,tt);let it=iw(I,N,P);l.push(it);let Mt=new an(f*2+2,(f*2+2)*160/1024),Q=new Float32Array(16);for(let J=0;J<4;J++)Q.set(tt,J*4);Mt.applyMatrix4(L.clone().multiply(Et(0,11.9,.8))),Mt.setAttribute("obra",new de(Q,4)),D.push(new le(Mt,ve({obra:!0,map:it,solo:!0,emite:t.faros?1.25:1.05})))};U(n.s0+3,"SALIDA",["#c4162a","#ff6a1a"],16777215,!0),n.cps.forEach((b,I)=>U(b,"CONTROL "+(I+1),["#0b4f8a","#12a5d8"],3528447)),n.abierta&&U(n.meta,"META",["#141824","#3a4258"],16777215,!0);for(let b=150,I=0;b<n.meta-60;b+=140,I++){let N=Rn(n,b);if(N.gap||N.loop||N.malla||[n.s0,...n.cps,n.meta].some(L=>Math.abs(L-b)<60)||as(n,N.p[0],N.p[2],N.p[1]-1,N.p[1]+13.5,b,2*f+5,60))continue;let F=ls(N),P=A(N.i),k=[P[0],P[1],P[2],P[3]+40];B.mete(new ta(f+2.6,.5,6,28,Math.PI),F,2304566,k),T.mete(new ta(f+2,.15,5,28,Math.PI),F,t.neon[I%4],k)}return p(B,ve({obra:!0,col:!0,brillo:[36,.5,.3]}),{sombra:!0}),p(T,ve({obra:!0,col:!0,solo:!0,emite:2.2})),i.add(...D),D.forEach(b=>b.frustumCulled=!1),{grupo:i,suelta(){i.traverse(b=>{b.isMesh&&(b.geometry.dispose(),b.material.dispose(),b.dispose?.())}),l.forEach(b=>b.dispose())}}}var mr=(n,t,e)=>n+(t-n)*e,Mu=(n,t=0,e=1)=>n<t?t:n>e?e:n,_n=(n,t,e)=>(e=Mu((e-n)/(t-n)),e*e*(3-2*e)),Eo=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},rw=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return mr(mr(Eo(e,i),Eo(e+1,i),a),mr(Eo(e,i+1),Eo(e+1,i+1),a),o)},pr=(n,t,e=4)=>{let i=0,s=.5;for(let r=0;r<e;r++)i+=s*rw(n,t),n=n*2.03+17,t=t*2.03+9,s*=.5;return i},R0={},Fe=(n,t)=>R0[n]||=t(),aw=()=>kn(512,512,(n,t,e)=>{let i=11,s=()=>(i=i*16807%2147483647)/2147483647;n.fillStyle="#c4c4c4",n.fillRect(0,0,t,e);for(let o=0;o<420;o++){let l=s()*t,c=s()*e,u=8+s()*46,d=s()<.5?"rgba(60,60,60,.16)":"rgba(255,255,255,.18)";for(let h of[-t,0,t])for(let m of[-e,0,e]){if(l+h<-u||l+h>t+u||c+m<-u||c+m>e+u)continue;let A=n.createRadialGradient(l+h,c+m,0,l+h,c+m,u);A.addColorStop(0,d),A.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=A,n.fillRect(l+h-u,c+m-u,2*u,2*u)}}let r=n.getImageData(0,0,t,e),a=r.data;for(let o=0;o<a.length;o+=4){let l=(s()-.5)*46+(s()<.02?-50:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}n.putImageData(r,0,0)},{srgb:!1});function D0(n,t,e,i){let{pts:s,N:r}=n,a=i%997*.37,o=i%787*.53,l=1e9,c=-1e9,u=1e9,d=-1e9;for(let Q of s)l=Math.min(l,Q.p[0]),c=Math.max(c,Q.p[0]),u=Math.min(u,Q.p[2]),d=Math.max(d,Q.p[2]);let h=(l+c)/2,m=(u+d)/2,A=(c-l)/2+150,x=(d-u)/2+150,p=150,f=2300,v=(Q,J)=>{let Y=Math.abs(Q);return Math.sign(Q)*(Y<.72?Y/.72*J:J+(f-J)*Math.pow((Y-.72)/.28,2.1))},_=(Q,J)=>{let Y=t.amplitud,at=pr(Q*.0075+a,J*.0075+o),Z=pr(Q*.0021+o,J*.0021+a,3),st=Math.hypot((Q-h)/A,(J-m)/x),yt=_n(1.05,3.2,st);if(e==="costa"){let rt=Z*2.2-.62-.22*st*st;return mr(-9,5+Y*at,_n(-.1,.42,rt))-yt*6}return e==="valle"?-5+Y*(at*1.5-.3)+yt*120*Math.pow(Z+.12,1.6)*1.5:e==="noche"?-5+Y*at*.5:-5+Y*(at-.2)+yt*40*_n(.45,.8,Z)+12*_n(.6,.72,Z)*(1-yt)},w=[];for(let Q=0;Q<r;Q+=4){let J=s[Q];(!J.loop||J.up[1]>.4&&J.p[1]<n.y0+60)&&w.push(J.p[0],J.p[2],J.p[1]-2.4-Math.abs(J.r[1])*11-(J.gap||J.malla?3.5:0))}let C=(Q,J)=>{let Y=1e9,at=1e9;for(let Z=0;Z<w.length;Z+=3){let st=w[Z]-Q,yt=w[Z+1]-J,rt=st*st+yt*yt;if(rt>9e4)continue;let Nt=Math.sqrt(rt),Ft=w[Z+2]+Math.max(0,Nt-19)*.55;Ft<Y&&(Y=Ft),Nt<at&&(at=Nt)}return[Y,at]},y=new Float32Array((p+1)*(p+1)),g=new Float32Array(y.length),M=new Float32Array(p+1),T=new Float32Array(p+1);for(let Q=0;Q<=p;Q++)M[Q]=h+v(Q/p*2-1,A),T[Q]=m+v(Q/p*2-1,x);for(let Q=0;Q<=p;Q++)for(let J=0;J<=p;J++){let Y=Q*(p+1)+J,at=M[J],Z=T[Q],st=_(at,Z),[yt,rt]=C(at,Z);if(rt<300){let Nt=e==="costa"&&st<-3||e==="noche"?0:10*_n(70,14,rt);st=Math.min(yt,st+Nt)}y[Y]=st,g[Y]=rt}let B=(Q,J)=>{let Y=0,at=p;for(;at-Y>1;){let Z=Y+at>>1;Q[Z]>J?at=Z:Y=Z}return Y},D=Q=>(J,Y)=>{let at=B(M,J),Z=B(T,Y),st=Mu((J-M[at])/(M[at+1]-M[at])),yt=Mu((Y-T[Z])/(T[Z+1]-T[Z])),rt=Z*(p+1)+at;return mr(mr(Q[rt],Q[rt+1],st),mr(Q[rt+p+1],Q[rt+p+2],st),yt)},U=D(y),b=D(g),I=new ge,N=new Float32Array(y.length*3),F=new Float32Array(y.length*3),P=t.suelo.map(Q=>new _t(Q)),k=new _t,L=new _t,V=new _t(4160056),tt=[];for(let Q=0;Q<=p;Q++)for(let J=0;J<=p;J++){let Y=Q*(p+1)+J;N.set([M[J],y[Y],T[Q]],Y*3)}for(let Q=0;Q<p;Q++)for(let J=0;J<p;J++){let Y=Q*(p+1)+J;(J+Q)%2?tt.push(Y,Y+p+1,Y+1,Y+1,Y+p+1,Y+p+2):tt.push(Y,Y+p+1,Y+p+2,Y,Y+p+2,Y+1)}I.setAttribute("position",new de(N,3)),I.setIndex(new de(new Uint32Array(tt),1)),I.computeVertexNormals();let it=I.attributes.normal;for(let Q=0;Q<y.length;Q++){let J=N[Q*3],Y=N[Q*3+1],at=N[Q*3+2],Z=pr(J*.02+5,at*.02+3,3),st=1-it.getY(Q);k.copy(P[0]).lerp(P[1],_n(.35,.62,Z)),e==="costa"?(k.lerp(L.copy(P[2]).lerp(V,_n(.42,.66,pr(J*.011+40,at*.011,3))),_n(1.2,4.5,Y)*_n(.25,.5,Z+.15)),Y<-2.2&&k.lerp(new _t(8370600),_n(-2.2,-7,Y))):k.lerp(P[2],e==="valle"?_n(.16,.36,st):_n(.1,.34,st)),e==="valle"&&(k.lerp(new _t(3959349),_n(.5,.7,pr(J*.006+9,at*.006,3))*.7),Y>60&&k.lerp(new _t(9080716),_n(60,110,Y)));let yt=_n(34,12,g[Q]);e!=="costa"&&k.lerp(new _t(e==="desierto"?11561540:e==="valle"?10127970:3816776),yt*.45),F.set([k.r,k.g,k.b],Q*3)}I.setAttribute("color",new de(F,3)),I.setAttribute("uv",new de(new Float32Array(y.length*2),2));let Mt=new le(I,ve({col:!0,map:Fe("suelo",aw),mapaMundo:1/26,pinta:"b.rgb*=.55+.62*texture2D(uMap,vW.xz*.0061+.37).g;b.rgb*=1.34;"}));return Mt.frustumCulled=!1,Mt.castShadow=!0,Mt.renderOrder=5,{malla:Mt,alto:U,lejos:b,cx:h,cz:m,rx:A,rz:x}}var Aa=(n,t,e)=>Math.sin(n*2.1+e*1.3)*.5+Math.sin(e*3.7-t*2.2)*.3+Math.sin(n*5.3+t*4.1)*.2;function I0(n,t){let e=new Bn(t?.86:.7,1,1,30,11),i=[9057568,12145197,13988671,10240295,15112796,12738618].map(a=>new _t(a)),s=e.attributes.position,r=new Float32Array(s.count*3);for(let a=0;a<s.count;a++){let o=s.getX(a),l=s.getY(a),c=s.getZ(a),u=Math.atan2(c,o),d=l+.5,h=Math.hypot(o,c),m=1+.17*Aa(Math.cos(u)*2+n,d*1.2,Math.sin(u)*2)+.06*Aa(Math.cos(u)*8,d*6+n,Math.sin(u)*8)+(.055*(Math.floor(d*5+.3)%2)-.02)+.24*Math.pow(1-d,4);h>.01&&(o*=m,c*=m),s.setXYZ(a,o,d+(h<.5?.02:0)+.02*Aa(o*3,n,c*3),c);let A=i[Math.floor((d*8+n*3+.35*Aa(u,d*3,n))%6+6)%6];r.set([A.r,A.g,A.b],a*3)}return e.setAttribute("color",new de(r,3)),e.computeVertexNormals(),e}var Pd=n=>Fs(ga(1,1),(t,e,i)=>{let s=.78+.3*Aa(t*1.3+n,e*1.5,i*1.3-n);return[t*s*1.15,e*s*.8,i*s]}),Dn={cactus(){let n=new ce,t=5212741,e=(i,s,r,a,o,l={})=>n.mete(Fs(new $a(a,o,3,8),(c,u,d)=>[c,u,d]),Et(i,s,r,l.x||0,0,l.z||0),l.c||t);return e(0,2.1,0,.36,3.6),e(.75,1.9,0,.23,.5,{z:1.57}),e(1.12,2.7,0,.23,1.3),e(-.66,2.5,0,.21,.4,{z:1.57}),e(-.98,3.15,0,.21,1),n.geo()},matojo(){return xu(Fs(ga(.8,1),(n,t,e)=>{let i=.8+.5*Eo(n*9+e,t*7);return[n*i*1.2,Math.max(-.2,t*i*.75),e*i*1.2]}),(n,t)=>t>.2?10521164:7232052)},pino(){let n=new ce;return n.mete(ei(.16,.3,2.4,6),Et(0,1,0),5913894),[[2.3,3.4,2.7,2842164],[1.85,3,4.4,3436604],[1.35,2.6,6,4162118],[.8,1.9,7.5,5018704]].forEach(([t,e,i,s],r)=>n.mete(Fs(_o(t,e,9),(a,o,l)=>{let c=Math.atan2(l,a),u=o<0?1+.13*Math.sin(c*5+r*2):1;return[a*u,o-(o<0?.22*Math.sin(c*5+r*2):0),l*u]}),Et(0,i,0),s)),n.geo()},arbol(n=6265400,t=8238404){let e=new ce;e.mete(ei(.2,.38,3.2,6),Et(0,1.5,0),5980208);let i=(s,r,a,o,l)=>e.mete(Fs(ga(o,1),(c,u,d)=>{let h=.86+.26*Aa(c*1.1+s,u*1.1,d*1.1+a);return[c*h,u*h*.9,d*h]}),Et(s,r,a),l);return i(0,4.5,0,2,n),i(1.2,3.9,.5,1.35,n),i(-1.05,4.2,-.6,1.4,t),i(.2,5.9,-.2,1.35,t),e.geo()},palmera(){let n=new ce,t=s=>.055*s*s;for(let s=0;s<6;s++){let r=s*1.25;n.mete(ei(.17-s*.008,.22-s*.01,1.42,7),Et(t(r+.6),r+.62,0,0,0,-.11*(r+.6)),s%2?9400138:10715994)}let e=t(7.5),i=7.45;for(let s=0;s<9;s++){let r=s/9*6.283,a=.9+.35*(s%3),o=new an(3.7,1,6,2);o.translate(1.85,0,0),Fs(o,(l,c,u)=>{let d=l/3.7;return[l*(1-.16*d*a),.75*Math.sin(d*2.2)*.9-a*2*d*d-Math.abs(c)*.55,c*(1-Math.pow(Math.abs(d-.42)*1.6,2))*1.05]}),n.mete(o,Et(e,i,0,0,r,0),s%2?5085758:6729802)}for(let s=0;s<4;s++)n.mete(ga(.19,0),Et(e+.25*Math.cos(s*1.6),i-.2,.25*Math.sin(s*1.6)),7162410);return n.geo()},sombrilla(){let n=new ce;n.mete(ei(.05,.05,2.6,5),Et(0,1.3,0),15921906);for(let t=0;t<8;t++)n.mete(new nr(1.5,.65,1,1,!0,t*Math.PI/4,Math.PI/4),Et(0,2.6,0),t%2?16777215:16730684);return n.mete(xe(.75,.12,1.9),Et(1.3,.3,0),2795224),n.mete(xe(.75,.12,.7),Et(1.3,.55,-1.1,.7),2795224),n.geo()},barco(){let n=new ce;n.mete(Fs(xe(2.4,1.3,7.5).toNonIndexed(),(e,i,s)=>{let r=Mu((s+1)/4.7);return[e*(1-r*.92)*(i<0?.72:1),i+(r>.5?.35*r:0),s]}),Et(0,.5,0),16448250),n.mete(xe(1.6,.9,2.2),Et(0,1.5,-1),14174511),n.mete(ei(.07,.09,8.5,6),Et(0,5,.6),9071176);let t=new ge;return t.setAttribute("position",new ue([.05,1.8,.4,.05,8.8,.5,.8,2,-3.4,-.05,1.9,.9,-.05,7.6,.7,-.6,1.9,3.4],3)),t.setIndex([0,1,2,2,1,0,3,4,5,5,4,3]),t.computeVertexNormals(),n.mete(t,Et(0,0,0),16774370),n.geo()},fardo(){return xu(new Bn(1.05,1.05,1.5,14).rotateZ(Math.PI/2).translate(0,1,0),n=>Math.abs(n)>.7?13081157:14727516)},farola(){let n=new ce;return n.mete(ei(.09,.16,9.5,7),Et(0,4.75,0),4014930),n.mete(xe(2.6,.16,.22),Et(1.1,9.4,0,0,0,.1),4014930),n.geo()},granero(){let n=new ce;n.mete(xe(10,6,14),Et(0,3,0),10697260);for(let e of[-1,1])n.mete(xe(6.6,.4,15),Et(e*2.7,7.6,0,0,0,-e*.62),4869975);let t=new ge;return t.setAttribute("position",new ue([-5,6,7,5,6,7,0,9.6,7,5,6,-7,-5,6,-7,0,9.6,-7],3)),t.setIndex([0,1,2,3,4,5]),t.computeVertexNormals(),n.mete(t,Et(0,0,0),10697260),n.mete(xe(3.6,4.2,.2),Et(0,2.1,7.05),15789280),n.mete(ei(2,2,11,12),Et(8.6,5.5,-2),13225170),n.mete(ga(2.05,2),Et(8.6,11,-2),12106948),n.geo()},faro(){let n=new ce;for(let t=0;t<6;t++)n.mete(ei(3.4-(t+1)*.27,3.4-t*.27,4,18),Et(0,2+t*4,0),t%2?15220783:16448250);return n.mete(ei(2.6,2.6,.5,18,!1),Et(0,24.2,0),2765122),n.mete(ei(1.3,1.3,2.4,12),Et(0,25.6,0),16773808),n.mete(_o(1.9,1.6,14),Et(0,27.6,0),15220783),n.geo()}},ow=[16727406,16761856,1692671,9240366,11561983];function lw(){let n=new ce,t=16;for(let i=0;i<t;i++)n.mete(new eo(10,2,14,i/t*6.2832,6.2832/t),Et(0,0,0,0,0,0,1,1.12,1),i%4<2?16777215:12567762);let e=new ce;e.mete(n.geo(),Et(0,0,0)),e.mete(_o(4.6,5.5,14),Et(0,-11.4,0,Math.PI),15132910),e.mete(xe(3,2.4,3),Et(0,-17,0),8015660);for(let i of[-1,1])for(let s of[-1,1])e.mete(ei(.06,.06,4.5,4),Et(i*1.3,-14.2,s*1.3),3811868);return e.geo()}function L0(n,t,e,i,s){let r=new fn,{alto:a,lejos:o,cx:l,cz:c,rx:u,rz:d}=s,h=(i*7919+131)%2147483647||7,m=()=>(h=h*16807%2147483647)/2147483647,A=(C,y)=>C+m()*(y-C),x=(C,y,g={})=>{let M=[];for(let T=0;T<C*14&&M.length<C;T++){let B=g.lejos||1,D=l+(m()*2-1)*u*B,U=c+(m()*2-1)*d*B,b=o(D,U);if(b<y||g.max&&b>g.max)continue;let I=a(D,U);g.min!==void 0&&I<g.min||g.tope!==void 0&&I>g.tope||g.si&&!g.si(D,U)||M.push([D,I,U,b])}return M},p=(C,y=.5,g=0)=>(M,T)=>pr(M*C+g,T*C-g,3)>y,f=(C,y,g,M={})=>{let T=vi(C,y,g,!1);return T.castShadow=M.sombra!==!1,T.renderOrder=M.orden??1,r.add(T),T},v=(C={})=>ve({col:!0,...C}),_=(C,y,g,M={})=>C.map(([T,B,D])=>{let U=A(y,g);return{m:Et(T,B-(M.hunde||.1)*U,D,M.vuelca?A(-.4,.4):0,m()*6.28,M.vuelca?A(-.4,.4):0,U,U*A(M.y0||.9,M.y1||1.1),U),c:M.tono?new _t().setHSL(0,0,1).multiplyScalar(A(.72,1.12)):void 0}}),w=()=>new _t(1,1,1).multiplyScalar(A(.74,1.14));if(e==="desierto"){let C=v({plano:!0}),y=[0,1,2,3,4].map(T=>Fe("mesa"+T,()=>I0(T*1.7+.4,T>2))),g=[[],[],[],[],[]],M=[];for(let[T,B,D,U]of x(60,34,{lejos:1.25})){let b=Math.min(A(13,46),(U-17)/1.35),I=A(18,70)*(.6+b/60);b<9||M.some(N=>Math.hypot(N[0]-T,N[1]-D)<N[2]+b*.7)||(M.push([T,D,b]),g[Math.floor(m()*5)].push({m:Et(T,B-3,D,0,m()*6.28,0,b,I,b),c:w()}))}for(let T=0;T<40;T++){let B=T/40*6.283+m()*.1,D=A(780,1700),U=l+Math.cos(B)*(D+u*.4),b=c+Math.sin(B)*(D+d*.4),I=A(70,210);g[T%5].push({m:Et(U,a(U,b)-6,b,0,m()*6.28,0,I,A(90,240),I),c:w()})}y.forEach((T,B)=>f(T,C,g[B])),f(Fe("roca",()=>Pd(1)),ve({plano:!0,color:11096879}),_(x(420,15.5,{}),.4,2.6,{hunde:.15,vuelca:1,tono:1})),f(Fe("cactus",Dn.cactus),v(),_(x(190,17,{max:170}),.8,1.7,{tono:1})),f(Fe("matojo",Dn.matojo),v({plano:!0}),_(x(700,14.5,{max:120}),.5,1.5,{tono:1}))}else if(e==="valle"){let C={viento:1.5};f(Fe("pino",Dn.pino),v(C),_(x(900,17,{si:p(.007,.46),lejos:1.2}),.9,2.1,{tono:1,y1:1.3})),f(Fe("arbol",()=>Dn.arbol()),v(C),_(x(240,18,{si:p(.009,.42,30)}),.9,1.7,{tono:1})),f(Fe("arbol2",()=>Dn.arbol(14251819,15770938)),v(C),_(x(150,18,{si:p(.011,.46,70)}),.9,1.6,{tono:1})),f(Fe("roca",()=>Pd(1)),ve({plano:!0,color:9278092}),_(x(190,16,{}),.5,2.6,{hunde:.2,vuelca:1,tono:1})),f(Fe("fardo",Dn.fardo),v(),_(x(70,17,{max:90,si:(y,g)=>pr(y*.012,g*.012,2)<.42}),.9,1.2)),f(Fe("granero",Dn.granero),v(),_(x(6,34,{max:150}),.9,1.2,{hunde:1})),f(Fe("pinoL",()=>{let y=new ce;return y.mete(_o(2.4,8,5),Et(0,4,0),3105336),y.geo()}),v(),_(x(900,200,{lejos:3.4,si:p(.004,.46)}),1.6,3.2,{tono:1}),{sombra:!1})}else if(e==="costa"){let C=new le(new an(5200,5200).rotateX(-Math.PI/2),ve({agua:!0,color:1019816,brillo:[220,2.4,.95],transparente:!1,pinta:"float ho=clamp(length(vW.xz-cameraPosition.xz)*.0012,0.,1.);b.rgb=mix(vec3(.05,.52,.54),vec3(.01,.17,.34),ho);"}));C.position.set(l,t.agua,c),C.frustumCulled=!1,C.renderOrder=6,r.add(C),f(Fe("palmera",Dn.palmera),v({doble:!0,viento:3}),_(x(560,16.5,{min:-1.6,si:p(.013,.38)}),.85,1.5,{tono:1,y1:1.25})),f(Fe("roca",()=>Pd(1)),ve({plano:!0,color:12167052}),_(x(230,16,{min:-7}),.6,3.4,{hunde:.3,vuelca:1,tono:1})),f(Fe("sombrilla",Dn.sombrilla),v({doble:!0}),_(x(80,17,{min:-2.6,tope:1.2,max:160}),.95,1.15)),f(Fe("matojo",Dn.matojo),ve({plano:!0,color:6270537}),_(x(760,15,{min:1,max:190}),.6,2.1,{tono:1}));let y=x(26,60,{tope:-6,lejos:1.5}).map(T=>[T[0],t.agua,T[2]]);f(Fe("barco",Dn.barco),v({doble:!0}),_(y,1,2.1,{hunde:.2}),{sombra:!1});let g=x(1,46,{min:-4,tope:3});f(Fe("faro",Dn.faro),v(),_(g,1.1,1.3));let M=[];for(let T=0;T<16;T++){let B=m()*6.283,D=A(900,1900);M.push({m:Et(l+Math.cos(B)*D,t.agua-4,c+Math.sin(B)*D,0,m()*6,0,A(60,190),A(26,90),A(60,150)),c:w()})}f(Fe("isla",()=>xu(I0(2.2,!1),(T,B)=>B<.12?15325614:B<.5?6265424:4161349)),v({plano:!0}),M,{sombra:!1})}else{let C=Fe("edificio",()=>{let T=xe(1,1,1);return T.translate(0,.5,0),T}),y=ve({ventanas:!0,plano:!0,color:2304572,pinta:"b.rgb*=1.;"}),g=[],M=(T,B,D,U)=>g.push({m:Et(T,a(T,B)-2,B,0,Math.round(m()*3)*.3,0,D,U,D*A(.7,1.3)),c:new _t(A(.5,1.2),A(.5,1.2),A(.6,1.4))});for(let[T,,B,D]of x(120,46,{lejos:1.15})){let U=Math.min(A(14,30),D-28);U>9&&M(T,B,U,A(16,95)*(D>120?1.4:.8))}for(let T=0;T<150;T++){let B=m()*6.283,D=A(620,1500);M(l+Math.cos(B)*(D+u*.3),c+Math.sin(B)*(D+d*.3),A(30,70),A(60,260))}y.vertexShader=y.vertexShader.replace("vW=p;","vW=p;{vec3 a=abs(normal);vec3 e=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz))*position;vU=vec2(a.x>.5?e.z:e.x,e.y)/vec2(3.,3.6);}").replace("vC=c;vU=uv;","vC=c;"),f(C,y,g),f(Fe("arbol3",()=>Dn.arbol(3103292,3960904)),v({viento:2}),_(x(190,18,{max:90}),.8,1.5,{tono:1}))}{let C=[],y=10.5,g=[];for(let M=null,T=70,B=0;T<n.meta;T+=t.faros?46:92,B++){if(M=Rn(n,T),M.gap||M.loop||M.malla||M.up[1]<.95)continue;let D=B%2?1:-1;if(as(n,M.p[0]+M.r[0]*D*(y+1.5),M.p[2]+M.r[2]*D*(y+1.5),M.p[1]-1,M.p[1]+10,T))continue;let U=ls(M).multiply(Et(D*(y+2.2),-.6,0,0,D>0?Math.PI:0));C.push({m:U,o:[M.p[0],M.p[1],M.p[2],M.s+30]}),g.push(new H(2.2,9.2,0).applyMatrix4(U))}{let M=vi(Dn.farola(),v({obra:!0,brillo:[30,.4,.3]}),C,!0);M.castShadow=!0,M.renderOrder=1,r.add(M)}if(t.faros){let M=new an(1,1),T=Fe("halo",()=>kn(128,128,(I,N,F)=>{let P=I.createRadialGradient(64,64,0,64,64,64);P.addColorStop(0,"rgba(255,255,255,1)"),P.addColorStop(.12,"rgba(255,240,210,.55)"),P.addColorStop(.4,"rgba(255,220,170,.12)"),P.addColorStop(1,"rgba(0,0,0,0)"),I.fillStyle=P,I.fillRect(0,0,N,F)},{rep:!1})),B=ve({map:T,solo:!0,emite:1.5,transparente:!0,suma:!0,color:16768168,pinta:"b.rgb*=step(9e8,uObra);"});B.vertexShader=B.vertexShader.replace("gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);","{vec4 c4=viewMatrix*vec4(instanceMatrix[3].xyz,1.);c4.xy+=position.xy*length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*c4;}"),f(M,B,g.map(I=>({m:Et(I.x,I.y,I.z,0,0,0,7)})),{sombra:!1,orden:45});let D=new an(1,1).rotateX(-Math.PI/2),U=ve({map:T,solo:!0,emite:.34,transparente:!0,suma:!0,color:16767392,encima:6,pinta:"b.rgb*=step(9e8,uObra);"}),b=[];for(let I=70,N=0;I<n.meta;I+=46,N++){let F=Rn(n,I),P=N%2?1:-1;F.gap||F.loop||F.malla||F.up[1]<.95||as(n,F.p[0]+F.r[0]*P*(y+1.5),F.p[2]+F.r[2]*P*(y+1.5),F.p[1]-1,F.p[1]+10,I)||b.push({m:ls(F).multiply(Et((N%2?1:-1)*6.5,.06,0,0,0,0,21,1,26))})}f(D,U,b,{sombra:!1,orden:7})}}{let C=[];if(e!=="noche")for(let y=0;y<8;y++)C.push({m:Et(l+A(-1,1)*u*1.2,A(70,170),c+A(-1,1)*d*1.2,0,m()*6,0,A(.8,1.6)),c:new _t(ow[y%5])});f(Fe("globo",lw),v(),C,{sombra:!1})}{let C=new ce,y=new ce,g=(D,U,b)=>{let I=Rn(n,D);if(I.gap||I.loop||I.up[1]<.93)return;let N=[I.p[0],I.p[1],I.p[2],I.s+20],F=ls(I).multiply(Et(U*(10.5+5.5),0,0,0,U>0?Math.PI/2:-Math.PI/2)),P=new H(0,0,9).applyMatrix4(F),k=a(P.x,P.z)-I.p[1];for(let V=-.5;V<=.5;V+=.125)for(let tt of[0,6,12])if(P.set(V*b,0,tt).applyMatrix4(F),as(n,P.x,P.z,I.p[1]+Math.min(0,k),I.p[1]+12.5,D,10.5+3.5,b/2+14))return;let L=(V,tt,it)=>C.mete(V,F.clone().multiply(tt),it,N);for(let V=0;V<6;V++){L(xe(b,.9,1.9),Et(0,.1+V*.95,V*1.7),V%2?10134453:8621214);let tt=new an(b-1,1.5),it=tt.attributes.uv;for(let Mt=0;Mt<it.count;Mt++)it.setXY(Mt,it.getX(Mt)*Math.round((b-1)/.66)+V*13+D,it.getY(Mt)+V);y.mete(tt,F.clone().multiply(Et(0,1.28+V*.95,V*1.7+.1,0,Math.PI)),16777215,N)}L(xe(b+.6,.35,7.5),Et(0,11.2,6.4,-.12),t.chapa[1]);for(let V of[-1,0,1])L(xe(.4,12-k*.5,.4),Et(V*b*.47,5.6+k*.25,10.2),5002082);k<-2&&L(xe(b,-k,.5),Et(0,k/2,.2),6054771),L(xe(b,.9,.16),Et(0,.85,-1.1),t.borde[0])};for(let D of[-1,1])g(n.s0+26,D,46),n.abierta&&(g(n.meta-26,D,46),g(n.meta+34,D,46));let M=-300;for(let D of n.pts)if((D.gap||D.loop)&&D.s-M>260){M=D.s;for(let U of[-1,1])g(D.s-62,U,38)}let T=new le(C.geo(),v({obra:!0,brillo:[30,.3,.2]})),B=new le(y.geo(),ve({obra:!0,gente:!0,doble:!0}));T.frustumCulled=B.frustumCulled=!1,T.castShadow=!0,r.add(T,B)}return{grupo:r,suelta(){r.traverse(C=>{C.isMesh&&(Object.values(R0).includes(C.geometry)||C.geometry.dispose(),C.material.dispose(),C.dispose?.())})}}}var yu=H,cw="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",wu=(n,t,e={})=>new Ie({vertexShader:cw,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...e}),Bo=[{dpr:1,ms:0,som:2048,brillo:0,taps:0,af:2},{dpr:1.25,ms:2,som:2048,brillo:1,taps:4,af:4},{dpr:1.5,ms:4,som:4096,brillo:1,taps:6,af:6},{dpr:2,ms:4,som:4096,brillo:1,taps:10,af:16}],Cu=class{constructor(t,e){let i=this.r=new su({canvas:t,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});this.gl=i.getContext(),i.toneMapping=Zn,i.shadowMap.enabled=!0,i.shadowMap.type=sr,i.info.autoReset=!1,i.sortObjects=!0,this.es=new Di,this.es.matrixWorldAutoUpdate=!0,this.sol=new io(16777215,3),this.sol.castShadow=!0,this.sol.shadow.autoUpdate=!1,this.es.add(this.sol,this.sol.target),this.cielo=new pu(i,768),this.es.add(this.cielo.malla),this.somCoche=new mu(i,e),this.fmt=this.formato(),this.q=new Di;let s=new ge;s.setAttribute("position",new ue([-1,-1,0,3,-1,0,-1,3,0],3)),this.tri=new le(s),this.tri.frustumCulled=!1,this.q.add(this.tri),this.qc=new ns,this.escala=1,this.nivel=-1,this.w=this.h=1,this.bl=[];let r=()=>({value:null}),a=()=>({value:new Wt});this.mPre=wu(`uniform sampler2D t;uniform vec2 px,k;varying vec2 v;vec3 s(vec2 o){return min(texture2D(t,min(v*k+o*px,k-px)).rgb,vec3(24.));}
      void main(){vec3 a=s(vec2(-1.,-1.)),b=s(vec2(1.,-1.)),c=s(vec2(-1.,1.)),d=s(vec2(1.,1.));vec4 w=1./(1.+vec4(max(a.r,max(a.g,a.b)),max(b.r,max(b.g,b.b)),max(c.r,max(c.g,c.b)),max(d.r,max(d.g,d.b))));vec3 e=(a*w.x+b*w.y+c*w.z+d*w.w)/(w.x+w.y+w.z+w.w);float m=max(e.r,max(e.g,e.b)),sa=1.-min(e.r,min(e.g,e.b))/max(m,.001);gl_FragColor=vec4(e*smoothstep(.95,2.1,m)*mix(.16,1.,smoothstep(.12,.6,sa))+e*smoothstep(5.,9.,m)*.6,1.);}`,{t:r(),px:a(),k:a()}),this.mBaja=wu("uniform sampler2D t;uniform vec2 px;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c*.125,1.);}",{t:r(),px:a()}),this.mSube=wu("uniform sampler2D t;uniform vec2 px;uniform float f;varying vec2 v;void main(){vec3 c=texture2D(t,v+vec2(-px.x*2.,0.)).rgb+texture2D(t,v+vec2(px.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,px.y*2.)).rgb+texture2D(t,v-vec2(0.,px.y*2.)).rgb+(texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb)*2.;gl_FragColor=vec4(c*.08333*f,1.);}",{t:r(),px:a(),f:{value:1}},{blending:gi,transparent:!0}),this.fin={t:r(),b:r(),px:a(),k:a(),ct:{value:new Wt(.5,.47)},vel:{value:0},turbo:{value:0},tm:{value:0},expo:{value:1},brillo:{value:.55},nit:{value:0},asp:{value:1},velo:{value:0},golpe:{value:0}},this.mFins=Bo.map(o=>wu(`uniform sampler2D t,b;uniform vec2 px,k,ct;uniform float vel,turbo,tm,expo,brillo,nit,asp,velo,golpe;varying vec2 v;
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
      c=mix(c,vec3(1.),golpe);c*=1.-velo;gl_FragColor=vec4(c+(ru-.5)/255.,1.);}`,this.fin,{defines:{TAPS:o.taps,...o.brillo?{BRILLO:1}:{}}})),this.reloj=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.pend=[],this.gpu=0}formato(){let t=this.r,e=this.gl;for(let i of[{format:oo,type:ao},{format:Hn,type:bn}])try{for(;e.getError(););let s=new We(8,8,{...i,samples:4,depthBuffer:!0});t.setRenderTarget(s);let r=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&!e.getError();if(t.setRenderTarget(null),s.dispose(),r)return i}catch{t.setRenderTarget(null)}return{}}calidad(t,e){if(t!==this.nivel){this.nivel=t;let i=Bo[t];Ht.uTaps.value=t>1?1:0,E0(i.af,this.r),this.mFin=this.mFins[t],this.tam()}e||this.alDia()}alDia(){let t=Bo[this.nivel],e=this.sol.shadow;e.mapSize.x!==t.som&&(e.mapSize.set(t.som,t.som),e.map?.dispose(),e.map=null,this.sombra())}tam(){let t=innerWidth,e=innerHeight,i=Bo[Math.max(0,this.nivel)],s=Math.min(devicePixelRatio||1,i.dpr);s=Math.min(s,Math.sqrt([16e5,24e5,38e5,84e5][Math.max(0,this.nivel)]/(t*e)));let r=Math.max(2,Math.round(t*s)),a=Math.max(2,Math.round(e*s));this.r.setPixelRatio(1),this.r.setSize(r,a,!1);let o=this.r.domElement.style;o.width=t+"px",o.height=e+"px",this.w=r,this.h=a,this.rt?.dispose();for(let c of this.bl)c.dispose();let l={...this.fmt,minFilter:He,magFilter:He,generateMipmaps:!1};if(this.rt=new We(r,a,{...l,samples:i.ms,depthBuffer:!0,stencilBuffer:!1}),this.bl=[],i.brillo)for(let c=0,u=r>>2,d=a>>2;c<5&&u>4&&d>4;c++,u>>=1,d>>=1)this.bl.push(new We(u,d,{...l,depthBuffer:!1}));this.aspecto=t/e}async pon(t,e,i=1,s){let r=ma[e],a=this.turno=(this.turno||0)+1,o=async()=>(await s?.(),this.turno===a),l=D0(t,r,e,i);if(!await o())return l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let c=T0(t,r,l.alto);if(!await o())return c.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let u=L0(t,r,e,i,l);if(!await o())return c.suelta(),u.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;this.quita(),this.mapa={tr:t,T:r,tema:e,terr:l,pista:c,deco:u},this.es.add(c.grupo,u.grupo,l.malla);for(let d of[c.grupo,u.grupo])d.traverse(h=>{h.matrixAutoUpdate=!1});if(l.malla.matrixAutoUpdate=!1,this.tema!==e){this.tema=e;let d=(h,m)=>h.value.setRGB(...m);Ht.uSol.value.set(...r.sol).normalize(),d(Ht.uLuz,r.luz),d(Ht.uAlto,r.alto),d(Ht.uBajo,r.bajo),d(Ht.uNiebla,r.niebla),d(Ht.uNieblaSol,r.nieblaSol),d(Ht.uCenit,r.cenit),d(Ht.uHoriz,r.horiz),Ht.uNieblaK.value=r.nieblaK,this.fin.expo.value=r.expo,Ht.uFaro.value=r.faros?3.2:0,this.cielo.pon(r),Ht.uCieloK.value=r.faros?1.8:1,Ht.uPiso.value.set(r.asfalto).multiplyScalar(r.faros?.55:1.35)}return this.encaja(t),this.sombra(),!0}quita(){let t=this.mapa;t&&(this.es.remove(t.pista.grupo,t.deco.grupo,t.terr.malla),t.pista.suelta(),t.deco.suelta(),t.terr.malla.geometry.dispose(),t.terr.malla.material.dispose(),this.mapa=null)}encaja(t){let e=Ht.uSol.value,i=new yu().crossVectors(new yu(0,1,0),e).normalize(),s=new yu().crossVectors(e,i),r=[1e9,-1e9,1e9,-1e9,1e9,-1e9],a=new yu;for(let h=0;h<t.N;h+=6)a.set(...t.pts[h].p),[a.dot(i),a.dot(s),a.dot(e)].forEach((m,A)=>{r[A*2]=Math.min(r[A*2],m),r[A*2+1]=Math.max(r[A*2+1],m)});let o=34,l=i.clone().multiplyScalar((r[0]+r[1])/2).addScaledVector(s,(r[2]+r[3])/2).addScaledVector(e,r[5]),c=this.sol.shadow.camera,u=(r[1]-r[0])/2+o,d=(r[3]-r[2])/2+o;c.left=-u,c.right=u,c.top=d,c.bottom=-d,c.near=1,c.far=260+r[5]-r[4]+160,this.sol.position.copy(l).addScaledVector(e,260),this.sol.target.position.copy(l),c.updateProjectionMatrix(),this.sol.updateMatrixWorld(),this.sol.target.updateMatrixWorld()}sombra(){this.pideSombra=1}pintaSombra(t){if(this.pideSombra=0,!this.mapa)return;let e=this.r,i=Ht.uSombraK.value,s=Ht.uObra.value,r=[];Ht.uSombraK.value=0,Ht.uObra.value=1e9,this.sol.shadow.needsUpdate=!0,e.shadowMap.needsUpdate=!0,this.es.traverse(l=>{l.visible||(r.push(l),l.visible=!0)});let a=this.rt;if(a.viewport.set(0,0,4,4),a.scissor.set(0,0,4,4),a.scissorTest=!0,e.setRenderTarget(a),e.render(this.es,t),!this.probados){this.probados=1;for(let l of this.mFins)this.pasa(l,null)}e.setRenderTarget(null);for(let l of r)l.visible=!1;let o=this.sol.shadow;Ht.uSombra.value=o.map.depthTexture,Ht.uMSombra.value=o.matrix,Ht.uTexel.value=1/o.mapSize.x,Ht.uSombraK.value=i,Ht.uObra.value=s}async calienta(t){let e=this.r;try{e.setRenderTarget(this.rt);let i=e.compileAsync(this.es,t);e.setRenderTarget(null),await Promise.race([i,new Promise(s=>setTimeout(s,3e3))])}catch{e.setRenderTarget(null)}}pasa(t,e){let i=this.r;this.tri.material=t,i.setRenderTarget(e),i.render(this.q,this.qc)}dibuja(t,e){let i=this.r,s=this.gl,r=Bo[this.nivel];i.info.reset(),this.pideSombra&&this.pintaSombra(t),Ht.uT.value=e.t%1e3;let a=null;this.reloj&&!this.mide&&(this.recoge(),this.pend.length<4&&(a=s.createQuery(),s.beginQuery(this.reloj.TIME_ELAPSED_EXT,a))),e.coche&&this.somCoche.pinta(e.coche.position,e.coche.quaternion);let o=Math.max(2,Math.round(this.w*this.escala)),l=Math.max(2,Math.round(this.h*this.escala)),c=this.rt;c.viewport.set(0,0,o,l),c.scissor.set(0,0,o,l),c.scissorTest=!0,i.setRenderTarget(c),i.render(this.es,t);let u=this.fin,d=this.bl;if(u.k.value.set(o/this.w,l/this.h),u.px.value.set(1/this.w,1/this.h),d.length){let h=this.mPre.uniforms;h.t.value=c.texture,h.k.value.copy(u.k.value),h.px.value.copy(u.px.value),this.pasa(this.mPre,d[0]);let m=this.mBaja.uniforms,A=this.mSube.uniforms;for(let x=1;x<d.length;x++)m.t.value=d[x-1].texture,m.px.value.set(.5/d[x].width,.5/d[x].height),this.pasa(this.mBaja,d[x]);i.autoClear=!1;for(let x=d.length-1;x>0;x--)A.t.value=d[x].texture,A.px.value.set(.5/d[x].width,.5/d[x].height),A.f.value=.85,this.pasa(this.mSube,d[x-1]);i.autoClear=!0,u.b.value=d[0].texture}u.t.value=c.texture,u.vel.value=e.vel||0,u.turbo.value=e.turbo||0,u.velo.value=e.velo||0,u.golpe.value=e.golpe||0,u.tm.value=e.t%100,u.asp.value=Math.min(1.8,this.aspecto),u.nit.value=this.escala<.97?.16:.09,this.pasa(this.mFin,null),a&&(s.endQuery(this.reloj.TIME_ELAPSED_EXT),this.pend.push(a))}recoge(){let t=this.gl;for(;this.pend.length;){let e=this.pend[0];if(!t.getQueryParameter(e,t.QUERY_RESULT_AVAILABLE))break;if(!t.getParameter(this.reloj.GPU_DISJOINT_EXT)){let i=t.getQueryParameter(e,t.QUERY_RESULT)/1e6;i>0&&i<400&&(this.gpu=this.gpu?this.gpu+(Math.min(i,this.gpu*1.6+1.5)-this.gpu)*.15:Math.min(i,30))}t.deleteQuery(e),this.pend.shift()}}};var ki=()=>new H,Ud=(n,t,e)=>n<t?t:n>e?e:n,bu=(n,t,e)=>n+(t-n)*e,Qn=(n,t)=>1-Math.exp(-n*t),ni=ki(),zn=ki(),ii=ki(),Pe=ki(),_u=ki(),mn=ki(),Us=ki(),Od=ki(),uw=ca(),N0=ca(),F0=[0,0,0],Su=class{constructor(){this.c=new yn(62,1,.4,5200),this.d=new H(0,0,1),this.u=new H(0,1,0),this.p=ki(),this.m=ki(),this.dist=6.3,this.lat=0,this.modo=0,this.fov=0,this.snap=!0,this.sac=0,this.t=0,this.ac=0,this.v0=0}aspecto(t){this.c.aspect=t,this.c.updateProjectionMatrix()}sacude(t){this.sac=Math.max(this.sac,t)}abre(t,e){let i=this.c;this.snap||!e?this.fov=t:this.fov+=(t-this.fov)*Qn(e,5),Math.abs(i.fov-this.fov)>.02&&(i.fov=this.fov,i.updateProjectionMatrix())}lado(t){let e=this.c,i=innerWidth,s=innerHeight,r=e.aspect<1;t?e.setViewOffset(i,s,r?0:-i*.2*t,r?s*.2*t:0,i,s):e.view?.enabled&&e.clearViewOffset()}carrera(t,e,i,s,r,a){let o=this.c,l=o.aspect<1,c=s.q2,u=Math.min(1,s.vel/91),d=s.air?1:0;this.t+=t,Us.set(c.n[0],c.n[1],c.n[2]),t>0&&(this.ac+=((s.vel-this.v0)/t-this.ac)*Qn(t,8),this.v0=s.vel),ni.set(0,0,1).applyQuaternion(i),zn.set(0,1,0).applyQuaternion(i),this.sac=Math.max(0,this.sac-t*2.6);let h=this.sac*this.sac*.22+u*u*.005+a*.016;if(this.modo===1){o.position.copy(e).addScaledVector(zn,.52).addScaledVector(ni,.62),o.up.copy(zn),mn.copy(o.position).addScaledVector(ni,10).addScaledVector(zn,-.35),o.position.addScaledVector(zn,Math.sin(this.t*83)*h*.35),o.lookAt(mn),this.abre((l?84:68)+13*Math.pow(u,1.6)+a*6,t),this.snap=!1,this.d.copy(ni),this.u.copy(zn);return}d?(zn.multiplyScalar(.45),zn.y+=.55,zn.normalize()):zn.copy(Us);let m=s.vel<6?0:d?.85:.78*s.dr;m&&(Od.set(s.v[0],s.v[1],s.v[2]).normalize(),Od.dot(ni)>.2&&ni.lerp(Od,m).normalize()),ii.crossVectors(ni,zn).normalize(),this.snap?(this.d.copy(ni),this.u.copy(zn),this.dist=6.3,this.lat=this.ac=0,this.v0=s.vel):(this.d.lerp(ni,Qn(t,c.loop?16:bu(9,13,u))).normalize(),this.u.lerp(zn,Qn(t,d?2.2:c.loop?14:7)).normalize()),this.dist+=((l?9.6:6.1)+Ud(this.ac*.022,-.55,.8)+a*.9-this.dist)*Qn(t,4),_u.copy(e),d||_u.addScaledVector(Us,-(s.h-.46)*.8),this.lat+=((d?0:Ud(s.giro*s.vel*4e-4,-.025,.025))-this.lat)*Qn(t,4),Pe.copy(_u).addScaledVector(this.d,-this.dist).addScaledVector(this.u,l?3.3:2),Pe.toArray(F0);let A=hr(r,F0,s.i,uw);if(!A.gap&&Math.abs(A.d)<15&&A.h>-6){A.h<1&&(Pe.x+=A.up[0]*(1-A.h),Pe.y+=A.up[1]*(1-A.h),Pe.z+=A.up[2]*(1-A.h));let x=Math.abs(A.d)-(10.5-.5);if(x>0&&A.h<4&&!d){let p=-x*Math.sign(A.d);Pe.x+=A.r[0]*p,Pe.y+=A.r[1]*p,Pe.z+=A.r[2]*p}}Pe.addScaledVector(ii,Math.sin(this.t*71)*h).addScaledVector(this.u,Math.sin(this.t*83+1)*h),o.position.copy(Pe),o.up.copy(this.u).addScaledVector(ii,this.lat),o.lookAt(mn.copy(_u).addScaledVector(this.d,7).addScaledVector(this.u,l?.9:.8)),this.abre((l?70:54)+15*Math.pow(u,1.6)+a*7,t),this.snap=!1}escaparate(t,e,i,s,r){let a=this.c,o=a.aspect<1,l=r*.32+2.4,c=o?9.5:6.4,u=s.q2.n;Us.set(u[0],u[1],u[2]),ni.set(0,0,1).applyQuaternion(i),ii.crossVectors(ni,Us),a.position.copy(e).addScaledVector(ii,Math.sin(l)*c).addScaledVector(ni,Math.cos(l)*c).addScaledVector(Us,1.15+.5*Math.sin(r*.21)),a.up.copy(Us),a.lookAt(mn.copy(e).addScaledVector(Us,.1)),this.snap=!0,this.abre(o?52:40,0),this.snap=!0}dron(t,e,i,s,{alto:r=30,atras:a=62,lado:o=26,mira:l=26,fov:c=58}={}){let u=Rn(e,Math.max(0,i-a),N0),d=Math.sin(s*.35)*o;Pe.set(u.p[0]+u.r[0]*d,Math.max(u.p[1],6)+r,u.p[2]+u.r[2]*d);let h=Rn(e,Math.min(e.length-1,i+l),N0);mn.set(h.p[0],Math.min(h.p[1],40)*.8+4,h.p[2]),this.snap?(this.p.copy(Pe),this.m.copy(mn)):(this.p.lerp(Pe,Qn(t,2.1)),this.m.lerp(mn,Qn(t,3))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?c+22:c,t),this.snap=!1}obra(t,e,i,s){if(!e.lisa){let o=e.N,l=34,c=e.lisa=new Float32Array(o*3);for(let u=0;u<3;u++){let d=0,h=m=>e.pts[m<0?0:m>=o?o-1:m].p[u];for(let m=-l;m<=l;m++)d+=h(m);for(let m=0;m<o;m++)c[m*3+u]=d/(2*l+1),d+=h(m+l+1)-h(m-l)}}this.snap?this.so=i:this.so+=(i-this.so)*Qn(t,3.4);let r=e.lisa,a=(o,l)=>{o=Ud(o/e.length*e.N,0,e.N-1.01);let c=Math.floor(o),u=o-c;return l.set(bu(r[c*3],r[c*3+3],u),bu(r[c*3+1],r[c*3+4],u),bu(r[c*3+2],r[c*3+5],u))};a(this.so-12,Pe),a(this.so+74,mn),ii.copy(mn).sub(Pe),ii.set(-ii.z,0,ii.x),ii.lengthSq()>1&&ii.normalize(),Pe.addScaledVector(ii,Math.sin(s*.5)*20),Pe.y=Math.max(Pe.y,8)+29+5*Math.sin(s*.37),mn.y=mn.y*.85+5,this.snap?(this.p.copy(Pe),this.m.copy(mn)):(this.p.lerp(Pe,Qn(t,6)),this.m.lerp(mn,Qn(t,7))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?82:60,t),this.snap=!1}general(t,e,i){let[s,r,a,o]=e,l=(s+r)/2,c=(a+o)/2,u=Math.max(r-s,o-a)*(this.c.aspect<1?.95:.56)+70,d=i*.1+1;Pe.set(l+Math.cos(d)*u,u*.52+20,c+Math.sin(d)*u),mn.set(l,6,c),this.snap?(this.p.copy(Pe),this.m.copy(mn)):(this.p.lerp(Pe,Qn(t,1.6)),this.m.lerp(mn,Qn(t,1.8))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(56,t),this.snap=!1}},P0=n=>{let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let r of n.pts)t=Math.min(t,r.p[0]),e=Math.max(e,r.p[0]),i=Math.min(i,r.p[2]),s=Math.max(s,r.p[2]);return[t,e,i,s]};var To=(n,t,e)=>n<t?t:n>e?e:n;var Eu=class{constructor(){this.T=1/60,this.ref=1/50,this.h=new Float64Array(60),this.o=new Float64Array(60),this.n=0,this.deuda=0,this.fps=60,this.lentos=this.total=0,this.t=0,this.techo=1,this.techoT=0,this.bien=this.mal=this.holgado=0,this.media0=0,this.rendido=!1}medio(t,e,i){let s=0,r=0;for(let a=0;a<e;a++)t[a]>i*.8&&t[a]<i*1.2&&(s+=t[a],r++);return r>e*.1?s/r:0}suaviza(t){if(!(t>0))return 0;if(t>.12)return this.deuda=0,.05;if(this.h[this.n++%60]=t,this.n>=24&&this.n%15===0){let a=Math.min(60,this.n),o=this.o.subarray(0,a);o.set(this.h.subarray(0,a)),o.sort();let l=this.medio(o,a,o[a>>1]),c=this.medio(o,a,o[Math.floor(a*.1)]);l&&(this.T=To(l,1/250,1/20)),c&&c<this.ref&&(this.ref=Math.max(c,1/250))}let e=this.T,i=Math.max(1,Math.round(t/e));if(Math.abs(t-i*e)>e*.3)return this.deuda=0,t;let s=i*e;this.deuda+=t-s;let r=To(this.deuda,-.02*e,.02*e);return this.deuda-=r,s+r}vigila(t,e,i){if(!(t>0)||t>.25)return 0;let s=To(this.ref,1/75,1/50);if(this.t+=t,this.total++,t>s*1.45&&this.lentos++,this.techoT-=t,this.t<.5)return 0;let r=this.t/this.total,a=this.lentos/this.total,o=e.gpu;if(this.fps=1/r,this.t=this.lentos=this.total=0,this.rendido)return 0;let l=e.escala;if(o){let u=o/(s*800);u>1.04||a>.12&&u>.85?l*=To(Math.sqrt(1/Math.max(u,1.06)),.82,.97):u<.82&&a<.05&&(l*=1.03)}else a>.08?(l>.97&&(this.media0=r),l-=a>.5?.13:.06,this.techo=Math.max(.6,l+.02),this.techoT=40,this.bien=0):++this.bien>6&&a===0&&(l+=.03,this.bien=0);this.techoT<0&&(this.techo=1),e.escala=To(l,.6,o?1:this.techo);let c=e.escala<=.6+.001&&(o?o>s*900:a>.1);return this.mal=c?this.mal+1:0,this.holgado=o&&e.escala>=.999&&o<s*420&&a<.03?this.holgado+1:0,this.mal>(i?2:6)?(this.mal=0,!o&&e.nivel===0&&r>this.media0*.9?(this.rendido=!0,e.escala=1,2):-1):i&&this.holgado>12?(this.holgado=0,1):0}};var hw=[[.975,1.486,.3],[-.975,1.486,.3],[.955,-1.314,.37],[-.955,-1.314,.37]],Hd=[[14684202,.45,.32,1,.03],[723983,.3,.4,.9,.12],[1382172,.4,.42,.9,.1],[526603,.2,.72,0,1],[263690,0,.05,1,0],[16777215,.05,.35,1,.06],[11901574,1,.3,0,1],[658190,.2,.35,1,.08],[10133933,1,.27,0,1],[15988218,1,.18,0,1],[9146262,1,.45,0,1],[16761856,.1,.35,1,.1],[1381914,0,.82,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1]],dw=`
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
 if(m.z>0.){float f=(.04+.96*pow(1.-nv,5.))*m.z,g=smoothstep(.05,.75,vA);col=col*(1.-f)+cie(R,max(0.,log2(1.+1000.*m.w*m.w)))*f*g+L*min(ggx(nh,.02),60.)*(.04+.96*pow(1.-vh,5.))*.25*m.z;}
 col+=uEmi[vI];gl_FragColor=vec4(col,al);}`;function O0(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new er(i);return s.colorSpace=rn,s.anisotropy=4,s}var gr;function pw(){if(gr)return gr;gr={};let n=window.COCHE,t=Uint8Array.from(atob(n.d),e=>e.charCodeAt(0)).buffer;window.COCHE=null;for(let e of["cuerpo","rueda","rotulo","dorsal"]){let i=n.c[e],s=new jr(new Int16Array(t,i.p,i.v*4),4),r=new jr(new Int8Array(t,i.n,i.v*4),4),a=i.b===2?Uint16Array:Uint32Array,o=i.u===void 0?null:new de(new Float32Array(t,i.u,i.v*2),2),l=[new Ms(s,3,0,!0),new Ms(s,1,3,!1),new Ms(r,3,0,!0),new Ms(r,1,3,!0)];gr[e]=[[i.x,i.i,i.ci],[i.y,i.l,i.cl]].map(([c,u,d])=>{let h=new ge;return h.setAttribute("position",l[0]),h.setAttribute("pid",l[1]),h.setAttribute("normal",l[2]),h.setAttribute("ao",l[3]),o&&h.setAttribute("uv",o),h.setIndex(new de(new a(t,c,u),1)),d&&(h.addGroup(0,d,0),h.addGroup(d,u-d,1)),h.boundingSphere=new En(new H,4),h})}return gr.e=n.c.e,gr.w=n.c.w,gr}function H0(){let n=pw(),t=new fn,e=new fn;e.position.set(0,-.46,-.086),t.add(e);let i={value:new _t(1,1,1)},s={value:Hd.map(b=>new _t(b[0]))},r={value:Hd.map(b=>new ye(b[1],b[2],b[3],b[4]))},a={value:Hd.map(()=>new _t(0,0,0))},o=a.value,l=(b={},I={},N={})=>new Ie({vertexShader:dw,fragmentShader:fw,uniforms:{...Ht,uAc:i,uCol:s,uMat:r,uEmi:a,...N},defines:{ESC:n.e.toFixed(4),...b},...I}),c=(b,I,N=-1,F=e)=>{let P=new le(b[1],I);return P.renderOrder=N,P.frustumCulled=!1,P.geos=b,F.add(P),P},u=c(n.cuerpo,[l(),l({},{side:Ye})]),d={value:O0(1024,152,(b,I,N)=>{b.clearRect(0,0,I,N),b.fillStyle="#fff",b.font='italic 900 132px Titulos,"Arial Black",Arial,sans-serif',b.textAlign="center",b.textBaseline="middle",b.fillText("CARRERITAS",I/2,N/2+8,I-20)})},h={value:null},m={transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2},A=c(n.rotulo,l({DIBUJO:1},m,{uMap:d}),1),x=c(n.dorsal,l({DIBUJO:1},m,{uMap:h}),1),p=new ts(new Float32Array(4),1).setUsage(ia);for(let b of n.rueda)b.setAttribute("giro",p);let f=new tr(n.rueda[1],l({RUEDA:1},{side:Ye}),4);f.geos=n.rueda,f.renderOrder=-1,f.frustumCulled=!1,f.instanceMatrix.setUsage(ia),e.add(f);let v=new Ie({transparent:!0,depthWrite:!1,blending:gi,side:Ye,toneMapped:!1,uniforms:{k:{value:0},t:{value:0}},vertexShader:"varying vec2 v;uniform float k,t;void main(){v=uv;vec3 p=position;p.xy*=1.+.25*sin(t*70.+p.z*9.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;uniform float k;void main(){float a=pow(clamp(1.-v.y,0.,1.),1.4);vec3 c=mix(vec3(1.,.32,.05),vec3(.25,.55,1.),1.-smoothstep(.0,.35,v.y));gl_FragColor=vec4(c*a*k*3.2,1.);}"}),_=[-1,1].map(b=>{let I=new Bn(.012,.062,1,12,6,!0);I.translate(0,.5,0),I.rotateX(-Math.PI/2);let N=new le(I,v);return N.position.set(b*.115,.405,-2.06),N.visible=!1,N.renderOrder=46,e.add(N),N}),w=new jt,C=new qe,y=new jn,g=new H,M=new H,T=[0,0,0,0],B=[u,A,x,f],D=!1;o[16].setRGB(.87,.92,1).multiplyScalar(4);let U={root:t,body:e,detalle(b){if(b!==D){D=b;for(let I of B)I.geometry=I.geos[b?0:1]}},viste(b,I,N){let F=new _t(b),P=.3*F.r+.59*F.g+.11*F.b,k=N?new _t(N):P>.42?new _t(789777):new _t(16053492);s.value[0].copy(F),i.value.copy(k),s.value[5].copy(k),h.value?.dispose(),h.value=O0(256,256,(L,V,tt)=>{L.clearRect(0,0,V,tt),L.fillStyle="#fff",L.beginPath(),L.arc(128,128,122,0,7),L.fill(),L.lineWidth=10,L.strokeStyle="#111",L.beginPath(),L.arc(128,128,110,0,7),L.stroke(),L.fillStyle="#111",L.font='italic 900 160px Titulos,"Arial Black",Arial,sans-serif',L.textAlign="center",L.textBaseline="middle",L.fillText(String(I),124,138,190)})},calor:0,mueve(b,I,N){let F=0;for(let L=0;L<4;L++){let V=(b.comp?.[L]??.06)-.06,tt=Math.max(-.075,Math.min(.045,V)),[it,Mt,Q]=hw[L],J=Math.sign(it);F+=(V-tt)/4,T[L]=(T[L]+(L<2?b.vel:b.brake>.3&&b.dr>.4?b.vel*.25:b.vel*(1+(b.dr||0)*.5))*I/.375)%6.28318,p.array[L]=T[L]*J,f.setMatrixAt(L,w.compose(g.set(it,.375+tt,Mt),C.setFromEuler(y.set(0,(L<2?-b.delta:0)+(J<0?Math.PI:0),0)),M.set(Q/n.w,1,1)))}p.needsUpdate=f.instanceMatrix.needsUpdate=!0,e.position.y=-.46+Math.max(-.02,Math.min(.12,F)),this.calor=Math.max(0,Math.min(1,this.calor+(b.brake*Math.min(1,b.vel/40)*1.6-.55)*I)),o[10].setRGB(1,.07,.005).multiplyScalar(this.calor*this.calor*5);let P=b.brake>.1?1:0,k=b.boost||0;o[13].setRGB(1,.07,.03).multiplyScalar(1.3+P*4.2),o[14].setRGB(1,.1,.05).multiplyScalar(.1+P*3.4),o[15].setRGB(1,.07,.03).multiplyScalar(.7+P*3),o[17].setRGB(1,.4,.1).multiplyScalar(k*5),v.uniforms.k.value=k,v.uniforms.t.value=N%100;for(let L of _)L.visible=k>.02,L.scale.set(1,1,(.35+.75*k)*(1+.22*Math.sin(N*91+L.position.x*9)))}};return U.viste("#e0102a",1),U}var Bu={e:2.7,p:"XxpYLFKyoBlILPmxixc9LJux9BpeLHiygByhK3WvbRF9KzGuRBUqLCSx7xEVLKSwhBEXLI+wGxEuLJ2woBBXLKmw7w+rLAqx3AzvLTOyugr4LSGy4Qv5LTeywQn4LROycQHpLbKxMwf3LfaxAADwLcSxbvfjLcixOvruLdOxQ/XwLQqyLfP3LUqym/P7LUayvOoqLCSxEe4VLKSwLe4WK2utNtOCLUu+MtxOLsy50N0sLke4QNtMLuS6M9lKLnm9ZNUoLgHHGdVDLqrJPdUiLqzJ8dQ5LnDM9tQdLpjJ1dQsLkXPidTiLXvbnNT5LUPYwNQdLinSYtSzLV/hydUqLojEZ9b/LVfCxtBYLcTFNtSFLe/lWtM0LdDlCdEILF7lTdLCLKTlTc3lKTXPYtCRKzLl3tIDLb3lKM36JybWU81cJ7DjVc2RJ8Djes0CKOPjLs98Ksvkws8LKwHlVc0WLBLFL89OLFO9PM4PLFzHAQ+3JqOn5xxvKFWq1hrkIzanlCWKJ/6rRSCYKwauXh6tK8ytRCC/LKqvUh9sLWOxECSvLL6x+iWQLfS1di3FKS2zGSE8Lmi3px8+LoG2yyNULu+5NyoqLojEeStsLci72SZFLl69xiVJLha8wCRMLuS60ycVLuK+MCr6LYnEnCooLgHHCisdLpjJ6Co+LqTJpTJZLMW+uiqHJ4Kuqi/QKru2Oi9YLcTFtzJXLOzB5CTHJKCpWzINJB6ueDISJs+vmTIwKeWzszLlKTXPHDJhKR/ZpywzLeblni+RKzLlPjALKwHloitlLaTlpythLe7l4Ct6LQLmuyuPLaTlnCtsLenkrCuhLYnjkit4LYjjniuzLV/huCuZLYjjiyvKLZvedyviLXvbRivSLUPYZCv5LUPYwyoiLqzJQCsdLinSKyssLkXPsy3CLLnlIy0DLdPl+C4ILHPlAACUKsSqAxE0KeupxA0MJZGmPPIMJZGm//C3JqOn6fDFK2+s2fH9LIOugQ1dLYuv3w5vLH+tFPCyLByxfu4bLJ+weuhBLKqxCOVbLGmybOZRLCKymORqLKOyB+TNKyuwKuSFLOay++IHLfazh+4HKcmppOLDKZarruBsLWOxYOAwLma2D+AvLte2g91yLXyyVtDQKru2odgRLCizvNC8Kf6zbNqKJ/6rdM3GJ7yxA9kdJZ+qZ95YJIqopc0NJB6u880mH3KrvN+/LKqvwxwjKjKsaBtqLKOy1huFLOayBR0HLfaz8R8vLte2nzJMK+y48uLbIc+mouGtK8yte811LMvBYc36K8O7Ys1bKkq2I8uHJkTEfszCJza1MMurJAK6Msu2JfG9QMuVHpqxZMvYHHWwOsvGJCnIEMugIXq0e8wMGeTfjcwsGe3fnMzsGR3elsxuGf3fQMzVGOHfVczmGOXfFMy0GNnf58uOGNHfhsu4GAzVkssnGKrfq8tSGLbfRcvSHyPQM808JL/iR839JPTizMypIMbhscxAH2fhGCsxLmzMMCTNMzLf9SP6Mynf7yMINFHhrCNDNEPjkiR4Mwfd4yQwM+HaaCb0MXDVvSpWLnnIsCfDLznD4yfOMC/ROiHGLzC55SAeMNW6YB+pMuHKzB7hM53TxR4zNEvWZR4aNeXgjh64NKTbZB60NJXbWR4/NTfjQB5bNTblQB5yNdrmQh6CNSToSx6ZNf7pRh6ONRPpSB6VNavpqh6gNRzqTh6bNSLqVx5rNS/qbh+1NRbqgSGyNdzp9x/CNQfqgyHiNcrpryHdNdHpFyKhNaXp9CLtNG7p1SLING/pISPGNFzpESPUNFXpJCPENE3pFiPONOXoDCOYNFTpTCOdNH/nfSNvNPXkASNgNE3akx5HNO3Y0NvNMzLfEdwINFHhVNxDNEPjp9wINCDYHdjOMC/RmNn0MXDVUNjDLznD1N7QLz25XdiILxjDwt6ZL1S5697aL1C5oOCpMuHKreFyNdnmm+EaNeXgcuG4NKTbm+G8NFXep+E/NTfjwOFbNTblh+GdNSDqvuGCNSToouGbNSLquOGVNavpCeDBNffpVuGgNRzqfd7iNcrptd7gNdLpUd7cNcHp6d2hNaXpz9y2NFfoNN0PNXzpqd1wNZHpC93sNF/p39zGNFzpldx9NPbkbtt4MwfdQ9VWLnnINOHhM53TO+EzNEvWM+F8NPvY6yUdMi7XoCpALuzI9yd7L6PDPiGZL1S5XB95MujKZR68NFXeFdodMi7X7dySNEfpidVLLgbIEN2wNGXpXd6uNdTpneFrNTLqeOAEMtzHbeFHNO3YqzHtGc2pfjMsEgutQzFlFTepwTMvFdWtEzOVEKiscDNPERmtrDCTEHyppCc2Eaan9jGAEAWrOjOVEOSsWzPREA6tkSVEHVenDTImH3KrnDTYHHWwzTTpJfe/3TSHJkTExjTGJCnIijTsGPvUzzRBGbzUrzTDGGjVgjMXGXvfVzRxGHLZNjR2GJjfYjRCGH7fcDQkGJbfZDQ8GLHfbjQnGKrfRDRkGMjfMDR5GMzfAzShGNXfxzPRGMXf1TPFGN3fkzP9GNPfmTP2GOrfdDMrGfnfcTMyGcLfajNtGQngZzNyGa7fajPXGSLgazN7GkrgbDNnG4LgaTONHMrgzTI+JNLiNDOqINfhRDMOISraUDNBH3fhuTL+JAjjrjKGJS/jhzIBKPPjrDKPJ8/jnzLIJ9DjrTJaJ7/j0jB7Kt7k0DTRIx249DSDIZi0uzTSHyPQYTPcHR3h1TPKGI7fKRbUIfulHA6FHZukXv65H62kXPQ4Im+lC/mcGRWk5PGFHZukZuJdG7Wlb9pEHVenVc7tGc2p7c6fEzWpH9l7GCKnddybE6Cmpt9xFf+lKdvOEu2mUNm0EWSnFNC9EEqpWthVEaGn19heEbmn4t7+FCSm9/cjFiSkPPVCFjOk9O48FnSkLew9Fp6klvNHFkCk3eT9FUKlqODPFdOlWumVGMmk6OYMFgulaOksFtKkXvgSFiOkAAABFEGknfwQFEKkWgMnFD+kVSU7IpOoxTSAHrqxeB1rHeylrBtTGEilIiESFSSmiyObE6Cm1yTOEu2mriaVEWinWiBxFf+lWB/PFdOlIxv9FUKlCQgjFiSkogcSFiOkagxHFkCk0xM9Fp6kDBE8FnSkmBYsFtKkGBkMFgulpjI7JmTjpzLWJpXjXzJTKADkI8+PEJepbcwrEjStCs6AEAWrxsyVEOSs4cyBEBqtl8zYGRbglcx8Gj3glcxnG3Xgl8yOHLvgn8zcHR3hWc3ZJofjsjQTIBazKjOLECqtwDRdIhzNUydOEcenyh+0FRemshzyFaOlwwpEFmOkTwf3FVSk/ADtE3SkBP/tE3SkKvuHFGmk+PcmFlWksODSFQOmrd90FS+mFdThEMyoo86OEHuq9cx9EPusPMuAIZy0NMvoJQfCQMtdIhzN0QzJLVqyAADDLdSxfBHtK6uwaxs7LK2yL/PJLVqyhO7tK6uwleQ7LK2yOtkaLn69cTK3J9/jnTI5JNLi9TGsKDnkRTMcGfrfgC9qK0Xl4zN8GNPfDjRWGMrf4MtDGMbfXtRlLaTlWdRhLe7lUc9aKt3khM2IJ8/jgs2CJS7joczuGPDftSvqKq4ltSv6KlQnfivrKisp4ilgKjgyoijTKzwtvSkzKlUyciZ7LsgjOyeBLVUngR+aNdr/NiLENQn+pSEnNoz3MCH3M1sMziJEMr8U4CVeMccVjiCtNAwIqSHuNdvreyEFNmntgyHhNS3qSiHgNTXq3CHFNQbqFiKfNfbpHiPDNKTpyiIMNb3p6CL6NBrvGSPJNHfqHiPHNHLr0yIONTb0tSIsNRn3MiOcNDn9IiOuNEX9fyNENLoAWiYKMTsQhyX5MTwMFigVL8cXBCgmL9oXhiVyL0MgsiNZMbsYINpeMccVttkaMUwQ6tcVL8cXVtQGKy0n693PNSH+iNoIMkwMwNyONC/9B93fNAf6Ht0ANTL0BN3mNAntCN3sNBbv4NzCNLXpfd7hNS3qhd4FNmnttt7gNTXqCd/YNT7qhuHZNU3yy+GZNY7qoeGZNYnqU+HkNTb1IuHkNXn46+DONRH8jtl7LsgjCNiZLI4qxdiBLVUnZ9fPK1gtWNZBKjEyHtZgKjgyUdTyKn8lbN06Nc7p692fNQnqJN7GNRnqjuCZNeT/BuGmNWPqb9p0LzIgQtxbMawYJt1GMq8Uwt74M0wMaTQBJlRCcTQ0JXc/LTRMJhJCVzQeJjxC4jOUJuFBdzP0JoJBejLMJ6VA+TJhJxRBlTCsKNw+ezF0KMg/ujFZKP8/kixnKZw6ZS1UKQs1KCqIKQg4vymTKZs3/yvnKiMmtSqRKpYu+zNGGKItgTQgHMg0dzRDGBozfjR5Hw43pjLDI6Y1fzQgIuc5cTFyJzQ6DDIjKEVAlS4jKbs8eTAqKIkxyDGuJjcxuzE4J4ArXDJVJXYshzCKKGAqRTPFIS0uljPZHmEvMS7eKTwolzPhHkIvnDOaHlsvnTOeHk8vpTMpHjovmjOPHoUvoTNZHlIvpDMjHlYvrDPRHSMv7DPqGQ4uBDRlFhYt2zNMG3MuJjM9Cmoq5zLTCE0q7jL0CDIqqDJ4Bw8qkTIABwMqljIaB/4pFjJdBTQrhTLJBiMqdDJ7BmEqSTKLBUswLjJHBUQwbzP5C54q+jMyEu4rBTRYFIEsyDNqHMMuqjPKHVYvtzNBHf0usTNKHZkvUDQPFOsxsTPnDf0q5DLUCHUw+zPaEX0xljEaJ2crbTBiKEUqCCylKism8zF2BZkrVjLUBiQqZzIkB/4pADJbBVUwf8zyDfMqO8yLDycxsMsRFMgxictDGBozN8xjFEoskcz5C54q9MynIakzf8sgHMg0gst5Hw03gcsgIuc5j8s0JXc/HsyUJuFBhs3MJ6VAJc6jJgE5l8sBJlRCxcv1JWVCYs4yKAVA9M0jKEVARs5ZKP8/wM6DKI8/a8+sKNw+OMxoHM8uY8yeHk8vW8wmHkYvvMzDITwuA82FI2gtaczeHk8vQ843J2krJM/NJ703m9JUKQs1a9EjKbs81NWJKe83atNnKYM6PNaVKYE3vNZ7Kf82S9WRKpYuzNHeKSEoAdTnKiMmd8+JKEcqFMzqGRsuJcxLG4AuScw+HQovVMzOHTAv2s13BT0r2808BVYw0s1HBUQwHM3UCHUwe83JBiMqt82LBUswmc0kB/4pEs30CDIqTDT6I+88TzTeIHM4UDQcHM40ODQ0FnYyCDQxJilCnjEyKAVAlC0dKbU7RCl7Kf82bzN5HkkvFTO9ISou0zNkFgst+DJQCl8qsssjI3E7sctyHxU3sMscHM404MsSFOwxbNIdKbU7D9S3Khgmkcx5HkkvNcxEGJUtMs16I2Utas4aJ2crk89iKEUqxx7lNTD1ix7aNUvyJB/PNQr8dh7KNcjvah65Nb3tZB6rNTnsbh+yNWnqXx6cNcDqYB6hNUTrXx6ZNYnq+h6mNWPq9yDXNSzqoSsCK0EleiMCNJ4AyCLSNAP32CLINBbvDiORNLLp7SKtNKjpoCGrNRTqWB5oNX/qWh6INcDtch9pNeD/fiB7NBMIrCMqMbEYXNuwMjsI4txsNC798tyRNLLpvdS6Khwq6uCeNQ/8ruFpNY7qgt97NBMIats5MIYcgN6wNR3qBSbrKKJC/RxGKIhI0jA8KfxGNimIKQI4XSfiKOs9ZRcbJ35NfRhsJwxLIBhVJ9hLmhhyJ/xKBRsQKMFJUhYNJslasi82KJdOsSb1JuZVVhyUIeplYyaWIt5hniQjJC1fWB2HH+RoPiSvIHZlVRmSHnBq6yJyIENmWR/PHxNoTB1eH/No5BSEHetrVxReHRhsnBRWHQVsZRWkHcJrJxR5HQtsSRbbHXhroRctHgZr9BJyI+5iLw/qHxppdg27Gl9uNxQvHSNsaBQ5HRNsuBQ2He5rCfPQGmNuAAAvFZByAADmF+5w/+7HFa9xrPRZFEhy+fzgD5ZxkvTnHEpsMg08H1tpARZlFSZxRRF3FNNxbQ8rG5JtCRb8GXJtYfTpCvpv6RjrDkhv5A15Ctxv0xOVCUBvDQ/RCElwLhCaCEhwdRHOCA9wyxLOCOZviBYCDPFuwRimDKZuexebDO9uRRdoDOpuqhmfCxpuWBkLDExupCDeBiZtUhpgCq5tHB3nBoFudR2oBlJuvh2yBkNu/h2yBi1uWR6yBg5u3x6yBt1tViCKCrhrniFFEwptrh6rFZtu0RuIFiVv3iGPFzxsswCRH09o8Pv6IIllYfF7IQtlO/CzIP1nLew4HUFsWut0Hf9rqOKHH+RoUOtLHftrIOs9Hd1rM+tSHbZr0uovHalrN+kXHY5q9eYNHQZp8ecNHcNpZucMHXVpS+YZHepoVOotHOpqgOoKHVtrguUWHZZoG+nCGnVsQeSQFaxv0enzE/1wS+xcDitwXetXCu9u8/DRCElwcu3MCPBv0u+aCEhwNe3OCOZv2ug+DORuKekUDOdueOkCDPFuKuWZCbltHOYRC8RtaOTkCP1t4eMvCCxuQuKyBkNuruKpBl5uAuKyBi1up+GyBg5uIeGyBt1t1NyqBvNr5NxAC3BqotdmCvdmHtr6FOVqQNaYFUpnsNheFrtpFtcuGlhmkNHyGrdeidQFITtewtZNIIRgvdnKGDxpQdy8GglpwtvrHiZkRN1OHgdlc9yqHn1kVdsjH/djd9zZHpNkY92KHvtkft5BHoBlieNeHblnluQuHTNopOQ9HS9o79zHFZtsqQ7PI6BdOQqCIR5kpANIIABnXwxjI9peWgbRIp9giQo0I19fiAtOIxRfegkhI5dfEQ16I5xeqA2TI1ReKw6wI/5dpA7RI5RdFQ/4IxddjQ8fJJNcaRB9JDpb9A9NJOpb7xKDJcNWfRHtJHNZ2xSiJclY6xCxJG1aoBQqJltTxRPXJRlVLBa2JhNQcBV0JqZRewgRI8lfpwcFI/BfFAf9Igpgvgb/IgpgNgYBIy1ghgYAIxJg4AUNIztgDQYGIzNgqwUWI0Rg/gM2I5xgbAUgI09gpgQ4I2lgNQNMI4NgOgJRI41gJAFTI5NgAABTI5Zg2/5YI4VgxP1WI35gyPxSI3RghvttIYBkVvs9I1pgkPolI0BgUPobIzVgVfoWI0RgHPoTIytg7vkLIyNgQvn/IgpgoPkCIxhg5/gCI/pfVfgKI+BfgvcWI7hfg/YmI4dfdvU5I09fePROIxRfofNjI9peWPKTI1Re7/J6I5xe1fGwI/5dXPHRI5RdV/HPI6Bd6/D4Ixddc/AfJJNcDPBNJOpbl+99JDpb8e6XJAFbFe+xJG1aEe2DJcNWg+7tJHNZO+zXJRlVYOsqJltTZOpzJgZSkOp0JqZR1Om2JhNQqegYJ35N8edSJ95LludoJxxL8ucDJ2VVxfkGIx1gqwOdIFdmrukNJsla1O1xIjNllOt2JGtggALpH7dnWv+rHyVoiydoIeFiICXQIN1kwyXoIGVkyiYeIZRjwCYRIZpjDic2IVljJCraIS9gtRb3HIdqLBn8HC1pmhgMHXVpDxj6HL1ptRkZHepogBw6HdhnXBs9HS9ogxxQHcBngyFcHoZl6x6vHXtmjSEgHo1lnSKKHvtkViDUHTJmqCJfHv1khyPIHopkMyT7HjVk5CfJH7BhqyQjH/djDCaWHrRj+yz1IStczidCG3Vm0yOqGxholSfjGENogCTTFc9rjSiQFbJoLydwCvdnbOedDHpuvOVHED1vauaOCxxu4d8tEBdtcSPuHm5kcSW3H4JjRSV2H7xjjCWeH6FjGCb9H3JjsSafIGdjtiYDIVpjyibPIG9j1ibzIHtjftEhKfI8zM4YKRpFp9NkKa06otD3KN09ytaIKQI4qNaUKXU3+9nrKKJCodm2KIs/a88jKUJJA+NGKIhInN1HKEpEZOdwJ89K8uTgJ8FJA9AlKINOkdsWJcNc3dkEIgJj69X4ISFg1N40Iihkp+DPHxNoHtOHIiNcm9dSIRZiINnTIF1j4tgkIUljzthgISljKtnzIHtjFdkcIXZjQNkRIZpjPtroIGVkwtuvIHZltOJeH/Noq+aSHnBqFd1yIENm4NrQIN1kcc+wKCk/js6BKBhADM+YKIE/VegjHgNrq+nPHXVrk+qXHcJrgjDgJqtQ3S7qI0RXXCxjKZo6Xi/3KN09hS4gKd88ZCJHKEpEeCmJKdg3WCmUKXU3kTCtKBY/DjDNKIU+aTLgJ99AKjRbJmtCbTMBJ7pBbDQEJrFCVTQqJoVCaDQQJq9CbjQaJnRDbDRFJs1EZDRnJs9FbTRLJtVFaTRVJiJHHjRMJrNKbjT+JbVINDQQJVNMSjSyIzZQ1TMgHXtX8DP7HOdWJjRzIYRTNzMPFmZaMTPtFcRZuTLLD6taiDJIDsZaUTJcDtVaayuZBkZjkisJBwpjHStaBsJjOCskBnhjTytWBmljOysxBnxj6ic9Bk9ooB+xBpNtLCOqBvNrwCVrBkhqqSqfCHJkpC1gC5tgKi7fC/1fFyx0CEtiVicTIQ9jAyoIGc5lWy+rGrVd3S2tFdJgSi68H+NbkzEEDv9b6TC4DbpcbzF/KAVAqTFpKDxAtwjQCKZw9wXOCLxwBwOmCNlwCfrOCLxw+fzLCMlwAACRCLFwSffQCKZwAADKCM1wMylpKWU3DhvgJ8FJpxhBJ9FKGA/JIwtdDg1PI4FefgjoIqpfMwbZIgxgFQUEIzpgBgQcI1dg+vscI1dg6/oEIzpgRPnRIvpfdvULI0Bf6PDJIwtd5RQuHdFrKhUjHaJrzRRSHbZrhBgRHUtpxiG1Bmxs6RzcBmButxiTDG5u9hY7DLluahKbCNRvVhCbCA5wlu2bCNRv5OhMDLdu9uK9BlFu7NyoBsNrW9p6BiNqFtg9Bk9oONhLBi9o/dQvBnFj19QvBpxjutQ0Bmpjl9NzCZVhYtQJB/Vi2tNyCDRiTNJXC4Ng/dHjC+FfFc+cDbVcr81cDtVabc4EDv9bbs2IDr1aAysvBnFj/St1CBli3dEtFzpgCNmDBldpJ83MEvFao8y/F0dZQMz7HORWSsx0G3ZYO8zDIfxTA8xHISBTyMuoIu5R4stMJrNK1stbJC5Oksv+JbVInMtnJs9Fkss3JiJHk8tLJtVFlMtFJs1EqsssJpVCk8swJgRElMsEJrFC1stbJmtCk8wFJ8tBmM3kJ/BAV85sKE5AO9GJItZYDswcJJFQetchKdE6zdZpKWU3O+dGJ7tKk+9OJDBbrtpvH6xjZdqYH5Bj1tn8H2FjqtkyIGZj1zOIHshVDjR0IplRPjQ1Js5EkDFAKENAGSSqIFRlwcsvJiJHwss1Js5E0ssOJopCcM5AKENAT9kSIWVjleNDHZNnHttrH7ljks1uB8kpjc2FB9ApYs1kB8kpX814B58pYMx4DDYkjs2CB58plsxeDB0kyMu8EVkZussKGAvgucsGGCXgjcsbGBfgRc40Jygre8x6H9cu68tAItEfQMxJJScHZsyPHgsvbsz0HgEveM+HKB0qcM4bJz0rqs1YJUssVc2qB8wpTM3aB9MpsMvGFWAGf8uqFrYBsMubF7D2lcsuGA3gHNRzLUjmVNMsLUbmHNRyLWPm0dPoLHH3OtSALd7mstOyLAH9SdK7LP3liNP0K4QNmdN2LJoCttBUKf0oKs90KiLli82wJyPkT82EJzPkV815JtXjEs1AI97iMc1CJCbjVM3cJZzjkMyHHB3hlMs6F1386swGChoqucwvC0EqgcymDHgqTcxdDsUqKMxFECsrDcxNGFUtGszzGc0tYMw6HvkuK8xYGzEuqtJEKgInRNOBKmwmrNOtKg0m/tPrKrEl4dPTKtUljsx0Gp3gOMzKGDLgj8xlGVzgG8y0GCzg18t8GBzgHNTNKkYl+NOmKvMlmM9jKBsqU9RYLWvmRdRRLU3mfcxdDtMqf818JXHjfNBkK4nls8wRGTvgyMjKLT4O98jGLdYOQMnDLYwPNc67LQAXdtKqLfIb1dLBLRMcT9CyL4AWitNIL9EYbNALMPITcNEDMPwUFM/8L48Sjc3WL/0Q+stYL6YRC8yeL3EPt8pcL04O4cn2LjoNQsmvLq8Mq8gNLmEMychALmwMxcgiLk4MnMj7LYAMl8jyLbgMoMjkLWMNodMNL40ZJ9LqL7YVF9O9LSocrdMdLn8bStO7LTYco9PhLewbddOpLUocstNnLu8asdOxLkQawNMzL2oYmdNmL9EXwNNLL/cXuNNHL5gXudNSL50Xo9NdL1cXftNvLxcXptLALyIWR9N+L8UWANOcL3wWu9NKL5UXWyxHLJkC5CvNKkYlAizrKrEleCz0K4QNIizPKvclTiyyLAH9titTLVDmty27LP3lPSzjLHb30it5LdvmxSuCLWvmqywtLSrmLDL8J8gMszBTKiLlijCHKAQquzE0JykrTS9UKeIouSyAKoomUy1DKiAnaDBjKBsq8Cu5KtMlhDN2H+ouaTOHHhwvkjPvHhQvUiysKiwmEzQNI3Uc4zPkJCkMwjOLH0kr8zNNGFUtnDNuHgUv1TNYGzEu5jPzGc0t2DNFECsrRzMvC0EqFjMGChoqHTMrCvYp8jIzCf8puzIACOUpwTIiCMwp2TKoCO0ptDLaB9MpnTJgB8QpqzKqB80poTJ4B58pqTKdB4EpkjR2Fl4GUDTGFWAGbTQMF178dTT6F53hUDSbF7D2czQZGDrgazQqGFDgbDQpGDjgZDQ3GDXgaTQyGATgOjRsGBjgKTR6GEngADSgGCXgyDPKGDPg0DPCGF3gljPzGHTgqTPkGCngcTNlGVzgVTM9H/DhcjN0Gp3gcDOHHB3h7jJAI97izzJCJCbjvDL8JFrjrDLcJZzjsTJ+JZbjqTJ8Jr7jtjPJITEQsDKGJxPkfzToGuwKajNeDB0ksjNkDpwqSzSWEusWfzOmDHgqszNdDsUqmTOKHh8vpjKMCLwowDIRCTwocjKCB58pbjJsB7MpODS8EVkZYzRCFB4RRjQCGK7gSTTmFw3gczKFB9ApyjNrFt0sgzNdDtMqdTKwJyPkjDL3JEzjTTMRGTvg7zNvGBLgEjRPGAvg5zb3LQQPzTaNLiEOyzG7LQAXBjRYL6YRvjavLq8MVTcNLmEMOzciLk8MHzb2LjoNSTVcL04O8DOXL2EPlC8LMPITnC5OL3EYwDbDLYwPkC4DMPwUdixIL9EYmiw5LmwbsyykLU4ckC3FLdQbVzDCLboYCTfGLdYOODfKLT4OaTfyLbgMZDf7LYEMiyypLUocXSzhLewbUywdLn8bUSxkLusaTyyxLkQaTSzyLpcZPCxBL/YXQCwzL2oYZyxmL9EXRyxSL50XYSxPL1UXXCxVL0gXgixvLxcXAC2cL3wWuSx+L8UWWi3ALyIW2C3iL6IVVB7INaXvmx7lNZ/26R7WNRn7ix8iNQoDPR6gNUXrOR6bNcPqNh5oNZDqKh6YNX/qjB9tNQUCjh9TNQ8DFx06Ne4DvB1kNbEDXR1oNdQDGx1qNfMDzxxfNZ8EohwrNawGWhzrNFgHlhwiNf8GgRwdNTUH6BsWNeMHUBnuNO4I0xcfNYwJ/xMeNd0KqQ8cNQcMNgvsNNcMcg0cNXwMNwscNd4MvAYeNW4Nwf3wNLQNPwIgNbsNwf0gNbsNRPkeNW4Nj/LsNHYMyfQcNd4MjvIcNXwMV/AcNQcMAeweNd0KpuPrNFgHLegfNYwJ3OMbNYgHoxm/NeTqyRf2NeT/CR6ZNZDqTA1TNmbzi+BTNRsDF+HWNRn7deAiNQoDZeG1NZ/2P+HiNe74ZeHlNZ/2yuFoNZDq+OGYNX7qL+KZNYTq8uOoNbHqXubANffq5eneNSHrGu7NNV/r8+vwNVPrSvAKNnbrvPQdNp7rOvkpNszrhQT7NcPrxgYoNrnrRAsdNp7rtg8KNnbrGxbeNSHr5eJqNfMDL+z2NRICcwQfNjYDf+MdNTUHXuMrNawGauMiNf8G6eI6Ne4DQNQPBkFi39MNBolhUtIuBp5ex9QZBktjozBPDn/XlDI/Em7kKzIZEWTl8zCYDWLo2DALDhXoBDHeDPnoUTHUC9XppDFMCg3r1jFPChTrXjK2CNTpsTEkChnr7TEJCvzq+jHhCc7qETKcCZfqLzJDCV7qTjJOCHnpcjJ7CKnpfDJeCHjpgDJPCDjpgTJJCNrodzJhCGHoeTJRCJ/nbzJVCIPlYDJbCGjiUjJfCIXegTFCC3rVVDJbCADXSDFLDKHVbjEBEOLVGDLkEfzVOTFJD/vVtzHlEOjVbDOvFGXizTPKFYzhHDSxFszgbjS1F/LfdjTwF6vfCDR0FynVqDSpGAzVUzJTCGXcUjJWCFPaUDJrCArWVjJiCDvVUTJtCH3VUzJyCBrVYcuNGDjV6M3kEfzVXc9PDn/Xksu4F97fWMupGAzVv84PENfVTM7kEPnVmM7+D/LVv85JD+DV3s7DDgHW7c7WDffVCM8uDbfVuM5LDKHVhM4/C5vV3M1jCBnVuM2TCBrVrs1wCDnVqs1fCHzVrs1fCIXe/M7eDPnohM1bCDXpiM1qCHPpks2HCKPpI848Chrr5MuxFrng1c0ZEWTlDs+ZDUvoejS4GAzVQTEPENfV+DAuDbfVJDJjCBnVJjJCCGXcJzJNCAjWPM88DaroWM5AChXru81rCKrphzJDCMvpQzIOCaPqFTLZCUzx8TEECnzrBDL1Cdbu7jELCknrVjJBCTv+JzK+Cdf0WTOTBRX2cDOeBS3pdjJ2CP/pITJxCdHqcjNmBQPnajNlBZnkcTNRBUHpcjNnBa7vdDNWBUjrajN4BXryvTIrBn8I5TIDBrUDPDO4BU36kTI7BjwNhzIuBjkNaDI3BuIRUTI1BmgWSDIhBmoWPjILBroaNDL4BcQaKjLDBcEeIjI+BaUmPDJmBVwodjIcCF0NZDIECWgDazLGCIIIazKLCGUNYzIhCBMWWDKPBzUibDJkB3EkdDJHB0kldzJaBzAlgjJPBwImmTIyBzwojDJEB80mmjIrB8comjIvB28olzIhB4IpmTImByspTjLhBZMqODKgBcYqJTJLBZApITIwBTcoCDJBBdwqEzI6BRgqazIjCHPVaTIgCPrWbjIiCA7VZzIeCHXYgDIRCKjjZzIbCFHaaDIZCF3cbDIXCGzekTIkCJTpljIUCEvpUjNGBVTYUzNGBbTWSzNRBQnVSTNSBb/USDNTBZ7UYTNnBQ3iTzMuBUrpRzNABdfcTjNDBW3fRzM+BWzakDN9BVLrLDOnBSD2SzNTBYry4zFqBV8rCTJMBV8rCDKyBUQiIjJABmsWysxXBhHpjsxmBQPnlsx4BXryq8xLBWrfj8xRBUHpjMxWBUjrjsxnBZ7vxMy4BU366szkBen+Ps08BoEIp8yTBRX2G80DBrUDec0uBjkNb807BjwNmM03BuIRqM1SBmQWuM0hBmoWws0LBroazM34BcQa1s3DBcEe3s0+BaUmnc0hCBMWqM2PBzUils2YCGYNGM4cClXrqM3LCDfq783mCUnxn80RCWgDrs1PCTn+rcxGBbTWrsxGBVTYlM0jCC3Vec1DCMvpb80kCJTpas0UCEvpns0oCFHat8xSBb/UuMxTBZ7UusxDBaDVAc4+BSQr981MBV8r7c06BRgq480vBZ8oqMxHBQriucxABdfctcxTBYryw81QBt8R+M3lBdEeHc5qBV8rccx+BVLrrMwqBUnpQDNsBZvkJjN2BanUQDISCA3VVTI/CMLpujELCk3rLTKKBxQjwMxsBZvk2sx2BanUwM0SCA3Voc0gCI7pR84RClXr3c1DCTr+fxwbEfilcwvkEOekUQmxC2mmnx+RFeClPeCxFeOlzMycDx2ttcxjEBKt+M3jB2Kuc87cB9Sty9gFCBOqatDfByisvc/IB7usY9pkDG2oQ+YLDyimNDOcDx2tKDNQEN6sIzMREEKteDI1CuWtCTIgCCuuPi/5BzSsDydECOyp4ibmCLepqyaBCX+pnSVkDG2o2CTjDeOnjiQQDsynoCM0Dp+nBCM4DoenaCI1DnGnXhkPCq6npAsnCu+mTQnuDLWmJQkTEZSlgSETDlqnbiD2C9entR0tCCaoYx+VCGSoPx80CGao3xZDCFSnEBRFCCGnHxFGCPimQw5ICNmmrAtKCMSmVPRKCMSmIOlXCFGnweA0CGaojuCUCGeoxvEmCgSn8OtdCB6n4e5iCPSmvfFnCNWmOODfCXCorB9pCa+or/axC2mms/buDLWmjfTkEOek2/YTEZSlyt9FCwuoNScFCBOqxzHNBxuu9THjBz2uCDLpB1Wud94HDl6nlt0oDnWnYNw0Dp+netsEDs6nMdvZDeSnrdoXDS6oCzJ+CFyuKScXCECqhAVSCNmmDRRMCFGnDx8uCJKoVvRRCPSmJelKCISnw+AzCJeogiEUDoynXB9uCJWofyQQDvynrdhOEcenH878B3Cu3CbHCPGpwtD5BzSs19gXCECqft4UDoynONvlDROoVOBpCa+o6jApBjZbRy8jBvFchjAjBqBbYzFHBp9aTDE7Br5a2ysgBjZiISwNBolhOSsZBktjudAjBvFces8jBqBbDNAjBjRcnc5HBp9aFs8pBjZbtM47Br5aUDF6BotaYi4vBqldsM56BotaiQ9uCG1wwQ9uCGhw+Q2zBj9xxRJ7CNhvWg9hCHdwGA9WCIJwww45CJZw5gU0CARx+vwzCBBxE/rnBqZxGvo0CARx2/BCCIpwtvMbCNFw2OzeBsZwlvBPCH9wP/BuCGhwkurfBm5wzwqxBm5x/vGpBi9xy+reBndwNRXeBndwbhXfBm5wZxXgBj5wChW4BnZwqBS4BoVw7QWrBpBxcRKoBr1waROqBqFwBwOqBplxAACpBpxx+fykBoxxE/qlBoNxLvWoBmBxj+2oBr1wl+yqBqFwm+zSBoZw0evSBmpwWOu4BoVw5erTBkZw4OquBmVwsOrSBj5wquqzBmNwlerVBj5wcBW4BmZwUBXSBj5wGxXTBkZwLxTSBmpwZRPSBoZwbRLSBqRwAA7RBhRxLQ/SBv5wmAzRBi1x0ArRBkZxkAjRBl5x7AXMBm1xBwPMBndx+fzSBnpxFPrMBm1xcffMBlxxMPXRBkZxaPPRBi1xAPLRBhRx0/DSBv5wr+3OBqhwZA0xCH5whfc0CLxw+O+JCB9wIRhRJ1lLMBhTJy5LJBhPJxNLDhIwJSlY1BKAJapWghQiJkZTSBB3JEBbZg8bJJNc0w9HJPVb/Q70Ixxdjwo+Iz5fuAcQI85fiQgcI6ZfbwYHIwhgGARWI0pgRAJkI2FgQQNaI2RgKQFlI2hgv/xaI2RgvfxfI1dg6PtWI0pggvorIzBgjfkMI/tfCPvxJMVaZvkKI/RfRfH0Iw5dRPgUI8BfcPVDIzBfdPcgI5hfDPH2IxVdpfAcJItcOPBIJO1b++0yJRtYieshJj1TNe2AJZ5WlvzSJuJQ3fnCJrFQn/zMJmhRQP7TJvNQvwHWJgxRIAbEJs9QPAlMJkxQsAemJqhQBAl9Jn5QOwl2JnVQlgluJmdQQApxJiNQIhcHJ55NoRbdJr5OjQccJDdcBRapJhRQIgRkJQVZTPinJpBQvvZ7JlVQ9vaBJl1QwPVxJiNQvOpqJpJRh+glJ7xMa+nbJrtO0OdTJy5L3OdPJxNLwAGjJvlQAvZAJilQLhggJxVL0ucgJxVLm+66JF5Zkc1yB54p+cx1E8HjLszHFebhOM+eDajo0M0WEb3lMM4PEJrmCM+WDaboHc5uDbf9Q86iCirrWs5UCpvrNM54CmHrJ85YCubrG85DCjvt6c1yCTj+us1+CTj+qs1ACWsDoc0CCYsIpM24B7Ui1M3CB7gip8twEz0Uh8vlFw/g28uVDwYebc2QB6smucyzCkMmC8yeDwce6My+CkQm2dSYLQjn1ddqMKXo1NdpMPro2dSXLYznq9eGMHLoltTeLQHn2dPELMkX3NPnLMwX4NOhLJ8X3dNFLc4X/dNFLbwXy9PzLa0Xs9IpLH0WatHQK20VFdIELBMW1NGvK7kVetC4K4QUsc6WK7cSBdQKLsQXktP7LjsZCdSiLNsXbNPALIsbC9M9K84YW9NwK6IZ4tKmK4sabtO1LgwXFNLLL24VxdJDL/kVd9GhL/kWJs+IL18SF87DL/ERWctBL68OJc5vL1sR3cxBLw8QPtMLK/4a7s2ULxgTAsmxLXEMU8kQLdYMXMrwKwAOJ8rAK9kPXNCXKzIZws2hLWcWIM9TK2oW+c/LKs8XudKdLQockdC9KkwZyM+GKaAZedDBKT0bHdBeKkAW7s+TKRAW6NAcK0EWaNDmKcsVDtGBK3QZRMxWKxcQq81WK4cRG9P1K3sXoNIPKy0Zn9LxKi0b9dAwKm0aC9FcKogXacllLuUMUNNAK5gZbzJyB54pHzR4D+8dVzQrF6TjfDEuD1fnnjJmB+oovzIZCNIoQDOZCjYmazNxCxElXDIyCJQZszLYB9QonjJoB8IoJjLLB9wheTTqFx3gIDStFibh0jPHFebhcTOrFNLiBzN0E9XjMTIVEdDlyDCeDajo0DEPEJrmOTF8Duzn+DCWDaboDDH6DWnoCDHgDDvppjFUCpvrKDFnDKDpfjFaC4TqozHsCuTqvTGiCirrzDF4CmHr2TFYCubr0DFvCqDr5TFDCjvt8TExCsTuAjIVCjzxLzL7CIsIFTL6Ccn0VjJACWsDXzICCYsIYjKQCP0RYjLVCHINuDG1CnrrQjOVCyIlJyuYLQjnJyuXLYznOiheMAbpTSgrMFroMChDMK7oaiveLQHnbSvbLZLnIyxFLc4XJyzELMkXICyhLKAXKCyiLbYXeCyLLHwXTS0pLH0WUDJ/K3wRSS+9K78Uhi+4K4QU8CscLi8Y4Sy0LLob9yuiLNsXpSxwK6IZ6StALeoXkiy1LgwXciwdL0IXbiz7LjsZ7C3LL24ViS6hL/kWYS3xKi0bby3ZK2wawiwLK/4azzQ5L/sP3DG4L4cRxy6cLbQauS8DKxQZBzDLKs8X+zCBKwEX2TXAK9kPrTYQLdYM/jaxLXEM4y9eKkAWODCGKaAZEjCTKRAWmC/mKcsVby+9KkwZhy/BKT0bvDNWKxcQvy8tK8sULC6vK7kVTC+kKmYWDy9CKogX0S35K/0V9Sw9K84YpDXwKwEOKDcBLnIMIzNBLw8Q2zFvL1sR2jCIL18Sgi+VL6oTYC0PKy0ZCy8wKm0aaTKJK5URZdnMLUEmKNwTMUQaLdzkMDoalt6XM5oOWN8wNBkKFOAcNekEVeAZNU4DYOBGNXgDXOBKNUoDrOBLNW8DSuFRNZ8DNOMmNccG/eJXNcUE8OJeNXIEgeJhNfYD6eIzNTAEVuMZNU8HGOQWNeMHrOTnNDAIduUXNawIouYbNSAJ9ukdNWMKI+4bNa0LVfDrNDEMi/IbNa0MmwRBNKUTxvQcNQ8Nwf3xNOUNBPcdNV8NQvkfNZ8NgfsgNc4NAAAhNfYN+wjtNFkNfwQgNc4NvgYfNZ8N/AgdNV8NOgscNQ8NdQ0bNa0M3REbNa0LCBbtNF0KChYdNWMKXhkbNSAJihoXNawIqhwZNU8HzBwmNccGFx0zNTAE1xwyNVAG+BxZNbwEgSCMNAQJBR1gNWkEfx1hNfYDRR5YNbMDkx8bNUYDsR5TNZEDUR9NNV8DlR9LNUsDmh9KNVgDwB9ANbQDDSD/NNcF2SD7M1YLaiGXM5oOvSToLz4ekiYNLggmKSnMKhMxVCjNKkkzoSeoKuk0VCTOKQc7yx28KIJCbR9IKXFArB4oKTtBzR3sKIxCWR2gKAhELB11KN5EuBzZJ4RH2hwSKNdGvhwIKF9HsRwJKH9Hzxv2JyNI5xZHJ7FKeOdvJ6ZJCfHXJmdNDP2hJoVPvOY1M88Ul/EjMkIdPQcGMg8fABmwM1wS9AKiJoVPZtZOKs8yp9k+KbY9891nKGJDkCtwLf3llyuoLQ7m4yoTLlXmRiv0LTfmryqKLnzmQirxLq3mPCNxNG/pdCiDMGrnfSvdLZPb9Sa7MQDoOSZSMkvoviouLsjJiiXdMpLoaCTBMwzpBStELojMhiNzNGfptyozLqPJaiOJNCTpNCN3NCvpGSkMMDrg/CP+M3rhtyM9NObjPCNvNJ/obCOENJjniSNoNP3lQtUuLsjJSdUzLqPJBNz+M3rhZ9wWNOfjldxCNP7lzNx3NCvpmNyLNF7pzNx3NGPptNxkNG/pC9m7MQDocNRwLf3ljNeDMFXnu9T1LSHmadSoLQ7mg9TdLZPbLh6bNTHq0B2cNUTqIx5qNTnq3RykNV3qDxyrNXHqMx6NNRPppRnCNaTqMB6CNSHoLB5xNdXmABjRNcLq6BHRNR/rLB5aNS7lMR49NS7jEBTyNQDrPB4YNdng6REBNhzruA8ONjbrRgsgNl7rhQQvNoHrmR4vNDrWGO7RNR/rQwIxNoXrAAAyNofrjR80MtXHvf0xNoXr0h+6McnEe/svNoHrFiBIMf3B+fYnNm3rDCGsL1m5uvQgNl7rSPAONjbr/iD8Lwy6F+4BNhzr8OvyNQDrGSHRLyy5AOjRNcLq3eFqNTnq8eOrNXHqFSGnL+G4I+OkNV3q3eGbNTfq0OGCNSHo1OFaNS7lz+E9NS7jxOEYNdngnOG0NJXbZ+EvNDrWFfSaNIjWc+A0MtXHLuC6McnE6t9IMf3B9N6sL1m5uOGUL3u3597RLyy5A9+HL/y4+N7TLyW5KArXMoXIYSDdL/O4CCHTLyW5DSG9L/W4byC1L4W4YSCCL5C4qBteL3K2SB6UL3u37RklLwq21hUdL960ARhfL5e1wgXZLviyMw4EL7qz5BD2LvizmgiuLiyz4gLVLuGyAADELsqyHv2iLvKyHv3FLtGyPvrZLviy0PHDLryzHO/2LvizzfEEL7qzKuodL960WOReL3K2n9+CL5C4Pd+1L7W4/+dfL5e1lPQGL4KzAAD+Lh2zbAsGL4KzDvitMevA4BAxL0e0ywvpNKXZLNJZL8AVe9FoLwoVR8ytK0QQY8oILEcOF8nsLa4MrtH4K74VjdJpLJEWCdIoLBQW09NJLb4XntBpLygUUdBoL9kTCM9wL4cSwdyONOPr2dyiNPjr8NyGNPjrwNvAM3zrJ92xNH/3ONtUM0Xr5NlEMrvqZdX5K9QhLdyLMzUDy9xCNOH9sdm7MJYQ+dx4NIj72NNdK9wXxNOWLOr9wtM8LEoDBdT7LEX0M9RXLYroOtRcLVToTtQ9LVPoUtRsLVDomtSpLXzoy9SkLXnoW9VkLtroxdXKLv7oStZDL0npnNdlMMzpKyxhLb0XUiy5LK0Xci1JLJcWSTG5K78S4TTJKxEPhzC4K4UT6TbsLa4M+DBYL4sSgDTMLgQPVzBkLy4T9C9nL5ITLS5zL2IVKSx3LbsXfCyXLWIX5SzTLBMXwC/IK08UIiOmNArsMCObNO3rKCNyNOPrCyOKNArs1iMVNKfrOSOTNALsQCTAM33ryCRUM0XrTShKMMzpHCZEMrvqFCO0NHTtoycGMRzqDyO5NCfuByPANBDvGCnNL47p3Cr8LaXotilELzvp9iLPNGbxOyrKLv/opSplLszoTyu/LXnoZSupLW7oXit+LWXoiCuJLV3omStOLVDovCtiLU7otys6LWXotCtnLW/onSt3LXjoLSvfLa7o3CaoMY/qaCXVMhLrNiOWNEvs7COlMzYDICOTNIn7TiNcNOL9iiuGLafojiuALUvptytjLdLouis4LYro0itRLTDp1ytLLfDp3ys/LUHrzyssLWXwEizwLEz0KCxdK9wXPCyWLOr9FixfK74bNixmLD4DFiwsKycfsSviKksljysCK/QkZyspK3ckmyr5K9QhDifiL/IT3iU7MXwO/yviKxsTDSytLM79iit8LVnrpytLLWLw0SsWLTf0TtGRP5efTtHmPvGkrN8sPhmjTtH3PgOpTtGUP8msROOMPsmsTtGGQGqvrN8bQBqwTtGQQU+vovEHQAywTtFTQVGwovF2PQOpc+pDPpefOfV3PRmjAAD2PVaf0fhaPxqwxwqjPf6qXg6JPkquXg50PtakxwrBP1GwvByAQAyw9hF9PfGkjRVQPlafvBwtPv6qVCAsPhmjsi5TQVGwsi71P9aksi6gP5Wfsi7mPvGksi6UP8msFxaaQYSwUxalPVmyUxZ6OjKzUxZ+RMysUxbyQN6nUxZLQTOkUxbKRKCobBaQLKC0UxaoQYiqUxZtQPKsUxYHPmKuUxb7O7yubBaQLJ6rShXqNs6zShWlPVmyShWYQpavShXmRFCpShUQRMCmShVLQTOkShV+RMysShXyQN6nMRWQLKC0ShV+QWWrShXxPgSuShX7O7yuMRWQLJ6rUxavQzimShWTQZSpturyQN6ntupLQTOkeup2REuntup6OjKzturMLNe0z+qQLKC0tuqAQ5yutuqMQXCwturtRLmqtup+QWWrturxPgSutuqqOaSuz+qQLJ6rrenqNs6zremMQXCwrel+RMysremvQzimrelLQTOkremlQRGqlOmQLKC0rekWQTGsrenxPgSurenbOr2ulOmQLJ6rremQLAS9remlPVmyeuqWRNWsrenyRAOqrenyQN6nuS98BRpi5DR8BbFSHMt8BbFSHMt8BQdd4Qh8BYF31xQ3BTB2dih8BdVrWeJ8BV9zy/J8BTB3HNF8BRNj/dZ8BT5rHMt5BLFS5DR5BLFS5DR5BAddHMt5BAddxSJ5BHxwLhh5BFB1pwZ5BJx37915BPJwsth5BO5sHNF5BBNjiyl5BKBqA/a+BI13A+d5BBZ1Ei55BCtkADU3BRNdBit8Ba1ozCR8BQVvdR43BR5zQg95BPd2Lut8BRR24jQOBQBY9DT1CaZY9DQCCdBe4jQcBd5hQzQqCeheQzQlCoFYQzQOBQBYQzQcBd5h9SuRD1FqSzS5D1xpVDNqEeFe9SwvEhlaVDPeEMpeSzQtD0Zp9SsGDztq9SykEQNa9Su6FWtoSzTrFXhnVDMHGBBd9Sz9GFFYVDN8F/RcWjR/FW9n9SsvFU9o9SxyGDVYOzDUBakwUzXUBbcr8DfUBejZNi/UBfbW8DfjBOjZUzXjBLcrOzDjBKkwNi/jBPbW1csOBQBY58v1CaZY58sCCdBe1cscBd5hNssqCeheNsslCoFYNssOBQBYJMs3Bahhtcu5D1xpC9SRD1FqrMxqEeFeC9MvEhlatcstD0ZprMzeEMpeC9QGDztq99KPESxatcvrFXhnC9S6FWtorMwHGBBdC9P9GFFYpst/FW9nrMx8F/RcC9QvFU9oC9NyGDVYrcrUBbcrxc/UBakwEMjUBejZytDUBfbWrcrjBLcrEMjjBOjZxc/jBKkwytDjBPbWbQC+BOS4WwAABpihWwBqCbGdbQClD9GeWwBKEN+npf9qCbGdpf8ABpihpf+qBB65pf9KEN+nk/+lD9Gez//fD52ezgu+BOS4vAsABpihvAtqCbGdzgulD9GevAtKEN+nBQtqCbGdBQsABpih8wq+BOS4BQtKEN+n8wqlD9GeMAvfD52eDfW+BOS4+/QABpih+/RqCbGdDfWlD9Ge+/RKEN+nRPRqCbGdRPQABpihMvS+BOS4RPRKEN+nMvSlD9Geb/TfD52eIRi+BOS4DxgABpihDxhqCbGdIRilD9GeDxhKEN+nWRdqCbGdWRcABpihRxe+BOS4WRdKEN+nRxelD9GegxffD52euei+BOS4p+gABpihp+hqCbGdueilD9Gep+hKEN+n8edqCbGd8ecABpih3+e+BOS48edKEN+n3+elD9GeG+jfD52edSS+BOS4YyQABpihYyRqCbGddSSlD9GeYyRKEN+nrCNqCbGdrCMABpihmiO+BOS4rCNKEN+nmiOlD9Ge1yPfD52eZty+BOS4VNwABpihVNxqCbGdZtylD9GeVNxKEN+nndtqCbGdndsABpihi9u+BOS4ndtKEN+ni9ulD9GeyNvfD52eBdc0Bgu65dkVDMGfGyYVDMGf+yg0Bgu6GybYDO2f5dnYDO2fBdf3Bje6+yj3Bje61QapObsB1QZ6M44AHAcYNd7d1Qa7ORnx5PgYNd7dK/l6M44AK/mpObsBK/luOgH7K/ndOKnr1QZ6MzPdK/l6MzPdKgbhOQ4C1vmeOjX91QZoOrD41vmNOjz2KgYBOg/xKgYFOATm1QaeNTPdK/meNTPdTtEIRk+gTtH0RfKf5tTTRU+gTtGrRRygfdihRU+gROMERUigTtFDRDKeFdx0RU+grN9LRU+gTtEzQ7mbc+rqRE+g2+bqQomdROMmRU+g2+YGRU+g0fifQQqbOfWpQ1yfCu7SRE+govG/RE+gAACIRPKfOfWwRE+g0filRE+gaPyeRE+gAACcRE+gjRUlQzKeLweDREigmAOeRE+g9hH9QbmbLwelRE+gxwqwRE+gjRXWRPKfXg6/RE+g9hHSRE+gJRnkREigjRXqRE+gJRkGRU+gvBwmRU+gsi4hQ0absi6rRRygVCBLRU+g6yN0RU+ggyehRU+gsi6iRNGeGivTRU+gsi4IRk+gIi/KNmqZIi9NRXOYIi9ESOibIi8NPnWyIi/KNpWuIi/VRouuIi9oQ3WyQi5ESOibQi5NRXOYQi7KNmqZQi7KNpWuQi4NPnWyQi5oQ3WyQi7VRouuvtHKNmqZvtFNRXOYvtFESOibvtENPnWyvtHKNpWuvtHVRouuvtFoQ3Wy3tBESOib3tBNRXOY3tDKNmqZ3tDKNpWu3tANPnWy3tBoQ3Wy3tDVRouuijcMBQPYijdoDgjYijfzDOreijccBbfk6zbzDOre6zZoDgjY6zYMBQPY6zYcBbfkFckMBQPYFcloDgjYFcnzDOreFckcBbfkdsjzDOredshoDgjYdsgMBQPYdsgcBbfkHCfHETlYVTXHETlYHCfbFydXVTXbFydXHCc0HRBUVTU0HRBUHCcsIVVPVTUsIVVPHCdJI4hJVTVJI4hJHCdJI1xDVTVJI1xDHCcsIY49VTUsIY49HCc0HdQ4VTU0HdQ4HCfbF701VTXbF701HCfHEas0VTXHEas0HCeyC701VTWyC701HCdaBtQ4VTVaBtQ4HCdiAo49VTViAo49HCdFAFxDVTVFAFxDHCdFAIhJVTVFAIhJHCdiAlVPVTViAlVPHCdaBhBUVTVaBhBUHCeyCydXVTWyCydXHCfHETlYVTXHETlYHCfHETlYHCfbFydXHCfHEXJGHCc0HRBUHCfHEXJGHCcsIVVPHCfHEXJGHCdJI4hJHCfHEXJGHCdJI1xDHCfHEXJGHCcsIY49HCfHEXJGHCc0HdQ4HCfHEXJGHCfbF701HCfHEXJGHCfHEas0HCfHEXJGHCeyC701HCfHEXJGHCdaBtQ4HCfHEXJGHCdiAo49HCfHEXJGHCdFAFxDHCfHEXJGHCdFAIhJHCfHEXJGHCdiAlVPHCfHEXJGHCdaBhBUHCfHEXJGHCeyCydXHCfHEXJGHCfHETlYHCfHEXJGVTXbFydXVTXHETlYVTXHEXJGVTU0HRBUVTXHEXJGVTUsIVVPVTXHEXJGVTVJI4hJVTXHEXJGVTVJI1xDVTXHEXJGVTUsIY49VTXHEXJGVTU0HdQ4VTXHEXJGVTXbF701VTXHEXJGVTXHEas0VTXHEXJGVTWyC701VTXHEXJGVTVaBtQ4VTXHEXJGVTViAo49VTXHEXJGVTVFAFxDVTXHEXJGVTVFAIhJVTXHEXJGVTViAlVPVTXHEXJGVTVaBhBUVTXHEXJGVTWyCydXVTXHEXJGVTXHETlYVTXHEXJGq8rHETlY5NjHETlYq8rbFydX5NjbFydXq8o0HRBU5Ng0HRBUq8osIVVP5NgsIVVPq8pJI4hJ5NhJI4hJq8pJI1xD5NhJI1xDq8osIY495NgsIY49q8o0HdQ45Ng0HdQ4q8rbF7015NjbF701q8rHEas05NjHEas0q8qyC7015NiyC701q8paBtQ45NhaBtQ4q8piAo495NhiAo49q8pFAFxD5NhFAFxDq8pFAIhJ5NhFAIhJq8piAlVP5NhiAlVPq8paBhBU5NhaBhBUq8qyCydX5NiyCydXq8rHETlY5NjHETlYq8rHETlYq8rbFydXq8rHEXJGq8o0HRBUq8rHEXJGq8osIVVPq8rHEXJGq8pJI4hJq8rHEXJGq8pJI1xDq8rHEXJGq8osIY49q8rHEXJGq8o0HdQ4q8rHEXJGq8rbF701q8rHEXJGq8rHEas0q8rHEXJGq8qyC701q8rHEXJGq8paBtQ4q8rHEXJGq8piAo49q8rHEXJGq8pFAFxDq8rHEXJGq8pFAIhJq8rHEXJGq8piAlVPq8rHEXJGq8paBhBUq8rHEXJGq8qyCydXq8rHEXJGq8rHETlYq8rHEXJG5NjbFydX5NjHETlY5NjHEXJG5Ng0HRBU5NjHEXJG5NgsIVVP5NjHEXJG5NhJI4hJ5NjHEXJG5NhJI1xD5NjHEXJG5NgsIY495NjHEXJG5Ng0HdQ45NjHEXJG5NjbF7015NjHEXJG5NjHEas05NjHEXJG5NiyC7015NjHEXJG5NhaBtQ45NjHEXJG5NhiAo495NjHEXJG5NhFAFxD5NjHEXJG5NhFAIhJ5NjHEXJG5NhiAlVP5NjHEXJG5NhaBhBU5NjHEXJG5NiyCydX5NjHEXJG5NjHETlY5NjHEXJGgSTHEXzTCzbHEXzTgSTbF2rSCzbbF2rSgSQ0HVTPCzY0HVTPgSQsIZnKCzYsIZnKgSRJI8zECzZJI8zEgSRJI5++CzZJI5++gSQsIdK4CzYsIdK4gSQ0HRe0CzY0HRe0gSTbFwGxCzbbFwGxgSTHEe6vCzbHEe6vgSSyCwGxCzayCwGxgSRaBhe0CzZaBhe0gSRiAtK4CzZiAtK4gSRFAJ++CzZFAJ++gSRFAMzECzZFAMzEgSRiApnKCzZiApnKgSRaBlTPCzZaBlTPgSSyC2rSCzayC2rSgSTHEXzTCzbHEXzTgSTHEXzTgSTbF2rSgSTHEbXBgSQ0HVTPgSTHEbXBgSQsIZnKgSTHEbXBgSRJI8zEgSTHEbXBgSRJI5++gSTHEbXBgSQsIdK4gSTHEbXBgSQ0HRe0gSTHEbXBgSTbFwGxgSTHEbXBgSTHEe6vgSTHEbXBgSSyCwGxgSTHEbXBgSRaBhe0gSTHEbXBgSRiAtK4gSTHEbXBgSRFAJ++gSTHEbXBgSRFAMzEgSTHEbXBgSRiApnKgSTHEbXBgSRaBlTPgSTHEbXBgSSyC2rSgSTHEbXBgSTHEXzTgSTHEbXBCzbbF2rSCzbHEXzTCzbHEbXBCzY0HVTPCzbHEbXBCzYsIZnKCzbHEbXBCzZJI8zECzbHEbXBCzZJI5++CzbHEbXBCzYsIdK4CzbHEbXBCzY0HRe0CzbHEbXBCzbbFwGxCzbHEbXBCzbHEe6vCzbHEbXBCzayCwGxCzbHEbXBCzZaBhe0CzbHEbXBCzZiAtK4CzbHEbXBCzZFAJ++CzbHEbXBCzZFAMzECzbHEbXBCzZiApnKCzbHEbXBCzZaBlTPCzbHEbXBCzayC2rSCzbHEbXBCzbHEXzTCzbHEbXB9cnHEXzTf9vHEXzT9cnbF2rSf9vbF2rS9ck0HVTPf9s0HVTP9cksIZnKf9ssIZnK9clJI8zEf9tJI8zE9clJI5++f9tJI5++9cksIdK4f9ssIdK49ck0HRe0f9s0HRe09cnbFwGxf9vbFwGx9cnHEe6vf9vHEe6v9cmyCwGxf9uyCwGx9claBhe0f9taBhe09cliAtK4f9tiAtK49clFAJ++f9tFAJ++9clFAMzEf9tFAMzE9cliApnKf9tiApnK9claBlTPf9taBlTP9cmyC2rSf9uyC2rS9cnHEXzTf9vHEXzT9cnHEXzT9cnbF2rS9cnHEbXB9ck0HVTP9cnHEbXB9cksIZnK9cnHEbXB9clJI8zE9cnHEbXB9clJI5++9cnHEbXB9cksIdK49cnHEbXB9ck0HRe09cnHEbXB9cnbFwGx9cnHEbXB9cnHEe6v9cnHEbXB9cmyCwGx9cnHEbXB9claBhe09cnHEbXB9cliAtK49cnHEbXB9clFAJ++9cnHEbXB9clFAMzE9cnHEbXB9cliApnK9cnHEbXB9claBlTP9cnHEbXB9cmyC2rS9cnHEbXB9cnHEXzT9cnHEbXBf9vbF2rSf9vHEXzTf9vHEbXBf9s0HVTPf9vHEbXBf9ssIZnKf9vHEbXBf9tJI8zEf9vHEbXBf9tJI5++f9vHEbXBf9ssIdK4f9vHEbXBf9s0HRe0f9vHEbXBf9vbFwGxf9vHEbXBf9vHEe6vf9vHEbXBf9uyCwGxf9vHEbXBf9taBhe0f9vHEbXBf9tiAtK4f9vHEbXBf9tFAJ++f9vHEbXBf9tFAMzEf9vHEbXBf9tiApnKf9vHEbXBf9taBlTPf9vHEbXBf9uyC2rSf9vHEbXBf9vHEXzTf9vHEbXB",i:"AAABAAIAAQAAAAMABAABAAMAAgABAAUABQAGAAIABgAFAAcABQAIAAcACAAFAAkACgALAAkADAALAAoADQAOAAwADwAQABEAEgAQABMAEwAUABIAFAATABUAFgAVABMAFgAXABUAGAAZABoAGwAcAB0AGwAeABwAHgAbAB8AIAAhACIAIQAjACIAIAAkACEAIwAhACQAJAAlACMAJgAnACgAKAApACYAJAAoACUAKgAkACAAKgArABsAHwAbACsAJAAqABsAGwAsACQAKAAkACwAKAAtACkALAAtACgALAAuAC0ALwAwACwAMQAyAC8ALAAzAC4AMwAsADAANAA1ADYANgA3ADQANAA3ADgAMQA4ADkAMgAxADkALwAsADEALAAbADoAOwA6ABsAOgA8ACwALAA8ADEANAA4ADEAPQA+AD8AQAA+AEEAPgBCAEEAQwBBAEIAQgBEAEMAQQBDAEUAQABBAEUARABFAEMARABGAEUARgBHAEUASABEAEkASABGAEQARgBIAEoASwBMAEYATQBLAEYATQBGAE4ATgBGAE8ASwBNAFAAUABRAEsAUgBLAFEAUgBTAEsAUwBSAFQARgBMAFUARQBHAFYARgBXAEcAVQBXAEYASwBYAEwATABZAFUARQBWAEAAWgBAAFYAVgBbAFoAWwBWAFwAXABWAF0AXgBZAFgAWABfAF4AYABhAFgAYQBiAFgAYwBkAGUAZQBmAGMAZwBjAGYAZwBoAGkAaABqAGkAawBoAGcAZwBmAGsAaABrAGoAagBsAGkAbABtAGkAbgBpAG0AbQBvAG4AcABuAG8AbwBxAHAAcQByAHAAcgBxAFMAcQBvAG0AbQBsAHEAbABqAGsAZQBsAGsAZgBlAGsAYABsAGUAWABLAFMAWABTAHEAcQBsAFgAbABgAFgAYABzAGEAYAB0AHMAcwB1AGEAdgB3AD0AeAB5AD0AeQB6AD0AdgA9AHoAegB7AHYAdgB8AH0AdgB+AHcAfQB+AHYAfQB8ABAAfAB2AHsAfAATABAAfAAWABMAfAB/ABYAgAB/AHwAgAAaABkAgQAYABoAGgCCAIEAgwCBAIIAhACCAIUAhQCGAIQAhwCGAIUAggAaAIUAgAB8ABoAfAB7ABoAGgB7AIgAGgCJAIUAigCLAIcAigCMAIsAjQCMAIoAjACNAB0AHQCNABsAOwAbAI0AjQCOADsAjgCPAJAAjwCOAI0AkQCQAI8AkgCQAJEAkgCRAJMAlACVAJMAlQCUAJYAkwCRAJQAjwCXAJEAjQCXAI8AdwCYAD4APQB3AD4AAQCYAAUACQB+AAoACgB+AAwABQB+AAkABQB3AH4ADAB+AH0AfQAQAAwADAAPAA0AEAAPAAwAdwAFAJgAAQAEAJgABAADAJkABACZAJoAmwCcAEkASABJAJwABACaAJsAVQCdAFcARwBXAJ0AnQBdAEcAVgBHAF0ATABYAFkATQBOAFAATgBPAFAASABQAE8ATwBKAEgASgBPAEYARACbAEkAmwBEAAQAQgAEAEQAmAAEAEIAQgA+AJgAngCUAHoAiQB6AJQAkQCJAJQAlwCJAJEAjQCKAJcAlwCKAJ8AlwCfAIkAhQCKAIcAigCFAJ8AiQCfAIUAiAB6AIkAiQAaAIgAegCIAHsAeQCeAHoAkgCTAJUAPAA6ADEAOwCgADoAOwChAKAAjgChADsANAAxADoAjgCiAKEAkACiAI4AogCQAJIAOgCgAKEAOgCjADQAogCkAKEApACiAJIApQChAKQAoQClAKYApgA6AKEAOgCmAKMAlQCnAJIApwCVAJYAlgCoAKcAowCmAKkANACjAKkApACqAKUAqgCkAJIAqgCSAKcAqwCsAK0ArgCtAKwAqwCvALAAqwCxAK8AsQCrALIAswC0ALUAswC1AKsAsgCrALUAswCtALYANACpALYANAC3ALgAtwA0ALkANAC6ALkArQCzAKsArQA0ALYAVABSAFEAUQBwAFQAuwBUAHAAcgC7AHAAvAC9AL4AvwC+AL0AvADAAL0AwQC9AMAAwgDBAMAAwwDEAMUAxgDHAMgAyADJAMoAywDMAM0AzADLAM4AzwDQANEA0gDPANEA0wDUANEA0gDRANQA1QDSANYA1QDWANcA2ADVANcA1wDZANgA2gDYANkA2wDaANkA3ADbANkA3QDcANkA3gDdANkA2QDfAN4A4ADeAN8A3gDgAOEA4gDhAOAA3gDhAOMA4ADkAOIA4QDiAOMA4wDiAOUA5QDeAOMA3gDlAOYAvwC9AOYA5gDdAN4A3QDmAL0A2wDSANoA2gDSANgA1QDYANIA2wDPANIA2wDOAM8A2wDMAM4AygDnAMgAxgDIAOcA5wDEAMYA5wDCAMQAxADCAMUA5wDdAL0A3QDnANwA6ADMANsA6ADnAMoA5wDoANsA5wDbANwAvQDBAOcAwQDCAOcA6QDqAOsA7ADtAO4A7wDtAOwA7wDwAPEA8gDxAPAA7ADzAPAA8wDsAPQA9QD2APcA+AD3APYA9QD5APYA+gD5APUA9QD7APwA/AD9AP4A/wAAAfsA9QD/APsAAQECAf8A7AADAQEBAwHsAAQBBQEGAQcBCAEGAQkBBQEJAQYBBQEHAQoBBwHrAAoB6QDrAAcBBAHsAAcB7ADpAAcB7AALAekA7ADuAAsB7QDvAAwB/wD1AAEB7AABAfUA8ADvAOwA7AANAfQADQHsAA4B7AAPAQ4B9wDsAPUA7AD3AA8B/QD8APsAxQDCABABwgDAABABvgAQAcAAwAC8AL4AwwDFABEBvgC/AOUAvwDmAOUA5QDiAOQAwwASAcQAEgETAcQAxgDEABMBxwDGABMByADHABMBEwEUAcgAyQDIABQBFAHoAMkAygDJAOgAzQDMAOgA6AAVAc0AywDNABUBzgDLABUBzwDOABUBFQHXAM8A0ADPANcA0QDQANcA0wDRANcA1ADTANcA0gDUANcA1gDSANcA7QAWAe4ACwHuABYB6QALARYB6gDpABYB6gAXAesACgHrABcBBQEKARcBCQEFARcB8QAYAQwBCQEZAQgBDAHvAPEABgEIARkBBwEGARkBBAEHARkBGQEaAQQBAwEEARoBAQEDARoBAgEBARoB/wACARoBGgEbAf8AAAH/ABsB+wAAARsB/QD7ABsB8ADzAPIAHAHyAPMA8wD0ABwBHQEcAfQA9AANAR0BDQEOAR0BDgEPAR0BDwH3AB0B+AAdAfcA9gD5APgAGwH4APkA+QD6ABsB+gD1ABsB9QD8ABsB/AD+ABsB/gD9ABsBHgEfASABHgEhAR8BHwEiASABIwEfASEBJAEgASIBIAEkASUBIgEmASQBIgEfASMBIwEnASIBJwEjASgBIAEpAR4BHgEqASsBKwEhAR4BLAEtAS4BLwEwATEBMAEyATEBMwExATQBNQE2ATMBMwE0ATUBNgE1ATcBNwE4ATYBOQE3ATUBNQE6ATkBNQE0AToBOwE6ATwBPAE6ATQBOwE8AT0BPAE+AT0BPwE9AT4BQAE/AT4BPgFBAUABQgFAAUEBQgFDAUQBRQFEAUMBRgFFAUMBRwFGAUMBSAFJAUoBSwFKAUkBTAFIAUoBSgFNAUwBTgFPAVABUAFPAVEBUgFfAGIAYgBfAFgAWQBeAC0BVQBZAC0BVQBTAZ0AnQBTAV0AVAFdAFMBLQEsAVUAUwFVACwBVQEuAV4ALQFeAC4BXgBKAVUBVQFKATABSgEyATABMQEyATQBQwEyAUoBMgFDAUEBQQE+ATIBQQFDAUIBVgFHAUMBQwFLAVYBVwE+ATwBMgE+AVcBNAEyAVcBNAFXATwBeAA9AD8AeAA/AFgBWAFZAXgAWQFaAXgAeQB4AFsBWwF4AFoBXAFaAVkBWwFaAV0BXAFdAVoBeQBbAZ4AWwFdAZ4AXgGeAF0BngBfAZQAlABfAZYAXwFgAZYAYAFfAWEBYgFhAV8BYQFiAWMBXgFiAV8BYgFkAWMBZAFiAV4BZQFmAWMBYQFjAWYBYQFmAWcBZgFoAWcBZgFpAWgBagFjAWQBXAFrAWwBbQFuAW8BcAFxAV4BcAFyAXMBcwFyAXQBdQFrAVwBcgFuAXQBbgFyAW8BXAFsAW8BbwFyAVwBdgF3AXgBXAF4AXcBdwF1AVwBXQFcAXIBcgFeAV0BcgFwAV4BXwGeAF4BZAFeAXEBKgEpAXkBKgF5AVoAKgFaAFsAKgEeASkBXABdAFQBWwBcAFQBWwArASoBKwFbAHoBVAF6AVsAewE/AHkBeQEpAXsBfAF7ASkBWQFYAXsBPwB7AVgBWgA/AD4AWgB5AT8APgBAAFoAIAF8ASkBfAEgAX0BJQF9ASABJQF+AX0BfgElAX8BfwElAYABgQF8AX0BfAGBAYIBggGDAXwBhAGFAVwBXAGGAYQBhgGHAYgBiQF8AYoBfAGDAYoBiQGHAXwBfAGGAXsBWQF7AYYBhgFcAVkBhgF8AYcBQwFKAUsBiwFNAUoBiwFKAV4AiwFQAYwBUQGMAVABjQFfAFIBjQFOAV4AXwCNAV4AXgBOAVABXgBQAYsBeAFcAYUBZwGOAWEBUwBUALsAuwByAFMAYAGPAagAYQGPAWABqACWAGABjgGQAWEBkQFhAZABYQGRAY8BkQGSAY8BrQCuAJMBrQCUATQArQCTAZQBNACUAZUBlgE0AJUBNACWAZcBNACXAboAuACYATQANACYATUAKwF6AZkBegFUAZkBIQGaASMBUwGZAVQBKAEjAZoBJwEoAZoBIgEnAZoBJgEiAZoBLgFVAZsBJgGcASQBJQEkAZwBgAElAZwBfwGAAZwBfgF/AZwBfQF+AZwBgQF9AZwBnAGdAYEBggGBAZ0BnQGeAYIBgwGCAZ4BigGDAZ4BhwGJAYoBiAGfAYYBhAGGAZ8BnwGFAYQBeAGFAaABdgF4AaEBoQGiAXYBdwF2AaIBdQF3AaMBdQGkAWsBbAFrAaQBbwFsAaQBbQFvAaQBdAFuAW0BbQFzAXQBcwGlAXABcQFwAaUBpQGmAXEBZAFxAaYBagFkAaYBYwFqAaYBZQFjAaYBZgFlAaYBpgFpAWYBaQGnAWgBZwFoAacBjgFnAacBpwGoAY4BkAGOAagBkAGpAZEBqQGSAZEBkgGoAI8BqACqAacAqgCnAKoBqgGlAKoAqQCmAKsBtgCpAKwBMwEvATEBOAEzATYBDAAOAK0BDgANAK4BDQAPAK4BCwAMAK0BDwARAK4BrQGvAQsACQALAK8BCAAJAK8BEQAQAK4BBwAIAK8BEAASAK4BBgAHAK8BEgAUAK4BrwGwAQYAAgAGALABAAACALABFAAVAK4BFQAXAK4BAwAAALABmQADALABmgCZALABFwAWALEBmwCaALABFgB/ALEBsgGxAX8AfwCAALIBgAAZALIBGQAYALIBGACBALIBgQCDALIBswGyAYMAgwCCALMBggCEALMBhACGALMBhwCzAYYAhwCLAIwAHQAcALQBHAAeALQBHgAfALQBKwC0AR8AKgAgACsATQGLAbUBiwGMAbUBTAFNAbUBjAFRAbUBUQFPAbUBTAG2AUgBSQFIAbYBTgG1AU8BTgGNAbcBSwFJAbYBtgG4AUsBVgFLAbgBjQFSAbcBRwFWAbgBuQG3AVIBRgFHAbgBRQFGAbgBUgFiALkBRAFFAbgBYgBhALkBQgFEAbgBYQB1ALkBQAFCAbgBPwFAAbgBdQBzALkBZAC5AXMAcwB0AGQAPQE/AbgBdABgAGQAYABlAGQAOwE9AbgBuAG6ATsBOgE7AboBugG7AToBOQE6AbsBNwE5AbsBOAE3AbsBtAC8AbUAIgArACAAKQAtAL0BvgG9AS0ALQAuAL4BLgAzAL4BMwAwAL4BvwG+ATAAMAAvAL8BLwAyAL8BMgA5AL8BOQA4AL8BOAA3AL8BwAG/ATcANwA2AMABNgA1AMABNQCYAcABwQHAAZgBmAG4AMEBuAC3AMEBtwC5AMEBwgHBAbkAuQC6AMIBugCXAcIBlwGWAcIBlgGVAcIBlQGUAcIBlAGTAcIBkwGuAMIBrgCsAMIBrACrAMIBqwCwAMIBsACvALwBrwCxALwBsQCyALwBsgC1ALwBJgApAL0BJwAmAL0BKAAnAL0BJQAoAL0BvQEiACUAIwAlACIAwwHEAcUBxgHHAcgBxgHJAccBygHHAckBywHMAc0BzgHPAdABzgHMAdEB0QHMAcsB0AHMAc4B0gHTAc0B1AHVAdIB1gHUAdIB1wHYAdkB2gHbAdgB3AHbAdoBzAHaAdgBzAHdAdoB3QHMAd4B3wHdAeAB3QHeAeAB3wHgAeEB4gHjAcwB5AHiAeUB4QHMAeMB5QHiAcwB5AHlAcQBxAHDAeQBxQHQAcYBxAHQAcUBzAHQAeUBxAHlAdAB0AHJAcYB5gHJAdABzwHnAeYBzwHmAdAB6AHpAeoB6AHqAesB6QHoAewB7QHpAewB7AHuAe0B7wHuAewB8AHxAfIB8QHzAfIB9AH1AfYB9QH3AfYB+AH5AfoB+AH7AfwB/QH8AewB+wHsAfwB/gH/AQAC/wEBAgICAQIDAgIC6wHqAQQC8AHvAewB8wHxAQUC8AEFAvEB7AEFAvABAwL/AesB6wH/Af4B/gHoAesB7AEGAgUC7AH1AQYCBwIGAvUB/QHsAQgC+wH4AfUB9QHsAfsB9QH0AQcC9wH1AfgB+AEJAvcB+AH6AQkC/wEDAgECCgLoAf4BCwLoAQoC6AELAgwCDQLsAegB6AEMAg0C7AENAggCDgIPAhACEQIQAg4CEgIOAhACDgIQAhECEwIUAhUCFgIXAhgCGQIaAhsCHAIbAhoCHQIeAhwCGgIdAhwCHQLFAR4CHwIgAiECIAIfAiICIgIjAiQCJQIPAiQCDwIlAhMCJAIjAiUCEwIQAg8CEAITAhICJgIUAhMCJgIlAhgCEwIlAiYCFgIYAiUCGQInAhoCGgInAigCFgIoAicCIwIpAiUCJQIpAhYCKAIWAikCKQIqAigCKwIqAikCKgIsAigCGgIoAiwCKQIjAisCLQIrAiMCLgItAiMCLAIvAhoCMAIxAjICLQIuAjACMQIwAi4CMwIyAjECLgI0AjECMQI1AjMCNQIxAjQCNQI2AjMCNwIzAjYCOAIfAjkCOgIfAjgCOwI8Aj0CPgI/AkACQQJCAj8CPwJDAkECQwI/Aj4CQwI+AjwCQQJDAkQCRAJFAkECQwJGAkQCQwI8AkYCPAI+Aj0CPAI7AkYCRwJIAjkCOgJJAkoCHwI6AkoCSQJLAkoCSwI3AkoCNgJKAjcCNAJKAjYCNgI1AjQCIwI0AjUCNQI0AiMCNAIuAiMCIwJKAjQCTAJKAiMCTAIfAkoCTAIjAh8CIgIfAiMCHwJNAjkCRgJOAk8CTgJHAk0COQJNAkcCTQJQAk4CRAJGAk8CTgJQAk8CIQJNAh8CHQIaAi8CUQJSAiwCLwIsAlICHQIvAlICUgJTAh0CVAJVAkECQgJBAlUCVQJWAkICPwJCAlYCVwJUAkECQQJFAlcCWAJZAloCWwJcAloCWAJaAlwCXQJZAlgCXgJbAl8CXwJgAl4CYQJeAmACYgJeAmECYgJjAmQCZAJlAmICYwJmAmcCYgJmAmMCZwJoAmMCZAJjAmgCaQJkAmgCagJpAmgCawJqAmgCagJrAmwCagJsAmUCZQJpAmoCZQJkAmkCXgJiAmUCWwJeAm0CXgJuAm8CcAJeAnECcAJyAl4CbgJeAnICZQJzAnECcQJeAmUCdAJzAmUCcwJ0AnUCdAJ2AnUCdwJ1AngCdwJ5AnUCegJ7AnkCfAJ7An0CewJ8AnUCdQJ8An4CdQJ+AnMCeQJ7AnUCWwJ/AlwCbQKAAlsCfwJbAoACXgKBAm0CgQJeAoICbwKCAl4CbAJ0AmUCdAJsAnYCdQJ2AngCgwKEAoUChgKHAogCWQKHAoYChwJZAl0CiQKDAocCigKHAl0CiAKHAoMCgwKFAogCJAIPAosCiwKMAiQCDgKLAg8CIgIkAowCjAKNAiICIAIiAo0CjQKOAiACIQIgAo4CTQIhAo4CjgJQAk0CDgISAo8CkAKPAhICEgITApACTwJQAlcCEwIVApACFQIUApACRAJPAlcCFAImApACJgIYApACGAIXApACRQJEAlcCkQKQAhcCFwIWApECFgInApECJwIZApECGQIbApECkgKRAhsCGwIcApICHAIeApICHgLFAVMCxQEdAlMCMgIzApMCMAIyApMCMwI3ApMCNwJLApMCSwJJApMCkwKUAjACLQIwApQCSQI6ApMClQKTAjoCKwItApQCOgI4ApUCOAI5ApUCKwJRAioCLAIqAlECOQJIApUCSAJHApUCRwJOApUClgKVAk4CTgJGApYCRgI7ApYCPAKWAjsCOwI9AjwCVgI8Aj0CPQI+AlYCPgJAAlYCQAI/AlYCYgJhApcClwJmAmICmAKXAmECYQJgApgCmQKYAmACYAJfApkCmgKZAl8CXwJbApoCWwJaApoCWQKaAloCWQKGAoQChgKIAoQCiAKFAoQCaAKbAmsCbAJrApsCdgJsApsCeAJ2ApsCdwJ4ApsCmwJ6AncCeQJ3AnoCewKcAn0CbwJuAp0CggJvAp0CbgJyAp0CgQKCAp0CcgJwAp0CbQKBAp0CgAJtAp0CnQKeAoACnwKdAnACfwKAAp4CcAJxAp8CoAKfAnECcQJzAqACXAJ/Ap4CoQKgAnMCWAJcAp4CcwJ+AqECfgJ8AqECnAKhAnwCfAJ9ApwCigJdAlgCWAKJAooChwKKAokC4AHMAeEBzAHgAd4BzQHMAdIB0gHMAdgB1wHWAdIB0gHYAdcBogKjAqQCzQGiAqQCogLNAaMCzQGkAssB0wGlAs0BpQLTAdIBowLNAaUCpgKlAqcCqAKnAqUCqQKqAqcCqAKpAqcCqQKoAqsCrAKrAqgCrQKoAqUCrQLSAdUB0gGtAqUC5AHDAa4C5AGvAuIB4wHiAa8C4QHjAa8C3wHhAa8CrwKwAt8B3QHfAbAC2gHdAbACsAKxAtoB3AHaAbEC2AHbAdwB3AGyAtgBsgKzAtgB2QHYAbMC1wHZAbMC1gHXAbMCswK0AtYB1AHWAbQC1QHUAbQCrQLVAbQCtAK1Aq0CqAKtArUCrAKoArUCqwKsArUCpAKjArYCtgK3AqQCywGkArcCowKlArYCpQKmArYC0QHLAbcCpgKnArYCtwK4AtEBtQK2AqcCzgHRAbgCpwKqArUCqgKpArUCuAK5As4BzwHOAbkCqQKrArUC5wHPAbkC5gHnAbkCyQHmAbkCygHJAbkCuQLIAcoBxwHKAcgB6gHpAboC6QHtAboCuwK6Au0B7QHuAbsC7gHvAbsC7wHwAbsCvAK7AvAB8AHyAbwCBAK9AusB8gHzAbwCAwLrAb0CvgK/AvwB+AH8Ab8C/AH9Ab4C/QEIAr4CwAK+AggC+QH4Ab8CCAINAsACwQLAAg0CDQIMAsEC+gH5Ab8CDAILAsECCQL6Ab8CCwIKAsECCgL+AcEC/gEAAsECAgLBAgACAAL/AQIC9wEJAr8CvwLCAvcB9gH3AcIC9AH2AcICBwL0AcICBgIHAsICBQIGAsICwgK8AgUC8wEFArwCwwLEAsUCxgLHAsMCyALJAsoCyALLAskCxALMAsUCxQLNAs4CxQLMAs0CzQLPAs4C0ALRAtIC0wLUAtEC0QLQAtMC0ALVAtMC1ALTAtYC1gLTAtcC1wLTAtgC2ALTAtUC2QLaAtsC3ALdAtkC3QLcAt4C3QLaAtkC3gLfAt0C3QLfAtUC4ALQAtIC4QLVAtAC0gLPAuACzQLgAs8C4QLQAuAC1QLhAt0C4QLiAt0C2gLdAuMC4wLkAtoC5ALlAtsC2wLaAuQC5gLnAugC5gLpAucC6QLqAucC6wLnAuoC5gLoAuIC7ALmAuIC5wLiAugC7ALiAu0C5wLuAuIC7gLnAu8C8ALiAu4C7gLxAvAC6wLvAucC6gLyAusC7wLzAu4C7wL0AvMC9ALvAusC9QL2AvcC9wL4AvUC9QL4AvkC9QL6AvQC9AL6AvMC+wLzAvwC8wL9AvwC+wL8Av0C/gL/AvsCAAMBAwIDAgMDAwQDBAMFAwIDBgMAAwUDAAMGAwcDAgMFAwADCAP+AgED8wL7Av8C/gLzAv8CCAPzAv4C8wIIAwkDCgPuAvMCCQMKA/MC7gIKAwsDDAMLAwoD4gLwAt0C4gLhAu0CDQPsAu0C7AIOAw8DDwMQA+wCEAMRA+wCEgMQAxMDEQMSAxQDFQMUAxIDEgMWAxUDFwMVAxYDGAMXAxYDFgMZAxgDGgMYAxkDGwMaAxkDHAMbAxkDHQMYAxoDGwMdAxoDHgMUAxUDHAMfAxsDHQMbAx8DHQPmAhEDIAPmAh0DIQPmAiADIQPpAuYCIgPpAiED6gLpAiIDIwPqAiID8gIjAyQDJAMlA/ICJgMnAyUDKAMlAyQDKQMqAysDLAMtAy4DLAMuAy8DMAMxAy8DMgMwAy8DMwMyAy8DNAMzAy8DNQM0Ay8DNQM2AzcDNgM4AzcDOQM3AzgDOAM6AzkDOQM7AzwDPAM7Az0DPgM9AzsDOgM7AzkDPwM7AzoDOwM/A0ADQAM+AzsDPgNAA0EDQgNBA0ADQgNDA0EDRANBA0MDQwNFA0QDRQNDA0YDQgNGA0MDQgNHA0YDRwNCAx0DSANHAx0DSANJA0oDSQMfAxwDSQNIAx0DSQMdAx8DIAMdA0IDIANAAyEDQANLAyEDIANCA0AD7QLhAuAC4AJMA+0CTANNA+0C7QJNA04DTwNQA00DUANPA1EDTwNSA1EDUQNTA1ADTwNNA1QDVQNUA00DVgNVA00DVgNMA1cDWANXA0wDTANWA00DWQNaA1sDXANdA14DXwNeA10DXANgA2EDXgPIAmIDYgNjA14DYwNgA14DXANeA2ADXgNfA1oDTANZA1gDTANeA1kDWgNZA14D4AJeA0wDzQJeA+ACzQLMAl4DUANOA00DUwNkA1ADZANlA1ADZQNmA1ADZgNnA1ADaANnA2kDZwNoA1ADagNoA2sDagNsA20DbANuA20DagNtA1ADbgNvA20DcANtA28DcQNtA3ADcgNtA3EDcwN0A3UDdgN3A3UDdwN2A3gDdwN4A3kDegN7A3kDewN6A3wDdwN5A3sDewN9A3cDfQN7A3wDfgN3A38DdwN+A4ADgQN3A4ADdwOBA4IDdwOCA4MDdwODA4QDhAOFA3cDdwOFA4YDhwMPA4gDDwOHA4kDiAMPA4YDigOLA4kDiwOKA4wDDwOJA4sDiwOMA40DjgOPA40DjwOQA40DkAOPA5EDkgOQA5MDkwOQA5EDkAOSA5QDkAOUA5UDlQOWA5ADlgOVA5cDlgOXA5gDlgOYA5kDmgObA5kDkAOWA5wDjQOQA5wDDwOLA40DdwOdA38DfQOdA3cDcwN1A3cDbQNyA3MDdwOeA3MDDwN3A4YDdwMPAw4DDwONA5wDDwOcA58DEAMPA6ADoAMPA6EDnwOhAw8DUANoA2oDUAOeA04DngNQA20D7QKiAw0DTgOiA+0CogNOA54DowPsAg0D7AKjAw4DowMNA6ID1AKkA9EC1AKlA6YDpgOkA9QCpAOmA6cDpwOmA6gDpwOpA6QD0QKkA6oD8QLuAgsDqwPwAqwDrAOtA64DrwOtA6wDqwOsA64DsAOxA68DsQOwA7IDsgOzA7QDswOyA7UDtgOzA7UDsgO3A7UDtQO4A7YDuQO2A7gDugO5A7gDuAO7A7oDvAO6A7sDuAO9A7sDvgO7A70DvwO+A70DvQPAA78DwQO/A8ADwAMMA8EDwgPDA8EDDAPCA8EDCQPEA8IDCQMIA8QDwgMKAwkDwgMMAwoDDAPAAwsDCwPAA/ECtwO9A7gDvQO3A8ADtwO4A7UDtwOyA7ADrAOwA68D8QLAA/ACtwPwAsADsAPwArcDrAPwArAD3QLwAuMCyAJeA8sCzALLAl4D8wL6Av0CngNtA3MDowOiA54DngN3Aw4DowOeAw4DIwMrAyQDKwMjAykDxQMpA8YDxQPGA8cDNgMtA8cDNgM1Ay8DNgMuAy0DLgM2Ay8DEQPmAuwCEgMRAxADOgM4A0sDPwM6A0sDQAM/A0sDNgPHA8gDyAPHA8YDyANLAzYDNgNLAzgDIQPIA8YDyAMhA0sDxgMiAyEDxgMjAyID6gIjA/ICIwPGAykDJgMlAygDswO2A7QDyQO0A7YDygPJA7wDvAPLA8oDywPMA8oDzAPNA8oDzQPOA8oDzwPKA84DzgPQA88D0APRA88D0gPTA9QD1QPTA9ID1gPXA9QD1gPUA9gD2QPWA9gD2gPYA9QDnAPbA9oDnAPaA58D2APaA9sD3APYA9sDmQObA90D3QOcA5kDlgOZA5wDnAPdA94DnAPeA9sD3wOfA9oD4AOfA98D3wPhA+AD3wPiA+ED4QPjA+AD4APjA6ED4AOhA58D5APjA+ED4wPkAxMDPQPiA+UDPQPmA+ID5wPoA+YD4gPpA+ED6QPiA+YD5gPoA+kD6APnA+oD6APrA+kD6gPrA+gD6wPsA+kD6gPsA+sD7APtA+kD7QPuA+kD4QPpA+4D4QPuA+QDEwPvA/ADoAOhA+MD4wMQA6ADEAPjAxMDEgMTA/AD7wMTA+QD8QPkA+4D7gPtA/ID1APTA9oD0wPVA/MD9APzA/UD8wP0A9MD9gP3A/gD+APwA/YD8AP4AxIDHgMRAxQDzgLPAtIC+QPSAtEC0gL5A84C0QKqA/kDqgP6A/kDwwLFAsYCxgLFAvsDxQL8A/sD+wP8A/0DwwLHAv4D/wPGAvsD/wMABMYC+wMABP8D/AMBBAIEAwQEBAUEBgQHBAgEBAQIBAcECAQJBAYECQQIBAoEBAQKBAgECwQMBAoEDAQLBA0ECgQEBAsEDQQLBA4EDgQPBA0EEAQPBBEEDgQRBA8EEgQTBBQEEwQSBBUEFQQWBBMEFQQXBBYEFwQVBBgEGAQZBBcEGgQbBBwEHQQeBB8EGgQfBB4EHwQaBBwEHQQfBBwEIAQdBBwEAAMhBCIEAAMHAyEECAMBAwADxAMIAyMEIwQIAwADIwQAAyIEIwQgBMQDJATEAyAEJQQmBCQEJAQnBCUEJAQgBCcEJwQgBBwEGwQnBBwEuwOqA6QDpAMoBLsD0AO7AygEpAOpAygE0QMoBKkDqQOnA9ED0AMoBNEDuwO+A6oDvwMpBCoEvwPBAykEKQTBA8MDKwQpBMMDvwMqBL4DwwPCA8QDxAMkBMMDJAQmBMMDwwMmBCsEKQQrBCoEvgMqBCwE+gMsBBQEDgTOAvkDDgTFAs4CxQIOBAsE+QMRBA4EEQT5AxQE+gMUBPkDLAQSBBQEEgQsBCoEKgQVBBIEFQQqBCsELQQrBCYELQQYBCsEKwQYBBUELgQtBCYEBATFAgsELwQBBPwDxQIvBPwDLwTFAjAEAwQwBMUCxQIEBAME+gO+AywEqgO+A/oDpwOoA9ED9ALrAvIC9QL0AvYC9gL0AjEEMgQxBPQCMwQyBPQCJQM0BDUEJQM2BDcEJQM3BDQEOAQlAzUE8gIlAzgEOAQzBPIC9ALyAjMEOQTHAsYCxgIABDkEwwL+A8QCzALEAv4D/gM6BMwCOgQ7BMwCywLMAjsEyQLLAjsEygLJAjsEyALKAjsEYgPIAjsEOwRfA2IDYwNiA18DYANjA18DYQNgA18DXANhA18DXQNcA18DWwNaA18DWQNbA18DWQM8BFgDVwNYAzwEVgNXAzwEPAQ9BFYDVQNWAz0EVANVAz0ETwNUAz0EUgNPAz0EPQQ+BFIDUQNSAz4EUwNRAz4EZANTAz4EZQNkAz4EPgQ/BGUDZgNlAz8EZwNmAz8EaQNnAz8EaANpAz8EawNoAz8EagNrAz8EbANqAz8EbgNsAz8EPwRABG4DbwNuA0AEQARBBG8DcANvA0EEcQNwA0EEcgNxA0EEcwNyA0EEdANzA0EEdQN0A0EEdgN1A0EEQQRCBHYDeAN2A0IEQgRDBHgDeQN4A0MEegN5A0MEfAN6A0MEfQN8A0MEnQN9A0MEfwOdA0MEQwREBH8DfgN/A0QEgAN+A0QEgQOAA0QERARFBIEDggOBA0UEgwOCA0UEhAODA0UEhQOEA0UEhgOFA0UEiAOGA0UEhwOIA0UEiQOHA0UERQRGBIkD5AJHBOUCSARHBOQCRwRIBEkE5QJHBEkESQTbAuUCSgRJBEgESASrA0oEqwOuA0oErgOtA0oE8ALkAuMCqwPkAvAC5AKrA0gEuwPQA84DuwPOA80DzQPMA7sDuwPMA8sDywO8A7sDuQO6A7wDvAPJA7kDtgO5A8kDIQQHA0sEBwMGA0sEBgMFA0sETARLBAUDBQMEA0wEBAMDA0wEAwMCA0wEAQNMBAIDAQP+Ak0E/gL7Ak0E+wL9Ak0ETgRNBP0C/QL6Ak4E9QJOBPoCTwT1AvkC+QL4Ak8EUARPBPgC+AL3AlAE9wL2AlAE9gIxBFAEMQQyBFAENgRQBDIEMgQzBDYEMwQ4BDYEOAQ1BDYENQQ0BDYENAQ3BDYENgQlA1EEJQMnA1EEJwMmA1EEJgMoA1EEJANRBCgDJAMrA1IEKwMqA1IEKgMpA1IExQNSBCkDLQPFA8cDUwQsAy8DLwMxA1MEMQMwA1MEMAMyA1MEMgMzA1MEMwM0A1MEVARTBDQDNAM1A1QEVQRUBDUDVQRWBFcEWARXBFYEVgRZBFgEWQRaBFgEWwRYBFoEWgRcBFsEXARdBFsEXQReBFsEXwRbBF4EXgRgBF8EYQRfBGAEYARiBGEEYgRjBGEEIgQhBEsEIwQiBEsEIwRkBCAEHQQgBGQEHgQdBGQEZARlBB4EGgQeBGUEGwQaBGUEJwQbBGUEJQQnBGUEJgQlBGUEJgQtBC4EGAQtBBkEOQM8A2YENwM5A14EZgReBDkDNwNnBDUDNQNnBFUEVgRVBGcEVgRaBFkEYgRgBF4EaARjBGIEaQRjBGgEagRpBGsEawRpBGgEawRsBGoEbQRqBGwEbARuBG0EbgRvBHAEcQRwBG8EbwRyBHEEcwRxBHIEcwRyBHQEdQR0BHIEcgR2BHUEdwR1BHYEeAR3BHYEeQR2BNMD0wN6BHkE0wN7BHoEewTTA3wEfQTfA34EfgRsBH0EPAPlA30E5QPfA30E3wPlA+ID5QM8Az0DcgTTA3YE9AN8BNMD0wNvBNoDbwTTA3IE3wPaA28EbwR+BN8DfQRsBDwDbARrBDwDbAR+BG4EbwRuBH4EawRoBDwDZgQ8A2gEYgReBGgEXgRmBGgENwNWBGcEXgRdBDcDVgQ3A10EXARWBF0EVgRcBFoE2QPYA9wD3APbA94D1gPZA38EfwSABNYD1wPWA4AEgQTeA90D3QObA4EEmwOaA4EEkQOBBJoDmgOZA5EDmQOYA5EDmAOXA5EDlwOVA5EDlQOUA5EDlAOSA5EDkgOTA5EDkQOPA4IEjwOOA4IEjQOCBI4DjQOMA0YEjAOKA0YEigOJA0YEEQMeAx0DPgPmAz0DgwQ+A0EDQQNEA4MEgwSEBD4DhQQ+A4QEhQSGBOcD5wM+A4UE5gM+A+cDHQMeAxgDGAMeAxcDHgMVAxcDFAMVAx4DHgMVAxQDFgSHBBMEFAQTBIcEhwSIBBQEEQQUBIgEEAQRBIgEDAQNBA8EDASJBAoECQQKBIkEBAQHBAYEBQQEBAYEAwQFBAYEBgSKBAMEMAQDBIoELwQwBIoEigSRAi8EAQQvBJECAgQBBJEC/AMCBJEC/QP8A5EC+wP9A5ECkQI5BPsDAAT7AzkE1gLXAtgC2AKLBNYC2ALVAkkE1ALWAosE1QLfAkkEpQPUAosE3wLeAkkEpgOlA4sE3gLcAkkE3ALZAkkE2wJJBNkCqAPPA9EDsQOyA7QDsQNKBK8DrQOvA0oEYwRpBGEEcARtBG4EcQRzBIwEdASMBHMEdAR1BI0EdwSNBHUEeAR2BI4EdgR5BI4EeQR6BI4EjwSOBHoEegR7BI8EewR8BI8EfAT0A48EmwKPBPQD9AP1A5sC9QPzA5sC8wPVA5sC1QPSA5sC0gPUA5sCgASbAtQD1APXA4AE7wPkA+0D5APxA+0D7wMWA/AD9gPwAxYD8QPuA+0D9wP2AxYD7gPyA+0D+AP3AxYDEgP4AxYD7APqA5AE6gPnA5AERwNIA5EERgNHA5EESgORBEgDRQNGA5EESgNJAxkDRQOSBEQDSQMcAxkDgwREA5IEhASDBJIEhQSEBJIEhgSFBJIEhgSQBOcDkwSUBJUElgSXBJgEmQSYBJcEmgSZBJcElQSWBJgEmASTBJUEmwScBJ0EcAJxAp4EcAKeBJ8EoASfBJ4EoQSgBJ4EoASiBJ8EogSjBJ8EoAKeBHECpASeBKUEpgSlBJ4EngSgAqYEnwKmBKACoAJxAp8CnQKfAnECcQJwAp0CcAKfBJ0CnwSjBJ0CowSiBJ0CpwSVBKgElgSVBKcEpwSoBJYEqASXBJYEqQSqBJwEqwScBKoEnASsBJ0ErQSuBK8ErgSwBK8ErwSwBLEEsgSwBLMEtAS1BLMEtQSyBLMEtASzBLYEswSwBK4EtgSzBKQEpASzBLcEuAShBLcEngS3BKEEuQShBLgEoQS5BKAEmgRcAqAEugSgBLkEuwSgBLoEvAS7BLoEugS9BLwEvgSrBLsEvwSgBLsEuwSrBL8EvwSqBKAEqQSgBKoEmgSgBKkEqATABJcEwQSXBMAElwTBBMIEwwSXBMIElwTDBMQEXALFBKAEoATFBMYEmgSXBFwCxARcApcExwSiBKAExwSgBMgEoATGBMgEpAS3BJ4EtAS2BMkEygTLBMwEzAS0BMoEyQTKBLQEzQTMBMsEqgS/BKsEzgSrBL4EqwTPBJwEzwSrBNAEzgTQBKsE0QScBM8EnATRBNIE0gSsBJwEtATMBNMEtQS0BNMEzATNBNQEzQTLBNQEywTKBNQE1QTUBMoEygTJBNUEyQS2BNUEtgSkBNUEpQTVBKQEsASyBLUEsQSwBLUEtQTWBLEErwSxBNYE1gTXBK0ErQSvBNYEXAKdAscEogTHBJ0CxwTIBFwCyATGBFwCxgTFBFwCXALEBNgExATDBNgEwwTCBNgEwgTBBNgEwQTABNgElATYBMAEwASoBJQEqASVBJQEugS5BLgEvQS6BLgEuATZBL0EvAS9BNkEuwS8BNkE2gS4BLcEtwSzBNoE2QTbBLsEvgS7BNsE1wTaBLMEzgS+BNsEswSuBNcE0ATOBNsErgStBNcEzwTQBNsE2wSbBM8E0QTPBJsE0gTRBJsErATSBJsEnQSsBJsE3ATdBN4E3wTgBOEE4gTfBOEE4QTjBOIE5ATiBOME4wTlBOQE4gTkBOYE5wToBOYE6ATnBOkE4gTmBOgE6ATpBOoE6QTrBOoE3wToBN4E6gTeBOgE3wTiBOgE6gTrBOwE7QTuBO8E8ATuBO0E8QTyBPAE3ATwBPIE3ATuBPAE3gTqBNwE3ATsBO4E7ATcBOoE4wThBPME4wT0BOUE9QT2BOEE9QThBOAE9gT1BPcE8wThBPYE+AT3BPkE+AT2BPcE8wT2BPoE+gT7BPME8wT8BOME4wT8BP0E/AT+BP0E/gT/BAAFAAX9BP4E/QQABQEFAQUABf8E/QQBBQIFAwUCBQQFBAUFBQMF9ATjBAMF4wQCBQMF/QQCBeME9QTgBOEE9wT1BOEE4QT5BPcE7gTsBOsE7wTuBOsE5QT0BAMFAgUBBf8EBgX+BP8EAQUGBf8EBwUIBQkFCQUKBQcFCwUKBQkFBwUMBQ0FBwUKBQwFDgUMBQoFDAUPBQ0FDwUQBQ0FEAURBQ0FEgURBRAFEwUUBRUFDgUVBRQFCgUVBQ4FFQUWBRMFFwUYBRkFFQUXBRoFGwUaBRcFFwUZBRsFFgUVBRoFKwIWBRoFKwKUAhwFMAIcBZQCHAUwApQClAIdBRwFHgUcBR0FDAUOBRIFDwUMBRIFDwUSBRAFGAUKBQsFFQUKBRcFFwUKBRgFCwUJBRsFHwULBRsFGAUfBRsFGQUYBRsFGAULBR8FKwIgBSEFFgUrAiEFKwIiBSAFIwUkBSUFJQUmBSMFIwUiBSQFOQInBSMFKAUpBSoFKgUpBSsFLAUtBS4FLgUtBSsFLwUwBTEFMQUwBTIFMQUyBTMFLwUxBTMFLAUvBTMFNAU1BTYFNQU3BTYFNgU3BTgFNwU5BToFOQU7BToFPAU6BTsFOQU8BTsFOQU9BTwFPQU+BTwFPgU6BTwFOgU+BT8FNwU6BT8FQAU/BT4FQAVBBUIFQwVCBUEFQAVCBTcFPwVABTcFQgU4BTcFOAVCBUMFQwVBBUQFRQVDBUQFRgVDBUUFRQVHBUYFRgVHBUgFSAVJBUYFSQVKBUYFSwVGBUoFSwVMBU0FTgVNBUwFRgVLBU0FTQVPBUYFTQVOBVAFUAVPBU0FTwVRBUYFUQU4BUYFRgU4BUMFOAVRBTQFNAU2BTgFMwVSBSoFUwUqBVIFUQVUBTQFUwVSBVQFLAUzBS0FKgUrBS0FLQUzBSoFVAUjBVMFUwUjBScFKgVTBSgFUwVVBSgFVQVTBVYFJwVWBVMFIgUrAhwFIgUcBR4FHgVXBSIFVwUkBSIFUAUiBU8FUAUhBSIFTwUiBVEFIgUjBVEFUQUjBVQFIQUgBSIFEwUhBVAFIQUTBRYFEwVQBRQFWAVZBTMFWgVYBTMFUgUzBVkFMwUyBVoFWwVaBTIFMgUwBVsFVAVSBVwFXAVdBVQFNAVUBV0FNQU0BV0FNQVeBTcFOQU3BV4FXgU6BTkFOgU7BTkFOwVfBTkFYAVbBTAFJQUkBR0FJgUlBR0FJAVXBR0FHQVhBSYFIwUmBWEFVwUeBR0FOQIjBWEFJwU5AmEFYQViBScFVgUnBWIFVQVWBWIFKAVVBWIFKQUoBWIFKwUpBWIFYgVgBSsFLgUrBWAFLAUuBWAFLwUsBWAFMAUvBWAFUAVOBWMFTgVMBWMFZAVjBUwFFAVQBWMFTAVLBWQFSwVKBWQFSgVJBWQFZQVkBUkFSQVIBWUFFAUNBQ4FSAVHBWUFEgUOBQ0FRwVFBWUFEQUSBQ0FRQVEBWUFRAVBBWYFQQVABWYFQAU+BWYFZwVmBT4FXwVnBT4FPgU9BV8FPQU5BV8FaAVpBWoFawVqBWkFbAVpBW0FbAVtBW4FbAVvBWkFcAVpBW8FbwVxBXAFcAVxBXIFcAVyBWsFawVpBXAFcwVqBWsFagV0BWgFcgV1BXMFcwVrBXIFdgVzBXUFcwV3BXgFcwV4BXkFeQV6BXMFagVzBXoFdAV7BWgFewV8BWgFaAV8BX0FfQVpBWgFaQV9BW0FbQV9BX4FdwV/BXgFgAV/BXcFdwWBBYAFdwWCBYEFggV3BYMFhAWDBXcFhQWGBXYFdgWHBYUFhQWIBYkFigWJBYgFiAWLBYoFiwWMBY0FjgWMBYsFhwV2BYsFjgWLBXYFjwWOBXYFdQWPBXYFcwV2BXcFdgWEBXcFhAV2BYYFiwWIBYcFiAWFBYcFbwVsBW4FjgWPBXUFiwWJBYoFkAWRBbYCpgKQBbYCpwKmArYCkQWSBbYCkwW2ApIFlAWnArYClQWUBbYCtgKWBZUFlwWVBZYFkgWYBZMFmAWZBZMFmgWTBZkFmQWbBZoFmwWcBZoFnAWdBZoFnQWeBZoFngWfBZoFoAWaBZ8FnwWhBaAFoQWiBaAFogWjBaAFpAWgBaMFowWlBaQFpQWmBaQFpgWnBaQFqAWkBacFpwWpBagFqQWqBagFqgWrBagFrAWoBasFqwWtBawFrQWuBawFrgWvBawFsAWsBa8FrwWxBbAFsQWyBbAFsgWzBbAFswW0BbAFtQWwBbQFtAW2BbUFtgW3BbUFkAW4BZEFkgWRBbkFmwWZBZgFnAWYBZIFkAWmAqcCkAW6BbgFuwWRBbgFkgW5BZwFnAWbBZgFuQWdBZwFnQW5BZ4FuQWhBZ4FngWhBZ8FpwWqBakFqwWuBa0FswWxBa8FswWyBbEFvAW9Bb4FvwW+Bb0FvQXABb8FwAXBBb8FwgW/BcEFwQX5AcIF+QHDBcIFwwXEBcIFwwX5AcQFxAXFBcIFxQXGBcIFxgXHBcIFyAXCBccFyQXHBcYFxwXJBcgFyQXKBcgFygXLBcgFywXKBcwFywXMBcgFzQXIBcwFzAXOBc0FzgXMBbsFzgXPBc0FzwXQBc0F0AXRBc0FlgXNBdEF0QW4BZYFuAW6BZYFugWXBZYFlwW6BZUFlQW6BZAFlAWVBZAFkAWnApQFuwXPBc4FzAXKBbsFxQXBBcYFxQXEBfkBxQX5AcEFvAXSBb0FwAW9BdMFxgXBBckFwQXABckFyQXABcoFwAXTBcoF1AXKBdMFygXUBbsFrwXUBdMF0AXPBbsFuwXRBdAFkQW7BdQF0QW7BbgFuQWRBdQFuQXUBasFqwXUBa4F1AWvBa4FswWvBdMF0gXTBb0F0gW0BdMF0wW0BbMFtAW3BbYF0gW3BbQF0gXVBbcF1QXSBdYF1gXXBdUFowWiBaEFoQWlBaMFpQWnBaYFqwWqBacFqwWnBbkFuQWlBaEFuQWnBaUF0gW8Bb4FvgXYBdIF1gXSBdgF2AW1BdYF1wXWBbUF1QXXBbUFtwXVBbUF2QXaBdsF3AXZBdsF2wVYBNwFWgTcBVgEWARbBFoEXgRaBFsE3QXeBd8F4AXfBeEF4AXdBd8F4gXdBeAF4gXgBeEF4wXiBeQF4wXlBeYF5QXjBeQF5AXnBeUF6AXlBecF5QXoBekF6QXoBecF6gXpBecF6wXqBecF5gXrBecF5wXsBeYF7QXmBewF5gXqBesF5gXpBeoF5gXlBekF7QXuBe8F5gXtBfAF7wXwBe0F8AXxBeYF8QXyBeYF8gXzBeYF9AXmBfMF5gX0BeMF4wX1BeIF9QXjBfQF3QXiBfYF4gX1BfYF9wX2BfUF+AXdBfYF+QX6Bd0F3QX7BfkF+wXdBfgF/AX6BfkF3gXdBfoF3wXeBeEFOAHhBd4F3gX9BTgB/QX+BTgB/gX/BTgB/wX+Bf0FAAb/Bf0F/wUABjgBAAYBBjgBAQY2ATgBAQYzATYBAAYzAQEGMwEABgIGAgYABv0FAgYDBjMB+gUCBv0F/QXeBfoF9QUEBgUG9QUFBvcFBgYHBggG9gX3BQYGBgYIBvYFCAYHBgkGCQb2BQgGCgYLBgwGCgYNBrQAtAAOBgoGswAPBg4GCwYOBg8GDgYLBgoGCwYQBgwGEAYLBg8GEQYMBhAGEQYQBg8GEgYRBg8GEQYSBhMGFAYSBg8GFAYTBhIGDwYVBhQGFgYUBhUGFwYWBhUGFQYYBhcGGQYXBhgGGQYaBhsGGgYZBhgGGwYcBh0GHgYfBiAGIAYhBh4GHQYXBhsGGwYXBhkGFwYUBhYGFwYMBhQGFwYdBgwGFAYMBhMGEQYTBgwGCgYiBg0GDAYjBiIGDAYdBiQGHQYcBiEGDAYkBiMGCgYMBiIGIQYcBh4GMwEDBiUGMwE4ATYBAwYCBiUGJgYCBvoF+gX8BSYG/AX5BSYG+QX7BSYGJwYmBvsF+wX4BScG+AX2BScGKAYnBvYF9gUJBigG9QUpBgQG7AX1BfQFBQYEBikG9AXzBewF9wUFBikG8wXyBewFBgb3BSkGKQYqBgYGBwYGBioG8gXxBewFKgYIBgcG8QXwBewF8AXvBewFBwYoBgkG7wXuBewF7gXtBewFDga0ALMADQYiBisGIgYjBisGIwYkBisGJAYdBisGHQYhBiwGIQYgBiwGLQYsBiAGIAYfBi0GHwYeBi0GHAYtBh4GLgYvBjAGMQYyBi8GMgYxBjMGLwYyBjAGNAYwBjUGMAY2BjcGNgYwBjQGLgYwBjcGLwYuBjgGLwY5BjEGOQYzBjEGNwY6BjsGNwY8BjoGNwY9BjwGPgY8Bj0GNwY/Bj0GPwY3BjYGQAZBBkIGQQZABkMGQwZEBkEGRAZDBkUGRgZHBkUGRwZGBkgGSAZJBkcGSAZKBkkGSgZIBksGTAZLBkgGRQZNBkYGTQZFBkMGRgZNBkgGQwZABk0GTQZABkIGNgY0BkIGQgY0Bk0GNAZOBk0GTQZOBk8GTwZQBk0GUAZRBk0GUgZTBlQGUwZVBlQGVgZUBlUGVwZYBlYGWAZXBlkGWQZXBloGWwZAAkICQgJDAlsGXAZdBlkGQwJcBlsGXQZMBlkGTAZYBlkGVAZWBlgGTAZdBl4GQwJdBlwGXgZfBkwGVAZYBkwGUgZUBkwGTAZgBksGUgZMBlEGTAZIBk0GUQZMBk0GXwZeBmEGTAZfBmAGYAZfBmIGXwZhBmIGXgZBAmEGQQJeBl0GQQJdBkMCYwZkBmUGZgZlBmQGZwZoBmkGaQZqBmcGawYuBjcGNwZsBmsGbQZuBm8GbwZwBm0GcQZtBnAGcgZtBjcGcQZmBmgGcQZlBmYGNwY7BnIGcwY7BjoGOwZzBnIGdAZyBnUGcgZ0BnYGdgZtBnIGcQY3Bm0GcQZoBjcGZwZsBjcGZwY3BmgGOgY8BnMGdwZzBjwGPwY2BngGNgZCBngGQQZ4BkIGeAZ5Bj8GPQY/BnkGYgZhBnoGYAZiBnoGYQZBAnoGQQJ7BnoGSwZgBnoGSwZ8BkoGSQZKBnwGfAZ9BkkGRwZJBn0GRQZHBn0GRAZFBn0GPgY9BncGPAY+BncGfgZ/BoAGgQZ/Bn4GggaDBn8GgAZ/BoMGgwaEBoAGhQaGBoAGhwaABoYGiAaFBoAGhwaGBokGiQaKBocGiwaHBooGjAaLBooGiwaMBo0GjQaHBosGjAaOBo0GjwaNBo4GjgaQBo8GkQaPBpAGkgaPBpEGkgaNBo8GkgaTBo0GkwaSBpQGkwaHBo0GhwaTBpUGlgaXBpgGgAaYBpcGhwaZBpoGhwaVBpkGgAaHBpoGmgaYBoAGgAaXBn4GmwaBBn4GnAaBBpsGfgadBpsGngafBn4GfgafBqAGfgagBqEGogabBqMGmwadBqMGogakBpsGoQadBn4GpQamBoMCgwKnBqUGgwKSBqcGhwKSBoMCkgaHApQGqAanBpIGfwaBBqkGgQacBqoGfgaXBp4GiAaABqsGhAarBoAGhQaIBqsGhgaFBqsGiQaGBqsGigasBowGjgaMBqwGrAatBo4GkAaOBq0GkQaQBq0GkgaRBq0GkgauBqgGpwaoBq4GpQanBq4GpwalBq4GpQanBq4GpgalBq4GhAaDBq8GsAavBoMGcgZzBrEGdQZyBrEGsQZ0BnUGbgZtBnYGdgayBm4GbwZuBrIGcAZvBrIGcQZwBrIGZQZxBrIGsgazBmUGYwZlBrMGZAZjBrMGZgZkBrMGaAZmBrMGaQZoBrMGagZpBrMGZwZqBrMGswa0BmcGbAZnBrQGawZsBrQGLgZrBrQGOAYuBrQGLwY4BrQGOQYvBrQGtAa1BjkGMwY5BrUGUQZQBjUGUgZRBjUGUAZPBjUGUwZSBrYGVQZTBrYGtgZWAlUGVgZVBlYCVwZWBlYCWgZXBlYCWQZaBlYCXAZZBlYCWwZcBlYCQAJbBlYCTwZOBjUGTgY0BjUGNQYwBrUGMAYyBrUGMgYzBrUGewZBAnoGVQJ6BkECQQJDAlUCQwJCAlUCVgJVAkICQgJAAlYCggZ/BrcGtwawBoIGgwaCBrAGfwapBrcGqga3BqkGqQaBBqoGqgacBqQGnAabBqQGpAaiBrgGogajBrgGowadBrgGuQa4Bp0GnQahBrkGoQagBrkGuga5BqAGoAafBroGnwaeBroGlwa6Bp4GuwaXBpYGlgaYBrsGvAa7BpgGmAaaBrwGmgaZBrwGmQaVBrwGlQaTBrwGlAa8BpMGlAaHAokCgwKmBq4GgwKJAocCiAG9Br4Gvwa+Br0GvgaEAYgBigG9BogBiAGEAYYBgwG9BooBwAa9BoMBhwGJAYgBigGIAYkBdQFsAWsBagFxAXABagHBBnEBjgFnAWgBkAGOAcIGwgaRAZABkQHCBsMGxAaOAcUGjgHEBsIGxgbHBo4ByAbFBo4BxwbIBo4BjgHJBsYGyQaOAWgBygZoAWoBywYmAcwGJgEnAcwGzQbMBicBzQbLBswGywbOBiQBJAEmAcsGJAHOBs8G0AYkAc8GJAHQBtEGJAHRBtIGJAHSBtMG1AYkAdMGJAHVBpwB1AbVBiQB1QbWBpwB1wacAdYGvQbXBtgG2AbZBr0GvQacAdcGfQGcAcAGggHABoMBwAacAb0G2ga/Br0GvwbaBtsGvga/BtwG3AbdBr4G3gbfBr0G4AbhBuIG4AbaBuEG2gbgBuMG2gbjBuQG5AblBtoG5gbbBuUG2wbmBucG5wboBtsG6QbqBusG6QbsBu0G7gbtBuwG7wbuBuwG7AboBu8G8AbsBukG8QbhBtoG2wbaBuUG2wboBuwGvQbxBtoG8Qa9Bt8GvQbZBt4G8gbzBtwG3Aa/BvIGvwbbBvIG7AbyBtsGvgZ2AXgBdgG+BncB9Aa+BvUGvgb0BncB9AZ1AXcBbAF1AW8B9AZvAXUBbgFtAcoGygZ0AW4BdAHKBnMBbQFvAfQG9QbcBvMG3Ab1Bt0GvgbdBvUG9Ab1BvMG9AbKBm0Bygb0BvIGcwHKBnAB8wbyBvQGygbyBvAG9gbKBvAG8AbyBuwGeAGFAb4GvgaFAYQB9wbRBtAG+AbQBvkG0AbPBvkGzgb6Bs8G+QbPBvoG9gb7BsoGygb7BvwG/QZoAcoGaAH9Bv4Gygb8Bv0G/wZoAf4GaAH/BgAHyQZoAQAHcAHKBmoB6wbwBukG+Qb6BgEH+gbOBgEH+QbQBvgGzQYBB84GzgbLBs0G0AYCB/cG6AbnBgMH5wbmBgMHBAcDB+YG5gblBgQH5QbkBgQH5AbjBgQHBQcEB+MG4wbgBgUHAwcGB+gG7wboBgYH4AbiBgUH7gbvBgYH7QbuBgYHBgcHB+0G6QbtBgcHBwcIB+kG6gbpBggHCQfxBt8G3wbeBgkH8QYKB+EG4gbhBgoHCgcFB+IG3gbZBgkH2QbYBgkHCwcJB9gG2AbXBgsH1wbWBgsH1gbVBgsHnQGcAX0BfQHABp0BwAaCAZ0BngGdAYIBggGDAZ4BigGeAYMBhwGKAYkBnwGIAYYBhgGEAZ8BhQGfAYQBhQF4AaABeAF2AaEBogGhAXYBdgF3AaIBdwF1AaMBdQFrAaQBawFsAaQBbAFvAaQBbQGkAW8BcwFtAW4BbgF0AXMBcwFwAaUBcAFxAaUBcQHBBqUBpgGlAcEGwQZqAaYBDAemAWoBagFoAQwHpwEMB2gBJwEmAZoBzQYnAZoBnAEmASQBDQfDBsQGwgbEBsMGkQHDBpIBkgGpAZEBkAGRAakBqQGoAZABjgGQAagBZwGOAagBqAGnAWcBaAFnAacB1QbUBgsHDgcLB9QG1AbTBg4H0wbSBg4H0gbRBg4HAgcOB9EG0Qb3BgIHxAbFBg0HDwcNB8UGxQbIBg8HyAbHBg8HxwbGBg8HEAcPB8YG/Ab7BhEH/Qb8BhEHEQcSB/0G/gb9BhIH/wb+BhIHAAf/BhIHyQYABxIHxgbJBhIHEgcQB8YG9gbwBhMH8AbrBhMHEwcRB/YG+wb2BhEHCAcTB+sG6wbqBggHFAcVBxYHFAcXBxUHFAcYBxcHFQcZBxoHGgcZB2QEGQcbB2QEGgQeBBsHLQRlBBUHLQQlBGUEJgQlBC4ELQQXBxgEFwctBBUHGQcVB2UEGQdlBBoEGwcZBxoEJQQtBC4EHAfbBdoFHQceBx8HHwcgBx0HHwchByAHHwdiBGMEYgQfB2AE2gVaBBwHWgTaBdkF2QXcBVoEYAQfBx4HYAQeBxwHWgRgBBwHYARaBF4EGAQXByIHIgcZBBgEFwcYByIHIwciBxgHGAcUByMHFAcWByMHFQcaB2QEZAQjBxUHFgcVByMHLQQYBBkELQQmBC4EJgRlBCUEHgQaBGUEZQRkBB4EGwceBGQEYQQkB2MEHwdjBCQHIQcfByQHIAchByQHHQcgByQHHgcdByQHHAceByQH2wUcByQHYwRiBGEEYgRgBGEEXwRhBGAEYAReBF8EWwRfBF4E+AL3AiUHJQcmB/gCJgcnB/gCJwcoB/gCJgclBykHKQcnByYHJwcpByoHJwcqBysHLActBy4HLwctBzAHLgctBy8HMAcxBy8HLwcxBy4HMAcyBzEHMwcyBzAHNAcnAyYDNAcyBzMHNQcyBzQHKwcsBycHNgcnBywHNgcsBy4HMgc3By4HMgc1BzgHNAcmAzUHMgcuBzEHOQc6BygHOwcoBzoHKAc8BzkHPAcoBz0HJwc9BygHLgc+BzYHJwc/B0AHJwdABz0HLgdBBz4HLgdCB0EHQwdCBy4HRAdDBy4HRQdEBy4HRgc3BzIHRgdHB0gHSQdIB0cHRwdGBzIHSgdHBzIHRwdKB0kHSwdJB0oHSgdMB0sHTQdLB0wHTAdOB00HTAc4B04HTwdNB04HOAc1B04HTgc1B08HUAc6BzkHUQc7B1AHUgdRB1AHUAc5BzwHUAc8B1IHPAc9B1IHUwdSBz0HVAdTBz0HPQdAB1QHVQdUB0AHMgc4B0wHTAdKBzIHNwdFBy4HOgdQBzsHVgdXBycHPwcnB1cHVwdVBz8HQAc/B1UHWAdWBycHWQdYBycHJwc2B1kHWgdZBzYHWwdaBzYHNgc+B1sHXAdbBz4HPgdBB1wHXQdcB0EHQQdCB10HQgdDB10HXgddB0MHQwdEB14HXwdeB0QHYAdfB0QHRAdFB2AHYQdgB0UHRQc3B2EHYgdhBzcHYwdiBzcHZAdjBzcHNwdGB2QHSAdkB0YH9wL4AigHKAdQBPcCJQf3AlAEKQclB1AEKgcpB1AEUARlByoHKwcqB2UHLAcrB2UHZQdmBywHLQcsB2YHMActB2YHZgdnBzAHMwcwB2cHNAczB2cHJwM0B2cHJgMnA2cHZwdRBCYDNQcmA1EEUQRPBzUHaAdpB2oHawdsB20HawduB18DbgdvB3AHbwdXA3EHVANVA1cDTwNyB1IDcwd0B3IHawNoA3UHdQdqA2sDbANrA2oDbANqA3UHbAN2B28Ddwd4B3YHdgd5B3cHegd7B3wHewd4A3wHfAN9B3gDfAN6A30HfQN8A34HfgedA30DfweAB34HgAd/B34DgQeCB34DggeBB4MHgweEB4IHhQODB4YDgweBB4YDiAOGA4cDhwOGA4EHhwOBB4oDgQeFB4oDhQeBB4YHhweGB4EHkQOHB4gHiQeKB4gHiweMB40HiweNB44HjQePB44HjweNB5AHkQeSB5MHlAeVB5YHageWB20HageXB2gHmAeXB2oHbQeWB5kHlgeVB5kHbQeZB24HbQeYB2oHbQeaB5gHbQduB2sHbwdUA1cDVANyB08DVANzB3IHdQdnA3MHcwdUA28HcwdvB5kHdQdzB5kHbAN1B5kHdgdsA5kHmQebB3YHeQd2B5sHewd6B3kHewd/B3gDfwd7B3kHfwd+B3wDfgN/B4EHhweBB38HnAedB38HnQecB54HnQefB38HfweIB4cHnweIB38HoAeJB6EHogegB6EHowehB6QHoQeJB6QHiAefB4kHiQefB6QHkweUB5EHkQelB5IHkAeSB6UHlAeWB5EHjweQB6UHjgePB6UHiweOB6UHjAeLB6UHpQemB4wHpweRB5YHnAeMB6YHngecB6YHlgdqB6cHnQeeB6YHnwedB6YHpgeoB58HpAefB6gHowekB6gHagdpB6cHmweQB40HkAebB5IHkgebB5kHmQeTB5IHmQeUB5MHmQeVB5QHbwduB5kHmweNB38HjQecB38HnAeNB4wHfwd8A3gDeQebB38HawNsA0AEaANrA0AEbANvA0AEQQRABG8DdQdoA0AEQAQ+BHUHZwN1Bz4EbwN2B0EEeAdBBHYHcwdnAz4EeAd3B3oHdwd5B3oHdAdzBz4Ecgd0Bz4EUgNyBz4ETwNSAz4Eegd8B0IEPgQ9BE8DVANPAz0EfAd4A0IEQwRCBHgDVQNUAz0EfQdDBHgDVwNVAz0EPQQ8BFcDcQdXAzwEegN8A30HbwdxBzwEfAN9A30HRAR9B30DcAdvBzwEfQOdA0QEbgdwBzwEnQN+B0QEXwNuBzwEfgeAB0QEawdfAzwEgAd+A0QEfgOCB0QEbAdrBzwEbQdsBzwEggeEB0QERQREBIQHPASnB20HhAeDB0UEmgdtB6cHgweFA0UEmAeaB6cHhQOGA0UElweYB6cHhgOIA0UEiAOHA0UERgRFBIcDhwOKA0YEigOFB0YEhQeGB0YEhgeHB0YEqQdGBIcHhweRA6kHkQOIB6kHaAeXB6cHaQdoB6cHoQejB6gHogehB6gHoAeiB6gHqAepB6AHiQegB6kHigeJB6kHiAeKB6kHqgeYBJYEqwesB5sEmwStB6sHrgerB60HrweuB60HsAevB60HsAexB68HsgewB60HrQezB7IHtAeyB7MHtQe0B7MHtge1B7MHswe3B7YHuAe2B7cHuQe4B7cHuge5B7cHuwe6B7cHtwe8B7sHvQepBJoEsge1B7YHtAe1B7IHtge4B7IHugexB7kHsQe6B7sHuQexB7gHsge4B7AHsAe4B7EHrwexB64HqweuB7EHsQesB6sHrAexB74HqQS+B7EHnQS+B6kEmgSpBL8HwAeWBMEHwAfBB7sHvwe7B8EHvwexB7sHsQe/B6kErAe+B5sEwge9B5oEmgS/B8IHnQSpBJwEvwfBB8IHwwfCB8EHmATDB8EHwQeWBJgEvgedBJwEnASbBL4HwAe7B7wHvAeqB8AHlgTAB6oHxAfFB8YHxgfHB8QHxQfIB8YHyAfFB8QHxwfGB8kHxAfJB8gHyAfJB8YHyQfEB8cHygfLB8wHywfNB8wHzgfMB80HzwfOB80H0AfKB8wH0QfSB9MH1AfRB9MH1QfUB9MH9wTWB9cH1gfOB88HzgfWB9gH2AfMB84H2AfZB9oH2wfaB9wH2gfZB9wH2Af3BNkH9wTYB9YH1wfWB90HzwfdB9YH1wfdB94H3gfdB98H3gfgB9cH3gffB+EH4QfiB94H4gfhB+MH5AfjB+EH4wfkB+UH5gfbB9wH8ATcBOwE7gTwBOwE5wfsBN4E3ATeBOwE5wfjB+wE7ATjB+4E7wTwBO4E6AfwBO8E8AToB+kH6QfqB/AE3ATwBOoH6gfrB9wE3gTcBOsH6wfsB+0H6wfuB+wH7gfvB+wH7QfeBOsH3gTtB+cH7QfwB+cH5wfgB+IH4AfnB/AH7AfcB/AH8AftB+wH7wfxB+wH8QfyB/MH7wf0B/EH8gfxB/QH9Af1B/IH9gf0B+8H9Af3B/UH4AfwB/cE4Af3BNcH3AfsB/gH8Qf4B+wH9wTwB9wH3AfZB/cE+QfuB+sH9gfvB+4H9gfuB/kH0wf2B/kH6wfqB/kH+Qf6B9MH0wf4B/EH8Qf2B9MH0wfSB9AH0wfcB/gH0wfQB8wHzAf7B9MH+wfcB9MH/AfcB/sHzAfYB/sH/Af7B9gH2AfaB/wH3gfiB+AH5wfiB+MH7gTjB+8E/QfcB/wH8QfzB/4H/wf2B/4H/gf2B/EH3Af9B+YH9gf/B/cH9gf3B/QH5QcACOMH7wTjBwAI6AfvBAAI6gfpB+gH+gf5B+oH0wf6B+oH6gfVB9MH5gcBCNsH2gfbBwEIWAVaBTMFMgUzBVoFWgUCCDIFVAUDCDUFBAg1BQUIMwUyBQYIBggzBQcIBwgzBQYIBwgICDMFAwgJCAgICAgKCAMICwgHCDMFCwgzBQYICwgGCAwIBwgLCAwIBwgMCAgICAgMCAoIAggNCAwIDAgGCAIIBggyBQIINQUOCDcFDgg1BQQIDwgOCAQIBAgQCA8IEAgECBEIEggRCAQIEwgSCAQIEggTCBQIEQgSCBQIFAhfBREIEwgVCBQIFQgTCAQIFQgFCBQIBAgFCBUIBQgWCBQIFggXCBQIFwgWCBgIGAgWCAUIFwgZCBQIGggUCBkIGQgbCBoIGwgcCBoIHAgdCBoIHQgeCBoIHggfCBoIHwggCBoIIQggCB8IIAgiCBoIIggjCBoIIwgkCBoIJQgaCCQIIgggCCQIJggnCCQIJAgnCCUIJwgoCCUIKAgpCCUIKAgqCCkIDQglCCkIKQgKCA0ICggMCA0IKAgnCCoIJwgmCCoIGwgZCCYIKggmCBkIKggZCAoIKQgqCAoICggYCAMIAwgYCDUFBQg1BRgIGwgdCBwIHQgbCCsIKwgeCB0IGwgmCCsIKwgfCB4IHwgrCCEIIQgrCCAIJAggCCsIJggkCCsIGQgXCBgIGAgKCBkIOQU3BQ4IDggPCF8FDwgQCF8FEAgRCF8FIwgiCCQIVAUsCAMIXgU1BTcFCQgDCCwICAgJCCwILAhZBQgINwU5BV4FOwVeBTkFMwUICFkFXwU7BTkFOQUOCF8FWQVYBTMFLQguCC8ILwgwCC0ILwgxCDAIMAgyCC0IMwgyCDAILwgzCDAILwgwCDEIMwgvCC4IMggzCC4ILggtCDIINAg1CDYINgg3CDQINQg4CDYIOQg2CDgIOgg7CDwIPQg+CHgFPQg/CD4IPgg/CEAIPwhBCDYINwg2CEEIPwg9CEEIQQg9CDcIQgg3CD0IPQhDCEIIQwg9CEQIQghDCEUIeAVECD0IeAVGCEQIRAhGCEMIRQhDCEYIQAhHCEgIRwhACEkIaAV7BX0FSgh6BWgFSghoBWwFSwhKCGwFRghKCEsISwhFCEYIRgh4BXoFTAh6BXgFTQh6BUwITghPCE0ITwh6BU0IegVPCFAIUAhoBXoFUAh7BWgFewVQCH0FfQVQCFEIUQhSCH0FUghuBX0FaAV9BW4FbgVtBWgFbAVoBW0FbQVuBWwFegVKCEYIUwhNCFQIVAhVCFMIVQhWCFMIUwhOCE0ITQhXCFgIVAhNCFgITwhZCFAIWQhPCFoITwhOCFoIWghOCFMIWQhaCFsIOwg6CFsIWwhaCFMIeAVICE0ISAh4BT4IPghACEgIXAhdCFcIVwhNCFsIVwhbCFwIUwhcCFsIXgg7CFsIOQheCFsISAhbCE0INgg5CFsINghbCEgINghICF8INghACD8IQAg2CF8IWwg6CFkIWQhgCFAIYAhRCFAITAh4BU0IYQhiCGwFSwhsBWIIYghjCEsIYwhkCEsIZAhlCEsIRQhLCGUIbAVuBWEIXwhICEcIRwhmCF8IZwhYCFcIXQhnCFcIXQhcCFYIXAhTCFYIUghhCG4FZQhCCEUIUghRCGAIYAhZCGgIWQg6CGgIPAhoCDoIXwhJCEAIaQhqCGsIaghsCGsIbQhrCGwIbQhuCG8IbghwCG8IcAhxCG8IcQhwCHIIcAhuCHMIbghtCHQIbgh0CHMIcwh0CHUIdQh2CHMIcQhyCG8IcghwCHMIcghzCG8Icwh3CG8IeAhvCHcIdwjSBXgI0gV2CHgIdgh1CHgI0gV3CHYItQV4CHUIdQh0CLUFdAh5CLUFdAhtCHkIeQjVBbUFegh5CG0IeQh6CNUF1QV6CLUFewi1BXoIegi3BXsItwV8CHsItwV6CHwIfAh9CHsIfQh+CHsIfgh/CHsIgAh7CH8IfwiBCIAIggiBCH8IgQiDCIAIhAiACIMIgwiFCIQIhQiGCIQIhgiHCIQIhwiICIQIiQiECIgIiAiKCIkIigiLCIkIiwiMCIkIjAiNCIkIjQiOCIkIjgiPCIkIkAiJCI8IjwiRCJAIkQiSCJAIkgiTCJAIoAWQCJMIkwijBaAFowWUCKAFlAiVCKAFlgigBZUIlQiXCJYIlwiYCJYIlwiZCJgImAiaCJYImgidBZYInQWbCJYInQWaCJsImwicCJYInQiWCJwInAieCJ0IngifCJ0InwigCJ0InwihCKAIoAihCJ0IoQiiCJ0IogijCJ0IpAidCKMIowiZCKQImQilCKQIpgikCKUIpQinCKYIqAimCKcIqQiqCKgIqwioCKoIrAirCK0IrQiuCKwIrgivCKwIrwiwCKwIsAixCKwIsgisCLEIsQizCLIIswi0CLIItAi1CLIItQi0CLMItQi2CLIIswi2CLUItwiyCLYItgizCLcIuAi5CLoIuwhsCGoIbAi7CG0IuwhqCGkIaQi4CLsIvAi7CLgIvAiCCLsIuwh9CHwIuwh8CG0Iggi8CL0IeghtCHwIfgh9CLsIuwh/CH4Ifwi7CIIIggiDCIEIgwiCCIUIhgiFCIIIggiHCIYIhwiCCIgIigiCCIsIjAiLCIIIiAiCCIoIjQiMCIIIggiOCI0IkQiPCL4IkgiRCL4ImQijBZMImQiUCKMFlAiZCJUIlQiZCJcImQiaCJgImQifCJoImgifCJsImwieCJwImwifCJ4InwiiCKEIowiiCJ8InwiZCKMIqQioCKcIqQirCKoIsAivCL0IsQiwCL0IvQivCK4IvQiuCK0IqQinCKsIvQitCKsIvgirCKcIvQizCLEIqwi+CL0IpwilCL4ImQiTCKUIvgilCJMItwizCL0Ivwi3CLoIuAi6CLwIugi9CLwIugi3CL0IvgiCCL0Iggi+CI4Ijgi+CI8IkwiSCL4IaQjACMEIwghpCMEIaQjCCLgIcwh2CHcIwwjECMUIxAjDCGUAxAjGCMUIZgBlAMMIxAhlAGYAwwhjAGYAxgjECGgAZgBoAMQIxgjHCMUIYwBpAGYAxwjICMUIaABmAGkAyQjFCMgIyAjKCMkIywhoAGkAaQBuAMsIygjMCMkIbwDLCG4AzAjNCMkIbgDOCG8AzQjPCMkIzwjQCMkI0QhvAM4IVADRCM4I0AjSCMkIzgjTCFQA0wjOCFQAyQjSCNQI1AjVCMkI0gjQCNQIzwjUCNAI1AjPCM0I1gjNCMwIygjWCMwIxwjGCGgAxwhoANYI1ghoAMsIwgBUAM4IzggQAcIAwgAQAdcI2AjXCBAB2QjaCNsI1AjZCNUI2QjUCNoI2AjbCNoI2AjaCNQIzQjWCNQIyAjWCMoIxwjWCMgIbwDWCMsIbwDRCNYI1AjWCNcI1wjYCNQIwgDXCFQAVADWCNEI1ghUANcIJwAhANwI3QjcCCEA3AjdCCEAIQDuANwIFgHcCO4A7gDeCBYB3wgWAd4I4AjfCN4I4QjgCOII3gjiCOAI4wjhCOII4wjiCOQI4gjlCOQI5gjkCOUIJwDnCOUI5QjnCOYI5wjoCOYI6AjpCOYILQDmCOkI5ggtAL0BLQDqCL0B3Ai9AeoI6ggtAOkI6ggnANwI6gjpCOgIJwDoCOcIJwDqCOgIJwDuACEAJwDlCOIIJwDiCN4IJwDeCO4A6wjsCO0I7AjuCO0I7gjvCO0I8AjrCO0I7wjxCO0I8gjwCO0I8wjyCO0I8Qj0CO0I9QjtCPQI9gjzCO0I7QgVAfYI9wj2CBUB9Aj4CPUI+Qj3CBUB+Aj6CPUIzQD5CBUB+gj7CPUIFQHoAM0A+wj8CPUI/Aj9CPUIyQD+COgAyADJAOgA6AAUAcgA/wj1CP0I/QgACf8IAAkBCf8IAgnIABQBAQkDCf8IBAkCCRQBAwkFCf8IBgkECRQBBQkHCf8IFAEICQYJBwkJCf8IxwAGCQgJCQkKCf8ICwnHAAgJCgkMCf8IDAkNCf8IDgkLCQgJDQkPCf8IEAn/CA8JDwkRCRAJEgkOCQgJEQkTCRAJEwkUCRAJFAkVCRAJFQkWCRAJ+AAQCRYJFgkXCfgAFwkYCfgAHQH4ABkJGQkPAR0BDwEaCR0BGwn4ABgJGgkNAR0BHAEdAQ0B+AAbCRkJDQH0ABwB9AAcCRwBHAkdCRwBHQkeCRwBHwkcAR4JHgnzAB8JHgkgCfMA8wAhCR8JIgkfCSEJ8wAjCSEJIgkhCSMJIAkeCR0JHQkcCSAJGgkPARkJGwkYCRcJGQkbCRoJEwkWCRUJEwkVCRQJFgkTCREJDQkRCQ8JBwkKCQkJ/Aj7CPoI7wj4CPQI9AjxCO8I7wjuCPII7AjyCO4I7AjrCPAI8gjsCPAI7wjzCPYI8gjzCO8IAgkECSQJBAkGCSQJJQkGCccAJAkGCSUJJQnHAAsJDgkmCQsJJQkLCSYJDgknCSYJDgkSCScJKAknCRIJEgkpCSgJJwkoCSYJJQkmCSgJKgkoCSkJKgkrCSgJKQksCSoJLQkqCSwJKgktCS4JLwkwCTEJLwkxCS0JLQkyCS8JMwkvCTIJNAkzCTIJMgk1CTQJNgk0CTUJNwk2CTUJNQk4CTcJOQk3CTgJOQk6CTcJOwk5CTgJIAk8CTsJOwk9CSAJPgkgCT0JIgk+CT0JIgkjCT4J8wA+CSMJ8wAgCT4JPAkgCT8JPwk7CTwJPwk5CTsJOQk/CToJOgk/CUAJQAk3CToJQQk2CTcJNwlACUEJQQk0CTYJMwk0CUEJLwkzCUEJQQlCCS8JIAkcCfQAFwkWCRsJQwn0AA0B9ABDCSAJGgkbCQ0BGwlDCQ0BQAk/CUEJQwlBCT8JMAkvCUIJQglECTAJLQkxCTAJMAkuCS0JLgkwCUQJQQlECUIJQQlDCUQJPwkgCUMJLgkrCSoJKwkuCUQJKwklCSgJRAklCSsJJQlECSQJRAlDCSQJJAlDCRsJFgkNCRsJAwlFCRsJGwlFCSQJyQAkCUUJJAnIAAIJzQBFCfkI9wj5CEUJ6ABFCc0A7wj2CPcI/QgBCQAJRQkBCf0IAwkBCUUJBwkFCQMJCgkHCQwJDQkMCQcJGwkNCQcJGwkHCQMJyQBFCf4IJAnJAMgA6AD+CEUJ9wj4CO8I/AhFCf0I/Aj6CEUJ+gj3CEUJ+gj4CPcIEQkNCRYJRgnPB0cJSAlJCUoJ0QfUB0sJSAnUB9UHTAlLCdQHTAlNCUsJywfKB04JTAlOCcoHTglMCc8H3QfPB0YJTwlHCVAJSglRCUgJ1AdICVEJUQlMCdQHUQlQCUwJzwdQCUcJUAnPB0wJUglTCVQJVQlSCVQJUwlWCVQJVwlVCVQJWAlXCVQJ0wRZCQQCWglbCVwJWwldCVYJ0wQEAl4JWQlcCQQCXgkEAlwJXglfCWAJYQlfCV4JXwlhCWAJYQliCWAJYgljCWQJYwllCWQJZAllCWMJZQlkCWYJZQlmCWQJZwlkCWYJZgloCWcJaAlpCWcJaQlqCWcJaglrCWcJVAlnCWsJawlYCVQJWAlrCVcJUglVCVMJUwlVCVcJVwlWCVMJVglrCVsJVglXCWsJawlqCVsJWwlqCWkJYQlbCWkJaAlhCWkJYglkCWMJYglmCWQJZgliCWEJaAlmCWEJYQleCVsJXAlbCV4JNQhsCTQIbQluCTgIaAhvCXAJaAhxCW8JcglwCW8JbwlzCXIJcglzCXQJbwl1CXMJdgl1CW8JNwhCCHcJeAk3CGwJNwh5CWwJNwh3CXkJdwl6CXkJegl3CW4JbAl5CXoJNAhsCXoJNQg0CHoJegltCTUIbgltCXoJXghuCXcJdwk7CF4IOwh3CTwIewk8CHcJdwlxCXsJdwlvCXEJdglvCXcJfAl9CX4Jfgl/CXwJfQmACX4JfAmBCX0JgAmCCX4JggmDCX4JhAl+CYMJgwmFCYQJhgl8CX8JfwmxAoYJhQmHCYQJiAmGCbECiQmICbEChAmKCYsJigmMCYsJjQmJCbECjAmOCYsJjgmPCYsJjwmQCYsJkAmRCZIJkQmTCZIJlAmSCZMJkwmVCZQJlgmUCZUJlQmTCZQJlQmUCZcJlwmWCZUJmAmXCZQJlAmTCZgJkgmYCZMJkQmSCZMJmQmSCZEJkQmQCZkJjwmZCZAJigmOCYwJmgmKCYQJhAmHCZoJhwmFCZoJmgmFCZsJhQmDCZsJfQmCCYAJfAmcCYEJfQmBCZwJnAl8CYYJnAmGCYgJnQmeCZ8JjQmICYkJmwmcCYgJfQmcCYIJgwmCCZwJnAmbCYMJigmPCY4JmQmgCZIJmAmSCaAJmQmhCaAJlwmYCaAJlwmgCaEJlgmXCaIJoQmiCZcJlgmiCaMJogmkCaMJoQmkCaIJpAmlCaMJpQmmCaMJoQmlCaQJoQmmCaUJpgmhCacJpgmoCaMJqAmmCacJqQmjCagJqAmqCakJqgmrCakJqgmsCasJqQmtCQgFqwmtCakJCAWuAq4JrwmuCa4CCAWvCa4CrwkIBbAJsQmwCbIJsgmdCbMJnQmyCbQJngmdCYoJnQm0CYoJsAkIBbIJtAmyCQgFtQmKCbQJjQmeCYoJjQmbCYgJmwmNCZoJmgmNCYoJjwmKCZkJqwm0CQgFqwkIBa0JtQm0CawJtAmrCawJoQmZCbYJoQm3CacJtwmhCbYJuAmnCbcJtQmnCbgJpwm1CagJqgmoCbUJrAmqCbUJtwm1CbgJmQm3CbYJmQm1CbcJmQmKCbUJuQm6CbsJvAm9Cb4Jugm8CbsJvwnACb0JwQm5CcIJwwnACb8JvQnACb4JvgnECbwJwwnBCcAJuQnFCcIJuQm7CcUJwQnCCcAJuwnGCcUJuwm8CcYJvAnECcYJxQnHCcIJxQnGCccJwAnICb4JxAm+CckJvgnICcoJwgnHCcsJvgnKCckJwAnCCcwJwgnLCc0JxAnOCcYJxAnJCc4JwAnMCcgJwgnNCcwJyAnMCcoJxwnGCc8JxwnPCcsJxgnOCc8JygnQCckJzwnOCdEJyQnQCc4JzAnNCdIJywnTCc0JywnPCdMJzgnQCdEJzwnUCdMJzwnRCdQJ0AnVCdEJygnWCdAJzAnSCcoJ0QnVCdQJ0AnWCdUJygnSCdYJzQnTCdIJuQnBCcMJuQm8CboJuQm9CbwJuQm/Cb0JuQnDCb8J0gnTCdQJ0gnUCdUJ0gnVCdYJ1wnYCdkJ2gnXCdkJ2wncCd0J2gnZCd4J2wndCdoJ3wnbCdoJ4AnfCdoJ4QngCdoJ4QnaCd4J4gnhCd4J4wniCd4J5AnlCeYJ5wnoCekJ5AnmCeoJ5wnpCesJ7AnkCeoJ6gnnCesJ6gnrCe0J6gntCe4J6gnuCe8J7AnqCe8J7AnvCfAJ3gnZCewJ2QnkCewJ2QnYCeQJ2AnlCeQJ2AnXCeUJ1wnmCeUJ1wnaCeYJ2gnqCeYJ2gndCeoJ3QnnCeoJ3QnoCecJ3QnxCegJ3QncCfEJ8QncCegJ3AnpCegJ3AnbCekJ2wnrCekJ2wnyCesJ2wnfCfIJ8gntCesJ3wntCfIJ3wngCe0J4AnuCe0J4AnhCe4J4QniCe4J4gnvCe4J4gnjCe8J4wnwCe8J4wneCfAJ3gnsCfAJ8wn0CfUJ9gn3CfgJ+Qn6CfYJ9Qn7CfkJ+Qn2CfgJ8wn1CfkJ/AnzCfkJ/Qn8CfkJ/Qn5CfgJ/gn9CfgJ/wn+CfgJAAoBCgIKAwoECgUKBgoACgIKAgoDCgUKAgoFCgcKAgoHCggKBgoCCggKBgoICgkKBgoJCgoK+An3CQsK9wkGCgsK9wkACgYK9wn2CQAK9gkMCgAKDAoBCgAK9gn6CQwK+gkBCgwK+gn5CQEK+QkCCgEK+QkNCgIK+Qn7CQ0KDQr7CQIK+wkOCgIKDgoDCgIK+wn1CQ4K9QkDCg4K9Qn0CQMK9AkECgMK9AnzCQQK8wkPCgQKDwoFCgQK8wn8CQ8K/AkFCg8K/AkHCgUK/An9CQcK/QkICgcK/Qn+CQgK/gkJCggK/gn/CQkK/wkKCgkK/wn4CQoK+AkLCgoKCwoGCgoKEAoRChIKEAoSChMKFAoVChYKFwoYChQKGQoaChcKEAoTChkKFwoUChYKGQoXChYKGQoWChAKGwocCh0KHgobCh0KHwogCiEKIgojCiQKJQofCiEKIQomCicKJwoiCiQKJQohCicKJQonCiQKKAolCiQKJAoeCh0KHQooCiQKEgoRChsKEQocChsKEAopChEKEQopChwKKQodChwKKQoQCh0KHQoQCigKEAoqCigKKgolCigKEAoWCioKKgoWCiUKFgorCiUKKwofCiUKFgosCisKKwosCh8KLAogCh8KLAoVCiAKFgoVCiwKFQotCiAKLQohCiAKFQoUCi0KFAohCi0KFAomCiEKFAoYCiYKGAouCiYKGAoXCi4KLgonCiYKLgoXCicKFwoiCicKFwoaCiIKGgojCiIKGgokCiMKGgoZCiQKGQoTCiQKEwoeCiQKEwoSCh4KEgobCh4KLwowCjEKMQoyCi8KMwo0CjUKNQo2CjMKLwoyCjUKMgo2CjUKMQozCjIKMgozCjYKMQowCjMKMAo0CjMKMAovCjQKLwo1CjQKNwo4CjkKOQo6CjcKOwo8Cj0KPQo+CjsKNwo6Cj0KOgo+Cj0KOgo5Cj4KOQo7Cj4KOQo4CjsKOAo8CjsKOAo3CjwKNwo9CjwKPwpACkEKQQpCCj8KQwpECkUKRQpGCkMKPwpCCkUKQgpGCkUKQgpBCkYKQQpDCkYKQQpACkMKQApECkMKQAo/CkQKPwpFCkQKRwpICkkKSQpKCkcKSwpMCk0KTQpOCksKRwpKCk0KSgpOCk0KSgpJCk4KSQpLCk4KSQpICksKSApMCksKSApHCkwKRwpNCkwKTwpQClEKUQpSCk8KUwpUClUKVQpWClMKTwpSClUKUgpWClUKUgpRClYKUQpTClYKUQpQClMKUApUClMKUApPClQKTwpVClQKVwpYClkKWgpZClgKWwpcCl0KXgpdClwKWgpYCl0KXgpaCl0KXApZCloKXApaCl4KVwpZClwKWwpXClwKXQpYClcKXQpXClsKXwpgCmEKYgphCmAKYwpkCmUKZgplCmQKZgpiCmAKZgpgCmUKYQpiCmYKZAphCmYKXwphCmQKYwpfCmQKYApfCmMKZQpgCmMKZwpoCmkKagppCmgKawpsCm0KbgptCmwKagpoCm0KbgpqCm0KaQpqCm4KbAppCm4KZwppCmwKawpnCmwKaApnCmsKbQpoCmsKbwpwCnEKcgpzCm8KbwpxCnIKdAp1CnYKdgp3CngKeAp0CnYKbwpzCnYKcwp3CnYKcgp5CnMKcwp5CncKeQp4CncKcgpxCnkKcQp0CnkKeQp0CngKcQpwCnQKcAp1CnQKcApvCnUKbwp2CnUKegp7CnwKfQp+CnoKegp8Cn0KfwqACoEKgQqCCoMKgwp/CoEKegp+CoEKfgqCCoEKfQqECn4KfgqECoIKhAqDCoIKfQp8CoQKfAp/CoQKhAp/CoMKfAp7Cn8KewqACn8Kewp6CoAKegqBCoAKhQqGCocKiAqJCoUKhQqHCogKigqLCowKjAqNCo4KjgqKCowKhQqJCowKiQqNCowKiAqPCokKiQqPCo0KjwqOCo0KiAqHCo8KhwqKCo8KjwqKCo4KhwqGCooKhgqLCooKhgqFCosKhQqMCosKkAqRCpIKkwqUCpAKkAqSCpMKlQqWCpcKlwqYCpkKmQqVCpcKkAqUCpcKlAqYCpcKkwqaCpQKlAqaCpgKmgqZCpgKkwqSCpoKkgqVCpoKmgqVCpkKkgqRCpUKkQqWCpUKkQqQCpYKkAqXCpYKmwqcCp0KngqfCpsKmwqdCp4KoAqhCqIKogqjCqQKpAqgCqIKmwqfCqIKnwqjCqIKngqlCp8KnwqlCqMKpQqkCqMKngqdCqUKnQqgCqUKpQqgCqQKnQqcCqAKnAqhCqAKnAqbCqEKmwqiCqEKpgqnCqgKqQqqCqYKpgqoCqkKqwqsCq0KrQquCq8KrwqrCq0KpgqqCq0KqgquCq0KqQqwCqoKqgqwCq4KsAqvCq4KqQqoCrAKqAqrCrAKsAqrCq8KqAqnCqsKpwqsCqsKpwqmCqwKpgqtCqwKsQqyCrMKtAq1CrEKsQqzCrQKtgq3CrgKuAq5CroKugq2CrgKsQq1CrgKtQq5CrgKtAq7CrUKtQq7CrkKuwq6CrkKtAqzCrsKswq2CrsKuwq2CroKswqyCrYKsgq3CrYKsgqxCrcKsQq4CrcKvAq9Cr4Kvgq/CrwKwArBCsIKwgrDCsAKvAq/CsIKvwrDCsIKvwq+CsMKvgrACsMKvgq9CsAKvQrBCsAKvQq8CsEKvArCCsEKxArFCsYKxwrECsYKyArJCsoKyArKCssKyArLCswKxgrFCs0KzQrFCs4KxQrJCs4KzgrJCsgKxArPCsUKxQrPCskKzwrKCskKzwrQCsoKxArRCs8K0ArLCsoKxArHCtEKzwrRCtAK0QrSCtAK0ArSCssK0QrTCtIK0QrHCtMK0grMCssK0wrMCtIKxwrUCtMK0wrUCswKxwrVCtQKxwrGCtUK1ArWCswK1ArVCtYK1grICswKxgrNCtUK1QrNCtYKzQrOCtYK1grOCsgK1wrYCtkK1wrZCtoK2QrYCtsK2grcCt0K2grbCtwK2grZCtsK2wrYCt4K2ArfCt4K2ArgCuEK3QriCuAK3QrcCuIK2wreCtwK3grfCtwK3wrhCuMK3wrYCuEK3wrjCtwK4wrhCuQK4wrkCtwK4ArlCuEK3ArhCuYK3ArkCuEK4AriCuUK4grcCuYK4QrnCuYK5wrhCugK4QrpCugK5wroCuYK6ArpCuoK5groCuoK6grpCusK4QrlCukK4grmCuUK6grrCuYK6wrpCuwK6wrsCuYK7ArpCu0K5gruCuUK5grsCu8K7ArtCu8K7QrpCvAK5QrxCukK7QrwCu8K8ArpCvIK5QruCvEK8AryCu8K8grpCvMK6Qr0CvMK5grvCu4K7wryCvMK8wr0CvUK8wr1Cu8K9Qr0CvYK7wr3Cu4K9Qr2Cu8K9gr0CvgK6QrxCvQK7wr4CvcK7wr2CvgK+Ar0CvkK+Ar5CvcK+Qr0CvoK9ArxCvsK9wr8Cu4K+Qr6CvcK+gr0Cv0K9wr9CvwK9wr6Cv0K/Qr0Cv4K/Qr+CvwK/gr0Cv8K7goAC/EK7gr8CgAL/gr/CvwK/wr0CgEL9AoCCwEL9Ar7CgIL8QoAC/sK/woBC/wKAQsCC/wK4ArYCtcK4AraCt0K4ArXCtoK+woAC/wK+wr8CgILAwsECwULBgsHCwMLCAsJCwYLAwsFCwgLCAsGCwMLCgsLCwwLDAsNCw4LDgsPCxALEAsKCwwLDAsOCxALAwsHCwwLBwsNCwwLBwsGCw0LBgsOCw0LBgsJCw4LCQsPCw4LCQsICw8LCAsQCw8LCAsFCxALBQsKCxALBQsECwoLBAsLCwoLBAsDCwsLAwsMCwsLEQsSCxMLFAsVCxELFgsXCxQLEQsTCxYLFgsUCxELGAsZCxoLGgsbCxwLHAsdCx4LHgsYCxoLGgscCx4LEQsVCxoLFQsbCxoLFQsUCxsLFAscCxsLFAsXCxwLFwsdCxwLFwsWCx0LFgseCx0LFgsTCx4LEwsYCx4LEwsSCxgLEgsZCxgLEgsRCxkLEQsaCxkLHwsgCyELIQsiCx8LIwskCyULJQsmCyMLHwsiCyULIgsmCyULIgshCyYLIQsjCyYLIQsgCyMLIAskCyMLIAsfCyQLHwslCyQLJwsoCykLKQsqCycLKwssCy0LLQsuCysLJwsqCy0LKgsuCy0LKgspCy4LKQsrCy4LKQsoCysLKAssCysLKAsnCywLJwstCywLLwswCzELMAsyCzELMQsyCzMLMgs0CzMLMws0CzULNAs2CzULNQs2CzcLNgs4CzcLNws4CzkLOAs6CzkLOQs6CzsLOgs8CzsLOws8Cz0LPAs+Cz0LPQs+Cz8LPgtACz8LPwtAC0ELQAtCC0ELQQtCC0MLQgtEC0MLQwtEC0ULRAtGC0ULRQtGC0cLRgtIC0cLRwtIC0kLSAtKC0kLSQtKC0sLSgtMC0sLSwtMC00LTAtOC00LTQtOC08LTgtQC08LTwtQC1ELUAtSC1ELUQtSC1MLUgtUC1MLVQtWC1cLVgtYC1kLWAtaC1sLWgtcC10LXAteC18LXgtgC2ELYAtiC2MLYgtkC2ULZAtmC2cLZgtoC2kLaAtqC2sLagtsC20LbAtuC28LbgtwC3ELcAtyC3MLcgt0C3ULdAt2C3cLdgt4C3kLegt7C3wLfQt6C34Lfwt9C4ALgQt/C4ILgwuBC4QLhQuDC4YLhwuFC4gLiQuHC4oLiwuJC4wLjQuLC44LjwuNC5ALkQuPC5ILkwuRC5QLlQuTC5YLlwuVC5gLmQuXC5oLmwuZC5wLnQubC54LnwugC6ELoAuiC6ELoQuiC6MLogukC6MLowukC6ULpAumC6ULpQumC6cLpguoC6cLpwuoC6kLqAuqC6kLqQuqC6sLqgusC6sLqwusC60LrAuuC60LrQuuC68LrguwC68LrwuwC7ELsAuyC7ELsQuyC7MLsgu0C7MLswu0C7ULtAu2C7ULtQu2C7cLtgu4C7cLtwu4C7kLuAu6C7kLuQu6C7sLugu8C7sLuwu8C70LvAu+C70LvQu+C78LvgvAC78LvwvAC8ELwAvCC8ELwQvCC8MLwgvEC8MLxQvGC8cLxgvIC8kLyAvKC8sLygvMC80LzAvOC88LzgvQC9EL0AvSC9ML0gvUC9UL1AvWC9cL1gvYC9kL2AvaC9sL2gvcC90L3AveC98L3gvgC+EL4AviC+ML4gvkC+UL5AvmC+cL5gvoC+kL6gvrC+wL7QvqC+4L7wvtC/AL8QvvC/IL8wvxC/QL9QvzC/YL9wv1C/gL+Qv3C/oL+wv5C/wL/Qv7C/4L/wv9CwAMAQz/CwIMAwwBDAQMBQwDDAYMBwwFDAgMCQwHDAoMCwwJDAwMDQwLDA4MDwwQDBEMEAwSDBEMEQwSDBMMEgwUDBMMEwwUDBUMFAwWDBUMFQwWDBcMFgwYDBcMFwwYDBkMGAwaDBkMGQwaDBsMGgwcDBsMGwwcDB0MHAweDB0MHQweDB8MHgwgDB8MHwwgDCEMIAwiDCEMIQwiDCMMIgwkDCMMIwwkDCUMJAwmDCUMJQwmDCcMJgwoDCcMJwwoDCkMKAwqDCkMKQwqDCsMKgwsDCsMKwwsDC0MLAwuDC0MLQwuDC8MLgwwDC8MLwwwDDEMMAwyDDEMMQwyDDMMMgw0DDMMNQw2DDcMNgw4DDkMOAw6DDsMOgw8DD0MPAw+DD8MPgxADEEMQAxCDEMMQgxEDEUMRAxGDEcMRgxIDEkMSAxKDEsMSgxMDE0MTAxODE8MTgxQDFEMUAxSDFMMUgxUDFUMVAxWDFcMVgxYDFkMWgxbDFwMXQxaDF4MXwxdDGAMYQxfDGIMYwxhDGQMZQxjDGYMZwxlDGgMaQxnDGoMawxpDGwMbQxrDG4MbwxtDHAMcQxvDHIMcwxxDHQMdQxzDHYMdwx1DHgMeQx3DHoMewx5DHwMfQx7DH4MfwyADIEMgAyCDIEMgQyCDIMMggyEDIMMgwyEDIUMhAyGDIUMhQyGDIcMhgyIDIcMhwyIDIkMiAyKDIkMiQyKDIsMigyMDIsMiwyMDI0MjAyODI0MjQyODI8MjgyQDI8MjwyQDJEMkAySDJEMkQySDJMMkgyUDJMMkwyUDJUMlAyWDJUMlQyWDJcMlgyYDJcMlwyYDJkMmAyaDJkMmQyaDJsMmgycDJsMmwycDJ0MnAyeDJ0MnQyeDJ8MngygDJ8MnwygDKEMoAyiDKEMoQyiDKMMogykDKMMpQymDKcMpgyoDKkMqAyqDKsMqgysDK0MrAyuDK8MrgywDLEMsAyyDLMMsgy0DLUMtAy2DLcMtgy4DLkMuAy6DLsMugy8DL0MvAy+DL8MvgzADMEMwAzCDMMMwgzEDMUMxAzGDMcMxgzIDMkMygzLDMwMzQzKDM4MzwzNDNAM0QzPDNIM0wzRDNQM1QzTDNYM1wzVDNgM2QzXDNoM2wzZDNwM3QzbDN4M3wzdDOAM4QzfDOIM4wzhDOQM5QzjDOYM5wzlDOgM6QznDOoM6wzpDOwM7QzrDO4M"};var Os;function kd(){if(Os)return Os;let n=i=>Uint8Array.from(atob(i),s=>s.charCodeAt(0)).buffer,t=new Int16Array(n(Bu.p)),e=new Float32Array(t.length);for(let i=0;i<e.length;i++)e[i]=t[i]/32767*Bu.e;for(let i=0;i<e.length;i+=3)e[i+1]-=.46,e[i+2]+=-.086;return Os=new ge,Os.setAttribute("position",new de(e,3)),Os.setIndex(new de(new Uint16Array(n(Bu.i)),1)),Os.computeVertexNormals(),Os.computeBoundingSphere(),Os}function G0(){let n=kd(),t=new fn,e=new Ie({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{c:{value:new _t(.35,.85,1.2)},a:{value:1}},vertexShader:"varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=pow(1.-abs(dot(n,normalize(p.xyz))),1.6);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float f;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c*(.40+1.7*f),(.13+.60*f)*a);}"}),i=new le(n,new ys({colorWrite:!1})),s=new le(n,e);return i.renderOrder=43,i.material.transparent=!0,s.renderOrder=44,t.add(i,s),{root:t,mat:e,color(r){e.uniforms.c.value.set(r).multiplyScalar(1.25)}}}var Mi=()=>new H,Ge=Math.random;function mw(){let n=9,t=()=>(n=n*16807%2147483647)/2147483647,e=128;return kn(e*2,e*2,(i,s,r)=>{let a=i.createImageData(s,r),o=Array.from({length:4096},t),l=(c,u)=>{let d=Math.floor(c),h=Math.floor(u),m=c-d,A=u-h,x=m*m*(3-2*m),p=A*A*(3-2*A),f=(v,_)=>o[(v&63)+(_&63)*64];return(f(d,h)*(1-x)+f(d+1,h)*x)*(1-p)+(f(d,h+1)*(1-x)+f(d+1,h+1)*x)*p};for(let c=0;c<4;c++)for(let u=0;u<e;u++)for(let d=0;d<e;d++){let h=(d+.5)/e-.5,m=(u+.5)/e-.5,A=Math.hypot(h,m),x=l(h*6+c*13+20,m*6+20)*.5+l(h*13+c*7+20,m*13+30)*.3+l(h*27+40,m*27+c*11+20)*.2,p=Math.max(0,Math.min(1,(.47-A-(x-.5)*.34)/.3))*Math.max(0,Math.min(1,(.485-A)/.12)),f=(((c>>1)*e+u)*s+(c&1)*e+d)*4,v=255*Math.min(1,.62+.5*x-m*.42);a.data[f]=a.data[f+1]=a.data[f+2]=v,a.data[f+3]=255*p*p*(3-2*p)}i.putImageData(a,0,0)},{srgb:!1,rep:!1,aniso:1})}function k0(n){let e=new Float32Array(900),i=new Float32Array(300*4),s=new Float32Array(300*3),r=Array.from({length:300},()=>({v:0,vida:1,p:Mi(),d:Mi(),s0:1,s1:3,a:.5,r:0,g:0})),a=ia,o=(J,Y)=>new de(J,Y).setUsage(a),l=new En(Mi(),1e9),c=0,u=0,d=new ge;d.setAttribute("position",o(e,3)),d.setAttribute("dat",o(i,4)),d.setAttribute("col",o(s,3)),d.boundingSphere=l;let h=new Ie({transparent:!0,depthWrite:!1,uniforms:{t:{value:mw()},luz:{value:1},alto:{value:800},tope:{value:512}},vertexShader:"attribute vec4 dat;attribute vec3 col;varying vec4 k;varying vec2 q;varying vec3 c;uniform float alto,tope,luz;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float a=dat.y*smoothstep(1.4,5.,-p.z);k=vec4(sin(dat.z),cos(dat.z),a,0.);q=vec2(mod(dat.w,2.),floor(dat.w*.5));c=col*luz;gl_Position=a<.004?vec4(2.,2.,2.,1.):projectionMatrix*p;gl_PointSize=min(tope,dat.x*alto*projectionMatrix[1][1]/-p.z);}",fragmentShader:"uniform sampler2D t;varying vec4 k;varying vec2 q;varying vec3 c;void main(){vec2 u=gl_PointCoord-.5;u=mat2(k.y,k.x,-k.x,k.y)*u;if(max(abs(u.x),abs(u.y))>.5)discard;vec4 x=texture2D(t,(u+.5+q)*.5);gl_FragColor=vec4(c*x.rgb,x.a*k.z);}"}),m=new qa(d,h);m.renderOrder=50,m.frustumCulled=!1,n.add(m);let A=(J,Y,at,Z,st,yt,rt)=>{let Nt=r[c];Nt.p.copy(J),Nt.d.copy(Y),Nt.s0=at,Nt.s1=Z,Nt.vida=Nt.v=st,Nt.a=yt,Nt.r=Ge()*6.3,Nt.g=(Ge()-.5)*1.4,s[c*3]=rt[0],s[c*3+1]=rt[1],s[c*3+2]=rt[2],i[c*4+3]=Math.floor(Ge()*4),c=(c+1)%300,u=1},x=220,p=new Float32Array(x*6),f=new Float32Array(x*6),v=Array.from({length:x},()=>({v:0,vida:1,p:Mi(),d:Mi()})),_=0,w=0,C=new ge;C.setAttribute("position",o(p,3)),C.setAttribute("color",o(f,3)),C.boundingSphere=l;let y=new Xa(C,new $r({vertexColors:!0,transparent:!0,blending:gi,depthWrite:!1,toneMapped:!1}));y.frustumCulled=!1,y.renderOrder=51,n.add(y);let g=420,M=new Float32Array(g*48),T=new Float32Array(g*16),B=new Uint32Array(g*24),D=[0,1,2,3].map(J=>({n:0,on:0,a:Mi(),b:Mi(),f:0,base:J*g}));for(let J=0;J<g*4;J++)B.set([J*4,J*4+1,J*4+2,J*4+1,J*4+3,J*4+2],J*6);let U=new ge,b=o(M,3),I=o(T,1);U.setAttribute("position",b),U.setAttribute("al",I),U.setIndex(new de(B,1)),U.boundingSphere=l;let N=new le(U,new Ie({transparent:!0,depthWrite:!1,side:Ye,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.010,.010,.013,a);}"}));N.frustumCulled=!1,N.renderOrder=42,n.add(N);let F=Mi(),P=Mi(),k=Mi(),L=Mi(),V=[.82,.81,.8],tt=[.86,.62,.45],it=0,Mt=1;return I.onUpload(()=>{Mt=0}),{tema(J){h.uniforms.luz.value=J.faros?.3:1,tt=J.polvo.map(Y=>Y*Y)},limpia(){for(let J of r)J.v=0;for(let J of v)J.v=0;u=w=1,it&&(T.fill(0),I.clearUpdateRanges(),I.needsUpdate=!0,Mt=1,it=0);for(let J of D)J.on=0},marca(J,Y,at,Z,st,yt){let rt=D[J];if(st<.05){rt.on=0;return}k.copy(Y).addScaledVector(Z,yt).addScaledVector(at,.02),L.copy(Y).addScaledVector(Z,-yt).addScaledVector(at,.02);let Nt=rt.a.distanceToSquared(k);if(!rt.on||Nt>60){rt.on=1,rt.a.copy(k),rt.b.copy(L),rt.f=st;return}if(Nt<.5)return;let Ft=(rt.base+rt.n)*4;rt.n=(rt.n+1)%g,rt.a.toArray(M,Ft*3),rt.b.toArray(M,Ft*3+3),k.toArray(M,Ft*3+6),L.toArray(M,Ft*3+9),T[Ft]=T[Ft+1]=rt.f*.62,T[Ft+2]=T[Ft+3]=st*.62,rt.a.copy(k),rt.b.copy(L),rt.f=st,b.addUpdateRange(Ft*3,12),Mt||I.addUpdateRange(Ft,4),b.needsUpdate=I.needsUpdate=!0,it=1},humo(J,Y,at,Z,st){F.copy(Y).multiplyScalar(.16+Ge()*.12).addScaledVector(at,.8+Ge()*1.6),F.x+=(Ge()-.5)*2.2,F.z+=(Ge()-.5)*2.2,A(P.copy(J).addScaledVector(at,.18),F,.5+Ge()*.35,2.6+Ge()*2.4*Z,.55+Ge()*.7,.34*Z,st?tt:V)},golpe(J,Y,at,Z){for(let st=0;st<12*Z;st++)F.set(Ge()-.5,Ge()*.25,Ge()-.5).multiplyScalar(9*Z).addScaledVector(at,.25+Ge()*.2).addScaledVector(Y,1),A(J,F,.5,2.4+2*Z,.5+Ge()*.5,.3,tt)},chispa(J,Y,at,Z){let st=Math.ceil(9*Z);w=1;for(let yt=0;yt<st;yt++){let rt=v[_];_=(_+1)%x,rt.p.copy(J),rt.d.copy(at).multiplyScalar(.45+Ge()*.45).addScaledVector(Y,2+Ge()*7),rt.d.y+=Ge()*6,rt.d.x+=(Ge()-.5)*6,rt.d.z+=(Ge()-.5)*6,rt.v=rt.vida=.18+Ge()*.4}},paso(J,Y){if(h.uniforms.alto.value=Y*.5,h.uniforms.tope.value=Math.min(1e3,Y*.6),u){let at=0,Z=Math.exp(-2.4*J);for(let st=0;st<300;st++){let yt=r[st];if(yt.v<=0){i[st*4+1]=0;continue}at++,yt.v-=J;let rt=1-Math.max(0,yt.v)/yt.vida;yt.d.multiplyScalar(Z),yt.d.y+=.9*J,yt.p.addScaledVector(yt.d,J),yt.r+=yt.g*J,e[st*3]=yt.p.x,e[st*3+1]=yt.p.y,e[st*3+2]=yt.p.z,i[st*4]=yt.s0+(yt.s1-yt.s0)*Math.sqrt(rt),i[st*4+1]=yt.v>0?yt.a*Math.min(1,rt*7)*(1-rt)*(1-rt*.3):0,i[st*4+2]=yt.r}d.attributes.position.needsUpdate=d.attributes.dat.needsUpdate=d.attributes.col.needsUpdate=!0,u=at}if(m.visible=u>0,w){let at=0;for(let Z=0;Z<x;Z++){let st=v[Z],yt=Z*6;if(st.v<=0){f[yt]=f[yt+1]=f[yt+2]=0;continue}at++,st.v-=J,st.d.y-=22*J,st.p.addScaledVector(st.d,J);let rt=Math.max(0,st.v/st.vida);p[yt]=st.p.x,p[yt+1]=st.p.y,p[yt+2]=st.p.z,p[yt+3]=st.p.x-st.d.x*.022,p[yt+4]=st.p.y-st.d.y*.022,p[yt+5]=st.p.z-st.d.z*.022,f[yt]=5*rt,f[yt+1]=2.6*rt*rt,f[yt+2]=.7*rt*rt*rt}C.attributes.position.needsUpdate=C.attributes.color.needsUpdate=!0,w=at}y.visible=w>0,N.visible=it>0}}}var pe={steer:0,gas:0,brake:0,digital:!0,visto:!1,sin:!1,nombre:"",pad:null,m:null},zi=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,xr=(n,t,e)=>n<t?t:n>e?e:n,Qi=[],va={},Hs={x:0,b:0},Vd=n=>Qi.push(n),we=(n,t)=>{let e=n.buttons[t];return e===void 0?0:typeof e=="number"?e:e.value||(e.pressed?1:0)},si=(n,t)=>n.axes[t]||0,Q0={},Tu=(n,t,e)=>{let i=si(n,t),s=n.index+":"+t;return Math.abs(i)>.02&&(Q0[s]=1),Math.max(we(n,e),Q0[s]?(i+1)/2:0)};function Qd(n){let t=/054c|sony|playstation|dualshock|dualsense|^wireless controller/i.test(n.id||"");if(n.mapping!=="standard"&&t&&n.axes.length>=10){let e=si(n,9),i=e>1.05||e<-1.05||e===0?-1:Math.round((e+1)*3.5),s=(...r)=>r.includes(i)?1:0;return{x:si(n,0),y:si(n,1),gas:Tu(n,4,7),freno:Tu(n,3,6),equis:we(n,1),o:we(n,2),cuadrado:we(n,0),triangulo:we(n,3),l1:we(n,4),r1:we(n,5),opciones:we(n,9),arriba:s(0,1,7),der:s(1,2,3),abajo:s(3,4,5),izq:s(5,6,7)}}return n.mapping!=="standard"&&t&&n.axes.length>=6?{x:si(n,0),y:si(n,1),gas:Tu(n,5,7),freno:Tu(n,2,6),equis:we(n,0),o:we(n,1),cuadrado:we(n,3),triangulo:we(n,2),l1:we(n,4),r1:we(n,5),opciones:we(n,9),arriba:si(n,7)<-.5?1:0,abajo:si(n,7)>.5?1:0,izq:si(n,6)<-.5?1:0,der:si(n,6)>.5?1:0}:{x:si(n,0),y:si(n,1),gas:we(n,7),freno:we(n,6),equis:we(n,0),o:we(n,1),cuadrado:we(n,2),triangulo:we(n,3),l1:we(n,4),r1:we(n,5),opciones:we(n,9),arriba:we(n,12),abajo:we(n,13),izq:we(n,14),der:we(n,15)}}var zd=n=>Math.abs(n.x)>.3||Math.abs(n.y)>.3||n.gas>.2||n.freno>.2||n.equis||n.o||n.cuadrado||n.triangulo||n.opciones||n.arriba||n.abajo||n.izq||n.der||n.r1||n.l1,Ar=-1,gw={},Io={};function Aw(){if(pe.sin)return[];try{let n=navigator.getGamepads?navigator.getGamepads():[],t=[];for(let e of n)e&&e.connected!==!1&&e.buttons.length>5&&t.push(e);return t}catch{return pe.sin=!0,Qi.push("sinmando"),[]}}var xw=[["equis","ok"],["o","o"],["cuadrado","control"],["triangulo","control"],["opciones","pausa"],["r1","camara"],["l1","camara"]],vw=["arriba","abajo","izq","der"];typeof addEventListener<"u"&&(addEventListener("gamepadconnected",n=>{Qi.push("conectado"),pe.nombre=n.gamepad.id}),addEventListener("gamepaddisconnected",n=>{n.gamepad.index===Ar&&(Ar=-1,Qi.push("desconectado"))}),addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"){(n.code==="Enter"||n.code==="Escape")&&n.target.blur();return}if(n.ctrlKey||n.metaKey||n.altKey)return;let t=n.code;/^(Arrow|Space|Backspace|Tab$)/.test(t)&&n.preventDefault(),n.repeat||(va[t]=1);let e={ArrowUp:"arriba",ArrowDown:"abajo",ArrowLeft:"izq",ArrowRight:"der",KeyW:"arriba",KeyS:"abajo",KeyA:"izq",KeyD:"der"}[t]||!n.repeat&&{Enter:"enter",NumpadEnter:"enter",Space:"espacio",KeyR:"reinicia",Delete:"reinicia",Backspace:"borra",Escape:"escape",KeyP:"pausa",KeyC:"camara",KeyM:"mudo",KeyF:"pantalla"}[t];e&&Qi.push(e)}),addEventListener("keyup",n=>{va[n.code]=0}),addEventListener("blur",()=>{for(let n in va)va[n]=0}));function z0(n,t,e,i){let s=null,r=l=>{let c=n.getBoundingClientRect(),u=l.clientX-c.left-c.width/2;Hs.x=Math.abs(u)<8?0:xr(Math.sign(u)*(Math.abs(u)-8)/46,-1,1),t.style.transform=`translateX(${xr(u,-c.width*.34,c.width*.34)}px)`,n.classList.add("on")},a=l=>{l.pointerId===s&&(s=null,Hs.x=0,t.style.transform="",n.classList.remove("on"))},o=["pointerup","pointercancel","lostpointercapture"];n.addEventListener("pointerdown",l=>{l.preventDefault(),s=l.pointerId,n.setPointerCapture(s),i(),r(l)}),n.addEventListener("pointermove",l=>{l.pointerId===s&&r(l)});for(let l of o)n.addEventListener(l,a);e.addEventListener("pointerdown",l=>{l.preventDefault(),e.setPointerCapture(l.pointerId),Hs.b=1,e.classList.add("on")});for(let l of o)e.addEventListener(l,()=>{Hs.b=0,e.classList.remove("on")})}var Ro=(n,t)=>va[n]||va[t]?1:0;function V0(n){let t=Ro("ArrowRight","KeyD")-Ro("ArrowLeft","KeyA"),e=!0,i=Ro("ArrowUp","KeyW"),s=Math.max(Ro("ArrowDown","KeyS"),Ro("Space"),Hs.b);Hs.x&&(t=Hs.x,e=!1),zi&&!i&&(i=Hs.b?0:1);let r=Aw(),a=null,o=null;if(pe.pad=pe.m=null,r.length){for(let x of r){let p=Qd(x);zd(p)&&(Ar<0||x.index!==Ar&&!r.some(f=>f.index===Ar&&zd(Qd(f))))&&(Ar=x.index),x.index===Ar&&(a=x,o=p)}o||(a=r[0],o=Qd(a)),pe.pad=a,pe.m=o,pe.nombre=a.id,zd(o)&&(pe.visto=!0);let l=.08,c=Math.abs(o.x);c>l&&(t=Math.sign(o.x)*Math.min(1,(c-l)/(.95-l)),e=!1),(o.izq||o.der)&&(t=(o.der?1:0)-(o.izq?1:0),e=!0);let u=x=>x<.06?0:Math.min(1,(x-.06)/.7),d=u(o.gas),h=u(o.freno);zi&&(d||h||c>l)&&(i=0),i=Math.max(i,d),s=Math.max(s,h);let m=gw[a.index]||={};for(let[x,p]of xw){let f=o[x]>.5;f&&!m[x]&&Qi.push(p),m[x]=f}let A={arriba:o.arriba||o.y<-.6,abajo:o.abajo||o.y>.6,izq:o.izq||o.x<-.6,der:o.der||o.x>.6};for(let x of vw){if(!A[x]){Io[x]=0;continue}let p=Io[x]||0;p?(Io[x]=p-n)<=0&&(Qi.push(x),Io[x]=.11):(Qi.push(x),Io[x]=.42)}}return pe.steer=xr(t,-1,1),pe.gas=xr(i,0,1),pe.brake=xr(s,0,1),pe.digital=e,Qi.length?Qi.splice(0):Mw}var Mw=[];function J0(n,t){try{pe.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:xr(n,0,1),weakMagnitude:xr(n*.7,0,1)})?.catch?.(()=>{})}catch{}}var W0=()=>/054c|sony|playstation|dualshock|dualsense|wireless controller/i.test(pe.nombre),cs=()=>/045e|xbox|xinput/i.test(pe.nombre);var cf={};Hg(cf,{_estado:()=>lf,ambiente:()=>af,beep:()=>nn,burst:()=>Ji,cae:()=>Yd,cambia:()=>jd,control:()=>nf,creditos:()=>Xd,elige:()=>$d,engine:()=>wr,fanfare:()=>Z0,golpe:()=>qd,llega:()=>sf,musica:()=>rf,pasa:()=>Du,reg:()=>Mr,reinicia:()=>Lu,remate:()=>ef,tic:()=>tf,toggleMute:()=>of,turbo:()=>Zd,unlock:()=>yr,victoria:()=>Fo});var be,Iu,Do=!1,Kd,No,Ru=!1,qt=null,Jn=(n,t=Iu)=>{let e=be.createGain();return e.gain.value=n,e.connect(t),e},Y0=(n,t,e)=>{let i=be.createOscillator();return i.type=n,i.frequency.value=t,i.connect(e),i.start(),i},Jd;function Lo(n=1){let t=be.createBufferSource();return t.buffer=Jd,t.loop=!0,t.playbackRate.value=n,t.start(0,Math.random()),t}var Vi=(n,t,e,i)=>{let s=be.createBiquadFilter();return s.type=n,s.frequency.value=t,s.Q.value=e,s.connect(i),s},Xd=" Neum\xE1ticos y golpes: grabaciones libres (CC0) de Landeplage y Kenney; motor y m\xFAsica, hechos para el juego.",Mr={l:null,t:0},us=(n,...t)=>Mr.l?(Mr.l.push([Mr.t,n,...t]),!0):!1;function yr(){if(Mr.l)return;if(be){be.state!=="running"&&be.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;be=new n({latencyHint:"interactive"});let t=be.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,t.connect(be.destination),Iu=Jn(Do?0:.8,t),Jd=be.createBuffer(1,be.sampleRate*2,be.sampleRate);let e=Jd.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;ww();let i=window.SONIDO;if(i){No=i.i;let s=Uint8Array.from(atob(i.d),r=>r.charCodeAt(0)).buffer;new Promise((r,a)=>{be.decodeAudioData(s,r,a)?.then?.(r,a)}).then(r=>{Kd=r,yw()}).catch(()=>{})}}var K0=(n,t)=>{let e=be.createBufferSource(),[i,s]=No[n];return e.buffer=Kd,e.loop=!0,e.loopStart=i,e.loopEnd=i+s,e.connect(t),e.start(0,i+Math.random()*s),e};function yw(){let n=Jn(0),t=Vi("lowpass",9e3,.3,n),e=Vi("peaking",180,.8,t);e.gain.value=3,qt={sal:n,tono:t,on:[],off:[],rpm:1300,gas:0};for(let i in No)if(/^[ab]\d/.test(i)){let s=Jn(0,e);(i[0]==="a"?qt.on:qt.off).push({r:+i.slice(1),g:s,s:K0(i,s)})}qt.on.sort((i,s)=>i.r-s.r),qt.off.sort((i,s)=>i.r-s.r),qt.goma=Jn(0),qt.gomaF=Vi("bandpass",1300,.5,qt.goma),qt.gomaS=K0("goma",qt.gomaF),qt.gomaS.connect(qt.goma),qt.viento=Jn(0),Lo(.5).connect(qt.vientoF=Vi("bandpass",500,.5,qt.viento)),qt.muro=Jn(0);{let i=Vi("bandpass",1900,.7,qt.muro);Lo(.8).connect(i);let s=Vi("bandpass",620,2.5,qt.muro);Lo(.33).connect(s)}qt.rodar=Jn(0),Lo(.22).connect(Vi("lowpass",260,.4,qt.rodar)),Ru=!0}var vr=(n,t,e)=>n<t?t:n>e?e:n;function wr(n){if(us("engine",n)||!Ru)return;let t=be.currentTime,e=(o,l,c=.04)=>o.setTargetAtTime(l,t,c);if(!n){e(qt.sal.gain,0,.09);for(let o of[qt.goma,qt.viento,qt.muro,qt.rodar])e(o.gain,0,.06);return}let s=1300+(n.parado?n.gas?.62+.05*Math.sin(t*31):.05:vr(n.rpm||0,0,1))*7600;n.v<3&&!n.parado&&(s=Math.max(s,1300+2600*n.gas)),qt.rpm+=(s-qt.rpm)*.35,qt.gas+=((n.cambio>0?.12:n.gas)-qt.gas)*.3,s=qt.rpm;for(let[o,l]of[[qt.on,Math.sqrt(qt.gas)],[qt.off,Math.sqrt(1-qt.gas)*.75]])for(let c=0;c<o.length;c++){let u=o[c],d=o[c+1],h=o[c-1],m=0;s>=u.r&&(!d||s<d.r)?m=d?Math.cos((s-u.r)/(d.r-u.r)*Math.PI/2):1:s<u.r&&(!h||s>=h.r)&&(m=h?Math.sin((s-h.r)/(u.r-h.r)*Math.PI/2):1),e(u.g.gain,m*l,.025),e(u.s.playbackRate,vr(s/u.r,.5,2),.025)}e(qt.sal.gain,.34+.22*qt.gas+.08*s/9e3),e(qt.tono.frequency,3200+7e3*qt.gas);let r=vr(n.chirria||0,0,1);e(qt.goma.gain,r>.12?.16+.36*r:0,.05),e(qt.gomaS.playbackRate,.82+.16*r+.12*vr(n.v/80,0,1),.08);let a=vr(n.v/95,0,1.2);e(qt.viento.gain,a*a*.3+(n.aire?.06:0),.1),e(qt.vientoF.frequency,350+900*a,.1),e(qt.rodar.gain,n.aire?0:a*.3,.06),e(qt.muro.gain,n.raspa>.5&&n.v>5?.28+.25*a:0,.03)}var j0=(n,t,e=1)=>{if(!Ru)return;let i=be.createBufferSource();i.buffer=Kd,i.playbackRate.value=e,i.connect(Jn(t)),i.start(0,No[n][0],No[n][1])},qd=n=>{us("golpe",n)||(j0("golpe",.5+.7*n,1.15-.4*n),Ji(700,.18,.25*n,200))},Yd=n=>{us("cae",n)||(j0("golpe",.35+.6*n,.62),Ji(140,.22,.32*n,60))},jd=()=>{us("cambia")||Ji(260,.09,.16,900)},Zd=()=>{if(!us("turbo")&&(Ji(420,1,.42,3600),be)){let n=be.currentTime,t=Jn(0),e=Y0("sawtooth",90,Vi("lowpass",900,2,t));t.gain.setValueAtTime(1e-4,n),t.gain.exponentialRampToValueAtTime(.16,n+.06),t.gain.exponentialRampToValueAtTime(.001,n+.8),e.frequency.exponentialRampToValueAtTime(320,n+.5),e.stop(n+.9)}};function nn(n=660,t=.15,e="square",i=.18,s=0){if(us("beep",n,t,e,i,s)||!be)return;let r=be.currentTime+s,a=Jn(0),o=Y0(e,n,a);a.gain.setValueAtTime(i,r),a.gain.exponentialRampToValueAtTime(.001,r+t),o.stop(r+t+.05)}function Ji(n,t,e,i=0){if(!be)return;let s=be.currentTime,r=Jn(e),a=Vi("bandpass",n,1,r),o=Lo();i&&a.frequency.exponentialRampToValueAtTime(i,s+t),o.connect(a),r.gain.exponentialRampToValueAtTime(.001,s+t),o.stop(s+t+.05)}var Du=()=>nn(620,.05,"triangle",.1),$d=()=>{nn(520,.06,"triangle",.14),nn(780,.09,"triangle",.14,.05)},Lu=()=>{us("reinicia")||Ji(1800,.16,.22,420)},tf=n=>{if(us("tic",n))return;let t=[0,2,4,7,9][n%5]+12*Math.floor(n/5%2),e=294*Math.pow(2,t/12);nn(e,.16,"triangle",.2),nn(e*2,.08,"square",.035),Ji(240,.12,.3,90)},ef=()=>{[294,370,440,587].forEach((n,t)=>nn(n,.5,"triangle",.16,t*.05)),Ji(160,.3,.35,60)},nf=(n,t)=>{let e=587*Math.pow(2,n*2/12);nn(e,.1,"triangle",.22),nn(e*(t?1.5:.75),.2,"triangle",.22,.09)},sf=()=>{nn(523,.16,"triangle",.22),nn(440,.26,"triangle",.2,.13)},Fo=()=>Z0(),Z0=()=>[523,659,784,1047].forEach((n,t)=>nn(n,.35,"triangle",.25,t*.11)),Vn=null,X0=!1,$0=!0,Wd=0,Ma=(n,t,e)=>(e=vr((e-n)/(t-n),0,1),e*e*(3-2*e));function ww(){if(window.MUSICA)return q0();if(X0||!window.MUSICA_URL)return;X0=!0;let n=document.createElement("script");n.src=window.MUSICA_URL,n.onload=()=>q0(),document.head.append(n)}async function q0(){if(Vn||!be)return;let n=be,t=window.MUSICA,e=Jn(0),i=Vi("lowpass",500,.7,e);Vn={bus:e,f:i,g:{},listo:!1};try{let s=await Promise.all(Object.entries(t.c).map(async([a,o])=>{let l=Uint8Array.from(atob(o.d),c=>c.charCodeAt(0)).buffer;return[a,o.l,await new Promise((c,u)=>{n.decodeAudioData(l,c,u)?.then?.(c,u)})]})),r=n.currentTime+.08;for(let[a,o,l]of s){let c=n.createBufferSource(),u=Jn(0,i);c.buffer=l,c.loop=!0,c.loopStart=t.m,c.loopEnd=t.m+o,c.connect(u),c.start(r,t.m),Vn.g[a]=u}Vn.listo=!0,window.MUSICA=null}catch{Vn={listo:!1}}}function rf(n){$0=n,Wd=0}function af(n){if(us("ambiente",{...n})||!Vn?.listo)return;let t=be.currentTime;if(t-Wd<.06)return;Wd=t;let e=0,i=0,s=0,r=0,a=900,o=.2,l=n.v/91;n.state==="run"?(e=.95,i=Ma(.03,.3,l),s=Ma(.28,.66,l)*.85,r=Ma(.6,.86,l)*(n.delante?1:.55),a=420*Math.pow(42,Ma(0,.5,l)),o=.25+.05*n.turbo):n.state==="result"?(e=.95,i=1,s=.9,r=n.delante?1:0,a=n.delante?16e3:900,o=.26):n.state==="count"?(i=.5,s=.7,a=700,o=.2):n.state==="obra"?(e=Ma(.05,.25,n.obra),i=Ma(.3,.5,n.obra),s=.8,a=700*Math.pow(18,n.obra),o=.25):n.state==="final"?(e=.9,i=1,s=.9,r=1,a=16e3,o=.26):n.state==="menu"?(i=.55,s=.95,a=2200,o=.22):(i=.5,s=.8,a=1100,o=.2),n.paused&&(o*=.45,a=500),(!n.on||!$0)&&(o=0);let c=(d,h,m)=>d.setTargetAtTime(h,t,m),u=n.state==="run"?.22:.5;c(Vn.g.bateria.gain,e,.08),c(Vn.g.bajo.gain,i,u),c(Vn.g.acordes.gain,s,u),c(Vn.g.melodia.gain,r,u),c(Vn.f.frequency,vr(a,80,18e3),n.state==="run"?.12:.35),c(Vn.bus.gain,o,.25)}function of(){return Do=!Do,Iu&&(Iu.gain.value=Do?0:.8),Do}var lf=()=>({ac:be?.state,listo:Ru,rpm:qt?.rpm,musica:!!Vn?.listo});var Vt=n=>document.querySelector(n),Wi=(n,t,e)=>n<t?t:n>e?e:n,uf=(n,t,e)=>n+(t-n)*e,Xu=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},ba=(n,t)=>{try{return localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}},oi=n=>n==null?"--.--":n.toFixed(2),$e=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),cg=n=>(n<=0?"\u2212":"+")+Math.abs(n).toFixed(2),Cw=["#d4001c","#0a4dff","#ffc000","#12b83a","#7a1fe0","#ff5a00","#00b8c4","#f0308c"],ug=["#ff3b50","#3f7dff","#f2b200","#22c24a","#9a5cff","#ff7a1f","#12c4d2","#ff5cab"],qu=n=>Cw[(n-1)%8],bi=n=>ug[(n-1)%8],Ut=Object.assign({names:["Jugador 1","Jugador 2"],fuel:120,maps:3,modo:"azar",tema:"todos",circ:0,quality:"auto",music:!0},Xu("ca.cfg",{}));(!Array.isArray(Ut.names)||!Ut.names.length)&&(Ut.names=["Jugador 1","Jugador 2"]);var Rf=()=>ba("ca.cfg",Ut),ku=(document.querySelector('script[src*="juego."]')?.getAttribute("src").match(/juego\.([0-9a-f]{8})\.js/)||[])[1]||"",bw=n=>"ca.record."+(()=>{let t=7;for(let e of JSON.stringify([n,$t]))t=t*31+e.charCodeAt(0)|0;return(t>>>0).toString(36)})(),se=new Cu(Vt("#c"),kd()),ke=new Su,wa=new Eu,wi=H0(),yi=G0(),ds=k0(se.es);se.es.add(wi.root,yi.root);yi.root.visible=!1;var _w={ultra:3,alta:2,media:1,baja:0},Oo=(()=>{try{let n=se.gl.getExtension("WEBGL_debug_renderer_info");return String(se.gl.getParameter(n?n.UNMASKED_RENDERER_WEBGL:se.gl.RENDERER))}catch{return""}})(),hg=()=>/swiftshader|llvmpipe|basic render/i.test(Oo)?0:zi?/Adreno.* [3-5]\d\d|Mali-[T4]|Mali-G[35]|PowerVR/i.test(Oo)?1:2:/RTX|GTX|Radeon RX|Radeon Pro|Apple M|Intel.*Arc/i.test(Oo)?3:/Intel.*(U?HD) Graphics/i.test(Oo)?1:2;function Df(){let n=Ut.quality==="auto"?Xu("ca.cal",hg()):_w[Ut.quality]??2;se.escala=1,wa.techo=1,se.calidad(n),dg()}function dg(){se.tam(),ke.aspecto(innerWidth/innerHeight)}addEventListener("resize",()=>{dg(),Jo(0,1)});var Tt="carga",ot=null,Re=null,ie=null,ht=null,Cf=null,fg=null,Ho=0,Qu=[],Uu=0,ks=0,zu=[],hs=null,sn=!1,An=0,Qe=null,Sn=null,pg=0,on=null,ri=0,hf=1,zs=0,Go=0,Wo={p:new H,q:new qe},Ca={p:new H,q:new qe},Po=new H,Nu=new qe,Sw=new qe,Ci={steer:0,gas:0,brake:0,digital:!0},bf=n=>{n.p.fromArray(ht.p),n.q.fromArray(ht.q)},Ea=()=>{bf(Ca),bf(Wo),ke.snap=!0,ds.limpia(),Qs=0},fs=()=>ot.m.j[ot.m.cur],Ko=()=>ot.jug[ot.m.cur],Ew=()=>new Promise(n=>setTimeout(n,0));async function Yu(n){let t=Gi[n%Gi.length],e={...t,fijo:n%Gi.length,layout:t.layout||Cd,y0:t.y0||14};return e.casa=await Fd(e.layout,e.y0),e}async function Ba(n){let t=la(n.layout,n.y0);if(!await se.pon(t,n.tema,n.semilla||1,Ew))return!1;ie=t,Re=n,fg=P0(ie);let e=Ld(ie,3),i=n.casa||{};return Cf=ua(ie,s=>e(s)*(i.f??.5),i.k??.96),ds.tema(ma[n.tema]),ht=dr(ie),Ea(),n.oro=d0(n.casa.t),n.firma=bw(n.layout),on=n.fijo!==void 0?Xu(n.firma,null):null,await se.calienta(ke.c),!0}function qo(){if(ot?.m?.lider>=0&&ot.m.ghost){let n=ot.jug[ot.m.lider];return{t:ot.m.j[ot.m.lider].best,nombre:n.nombre,cp:ot.m.j[ot.m.lider].cp,ghost:ot.m.ghost,color:bi(n.num)}}return on?{t:on.t,nombre:"\u{1F3C6} "+on.name,cp:on.cp,ghost:on.ghost,color:"#ffd35a"}:{t:Re.casa.t,nombre:"la casa",cp:Re.casa.cp,ghost:Re.casa.ghost,color:"#59d9ff"}}var Br=0,zo=!1,_f=null,ju=!1,Lf=()=>[...document.querySelectorAll("#over .nav")];function Ln(n,t="",e=null){let i=Vt("#over");i.className=t,i.innerHTML=n?`<div class="card">${n}</div>`:"",i.style.display=n?"flex":"none",_f=e,ju=!1,mg();let s=Lf(),r=s.findIndex(a=>a.classList.contains("big"));Br=Math.max(0,r),Ou()}var Zu=()=>Vt("#over").style.display==="flex",mg=()=>{Vt("#touch").style.display=zi&&!Zu()&&/run|count|result/.test(Tt)?"block":"none"};function Ou(){let n=Lf();n.length&&(Br=(Br+n.length)%n.length,n.forEach((t,e)=>t.classList.toggle("foc",zo&&e===Br)),zo&&n[Br].scrollIntoView({block:"nearest"}))}var Ue=(n,t,e)=>`<button class="nav${e?" big":""}" data-a="${n}"><span>${t}</span></button>`;var Js=n=>{Vt("#hud").style.display=n?"block":"none",mg()},tg=[["auto","Auto"],["ultra","Ultra"],["alta","Altos"],["media","Medios"],["baja","Ligeros"]],df=[60,90,120,180,300],Bw=["todos",...da],eg=(n,t,e)=>n[(Math.max(0,n.indexOf(t))+e+n.length)%n.length],Tw=n=>n<60?n+" s":(n/60).toString().replace(".",",")+" min",Vu={jug:["Jugadores",()=>Ut.names.length,n=>{let t=Wi(Ut.names.length+n,1,16);for(;Ut.names.length<t;)Ut.names.push("Jugador "+(Ut.names.length+1));Ut.names.length=t}],maps:["Mapas",()=>Ut.maps,n=>{Ut.maps=Wi(Ut.maps+n,1,12)}],modo:["Tipo de mapas",()=>Ut.modo==="azar"?"Al azar \u{1F3B2}":"Circuitos",()=>{Ut.modo=Ut.modo==="azar"?"fijos":"azar",ig()}],sitio:[()=>Ut.modo==="azar"?"Paisaje":"Empezar en",()=>Ut.modo==="azar"?Ut.tema==="todos"?"Todos":ma[Ut.tema].nombre:Gi[Ut.circ].nombre,n=>{Ut.modo==="azar"?Ut.tema=eg(Bw,Ut.tema,n):Ut.circ=(Ut.circ+n+Gi.length)%Gi.length,ig()}],fuel:["Gasolina por mapa",()=>Tw(Ut.fuel),n=>{Ut.fuel=df[Wi(Math.max(0,df.indexOf(Ut.fuel))+n,0,df.length-1)]}],cal:["Gr\xE1ficos",()=>tg.find(n=>n[0]===Ut.quality)?.[1]||"Auto",n=>{Ut.quality=eg(tg.map(t=>t[0]),Ut.quality,n),Df()}]},gg=n=>typeof n[0]=="function"?n[0]():n[0],ya=n=>`<div class="nav fila" data-f="${n}"><span>${gg(Vu[n])}</span><button data-d="-1" tabindex="-1">\u25C0</button><b>${$e(Vu[n][1]())}</b><button data-d="1" tabindex="-1">\u25B6</button></div>`;function Sf(n,t){Vu[n][2](t),Rf(),Du();for(let e of document.querySelectorAll("#over [data-f]")){let i=Vu[e.dataset.f];e.firstChild.textContent=gg(i),e.querySelector("b").textContent=i[1]()}}var ng=0;function ig(){clearTimeout(ng),Ut.modo==="fijos"&&(ng=setTimeout(async()=>{let n=An;if(Tt!=="menu"||Re?.fijo===Ut.circ)return;let t=await Yu(Ut.circ);n===An&&Tt==="menu"&&await Ba(t)&&Nf()},450))}var Ag=()=>{let n=Xu("ca.partida",null);return n&&n.v===1&&n.fis===$t.ver&&Date.now()-n.cuando<12*36e5&&n.P?.m&&!n.P.m.cerrado?n:null};function Vs(){An++,Tt="menu",ot=null,Js(!1),_a(!1),sn=!1,Sn=null,Ht.uObra.value=1e9,Ht.uSombraK.value=1;let n=Ag();Nf(),Ln(`<div><h1>CARRE<b>RITAS</b></h1><p class="sub">Un solo mando y un dep\xF3sito para cada uno. Quien va ganando descansa; los dem\xE1s gastan gasolina para batirle.</p><p class="sub" id="turn">\u{1F4F1}\u21BB Gira el m\xF3vil para jugar en horizontal</p>
  ${Ue("start","\u25B6 CORRER",1)}${n?Ue("sigue",`\u21A9 Seguir la partida (mapa ${n.P.n} de ${n.P.mapas})`):""}</div><div>${ya("jug")}${ya("maps")}${ya("modo")}${ya("sitio")}${ya("fuel")}${ya("cal")}</div>
  <div><div class="dosb">${Ue("nombres","\u270E Nombres")}${Ue("ayuda","\u{1F3AE} Mando y reglas")}${document.fullscreenEnabled&&!document.fullscreenElement?Ue("pantalla","\u26F6 Pantalla completa"):""}</div>
  <p class="mini">${ku?"versi\xF3n "+ku:""}${pe.sin?" \xB7 Aqu\xED dentro el navegador no deja usar el mando; en la p\xE1gina web s\xED.":""}</p></div>`,"ini")}function Nf(){ie&&(ht=dr(ie),Ea(),wi.viste(qu(1+Math.floor(Math.random()*8)),1+Math.floor(Math.random()*16)))}function Iw(){Ln(`<h2>Nombres</h2><div id="names">${Ut.names.map((n,t)=>`<input maxlength="14" value="${$e(n)}" data-i="${t}" style="border-left-color:${bi(t+1)}">`).join("")}</div>${Ue("menu","Listo",1)}`,"lado","menu")}function xg(){let n=(e,i,s,r)=>`<tr><td>${e}</td><td>${i}</td><td>${s}</td><td>${r}</td></tr>`,t=cs();Ln(`<h2>Mando y reglas</h2><table class="mandos"><tr><td></td><td>${t?"Mando de Xbox":"Mando de PS4"}</td><td>Teclado</td><td>M\xF3vil</td></tr>
  ${n("Acelerar",t?"RT":"R2","\u2191","Solo")}${n("Frenar",t?"LT":"L2","\u2193 o espacio","FRENO")}${n("Girar","Palanca izquierda o cruceta","\u2190 \u2192","Barra \u25C0 \u25B6")}${n("Reiniciar vuelta",t?"B":"\u25CB","R","\u21BA")}${n("Volver al \xFAltimo control",t?"X o Y":"\u25B3 o \u25A2","Intro","En la pausa")}${n("C\xE1mara",t?"RB":"R1","C","En la pausa")}${n("Pausa",t?"Men\xFA":"OPTIONS","Esc","\u275A\u275A")}</table>
  <ul class="lista"><li>Al reiniciar sigues t\xFA, con la gasolina que te queda. El mando cambia de manos al acabar una vuelta o al quedarte sin gasolina.</li><li>El que va primero descansa. El mapa acaba cuando nadie puede retarle.</li><li>Puntos por mapa: 10, 6, 4, 3, 2 y 1.</li><li>Frena recto, antes de la curva. A m\xE1s de 210 km/h, si giras y frenas, el coche derrapa mientras lo pisas.</li><li>Sal recto en los saltos: en el aire sigue girando. Los muros te frenan medio segundo.</li></ul>
  <div class="dosb">${Ue("prueba","Probar el mando")}${Ue("volver","Volver",1)}</div>
  <p class="mini">Coche: adaptado de <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">\xABCar Concept\xBB</a> de Eric Chadwick (Darmstadt Graphics Group), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, sobre un modelo libre de Unity Fan; pintura y kit de carreras propios. Letra: Barlow, de Jeremy Tribby (licencia OFL).${Xd||""}</p>`,"lado ancho","volver")}function Rw(){Ln(`<h2>Probar el mando</h2><p class="sub" id="pn"></p><div id="prueba"><div>${cs()?"RT":"R2"} \xB7 Acelerar<div class="ba"><i id="pg"></i></div></div><div>${cs()?"LT":"L2"} \xB7 Frenar<div class="ba"><i id="pf"></i></div></div><div>Girar<div class="ba ej"><i id="px" style="height:100%"></i></div></div><div id="pb">${[["equis","\u2715"],["o","\u25CB Reiniciar"],["cuadrado","\u25A2"],["triangulo","\u25B3 Control"],["r1","R1"],["opciones","OPTIONS"]].map(n=>`<span class="bot" data-b="${n[0]}">${n[1]}</span>`).join("")}</div></div>
  <p class="sub">Pulsa y mira si se mueve lo que toca. Para salir, mant\xE9n \u25CB un segundo.</p>${Ue("ayuda","Volver",1)}`,"lado","ayuda"),ju=!0,ko=0}var ko=0;function Dw(n){let t=pe.m,e=(a,o)=>{let l=Vt(a);l&&(l.style.transform=o)},i=Vt("#pn"),s=t?W0()?"Mando de PlayStation detectado":cs()?"Mando de Xbox detectado":"Mando detectado: "+pe.nombre.slice(0,40):pe.sin?"Aqu\xED dentro el navegador no deja usar el mando.":"No llega ning\xFAn mando. Con\xE9ctalo por Bluetooth y pulsa un bot\xF3n.";i&&i.textContent!==s&&(i.textContent=s),e("#pg",`scaleX(${pe.gas.toFixed(3)})`),e("#pf",`scaleX(${pe.brake.toFixed(3)})`);let r=Vt("#px");if(r&&(r.style.left=50+pe.steer*47+"%"),t)for(let a of document.querySelectorAll("[data-b]"))a.classList.toggle("on",t[a.dataset.b]>.5);ko=t&&t.o>.5?ko+n:0,ko>1&&(ko=0,xg())}function ai(n,t="#fff",e=1500,i=""){let s=Vt("#pop");s.innerHTML=$e(n)+(i?`<small>${$e(i)}</small>`:""),s.style.color=t,s.className="show",clearTimeout(ai.t),ai.t=setTimeout(()=>{s.className=""},e)}function Ef(n,t,e,i=1900){let s=Vt("#parcial");s.innerHTML=`<small>${$e(n)}</small>${$e(t)}`,s.style.color=e,s.className="show",clearTimeout(Ef.t),Ef.t=setTimeout(()=>{s.className=""},i)}var Ju=(n,t)=>{n.textContent=t,n.className="",n.offsetWidth,n.className="bum"},Ir=()=>{Vt("#pop").className="",Vt("#parcial").className="",Vt("#count").textContent=""},_a=n=>{Vt("#obra").style.display=n?"block":"none"};function Lw(){for(let n=0;n<70;n++){let t=document.createElement("div");t.className="conf",t.style.cssText=`left:${Math.random()*100}vw;background:${ug[n%8]};--x:${(Math.random()-.5)*30}vw;--g:${Math.random()*1400-700}deg;animation-duration:${2.6+Math.random()*2.6}s;animation-delay:${Math.random()*.9}s`,t.addEventListener("animationend",()=>t.remove()),document.body.append(t)}}var ff=null;async function Ff(){try{(!ff||ff.released)&&(ff=await navigator.wakeLock?.request("screen"))}catch{}}async function $u(n){try{document.fullscreenElement||await document.documentElement.requestFullscreen({navigationUI:"hide"}),zi&&await screen.orientation?.lock?.("landscape")}catch{}!n&&Tt==="menu"&&Vs()}document.addEventListener("fullscreenchange",()=>{Tt==="menu"&&Zu()&&Vt(".ini")&&Vs()});function Nw(){yr(),Ff(),zi&&$u(1),ot=v0(Ut.names.map((n,t)=>n.trim()||"Jugador "+(t+1)),{mapas:Ut.maps,gasolina:Ut.fuel,modo:Ut.modo}),ot.circ=Ut.circ,ot.tema=Ut.tema,vg(),setTimeout(()=>{let n=lf().ac;n&&n!=="running"&&ai("\u{1F507} Pulsa una tecla del ordenador","#ffc21a",4500,"El navegador la pide una vez para dejar sonar el juego")},1500)}function vg(){M0(ot),Js(!1),Ir(),ot.modo==="azar"?Pf():Pw()}var Fw=()=>{if(ot.tema!=="todos")return ot.tema;let n=da.filter(t=>!(ot.vistos||[]).includes(t));return n.length||(ot.vistos=ot.vistos.slice(-1),n=da.filter(t=>!ot.vistos.includes(t))),n[Math.floor(Math.random()*n.length)]};async function Pf(n=Fw(),t=Math.floor(Math.random()*2**31)){let e=++An;Tt="obra",Ln(""),Js(!1),Ir(),Qe={fase:"busca",t:0},_a(!0),Vt("#obrat").textContent=`Mapa ${ot.n} de ${ot.mapas}`,Vt("#pieza").textContent="Buscando un trazado\u2026",Vt("#obrab").style.visibility="hidden",ke.snap=!1;let i=await A0(t,n);if(e!==An||!i||(zs=1,await Wu(260),e!==An)||!await Ba(i)||e!==An)return;ot.vistos=[...ot.vistos||[],i.tema],Ht.uObra.value=0,Ht.uSombraK.value=0;let s=i.plan.map(([r,a,o])=>[r,ie.pts[ie.bordes[a]].s,a+o<ie.bordes.length?ie.pts[ie.bordes[a+o]].s:ie.length]);await Wu(60),e===An&&(Qe={fase:"sube",i:-1,t:0,dur:0,a:0,b:0,s:0,tramos:s},ke.snap=!0,zs=0,Vt("#obrat").textContent=`Construyendo \xAB${i.nombre}\xBB`,Vt("#obrab").style.visibility="visible")}var Wu=n=>new Promise(t=>setTimeout(t,Mg?0:n)),Mg=!1;async function Pw(){let n=++An;Tt="obra",Ln(""),Js(!1),Ir(),Qe={fase:"busca",t:0};let t=(ot.circ+ot.n-1)%Gi.length;if(Re?.fijo!==t){_a(!0),Vt("#obrat").textContent=`Mapa ${ot.n} de ${ot.mapas}`,Vt("#pieza").textContent=Gi[t].nombre,Vt("#obrab").style.visibility="hidden";let e=await Yu(t);if(n!==An||(zs=1,await Wu(260),n!==An||!await Ba(e)||n!==An))return}Ht.uObra.value=1e9,Ht.uSombraK.value=1,_a(!1),Qe={fase:"paseo",t:0,s:60},ke.snap=!0,zs=0,yg()}function Uw(n){let t=Qe;if(t.t+=n,t.fase==="sube"){for(;t.t>=t.dur;){if(t.t-=t.dur,++t.i>=t.tramos.length){t.fase="remata",t.t=0,ef();break}let[e,i,s]=t.tramos[t.i];t.a=i,t.b=s,t.dur=.32+(s-i)/430,Ju(Vt("#pieza"),Dd[e]||e),tf(t.i)}if(t.fase==="sube"){let e=t.t/t.dur,i=1-(1-e)*(1-e);t.s=t.a+(t.b-t.a)*i,Ht.uObra.value=t.s+40,Vt("#obrab i").style.transform=`scaleX(${(t.s/ie.length).toFixed(3)})`}}else t.fase==="remata"?(Ht.uObra.value=ie.length+40+t.t*160,Ht.uSombraK.value=Wi((t.t-.15)/.8,0,1),t.t>.95&&(Ht.uObra.value=1e9,Ht.uSombraK.value=1,t.fase="lista",t.t=0,_a(!1),yg(!0))):t.fase==="paseo"&&(t.s=60+t.t*95%Math.max(200,ie.length-160))}function Ow(){Qe?.fase==="sube"&&(Qe.i=Qe.tramos.length-1,Qe.t=Qe.dur)}function yg(n){let t=[...new Set((Re.plan||[]).map(e=>e[0]))].filter(e=>/looping|gran|salto|bol|cresta|baches|eses|horquilla/.test(e)).slice(0,5).map(e=>Dd[e]).join(" \xB7 ");Ln(`<p class="sub">Mapa ${ot.n} de ${ot.mapas} \xB7 ${ma[Re.tema].nombre}</p><h2>${$e(Re.nombre)}</h2><p>${Math.round(ie.meta-ie.s0)} m${t?" \xB7 "+t:""}</p><div class="med">${Re.oro.map(([e,i])=>`<span>${e} ${oi(i)}</span>`).join("")}</div>${on?`<p class="sub">R\xE9cord: ${oi(on.t)} de ${$e(on.name)}</p>`:""}${n?"<h3>\xBFOs gusta?</h3>":""}${Ue("turno","\u25B6 A CORRER",1)}${n?Ue("otro","\u{1F3B2} Otro mapa"):""}`,"lado")}function Yo(){ht=dr(ie),Qu=[],Uu=0,ks=0,zu=[],hs=null,kf=0,Ea()}var wg=()=>wi.viste(qu(Ko().num),Ko().num);function jo(){let n=ot.m.cur,t=du(ot);if(Sn=null,t<0)return Hw();if(Gf(),t===n&&ot.m.j[t].salidas)return Yo(),wg(),Of(1.2);Uf()}function Uf(){Tt="ready",_a(!1),Ht.uObra.value=1e9,Ht.uSombraK.value=1,Yo(),wg(),Js(!1),Ir();let n=Ko(),t=fs(),e=qo(),i=ot.jug.length===1;Vt("#quien").style.setProperty("--jug",bi(n.num)),Ln(`<p class="sub">${i?"Al volante":"Pasa el mando a"}</p><h2 style="color:${bi(n.num)}">${$e(n.nombre)}</h2><p>\u26FD ${t.salidas?"Te quedan":"Tienes"} <b>${Math.ceil(t.fuel)} s</b> de gasolina</p><p>A batir: <b>${oi(e.t)}</b> de ${$e(e.nombre)}</p>${ot.n===1&&!t.salidas?`<p class="mini">${pe.visto?cs()?"RT acelera \xB7 LT frena \xB7 B reinicia la vuelta":"R2 acelera \xB7 L2 frena \xB7 \u25CB reinicia la vuelta":zi?"El gas va solo \xB7 FRENO frena \xB7 \u21BA reinicia la vuelta":"\u2191 acelera \xB7 \u2193 frena \xB7 R reinicia la vuelta"}</p>`:""}${Ue("go",(pe.visto?cs()?"A ":"\u2715 ":"")+"SALIR",1)}`,"lado")}function Of(n=2.4){yr(),y0(ot),Tt="count",Ho=n,sn=!1,Ln(""),Js(!0),Ir(),Tf=9,Jw(),n>2&&(Ju(Vt("#count"),"3"),nn(440,.16))}var Cg=n=>n.fuel<Re.casa.t*.8;function Hf(){if(Tt==="result"&&Sn){Sn.sigue&&jo();return}if(!(Tt!=="run"||fs().fuel<=0)){if(Cg(fs()))return Bf("corta");pg++,Yo(),Lu(),Of(1)}}function bg(){if(Tt!=="run"||ht.done)return;if(!hs)return Hf();let n=ht.t,t=ht.fell;wo(ie,ht,hs.s,hs.d,hs.v),ht.t=n,ht.fell=t,ht.sTot=hs.s,ht.seguro={s:hs.s,v:hs.v},Ea(),Lu()}function Bf(n){let t=Ko(),e=fs();wr(null),Sn={t:0,como:n};let i;if(Vt("#parcial").className="",n==="vuelta"){let s=Math.round(ht.t*100)/100,r=qo(),a=Re.oro.findIndex(m=>s<=m[1]),o=e.best==null?9:Re.oro.findIndex(m=>e.best<=m[1]),l=w0(ot,s,zu),c=Cg(e)?Math.ceil(e.fuel):0;c&&(e.fuel=0),l.lider&&(ot.m.ghost=Qu);let u="",d="#fff",h=oi(s);if(ht.t=s,on&&s<on.t&&(u="\u{1F3C6} \xA1R\xE9cord del circuito!",d="#ffd35a"),Re.fijo!==void 0&&(!on||s<on.t)&&(on||(u="\u{1F3C6} Primer r\xE9cord del circuito"),on={t:s,name:t.nombre,ghost:Qu,cp:zu},ba(Re.firma,on)),l.lider){d="#8cff2e",h=(ot.jug.length>1?"\u{1F451} ":"")+h;let m=ot.jug.length>1?"Vas primero":"Tu mejor vuelta";u=u||(l.ref!=null?`${m}: ${cg(l.dif)}`:m)}else l.dif!=null&&(d="#ff6b5e",u=`Te faltan ${l.dif===0?"0.01":l.dif.toFixed(2)} s para ganar a ${ot.jug[ot.m.lider].nombre}`,ot.jug.length===1&&(u=`A ${l.dif.toFixed(2)} s de tu mejor vuelta`));a>=0&&(o<0||a<o)&&(u+=` \xB7 ${Re.oro[a][0]} ${["Diamante","Oro","Plata","Bronce"][a]}`),c&&!l.lider&&(u+=` \xB7 \u26FD Con ${c} s no da para otra`),ai(h,d,2600,u),l.lider?Fo():sf(),Go=.35,Sn.x=l}else{let s=Math.ceil(e.fuel);C0(ot),ai(n==="corta"?`\u26FD ${s} s no dan para otra vuelta`:"\u26FD Sin gasolina","#ff6b5e",2300,e.best!=null?"Tu mejor: "+oi(e.best):"La vuelta a medias no cuenta"),nn(160,.6,"sawtooth",.25)}Tt="result";{let s=structuredClone(ot.m);i=du({jug:ot.jug,m:s})}Sn.sigue=i===ot.m.cur,Sn.dura=Sn.sigue?2.3:2.7,Bg(),th(1)}function Hw(){let n=b0(ot,Re.oro[1][1]),t=n[0];Tt="podio",Js(!1),Ir(),Gf(1),Yo();let e=ot.m.j[t].best!=null,i=ot.jug.length===1;e&&(wi.viste(qu(ot.jug[t].num),ot.jug[t].num),Fo());let s=r=>r==null?"":Re.oro.find(a=>r<=a[1])?.[0]||"";Ln(`<p class="sub">Mapa ${ot.n} de ${ot.mapas} \xB7 ${$e(Re.nombre)}</p><h2 style="color:${e?bi(ot.jug[t].num):"#fff"}">${e?(i?"":"\u{1F3C1} ")+$e(ot.jug[t].nombre):"Nadie ha acabado"}</h2><table>${n.map((r,a)=>{let o=ot.jug[r],l=ot.m.j[r];return`<tr><td>${a+1}</td><td style="color:${bi(o.num)}">${$e(o.nombre)}</td><td>${oi(l.best)} ${s(l.best)}</td>${i?"":`<td>+${o.ult}</td><td><b>${o.puntos}</b></td>`}</tr>`}).join("")}</table>${Ue(fu(ot)?"sigmapa":"final",fu(ot)?"Siguiente mapa \u25B6":i?"Terminar \u25B6":"Ver el podio \u25B6",1)}`,"lado")}function Gw(){let n=_0(ot),t=n.map(r=>ot.jug[r]),e=t.length===1;Tt="final",Js(!1),Ir();try{localStorage.removeItem("ca.partida")}catch{}Yo();let i=t[0];i.puntos&&(wi.viste(qu(i.num),i.num),Fo(),Lw());let s=(r,a)=>t[r]?`<div><b>${$e(t[r].nombre)}</b><i style="--c:${bi(t[r].num)};height:${a}%">${r+1}</i></div>`:"<div></div>";Ln(`<p class="sub">Final \xB7 ${ot.mapas} ${ot.mapas===1?"mapa":"mapas"}</p><h2 style="color:${bi(i.num)}">${i.puntos?(e?"":"\u{1F3C6} ")+$e(i.nombre):"Sin ganador"}</h2>${e?"":`<div class="podio">${s(1,58)}${s(0,78)}${s(2,42)}</div>`}<table>${t.map((r,a)=>`<tr><td>${a+1}</td><td style="color:${bi(r.num)}">${$e(r.nombre)}</td><td>${r.victorias} ${r.victorias===1?"mapa":"mapas"}</td><td><b>${r.puntos}</b> puntos</td></tr>`).join("")}</table>${Ue("start","Revancha",1)}${Ue("menu","Men\xFA")}`,"lado","menu")}function Gf(n){if(!ot?.m||n&&!fu(ot))return;let{casa:t,oro:e,firma:i,...s}=Re,r={v:1,fis:$t.ver,cuando:Date.now(),P:ot,mapa:{...s,casa:{t:t.t,cp:t.cp,f:t.f,k:t.k}}};ba("ca.partida",r)||ba("ca.partida",{...r,P:{...ot,m:{...ot.m,ghost:null}}})}async function kw(){let n=Ag();if(!n)return Vs();yr(),Ff(),zi&&$u(1);let t=++An;ot=n.P,Ln(""),Tt="obra",Qe={fase:"busca",t:0},zs=1;let e=n.mapa;e.casa=await Fd(e.layout,e.y0),t===An&&(await Wu(200),!(!await Ba(e)||t!==An)&&(zs=0,ot.m.cur>=0&&ot.m.j[ot.m.cur].fuel>0&&ot.m.cur!==ot.m.lider||ot.jug.length===1&&ot.m.j[0].fuel>0?Uf():jo()))}function Ku(){if(sn||Tt!=="run"&&Tt!=="count")return;sn=!0,wr(null);let n=(t,e,i)=>Ue(t,e+(i&&pe.visto?` <small>${i}</small>`:""));Ln(`<h2>Pausa</h2>${Ue("resume","Seguir",1)}${n("retry","Reiniciar vuelta",cs()?"B":"\u25CB")}${n("control","Volver al \xFAltimo control",cs()?"Y":"\u25B3")}${ot.jug.length>1?Ue("pasa","Pasar el mando sin gastar m\xE1s"):""}<div class="dosb">${Ue("camara","\u{1F4F7} C\xE1mara")}${Ue("mute","\u{1F50A} Sonido")}${Ue("musica","\u{1F3B5} M\xFAsica")}</div>${Ue("ayuda","\u{1F3AE} Mando y reglas")}${Ue("menu","Salir al men\xFA")}`,"lado","resume")}function Vo(){sn=!1,Ln(""),Qo=0}function Qw(){sn=!1;let n=ot.m.cur,t=du(ot);if(t===n||t<0)return ot.m.cur=n,ot.m.listo=!1,ai("No hay a qui\xE9n pas\xE1rselo"),Vo();Gf(),Uf()}function Er(n){yr(),n!=="ayuda"&&n!=="camara"&&$d(),{start:Nw,sigue:kw,nombres:Iw,ayuda:xg,prueba:Rw,menu:Vs,final:Gw,turno:jo,go:()=>Of(2.4),otro:()=>{ot.vistos?.pop(),Pf()},sigmapa:vg,resume:Vo,retry:()=>{Vo(),Tt==="run"&&Hf()},control:()=>{Vo(),bg()},pasa:Qw,pantalla:()=>$u(),volver:()=>{sn?(sn=!1,Ku()):Vs()},camara:()=>{ke.modo^=1,ai(ke.modo?"C\xE1mara en el cap\xF3":"C\xE1mara de detr\xE1s","#fff",900)},mute:()=>ai(of()?"Sonido apagado":"Sonido encendido"),musica:()=>{Ut.music=!Ut.music,Rf(),rf(Ut.music),ai(Ut.music?"M\xFAsica encendida":"M\xFAsica apagada")}}[n]?.()}Vt("#over").addEventListener("click",n=>{let t=n.target.closest("[data-f]");if(t){Sf(t.dataset.f,+(n.target.closest("[data-d]")?.dataset.d||1));return}let e=n.target.closest("[data-a]");e&&Er(e.dataset.a)});Vt("#over").addEventListener("input",n=>{n.target.dataset.i!=null&&(Ut.names[+n.target.dataset.i]=n.target.value,Rf())});function _g(n){if(n==="sinmando"){Tt==="menu"&&Vs();return}if(n==="conectado"){ai("\u{1F3AE} Mando conectado","#8cff2e"),zo=!0,Ou();return}if(n==="desconectado")return ai("\u{1F3AE} Mando desconectado","#ffc21a"),Ku();if(n==="mudo")return Er("mute");if(n==="pantalla")return $u();if(Zu()){if(ju){(n==="escape"||n==="enter")&&Er("ayuda");return}let t=Lf(),e=t[Br];if(/^(arriba|abajo|izq|der)$/.test(n))return zo=!0,/izq|der/.test(n)&&e?.dataset.f?Sf(e.dataset.f,n==="der"?1:-1):(Br+=/arriba|izq/.test(n)?-1:1,Du()),Ou();if(/^(ok|enter|espacio)$/.test(n)){let i=zo||n==="ok"?e:t.find(s=>s.classList.contains("big"));return i?i.dataset.f?(Sf(i.dataset.f,1),Ou()):Er(i.dataset.a):void 0}if(/^(o|escape|borra)$/.test(n)){_f&&Er(_f);return}n==="pausa"&&(sn?Vo():t.find(i=>i.classList.contains("big"))?.click());return}if(Tt==="obra"){/^(ok|enter|espacio|o)$/.test(n)&&Ow();return}if(Tt==="result"){Sn.t>.55&&/^(ok|enter|espacio|o|reinicia|borra)$/.test(n)&&jo();return}/^(o|reinicia|borra)$/.test(n)?Hf():/^(control|enter)$/.test(n)?bg():/^(pausa|escape)$/.test(n)?Ku():n==="camara"&&Er("camara")}z0(Vt("#vol"),Vt("#pomo"),Vt("#tb"),()=>yr());Vt("#tx").addEventListener("click",()=>Vd("reinicia"));Vt("#tp").addEventListener("click",()=>Vd("pausa"));document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("visibilitychange",()=>{document.hidden?Ku():ot&&Ff()});async function Sg(){if(!(!ku||!/^https?:$/.test(location.protocol)||Tt!=="menu"))try{let n=(await(await fetch("version.json?"+Date.now(),{cache:"no-store"})).json()).juego;if(!/^[0-9a-f]{8}$/.test(n)||n===ku||sessionStorage.getItem("ca.ver")===n||Tt!=="menu")return;sessionStorage.setItem("ca.ver",n);let t=new URL(location.href);t.searchParams.set("v",n),location.replace(t)}catch{}}setTimeout(Sg,1500);setInterval(Sg,6e4);var Xo=!1,Qs=0,kf=0,Hu=0,pf=!1,mf=1,gf=0,Af=0,xf=0,Tr={steer:0,gas:1,brake:0};var Tf=0,gn={hit:0,lado:0,cae:0},vf={steer:0,gas:0,brake:.35,digital:!1};function Mf(n,t){let e=ht.fell;ht.recoloca=0,hu(ie,ht,n,t),ht.hit>gn.hit&&(gn.hit=ht.hit,gn.lado=ht.raspaLado),ht.landed>gn.cae&&(gn.cae=ht.landed),(ht.fell!==e||ht.recoloca)&&(Ea(),Tt==="run"&&ht.fell!==e&&Ji(900,.3,.25,200))}function zw(n){if(Tt==="count"){let t=Math.ceil(Ho/.8);Ho-=n;let e=Math.ceil(Ho/.8);Ho<=0?(Tt="run",Ju(Vt("#count"),""),nn(880,.45),ai("\xA1YA!","#8cff2e",550)):e!==t&&e>0&&(Ju(Vt("#count"),e),nn(440,.16))}else if(Tt==="run"){let t=fs();if(Xo&&(Tr=ha(ie,ht,Cf)),Mf(Xo?Tr:Ci,n),t.fuel-=n,Uu+=n,Uu>=1/30){Uu-=1/30;let e=ht.p,i=ht.q,s=Math.round;Qu.push([s(e[0]*100)/100,s(e[1]*100)/100,s(e[2]*100)/100,s(i[0]*1e3)/1e3,s(i[1]*1e3)/1e3,s(i[2]*1e3)/1e3,s(i[3]*1e3)/1e3])}if(ks<ie.cps.length&&ht.sTot>=ie.cps[ks]){let e=qo(),i=Math.round(ht.t*100)/100,s=e.cp&&e.cp.length===ie.cps.length?e.cp[ks]:null,r=s==null?null:i-s;r!=null&&(kf=r),zu.push(i),hs={s:ie.cps[ks],d:Wi(ht.d,-6,6),v:Math.max(18,ht.vel)},Ef("CONTROL "+(ks+1),r==null?oi(i):cg(r),r==null?"#fff":r<=0?"#8cff2e":"#ff6b5e"),nf(ks,r==null||r<=0),ks++}ht.done?(t.fuel<=0&&(t.fuel=0),Bf("vuelta")):t.fuel<=0&&(t.fuel=0,Bf("seca"))}else if(Tt==="result"){if(ht.vel>.5){ht.done=!1;let t=ht.t,e=ht.sTot;ht.sTot=0;let i=ha(ie,ht);vf.steer=i.steer,vf.brake=ht.vel>14?.35:0,Mf(vf,n),ht.t=t,ht.sTot=e}}else Tt==="menu"&&(Tr=ha(ie,ht,Cf),Mf(Tr,n),ht.done&&(ht=dr(ie),Ea()))}function Eg(n){if(!(sn||!ie)){if(Tt==="obra"&&Uw(n),Tt==="result"&&(Sn.t+=n,Sn.t>Sn.dura))return jo();if(/run|count|result|menu/.test(Tt)){for(Gu+=n;Gu>=Ds;)Wo.p.copy(Ca.p),Wo.q.copy(Ca.q),zw(Ds),bf(Ca),Gu-=Ds;Vw(n)}}}var Cr=new H,Uo=new H,yf=new H,br=new H,wf=[0,0,0,0],sg=0;function Fu(n,t){if(Tt==="run"&&(J0(n,t),zi&&n>.3&&ri-sg>.12)){sg=ri;try{navigator.vibrate?.(Math.min(60,t*n*.4))}catch{}}}function Vw(n){if(gf-=n,Af-=n,xf-=n,Cr.fromArray(ht.n),Uo.fromArray(ht.v),gn.hit>2?(ke.sacude(Math.min(1.2,gn.hit/22)),gf<=0&&(qd(Math.min(1,gn.hit/25)),gf=.18,Fu(Math.min(1,gn.hit/18),90+gn.hit*6)),ds.chispa(br.fromArray(Id(ht,-gn.lado*1.05,-.05,1.8)),Cr,Uo,Math.min(3,gn.hit/6))):ht.raspa>.8&&ht.vel>15&&xf<=0&&(xf=.03,ds.chispa(br.fromArray(Id(ht,-ht.raspaLado*1.05,-.1+Math.random()*.3,Math.random()*3.6-1.8)),Cr,Uo,.5),Fu(.22,40)),gn.cae>4){let a=Math.min(1,gn.cae/24);if(ke.sacude(a*.9),Yd(a),Fu(a,160),a>.3)for(let o=0;o<4;o++)ds.golpe(br.fromArray(Td(ht,o)),Cr,Uo,a)}gn.hit=gn.cae=0,ht.boostT>0&&!pf&&(Zd(),Fu(.35,260)),pf=ht.boostT>0,Qs=pf?1:Math.max(0,Qs-n*2.2),ht.marcha!==mf&&(ht.marcha>mf&&ht.gas>.5&&(Hu=1,jd()),mf=ht.marcha),Hu=Math.max(0,Hu-n*7);let t=Wi((ht.dr-.15)*1.2,0,1)*Wi(ht.vel/25,0,1),e=ht.gas>.6&&ht.vel<9&&Tt==="run"?1-ht.vel/9:0,i=ht.brake>.1&&ht.vel>8?.5:0,s=0;for(let a=0;a<4;a++)wf[a]=ht.toca[a]?Math.max(ht.e.desl[a]?Math.max(t*(a<2?.6:1),i,.16):0,a>1?e*.8:0):0,s=Math.max(s,wf[a]);ht.chirria=ht.air?0:s*1.15;let r=Af<=0;s>.05&&yf.fromArray(ht.l);for(let a=0;a<4;a++){let o=wf[a];if(o<.05){ds.marca(a,br,Cr,yf,0,0);continue}br.fromArray(Td(ht,a)),ds.marca(a,br,Cr,yf,o,a<2?.13:.16),r&&o>.22&&ds.humo(br,Uo,Cr,Math.min(1,o*1.1))}r&&(Af=1/48)}var _r={comp:null,delta:0,vel:0,brake:0,boost:0,dr:0},Sr={vel:0,turbo:0,velo:0,golpe:0,t:0,coche:null};function Jo(n,t){if(!ie)return;ri+=n,hf+=Wi(zs-hf,-n*4.2,n*4.2),Go=Math.max(0,Go-n*1.6);let e=Tt==="run"||Tt==="menu",i=Tt==="obra";Po.lerpVectors(Wo.p,Ca.p,t),Nu.slerpQuaternions(Wo.q,Ca.q,t),wi.root.position.copy(Po),wi.root.quaternion.copy(Nu),i?(Qe.fase==="sube"||Qe.fase==="remata"?ke.obra(n,ie,Math.min(Qe.s,ie.length-60),ri):Qe.fase==="paseo"?ke.dron(n,ie,Qe.s,ri,{alto:24,atras:70}):ke.general(n,fg,ri),ke.lado(Zu()&&innerWidth>innerHeight?.55:0)):/ready|podio|final/.test(Tt)?(ke.escaparate(n,Po,Nu,ht,ri),ke.lado(1)):(ke.carrera(n,Po,Nu,ht,ie,Qs),ke.lado(Tt==="menu"?.75:0));let s=!i&&!(ke.modo===1&&/run|count|result/.test(Tt));wi.root.visible=s,wi.detalle(/ready|podio|final/.test(Tt)),Ht.uNorte.value.fromArray(ht.q2.n),s&&(_r.comp=ht.comp,_r.delta=Tt==="ready"?Math.sin(ri*.8)*.35:ht.delta,_r.vel=e||Tt==="result"?ht.vel:0,_r.brake=Tt==="menu"?Tr.brake:Tt==="result"?.4:Tt==="run"?Xo?Tr.brake:Ci.brake:0,_r.boost=Math.max(Qs,Hu*.45),_r.dr=ht.dr,wi.mueve(_r,n,ri));let r=Tt==="run"?qo():null,a=r?.ghost,o=Math.floor(ht.t*30);if(yi.root.visible=!!a&&o<a.length,yi.root.visible){let c=a[o],u=a[Math.min(a.length-1,o+1)],d=ht.t*30-o;yi.root.position.set(uf(c[0],u[0],d),uf(c[1],u[1],d),uf(c[2],u[2],d)),yi.root.quaternion.set(c[3],c[4],c[5],c[6]).slerp(Sw.set(u[3],u[4],u[5],u[6]),d),yi.mat.uniforms.a.value=Wi((yi.root.position.distanceTo(Po)-2)/7,.1,1),yi.col!==r.color&&yi.color(yi.col=r.color)}ds.paso(sn?0:n,se.h);let l=ht.vel/91;Sr.vel=e?Math.max(0,l-.42)*.95+Qs*.45:0,Sr.turbo=e?Qs:0,Sr.velo=hf,Sr.golpe=Go*Go,Sr.t=ri,Sr.coche=s?wi.root:null,s||(Ht.uCocheN.value=0),se.dibuja(ke.c,Sr)}var Sa={},Pu=(n,t)=>{Sa[n]!==t&&(Sa[n]=t,Vt(n).textContent=t)},rg=(n,t)=>{let e=n+"~";Sa[e]!==t&&(Sa[e]=t,Vt(n).style.transform=t)};function Jw(){let n=Ko(),t=qo();Vt("#hud").style.setProperty("--jug",bi(n.num)),Vt("#quien b").textContent=n.nombre,Vt("#mapa div").innerHTML=`<small>Mapa ${ot.n} de ${ot.mapas}</small>${$e(Re.nombre)}`,Vt("#rivalt div").innerHTML=`<small>A batir</small> ${oi(t.t)} <small>${$e(t.nombre)}</small>`;let e=fs().best,i=e==null?4:Re.oro.findIndex(r=>e<=r[1]),s=Re.oro.slice(0,i<0?4:i).slice(-2);Vt("#meds div").textContent=s.length?s.map(r=>r[0]+" "+oi(r[1])).join("  "):"\u{1F48E} \xA1Todas las medallas!",Bg(),th(1)}function Bg(){let n=bo(ot),t=ot.m.cur,e=n;if(n.length>8){let i=n.indexOf(t);e=n.slice(0,8),i>7&&(e=[...n.slice(0,7),t])}Vt("#tabla").innerHTML=ot.jug.length===1?`<div class="tf yo"><em>Tu mejor</em>${oi(fs().best)}</div>`:e.map(i=>{let s=ot.jug[i],r=ot.m.j[i];return`<div class="tf${i===t?" yo":""}${r.fuel<=0&&i!==ot.m.lider?" no":""}"><span>${r.best==null?"\xB7":n.indexOf(i)+1}</span><em style="color:${bi(s.num)}">${i===ot.m.lider?"\u{1F451} ":""}${$e(s.nombre)}</em>${oi(r.best)}<u><i data-g="${i}" style="transform:scaleX(${(r.fuel/ot.gasolina).toFixed(3)})"></i></u></div>`}).join("")}function th(n){if(!ot?.m||ot.m.cur<0||!/run|count|result/.test(Tt))return;let t=fs(),e=t.fuel/ot.gasolina;Pu("#time",oi(Tt==="count"?0:ht.t)),Pu("#kmh",String(Math.round(ht.vel*3.6))),Pu("#mar",Tt!=="count"&&ht.vel>2?ht.marcha+"\xAA":"N"),rg("#rpm i",`scaleX(${Wi(Tt==="count"?Ci.gas*.6:ht.rpm,.04,1).toFixed(2)})`),rg("#fuelbar",`scaleX(${e.toFixed(4)})`),Pu("#fuels",(t.fuel<10?t.fuel.toFixed(1):Math.ceil(t.fuel))+" s");let i=t.fuel<10?"low":e<.35?"med":"";if(Sa.dep!==i&&(Vt("#dep").className=Sa.dep=i),n||ri-Tf>.5){Tf=ri;let s=Vt(`[data-g="${ot.m.cur}"]`);s&&(s.style.transform=`scaleX(${e.toFixed(3)})`)}}function Tg(){Tt==="run"&&!sn?wr({v:ht.vel,gas:Xo?Tr.gas:Ci.gas,marcha:ht.marcha,aire:ht.air,chirria:ht.chirria||0,raspa:ht.raspa,cambio:ht.cambio,turbo:ht.boostT,rpm:ht.rpm}):Tt==="count"&&!sn?wr({v:0,gas:Ci.gas,marcha:1,aire:!1,chirria:0,raspa:0,parado:!0}):wr(null),Gs.state=Tt,Gs.paused=sn,Gs.v=Tt==="run"?ht.vel:0,Gs.turbo=Qs,Gs.on=Ut.music,Gs.obra=Qe&&Tt==="obra"?Qe.fase==="sube"?Qe.s/ie.length:Qe.fase==="busca"?0:1:0,Gs.delante=Tt==="result"?!!Sn?.x?.lider:kf<=0,af(Gs)}var Gs={},Qo=0,Gu=0,Ig=!1,ag=0,Ww=/[?&]diag/.test(location.search),og=0;function Rg(n){requestAnimationFrame(Rg),Dg++;let t=performance.now();if(Ig){Qo=n;return}let e=Qo?(n-Qo)/1e3:1/60;Qo=n;let i=V0(Math.min(.1,e));Ci.steer=pe.steer,Ci.gas=pe.gas,Ci.brake=pe.brake,Ci.digital=pe.digital;for(let r=0;r<i.length;r++)_g(i[r]);if(ju&&Dw(Math.min(.1,e)),!ie)return;let s=wa.suaviza(e);if(Ut.quality==="auto"&&!document.hidden&&e<.25){let r=wa.vigila(e,se,Tt!=="run"),a=/run|count/.test(Tt);r===2?(se.calidad(hg(),a),ba("ca.cal",se.nivel)):r&&se.nivel+r>=0&&se.nivel+r<=3&&(r<0||!lg)&&(r>0&&(lg=!0),se.escala=1,se.calidad(se.nivel+r,a),ba("ca.cal",se.nivel)),a||se.alDia()}if(Eg(s),Tt==="run"&&!sn){let r=fs().fuel;r<10&&(ag-=s)<=0&&(nn(990,.08,"square",.1),ag=Math.max(.25,r/10))}Tg(),th(),Jo(sn?0:s,sn?1:Gu/Ds),If=performance.now()-t,Ww&&(og+=e)>.5&&(og=0,Vt("#diag").textContent=`${wa.fps.toFixed(0)} fps \xB7 refresco ${(1/wa.T).toFixed(0)} Hz \xB7 gr\xE1fica ${se.gpu?se.gpu.toFixed(1)+" ms":"sin medir"} \xB7 procesador ${If.toFixed(1)} ms
calidad ${se.nivel} \xB7 nitidez ${se.escala.toFixed(2)} \xB7 ${se.w}\xD7${se.h}
${se.r.info.render.calls} dibujos \xB7 ${(se.r.info.render.triangles/1e3).toFixed(0)}k tri\xE1ngulos
${Oo.slice(0,70)}`)}var lg=!1,Dg=0,If=0;async function Kw(){Df();let n=await Yu(Ut.modo==="fijos"?Ut.circ:Math.floor(Math.random()*Gi.length));await Ba(n),zs=0,Vs(),requestAnimationFrame(Rg)}window.__ca={get state(){return Tt},get P(){return ot},get car(){return ht},get tr(){return ie},get mapa(){return Re},get record(){return on},get nivel(){return se.nivel},get obra(){return Qe},get fin(){return Sn},get reinicios(){return pg},get cuadros(){return Dg},get cpu(){return If},get paused(){return sn},action:Er,suceso:_g,cfg:Ut,inp:Ci,ent:pe,scene:se.es,cam:ke,renderer:se.r,M:se,U:Ht,A:cf,ritmo:wa,menu:Vs,stop(n=!0){Ig=n},auto(n){Xo=n},quality(n){Ut.quality=n,Df()},manda(n){Object.assign(Ci,n)},prisa(n=!0){Mg=n},async mapaFijo(n){An++;let t=await Yu(n);return await Ba(t),Tt==="menu"&&Nf(),t.nombre},async azar(n,t){return await Pf(n,t),Re.nombre},dibuja:()=>Jo(1/60,1),run(n,t=!0){let e=Math.max(1,Math.round(n*60));for(let i=0;i<e;i++)if(Mr.t+=1/60,Eg(1/60),Tg(),e-i<150){let s=se.dibuja;se.dibuja=()=>{},Jo(1/60,1),se.dibuja=s}th(1),t&&Jo(1/60,1)}};Kw().catch(n=>{let t=Vt("#over .sub");throw t&&(t.textContent="El juego no ha podido arrancar ("+(n?.message||"error")+"). Recarga la p\xE1gina."),n});})();
