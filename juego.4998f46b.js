(()=>{var Sg=Object.defineProperty;var Eg=(n,t)=>{for(var e in t)Sg(n,e,{get:t[e],enumerable:!0})};var Cp=0,yh=1,_p=2;var Zs=1,bp=2,Kr=3,Bi=0,$e=1,We=2,$s=0,Ms=1,ui=2,wh=3,Ch=4,Sp=5;var tr=100,Ep=101,Bp=102,Tp=103,Ip=104,Rp=200,Dp=201,Lp=202,Np=203,_h=204,bh=205,Fp=206,Pp=207,Up=208,Op=209,Hp=210,Gp=211,kp=212,Qp=213,zp=214,xl=0,vl=1,Ml=2,ds=3,yl=4,wl=5,Cl=6,_l=7,Sh=0,Vp=1,Jp=2,Kn=0,Eh=1,Bh=2,Th=3,Ih=4,Rh=5,Dh=6,Lh=7;var Nh=300,ji=301,ys=302,Wa=303,Ka=304,Hr=1e3,wi=1001,bl=1002,Be=1003,Zl=1004;var Fh=1005;var Ne=1006,Wp=1007;var Zi=1008;var Sn=1009,Ph=1010,Uh=1011,Xr=1012,$l=1013,hi=1014,Nn=1015,Mn=1016,tc=1017,ec=1018,er=1020,Oh=35902,Xa=35899,Hh=1021,qa=1022,Fn=1023,_i=1026,Ti=1027,nc=1028,ic=1029,ws=1030,sc=1031;var rc=1033,Ya=33776,ja=33777,Za=33778,$a=33779,ac=35840,oc=35841,lc=35842,cc=35843,uc=36196,hc=37492,dc=37496,fc=37488,pc=37489,to=37490,mc=37491,gc=37808,Ac=37809,xc=37810,vc=37811,Mc=37812,yc=37813,wc=37814,Cc=37815,_c=37816,bc=37817,Sc=37818,Ec=37819,Bc=37820,Tc=37821,Ic=36492,Rc=36494,Dc=36495,Lc=36283,Nc=36284,eo=36285,Fc=36286;var Ba=2300,Sl=2301,gl=2302,fh=2303,ph=2400,mh=2401,gh=2402;var Kp=3200;var Gh=0,Xp=1,$i="",nn="srgb",Ta="srgb-linear",Ia="linear",de="srgb";var Al=7680;var qp=519,Yp=512,jp=513,Zp=514,kh=515,$p=516,tm=517,Qh=518,zh=519,Vh=35044,qr=35048;var Jh="300 es",Vn=2e3,Gr=2001;function Bg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Tg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tg.Float16Array=Float16Array);function Ig(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function em(){let n=Ra("canvas");return n.style.display="block",n}var Qf={},kr=null;function Da(...n){let t="THREE."+n.shift();kr?kr("log",t,...n):console.log(t,...n)}function nm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=nm(n);let t="THREE."+n.shift();if(kr)kr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Qt(...n){n=nm(n);let t="THREE."+n.shift();if(kr)kr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ci(...n){let t=n.join(" ");t in Qf||(Qf[t]=!0,Ht(...n))}function im(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var sm={[xl]:xl,[Ml]:Cl,[yl]:yl,[ds]:wl,[vl]:vl,[Cl]:Ml,[_l]:_l,[wl]:ds},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qu=Math.PI/180,El=180/Math.PI;function nr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Rg(n,t){return(n%t+t)%t}function zu(n,t,e){return(1-e)*n+e*t}function Pc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Uc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function am(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],m=r[a+1],A=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==m||u!==A){let p=l*h+c*m+u*A+d*x;p<0&&(h=-h,m=-m,A=-A,x=-x,p=-p);let f=1-o;if(p<.9995){let _=Math.acos(p),b=Math.sin(_);f=Math.sin(f*_)/b,o=Math.sin(o*_)/b,l=l*f+h*o,c=c*f+m*o,u=u*f+A*o,d=d*f+x*o}else{l=l*f+h*o,c=c*f+m*o,u=u*f+A*o,d=d*f+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],m=r[a+2],A=r[a+3];return t[e]=o*A+u*d+l*m-c*h,t[e+1]=l*A+u*h+c*d-o*m,t[e+2]=c*A+u*m+o*h-l*d,t[e+3]=u*A-o*d-l*h-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),m=l(s/2),A=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*m*A,this._y=c*m*d-h*u*A,this._z=c*u*A+h*m*d,this._w=c*u*d-h*m*A;break;case"YXZ":this._x=h*u*d+c*m*A,this._y=c*m*d-h*u*A,this._z=c*u*A-h*m*d,this._w=c*u*d+h*m*A;break;case"ZXY":this._x=h*u*d-c*m*A,this._y=c*m*d+h*u*A,this._z=c*u*A+h*m*d,this._w=c*u*d-h*m*A;break;case"ZYX":this._x=h*u*d-c*m*A,this._y=c*m*d+h*u*A,this._z=c*u*A-h*m*d,this._w=c*u*d+h*m*A;break;case"YZX":this._x=h*u*d+c*m*A,this._y=c*m*d+h*u*A,this._z=c*u*A-h*m*d,this._w=c*u*d-h*m*A;break;case"XZY":this._x=h*u*d-c*m*A,this._y=c*m*d-h*u*A,this._z=c*u*A+h*m*d,this._w=c*u*d+h*m*A;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vu.copy(this).projectOnVector(t),this.sub(Vu)}reflect(t){return this.sub(Vu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vu=new Q,zf=new Je,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],m=i[5],A=i[8],x=s[0],p=s[3],f=s[6],_=s[1],b=s[4],M=s[7],S=s[2],y=s[5],g=s[8];return r[0]=a*x+o*_+l*S,r[3]=a*p+o*b+l*y,r[6]=a*f+o*M+l*g,r[1]=c*x+u*_+d*S,r[4]=c*p+u*b+d*y,r[7]=c*f+u*M+d*g,r[2]=h*x+m*_+A*S,r[5]=h*p+m*b+A*y,r[8]=h*f+m*M+A*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,m=c*r-a*l,A=e*d+i*h+s*m;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/A;return t[0]=d*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=m*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ju.makeScale(t,e)),this}rotate(t){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ju.makeRotation(-t)),this}translate(t,e){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ju.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ju=new Vt,Vf=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dg(){let n={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ta]:{primaries:t,whitePoint:i,transfer:Ia,toXYZ:Vf,fromXYZ:Jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:i,transfer:de,toXYZ:Vf,fromXYZ:Jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}var re=Dg();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_r===void 0&&(_r=Ra("canvas")),_r.width=t.width,_r.height=t.height;let s=_r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=_r}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ra("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wi(e[i]/255)*255):e[i]=Wi(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lg=0,Qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wu(s[a].image)):r.push(Wu(s[a]))}else r=Wu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Ng=0,Ku=new Q,xn=class n extends bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=wi,s=wi,r=Ne,a=Zi,o=Fn,l=Sn,c=n.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=nr(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ku).x}get height(){return this.source.getSize(Ku).y}get depth(){return this.source.getSize(Ku).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hr:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hr:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Nh;xn.DEFAULT_ANISOTROPY=1;var pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],A=l[9],x=l[2],p=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(A-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(A+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(m+1)/2,S=(f+1)/2,y=(u+h)/4,g=(d+x)/4,w=(A+p)/4;return b>M&&b>S?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=y/i,r=g/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=y/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=g/r,s=w/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-A)*(p-A)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(p-A)/_,this.y=(d-x)/_,this.z=(h-u)/_,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends bi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends Tl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},La=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,d,h,m,A,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,d,h,m,A,x,p)}set(t,e,i,s,r,a,o,l,c,u,d,h,m,A,x,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=m,f[7]=A,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/br.setFromMatrixColumn(t,0).length(),r=1/br.setFromMatrixColumn(t,1).length(),a=1/br.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,m=a*d,A=o*u,x=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=m+A*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=A+m*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,m=l*d,A=c*u,x=c*d;e[0]=h+x*o,e[4]=A*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-A,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,m=l*d,A=c*u,x=c*d;e[0]=h-x*o,e[4]=-a*d,e[8]=A+m*o,e[1]=m+A*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,m=a*d,A=o*u,x=o*d;e[0]=l*u,e[4]=A*c-m,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=m*c-A,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,m=a*c,A=o*l,x=o*c;e[0]=l*u,e[4]=x-h*d,e[8]=A*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*d+A,e[10]=h-x*d}else if(t.order==="XZY"){let h=a*l,m=a*c,A=o*l,x=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=a*u,e[9]=m*d-A,e[2]=A*d-m,e[6]=o*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fg,t,Pg)}lookAt(t,e,i){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ls.crossVectors(i,Rn),ls.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ls.crossVectors(i,Rn)),ls.normalize(),Go.crossVectors(Rn,ls),s[0]=ls.x,s[4]=Go.x,s[8]=Rn.x,s[1]=ls.y,s[5]=Go.y,s[9]=Rn.y,s[2]=ls.z,s[6]=Go.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],m=i[13],A=i[2],x=i[6],p=i[10],f=i[14],_=i[3],b=i[7],M=i[11],S=i[15],y=s[0],g=s[4],w=s[8],R=s[12],T=s[1],F=s[5],I=s[9],E=s[13],L=s[2],D=s[6],k=s[10],U=s[14],G=s[3],P=s[7],q=s[11],et=s[15];return r[0]=a*y+o*T+l*L+c*G,r[4]=a*g+o*F+l*D+c*P,r[8]=a*w+o*I+l*k+c*q,r[12]=a*R+o*E+l*U+c*et,r[1]=u*y+d*T+h*L+m*G,r[5]=u*g+d*F+h*D+m*P,r[9]=u*w+d*I+h*k+m*q,r[13]=u*R+d*E+h*U+m*et,r[2]=A*y+x*T+p*L+f*G,r[6]=A*g+x*F+p*D+f*P,r[10]=A*w+x*I+p*k+f*q,r[14]=A*R+x*E+p*U+f*et,r[3]=_*y+b*T+M*L+S*G,r[7]=_*g+b*F+M*D+S*P,r[11]=_*w+b*I+M*k+S*q,r[15]=_*R+b*E+M*U+S*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],m=t[14],A=t[3],x=t[7],p=t[11],f=t[15],_=l*m-c*h,b=o*m-c*d,M=o*h-l*d,S=a*m-c*u,y=a*h-l*u,g=a*d-o*u;return e*(x*_-p*b+f*M)-i*(A*_-p*S+f*y)+s*(A*b-x*S+f*g)-r*(A*M-x*y+p*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],m=t[11],A=t[12],x=t[13],p=t[14],f=t[15],_=e*o-i*a,b=e*l-s*a,M=e*c-r*a,S=i*l-s*o,y=i*c-r*o,g=s*c-r*l,w=u*x-d*A,R=u*p-h*A,T=u*f-m*A,F=d*p-h*x,I=d*f-m*x,E=h*f-m*p,L=_*E-b*I+M*F+S*T-y*R+g*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return t[0]=(o*E-l*I+c*F)*D,t[1]=(s*I-i*E-r*F)*D,t[2]=(x*g-p*y+f*S)*D,t[3]=(h*y-d*g-m*S)*D,t[4]=(l*T-a*E-c*R)*D,t[5]=(e*E-s*T+r*R)*D,t[6]=(p*M-A*g-f*b)*D,t[7]=(u*g-h*M+m*b)*D,t[8]=(a*I-o*T+c*w)*D,t[9]=(i*T-e*I-r*w)*D,t[10]=(A*y-x*M+f*_)*D,t[11]=(d*M-u*y-m*_)*D,t[12]=(o*R-a*F-l*w)*D,t[13]=(e*F-i*R+s*w)*D,t[14]=(x*b-A*S-p*_)*D,t[15]=(u*S-d*b+h*_)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,m=r*u,A=r*d,x=a*u,p=a*d,f=o*d,_=l*c,b=l*u,M=l*d,S=i.x,y=i.y,g=i.z;return s[0]=(1-(x+f))*S,s[1]=(m+M)*S,s[2]=(A-b)*S,s[3]=0,s[4]=(m-M)*y,s[5]=(1-(h+f))*y,s[6]=(p+_)*y,s[7]=0,s[8]=(A+b)*g,s[9]=(p-_)*g,s[10]=(1-(h+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),l=br.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let c=1/a,u=1/o,d=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,e.setFromRotationMatrix(ii),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Vn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),m=(i+s)/(i-s),A,x;if(l)A=r/(a-r),x=a*r/(a-r);else if(o===Vn)A=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Gr)A=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Vn,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),m=-(i+s)/(i-s),A,x;if(l)A=1/(a-r),x=a/(a-r);else if(o===Vn)A=-2/(a-r),x=-(a+r)/(a-r);else if(o===Gr)A=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=A,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},br=new Q,ii=new Yt,Fg=new Q(0,0,0),Pg=new Q(1,1,1),ls=new Q,Go=new Q,Rn=new Q,Wf=new Yt,Kf=new Je,Jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kf.setFromEuler(this),this.setFromQuaternion(Kf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ug=0,Xf=new Q,Sr=new Je,ki=new Yt,ko=new Q,ya=new Q,Og=new Q,Hg=new Je,qf=new Q(1,0,0),Yf=new Q(0,1,0),jf=new Q(0,0,1),Zf={type:"added"},Gg={type:"removed"},Er={type:"childadded",child:null},Xu={type:"childremoved",child:null},qu=!0,Yu=!0,vn=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Q,e=new Jn,i=new Je,s=new Q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Vt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=qu,this.matrixWorldAutoUpdate=Yu,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(qf,t)}rotateY(t){return this.rotateOnAxis(Yf,t)}rotateZ(t){return this.rotateOnAxis(jf,t)}translateOnAxis(t,e){return Xf.copy(t).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qf,t)}translateY(t){return this.translateOnAxis(Yf,t)}translateZ(t){return this.translateOnAxis(jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ko.copy(t):ko.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ya,ko,this.up):ki.lookAt(ko,ya,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(ki),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),Er.child=t,this.dispatchEvent(Er),Er.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gg),Xu.child=t,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zf),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,t,Og),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,Hg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),m=a(t.animations),A=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),A.length>0&&(i.nodes=A)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yu=t}};vn.DEFAULT_UP=new Q(0,1,0);var un=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kg={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),f=this._getHandJoint(c,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,A=.005;c.inputState.pinching&&h>m+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=m-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new un;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function ju(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=Rg(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ju(a,r,t+1/3),this.g=ju(a,r,t),this.b=ju(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let i=om[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return re.workingToColorSpace(cn.copy(this),t),Math.round(ae(cn.r*255,0,255))*65536+Math.round(ae(cn.g*255,0,255))*256+Math.round(ae(cn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(cn.copy(this),e);let i=cn.r,s=cn.g,r=cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=nn){re.workingToColorSpace(cn.copy(this),t);let e=cn.r,i=cn.g,s=cn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Vs),si.s===0&&(si.h=Vs.h),Vs.s===0&&(Vs.h=si.h);let i=zu(si.h,Vs.h,e),s=zu(si.s,Vs.s,e),r=zu(si.l,Vs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new bt;bt.NAMES=om;var Si=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new Q,Qi=new Q,Zu=new Q,zi=new Q,Br=new Q,Tr=new Q,$f=new Q,$u=new Q,th=new Q,eh=new Q,nh=new pe,ih=new pe,sh=new pe,Fa=class n{constructor(t=new Q,e=new Q,i=new Q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ri.subVectors(s,e),Qi.subVectors(i,e),Zu.subVectors(t,e);let a=ri.dot(ri),o=ri.dot(Qi),l=ri.dot(Zu),c=Qi.dot(Qi),u=Qi.dot(Zu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(c*l-o*u)*h,A=(a*u-o*l)*h;return r.set(1-m-A,A,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(t,e),ih.fromBufferAttribute(t,i),sh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nh,r.x),a.addScaledVector(ih,r.y),a.addScaledVector(sh,r.z),a}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),Qi.subVectors(t,e),ri.cross(Qi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),ri.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Br.subVectors(s,i),Tr.subVectors(r,i),$u.subVectors(t,i);let l=Br.dot($u),c=Tr.dot($u);if(l<=0&&c<=0)return e.copy(i);th.subVectors(t,s);let u=Br.dot(th),d=Tr.dot(th);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Br,a);eh.subVectors(t,r);let m=Br.dot(eh),A=Tr.dot(eh);if(A>=0&&m<=A)return e.copy(r);let x=m*c-l*A;if(x<=0&&c>=0&&A<=0)return o=c/(c-A),e.copy(i).addScaledVector(Tr,o);let p=u*A-m*d;if(p<=0&&d-u>=0&&m-A>=0)return $f.subVectors(r,s),o=(d-u)/(d-u+(m-A)),e.copy(s).addScaledVector($f,o);let f=1/(p+x+h);return a=x*f,o=h*f,e.copy(i).addScaledVector(Br,a).addScaledVector(Tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wa),zo.subVectors(this.max,wa),Ir.subVectors(t.a,wa),Rr.subVectors(t.b,wa),Dr.subVectors(t.c,wa),!rh(Qg,Ir,Rr,Dr,zo)))return!1;cs.subVectors(Rr,Ir),us.subVectors(Dr,Rr),Js.subVectors(Ir,Dr);let e=[0,-cs.z,cs.y,0,-us.z,us.y,0,-Js.z,Js.y,cs.z,0,-cs.x,us.z,0,-us.x,Js.z,0,-Js.x,-cs.y,cs.x,0,-us.y,us.x,0,-Js.y,Js.x,0];return rh(e,Ir,Rr,Dr,zo)?(Vo.crossVectors(cs,us),e=[Vo.x,Vo.y,Vo.z],rh(e,Ir,Rr,Dr,zo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],ai=new Q,Qo=new Ei,Ir=new Q,Rr=new Q,Dr=new Q,cs=new Q,us=new Q,Js=new Q,wa=new Q,zo=new Q,Vo=new Q,Ws=new Q,Qg=[1,0,0,0,1,0,0,0,1];function rh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ws.fromArray(n,r);let o=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),u=i.dot(Ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var He=new Q,Jo=new Xt,zg=0,le=class extends bi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vh,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?Uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Jo.fromBufferAttribute(this,e),Jo.applyMatrix3(t),this.setXY(e,Jo.x,Jo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.array)}};var Pa=class extends le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ua=class extends le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ve=class extends le{constructor(t,e,i){super(new Float32Array(t),e,i)}},Vg=new Ei,Ca=new Q,ah=new Q,bn=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Vg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ca.subVectors(t,this.center);let e=Ca.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ca,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ca.copy(t.center).add(ah)),this.expandByPoint(Ca.copy(t.center).sub(ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jg=0,zn=new Yt,oh=new vn,Lr=new Q,Dn=new Ei,_a=new Ei,Mi=new Q,Wo=new Q,Ko=new Q,Ce=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bg(t)?Ua:Pa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,i){return zn.makeTranslation(t,e,i),this.applyMatrix4(zn),this}scale(t,e,i){return zn.makeScale(t,e,i),this.applyMatrix4(zn),this}lookAt(t){return oh.lookAt(t),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wo.addVectors(this.boundingBox.min,Dn.min),Ko.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Wo),this.boundingBox.expandByPoint(Ko)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_a.setFromBufferAttribute(o),this.morphTargetsRelative?(Wo.addVectors(Dn.min,_a.min),Ko.addVectors(Dn.max,_a.max),Dn.expandByPoint(Wo),Dn.expandByPoint(Ko)):(Dn.expandByPoint(_a.min),Dn.expandByPoint(_a.max))}Dn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Mi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Mi.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(t,c),Mi.add(Lr)),s=Math.max(s,i.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new le(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new Q,l[R]=new Q;let u=new Q,d=new Q,h=new Q,m=new Xt,A=new Xt,x=new Xt,p=new Q,f=new Q;function _(R,T,F){c[R]=c[T]=c[F]=1,u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,T),h.fromBufferAttribute(i,F),m.fromBufferAttribute(r,R),A.fromBufferAttribute(r,T),x.fromBufferAttribute(r,F),d.sub(u),h.sub(u),A.sub(m),x.sub(m);let I=1/(A.x*x.y-x.x*A.y);isFinite(I)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(h,-A.y).multiplyScalar(I),f.copy(h).multiplyScalar(A.x).addScaledVector(d,-x.x).multiplyScalar(I),o[R].add(p),o[T].add(p),o[F].add(p),l[R].add(f),l[T].add(f),l[F].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,T=b.length;R<T;++R){let F=b[R],I=F.start,E=F.count;for(let L=I,D=Math.min(t.count,I+E);L<D;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new Q,S=new Q,y=new Q,g=new Q;function w(R){y.fromBufferAttribute(s,R),g.copy(y);let T=o[R];M.copy(T),M.sub(y.multiplyScalar(y.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),S.crossVectors(g,T);let I=S.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,I)}for(let R=0,T=i.count;R<T;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let s=new Q,r=new Q,a=new Q,o=new Q,l=new Q,c=new Q,u=new Q,d=new Q;if(t)for(let h=0,m=t.count;h<m;h+=3){let A=t.getX(h+0),x=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,A),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,A),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(A,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Mi.fromBufferAttribute(t,e),Mi.normalize(),t.setXYZ(e,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),m=0,A=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let f=0;f<u;f++)h[A++]=c[m++]}return new le(h,u,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],m=t(h,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vh,this.updateRanges=[],this.version=0,this.uuid=nr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=tp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=tp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function tp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=nr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var gn=new Q,fs=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Uc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.data.array)}},lh=new Q,Wg=new Q,Kg=new Vt,oi=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=lh.subVectors(i,e).cross(Wg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Kg.getNormalMatrix(t),s=this.coplanarPoint(lh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xg=0,Ki=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=Ms,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=bh,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Al,this.stencilZFail=Al,this.stencilZPass=Al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ji=new Q,ch=new Q,Xo=new Q,qo=new Q,Jr=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ch.copy(t).add(e).multiplyScalar(.5),Xo.copy(e).sub(t).normalize(),qo.copy(this.origin).sub(ch);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xo),o=qo.dot(this.direction),l=-qo.dot(Xo),c=qo.lengthSq(),u=Math.abs(1-a*a),d,h,m,A;if(u>0)if(d=a*l-o,h=a*o-l,A=r*u,d>=0)if(h>=-A)if(h<=A){let x=1/u;d*=x,h*=x,m=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h<=-A?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=A?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ch).addScaledVector(Xo,h),m}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,m=t.z-a.z,A=e.x-a.x,x=e.y-a.y,p=e.z-a.z,f=i.x-a.x,_=i.y-a.y,b=i.z-a.z,M=Math.abs(l),S=Math.abs(c),y=Math.abs(u),g,w,R,T,F,I,E,L,D,k,U,G;if(M>=S&&M>=y?(R=l,I=d,D=A,G=f,l>=0?(g=c,w=u,T=h,F=m,E=x,L=p,k=_,U=b):(g=u,w=c,T=m,F=h,E=p,L=x,k=b,U=_)):S>=y?(R=c,I=h,D=x,G=_,c>=0?(g=u,w=l,T=m,F=d,E=p,L=A,k=b,U=f):(g=l,w=u,T=d,F=m,E=A,L=p,k=f,U=b)):(R=u,I=m,D=p,G=b,u>=0?(g=l,w=c,T=d,F=h,E=A,L=x,k=f,U=_):(g=c,w=l,T=h,F=d,E=x,L=A,k=_,U=f)),R===0)return null;let P=g/R,q=w/R,et=1/R,ut=T-P*I,St=F-q*I,H=E-P*D,V=L-q*D,Y=k-P*G,rt=U-q*G,Z=Y*V-rt*H,st=ut*rt-St*Y,Mt=H*St-V*ut;if(s){if(Z<0||st<0||Mt<0)return null}else if((Z<0||st<0||Mt<0)&&(Z>0||st>0||Mt>0))return null;let it=Z+st+Mt;if(it===0)return null;let Et=et*(Z*I+st*D+Mt*G);return(it>0?Et<0:Et>0)?null:this.at(Et/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ep=new Yt,Ks=new Jr,Yo=new bn,np=new Q,jo=new Q,Zo=new Q,$o=new Q,ip=new Q,sp=new Q,rp=new Q,tl=new Xt,el=new Xt,nl=new Xt,uh=new pe,il=new pe,ap=new Q,sl=new Q,ce=class extends vn{constructor(t=new Ce,e=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){il.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(uh.fromBufferAttribute(a[c],e),o?il.addScaledVector(uh,d):il.addScaledVector(uh.sub(i),d))}i.add(il)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(Yo.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Yo,np)===null||Ks.origin.distanceToSquared(np)>(t.far-t.near)**2))&&(ep.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(ep),!(i.boundingBox!==null&&Ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,x=h.length;A<x;A++){let p=h[A],f=a[p.materialIndex],_=Math.max(p.start,m.start),b=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=_,S=b;M<S;M+=3){let y=o.getX(M),g=o.getX(M+1),w=o.getX(M+2);s=rl(this,f,t,i,c,u,d,y,g,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let A=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=A,f=x;p<f;p+=3){let _=o.getX(p),b=o.getX(p+1),M=o.getX(p+2);s=rl(this,a,t,i,c,u,d,_,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let A=0,x=h.length;A<x;A++){let p=h[A],f=a[p.materialIndex],_=Math.max(p.start,m.start),b=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=_,S=b;M<S;M+=3){let y=M,g=M+1,w=M+2;s=rl(this,f,t,i,c,u,d,y,g,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let A=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=A,f=x;p<f;p+=3){let _=p,b=p+1,M=p+2;s=rl(this,a,t,i,c,u,d,_,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function qg(n,t,e,i,s,r,a,o){let l;if(t.side===$e?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Bi,o),l===null)return null;sl.copy(o),sl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(sl);return c<e.near||c>e.far?null:{distance:c,point:sl.clone(),object:n}}function rl(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,jo),n.getVertexAttribute("position",l,Zo),n.getVertexAttribute("position",c,$o);let u=qg(n,t,e,i,jo,Zo,$o,ap);if(u){let d=new Q;Fa.getBarycoord(ap,jo,Zo,$o,d),s&&(n.getVertexAttribute("uv",o,tl),n.getVertexAttribute("uv",l,el),n.getVertexAttribute("uv",c,nl),u.uv=new Xt().addScaledVector(tl,d.x).addScaledVector(el,d.y).addScaledVector(nl,d.z)),r&&(n.getVertexAttribute("uv1",o,tl),n.getVertexAttribute("uv1",l,el),n.getVertexAttribute("uv1",c,nl),u.uv1=new Xt().addScaledVector(tl,d.x).addScaledVector(el,d.y).addScaledVector(nl,d.z)),a&&(n.getVertexAttribute("normal",o,ip),n.getVertexAttribute("normal",l,sp),n.getVertexAttribute("normal",c,rp),u.normal=new Q().addScaledVector(ip,d.x).addScaledVector(sp,d.y).addScaledVector(rp,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new Q,materialIndex:0};Fa.getNormal(jo,Zo,$o,h.normal),u.face=h,u.barycoord=d}return u}var Oa=class extends xn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Be,u=Be,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class extends le{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nr=new Yt,op=new Yt,al=[],lp=new Ei,Yg=new Yt,ba=new ce,Sa=new bn,qs=class extends ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Nr),lp.copy(t.boundingBox).applyMatrix4(Nr),this.boundingBox.union(lp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Nr),Sa.copy(t.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(i),t.ray.intersectsSphere(Sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),op.multiplyMatrices(i,Nr),ba.matrixWorld=op,ba.raycast(t,al);for(let a=0,o=al.length;a<o;a++){let l=al[a];l.instanceId=r,l.object=this,e.push(l)}al.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(s*this.count),s,this.count,nc,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xs=new bn,jg=new Xt(.5,.5),ol=new Q,ms=class{constructor(t=new oi,e=new oi,i=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],m=r[7],A=r[8],x=r[9],p=r[10],f=r[11],_=r[12],b=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-a,m-u,f-A,S-_).normalize(),s[1].setComponents(c+a,m+u,f+A,S+_).normalize(),s[2].setComponents(c+o,m+d,f+x,S+b).normalize(),s[3].setComponents(c-o,m-d,f-x,S-b).normalize(),i)s[4].setComponents(l,h,p,M).normalize(),s[5].setComponents(c-l,m-h,f-p,S-M).normalize();else if(s[4].setComponents(c-l,m-h,f-p,S-M).normalize(),e===Vn)s[5].setComponents(c+l,m+h,f+p,S+M).normalize();else if(e===Gr)s[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=jg.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ol.x=s.normal.x>0?t.max.x:t.min.x,ol.y=s.normal.y>0?t.max.y:t.min.y,ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new Yt,Rl=class n{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ms),i[s].setFromProjectionMatrix(cp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Wr=class extends Ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Dl=new Q,Ll=new Q,up=new Yt,Ea=new Jr,ll=new bn,hh=new Q,hp=new Q,Nl=class extends vn{constructor(t=new Ce,e=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Dl.fromBufferAttribute(e,s-1),Ll.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Dl.distanceTo(Ll);t.setAttribute("lineDistance",new Ve(i,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ll.copy(i.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,t.ray.intersectsSphere(ll)===!1)return;up.copy(s).invert(),Ea.copy(t.ray).applyMatrix4(up);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let m=Math.max(0,a.start),A=Math.min(u.count,a.start+a.count);for(let x=m,p=A-1;x<p;x+=c){let f=u.getX(x),_=u.getX(x+1),b=cl(this,t,Ea,l,f,_,x);b&&e.push(b)}if(this.isLineLoop){let x=u.getX(A-1),p=u.getX(m),f=cl(this,t,Ea,l,x,p,A-1);f&&e.push(f)}}else{let m=Math.max(0,a.start),A=Math.min(h.count,a.start+a.count);for(let x=m,p=A-1;x<p;x+=c){let f=cl(this,t,Ea,l,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){let x=cl(this,t,Ea,l,A-1,m,A-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Dl.fromBufferAttribute(o,s),Ll.fromBufferAttribute(o,r),e.distanceSqToSegment(Dl,Ll,hh,hp)>i)return;hh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(hh);if(!(c<t.near||c>t.far))return{distance:c,point:hp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var dp=new Q,fp=new Q,Ha=class extends Nl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)dp.fromBufferAttribute(e,s),fp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+dp.distanceTo(fp);t.setAttribute("lineDistance",new Ve(i,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fl=class extends Ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pp=new Yt,Ah=new Jr,ul=new bn,hl=new Q,Ga=class extends vn{constructor(t=new Ce,e=new Fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,t.ray.intersectsSphere(ul)===!1)return;pp.copy(s).invert(),Ah.copy(t.ray).applyMatrix4(pp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let A=h,x=m;A<x;A++){let p=c.getX(A);hl.fromBufferAttribute(d,p),mp(hl,p,l,s,t,e,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let A=h,x=m;A<x;A++)hl.fromBufferAttribute(d,A),mp(hl,A,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mp(n,t,e,i,s,r,a){let o=Ah.distanceSqToPoint(n);if(o<e){let l=new Q;Ah.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ka=class extends xn{constructor(t=[],e=ji,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ys=class extends xn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends xn{constructor(t,e,i=hi,s,r,a,o=Be,l=Be,c,u=_i,d=1){if(u!==_i&&u!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qa=class extends qi{constructor(t,e=hi,i=ji,s,r,a=Be,o=Be,l,c=_i){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},za=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},li=class n extends Ce{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,m=0;A("z","y","x",-1,-1,i,e,t,a,r,0),A("z","y","x",1,-1,i,e,-t,a,r,1),A("x","z","y",1,1,t,i,e,s,a,2),A("x","z","y",1,-1,t,i,-e,s,a,3),A("x","y","z",1,-1,t,e,i,s,r,4),A("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(d,2));function A(x,p,f,_,b,M,S,y,g,w,R){let T=M/g,F=S/w,I=M/2,E=S/2,L=y/2,D=g+1,k=w+1,U=0,G=0,P=new Q;for(let q=0;q<k;q++){let et=q*F-E;for(let ut=0;ut<D;ut++){let St=ut*T-I;P[x]=St*_,P[p]=et*b,P[f]=L,c.push(P.x,P.y,P.z),P[x]=0,P[p]=0,P[f]=y>0?1:-1,u.push(P.x,P.y,P.z),d.push(ut/g),d.push(1-q/w),U+=1}}for(let q=0;q<w;q++)for(let et=0;et<g;et++){let ut=h+et+D*q,St=h+et+D*(q+1),H=h+(et+1)+D*(q+1),V=h+(et+1)+D*q;l.push(ut,St,V),l.push(St,H,V),G+=6}o.addGroup(m,G,R),m+=G,h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ci=class n extends Ce{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],m=[],A=0,x=[],p=i/2,f=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(m,2));function _(){let M=new Q,S=new Q,y=0,g=(e-t)/i;for(let w=0;w<=r;w++){let R=[],T=w/r,F=T*(e-t)+t;for(let I=0;I<=s;I++){let E=I/s,L=E*l+o,D=Math.sin(L),k=Math.cos(L);S.x=F*D,S.y=-T*i+p,S.z=F*k,d.push(S.x,S.y,S.z),M.set(D,g,k).normalize(),h.push(M.x,M.y,M.z),m.push(E,1-T),R.push(A++)}x.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let T=x[R][w],F=x[R+1][w],I=x[R+1][w+1],E=x[R][w+1];(t>0||R!==0)&&(u.push(T,F,E),y+=3),(e>0||R!==r-1)&&(u.push(F,I,E),y+=3)}c.addGroup(f,y,0),f+=y}function b(M){let S=A,y=new Xt,g=new Q,w=0,R=M===!0?t:e,T=M===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,p*T,0),h.push(0,T,0),m.push(.5,.5),A++;let F=A;for(let I=0;I<=s;I++){let L=I/s*l+o,D=Math.cos(L),k=Math.sin(L);g.x=R*k,g.y=p*T,g.z=R*D,d.push(g.x,g.y,g.z),h.push(0,T,0),y.x=D*.5+.5,y.y=k*.5*T+.5,m.push(y.x,y.y),A++}for(let I=0;I<s;I++){let E=S+I,L=F+I;M===!0?u.push(L,L+1,E):u.push(L+1,L,E),w+=3}c.addGroup(f,w,M===!0?1:2),f+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wn=class n extends Ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,m=[],A=[],x=[],p=[];for(let f=0;f<u;f++){let _=f*h-a;for(let b=0;b<c;b++){let M=b*d-r;A.push(M,-_,0),x.push(0,0,1),p.push(b/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let b=_+c*f,M=_+c*(f+1),S=_+1+c*(f+1),y=_+1+c*f;m.push(b,M,y),m.push(M,S,y)}this.setIndex(m),this.setAttribute("position",new Ve(A,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function ir(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(gp(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(gp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function hn(n){let t={};for(let e=0;e<n.length;e++){let i=ir(n[e]);for(let s in i)t[s]=i[s]}return t}function gp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Wh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var lm={clone:ir,merge:hn},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_e=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=tA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=Zg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pl=class extends _e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ul=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ol=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function dl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var gs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends gs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:r=t,o=2*e-i;break;case gh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:a=t,l=2*i-e;break;case gh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,A=(i-e)/(s-e),x=A*A,p=x*A,f=-h*p+2*h*x-h*A,_=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*A+1,b=(-1-m)*p+(1.5+m)*x+.5*A,M=m*p-m*x;for(let S=0;S!==o;++S)r[S]=f*a[u+S]+_*a[c+S]+b*a[l+S]+M*a[d+S];return r}},Gl=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},kl=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ql=class extends gs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let A=(i-e)/(s-e),x=1-A;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*A;return r}let h=o*2,m=t-1;for(let A=0;A!==o;++A){let x=a[c+A],p=a[l+A],f=m*h+A*2,_=d[f],b=d[f+1],M=t*h+A*2,S=u[M],y=u[M+1],g=nA(i,e,_,S,s);r[A]=cm(g,x,b,y,p)}return r}};function cm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function eA(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function nA(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=cm(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=eA(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fr(e,this.TimeBufferType),this.values=Fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fr(t.times,Array),values:Fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),dl(t.settings)&&(i.settings={inTangents:Fr(t.settings.inTangents,Array),outTangents:Fr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ba:e=this.InterpolantFactoryMethodDiscrete;break;case Sl:e=this.InterpolantFactoryMethodLinear;break;case gl:e=this.InterpolantFactoryMethodSmooth;break;case fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return Sl;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;dl(this.settings)&&(Ap(this.settings.inTangents,t),Ap(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;dl(this.settings)&&(xp(this.settings.inTangents,t),xp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ig(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,m=d+i;for(let A=0;A!==i;++A){let x=e[d+A];if(x!==e[h+A]||x!==e[m+A]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let m=0;m!==i;++m)e[h+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ap(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function xp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Sl;var As=class extends Ln{constructor(t,e,i){super(t,e,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Ba;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};zl.prototype.ValueTypeName="color";var Vl=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};Vl.prototype.ValueTypeName="number";var Jl=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Je.slerpFlat(r,0,a,c-o,a,c,l);return r}},Va=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Ln{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Ba;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};Wl.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let m=c[d],A=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},um=new Kl,Xl=class{constructor(t){this.manager=t!==void 0?t:um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ql=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var dh=new Yt,vp=new Q,Mp=new Q,Yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vp.setFromMatrixPosition(t.matrixWorld),e.position.copy(vp),Mp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(dh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Gr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fl=new Q,pl=new Je,yi=new Q,Yi=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fl,pl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(fl,pl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new Q,yp=new Xt,wp=new Xt,An=class extends Yi{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=El*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return El*2*Math.atan(Math.tan(Qu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,yp,wp),e.subVectors(wp,yp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var js=class extends Yi{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xh=class extends Yl{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ja=class extends ql{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new xh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Pr=-90,Ur=1,vs=class extends vn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Pr,Ur,t,e);s.layers=this.layers,this.add(s);let r=new An(Pr,Ur,t,e);r.layers=this.layers,this.add(r);let a=new An(Pr,Ur,t,e);a.layers=this.layers,this.add(a);let o=new An(Pr,Ur,t,e);o.layers=this.layers,this.add(o);let l=new An(Pr,Ur,t,e);l.layers=this.layers,this.add(l);let c=new An(Pr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,m),t.xr.enabled=A,i.texture.needsPMREMUpdate=!0}},jl=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kh="\\[\\]\\.:\\/",iA=new RegExp("["+Kh+"]","g"),Xh="[^"+Kh+"]",sA="[^"+Kh.replace("\\.","")+"]",rA=/((?:WC+[\/:])*)/.source.replace("WC",Xh),aA=/(WCOD+)?/.source.replace("WCOD",sA),oA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),lA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),cA=new RegExp("^"+rA+aA+oA+lA+"$"),uA=["material","materials","bones","map"],ml=["__proto__","constructor","prototype"],vh=class{constructor(t,e,i){let s=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(iA,"")}static parseTrackName(t){let e=cA.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);uA.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(ml.includes(i)||ml.includes(e.objectIndex)||ml.includes(s)||ml.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=vh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hw=new Float32Array(1);var Mh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function qh(n,t,e,i){let s=hA(i);switch(e){case Hh:return n*t;case nc:return n*t/s.components*s.byteLength;case ic:return n*t/s.components*s.byteLength;case ws:return n*t*2/s.components*s.byteLength;case sc:return n*t*2/s.components*s.byteLength;case qa:return n*t*3/s.components*s.byteLength;case Fn:return n*t*4/s.components*s.byteLength;case rc:return n*t*4/s.components*s.byteLength;case Ya:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Za:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:case cc:return Math.max(n,16)*Math.max(t,8)/4;case ac:case lc:return Math.max(n,8)*Math.max(t,8)/2;case uc:case hc:case fc:case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dc:case to:case mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Rc:case Dc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Lc:case Nc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case eo:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hA(n){switch(n){case Sn:case Ph:return{byteLength:1,components:1};case Xr:case Uh:case Mn:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case hi:case $l:case Nn:return{byteLength:4,components:1};case Oh:case Xa:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function mA(n){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,u,d),l.onUploadCallback();let A;if(u instanceof Float32Array)A=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)A=n.HALF_FLOAT;else if(u instanceof Uint16Array)A=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)A=n.SHORT;else if(u instanceof Uint32Array)A=n.UNSIGNED_INT;else if(u instanceof Int32Array)A=n.INT;else if(u instanceof Int8Array)A=n.BYTE;else if(u instanceof Uint8Array)A=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)A=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:A,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let m=0;for(let A=1;A<h.length;A++){let x=h[m],p=h[A];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++m,h[m]=p)}h.length=m+1;for(let A=0,x=h.length;A<x;A++){let p=h[A];n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var gA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,AA=`#ifdef USE_ALPHAHASH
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
#endif`,xA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,MA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wA=`#ifdef USE_AOMAP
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
#endif`,CA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_A=`#ifdef USE_BATCHING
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
#endif`,bA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,SA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,EA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,BA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,TA=`#ifdef USE_IRIDESCENCE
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
#endif`,IA=`#ifdef USE_BUMPMAP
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
#endif`,RA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,DA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,FA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,PA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,UA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,OA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,HA=`#define PI 3.141592653589793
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
} // validated`,GA=`vec3 transformedNormal = objectNormal;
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
#endif`,kA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,QA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,VA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,JA="gl_FragColor = linearToOutputTexel( gl_FragColor );",WA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,KA=`#ifdef USE_ENVMAP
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
#endif`,XA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qA=`#ifdef USE_ENVMAP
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
#endif`,YA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jA=`#ifdef USE_ENVMAP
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
#endif`,ZA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$A=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nx=`#ifdef USE_GRADIENTMAP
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
}`,ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ax=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ox=`#ifdef USE_ANISOTROPY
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
#endif`,lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dx=`PhysicalMaterial material;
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
#endif`,fx=`uniform sampler2D dfgLUT;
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
}`,px=`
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
#endif`,mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ax=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bx=`#if defined( USE_POINTS_UV )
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
#endif`,Sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`#ifdef USE_MORPHTARGETS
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
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ux=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ox=`#ifdef USE_NORMALMAP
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
#endif`,Hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tv=`float getShadowMask() {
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
}`,ev=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,av=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gv=`uniform sampler2D t2D;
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform float backgroundBlurriness;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`#include <common>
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
}`,wv=`#if DEPTH_PACKING == 3200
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
}`,Cv=`#define DISTANCE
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
}`,_v=`#define DISTANCE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`uniform float scale;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Rv=`#define LAMBERT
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
}`,Dv=`#define LAMBERT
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
}`,Lv=`#define MATCAP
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
}`,Nv=`#define MATCAP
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
}`,Fv=`#define NORMAL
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
}`,Pv=`#define NORMAL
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
}`,Uv=`#define PHONG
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
}`,Ov=`#define PHONG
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
}`,Hv=`#define STANDARD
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
}`,Gv=`#define STANDARD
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
}`,kv=`#define TOON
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
}`,Qv=`#define TOON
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
}`,zv=`uniform float size;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,Wv=`uniform vec3 color;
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
}`,Kv=`uniform float rotation;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:gA,alphahash_pars_fragment:AA,alphamap_fragment:xA,alphamap_pars_fragment:vA,alphatest_fragment:MA,alphatest_pars_fragment:yA,aomap_fragment:wA,aomap_pars_fragment:CA,batching_pars_vertex:_A,batching_vertex:bA,begin_vertex:SA,beginnormal_vertex:EA,bsdfs:BA,iridescence_fragment:TA,bumpmap_pars_fragment:IA,clipping_planes_fragment:RA,clipping_planes_pars_fragment:DA,clipping_planes_pars_vertex:LA,clipping_planes_vertex:NA,color_fragment:FA,color_pars_fragment:PA,color_pars_vertex:UA,color_vertex:OA,common:HA,defaultnormal_vertex:GA,displacementmap_pars_vertex:kA,displacementmap_vertex:QA,emissivemap_fragment:zA,emissivemap_pars_fragment:VA,colorspace_fragment:JA,colorspace_pars_fragment:WA,envmap_fragment:KA,envmap_common_pars_fragment:XA,envmap_pars_fragment:qA,envmap_pars_vertex:YA,envmap_physical_pars_fragment:ox,envmap_vertex:jA,fog_vertex:ZA,fog_pars_vertex:$A,fog_fragment:tx,fog_pars_fragment:ex,gradientmap_pars_fragment:nx,lightmap_pars_fragment:ix,lights_lambert_fragment:sx,lights_lambert_pars_fragment:rx,lights_pars_begin:ax,lights_toon_fragment:lx,lights_toon_pars_fragment:cx,lights_phong_fragment:ux,lights_phong_pars_fragment:hx,lights_physical_fragment:dx,lights_physical_pars_fragment:fx,lights_fragment_begin:px,lights_fragment_maps:mx,lights_fragment_end:gx,lightprobes_pars_fragment:Ax,logdepthbuf_fragment:xx,logdepthbuf_pars_fragment:vx,logdepthbuf_pars_vertex:Mx,logdepthbuf_vertex:yx,map_fragment:wx,map_pars_fragment:Cx,map_particle_fragment:_x,map_particle_pars_fragment:bx,metalnessmap_fragment:Sx,metalnessmap_pars_fragment:Ex,morphinstance_vertex:Bx,morphcolor_vertex:Tx,morphnormal_vertex:Ix,morphtarget_pars_vertex:Rx,morphtarget_vertex:Dx,normal_fragment_begin:Lx,normal_fragment_maps:Nx,normal_pars_fragment:Fx,normal_pars_vertex:Px,normal_vertex:Ux,normalmap_pars_fragment:Ox,clearcoat_normal_fragment_begin:Hx,clearcoat_normal_fragment_maps:Gx,clearcoat_pars_fragment:kx,iridescence_pars_fragment:Qx,opaque_fragment:zx,packing:Vx,premultiplied_alpha_fragment:Jx,project_vertex:Wx,dithering_fragment:Kx,dithering_pars_fragment:Xx,roughnessmap_fragment:qx,roughnessmap_pars_fragment:Yx,shadowmap_pars_fragment:jx,shadowmap_pars_vertex:Zx,shadowmap_vertex:$x,shadowmask_pars_fragment:tv,skinbase_vertex:ev,skinning_pars_vertex:nv,skinning_vertex:iv,skinnormal_vertex:sv,specularmap_fragment:rv,specularmap_pars_fragment:av,tonemapping_fragment:ov,tonemapping_pars_fragment:lv,transmission_fragment:cv,transmission_pars_fragment:uv,uv_pars_fragment:hv,uv_pars_vertex:dv,uv_vertex:fv,worldpos_vertex:pv,background_vert:mv,background_frag:gv,backgroundCube_vert:Av,backgroundCube_frag:xv,cube_vert:vv,cube_frag:Mv,depth_vert:yv,depth_frag:wv,distance_vert:Cv,distance_frag:_v,equirect_vert:bv,equirect_frag:Sv,linedashed_vert:Ev,linedashed_frag:Bv,meshbasic_vert:Tv,meshbasic_frag:Iv,meshlambert_vert:Rv,meshlambert_frag:Dv,meshmatcap_vert:Lv,meshmatcap_frag:Nv,meshnormal_vert:Fv,meshnormal_frag:Pv,meshphong_vert:Uv,meshphong_frag:Ov,meshphysical_vert:Hv,meshphysical_frag:Gv,meshtoon_vert:kv,meshtoon_frag:Qv,points_vert:zv,points_frag:Vv,shadow_vert:Jv,shadow_frag:Wv,sprite_vert:Kv,sprite_frag:Xv},sr=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new _e({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:$s});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Ne),new vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vs(1,10,null),this._boxMesh=new ce(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ji||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kc(n,t,e){return new sr(n,{minFilter:Zi,generateMipmaps:t,type:Mn,colorSpace:Ta,depthBuffer:e})}function jr(n,t,e){return new _e({name:n,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:$e,blending:$s,depthTest:!1,depthWrite:!1})}function hm(n){return jr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dm(n){return jr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qv=256,fm=256,Yv=512,Zh=class{constructor(t){this._cubeMapGenerator=new Gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Pc(6/r),16),qv),o=Math.min(2*a,fm),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=kc(a,!1,!1),i.texture.minFilter=Ne);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jv());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ji||t.mapping===ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Pc(s),fm),Yv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function jv(){return jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Ri={basic:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:hn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:hn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new bt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:hn([Ct.points,Ct.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:hn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:hn([Ct.common,Ct.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:hn([Ct.sprite,Ct.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:hn([Ct.common,Ct.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:hn([Ct.lights,Ct.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Ri.physical={uniforms:hn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Oc={r:0,b:0,g:0},Zv=new Yt,Lm=new Vt;Lm.set(-1,0,0,0,1,0,0,0,1);function $v(n,t,e,i,s,r){let a=new bt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,m=new WeakMap,A=null;function x(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){let g=y.mapping;(g===ji||g===ys||g===Wa||g===Ka)&&S.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(S):y=t.get(y)}return y}function p(S){let y=S.background,g=m.get(S);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(S,g));let w=S.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==w){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;A===null&&(A=new Zh(n)),g.renderTarget=A.fromTexture(y,w,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function f(S){let y=!1,g=x(S);g===null?b(a,o):g&&g.isColor&&(b(g,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,y){let g=x(y);g&&g.isCubeTexture?(c===void 0&&(c=new ce(new li(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:ir(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zv.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lm),c.material.toneMapped=re.getTransfer(g.colorSpace)!==de,(u!==g||d!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ce(new Wn(2,2),new _e({name:"BackgroundMaterial",uniforms:ir(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=re.getTransfer(g.colorSpace)!==de,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function b(S,y){S.getRGB(Oc,Wh(n)),e.buffers.color.setClear(Oc.r,Oc.g,Oc.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,A!==null&&(A.dispose(),A=null)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),o=y,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,b(a,o)},render:f,addToRenderList:_,dispose:M}}function tM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(F,I,E,L,D){let k=!1,U=d(F,L,E,I);r!==U&&(r=U,c(r.object)),k=m(F,L,E,D),k&&A(F,L,E,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(F,I,E,L),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function d(F,I,E,L){let D=L.wireframe===!0,k=i[I.id];k===void 0&&(k={},i[I.id]=k);let U=F.isInstancedMesh===!0?F.id:0,G=k[U];G===void 0&&(G={},k[U]=G);let P=G[E.id];P===void 0&&(P={},G[E.id]=P);let q=P[D];return q===void 0&&(q=h(l()),P[D]=q),q}function h(F){let I=[],E=[],L=[];for(let D=0;D<e;D++)I[D]=0,E[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:E,attributeDivisors:L,object:F,attributes:{},index:null}}function m(F,I,E,L){let D=r.attributes,k=I.attributes,U=0,G=E.getAttributes();for(let P in G)if(G[P].location>=0){let et=D[P],ut=k[P];if(ut===void 0&&(P==="instanceMatrix"&&F.instanceMatrix&&(ut=F.instanceMatrix),P==="instanceColor"&&F.instanceColor&&(ut=F.instanceColor)),et===void 0||et.attribute!==ut||ut&&et.data!==ut.data)return!0;U++}return r.attributesNum!==U||r.index!==L}function A(F,I,E,L){let D={},k=I.attributes,U=0,G=E.getAttributes();for(let P in G)if(G[P].location>=0){let et=k[P];et===void 0&&(P==="instanceMatrix"&&F.instanceMatrix&&(et=F.instanceMatrix),P==="instanceColor"&&F.instanceColor&&(et=F.instanceColor));let ut={};ut.attribute=et,et&&et.data&&(ut.data=et.data),D[P]=ut,U++}r.attributes=D,r.attributesNum=U,r.index=L}function x(){let F=r.newAttributes;for(let I=0,E=F.length;I<E;I++)F[I]=0}function p(F){f(F,0)}function f(F,I){let E=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;E[F]=1,L[F]===0&&(n.enableVertexAttribArray(F),L[F]=1),D[F]!==I&&(n.vertexAttribDivisor(F,I),D[F]=I)}function _(){let F=r.newAttributes,I=r.enabledAttributes;for(let E=0,L=I.length;E<L;E++)I[E]!==F[E]&&(n.disableVertexAttribArray(E),I[E]=0)}function b(F,I,E,L,D,k,U){U===!0?n.vertexAttribIPointer(F,I,E,D,k):n.vertexAttribPointer(F,I,E,L,D,k)}function M(F,I,E,L){x();let D=L.attributes,k=E.getAttributes(),U=I.defaultAttributeValues;for(let G in k){let P=k[G];if(P.location>=0){let q=D[G];if(q===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(q=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(q=F.instanceColor)),q!==void 0){let et=q.normalized,ut=q.itemSize,St=t.get(q);if(St===void 0)continue;let H=St.buffer,V=St.type,Y=St.bytesPerElement,rt=V===n.INT||V===n.UNSIGNED_INT||q.gpuType===$l;if(q.isInterleavedBufferAttribute){let Z=q.data,st=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Mt=q.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let it=0;it<P.locationSize;it++)f(P.location+it,Z.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let it=0;it<P.locationSize;it++)p(P.location+it);n.bindBuffer(n.ARRAY_BUFFER,H);for(let it=0;it<P.locationSize;it++)b(P.location+it,ut/P.locationSize,V,et,st*Y,(Mt+ut/P.locationSize*it)*Y,rt)}else{if(q.isInstancedBufferAttribute){for(let Z=0;Z<P.locationSize;Z++)f(P.location+Z,q.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Z=0;Z<P.locationSize;Z++)p(P.location+Z);n.bindBuffer(n.ARRAY_BUFFER,H);for(let Z=0;Z<P.locationSize;Z++)b(P.location+Z,ut/P.locationSize,V,et,ut*Y,ut/P.locationSize*Z*Y,rt)}}else if(U!==void 0){let et=U[G];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(P.location,et);break;case 3:n.vertexAttrib3fv(P.location,et);break;case 4:n.vertexAttrib4fv(P.location,et);break;default:n.vertexAttrib1fv(P.location,et)}}}}_()}function S(){R();for(let F in i){let I=i[F];for(let E in I){let L=I[E];for(let D in L){let k=L[D];for(let U in k)u(k[U].object),delete k[U];delete L[D]}}delete i[F]}}function y(F){if(i[F.id]===void 0)return;let I=i[F.id];for(let E in I){let L=I[E];for(let D in L){let k=L[D];for(let U in k)u(k[U].object),delete k[U];delete L[D]}}delete i[F.id]}function g(F){for(let I in i){let E=i[I];for(let L in E){let D=E[L];if(D[F.id]===void 0)continue;let k=D[F.id];for(let U in k)u(k[U].object),delete k[U];delete D[F.id]}}}function w(F){for(let I in i){let E=i[I],L=F.isInstancedMesh===!0?F.id:0,D=E[L];if(D!==void 0){for(let k in D){let U=D[k];for(let G in U)u(U[G].object),delete U[G];delete D[k]}delete E[L],Object.keys(E).length===0&&delete i[I]}}}function R(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function eM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function nM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Fn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Sn&&g!==Nn&&!w&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:A,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:S,samples:y}}function iM(n){let t=this,e=null,i=0,s=!1,r=!1,a=new oi,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||i!==0||s;return s=h,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,m){let A=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,f=n.get(d);if(!s||A===null||A.length===0||r&&!p)r?u(null):c();else{let _=r?0:i,b=_*4,M=f.clippingState||null;l.value=M,M=u(A,h,b,m);for(let S=0;S!==b;++S)M[S]=e[S];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,m,A){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,A!==!0||p===null){let f=m+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<f)&&(p=new Float32Array(f));for(let b=0,M=m;b!==x;++b,M+=4)a.copy(d[b]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var pm=256,sM=3,rM=20,Nm=256,Fm=16,aM=3,oM=new Q,lM=new bt,Qc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=oM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,A=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(lM));let p=new vs(i,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=A,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pm,Pc(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===ys?this._setSize(t.image.length===0?pm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=kc(t,!1,!1),i=Math.log2(t)-sM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cM(),this._integrationMaterial=uM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-aM)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Nm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function cM(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nm}u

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
	`)}function uM(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fm}},`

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
	`)}function hM(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rM}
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
	`)}function dM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===Wa||m===Ka)if(t.has(h)){let A=t.get(h).texture;return o(A,h.mapping)}else{let A=h.image;if(A&&A.height>0){let x=new sr(A.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,A=m===Wa||m===Ka,x=m===ji||m===ys;if(A||x){let p=e.get(h),f=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Qc(n)),p=A?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let _=h.image;return A&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Qc(n)),p=A?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,m){return m===Wa?h.mapping=ji:m===Ka&&(h.mapping=ys),h}function l(h){let m=0,A=6;for(let x=0;x<A;x++)h[x]!==void 0&&m++;return m===A}function c(h){let m=h.target;m.removeEventListener("dispose",c);let A=t.get(m);A!==void 0&&(t.delete(m),A.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let A=e.get(m);A!==void 0&&(e.delete(m),A.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function fM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ci("WebGLRenderer: "+i+" extension not supported."),s}}}function pM(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(A=>delete s[A]);function o(A){l(A.target)}function l(A){A.index!==null&&t.remove(A.index);for(let p in A.attributes)t.remove(A.attributes[p]);A.removeEventListener("dispose",o),delete s[A.id],a.unregister(A);let x=r.get(A);x&&(t.remove(x),r.delete(A)),i.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,e.memory.geometries--}function c(A,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(A){let x=A.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function d(A){let x=A.index,p=A.attributes.position,f=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,b=p.count>=65535?Ua:Pa,M=new b(Math.ceil(_/3)*6,1),S=M.array;if(x!==null){let g=x.array;f=x.version;for(let w=0,R=0;w<_;w+=3){let T=g[w+0],F=g[w+1],I=g[w+2];S[R++]=T,S[R++]=F,S[R++]=F,S[R++]=I,S[R++]=I,S[R++]=T}}else{f=p.version;for(let g=0,w=0;g<_;g+=3){let R=g+0,T=g+1,F=g+2;S[w++]=R,S[w++]=T,S[w++]=T,S[w++]=F,S[w++]=F,S[w++]=R}}M.version=f;let y=r.get(A);y&&t.remove(y),r.set(A,M)}function h(A){let x=r.get(A);if(x){let p=A.index;p!==null&&x.version<p.version&&d(A)}else d(A);return r.get(A)}function m(){for(let A in s){let x=s[A].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function mM(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,d*a,m),e.update(h,i,m))}function u(d,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=h[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function gM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function AM(n,t,e){let i=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let R=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;m===!0&&(b=1),A===!0&&(b=2),x===!0&&(b=3);let M=o.attributes.position.count*b,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*S*4*d),g=new La(y,M,S,d);g.type=Nn,g.needsUpdate=!0;let w=b*4;for(let T=0;T<d;T++){let F=p[T],I=f[T],E=_[T],L=M*S*4*T;for(let D=0;D<F.count;D++){let k=D*w;m===!0&&(s.fromBufferAttribute(F,D),y[L+k+0]=s.x,y[L+k+1]=s.y,y[L+k+2]=s.z,y[L+k+3]=0),A===!0&&(s.fromBufferAttribute(I,D),y[L+k+4]=s.x,y[L+k+5]=s.y,y[L+k+6]=s.z,y[L+k+7]=0),x===!0&&(s.fromBufferAttribute(E,D),y[L+k+8]=s.x,y[L+k+9]=s.y,y[L+k+10]=s.z,y[L+k+11]=E.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new Xt(M,S)},i.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let A=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",A),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function xM(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var vM={[Eh]:"LINEAR_TONE_MAPPING",[Bh]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[Ih]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[Rh]:"CUSTOM_TONE_MAPPING"};function MM(n,t,e,i,s,r){let a=new Ge(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ce;u.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let d=new Pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ce(u,d),m=new js(-1,1,1,-1,0,1),A=null,x=null,p=!1,f,_=null,b=[],M=!1,S=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),l!==null&&l.setSize(y,g);for(let w=0;w<b.length;w++){let R=b[w];R.setSize&&R.setSize(y,g)}},this.setEffects=function(y){b=y,M=b.length>0&&b[0].isRenderPass===!0;let g=a.width,w=a.height;b.length>0&&o===null&&(o=new Ge(g,w,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new Ge(g,w,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(T=>T.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new qi(g,w),r===!0&&(c.format=Ti,c.type=er)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let T=0;T<b.length;T++){let F=b[T];F.setSize&&F.setSize(g,w),R&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(y,g){if(p||y.toneMapping===Kn&&b.length===0)return!1;if(_=g,g!==null){let w=g.width,R=g.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return M===!1&&y.setRenderTarget(a),f=y.toneMapping,y.toneMapping=Kn,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=f,p=!0;let g=performance.now(),w=(g-S)/1e3;S=g;let R=a,T=o;for(let F=0;F<b.length;F++){let I=b[F];I.enabled!==!1&&(I.render(y,T,R,w),I.needsSwap!==!1&&(R=T,T=T===o?l:o))}if(A!==y.outputColorSpace||x!==y.toneMapping){A=y.outputColorSpace,x=y.toneMapping,d.defines={},re.getTransfer(A)===de&&(d.defines.SRGB_TRANSFER="");let F=vM[x];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(_),y.render(h,m),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Pm=new xn,Um=new qi(1,1),Om=new Qa(1),Hm=new La,Gm=new Il,km=new ka,mm=[],gm=[],Am=new Float32Array(16),xm=new Float32Array(9),vm=new Float32Array(4);function Zr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=mm[s];if(r===void 0&&(r=new Float32Array(s),mm[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Vc(n,t){let e=gm[t];e===void 0&&(e=new Int32Array(t),gm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function yM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function CM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function _M(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function bM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(Ke(e,i))return;vm.set(i),n.uniformMatrix2fv(this.addr,!1,vm),Xe(e,i)}}function SM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(Ke(e,i))return;xm.set(i),n.uniformMatrix3fv(this.addr,!1,xm),Xe(e,i)}}function EM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(Ke(e,i))return;Am.set(i),n.uniformMatrix4fv(this.addr,!1,Am),Xe(e,i)}}function BM(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function TM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function IM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function RM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function DM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function LM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function NM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function FM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function Jc(n){return n.version===0&&(n.compareFunction=zh,n.needsUpdate=!0),n}function PM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Jc(Um):r=Pm,e.setTexture2D(t||r,s)}function UM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Gm,s)}function OM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Jc(Om):r=km,e.setTextureCube(t||r,s)}function HM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hm,s)}function GM(n){switch(n){case 5126:return yM;case 35664:return wM;case 35665:return CM;case 35666:return _M;case 35674:return bM;case 35675:return SM;case 35676:return EM;case 5124:case 35670:return BM;case 35667:case 35671:return TM;case 35668:case 35672:return IM;case 35669:case 35673:return RM;case 5125:return DM;case 36294:return LM;case 36295:return NM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return OM;case 36289:case 36303:case 36311:case 36292:return HM}}function kM(n,t){n.uniform1fv(this.addr,t)}function QM(n,t){let e=Zr(t,this.size,2);n.uniform2fv(this.addr,e)}function zM(n,t){let e=Zr(t,this.size,3);n.uniform3fv(this.addr,e)}function VM(n,t){let e=Zr(t,this.size,4);n.uniform4fv(this.addr,e)}function JM(n,t){let e=Zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function WM(n,t){let e=Zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function KM(n,t){let e=Zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function XM(n,t){n.uniform1iv(this.addr,t)}function qM(n,t){n.uniform2iv(this.addr,t)}function YM(n,t){n.uniform3iv(this.addr,t)}function jM(n,t){n.uniform4iv(this.addr,t)}function ZM(n,t){n.uniform1uiv(this.addr,t)}function $M(n,t){n.uniform2uiv(this.addr,t)}function t1(n,t){n.uniform3uiv(this.addr,t)}function e1(n,t){n.uniform4uiv(this.addr,t)}function n1(n,t,e){let i=this.cache,s=t.length,r=Vc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Jc(Um):a=Pm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function i1(n,t,e){let i=this.cache,s=t.length,r=Vc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gm,r[a])}function s1(n,t,e){let i=this.cache,s=t.length,r=Vc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Jc(Om):a=km;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function r1(n,t,e){let i=this.cache,s=t.length,r=Vc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hm,r[a])}function a1(n){switch(n){case 5126:return kM;case 35664:return QM;case 35665:return zM;case 35666:return VM;case 35674:return JM;case 35675:return WM;case 35676:return KM;case 5124:case 35670:return XM;case 35667:case 35671:return qM;case 35668:case 35672:return YM;case 35669:case 35673:return jM;case 5125:return ZM;case 36294:return $M;case 36295:return t1;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return r1}}var $h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=GM(e.type)}},td=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a1(e.type)}},ed=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function Mm(n,t){n.seq.push(t),n.map[t.id]=t}function o1(n,t,e){let i=n.name,s=i.length;for(Yh.lastIndex=0;;){let r=Yh.exec(i),a=Yh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mm(e,c===void 0?new $h(o,n,t):new td(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new ed(o),Mm(e,d)),e=d}}}var Yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);o1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ym(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var l1=37297,c1=0;function u1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var wm=new Vt;function h1(n){re._getMatrix(wm,re.workingColorSpace,n);let t=`mat3( ${wm.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case Ia:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Cm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+u1(n.getShaderSource(t),o)}else return r}function d1(n,t){let e=h1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f1={[Eh]:"Linear",[Bh]:"Reinhard",[Th]:"Cineon",[Ih]:"ACESFilmic",[Dh]:"AgX",[Lh]:"Neutral",[Rh]:"Custom"};function p1(n,t){let e=f1[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hc=new Q;function m1(){re.getLuminanceCoefficients(Hc);let n=Hc.x.toFixed(4),t=Hc.y.toFixed(4),e=Hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function A1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function x1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function io(n){return n!==""}function _m(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v1=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(n){return n.replace(v1,M1)}function M1(n,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nd(e)}var y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sm(n){return n.replace(y1,w1)}function w1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Em(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var C1={[Zs]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function _1(n){return C1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b1={[ys]:"ENVMAP_MODE_REFRACTION"};function S1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":b1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E1={[Sh]:"ENVMAP_BLENDING_MULTIPLY",[Vp]:"ENVMAP_BLENDING_MIX",[Jp]:"ENVMAP_BLENDING_ADD"};function B1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":E1[n.combine]||"ENVMAP_BLENDING_NONE"}function T1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=S1(e),d=B1(e),h=g1(e),m=A1(r),A=s.createProgram(),x,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(io).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(io).join(`
`),p.length>0&&(p+=`
`)):(x=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),p=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?te.tonemapping_pars_fragment:"",e.toneMapping!==Kn?p1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,d1("linearToOutputTexel",e.outputColorSpace),m1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),a=nd(a),a=_m(a,e),a=bm(a,e),o=nd(o),o=_m(o,e),o=bm(o,e),a=Sm(a),o=Sm(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=f+x+a,b=f+p+o,M=ym(s,s.VERTEX_SHADER,_),S=ym(s,s.FRAGMENT_SHADER,b);s.attachShader(A,M),s.attachShader(A,S),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function y(T){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(A)||"",I=s.getShaderInfoLog(M)||"",E=s.getShaderInfoLog(S)||"",L=F.trim(),D=I.trim(),k=E.trim(),U=!0,G=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,A,M,S);else{let P=Cm(s,M,"vertex"),q=Cm(s,S,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+P+`
`+q)}else L!==""?Ht("WebGLProgram: Program Info Log:",L):(D===""||k==="")&&(G=!1);G&&(T.diagnostics={runnable:U,programLog:L,vertexShader:{log:D,prefix:x},fragmentShader:{log:k,prefix:p}})}s.deleteShader(M),s.deleteShader(S),g=new Yr(s,A),w=x1(s,A)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(A,l1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c1++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=M,this.fragmentShader=S,this}var I1=0,id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new sd(t),e.set(t,i)),i}},sd=class{constructor(t){this.id=I1++,this.code=t,this.usedTimes=0}};function R1(n){return n===ws||n===to||n===eo}function D1(n,t,e,i,s,r){let a=new Na,o=new id,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function A(g,w,R,T,F,I){let E=T.fog,L=F.geometry,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,U=t.get(g.envMap||D,k),G=h[g.type],P=i.precision;g.precision!==null&&(P=i.getMaxPrecision(g.precision),P!==g.precision&&Ht("WebGLProgram.getParameters:",g.precision,"not supported, using",P,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,et=q!==void 0?q.length:0,ut=0;L.morphAttributes.position!==void 0&&(ut=1),L.morphAttributes.normal!==void 0&&(ut=2),L.morphAttributes.color!==void 0&&(ut=3);let St,H,V,Y;if(G){let wt=Ri[G];St=wt.vertexShader,H=wt.fragmentShader}else{St=g.vertexShader,H=g.fragmentShader;let wt=o.getVertexShaderStage(g),$t=o.getFragmentShaderStage(g);o.update(g,wt,$t),V=wt.id,Y=$t.id}let rt=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),st=F.isInstancedMesh===!0,Mt=F.isBatchedMesh===!0,it=!!g.map,Et=!!g.matcap,Wt=!!U,Ot=Wt&&U.isPMREMTexture===!0,Le=!!g.aoMap,xe=!!g.lightMap,rn=!!g.bumpMap&&g.wireframe===!1,fe=!!g.normalMap,_n=!!g.displacementMap,en=!!g.emissiveMap,In=!!g.metalnessMap,Gn=!!g.roughnessMap,kn=g.anisotropy>0,z=g.clearcoat>0,Qn=g.diffuseRoughness>0,be=g.dispersion>0,Se=g.retroreflectivity>0,mt=g.iridescence>0,Qe=g.sheen>0,Gt=g.transmission>0,Kt=kn&&!!g.anisotropyMap,B=z&&!!g.clearcoatMap,v=z&&!!g.clearcoatNormalMap,J=z&&!!g.clearcoatRoughnessMap,at=Qn&&!!g.diffuseRoughnessMap,nt=mt&&!!g.iridescenceMap,ft=mt&&!!g.iridescenceThicknessMap,gt=Qe&&!!g.sheenColorMap,$=Qe&&!!g.sheenRoughnessMap,tt=!!g.specularMap,pt=!!g.specularColorMap,Bt=!!g.specularIntensityMap,N=Gt&&!!g.transmissionMap,j=Gt&&!!g.thicknessMap,ot=!!g.gradientMap,dt=!!g.alphaMap,vt=g.alphaTest>0,yt=!!g.alphaHash,kt=!!g.extensions,lt=Kn;g.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(lt=n.toneMapping);let jt=Ot?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Lt={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:St,fragmentShader:H,defines:g.defines,customVertexShaderID:V,customFragmentShaderID:Y,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:P,batching:Mt,batchingColor:Mt&&F._colorsTexture!==null,instancing:st,instancingColor:st&&F.instanceColor!==null,instancingMorph:st&&F.morphTexture!==null,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:it,matcap:Et,envMap:Wt,envMapMode:Wt&&U.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?jt.length-1:null,envMapSize:Ot?jt[0].width:null,aoMap:Le,lightMap:xe,bumpMap:rn,normalMap:fe,displacementMap:_n,emissiveMap:en,normalMapObjectSpace:fe&&g.normalMapType===Xp,normalMapTangentSpace:fe&&g.normalMapType===Gh,packedNormalMap:fe&&g.normalMapType===Gh&&R1(g.normalMap.format),metalnessMap:In,roughnessMap:Gn,anisotropy:kn,anisotropyMap:Kt,clearcoat:z,clearcoatMap:B,clearcoatNormalMap:v,clearcoatRoughnessMap:J,diffuseRoughness:Qn,diffuseRoughnessMap:at,dispersion:be,retroreflection:Se,iridescence:mt,iridescenceMap:nt,iridescenceThicknessMap:ft,sheen:Qe,sheenColorMap:gt,sheenRoughnessMap:$,specularMap:tt,specularColorMap:pt,specularIntensityMap:Bt,transmission:Gt,transmissionMap:N,thicknessMap:j,gradientMap:ot,opaque:g.transparent===!1&&g.blending===Ms&&g.alphaToCoverage===!1,alphaMap:dt,alphaTest:vt,alphaHash:yt,combine:g.combine,mapUv:it&&m(g.map.channel),aoMapUv:Le&&m(g.aoMap.channel),lightMapUv:xe&&m(g.lightMap.channel),bumpMapUv:rn&&m(g.bumpMap.channel),normalMapUv:fe&&m(g.normalMap.channel),displacementMapUv:_n&&m(g.displacementMap.channel),emissiveMapUv:en&&m(g.emissiveMap.channel),metalnessMapUv:In&&m(g.metalnessMap.channel),roughnessMapUv:Gn&&m(g.roughnessMap.channel),anisotropyMapUv:Kt&&m(g.anisotropyMap.channel),clearcoatMapUv:B&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&m(g.sheenRoughnessMap.channel),specularMapUv:tt&&m(g.specularMap.channel),specularColorMapUv:pt&&m(g.specularColorMap.channel),specularIntensityMapUv:Bt&&m(g.specularIntensityMap.channel),transmissionMapUv:N&&m(g.transmissionMap.channel),thicknessMapUv:j&&m(g.thicknessMap.channel),alphaMapUv:dt&&m(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(fe||kn),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(it||dt),fog:!!E,useFog:g.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&fe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Z,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ut,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:it&&g.map.isVideoTexture===!0&&re.getTransfer(g.map.colorSpace)===de,decodeVideoTextureEmissive:en&&g.emissiveMap.isVideoTexture===!0&&re.getTransfer(g.emissiveMap.colorSpace)===de,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===We,flipSided:g.side===$e,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:kt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&g.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function x(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)w.push(R),w.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(p(w,g),f(w,g)),w.push(g.customProgramCacheKey),w.join()}function p(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function f(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let w=h[g.type],R;if(w){let T=Ri[w];R=lm.clone(T.uniforms)}else R=g.uniforms;return R}function b(g,w){let R=u.get(w);return R!==void 0?++R.usedTimes:(R=new T1(n,w,g,s),c.push(R),u.set(w,R)),R}function M(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function S(g){o.remove(g)}function y(){o.dispose()}return{getParameters:A,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:y}}function L1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function N1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Bm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Tm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,A,x,p,f){let _=n[t];return _===void 0?(_={id:h.id,object:h,geometry:m,material:A,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:f},n[t]=_):(_.id=h.id,_.object=h,_.geometry=m,_.material=A,_.materialVariant=a(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=p,_.group=f),t++,_}function l(h,m,A,x,p,f,_){_.reversedDepth===!0&&(p=-p);let b=o(h,m,A,x,p,f);A.transmission>0?i.push(b):A.transparent===!0?s.push(b):e.push(b)}function c(h,m,A,x,p,f){let _=o(h,m,A,x,p,f);A.transmission>0?i.unshift(_):A.transparent===!0?s.unshift(_):e.unshift(_)}function u(h,m){e.length>1&&e.sort(h||N1),i.length>1&&i.sort(m||Bm),s.length>1&&s.sort(m||Bm)}function d(){for(let h=t,m=n.length;h<m;h++){let A=n[h];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function F1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Tm,n.set(i,[a])):s>=r.length?(a=new Tm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function P1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Q,color:new bt};break;case"SpotLight":e={position:new Q,direction:new Q,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[t.id]=e,e}}}function U1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var O1=0;function H1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function G1(n){let t=new P1,e=U1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Q,r=new Yt,a=new Yt;function o(c){let u=0,d=0,h=0,m=0,A=0,x=0,p=0,f=0,_=0,b=0,M=0,S=0,y=0,g=0,w=0,R=0;c.sort(H1);for(let F=0,I=c.length;F<I;F++){let E=c[F],L=E.color,D=E.intensity,k=E.distance,U=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ws?U=E.shadow.map.texture:U=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=L.r*D,d+=L.g*D,h+=L.b*D;else if(E.isSunLight){let G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let P=E.shadow,q=e.get(E);q.shadowIntensity=P.intensity,q.shadowBias=P.bias,q.shadowNormalBias=P.normalBias,q.shadowRadius=P.radius,q.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),i.sunShadow[A]=q,i.sunShadowMap[A]=U;let et=P.getViewportCount();for(let ut=0;ut<et;ut++)i.sunShadowMatrix[x+ut]=P.getMatrix(ut),i.sunShadowCascade[x+ut]=P._cascadeData[ut];x+=et,A++}i.sun[m]=G,m++}else if(E.isDirectionalLight){let G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let P=E.shadow,q=e.get(E);q.shadowIntensity=P.intensity,q.shadowBias=P.bias,q.shadowNormalBias=P.normalBias,q.shadowRadius=P.radius,q.shadowMapSize=P.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=E.shadow.matrix,S++}i.directional[p]=G,p++}else if(E.isSpotLight){let G=t.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(L).multiplyScalar(D),G.distance=k,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,i.spot[_]=G;let P=E.shadow;if(E.map&&(i.spotLightMap[w]=E.map,w++,P.updateMatrices(E),E.castShadow&&R++),i.spotLightMatrix[_]=P.matrix,E.castShadow){let q=e.get(E);q.shadowIntensity=P.intensity,q.shadowBias=P.bias,q.shadowNormalBias=P.normalBias,q.shadowRadius=P.radius,q.shadowMapSize=P.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=U,g++}_++}else if(E.isRectAreaLight){let G=t.get(E);G.color.copy(L).multiplyScalar(D),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),i.rectArea[b]=G,b++}else if(E.isPointLight){let G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){let P=E.shadow,q=e.get(E);q.shadowIntensity=P.intensity,q.shadowBias=P.bias,q.shadowNormalBias=P.normalBias,q.shadowRadius=P.radius,q.shadowMapSize=P.mapSize,q.shadowCameraNear=P.camera.near,q.shadowCameraFar=P.camera.far,i.pointShadow[f]=q,i.pointShadowMap[f]=U,i.pointShadowMatrix[f]=E.shadow.matrix,y++}i.point[f]=G,f++}else if(E.isHemisphereLight){let G=t.get(E);G.skyColor.copy(E.color).multiplyScalar(D),G.groundColor.copy(E.groundColor).multiplyScalar(D),i.hemi[M]=G,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let T=i.hash;(T.sunLength!==m||T.directionalLength!==p||T.pointLength!==f||T.spotLength!==_||T.rectAreaLength!==b||T.hemiLength!==M||T.numSunShadows!==A||T.numDirectionalShadows!==S||T.numPointShadows!==y||T.numSpotShadows!==g||T.numSpotMaps!==w)&&(i.sun.length=m,i.directional.length=p,i.spot.length=_,i.rectArea.length=b,i.point.length=f,i.hemi.length=M,i.sunShadow.length=A,i.sunShadowMap.length=A,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,T.sunLength=m,T.directionalLength=p,T.pointLength=f,T.spotLength=_,T.rectAreaLength=b,T.hemiLength=M,T.numSunShadows=A,T.numDirectionalShadows=S,T.numPointShadows=y,T.numSpotShadows=g,T.numSpotMaps=w,i.version=O1++)}function l(c,u){let d=0,h=0,m=0,A=0,x=0,p=0,f=u.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let M=c[_];if(M.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(f),d++}else if(M.isDirectionalLight){let S=i.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),h++}else if(M.isSpotLight){let S=i.spot[A];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),A++}else if(M.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let S=i.point[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),m++}else if(M.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:i}}function Im(n){let t=new G1(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function k1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Im(n),t.set(s,[o])):r>=a.length?(o=new Im(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`,V1=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],J1=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Rm=new Yt,no=new Q,jh=new Q;function W1(n,t,e){let i=new ms,s=new Xt,r=new Xt,a=new pe,o=new Ul,l=new Ol,c={},u=e.maxTextureSize,d={[Bi]:$e,[$e]:Bi,[We]:We},h=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Q1,fragmentShader:z1}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let A=new Ce;A.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(A,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let f=this.type;this.render=function(y,g,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===bp&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let R=n.getRenderTarget(),T=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),I=n.state;I.setBlending($s),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let E=f!==this.type;E&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=y.length;L<D;L++){let k=y[L],U=k.shadow;if(U===void 0){Ht("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();s.multiply(G),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,U.mapSize.y=r.y));let P=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=P,U.map===null||E===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Kr){if(k.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ge(s.x,s.y,{format:ws,type:Mn,minFilter:Ne,magFilter:Ne,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new qi(s.x,s.y,Nn),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=_i,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Be,U.map.depthTexture.magFilter=Be}else k.isPointLight?(U.map=new sr(s.x),U.map.depthTexture=new Qa(s.x,hi)):(U.map=new Ge(s.x,s.y),U.map.depthTexture=new qi(s.x,s.y,hi)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=_i,this.type===Zs?(U.map.depthTexture.compareFunction=P?Qh:kh,U.map.depthTexture.minFilter=Ne,U.map.depthTexture.magFilter=Ne):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Be,U.map.depthTexture.magFilter=Be);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,w);let et=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let ut=0;ut<q;ut++){let St=U.getCamera(ut);if(k.isPointLight){let H=U.camera,V=U.matrix,Y=k.distance||H.far;Y!==H.far&&(H.far=Y,H.updateProjectionMatrix()),no.setFromMatrixPosition(k.matrixWorld),H.position.copy(no),jh.copy(H.position),jh.add(V1[ut]),H.up.copy(J1[ut]),H.lookAt(jh),H.updateMatrixWorld(),V.makeTranslation(-no.x,-no.y,-no.z),Rm.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Rm,H.coordinateSystem,H.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,ut),n.clear();else{ut===0&&(n.setRenderTarget(U.map),n.clear());let H=U.getViewport(ut);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),I.viewport(a)}i=U.getFrustum(ut),M(g,w,St,k,et,this.type)}U.isPointLightShadow!==!0&&this.type===Kr&&_(U,w),U.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(R,T,F)};function _(y,g){let w=t.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ge(s.x,s.y,{format:ws,type:Mn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(g,null,w,h,x,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(g,null,w,m,x,null)}function b(y,g,w,R){let T=null,F=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(F!==void 0)T=F;else if(T=w.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let I=T.uuid,E=g.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let D=L[E];D===void 0&&(D=T.clone(),L[E]=D,g.addEventListener("dispose",S)),T=D}if(T.visible=g.visible,T.wireframe=g.wireframe,R===Kr?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:d[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=n.properties.get(T);I.light=w}return T}function M(y,g,w,R,T,F){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&F===Kr)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let L=t.update(y),D=y.material;if(Array.isArray(D)){let k=L.groups;for(let U=0,G=k.length;U<G;U++){let P=k[U],q=D[P.materialIndex];if(q&&q.visible){let et=b(y,q,R,F);y.onBeforeShadow(n,y,g,w,L,et,P),n.renderBufferDirect(w,null,L,et,y,P),y.onAfterShadow(n,y,g,w,L,et,P)}}}else if(D.visible){let k=b(y,D,R,F);y.onBeforeShadow(n,y,g,w,L,k,null),n.renderBufferDirect(w,null,L,k,y,null),y.onAfterShadow(n,y,g,w,L,k,null)}}let E=y.children;for(let L=0,D=E.length;L<D;L++)M(E[L],g,w,R,T,F)}function S(y){y.target.removeEventListener("dispose",S);for(let w in c){let R=c[w],T=y.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function K1(n,t){function e(){let N=!1,j=new pe,ot=null,dt=new pe(0,0,0,0);return{setMask:function(vt){ot!==vt&&!N&&(n.colorMask(vt,vt,vt,vt),ot=vt)},setLocked:function(vt){N=vt},setClear:function(vt,yt,kt,lt,jt){jt===!0&&(vt*=lt,yt*=lt,kt*=lt),j.set(vt,yt,kt,lt),dt.equals(j)===!1&&(n.clearColor(vt,yt,kt,lt),dt.copy(j))},reset:function(){N=!1,ot=null,dt.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,ot=null,dt=null,vt=null;return{setReversed:function(yt){if(j!==yt){let kt=t.get("EXT_clip_control");yt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),j=yt;let lt=vt;vt=null,this.setClear(lt)}},getReversed:function(){return j},setTest:function(yt){yt?Z(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(yt){ot!==yt&&!N&&(n.depthMask(yt),ot=yt)},setFunc:function(yt){if(j&&(yt=sm[yt]),dt!==yt){switch(yt){case xl:n.depthFunc(n.NEVER);break;case vl:n.depthFunc(n.ALWAYS);break;case Ml:n.depthFunc(n.LESS);break;case ds:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case wl:n.depthFunc(n.GEQUAL);break;case Cl:n.depthFunc(n.GREATER);break;case _l:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=yt}},setLocked:function(yt){N=yt},setClear:function(yt){vt!==yt&&(vt=yt,j&&(yt=1-yt),n.clearDepth(yt))},reset:function(){N=!1,ot=null,dt=null,vt=null,j=!1}}}function s(){let N=!1,j=null,ot=null,dt=null,vt=null,yt=null,kt=null,lt=null,jt=null;return{setTest:function(Lt){N||(Lt?Z(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(Lt){j!==Lt&&!N&&(n.stencilMask(Lt),j=Lt)},setFunc:function(Lt,wt,$t){(ot!==Lt||dt!==wt||vt!==$t)&&(n.stencilFunc(Lt,wt,$t),ot=Lt,dt=wt,vt=$t)},setOp:function(Lt,wt,$t){(yt!==Lt||kt!==wt||lt!==$t)&&(n.stencilOp(Lt,wt,$t),yt=Lt,kt=wt,lt=$t)},setLocked:function(Lt){N=Lt},setClear:function(Lt){jt!==Lt&&(n.clearStencil(Lt),jt=Lt)},reset:function(){N=!1,j=null,ot=null,dt=null,vt=null,yt=null,kt=null,lt=null,jt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},m=new WeakMap,A=[],x=null,p=!1,f=null,_=null,b=null,M=null,S=null,y=null,g=null,w=new bt(0,0,0),R=0,T=!1,F=null,I=null,E=null,L=null,D=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(P)[1]),U=G>=1):P.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),U=G>=2);let q=null,et={},ut=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),H=new pe().fromArray(ut),V=new pe().fromArray(St);function Y(N,j,ot,dt){let vt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(N,yt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<ot;kt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(j+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return yt}let rt={};rt[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),rt[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),rt[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),a.setFunc(ds),fe(!1),_n(yh),Z(n.CULL_FACE),xe($s);function Z(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function st(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Mt(N,j){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===j&&h[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),h[n.DRAW_FRAMEBUFFER]=j,h[n.READ_FRAMEBUFFER]=j,!0):h[N]===j?!1:(n.bindFramebuffer(N,j),h[N]=j,!0)}function it(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function Et(N,j){let ot=A,dt=!1;if(N){ot=m.get(j),ot===void 0&&(ot=[],m.set(j,ot));let vt=N.textures;if(ot.length!==vt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,kt=vt.length;yt<kt;yt++)ot[yt]=n.COLOR_ATTACHMENT0+yt;ot.length=vt.length,dt=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,dt=!0);dt&&n.drawBuffers(ot)}function Wt(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let Ot={[tr]:n.FUNC_ADD,[Ep]:n.FUNC_SUBTRACT,[Bp]:n.FUNC_REVERSE_SUBTRACT};Ot[Tp]=n.MIN,Ot[Ip]=n.MAX;let Le={[Rp]:n.ZERO,[Dp]:n.ONE,[Lp]:n.SRC_COLOR,[_h]:n.SRC_ALPHA,[Hp]:n.SRC_ALPHA_SATURATE,[Up]:n.DST_COLOR,[Fp]:n.DST_ALPHA,[Np]:n.ONE_MINUS_SRC_COLOR,[bh]:n.ONE_MINUS_SRC_ALPHA,[Op]:n.ONE_MINUS_DST_COLOR,[Pp]:n.ONE_MINUS_DST_ALPHA,[Gp]:n.CONSTANT_COLOR,[kp]:n.ONE_MINUS_CONSTANT_COLOR,[Qp]:n.CONSTANT_ALPHA,[zp]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(N,j,ot,dt,vt,yt,kt,lt,jt,Lt){if(N===$s){p===!0&&(st(n.BLEND),p=!1);return}if(p===!1&&(Z(n.BLEND),p=!0),N!==Sp){if(N!==f||Lt!==T){if((_!==tr||S!==tr)&&(n.blendEquation(n.FUNC_ADD),_=tr,S=tr),Lt)switch(N){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ui:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qt("WebGLState: Invalid blending: ",N);break}else switch(N){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ui:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wh:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",N);break}b=null,M=null,y=null,g=null,w.set(0,0,0),R=0,f=N,T=Lt}return}vt=vt||j,yt=yt||ot,kt=kt||dt,(j!==_||vt!==S)&&(n.blendEquationSeparate(Ot[j],Ot[vt]),_=j,S=vt),(ot!==b||dt!==M||yt!==y||kt!==g)&&(n.blendFuncSeparate(Le[ot],Le[dt],Le[yt],Le[kt]),b=ot,M=dt,y=yt,g=kt),(lt.equals(w)===!1||jt!==R)&&(n.blendColor(lt.r,lt.g,lt.b,jt),w.copy(lt),R=jt),f=N,T=!1}function rn(N,j){N.side===We?st(n.CULL_FACE):Z(n.CULL_FACE);let ot=N.side===$e;j&&(ot=!ot),fe(ot),N.blending===Ms&&N.transparent===!1?xe($s):xe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let dt=N.stencilWrite;o.setTest(dt),dt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),In(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function fe(N){F!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),F=N)}function _n(N){N!==Cp?(Z(n.CULL_FACE),N!==I&&(N===yh?n.cullFace(n.BACK):N===_p?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),I=N}function en(N){N!==E&&(U&&n.lineWidth(N),E=N)}function In(N,j,ot){N?(Z(n.POLYGON_OFFSET_FILL),(L!==j||D!==ot)&&(L=j,D=ot,a.getReversed()&&(j=-j,ot=-ot),n.polygonOffset(j,ot))):st(n.POLYGON_OFFSET_FILL)}function Gn(N){N?Z(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function kn(N){N===void 0&&(N=n.TEXTURE0+k-1),q!==N&&(n.activeTexture(N),q=N)}function z(N,j,ot){ot===void 0&&(q===null?ot=n.TEXTURE0+k-1:ot=q);let dt=et[ot];dt===void 0&&(dt={type:void 0,texture:void 0},et[ot]=dt),(dt.type!==N||dt.texture!==j)&&(q!==ot&&(n.activeTexture(ot),q=ot),n.bindTexture(N,j||rt[N]),dt.type=N,dt.texture=j)}function Qn(){let N=et[q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function be(){try{n.compressedTexImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function Se(){try{n.compressedTexImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function mt(){try{n.texSubImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function Qe(){try{n.texSubImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function B(){try{n.texStorage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function v(){try{n.texStorage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function J(){try{n.texImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function at(){try{n.texImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function nt(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function ft(N,j){d[N]!==j&&(n.pixelStorei(N,j),d[N]=j)}function gt(N){H.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),H.copy(N))}function $(N){V.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),V.copy(N))}function tt(N,j){let ot=c.get(j);ot===void 0&&(ot=new WeakMap,c.set(j,ot));let dt=ot.get(N);dt===void 0&&(dt=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,dt,dt),ot.set(N,dt))}function pt(N,j,ot){let vt=c.get(j).get(N);l[vt]!==ot&&(n.bindBufferBase(n.UNIFORM_BUFFER,vt,ot),l[vt]=ot)}function Bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},q=null,et={},h={},l={},m=new WeakMap,A=[],x=null,p=!1,f=null,_=null,b=null,M=null,S=null,y=null,g=null,w=new bt(0,0,0),R=0,T=!1,F=null,I=null,E=null,L=null,D=null,H.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:st,bindFramebuffer:Mt,getBoundFramebuffer:it,drawBuffers:Et,useProgram:Wt,setBlending:xe,setMaterial:rn,setFlipSided:fe,setCullFace:_n,setLineWidth:en,setPolygonOffset:In,setScissorTest:Gn,activeTexture:kn,bindTexture:z,unbindTexture:Qn,compressedTexImage2D:be,compressedTexImage3D:Se,texImage2D:J,texImage3D:at,pixelStorei:ft,getParameter:nt,updateUBOMapping:tt,uniformBlockBinding:pt,texStorage2D:B,texStorage3D:v,texSubImage2D:mt,texSubImage3D:Qe,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Kt,scissor:gt,viewport:$,reset:Bt}}function X1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,u=new WeakMap,d=new Set,h,m=new WeakMap,A=new Set,x=new FinalizationRegistry(B=>A.delete(B)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(B,v){return p?new OffscreenCanvas(B,v):Ra("canvas")}function _(B,v,J){let at=1,nt=Kt(B);if((nt.width>J||nt.height>J)&&(at=J/Math.max(nt.width,nt.height)),at<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ft=Math.floor(at*nt.width),gt=Math.floor(at*nt.height);h===void 0&&(h=f(ft,gt));let $=v?f(ft,gt):h;return $.width=ft,$.height=gt,$.getContext("2d").drawImage(B,0,0,ft,gt),Ht("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ft+"x"+gt+")."),$}else return"data"in B&&Ht("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),B;return B}function b(B){return B.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function M(B){n.generateMipmap(B)}function S(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(B,v,J,at,nt,ft=!1){if(B!==null){if(n[B]!==void 0)return n[B];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let gt;at&&(gt=t.get("EXT_texture_norm16"),gt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===n.RED&&(J===n.FLOAT&&($=n.R32F),J===n.HALF_FLOAT&&($=n.R16F),J===n.UNSIGNED_BYTE&&($=n.R8),J===n.UNSIGNED_SHORT&&gt&&($=gt.R16_EXT),J===n.SHORT&&gt&&($=gt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&($=n.R8UI),J===n.UNSIGNED_SHORT&&($=n.R16UI),J===n.UNSIGNED_INT&&($=n.R32UI),J===n.BYTE&&($=n.R8I),J===n.SHORT&&($=n.R16I),J===n.INT&&($=n.R32I)),v===n.RG&&(J===n.FLOAT&&($=n.RG32F),J===n.HALF_FLOAT&&($=n.RG16F),J===n.UNSIGNED_BYTE&&($=n.RG8),J===n.UNSIGNED_SHORT&&gt&&($=gt.RG16_EXT),J===n.SHORT&&gt&&($=gt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&($=n.RG8UI),J===n.UNSIGNED_SHORT&&($=n.RG16UI),J===n.UNSIGNED_INT&&($=n.RG32UI),J===n.BYTE&&($=n.RG8I),J===n.SHORT&&($=n.RG16I),J===n.INT&&($=n.RG32I)),v===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&($=n.RGB8UI),J===n.UNSIGNED_SHORT&&($=n.RGB16UI),J===n.UNSIGNED_INT&&($=n.RGB32UI),J===n.BYTE&&($=n.RGB8I),J===n.SHORT&&($=n.RGB16I),J===n.INT&&($=n.RGB32I)),v===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&($=n.RGBA8UI),J===n.UNSIGNED_SHORT&&($=n.RGBA16UI),J===n.UNSIGNED_INT&&($=n.RGBA32UI),J===n.BYTE&&($=n.RGBA8I),J===n.SHORT&&($=n.RGBA16I),J===n.INT&&($=n.RGBA32I)),v===n.RGB&&(J===n.UNSIGNED_SHORT&&gt&&($=gt.RGB16_EXT),J===n.SHORT&&gt&&($=gt.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),v===n.RGBA){let tt=ft?Ia:re.getTransfer(nt);J===n.FLOAT&&($=n.RGBA32F),J===n.HALF_FLOAT&&($=n.RGBA16F),J===n.UNSIGNED_BYTE&&($=tt===de?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&gt&&($=gt.RGBA16_EXT),J===n.SHORT&&gt&&($=gt.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function g(B,v){let J;return B?v===null||v===hi||v===er?J=n.DEPTH24_STENCIL8:v===Nn?J=n.DEPTH32F_STENCIL8:v===Xr&&(J=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===hi||v===er?J=n.DEPTH_COMPONENT24:v===Nn?J=n.DEPTH_COMPONENT32F:v===Xr&&(J=n.DEPTH_COMPONENT16),J}function w(B,v){return b(B)===!0||B.isFramebufferTexture&&B.minFilter!==Be&&B.minFilter!==Ne?Math.log2(Math.max(v.width,v.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?v.mipmaps.length:1}function R(B){let v=new WeakRef(B);i.get(B).__ref=v,A.add(v),x.register(B,v,v)}function T(B){let v=i.get(B).__ref;v!==void 0&&(A.delete(v),x.unregister(v))}function F(B){E(B.target)}function I(B){L(B.target)}function E(B){B.removeEventListener("dispose",F),T(B),k(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&d.delete(B)}function L(B){B.removeEventListener("dispose",I),T(B),G(B)}function D(){for(let B of A){let v=B.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):E(v))}A.clear(),d.clear()}function k(B){let v=i.get(B);if(v.__webglInit===void 0)return;let J=B.source,at=m.get(J);if(at){let nt=at[v.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&U(B),Object.keys(at).length===0&&m.delete(J)}i.remove(B)}function U(B){let v=i.get(B);n.deleteTexture(v.__webglTexture);let J=B.source,at=m.get(J);delete at[v.__cacheKey],a.memory.textures--}function G(B){let v=i.get(B);v.__depthDisposeCallback&&v.__depthDisposeCallback();let J=B.depthTexture;if(J&&J.renderTarget===B&&E(J),B.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(v.__webglFramebuffer[nt]))for(let ft=0;ft<v.__webglFramebuffer[nt].length;ft++)n.deleteFramebuffer(v.__webglFramebuffer[nt][ft]);else n.deleteFramebuffer(v.__webglFramebuffer[nt]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[nt])}else{if(Array.isArray(v.__webglFramebuffer))for(let nt=0;nt<v.__webglFramebuffer.length;nt++)n.deleteFramebuffer(v.__webglFramebuffer[nt]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let nt=0;nt<v.__webglColorRenderbuffer.length;nt++)v.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[nt]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let at=B.textures;for(let nt=0,ft=at.length;nt<ft;nt++){let gt=i.get(at[nt]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(at[nt])}i.remove(B)}let P=0;function q(){P=0}function et(){return P}function ut(B){P=B}function St(){let B=P;return B>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,B}function H(B){let v=[];return v.push(B.wrapS),v.push(B.wrapT),v.push(B.wrapR||0),v.push(B.magFilter),v.push(B.minFilter),v.push(B.anisotropy),v.push(B.internalFormat),v.push(B.format),v.push(B.type),v.push(B.generateMipmaps),v.push(B.mipmapsAutoUpdate),v.push(B.premultiplyAlpha),v.push(B.flipY),v.push(B.unpackAlignment),v.push(B.colorSpace),v.join()}function V(B,v){let J=i.get(B);if(B.isVideoTexture&&Qe(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&J.__version!==B.version){let at=B.image;if(at===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(J,B,v);return}}else B.isExternalTexture&&(J.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+v)}function Y(B,v){let J=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&J.__version!==B.version){xe(J,B,v);return}else B.isExternalTexture&&(J.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+v)}function rt(B,v){let J=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&J.__version!==B.version){xe(J,B,v);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+v)}function Z(B,v){let J=i.get(B);if(B.version>0&&J.__version!==B.version){rn(J,B,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+v)}let st={[Hr]:n.REPEAT,[wi]:n.CLAMP_TO_EDGE,[bl]:n.MIRRORED_REPEAT},Mt={[Be]:n.NEAREST,[Zl]:n.NEAREST_MIPMAP_NEAREST,[Fh]:n.NEAREST_MIPMAP_LINEAR,[Ne]:n.LINEAR,[Wp]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},it={[Yp]:n.NEVER,[zh]:n.ALWAYS,[jp]:n.LESS,[kh]:n.LEQUAL,[Zp]:n.EQUAL,[Qh]:n.GEQUAL,[$p]:n.GREATER,[tm]:n.NOTEQUAL};function Et(B,v){let J=v.magFilter,at=v.minFilter;if(v.type===Nn&&v.format!==_i&&v.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((J!==Be||at!==Be&&at!==Zl)&&Ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Be,at=at!==Be&&at!==Ne&&v.mipmaps.length>0?Zl:Be),n.texParameteri(B,n.TEXTURE_WRAP_S,st[v.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,st[v.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,st[v.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,Mt[J]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,Mt[at]),v.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,it[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Be||v.minFilter!==Fh&&v.minFilter!==Zi||v.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Wt(B,v){let J=!1;B.__webglInit===void 0&&(B.__webglInit=!0,v.addEventListener("dispose",F),R(v));let at=v.source,nt=m.get(at);nt===void 0&&(nt={},m.set(at,nt));let ft=H(v);if(ft!==B.__cacheKey){nt[ft]===void 0&&(nt[ft]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),nt[ft].usedTimes++;let gt=nt[B.__cacheKey];gt!==void 0&&(nt[B.__cacheKey].usedTimes--,gt.usedTimes===0&&U(v)),B.__cacheKey=ft,B.__webglTexture=nt[ft].texture}return J}function Ot(B,v,J){return Math.floor(Math.floor(B/J)/v)}function Le(B,v,J,at){let ft=B.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,J,at,v.data);else{ft.sort((Bt,N)=>Bt.start-N.start);let gt=0;for(let Bt=1;Bt<ft.length;Bt++){let N=ft[gt],j=ft[Bt],ot=N.start+N.count,dt=Ot(j.start,v.width,4),vt=Ot(N.start,v.width,4);j.start<=ot+1&&dt===vt&&Ot(j.start+j.count-1,v.width,4)===dt?N.count=Math.max(N.count,j.start+j.count-N.start):(++gt,ft[gt]=j)}ft.length=gt+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Bt=0,N=ft.length;Bt<N;Bt++){let j=ft[Bt],ot=Math.floor(j.start/4),dt=Math.ceil(j.count/4),vt=ot%v.width,yt=Math.floor(ot/v.width),kt=dt,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(n.TEXTURE_2D,0,vt,yt,kt,lt,J,at,v.data)}B.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function xe(B,v,J){let at=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(at=n.TEXTURE_3D);let nt=Wt(B,v),ft=v.source;e.bindTexture(at,B.__webglTexture,n.TEXTURE0+J);let gt=i.get(ft);if(ft.version!==gt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let lt=re.getPrimaries(re.workingColorSpace),jt=v.colorSpace===$i?null:re.getPrimaries(v.colorSpace),Lt=v.colorSpace===$i||lt===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let tt=_(v.image,!1,s.maxTextureSize);tt=Gt(v,tt);let pt=r.convert(v.format,v.colorSpace),Bt=r.convert(v.type),N=y(v.internalFormat,pt,Bt,v.normalized,v.colorSpace,v.isVideoTexture);Et(at,v);let j,ot=v.mipmaps,dt=v.isVideoTexture!==!0,vt=gt.__version===void 0||nt===!0,yt=ft.dataReady,kt=w(v,tt);if(v.isDepthTexture)N=g(v.format===Ti,v.type),vt&&(dt?e.texStorage2D(n.TEXTURE_2D,1,N,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,N,tt.width,tt.height,0,pt,Bt,null));else if(v.isDataTexture)if(ot.length>0){dt&&vt&&e.texStorage2D(n.TEXTURE_2D,kt,N,ot[0].width,ot[0].height);for(let lt=0,jt=ot.length;lt<jt;lt++)j=ot[lt],dt?yt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,pt,Bt,j.data):e.texImage2D(n.TEXTURE_2D,lt,N,j.width,j.height,0,pt,Bt,j.data);v.generateMipmaps=!1}else dt?(vt&&e.texStorage2D(n.TEXTURE_2D,kt,N,tt.width,tt.height),yt&&Le(v,tt,pt,Bt)):e.texImage2D(n.TEXTURE_2D,0,N,tt.width,tt.height,0,pt,Bt,tt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){dt&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,N,ot[0].width,ot[0].height,tt.depth);for(let lt=0,jt=ot.length;lt<jt;lt++)if(j=ot[lt],v.format!==Fn)if(pt!==null)if(dt){if(yt)if(v.layerUpdates.size>0){let Lt=qh(j.width,j.height,v.format,v.type);for(let wt of v.layerUpdates){let $t=j.data.subarray(wt*Lt/j.data.BYTES_PER_ELEMENT,(wt+1)*Lt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,wt,j.width,j.height,1,pt,$t)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,tt.depth,pt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,N,j.width,j.height,tt.depth,0,j.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,tt.depth,pt,Bt,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,N,j.width,j.height,tt.depth,0,pt,Bt,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{dt&&vt&&e.texStorage2D(n.TEXTURE_2D,kt,N,ot[0].width,ot[0].height);for(let lt=0,jt=ot.length;lt<jt;lt++)j=ot[lt],v.format!==Fn?pt!==null?dt?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,pt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,N,j.width,j.height,0,j.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?yt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,pt,Bt,j.data):e.texImage2D(n.TEXTURE_2D,lt,N,j.width,j.height,0,pt,Bt,j.data)}else if(v.isDataArrayTexture)if(dt){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,N,tt.width,tt.height,tt.depth),yt)if(v.layerUpdates.size>0){let lt=qh(tt.width,tt.height,v.format,v.type);for(let jt of v.layerUpdates){let Lt=tt.data.subarray(jt*lt/tt.data.BYTES_PER_ELEMENT,(jt+1)*lt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,tt.width,tt.height,1,pt,Bt,Lt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,pt,Bt,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,tt.width,tt.height,tt.depth,0,pt,Bt,tt.data);else if(v.isData3DTexture)dt?(vt&&e.texStorage3D(n.TEXTURE_3D,kt,N,tt.width,tt.height,tt.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,pt,Bt,tt.data)):e.texImage3D(n.TEXTURE_3D,0,N,tt.width,tt.height,tt.depth,0,pt,Bt,tt.data);else if(v.isFramebufferTexture){if(vt)if(dt)e.texStorage2D(n.TEXTURE_2D,kt,N,tt.width,tt.height);else{let lt=tt.width,jt=tt.height;for(let Lt=0;Lt<kt;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,N,lt,jt,0,pt,Bt,null),lt>>=1,jt>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let lt=n.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==lt){lt.appendChild(tt),d.add(v),lt.onpaint=$t=>{let Oe=$t.changedElements;for(let ei of d)Oe.includes(ei.image)&&(ei.needsUpdate=!0)},lt.requestPaint();return}let jt;try{jt=lt.getElementImageDefaultSize(tt)}catch($t){if($t.name!=="InvalidStateError")throw $t;lt.requestPaint();return}let Lt=Math.ceil(jt.width),wt=Math.ceil(jt.height);if(Lt===0||wt===0)return;(vt||B.__width!==Lt||B.__height!==wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Lt,wt,0,n.RGBA,n.UNSIGNED_BYTE,null),B.__width=Lt,B.__height=wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,tt,{width:Lt,height:wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ot.length>0){if(dt&&vt){let lt=Kt(ot[0]);e.texStorage2D(n.TEXTURE_2D,kt,N,lt.width,lt.height)}for(let lt=0,jt=ot.length;lt<jt;lt++)j=ot[lt],dt?yt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,pt,Bt,j):e.texImage2D(n.TEXTURE_2D,lt,N,pt,Bt,j);v.generateMipmaps=!1}else if(dt){if(vt){let lt=Kt(tt);e.texStorage2D(n.TEXTURE_2D,kt,N,lt.width,lt.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Bt,tt)}else e.texImage2D(n.TEXTURE_2D,0,N,pt,Bt,tt);b(v)&&v.mipmapsAutoUpdate===!0&&M(at),gt.__version=ft.version,v.onUpdate&&v.onUpdate(v)}B.__version=v.version}function rn(B,v,J){if(v.image.length!==6)return;let at=Wt(B,v),nt=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+J);let ft=i.get(nt);if(nt.version!==ft.__version||at===!0){e.activeTexture(n.TEXTURE0+J);let gt=re.getPrimaries(re.workingColorSpace),$=v.colorSpace===$i?null:re.getPrimaries(v.colorSpace),tt=v.colorSpace===$i||gt===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let pt=v.isCompressedTexture||v.image[0].isCompressedTexture,Bt=v.image[0]&&v.image[0].isDataTexture,N=[];for(let wt=0;wt<6;wt++)!pt&&!Bt?N[wt]=_(v.image[wt],!0,s.maxCubemapSize):N[wt]=Bt?v.image[wt].image:v.image[wt],N[wt]=Gt(v,N[wt]);let j=N[0],ot=r.convert(v.format,v.colorSpace),dt=r.convert(v.type),vt=y(v.internalFormat,ot,dt,v.normalized,v.colorSpace),yt=v.isVideoTexture!==!0,kt=ft.__version===void 0||at===!0,lt=nt.dataReady,jt=w(v,j);Et(n.TEXTURE_CUBE_MAP,v);let Lt;if(v.isDepthTexture){if(vt=g(v.format===Ti,v.type),kt)if(yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,vt,j.width,j.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,vt,j.width,j.height,0,ot,dt,null)}else if(pt){yt&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,vt,j.width,j.height);for(let wt=0;wt<6;wt++){Lt=N[wt].mipmaps;for(let $t=0;$t<Lt.length;$t++){let Oe=Lt[$t];v.format!==Fn?ot!==null?yt?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t,0,0,Oe.width,Oe.height,ot,Oe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t,vt,Oe.width,Oe.height,0,Oe.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t,0,0,Oe.width,Oe.height,ot,dt,Oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t,vt,Oe.width,Oe.height,0,ot,dt,Oe.data)}}}else{if(Lt=v.mipmaps,yt&&kt){Lt.length>0&&jt++;let wt=Kt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,vt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Bt){yt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,N[wt].width,N[wt].height,ot,dt,N[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,vt,N[wt].width,N[wt].height,0,ot,dt,N[wt].data);for(let $t=0;$t<Lt.length;$t++){let ei=Lt[$t].image[wt].image;yt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t+1,0,0,ei.width,ei.height,ot,dt,ei.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t+1,vt,ei.width,ei.height,0,ot,dt,ei.data)}}else{yt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ot,dt,N[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,vt,ot,dt,N[wt]);for(let $t=0;$t<Lt.length;$t++){let Oe=Lt[$t];yt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t+1,0,0,ot,dt,Oe.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t+1,vt,ot,dt,Oe.image[wt])}}}b(v)&&v.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ft.__version=nt.version,v.onUpdate&&v.onUpdate(v)}B.__version=v.version}function fe(B,v,J,at,nt,ft){let gt=r.convert(J.format,J.colorSpace),$=r.convert(J.type),tt=y(J.internalFormat,gt,$,J.normalized,J.colorSpace),pt=i.get(v),Bt=i.get(J);if(Bt.__renderTarget=v,!pt.__hasExternalTextures){let N=Math.max(1,v.width>>ft),j=Math.max(1,v.height>>ft);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,ft,tt,N,j,v.depth,0,gt,$,null):e.texImage2D(nt,ft,tt,N,j,0,gt,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),mt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,nt,Bt.__webglTexture,0,Se(v)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,nt,Bt.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _n(B,v,J){if(n.bindRenderbuffer(n.RENDERBUFFER,B),v.depthBuffer){let at=v.depthTexture,nt=at&&at.isDepthTexture?at.type:null,ft=g(v.stencilBuffer,nt),gt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(v),ft,v.width,v.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(v),ft,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ft,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,B)}else{let at=v.textures;for(let nt=0;nt<at.length;nt++){let ft=at[nt],gt=r.convert(ft.format,ft.colorSpace),$=r.convert(ft.type),tt=y(ft.internalFormat,gt,$,ft.normalized,ft.colorSpace);mt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(v),tt,v.width,v.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(v),tt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,tt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function en(B,v,J){let at=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(v.depthTexture);nt.__renderTarget=v;let ft=at?v.depthTexture.image[0]:v.depthTexture.image;(!nt.__webglTexture||ft.width!==v.width||ft.height!==v.height)&&(ft.width=v.width,ft.height=v.height,v.depthTexture.needsUpdate=!0),at?Z(v.depthTexture,0):V(v.depthTexture,0);let gt=nt.__webglTexture,$=Se(v),tt=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,pt=v.depthTexture.format===Ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===_i)mt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,tt,gt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,pt,tt,gt,0);else if(v.depthTexture.format===Ti)mt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,tt,gt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,pt,tt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function In(B){let v=i.get(B),J=B.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==B.depthTexture){let at=B.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),at){let nt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,at.removeEventListener("dispose",nt)};at.addEventListener("dispose",nt),v.__depthDisposeCallback=nt}v.__boundDepthTexture=at}if(B.depthTexture&&!v.__autoAllocateDepthBuffer)if(J)for(let at=0;at<6;at++)en(v.__webglFramebuffer[at],B,at);else B.texture.mipmaps.length>0?en(v.__webglFramebuffer[0],B,0):en(v.__webglFramebuffer,B,0);else if(J){v.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[at]),v.__webglDepthbuffer[at]===void 0)v.__webglDepthbuffer[at]=n.createRenderbuffer(),_n(v.__webglDepthbuffer[at],B,!1);else{let nt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=v.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,ft)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),_n(v.__webglDepthbuffer,B,!1);else{let nt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gn(B,v,J){let at=i.get(B);v!==void 0&&fe(at.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&In(B)}function kn(B){let v=B.texture,J=i.get(B),at=i.get(v);B.addEventListener("dispose",I),R(B);let nt=B.textures,ft=B.isWebGLCubeRenderTarget===!0,gt=nt.length>1;if(gt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=v.version,a.memory.textures++),ft){J.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){J.__webglFramebuffer[$]=[];for(let tt=0;tt<v.mipmaps.length;tt++)J.__webglFramebuffer[$][tt]=n.createFramebuffer()}else J.__webglFramebuffer[$]=n.createFramebuffer()}else{if(v.mipmaps.length>0){J.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)J.__webglFramebuffer[$]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(gt)for(let $=0,tt=nt.length;$<tt;$++){let pt=i.get(nt[$]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(B.samples>0&&mt(B)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let $=0;$<nt.length;$++){let tt=nt[$];J.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[$]);let pt=r.convert(tt.format,tt.colorSpace),Bt=r.convert(tt.type),N=y(tt.internalFormat,pt,Bt,tt.normalized,tt.colorSpace,B.isXRRenderTarget===!0),j=Se(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,N,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,J.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),_n(J.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),Et(n.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let tt=0;tt<v.mipmaps.length;tt++)fe(J.__webglFramebuffer[$][tt],B,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,tt);else fe(J.__webglFramebuffer[$],B,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(v)?M(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let $=0,tt=nt.length;$<tt;$++){let pt=nt[$],Bt=i.get(pt),N=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(N=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,Bt.__webglTexture),Et(N,pt),fe(J.__webglFramebuffer,B,pt,n.COLOR_ATTACHMENT0+$,N,0),b(pt)&&M(N)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&($=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,at.__webglTexture),Et($,v),v.mipmaps.length>0)for(let tt=0;tt<v.mipmaps.length;tt++)fe(J.__webglFramebuffer[tt],B,v,n.COLOR_ATTACHMENT0,$,tt);else fe(J.__webglFramebuffer,B,v,n.COLOR_ATTACHMENT0,$,0);b(v)?M($):v.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&In(B)}function z(B){let v=B.textures;for(let J=0,at=v.length;J<at;J++){let nt=v[J];if(b(nt)&&nt.mipmapsAutoUpdate===!0){let ft=S(B),gt=i.get(nt).__webglTexture;e.bindTexture(ft,gt),M(ft),e.unbindTexture()}}}let Qn=[];function be(B){if(B.samples>0){if(mt(B)===!1){let v=B.textures,J=B.width,at=B.height,nt=n.COLOR_BUFFER_BIT,ft=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(B),$=v.length>1;if($)for(let pt=0;pt<v.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<v.length;pt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Bt=i.get(v[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Bt,0)}n.blitFramebuffer(0,0,J,at,0,0,J,at,nt,n.NEAREST),l===!0&&(Qn.length=0,Qn.push(n.COLOR_ATTACHMENT0+pt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Qn.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let pt=0;pt<v.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Bt=i.get(v[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let v=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Se(B){return Math.min(s.maxSamples,B.samples)}function mt(B){let v=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Qe(B){let v=a.render.frame;u.get(B)!==v&&(u.set(B,v),B.update())}function Gt(B,v){let J=B.colorSpace,at=B.format,nt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||J!==Ta&&J!==$i&&(re.getTransfer(J)===de?(at!==Fn||nt!==Sn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",J)),v}function Kt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=q,this.getTextureUnits=et,this.setTextureUnits=ut,this.setTexture2D=V,this.setTexture2DArray=Y,this.setTexture3D=rt,this.setTextureCube=Z,this.rebindTextures=Gn,this.setupRenderTarget=kn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=In,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=mt,this.dispose=D}function q1(n,t){function e(i,s=$i){let r,a=re.getTransfer(s);if(i===Sn)return n.UNSIGNED_BYTE;if(i===tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Oh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xa)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ph)return n.BYTE;if(i===Uh)return n.SHORT;if(i===Xr)return n.UNSIGNED_SHORT;if(i===$l)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===Mn)return n.HALF_FLOAT;if(i===Hh)return n.ALPHA;if(i===qa)return n.RGB;if(i===Fn)return n.RGBA;if(i===_i)return n.DEPTH_COMPONENT;if(i===Ti)return n.DEPTH_STENCIL;if(i===nc)return n.RED;if(i===ic)return n.RED_INTEGER;if(i===ws)return n.RG;if(i===sc)return n.RG_INTEGER;if(i===rc)return n.RGBA_INTEGER;if(i===Ya||i===ja||i===Za||i===$a)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===oc||i===lc||i===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uc||i===hc||i===dc||i===fc||i===pc||i===to||i===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uc||i===hc)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fc)return r.COMPRESSED_R11_EAC;if(i===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===to)return r.COMPRESSED_RG11_EAC;if(i===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gc||i===Ac||i===xc||i===vc||i===Mc||i===yc||i===wc||i===Cc||i===_c||i===bc||i===Sc||i===Ec||i===Bc||i===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ac)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_c)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ec)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ic||i===Rc||i===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ic)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lc||i===Nc||i===eo||i===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j1=`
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

}`,rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _e({vertexShader:Y1,fragmentShader:j1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends bi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,m=null,A=null,x=typeof XRWebGLBinding<"u",p=new rd,f={},_=e.getContextAttributes(),b=null,M=null,S=[],y=[],g=new Xt,w=null,R=null,T=new An;T.viewport=new pe;let F=new An;F.viewport=new pe;let I=[T,F],E=new jl,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let V=S[H];return V===void 0&&(V=new zr,S[H]=V),V.getTargetRaySpace()},this.getControllerGrip=function(H){let V=S[H];return V===void 0&&(V=new zr,S[H]=V),V.getGripSpace()},this.getHand=function(H){let V=S[H];return V===void 0&&(V=new zr,S[H]=V),V.getHandSpace()};function k(H){let V=y.indexOf(H.inputSource);if(V===-1)return;let Y=S[V];Y!==void 0&&(Y.update(H.inputSource,H.frame,c||a),Y.dispatchEvent({type:H.type,data:H.inputSource}))}function U(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let H=0;H<S.length;H++){let V=y[H];V!==null&&(y[H]=null,S[H].disconnect(V))}L=null,D=null,p.reset();for(let H in f)delete f[H];if(t.setRenderTarget(b),m=null,h=null,d=null,s=null,M=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),R!==null){let H=R.camera;H.fov=R.fov,H.zoom=R.zoom,H.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,rt=null,Z=null;_.depth&&(Z=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=_.stencil?Ti:_i,rt=_.stencil?er:hi);let st={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(st),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Ge(h.textureWidth,h.textureHeight,{format:Fn,type:Sn,depthTexture:new qi(h.textureWidth,h.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Y={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Ge(m.framebufferWidth,m.framebufferHeight,{format:Fn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),St.setContext(s),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(H){for(let V=0;V<H.removed.length;V++){let Y=H.removed[V],rt=y.indexOf(Y);rt>=0&&(y[rt]=null,S[rt].disconnect(Y))}for(let V=0;V<H.added.length;V++){let Y=H.added[V],rt=y.indexOf(Y);if(rt===-1){for(let st=0;st<S.length;st++)if(st>=y.length){y.push(Y),rt=st;break}else if(y[st]===null){y[st]=Y,rt=st;break}if(rt===-1)break}let Z=S[rt];Z&&Z.connect(Y)}}function P(H,V){V===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(V.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let V=H.near,Y=H.far;p.texture!==null&&(p.depthNear>0&&(V=p.depthNear),p.depthFar>0&&(Y=p.depthFar)),E.near=F.near=T.near=V,E.far=F.far=T.far=Y,(L!==E.near||D!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,D=E.far),E.layers.mask=H.layers.mask|6,T.layers.mask=E.layers.mask&-5,F.layers.mask=E.layers.mask&-3;let rt=H.parent,Z=E.cameras;P(E,rt);for(let st=0;st<Z.length;st++)P(Z[st],rt);E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&H.isPerspectiveCamera&&(R={camera:H,fov:H.fov,zoom:H.zoom}),q(H,E,rt)};function q(H,V,Y){Y===null?H.matrix.copy(V.matrixWorld):(H.matrix.copy(Y.matrixWorld),H.matrix.invert(),H.matrix.multiply(V.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(V.projectionMatrix),H.projectionMatrixInverse.copy(V.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=El*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(E)},this.getCameraTexture=function(H){return f[H]};let et=null;function ut(H,V){if(u=V.getViewerPose(c||a),A=V,u!==null){let Y=u.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let rt=!1;Y.length!==E.cameras.length&&(E.cameras.length=0,rt=!0);for(let it=0;it<Y.length;it++){let Et=Y[it],Wt=null;if(m!==null)Wt=m.getViewport(Et);else{let Le=d.getViewSubImage(h,Et);Wt=Le.viewport,it===0&&(t.setRenderTargetTextures(M,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(M))}let Ot=I[it];Ot===void 0&&(Ot=new An,Ot.layers.enable(it),Ot.viewport=new pe,I[it]=Ot),Ot.matrix.fromArray(Et.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Et.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),it===0&&(E.matrix.copy(Ot.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),rt===!0&&E.cameras.push(Ot)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let it=d.getDepthInformation(Y[0]);it&&it.isValid&&it.texture&&p.init(it,s.renderState)}if(Z&&Z.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let it=0;it<Y.length;it++){let Et=Y[it].camera;if(Et){let Wt=f[Et];Wt||(Wt=new za,f[Et]=Wt);let Ot=d.getCameraImage(Et);Wt.sourceTexture=Ot}}}}for(let Y=0;Y<S.length;Y++){let rt=y[Y],Z=S[Y];rt!==null&&Z!==void 0&&Z.update(rt,V,c||a)}et&&et(H,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),A=null}let St=new Dm;St.setAnimationLoop(ut),this.setAnimationLoop=function(H){et=H},this.dispose=function(){}}},Z1=new Yt,Qm=new Vt;Qm.set(-1,0,0,0,1,0,0,0,1);function $1(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Wh(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,_,b,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),h(p,f),f.isMeshPhysicalMaterial&&m(p,f,M)):f.isMeshMatcapMaterial?(r(p,f),A(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,_,b):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===$e&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===$e&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let _=t.get(f),b=_.envMap,M=_.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Qm),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,_,b){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*_,p.scale.value=b*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,_){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$e&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let _=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ty(n,t,e,i){let s={},r={};function a(_,b){let M=b.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,b){let M=s[_.id];M===void 0&&(A(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let S=b.program;i.updateUBOMapping(_,S);let y=t.render.frame;r[_.id]!==y&&(c(_),r[_.id]=y)}function l(_){let b=n.createBuffer(),M=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],M=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let y=0,g=M.length;y<g;y++){let w=M[y];if(Array.isArray(w))for(let R=0,T=w.length;R<T;R++)u(w[R],y,R,S);else u(w,y,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,b,M,S){if(h(_,b,M,S)===!0){let y=_.__offset,g=_.value;if(Array.isArray(g)){let w=0;for(let R=0;R<g.length;R++){let T=g[R],F=x(T,!0);d(T,_.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,_.__data)}}function d(_,b,M){typeof _=="number"||typeof _=="boolean"?b[M]=_:_.isMatrix3?(b[M]=_.elements[0],b[M+1]=_.elements[1],b[M+2]=_.elements[2],b[M+3]=0,b[M+4]=_.elements[3],b[M+5]=_.elements[4],b[M+6]=_.elements[5],b[M+7]=0,b[M+8]=_.elements[6],b[M+9]=_.elements[7],b[M+10]=_.elements[8],b[M+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-M),M):_.toArray(b,M)}function h(_,b,M,S){let y=_.value,g=b+"_"+M;if(Array.isArray(y)){S[g]===void 0&&(S[g]=[]);let w=S[g],R=!1;for(let T=0;T<y.length;T++)m(y[T],w,T)===!0&&(R=!0);return R}return m(y,S,g)}function m(_,b,M){if(b[M]===void 0)return typeof _=="number"||typeof _=="boolean"?b[M]=_:ArrayBuffer.isView(_)?b[M]=_.slice():b[M]=_.clone(),!0;{let S=b[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return b[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function A(_){let b=_.uniforms,M=0,S=16;for(let g=0,w=b.length;g<w;g++){let R=Array.isArray(b[g])?b[g]:[b[g]];for(let T=0,F=R.length;T<F;T++){let I=R[T],E=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(b[g])||Array.isArray(I.value),D=M;for(let U=0,G=E.length;U<G;U++){let P=E[U],q=x(P,L),et=M%S,ut=et%q.boundary,St=et+ut;M+=ut,St!==0&&S-St<q.storage&&(M+=S-St),U===0&&(D=M),M+=q.storage}let k=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new k((M-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let y=M%S;return y>0&&(M+=S-y),_.__size=M,_.__cache={},this}function x(_,b){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let b=_.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:f}}var ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function ny(){return Ii===null&&(Ii=new Oa(ey,16,16,ws,Mn),Ii.name="DFG_LUT",Ii.minFilter=Ne,Ii.magFilter=Ne,Ii.wrapS=wi,Ii.wrapT=wi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var zc=class{constructor(t={}){let{canvas:e=em(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Sn}=t;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=a;let x=m,p=new Set([rc,sc,ic]),f=new Set([Sn,hi,Xr,er,tc,ec]),_=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,y=null,g=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,F=!1,I=null,E=null,L=null,D=null;this._outputColorSpace=nn;let k=0,U=0,G=null,P=-1,q=null,et=new pe,ut=new pe,St=null,H=new bt(0),V=0,Y=e.width,rt=e.height,Z=1,st=null,Mt=null,it=new pe(0,0,Y,rt),Et=new pe(0,0,Y,rt),Wt=!1,Ot=new ms,Le=new Rl,xe=!1,rn=!1,fe=new Yt,_n=new Q,en=new pe,In={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gn=!1;function kn(){return G===null?Z:1}let z=i;function Qn(C,O){return e.getContext(C,O)}let be,Se,mt,Qe,Gt,Kt,B,v,J,at,nt,ft,gt,$,tt,pt,Bt,N,j,ot,dt,vt,yt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),z===null){let O="webgl2";if(z=Qn(O,C),z===null)throw Qn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(C){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Qt("WebGLRenderer: "+C.message),C}function kt(){be=new fM(z),be.init(),dt=new q1(z,be),Se=new nM(z,be,t,dt),mt=new K1(z,be),Se.reversedDepthBuffer&&h&&mt.buffers.depth.setReversed(!0),E=z.createFramebuffer(),L=z.createFramebuffer(),D=z.createFramebuffer(),Qe=new gM(z),Gt=new L1,Kt=new X1(z,be,mt,Gt,Se,dt,Qe),B=new dM(T),v=new mA(z),vt=new tM(z,v),J=new pM(z,v,Qe,vt),at=new xM(z,J,v,vt,Qe),N=new AM(z,Se,Kt),tt=new iM(Gt),nt=new D1(T,B,be,Se,vt,tt),ft=new $1(T,Gt),gt=new F1,$=new k1(be),Bt=new $v(T,B,mt,at,A,l),pt=new W1(T,at,Se),yt=new ty(z,Qe,Se,mt),j=new eM(z,be,Qe),ot=new mM(z,be,Qe),Qe.programs=nt.programs,T.capabilities=Se,T.extensions=be,T.properties=Gt,T.renderLists=gt,T.shadowMap=pt,T.state=mt,T.info=Qe}x!==Sn&&(R=new MM(x,e.width,e.height,o,s,r));let lt=new ad(T,z);this.xr=lt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C===void 0||C===Z||(Z=C,this.setSize(Y,rt,!1))},this.getSize=function(C){return C.set(Y,rt)},this.setSize=function(C,O,X=!0){if(lt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=C,rt=O,e.width=Math.floor(C*Z),e.height=Math.floor(O*Z),X===!0&&(e.style.width=C+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(Y*Z,rt*Z).floor()},this.setDrawingBufferSize=function(C,O,X){Y=C,rt=O,Z=X,e.width=Math.floor(C*X),e.height=Math.floor(O*X),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,O)},this.setEffects=function(C){if(x===Sn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let O=0;O<C.length;O++)if(C[O].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(et)},this.getViewport=function(C){return C.copy(it)},this.setViewport=function(C,O,X,W){C.isVector4?it.set(C.x,C.y,C.z,C.w):it.set(C,O,X,W),mt.viewport(et.copy(it).multiplyScalar(kn()).round())},this.getScissor=function(C){return C.copy(Et)},this.setScissor=function(C,O,X,W){C.isVector4?Et.set(C.x,C.y,C.z,C.w):Et.set(C,O,X,W),mt.scissor(ut.copy(Et).multiplyScalar(kn()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(C){mt.setScissorTest(Wt=C)},this.setOpaqueSort=function(C){st=C},this.setTransparentSort=function(C){Mt=C},this.getClearColor=function(C){return C.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,X=!0){let W=0;if(C){let K=!1;if(G!==null){let At=G.texture.format;K=p.has(At)}if(K){let At=G.texture.type,It=f.has(At),xt=Bt.getClearColor(),_t=Bt.getClearAlpha(),Pt=xt.r,zt=xt.g,se=xt.b;It?(_[0]=Pt,_[1]=zt,_[2]=se,_[3]=_t,z.clearBufferuiv(z.COLOR,0,_)):(b[0]=Pt,b[1]=zt,b[2]=se,b[3]=_t,z.clearBufferiv(z.COLOR,0,b))}else W|=z.COLOR_BUFFER_BIT}O&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),R!==null&&R.dispose(),Bt.dispose(),gt.dispose(),$.dispose(),Kt.dispose(),Gt.dispose(),B.dispose(),at.dispose(),J.dispose(),vt.dispose(),yt.dispose(),nt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Df),lt.removeEventListener("sessionend",Lf),ks.stop()};function jt(C){C.preventDefault(),Da("WebGLRenderer: Context Lost."),F=!0}function Lt(){Da("WebGLRenderer: Context Restored."),F=!1;let C=Qe.autoReset,O=pt.enabled,X=pt.autoUpdate,W=pt.needsUpdate,K=pt.type;kt(),Qe.autoReset=C,pt.enabled=O,pt.autoUpdate=X,pt.needsUpdate=W,pt.type=K}function wt(C){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $t(C){let O=C.target;O.removeEventListener("dispose",$t),Oe(O)}function Oe(C){ei(C),Gt.remove(C)}function ei(C){let O=Gt.get(C).programs;O!==void 0&&(O.forEach(function(X){nt.releaseProgram(X)}),(C.isShaderMaterial||C.isNodeMaterial)&&nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,X,W,K,At){O===null&&(O=In);let It=K.isMesh&&K.matrixWorld.determinantAffine()<0,xt=Cg(C,O,X,W,K);mt.setMaterial(W,It);let _t=X.index,Pt=1;if(W.wireframe===!0){if(_t=J.getWireframeAttribute(X),_t===void 0)return;Pt=2}let zt=X.drawRange,se=X.attributes.position,Dt=zt.start*Pt,ee=(zt.start+zt.count)*Pt;At!==null&&(Dt=Math.max(Dt,At.start*Pt),ee=Math.min(ee,(At.start+At.count)*Pt)),_t!==null?(Dt=Math.max(Dt,0),ee=Math.min(ee,_t.count)):se!=null&&(Dt=Math.max(Dt,0),ee=Math.min(ee,se.count));let De=ee-Dt;if(De<0||De===1/0)return;vt.setup(K,W,xt,X,_t);let ve,ge=j;if(_t!==null&&(ve=v.get(_t),ge=ot,ge.setIndex(ve)),K.isMesh)W.wireframe===!0?(mt.setLineWidth(W.wireframeLinewidth*kn()),ge.setMode(z.LINES)):ge.setMode(z.TRIANGLES);else if(K.isLine){let an=W.linewidth;an===void 0&&(an=1),mt.setLineWidth(an*kn()),K.isLineSegments?ge.setMode(z.LINES):K.isLineLoop?ge.setMode(z.LINE_LOOP):ge.setMode(z.LINE_STRIP)}else K.isPoints?ge.setMode(z.POINTS):K.isSprite&&ge.setMode(z.TRIANGLES);if(K.isBatchedMesh)if(be.get("WEBGL_multi_draw"))ge.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let an=K._multiDrawStarts,Rt=K._multiDrawCounts,mn=K._multiDrawCount,he=_t?v.get(_t).bytesPerElement:1,Qs=Gt.get(W).currentProgram.getUniforms();for(let on=0;on<mn;on++)Qs.setValue(z,"_gl_DrawID",on),ge.render(an[on]/he,Rt[on])}else if(K.isInstancedMesh)ge.renderInstances(Dt,De,K.count);else if(X.isInstancedBufferGeometry){let an=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Rt=Math.min(X.instanceCount,an);ge.renderInstances(Dt,De,Rt)}else ge.render(Dt,De)};function Rf(C,O,X,W){I!==null&&C.isNodeMaterial&&I.setObject(W,C),xe===!0&&tt.setState(C,X,!1),C.transparent===!0&&C.side===We&&C.forceSinglePass===!1?(C.side=$e,C.needsUpdate=!0,Ma(C,O,W),C.side=Bi,C.needsUpdate=!0,Ma(C,O,W),C.side=We):Ma(C,O,W)}this.compile=function(C,O,X=null){X===null&&(X=C),I!==null&&I.renderStart(C,O,X),y=$.get(X),y.init(O),w.push(y),X.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),C!==X&&C.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights(),I!==null&&I.updateLights(y.state.lightsArray),rn=this.localClippingEnabled,xe=tt.init(this.clippingPlanes,rn),xe===!0&&tt.setGlobalState(this.clippingPlanes,O),I!==null&&pt.render(y.state.shadowsArray,X,O);let W=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let At=K.material;if(At)if(Array.isArray(At))for(let It=0;It<At.length;It++){let xt=At[It];Rf(xt,X,O,K),W.add(xt)}else Rf(At,X,O,K),W.add(At)}),y=w.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(C,O,X=null){let W=this.compile(C,O,X);return new Promise(K=>{function At(){if(W.forEach(function(It){let _t=Gt.get(It).currentProgram;(_t===void 0||_t.isReady())&&W.delete(It)}),W.size===0){K(C);return}setTimeout(At,10)}be.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Gu=null;function yg(C){Gu&&Gu(C)}function Df(){ks.stop()}function Lf(){ks.start()}let ks=new Dm;ks.setAnimationLoop(yg),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(C){Gu=C,lt.setAnimationLoop(C),C===null?ks.stop():ks.start()},lt.addEventListener("sessionstart",Df),lt.addEventListener("sessionend",Lf),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;I!==null&&I.renderStart(C,O);let X=lt.enabled===!0&&lt.isPresenting===!0,W=R!==null&&(G===null||X)&&R.begin(T,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(O),O=lt.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,O,G),y=$.get(C,w.length),y.init(O),y.state.textureUnits=Kt.getTextureUnits(),w.push(y),fe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Le.setFromArrayCamera(O):Ot.setFromProjectionMatrix(fe,Vn,O.reversedDepth),rn=this.localClippingEnabled,xe=tt.init(this.clippingPlanes,rn),S=gt.get(C,g.length),S.init(),g.push(S),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let It=T.xr.getDepthSensingMesh();It!==null&&ku(It,O,-1/0,T.sortObjects)}ku(C,O,0,T.sortObjects),S.finish(),I!==null&&I.updateLights(y.state.lightsArray),T.sortObjects===!0&&S.sort(st,Mt),Gn=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Gn&&Bt.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),xe===!0&&tt.beginShadows();let K=y.state.shadowsArray;if(pt.render(K,C,O),xe===!0&&tt.endShadows(),(W&&R.hasRenderPass())===!1){let It=S.opaque,xt=S.transmissive;if(y.setupLights(),O.isArrayCamera){let _t=O.cameras;if(xt.length>0)for(let Pt=0,zt=_t.length;Pt<zt;Pt++){let se=_t[Pt];Ff(It,xt,C,se)}Gn&&Bt.render(C);for(let Pt=0,zt=_t.length;Pt<zt;Pt++){let se=_t[Pt];Nf(S,C,se,se.viewport)}}else xt.length>0&&Ff(It,xt,C,O),Gn&&Bt.render(C),Nf(S,C,O)}G!==null&&U===0&&(Kt.updateMultisampleRenderTarget(G),Kt.updateRenderTargetMipmap(G)),W&&R.end(T),C.isScene===!0&&C.onAfterRender(T,C,O),vt.resetDefaultState(),P=-1,q=null,w.pop(),w.length>0?(y=w[w.length-1],Kt.setTextureUnits(y.state.textureUnits),xe===!0&&tt.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,I!==null&&I.renderEnd()};function ku(C,O,X,W){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){let It=O.isArrayCamera?Le:Ot;if(!C.frustumCulled||C.intersectsFrustum(It)){W&&en.setFromMatrixPosition(C.matrixWorld).applyMatrix4(fe);let xt=at.update(C),_t=C.material;_t.visible&&S.push(C,xt,_t,X,en.z,null,O)}}else if(C.isMesh||C.isLine||C.isPoints){let It=O.isArrayCamera?Le:Ot;if(!C.frustumCulled||C.intersectsFrustum(It)){let xt=at.update(C),_t=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),en.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),en.copy(xt.boundingSphere.center)),en.applyMatrix4(C.matrixWorld).applyMatrix4(fe)),Array.isArray(_t)){let Pt=xt.groups;for(let zt=0,se=Pt.length;zt<se;zt++){let Dt=Pt[zt],ee=_t[Dt.materialIndex];ee&&ee.visible&&S.push(C,xt,ee,X,en.z,Dt,O)}}else _t.visible&&S.push(C,xt,_t,X,en.z,null,O)}}}let At=C.children;for(let It=0,xt=At.length;It<xt;It++)ku(At[It],O,X,W)}function Nf(C,O,X,W){let{opaque:K,transmissive:At,transparent:It}=C;y.setupLightsView(X),xe===!0&&tt.setGlobalState(T.clippingPlanes,X),W&&mt.viewport(et.copy(W)),K.length>0&&Oo(K,O,X),At.length>0&&Oo(At,O,X),It.length>0&&Oo(It,O,X),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Ff(C,O,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[W.id]===void 0){let Dt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[W.id]=new Ge(1,1,{generateMipmaps:!0,type:Dt?Mn:Sn,minFilter:Zi,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let At=y.state.transmissionRenderTarget[W.id],It=W.viewport||et;At.setSize(It.z*T.transmissionResolutionScale,It.w*T.transmissionResolutionScale);let xt=T.getRenderTarget(),_t=T.getActiveCubeFace(),Pt=T.getActiveMipmapLevel();T.setRenderTarget(At),T.getClearColor(H),V=T.getClearAlpha(),V<1&&T.setClearColor(16777215,.5),T.clear(),Gn&&Bt.render(X);let zt=T.toneMapping;T.toneMapping=Kn;let se=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),y.setupLightsView(W),xe===!0&&tt.setGlobalState(T.clippingPlanes,W),Oo(C,X,W),Kt.updateMultisampleRenderTarget(At),Kt.updateRenderTargetMipmap(At),be.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ee=0,De=O.length;ee<De;ee++){let ve=O[ee],{object:ge,geometry:an,material:Rt,group:mn}=ve;if(Rt.side===We&&ge.layers.test(W.layers)){let he=Rt.side;Rt.side=$e,Rt.needsUpdate=!0,Pf(ge,X,W,an,Rt,mn),Rt.side=he,Rt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Kt.updateMultisampleRenderTarget(At),Kt.updateRenderTargetMipmap(At))}T.setRenderTarget(xt,_t,Pt),T.setClearColor(H,V),se!==void 0&&(W.viewport=se),T.toneMapping=zt}function Oo(C,O,X){let W=O.isScene===!0?O.overrideMaterial:null;for(let K=0,At=C.length;K<At;K++){let It=C[K],{object:xt,geometry:_t,group:Pt}=It,zt=It.material;zt.allowOverride===!0&&W!==null&&(zt=W),xt.layers.test(X.layers)&&Pf(xt,O,X,_t,zt,Pt)}}function Pf(C,O,X,W,K,At){I!==null&&K.isNodeMaterial&&I.setObject(C,K),C.onBeforeRender(T,O,X,W,K,At),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(T,O,X,W,C,At),K.transparent===!0&&K.side===We&&K.forceSinglePass===!1?(K.side=$e,K.needsUpdate=!0,T.renderBufferDirect(X,O,W,K,C,At),K.side=Bi,K.needsUpdate=!0,T.renderBufferDirect(X,O,W,K,C,At),K.side=We):T.renderBufferDirect(X,O,W,K,C,At),C.onAfterRender(T,O,X,W,K,At)}function Uf(C){let O=0;for(let X of C)X.texture!==null&&O++;return O}function Ma(C,O,X){O.isScene!==!0&&(O=In);let W=Gt.get(C),K=y.state.lights,At=y.state.shadowsArray,It=K.state.version,xt=nt.getParameters(C,K.state,At,O,X,y.state.lightProbeGridArray),_t=nt.getProgramCacheKey(xt),Pt=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let zt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=B.get(C.envMap||W.environment,zt),W.envMapRotation=W.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Pt===void 0&&(C.addEventListener("dispose",$t),Pt=new Map,W.programs=Pt,W.programVariants=new Map);let se=Pt.get(_t);if(se!==void 0){if(W.currentProgram===se&&W.lightsStateVersion===It)return Hf(C,xt),se}else xt.uniforms=nt.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,X,xt),C.onBeforeCompile(xt,T),se=nt.acquireProgram(xt,_t),Pt.set(_t,se),W.uniforms=xt.uniforms;let Dt=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=tt.uniform),Hf(C,xt),W.needsLights=bg(C),W.lightsStateVersion=It,W.needsLights&&(Dt.ambientLightColor.value=K.state.ambient,Dt.sunLights.value=K.state.sun,Dt.sunLightShadows.value=K.state.sunShadow,Dt.directionalLights.value=K.state.directional,Dt.directionalLightShadows.value=K.state.directionalShadow,Dt.spotLights.value=K.state.spot,Dt.spotLightShadows.value=K.state.spotShadow,Dt.rectAreaLights.value=K.state.rectArea,Dt.ltc_1.value=K.state.rectAreaLTC1,Dt.ltc_2.value=K.state.rectAreaLTC2,Dt.pointLights.value=K.state.point,Dt.pointLightShadows.value=K.state.pointShadow,Dt.hemisphereLights.value=K.state.hemi,Dt.sunShadowMatrix.value=K.state.sunShadowMatrix,Dt.sunShadowCascade.value=K.state.sunShadowCascade,Dt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Dt.spotLightMatrix.value=K.state.spotLightMatrix,Dt.spotLightMap.value=K.state.spotLightMap,Dt.pointShadowMatrix.value=K.state.pointShadowMatrix),W.numLightProbeGrids=Uf(y.state.lightProbeGridArray),W.currentProgram=se,W.uniformsList=null,se}function wg(C,O,X,W,K){let At=Gt.get(C),It=At.currentProgram.id+","+W+","+K,xt=At.programVariants.get(It);return xt===void 0?(xt=Ma(C,O,X),At.programVariants.set(It,xt)):(At.currentProgram=xt,At.uniformsList=null,At.outputColorSpace=W,At.toneMapping=K),xt}function Of(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=Yr.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function Hf(C,O){let X=Gt.get(C);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Cg(C,O,X,W,K){O.isScene!==!0&&(O=In),Kt.resetTextureUnits();let At=O.fog,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,xt=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:re.workingColorSpace,_t=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Pt=B.get(W.envMap||It,_t),zt=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,se=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!X.morphAttributes.position,ee=!!X.morphAttributes.normal,De=!!X.morphAttributes.color,ve=Kn;W.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ve=T.toneMapping);let ge=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,an=ge!==void 0?ge.length:0,Rt=Gt.get(W),mn=y.state.lights;if(xe===!0&&(rn===!0||C!==q)){let ye=C===q&&W.id===P;tt.setState(W,C,ye)}let he=!1,Qs=!1;W.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==mn.state.version||K.isBatchedMesh&&Rt.batching===!1||!K.isBatchedMesh&&Rt.batching===!0||K.isBatchedMesh&&Rt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Rt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Rt.instancing===!1||!K.isInstancedMesh&&Rt.instancing===!0||K.isSkinnedMesh&&Rt.skinning===!1||!K.isSkinnedMesh&&Rt.skinning===!0||K.isInstancedMesh&&Rt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Rt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Rt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Rt.instancingMorph===!1&&K.morphTexture!==null||Rt.envMap!==Pt||W.fog===!0&&Rt.fog!==At||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==tt.numPlanes||Rt.numIntersection!==tt.numIntersection)||Rt.vertexAlphas!==zt||Rt.vertexTangents!==se||Rt.morphTargets!==Dt||Rt.morphNormals!==ee||Rt.morphColors!==De||Rt.morphTargetsCount!==an||Rt.numLightProbeGrids!==Uf(y.state.lightProbeGridArray)?he=!0:(Rt.outputColorSpace!==xt||Rt.toneMapping!==ve)&&(Qs=!0):(he=!0,Rt.__version=W.version);let on=Rt.currentProgram;(he===!0||Qs===!0)&&(on=Qs===!0?wg(W,O,K,xt,ve):Ma(W,O,K),I&&W.isNodeMaterial&&I.onUpdateProgram(W,on,Rt));let Ho=!1,os=!1,zs=!1,oe=on.getUniforms(),Ze=Rt.uniforms;if(mt.useProgram(on.program)&&(Ho=!0,os=!0,zs=!0),W.id!==P&&(P=W.id,os=!0),Ho||q!==C){mt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),oe.setValue(z,"projectionMatrix",C.projectionMatrix),oe.setValue(z,"viewMatrix",C.matrixWorldInverse);let ze=oe.map.cameraPosition;ze!==void 0&&ze.setValue(z,_n.setFromMatrixPosition(C.matrixWorld)),Se.logarithmicDepthBuffer&&oe.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&oe.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),q!==C&&(q=C,os=!0,zs=!0)}if(Rt.needsLights&&(mn.state.sunShadowMap.length>0&&oe.setValue(z,"sunShadowMap",mn.state.sunShadowMap,Kt),mn.state.directionalShadowMap.length>0&&oe.setValue(z,"directionalShadowMap",mn.state.directionalShadowMap,Kt),mn.state.spotShadowMap.length>0&&oe.setValue(z,"spotShadowMap",mn.state.spotShadowMap,Kt),mn.state.pointShadowMap.length>0&&oe.setValue(z,"pointShadowMap",mn.state.pointShadowMap,Kt)),K.isSkinnedMesh){oe.setOptional(z,K,"bindMatrix"),oe.setOptional(z,K,"bindMatrixInverse");let ye=K.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),oe.setValue(z,"boneTexture",ye.boneTexture,Kt))}K.isBatchedMesh&&(oe.setOptional(z,K,"batchingTexture"),oe.setValue(z,"batchingTexture",K._matricesTexture,Kt),oe.setOptional(z,K,"batchingIdTexture"),oe.setValue(z,"batchingIdTexture",K._indirectTexture,Kt),oe.setOptional(z,K,"batchingColorTexture"),K._colorsTexture!==null&&oe.setValue(z,"batchingColorTexture",K._colorsTexture,Kt));let ni=X.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&N.update(K,X,on),(os||Rt.receiveShadow!==K.receiveShadow)&&(Rt.receiveShadow=K.receiveShadow,oe.setValue(z,"receiveShadow",K.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Ze.envMapIntensity.value=O.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=ny()),os){if(oe.setValue(z,"toneMappingExposure",T.toneMappingExposure),Rt.needsLights&&_g(Ze,zs),At&&W.fog===!0&&ft.refreshFogUniforms(Ze,At),ft.refreshMaterialUniforms(Ze,W,Z,rt,y.state.transmissionRenderTarget[C.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let ye=M,ze=0;for(let vi of y.state.lightProbeGridArray)vi.texture!==null&&(ye.textures[ze]=vi.texture,ye.min[ze]=vi.boundingBox.min,ye.max[ze]=vi.boundingBox.max,ye.resolution[ze]=vi.resolution,ye.intensity[ze]=vi.intensity,ze++);for(let vi in ye)ye[vi].length=ze;Ze.probesSH.value=ye.textures,Ze.probesMin.value=ye.min,Ze.probesMax.value=ye.max,Ze.probesResolution.value=ye.resolution,Ze.probesIntensity.value=ye.intensity}Yr.upload(z,Of(Rt),Ze,Kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Yr.upload(z,Of(Rt),Ze,Kt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&oe.setValue(z,"center",K.center),oe.setValue(z,"modelViewMatrix",K.modelViewMatrix),oe.setValue(z,"normalMatrix",K.normalMatrix),oe.setValue(z,"modelMatrix",K.matrixWorld),W.uniformsGroups!==void 0){let ye=W.uniformsGroups;for(let ze=0,vi=ye.length;ze<vi;ze++){let kf=ye[ze];yt.update(kf,on),yt.bind(kf,on)}}return on}function _g(C,O){C.ambientLightColor.needsUpdate=O,C.sunLights.needsUpdate=O,C.sunLightShadows.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function bg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,O,X){let W=Gt.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Gt.get(C.texture).__webglTexture=O,Gt.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let X=Gt.get(C);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,X=0){G=C,k=O,U=X;let W=null,K=!1,At=!1;if(C){let xt=Gt.get(C);if(xt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(z.FRAMEBUFFER,xt.__webglFramebuffer),et.copy(C.viewport),ut.copy(C.scissor),St=C.scissorTest,mt.viewport(et),mt.scissor(ut),mt.setScissorTest(St),P=-1;return}else if(xt.__webglFramebuffer===void 0)Kt.setupRenderTarget(C);else if(xt.__hasExternalTextures)Kt.rebindTextures(C,Gt.get(C.texture).__webglTexture,Gt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let zt=C.depthTexture;if(xt.__boundDepthTexture!==zt){if(zt!==null&&Gt.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(C)}}let _t=C.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(At=!0);let Pt=Gt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Pt[O])?W=Pt[O][X]:W=Pt[O],K=!0):C.samples>0&&Kt.useMultisampledRTT(C)===!1?W=Gt.get(C).__webglMultisampledFramebuffer:Array.isArray(Pt)?W=Pt[X]:W=Pt,et.copy(C.viewport),ut.copy(C.scissor),St=C.scissorTest}else et.copy(it).multiplyScalar(Z).round(),ut.copy(Et).multiplyScalar(Z).round(),St=Wt;if(X!==0&&(W=E),mt.bindFramebuffer(z.FRAMEBUFFER,W)&&mt.drawBuffers(C,W),mt.viewport(et),mt.scissor(ut),mt.setScissorTest(St),K){let xt=Gt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt.__webglTexture,X)}else if(At){let xt=O;for(let _t=0;_t<C.textures.length;_t++){let Pt=Gt.get(C.textures[_t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+_t,Pt.__webglTexture,X,xt)}}else if(C!==null&&X!==0){let xt=Gt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xt.__webglTexture,X)}P=-1};function Gf(C){let O=Gt.get(C);return(O.__readFormat!==C.format||O.__readType!==C.type)&&(O.__readFormat=C.format,O.__readType=C.type,O.__formatReadable=Se.textureFormatReadable(C.format),O.__typeReadable=Se.textureTypeReadable(C.type)),O}this.readRenderTargetPixels=function(C,O,X,W,K,At,It,xt=0){if(!(C&&C.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(_t=_t[It]),Array.isArray(_t)&&(_t=_t[0]),_t){let Pt=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,_t);try{let zt=C.textures[xt],se=zt.format,Dt=zt.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let ee=Gf(zt);if(ee.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-W&&X>=0&&X<=C.height-K&&z.readPixels(O,X,W,K,dt.convert(se),dt.convert(Dt),At)}finally{mt.bindFramebuffer(z.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(C,O,X,W,K,At,It,xt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(_t=_t[It]),Array.isArray(_t)&&(_t=_t[0]),_t)if(O>=0&&O<=C.width-W&&X>=0&&X<=C.height-K){let Pt=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,_t);let zt=C.textures[xt],se=zt.format,Dt=zt.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let ee=Gf(zt);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,De),z.bufferData(z.PIXEL_PACK_BUFFER,At.byteLength,z.STREAM_READ),z.readPixels(O,X,W,K,dt.convert(se),dt.convert(Dt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(z.READ_FRAMEBUFFER,Pt);let ve=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await im(z,ve,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,De),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,At),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(De),z.deleteSync(ve),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,X=0){let W=Math.pow(2,-X),K=Math.floor(C.image.width*W),At=Math.floor(C.image.height*W),It=O!==null?O.x:0,xt=O!==null?O.y:0;Kt.setTexture2D(C,0),mt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,It,xt,K,At),mt.unbindTexture()},this.copyTextureToTexture=function(C,O,X=null,W=null,K=0,At=0){let It,xt,_t,Pt,zt,se,Dt,ee,De,ve=C.isCompressedTexture?C.mipmaps[At]:C.image;if(X!==null)It=X.max.x-X.min.x,xt=X.max.y-X.min.y,_t=X.isBox3?X.max.z-X.min.z:1,Pt=X.min.x,zt=X.min.y,se=X.isBox3?X.min.z:0;else{let oe=Math.pow(2,-K);It=Math.floor(C.width*oe),xt=Math.floor(C.height*oe),C.isDataArrayTexture?_t=ve.depth:C.isData3DTexture?_t=Math.floor(ve.depth*oe):_t=1,Pt=0,zt=0,se=0}W!==null?(Dt=W.x,ee=W.y,De=W.z):(Dt=0,ee=0,De=0);let ge=dt.convert(O.format),an=dt.convert(O.type),Rt;O.isData3DTexture?(Kt.setTexture3D(O,0),Rt=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Kt.setTexture2DArray(O,0),Rt=z.TEXTURE_2D_ARRAY):(Kt.setTexture2D(O,0),Rt=z.TEXTURE_2D),mt.activeTexture(z.TEXTURE0),mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let mn=mt.getParameter(z.UNPACK_ROW_LENGTH),he=mt.getParameter(z.UNPACK_IMAGE_HEIGHT),Qs=mt.getParameter(z.UNPACK_SKIP_PIXELS),on=mt.getParameter(z.UNPACK_SKIP_ROWS),Ho=mt.getParameter(z.UNPACK_SKIP_IMAGES);mt.pixelStorei(z.UNPACK_ROW_LENGTH,ve.width),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve.height),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Pt),mt.pixelStorei(z.UNPACK_SKIP_ROWS,zt),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,se);let os=C.isDataArrayTexture||C.isData3DTexture,zs=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let oe=Gt.get(C),Ze=Gt.get(O),ni=Gt.get(oe.__renderTarget),ye=Gt.get(Ze.__renderTarget);mt.bindFramebuffer(z.READ_FRAMEBUFFER,ni.__webglFramebuffer),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ze=0;ze<_t;ze++)os&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(C).__webglTexture,K,se+ze),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(O).__webglTexture,At,De+ze)),z.blitFramebuffer(Pt,zt,Pt+It,zt+xt,Dt,ee,Dt+It,ee+xt,z.DEPTH_BUFFER_BIT,z.NEAREST);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||Gt.has(C)){let oe=Gt.get(C),Ze=Gt.get(O);mt.bindFramebuffer(z.READ_FRAMEBUFFER,L),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,D);for(let ni=0;ni<_t;ni++)os?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,oe.__webglTexture,K,se+ni):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,oe.__webglTexture,K),zs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ze.__webglTexture,At,De+ni):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ze.__webglTexture,At),K!==0?z.blitFramebuffer(Pt,zt,Pt+It,zt+xt,Dt,ee,Dt+It,ee+xt,z.COLOR_BUFFER_BIT,z.NEAREST):zs?z.copyTexSubImage3D(Rt,At,Dt,ee,De+ni,Pt,zt,It,xt):z.copyTexSubImage2D(Rt,At,Dt,ee,Pt,zt,It,xt);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else zs?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Rt,At,Dt,ee,De,It,xt,_t,ge,an,ve.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Rt,At,Dt,ee,De,ve.width,ve.height,_t,ge,ve.data):z.texSubImage3D(Rt,At,Dt,ee,De,It,xt,_t,ge,an,ve):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,At,Dt,ee,It,xt,ge,an,ve.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,At,Dt,ee,ve.width,ve.height,ge,ve.data):z.texSubImage2D(z.TEXTURE_2D,At,Dt,ee,It,xt,ge,an,ve);mt.pixelStorei(z.UNPACK_ROW_LENGTH,mn),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,he),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Qs),mt.pixelStorei(z.UNPACK_SKIP_ROWS,on),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ho),At===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Rt),mt.unbindTexture()},this.initRenderTarget=function(C){Gt.get(C).__webglFramebuffer===void 0&&Kt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Kt.setTextureCube(C,0):C.isData3DTexture?Kt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Kt.setTexture2DArray(C,0):Kt.setTexture2D(C,0),mt.unbindTexture()},this.resetState=function(){k=0,U=0,G=null,mt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var od=Math.PI/180,so=n=>n*n*n*(n*(6*n-15)+10),ao=(n,t,e)=>n<t?t:n>e?e:n,En=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],ro=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Me=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],$r=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Li=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},ld=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function oo(n,t,e=[0,t,0],i=0){let s=[],r=[],a=e,o=i,l=0,c=h=>[Math.sin(h),0,Math.cos(h)],u=h=>[-Math.cos(h),0,Math.sin(h)],d=(h,m)=>s.push({p:h,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,pz:l,...m});return n.forEach(([h,m,A,x],p)=>{if(r.push(s.length),l=p,h==="S"||h==="R"||h==="G"||h==="L"){let f=(h==="S"?A:{})||{},_=h==="S"?f.dy||0:A,b=Math.max(3,m),M=n[p-1],S=h==="G"?(2*M[2]/M[1]-_/b)*b/Math.PI:0,y=Math.max(2,Math.round(b/1.5)),g=a,w=c(o);for(let R=0;R<y;R++){let T=R/y,F=h==="R"?_*T*T:h==="L"?_*(2*T-T*T):h==="G"?_*T+Math.sin(Math.PI*T)*S:_*so(T);f.baches&&(F+=f.alto*.5*(1-Math.cos(2*Math.PI*f.baches*T))*so(ao(Math.min(T,1-T)*f.baches,0,1))),d(En(En(g,w,b*T),[0,1,0],F),{gap:h==="G"?1:0,boost:f.turbo||0,rampa:h==="R"||h==="L"?1:0,malla:h==="G"||h==="L"&&b*T<84||h==="R"&&T>.7?1:0})}a=En(En(g,w,b),[0,1,0],_)}else if(h==="C"){let f=x||{},_=.24,b=A*od,M=Math.sign(b),S=Math.abs(b)*m/(1-_),y=Math.round(S/1.5),g=S/y,w=6,R=a[1],T=E=>ao(Math.min(E,1-E)/_,0,1)/m,F=a,I=o;for(let E=0;E<y;E++){let L=E/y;d([F[0],R+(f.dy||0)*so(L),F[2]],{boost:f.turbo||0,bank:M*(f.peralte||0)*od*so(ao(Math.min(L,1-L)/.3,0,1))});for(let D=0;D<w;D++){let k=(E+(D+.5)/w)/y,U=M*T(k)*g/w;I-=U/2,F=En(F,c(I),g/w),I-=U/2}}o=I,a=[F[0],R+(f.dy||0),F[2]]}else if(h==="O"){let f=m,_=.2,b=2*Math.PI*f/(1-_),M=Math.round(b/1.5),S=b/M,y=6,g=c(o),w=u(o),R=E=>ao(Math.min(E,1-E)/_,0,1)/f,T=0,F=0,I=0;for(let E=0;E<M;E++){let L=E/M,D=A*so(L);d(En(En(En(a,g,T),[0,1,0],F),w,D),{up:Li(En([-g[0]*Math.sin(I),0,-g[2]*Math.sin(I)],[0,1,0],Math.cos(I))),loop:1});for(let k=0;k<y;k++){let U=R((E+(k+.5)/y)/M)*S/y;I+=U/2,T+=Math.cos(I)*S/y,F+=Math.sin(I)*S/y,I+=U/2}}a=En(En(En(a,g,T),[0,1,0],F),w,A)}}),{pts:s,p:a,yaw:o,bordes:r}}function cd(n,t,e,i,s,r,a=10.5+2,o=46){let{pts:l,N:c,length:u}=n,d=a*a;for(let h=0;h<c;h+=2){let m=l[h],A=m.p[0]-t,x=m.p[2]-e;if(A*A+x*x>d)continue;let p=Math.abs(m.s-r);if(n.abierta||(p=Math.min(p,u-p)),p>o&&s>m.p[1]-2.6&&i<m.p[1]+7)return!0}return!1}function ta(n=ld,t=14){n=n.map(h=>h.map(m=>typeof m=="object"?{...m}:m));let e=n.some(h=>h[2]&&h[2].meta);if(!e){let h=n.findIndex(p=>p[2]&&p[2].x),m=n.findIndex(p=>p[2]&&p[2].y),A=n.findIndex(p=>p[2]&&p[2].cierra),x=n.reduce((p,f)=>p+(f[0]==="C"?f[2]:0),0);if(Math.abs(x)!==360)throw new Error("el circuito gira "+x+"\xB0");if(h>=0&&m>=0){let p=f=>n.slice(0,f).reduce((_,b)=>_-(b[0]==="C"?b[2]*od:0),0);for(let f=0;f<3;f++){let _=oo(n,t).p,b=p(h),M=p(m),S=Math.sin(b)*Math.cos(M)-Math.sin(M)*Math.cos(b);n[h][1]+=(-_[0]*Math.cos(M)+_[2]*Math.sin(M))/S,n[m][1]+=(-Math.sin(b)*_[2]+Math.cos(b)*_[0])/S}A>=0&&(n[A][2].dy=(n[A][2].dy||0)+t-oo(n,t).p[1])}}let{pts:i,p:s,bordes:r}=oo(n,t),a=i.length,o=e?h=>i[h<0?0:h>=a?a-1:h]:h=>i[(h+a)%a],l=0;i.forEach((h,m)=>{h.t=Li(ro(o(m+1).p,o(m-1).p));let A=h.up||[0,1,0];if(A=Li(En(A,h.t,-Me(A,h.t))),h.bank){let x=$r(h.t,A);A=Li(En([A[0]*Math.cos(h.bank),A[1]*Math.cos(h.bank),A[2]*Math.cos(h.bank)],x,Math.sin(h.bank)))}h.up=A,h.r=Li($r(h.t,A)),h.s=l,h.len=Math.hypot(...ro(o(m+1).p,h.p))||1.5,l+=h.len}),i.forEach((h,m)=>{let A=o(m-1),x=o(m+1),p=A.len+h.len,f=ro(x.t,A.t);h.kr=Me(f,h.r)/p,h.ku=Me(f,h.up)/p,h.tw=Me(ro(x.r,A.r),h.up)/p});let c=n.findIndex(h=>h[2]&&h[2].meta),u={pts:i,length:l,N:a,layout:n,bordes:r,abierta:e,y0:t,error:e?0:Math.hypot(...ro(s,[0,t,0]))};u.s0=e?26:6,u.meta=e?i[r[c]].s:l;let d=Math.max(2,Math.min(4,Math.round((u.meta-u.s0)/850)));u.cps=[];for(let h=1;h<=d;h++){let m=u.s0+(u.meta-u.s0)*h/(d+1),A=i.findIndex(x=>x.s>=m);for(let x=0;x<200;x++){let p=[i[A+x],i[A-x]].find(f=>f&&!f.gap&&!f.loop&&!f.rampa&&!f.malla&&f.s>80&&f.s<u.meta-80&&!cd(u,f.p[0],f.p[2],f.p[1]-1,f.p[1]+14,f.s,25,60));if(p){u.cps.push(p.s);break}}}return u.cps=u.cps.filter((h,m,A)=>!m||h-A[m-1]>120),u}var ud=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0});function zm(n,t,e,i){let{pts:s,N:r}=n,a=s[t],o=s[t+1<r?t+1:n.abierta?r-1:0],l=a.len,c=e*e,u=c*e,d=2*u-3*c+1,h=(u-2*c+e)*l,m=3*c-2*u,A=(u-c)*l,x=1-e,p=i.p,f=i.t,_=i.up,b=i.r;p[0]=a.p[0]*d+a.t[0]*h+o.p[0]*m+o.t[0]*A,p[1]=a.p[1]*d+a.t[1]*h+o.p[1]*m+o.t[1]*A,p[2]=a.p[2]*d+a.t[2]*h+o.p[2]*m+o.t[2]*A;let M=a.t[0]*x+o.t[0]*e,S=a.t[1]*x+o.t[1]*e,y=a.t[2]*x+o.t[2]*e,g=1/(Math.sqrt(M*M+S*S+y*y)||1);f[0]=M*g,f[1]=S*g,f[2]=y*g,M=a.up[0]*x+o.up[0]*e,S=a.up[1]*x+o.up[1]*e,y=a.up[2]*x+o.up[2]*e;let w=M*f[0]+S*f[1]+y*f[2];M-=f[0]*w,S-=f[1]*w,y-=f[2]*w,g=1/(Math.sqrt(M*M+S*S+y*y)||1),_[0]=M*g,_[1]=S*g,_[2]=y*g,b[0]=f[1]*_[2]-f[2]*_[1],b[1]=f[2]*_[0]-f[0]*_[2],b[2]=f[0]*_[1]-f[1]*_[0];let R=i.n;return R[0]=_[0],R[1]=_[1],R[2]=_[2],i.i=t,i.k=e,i.s=a.s+l*e,i.d=i.h=0,i.kr=a.kr*x+o.kr*e,i.ku=a.ku*x+o.ku*e,i.tw=a.tw*x+o.tw*e,i.gap=a.gap,i.boost=a.boost,i.loop=a.loop,i.rampa=a.rampa,i.malla=a.malla,i}function ts(n,t,e=ud()){let{pts:i,N:s,length:r}=n;t=n.abierta?ao(t,0,r-.01):(t%r+r)%r;let a=Math.min(s-1,Math.floor(t/r*s));for(;a>0&&i[a].s>t;)a--;for(;a<s-1&&i[a+1].s<=t;)a++;return zm(n,a,Math.min(1,(t-i[a].s)/i[a].len),e)}function rr(n,t,e,i=ud()){let{pts:s,N:r,abierta:a}=n,o=e|0,l,c,u,d,h,m=0,A=0;for(let g=0;g<80;g++){if(l=s[o],c=s[o+1<r?o+1:a?r-1:0],u=t[0]-c.p[0],d=t[1]-c.p[1],h=t[2]-c.p[2],A=u*c.t[0]+d*c.t[1]+h*c.t[2],A>0){if(a&&o>=r-2){m=1,A=0;break}o=o+1<r?o+1:0;continue}if(u=t[0]-l.p[0],d=t[1]-l.p[1],h=t[2]-l.p[2],m=u*l.t[0]+d*l.t[1]+h*l.t[2],m<0){if(a&&o<=0){m=0,A=-1;break}if(o=o>0?o-1:r-1,g>40)break;continue}break}let x=m/(m-A||1);zm(n,o,x>=0?Math.min(x,1):0,i);let p=t[0]-i.p[0],f=t[1]-i.p[1],_=t[2]-i.p[2],b=i.r,M=i.up,S=i.t;i.d=p*b[0]+f*b[1]+_*b[2],i.h=p*M[0]+f*M[1]+_*M[2];let y=-i.d*i.tw/Math.max(.4,1-i.kr*i.d);if(Math.abs(y)>1e-5){u=M[0]+S[0]*y,d=M[1]+S[1]*y,h=M[2]+S[2]*y;let g=1/Math.sqrt(u*u+d*d+h*h);i.n[0]=u*g,i.n[1]=d*g,i.n[2]=h*g}return i}var ea=ud;var Wc=n=>t=>{let e=n.length-1;if(t<=n[0][0])return n[0][1];if(t>=n[e][0])return n[e][1];for(e=1;t>n[e][0];)e++;let[i,s]=n[e-1],[r,a]=n[e];return s+(a-s)*(t-i)/(r-i)},Vm=n=>t=>{let e=n.length-1;for(;e&&t<n[e][0];)e--;return n[e][1]},Nt={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},iy=Wc(Nt.lado),Jm=Wc(Nt.gira),sy=Vm(Nt.motor),ry=Vm(Nt.pared),ay=Wc(Nt.atras),oy=Wc(Nt.carga),hd=3.6,ly=(n,t)=>n>t?t:n<-t?-t:n,cy=n=>oy(1-Math.max(0,Nt.extiende-n/Nt.muelle)/Nt.recorre),Kc=n=>2*Nt.palanca*Jm(n*hd)/(4*Nt.palanca*Nt.palanca*Nt.par*Nt.rigidez)*Math.sin(Math.min(1,n/Nt.despacio)*Math.PI/2),dd=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function uy(n,t,e,i,s,r){let a=(n.reversa?i:e)>.1;if(n.espera>0&&(n.espera-=r),!s||n.espera>0)n.rpm+=(a?6e3:-3e3)*r;else{let o=Math.abs(t)*Nt.rel[1];if(n.modo===2?a&&t<3&&t>-2?n.rpm+=1e4*r:(n.rpm-=4e3*r,n.rpm<=o&&(n.rpm=o,n.modo=0)):(n.embrague=n.traza&&a?Math.min(1.15,n.embrague+(1.15-n.embrague)*.3*r):1,o=!n.reversa==!n.marcha?0:Math.abs(t)*n.embrague*Nt.rel[n.marcha],o<=n.rpm?(n.rpm-=(a?n.traza?3e3:17e3:4e3)*r,n.rpm<o&&(n.modo=0)):(n.rpm+=11500*r,n.rpm>o&&(n.modo=0)),a&&!n.reversa&&!n.modo&&t>-2&&t<3&&(n.modo=2,n.marcha||(n.marcha=1,n.espera=.025))),n.modo<2){let l=c=>{n.marcha=c,n.modo=1,n.espera=.025};n.reversa?n.marcha&&(n.modo=1,n.rpm<1e3&&l(0)):n.marcha?o>Nt.sube[n.marcha]*Nt.rpm?l(n.marcha+1):n.marcha>1&&o<Nt.baja[n.marcha]*Nt.rpm&&l(n.marcha-1):(n.modo=1,n.rpm<1e3&&l(1))}}n.rpm=n.rpm<0?0:n.rpm>Nt.rpm?Nt.rpm:n.rpm}var Cs=[0,0,0];function fd(n,t,e,i,s,r,a,o,l,c=1,u=1){let d=o[0]+o[1]+o[2]+o[3]>0;if(uy(n,t,r,a,d,l),Cs[0]=Cs[1]=Cs[2]=0,!d)return n.traza=0,n.exige=0,n.frenoF=0,Cs;let h=t*hd,m=Math.hypot(t,e),A=iy(h),x=s*Math.asin(1/(Math.abs(t)*Nt.dir1+Nt.dir0)),p=Math.cos(x),f=Math.sin(x),_=0,b=0,M=0,S=0,y=0,g=0,w=0,R=0;for(let G=0;G<4;G++){if(!(o[G]>0)){n.desl[G]=0;continue}let P=G<2,q=P?e*p-t*f:e,et=-Nt.rigidez*q,ut=A*c*cy(o[G])*(n.desl[G]?Nt.desliza*(a>.1?Nt.bloquea:1):1),St=et;n.desl[G]=0,Math.abs(et)>ut&&(n.desl[G]=_=1,St=(1-Nt.sobra)*(et>0?ut:-ut)+Nt.sobra*et),ut>0&&(y=Math.max(y,Math.abs(et)/ut)),w+=P?St*p:St,P&&(g-=St*f)}let T=m<.7?0:m<Nt.despacio?Math.sin(m/Nt.despacio*Math.PI/2):1,F=n.reversa?-1:1;for(let G of[Nt.palanca,-Nt.palanca]){let P=-Nt.rigidez*(e+i*G);Math.abs(P)>A&&(b+=2*Math.abs(P),M+=2*A,S=1),R+=2*G*(Nt.par*P+(G>0?F*T*s*Jm(h):0))}a>.1&&t<Nt.vReversa&&Math.abs(e)<2&&(n.reversa=1),r>.1&&(t>0||Math.abs(e)>2)&&(n.reversa=0),r<.1&&a<.1&&(n.reversa=t>0||Math.abs(t)<2?0:1),t>0&&n.turboT>0&&(n.reversa=0);let I=M?ly((b-M)/M,1):0,E=n.reversa?ay(h):sy(h),L=n.modo===1?0:I*Nt.patina+(1-I)*E;g+=(n.turboT>0?Nt.turbo*E:0)*u+(n.reversa?-a:r)*L*u;let D=0,k=Math.abs(t),U=t>0?a:r>.1?r:0;if(U>0&&k>0&&!(n.reversa&&t<=0&&!r)){D=(Nt.freno1*k+Nt.freno0)*U;for(let P of n.desl)P&&(D*=Nt.porRueda);let G=(t>0?Nt.freno:Nt.frenoAtras)*(_?2:1);D>G&&(D=G,S=1,n.desl[0]=n.desl[1]=n.desl[2]=n.desl[3]=1),D=Math.min(D,k/l),g-=Math.sign(t)*D*u}return n.traza=S,n.exige=y,n.frenoF=D,Cs[0]=g,Cs[1]=w,Cs[2]=R*Nt.inercia,Cs}function Wm(n,t,e,i){if(t<.001)return 0;let s=0;return(n.reversa?i:e)<.001&&(s+=Nt.suelto0/t+Nt.suelto1),n.paredT>0&&(s+=ry(t*hd)/t),s}var bs=1/240,lo=30,hy=25,Zt={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},Xn=(n,t,e)=>n<t?t:n>e?e:n,dy=(n,t,e)=>n+(t-n)*e,Xc=[[1,1],[-1,1],[1,-1],[-1,-1]],jm=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],Zm=Zt.hc+lo/(4*Zt.k+1);function ar(n,t=n.s0??6,e=0){let i={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:t,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:dd(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:t,v:30},segT:0,q2:null,T:ea(),W:ea()};return co(n,i,t,0,e),i}function co(n,t,e,i,s){let r=ts(n,e);for(let a=0;a<3;a++)t.p[a]=r.p[a]+r.r[a]*i+r.up[a]*Zt.hc,t.v[a]=r.t[a]*s,t.w[a]=0;t.f=r.t.slice(),t.u=r.up.slice(),t.l=$r(t.u,t.f),t.q=fy(t.l,t.u,t.f),t.i=r.i,t.s=e,t.d=i,t.n=r.up.slice(),t.np=null,t.suelo=4,t.air=!1,t.airT=0,t.dr=t.drOn=0,t.boostT=0,t.st=0,t.vel=s,t.fuera=t.volcado=t.parado=0,t.comp=[.06,.06,.06,.06],t.sTot=t.sTot??e,t.q2=r,t.aireG=0,t.e=dd();for(let a of[2,3,4,5])s*Nt.rel[a-1]>Nt.sube[a-1]*Nt.rpm&&(t.e.marcha=a);t.e.rpm=s*Nt.rel[t.e.marcha],t.marcha=t.e.marcha,t.cambio=0}function fy(n,t,e){let i=n[0]+t[1]+e[2],s,r,a,o,l;return i>0?(l=.5/Math.sqrt(i+1),o=.25/l,s=(t[2]-e[1])*l,r=(e[0]-n[2])*l,a=(n[1]-t[0])*l):n[0]>t[1]&&n[0]>e[2]?(l=2*Math.sqrt(1+n[0]-t[1]-e[2]),o=(t[2]-e[1])/l,s=.25*l,r=(t[0]+n[1])/l,a=(e[0]+n[2])/l):t[1]>e[2]?(l=2*Math.sqrt(1+t[1]-n[0]-e[2]),o=(e[0]-n[2])/l,s=(t[0]+n[1])/l,r=.25*l,a=(e[1]+t[2])/l):(l=2*Math.sqrt(1+e[2]-n[0]-t[1]),o=(n[1]-t[0])/l,s=(e[0]+n[2])/l,r=(e[1]+t[2])/l,a=.25*l),[s,r,a,o]}function Km(n){let[t,e,i,s]=n.q;n.l[0]=1-2*(e*e+i*i),n.l[1]=2*(t*e+s*i),n.l[2]=2*(t*i-s*e),n.u[0]=2*(t*e-s*i),n.u[1]=1-2*(t*t+i*i),n.u[2]=2*(e*i+s*t),n.f[0]=2*(t*i+s*e),n.f[1]=2*(e*i-s*t),n.f[2]=1-2*(t*t+e*e)}function Xm(n,t,e,i){let[s,r,a,o]=n.q,l=t/2,c=e/2,u=i/2,d=s+l*o+c*a-u*r,h=r+c*o+u*s-l*a,m=a+u*o+l*r-c*s,A=o-l*s-c*r-u*a,x=1/Math.hypot(d,h,m,A);n.q[0]=d*x,n.q[1]=h*x,n.q[2]=m*x,n.q[3]=A*x}function py(n,t,e,i){let s=(t*n.l[0]+e*n.l[1]+i*n.l[2])/Zt.Ix,r=(t*n.u[0]+e*n.u[1]+i*n.u[2])/Zt.Iy,a=(t*n.f[0]+e*n.f[1]+i*n.f[2])/Zt.Iz;n.w[0]+=s*n.l[0]+r*n.u[0]+a*n.f[0],n.w[1]+=s*n.l[1]+r*n.u[1]+a*n.f[1],n.w[2]+=s*n.l[2]+r*n.u[2]+a*n.f[2]}function _s(n,t,e,i,s,r=1){n.v[0]+=e,n.v[1]+=i,n.v[2]+=s,py(n,(t[1]*s-t[2]*i)*r,(t[2]*e-t[0]*s)*r,(t[0]*i-t[1]*e)*r)}function qc(n,t,e){let i=n.w[0]+n.wt[0],s=n.w[1]+n.wt[1],r=n.w[2]+n.wt[2];return(n.v[0]+s*t[2]-r*t[1])*e[0]+(n.v[1]+r*t[0]-i*t[2])*e[1]+(n.v[2]+i*t[1]-s*t[0])*e[2]}function pd(n,t,e){let i=t[1]*e[2]-t[2]*e[1],s=t[2]*e[0]-t[0]*e[2],r=t[0]*e[1]-t[1]*e[0],a=i*n.l[0]+s*n.l[1]+r*n.l[2],o=i*n.u[0]+s*n.u[1]+r*n.u[2],l=i*n.f[0]+s*n.f[1]+r*n.f[2];return 1+a*a/Zt.Ix+o*o/Zt.Iy+l*l/Zt.Iz}var uo=(n,t,e,i)=>[n.l[0]*t+n.u[0]*e+n.f[0]*i,n.l[1]*t+n.u[1]*e+n.f[1]*i,n.l[2]*t+n.u[2]*e+n.f[2]*i],qm=(n,t,e)=>n<t?0:n>e?1:1-Math.cos((n-t)/(e-t)*Math.PI/2),di=10.5,qn=[0,0,0];function Yc(n,t,e,i=bs){if(t.done)return;di=n.half||10.5,t.t+=i,t.hit=0,t.landed=0,t.raspa=Math.max(0,t.raspa-i*8);let s=Xn(+e.steer||0,-1,1),r=Nt.volante*i;t.st+=Xn(s-t.st,-r,r),t.gas=e.gas,t.brake=e.brake,Km(t);let a=rr(n,t.p,t.i,t.T);t.i=a.i,t.q2=a,t.h=a.h,t.d=a.d;let o=a.s-t.s;n.abierta||(o<-n.length/2&&(o+=n.length),o>n.length/2&&(o-=n.length)),t.s=a.s,t.sTot+=o;let l=a.n,c=t.suelo>=2;t.n=l;let u=0;if(t.wt[0]=t.wt[1]=t.wt[2]=0,c&&t.np){let b=t.np[1]*l[2]-t.np[2]*l[1],M=t.np[2]*l[0]-t.np[0]*l[2],S=t.np[0]*l[1]-t.np[1]*l[0],y=Me(t.np,l);if(Math.abs(b)+Math.abs(M)+Math.abs(S)>1e-9&&y>.5){let g=1/(1+y),w=F=>{let I=M*F[2]-S*F[1],E=S*F[0]-b*F[2],L=b*F[1]-M*F[0];return[F[0]+I+g*(M*L-S*E),F[1]+E+g*(S*I-b*L),F[2]+L+g*(b*E-M*I)]},R=w(t.v);u=((R[0]-t.v[0])*l[0]+(R[1]-t.v[1])*l[1]+(R[2]-t.v[2])*l[2])/i,t.v=R,t.w=w(t.w),Xm(t,b,M,S),Km(t),t.wt[0]=b/i,t.wt[1]=M/i,t.wt[2]=S/i;let T=-Xn(u,-1e9,Zt.cargaMax)*i;t.v[0]+=l[0]*T,t.v[1]+=l[1]*T,t.v[2]+=l[2]*T}}if(t.nc=u,t.np=c?[l[0],l[1],l[2]]:null,a.loop&&c){let b=-lo*l[1],M=.35;t.v[0]+=l[0]*(b*(1-M)-12)*i,t.v[1]+=(-lo*M+l[1]*(b*(1-M)-12))*i,t.v[2]+=l[2]*(b*(1-M)-12)*i}else t.v[1]-=(t.suelo?lo:hy)*i;t.vel=Math.hypot(t.v[0],t.v[1],t.v[2]);let d=0,h=[],m=t.comp.slice();for(let b=0;b<4;b++){let M=uo(t,Xc[b][0]*Zt.via,0,Xc[b][1]*Zt.a);qn[0]=t.p[0]+M[0],qn[1]=t.p[1]+M[1],qn[2]=t.p[2]+M[2];let S=rr(n,qn,t.i,t.W),y=Me(t.u,S.n),g=-1;if(!S.gap&&Math.abs(S.d)<di+.4&&S.h>-.9&&y>.35&&(g=Zm-S.h/y),g>0){d++;let w=qc(t,M,S.n),R=Math.max(0,Zt.k*Math.min(g,Zt.tope)+Zt.k3*Math.pow(Math.min(g,Zt.tope),3)*.5-(w<0?Zt.cb:Zt.cr)*w);_s(t,M,S.n[0]*R*i,S.n[1]*R*i,S.n[2]*R*i),t.carga[b]+=(R-t.carga[b])*Math.min(1,i*45),g>Zt.tope&&h.push([M,S.n.slice(),g-Zt.tope,pd(t,M,S.n)])}else t.carga[b]*=Math.max(0,1-i*30);t.toca[b]=g>0?1:0,t.comp[b]=Xn(g,-.06,Zt.tope+.02)}let A=t.air;t.suelo=d,t.air=d===0,t.air&&(t.airT+=i),d>=1?gy(t,e,a,i):Ay(t,e,i);let x=Math.min(1,Wm(t.e,t.vel,e.gas,e.brake)*i);t.v[0]-=t.v[0]*x,t.v[1]-=t.v[1]*x,t.v[2]-=t.v[2]*x,t.e.turboT=Math.max(0,t.e.turboT-i),t.e.paredT=Math.max(0,t.e.paredT-i),t.boostT=t.e.turboT,A&&!t.air&&t.airT>.12&&(t.landed=Math.max(t.landed,-Me(t.v,l)));let p=-Me(t.v,l);for(let b=0;b<5&&h.length;b++)for(let[M,S,y,g]of h){let w=qc(t,M,S),R=Math.min(2.5,y*14);if(w<R){let T=(R-w)/g;_s(t,M,S[0]*T,S[1]*T,S[2]*T)}}h.length&&p>6&&(t.landed=Math.max(t.landed,p)),t.air||(t.airT=0),(Me(t.u,l)<.75||t.air)&&xy(n,t,i),vy(n,t,a,i);let f=Math.hypot(t.w[0],t.w[1],t.w[2]);if(f>9)for(let b=0;b<3;b++)t.w[b]*=9/f;for(let b=0;b<3;b++)t.p[b]+=t.v[b]*i;Xm(t,t.w[0]*i,t.w[1]*i,t.w[2]*i),My(n,t,e,a,i);let _=n.meta??n.length;t.sTot>=_&&(t.done=!0,t.t-=(t.sTot-_)/Math.max(5,Me(t.v,a.t)))}var my=(n,t,e)=>{n.w[0]-=t[0]*e,n.w[1]-=t[1]*e,n.w[2]-=t[2]*e},Ym=[0,0,0,0];function gy(n,t,e,i){let s=e.n,r=n.e,a=Me(n.f,s),o=Li([n.f[0]-s[0]*a,n.f[1]-s[1]*a,n.f[2]-s[2]*a]),l=$r(o,s),c=Me(n.v,o),u=Me(n.v,l),d=-Me(n.w,s),h=Math.hypot(c,u),m=t.brake>.1;e.boost&&Math.abs(e.d)<6&&c>0&&(r.turboT=Nt.turboT);for(let R=0;R<4;R++)Ym[R]=n.toca[R]?Math.max(.01,n.carga[R]):0;let A=e.loop?1:Math.abs(n.u[1]),x=fd(r,c,u,d,n.st,t.gas,t.brake,Ym,i,qm(A,.3,.7),qm(A,.4,.7)),p=x[0],f=x[1],_=x[2],b=Kc(h);if(n.amax=Math.max(8,h*b),e.loop&&c>12){let R=Math.atan2(Me(n.v,e.r),Me(n.v,e.t));f=Xn(h*h*e.kr+h*5*(Xn(n.st*.16-e.d*.012,-.2,.2)-R)+lo*l[1]*.35,-90,90),_=Xn((f/h+6*Math.atan2(u,c)-d)*45,-40,40),n.amax=60}let M=-Zt.bajaD,S=-Zt.bajaF,y=p*i,g=f*i;_s(n,[s[0]*S,s[1]*S,s[2]*S],o[0]*y,o[1]*y,o[2]*y),_s(n,[s[0]*M,s[1]*M,s[2]*M],l[0]*g,l[1]*g,l[2]*g),my(n,s,_*i);let w=r.desl[0]+r.desl[1]+r.desl[2]+r.desl[3]>1&&h>8?Xn(Math.abs(u)/7,0,1):0;n.frenoD=m?n.frenoD+i:0,n.beta=h>3?Math.atan2(u,c):0,n.giro=n.aireG=d,n.dr+=(w-n.dr)*Math.min(1,i*14),n.drOn=w>.15?1:0,n.patina[0]=n.patina[1]=e.loop?0:r.exige,n.delta+=(n.st*dy(.46,.17,Math.min(1,h/60))-n.delta)*Math.min(1,i*30),n.marcha=Math.max(1,r.marcha),n.cambio=r.modo===1?1:0,n.rpm=r.rpm/Nt.rpm}function Ay(n,t,e){let i=n.e;fd(i,n.vel,0,0,0,t.gas,t.brake,[0,0,0,0],e),n.marcha=Math.max(1,i.marcha),n.cambio=0,n.rpm=i.rpm/Nt.rpm;let s=Me(n.w,n.l),r=-Me(n.w,n.u),a=Me(n.w,n.f),o=1,l=n.st;l*n.aireG>1e-4&&Math.abs(r)<3.14?r=n.aireG:(Math.abs(l)>.01&&Math.abs(n.aireG)>.001&&(o=3),n.aireG=r),t.brake>.01&&s>0&&(s=0);let c=o*(Zt.aire1+Zt.aire2*Math.hypot(s,r,a))*e;s-=s*c/Zt.Ix,r-=l*n.aireG>1e-4&&o===1?0:r*c/Zt.Iy,a-=a*c/Zt.Iz;for(let u=0;u<3;u++)n.w[u]=n.l[u]*s-n.u[u]*r+n.f[u]*a,n.v[u]*=1-Zt.aireV*e;n.frenoD=t.brake>.1?n.frenoD+e:0,n.giro=r,n.dr=Math.max(0,n.dr-e*2),n.drOn=0,n.patina[0]=n.patina[1]=0,n.beta=0}function xy(n,t,e){for(let[i,s]of jm)for(let r of[-.28,.55]){let a=uo(t,i*.85,r,s);qn[0]=t.p[0]+a[0],qn[1]=t.p[1]+a[1],qn[2]=t.p[2]+a[2];let o=rr(n,qn,t.i,t.W);if(o.gap||o.h>0||o.h<-1.1||Math.abs(o.d)>di+.3)continue;let l=qc(t,a,o.n),c=Math.min(3,-o.h*12);if(l>=c)continue;let u=(c-l)/pd(t,a,o.n);_s(t,a,o.n[0]*u,o.n[1]*u,o.n[2]*u,Zt.giroGolpe);let d=[t.v[0]-o.n[0]*l,t.v[1]-o.n[1]*l,t.v[2]-o.n[2]*l],h=Math.hypot(...d)||1,m=-Math.min(Zt.roceGolpe*u,h*.3)/h;_s(t,a,d[0]*m,d[1]*m,d[2]*m,Zt.giroGolpe),t.landed=Math.max(t.landed,-l),t.raspa=Math.max(t.raspa,.5)}}function vy(n,t,e,i){if(e.gap&&!e.malla||Math.abs(e.d)<di-2.9||Math.abs(e.d)>di+.6)return;let s=di-.05;for(let r=0;r<2;r++)for(let[a,o]of jm){let l=uo(t,a,-.1,o);qn[0]=t.p[0]+l[0],qn[1]=t.p[1]+l[1],qn[2]=t.p[2]+l[2];let c=rr(n,qn,t.i,t.W),u=Math.abs(c.d)-s;if(u<=0||u>2.6||c.gap&&!c.malla||c.h<(c.malla?-2:-.8)||c.h>(c.malla?7.5:2.6))continue;let d=-Math.sign(c.d),h=[c.r[0]*d,c.r[1]*d,c.r[2]*d],m=qc(t,l,h);if(!r){let A=Math.min(u,.5)*.25;for(let x=0;x<3;x++)t.p[x]+=h[x]*A}if(m<0){if(c.malla&&t.air){t.raspa=1,t.raspaLado=Math.sign(c.d);for(let f=0;f<3;f++)t.v[f]-=h[f]*m,t.w[f]*=.8;continue}let A=-m/pd(t,l,h);_s(t,l,h[0]*A,h[1]*A,h[2]*A,Zt.giroGolpe);let x=Me(t.v,c.t),p=-Math.sign(x)*Math.min(Math.abs(x),Zt.roceGolpe*A);_s(t,l,c.t[0]*p,c.t[1]*p,c.t[2]*p,Zt.giroGolpe),c.malla||(t.e.paredT=Nt.paredT),-m>1.2&&(t.hit=Math.max(t.hit,-m)),t.raspa=1,t.raspaLado=Math.sign(c.d)}}}function My(n,t,e,i,s){t.suelo===4&&!i.loop&&!i.gap&&!i.rampa&&Math.abs(t.d)<di-1.5&&t.v[0]*i.t[0]+t.v[1]*i.t[1]+t.v[2]*i.t[2]>12&&(t.segT+=s,t.segT>.25&&(t.segT=0,t.seguro={s:t.s,v:t.vel})),t.fuera=i.h<-4||Math.abs(i.d)>di+9||t.p[1]<-4.3?t.fuera+s:0,t.volcado=!t.air&&t.suelo<3||Me(t.u,i.n)<.2&&i.h<1.6?t.volcado+s:0;let r=Me(t.f,i.t);if(t.parado=(t.vel<2.5&&t.t>1.5||t.vel<14&&r<.4||r<-.3&&Me(t.v,i.t)<-3)&&e.gas>.3&&!t.air?t.parado+s:0,t.parado>.7&&Math.abs(i.d)<di&&!i.loop&&!i.gap){let a=t.sTot;co(n,t,t.s,Xn(i.d,-di+3,di-3),16),t.sTot=a,t.recoloca=1}else(t.fuera>.3||t.volcado>1.3||t.parado>.7||t.airT>4.5)&&yy(n,t)}function yy(n,t){let e=Math.max(6,t.seguro.s-45),i=ts(n,e).i,s=Xn(t.seguro.v*.8,25,62);for(let o=0;o<110;o++){let l=n.pts[n.abierta?Math.min(i+o,n.N-1):(i+o)%n.N];if(l.gap||l.loop){s=Math.max(s,64);break}}let r=t.sTot-t.s,a=e-t.s;n.abierta||(a>n.length/2&&(a-=n.length),a<-n.length/2&&(a+=n.length)),co(n,t,e,0,s),t.sTot=r+(e-a)+a,t.fell++}function md(n,t){let e=uo(n,Xc[t][0]*Zt.via,-(Zm-Math.max(0,n.comp[t])),Xc[t][1]*Zt.a);return[n.p[0]+e[0],n.p[1]+e[1],n.p[2]+e[2]]}var gd=(n,t,e,i)=>{let s=uo(n,t,e,i);return[n.p[0]+s[0],n.p[1]+s[1],n.p[2]+s[2]]};function na(n,t=()=>0,e=1){let i=n.N,s=n.abierta?l=>l<0?0:l>=i?i-1:l:l=>(l+i)%i,r=n.pts.map(l=>{let c=t(l.s);return[l.p[0]+l.r[0]*c,l.p[1]+l.r[1]*c,l.p[2]+l.r[2]*c]}),a=n.pts.map((l,c)=>{let d=r[s(c-5)],h=r[c],m=r[s(c+5)],A=Li([h[0]-d[0],h[1]-d[1],h[2]-d[2]]),x=Li([m[0]-h[0],m[1]-h[1],m[2]-h[2]]),p=(Math.hypot(h[0]-d[0],h[1]-d[1],h[2]-d[2])+Math.hypot(m[0]-h[0],m[1]-h[1],m[2]-h[2]))/2;return Me([x[0]-A[0],x[1]-A[1],x[2]-A[2]],l.r)/p}),o=n.pts.map((l,c)=>{let u=Math.abs(a[c]);if(l.loop||l.gap||u<1e-4)return 150;let d=14;for(;d<150&&d*u<Kc(d)*e*.97;)d++;return d});for(let l=0;l<2;l++)for(let c=i-1;c>=0;c--){let u=o[s(c+1)];o[c]=Math.min(o[c],Math.sqrt(u*u+80*n.pts[c].len))}return{d:n.pts.map(l=>t(l.s)),kap:a,vm:o}}function ia(n,t,e){let i=Math.max(t.vel,8),s=6+i*.2,r=ts(n,t.s+s),a=r.i,o=e?e.d[a]:0,l=[r.p[0]+r.r[0]*o-t.p[0],r.p[1]+r.r[1]*o-t.p[1],r.p[2]+r.r[2]*o-t.p[2]],c=t.q2,u=$r(Li(t.v[0]||t.v[1]||t.v[2]?t.v:t.f),c.n),d=Math.hypot(...l)||1,h=2*i*Xn(Me(l,u)/d,-1,1)/d,m=Xn((h+(h-t.giro)*.7)/Math.max(.3,Kc(i)),-1,1),A=t.vel-(e?e.vm[Math.min(n.N-1,t.i+2)]:200);return{steer:Math.abs(m)<.015?0:m,gas:A>.8?0:1,brake:A>3?1:0,digital:!1}}var wy=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},sa=["desierto","valle","costa","noche"],Cy={desierto:[["Barranco","Ca\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\xE1mpago","sin Frenos","del B\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\xFAnel"],["de Ne\xF3n","del Gato","de la Luna","del V\xE9rtigo","sin Sem\xE1foros","de Medianoche","de los Focos","del Eclipse"]]},xd={salida:"Salida",recta:"Recta",turbo:"Turbo",rapida:"Curva r\xE1pida",chicane:"Chicane",media:"Curva",horquilla:"Horquilla",bol:"Peralte",cuesta:"Cuesta",cresta:"Cresta",salto:"Salto",gran:"Gran salto",looping:"Looping",baches:"Baches",eses:"Eses",meta:"Meta"};function t0(n,t){let e=(l,c)=>l+n()*(c-l),i=(l,c,u=1)=>Math.round(e(l,c)/u)*u,s=n()<.5?-1:1,r=(l,c)=>["S",i(l[0],l[1],2),c],a=(l,c,u=.75)=>u*30*l*l/(5.77*c*c),o=t.y;return{recta:()=>[r([40,90])],turbo:()=>[["S",36,{turbo:1}],r([30,60])],rapida:()=>[["C",i(92,130,2),s*i(35,100,5),{peralte:i(8,20)}],r([16,40])],chicane:()=>{let l=i(74,96,2),c=i(35,60,5);return[["C",l,s*c,{peralte:i(5,10)}],["C",l,-s*c,{peralte:i(5,10)}],r([20,40])]},media:()=>[r([36,60]),["C",i(60,80,2),s*i(60,130,5),{peralte:i(5,14)}],r([20,40])],horquilla:()=>[r([56,80]),["C",i(44,54,2),s*i(120,180,5),{peralte:i(5,12)}],r([24,44])],bol:()=>{let l=i(160,270,10),c=o>24?-1:o<19?1:s,u=i(68,88,2);return[r([30,50]),["C",u,s*l,{peralte:i(28,38),dy:c*i(9,13)}],r([24,44])]},cuesta:()=>{let l=i(90,140,5),c=Math.min(12,a(l,88)),u=(o>30?-1:o<16?1:s)*e(.6,1)*c;return[["S",l,{dy:Math.round(u*10)/10}]]},cresta:()=>{let l=i(56,70,2),c=e(3.2,4.6);return[["S",l,{dy:Math.round(c*10)/10}],["S",l+14,{dy:-Math.round(c*10)/10}],r([30,50])]},salto:()=>[["S",36,{turbo:1}],r([26,40]),["R",40,i(9,13)/10],["G",i(22,30,2),-i(12,18)/10],["L",i(100,114,2),-i(38,52)/10],r([50,70])],gran:()=>[["S",36,{turbo:1}],r([26,36]),["R",44,i(14,18)/10],["G",i(40,52,2),-i(50,80)/10],["L",130,-i(50,64)/10],r([70,90])],looping:()=>[["S",34,{turbo:1}],r([14,26]),["O",i(24,28),s*27],r([90,110])],baches:()=>{let l=i(3,5);return[["S",l*20,{baches:l,alto:i(6,9)/10}],r([24,40])]},eses:()=>{let l=i(62,78,2),c=i(28,42,2);return[["C",l,s*c,{peralte:6}],["C",l,-s*2*c,{peralte:8}],["C",l,s*c,{peralte:6}],r([20,40])]}}}var _y={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:14,gran:10,looping:9,baches:5,eses:8},by={looping:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2};function Sy(n,t){for(let e=0;e<t.length;e+=3){let i=t[e];for(let s=0;s<n.length-45+e&&!(s>=n.length);s+=3){let r=n[s],a=r.p[0]-i.p[0],o=r.p[2]-i.p[2];if(a*a+o*o<676&&Math.abs(r.p[1]-i.p[1])<9.5)return!0}}for(let e=0;e<t.length;e+=3)for(let i=e+60;i<t.length;i+=3){let s=t[e],r=t[i],a=Math.hypot(s.p[0]-r.p[0],s.p[2]-r.p[2]);if(a<24.5&&Math.abs(s.p[1]-r.p[1])<9.5&&!(s.loop&&r.loop&&a>20))return!0}return!1}function Ey(n,t=1500){let e=13+n()*13,i=[],s=[],r=[],a=[0,e,0],o=0,l=0,c="",u={},d=0,h=(m,A)=>{let x=oo(A,0,a,o);if(Sy(s,x.pts)||x.pts.some(p=>p.p[1]<7||p.p[1]>46&&!p.loop||Math.abs(p.p[0])>620||Math.abs(p.p[2])>620))return!1;for(let p of x.pts)s.push(p);return a=x.p,o=x.yaw,l=s.length*1.5,r.push([m,i.length,A.length]),i.push(...A),!0};for(h("salida",[["S",60,{salida:1}]]),h(n()<.55?"turbo":"recta",n()<.55?[["S",36,{turbo:1}],["S",40]]:[["S",60]]);l<t;){let m=t0(n,{y:a[1]}),A=l>t*.45&&!d,x=!1;for(let p=0;p<14&&!x;p++){let f=Object.entries(_y).filter(([M])=>M!==c&&!((u[M]||0)>=(by[M]??9))&&!(M==="salto"&&c==="gran")&&!(M==="gran"&&c==="salto")&&!(/turbo|salto|gran|looping/.test(M)&&/turbo|salto|gran|looping/.test(c))&&!(A&&!/salto|gran|looping|bol/.test(M))),_=n()*f.reduce((M,S)=>M+S[1],0),b=f[0][0];for(let M of f)if(_-=M[1],_<=0){b=M[0];break}h(b,t0(n,{y:a[1]})[b]())&&(x=!0,c=b,u[b]=(u[b]||0)+1,/salto|gran|looping|bol/.test(b)&&d++)}if(!x)return null}return h("meta",[["S",60],["S",210,{meta:1}]])?{layout:i,y0:Math.round(e*10)/10,plan:r}:null}function vd(n,t=2.4){let e=10.5-t,i=n.N,s=n.length,r=null,a=null,o=0,l=c=>{if(!a)return 0;let u=a.length,d=Math.max(0,Math.min(u-1.001,c/s*i/o)),h=Math.floor(d),m=d-h,A=b=>a[b<0?0:b>=u?u-1:b],x=A(h-1),p=A(h),f=A(h+1),_=A(h+2);return Math.max(-e,Math.min(e,.5*(2*p+(f-x)*m+(2*x-5*p+4*f-_)*m*m+(3*p-x-3*f+_)*m*m*m)))};for(let[c,u]of[[32,150],[16,120],[8,60]]){let d=Math.ceil(i/c),h=new Float64Array(d),m=[];for(let p=0;p<d;p++){let f=n.pts[Math.min(i-1,p*c)];m.push(f),h[p]=l(f.s)}a=h,o=c,r=m;let A=n.abierta?p=>p<0?0:p>=d?d-1:p:p=>(p+d)%d,x=m.map((p,f)=>[p.p[0]+p.r[0]*h[f],p.p[1]+p.r[1]*h[f],p.p[2]+p.r[2]*h[f]]);for(let p=0;p<u;p++)for(let f=0;f<d;f++){let _=m[f],b=0;if(!(_.loop||_.gap||_.malla)){let M=x[A(f-2)],S=x[A(f-1)],y=x[A(f+1)],g=x[A(f+2)];for(let w=0;w<3;w++)b+=((4*(S[w]+y[w])-M[w]-g[w])/6-_.p[w])*_.r[w];b=h[f]+(b-h[f])*1.25,b=b<-e?-e:b>e?e:b}h[f]=b;for(let M=0;M<3;M++)x[f][M]=_.p[M]+_.r[M]*b}}return l}function Ad(n,t,{gas:e=1,graba:i=0,max:s=75}={}){let r=ar(n),a=[],o=[],l=0,c=0,u=0,d=-9;for(;!r.done&&r.t<s;){let h=ia(n,r,t);if(h.gas*=e,Yc(n,r,h),r.hit>2&&r.t-d>.3&&(c++,d=r.t,u=Math.max(u,r.hit)),o.length<n.cps.length&&r.sTot>=n.cps[o.length]&&o.push(Math.round(r.t*100)/100),i&&(l+=bs,l>=1/30&&(l-=1/30,a.push([Math.round(r.p[0]*100)/100,Math.round(r.p[1]*100)/100,Math.round(r.p[2]*100)/100,...r.q.map(m=>Math.round(m*1e3)/1e3)]))),r.fell>2)break}return{t:r.done?Math.round(r.t*100)/100:99,golpes:c,peor:u,caidas:r.fell,cp:o,ghost:a}}function Md(n){let t=vd(n,3),e=null,i=null;for(let[o,l]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(e&&l<1)break;let c=na(n,d=>t(d)*o,l),u=Ad(n,c,{max:e?e.t:75});u.caidas||u.golpes||e&&u.t>=e.t||(e=u,i=[o,l])}let[s,r]=i||[0,.8],a=Ad(n,na(n,o=>t(o)*s,r),{graba:1});return{t:a.t,cp:a.cp,ghost:a.ghost,golpes:a.golpes,caidas:a.caidas,f:s,k:r}}var e0=n=>[["\u{1F48E}",n],["\u{1F947}",Math.ceil(n*10.6)/10],["\u{1F948}",Math.ceil(n*11.7)/10],["\u{1F949}",Math.ceil(n*13.5)/10]];function*n0(n,{tema:t,largo:e}={}){let i=wy(n);t||=sa[Math.floor(i()*sa.length)];let[s,r]=Cy[t],a=s[Math.floor(i()*s.length)]+" "+r[Math.floor(i()*r.length)];for(let o=0;o<400;o++){let l=Ey(i,e||1500+i()*750);if(!l)continue;yield o;let c=ta(l.layout,l.y0),u=Ad(c,na(c,()=>0,.72),{gas:.8});if(yield o,u.caidas||u.golpes>1||u.t>60)continue;let d=Md(c);if(!(d.caidas||d.golpes||d.t<21||d.t>35))return{semilla:n,nombre:a,tema:t,layout:l.layout,y0:l.y0,plan:l.plan,casa:d,intentos:o+1}}return null}var i0=`(()=>{var pa=Math.PI/180,X=t=>t*t*t*(t*(6*t-15)+10),_=(t,a,o)=>t<a?a:t>o?o:t,N=(t,a,o=1)=>[t[0]+a[0]*o,t[1]+a[1]*o,t[2]+a[2]*o],Y=(t,a)=>[t[0]-a[0],t[1]-a[1],t[2]-a[2]],F=(t,a)=>t[0]*a[0]+t[1]*a[1]+t[2]*a[2],Q=(t,a)=>[t[1]*a[2]-t[2]*a[1],t[2]*a[0]-t[0]*a[2],t[0]*a[1]-t[1]*a[0]],H=t=>{let a=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/a,t[1]/a,t[2]/a]},Pa=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function J(t,a,o=[0,a,0],e=0){let p=[],n=[],s=o,i=e,r=0,h=l=>[Math.sin(l),0,Math.cos(l)],f=l=>[-Math.cos(l),0,Math.sin(l)],M=(l,m)=>p.push({p:l,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,pz:r,...m});return t.forEach(([l,m,v,x],g)=>{if(n.push(p.length),r=g,l==="S"||l==="R"||l==="G"||l==="L"){let u=(l==="S"?v:{})||{},c=l==="S"?u.dy||0:v,d=Math.max(3,m),b=t[g-1],w=l==="G"?(2*b[2]/b[1]-c/d)*d/Math.PI:0,C=Math.max(2,Math.round(d/1.5)),k=s,y=h(i);for(let G=0;G<C;G++){let L=G/C,A=l==="R"?c*L*L:l==="L"?c*(2*L-L*L):l==="G"?c*L+Math.sin(Math.PI*L)*w:c*X(L);u.baches&&(A+=u.alto*.5*(1-Math.cos(2*Math.PI*u.baches*L))*X(_(Math.min(L,1-L)*u.baches,0,1))),M(N(N(k,y,d*L),[0,1,0],A),{gap:l==="G"?1:0,boost:u.turbo||0,rampa:l==="R"||l==="L"?1:0,malla:l==="G"||l==="L"&&d*L<84||l==="R"&&L>.7?1:0})}s=N(N(k,y,d),[0,1,0],c)}else if(l==="C"){let u=x||{},c=.24,d=v*pa,b=Math.sign(d),w=Math.abs(d)*m/(1-c),C=Math.round(w/1.5),k=w/C,y=6,G=s[1],L=j=>_(Math.min(j,1-j)/c,0,1)/m,A=s,R=i;for(let j=0;j<C;j++){let P=j/C;M([A[0],G+(u.dy||0)*X(P),A[2]],{boost:u.turbo||0,bank:b*(u.peralte||0)*pa*X(_(Math.min(P,1-P)/.3,0,1))});for(let E=0;E<y;E++){let W=(j+(E+.5)/y)/C,K=b*L(W)*k/y;R-=K/2,A=N(A,h(R),k/y),R-=K/2}}i=R,s=[A[0],G+(u.dy||0),A[2]]}else if(l==="O"){let u=m,c=.2,d=2*Math.PI*u/(1-c),b=Math.round(d/1.5),w=d/b,C=6,k=h(i),y=f(i),G=j=>_(Math.min(j,1-j)/c,0,1)/u,L=0,A=0,R=0;for(let j=0;j<b;j++){let P=j/b,E=v*X(P);M(N(N(N(s,k,L),[0,1,0],A),y,E),{up:H(N([-k[0]*Math.sin(R),0,-k[2]*Math.sin(R)],[0,1,0],Math.cos(R))),loop:1});for(let W=0;W<C;W++){let K=G((j+(W+.5)/C)/b)*w/C;R+=K/2,L+=Math.cos(R)*w/C,A+=Math.sin(R)*w/C,R+=K/2}}s=N(N(N(s,k,L),[0,1,0],A),y,v)}}),{pts:p,p:s,yaw:i,bordes:n}}function Oa(t,a,o,e,p,n,s=10.5+2,i=46){let{pts:r,N:h,length:f}=t,M=s*s;for(let l=0;l<h;l+=2){let m=r[l],v=m.p[0]-a,x=m.p[2]-o;if(v*v+x*x>M)continue;let g=Math.abs(m.s-n);if(t.abierta||(g=Math.min(g,f-g)),g>i&&p>m.p[1]-2.6&&e<m.p[1]+7)return!0}return!1}function ea(t=Pa,a=14){t=t.map(l=>l.map(m=>typeof m=="object"?{...m}:m));let o=t.some(l=>l[2]&&l[2].meta);if(!o){let l=t.findIndex(g=>g[2]&&g[2].x),m=t.findIndex(g=>g[2]&&g[2].y),v=t.findIndex(g=>g[2]&&g[2].cierra),x=t.reduce((g,u)=>g+(u[0]==="C"?u[2]:0),0);if(Math.abs(x)!==360)throw new Error("el circuito gira "+x+"\\xB0");if(l>=0&&m>=0){let g=u=>t.slice(0,u).reduce((c,d)=>c-(d[0]==="C"?d[2]*pa:0),0);for(let u=0;u<3;u++){let c=J(t,a).p,d=g(l),b=g(m),w=Math.sin(d)*Math.cos(b)-Math.sin(b)*Math.cos(d);t[l][1]+=(-c[0]*Math.cos(b)+c[2]*Math.sin(b))/w,t[m][1]+=(-Math.sin(d)*c[2]+Math.cos(d)*c[0])/w}v>=0&&(t[v][2].dy=(t[v][2].dy||0)+a-J(t,a).p[1])}}let{pts:e,p,bordes:n}=J(t,a),s=e.length,i=o?l=>e[l<0?0:l>=s?s-1:l]:l=>e[(l+s)%s],r=0;e.forEach((l,m)=>{l.t=H(Y(i(m+1).p,i(m-1).p));let v=l.up||[0,1,0];if(v=H(N(v,l.t,-F(v,l.t))),l.bank){let x=Q(l.t,v);v=H(N([v[0]*Math.cos(l.bank),v[1]*Math.cos(l.bank),v[2]*Math.cos(l.bank)],x,Math.sin(l.bank)))}l.up=v,l.r=H(Q(l.t,v)),l.s=r,l.len=Math.hypot(...Y(i(m+1).p,l.p))||1.5,r+=l.len}),e.forEach((l,m)=>{let v=i(m-1),x=i(m+1),g=v.len+l.len,u=Y(x.t,v.t);l.kr=F(u,l.r)/g,l.ku=F(u,l.up)/g,l.tw=F(Y(x.r,v.r),l.up)/g});let h=t.findIndex(l=>l[2]&&l[2].meta),f={pts:e,length:r,N:s,layout:t,bordes:n,abierta:o,y0:a,error:o?0:Math.hypot(...Y(p,[0,a,0]))};f.s0=o?26:6,f.meta=o?e[n[h]].s:r;let M=Math.max(2,Math.min(4,Math.round((f.meta-f.s0)/850)));f.cps=[];for(let l=1;l<=M;l++){let m=f.s0+(f.meta-f.s0)*l/(M+1),v=e.findIndex(x=>x.s>=m);for(let x=0;x<200;x++){let g=[e[v+x],e[v-x]].find(u=>u&&!u.gap&&!u.loop&&!u.rampa&&!u.malla&&u.s>80&&u.s<f.meta-80&&!Oa(f,u.p[0],u.p[2],u.p[1]-1,u.p[1]+14,u.s,25,60));if(g){f.cps.push(g.s);break}}}return f.cps=f.cps.filter((l,m,v)=>!m||l-v[m-1]>120),f}var ha=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0});function ca(t,a,o,e){let{pts:p,N:n}=t,s=p[a],i=p[a+1<n?a+1:t.abierta?n-1:0],r=s.len,h=o*o,f=h*o,M=2*f-3*h+1,l=(f-2*h+o)*r,m=3*h-2*f,v=(f-h)*r,x=1-o,g=e.p,u=e.t,c=e.up,d=e.r;g[0]=s.p[0]*M+s.t[0]*l+i.p[0]*m+i.t[0]*v,g[1]=s.p[1]*M+s.t[1]*l+i.p[1]*m+i.t[1]*v,g[2]=s.p[2]*M+s.t[2]*l+i.p[2]*m+i.t[2]*v;let b=s.t[0]*x+i.t[0]*o,w=s.t[1]*x+i.t[1]*o,C=s.t[2]*x+i.t[2]*o,k=1/(Math.sqrt(b*b+w*w+C*C)||1);u[0]=b*k,u[1]=w*k,u[2]=C*k,b=s.up[0]*x+i.up[0]*o,w=s.up[1]*x+i.up[1]*o,C=s.up[2]*x+i.up[2]*o;let y=b*u[0]+w*u[1]+C*u[2];b-=u[0]*y,w-=u[1]*y,C-=u[2]*y,k=1/(Math.sqrt(b*b+w*w+C*C)||1),c[0]=b*k,c[1]=w*k,c[2]=C*k,d[0]=u[1]*c[2]-u[2]*c[1],d[1]=u[2]*c[0]-u[0]*c[2],d[2]=u[0]*c[1]-u[1]*c[0];let G=e.n;return G[0]=c[0],G[1]=c[1],G[2]=c[2],e.i=a,e.k=o,e.s=s.s+r*o,e.d=e.h=0,e.kr=s.kr*x+i.kr*o,e.ku=s.ku*x+i.ku*o,e.tw=s.tw*x+i.tw*o,e.gap=s.gap,e.boost=s.boost,e.loop=s.loop,e.rampa=s.rampa,e.malla=s.malla,e}function oa(t,a,o=ha()){let{pts:e,N:p,length:n}=t;a=t.abierta?_(a,0,n-.01):(a%n+n)%n;let s=Math.min(p-1,Math.floor(a/n*p));for(;s>0&&e[s].s>a;)s--;for(;s<p-1&&e[s+1].s<=a;)s++;return ca(t,s,Math.min(1,(a-e[s].s)/e[s].len),o)}function $(t,a,o,e=ha()){let{pts:p,N:n,abierta:s}=t,i=o|0,r,h,f,M,l,m=0,v=0;for(let k=0;k<80;k++){if(r=p[i],h=p[i+1<n?i+1:s?n-1:0],f=a[0]-h.p[0],M=a[1]-h.p[1],l=a[2]-h.p[2],v=f*h.t[0]+M*h.t[1]+l*h.t[2],v>0){if(s&&i>=n-2){m=1,v=0;break}i=i+1<n?i+1:0;continue}if(f=a[0]-r.p[0],M=a[1]-r.p[1],l=a[2]-r.p[2],m=f*r.t[0]+M*r.t[1]+l*r.t[2],m<0){if(s&&i<=0){m=0,v=-1;break}if(i=i>0?i-1:n-1,k>40)break;continue}break}let x=m/(m-v||1);ca(t,i,x>=0?Math.min(x,1):0,e);let g=a[0]-e.p[0],u=a[1]-e.p[1],c=a[2]-e.p[2],d=e.r,b=e.up,w=e.t;e.d=g*d[0]+u*d[1]+c*d[2],e.h=g*b[0]+u*b[1]+c*b[2];let C=-e.d*e.tw/Math.max(.4,1-e.kr*e.d);if(Math.abs(C)>1e-5){f=b[0]+w[0]*C,M=b[1]+w[1]*C,l=b[2]+w[2]*C;let k=1/Math.sqrt(f*f+M*M+l*l);e.n[0]=f*k,e.n[1]=M*k,e.n[2]=l*k}return e}var fa=ha;var ra=t=>a=>{let o=t.length-1;if(a<=t[0][0])return t[0][1];if(a>=t[o][0])return t[o][1];for(o=1;a>t[o][0];)o++;let[e,p]=t[o-1],[n,s]=t[o];return p+(s-p)*(a-e)/(n-e)},Sa=t=>a=>{let o=t.length-1;for(;o&&a<t[o][0];)o--;return t[o][1]},S={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},Ha=ra(S.lado),ka=ra(S.gira),Wa=Sa(S.motor),Ba=Sa(S.pared),Ka=ra(S.atras),Ua=ra(S.carga),ua=3.6,Va=(t,a)=>t>a?a:t<-a?-a:t,Qa=t=>Ua(1-Math.max(0,S.extiende-t/S.muelle)/S.recorre),na=t=>2*S.palanca*ka(t*ua)/(4*S.palanca*S.palanca*S.par*S.rigidez)*Math.sin(Math.min(1,t/S.despacio)*Math.PI/2),ma=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function Za(t,a,o,e,p,n){let s=(t.reversa?e:o)>.1;if(t.espera>0&&(t.espera-=n),!p||t.espera>0)t.rpm+=(s?6e3:-3e3)*n;else{let i=Math.abs(a)*S.rel[1];if(t.modo===2?s&&a<3&&a>-2?t.rpm+=1e4*n:(t.rpm-=4e3*n,t.rpm<=i&&(t.rpm=i,t.modo=0)):(t.embrague=t.traza&&s?Math.min(1.15,t.embrague+(1.15-t.embrague)*.3*n):1,i=!t.reversa==!t.marcha?0:Math.abs(a)*t.embrague*S.rel[t.marcha],i<=t.rpm?(t.rpm-=(s?t.traza?3e3:17e3:4e3)*n,t.rpm<i&&(t.modo=0)):(t.rpm+=11500*n,t.rpm>i&&(t.modo=0)),s&&!t.reversa&&!t.modo&&a>-2&&a<3&&(t.modo=2,t.marcha||(t.marcha=1,t.espera=.025))),t.modo<2){let r=h=>{t.marcha=h,t.modo=1,t.espera=.025};t.reversa?t.marcha&&(t.modo=1,t.rpm<1e3&&r(0)):t.marcha?i>S.sube[t.marcha]*S.rpm?r(t.marcha+1):t.marcha>1&&i<S.baja[t.marcha]*S.rpm&&r(t.marcha-1):(t.modo=1,t.rpm<1e3&&r(1))}}t.rpm=t.rpm<0?0:t.rpm>S.rpm?S.rpm:t.rpm}var U=[0,0,0];function da(t,a,o,e,p,n,s,i,r,h=1,f=1){let M=i[0]+i[1]+i[2]+i[3]>0;if(Za(t,a,n,s,M,r),U[0]=U[1]=U[2]=0,!M)return t.traza=0,t.exige=0,t.frenoF=0,U;let l=a*ua,m=Math.hypot(a,o),v=Ha(l),x=p*Math.asin(1/(Math.abs(a)*S.dir1+S.dir0)),g=Math.cos(x),u=Math.sin(x),c=0,d=0,b=0,w=0,C=0,k=0,y=0,G=0;for(let T=0;T<4;T++){if(!(i[T]>0)){t.desl[T]=0;continue}let B=T<2,Da=B?o*g-a*u:o,Z=-S.rigidez*Da,q=v*h*Qa(i[T])*(t.desl[T]?S.desliza*(s>.1?S.bloquea:1):1),ta=Z;t.desl[T]=0,Math.abs(Z)>q&&(t.desl[T]=c=1,ta=(1-S.sobra)*(Z>0?q:-q)+S.sobra*Z),q>0&&(C=Math.max(C,Math.abs(Z)/q)),y+=B?ta*g:ta,B&&(k-=ta*u)}let L=m<.7?0:m<S.despacio?Math.sin(m/S.despacio*Math.PI/2):1,A=t.reversa?-1:1;for(let T of[S.palanca,-S.palanca]){let B=-S.rigidez*(o+e*T);Math.abs(B)>v&&(d+=2*Math.abs(B),b+=2*v,w=1),G+=2*T*(S.par*B+(T>0?A*L*p*ka(l):0))}s>.1&&a<S.vReversa&&Math.abs(o)<2&&(t.reversa=1),n>.1&&(a>0||Math.abs(o)>2)&&(t.reversa=0),n<.1&&s<.1&&(t.reversa=a>0||Math.abs(a)<2?0:1),a>0&&t.turboT>0&&(t.reversa=0);let R=b?Va((d-b)/b,1):0,j=t.reversa?Ka(l):Wa(l),P=t.modo===1?0:R*S.patina+(1-R)*j;k+=(t.turboT>0?S.turbo*j:0)*f+(t.reversa?-s:n)*P*f;let E=0,W=Math.abs(a),K=a>0?s:n>.1?n:0;if(K>0&&W>0&&!(t.reversa&&a<=0&&!n)){E=(S.freno1*W+S.freno0)*K;for(let B of t.desl)B&&(E*=S.porRueda);let T=(a>0?S.freno:S.frenoAtras)*(c?2:1);E>T&&(E=T,w=1,t.desl[0]=t.desl[1]=t.desl[2]=t.desl[3]=1),E=Math.min(E,W/r),k-=Math.sign(a)*E*f}return t.traza=w,t.exige=C,t.frenoF=E,U[0]=k,U[1]=y,U[2]=G*S.inercia,U}function Ca(t,a,o,e){if(a<.001)return 0;let p=0;return(t.reversa?e:o)<.001&&(p+=S.suelto0/a+S.suelto1),t.paredT>0&&(p+=Ba(a*ua)/a),p}var Ma=1/240,aa=30,qa=25,I={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},z=(t,a,o)=>t<a?a:t>o?o:t,Xa=(t,a,o)=>t+(a-t)*o,ya=[[1,1],[-1,1],[1,-1],[-1,-1]],Aa=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],Ya=I.hc+aa/(4*I.k+1);function ja(t,a=t.s0??6,o=0){let e={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:a,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:ma(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:a,v:30},segT:0,q2:null,T:fa(),W:fa()};return ba(t,e,a,0,o),e}function ba(t,a,o,e,p){let n=oa(t,o);for(let s=0;s<3;s++)a.p[s]=n.p[s]+n.r[s]*e+n.up[s]*I.hc,a.v[s]=n.t[s]*p,a.w[s]=0;a.f=n.t.slice(),a.u=n.up.slice(),a.l=Q(a.u,a.f),a.q=_a(a.l,a.u,a.f),a.i=n.i,a.s=o,a.d=e,a.n=n.up.slice(),a.np=null,a.suelo=4,a.air=!1,a.airT=0,a.dr=a.drOn=0,a.boostT=0,a.st=0,a.vel=p,a.fuera=a.volcado=a.parado=0,a.comp=[.06,.06,.06,.06],a.sTot=a.sTot??o,a.q2=n,a.aireG=0,a.e=ma();for(let s of[2,3,4,5])p*S.rel[s-1]>S.sube[s-1]*S.rpm&&(a.e.marcha=s);a.e.rpm=p*S.rel[a.e.marcha],a.marcha=a.e.marcha,a.cambio=0}function _a(t,a,o){let e=t[0]+a[1]+o[2],p,n,s,i,r;return e>0?(r=.5/Math.sqrt(e+1),i=.25/r,p=(a[2]-o[1])*r,n=(o[0]-t[2])*r,s=(t[1]-a[0])*r):t[0]>a[1]&&t[0]>o[2]?(r=2*Math.sqrt(1+t[0]-a[1]-o[2]),i=(a[2]-o[1])/r,p=.25*r,n=(a[0]+t[1])/r,s=(o[0]+t[2])/r):a[1]>o[2]?(r=2*Math.sqrt(1+a[1]-t[0]-o[2]),i=(o[0]-t[2])/r,p=(a[0]+t[1])/r,n=.25*r,s=(o[1]+a[2])/r):(r=2*Math.sqrt(1+o[2]-t[0]-a[1]),i=(t[1]-a[0])/r,p=(o[0]+t[2])/r,n=(o[1]+a[2])/r,s=.25*r),[p,n,s,i]}function Ga(t){let[a,o,e,p]=t.q;t.l[0]=1-2*(o*o+e*e),t.l[1]=2*(a*o+p*e),t.l[2]=2*(a*e-p*o),t.u[0]=2*(a*o-p*e),t.u[1]=1-2*(a*a+e*e),t.u[2]=2*(o*e+p*a),t.f[0]=2*(a*e+p*o),t.f[1]=2*(o*e-p*a),t.f[2]=1-2*(a*a+o*o)}function Ia(t,a,o,e){let[p,n,s,i]=t.q,r=a/2,h=o/2,f=e/2,M=p+r*i+h*s-f*n,l=n+h*i+f*p-r*s,m=s+f*i+r*n-h*p,v=i-r*p-h*n-f*s,x=1/Math.hypot(M,l,m,v);t.q[0]=M*x,t.q[1]=l*x,t.q[2]=m*x,t.q[3]=v*x}function Ja(t,a,o,e){let p=(a*t.l[0]+o*t.l[1]+e*t.l[2])/I.Ix,n=(a*t.u[0]+o*t.u[1]+e*t.u[2])/I.Iy,s=(a*t.f[0]+o*t.f[1]+e*t.f[2])/I.Iz;t.w[0]+=p*t.l[0]+n*t.u[0]+s*t.f[0],t.w[1]+=p*t.l[1]+n*t.u[1]+s*t.f[1],t.w[2]+=p*t.l[2]+n*t.u[2]+s*t.f[2]}function V(t,a,o,e,p,n=1){t.v[0]+=o,t.v[1]+=e,t.v[2]+=p,Ja(t,(a[1]*p-a[2]*e)*n,(a[2]*o-a[0]*p)*n,(a[0]*e-a[1]*o)*n)}function sa(t,a,o){let e=t.w[0]+t.wt[0],p=t.w[1]+t.wt[1],n=t.w[2]+t.wt[2];return(t.v[0]+p*a[2]-n*a[1])*o[0]+(t.v[1]+n*a[0]-e*a[2])*o[1]+(t.v[2]+e*a[1]-p*a[0])*o[2]}function ga(t,a,o){let e=a[1]*o[2]-a[2]*o[1],p=a[2]*o[0]-a[0]*o[2],n=a[0]*o[1]-a[1]*o[0],s=e*t.l[0]+p*t.l[1]+n*t.l[2],i=e*t.u[0]+p*t.u[1]+n*t.u[2],r=e*t.f[0]+p*t.f[1]+n*t.f[2];return 1+s*s/I.Ix+i*i/I.Iy+r*r/I.Iz}var va=(t,a,o,e)=>[t.l[0]*a+t.u[0]*o+t.f[0]*e,t.l[1]*a+t.u[1]*o+t.f[1]*e,t.l[2]*a+t.u[2]*o+t.f[2]*e],La=(t,a,o)=>t<a?0:t>o?1:1-Math.cos((t-a)/(o-a)*Math.PI/2),O=10.5,D=[0,0,0];function Ra(t,a,o,e=Ma){if(a.done)return;O=t.half||10.5,a.t+=e,a.hit=0,a.landed=0,a.raspa=Math.max(0,a.raspa-e*8);let p=z(+o.steer||0,-1,1),n=S.volante*e;a.st+=z(p-a.st,-n,n),a.gas=o.gas,a.brake=o.brake,Ga(a);let s=$(t,a.p,a.i,a.T);a.i=s.i,a.q2=s,a.h=s.h,a.d=s.d;let i=s.s-a.s;t.abierta||(i<-t.length/2&&(i+=t.length),i>t.length/2&&(i-=t.length)),a.s=s.s,a.sTot+=i;let r=s.n,h=a.suelo>=2;a.n=r;let f=0;if(a.wt[0]=a.wt[1]=a.wt[2]=0,h&&a.np){let d=a.np[1]*r[2]-a.np[2]*r[1],b=a.np[2]*r[0]-a.np[0]*r[2],w=a.np[0]*r[1]-a.np[1]*r[0],C=F(a.np,r);if(Math.abs(d)+Math.abs(b)+Math.abs(w)>1e-9&&C>.5){let k=1/(1+C),y=A=>{let R=b*A[2]-w*A[1],j=w*A[0]-d*A[2],P=d*A[1]-b*A[0];return[A[0]+R+k*(b*P-w*j),A[1]+j+k*(w*R-d*P),A[2]+P+k*(d*j-b*R)]},G=y(a.v);f=((G[0]-a.v[0])*r[0]+(G[1]-a.v[1])*r[1]+(G[2]-a.v[2])*r[2])/e,a.v=G,a.w=y(a.w),Ia(a,d,b,w),Ga(a),a.wt[0]=d/e,a.wt[1]=b/e,a.wt[2]=w/e;let L=-z(f,-1e9,I.cargaMax)*e;a.v[0]+=r[0]*L,a.v[1]+=r[1]*L,a.v[2]+=r[2]*L}}if(a.nc=f,a.np=h?[r[0],r[1],r[2]]:null,s.loop&&h){let d=-aa*r[1],b=.35;a.v[0]+=r[0]*(d*(1-b)-12)*e,a.v[1]+=(-aa*b+r[1]*(d*(1-b)-12))*e,a.v[2]+=r[2]*(d*(1-b)-12)*e}else a.v[1]-=(a.suelo?aa:qa)*e;a.vel=Math.hypot(a.v[0],a.v[1],a.v[2]);let M=0,l=[],m=a.comp.slice();for(let d=0;d<4;d++){let b=va(a,ya[d][0]*I.via,0,ya[d][1]*I.a);D[0]=a.p[0]+b[0],D[1]=a.p[1]+b[1],D[2]=a.p[2]+b[2];let w=$(t,D,a.i,a.W),C=F(a.u,w.n),k=-1;if(!w.gap&&Math.abs(w.d)<O+.4&&w.h>-.9&&C>.35&&(k=Ya-w.h/C),k>0){M++;let y=sa(a,b,w.n),G=Math.max(0,I.k*Math.min(k,I.tope)+I.k3*Math.pow(Math.min(k,I.tope),3)*.5-(y<0?I.cb:I.cr)*y);V(a,b,w.n[0]*G*e,w.n[1]*G*e,w.n[2]*G*e),a.carga[d]+=(G-a.carga[d])*Math.min(1,e*45),k>I.tope&&l.push([b,w.n.slice(),k-I.tope,ga(a,b,w.n)])}else a.carga[d]*=Math.max(0,1-e*30);a.toca[d]=k>0?1:0,a.comp[d]=z(k,-.06,I.tope+.02)}let v=a.air;a.suelo=M,a.air=M===0,a.air&&(a.airT+=e),M>=1?at(a,o,s,e):tt(a,o,e);let x=Math.min(1,Ca(a.e,a.vel,o.gas,o.brake)*e);a.v[0]-=a.v[0]*x,a.v[1]-=a.v[1]*x,a.v[2]-=a.v[2]*x,a.e.turboT=Math.max(0,a.e.turboT-e),a.e.paredT=Math.max(0,a.e.paredT-e),a.boostT=a.e.turboT,v&&!a.air&&a.airT>.12&&(a.landed=Math.max(a.landed,-F(a.v,r)));let g=-F(a.v,r);for(let d=0;d<5&&l.length;d++)for(let[b,w,C,k]of l){let y=sa(a,b,w),G=Math.min(2.5,C*14);if(y<G){let L=(G-y)/k;V(a,b,w[0]*L,w[1]*L,w[2]*L)}}l.length&&g>6&&(a.landed=Math.max(a.landed,g)),a.air||(a.airT=0),(F(a.u,r)<.75||a.air)&&et(t,a,e),ot(t,a,s,e);let u=Math.hypot(a.w[0],a.w[1],a.w[2]);if(u>9)for(let d=0;d<3;d++)a.w[d]*=9/u;for(let d=0;d<3;d++)a.p[d]+=a.v[d]*e;Ia(a,a.w[0]*e,a.w[1]*e,a.w[2]*e),rt(t,a,o,s,e);let c=t.meta??t.length;a.sTot>=c&&(a.done=!0,a.t-=(a.sTot-c)/Math.max(5,F(a.v,s.t)))}var $a=(t,a,o)=>{t.w[0]-=a[0]*o,t.w[1]-=a[1]*o,t.w[2]-=a[2]*o},Fa=[0,0,0,0];function at(t,a,o,e){let p=o.n,n=t.e,s=F(t.f,p),i=H([t.f[0]-p[0]*s,t.f[1]-p[1]*s,t.f[2]-p[2]*s]),r=Q(i,p),h=F(t.v,i),f=F(t.v,r),M=-F(t.w,p),l=Math.hypot(h,f),m=a.brake>.1;o.boost&&Math.abs(o.d)<6&&h>0&&(n.turboT=S.turboT);for(let G=0;G<4;G++)Fa[G]=t.toca[G]?Math.max(.01,t.carga[G]):0;let v=o.loop?1:Math.abs(t.u[1]),x=da(n,h,f,M,t.st,a.gas,a.brake,Fa,e,La(v,.3,.7),La(v,.4,.7)),g=x[0],u=x[1],c=x[2],d=na(l);if(t.amax=Math.max(8,l*d),o.loop&&h>12){let G=Math.atan2(F(t.v,o.r),F(t.v,o.t));u=z(l*l*o.kr+l*5*(z(t.st*.16-o.d*.012,-.2,.2)-G)+aa*r[1]*.35,-90,90),c=z((u/l+6*Math.atan2(f,h)-M)*45,-40,40),t.amax=60}let b=-I.bajaD,w=-I.bajaF,C=g*e,k=u*e;V(t,[p[0]*w,p[1]*w,p[2]*w],i[0]*C,i[1]*C,i[2]*C),V(t,[p[0]*b,p[1]*b,p[2]*b],r[0]*k,r[1]*k,r[2]*k),$a(t,p,c*e);let y=n.desl[0]+n.desl[1]+n.desl[2]+n.desl[3]>1&&l>8?z(Math.abs(f)/7,0,1):0;t.frenoD=m?t.frenoD+e:0,t.beta=l>3?Math.atan2(f,h):0,t.giro=t.aireG=M,t.dr+=(y-t.dr)*Math.min(1,e*14),t.drOn=y>.15?1:0,t.patina[0]=t.patina[1]=o.loop?0:n.exige,t.delta+=(t.st*Xa(.46,.17,Math.min(1,l/60))-t.delta)*Math.min(1,e*30),t.marcha=Math.max(1,n.marcha),t.cambio=n.modo===1?1:0,t.rpm=n.rpm/S.rpm}function tt(t,a,o){let e=t.e;da(e,t.vel,0,0,0,a.gas,a.brake,[0,0,0,0],o),t.marcha=Math.max(1,e.marcha),t.cambio=0,t.rpm=e.rpm/S.rpm;let p=F(t.w,t.l),n=-F(t.w,t.u),s=F(t.w,t.f),i=1,r=t.st;r*t.aireG>1e-4&&Math.abs(n)<3.14?n=t.aireG:(Math.abs(r)>.01&&Math.abs(t.aireG)>.001&&(i=3),t.aireG=n),a.brake>.01&&p>0&&(p=0);let h=i*(I.aire1+I.aire2*Math.hypot(p,n,s))*o;p-=p*h/I.Ix,n-=r*t.aireG>1e-4&&i===1?0:n*h/I.Iy,s-=s*h/I.Iz;for(let f=0;f<3;f++)t.w[f]=t.l[f]*p-t.u[f]*n+t.f[f]*s,t.v[f]*=1-I.aireV*o;t.frenoD=a.brake>.1?t.frenoD+o:0,t.giro=n,t.dr=Math.max(0,t.dr-o*2),t.drOn=0,t.patina[0]=t.patina[1]=0,t.beta=0}function et(t,a,o){for(let[e,p]of Aa)for(let n of[-.28,.55]){let s=va(a,e*.85,n,p);D[0]=a.p[0]+s[0],D[1]=a.p[1]+s[1],D[2]=a.p[2]+s[2];let i=$(t,D,a.i,a.W);if(i.gap||i.h>0||i.h<-1.1||Math.abs(i.d)>O+.3)continue;let r=sa(a,s,i.n),h=Math.min(3,-i.h*12);if(r>=h)continue;let f=(h-r)/ga(a,s,i.n);V(a,s,i.n[0]*f,i.n[1]*f,i.n[2]*f,I.giroGolpe);let M=[a.v[0]-i.n[0]*r,a.v[1]-i.n[1]*r,a.v[2]-i.n[2]*r],l=Math.hypot(...M)||1,m=-Math.min(I.roceGolpe*f,l*.3)/l;V(a,s,M[0]*m,M[1]*m,M[2]*m,I.giroGolpe),a.landed=Math.max(a.landed,-r),a.raspa=Math.max(a.raspa,.5)}}function ot(t,a,o,e){if(o.gap&&!o.malla||Math.abs(o.d)<O-2.9||Math.abs(o.d)>O+.6)return;let p=O-.05;for(let n=0;n<2;n++)for(let[s,i]of Aa){let r=va(a,s,-.1,i);D[0]=a.p[0]+r[0],D[1]=a.p[1]+r[1],D[2]=a.p[2]+r[2];let h=$(t,D,a.i,a.W),f=Math.abs(h.d)-p;if(f<=0||f>2.6||h.gap&&!h.malla||h.h<(h.malla?-2:-.8)||h.h>(h.malla?7.5:2.6))continue;let M=-Math.sign(h.d),l=[h.r[0]*M,h.r[1]*M,h.r[2]*M],m=sa(a,r,l);if(!n){let v=Math.min(f,.5)*.25;for(let x=0;x<3;x++)a.p[x]+=l[x]*v}if(m<0){if(h.malla&&a.air){a.raspa=1,a.raspaLado=Math.sign(h.d);for(let u=0;u<3;u++)a.v[u]-=l[u]*m,a.w[u]*=.8;continue}let v=-m/ga(a,r,l);V(a,r,l[0]*v,l[1]*v,l[2]*v,I.giroGolpe);let x=F(a.v,h.t),g=-Math.sign(x)*Math.min(Math.abs(x),I.roceGolpe*v);V(a,r,h.t[0]*g,h.t[1]*g,h.t[2]*g,I.giroGolpe),h.malla||(a.e.paredT=S.paredT),-m>1.2&&(a.hit=Math.max(a.hit,-m)),a.raspa=1,a.raspaLado=Math.sign(h.d)}}}function rt(t,a,o,e,p){a.suelo===4&&!e.loop&&!e.gap&&!e.rampa&&Math.abs(a.d)<O-1.5&&a.v[0]*e.t[0]+a.v[1]*e.t[1]+a.v[2]*e.t[2]>12&&(a.segT+=p,a.segT>.25&&(a.segT=0,a.seguro={s:a.s,v:a.vel})),a.fuera=e.h<-4||Math.abs(e.d)>O+9||a.p[1]<-4.3?a.fuera+p:0,a.volcado=!a.air&&a.suelo<3||F(a.u,e.n)<.2&&e.h<1.6?a.volcado+p:0;let n=F(a.f,e.t);if(a.parado=(a.vel<2.5&&a.t>1.5||a.vel<14&&n<.4||n<-.3&&F(a.v,e.t)<-3)&&o.gas>.3&&!a.air?a.parado+p:0,a.parado>.7&&Math.abs(e.d)<O&&!e.loop&&!e.gap){let s=a.sTot;ba(t,a,a.s,z(e.d,-O+3,O-3),16),a.sTot=s,a.recoloca=1}else(a.fuera>.3||a.volcado>1.3||a.parado>.7||a.airT>4.5)&&nt(t,a)}function nt(t,a){let o=Math.max(6,a.seguro.s-45),e=oa(t,o).i,p=z(a.seguro.v*.8,25,62);for(let i=0;i<110;i++){let r=t.pts[t.abierta?Math.min(e+i,t.N-1):(e+i)%t.N];if(r.gap||r.loop){p=Math.max(p,64);break}}let n=a.sTot-a.s,s=o-a.s;t.abierta||(s>t.length/2&&(s-=t.length),s<-t.length/2&&(s+=t.length)),ba(t,a,o,0,p),a.sTot=n+(o-s)+s,a.fell++}function ia(t,a=()=>0,o=1){let e=t.N,p=t.abierta?r=>r<0?0:r>=e?e-1:r:r=>(r+e)%e,n=t.pts.map(r=>{let h=a(r.s);return[r.p[0]+r.r[0]*h,r.p[1]+r.r[1]*h,r.p[2]+r.r[2]*h]}),s=t.pts.map((r,h)=>{let M=n[p(h-5)],l=n[h],m=n[p(h+5)],v=H([l[0]-M[0],l[1]-M[1],l[2]-M[2]]),x=H([m[0]-l[0],m[1]-l[1],m[2]-l[2]]),g=(Math.hypot(l[0]-M[0],l[1]-M[1],l[2]-M[2])+Math.hypot(m[0]-l[0],m[1]-l[1],m[2]-l[2]))/2;return F([x[0]-v[0],x[1]-v[1],x[2]-v[2]],r.r)/g}),i=t.pts.map((r,h)=>{let f=Math.abs(s[h]);if(r.loop||r.gap||f<1e-4)return 150;let M=14;for(;M<150&&M*f<na(M)*o*.97;)M++;return M});for(let r=0;r<2;r++)for(let h=e-1;h>=0;h--){let f=i[p(h+1)];i[h]=Math.min(i[h],Math.sqrt(f*f+80*t.pts[h].len))}return{d:t.pts.map(r=>a(r.s)),kap:s,vm:i}}function Ta(t,a,o){let e=Math.max(a.vel,8),p=6+e*.2,n=oa(t,a.s+p),s=n.i,i=o?o.d[s]:0,r=[n.p[0]+n.r[0]*i-a.p[0],n.p[1]+n.r[1]*i-a.p[1],n.p[2]+n.r[2]*i-a.p[2]],h=a.q2,f=Q(H(a.v[0]||a.v[1]||a.v[2]?a.v:a.f),h.n),M=Math.hypot(...r)||1,l=2*e*z(F(r,f)/M,-1,1)/M,m=z((l+(l-a.giro)*.7)/Math.max(.3,na(e)),-1,1),v=a.vel-(o?o.vm[Math.min(t.N-1,a.i+2)]:200);return{steer:Math.abs(m)<.015?0:m,gas:v>.8?0:1,brake:v>3?1:0,digital:!1}}var lt=t=>()=>{t=t+1831565813|0;let a=Math.imul(t^t>>>15,1|t);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296},Ea=["desierto","valle","costa","noche"],it={desierto:[["Barranco","Ca\\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\\xE1mpago","sin Frenos","del B\\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\\xFAnel"],["de Ne\\xF3n","del Gato","de la Luna","del V\\xE9rtigo","sin Sem\\xE1foros","de Medianoche","de los Focos","del Eclipse"]]};function Na(t,a){let o=(r,h)=>r+t()*(h-r),e=(r,h,f=1)=>Math.round(o(r,h)/f)*f,p=t()<.5?-1:1,n=(r,h)=>["S",e(r[0],r[1],2),h],s=(r,h,f=.75)=>f*30*r*r/(5.77*h*h),i=a.y;return{recta:()=>[n([40,90])],turbo:()=>[["S",36,{turbo:1}],n([30,60])],rapida:()=>[["C",e(92,130,2),p*e(35,100,5),{peralte:e(8,20)}],n([16,40])],chicane:()=>{let r=e(74,96,2),h=e(35,60,5);return[["C",r,p*h,{peralte:e(5,10)}],["C",r,-p*h,{peralte:e(5,10)}],n([20,40])]},media:()=>[n([36,60]),["C",e(60,80,2),p*e(60,130,5),{peralte:e(5,14)}],n([20,40])],horquilla:()=>[n([56,80]),["C",e(44,54,2),p*e(120,180,5),{peralte:e(5,12)}],n([24,44])],bol:()=>{let r=e(160,270,10),h=i>24?-1:i<19?1:p,f=e(68,88,2);return[n([30,50]),["C",f,p*r,{peralte:e(28,38),dy:h*e(9,13)}],n([24,44])]},cuesta:()=>{let r=e(90,140,5),h=Math.min(12,s(r,88)),f=(i>30?-1:i<16?1:p)*o(.6,1)*h;return[["S",r,{dy:Math.round(f*10)/10}]]},cresta:()=>{let r=e(56,70,2),h=o(3.2,4.6);return[["S",r,{dy:Math.round(h*10)/10}],["S",r+14,{dy:-Math.round(h*10)/10}],n([30,50])]},salto:()=>[["S",36,{turbo:1}],n([26,40]),["R",40,e(9,13)/10],["G",e(22,30,2),-e(12,18)/10],["L",e(100,114,2),-e(38,52)/10],n([50,70])],gran:()=>[["S",36,{turbo:1}],n([26,36]),["R",44,e(14,18)/10],["G",e(40,52,2),-e(50,80)/10],["L",130,-e(50,64)/10],n([70,90])],looping:()=>[["S",34,{turbo:1}],n([14,26]),["O",e(24,28),p*27],n([90,110])],baches:()=>{let r=e(3,5);return[["S",r*20,{baches:r,alto:e(6,9)/10}],n([24,40])]},eses:()=>{let r=e(62,78,2),h=e(28,42,2);return[["C",r,p*h,{peralte:6}],["C",r,-p*2*h,{peralte:8}],["C",r,p*h,{peralte:6}],n([20,40])]}}}var pt={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:14,gran:10,looping:9,baches:5,eses:8},ht={looping:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2};function ft(t,a){for(let o=0;o<a.length;o+=3){let e=a[o];for(let p=0;p<t.length-45+o&&!(p>=t.length);p+=3){let n=t[p],s=n.p[0]-e.p[0],i=n.p[2]-e.p[2];if(s*s+i*i<676&&Math.abs(n.p[1]-e.p[1])<9.5)return!0}}for(let o=0;o<a.length;o+=3)for(let e=o+60;e<a.length;e+=3){let p=a[o],n=a[e],s=Math.hypot(p.p[0]-n.p[0],p.p[2]-n.p[2]);if(s<24.5&&Math.abs(p.p[1]-n.p[1])<9.5&&!(p.loop&&n.loop&&s>20))return!0}return!1}function ut(t,a=1500){let o=13+t()*13,e=[],p=[],n=[],s=[0,o,0],i=0,r=0,h="",f={},M=0,l=(m,v)=>{let x=J(v,0,s,i);if(ft(p,x.pts)||x.pts.some(g=>g.p[1]<7||g.p[1]>46&&!g.loop||Math.abs(g.p[0])>620||Math.abs(g.p[2])>620))return!1;for(let g of x.pts)p.push(g);return s=x.p,i=x.yaw,r=p.length*1.5,n.push([m,e.length,v.length]),e.push(...v),!0};for(l("salida",[["S",60,{salida:1}]]),l(t()<.55?"turbo":"recta",t()<.55?[["S",36,{turbo:1}],["S",40]]:[["S",60]]);r<a;){let m=Na(t,{y:s[1]}),v=r>a*.45&&!M,x=!1;for(let g=0;g<14&&!x;g++){let u=Object.entries(pt).filter(([b])=>b!==h&&!((f[b]||0)>=(ht[b]??9))&&!(b==="salto"&&h==="gran")&&!(b==="gran"&&h==="salto")&&!(/turbo|salto|gran|looping/.test(b)&&/turbo|salto|gran|looping/.test(h))&&!(v&&!/salto|gran|looping|bol/.test(b))),c=t()*u.reduce((b,w)=>b+w[1],0),d=u[0][0];for(let b of u)if(c-=b[1],c<=0){d=b[0];break}l(d,Na(t,{y:s[1]})[d]())&&(x=!0,h=d,f[d]=(f[d]||0)+1,/salto|gran|looping|bol/.test(d)&&M++)}if(!x)return null}return l("meta",[["S",60],["S",210,{meta:1}]])?{layout:e,y0:Math.round(o*10)/10,plan:n}:null}function mt(t,a=2.4){let o=10.5-a,e=t.N,p=t.length,n=null,s=null,i=0,r=h=>{if(!s)return 0;let f=s.length,M=Math.max(0,Math.min(f-1.001,h/p*e/i)),l=Math.floor(M),m=M-l,v=d=>s[d<0?0:d>=f?f-1:d],x=v(l-1),g=v(l),u=v(l+1),c=v(l+2);return Math.max(-o,Math.min(o,.5*(2*g+(u-x)*m+(2*x-5*g+4*u-c)*m*m+(3*g-x-3*u+c)*m*m*m)))};for(let[h,f]of[[32,150],[16,120],[8,60]]){let M=Math.ceil(e/h),l=new Float64Array(M),m=[];for(let g=0;g<M;g++){let u=t.pts[Math.min(e-1,g*h)];m.push(u),l[g]=r(u.s)}s=l,i=h,n=m;let v=t.abierta?g=>g<0?0:g>=M?M-1:g:g=>(g+M)%M,x=m.map((g,u)=>[g.p[0]+g.r[0]*l[u],g.p[1]+g.r[1]*l[u],g.p[2]+g.r[2]*l[u]]);for(let g=0;g<f;g++)for(let u=0;u<M;u++){let c=m[u],d=0;if(!(c.loop||c.gap||c.malla)){let b=x[v(u-2)],w=x[v(u-1)],C=x[v(u+1)],k=x[v(u+2)];for(let y=0;y<3;y++)d+=((4*(w[y]+C[y])-b[y]-k[y])/6-c.p[y])*c.r[y];d=l[u]+(d-l[u])*1.25,d=d<-o?-o:d>o?o:d}l[u]=d;for(let b=0;b<3;b++)x[u][b]=c.p[b]+c.r[b]*d}}return r}function xa(t,a,{gas:o=1,graba:e=0,max:p=75}={}){let n=ja(t),s=[],i=[],r=0,h=0,f=0,M=-9;for(;!n.done&&n.t<p;){let l=Ta(t,n,a);if(l.gas*=o,Ra(t,n,l),n.hit>2&&n.t-M>.3&&(h++,M=n.t,f=Math.max(f,n.hit)),i.length<t.cps.length&&n.sTot>=t.cps[i.length]&&i.push(Math.round(n.t*100)/100),e&&(r+=Ma,r>=1/30&&(r-=1/30,s.push([Math.round(n.p[0]*100)/100,Math.round(n.p[1]*100)/100,Math.round(n.p[2]*100)/100,...n.q.map(m=>Math.round(m*1e3)/1e3)]))),n.fell>2)break}return{t:n.done?Math.round(n.t*100)/100:99,golpes:h,peor:f,caidas:n.fell,cp:i,ghost:s}}function wa(t){let a=mt(t,3),o=null,e=null;for(let[i,r]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(o&&r<1)break;let h=ia(t,M=>a(M)*i,r),f=xa(t,h,{max:o?o.t:75});f.caidas||f.golpes||o&&f.t>=o.t||(o=f,e=[i,r])}let[p,n]=e||[0,.8],s=xa(t,ia(t,i=>a(i)*p,n),{graba:1});return{t:s.t,cp:s.cp,ghost:s.ghost,golpes:s.golpes,caidas:s.caidas,f:p,k:n}}function*dt(t,{tema:a,largo:o}={}){let e=lt(t);a||=Ea[Math.floor(e()*Ea.length)];let[p,n]=it[a],s=p[Math.floor(e()*p.length)]+" "+n[Math.floor(e()*n.length)];for(let i=0;i<400;i++){let r=ut(e,o||1500+e()*750);if(!r)continue;yield i;let h=ea(r.layout,r.y0),f=xa(h,ia(h,()=>0,.72),{gas:.8});if(yield i,f.caidas||f.golpes>1||f.t>60)continue;let M=wa(h);if(!(M.caidas||M.golpes||M.t<21||M.t>35))return{semilla:t,nombre:s,tema:a,layout:r.layout,y0:r.y0,plan:r.plan,casa:M,intentos:i+1}}return null}function za(t,a){let o=dt(t,a);for(let e;;)if(e=o.next(),e.done)return e.value}self.onmessage=t=>{let{id:a,que:o,semilla:e,tema:p,layout:n,y0:s}=t.data,i=null;try{i=o==="genera"?za(e,{tema:p}):wa(ea(n,s))}catch(r){i={error:String(r)}}self.postMessage({id:a,r:i})};})();
`;var Ss=null,Ty=0,ra=new Map,s0=()=>new Promise(n=>setTimeout(n,0));function Iy(){if(Ss!==null)return Ss;try{Ss=new Worker(URL.createObjectURL(new Blob([i0],{type:"text/javascript"}))),Ss.onmessage=n=>{let t=ra.get(n.data.id);ra.delete(n.data.id),t?.(n.data.r)},Ss.onerror=()=>{Ss=!1;for(let[n,t]of ra)ra.delete(n),t({error:1})}}catch{Ss=!1}return Ss}var r0=n=>{let t=Iy();return t?new Promise(e=>{let i=++Ty,s=setTimeout(()=>{ra.delete(i)&&e({error:1})},12e3);ra.set(i,r=>{clearTimeout(s),e(r)}),t.postMessage({id:i,...n})}):Promise.resolve({error:1})};async function a0(n,t){let e=await r0({que:"genera",semilla:n,tema:t});if(e&&!e.error)return e;let i=n0(n,{tema:t});for(let s,r=performance.now();;){if(s=i.next(),s.done)return s.value;performance.now()-r>10&&(await s0(),r=performance.now())}}async function yd(n,t){let e=await r0({que:"casa",layout:n,y0:t});return e&&!e.error?e:(await s0(),Md(ta(n,t)))}var Ni=[{nombre:"Ca\xF1\xF3n Rojo",tema:"desierto",semilla:3,clasico:1},{nombre:"Muelle de Sal",tema:"costa",semilla:1034,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",30,null],["R",40,1.3],["G",28,-1.4],["L",112,-4.1],["S",68,null],["C",122,-95,{peralte:10}],["S",32,null],["S",34,null],["C",76,-200,{peralte:36,dy:-13}],["S",38,null],["C",78,42,{peralte:6}],["C",78,-84,{peralte:8}],["C",78,42,{peralte:6}],["S",30,null],["C",124,45,{peralte:15}],["S",26,null],["S",48,null],["C",76,95,{peralte:11}],["S",26,null],["S",66,{dy:4.4}],["S",80,{dy:-4.4}],["S",50,null],["S",34,{turbo:1}],["S",22,null],["O",26,-27],["S",94,null],["S",60],["S",210,{meta:1}]],y0:25.2,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["rapida",9,2],["bol",11,3],["eses",14,4],["rapida",18,2],["media",20,3],["cresta",23,3],["looping",26,4],["meta",30,2]],t:27.43},{nombre:"Autopista de la Luna",tema:"noche",semilla:1251,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,null],["C",72,-250,{peralte:33,dy:-12}],["S",44,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",58,{dy:3.6}],["S",72,{dy:-3.6}],["S",38,null],["C",78,32,{peralte:6}],["C",78,-64,{peralte:8}],["C",78,32,{peralte:6}],["S",36,null],["S",42,null],["C",68,120,{peralte:12}],["S",30,null],["C",102,70,{peralte:16}],["S",18,null],["S",60,null],["C",50,-155,{peralte:11}],["S",26,null],["S",60],["S",210,{meta:1}]],y0:19.1,plan:[["salida",0,1],["turbo",1,2],["bol",3,3],["baches",6,2],["cresta",8,3],["eses",11,4],["media",15,3],["rapida",18,2],["horquilla",20,3],["meta",23,2]],t:25.31},{nombre:"Ladera del Oso",tema:"valle",semilla:1141,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["C",118,45,{peralte:15}],["S",18,null],["S",34,{turbo:1}],["S",20,null],["O",28,-27],["S",100,null],["S",60,null],["C",50,145,{peralte:5}],["S",34,null],["S",58,{dy:4}],["S",72,{dy:-4}],["S",48,null],["S",38,null],["C",86,180,{peralte:36,dy:11}],["S",26,null],["C",80,40,{peralte:6}],["C",80,-40,{peralte:9}],["S",22,null],["S",48,null],["C",68,65,{peralte:5}],["S",22,null],["S",36,{turbo:1}],["S",46,null],["S",60],["S",210,{meta:1}]],y0:17.8,plan:[["salida",0,1],["turbo",1,2],["rapida",3,2],["looping",5,4],["horquilla",9,3],["cresta",12,3],["bol",15,3],["chicane",18,3],["media",21,3],["turbo",24,2],["meta",26,2]],t:24.5},{nombre:"Paso del Trueno",tema:"desierto",semilla:1220,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",110,{dy:5.1}],["S",80,{baches:4,alto:.9}],["S",34,null],["S",76,null],["C",48,-125,{peralte:7}],["S",34,null],["S",36,{turbo:1}],["S",30,null],["R",40,1.1],["G",26,-1.2],["L",110,-5.2],["S",60,null],["S",38,null],["C",68,-60,{peralte:5}],["S",32,null],["S",34,{turbo:1}],["S",20,null],["O",25,-27],["S",108,null],["S",38,null],["C",84,-190,{peralte:32,dy:10}],["S",36,null],["S",60,null],["C",70,120,{peralte:12}],["S",38,null],["S",60],["S",210,{meta:1}]],y0:14.4,plan:[["salida",0,1],["recta",1,2],["cuesta",3,1],["baches",4,2],["horquilla",6,3],["salto",9,6],["media",15,3],["looping",18,4],["bol",22,3],["media",25,3],["meta",28,2]],t:26.19},{nombre:"Faro del Pirata",tema:"costa",semilla:1066,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",46,null],["C",86,-210,{peralte:29,dy:-9}],["S",42,null],["S",34,{turbo:1}],["S",24,null],["O",25,-27],["S",90,null],["C",92,40,{peralte:5}],["C",92,-40,{peralte:9}],["S",30,null],["S",58,null],["C",50,170,{peralte:8}],["S",44,null],["S",36,{turbo:1}],["S",34,null],["R",40,1.3],["G",26,-1.6],["L",110,-4.6],["S",56,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",54,null],["C",70,-120,{peralte:13}],["S",22,null],["S",60],["S",210,{meta:1}]],y0:21.6,plan:[["salida",0,1],["recta",1,2],["bol",3,3],["looping",6,4],["chicane",10,3],["horquilla",13,3],["salto",16,6],["baches",22,2],["media",24,3],["meta",27,2]],t:26.14},{nombre:"Terraza del Eclipse",tema:"noche",semilla:1111,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",34,{turbo:1}],["S",18,null],["O",25,-27],["S",106,null],["S",62,null],["C",50,-130,{peralte:10}],["S",26,null],["S",36,{turbo:1}],["S",32,null],["R",40,1.2],["G",30,-1.2],["L",102,-4.2],["S",58,null],["S",32,null],["C",74,-170,{peralte:37,dy:12}],["S",26,null],["S",140,{dy:7.2}],["S",80,{baches:4,alto:.6}],["S",38,null],["C",100,-50,{peralte:12}],["S",36,null],["S",56,null],["C",80,-130,{peralte:9}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:16.1,plan:[["salida",0,1],["recta",1,2],["looping",3,4],["horquilla",7,3],["salto",10,6],["bol",16,3],["cuesta",19,1],["baches",20,2],["rapida",22,2],["media",24,3],["meta",27,2]],t:25.28},{nombre:"Molino del Rel\xE1mpago",tema:"valle",semilla:1269,layout:[["S",60,{salida:1}],["S",60],["C",64,-40,{peralte:6}],["C",64,80,{peralte:8}],["C",64,-40,{peralte:6}],["S",40,null],["S",48,null],["C",70,-190,{peralte:38,dy:-11}],["S",28,null],["S",66,{dy:4.3}],["S",80,{dy:-4.3}],["S",50,null],["S",60,null],["C",44,-135,{peralte:8}],["S",34,null],["S",60,{baches:3,alto:.9}],["S",26,null],["S",34,{turbo:1}],["S",16,null],["O",28,-27],["S",108,null],["S",78,null],["C",52,160,{peralte:6}],["S",32,null],["S",130,{dy:5.5}],["S",60],["S",210,{meta:1}]],y0:19.9,plan:[["salida",0,1],["turbo",1,1],["eses",2,4],["bol",6,3],["cresta",9,3],["horquilla",12,3],["baches",15,2],["looping",17,4],["horquilla",21,3],["cuesta",24,1],["meta",25,2]],t:29.76},{nombre:"Ca\xF1ada del Coyote",tema:"desierto",semilla:1272,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",28,null],["R",40,1.1],["G",24,-1.5],["L",112,-4.1],["S",56,null],["S",44,null],["C",70,65,{peralte:10}],["S",26,null],["S",80,null],["C",48,145,{peralte:7}],["S",38,null],["C",74,-30,{peralte:6}],["C",74,60,{peralte:8}],["C",74,-30,{peralte:6}],["S",26,null],["S",44,null],["C",74,-100,{peralte:12}],["S",38,null],["S",36,{turbo:1}],["S",38,null],["S",36,null],["C",78,250,{peralte:29,dy:12}],["S",34,null],["C",92,-55,{peralte:7}],["C",92,55,{peralte:7}],["S",28,null],["S",60],["S",210,{meta:1}]],y0:23.3,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["media",9,3],["horquilla",12,3],["eses",15,4],["media",19,3],["turbo",22,2],["bol",24,3],["chicane",27,3],["meta",30,2]],t:27.84},{nombre:"Bah\xEDa del Pulpo",tema:"costa",semilla:1222,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",40,null],["S",74,null],["C",46,-170,{peralte:6}],["S",38,null],["S",34,{turbo:1}],["S",16,null],["O",24,-27],["S",100,null],["C",80,35,{peralte:9}],["C",80,-35,{peralte:6}],["S",22,null],["S",56,{dy:3.4}],["S",70,{dy:-3.4}],["S",32,null],["S",100,{baches:5,alto:.6}],["S",28,null],["S",54,null],["C",72,-120,{peralte:6}],["S",30,null],["C",64,38,{peralte:6}],["C",64,-76,{peralte:8}],["C",64,38,{peralte:6}],["S",26,null],["S",36,{turbo:1}],["S",40,null],["S",40,null],["C",72,250,{peralte:37,dy:-11}],["S",36,null],["S",60],["S",210,{meta:1}]],y0:25.6,plan:[["salida",0,1],["recta",1,1],["turbo",2,2],["horquilla",4,3],["looping",7,4],["chicane",11,3],["cresta",14,3],["baches",17,2],["media",19,3],["eses",22,4],["turbo",26,2],["bol",28,3],["meta",31,2]],t:33.28},{nombre:"Azotea de Ne\xF3n",tema:"noche",semilla:1199,layout:[["S",60,{salida:1}],["S",60],["S",30,null],["C",70,-260,{peralte:37,dy:13}],["S",28,null],["S",46,null],["S",34,{turbo:1}],["S",26,null],["O",24,27],["S",104,null],["C",88,-55,{peralte:6}],["C",88,55,{peralte:5}],["S",28,null],["S",66,null],["C",44,-170,{peralte:5}],["S",28,null],["S",56,null],["C",60,-70,{peralte:14}],["S",30,null],["C",98,60,{peralte:13}],["S",36,null],["S",115,{dy:5.6}],["S",64,null],["C",52,120,{peralte:10}],["S",44,null],["S",60],["S",210,{meta:1}]],y0:16,plan:[["salida",0,1],["turbo",1,1],["bol",2,3],["recta",5,1],["looping",6,4],["chicane",10,3],["horquilla",13,3],["media",16,3],["rapida",19,2],["cuesta",21,1],["horquilla",22,3],["meta",25,2]],t:30.89},{nombre:"Pradera del B\xFAho",tema:"valle",semilla:1061,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",34,null],["R",44,1.7],["G",48,-6.1],["L",130,-5],["S",70,null],["S",76,null],["C",44,-120,{peralte:6}],["S",34,null],["C",66,-32,{peralte:6}],["C",66,64,{peralte:8}],["C",66,-32,{peralte:6}],["S",36,null],["S",80,{baches:4,alto:.8}],["S",38,null],["S",56,null],["C",72,-80,{peralte:9}],["S",38,null],["S",36,{turbo:1}],["S",50,null],["S",38,null],["C",82,260,{peralte:35,dy:11}],["S",32,null],["S",62,{dy:3.3}],["S",76,{dy:-3.3}],["S",34,null],["S",34,null],["C",70,-270,{peralte:38,dy:-12}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:24.3,plan:[["salida",0,1],["turbo",1,1],["gran",2,6],["horquilla",8,3],["eses",11,4],["baches",15,2],["media",17,3],["turbo",20,2],["bol",22,3],["cresta",25,3],["bol",28,3],["meta",31,2]],t:33.06}];var Dy=[10,6,4,3,2,1];function l0(n,{mapas:t=3,gasolina:e=120,modo:i="azar"}={}){return{v:1,mapas:t,gasolina:e,modo:i,n:0,jug:n.map((s,r)=>({nombre:s,num:r+1,puntos:0,victorias:0,oro:0,suma:0})),m:null}}function c0(n){n.n++;let t=n.jug.map((e,i)=>i);return n.n>1&&t.sort((e,i)=>n.jug[e].puntos-n.jug[i].puntos||n.jug[e].victorias-n.jug[i].victorias||e-i),n.m={orden:t,cur:-1,lider:-1,listo:!1,j:n.jug.map(()=>({fuel:n.gasolina,best:null,cp:null,vueltas:0,salidas:0,salto:0}))},n.m}var o0=(n,t,e)=>n.j[t].fuel>0&&(e||t!==n.lider);function jc(n){let t=n.m,e=t.orden,i=e.length,s=i===1,r=t.cur<0?-1:e.indexOf(t.cur),a=-1;for(let o=1;o<=i&&a<0;o++){let l=e[(r+o+i)%i];o0(t,l,s)&&!t.j[l].salidas&&(a=l)}for(let o=1;o<=i&&a<0;o++){let l=e[(r+o+i)%i];o0(t,l,s)&&(a=l)}return a<0?t.listo=!0:t.cur=a,a}var u0=n=>{n.m.j[n.m.cur].salidas++};function h0(n,t,e){let i=n.m,s=i.cur,r=i.j[s],a=i.lider,o=a>=0?i.j[a].best:null,l=r.best;r.vueltas++;let c=l==null||t<l;c&&(r.best=t,r.cp=e);let u=o==null||t<o;return u&&(i.lider=s),{t,antes:l,mejora:c,lider:u,eraLider:a===s,ref:o,dif:o==null?null:Math.round((t-o)*100)/100,puesto:Ly(n,s)}}function d0(n){n.m.j[n.m.cur].fuel=0}var ho=n=>n.jug.map((t,e)=>e).sort((t,e)=>(n.m.j[t].best??1e9)-(n.m.j[e].best??1e9)||(t===n.m.lider?-1:e===n.m.lider?1:0)||t-e),Ly=(n,t)=>ho(n).indexOf(t)+1;function f0(n,t=0){if(n.m.cerrado)return ho(n);n.m.cerrado=!0;let e=ho(n);return e.forEach((i,s)=>{let r=n.jug[i],a=n.m.j[i].best;r.ult=0,a!=null&&(r.ult=Dy[s]??1,r.puntos+=r.ult,r.suma+=a,s===0&&r.victorias++,t&&a<=t&&r.oro++)}),e}var p0=n=>n.jug.map((t,e)=>e).sort((t,e)=>n.jug[e].puntos-n.jug[t].puntos||n.jug[e].victorias-n.jug[t].victorias||n.jug[e].oro-n.jug[t].oro||n.jug[t].suma-n.jug[e].suma||t-e),Zc=n=>n.n<n.mapas;var Es=()=>({value:new bt}),Ut={uSol:{value:new Q(0,1,0)},uLuz:Es(),uAlto:Es(),uBajo:Es(),uNiebla:Es(),uNieblaSol:Es(),uNieblaK:{value:.001},uCenit:Es(),uHoriz:Es(),uSombra:{value:null},uMSombra:{value:new Yt},uTexel:{value:1/2048},uSombraK:{value:0},uCoche:{value:null},uMCoche:{value:new Yt},uCocheN:{value:0},uMSuelo:{value:new Yt},uObra:{value:1e9},uT:{value:0},uFaro:{value:0},uCielo:{value:null},uCieloK:{value:1},uPiso:Es(),uTaps:{value:1},uNorte:{value:new Q(0,1,0)}},m0=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*nz(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}`;function ke(n={}){let t={},e={...Ut,uColor:{value:new bt(n.color??16777215)}};n.map&&(t.MAPA=1,e.uMap={value:n.map}),n.mapaMundo&&(t.MUNDO=n.mapaMundo.toFixed(5)),n.brillo&&(t.BRILLO=1,e.uBrillo={value:new Q(...n.brillo)}),n.emite&&(t.EMITE=1,e.uEmite={value:n.emite});for(let[s,r]of[["plano","PLANO"],["col","COLOR"],["obra","OBRA"],["coche","COCHE"],["sinSombra","SINSOMBRA"],["agua","AGUA"],["solo","SOLO"],["suave","SUAVE"]])n[s]&&(t[r]=1);return n.viento!==void 0&&(t.VIENTO=n.viento.toFixed(3)),n.mueve&&(t.MUEVE=1,e.uMueve=n.mueve),new _e({defines:t,uniforms:e,side:n.doble?We:Bi,transparent:!!n.transparente,depthWrite:!n.transparente,polygonOffset:!!n.encima,polygonOffsetFactor:-(n.encima||0),polygonOffsetUnits:-(n.encima||0),blending:n.suma?ui:Ms,vertexShader:`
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
    ${n.agua||n.suelo?m0:"float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}"}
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
    }`})}var aa={aniso:8,tex:new Set};function g0(n,t){if(aa.aniso===n)return;aa.aniso=n;let e=t.getContext(),i=e.getExtension("EXT_texture_filter_anisotropic"),s=i?e.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT):1;for(let r of aa.tex){r.anisotropy=Math.min(n,r.userData.tope);let a=t.properties.get(r).__webglTexture;a&&i&&(t.state.bindTexture(e.TEXTURE_2D,a),e.texParameterf(e.TEXTURE_2D,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s,r.anisotropy)))}t.state.unbindTexture()}function Yn(n,t,e,{srgb:i=!0,rep:s=!0,aniso:r=8}={}){let a=document.createElement("canvas");a.width=n,a.height=t,e(a.getContext("2d",{willReadFrequently:!1}),n,t);let o=new Ys(a);return s&&(o.wrapS=o.wrapT=Hr),i&&(o.colorSpace=nn),o.userData.tope=r,o.anisotropy=Math.min(r,aa.aniso),r>1&&(aa.tex.add(o),o.addEventListener("dispose",()=>aa.tex.delete(o))),o}var Fy=`
uniform vec3 uSol,cenit,medio,horiz,halo,nubeC,nubeS,monteC;uniform float cubre,estrellas,monte,altoNube;varying vec3 vD;${m0}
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
 gl_FragColor=vec4(c,1.);}`,$c=class{constructor(t,e=768){this.r=t,this.rt=new sr(e,{type:Mn,generateMipmaps:!0,minFilter:Zi}),this.cam=new vs(.1,10,this.rt);let i=s=>({value:new Q});this.m=new _e({side:$e,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uSol:Ut.uSol,cenit:i(),medio:i(),horiz:i(),halo:i(),nubeC:i(),nubeS:i(),monteC:i(),cubre:{value:.5},estrellas:{value:0},monte:{value:.1},altoNube:{value:1}},vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Fy}),this.es=new Si,this.es.add(new ce(new li(2,2,2),this.m)),this.malla=new ce(new li(2,2,2),new _e({side:$e,depthWrite:!1,depthFunc:ds,uniforms:{t:{value:this.rt.texture}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform samplerCube t;varying vec3 d;void main(){gl_FragColor=vec4(textureCube(t,vec3(-d.x,d.yz)).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.malla.frustumCulled=!1,this.malla.renderOrder=40}pon(t){let e=this.m.uniforms;for(let i of["cenit","medio","horiz","halo","monteC"])e[i].value.set(...t[i]);e.nubeC.value.set(...t.nubes[1]),e.nubeS.value.set(...t.nubes[2]),e.cubre.value=t.nubes[0],e.estrellas.value=t.estrellas||0,e.monte.value=t.monte,this.cam.update(this.r,this.es),Ut.uCielo.value=this.rt.texture}},tu=class{constructor(t,e){let i={minFilter:Ne,magFilter:Ne,depthBuffer:!1,generateMipmaps:!1};this.r=t,this.a=new Ge(128,128,i),this.b=new Ge(128,128,i),this.cam=new js(-4.2,4.2,4.2,-4.2,0,30),this.es=new Si,this.obj=new ce(e,new ps({color:16777215,side:We,toneMapped:!1})),this.es.add(this.obj),this.es.background=new bt(0),this.q=new Si,this.qm=new _e({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:new Xt}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){float s=texture2D(t,v).r*.25+(texture2D(t,v+d*1.4).r+texture2D(t,v-d*1.4).r)*.24+(texture2D(t,v+d*3.2).r+texture2D(t,v-d*3.2).r)*.135;gl_FragColor=vec4(s);}"}),this.q.add(new ce(new Wn(2,2),this.qm)),this.qc=new Yi,Ut.uCoche.value=this.a.texture,this.B=new Yt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}pinta(t,e){let i=this.cam,s=Ut.uSol.value;i.position.copy(t).addScaledVector(s,3),i.up.set(Math.abs(s.y)>.95?1:0,Math.abs(s.y)>.95?0:1,0),i.lookAt(t),i.updateMatrixWorld(),this.obj.position.copy(t),this.obj.quaternion.copy(e),Ut.uMSuelo.value.compose(t,e,new Q(1,1,1)).invert(),Ut.uCocheN.value=1,Ut.uMCoche.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).premultiply(this.B);let r=this.r,a=this.qm.uniforms,o=r.getRenderTarget();r.setRenderTarget(this.a),r.render(this.es,i);for(let[l,c,u,d]of[[this.a,this.b,1/128,0],[this.b,this.a,0,1/128]])a.t.value=l.texture,a.d.value.set(u,d),r.setRenderTarget(c),r.render(this.q,this.qc);r.setRenderTarget(o)}};var oa={desierto:{nombre:"Desierto",sol:[-.5,.58,.52],luz:[2.05,1.62,1.14],alto:[.27,.38,.62],bajo:[.42,.24,.14],cenit:[.018,.1,.46],medio:[.075,.31,.86],horiz:[.7,.72,.72],halo:[1,.72,.4],nubes:[.5,[1.05,1.02,.98],[.52,.56,.72]],monteC:[.6,.34,.26],monte:.12,niebla:[.74,.66,.6],nieblaSol:[1.1,.82,.54],nieblaK:5e-4,expo:.92,suelo:[12608826,14256722,9388584],borde:["#d8232a","#f6f3ee"],chapa:["#e9e4da","#c3142b","#20304f"],neon:[1689855,10116351,16738842,16761370],arco:16756768,asfalto:"#706a66",polvo:[.86,.6,.42],amplitud:7},valle:{nombre:"Valle",sol:[.56,.55,.42],luz:[1.95,1.68,1.22],alto:[.25,.38,.58],bajo:[.2,.25,.12],cenit:[.022,.13,.48],medio:[.11,.38,.88],horiz:[.66,.78,.88],halo:[1,.84,.56],nubes:[.56,[1.05,1.04,1.02],[.55,.61,.74]],monteC:[.24,.38,.42],monte:.17,niebla:[.6,.74,.86],nieblaSol:[1,.9,.72],nieblaK:5e-4,expo:.92,suelo:[6262580,8826179,7035450],borde:["#f5a21a","#f7f5ee"],chapa:["#eef0ea","#1f7a3d","#24302a"],neon:[9240378,3137728,16765466,16742954],arco:9240378,asfalto:"#66686c",polvo:[.62,.56,.42],amplitud:15},costa:{nombre:"Costa",sol:[.35,.68,-.48],luz:[2.05,1.8,1.38],alto:[.3,.45,.68],bajo:[.42,.39,.3],cenit:[.014,.15,.55],medio:[.075,.42,.94],horiz:[.62,.86,.98],halo:[1,.9,.66],nubes:[.44,[1.08,1.07,1.05],[.6,.7,.84]],monteC:[.36,.54,.66],monte:.055,niebla:[.6,.82,.95],nieblaSol:[1.05,1,.84],nieblaK:42e-5,expo:.92,suelo:[15785134,14861450,6199880],borde:["#ff5a3c","#fffaf0"],chapa:["#f7f7f2","#0f8fb8","#ff7a4a"],neon:[2156287,3832831,16736168,16762938],arco:16736168,asfalto:"#6e7076",polvo:[.95,.86,.68],amplitud:8,agua:-3.4},noche:{nombre:"Noche",sol:[-.42,.52,-.6],luz:[.52,.68,1.2],alto:[.18,.22,.46],bajo:[.12,.09,.17],cenit:[.004,.006,.03],medio:[.018,.022,.085],horiz:[.16,.085,.2],halo:[.42,.52,.85],nubes:[.34,[.1,.11,.2],[.03,.034,.075]],monteC:[.05,.035,.085],monte:.06,estrellas:1,niebla:[.105,.062,.145],nieblaSol:[.17,.16,.3],nieblaK:8e-4,expo:1.3,suelo:[2898476,3819062,2763830],borde:["#ff2d78","#e8ecff"],chapa:["#c9d0e8","#4a1f8a","#141a34"],neon:[1630463,4877311,16723354,11820287],arco:1630463,asfalto:"#565a68",polvo:[.4,.4,.52],amplitud:3,faros:1}};var ns=new bt,eu=new Q,nu=new Q,A0=new Vt,qe=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.o=[],this.i=[]}get cuenta(){return this.p.length/3}vert(t,e,i,s,r,a,o,l,c,u,d,h){return this.p.push(t,e,i),this.n.push(s,r,a),this.u.push(o,l),this.c.push(c,u,d),h&&this.o.push(h[0],h[1],h[2],h[3]),this.p.length/3-1}mete(t,e,i,s){let r=t.attributes.position,a=t.attributes.normal,o=t.attributes.uv,l=t.attributes.color,c=this.cuenta;i!=null&&ns.set(i),A0.getNormalMatrix(e);for(let u=0;u<r.count;u++){eu.fromBufferAttribute(r,u).applyMatrix4(e),nu.fromBufferAttribute(a,u).applyMatrix3(A0).normalize();let d=l&&i==null;this.vert(eu.x,eu.y,eu.z,nu.x,nu.y,nu.z,o?o.getX(u):0,o?o.getY(u):0,d?l.getX(u):ns.r,d?l.getY(u):ns.g,d?l.getZ(u):ns.b,s)}if(t.index)for(let u=0;u<t.index.count;u++)this.i.push(c+t.index.getX(u));else for(let u=0;u<r.count;u++)this.i.push(c+u);return this}geo(){let t=new Ce,e=(i,s)=>new le(new Float32Array(i),s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("color",e(this.c,3)),this.o.length&&t.setAttribute("obra",e(this.o,4)),t.setIndex(new le(this.cuenta>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),t}},ES=new Yt,Py=new Je,Uy=new Jn,Oy=new Q,Hy=new Q,Te=(n,t,e,i=0,s=0,r=0,a=1,o=a,l=a)=>new Yt().compose(Oy.set(n,t,e),Py.setFromEuler(Uy.set(i,s,r)),Hy.set(a,o,l)),Bn=(n,t,e)=>new li(n,t,e);function wd(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3);for(let s=0;s<e.count;s++)ns.set(t(e.getX(s),e.getY(s),e.getZ(s))),i.set([ns.r,ns.g,ns.b],s*3);return n.setAttribute("color",new le(i,3)),n}function Bs(n,t,e,i){let s=new qs(n,t,Math.max(1,e.length));if(s.count=e.length,e.forEach((r,a)=>{s.setMatrixAt(a,r.m),r.c!==void 0&&s.setColorAt(a,ns.set(r.c))}),s.instanceMatrix.needsUpdate=!0,i){let r=new Float32Array(Math.max(1,e.length)*4);e.forEach((a,o)=>r.set(a.o,o*4)),n.setAttribute("obra",new Xi(r,4))}return s.frustumCulled=!1,s}var Ts=n=>new Q(n[0],n[1],n[2]),or=16,fo=new bt,Gy=n=>()=>(n=n*16807%2147483647)/2147483647,Cd=n=>new Yt().makeBasis(Ts(n.r),Ts(n.up),Ts(n.t).negate()).setPosition(Ts(n.p));function ky(n){let t=Gy(77);return Yn(1024,1024,(e,i,s)=>{e.fillStyle=n,e.fillRect(0,0,i,s);for(let o=0;o<80;o++){let l=t()*i,c=t()*s,u=40+t()*170,d=t()<.55?"rgba(14,14,20,.15)":"rgba(136,134,130,.09)";for(let h of[-s,0,s]){let m=e.createRadialGradient(l,c+h,0,l,c+h,u);m.addColorStop(0,d),m.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=m,e.fillRect(l-u,c+h-u,u*2,u*2)}}let r=e.getImageData(0,0,i,s),a=r.data;for(let o=0;o<a.length;o+=4){let l=(t()-.5)*24+(t()<.025?26:0)-(t()<.02?20:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}e.putImageData(r,0,0);for(let[o,l,c]of[[.29,.1,.26],[.41,.08,.34],[.59,.08,.34],[.71,.1,.26]]){let u=e.createLinearGradient((o-l)*i,0,(o+l)*i,0);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.5,`rgba(5,5,9,${c})`),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.fillRect((o-l)*i,0,2*l*i,s)}for(let o of[0,.5])e.strokeStyle="rgba(6,6,10,.6)",e.lineWidth=4,e.beginPath(),e.moveTo(0,s*o+2),e.lineTo(i,s*o+2),e.stroke(),e.strokeStyle="rgba(180,180,186,.14)",e.lineWidth=2,e.beginPath(),e.moveTo(0,s*o+6),e.lineTo(i,s*o+6),e.stroke();for(let o=0;o<7;o++){e.strokeStyle="rgba(8,8,12,.4)",e.lineWidth=1.5,e.beginPath();let l=t()*i,c=t()*s;e.moveTo(l,c);for(let u=0;u<9;u++)e.lineTo(l+=(t()-.5)*60,c+=t()*34);e.stroke()}e.fillStyle="#f2f4f7",e.fillRect(47,0,15,s),e.fillRect(i-62,0,15,s),e.fillStyle="rgba(242,244,247,.92)",e.fillRect(i/2-6,0,12,s*.25),e.fillRect(i/2-6,s*.5,12,s*.25),e.globalCompositeOperation="source-atop";for(let o=0;o<900;o++){e.fillStyle=`rgba(60,62,68,${t()*.5})`;let l=[47,i-62,i/2-6][o%3];e.fillRect(l+t()*13,t()*s,1+t()*3,1+t()*5)}},{aniso:16})}var Qy=n=>Yn(256,32,(t,e,i)=>{for(let r=0;r<2;r++)t.fillStyle=n.borde[r],t.fillRect(r*e/2,0,e/2,i);let s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"rgba(0,0,0,.22)"),s.addColorStop(.3,"rgba(255,255,255,.10)"),s.addColorStop(1,"rgba(0,0,0,.16)"),t.fillStyle=s,t.fillRect(0,0,e,i)}),zy=n=>Yn(2048,128,(t,e,i)=>{let r=e/16,[a,o,l]=n.chapa;t.fillStyle=a,t.fillRect(0,0,e,i);for(let u=0;u<16;u++){let d=u*r;u%8===2||u%8===3?(t.fillStyle=o,t.fillRect(d,0,r,i)):u%8===6&&(t.fillStyle=l,t.fillRect(d,0,r,i))}t.fillStyle="#fff";for(let u of[2,10])for(let d=0;d<4;d++){let h=u*r+26+d*r*.47;t.beginPath(),t.moveTo(h,i*.24),t.lineTo(h+22,i*.24),t.lineTo(h+44,i*.5),t.lineTo(h+22,i*.76),t.lineTo(h,i*.76),t.lineTo(h+22,i*.5),t.fill()}t.fillStyle=l,t.fillRect(0,i*.86,e,i*.14),t.fillStyle=o,t.fillRect(0,i*.8,e,i*.05);for(let u=0;u<16;u++){let d=u*r;t.fillStyle="rgba(0,0,0,.42)",t.fillRect(d,0,3,i),t.fillStyle="rgba(255,255,255,.4)",t.fillRect(d+3,0,2,i),t.fillStyle="rgba(0,0,0,.35)";for(let h of[12,i-30])for(let m of[10,r-10])t.fillRect(d+m,h,4,4)}let c=t.createLinearGradient(0,0,0,i);c.addColorStop(0,"rgba(255,255,255,.16)"),c.addColorStop(.5,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(20,14,10,.42)"),t.fillStyle=c,t.fillRect(0,0,e,i)},{aniso:16}),Vy=()=>Yn(256,256,(n,t,e)=>{n.clearRect(0,0,t,e),n.lineJoin="miter";for(let i of[64,192])n.strokeStyle="rgba(255,255,255,.95)",n.lineWidth=26,n.beginPath(),n.moveTo(14,i+40),n.lineTo(128,i-34),n.lineTo(242,i+40),n.stroke()}),Jy=()=>Yn(128,128,(n,t,e)=>{n.clearRect(0,0,t,e),n.strokeStyle="rgba(214,224,240,.9)",n.lineWidth=6,n.beginPath(),n.moveTo(0,0),n.lineTo(t,e),n.moveTo(t,0),n.lineTo(0,e),n.stroke()}),Wy=()=>Yn(256,256,(n,t,e)=>{n.fillStyle="#0d1016",n.fillRect(0,0,t,e),n.strokeStyle="#ffd21a",n.lineWidth=44,n.lineJoin="miter";for(let i of[66,152])n.beginPath(),n.moveTo(i-26,36),n.lineTo(i+50,128),n.lineTo(i-26,220),n.stroke();n.lineWidth=9,n.strokeRect(7,7,t-14,e-14)},{rep:!1});function Ky(n,t,e){return Yn(1024,160,(i,s,r)=>{let a=i.createLinearGradient(0,0,s,0);if(a.addColorStop(0,t[0]),a.addColorStop(1,t[1]),i.fillStyle=a,i.fillRect(0,0,s,r),e)for(let o=0;o<8;o++)for(let l=0;l<4;l++)i.fillStyle=(o+l)%2?"#fff":"#101218",i.fillRect(o*20,l*40,20,40),i.fillRect(s-160+o*20,l*40,20,40);i.fillStyle="rgba(255,255,255,.18)";for(let o=0;o<5;o++)i.beginPath(),i.moveTo(170+o*24,0),i.lineTo(186+o*24,0),i.lineTo(106+o*24+40,r),i.lineTo(90+o*24+40,r),i.fill();i.fillStyle="#fff",i.font='italic 900 112px "Arial Black",Arial,sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(n,s/2,r/2+8,s-360)},{rep:!1})}var Xy={},iu=(n,t)=>Xy[n]||=t();function x0(n,t,e){let i=new un,{pts:s,N:r}=n,a=[],o=!n.abierta,l=[Qy(t),zy(t)],c=iu("asf"+t.asfalto,()=>ky(t.asfalto)),u=I=>s[o?I%r:Math.min(I,r-1)],d=I=>I>=r?n.length:s[I].s,h=Math.ceil((o?r:r-1)/or),m=[];for(let I=0;I<h;I++){let E=u(Math.min(r-1,I*or+or/2));m.push([E.p[0],E.p[1],E.p[2],d(I*or)])}let A=I=>m[Math.min(h-1,Math.floor(I/or))],x=(I,E,L,{vl:D=12,color:k,si:U,tumbada:G,partes:P=1,v0:q=0,v1:et=1}={})=>{let ut=L[0]-E[0],St=L[1]-E[1],H=Math.hypot(ut,St)||1,V=-St/H,Y=ut/H;for(let rt=0;rt<h;rt++){let Z=rt*or,st=Math.min(Z+or,o?r:r-1),Mt=I.cuenta;for(let it=Z;it<=st;it++){let Et=u(it),Wt=d(it),Ot=null;k&&(Ot=k(Wt,fo));for(let Le=0;Le<=P;Le++){let xe=Le/P,rn=E[0]+ut*xe,fe=E[1]+St*xe,_n=q+(et-q)*xe;I.vert(Et.p[0]+Et.r[0]*rn+Et.up[0]*fe,Et.p[1]+Et.r[1]*rn+Et.up[1]*fe,Et.p[2]+Et.r[2]*rn+Et.up[2]*fe,Et.r[0]*V+Et.up[0]*Y,Et.r[1]*V+Et.up[1]*Y,Et.r[2]*V+Et.up[2]*Y,G?Wt/D:_n,G?_n:Wt/D,Ot?Ot.r:1,Ot?Ot.g:1,Ot?Ot.b:1,m[rt])}}for(let it=Z;it<st;it++){let Et=u(it);if(!(Et.gap||U&&!U(Et)))for(let Wt=0;Wt<P;Wt++){let Ot=Mt+(it-Z)*(P+1)+Wt;I.i.push(Ot,Ot+1,Ot+P+1,Ot+1,Ot+P+2,Ot+P+1)}}}},p=(I,E,L={})=>{if(!I.i.length)return null;let D=new ce(I.geo(),E);return D.frustumCulled=!1,D.castShadow=!!L.sombra,D.renderOrder=L.orden||0,i.add(D),D},f=10.5,_={doble:!0,obra:!0};{let I=new qe;x(I,[-f,0],[f,0],{vl:24,partes:2}),p(I,ke({..._,map:c,coche:!0,brillo:[26,.16,.16]}))}{let I=new qe;for(let E of[-1,1])x(I,E<0?[-f,.07]:[f-1,.035],E<0?[-f+1,.035]:[f,.07],{vl:6,tumbada:!0});p(I,ke({..._,map:l[0],coche:!0,brillo:[50,.5,.25],encima:1}))}{let I=new qe;x(I,[-f-.35,1.15],[-f,0],{vl:32,tumbada:!0,v0:1,v1:0}),x(I,[f,0],[f+.35,1.15],{vl:32,tumbada:!0}),p(I,ke({..._,map:l[1],coche:!0,brillo:[60,.35,.12]}))}{let I=new qe,E=new bt(t.chapa[2]),L=new bt(t.chapa[1]),D=new bt(10133676),k=U=>(G,P)=>P.copy(U);for(let U of[-1,1]){let G=(P,q,et)=>U>0?x(I,P,q,{color:k(et)}):x(I,[-q[0],q[1]],[-P[0],P[1]],{color:k(et)});G([f+.35,1.15],[f+.75,1.12],D),G([f+.75,1.12],[f+.95,-.35],E),G([f+.95,-.35],[f+1,-.62],L),G([f+1,-.62],[f+.7,-1.35],E)}x(I,[f+.7,-1.35],[-f-.7,-1.35],{color:k(new bt(4869720))}),p(I,ke({..._,col:!0,brillo:[40,.5,.3]}),{sombra:!0})}{let I=new qe,E=t.neon.map(L=>new bt(L));for(let L of[-1,1]){let D=E[L<0?0:2],k=E[L<0?1:3],U=(G,P)=>P.copy(D).lerp(k,.5+.5*Math.sin(G/90));L>0?(x(I,[f+.3,1.13],[f+.42,1.36],{color:U}),x(I,[f+.42,1.36],[f+.62,1.13],{color:U})):(x(I,[-f-.42,1.36],[-f-.3,1.13],{color:U}),x(I,[-f-.62,1.13],[-f-.42,1.36],{color:U}))}p(I,ke({..._,col:!0,solo:!0,emite:1.9}))}let b={value:new Xt(0,-2.4)};{let I=new qe;x(I,[-5.4,.05],[5.4,.05],{si:D=>D.boost}),p(I,ke({..._,color:1840914,coche:!0,brillo:[30,.2,.1],encima:2}));let E=new qe;x(E,[-4.7,.07],[4.7,.07],{vl:9,si:D=>D.boost}),p(E,ke({..._,map:iu("turbo",Vy),color:16751112,solo:!0,emite:1.75,transparente:!0,encima:4,mueve:b}),{orden:2});let L=new qe;for(let D of[-1,1])x(L,D<0?[-5.7,.07]:[5.35,.07],D<0?[-5.35,.07]:[5.7,.07],{si:k=>k.boost,color:(k,U)=>U.set(16765040)});p(L,ke({..._,col:!0,solo:!0,emite:1.7,encima:3}))}{let I=new qe,E=new qe,L=D=>D.malla;for(let D of[-1,1]){let k=D*(f+.4);x(I,[k,1.2],[k,7.6],{vl:1.6,si:L,v1:4}),x(E,[k-.12,7.6],[k+.12,7.8],{si:L,color:(U,G)=>G.set(t.chapa[1])})}for(let[D,k]of[[I,[[1.2,0],[7.6,4]]],[E,[[7.6,0],[7.8,1]]]])for(let U of[-1,1])for(let G=0;G<r-1;G++)if(s[G].gap&&s[G].malla){let P=D.cuenta,q=A(G);for(let et of[s[G],u(G+1)])for(let[ut,St]of k){let H=U*(f+.4)+(D===E?St?.12:-.12:0);fo.set(t.chapa[1]),D.vert(et.p[0]+et.r[0]*H+et.up[0]*ut,et.p[1]+et.r[1]*H+et.up[1]*ut,et.p[2]+et.r[2]*H+et.up[2]*ut,-U*et.r[0],-U*et.r[1],-U*et.r[2],St,et.s/1.6,fo.r,fo.g,fo.b,q)}U<0?D.i.push(P,P+2,P+1,P+1,P+2,P+3):D.i.push(P,P+1,P+2,P+1,P+3,P+2)}p(I,ke({..._,map:iu("malla",Jy),transparente:!0,sinSombra:!0}),{orden:3}),p(E,ke({..._,col:!0}))}let M=ke({obra:!0,col:!0,brillo:[36,.5,.3]}),S=[],y=[],g=[];{let I=new qe,E=5988460;I.mete(Bn(22.6,.42,.6),Te(0,-1.62,0),E);for(let D of[-1,1])I.mete(Bn(.34,1.5,.5),Te(D*11.45,-.95,0,0,0,D*.16),t.chapa[1]),I.mete(Bn(4.2,.26,.4),Te(D*9.2,-2.05,0,0,0,D*.22),E);for(let D=5;D<r-1;D+=7){let k=s[D];if(k.gap)continue;let U=A(D);y.push({m:Cd(k),o:[U[0],U[1],U[2],U[3]+14]})}let L=Bs(I.geo(),M,y,!0);L.castShadow=!0,i.add(L)}{let I=new qe;I.mete(new ci(.85,1.15,1,10,1,!0),Te(0,.5,0),11841963);let E=new qe;E.mete(Bn(13,.8,1.7),Te(0,-.4,0),11052447),E.mete(Bn(9,.7,1.5),Te(0,-1.1,0),10065551);let L=[];for(let U=10;U<r-1;U+=20){let G=s[U];if(G.gap||G.loop||G.up[1]<.72)continue;let P=A(U),q=[P[0],P[1],P[2],P[3]+26],et=0;for(let ut of[-4.6,4.6]){let St=G.p[0]+G.r[0]*ut,H=G.p[1]+G.r[1]*ut-G.up[1]*2.6,V=G.p[2]+G.r[2]*ut,Y=e(St,V);H-Y<1.2||s.some((rt,Z)=>Z%3===0&&Math.abs(Z-U)>24&&rt.p[1]<H&&Math.hypot(rt.p[0]-St,rt.p[2]-V)<13.5)||(et=1,S.push({m:Te(St,Y-1.5,V,0,0,0,1,H-Y+1.5,1),o:q}))}et&&L.push({m:Cd(G).multiply(Te(0,-1.9,0)),o:q})}let D=Bs(I.geo(),M,S,!0),k=Bs(E.geo(),M,L,!0);D.castShadow=k.castShadow=!0,i.add(D,k)}{let I=-99;for(let[D,k]of s.entries()){let U=Math.abs(k.kr);if(U<1/97||k.loop||k.s-I<(U>1/70?11:16))continue;I=k.s;let G=-Math.sign(k.kr);if(cd(n,k.p[0]+k.r[0]*G*(f+1.7),k.p[2]+k.r[2]*G*(f+1.7),k.p[1]-1,k.p[1]+5,k.s))continue;let P=Ts(k.up),q=Ts(k.r),et=Ts(k.t).negate().addScaledVector(q,-G*.75).normalize(),ut=new Q().crossVectors(P,et).normalize(),St=Math.sign(ut.dot(q))*-G,H=Ts(k.p).addScaledVector(q,G*(f+1.7)).addScaledVector(P,2.95),V=A(D),Y=[V[0],V[1],V[2],V[3]+30];g.push({p:H,x:ut,up:P,z:et,sg:St,w:Y})}let E=new Wn(3.1,3.1),L=new qe;L.mete(Bn(3.3,3.3,.16),Te(0,0,-.1),1711914);for(let D of[-1,1])L.mete(Bn(.18,2.4,.18),Te(D*1.1,-2.6,-.1),3817807);i.add(Bs(E,ke({obra:!0,map:iu("flecha",Wy),emite:t.faros?.95:.35,doble:!0}),g.map(D=>({m:new Yt().makeBasis(D.sg>0?D.x:D.x.clone().negate(),D.sg>0?D.up:D.up.clone().negate(),D.z).setPosition(D.p),o:D.w})),!0),Bs(L.geo(),M,g.map(D=>({m:new Yt().makeBasis(D.x,D.up,D.z).setPosition(D.p),o:D.w})),!0))}let w=new qe,R=new qe,T=[],F=(I,E,L,D,k)=>{let U=ts(n,I),G=Cd(U),P=A(U.i),q=[P[0],P[1],P[2],P[3]+40];for(let H of[-1,1])R.mete(Bn(1.5,12.4,1.5),G.clone().multiply(Te(H*(f+2),4.6,0)),2106927,q),R.mete(Bn(2.2,.6,2.2),G.clone().multiply(Te(H*(f+2),10.6,0)),L[0],q),w.mete(Bn(.3,8.6,.3),G.clone().multiply(Te(H*(f+1.1),5,.7)),D,q);R.mete(Bn(f*2+5.6,3.1,1.5),G.clone().multiply(Te(0,11.9,0)),2106927,q),R.mete(Bn(f*2+6.2,.35,1.9),G.clone().multiply(Te(0,13.6,0)),L[0],q),w.mete(Bn(f*2+2.4,.26,.3),G.clone().multiply(Te(0,10.15,.7)),D,q);let et=Ky(E,L,k);l.push(et);let ut=new Wn(f*2+2,(f*2+2)*160/1024),St=new Float32Array(16);for(let H=0;H<4;H++)St.set(q,H*4);ut.applyMatrix4(G.clone().multiply(Te(0,11.9,.8))),ut.setAttribute("obra",new le(St,4)),T.push(new ce(ut,ke({obra:!0,map:et,solo:!0,emite:t.faros?1.25:1.05})))};return F(n.s0+3,"SALIDA",["#c4162a","#ff6a1a"],16777215,!0),n.cps.forEach((I,E)=>F(I,"CONTROL "+(E+1),["#0b4f8a","#12a5d8"],3528447)),n.abierta&&F(n.meta,"META",["#141824","#3a4258"],16777215,!0),p(R,ke({obra:!0,col:!0,brillo:[36,.5,.3]}),{sombra:!0}),p(w,ke({obra:!0,col:!0,solo:!0,emite:2.2})),i.add(...T),T.forEach(I=>I.frustumCulled=!1),{grupo:i,suelta(){i.traverse(I=>{I.isMesh&&(I.geometry.dispose(),I.material.dispose(),I.dispose?.())}),l.forEach(I=>I.dispose())}}}var lr=(n,t,e)=>n+(t-n)*e,_d=(n,t=0,e=1)=>n<t?t:n>e?e:n,yn=(n,t,e)=>(e=_d((e-n)/(t-n)),e*e*(3-2*e)),su=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},qy=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return lr(lr(su(e,i),su(e+1,i),a),lr(su(e,i+1),su(e+1,i+1),a),o)},po=(n,t,e=4)=>{let i=0,s=.5;for(let r=0;r<e;r++)i+=s*qy(n,t),n=n*2.03+17,t=t*2.03+9,s*=.5;return i},M0={},ru=(n,t)=>M0[n]||=t(),Yy=()=>Yn(512,512,(n,t,e)=>{let i=11,s=()=>(i=i*16807%2147483647)/2147483647;n.fillStyle="#c4c4c4",n.fillRect(0,0,t,e);for(let o=0;o<420;o++){let l=s()*t,c=s()*e,u=8+s()*46,d=s()<.5?"rgba(60,60,60,.16)":"rgba(255,255,255,.18)";for(let h of[-t,0,t])for(let m of[-e,0,e]){if(l+h<-u||l+h>t+u||c+m<-u||c+m>e+u)continue;let A=n.createRadialGradient(l+h,c+m,0,l+h,c+m,u);A.addColorStop(0,d),A.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=A,n.fillRect(l+h-u,c+m-u,2*u,2*u)}}let r=n.getImageData(0,0,t,e),a=r.data;for(let o=0;o<a.length;o+=4){let l=(s()-.5)*46+(s()<.02?-50:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}n.putImageData(r,0,0)},{srgb:!1});function y0(n,t,e,i){let{pts:s,N:r}=n,a=i%997*.37,o=i%787*.53,l=1e9,c=-1e9,u=1e9,d=-1e9;for(let H of s)l=Math.min(l,H.p[0]),c=Math.max(c,H.p[0]),u=Math.min(u,H.p[2]),d=Math.max(d,H.p[2]);let h=(l+c)/2,m=(u+d)/2,A=(c-l)/2+150,x=(d-u)/2+150,p=150,f=2300,_=(H,V)=>{let Y=Math.abs(H);return Math.sign(H)*(Y<.72?Y/.72*V:V+(f-V)*Math.pow((Y-.72)/.28,2.1))},b=(H,V)=>{let Y=t.amplitud,rt=po(H*.0075+a,V*.0075+o),Z=po(H*.0021+o,V*.0021+a,3),st=Math.hypot((H-h)/A,(V-m)/x),Mt=yn(1.05,3.2,st);if(e==="costa"){let it=Z*2.2-.62-.22*st*st;return lr(-9,5+Y*rt,yn(-.1,.42,it))-Mt*6}return e==="valle"?-5+Y*(rt*1.5-.3)+Mt*120*Math.pow(Z+.12,1.6)*1.5:e==="noche"?-5+Y*rt*.5+Mt*70*Math.pow(Z+.12,1.6)*1.5:-5+Y*(rt-.2)+Mt*40*yn(.45,.8,Z)+12*yn(.6,.72,Z)*(1-Mt)},M=[];for(let H=0;H<r;H+=4){let V=s[H];(!V.loop||V.up[1]>.4&&V.p[1]<n.y0+60)&&M.push(V.p[0],V.p[2],V.p[1]-2.4-Math.abs(V.r[1])*11-(V.gap||V.malla?3.5:0))}let S=(H,V)=>{let Y=1e9,rt=1e9;for(let Z=0;Z<M.length;Z+=3){let st=M[Z]-H,Mt=M[Z+1]-V,it=st*st+Mt*Mt;if(it>9e4)continue;let Et=Math.sqrt(it),Wt=M[Z+2]+Math.max(0,Et-19)*.55;Wt<Y&&(Y=Wt),Et<rt&&(rt=Et)}return[Y,rt]},y=new Float32Array((p+1)*(p+1)),g=new Float32Array(y.length),w=new Float32Array(p+1),R=new Float32Array(p+1);for(let H=0;H<=p;H++)w[H]=h+_(H/p*2-1,A),R[H]=m+_(H/p*2-1,x);for(let H=0;H<=p;H++)for(let V=0;V<=p;V++){let Y=H*(p+1)+V,rt=w[V],Z=R[H],st=b(rt,Z),[Mt,it]=S(rt,Z);if(it<300){let Et=e==="costa"&&st<-3||e==="noche"?0:10*yn(70,14,it);st=Math.min(Mt,st+Et)}y[Y]=st,g[Y]=it}let T=(H,V)=>{let Y=0,rt=p;for(;rt-Y>1;){let Z=Y+rt>>1;H[Z]>V?rt=Z:Y=Z}return Y},F=H=>(V,Y)=>{let rt=T(w,V),Z=T(R,Y),st=_d((V-w[rt])/(w[rt+1]-w[rt])),Mt=_d((Y-R[Z])/(R[Z+1]-R[Z])),it=Z*(p+1)+rt;return lr(lr(H[it],H[it+1],st),lr(H[it+p+1],H[it+p+2],st),Mt)},I=F(y),E=F(g),L=new Ce,D=new Float32Array(y.length*3),k=new Float32Array(y.length*3),U=t.suelo.map(H=>new bt(H)),G=new bt,P=new bt,q=new bt(4160056),et=[];for(let H=0;H<=p;H++)for(let V=0;V<=p;V++){let Y=H*(p+1)+V;D.set([w[V],y[Y],R[H]],Y*3)}for(let H=0;H<p;H++)for(let V=0;V<p;V++){let Y=H*(p+1)+V;(V+H)%2?et.push(Y,Y+p+1,Y+1,Y+1,Y+p+1,Y+p+2):et.push(Y,Y+p+1,Y+p+2,Y,Y+p+2,Y+1)}L.setAttribute("position",new le(D,3)),L.setIndex(new le(new Uint32Array(et),1)),L.computeVertexNormals();let ut=L.attributes.normal;for(let H=0;H<y.length;H++){let V=D[H*3],Y=D[H*3+1],rt=D[H*3+2],Z=po(V*.02+5,rt*.02+3,3),st=1-ut.getY(H);G.copy(U[0]).lerp(U[1],yn(.35,.62,Z)),e==="costa"?(G.lerp(P.copy(U[2]).lerp(q,yn(.42,.66,po(V*.011+40,rt*.011,3))),yn(1.2,4.5,Y)*yn(.25,.5,Z+.15)),Y<-2.2&&G.lerp(new bt(8370600),yn(-2.2,-7,Y))):G.lerp(U[2],e==="valle"?yn(.16,.36,st):yn(.1,.34,st)),e==="valle"&&(G.lerp(new bt(3959349),yn(.5,.7,po(V*.006+9,rt*.006,3))*.7),Y>60&&G.lerp(new bt(9080716),yn(60,110,Y)));let Mt=yn(34,12,g[H]);e!=="costa"&&G.lerp(new bt(e==="desierto"?11561540:e==="valle"?10127970:3816776),Mt*.45),k.set([G.r,G.g,G.b],H*3)}L.setAttribute("color",new le(k,3)),L.setAttribute("uv",new le(new Float32Array(y.length*2),2));let St=new ce(L,ke({col:!0,map:ru("suelo",Yy),mapaMundo:1/26,pinta:"b.rgb*=.55+.62*texture2D(uMap,vW.xz*.0061+.37).g;b.rgb*=1.34;"}));return St.frustumCulled=!1,St.castShadow=!0,St.renderOrder=5,{malla:St,alto:I,lejos:E,cx:h,cz:m,rx:A,rz:x}}var la=(n,t,e)=>Math.sin(n*2.1+e*1.3)*.5+Math.sin(e*3.7-t*2.2)*.3+Math.sin(n*5.3+t*4.1)*.2;function v0(n,t){let e=new ci(t?.86:.7,1,1,30,11),i=[9057568,12145197,13988671,10240295,15112796,12738618].map(a=>new bt(a)),s=e.attributes.position,r=new Float32Array(s.count*3);for(let a=0;a<s.count;a++){let o=s.getX(a),l=s.getY(a),c=s.getZ(a),u=Math.atan2(c,o),d=l+.5,h=Math.hypot(o,c),m=1+.17*la(Math.cos(u)*2+n,d*1.2,Math.sin(u)*2)+.06*la(Math.cos(u)*8,d*6+n,Math.sin(u)*8)+(.055*(Math.floor(d*5+.3)%2)-.02)+.24*Math.pow(1-d,4);h>.01&&(o*=m,c*=m),s.setXYZ(a,o,d+(h<.5?.02:0)+.02*la(o*3,n,c*3),c);let A=i[Math.floor((d*8+n*3+.35*la(u,d*3,n))%6+6)%6];r.set([A.r,A.g,A.b],a*3)}return e.setAttribute("color",new le(r,3)),e.computeVertexNormals(),e}function jy(n){let t=new ci(.03,1,1,22,9),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getZ(i),a=e.getY(i)+.5,o=Math.atan2(r,s),l=1+.34*la(Math.cos(o)*2+n,a*1.5,Math.sin(o)*2)*(1-a*.6);e.setXYZ(i,s*l,a+.05*la(s*4,n,r*4)*(1-a),r*l)}return t.computeVertexNormals(),t}function w0(n,t,e,i,s){let r=new un,{alto:a,lejos:o,cx:l,cz:c,rx:u,rz:d}=s,h=(i*7919+131)%2147483647||7,m=()=>(h=h*16807%2147483647)/2147483647,A=(b,M)=>b+m()*(M-b),x=(b,M,S={})=>{let y=[];for(let g=0;g<b*14&&y.length<b;g++){let w=S.lejos||1,R=l+(m()*2-1)*u*w,T=c+(m()*2-1)*d*w,F=o(R,T);if(F<M||S.max&&F>S.max)continue;let I=a(R,T);S.min!==void 0&&I<S.min||S.tope!==void 0&&I>S.tope||S.si&&!S.si(R,T)||y.push([R,I,T,F])}return y},p=(b,M,S,y=!0)=>{let g=Bs(b,M,S,!1);g.castShadow=y,g.renderOrder=1,r.add(g)},f=()=>new bt(1,1,1).multiplyScalar(A(.74,1.14)),_=()=>ke({col:!0,plano:!0});if(e==="desierto"){let b=_(),M=[0,1,2,3,4].map(g=>ru("mesa"+g,()=>v0(g*1.7+.4,g>2))),S=[[],[],[],[],[]],y=[];for(let[g,w,R,T]of x(60,34,{lejos:1.25})){let F=Math.min(A(13,46),(T-17)/1.35),I=A(18,70)*(.6+F/60);F<9||y.some(E=>Math.hypot(E[0]-g,E[1]-R)<E[2]+F*.7)||(y.push([g,R,F]),S[Math.floor(m()*5)].push({m:Te(g,w-3,R,0,m()*6.28,0,F,I,F),c:f()}))}for(let g=0;g<40;g++){let w=g/40*6.283+m()*.1,R=A(780,1700),T=l+Math.cos(w)*(R+u*.4),F=c+Math.sin(w)*(R+d*.4),I=A(70,210);S[g%5].push({m:Te(T,a(T,F)-6,F,0,m()*6.28,0,I,A(90,240),I),c:f()})}M.forEach((g,w)=>p(g,b,S[w]))}else if(e==="costa"){let b=new ce(new Wn(5200,5200).rotateX(-Math.PI/2),ke({agua:!0,color:1019816,brillo:[220,2.4,.95],transparente:!1,pinta:"float ho=clamp(length(vW.xz-cameraPosition.xz)*.0012,0.,1.);b.rgb=mix(vec3(.05,.52,.54),vec3(.01,.17,.34),ho);"}));b.position.set(l,t.agua,c),b.frustumCulled=!1,b.renderOrder=6,r.add(b);let M=[];for(let S=0;S<16;S++){let y=m()*6.283,g=A(900,1900);M.push({m:Te(l+Math.cos(y)*g,t.agua-4,c+Math.sin(y)*g,0,m()*6,0,A(60,190),A(26,90),A(60,150)),c:f()})}p(ru("isla",()=>wd(v0(2.2,!1),(S,y)=>y<.12?15325614:y<.5?6265424:4161349)),_(),M,!1)}else{let b=e==="noche",M=[];for(let S=0;S<46;S++){let y=S/46*6.283+m()*.12,g=A(900,1900),w=l+Math.cos(y)*(g+u*.4),R=c+Math.sin(y)*(g+d*.4),T=A(130,330);M.push({m:Te(w,a(w,R)-12,R,0,m()*6.28,0,T,A(110,330),T),c:f()})}p(ru("monte"+e,()=>wd(jy(3.1),(S,y)=>b?y>.72?9278392:y>.4?4869740:3225674:y>.74?15922680:y>.42?8226692:5209922)),_(),M,!1)}return{grupo:r,suelta(){r.traverse(b=>{b.isMesh&&(Object.values(M0).includes(b.geometry)||b.geometry.dispose(),b.material.dispose(),b.dispose?.())})}}}var au=Q,Zy="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",ou=(n,t,e={})=>new _e({vertexShader:Zy,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...e}),mo=[{dpr:1,ms:0,som:2048,brillo:0,taps:0,af:2},{dpr:1.25,ms:2,som:2048,brillo:1,taps:4,af:4},{dpr:1.5,ms:4,som:4096,brillo:1,taps:6,af:6},{dpr:2,ms:4,som:4096,brillo:1,taps:10,af:16}],lu=class{constructor(t,e){let i=this.r=new zc({canvas:t,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});this.gl=i.getContext(),i.toneMapping=Kn,i.shadowMap.enabled=!0,i.shadowMap.type=Zs,i.info.autoReset=!1,i.sortObjects=!0,this.es=new Si,this.es.matrixWorldAutoUpdate=!0,this.sol=new Ja(16777215,3),this.sol.castShadow=!0,this.sol.shadow.autoUpdate=!1,this.es.add(this.sol,this.sol.target),this.cielo=new $c(i,768),this.es.add(this.cielo.malla),this.somCoche=new tu(i,e),this.fmt=this.formato(),this.q=new Si;let s=new Ce;s.setAttribute("position",new Ve([-1,-1,0,3,-1,0,-1,3,0],3)),this.tri=new ce(s),this.tri.frustumCulled=!1,this.q.add(this.tri),this.qc=new Yi,this.escala=1,this.nivel=-1,this.w=this.h=1,this.bl=[];let r=()=>({value:null}),a=()=>({value:new Xt});this.mPre=ou(`uniform sampler2D t;uniform vec2 px,k;varying vec2 v;vec3 s(vec2 o){return min(texture2D(t,min(v*k+o*px,k-px)).rgb,vec3(24.));}
      void main(){vec3 a=s(vec2(-1.,-1.)),b=s(vec2(1.,-1.)),c=s(vec2(-1.,1.)),d=s(vec2(1.,1.));vec4 w=1./(1.+vec4(max(a.r,max(a.g,a.b)),max(b.r,max(b.g,b.b)),max(c.r,max(c.g,c.b)),max(d.r,max(d.g,d.b))));vec3 e=(a*w.x+b*w.y+c*w.z+d*w.w)/(w.x+w.y+w.z+w.w);float m=max(e.r,max(e.g,e.b)),sa=1.-min(e.r,min(e.g,e.b))/max(m,.001);gl_FragColor=vec4(e*smoothstep(.95,2.1,m)*mix(.16,1.,smoothstep(.12,.6,sa))+e*smoothstep(5.,9.,m)*.6,1.);}`,{t:r(),px:a(),k:a()}),this.mBaja=ou("uniform sampler2D t;uniform vec2 px;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c*.125,1.);}",{t:r(),px:a()}),this.mSube=ou("uniform sampler2D t;uniform vec2 px;uniform float f;varying vec2 v;void main(){vec3 c=texture2D(t,v+vec2(-px.x*2.,0.)).rgb+texture2D(t,v+vec2(px.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,px.y*2.)).rgb+texture2D(t,v-vec2(0.,px.y*2.)).rgb+(texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb)*2.;gl_FragColor=vec4(c*.08333*f,1.);}",{t:r(),px:a(),f:{value:1}},{blending:ui,transparent:!0}),this.fin={t:r(),b:r(),px:a(),k:a(),ct:{value:new Xt(.5,.47)},vel:{value:0},turbo:{value:0},tm:{value:0},expo:{value:1},brillo:{value:.55},nit:{value:0},asp:{value:1},velo:{value:0},golpe:{value:0}},this.mFins=mo.map(o=>ou(`uniform sampler2D t,b;uniform vec2 px,k,ct;uniform float vel,turbo,tm,expo,brillo,nit,asp,velo,golpe;varying vec2 v;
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
      c=mix(c,vec3(1.),golpe);c*=1.-velo;gl_FragColor=vec4(c+(ru-.5)/255.,1.);}`,this.fin,{defines:{TAPS:o.taps,...o.brillo?{BRILLO:1}:{}}})),this.reloj=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.pend=[],this.gpu=0}formato(){let t=this.r,e=this.gl;for(let i of[{format:qa,type:Xa},{format:Fn,type:Mn}])try{for(;e.getError(););let s=new Ge(8,8,{...i,samples:4,depthBuffer:!0});t.setRenderTarget(s);let r=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&!e.getError();if(t.setRenderTarget(null),s.dispose(),r)return i}catch{t.setRenderTarget(null)}return{}}calidad(t,e){if(t!==this.nivel){this.nivel=t;let i=mo[t];Ut.uTaps.value=t>1?1:0,g0(i.af,this.r),this.mFin=this.mFins[t],this.tam()}e||this.alDia()}alDia(){let t=mo[this.nivel],e=this.sol.shadow;e.mapSize.x!==t.som&&(e.mapSize.set(t.som,t.som),e.map?.dispose(),e.map=null,this.sombra())}tam(){let t=innerWidth,e=innerHeight,i=mo[Math.max(0,this.nivel)],s=Math.min(devicePixelRatio||1,i.dpr);s=Math.min(s,Math.sqrt([16e5,24e5,38e5,84e5][Math.max(0,this.nivel)]/(t*e)));let r=Math.max(2,Math.round(t*s)),a=Math.max(2,Math.round(e*s));this.r.setPixelRatio(1),this.r.setSize(r,a,!1);let o=this.r.domElement.style;o.width=t+"px",o.height=e+"px",this.w=r,this.h=a,this.rt?.dispose();for(let c of this.bl)c.dispose();let l={...this.fmt,minFilter:Ne,magFilter:Ne,generateMipmaps:!1};if(this.rt=new Ge(r,a,{...l,samples:i.ms,depthBuffer:!0,stencilBuffer:!1}),this.bl=[],i.brillo)for(let c=0,u=r>>2,d=a>>2;c<5&&u>4&&d>4;c++,u>>=1,d>>=1)this.bl.push(new Ge(u,d,{...l,depthBuffer:!1}));this.aspecto=t/e}async pon(t,e,i=1,s){let r=oa[e],a=this.turno=(this.turno||0)+1,o=async()=>(await s?.(),this.turno===a),l=y0(t,r,e,i);if(!await o())return l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let c=x0(t,r,l.alto);if(!await o())return c.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let u=w0(t,r,e,i,l);if(!await o())return c.suelta(),u.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;this.quita(),this.mapa={tr:t,T:r,tema:e,terr:l,pista:c,deco:u},this.es.add(c.grupo,u.grupo,l.malla);for(let d of[c.grupo,u.grupo])d.traverse(h=>{h.matrixAutoUpdate=!1});if(l.malla.matrixAutoUpdate=!1,this.tema!==e){this.tema=e;let d=(h,m)=>h.value.setRGB(...m);Ut.uSol.value.set(...r.sol).normalize(),d(Ut.uLuz,r.luz),d(Ut.uAlto,r.alto),d(Ut.uBajo,r.bajo),d(Ut.uNiebla,r.niebla),d(Ut.uNieblaSol,r.nieblaSol),d(Ut.uCenit,r.cenit),d(Ut.uHoriz,r.horiz),Ut.uNieblaK.value=r.nieblaK,this.fin.expo.value=r.expo,Ut.uFaro.value=r.faros?3.2:0,this.cielo.pon(r),Ut.uCieloK.value=r.faros?1.8:1,Ut.uPiso.value.set(r.asfalto).multiplyScalar(r.faros?.55:1.35)}return this.encaja(t),this.sombra(),!0}quita(){let t=this.mapa;t&&(this.es.remove(t.pista.grupo,t.deco.grupo,t.terr.malla),t.pista.suelta(),t.deco.suelta(),t.terr.malla.geometry.dispose(),t.terr.malla.material.dispose(),this.mapa=null)}encaja(t){let e=Ut.uSol.value,i=new au().crossVectors(new au(0,1,0),e).normalize(),s=new au().crossVectors(e,i),r=[1e9,-1e9,1e9,-1e9,1e9,-1e9],a=new au;for(let h=0;h<t.N;h+=6)a.set(...t.pts[h].p),[a.dot(i),a.dot(s),a.dot(e)].forEach((m,A)=>{r[A*2]=Math.min(r[A*2],m),r[A*2+1]=Math.max(r[A*2+1],m)});let o=34,l=i.clone().multiplyScalar((r[0]+r[1])/2).addScaledVector(s,(r[2]+r[3])/2).addScaledVector(e,r[5]),c=this.sol.shadow.camera,u=(r[1]-r[0])/2+o,d=(r[3]-r[2])/2+o;c.left=-u,c.right=u,c.top=d,c.bottom=-d,c.near=1,c.far=260+r[5]-r[4]+160,this.sol.position.copy(l).addScaledVector(e,260),this.sol.target.position.copy(l),c.updateProjectionMatrix(),this.sol.updateMatrixWorld(),this.sol.target.updateMatrixWorld()}sombra(){this.pideSombra=1}pintaSombra(t){if(this.pideSombra=0,!this.mapa)return;let e=this.r,i=Ut.uSombraK.value,s=Ut.uObra.value,r=[];Ut.uSombraK.value=0,Ut.uObra.value=1e9,this.sol.shadow.needsUpdate=!0,e.shadowMap.needsUpdate=!0,this.es.traverse(l=>{l.visible||(r.push(l),l.visible=!0)});let a=this.rt;if(a.viewport.set(0,0,4,4),a.scissor.set(0,0,4,4),a.scissorTest=!0,e.setRenderTarget(a),e.render(this.es,t),!this.probados){this.probados=1;for(let l of this.mFins)this.pasa(l,null)}e.setRenderTarget(null);for(let l of r)l.visible=!1;let o=this.sol.shadow;Ut.uSombra.value=o.map.depthTexture,Ut.uMSombra.value=o.matrix,Ut.uTexel.value=1/o.mapSize.x,Ut.uSombraK.value=i,Ut.uObra.value=s}async calienta(t){let e=this.r;try{e.setRenderTarget(this.rt);let i=e.compileAsync(this.es,t);e.setRenderTarget(null),await Promise.race([i,new Promise(s=>setTimeout(s,3e3))])}catch{e.setRenderTarget(null)}}pasa(t,e){let i=this.r;this.tri.material=t,i.setRenderTarget(e),i.render(this.q,this.qc)}dibuja(t,e){let i=this.r,s=this.gl,r=mo[this.nivel];i.info.reset(),this.pideSombra&&this.pintaSombra(t),Ut.uT.value=e.t%1e3;let a=null;this.reloj&&!this.mide&&(this.recoge(),this.pend.length<4&&(a=s.createQuery(),s.beginQuery(this.reloj.TIME_ELAPSED_EXT,a))),e.coche&&this.somCoche.pinta(e.coche.position,e.coche.quaternion);let o=Math.max(2,Math.round(this.w*this.escala)),l=Math.max(2,Math.round(this.h*this.escala)),c=this.rt;c.viewport.set(0,0,o,l),c.scissor.set(0,0,o,l),c.scissorTest=!0,i.setRenderTarget(c),i.render(this.es,t);let u=this.fin,d=this.bl;if(u.k.value.set(o/this.w,l/this.h),u.px.value.set(1/this.w,1/this.h),d.length){let h=this.mPre.uniforms;h.t.value=c.texture,h.k.value.copy(u.k.value),h.px.value.copy(u.px.value),this.pasa(this.mPre,d[0]);let m=this.mBaja.uniforms,A=this.mSube.uniforms;for(let x=1;x<d.length;x++)m.t.value=d[x-1].texture,m.px.value.set(.5/d[x].width,.5/d[x].height),this.pasa(this.mBaja,d[x]);i.autoClear=!1;for(let x=d.length-1;x>0;x--)A.t.value=d[x].texture,A.px.value.set(.5/d[x].width,.5/d[x].height),A.f.value=.85,this.pasa(this.mSube,d[x-1]);i.autoClear=!0,u.b.value=d[0].texture}u.t.value=c.texture,u.vel.value=e.vel||0,u.turbo.value=e.turbo||0,u.velo.value=e.velo||0,u.golpe.value=e.golpe||0,u.tm.value=e.t%100,u.asp.value=Math.min(1.8,this.aspecto),u.nit.value=this.escala<.97?.16:.09,this.pasa(this.mFin,null),a&&(s.endQuery(this.reloj.TIME_ELAPSED_EXT),this.pend.push(a))}recoge(){let t=this.gl;for(;this.pend.length;){let e=this.pend[0];if(!t.getQueryParameter(e,t.QUERY_RESULT_AVAILABLE))break;if(!t.getParameter(this.reloj.GPU_DISJOINT_EXT)){let i=t.getQueryParameter(e,t.QUERY_RESULT)/1e6;i>0&&i<400&&(this.gpu=this.gpu?this.gpu+(Math.min(i,this.gpu*1.6+1.5)-this.gpu)*.15:Math.min(i,30))}t.deleteQuery(e),this.pend.shift()}}};var Fi=()=>new Q,bd=(n,t,e)=>n<t?t:n>e?e:n,cu=(n,t,e)=>n+(t-n)*e,Pn=(n,t)=>1-Math.exp(-n*t),jn=Fi(),Un=Fi(),Zn=Fi(),Ie=Fi(),uu=Fi(),dn=Fi(),Is=Fi(),Sd=Fi(),$y=ea(),C0=ea(),_0=[0,0,0],hu=class{constructor(){this.c=new An(62,1,.4,5200),this.d=new Q(0,0,1),this.u=new Q(0,1,0),this.p=Fi(),this.m=Fi(),this.dist=6.3,this.lat=0,this.modo=0,this.fov=0,this.snap=!0,this.sac=0,this.t=0,this.ac=0,this.v0=0}aspecto(t){this.c.aspect=t,this.c.updateProjectionMatrix()}sacude(t){this.sac=Math.max(this.sac,t)}abre(t,e){let i=this.c;this.snap||!e?this.fov=t:this.fov+=(t-this.fov)*Pn(e,5),Math.abs(i.fov-this.fov)>.02&&(i.fov=this.fov,i.updateProjectionMatrix())}lado(t){let e=this.c,i=innerWidth,s=innerHeight,r=e.aspect<1;t?e.setViewOffset(i,s,r?0:-i*.2*t,r?s*.2*t:0,i,s):e.view?.enabled&&e.clearViewOffset()}carrera(t,e,i,s,r,a){let o=this.c,l=o.aspect<1,c=s.q2,u=Math.min(1,s.vel/91),d=s.air?1:0;this.t+=t,Is.set(c.n[0],c.n[1],c.n[2]),t>0&&(this.ac+=((s.vel-this.v0)/t-this.ac)*Pn(t,8),this.v0=s.vel),jn.set(0,0,1).applyQuaternion(i),Un.set(0,1,0).applyQuaternion(i),this.sac=Math.max(0,this.sac-t*2.6);let h=this.sac*this.sac*.22+u*u*.005+a*.016;if(this.modo===1){o.position.copy(e).addScaledVector(Un,.52).addScaledVector(jn,.62),o.up.copy(Un),dn.copy(o.position).addScaledVector(jn,10).addScaledVector(Un,-.35),o.position.addScaledVector(Un,Math.sin(this.t*83)*h*.35),o.lookAt(dn),this.abre((l?84:68)+13*Math.pow(u,1.6)+a*6,t),this.snap=!1,this.d.copy(jn),this.u.copy(Un);return}d?(Un.multiplyScalar(.45),Un.y+=.55,Un.normalize()):Un.copy(Is);let m=s.vel<6?0:d?.85:.78*s.dr;m&&(Sd.set(s.v[0],s.v[1],s.v[2]).normalize(),Sd.dot(jn)>.2&&jn.lerp(Sd,m).normalize()),Zn.crossVectors(jn,Un).normalize(),this.snap?(this.d.copy(jn),this.u.copy(Un),this.dist=6.3,this.lat=this.ac=0,this.v0=s.vel):(this.d.lerp(jn,Pn(t,c.loop?16:cu(9,13,u))).normalize(),this.u.lerp(Un,Pn(t,d?2.2:c.loop?14:7)).normalize()),this.dist+=((l?9.6:6.1)+bd(this.ac*.022,-.55,.8)+a*.9-this.dist)*Pn(t,4),uu.copy(e),d||uu.addScaledVector(Is,-(s.h-.46)*.8),this.lat+=((d?0:bd(s.giro*s.vel*4e-4,-.025,.025))-this.lat)*Pn(t,4),Ie.copy(uu).addScaledVector(this.d,-this.dist).addScaledVector(this.u,l?3.3:2),Ie.toArray(_0);let A=rr(r,_0,s.i,$y);if(!A.gap&&Math.abs(A.d)<15&&A.h>-6){A.h<1&&(Ie.x+=A.up[0]*(1-A.h),Ie.y+=A.up[1]*(1-A.h),Ie.z+=A.up[2]*(1-A.h));let x=Math.abs(A.d)-(10.5-.5);if(x>0&&A.h<4&&!d){let p=-x*Math.sign(A.d);Ie.x+=A.r[0]*p,Ie.y+=A.r[1]*p,Ie.z+=A.r[2]*p}}Ie.addScaledVector(Zn,Math.sin(this.t*71)*h).addScaledVector(this.u,Math.sin(this.t*83+1)*h),o.position.copy(Ie),o.up.copy(this.u).addScaledVector(Zn,this.lat),o.lookAt(dn.copy(uu).addScaledVector(this.d,7).addScaledVector(this.u,l?.9:.8)),this.abre((l?70:54)+15*Math.pow(u,1.6)+a*7,t),this.snap=!1}escaparate(t,e,i,s,r){let a=this.c,o=a.aspect<1,l=r*.32+2.4,c=o?9.5:6.4,u=s.q2.n;Is.set(u[0],u[1],u[2]),jn.set(0,0,1).applyQuaternion(i),Zn.crossVectors(jn,Is),a.position.copy(e).addScaledVector(Zn,Math.sin(l)*c).addScaledVector(jn,Math.cos(l)*c).addScaledVector(Is,1.15+.5*Math.sin(r*.21)),a.up.copy(Is),a.lookAt(dn.copy(e).addScaledVector(Is,.1)),this.snap=!0,this.abre(o?52:40,0),this.snap=!0}dron(t,e,i,s,{alto:r=30,atras:a=62,lado:o=26,mira:l=26,fov:c=58}={}){let u=ts(e,Math.max(0,i-a),C0),d=Math.sin(s*.35)*o;Ie.set(u.p[0]+u.r[0]*d,Math.max(u.p[1],6)+r,u.p[2]+u.r[2]*d);let h=ts(e,Math.min(e.length-1,i+l),C0);dn.set(h.p[0],Math.min(h.p[1],40)*.8+4,h.p[2]),this.snap?(this.p.copy(Ie),this.m.copy(dn)):(this.p.lerp(Ie,Pn(t,2.1)),this.m.lerp(dn,Pn(t,3))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?c+22:c,t),this.snap=!1}obra(t,e,i,s){if(!e.lisa){let o=e.N,l=34,c=e.lisa=new Float32Array(o*3);for(let u=0;u<3;u++){let d=0,h=m=>e.pts[m<0?0:m>=o?o-1:m].p[u];for(let m=-l;m<=l;m++)d+=h(m);for(let m=0;m<o;m++)c[m*3+u]=d/(2*l+1),d+=h(m+l+1)-h(m-l)}}this.snap?this.so=i:this.so+=(i-this.so)*Pn(t,3.4);let r=e.lisa,a=(o,l)=>{o=bd(o/e.length*e.N,0,e.N-1.01);let c=Math.floor(o),u=o-c;return l.set(cu(r[c*3],r[c*3+3],u),cu(r[c*3+1],r[c*3+4],u),cu(r[c*3+2],r[c*3+5],u))};a(this.so-12,Ie),a(this.so+74,dn),Zn.copy(dn).sub(Ie),Zn.set(-Zn.z,0,Zn.x),Zn.lengthSq()>1&&Zn.normalize(),Ie.addScaledVector(Zn,Math.sin(s*.5)*20),Ie.y=Math.max(Ie.y,8)+29+5*Math.sin(s*.37),dn.y=dn.y*.85+5,this.snap?(this.p.copy(Ie),this.m.copy(dn)):(this.p.lerp(Ie,Pn(t,6)),this.m.lerp(dn,Pn(t,7))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?82:60,t),this.snap=!1}general(t,e,i){let[s,r,a,o]=e,l=(s+r)/2,c=(a+o)/2,u=Math.max(r-s,o-a)*(this.c.aspect<1?.95:.56)+70,d=i*.1+1;Ie.set(l+Math.cos(d)*u,u*.52+20,c+Math.sin(d)*u),dn.set(l,6,c),this.snap?(this.p.copy(Ie),this.m.copy(dn)):(this.p.lerp(Ie,Pn(t,1.6)),this.m.lerp(dn,Pn(t,1.8))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(56,t),this.snap=!1}},b0=n=>{let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let r of n.pts)t=Math.min(t,r.p[0]),e=Math.max(e,r.p[0]),i=Math.min(i,r.p[2]),s=Math.max(s,r.p[2]);return[t,e,i,s]};var go=(n,t,e)=>n<t?t:n>e?e:n;var du=class{constructor(){this.T=1/60,this.ref=1/50,this.h=new Float64Array(60),this.o=new Float64Array(60),this.n=0,this.deuda=0,this.fps=60,this.lentos=this.total=0,this.t=0,this.techo=1,this.techoT=0,this.bien=this.mal=this.holgado=0,this.media0=0,this.rendido=!1}medio(t,e,i){let s=0,r=0;for(let a=0;a<e;a++)t[a]>i*.8&&t[a]<i*1.2&&(s+=t[a],r++);return r>e*.1?s/r:0}suaviza(t){if(!(t>0))return 0;if(t>.12)return this.deuda=0,.05;if(this.h[this.n++%60]=t,this.n>=24&&this.n%15===0){let a=Math.min(60,this.n),o=this.o.subarray(0,a);o.set(this.h.subarray(0,a)),o.sort();let l=this.medio(o,a,o[a>>1]),c=this.medio(o,a,o[Math.floor(a*.1)]);l&&(this.T=go(l,1/250,1/20)),c&&c<this.ref&&(this.ref=Math.max(c,1/250))}let e=this.T,i=Math.max(1,Math.round(t/e));if(Math.abs(t-i*e)>e*.3)return this.deuda=0,t;let s=i*e;this.deuda+=t-s;let r=go(this.deuda,-.02*e,.02*e);return this.deuda-=r,s+r}vigila(t,e,i){if(!(t>0)||t>.25)return 0;let s=go(this.ref,1/75,1/50);if(this.t+=t,this.total++,t>s*1.45&&this.lentos++,this.techoT-=t,this.t<.5)return 0;let r=this.t/this.total,a=this.lentos/this.total,o=e.gpu;if(this.fps=1/r,this.t=this.lentos=this.total=0,this.rendido)return 0;let l=e.escala;if(o){let u=o/(s*800);u>1.04||a>.12&&u>.85?l*=go(Math.sqrt(1/Math.max(u,1.06)),.82,.97):u<.82&&a<.05&&(l*=1.03)}else a>.08?(l>.97&&(this.media0=r),l-=a>.5?.13:.06,this.techo=Math.max(.6,l+.02),this.techoT=40,this.bien=0):++this.bien>6&&a===0&&(l+=.03,this.bien=0);this.techoT<0&&(this.techo=1),e.escala=go(l,.6,o?1:this.techo);let c=e.escala<=.6+.001&&(o?o>s*900:a>.1);return this.mal=c?this.mal+1:0,this.holgado=o&&e.escala>=.999&&o<s*420&&a<.03?this.holgado+1:0,this.mal>(i?2:6)?(this.mal=0,!o&&e.nivel===0&&r>this.media0*.9?(this.rendido=!0,e.escala=1,2):-1):i&&this.holgado>12?(this.holgado=0,1):0}};var tw=[[.975,1.486,.3],[-.975,1.486,.3],[.955,-1.314,.37],[-.955,-1.314,.37]],Ed=[[14684202,.45,.32,1,.03],[723983,.3,.4,.9,.12],[1382172,.4,.42,.9,.1],[526603,.2,.72,0,1],[263690,0,.05,1,0],[16777215,.05,.35,1,.06],[11901574,1,.3,0,1],[658190,.2,.35,1,.08],[10133933,1,.27,0,1],[15988218,1,.18,0,1],[9146262,1,.45,0,1],[16761856,.1,.35,1,.1],[1381914,0,.82,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1]],ew=`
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
vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=mat3(modelMatrix)*n;vS=(uMSombra*vec4(vW+normalize(vN)*.12,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,nw=`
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
 col+=uEmi[vI];gl_FragColor=vec4(col,al);}`;function E0(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Ys(i);return s.colorSpace=nn,s.anisotropy=4,s}var cr;function iw(){if(cr)return cr;cr={};let n=window.COCHE,t=Uint8Array.from(atob(n.d),e=>e.charCodeAt(0)).buffer;window.COCHE=null;for(let e of["cuerpo","rueda","rotulo","dorsal"]){let i=n.c[e],s=new Vr(new Int16Array(t,i.p,i.v*4),4),r=new Vr(new Int8Array(t,i.n,i.v*4),4),a=i.b===2?Uint16Array:Uint32Array,o=i.u===void 0?null:new le(new Float32Array(t,i.u,i.v*2),2),l=[new fs(s,3,0,!0),new fs(s,1,3,!1),new fs(r,3,0,!0),new fs(r,1,3,!0)];cr[e]=[[i.x,i.i,i.ci],[i.y,i.l,i.cl]].map(([c,u,d])=>{let h=new Ce;return h.setAttribute("position",l[0]),h.setAttribute("pid",l[1]),h.setAttribute("normal",l[2]),h.setAttribute("ao",l[3]),o&&h.setAttribute("uv",o),h.setIndex(new le(new a(t,c,u),1)),d&&(h.addGroup(0,d,0),h.addGroup(d,u-d,1)),h.boundingSphere=new bn(new Q,4),h})}return cr.e=n.c.e,cr.w=n.c.w,cr}function B0(){let n=iw(),t=new un,e=new un;e.position.set(0,-.46,-.086),t.add(e);let i={value:new bt(1,1,1)},s={value:Ed.map(E=>new bt(E[0]))},r={value:Ed.map(E=>new pe(E[1],E[2],E[3],E[4]))},a={value:Ed.map(()=>new bt(0,0,0))},o=a.value,l=(E={},L={},D={})=>new _e({vertexShader:ew,fragmentShader:nw,uniforms:{...Ut,uAc:i,uCol:s,uMat:r,uEmi:a,...D},defines:{ESC:n.e.toFixed(4),...E},...L}),c=(E,L,D=-1,k=e)=>{let U=new ce(E[1],L);return U.renderOrder=D,U.frustumCulled=!1,U.geos=E,k.add(U),U},u=c(n.cuerpo,[l(),l({},{side:We})]),d={value:E0(1024,152,(E,L,D)=>{E.clearRect(0,0,L,D),E.fillStyle="#fff",E.font='italic 900 132px Titulos,"Arial Black",Arial,sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText("BERGA-MANIA",L/2,D/2+8,L-20)})},h={value:null},m={transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2},A=c(n.rotulo,l({DIBUJO:1},m,{uMap:d}),1),x=c(n.dorsal,l({DIBUJO:1},m,{uMap:h}),1),p=new Xi(new Float32Array(4),1).setUsage(qr);for(let E of n.rueda)E.setAttribute("giro",p);let f=new qs(n.rueda[1],l({RUEDA:1},{side:We}),4);f.geos=n.rueda,f.renderOrder=-1,f.frustumCulled=!1,f.instanceMatrix.setUsage(qr),e.add(f);let _=new _e({transparent:!0,depthWrite:!1,blending:ui,side:We,toneMapped:!1,uniforms:{k:{value:0},t:{value:0}},vertexShader:"varying vec2 v;uniform float k,t;void main(){v=uv;vec3 p=position;p.xy*=1.+.25*sin(t*70.+p.z*9.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;uniform float k;void main(){float a=pow(clamp(1.-v.y,0.,1.),1.4);vec3 c=mix(vec3(1.,.32,.05),vec3(.25,.55,1.),1.-smoothstep(.0,.35,v.y));gl_FragColor=vec4(c*a*k*3.2,1.);}"}),b=[-1,1].map(E=>{let L=new ci(.012,.062,1,12,6,!0);L.translate(0,.5,0),L.rotateX(-Math.PI/2);let D=new ce(L,_);return D.position.set(E*.115,.405,-2.06),D.visible=!1,D.renderOrder=46,e.add(D),D}),M=new Yt,S=new Je,y=new Jn,g=new Q,w=new Q,R=[0,0,0,0],T=[u,A,x,f],F=!1;o[16].setRGB(.87,.92,1).multiplyScalar(4);let I={root:t,body:e,detalle(E){if(E!==F){F=E;for(let L of T)L.geometry=L.geos[E?0:1]}},viste(E,L,D){let k=new bt(E),U=.3*k.r+.59*k.g+.11*k.b,G=D?new bt(D):U>.42?new bt(789777):new bt(16053492);s.value[0].copy(k),i.value.copy(G),s.value[5].copy(G),h.value?.dispose(),h.value=E0(256,256,(P,q,et)=>{P.clearRect(0,0,q,et),P.fillStyle="#fff",P.beginPath(),P.arc(128,128,122,0,7),P.fill(),P.lineWidth=10,P.strokeStyle="#111",P.beginPath(),P.arc(128,128,110,0,7),P.stroke(),P.fillStyle="#111",P.font='italic 900 160px Titulos,"Arial Black",Arial,sans-serif',P.textAlign="center",P.textBaseline="middle",P.fillText(String(L),124,138,190)})},calor:0,mueve(E,L,D){let k=0;for(let P=0;P<4;P++){let q=(E.comp?.[P]??.06)-.06,et=Math.max(-.075,Math.min(.045,q)),[ut,St,H]=tw[P],V=Math.sign(ut);k+=(q-et)/4,R[P]=(R[P]+(P<2?E.vel:E.brake>.3&&E.dr>.4?E.vel*.25:E.vel*(1+(E.dr||0)*.5))*L/.375)%6.28318,p.array[P]=R[P]*V,f.setMatrixAt(P,M.compose(g.set(ut,.375+et,St),S.setFromEuler(y.set(0,(P<2?-E.delta:0)+(V<0?Math.PI:0),0)),w.set(H/n.w,1,1)))}p.needsUpdate=f.instanceMatrix.needsUpdate=!0,e.position.y=-.46+Math.max(-.02,Math.min(.12,k)),this.calor=Math.max(0,Math.min(1,this.calor+(E.brake*Math.min(1,E.vel/40)*1.6-.55)*L)),o[10].setRGB(1,.07,.005).multiplyScalar(this.calor*this.calor*5);let U=E.brake>.1?1:0,G=E.boost||0;o[13].setRGB(1,.07,.03).multiplyScalar(1.3+U*4.2),o[14].setRGB(1,.1,.05).multiplyScalar(.1+U*3.4),o[15].setRGB(1,.07,.03).multiplyScalar(.7+U*3),o[17].setRGB(1,.4,.1).multiplyScalar(G*5),_.uniforms.k.value=G,_.uniforms.t.value=D%100;for(let P of b)P.visible=G>.02,P.scale.set(1,1,(.35+.75*G)*(1+.22*Math.sin(D*91+P.position.x*9)))}};return I.viste("#e0102a",1),I}var fu={e:2.7,p:"XxpYLFKyoBlILPmxixc9LJux9BpeLHiygByhK3WvbRF9KzGuRBUqLCSx7xEVLKSwhBEXLI+wGxEuLJ2woBBXLKmw7w+rLAqx3AzvLTOyugr4LSGy4Qv5LTeywQn4LROycQHpLbKxMwf3LfaxAADwLcSxbvfjLcixOvruLdOxQ/XwLQqyLfP3LUqym/P7LUayvOoqLCSxEe4VLKSwLe4WK2utNtOCLUu+MtxOLsy50N0sLke4QNtMLuS6M9lKLnm9ZNUoLgHHGdVDLqrJPdUiLqzJ8dQ5LnDM9tQdLpjJ1dQsLkXPidTiLXvbnNT5LUPYwNQdLinSYtSzLV/hydUqLojEZ9b/LVfCxtBYLcTFNtSFLe/lWtM0LdDlCdEILF7lTdLCLKTlTc3lKTXPYtCRKzLl3tIDLb3lKM36JybWU81cJ7DjVc2RJ8Djes0CKOPjLs98Ksvkws8LKwHlVc0WLBLFL89OLFO9PM4PLFzHAQ+3JqOn5xxvKFWq1hrkIzanlCWKJ/6rRSCYKwauXh6tK8ytRCC/LKqvUh9sLWOxECSvLL6x+iWQLfS1di3FKS2zGSE8Lmi3px8+LoG2yyNULu+5NyoqLojEeStsLci72SZFLl69xiVJLha8wCRMLuS60ycVLuK+MCr6LYnEnCooLgHHCisdLpjJ6Co+LqTJpTJZLMW+uiqHJ4Kuqi/QKru2Oi9YLcTFtzJXLOzB5CTHJKCpWzINJB6ueDISJs+vmTIwKeWzszLlKTXPHDJhKR/ZpywzLeblni+RKzLlPjALKwHloitlLaTlpythLe7l4Ct6LQLmuyuPLaTlnCtsLenkrCuhLYnjkit4LYjjniuzLV/huCuZLYjjiyvKLZvedyviLXvbRivSLUPYZCv5LUPYwyoiLqzJQCsdLinSKyssLkXPsy3CLLnlIy0DLdPl+C4ILHPlAACUKsSqAxE0KeupxA0MJZGmPPIMJZGm//C3JqOn6fDFK2+s2fH9LIOugQ1dLYuv3w5vLH+tFPCyLByxfu4bLJ+weuhBLKqxCOVbLGmybOZRLCKymORqLKOyB+TNKyuwKuSFLOay++IHLfazh+4HKcmppOLDKZarruBsLWOxYOAwLma2D+AvLte2g91yLXyyVtDQKru2odgRLCizvNC8Kf6zbNqKJ/6rdM3GJ7yxA9kdJZ+qZ95YJIqopc0NJB6u880mH3KrvN+/LKqvwxwjKjKsaBtqLKOy1huFLOayBR0HLfaz8R8vLte2nzJMK+y48uLbIc+mouGtK8yte811LMvBYc36K8O7Ys1bKkq2I8uHJkTEfszCJza1MMurJAK6Msu2JfG9QMuVHpqxZMvYHHWwOsvGJCnIEMugIXq0e8wMGeTfjcwsGe3fnMzsGR3elsxuGf3fQMzVGOHfVczmGOXfFMy0GNnf58uOGNHfhsu4GAzVkssnGKrfq8tSGLbfRcvSHyPQM808JL/iR839JPTizMypIMbhscxAH2fhGCsxLmzMMCTNMzLf9SP6Mynf7yMINFHhrCNDNEPjkiR4Mwfd4yQwM+HaaCb0MXDVvSpWLnnIsCfDLznD4yfOMC/ROiHGLzC55SAeMNW6YB+pMuHKzB7hM53TxR4zNEvWZR4aNeXgjh64NKTbZB60NJXbWR4/NTfjQB5bNTblQB5yNdrmQh6CNSToSx6ZNf7pRh6ONRPpSB6VNavpqh6gNRzqTh6bNSLqVx5rNS/qbh+1NRbqgSGyNdzp9x/CNQfqgyHiNcrpryHdNdHpFyKhNaXp9CLtNG7p1SLING/pISPGNFzpESPUNFXpJCPENE3pFiPONOXoDCOYNFTpTCOdNH/nfSNvNPXkASNgNE3akx5HNO3Y0NvNMzLfEdwINFHhVNxDNEPjp9wINCDYHdjOMC/RmNn0MXDVUNjDLznD1N7QLz25XdiILxjDwt6ZL1S5697aL1C5oOCpMuHKreFyNdnmm+EaNeXgcuG4NKTbm+G8NFXep+E/NTfjwOFbNTblh+GdNSDqvuGCNSToouGbNSLquOGVNavpCeDBNffpVuGgNRzqfd7iNcrptd7gNdLpUd7cNcHp6d2hNaXpz9y2NFfoNN0PNXzpqd1wNZHpC93sNF/p39zGNFzpldx9NPbkbtt4MwfdQ9VWLnnINOHhM53TO+EzNEvWM+F8NPvY6yUdMi7XoCpALuzI9yd7L6PDPiGZL1S5XB95MujKZR68NFXeFdodMi7X7dySNEfpidVLLgbIEN2wNGXpXd6uNdTpneFrNTLqeOAEMtzHbeFHNO3YqzHtGc2pfjMsEgutQzFlFTepwTMvFdWtEzOVEKiscDNPERmtrDCTEHyppCc2Eaan9jGAEAWrOjOVEOSsWzPREA6tkSVEHVenDTImH3KrnDTYHHWwzTTpJfe/3TSHJkTExjTGJCnIijTsGPvUzzRBGbzUrzTDGGjVgjMXGXvfVzRxGHLZNjR2GJjfYjRCGH7fcDQkGJbfZDQ8GLHfbjQnGKrfRDRkGMjfMDR5GMzfAzShGNXfxzPRGMXf1TPFGN3fkzP9GNPfmTP2GOrfdDMrGfnfcTMyGcLfajNtGQngZzNyGa7fajPXGSLgazN7GkrgbDNnG4LgaTONHMrgzTI+JNLiNDOqINfhRDMOISraUDNBH3fhuTL+JAjjrjKGJS/jhzIBKPPjrDKPJ8/jnzLIJ9DjrTJaJ7/j0jB7Kt7k0DTRIx249DSDIZi0uzTSHyPQYTPcHR3h1TPKGI7fKRbUIfulHA6FHZukXv65H62kXPQ4Im+lC/mcGRWk5PGFHZukZuJdG7Wlb9pEHVenVc7tGc2p7c6fEzWpH9l7GCKnddybE6Cmpt9xFf+lKdvOEu2mUNm0EWSnFNC9EEqpWthVEaGn19heEbmn4t7+FCSm9/cjFiSkPPVCFjOk9O48FnSkLew9Fp6klvNHFkCk3eT9FUKlqODPFdOlWumVGMmk6OYMFgulaOksFtKkXvgSFiOkAAABFEGknfwQFEKkWgMnFD+kVSU7IpOoxTSAHrqxeB1rHeylrBtTGEilIiESFSSmiyObE6Cm1yTOEu2mriaVEWinWiBxFf+lWB/PFdOlIxv9FUKlCQgjFiSkogcSFiOkagxHFkCk0xM9Fp6kDBE8FnSkmBYsFtKkGBkMFgulpjI7JmTjpzLWJpXjXzJTKADkI8+PEJepbcwrEjStCs6AEAWrxsyVEOSs4cyBEBqtl8zYGRbglcx8Gj3glcxnG3Xgl8yOHLvgn8zcHR3hWc3ZJofjsjQTIBazKjOLECqtwDRdIhzNUydOEcenyh+0FRemshzyFaOlwwpEFmOkTwf3FVSk/ADtE3SkBP/tE3SkKvuHFGmk+PcmFlWksODSFQOmrd90FS+mFdThEMyoo86OEHuq9cx9EPusPMuAIZy0NMvoJQfCQMtdIhzN0QzJLVqyAADDLdSxfBHtK6uwaxs7LK2yL/PJLVqyhO7tK6uwleQ7LK2yOtkaLn69cTK3J9/jnTI5JNLi9TGsKDnkRTMcGfrfgC9qK0Xl4zN8GNPfDjRWGMrf4MtDGMbfXtRlLaTlWdRhLe7lUc9aKt3khM2IJ8/jgs2CJS7joczuGPDftSvqKq4ltSv6KlQnfivrKisp4ilgKjgyoijTKzwtvSkzKlUyciZ7LsgjOyeBLVUngR+aNdr/NiLENQn+pSEnNoz3MCH3M1sMziJEMr8U4CVeMccVjiCtNAwIqSHuNdvreyEFNmntgyHhNS3qSiHgNTXq3CHFNQbqFiKfNfbpHiPDNKTpyiIMNb3p6CL6NBrvGSPJNHfqHiPHNHLr0yIONTb0tSIsNRn3MiOcNDn9IiOuNEX9fyNENLoAWiYKMTsQhyX5MTwMFigVL8cXBCgmL9oXhiVyL0MgsiNZMbsYINpeMccVttkaMUwQ6tcVL8cXVtQGKy0n693PNSH+iNoIMkwMwNyONC/9B93fNAf6Ht0ANTL0BN3mNAntCN3sNBbv4NzCNLXpfd7hNS3qhd4FNmnttt7gNTXqCd/YNT7qhuHZNU3yy+GZNY7qoeGZNYnqU+HkNTb1IuHkNXn46+DONRH8jtl7LsgjCNiZLI4qxdiBLVUnZ9fPK1gtWNZBKjEyHtZgKjgyUdTyKn8lbN06Nc7p692fNQnqJN7GNRnqjuCZNeT/BuGmNWPqb9p0LzIgQtxbMawYJt1GMq8Uwt74M0wMaTQBJlRCcTQ0JXc/LTRMJhJCVzQeJjxC4jOUJuFBdzP0JoJBejLMJ6VA+TJhJxRBlTCsKNw+ezF0KMg/ujFZKP8/kixnKZw6ZS1UKQs1KCqIKQg4vymTKZs3/yvnKiMmtSqRKpYu+zNGGKItgTQgHMg0dzRDGBozfjR5Hw43pjLDI6Y1fzQgIuc5cTFyJzQ6DDIjKEVAlS4jKbs8eTAqKIkxyDGuJjcxuzE4J4ArXDJVJXYshzCKKGAqRTPFIS0uljPZHmEvMS7eKTwolzPhHkIvnDOaHlsvnTOeHk8vpTMpHjovmjOPHoUvoTNZHlIvpDMjHlYvrDPRHSMv7DPqGQ4uBDRlFhYt2zNMG3MuJjM9Cmoq5zLTCE0q7jL0CDIqqDJ4Bw8qkTIABwMqljIaB/4pFjJdBTQrhTLJBiMqdDJ7BmEqSTKLBUswLjJHBUQwbzP5C54q+jMyEu4rBTRYFIEsyDNqHMMuqjPKHVYvtzNBHf0usTNKHZkvUDQPFOsxsTPnDf0q5DLUCHUw+zPaEX0xljEaJ2crbTBiKEUqCCylKism8zF2BZkrVjLUBiQqZzIkB/4pADJbBVUwf8zyDfMqO8yLDycxsMsRFMgxictDGBozN8xjFEoskcz5C54q9MynIakzf8sgHMg0gst5Hw03gcsgIuc5j8s0JXc/HsyUJuFBhs3MJ6VAJc6jJgE5l8sBJlRCxcv1JWVCYs4yKAVA9M0jKEVARs5ZKP8/wM6DKI8/a8+sKNw+OMxoHM8uY8yeHk8vW8wmHkYvvMzDITwuA82FI2gtaczeHk8vQ843J2krJM/NJ703m9JUKQs1a9EjKbs81NWJKe83atNnKYM6PNaVKYE3vNZ7Kf82S9WRKpYuzNHeKSEoAdTnKiMmd8+JKEcqFMzqGRsuJcxLG4AuScw+HQovVMzOHTAv2s13BT0r2808BVYw0s1HBUQwHM3UCHUwe83JBiMqt82LBUswmc0kB/4pEs30CDIqTDT6I+88TzTeIHM4UDQcHM40ODQ0FnYyCDQxJilCnjEyKAVAlC0dKbU7RCl7Kf82bzN5HkkvFTO9ISou0zNkFgst+DJQCl8qsssjI3E7sctyHxU3sMscHM404MsSFOwxbNIdKbU7D9S3Khgmkcx5HkkvNcxEGJUtMs16I2Utas4aJ2crk89iKEUqxx7lNTD1ix7aNUvyJB/PNQr8dh7KNcjvah65Nb3tZB6rNTnsbh+yNWnqXx6cNcDqYB6hNUTrXx6ZNYnq+h6mNWPq9yDXNSzqoSsCK0EleiMCNJ4AyCLSNAP32CLINBbvDiORNLLp7SKtNKjpoCGrNRTqWB5oNX/qWh6INcDtch9pNeD/fiB7NBMIrCMqMbEYXNuwMjsI4txsNC798tyRNLLpvdS6Khwq6uCeNQ/8ruFpNY7qgt97NBMIats5MIYcgN6wNR3qBSbrKKJC/RxGKIhI0jA8KfxGNimIKQI4XSfiKOs9ZRcbJ35NfRhsJwxLIBhVJ9hLmhhyJ/xKBRsQKMFJUhYNJslasi82KJdOsSb1JuZVVhyUIeplYyaWIt5hniQjJC1fWB2HH+RoPiSvIHZlVRmSHnBq6yJyIENmWR/PHxNoTB1eH/No5BSEHetrVxReHRhsnBRWHQVsZRWkHcJrJxR5HQtsSRbbHXhroRctHgZr9BJyI+5iLw/qHxppdg27Gl9uNxQvHSNsaBQ5HRNsuBQ2He5rCfPQGmNuAAAvFZByAADmF+5w/+7HFa9xrPRZFEhy+fzgD5ZxkvTnHEpsMg08H1tpARZlFSZxRRF3FNNxbQ8rG5JtCRb8GXJtYfTpCvpv6RjrDkhv5A15Ctxv0xOVCUBvDQ/RCElwLhCaCEhwdRHOCA9wyxLOCOZviBYCDPFuwRimDKZuexebDO9uRRdoDOpuqhmfCxpuWBkLDExupCDeBiZtUhpgCq5tHB3nBoFudR2oBlJuvh2yBkNu/h2yBi1uWR6yBg5u3x6yBt1tViCKCrhrniFFEwptrh6rFZtu0RuIFiVv3iGPFzxsswCRH09o8Pv6IIllYfF7IQtlO/CzIP1nLew4HUFsWut0Hf9rqOKHH+RoUOtLHftrIOs9Hd1rM+tSHbZr0uovHalrN+kXHY5q9eYNHQZp8ecNHcNpZucMHXVpS+YZHepoVOotHOpqgOoKHVtrguUWHZZoG+nCGnVsQeSQFaxv0enzE/1wS+xcDitwXetXCu9u8/DRCElwcu3MCPBv0u+aCEhwNe3OCOZv2ug+DORuKekUDOdueOkCDPFuKuWZCbltHOYRC8RtaOTkCP1t4eMvCCxuQuKyBkNuruKpBl5uAuKyBi1up+GyBg5uIeGyBt1t1NyqBvNr5NxAC3BqotdmCvdmHtr6FOVqQNaYFUpnsNheFrtpFtcuGlhmkNHyGrdeidQFITtewtZNIIRgvdnKGDxpQdy8GglpwtvrHiZkRN1OHgdlc9yqHn1kVdsjH/djd9zZHpNkY92KHvtkft5BHoBlieNeHblnluQuHTNopOQ9HS9o79zHFZtsqQ7PI6BdOQqCIR5kpANIIABnXwxjI9peWgbRIp9giQo0I19fiAtOIxRfegkhI5dfEQ16I5xeqA2TI1ReKw6wI/5dpA7RI5RdFQ/4IxddjQ8fJJNcaRB9JDpb9A9NJOpb7xKDJcNWfRHtJHNZ2xSiJclY6xCxJG1aoBQqJltTxRPXJRlVLBa2JhNQcBV0JqZRewgRI8lfpwcFI/BfFAf9Igpgvgb/IgpgNgYBIy1ghgYAIxJg4AUNIztgDQYGIzNgqwUWI0Rg/gM2I5xgbAUgI09gpgQ4I2lgNQNMI4NgOgJRI41gJAFTI5NgAABTI5Zg2/5YI4VgxP1WI35gyPxSI3RghvttIYBkVvs9I1pgkPolI0BgUPobIzVgVfoWI0RgHPoTIytg7vkLIyNgQvn/IgpgoPkCIxhg5/gCI/pfVfgKI+BfgvcWI7hfg/YmI4dfdvU5I09fePROIxRfofNjI9peWPKTI1Re7/J6I5xe1fGwI/5dXPHRI5RdV/HPI6Bd6/D4Ixddc/AfJJNcDPBNJOpbl+99JDpb8e6XJAFbFe+xJG1aEe2DJcNWg+7tJHNZO+zXJRlVYOsqJltTZOpzJgZSkOp0JqZR1Om2JhNQqegYJ35N8edSJ95LludoJxxL8ucDJ2VVxfkGIx1gqwOdIFdmrukNJsla1O1xIjNllOt2JGtggALpH7dnWv+rHyVoiydoIeFiICXQIN1kwyXoIGVkyiYeIZRjwCYRIZpjDic2IVljJCraIS9gtRb3HIdqLBn8HC1pmhgMHXVpDxj6HL1ptRkZHepogBw6HdhnXBs9HS9ogxxQHcBngyFcHoZl6x6vHXtmjSEgHo1lnSKKHvtkViDUHTJmqCJfHv1khyPIHopkMyT7HjVk5CfJH7BhqyQjH/djDCaWHrRj+yz1IStczidCG3Vm0yOqGxholSfjGENogCTTFc9rjSiQFbJoLydwCvdnbOedDHpuvOVHED1vauaOCxxu4d8tEBdtcSPuHm5kcSW3H4JjRSV2H7xjjCWeH6FjGCb9H3JjsSafIGdjtiYDIVpjyibPIG9j1ibzIHtjftEhKfI8zM4YKRpFp9NkKa06otD3KN09ytaIKQI4qNaUKXU3+9nrKKJCodm2KIs/a88jKUJJA+NGKIhInN1HKEpEZOdwJ89K8uTgJ8FJA9AlKINOkdsWJcNc3dkEIgJj69X4ISFg1N40Iihkp+DPHxNoHtOHIiNcm9dSIRZiINnTIF1j4tgkIUljzthgISljKtnzIHtjFdkcIXZjQNkRIZpjPtroIGVkwtuvIHZltOJeH/Noq+aSHnBqFd1yIENm4NrQIN1kcc+wKCk/js6BKBhADM+YKIE/VegjHgNrq+nPHXVrk+qXHcJrgjDgJqtQ3S7qI0RXXCxjKZo6Xi/3KN09hS4gKd88ZCJHKEpEeCmJKdg3WCmUKXU3kTCtKBY/DjDNKIU+aTLgJ99AKjRbJmtCbTMBJ7pBbDQEJrFCVTQqJoVCaDQQJq9CbjQaJnRDbDRFJs1EZDRnJs9FbTRLJtVFaTRVJiJHHjRMJrNKbjT+JbVINDQQJVNMSjSyIzZQ1TMgHXtX8DP7HOdWJjRzIYRTNzMPFmZaMTPtFcRZuTLLD6taiDJIDsZaUTJcDtVaayuZBkZjkisJBwpjHStaBsJjOCskBnhjTytWBmljOysxBnxj6ic9Bk9ooB+xBpNtLCOqBvNrwCVrBkhqqSqfCHJkpC1gC5tgKi7fC/1fFyx0CEtiVicTIQ9jAyoIGc5lWy+rGrVd3S2tFdJgSi68H+NbkzEEDv9b6TC4DbpcbzF/KAVAqTFpKDxAtwjQCKZw9wXOCLxwBwOmCNlwCfrOCLxw+fzLCMlwAACRCLFwSffQCKZwAADKCM1wMylpKWU3DhvgJ8FJpxhBJ9FKGA/JIwtdDg1PI4FefgjoIqpfMwbZIgxgFQUEIzpgBgQcI1dg+vscI1dg6/oEIzpgRPnRIvpfdvULI0Bf6PDJIwtd5RQuHdFrKhUjHaJrzRRSHbZrhBgRHUtpxiG1Bmxs6RzcBmButxiTDG5u9hY7DLluahKbCNRvVhCbCA5wlu2bCNRv5OhMDLdu9uK9BlFu7NyoBsNrW9p6BiNqFtg9Bk9oONhLBi9o/dQvBnFj19QvBpxjutQ0Bmpjl9NzCZVhYtQJB/Vi2tNyCDRiTNJXC4Ng/dHjC+FfFc+cDbVcr81cDtVabc4EDv9bbs2IDr1aAysvBnFj/St1CBli3dEtFzpgCNmDBldpJ83MEvFao8y/F0dZQMz7HORWSsx0G3ZYO8zDIfxTA8xHISBTyMuoIu5R4stMJrNK1stbJC5Oksv+JbVInMtnJs9Fkss3JiJHk8tLJtVFlMtFJs1EqsssJpVCk8swJgRElMsEJrFC1stbJmtCk8wFJ8tBmM3kJ/BAV85sKE5AO9GJItZYDswcJJFQetchKdE6zdZpKWU3O+dGJ7tKk+9OJDBbrtpvH6xjZdqYH5Bj1tn8H2FjqtkyIGZj1zOIHshVDjR0IplRPjQ1Js5EkDFAKENAGSSqIFRlwcsvJiJHwss1Js5E0ssOJopCcM5AKENAT9kSIWVjleNDHZNnHttrH7ljks1uB8kpjc2FB9ApYs1kB8kpX814B58pYMx4DDYkjs2CB58plsxeDB0kyMu8EVkZussKGAvgucsGGCXgjcsbGBfgRc40Jygre8x6H9cu68tAItEfQMxJJScHZsyPHgsvbsz0HgEveM+HKB0qcM4bJz0rqs1YJUssVc2qB8wpTM3aB9MpsMvGFWAGf8uqFrYBsMubF7D2lcsuGA3gHNRzLUjmVNMsLUbmHNRyLWPm0dPoLHH3OtSALd7mstOyLAH9SdK7LP3liNP0K4QNmdN2LJoCttBUKf0oKs90KiLli82wJyPkT82EJzPkV815JtXjEs1AI97iMc1CJCbjVM3cJZzjkMyHHB3hlMs6F1386swGChoqucwvC0EqgcymDHgqTcxdDsUqKMxFECsrDcxNGFUtGszzGc0tYMw6HvkuK8xYGzEuqtJEKgInRNOBKmwmrNOtKg0m/tPrKrEl4dPTKtUljsx0Gp3gOMzKGDLgj8xlGVzgG8y0GCzg18t8GBzgHNTNKkYl+NOmKvMlmM9jKBsqU9RYLWvmRdRRLU3mfcxdDtMqf818JXHjfNBkK4nls8wRGTvgyMjKLT4O98jGLdYOQMnDLYwPNc67LQAXdtKqLfIb1dLBLRMcT9CyL4AWitNIL9EYbNALMPITcNEDMPwUFM/8L48Sjc3WL/0Q+stYL6YRC8yeL3EPt8pcL04O4cn2LjoNQsmvLq8Mq8gNLmEMychALmwMxcgiLk4MnMj7LYAMl8jyLbgMoMjkLWMNodMNL40ZJ9LqL7YVF9O9LSocrdMdLn8bStO7LTYco9PhLewbddOpLUocstNnLu8asdOxLkQawNMzL2oYmdNmL9EXwNNLL/cXuNNHL5gXudNSL50Xo9NdL1cXftNvLxcXptLALyIWR9N+L8UWANOcL3wWu9NKL5UXWyxHLJkC5CvNKkYlAizrKrEleCz0K4QNIizPKvclTiyyLAH9titTLVDmty27LP3lPSzjLHb30it5LdvmxSuCLWvmqywtLSrmLDL8J8gMszBTKiLlijCHKAQquzE0JykrTS9UKeIouSyAKoomUy1DKiAnaDBjKBsq8Cu5KtMlhDN2H+ouaTOHHhwvkjPvHhQvUiysKiwmEzQNI3Uc4zPkJCkMwjOLH0kr8zNNGFUtnDNuHgUv1TNYGzEu5jPzGc0t2DNFECsrRzMvC0EqFjMGChoqHTMrCvYp8jIzCf8puzIACOUpwTIiCMwp2TKoCO0ptDLaB9MpnTJgB8QpqzKqB80poTJ4B58pqTKdB4EpkjR2Fl4GUDTGFWAGbTQMF178dTT6F53hUDSbF7D2czQZGDrgazQqGFDgbDQpGDjgZDQ3GDXgaTQyGATgOjRsGBjgKTR6GEngADSgGCXgyDPKGDPg0DPCGF3gljPzGHTgqTPkGCngcTNlGVzgVTM9H/DhcjN0Gp3gcDOHHB3h7jJAI97izzJCJCbjvDL8JFrjrDLcJZzjsTJ+JZbjqTJ8Jr7jtjPJITEQsDKGJxPkfzToGuwKajNeDB0ksjNkDpwqSzSWEusWfzOmDHgqszNdDsUqmTOKHh8vpjKMCLwowDIRCTwocjKCB58pbjJsB7MpODS8EVkZYzRCFB4RRjQCGK7gSTTmFw3gczKFB9ApyjNrFt0sgzNdDtMqdTKwJyPkjDL3JEzjTTMRGTvg7zNvGBLgEjRPGAvg5zb3LQQPzTaNLiEOyzG7LQAXBjRYL6YRvjavLq8MVTcNLmEMOzciLk8MHzb2LjoNSTVcL04O8DOXL2EPlC8LMPITnC5OL3EYwDbDLYwPkC4DMPwUdixIL9EYmiw5LmwbsyykLU4ckC3FLdQbVzDCLboYCTfGLdYOODfKLT4OaTfyLbgMZDf7LYEMiyypLUocXSzhLewbUywdLn8bUSxkLusaTyyxLkQaTSzyLpcZPCxBL/YXQCwzL2oYZyxmL9EXRyxSL50XYSxPL1UXXCxVL0gXgixvLxcXAC2cL3wWuSx+L8UWWi3ALyIW2C3iL6IVVB7INaXvmx7lNZ/26R7WNRn7ix8iNQoDPR6gNUXrOR6bNcPqNh5oNZDqKh6YNX/qjB9tNQUCjh9TNQ8DFx06Ne4DvB1kNbEDXR1oNdQDGx1qNfMDzxxfNZ8EohwrNawGWhzrNFgHlhwiNf8GgRwdNTUH6BsWNeMHUBnuNO4I0xcfNYwJ/xMeNd0KqQ8cNQcMNgvsNNcMcg0cNXwMNwscNd4MvAYeNW4Nwf3wNLQNPwIgNbsNwf0gNbsNRPkeNW4Nj/LsNHYMyfQcNd4MjvIcNXwMV/AcNQcMAeweNd0KpuPrNFgHLegfNYwJ3OMbNYgHoxm/NeTqyRf2NeT/CR6ZNZDqTA1TNmbzi+BTNRsDF+HWNRn7deAiNQoDZeG1NZ/2P+HiNe74ZeHlNZ/2yuFoNZDq+OGYNX7qL+KZNYTq8uOoNbHqXubANffq5eneNSHrGu7NNV/r8+vwNVPrSvAKNnbrvPQdNp7rOvkpNszrhQT7NcPrxgYoNrnrRAsdNp7rtg8KNnbrGxbeNSHr5eJqNfMDL+z2NRICcwQfNjYDf+MdNTUHXuMrNawGauMiNf8G6eI6Ne4DQNQPBkFi39MNBolhUtIuBp5ex9QZBktjozBPDn/XlDI/Em7kKzIZEWTl8zCYDWLo2DALDhXoBDHeDPnoUTHUC9XppDFMCg3r1jFPChTrXjK2CNTpsTEkChnr7TEJCvzq+jHhCc7qETKcCZfqLzJDCV7qTjJOCHnpcjJ7CKnpfDJeCHjpgDJPCDjpgTJJCNrodzJhCGHoeTJRCJ/nbzJVCIPlYDJbCGjiUjJfCIXegTFCC3rVVDJbCADXSDFLDKHVbjEBEOLVGDLkEfzVOTFJD/vVtzHlEOjVbDOvFGXizTPKFYzhHDSxFszgbjS1F/LfdjTwF6vfCDR0FynVqDSpGAzVUzJTCGXcUjJWCFPaUDJrCArWVjJiCDvVUTJtCH3VUzJyCBrVYcuNGDjV6M3kEfzVXc9PDn/Xksu4F97fWMupGAzVv84PENfVTM7kEPnVmM7+D/LVv85JD+DV3s7DDgHW7c7WDffVCM8uDbfVuM5LDKHVhM4/C5vV3M1jCBnVuM2TCBrVrs1wCDnVqs1fCHzVrs1fCIXe/M7eDPnohM1bCDXpiM1qCHPpks2HCKPpI848Chrr5MuxFrng1c0ZEWTlDs+ZDUvoejS4GAzVQTEPENfV+DAuDbfVJDJjCBnVJjJCCGXcJzJNCAjWPM88DaroWM5AChXru81rCKrphzJDCMvpQzIOCaPqFTLZCUzx8TEECnzrBDL1Cdbu7jELCknrVjJBCTv+JzK+Cdf0WTOTBRX2cDOeBS3pdjJ2CP/pITJxCdHqcjNmBQPnajNlBZnkcTNRBUHpcjNnBa7vdDNWBUjrajN4BXryvTIrBn8I5TIDBrUDPDO4BU36kTI7BjwNhzIuBjkNaDI3BuIRUTI1BmgWSDIhBmoWPjILBroaNDL4BcQaKjLDBcEeIjI+BaUmPDJmBVwodjIcCF0NZDIECWgDazLGCIIIazKLCGUNYzIhCBMWWDKPBzUibDJkB3EkdDJHB0kldzJaBzAlgjJPBwImmTIyBzwojDJEB80mmjIrB8comjIvB28olzIhB4IpmTImByspTjLhBZMqODKgBcYqJTJLBZApITIwBTcoCDJBBdwqEzI6BRgqazIjCHPVaTIgCPrWbjIiCA7VZzIeCHXYgDIRCKjjZzIbCFHaaDIZCF3cbDIXCGzekTIkCJTpljIUCEvpUjNGBVTYUzNGBbTWSzNRBQnVSTNSBb/USDNTBZ7UYTNnBQ3iTzMuBUrpRzNABdfcTjNDBW3fRzM+BWzakDN9BVLrLDOnBSD2SzNTBYry4zFqBV8rCTJMBV8rCDKyBUQiIjJABmsWysxXBhHpjsxmBQPnlsx4BXryq8xLBWrfj8xRBUHpjMxWBUjrjsxnBZ7vxMy4BU366szkBen+Ps08BoEIp8yTBRX2G80DBrUDec0uBjkNb807BjwNmM03BuIRqM1SBmQWuM0hBmoWws0LBroazM34BcQa1s3DBcEe3s0+BaUmnc0hCBMWqM2PBzUils2YCGYNGM4cClXrqM3LCDfq783mCUnxn80RCWgDrs1PCTn+rcxGBbTWrsxGBVTYlM0jCC3Vec1DCMvpb80kCJTpas0UCEvpns0oCFHat8xSBb/UuMxTBZ7UusxDBaDVAc4+BSQr981MBV8r7c06BRgq480vBZ8oqMxHBQriucxABdfctcxTBYryw81QBt8R+M3lBdEeHc5qBV8rccx+BVLrrMwqBUnpQDNsBZvkJjN2BanUQDISCA3VVTI/CMLpujELCk3rLTKKBxQjwMxsBZvk2sx2BanUwM0SCA3Voc0gCI7pR84RClXr3c1DCTr+fxwbEfilcwvkEOekUQmxC2mmnx+RFeClPeCxFeOlzMycDx2ttcxjEBKt+M3jB2Kuc87cB9Sty9gFCBOqatDfByisvc/IB7usY9pkDG2oQ+YLDyimNDOcDx2tKDNQEN6sIzMREEKteDI1CuWtCTIgCCuuPi/5BzSsDydECOyp4ibmCLepqyaBCX+pnSVkDG2o2CTjDeOnjiQQDsynoCM0Dp+nBCM4DoenaCI1DnGnXhkPCq6npAsnCu+mTQnuDLWmJQkTEZSlgSETDlqnbiD2C9entR0tCCaoYx+VCGSoPx80CGao3xZDCFSnEBRFCCGnHxFGCPimQw5ICNmmrAtKCMSmVPRKCMSmIOlXCFGnweA0CGaojuCUCGeoxvEmCgSn8OtdCB6n4e5iCPSmvfFnCNWmOODfCXCorB9pCa+or/axC2mms/buDLWmjfTkEOek2/YTEZSlyt9FCwuoNScFCBOqxzHNBxuu9THjBz2uCDLpB1Wud94HDl6nlt0oDnWnYNw0Dp+netsEDs6nMdvZDeSnrdoXDS6oCzJ+CFyuKScXCECqhAVSCNmmDRRMCFGnDx8uCJKoVvRRCPSmJelKCISnw+AzCJeogiEUDoynXB9uCJWofyQQDvynrdhOEcenH878B3Cu3CbHCPGpwtD5BzSs19gXCECqft4UDoynONvlDROoVOBpCa+o6jApBjZbRy8jBvFchjAjBqBbYzFHBp9aTDE7Br5a2ysgBjZiISwNBolhOSsZBktjudAjBvFces8jBqBbDNAjBjRcnc5HBp9aFs8pBjZbtM47Br5aUDF6BotaYi4vBqldsM56BotaiQ9uCG1wwQ9uCGhw+Q2zBj9xxRJ7CNhvWg9hCHdwGA9WCIJwww45CJZw5gU0CARx+vwzCBBxE/rnBqZxGvo0CARx2/BCCIpwtvMbCNFw2OzeBsZwlvBPCH9wP/BuCGhwkurfBm5wzwqxBm5x/vGpBi9xy+reBndwNRXeBndwbhXfBm5wZxXgBj5wChW4BnZwqBS4BoVw7QWrBpBxcRKoBr1waROqBqFwBwOqBplxAACpBpxx+fykBoxxE/qlBoNxLvWoBmBxj+2oBr1wl+yqBqFwm+zSBoZw0evSBmpwWOu4BoVw5erTBkZw4OquBmVwsOrSBj5wquqzBmNwlerVBj5wcBW4BmZwUBXSBj5wGxXTBkZwLxTSBmpwZRPSBoZwbRLSBqRwAA7RBhRxLQ/SBv5wmAzRBi1x0ArRBkZxkAjRBl5x7AXMBm1xBwPMBndx+fzSBnpxFPrMBm1xcffMBlxxMPXRBkZxaPPRBi1xAPLRBhRx0/DSBv5wr+3OBqhwZA0xCH5whfc0CLxw+O+JCB9wIRhRJ1lLMBhTJy5LJBhPJxNLDhIwJSlY1BKAJapWghQiJkZTSBB3JEBbZg8bJJNc0w9HJPVb/Q70Ixxdjwo+Iz5fuAcQI85fiQgcI6ZfbwYHIwhgGARWI0pgRAJkI2FgQQNaI2RgKQFlI2hgv/xaI2RgvfxfI1dg6PtWI0pggvorIzBgjfkMI/tfCPvxJMVaZvkKI/RfRfH0Iw5dRPgUI8BfcPVDIzBfdPcgI5hfDPH2IxVdpfAcJItcOPBIJO1b++0yJRtYieshJj1TNe2AJZ5WlvzSJuJQ3fnCJrFQn/zMJmhRQP7TJvNQvwHWJgxRIAbEJs9QPAlMJkxQsAemJqhQBAl9Jn5QOwl2JnVQlgluJmdQQApxJiNQIhcHJ55NoRbdJr5OjQccJDdcBRapJhRQIgRkJQVZTPinJpBQvvZ7JlVQ9vaBJl1QwPVxJiNQvOpqJpJRh+glJ7xMa+nbJrtO0OdTJy5L3OdPJxNLwAGjJvlQAvZAJilQLhggJxVL0ucgJxVLm+66JF5Zkc1yB54p+cx1E8HjLszHFebhOM+eDajo0M0WEb3lMM4PEJrmCM+WDaboHc5uDbf9Q86iCirrWs5UCpvrNM54CmHrJ85YCubrG85DCjvt6c1yCTj+us1+CTj+qs1ACWsDoc0CCYsIpM24B7Ui1M3CB7gip8twEz0Uh8vlFw/g28uVDwYebc2QB6smucyzCkMmC8yeDwce6My+CkQm2dSYLQjn1ddqMKXo1NdpMPro2dSXLYznq9eGMHLoltTeLQHn2dPELMkX3NPnLMwX4NOhLJ8X3dNFLc4X/dNFLbwXy9PzLa0Xs9IpLH0WatHQK20VFdIELBMW1NGvK7kVetC4K4QUsc6WK7cSBdQKLsQXktP7LjsZCdSiLNsXbNPALIsbC9M9K84YW9NwK6IZ4tKmK4sabtO1LgwXFNLLL24VxdJDL/kVd9GhL/kWJs+IL18SF87DL/ERWctBL68OJc5vL1sR3cxBLw8QPtMLK/4a7s2ULxgTAsmxLXEMU8kQLdYMXMrwKwAOJ8rAK9kPXNCXKzIZws2hLWcWIM9TK2oW+c/LKs8XudKdLQockdC9KkwZyM+GKaAZedDBKT0bHdBeKkAW7s+TKRAW6NAcK0EWaNDmKcsVDtGBK3QZRMxWKxcQq81WK4cRG9P1K3sXoNIPKy0Zn9LxKi0b9dAwKm0aC9FcKogXacllLuUMUNNAK5gZbzJyB54pHzR4D+8dVzQrF6TjfDEuD1fnnjJmB+oovzIZCNIoQDOZCjYmazNxCxElXDIyCJQZszLYB9QonjJoB8IoJjLLB9wheTTqFx3gIDStFibh0jPHFebhcTOrFNLiBzN0E9XjMTIVEdDlyDCeDajo0DEPEJrmOTF8Duzn+DCWDaboDDH6DWnoCDHgDDvppjFUCpvrKDFnDKDpfjFaC4TqozHsCuTqvTGiCirrzDF4CmHr2TFYCubr0DFvCqDr5TFDCjvt8TExCsTuAjIVCjzxLzL7CIsIFTL6Ccn0VjJACWsDXzICCYsIYjKQCP0RYjLVCHINuDG1CnrrQjOVCyIlJyuYLQjnJyuXLYznOiheMAbpTSgrMFroMChDMK7oaiveLQHnbSvbLZLnIyxFLc4XJyzELMkXICyhLKAXKCyiLbYXeCyLLHwXTS0pLH0WUDJ/K3wRSS+9K78Uhi+4K4QU8CscLi8Y4Sy0LLob9yuiLNsXpSxwK6IZ6StALeoXkiy1LgwXciwdL0IXbiz7LjsZ7C3LL24ViS6hL/kWYS3xKi0bby3ZK2wawiwLK/4azzQ5L/sP3DG4L4cRxy6cLbQauS8DKxQZBzDLKs8X+zCBKwEX2TXAK9kPrTYQLdYM/jaxLXEM4y9eKkAWODCGKaAZEjCTKRAWmC/mKcsVby+9KkwZhy/BKT0bvDNWKxcQvy8tK8sULC6vK7kVTC+kKmYWDy9CKogX0S35K/0V9Sw9K84YpDXwKwEOKDcBLnIMIzNBLw8Q2zFvL1sR2jCIL18Sgi+VL6oTYC0PKy0ZCy8wKm0aaTKJK5URZdnMLUEmKNwTMUQaLdzkMDoalt6XM5oOWN8wNBkKFOAcNekEVeAZNU4DYOBGNXgDXOBKNUoDrOBLNW8DSuFRNZ8DNOMmNccG/eJXNcUE8OJeNXIEgeJhNfYD6eIzNTAEVuMZNU8HGOQWNeMHrOTnNDAIduUXNawIouYbNSAJ9ukdNWMKI+4bNa0LVfDrNDEMi/IbNa0MmwRBNKUTxvQcNQ8Nwf3xNOUNBPcdNV8NQvkfNZ8NgfsgNc4NAAAhNfYN+wjtNFkNfwQgNc4NvgYfNZ8N/AgdNV8NOgscNQ8NdQ0bNa0M3REbNa0LCBbtNF0KChYdNWMKXhkbNSAJihoXNawIqhwZNU8HzBwmNccGFx0zNTAE1xwyNVAG+BxZNbwEgSCMNAQJBR1gNWkEfx1hNfYDRR5YNbMDkx8bNUYDsR5TNZEDUR9NNV8DlR9LNUsDmh9KNVgDwB9ANbQDDSD/NNcF2SD7M1YLaiGXM5oOvSToLz4ekiYNLggmKSnMKhMxVCjNKkkzoSeoKuk0VCTOKQc7yx28KIJCbR9IKXFArB4oKTtBzR3sKIxCWR2gKAhELB11KN5EuBzZJ4RH2hwSKNdGvhwIKF9HsRwJKH9Hzxv2JyNI5xZHJ7FKeOdvJ6ZJCfHXJmdNDP2hJoVPvOY1M88Ul/EjMkIdPQcGMg8fABmwM1wS9AKiJoVPZtZOKs8yp9k+KbY9891nKGJDkCtwLf3llyuoLQ7m4yoTLlXmRiv0LTfmryqKLnzmQirxLq3mPCNxNG/pdCiDMGrnfSvdLZPb9Sa7MQDoOSZSMkvoviouLsjJiiXdMpLoaCTBMwzpBStELojMhiNzNGfptyozLqPJaiOJNCTpNCN3NCvpGSkMMDrg/CP+M3rhtyM9NObjPCNvNJ/obCOENJjniSNoNP3lQtUuLsjJSdUzLqPJBNz+M3rhZ9wWNOfjldxCNP7lzNx3NCvpmNyLNF7pzNx3NGPptNxkNG/pC9m7MQDocNRwLf3ljNeDMFXnu9T1LSHmadSoLQ7mg9TdLZPbLh6bNTHq0B2cNUTqIx5qNTnq3RykNV3qDxyrNXHqMx6NNRPppRnCNaTqMB6CNSHoLB5xNdXmABjRNcLq6BHRNR/rLB5aNS7lMR49NS7jEBTyNQDrPB4YNdng6REBNhzruA8ONjbrRgsgNl7rhQQvNoHrmR4vNDrWGO7RNR/rQwIxNoXrAAAyNofrjR80MtXHvf0xNoXr0h+6McnEe/svNoHrFiBIMf3B+fYnNm3rDCGsL1m5uvQgNl7rSPAONjbr/iD8Lwy6F+4BNhzr8OvyNQDrGSHRLyy5AOjRNcLq3eFqNTnq8eOrNXHqFSGnL+G4I+OkNV3q3eGbNTfq0OGCNSHo1OFaNS7lz+E9NS7jxOEYNdngnOG0NJXbZ+EvNDrWFfSaNIjWc+A0MtXHLuC6McnE6t9IMf3B9N6sL1m5uOGUL3u3597RLyy5A9+HL/y4+N7TLyW5KArXMoXIYSDdL/O4CCHTLyW5DSG9L/W4byC1L4W4YSCCL5C4qBteL3K2SB6UL3u37RklLwq21hUdL960ARhfL5e1wgXZLviyMw4EL7qz5BD2LvizmgiuLiyz4gLVLuGyAADELsqyHv2iLvKyHv3FLtGyPvrZLviy0PHDLryzHO/2LvizzfEEL7qzKuodL960WOReL3K2n9+CL5C4Pd+1L7W4/+dfL5e1lPQGL4KzAAD+Lh2zbAsGL4KzDvitMevA4BAxL0e0ywvpNKXZLNJZL8AVe9FoLwoVR8ytK0QQY8oILEcOF8nsLa4MrtH4K74VjdJpLJEWCdIoLBQW09NJLb4XntBpLygUUdBoL9kTCM9wL4cSwdyONOPr2dyiNPjr8NyGNPjrwNvAM3zrJ92xNH/3ONtUM0Xr5NlEMrvqZdX5K9QhLdyLMzUDy9xCNOH9sdm7MJYQ+dx4NIj72NNdK9wXxNOWLOr9wtM8LEoDBdT7LEX0M9RXLYroOtRcLVToTtQ9LVPoUtRsLVDomtSpLXzoy9SkLXnoW9VkLtroxdXKLv7oStZDL0npnNdlMMzpKyxhLb0XUiy5LK0Xci1JLJcWSTG5K78S4TTJKxEPhzC4K4UT6TbsLa4M+DBYL4sSgDTMLgQPVzBkLy4T9C9nL5ITLS5zL2IVKSx3LbsXfCyXLWIX5SzTLBMXwC/IK08UIiOmNArsMCObNO3rKCNyNOPrCyOKNArs1iMVNKfrOSOTNALsQCTAM33ryCRUM0XrTShKMMzpHCZEMrvqFCO0NHTtoycGMRzqDyO5NCfuByPANBDvGCnNL47p3Cr8LaXotilELzvp9iLPNGbxOyrKLv/opSplLszoTyu/LXnoZSupLW7oXit+LWXoiCuJLV3omStOLVDovCtiLU7otys6LWXotCtnLW/onSt3LXjoLSvfLa7o3CaoMY/qaCXVMhLrNiOWNEvs7COlMzYDICOTNIn7TiNcNOL9iiuGLafojiuALUvptytjLdLouis4LYro0itRLTDp1ytLLfDp3ys/LUHrzyssLWXwEizwLEz0KCxdK9wXPCyWLOr9FixfK74bNixmLD4DFiwsKycfsSviKksljysCK/QkZyspK3ckmyr5K9QhDifiL/IT3iU7MXwO/yviKxsTDSytLM79iit8LVnrpytLLWLw0SsWLTf0TtGRP5efTtHmPvGkrN8sPhmjTtH3PgOpTtGUP8msROOMPsmsTtGGQGqvrN8bQBqwTtGQQU+vovEHQAywTtFTQVGwovF2PQOpc+pDPpefOfV3PRmjAAD2PVaf0fhaPxqwxwqjPf6qXg6JPkquXg50PtakxwrBP1GwvByAQAyw9hF9PfGkjRVQPlafvBwtPv6qVCAsPhmjsi5TQVGwsi71P9aksi6gP5Wfsi7mPvGksi6UP8msFxaaQYSwUxalPVmyUxZ6OjKzUxZ+RMysUxbyQN6nUxZLQTOkUxbKRKCobBaQLKC0UxaoQYiqUxZtQPKsUxYHPmKuUxb7O7yubBaQLJ6rShXqNs6zShWlPVmyShWYQpavShXmRFCpShUQRMCmShVLQTOkShV+RMysShXyQN6nMRWQLKC0ShV+QWWrShXxPgSuShX7O7yuMRWQLJ6rUxavQzimShWTQZSpturyQN6ntupLQTOkeup2REuntup6OjKzturMLNe0z+qQLKC0tuqAQ5yutuqMQXCwturtRLmqtup+QWWrturxPgSutuqqOaSuz+qQLJ6rrenqNs6zremMQXCwrel+RMysremvQzimrelLQTOkremlQRGqlOmQLKC0rekWQTGsrenxPgSurenbOr2ulOmQLJ6rremQLAS9remlPVmyeuqWRNWsrenyRAOqrenyQN6nuS98BRpi5DR8BbFSHMt8BbFSHMt8BQdd4Qh8BYF31xQ3BTB2dih8BdVrWeJ8BV9zy/J8BTB3HNF8BRNj/dZ8BT5rHMt5BLFS5DR5BLFS5DR5BAddHMt5BAddxSJ5BHxwLhh5BFB1pwZ5BJx37915BPJwsth5BO5sHNF5BBNjiyl5BKBqA/a+BI13A+d5BBZ1Ei55BCtkADU3BRNdBit8Ba1ozCR8BQVvdR43BR5zQg95BPd2Lut8BRR24jQOBQBY9DT1CaZY9DQCCdBe4jQcBd5hQzQqCeheQzQlCoFYQzQOBQBYQzQcBd5h9SuRD1FqSzS5D1xpVDNqEeFe9SwvEhlaVDPeEMpeSzQtD0Zp9SsGDztq9SykEQNa9Su6FWtoSzTrFXhnVDMHGBBd9Sz9GFFYVDN8F/RcWjR/FW9n9SsvFU9o9SxyGDVYOzDUBakwUzXUBbcr8DfUBejZNi/UBfbW8DfjBOjZUzXjBLcrOzDjBKkwNi/jBPbW1csOBQBY58v1CaZY58sCCdBe1cscBd5hNssqCeheNsslCoFYNssOBQBYJMs3Bahhtcu5D1xpC9SRD1FqrMxqEeFeC9MvEhlatcstD0ZprMzeEMpeC9QGDztq99KPESxatcvrFXhnC9S6FWtorMwHGBBdC9P9GFFYpst/FW9nrMx8F/RcC9QvFU9oC9NyGDVYrcrUBbcrxc/UBakwEMjUBejZytDUBfbWrcrjBLcrEMjjBOjZxc/jBKkwytDjBPbWbQC+BOS4WwAABpihWwBqCbGdbQClD9GeWwBKEN+npf9qCbGdpf8ABpihpf+qBB65pf9KEN+nk/+lD9Gez//fD52ezgu+BOS4vAsABpihvAtqCbGdzgulD9GevAtKEN+nBQtqCbGdBQsABpih8wq+BOS4BQtKEN+n8wqlD9GeMAvfD52eDfW+BOS4+/QABpih+/RqCbGdDfWlD9Ge+/RKEN+nRPRqCbGdRPQABpihMvS+BOS4RPRKEN+nMvSlD9Geb/TfD52eIRi+BOS4DxgABpihDxhqCbGdIRilD9GeDxhKEN+nWRdqCbGdWRcABpihRxe+BOS4WRdKEN+nRxelD9GegxffD52euei+BOS4p+gABpihp+hqCbGdueilD9Gep+hKEN+n8edqCbGd8ecABpih3+e+BOS48edKEN+n3+elD9GeG+jfD52edSS+BOS4YyQABpihYyRqCbGddSSlD9GeYyRKEN+nrCNqCbGdrCMABpihmiO+BOS4rCNKEN+nmiOlD9Ge1yPfD52eZty+BOS4VNwABpihVNxqCbGdZtylD9GeVNxKEN+nndtqCbGdndsABpihi9u+BOS4ndtKEN+ni9ulD9GeyNvfD52eBdc0Bgu65dkVDMGfGyYVDMGf+yg0Bgu6GybYDO2f5dnYDO2fBdf3Bje6+yj3Bje61QapObsB1QZ6M44AHAcYNd7d1Qa7ORnx5PgYNd7dK/l6M44AK/mpObsBK/luOgH7K/ndOKnr1QZ6MzPdK/l6MzPdKgbhOQ4C1vmeOjX91QZoOrD41vmNOjz2KgYBOg/xKgYFOATm1QaeNTPdK/meNTPdTtEIRk+gTtH0RfKf5tTTRU+gTtGrRRygfdihRU+gROMERUigTtFDRDKeFdx0RU+grN9LRU+gTtEzQ7mbc+rqRE+g2+bqQomdROMmRU+g2+YGRU+g0fifQQqbOfWpQ1yfCu7SRE+govG/RE+gAACIRPKfOfWwRE+g0filRE+gaPyeRE+gAACcRE+gjRUlQzKeLweDREigmAOeRE+g9hH9QbmbLwelRE+gxwqwRE+gjRXWRPKfXg6/RE+g9hHSRE+gJRnkREigjRXqRE+gJRkGRU+gvBwmRU+gsi4hQ0absi6rRRygVCBLRU+g6yN0RU+ggyehRU+gsi6iRNGeGivTRU+gsi4IRk+gIi/KNmqZIi9NRXOYIi9ESOibIi8NPnWyIi/KNpWuIi/VRouuIi9oQ3WyQi5ESOibQi5NRXOYQi7KNmqZQi7KNpWuQi4NPnWyQi5oQ3WyQi7VRouuvtHKNmqZvtFNRXOYvtFESOibvtENPnWyvtHKNpWuvtHVRouuvtFoQ3Wy3tBESOib3tBNRXOY3tDKNmqZ3tDKNpWu3tANPnWy3tBoQ3Wy3tDVRouuijcMBQPYijdoDgjYijfzDOreijccBbfk6zbzDOre6zZoDgjY6zYMBQPY6zYcBbfkFckMBQPYFcloDgjYFcnzDOreFckcBbfkdsjzDOredshoDgjYdsgMBQPYdsgcBbfkHCfHETlYVTXHETlYHCfbFydXVTXbFydXHCc0HRBUVTU0HRBUHCcsIVVPVTUsIVVPHCdJI4hJVTVJI4hJHCdJI1xDVTVJI1xDHCcsIY49VTUsIY49HCc0HdQ4VTU0HdQ4HCfbF701VTXbF701HCfHEas0VTXHEas0HCeyC701VTWyC701HCdaBtQ4VTVaBtQ4HCdiAo49VTViAo49HCdFAFxDVTVFAFxDHCdFAIhJVTVFAIhJHCdiAlVPVTViAlVPHCdaBhBUVTVaBhBUHCeyCydXVTWyCydXHCfHETlYVTXHETlYHCfHETlYHCfbFydXHCfHEXJGHCc0HRBUHCfHEXJGHCcsIVVPHCfHEXJGHCdJI4hJHCfHEXJGHCdJI1xDHCfHEXJGHCcsIY49HCfHEXJGHCc0HdQ4HCfHEXJGHCfbF701HCfHEXJGHCfHEas0HCfHEXJGHCeyC701HCfHEXJGHCdaBtQ4HCfHEXJGHCdiAo49HCfHEXJGHCdFAFxDHCfHEXJGHCdFAIhJHCfHEXJGHCdiAlVPHCfHEXJGHCdaBhBUHCfHEXJGHCeyCydXHCfHEXJGHCfHETlYHCfHEXJGVTXbFydXVTXHETlYVTXHEXJGVTU0HRBUVTXHEXJGVTUsIVVPVTXHEXJGVTVJI4hJVTXHEXJGVTVJI1xDVTXHEXJGVTUsIY49VTXHEXJGVTU0HdQ4VTXHEXJGVTXbF701VTXHEXJGVTXHEas0VTXHEXJGVTWyC701VTXHEXJGVTVaBtQ4VTXHEXJGVTViAo49VTXHEXJGVTVFAFxDVTXHEXJGVTVFAIhJVTXHEXJGVTViAlVPVTXHEXJGVTVaBhBUVTXHEXJGVTWyCydXVTXHEXJGVTXHETlYVTXHEXJGq8rHETlY5NjHETlYq8rbFydX5NjbFydXq8o0HRBU5Ng0HRBUq8osIVVP5NgsIVVPq8pJI4hJ5NhJI4hJq8pJI1xD5NhJI1xDq8osIY495NgsIY49q8o0HdQ45Ng0HdQ4q8rbF7015NjbF701q8rHEas05NjHEas0q8qyC7015NiyC701q8paBtQ45NhaBtQ4q8piAo495NhiAo49q8pFAFxD5NhFAFxDq8pFAIhJ5NhFAIhJq8piAlVP5NhiAlVPq8paBhBU5NhaBhBUq8qyCydX5NiyCydXq8rHETlY5NjHETlYq8rHETlYq8rbFydXq8rHEXJGq8o0HRBUq8rHEXJGq8osIVVPq8rHEXJGq8pJI4hJq8rHEXJGq8pJI1xDq8rHEXJGq8osIY49q8rHEXJGq8o0HdQ4q8rHEXJGq8rbF701q8rHEXJGq8rHEas0q8rHEXJGq8qyC701q8rHEXJGq8paBtQ4q8rHEXJGq8piAo49q8rHEXJGq8pFAFxDq8rHEXJGq8pFAIhJq8rHEXJGq8piAlVPq8rHEXJGq8paBhBUq8rHEXJGq8qyCydXq8rHEXJGq8rHETlYq8rHEXJG5NjbFydX5NjHETlY5NjHEXJG5Ng0HRBU5NjHEXJG5NgsIVVP5NjHEXJG5NhJI4hJ5NjHEXJG5NhJI1xD5NjHEXJG5NgsIY495NjHEXJG5Ng0HdQ45NjHEXJG5NjbF7015NjHEXJG5NjHEas05NjHEXJG5NiyC7015NjHEXJG5NhaBtQ45NjHEXJG5NhiAo495NjHEXJG5NhFAFxD5NjHEXJG5NhFAIhJ5NjHEXJG5NhiAlVP5NjHEXJG5NhaBhBU5NjHEXJG5NiyCydX5NjHEXJG5NjHETlY5NjHEXJGgSTHEXzTCzbHEXzTgSTbF2rSCzbbF2rSgSQ0HVTPCzY0HVTPgSQsIZnKCzYsIZnKgSRJI8zECzZJI8zEgSRJI5++CzZJI5++gSQsIdK4CzYsIdK4gSQ0HRe0CzY0HRe0gSTbFwGxCzbbFwGxgSTHEe6vCzbHEe6vgSSyCwGxCzayCwGxgSRaBhe0CzZaBhe0gSRiAtK4CzZiAtK4gSRFAJ++CzZFAJ++gSRFAMzECzZFAMzEgSRiApnKCzZiApnKgSRaBlTPCzZaBlTPgSSyC2rSCzayC2rSgSTHEXzTCzbHEXzTgSTHEXzTgSTbF2rSgSTHEbXBgSQ0HVTPgSTHEbXBgSQsIZnKgSTHEbXBgSRJI8zEgSTHEbXBgSRJI5++gSTHEbXBgSQsIdK4gSTHEbXBgSQ0HRe0gSTHEbXBgSTbFwGxgSTHEbXBgSTHEe6vgSTHEbXBgSSyCwGxgSTHEbXBgSRaBhe0gSTHEbXBgSRiAtK4gSTHEbXBgSRFAJ++gSTHEbXBgSRFAMzEgSTHEbXBgSRiApnKgSTHEbXBgSRaBlTPgSTHEbXBgSSyC2rSgSTHEbXBgSTHEXzTgSTHEbXBCzbbF2rSCzbHEXzTCzbHEbXBCzY0HVTPCzbHEbXBCzYsIZnKCzbHEbXBCzZJI8zECzbHEbXBCzZJI5++CzbHEbXBCzYsIdK4CzbHEbXBCzY0HRe0CzbHEbXBCzbbFwGxCzbHEbXBCzbHEe6vCzbHEbXBCzayCwGxCzbHEbXBCzZaBhe0CzbHEbXBCzZiAtK4CzbHEbXBCzZFAJ++CzbHEbXBCzZFAMzECzbHEbXBCzZiApnKCzbHEbXBCzZaBlTPCzbHEbXBCzayC2rSCzbHEbXBCzbHEXzTCzbHEbXB9cnHEXzTf9vHEXzT9cnbF2rSf9vbF2rS9ck0HVTPf9s0HVTP9cksIZnKf9ssIZnK9clJI8zEf9tJI8zE9clJI5++f9tJI5++9cksIdK4f9ssIdK49ck0HRe0f9s0HRe09cnbFwGxf9vbFwGx9cnHEe6vf9vHEe6v9cmyCwGxf9uyCwGx9claBhe0f9taBhe09cliAtK4f9tiAtK49clFAJ++f9tFAJ++9clFAMzEf9tFAMzE9cliApnKf9tiApnK9claBlTPf9taBlTP9cmyC2rSf9uyC2rS9cnHEXzTf9vHEXzT9cnHEXzT9cnbF2rS9cnHEbXB9ck0HVTP9cnHEbXB9cksIZnK9cnHEbXB9clJI8zE9cnHEbXB9clJI5++9cnHEbXB9cksIdK49cnHEbXB9ck0HRe09cnHEbXB9cnbFwGx9cnHEbXB9cnHEe6v9cnHEbXB9cmyCwGx9cnHEbXB9claBhe09cnHEbXB9cliAtK49cnHEbXB9clFAJ++9cnHEbXB9clFAMzE9cnHEbXB9cliApnK9cnHEbXB9claBlTP9cnHEbXB9cmyC2rS9cnHEbXB9cnHEXzT9cnHEbXBf9vbF2rSf9vHEXzTf9vHEbXBf9s0HVTPf9vHEbXBf9ssIZnKf9vHEbXBf9tJI8zEf9vHEbXBf9tJI5++f9vHEbXBf9ssIdK4f9vHEbXBf9s0HRe0f9vHEbXBf9vbFwGxf9vHEbXBf9vHEe6vf9vHEbXBf9uyCwGxf9vHEbXBf9taBhe0f9vHEbXBf9tiAtK4f9vHEbXBf9tFAJ++f9vHEbXBf9tFAMzEf9vHEbXBf9tiApnKf9vHEbXBf9taBlTPf9vHEbXBf9uyC2rSf9vHEbXBf9vHEXzTf9vHEbXB",i:"AAABAAIAAQAAAAMABAABAAMAAgABAAUABQAGAAIABgAFAAcABQAIAAcACAAFAAkACgALAAkADAALAAoADQAOAAwADwAQABEAEgAQABMAEwAUABIAFAATABUAFgAVABMAFgAXABUAGAAZABoAGwAcAB0AGwAeABwAHgAbAB8AIAAhACIAIQAjACIAIAAkACEAIwAhACQAJAAlACMAJgAnACgAKAApACYAJAAoACUAKgAkACAAKgArABsAHwAbACsAJAAqABsAGwAsACQAKAAkACwAKAAtACkALAAtACgALAAuAC0ALwAwACwAMQAyAC8ALAAzAC4AMwAsADAANAA1ADYANgA3ADQANAA3ADgAMQA4ADkAMgAxADkALwAsADEALAAbADoAOwA6ABsAOgA8ACwALAA8ADEANAA4ADEAPQA+AD8AQAA+AEEAPgBCAEEAQwBBAEIAQgBEAEMAQQBDAEUAQABBAEUARABFAEMARABGAEUARgBHAEUASABEAEkASABGAEQARgBIAEoASwBMAEYATQBLAEYATQBGAE4ATgBGAE8ASwBNAFAAUABRAEsAUgBLAFEAUgBTAEsAUwBSAFQARgBMAFUARQBHAFYARgBXAEcAVQBXAEYASwBYAEwATABZAFUARQBWAEAAWgBAAFYAVgBbAFoAWwBWAFwAXABWAF0AXgBZAFgAWABfAF4AYABhAFgAYQBiAFgAYwBkAGUAZQBmAGMAZwBjAGYAZwBoAGkAaABqAGkAawBoAGcAZwBmAGsAaABrAGoAagBsAGkAbABtAGkAbgBpAG0AbQBvAG4AcABuAG8AbwBxAHAAcQByAHAAcgBxAFMAcQBvAG0AbQBsAHEAbABqAGsAZQBsAGsAZgBlAGsAYABsAGUAWABLAFMAWABTAHEAcQBsAFgAbABgAFgAYABzAGEAYAB0AHMAcwB1AGEAdgB3AD0AeAB5AD0AeQB6AD0AdgA9AHoAegB7AHYAdgB8AH0AdgB+AHcAfQB+AHYAfQB8ABAAfAB2AHsAfAATABAAfAAWABMAfAB/ABYAgAB/AHwAgAAaABkAgQAYABoAGgCCAIEAgwCBAIIAhACCAIUAhQCGAIQAhwCGAIUAggAaAIUAgAB8ABoAfAB7ABoAGgB7AIgAGgCJAIUAigCLAIcAigCMAIsAjQCMAIoAjACNAB0AHQCNABsAOwAbAI0AjQCOADsAjgCPAJAAjwCOAI0AkQCQAI8AkgCQAJEAkgCRAJMAlACVAJMAlQCUAJYAkwCRAJQAjwCXAJEAjQCXAI8AdwCYAD4APQB3AD4AAQCYAAUACQB+AAoACgB+AAwABQB+AAkABQB3AH4ADAB+AH0AfQAQAAwADAAPAA0AEAAPAAwAdwAFAJgAAQAEAJgABAADAJkABACZAJoAmwCcAEkASABJAJwABACaAJsAVQCdAFcARwBXAJ0AnQBdAEcAVgBHAF0ATABYAFkATQBOAFAATgBPAFAASABQAE8ATwBKAEgASgBPAEYARACbAEkAmwBEAAQAQgAEAEQAmAAEAEIAQgA+AJgAngCUAHoAiQB6AJQAkQCJAJQAlwCJAJEAjQCKAJcAlwCKAJ8AlwCfAIkAhQCKAIcAigCFAJ8AiQCfAIUAiAB6AIkAiQAaAIgAegCIAHsAeQCeAHoAkgCTAJUAPAA6ADEAOwCgADoAOwChAKAAjgChADsANAAxADoAjgCiAKEAkACiAI4AogCQAJIAOgCgAKEAOgCjADQAogCkAKEApACiAJIApQChAKQAoQClAKYApgA6AKEAOgCmAKMAlQCnAJIApwCVAJYAlgCoAKcAowCmAKkANACjAKkApACqAKUAqgCkAJIAqgCSAKcAqwCsAK0ArgCtAKwAqwCvALAAqwCxAK8AsQCrALIAswC0ALUAswC1AKsAsgCrALUAswCtALYANACpALYANAC3ALgAtwA0ALkANAC6ALkArQCzAKsArQA0ALYAVABSAFEAUQBwAFQAuwBUAHAAcgC7AHAAvAC9AL4AvwC+AL0AvADAAL0AwQC9AMAAwgDBAMAAwwDEAMUAxgDHAMgAyADJAMoAywDMAM0AzADLAM4AzwDQANEA0gDPANEA0wDUANEA0gDRANQA1QDSANYA1QDWANcA2ADVANcA1wDZANgA2gDYANkA2wDaANkA3ADbANkA3QDcANkA3gDdANkA2QDfAN4A4ADeAN8A3gDgAOEA4gDhAOAA3gDhAOMA4ADkAOIA4QDiAOMA4wDiAOUA5QDeAOMA3gDlAOYAvwC9AOYA5gDdAN4A3QDmAL0A2wDSANoA2gDSANgA1QDYANIA2wDPANIA2wDOAM8A2wDMAM4AygDnAMgAxgDIAOcA5wDEAMYA5wDCAMQAxADCAMUA5wDdAL0A3QDnANwA6ADMANsA6ADnAMoA5wDoANsA5wDbANwAvQDBAOcAwQDCAOcA6QDqAOsA7ADtAO4A7wDtAOwA7wDwAPEA8gDxAPAA7ADzAPAA8wDsAPQA9QD2APcA+AD3APYA9QD5APYA+gD5APUA9QD7APwA/AD9AP4A/wAAAfsA9QD/APsAAQECAf8A7AADAQEBAwHsAAQBBQEGAQcBCAEGAQkBBQEJAQYBBQEHAQoBBwHrAAoB6QDrAAcBBAHsAAcB7ADpAAcB7AALAekA7ADuAAsB7QDvAAwB/wD1AAEB7AABAfUA8ADvAOwA7AANAfQADQHsAA4B7AAPAQ4B9wDsAPUA7AD3AA8B/QD8APsAxQDCABABwgDAABABvgAQAcAAwAC8AL4AwwDFABEBvgC/AOUAvwDmAOUA5QDiAOQAwwASAcQAEgETAcQAxgDEABMBxwDGABMByADHABMBEwEUAcgAyQDIABQBFAHoAMkAygDJAOgAzQDMAOgA6AAVAc0AywDNABUBzgDLABUBzwDOABUBFQHXAM8A0ADPANcA0QDQANcA0wDRANcA1ADTANcA0gDUANcA1gDSANcA7QAWAe4ACwHuABYB6QALARYB6gDpABYB6gAXAesACgHrABcBBQEKARcBCQEFARcB8QAYAQwBCQEZAQgBDAHvAPEABgEIARkBBwEGARkBBAEHARkBGQEaAQQBAwEEARoBAQEDARoBAgEBARoB/wACARoBGgEbAf8AAAH/ABsB+wAAARsB/QD7ABsB8ADzAPIAHAHyAPMA8wD0ABwBHQEcAfQA9AANAR0BDQEOAR0BDgEPAR0BDwH3AB0B+AAdAfcA9gD5APgAGwH4APkA+QD6ABsB+gD1ABsB9QD8ABsB/AD+ABsB/gD9ABsBHgEfASABHgEhAR8BHwEiASABIwEfASEBJAEgASIBIAEkASUBIgEmASQBIgEfASMBIwEnASIBJwEjASgBIAEpAR4BHgEqASsBKwEhAR4BLAEtAS4BLwEwATEBMAEyATEBMwExATQBNQE2ATMBMwE0ATUBNgE1ATcBNwE4ATYBOQE3ATUBNQE6ATkBNQE0AToBOwE6ATwBPAE6ATQBOwE8AT0BPAE+AT0BPwE9AT4BQAE/AT4BPgFBAUABQgFAAUEBQgFDAUQBRQFEAUMBRgFFAUMBRwFGAUMBSAFJAUoBSwFKAUkBTAFIAUoBSgFNAUwBTgFPAVABUAFPAVEBUgFfAGIAYgBfAFgAWQBeAC0BVQBZAC0BVQBTAZ0AnQBTAV0AVAFdAFMBLQEsAVUAUwFVACwBVQEuAV4ALQFeAC4BXgBKAVUBVQFKATABSgEyATABMQEyATQBQwEyAUoBMgFDAUEBQQE+ATIBQQFDAUIBVgFHAUMBQwFLAVYBVwE+ATwBMgE+AVcBNAEyAVcBNAFXATwBeAA9AD8AeAA/AFgBWAFZAXgAWQFaAXgAeQB4AFsBWwF4AFoBXAFaAVkBWwFaAV0BXAFdAVoBeQBbAZ4AWwFdAZ4AXgGeAF0BngBfAZQAlABfAZYAXwFgAZYAYAFfAWEBYgFhAV8BYQFiAWMBXgFiAV8BYgFkAWMBZAFiAV4BZQFmAWMBYQFjAWYBYQFmAWcBZgFoAWcBZgFpAWgBagFjAWQBXAFrAWwBbQFuAW8BcAFxAV4BcAFyAXMBcwFyAXQBdQFrAVwBcgFuAXQBbgFyAW8BXAFsAW8BbwFyAVwBdgF3AXgBXAF4AXcBdwF1AVwBXQFcAXIBcgFeAV0BcgFwAV4BXwGeAF4BZAFeAXEBKgEpAXkBKgF5AVoAKgFaAFsAKgEeASkBXABdAFQBWwBcAFQBWwArASoBKwFbAHoBVAF6AVsAewE/AHkBeQEpAXsBfAF7ASkBWQFYAXsBPwB7AVgBWgA/AD4AWgB5AT8APgBAAFoAIAF8ASkBfAEgAX0BJQF9ASABJQF+AX0BfgElAX8BfwElAYABgQF8AX0BfAGBAYIBggGDAXwBhAGFAVwBXAGGAYQBhgGHAYgBiQF8AYoBfAGDAYoBiQGHAXwBfAGGAXsBWQF7AYYBhgFcAVkBhgF8AYcBQwFKAUsBiwFNAUoBiwFKAV4AiwFQAYwBUQGMAVABjQFfAFIBjQFOAV4AXwCNAV4AXgBOAVABXgBQAYsBeAFcAYUBZwGOAWEBUwBUALsAuwByAFMAYAGPAagAYQGPAWABqACWAGABjgGQAWEBkQFhAZABYQGRAY8BkQGSAY8BrQCuAJMBrQCUATQArQCTAZQBNACUAZUBlgE0AJUBNACWAZcBNACXAboAuACYATQANACYATUAKwF6AZkBegFUAZkBIQGaASMBUwGZAVQBKAEjAZoBJwEoAZoBIgEnAZoBJgEiAZoBLgFVAZsBJgGcASQBJQEkAZwBgAElAZwBfwGAAZwBfgF/AZwBfQF+AZwBgQF9AZwBnAGdAYEBggGBAZ0BnQGeAYIBgwGCAZ4BigGDAZ4BhwGJAYoBiAGfAYYBhAGGAZ8BnwGFAYQBeAGFAaABdgF4AaEBoQGiAXYBdwF2AaIBdQF3AaMBdQGkAWsBbAFrAaQBbwFsAaQBbQFvAaQBdAFuAW0BbQFzAXQBcwGlAXABcQFwAaUBpQGmAXEBZAFxAaYBagFkAaYBYwFqAaYBZQFjAaYBZgFlAaYBpgFpAWYBaQGnAWgBZwFoAacBjgFnAacBpwGoAY4BkAGOAagBkAGpAZEBqQGSAZEBkgGoAI8BqACqAacAqgCnAKoBqgGlAKoAqQCmAKsBtgCpAKwBMwEvATEBOAEzATYBDAAOAK0BDgANAK4BDQAPAK4BCwAMAK0BDwARAK4BrQGvAQsACQALAK8BCAAJAK8BEQAQAK4BBwAIAK8BEAASAK4BBgAHAK8BEgAUAK4BrwGwAQYAAgAGALABAAACALABFAAVAK4BFQAXAK4BAwAAALABmQADALABmgCZALABFwAWALEBmwCaALABFgB/ALEBsgGxAX8AfwCAALIBgAAZALIBGQAYALIBGACBALIBgQCDALIBswGyAYMAgwCCALMBggCEALMBhACGALMBhwCzAYYAhwCLAIwAHQAcALQBHAAeALQBHgAfALQBKwC0AR8AKgAgACsATQGLAbUBiwGMAbUBTAFNAbUBjAFRAbUBUQFPAbUBTAG2AUgBSQFIAbYBTgG1AU8BTgGNAbcBSwFJAbYBtgG4AUsBVgFLAbgBjQFSAbcBRwFWAbgBuQG3AVIBRgFHAbgBRQFGAbgBUgFiALkBRAFFAbgBYgBhALkBQgFEAbgBYQB1ALkBQAFCAbgBPwFAAbgBdQBzALkBZAC5AXMAcwB0AGQAPQE/AbgBdABgAGQAYABlAGQAOwE9AbgBuAG6ATsBOgE7AboBugG7AToBOQE6AbsBNwE5AbsBOAE3AbsBtAC8AbUAIgArACAAKQAtAL0BvgG9AS0ALQAuAL4BLgAzAL4BMwAwAL4BvwG+ATAAMAAvAL8BLwAyAL8BMgA5AL8BOQA4AL8BOAA3AL8BwAG/ATcANwA2AMABNgA1AMABNQCYAcABwQHAAZgBmAG4AMEBuAC3AMEBtwC5AMEBwgHBAbkAuQC6AMIBugCXAcIBlwGWAcIBlgGVAcIBlQGUAcIBlAGTAcIBkwGuAMIBrgCsAMIBrACrAMIBqwCwAMIBsACvALwBrwCxALwBsQCyALwBsgC1ALwBJgApAL0BJwAmAL0BKAAnAL0BJQAoAL0BvQEiACUAIwAlACIAwwHEAcUBxgHHAcgBxgHJAccBygHHAckBywHMAc0BzgHPAdABzgHMAdEB0QHMAcsB0AHMAc4B0gHTAc0B1AHVAdIB1gHUAdIB1wHYAdkB2gHbAdgB3AHbAdoBzAHaAdgBzAHdAdoB3QHMAd4B3wHdAeAB3QHeAeAB3wHgAeEB4gHjAcwB5AHiAeUB4QHMAeMB5QHiAcwB5AHlAcQBxAHDAeQBxQHQAcYBxAHQAcUBzAHQAeUBxAHlAdAB0AHJAcYB5gHJAdABzwHnAeYBzwHmAdAB6AHpAeoB6AHqAesB6QHoAewB7QHpAewB7AHuAe0B7wHuAewB8AHxAfIB8QHzAfIB9AH1AfYB9QH3AfYB+AH5AfoB+AH7AfwB/QH8AewB+wHsAfwB/gH/AQAC/wEBAgICAQIDAgIC6wHqAQQC8AHvAewB8wHxAQUC8AEFAvEB7AEFAvABAwL/AesB6wH/Af4B/gHoAesB7AEGAgUC7AH1AQYCBwIGAvUB/QHsAQgC+wH4AfUB9QHsAfsB9QH0AQcC9wH1AfgB+AEJAvcB+AH6AQkC/wEDAgECCgLoAf4BCwLoAQoC6AELAgwCDQLsAegB6AEMAg0C7AENAggCDgIPAhACEQIQAg4CEgIOAhACDgIQAhECEwIUAhUCFgIXAhgCGQIaAhsCHAIbAhoCHQIeAhwCGgIdAhwCHQLFAR4CHwIgAiECIAIfAiICIgIjAiQCJQIPAiQCDwIlAhMCJAIjAiUCEwIQAg8CEAITAhICJgIUAhMCJgIlAhgCEwIlAiYCFgIYAiUCGQInAhoCGgInAigCFgIoAicCIwIpAiUCJQIpAhYCKAIWAikCKQIqAigCKwIqAikCKgIsAigCGgIoAiwCKQIjAisCLQIrAiMCLgItAiMCLAIvAhoCMAIxAjICLQIuAjACMQIwAi4CMwIyAjECLgI0AjECMQI1AjMCNQIxAjQCNQI2AjMCNwIzAjYCOAIfAjkCOgIfAjgCOwI8Aj0CPgI/AkACQQJCAj8CPwJDAkECQwI/Aj4CQwI+AjwCQQJDAkQCRAJFAkECQwJGAkQCQwI8AkYCPAI+Aj0CPAI7AkYCRwJIAjkCOgJJAkoCHwI6AkoCSQJLAkoCSwI3AkoCNgJKAjcCNAJKAjYCNgI1AjQCIwI0AjUCNQI0AiMCNAIuAiMCIwJKAjQCTAJKAiMCTAIfAkoCTAIjAh8CIgIfAiMCHwJNAjkCRgJOAk8CTgJHAk0COQJNAkcCTQJQAk4CRAJGAk8CTgJQAk8CIQJNAh8CHQIaAi8CUQJSAiwCLwIsAlICHQIvAlICUgJTAh0CVAJVAkECQgJBAlUCVQJWAkICPwJCAlYCVwJUAkECQQJFAlcCWAJZAloCWwJcAloCWAJaAlwCXQJZAlgCXgJbAl8CXwJgAl4CYQJeAmACYgJeAmECYgJjAmQCZAJlAmICYwJmAmcCYgJmAmMCZwJoAmMCZAJjAmgCaQJkAmgCagJpAmgCawJqAmgCagJrAmwCagJsAmUCZQJpAmoCZQJkAmkCXgJiAmUCWwJeAm0CXgJuAm8CcAJeAnECcAJyAl4CbgJeAnICZQJzAnECcQJeAmUCdAJzAmUCcwJ0AnUCdAJ2AnUCdwJ1AngCdwJ5AnUCegJ7AnkCfAJ7An0CewJ8AnUCdQJ8An4CdQJ+AnMCeQJ7AnUCWwJ/AlwCbQKAAlsCfwJbAoACXgKBAm0CgQJeAoICbwKCAl4CbAJ0AmUCdAJsAnYCdQJ2AngCgwKEAoUChgKHAogCWQKHAoYChwJZAl0CiQKDAocCigKHAl0CiAKHAoMCgwKFAogCJAIPAosCiwKMAiQCDgKLAg8CIgIkAowCjAKNAiICIAIiAo0CjQKOAiACIQIgAo4CTQIhAo4CjgJQAk0CDgISAo8CkAKPAhICEgITApACTwJQAlcCEwIVApACFQIUApACRAJPAlcCFAImApACJgIYApACGAIXApACRQJEAlcCkQKQAhcCFwIWApECFgInApECJwIZApECGQIbApECkgKRAhsCGwIcApICHAIeApICHgLFAVMCxQEdAlMCMgIzApMCMAIyApMCMwI3ApMCNwJLApMCSwJJApMCkwKUAjACLQIwApQCSQI6ApMClQKTAjoCKwItApQCOgI4ApUCOAI5ApUCKwJRAioCLAIqAlECOQJIApUCSAJHApUCRwJOApUClgKVAk4CTgJGApYCRgI7ApYCPAKWAjsCOwI9AjwCVgI8Aj0CPQI+AlYCPgJAAlYCQAI/AlYCYgJhApcClwJmAmICmAKXAmECYQJgApgCmQKYAmACYAJfApkCmgKZAl8CXwJbApoCWwJaApoCWQKaAloCWQKGAoQChgKIAoQCiAKFAoQCaAKbAmsCbAJrApsCdgJsApsCeAJ2ApsCdwJ4ApsCmwJ6AncCeQJ3AnoCewKcAn0CbwJuAp0CggJvAp0CbgJyAp0CgQKCAp0CcgJwAp0CbQKBAp0CgAJtAp0CnQKeAoACnwKdAnACfwKAAp4CcAJxAp8CoAKfAnECcQJzAqACXAJ/Ap4CoQKgAnMCWAJcAp4CcwJ+AqECfgJ8AqECnAKhAnwCfAJ9ApwCigJdAlgCWAKJAooChwKKAokC4AHMAeEBzAHgAd4BzQHMAdIB0gHMAdgB1wHWAdIB0gHYAdcBogKjAqQCzQGiAqQCogLNAaMCzQGkAssB0wGlAs0BpQLTAdIBowLNAaUCpgKlAqcCqAKnAqUCqQKqAqcCqAKpAqcCqQKoAqsCrAKrAqgCrQKoAqUCrQLSAdUB0gGtAqUC5AHDAa4C5AGvAuIB4wHiAa8C4QHjAa8C3wHhAa8CrwKwAt8B3QHfAbAC2gHdAbACsAKxAtoB3AHaAbEC2AHbAdwB3AGyAtgBsgKzAtgB2QHYAbMC1wHZAbMC1gHXAbMCswK0AtYB1AHWAbQC1QHUAbQCrQLVAbQCtAK1Aq0CqAKtArUCrAKoArUCqwKsArUCpAKjArYCtgK3AqQCywGkArcCowKlArYCpQKmArYC0QHLAbcCpgKnArYCtwK4AtEBtQK2AqcCzgHRAbgCpwKqArUCqgKpArUCuAK5As4BzwHOAbkCqQKrArUC5wHPAbkC5gHnAbkCyQHmAbkCygHJAbkCuQLIAcoBxwHKAcgB6gHpAboC6QHtAboCuwK6Au0B7QHuAbsC7gHvAbsC7wHwAbsCvAK7AvAB8AHyAbwCBAK9AusB8gHzAbwCAwLrAb0CvgK/AvwB+AH8Ab8C/AH9Ab4C/QEIAr4CwAK+AggC+QH4Ab8CCAINAsACwQLAAg0CDQIMAsEC+gH5Ab8CDAILAsECCQL6Ab8CCwIKAsECCgL+AcEC/gEAAsECAgLBAgACAAL/AQIC9wEJAr8CvwLCAvcB9gH3AcIC9AH2AcICBwL0AcICBgIHAsICBQIGAsICwgK8AgUC8wEFArwCwwLEAsUCxgLHAsMCyALJAsoCyALLAskCxALMAsUCxQLNAs4CxQLMAs0CzQLPAs4C0ALRAtIC0wLUAtEC0QLQAtMC0ALVAtMC1ALTAtYC1gLTAtcC1wLTAtgC2ALTAtUC2QLaAtsC3ALdAtkC3QLcAt4C3QLaAtkC3gLfAt0C3QLfAtUC4ALQAtIC4QLVAtAC0gLPAuACzQLgAs8C4QLQAuAC1QLhAt0C4QLiAt0C2gLdAuMC4wLkAtoC5ALlAtsC2wLaAuQC5gLnAugC5gLpAucC6QLqAucC6wLnAuoC5gLoAuIC7ALmAuIC5wLiAugC7ALiAu0C5wLuAuIC7gLnAu8C8ALiAu4C7gLxAvAC6wLvAucC6gLyAusC7wLzAu4C7wL0AvMC9ALvAusC9QL2AvcC9wL4AvUC9QL4AvkC9QL6AvQC9AL6AvMC+wLzAvwC8wL9AvwC+wL8Av0C/gL/AvsCAAMBAwIDAgMDAwQDBAMFAwIDBgMAAwUDAAMGAwcDAgMFAwADCAP+AgED8wL7Av8C/gLzAv8CCAPzAv4C8wIIAwkDCgPuAvMCCQMKA/MC7gIKAwsDDAMLAwoD4gLwAt0C4gLhAu0CDQPsAu0C7AIOAw8DDwMQA+wCEAMRA+wCEgMQAxMDEQMSAxQDFQMUAxIDEgMWAxUDFwMVAxYDGAMXAxYDFgMZAxgDGgMYAxkDGwMaAxkDHAMbAxkDHQMYAxoDGwMdAxoDHgMUAxUDHAMfAxsDHQMbAx8DHQPmAhEDIAPmAh0DIQPmAiADIQPpAuYCIgPpAiED6gLpAiIDIwPqAiID8gIjAyQDJAMlA/ICJgMnAyUDKAMlAyQDKQMqAysDLAMtAy4DLAMuAy8DMAMxAy8DMgMwAy8DMwMyAy8DNAMzAy8DNQM0Ay8DNQM2AzcDNgM4AzcDOQM3AzgDOAM6AzkDOQM7AzwDPAM7Az0DPgM9AzsDOgM7AzkDPwM7AzoDOwM/A0ADQAM+AzsDPgNAA0EDQgNBA0ADQgNDA0EDRANBA0MDQwNFA0QDRQNDA0YDQgNGA0MDQgNHA0YDRwNCAx0DSANHAx0DSANJA0oDSQMfAxwDSQNIAx0DSQMdAx8DIAMdA0IDIANAAyEDQANLAyEDIANCA0AD7QLhAuAC4AJMA+0CTANNA+0C7QJNA04DTwNQA00DUANPA1EDTwNSA1EDUQNTA1ADTwNNA1QDVQNUA00DVgNVA00DVgNMA1cDWANXA0wDTANWA00DWQNaA1sDXANdA14DXwNeA10DXANgA2EDXgPIAmIDYgNjA14DYwNgA14DXANeA2ADXgNfA1oDTANZA1gDTANeA1kDWgNZA14D4AJeA0wDzQJeA+ACzQLMAl4DUANOA00DUwNkA1ADZANlA1ADZQNmA1ADZgNnA1ADaANnA2kDZwNoA1ADagNoA2sDagNsA20DbANuA20DagNtA1ADbgNvA20DcANtA28DcQNtA3ADcgNtA3EDcwN0A3UDdgN3A3UDdwN2A3gDdwN4A3kDegN7A3kDewN6A3wDdwN5A3sDewN9A3cDfQN7A3wDfgN3A38DdwN+A4ADgQN3A4ADdwOBA4IDdwOCA4MDdwODA4QDhAOFA3cDdwOFA4YDhwMPA4gDDwOHA4kDiAMPA4YDigOLA4kDiwOKA4wDDwOJA4sDiwOMA40DjgOPA40DjwOQA40DkAOPA5EDkgOQA5MDkwOQA5EDkAOSA5QDkAOUA5UDlQOWA5ADlgOVA5cDlgOXA5gDlgOYA5kDmgObA5kDkAOWA5wDjQOQA5wDDwOLA40DdwOdA38DfQOdA3cDcwN1A3cDbQNyA3MDdwOeA3MDDwN3A4YDdwMPAw4DDwONA5wDDwOcA58DEAMPA6ADoAMPA6EDnwOhAw8DUANoA2oDUAOeA04DngNQA20D7QKiAw0DTgOiA+0CogNOA54DowPsAg0D7AKjAw4DowMNA6ID1AKkA9EC1AKlA6YDpgOkA9QCpAOmA6cDpwOmA6gDpwOpA6QD0QKkA6oD8QLuAgsDqwPwAqwDrAOtA64DrwOtA6wDqwOsA64DsAOxA68DsQOwA7IDsgOzA7QDswOyA7UDtgOzA7UDsgO3A7UDtQO4A7YDuQO2A7gDugO5A7gDuAO7A7oDvAO6A7sDuAO9A7sDvgO7A70DvwO+A70DvQPAA78DwQO/A8ADwAMMA8EDwgPDA8EDDAPCA8EDCQPEA8IDCQMIA8QDwgMKAwkDwgMMAwoDDAPAAwsDCwPAA/ECtwO9A7gDvQO3A8ADtwO4A7UDtwOyA7ADrAOwA68D8QLAA/ACtwPwAsADsAPwArcDrAPwArAD3QLwAuMCyAJeA8sCzALLAl4D8wL6Av0CngNtA3MDowOiA54DngN3Aw4DowOeAw4DIwMrAyQDKwMjAykDxQMpA8YDxQPGA8cDNgMtA8cDNgM1Ay8DNgMuAy0DLgM2Ay8DEQPmAuwCEgMRAxADOgM4A0sDPwM6A0sDQAM/A0sDNgPHA8gDyAPHA8YDyANLAzYDNgNLAzgDIQPIA8YDyAMhA0sDxgMiAyEDxgMjAyID6gIjA/ICIwPGAykDJgMlAygDswO2A7QDyQO0A7YDygPJA7wDvAPLA8oDywPMA8oDzAPNA8oDzQPOA8oDzwPKA84DzgPQA88D0APRA88D0gPTA9QD1QPTA9ID1gPXA9QD1gPUA9gD2QPWA9gD2gPYA9QDnAPbA9oDnAPaA58D2APaA9sD3APYA9sDmQObA90D3QOcA5kDlgOZA5wDnAPdA94DnAPeA9sD3wOfA9oD4AOfA98D3wPhA+AD3wPiA+ED4QPjA+AD4APjA6ED4AOhA58D5APjA+ED4wPkAxMDPQPiA+UDPQPmA+ID5wPoA+YD4gPpA+ED6QPiA+YD5gPoA+kD6APnA+oD6APrA+kD6gPrA+gD6wPsA+kD6gPsA+sD7APtA+kD7QPuA+kD4QPpA+4D4QPuA+QDEwPvA/ADoAOhA+MD4wMQA6ADEAPjAxMDEgMTA/AD7wMTA+QD8QPkA+4D7gPtA/ID1APTA9oD0wPVA/MD9APzA/UD8wP0A9MD9gP3A/gD+APwA/YD8AP4AxIDHgMRAxQDzgLPAtIC+QPSAtEC0gL5A84C0QKqA/kDqgP6A/kDwwLFAsYCxgLFAvsDxQL8A/sD+wP8A/0DwwLHAv4D/wPGAvsD/wMABMYC+wMABP8D/AMBBAIEAwQEBAUEBgQHBAgEBAQIBAcECAQJBAYECQQIBAoEBAQKBAgECwQMBAoEDAQLBA0ECgQEBAsEDQQLBA4EDgQPBA0EEAQPBBEEDgQRBA8EEgQTBBQEEwQSBBUEFQQWBBMEFQQXBBYEFwQVBBgEGAQZBBcEGgQbBBwEHQQeBB8EGgQfBB4EHwQaBBwEHQQfBBwEIAQdBBwEAAMhBCIEAAMHAyEECAMBAwADxAMIAyMEIwQIAwADIwQAAyIEIwQgBMQDJATEAyAEJQQmBCQEJAQnBCUEJAQgBCcEJwQgBBwEGwQnBBwEuwOqA6QDpAMoBLsD0AO7AygEpAOpAygE0QMoBKkDqQOnA9ED0AMoBNEDuwO+A6oDvwMpBCoEvwPBAykEKQTBA8MDKwQpBMMDvwMqBL4DwwPCA8QDxAMkBMMDJAQmBMMDwwMmBCsEKQQrBCoEvgMqBCwE+gMsBBQEDgTOAvkDDgTFAs4CxQIOBAsE+QMRBA4EEQT5AxQE+gMUBPkDLAQSBBQEEgQsBCoEKgQVBBIEFQQqBCsELQQrBCYELQQYBCsEKwQYBBUELgQtBCYEBATFAgsELwQBBPwDxQIvBPwDLwTFAjAEAwQwBMUCxQIEBAME+gO+AywEqgO+A/oDpwOoA9ED9ALrAvIC9QL0AvYC9gL0AjEEMgQxBPQCMwQyBPQCJQM0BDUEJQM2BDcEJQM3BDQEOAQlAzUE8gIlAzgEOAQzBPIC9ALyAjMEOQTHAsYCxgIABDkEwwL+A8QCzALEAv4D/gM6BMwCOgQ7BMwCywLMAjsEyQLLAjsEygLJAjsEyALKAjsEYgPIAjsEOwRfA2IDYwNiA18DYANjA18DYQNgA18DXANhA18DXQNcA18DWwNaA18DWQNbA18DWQM8BFgDVwNYAzwEVgNXAzwEPAQ9BFYDVQNWAz0EVANVAz0ETwNUAz0EUgNPAz0EPQQ+BFIDUQNSAz4EUwNRAz4EZANTAz4EZQNkAz4EPgQ/BGUDZgNlAz8EZwNmAz8EaQNnAz8EaANpAz8EawNoAz8EagNrAz8EbANqAz8EbgNsAz8EPwRABG4DbwNuA0AEQARBBG8DcANvA0EEcQNwA0EEcgNxA0EEcwNyA0EEdANzA0EEdQN0A0EEdgN1A0EEQQRCBHYDeAN2A0IEQgRDBHgDeQN4A0MEegN5A0MEfAN6A0MEfQN8A0MEnQN9A0MEfwOdA0MEQwREBH8DfgN/A0QEgAN+A0QEgQOAA0QERARFBIEDggOBA0UEgwOCA0UEhAODA0UEhQOEA0UEhgOFA0UEiAOGA0UEhwOIA0UEiQOHA0UERQRGBIkD5AJHBOUCSARHBOQCRwRIBEkE5QJHBEkESQTbAuUCSgRJBEgESASrA0oEqwOuA0oErgOtA0oE8ALkAuMCqwPkAvAC5AKrA0gEuwPQA84DuwPOA80DzQPMA7sDuwPMA8sDywO8A7sDuQO6A7wDvAPJA7kDtgO5A8kDIQQHA0sEBwMGA0sEBgMFA0sETARLBAUDBQMEA0wEBAMDA0wEAwMCA0wEAQNMBAIDAQP+Ak0E/gL7Ak0E+wL9Ak0ETgRNBP0C/QL6Ak4E9QJOBPoCTwT1AvkC+QL4Ak8EUARPBPgC+AL3AlAE9wL2AlAE9gIxBFAEMQQyBFAENgRQBDIEMgQzBDYEMwQ4BDYEOAQ1BDYENQQ0BDYENAQ3BDYENgQlA1EEJQMnA1EEJwMmA1EEJgMoA1EEJANRBCgDJAMrA1IEKwMqA1IEKgMpA1IExQNSBCkDLQPFA8cDUwQsAy8DLwMxA1MEMQMwA1MEMAMyA1MEMgMzA1MEMwM0A1MEVARTBDQDNAM1A1QEVQRUBDUDVQRWBFcEWARXBFYEVgRZBFgEWQRaBFgEWwRYBFoEWgRcBFsEXARdBFsEXQReBFsEXwRbBF4EXgRgBF8EYQRfBGAEYARiBGEEYgRjBGEEIgQhBEsEIwQiBEsEIwRkBCAEHQQgBGQEHgQdBGQEZARlBB4EGgQeBGUEGwQaBGUEJwQbBGUEJQQnBGUEJgQlBGUEJgQtBC4EGAQtBBkEOQM8A2YENwM5A14EZgReBDkDNwNnBDUDNQNnBFUEVgRVBGcEVgRaBFkEYgRgBF4EaARjBGIEaQRjBGgEagRpBGsEawRpBGgEawRsBGoEbQRqBGwEbARuBG0EbgRvBHAEcQRwBG8EbwRyBHEEcwRxBHIEcwRyBHQEdQR0BHIEcgR2BHUEdwR1BHYEeAR3BHYEeQR2BNMD0wN6BHkE0wN7BHoEewTTA3wEfQTfA34EfgRsBH0EPAPlA30E5QPfA30E3wPlA+ID5QM8Az0DcgTTA3YE9AN8BNMD0wNvBNoDbwTTA3IE3wPaA28EbwR+BN8DfQRsBDwDbARrBDwDbAR+BG4EbwRuBH4EawRoBDwDZgQ8A2gEYgReBGgEXgRmBGgENwNWBGcEXgRdBDcDVgQ3A10EXARWBF0EVgRcBFoE2QPYA9wD3APbA94D1gPZA38EfwSABNYD1wPWA4AEgQTeA90D3QObA4EEmwOaA4EEkQOBBJoDmgOZA5EDmQOYA5EDmAOXA5EDlwOVA5EDlQOUA5EDlAOSA5EDkgOTA5EDkQOPA4IEjwOOA4IEjQOCBI4DjQOMA0YEjAOKA0YEigOJA0YEEQMeAx0DPgPmAz0DgwQ+A0EDQQNEA4MEgwSEBD4DhQQ+A4QEhQSGBOcD5wM+A4UE5gM+A+cDHQMeAxgDGAMeAxcDHgMVAxcDFAMVAx4DHgMVAxQDFgSHBBMEFAQTBIcEhwSIBBQEEQQUBIgEEAQRBIgEDAQNBA8EDASJBAoECQQKBIkEBAQHBAYEBQQEBAYEAwQFBAYEBgSKBAMEMAQDBIoELwQwBIoEigSRAi8EAQQvBJECAgQBBJEC/AMCBJEC/QP8A5EC+wP9A5ECkQI5BPsDAAT7AzkE1gLXAtgC2AKLBNYC2ALVAkkE1ALWAosE1QLfAkkEpQPUAosE3wLeAkkEpgOlA4sE3gLcAkkE3ALZAkkE2wJJBNkCqAPPA9EDsQOyA7QDsQNKBK8DrQOvA0oEYwRpBGEEcARtBG4EcQRzBIwEdASMBHMEdAR1BI0EdwSNBHUEeAR2BI4EdgR5BI4EeQR6BI4EjwSOBHoEegR7BI8EewR8BI8EfAT0A48EmwKPBPQD9AP1A5sC9QPzA5sC8wPVA5sC1QPSA5sC0gPUA5sCgASbAtQD1APXA4AE7wPkA+0D5APxA+0D7wMWA/AD9gPwAxYD8QPuA+0D9wP2AxYD7gPyA+0D+AP3AxYDEgP4AxYD7APqA5AE6gPnA5AERwNIA5EERgNHA5EESgORBEgDRQNGA5EESgNJAxkDRQOSBEQDSQMcAxkDgwREA5IEhASDBJIEhQSEBJIEhgSFBJIEhgSQBOcDkwSUBJUElgSXBJgEmQSYBJcEmgSZBJcElQSWBJgEmASTBJUEmwScBJ0EcAJxAp4EcAKeBJ8EoASfBJ4EoQSgBJ4EoASiBJ8EogSjBJ8EoAKeBHECpASeBKUEpgSlBJ4EngSgAqYEnwKmBKACoAJxAp8CnQKfAnECcQJwAp0CcAKfBJ0CnwSjBJ0CowSiBJ0CpwSVBKgElgSVBKcEpwSoBJYEqASXBJYEqQSqBJwEqwScBKoEnASsBJ0ErQSuBK8ErgSwBK8ErwSwBLEEsgSwBLMEtAS1BLMEtQSyBLMEtASzBLYEswSwBK4EtgSzBKQEpASzBLcEuAShBLcEngS3BKEEuQShBLgEoQS5BKAEmgRcAqAEugSgBLkEuwSgBLoEvAS7BLoEugS9BLwEvgSrBLsEvwSgBLsEuwSrBL8EvwSqBKAEqQSgBKoEmgSgBKkEqATABJcEwQSXBMAElwTBBMIEwwSXBMIElwTDBMQEXALFBKAEoATFBMYEmgSXBFwCxARcApcExwSiBKAExwSgBMgEoATGBMgEpAS3BJ4EtAS2BMkEygTLBMwEzAS0BMoEyQTKBLQEzQTMBMsEqgS/BKsEzgSrBL4EqwTPBJwEzwSrBNAEzgTQBKsE0QScBM8EnATRBNIE0gSsBJwEtATMBNMEtQS0BNMEzATNBNQEzQTLBNQEywTKBNQE1QTUBMoEygTJBNUEyQS2BNUEtgSkBNUEpQTVBKQEsASyBLUEsQSwBLUEtQTWBLEErwSxBNYE1gTXBK0ErQSvBNYEXAKdAscEogTHBJ0CxwTIBFwCyATGBFwCxgTFBFwCXALEBNgExATDBNgEwwTCBNgEwgTBBNgEwQTABNgElATYBMAEwASoBJQEqASVBJQEugS5BLgEvQS6BLgEuATZBL0EvAS9BNkEuwS8BNkE2gS4BLcEtwSzBNoE2QTbBLsEvgS7BNsE1wTaBLMEzgS+BNsEswSuBNcE0ATOBNsErgStBNcEzwTQBNsE2wSbBM8E0QTPBJsE0gTRBJsErATSBJsEnQSsBJsE3ATdBN4E3wTgBOEE4gTfBOEE4QTjBOIE5ATiBOME4wTlBOQE4gTkBOYE5wToBOYE6ATnBOkE4gTmBOgE6ATpBOoE6QTrBOoE3wToBN4E6gTeBOgE3wTiBOgE6gTrBOwE7QTuBO8E8ATuBO0E8QTyBPAE3ATwBPIE3ATuBPAE3gTqBNwE3ATsBO4E7ATcBOoE4wThBPME4wT0BOUE9QT2BOEE9QThBOAE9gT1BPcE8wThBPYE+AT3BPkE+AT2BPcE8wT2BPoE+gT7BPME8wT8BOME4wT8BP0E/AT+BP0E/gT/BAAFAAX9BP4E/QQABQEFAQUABf8E/QQBBQIFAwUCBQQFBAUFBQMF9ATjBAMF4wQCBQMF/QQCBeME9QTgBOEE9wT1BOEE4QT5BPcE7gTsBOsE7wTuBOsE5QT0BAMFAgUBBf8EBgX+BP8EAQUGBf8EBwUIBQkFCQUKBQcFCwUKBQkFBwUMBQ0FBwUKBQwFDgUMBQoFDAUPBQ0FDwUQBQ0FEAURBQ0FEgURBRAFEwUUBRUFDgUVBRQFCgUVBQ4FFQUWBRMFFwUYBRkFFQUXBRoFGwUaBRcFFwUZBRsFFgUVBRoFKwIWBRoFKwKUAhwFMAIcBZQCHAUwApQClAIdBRwFHgUcBR0FDAUOBRIFDwUMBRIFDwUSBRAFGAUKBQsFFQUKBRcFFwUKBRgFCwUJBRsFHwULBRsFGAUfBRsFGQUYBRsFGAULBR8FKwIgBSEFFgUrAiEFKwIiBSAFIwUkBSUFJQUmBSMFIwUiBSQFOQInBSMFKAUpBSoFKgUpBSsFLAUtBS4FLgUtBSsFLwUwBTEFMQUwBTIFMQUyBTMFLwUxBTMFLAUvBTMFNAU1BTYFNQU3BTYFNgU3BTgFNwU5BToFOQU7BToFPAU6BTsFOQU8BTsFOQU9BTwFPQU+BTwFPgU6BTwFOgU+BT8FNwU6BT8FQAU/BT4FQAVBBUIFQwVCBUEFQAVCBTcFPwVABTcFQgU4BTcFOAVCBUMFQwVBBUQFRQVDBUQFRgVDBUUFRQVHBUYFRgVHBUgFSAVJBUYFSQVKBUYFSwVGBUoFSwVMBU0FTgVNBUwFRgVLBU0FTQVPBUYFTQVOBVAFUAVPBU0FTwVRBUYFUQU4BUYFRgU4BUMFOAVRBTQFNAU2BTgFMwVSBSoFUwUqBVIFUQVUBTQFUwVSBVQFLAUzBS0FKgUrBS0FLQUzBSoFVAUjBVMFUwUjBScFKgVTBSgFUwVVBSgFVQVTBVYFJwVWBVMFIgUrAhwFIgUcBR4FHgVXBSIFVwUkBSIFUAUiBU8FUAUhBSIFTwUiBVEFIgUjBVEFUQUjBVQFIQUgBSIFEwUhBVAFIQUTBRYFEwVQBRQFWAVZBTMFWgVYBTMFUgUzBVkFMwUyBVoFWwVaBTIFMgUwBVsFVAVSBVwFXAVdBVQFNAVUBV0FNQU0BV0FNQVeBTcFOQU3BV4FXgU6BTkFOgU7BTkFOwVfBTkFYAVbBTAFJQUkBR0FJgUlBR0FJAVXBR0FHQVhBSYFIwUmBWEFVwUeBR0FOQIjBWEFJwU5AmEFYQViBScFVgUnBWIFVQVWBWIFKAVVBWIFKQUoBWIFKwUpBWIFYgVgBSsFLgUrBWAFLAUuBWAFLwUsBWAFMAUvBWAFUAVOBWMFTgVMBWMFZAVjBUwFFAVQBWMFTAVLBWQFSwVKBWQFSgVJBWQFZQVkBUkFSQVIBWUFFAUNBQ4FSAVHBWUFEgUOBQ0FRwVFBWUFEQUSBQ0FRQVEBWUFRAVBBWYFQQVABWYFQAU+BWYFZwVmBT4FXwVnBT4FPgU9BV8FPQU5BV8FaAVpBWoFawVqBWkFbAVpBW0FbAVtBW4FbAVvBWkFcAVpBW8FbwVxBXAFcAVxBXIFcAVyBWsFawVpBXAFcwVqBWsFagV0BWgFcgV1BXMFcwVrBXIFdgVzBXUFcwV3BXgFcwV4BXkFeQV6BXMFagVzBXoFdAV7BWgFewV8BWgFaAV8BX0FfQVpBWgFaQV9BW0FbQV9BX4FdwV/BXgFgAV/BXcFdwWBBYAFdwWCBYEFggV3BYMFhAWDBXcFhQWGBXYFdgWHBYUFhQWIBYkFigWJBYgFiAWLBYoFiwWMBY0FjgWMBYsFhwV2BYsFjgWLBXYFjwWOBXYFdQWPBXYFcwV2BXcFdgWEBXcFhAV2BYYFiwWIBYcFiAWFBYcFbwVsBW4FjgWPBXUFiwWJBYoFkAWRBbYCpgKQBbYCpwKmArYCkQWSBbYCkwW2ApIFlAWnArYClQWUBbYCtgKWBZUFlwWVBZYFkgWYBZMFmAWZBZMFmgWTBZkFmQWbBZoFmwWcBZoFnAWdBZoFnQWeBZoFngWfBZoFoAWaBZ8FnwWhBaAFoQWiBaAFogWjBaAFpAWgBaMFowWlBaQFpQWmBaQFpgWnBaQFqAWkBacFpwWpBagFqQWqBagFqgWrBagFrAWoBasFqwWtBawFrQWuBawFrgWvBawFsAWsBa8FrwWxBbAFsQWyBbAFsgWzBbAFswW0BbAFtQWwBbQFtAW2BbUFtgW3BbUFkAW4BZEFkgWRBbkFmwWZBZgFnAWYBZIFkAWmAqcCkAW6BbgFuwWRBbgFkgW5BZwFnAWbBZgFuQWdBZwFnQW5BZ4FuQWhBZ4FngWhBZ8FpwWqBakFqwWuBa0FswWxBa8FswWyBbEFvAW9Bb4FvwW+Bb0FvQXABb8FwAXBBb8FwgW/BcEFwQX5AcIF+QHDBcIFwwXEBcIFwwX5AcQFxAXFBcIFxQXGBcIFxgXHBcIFyAXCBccFyQXHBcYFxwXJBcgFyQXKBcgFygXLBcgFywXKBcwFywXMBcgFzQXIBcwFzAXOBc0FzgXMBbsFzgXPBc0FzwXQBc0F0AXRBc0FlgXNBdEF0QW4BZYFuAW6BZYFugWXBZYFlwW6BZUFlQW6BZAFlAWVBZAFkAWnApQFuwXPBc4FzAXKBbsFxQXBBcYFxQXEBfkBxQX5AcEFvAXSBb0FwAW9BdMFxgXBBckFwQXABckFyQXABcoFwAXTBcoF1AXKBdMFygXUBbsFrwXUBdMF0AXPBbsFuwXRBdAFkQW7BdQF0QW7BbgFuQWRBdQFuQXUBasFqwXUBa4F1AWvBa4FswWvBdMF0gXTBb0F0gW0BdMF0wW0BbMFtAW3BbYF0gW3BbQF0gXVBbcF1QXSBdYF1gXXBdUFowWiBaEFoQWlBaMFpQWnBaYFqwWqBacFqwWnBbkFuQWlBaEFuQWnBaUF0gW8Bb4FvgXYBdIF1gXSBdgF2AW1BdYF1wXWBbUF1QXXBbUFtwXVBbUF2QXaBdsF3AXZBdsF2wVYBNwFWgTcBVgEWARbBFoEXgRaBFsE3QXeBd8F4AXfBeEF4AXdBd8F4gXdBeAF4gXgBeEF4wXiBeQF4wXlBeYF5QXjBeQF5AXnBeUF6AXlBecF5QXoBekF6QXoBecF6gXpBecF6wXqBecF5gXrBecF5wXsBeYF7QXmBewF5gXqBesF5gXpBeoF5gXlBekF7QXuBe8F5gXtBfAF7wXwBe0F8AXxBeYF8QXyBeYF8gXzBeYF9AXmBfMF5gX0BeMF4wX1BeIF9QXjBfQF3QXiBfYF4gX1BfYF9wX2BfUF+AXdBfYF+QX6Bd0F3QX7BfkF+wXdBfgF/AX6BfkF3gXdBfoF3wXeBeEFOAHhBd4F3gX9BTgB/QX+BTgB/gX/BTgB/wX+Bf0FAAb/Bf0F/wUABjgBAAYBBjgBAQY2ATgBAQYzATYBAAYzAQEGMwEABgIGAgYABv0FAgYDBjMB+gUCBv0F/QXeBfoF9QUEBgUG9QUFBvcFBgYHBggG9gX3BQYGBgYIBvYFCAYHBgkGCQb2BQgGCgYLBgwGCgYNBrQAtAAOBgoGswAPBg4GCwYOBg8GDgYLBgoGCwYQBgwGEAYLBg8GEQYMBhAGEQYQBg8GEgYRBg8GEQYSBhMGFAYSBg8GFAYTBhIGDwYVBhQGFgYUBhUGFwYWBhUGFQYYBhcGGQYXBhgGGQYaBhsGGgYZBhgGGwYcBh0GHgYfBiAGIAYhBh4GHQYXBhsGGwYXBhkGFwYUBhYGFwYMBhQGFwYdBgwGFAYMBhMGEQYTBgwGCgYiBg0GDAYjBiIGDAYdBiQGHQYcBiEGDAYkBiMGCgYMBiIGIQYcBh4GMwEDBiUGMwE4ATYBAwYCBiUGJgYCBvoF+gX8BSYG/AX5BSYG+QX7BSYGJwYmBvsF+wX4BScG+AX2BScGKAYnBvYF9gUJBigG9QUpBgQG7AX1BfQFBQYEBikG9AXzBewF9wUFBikG8wXyBewFBgb3BSkGKQYqBgYGBwYGBioG8gXxBewFKgYIBgcG8QXwBewF8AXvBewFBwYoBgkG7wXuBewF7gXtBewFDga0ALMADQYiBisGIgYjBisGIwYkBisGJAYdBisGHQYhBiwGIQYgBiwGLQYsBiAGIAYfBi0GHwYeBi0GHAYtBh4GLgYvBjAGMQYyBi8GMgYxBjMGLwYyBjAGNAYwBjUGMAY2BjcGNgYwBjQGLgYwBjcGLwYuBjgGLwY5BjEGOQYzBjEGNwY6BjsGNwY8BjoGNwY9BjwGPgY8Bj0GNwY/Bj0GPwY3BjYGQAZBBkIGQQZABkMGQwZEBkEGRAZDBkUGRgZHBkUGRwZGBkgGSAZJBkcGSAZKBkkGSgZIBksGTAZLBkgGRQZNBkYGTQZFBkMGRgZNBkgGQwZABk0GTQZABkIGNgY0BkIGQgY0Bk0GNAZOBk0GTQZOBk8GTwZQBk0GUAZRBk0GUgZTBlQGUwZVBlQGVgZUBlUGVwZYBlYGWAZXBlkGWQZXBloGWwZAAkICQgJDAlsGXAZdBlkGQwJcBlsGXQZMBlkGTAZYBlkGVAZWBlgGTAZdBl4GQwJdBlwGXgZfBkwGVAZYBkwGUgZUBkwGTAZgBksGUgZMBlEGTAZIBk0GUQZMBk0GXwZeBmEGTAZfBmAGYAZfBmIGXwZhBmIGXgZBAmEGQQJeBl0GQQJdBkMCYwZkBmUGZgZlBmQGZwZoBmkGaQZqBmcGawYuBjcGNwZsBmsGbQZuBm8GbwZwBm0GcQZtBnAGcgZtBjcGcQZmBmgGcQZlBmYGNwY7BnIGcwY7BjoGOwZzBnIGdAZyBnUGcgZ0BnYGdgZtBnIGcQY3Bm0GcQZoBjcGZwZsBjcGZwY3BmgGOgY8BnMGdwZzBjwGPwY2BngGNgZCBngGQQZ4BkIGeAZ5Bj8GPQY/BnkGYgZhBnoGYAZiBnoGYQZBAnoGQQJ7BnoGSwZgBnoGSwZ8BkoGSQZKBnwGfAZ9BkkGRwZJBn0GRQZHBn0GRAZFBn0GPgY9BncGPAY+BncGfgZ/BoAGgQZ/Bn4GggaDBn8GgAZ/BoMGgwaEBoAGhQaGBoAGhwaABoYGiAaFBoAGhwaGBokGiQaKBocGiwaHBooGjAaLBooGiwaMBo0GjQaHBosGjAaOBo0GjwaNBo4GjgaQBo8GkQaPBpAGkgaPBpEGkgaNBo8GkgaTBo0GkwaSBpQGkwaHBo0GhwaTBpUGlgaXBpgGgAaYBpcGhwaZBpoGhwaVBpkGgAaHBpoGmgaYBoAGgAaXBn4GmwaBBn4GnAaBBpsGfgadBpsGngafBn4GfgafBqAGfgagBqEGogabBqMGmwadBqMGogakBpsGoQadBn4GpQamBoMCgwKnBqUGgwKSBqcGhwKSBoMCkgaHApQGqAanBpIGfwaBBqkGgQacBqoGfgaXBp4GiAaABqsGhAarBoAGhQaIBqsGhgaFBqsGiQaGBqsGigasBowGjgaMBqwGrAatBo4GkAaOBq0GkQaQBq0GkgaRBq0GkgauBqgGpwaoBq4GpQanBq4GpwalBq4GpQanBq4GpgalBq4GhAaDBq8GsAavBoMGcgZzBrEGdQZyBrEGsQZ0BnUGbgZtBnYGdgayBm4GbwZuBrIGcAZvBrIGcQZwBrIGZQZxBrIGsgazBmUGYwZlBrMGZAZjBrMGZgZkBrMGaAZmBrMGaQZoBrMGagZpBrMGZwZqBrMGswa0BmcGbAZnBrQGawZsBrQGLgZrBrQGOAYuBrQGLwY4BrQGOQYvBrQGtAa1BjkGMwY5BrUGUQZQBjUGUgZRBjUGUAZPBjUGUwZSBrYGVQZTBrYGtgZWAlUGVgZVBlYCVwZWBlYCWgZXBlYCWQZaBlYCXAZZBlYCWwZcBlYCQAJbBlYCTwZOBjUGTgY0BjUGNQYwBrUGMAYyBrUGMgYzBrUGewZBAnoGVQJ6BkECQQJDAlUCQwJCAlUCVgJVAkICQgJAAlYCggZ/BrcGtwawBoIGgwaCBrAGfwapBrcGqga3BqkGqQaBBqoGqgacBqQGnAabBqQGpAaiBrgGogajBrgGowadBrgGuQa4Bp0GnQahBrkGoQagBrkGuga5BqAGoAafBroGnwaeBroGlwa6Bp4GuwaXBpYGlgaYBrsGvAa7BpgGmAaaBrwGmgaZBrwGmQaVBrwGlQaTBrwGlAa8BpMGlAaHAokCgwKmBq4GgwKJAocCiAG9Br4Gvwa+Br0GvgaEAYgBigG9BogBiAGEAYYBgwG9BooBwAa9BoMBhwGJAYgBigGIAYkBdQFsAWsBagFxAXABagHBBnEBjgFnAWgBkAGOAcIGwgaRAZABkQHCBsMGxAaOAcUGjgHEBsIGxgbHBo4ByAbFBo4BxwbIBo4BjgHJBsYGyQaOAWgBygZoAWoBywYmAcwGJgEnAcwGzQbMBicBzQbLBswGywbOBiQBJAEmAcsGJAHOBs8G0AYkAc8GJAHQBtEGJAHRBtIGJAHSBtMG1AYkAdMGJAHVBpwB1AbVBiQB1QbWBpwB1wacAdYGvQbXBtgG2AbZBr0GvQacAdcGfQGcAcAGggHABoMBwAacAb0G2ga/Br0GvwbaBtsGvga/BtwG3AbdBr4G3gbfBr0G4AbhBuIG4AbaBuEG2gbgBuMG2gbjBuQG5AblBtoG5gbbBuUG2wbmBucG5wboBtsG6QbqBusG6QbsBu0G7gbtBuwG7wbuBuwG7AboBu8G8AbsBukG8QbhBtoG2wbaBuUG2wboBuwGvQbxBtoG8Qa9Bt8GvQbZBt4G8gbzBtwG3Aa/BvIGvwbbBvIG7AbyBtsGvgZ2AXgBdgG+BncB9Aa+BvUGvgb0BncB9AZ1AXcBbAF1AW8B9AZvAXUBbgFtAcoGygZ0AW4BdAHKBnMBbQFvAfQG9QbcBvMG3Ab1Bt0GvgbdBvUG9Ab1BvMG9AbKBm0Bygb0BvIGcwHKBnAB8wbyBvQGygbyBvAG9gbKBvAG8AbyBuwGeAGFAb4GvgaFAYQB9wbRBtAG+AbQBvkG0AbPBvkGzgb6Bs8G+QbPBvoG9gb7BsoGygb7BvwG/QZoAcoGaAH9Bv4Gygb8Bv0G/wZoAf4GaAH/BgAHyQZoAQAHcAHKBmoB6wbwBukG+Qb6BgEH+gbOBgEH+QbQBvgGzQYBB84GzgbLBs0G0AYCB/cG6AbnBgMH5wbmBgMHBAcDB+YG5gblBgQH5QbkBgQH5AbjBgQHBQcEB+MG4wbgBgUHAwcGB+gG7wboBgYH4AbiBgUH7gbvBgYH7QbuBgYHBgcHB+0G6QbtBgcHBwcIB+kG6gbpBggHCQfxBt8G3wbeBgkH8QYKB+EG4gbhBgoHCgcFB+IG3gbZBgkH2QbYBgkHCwcJB9gG2AbXBgsH1wbWBgsH1gbVBgsHnQGcAX0BfQHABp0BwAaCAZ0BngGdAYIBggGDAZ4BigGeAYMBhwGKAYkBnwGIAYYBhgGEAZ8BhQGfAYQBhQF4AaABeAF2AaEBogGhAXYBdgF3AaIBdwF1AaMBdQFrAaQBawFsAaQBbAFvAaQBbQGkAW8BcwFtAW4BbgF0AXMBcwFwAaUBcAFxAaUBcQHBBqUBpgGlAcEGwQZqAaYBDAemAWoBagFoAQwHpwEMB2gBJwEmAZoBzQYnAZoBnAEmASQBDQfDBsQGwgbEBsMGkQHDBpIBkgGpAZEBkAGRAakBqQGoAZABjgGQAagBZwGOAagBqAGnAWcBaAFnAacB1QbUBgsHDgcLB9QG1AbTBg4H0wbSBg4H0gbRBg4HAgcOB9EG0Qb3BgIHxAbFBg0HDwcNB8UGxQbIBg8HyAbHBg8HxwbGBg8HEAcPB8YG/Ab7BhEH/Qb8BhEHEQcSB/0G/gb9BhIH/wb+BhIHAAf/BhIHyQYABxIHxgbJBhIHEgcQB8YG9gbwBhMH8AbrBhMHEwcRB/YG+wb2BhEHCAcTB+sG6wbqBggHFAcVBxYHFAcXBxUHFAcYBxcHFQcZBxoHGgcZB2QEGQcbB2QEGgQeBBsHLQRlBBUHLQQlBGUEJgQlBC4ELQQXBxgEFwctBBUHGQcVB2UEGQdlBBoEGwcZBxoEJQQtBC4EHAfbBdoFHQceBx8HHwcgBx0HHwchByAHHwdiBGMEYgQfB2AE2gVaBBwHWgTaBdkF2QXcBVoEYAQfBx4HYAQeBxwHWgRgBBwHYARaBF4EGAQXByIHIgcZBBgEFwcYByIHIwciBxgHGAcUByMHFAcWByMHFQcaB2QEZAQjBxUHFgcVByMHLQQYBBkELQQmBC4EJgRlBCUEHgQaBGUEZQRkBB4EGwceBGQEYQQkB2MEHwdjBCQHIQcfByQHIAchByQHHQcgByQHHgcdByQHHAceByQH2wUcByQHYwRiBGEEYgRgBGEEXwRhBGAEYAReBF8EWwRfBF4E+AL3AiUHJQcmB/gCJgcnB/gCJwcoB/gCJgclBykHKQcnByYHJwcpByoHJwcqBysHLActBy4HLwctBzAHLgctBy8HMAcxBy8HLwcxBy4HMAcyBzEHMwcyBzAHNAcnAyYDNAcyBzMHNQcyBzQHKwcsBycHNgcnBywHNgcsBy4HMgc3By4HMgc1BzgHNAcmAzUHMgcuBzEHOQc6BygHOwcoBzoHKAc8BzkHPAcoBz0HJwc9BygHLgc+BzYHJwc/B0AHJwdABz0HLgdBBz4HLgdCB0EHQwdCBy4HRAdDBy4HRQdEBy4HRgc3BzIHRgdHB0gHSQdIB0cHRwdGBzIHSgdHBzIHRwdKB0kHSwdJB0oHSgdMB0sHTQdLB0wHTAdOB00HTAc4B04HTwdNB04HOAc1B04HTgc1B08HUAc6BzkHUQc7B1AHUgdRB1AHUAc5BzwHUAc8B1IHPAc9B1IHUwdSBz0HVAdTBz0HPQdAB1QHVQdUB0AHMgc4B0wHTAdKBzIHNwdFBy4HOgdQBzsHVgdXBycHPwcnB1cHVwdVBz8HQAc/B1UHWAdWBycHWQdYBycHJwc2B1kHWgdZBzYHWwdaBzYHNgc+B1sHXAdbBz4HPgdBB1wHXQdcB0EHQQdCB10HQgdDB10HXgddB0MHQwdEB14HXwdeB0QHYAdfB0QHRAdFB2AHYQdgB0UHRQc3B2EHYgdhBzcHYwdiBzcHZAdjBzcHNwdGB2QHSAdkB0YH9wL4AigHKAdQBPcCJQf3AlAEKQclB1AEKgcpB1AEUARlByoHKwcqB2UHLAcrB2UHZQdmBywHLQcsB2YHMActB2YHZgdnBzAHMwcwB2cHNAczB2cHJwM0B2cHJgMnA2cHZwdRBCYDNQcmA1EEUQRPBzUHaAdpB2oHawdsB20HawduB18DbgdvB3AHbwdXA3EHVANVA1cDTwNyB1IDcwd0B3IHawNoA3UHdQdqA2sDbANrA2oDbANqA3UHbAN2B28Ddwd4B3YHdgd5B3cHegd7B3wHewd4A3wHfAN9B3gDfAN6A30HfQN8A34HfgedA30DfweAB34HgAd/B34DgQeCB34DggeBB4MHgweEB4IHhQODB4YDgweBB4YDiAOGA4cDhwOGA4EHhwOBB4oDgQeFB4oDhQeBB4YHhweGB4EHkQOHB4gHiQeKB4gHiweMB40HiweNB44HjQePB44HjweNB5AHkQeSB5MHlAeVB5YHageWB20HageXB2gHmAeXB2oHbQeWB5kHlgeVB5kHbQeZB24HbQeYB2oHbQeaB5gHbQduB2sHbwdUA1cDVANyB08DVANzB3IHdQdnA3MHcwdUA28HcwdvB5kHdQdzB5kHbAN1B5kHdgdsA5kHmQebB3YHeQd2B5sHewd6B3kHewd/B3gDfwd7B3kHfwd+B3wDfgN/B4EHhweBB38HnAedB38HnQecB54HnQefB38HfweIB4cHnweIB38HoAeJB6EHogegB6EHowehB6QHoQeJB6QHiAefB4kHiQefB6QHkweUB5EHkQelB5IHkAeSB6UHlAeWB5EHjweQB6UHjgePB6UHiweOB6UHjAeLB6UHpQemB4wHpweRB5YHnAeMB6YHngecB6YHlgdqB6cHnQeeB6YHnwedB6YHpgeoB58HpAefB6gHowekB6gHagdpB6cHmweQB40HkAebB5IHkgebB5kHmQeTB5IHmQeUB5MHmQeVB5QHbwduB5kHmweNB38HjQecB38HnAeNB4wHfwd8A3gDeQebB38HawNsA0AEaANrA0AEbANvA0AEQQRABG8DdQdoA0AEQAQ+BHUHZwN1Bz4EbwN2B0EEeAdBBHYHcwdnAz4EeAd3B3oHdwd5B3oHdAdzBz4Ecgd0Bz4EUgNyBz4ETwNSAz4Eegd8B0IEPgQ9BE8DVANPAz0EfAd4A0IEQwRCBHgDVQNUAz0EfQdDBHgDVwNVAz0EPQQ8BFcDcQdXAzwEegN8A30HbwdxBzwEfAN9A30HRAR9B30DcAdvBzwEfQOdA0QEbgdwBzwEnQN+B0QEXwNuBzwEfgeAB0QEawdfAzwEgAd+A0QEfgOCB0QEbAdrBzwEbQdsBzwEggeEB0QERQREBIQHPASnB20HhAeDB0UEmgdtB6cHgweFA0UEmAeaB6cHhQOGA0UElweYB6cHhgOIA0UEiAOHA0UERgRFBIcDhwOKA0YEigOFB0YEhQeGB0YEhgeHB0YEqQdGBIcHhweRA6kHkQOIB6kHaAeXB6cHaQdoB6cHoQejB6gHogehB6gHoAeiB6gHqAepB6AHiQegB6kHigeJB6kHiAeKB6kHqgeYBJYEqwesB5sEmwStB6sHrgerB60HrweuB60HsAevB60HsAexB68HsgewB60HrQezB7IHtAeyB7MHtQe0B7MHtge1B7MHswe3B7YHuAe2B7cHuQe4B7cHuge5B7cHuwe6B7cHtwe8B7sHvQepBJoEsge1B7YHtAe1B7IHtge4B7IHugexB7kHsQe6B7sHuQexB7gHsge4B7AHsAe4B7EHrwexB64HqweuB7EHsQesB6sHrAexB74HqQS+B7EHnQS+B6kEmgSpBL8HwAeWBMEHwAfBB7sHvwe7B8EHvwexB7sHsQe/B6kErAe+B5sEwge9B5oEmgS/B8IHnQSpBJwEvwfBB8IHwwfCB8EHmATDB8EHwQeWBJgEvgedBJwEnASbBL4HwAe7B7wHvAeqB8AHlgTAB6oHxAfFB8YHxgfHB8QHxQfIB8YHyAfFB8QHxwfGB8kHxAfJB8gHyAfJB8YHyQfEB8cHygfLB8wHywfNB8wHzgfMB80HzwfOB80H0AfKB8wH0QfSB9MH1AfRB9MH1QfUB9MH9wTWB9cH1gfOB88HzgfWB9gH2AfMB84H2AfZB9oH2wfaB9wH2gfZB9wH2Af3BNkH9wTYB9YH1wfWB90HzwfdB9YH1wfdB94H3gfdB98H3gfgB9cH3gffB+EH4QfiB94H4gfhB+MH5AfjB+EH4wfkB+UH5gfbB9wH8ATcBOwE7gTwBOwE5wfsBN4E3ATeBOwE5wfjB+wE7ATjB+4E7wTwBO4E6AfwBO8E8AToB+kH6QfqB/AE3ATwBOoH6gfrB9wE3gTcBOsH6wfsB+0H6wfuB+wH7gfvB+wH7QfeBOsH3gTtB+cH7QfwB+cH5wfgB+IH4AfnB/AH7AfcB/AH8AftB+wH7wfxB+wH8QfyB/MH7wf0B/EH8gfxB/QH9Af1B/IH9gf0B+8H9Af3B/UH4AfwB/cE4Af3BNcH3AfsB/gH8Qf4B+wH9wTwB9wH3AfZB/cE+QfuB+sH9gfvB+4H9gfuB/kH0wf2B/kH6wfqB/kH+Qf6B9MH0wf4B/EH8Qf2B9MH0wfSB9AH0wfcB/gH0wfQB8wHzAf7B9MH+wfcB9MH/AfcB/sHzAfYB/sH/Af7B9gH2AfaB/wH3gfiB+AH5wfiB+MH7gTjB+8E/QfcB/wH8QfzB/4H/wf2B/4H/gf2B/EH3Af9B+YH9gf/B/cH9gf3B/QH5QcACOMH7wTjBwAI6AfvBAAI6gfpB+gH+gf5B+oH0wf6B+oH6gfVB9MH5gcBCNsH2gfbBwEIWAVaBTMFMgUzBVoFWgUCCDIFVAUDCDUFBAg1BQUIMwUyBQYIBggzBQcIBwgzBQYIBwgICDMFAwgJCAgICAgKCAMICwgHCDMFCwgzBQYICwgGCAwIBwgLCAwIBwgMCAgICAgMCAoIAggNCAwIDAgGCAIIBggyBQIINQUOCDcFDgg1BQQIDwgOCAQIBAgQCA8IEAgECBEIEggRCAQIEwgSCAQIEggTCBQIEQgSCBQIFAhfBREIEwgVCBQIFQgTCAQIFQgFCBQIBAgFCBUIBQgWCBQIFggXCBQIFwgWCBgIGAgWCAUIFwgZCBQIGggUCBkIGQgbCBoIGwgcCBoIHAgdCBoIHQgeCBoIHggfCBoIHwggCBoIIQggCB8IIAgiCBoIIggjCBoIIwgkCBoIJQgaCCQIIgggCCQIJggnCCQIJAgnCCUIJwgoCCUIKAgpCCUIKAgqCCkIDQglCCkIKQgKCA0ICggMCA0IKAgnCCoIJwgmCCoIGwgZCCYIKggmCBkIKggZCAoIKQgqCAoICggYCAMIAwgYCDUFBQg1BRgIGwgdCBwIHQgbCCsIKwgeCB0IGwgmCCsIKwgfCB4IHwgrCCEIIQgrCCAIJAggCCsIJggkCCsIGQgXCBgIGAgKCBkIOQU3BQ4IDggPCF8FDwgQCF8FEAgRCF8FIwgiCCQIVAUsCAMIXgU1BTcFCQgDCCwICAgJCCwILAhZBQgINwU5BV4FOwVeBTkFMwUICFkFXwU7BTkFOQUOCF8FWQVYBTMFLQguCC8ILwgwCC0ILwgxCDAIMAgyCC0IMwgyCDAILwgzCDAILwgwCDEIMwgvCC4IMggzCC4ILggtCDIINAg1CDYINgg3CDQINQg4CDYIOQg2CDgIOgg7CDwIPQg+CHgFPQg/CD4IPgg/CEAIPwhBCDYINwg2CEEIPwg9CEEIQQg9CDcIQgg3CD0IPQhDCEIIQwg9CEQIQghDCEUIeAVECD0IeAVGCEQIRAhGCEMIRQhDCEYIQAhHCEgIRwhACEkIaAV7BX0FSgh6BWgFSghoBWwFSwhKCGwFRghKCEsISwhFCEYIRgh4BXoFTAh6BXgFTQh6BUwITghPCE0ITwh6BU0IegVPCFAIUAhoBXoFUAh7BWgFewVQCH0FfQVQCFEIUQhSCH0FUghuBX0FaAV9BW4FbgVtBWgFbAVoBW0FbQVuBWwFegVKCEYIUwhNCFQIVAhVCFMIVQhWCFMIUwhOCE0ITQhXCFgIVAhNCFgITwhZCFAIWQhPCFoITwhOCFoIWghOCFMIWQhaCFsIOwg6CFsIWwhaCFMIeAVICE0ISAh4BT4IPghACEgIXAhdCFcIVwhNCFsIVwhbCFwIUwhcCFsIXgg7CFsIOQheCFsISAhbCE0INgg5CFsINghbCEgINghICF8INghACD8IQAg2CF8IWwg6CFkIWQhgCFAIYAhRCFAITAh4BU0IYQhiCGwFSwhsBWIIYghjCEsIYwhkCEsIZAhlCEsIRQhLCGUIbAVuBWEIXwhICEcIRwhmCF8IZwhYCFcIXQhnCFcIXQhcCFYIXAhTCFYIUghhCG4FZQhCCEUIUghRCGAIYAhZCGgIWQg6CGgIPAhoCDoIXwhJCEAIaQhqCGsIaghsCGsIbQhrCGwIbQhuCG8IbghwCG8IcAhxCG8IcQhwCHIIcAhuCHMIbghtCHQIbgh0CHMIcwh0CHUIdQh2CHMIcQhyCG8IcghwCHMIcghzCG8Icwh3CG8IeAhvCHcIdwjSBXgI0gV2CHgIdgh1CHgI0gV3CHYItQV4CHUIdQh0CLUFdAh5CLUFdAhtCHkIeQjVBbUFegh5CG0IeQh6CNUF1QV6CLUFewi1BXoIegi3BXsItwV8CHsItwV6CHwIfAh9CHsIfQh+CHsIfgh/CHsIgAh7CH8IfwiBCIAIggiBCH8IgQiDCIAIhAiACIMIgwiFCIQIhQiGCIQIhgiHCIQIhwiICIQIiQiECIgIiAiKCIkIigiLCIkIiwiMCIkIjAiNCIkIjQiOCIkIjgiPCIkIkAiJCI8IjwiRCJAIkQiSCJAIkgiTCJAIoAWQCJMIkwijBaAFowWUCKAFlAiVCKAFlgigBZUIlQiXCJYIlwiYCJYIlwiZCJgImAiaCJYImgidBZYInQWbCJYInQWaCJsImwicCJYInQiWCJwInAieCJ0IngifCJ0InwigCJ0InwihCKAIoAihCJ0IoQiiCJ0IogijCJ0IpAidCKMIowiZCKQImQilCKQIpgikCKUIpQinCKYIqAimCKcIqQiqCKgIqwioCKoIrAirCK0IrQiuCKwIrgivCKwIrwiwCKwIsAixCKwIsgisCLEIsQizCLIIswi0CLIItAi1CLIItQi0CLMItQi2CLIIswi2CLUItwiyCLYItgizCLcIuAi5CLoIuwhsCGoIbAi7CG0IuwhqCGkIaQi4CLsIvAi7CLgIvAiCCLsIuwh9CHwIuwh8CG0Iggi8CL0IeghtCHwIfgh9CLsIuwh/CH4Ifwi7CIIIggiDCIEIgwiCCIUIhgiFCIIIggiHCIYIhwiCCIgIigiCCIsIjAiLCIIIiAiCCIoIjQiMCIIIggiOCI0IkQiPCL4IkgiRCL4ImQijBZMImQiUCKMFlAiZCJUIlQiZCJcImQiaCJgImQifCJoImgifCJsImwieCJwImwifCJ4InwiiCKEIowiiCJ8InwiZCKMIqQioCKcIqQirCKoIsAivCL0IsQiwCL0IvQivCK4IvQiuCK0IqQinCKsIvQitCKsIvgirCKcIvQizCLEIqwi+CL0IpwilCL4ImQiTCKUIvgilCJMItwizCL0Ivwi3CLoIuAi6CLwIugi9CLwIugi3CL0IvgiCCL0Iggi+CI4Ijgi+CI8IkwiSCL4IaQjACMEIwghpCMEIaQjCCLgIcwh2CHcIwwjECMUIxAjDCGUAxAjGCMUIZgBlAMMIxAhlAGYAwwhjAGYAxgjECGgAZgBoAMQIxgjHCMUIYwBpAGYAxwjICMUIaABmAGkAyQjFCMgIyAjKCMkIywhoAGkAaQBuAMsIygjMCMkIbwDLCG4AzAjNCMkIbgDOCG8AzQjPCMkIzwjQCMkI0QhvAM4IVADRCM4I0AjSCMkIzgjTCFQA0wjOCFQAyQjSCNQI1AjVCMkI0gjQCNQIzwjUCNAI1AjPCM0I1gjNCMwIygjWCMwIxwjGCGgAxwhoANYI1ghoAMsIwgBUAM4IzggQAcIAwgAQAdcI2AjXCBAB2QjaCNsI1AjZCNUI2QjUCNoI2AjbCNoI2AjaCNQIzQjWCNQIyAjWCMoIxwjWCMgIbwDWCMsIbwDRCNYI1AjWCNcI1wjYCNQIwgDXCFQAVADWCNEI1ghUANcIJwAhANwI3QjcCCEA3AjdCCEAIQDuANwIFgHcCO4A7gDeCBYB3wgWAd4I4AjfCN4I4QjgCOII3gjiCOAI4wjhCOII4wjiCOQI4gjlCOQI5gjkCOUIJwDnCOUI5QjnCOYI5wjoCOYI6AjpCOYILQDmCOkI5ggtAL0BLQDqCL0B3Ai9AeoI6ggtAOkI6ggnANwI6gjpCOgIJwDoCOcIJwDqCOgIJwDuACEAJwDlCOIIJwDiCN4IJwDeCO4A6wjsCO0I7AjuCO0I7gjvCO0I8AjrCO0I7wjxCO0I8gjwCO0I8wjyCO0I8Qj0CO0I9QjtCPQI9gjzCO0I7QgVAfYI9wj2CBUB9Aj4CPUI+Qj3CBUB+Aj6CPUIzQD5CBUB+gj7CPUIFQHoAM0A+wj8CPUI/Aj9CPUIyQD+COgAyADJAOgA6AAUAcgA/wj1CP0I/QgACf8IAAkBCf8IAgnIABQBAQkDCf8IBAkCCRQBAwkFCf8IBgkECRQBBQkHCf8IFAEICQYJBwkJCf8IxwAGCQgJCQkKCf8ICwnHAAgJCgkMCf8IDAkNCf8IDgkLCQgJDQkPCf8IEAn/CA8JDwkRCRAJEgkOCQgJEQkTCRAJEwkUCRAJFAkVCRAJFQkWCRAJ+AAQCRYJFgkXCfgAFwkYCfgAHQH4ABkJGQkPAR0BDwEaCR0BGwn4ABgJGgkNAR0BHAEdAQ0B+AAbCRkJDQH0ABwB9AAcCRwBHAkdCRwBHQkeCRwBHwkcAR4JHgnzAB8JHgkgCfMA8wAhCR8JIgkfCSEJ8wAjCSEJIgkhCSMJIAkeCR0JHQkcCSAJGgkPARkJGwkYCRcJGQkbCRoJEwkWCRUJEwkVCRQJFgkTCREJDQkRCQ8JBwkKCQkJ/Aj7CPoI7wj4CPQI9AjxCO8I7wjuCPII7AjyCO4I7AjrCPAI8gjsCPAI7wjzCPYI8gjzCO8IAgkECSQJBAkGCSQJJQkGCccAJAkGCSUJJQnHAAsJDgkmCQsJJQkLCSYJDgknCSYJDgkSCScJKAknCRIJEgkpCSgJJwkoCSYJJQkmCSgJKgkoCSkJKgkrCSgJKQksCSoJLQkqCSwJKgktCS4JLwkwCTEJLwkxCS0JLQkyCS8JMwkvCTIJNAkzCTIJMgk1CTQJNgk0CTUJNwk2CTUJNQk4CTcJOQk3CTgJOQk6CTcJOwk5CTgJIAk8CTsJOwk9CSAJPgkgCT0JIgk+CT0JIgkjCT4J8wA+CSMJ8wAgCT4JPAkgCT8JPwk7CTwJPwk5CTsJOQk/CToJOgk/CUAJQAk3CToJQQk2CTcJNwlACUEJQQk0CTYJMwk0CUEJLwkzCUEJQQlCCS8JIAkcCfQAFwkWCRsJQwn0AA0B9ABDCSAJGgkbCQ0BGwlDCQ0BQAk/CUEJQwlBCT8JMAkvCUIJQglECTAJLQkxCTAJMAkuCS0JLgkwCUQJQQlECUIJQQlDCUQJPwkgCUMJLgkrCSoJKwkuCUQJKwklCSgJRAklCSsJJQlECSQJRAlDCSQJJAlDCRsJFgkNCRsJAwlFCRsJGwlFCSQJyQAkCUUJJAnIAAIJzQBFCfkI9wj5CEUJ6ABFCc0A7wj2CPcI/QgBCQAJRQkBCf0IAwkBCUUJBwkFCQMJCgkHCQwJDQkMCQcJGwkNCQcJGwkHCQMJyQBFCf4IJAnJAMgA6AD+CEUJ9wj4CO8I/AhFCf0I/Aj6CEUJ+gj3CEUJ+gj4CPcIEQkNCRYJRgnPB0cJSAlJCUoJ0QfUB0sJSAnUB9UHTAlLCdQHTAlNCUsJywfKB04JTAlOCcoHTglMCc8H3QfPB0YJTwlHCVAJSglRCUgJ1AdICVEJUQlMCdQHUQlQCUwJzwdQCUcJUAnPB0wJUglTCVQJVQlSCVQJUwlWCVQJVwlVCVQJWAlXCVQJ0wRZCQQCWglbCVwJWwldCVYJ0wQEAl4JWQlcCQQCXgkEAlwJXglfCWAJYQlfCV4JXwlhCWAJYQliCWAJYgljCWQJYwllCWQJZAllCWMJZQlkCWYJZQlmCWQJZwlkCWYJZgloCWcJaAlpCWcJaQlqCWcJaglrCWcJVAlnCWsJawlYCVQJWAlrCVcJUglVCVMJUwlVCVcJVwlWCVMJVglrCVsJVglXCWsJawlqCVsJWwlqCWkJYQlbCWkJaAlhCWkJYglkCWMJYglmCWQJZgliCWEJaAlmCWEJYQleCVsJXAlbCV4JNQhsCTQIbQluCTgIaAhvCXAJaAhxCW8JcglwCW8JbwlzCXIJcglzCXQJbwl1CXMJdgl1CW8JNwhCCHcJeAk3CGwJNwh5CWwJNwh3CXkJdwl6CXkJegl3CW4JbAl5CXoJNAhsCXoJNQg0CHoJegltCTUIbgltCXoJXghuCXcJdwk7CF4IOwh3CTwIewk8CHcJdwlxCXsJdwlvCXEJdglvCXcJfAl9CX4Jfgl/CXwJfQmACX4JfAmBCX0JgAmCCX4JggmDCX4JhAl+CYMJgwmFCYQJhgl8CX8JfwmxAoYJhQmHCYQJiAmGCbECiQmICbEChAmKCYsJigmMCYsJjQmJCbECjAmOCYsJjgmPCYsJjwmQCYsJkAmRCZIJkQmTCZIJlAmSCZMJkwmVCZQJlgmUCZUJlQmTCZQJlQmUCZcJlwmWCZUJmAmXCZQJlAmTCZgJkgmYCZMJkQmSCZMJmQmSCZEJkQmQCZkJjwmZCZAJigmOCYwJmgmKCYQJhAmHCZoJhwmFCZoJmgmFCZsJhQmDCZsJfQmCCYAJfAmcCYEJfQmBCZwJnAl8CYYJnAmGCYgJnQmeCZ8JjQmICYkJmwmcCYgJfQmcCYIJgwmCCZwJnAmbCYMJigmPCY4JmQmgCZIJmAmSCaAJmQmhCaAJlwmYCaAJlwmgCaEJlgmXCaIJoQmiCZcJlgmiCaMJogmkCaMJoQmkCaIJpAmlCaMJpQmmCaMJoQmlCaQJoQmmCaUJpgmhCacJpgmoCaMJqAmmCacJqQmjCagJqAmqCakJqgmrCakJqgmsCasJqQmtCQgFqwmtCakJCAWuAq4JrwmuCa4CCAWvCa4CrwkIBbAJsQmwCbIJsgmdCbMJnQmyCbQJngmdCYoJnQm0CYoJsAkIBbIJtAmyCQgFtQmKCbQJjQmeCYoJjQmbCYgJmwmNCZoJmgmNCYoJjwmKCZkJqwm0CQgFqwkIBa0JtQm0CawJtAmrCawJoQmZCbYJoQm3CacJtwmhCbYJuAmnCbcJtQmnCbgJpwm1CagJqgmoCbUJrAmqCbUJtwm1CbgJmQm3CbYJmQm1CbcJmQmKCbUJuQm6CbsJvAm9Cb4Jugm8CbsJvwnACb0JwQm5CcIJwwnACb8JvQnACb4JvgnECbwJwwnBCcAJuQnFCcIJuQm7CcUJwQnCCcAJuwnGCcUJuwm8CcYJvAnECcYJxQnHCcIJxQnGCccJwAnICb4JxAm+CckJvgnICcoJwgnHCcsJvgnKCckJwAnCCcwJwgnLCc0JxAnOCcYJxAnJCc4JwAnMCcgJwgnNCcwJyAnMCcoJxwnGCc8JxwnPCcsJxgnOCc8JygnQCckJzwnOCdEJyQnQCc4JzAnNCdIJywnTCc0JywnPCdMJzgnQCdEJzwnUCdMJzwnRCdQJ0AnVCdEJygnWCdAJzAnSCcoJ0QnVCdQJ0AnWCdUJygnSCdYJzQnTCdIJuQnBCcMJuQm8CboJuQm9CbwJuQm/Cb0JuQnDCb8J0gnTCdQJ0gnUCdUJ0gnVCdYJ1wnYCdkJ2gnXCdkJ2wncCd0J2gnZCd4J2wndCdoJ3wnbCdoJ4AnfCdoJ4QngCdoJ4QnaCd4J4gnhCd4J4wniCd4J5AnlCeYJ5wnoCekJ5AnmCeoJ5wnpCesJ7AnkCeoJ6gnnCesJ6gnrCe0J6gntCe4J6gnuCe8J7AnqCe8J7AnvCfAJ3gnZCewJ2QnkCewJ2QnYCeQJ2AnlCeQJ2AnXCeUJ1wnmCeUJ1wnaCeYJ2gnqCeYJ2gndCeoJ3QnnCeoJ3QnoCecJ3QnxCegJ3QncCfEJ8QncCegJ3AnpCegJ3AnbCekJ2wnrCekJ2wnyCesJ2wnfCfIJ8gntCesJ3wntCfIJ3wngCe0J4AnuCe0J4AnhCe4J4QniCe4J4gnvCe4J4gnjCe8J4wnwCe8J4wneCfAJ3gnsCfAJ8wn0CfUJ9gn3CfgJ+Qn6CfYJ9Qn7CfkJ+Qn2CfgJ8wn1CfkJ/AnzCfkJ/Qn8CfkJ/Qn5CfgJ/gn9CfgJ/wn+CfgJAAoBCgIKAwoECgUKBgoACgIKAgoDCgUKAgoFCgcKAgoHCggKBgoCCggKBgoICgkKBgoJCgoK+An3CQsK9wkGCgsK9wkACgYK9wn2CQAK9gkMCgAKDAoBCgAK9gn6CQwK+gkBCgwK+gn5CQEK+QkCCgEK+QkNCgIK+Qn7CQ0KDQr7CQIK+wkOCgIKDgoDCgIK+wn1CQ4K9QkDCg4K9Qn0CQMK9AkECgMK9AnzCQQK8wkPCgQKDwoFCgQK8wn8CQ8K/AkFCg8K/AkHCgUK/An9CQcK/QkICgcK/Qn+CQgK/gkJCggK/gn/CQkK/wkKCgkK/wn4CQoK+AkLCgoKCwoGCgoKEAoRChIKEAoSChMKFAoVChYKFwoYChQKGQoaChcKEAoTChkKFwoUChYKGQoXChYKGQoWChAKGwocCh0KHgobCh0KHwogCiEKIgojCiQKJQofCiEKIQomCicKJwoiCiQKJQohCicKJQonCiQKKAolCiQKJAoeCh0KHQooCiQKEgoRChsKEQocChsKEAopChEKEQopChwKKQodChwKKQoQCh0KHQoQCigKEAoqCigKKgolCigKEAoWCioKKgoWCiUKFgorCiUKKwofCiUKFgosCisKKwosCh8KLAogCh8KLAoVCiAKFgoVCiwKFQotCiAKLQohCiAKFQoUCi0KFAohCi0KFAomCiEKFAoYCiYKGAouCiYKGAoXCi4KLgonCiYKLgoXCicKFwoiCicKFwoaCiIKGgojCiIKGgokCiMKGgoZCiQKGQoTCiQKEwoeCiQKEwoSCh4KEgobCh4KLwowCjEKMQoyCi8KMwo0CjUKNQo2CjMKLwoyCjUKMgo2CjUKMQozCjIKMgozCjYKMQowCjMKMAo0CjMKMAovCjQKLwo1CjQKNwo4CjkKOQo6CjcKOwo8Cj0KPQo+CjsKNwo6Cj0KOgo+Cj0KOgo5Cj4KOQo7Cj4KOQo4CjsKOAo8CjsKOAo3CjwKNwo9CjwKPwpACkEKQQpCCj8KQwpECkUKRQpGCkMKPwpCCkUKQgpGCkUKQgpBCkYKQQpDCkYKQQpACkMKQApECkMKQAo/CkQKPwpFCkQKRwpICkkKSQpKCkcKSwpMCk0KTQpOCksKRwpKCk0KSgpOCk0KSgpJCk4KSQpLCk4KSQpICksKSApMCksKSApHCkwKRwpNCkwKTwpQClEKUQpSCk8KUwpUClUKVQpWClMKTwpSClUKUgpWClUKUgpRClYKUQpTClYKUQpQClMKUApUClMKUApPClQKTwpVClQKVwpYClkKWgpZClgKWwpcCl0KXgpdClwKWgpYCl0KXgpaCl0KXApZCloKXApaCl4KVwpZClwKWwpXClwKXQpYClcKXQpXClsKXwpgCmEKYgphCmAKYwpkCmUKZgplCmQKZgpiCmAKZgpgCmUKYQpiCmYKZAphCmYKXwphCmQKYwpfCmQKYApfCmMKZQpgCmMKZwpoCmkKagppCmgKawpsCm0KbgptCmwKagpoCm0KbgpqCm0KaQpqCm4KbAppCm4KZwppCmwKawpnCmwKaApnCmsKbQpoCmsKbwpwCnEKcgpzCm8KbwpxCnIKdAp1CnYKdgp3CngKeAp0CnYKbwpzCnYKcwp3CnYKcgp5CnMKcwp5CncKeQp4CncKcgpxCnkKcQp0CnkKeQp0CngKcQpwCnQKcAp1CnQKcApvCnUKbwp2CnUKegp7CnwKfQp+CnoKegp8Cn0KfwqACoEKgQqCCoMKgwp/CoEKegp+CoEKfgqCCoEKfQqECn4KfgqECoIKhAqDCoIKfQp8CoQKfAp/CoQKhAp/CoMKfAp7Cn8KewqACn8Kewp6CoAKegqBCoAKhQqGCocKiAqJCoUKhQqHCogKigqLCowKjAqNCo4KjgqKCowKhQqJCowKiQqNCowKiAqPCokKiQqPCo0KjwqOCo0KiAqHCo8KhwqKCo8KjwqKCo4KhwqGCooKhgqLCooKhgqFCosKhQqMCosKkAqRCpIKkwqUCpAKkAqSCpMKlQqWCpcKlwqYCpkKmQqVCpcKkAqUCpcKlAqYCpcKkwqaCpQKlAqaCpgKmgqZCpgKkwqSCpoKkgqVCpoKmgqVCpkKkgqRCpUKkQqWCpUKkQqQCpYKkAqXCpYKmwqcCp0KngqfCpsKmwqdCp4KoAqhCqIKogqjCqQKpAqgCqIKmwqfCqIKnwqjCqIKngqlCp8KnwqlCqMKpQqkCqMKngqdCqUKnQqgCqUKpQqgCqQKnQqcCqAKnAqhCqAKnAqbCqEKmwqiCqEKpgqnCqgKqQqqCqYKpgqoCqkKqwqsCq0KrQquCq8KrwqrCq0KpgqqCq0KqgquCq0KqQqwCqoKqgqwCq4KsAqvCq4KqQqoCrAKqAqrCrAKsAqrCq8KqAqnCqsKpwqsCqsKpwqmCqwKpgqtCqwKsQqyCrMKtAq1CrEKsQqzCrQKtgq3CrgKuAq5CroKugq2CrgKsQq1CrgKtQq5CrgKtAq7CrUKtQq7CrkKuwq6CrkKtAqzCrsKswq2CrsKuwq2CroKswqyCrYKsgq3CrYKsgqxCrcKsQq4CrcKvAq9Cr4Kvgq/CrwKwArBCsIKwgrDCsAKvAq/CsIKvwrDCsIKvwq+CsMKvgrACsMKvgq9CsAKvQrBCsAKvQq8CsEKvArCCsEKxArFCsYKxwrECsYKyArJCsoKyArKCssKyArLCswKxgrFCs0KzQrFCs4KxQrJCs4KzgrJCsgKxArPCsUKxQrPCskKzwrKCskKzwrQCsoKxArRCs8K0ArLCsoKxArHCtEKzwrRCtAK0QrSCtAK0ArSCssK0QrTCtIK0QrHCtMK0grMCssK0wrMCtIKxwrUCtMK0wrUCswKxwrVCtQKxwrGCtUK1ArWCswK1ArVCtYK1grICswKxgrNCtUK1QrNCtYKzQrOCtYK1grOCsgK1wrYCtkK1wrZCtoK2QrYCtsK2grcCt0K2grbCtwK2grZCtsK2wrYCt4K2ArfCt4K2ArgCuEK3QriCuAK3QrcCuIK2wreCtwK3grfCtwK3wrhCuMK3wrYCuEK3wrjCtwK4wrhCuQK4wrkCtwK4ArlCuEK3ArhCuYK3ArkCuEK4AriCuUK4grcCuYK4QrnCuYK5wrhCugK4QrpCugK5wroCuYK6ArpCuoK5groCuoK6grpCusK4QrlCukK4grmCuUK6grrCuYK6wrpCuwK6wrsCuYK7ArpCu0K5gruCuUK5grsCu8K7ArtCu8K7QrpCvAK5QrxCukK7QrwCu8K8ArpCvIK5QruCvEK8AryCu8K8grpCvMK6Qr0CvMK5grvCu4K7wryCvMK8wr0CvUK8wr1Cu8K9Qr0CvYK7wr3Cu4K9Qr2Cu8K9gr0CvgK6QrxCvQK7wr4CvcK7wr2CvgK+Ar0CvkK+Ar5CvcK+Qr0CvoK9ArxCvsK9wr8Cu4K+Qr6CvcK+gr0Cv0K9wr9CvwK9wr6Cv0K/Qr0Cv4K/Qr+CvwK/gr0Cv8K7goAC/EK7gr8CgAL/gr/CvwK/wr0CgEL9AoCCwEL9Ar7CgIL8QoAC/sK/woBC/wKAQsCC/wK4ArYCtcK4AraCt0K4ArXCtoK+woAC/wK+wr8CgILAwsECwULBgsHCwMLCAsJCwYLAwsFCwgLCAsGCwMLCgsLCwwLDAsNCw4LDgsPCxALEAsKCwwLDAsOCxALAwsHCwwLBwsNCwwLBwsGCw0LBgsOCw0LBgsJCw4LCQsPCw4LCQsICw8LCAsQCw8LCAsFCxALBQsKCxALBQsECwoLBAsLCwoLBAsDCwsLAwsMCwsLEQsSCxMLFAsVCxELFgsXCxQLEQsTCxYLFgsUCxELGAsZCxoLGgsbCxwLHAsdCx4LHgsYCxoLGgscCx4LEQsVCxoLFQsbCxoLFQsUCxsLFAscCxsLFAsXCxwLFwsdCxwLFwsWCx0LFgseCx0LFgsTCx4LEwsYCx4LEwsSCxgLEgsZCxgLEgsRCxkLEQsaCxkLHwsgCyELIQsiCx8LIwskCyULJQsmCyMLHwsiCyULIgsmCyULIgshCyYLIQsjCyYLIQsgCyMLIAskCyMLIAsfCyQLHwslCyQLJwsoCykLKQsqCycLKwssCy0LLQsuCysLJwsqCy0LKgsuCy0LKgspCy4LKQsrCy4LKQsoCysLKAssCysLKAsnCywLJwstCywLLwswCzELMAsyCzELMQsyCzMLMgs0CzMLMws0CzULNAs2CzULNQs2CzcLNgs4CzcLNws4CzkLOAs6CzkLOQs6CzsLOgs8CzsLOws8Cz0LPAs+Cz0LPQs+Cz8LPgtACz8LPwtAC0ELQAtCC0ELQQtCC0MLQgtEC0MLQwtEC0ULRAtGC0ULRQtGC0cLRgtIC0cLRwtIC0kLSAtKC0kLSQtKC0sLSgtMC0sLSwtMC00LTAtOC00LTQtOC08LTgtQC08LTwtQC1ELUAtSC1ELUQtSC1MLUgtUC1MLVQtWC1cLVgtYC1kLWAtaC1sLWgtcC10LXAteC18LXgtgC2ELYAtiC2MLYgtkC2ULZAtmC2cLZgtoC2kLaAtqC2sLagtsC20LbAtuC28LbgtwC3ELcAtyC3MLcgt0C3ULdAt2C3cLdgt4C3kLegt7C3wLfQt6C34Lfwt9C4ALgQt/C4ILgwuBC4QLhQuDC4YLhwuFC4gLiQuHC4oLiwuJC4wLjQuLC44LjwuNC5ALkQuPC5ILkwuRC5QLlQuTC5YLlwuVC5gLmQuXC5oLmwuZC5wLnQubC54LnwugC6ELoAuiC6ELoQuiC6MLogukC6MLowukC6ULpAumC6ULpQumC6cLpguoC6cLpwuoC6kLqAuqC6kLqQuqC6sLqgusC6sLqwusC60LrAuuC60LrQuuC68LrguwC68LrwuwC7ELsAuyC7ELsQuyC7MLsgu0C7MLswu0C7ULtAu2C7ULtQu2C7cLtgu4C7cLtwu4C7kLuAu6C7kLuQu6C7sLugu8C7sLuwu8C70LvAu+C70LvQu+C78LvgvAC78LvwvAC8ELwAvCC8ELwQvCC8MLwgvEC8MLxQvGC8cLxgvIC8kLyAvKC8sLygvMC80LzAvOC88LzgvQC9EL0AvSC9ML0gvUC9UL1AvWC9cL1gvYC9kL2AvaC9sL2gvcC90L3AveC98L3gvgC+EL4AviC+ML4gvkC+UL5AvmC+cL5gvoC+kL6gvrC+wL7QvqC+4L7wvtC/AL8QvvC/IL8wvxC/QL9QvzC/YL9wv1C/gL+Qv3C/oL+wv5C/wL/Qv7C/4L/wv9CwAMAQz/CwIMAwwBDAQMBQwDDAYMBwwFDAgMCQwHDAoMCwwJDAwMDQwLDA4MDwwQDBEMEAwSDBEMEQwSDBMMEgwUDBMMEwwUDBUMFAwWDBUMFQwWDBcMFgwYDBcMFwwYDBkMGAwaDBkMGQwaDBsMGgwcDBsMGwwcDB0MHAweDB0MHQweDB8MHgwgDB8MHwwgDCEMIAwiDCEMIQwiDCMMIgwkDCMMIwwkDCUMJAwmDCUMJQwmDCcMJgwoDCcMJwwoDCkMKAwqDCkMKQwqDCsMKgwsDCsMKwwsDC0MLAwuDC0MLQwuDC8MLgwwDC8MLwwwDDEMMAwyDDEMMQwyDDMMMgw0DDMMNQw2DDcMNgw4DDkMOAw6DDsMOgw8DD0MPAw+DD8MPgxADEEMQAxCDEMMQgxEDEUMRAxGDEcMRgxIDEkMSAxKDEsMSgxMDE0MTAxODE8MTgxQDFEMUAxSDFMMUgxUDFUMVAxWDFcMVgxYDFkMWgxbDFwMXQxaDF4MXwxdDGAMYQxfDGIMYwxhDGQMZQxjDGYMZwxlDGgMaQxnDGoMawxpDGwMbQxrDG4MbwxtDHAMcQxvDHIMcwxxDHQMdQxzDHYMdwx1DHgMeQx3DHoMewx5DHwMfQx7DH4MfwyADIEMgAyCDIEMgQyCDIMMggyEDIMMgwyEDIUMhAyGDIUMhQyGDIcMhgyIDIcMhwyIDIkMiAyKDIkMiQyKDIsMigyMDIsMiwyMDI0MjAyODI0MjQyODI8MjgyQDI8MjwyQDJEMkAySDJEMkQySDJMMkgyUDJMMkwyUDJUMlAyWDJUMlQyWDJcMlgyYDJcMlwyYDJkMmAyaDJkMmQyaDJsMmgycDJsMmwycDJ0MnAyeDJ0MnQyeDJ8MngygDJ8MnwygDKEMoAyiDKEMoQyiDKMMogykDKMMpQymDKcMpgyoDKkMqAyqDKsMqgysDK0MrAyuDK8MrgywDLEMsAyyDLMMsgy0DLUMtAy2DLcMtgy4DLkMuAy6DLsMugy8DL0MvAy+DL8MvgzADMEMwAzCDMMMwgzEDMUMxAzGDMcMxgzIDMkMygzLDMwMzQzKDM4MzwzNDNAM0QzPDNIM0wzRDNQM1QzTDNYM1wzVDNgM2QzXDNoM2wzZDNwM3QzbDN4M3wzdDOAM4QzfDOIM4wzhDOQM5QzjDOYM5wzlDOgM6QznDOoM6wzpDOwM7QzrDO4M"};var Rs;function Td(){if(Rs)return Rs;let n=i=>Uint8Array.from(atob(i),s=>s.charCodeAt(0)).buffer,t=new Int16Array(n(fu.p)),e=new Float32Array(t.length);for(let i=0;i<e.length;i++)e[i]=t[i]/32767*fu.e;for(let i=0;i<e.length;i+=3)e[i+1]-=.46,e[i+2]+=-.086;return Rs=new Ce,Rs.setAttribute("position",new le(e,3)),Rs.setIndex(new le(new Uint16Array(n(fu.i)),1)),Rs.computeVertexNormals(),Rs.computeBoundingSphere(),Rs}function T0(){let n=Td(),t=new un,e=new _e({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{c:{value:new bt(.35,.85,1.2)},a:{value:1}},vertexShader:"varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=pow(1.-abs(dot(n,normalize(p.xyz))),1.6);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float f;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c*(.40+1.7*f),(.13+.60*f)*a);}"}),i=new ce(n,new ps({colorWrite:!1})),s=new ce(n,e);return i.renderOrder=43,i.material.transparent=!0,s.renderOrder=44,t.add(i,s),{root:t,mat:e,color(r){e.uniforms.c.value.set(r).multiplyScalar(1.25)}}}var fi=()=>new Q,Fe=Math.random;function sw(){let n=9,t=()=>(n=n*16807%2147483647)/2147483647,e=128;return Yn(e*2,e*2,(i,s,r)=>{let a=i.createImageData(s,r),o=Array.from({length:4096},t),l=(c,u)=>{let d=Math.floor(c),h=Math.floor(u),m=c-d,A=u-h,x=m*m*(3-2*m),p=A*A*(3-2*A),f=(_,b)=>o[(_&63)+(b&63)*64];return(f(d,h)*(1-x)+f(d+1,h)*x)*(1-p)+(f(d,h+1)*(1-x)+f(d+1,h+1)*x)*p};for(let c=0;c<4;c++)for(let u=0;u<e;u++)for(let d=0;d<e;d++){let h=(d+.5)/e-.5,m=(u+.5)/e-.5,A=Math.hypot(h,m),x=l(h*6+c*13+20,m*6+20)*.5+l(h*13+c*7+20,m*13+30)*.3+l(h*27+40,m*27+c*11+20)*.2,p=Math.max(0,Math.min(1,(.47-A-(x-.5)*.34)/.3))*Math.max(0,Math.min(1,(.485-A)/.12)),f=(((c>>1)*e+u)*s+(c&1)*e+d)*4,_=255*Math.min(1,.62+.5*x-m*.42);a.data[f]=a.data[f+1]=a.data[f+2]=_,a.data[f+3]=255*p*p*(3-2*p)}i.putImageData(a,0,0)},{srgb:!1,rep:!1,aniso:1})}function I0(n){let e=new Float32Array(900),i=new Float32Array(300*4),s=new Float32Array(300*3),r=Array.from({length:300},()=>({v:0,vida:1,p:fi(),d:fi(),s0:1,s1:3,a:.5,r:0,g:0})),a=qr,o=(V,Y)=>new le(V,Y).setUsage(a),l=new bn(fi(),1e9),c=0,u=0,d=new Ce;d.setAttribute("position",o(e,3)),d.setAttribute("dat",o(i,4)),d.setAttribute("col",o(s,3)),d.boundingSphere=l;let h=new _e({transparent:!0,depthWrite:!1,uniforms:{t:{value:sw()},luz:{value:1},alto:{value:800},tope:{value:512}},vertexShader:"attribute vec4 dat;attribute vec3 col;varying vec4 k;varying vec2 q;varying vec3 c;uniform float alto,tope,luz;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float a=dat.y*smoothstep(1.4,5.,-p.z);k=vec4(sin(dat.z),cos(dat.z),a,0.);q=vec2(mod(dat.w,2.),floor(dat.w*.5));c=col*luz;gl_Position=a<.004?vec4(2.,2.,2.,1.):projectionMatrix*p;gl_PointSize=min(tope,dat.x*alto*projectionMatrix[1][1]/-p.z);}",fragmentShader:"uniform sampler2D t;varying vec4 k;varying vec2 q;varying vec3 c;void main(){vec2 u=gl_PointCoord-.5;u=mat2(k.y,k.x,-k.x,k.y)*u;if(max(abs(u.x),abs(u.y))>.5)discard;vec4 x=texture2D(t,(u+.5+q)*.5);gl_FragColor=vec4(c*x.rgb,x.a*k.z);}"}),m=new Ga(d,h);m.renderOrder=50,m.frustumCulled=!1,n.add(m);let A=(V,Y,rt,Z,st,Mt,it)=>{let Et=r[c];Et.p.copy(V),Et.d.copy(Y),Et.s0=rt,Et.s1=Z,Et.vida=Et.v=st,Et.a=Mt,Et.r=Fe()*6.3,Et.g=(Fe()-.5)*1.4,s[c*3]=it[0],s[c*3+1]=it[1],s[c*3+2]=it[2],i[c*4+3]=Math.floor(Fe()*4),c=(c+1)%300,u=1},x=220,p=new Float32Array(x*6),f=new Float32Array(x*6),_=Array.from({length:x},()=>({v:0,vida:1,p:fi(),d:fi()})),b=0,M=0,S=new Ce;S.setAttribute("position",o(p,3)),S.setAttribute("color",o(f,3)),S.boundingSphere=l;let y=new Ha(S,new Wr({vertexColors:!0,transparent:!0,blending:ui,depthWrite:!1,toneMapped:!1}));y.frustumCulled=!1,y.renderOrder=51,n.add(y);let g=420,w=new Float32Array(g*48),R=new Float32Array(g*16),T=new Uint32Array(g*24),F=[0,1,2,3].map(V=>({n:0,on:0,a:fi(),b:fi(),f:0,base:V*g}));for(let V=0;V<g*4;V++)T.set([V*4,V*4+1,V*4+2,V*4+1,V*4+3,V*4+2],V*6);let I=new Ce,E=o(w,3),L=o(R,1);I.setAttribute("position",E),I.setAttribute("al",L),I.setIndex(new le(T,1)),I.boundingSphere=l;let D=new ce(I,new _e({transparent:!0,depthWrite:!1,side:We,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.010,.010,.013,a);}"}));D.frustumCulled=!1,D.renderOrder=42,n.add(D);let k=fi(),U=fi(),G=fi(),P=fi(),q=[.82,.81,.8],et=[.86,.62,.45],ut=0,St=1;return L.onUpload(()=>{St=0}),{tema(V){h.uniforms.luz.value=V.faros?.3:1,et=V.polvo.map(Y=>Y*Y)},limpia(){for(let V of r)V.v=0;for(let V of _)V.v=0;u=M=1,ut&&(R.fill(0),L.clearUpdateRanges(),L.needsUpdate=!0,St=1,ut=0);for(let V of F)V.on=0},marca(V,Y,rt,Z,st,Mt){let it=F[V];if(st<.05){it.on=0;return}G.copy(Y).addScaledVector(Z,Mt).addScaledVector(rt,.02),P.copy(Y).addScaledVector(Z,-Mt).addScaledVector(rt,.02);let Et=it.a.distanceToSquared(G);if(!it.on||Et>60){it.on=1,it.a.copy(G),it.b.copy(P),it.f=st;return}if(Et<.5)return;let Wt=(it.base+it.n)*4;it.n=(it.n+1)%g,it.a.toArray(w,Wt*3),it.b.toArray(w,Wt*3+3),G.toArray(w,Wt*3+6),P.toArray(w,Wt*3+9),R[Wt]=R[Wt+1]=it.f*.62,R[Wt+2]=R[Wt+3]=st*.62,it.a.copy(G),it.b.copy(P),it.f=st,E.addUpdateRange(Wt*3,12),St||L.addUpdateRange(Wt,4),E.needsUpdate=L.needsUpdate=!0,ut=1},humo(V,Y,rt,Z,st){k.copy(Y).multiplyScalar(.16+Fe()*.12).addScaledVector(rt,.8+Fe()*1.6),k.x+=(Fe()-.5)*2.2,k.z+=(Fe()-.5)*2.2,A(U.copy(V).addScaledVector(rt,.18),k,.5+Fe()*.35,2.6+Fe()*2.4*Z,.55+Fe()*.7,.34*Z,st?et:q)},golpe(V,Y,rt,Z){for(let st=0;st<12*Z;st++)k.set(Fe()-.5,Fe()*.25,Fe()-.5).multiplyScalar(9*Z).addScaledVector(rt,.25+Fe()*.2).addScaledVector(Y,1),A(V,k,.5,2.4+2*Z,.5+Fe()*.5,.3,et)},chispa(V,Y,rt,Z){let st=Math.ceil(9*Z);M=1;for(let Mt=0;Mt<st;Mt++){let it=_[b];b=(b+1)%x,it.p.copy(V),it.d.copy(rt).multiplyScalar(.45+Fe()*.45).addScaledVector(Y,2+Fe()*7),it.d.y+=Fe()*6,it.d.x+=(Fe()-.5)*6,it.d.z+=(Fe()-.5)*6,it.v=it.vida=.18+Fe()*.4}},paso(V,Y){if(h.uniforms.alto.value=Y*.5,h.uniforms.tope.value=Math.min(1e3,Y*.6),u){let rt=0,Z=Math.exp(-2.4*V);for(let st=0;st<300;st++){let Mt=r[st];if(Mt.v<=0){i[st*4+1]=0;continue}rt++,Mt.v-=V;let it=1-Math.max(0,Mt.v)/Mt.vida;Mt.d.multiplyScalar(Z),Mt.d.y+=.9*V,Mt.p.addScaledVector(Mt.d,V),Mt.r+=Mt.g*V,e[st*3]=Mt.p.x,e[st*3+1]=Mt.p.y,e[st*3+2]=Mt.p.z,i[st*4]=Mt.s0+(Mt.s1-Mt.s0)*Math.sqrt(it),i[st*4+1]=Mt.v>0?Mt.a*Math.min(1,it*7)*(1-it)*(1-it*.3):0,i[st*4+2]=Mt.r}d.attributes.position.needsUpdate=d.attributes.dat.needsUpdate=d.attributes.col.needsUpdate=!0,u=rt}if(m.visible=u>0,M){let rt=0;for(let Z=0;Z<x;Z++){let st=_[Z],Mt=Z*6;if(st.v<=0){f[Mt]=f[Mt+1]=f[Mt+2]=0;continue}rt++,st.v-=V,st.d.y-=22*V,st.p.addScaledVector(st.d,V);let it=Math.max(0,st.v/st.vida);p[Mt]=st.p.x,p[Mt+1]=st.p.y,p[Mt+2]=st.p.z,p[Mt+3]=st.p.x-st.d.x*.022,p[Mt+4]=st.p.y-st.d.y*.022,p[Mt+5]=st.p.z-st.d.z*.022,f[Mt]=5*it,f[Mt+1]=2.6*it*it,f[Mt+2]=.7*it*it*it}S.attributes.position.needsUpdate=S.attributes.color.needsUpdate=!0,M=rt}y.visible=M>0,D.visible=ut>0}}}var ue={steer:0,gas:0,brake:0,digital:!0,visto:!1,sin:!1,nombre:"",pad:null,m:null},Ui=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,hr=(n,t,e)=>n<t?t:n>e?e:n,Pi=[],ua={},Ds={x:0,b:0},Dd=n=>Pi.push(n),me=(n,t)=>{let e=n.buttons[t];return e===void 0?0:typeof e=="number"?e:e.value||(e.pressed?1:0)},$n=(n,t)=>n.axes[t]||0,R0={},pu=(n,t,e)=>{let i=$n(n,t),s=n.index+":"+t;return Math.abs(i)>.02&&(R0[s]=1),Math.max(me(n,e),R0[s]?(i+1)/2:0)};function Id(n){let t=/054c|sony|playstation|dualshock|dualsense|^wireless controller/i.test(n.id||"");if(n.mapping!=="standard"&&t&&n.axes.length>=10){let e=$n(n,9),i=e>1.05||e<-1.05||e===0?-1:Math.round((e+1)*3.5),s=(...r)=>r.includes(i)?1:0;return{x:$n(n,0),y:$n(n,1),gas:pu(n,4,7),freno:pu(n,3,6),equis:me(n,1),o:me(n,2),cuadrado:me(n,0),triangulo:me(n,3),l1:me(n,4),r1:me(n,5),opciones:me(n,9),arriba:s(0,1,7),der:s(1,2,3),abajo:s(3,4,5),izq:s(5,6,7)}}return n.mapping!=="standard"&&t&&n.axes.length>=6?{x:$n(n,0),y:$n(n,1),gas:pu(n,5,7),freno:pu(n,2,6),equis:me(n,0),o:me(n,1),cuadrado:me(n,3),triangulo:me(n,2),l1:me(n,4),r1:me(n,5),opciones:me(n,9),arriba:$n(n,7)<-.5?1:0,abajo:$n(n,7)>.5?1:0,izq:$n(n,6)<-.5?1:0,der:$n(n,6)>.5?1:0}:{x:$n(n,0),y:$n(n,1),gas:me(n,7),freno:me(n,6),equis:me(n,0),o:me(n,1),cuadrado:me(n,2),triangulo:me(n,3),l1:me(n,4),r1:me(n,5),opciones:me(n,9),arriba:me(n,12),abajo:me(n,13),izq:me(n,14),der:me(n,15)}}var Rd=n=>Math.abs(n.x)>.3||Math.abs(n.y)>.3||n.gas>.2||n.freno>.2||n.equis||n.o||n.cuadrado||n.triangulo||n.opciones||n.arriba||n.abajo||n.izq||n.der||n.r1||n.l1,ur=-1,rw={},Ao={};function aw(){if(ue.sin)return[];try{let n=navigator.getGamepads?navigator.getGamepads():[],t=[];for(let e of n)e&&e.connected!==!1&&e.buttons.length>5&&t.push(e);return t}catch{return ue.sin=!0,Pi.push("sinmando"),[]}}var ow=[["equis","ok"],["o","o"],["cuadrado","control"],["triangulo","control"],["opciones","pausa"],["r1","camara"],["l1","camara"]],lw=["arriba","abajo","izq","der"];typeof addEventListener<"u"&&(addEventListener("gamepadconnected",n=>{Pi.push("conectado"),ue.nombre=n.gamepad.id}),addEventListener("gamepaddisconnected",n=>{n.gamepad.index===ur&&(ur=-1,Pi.push("desconectado"))}),addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"){(n.code==="Enter"||n.code==="Escape")&&n.target.blur();return}if(n.ctrlKey||n.metaKey||n.altKey)return;let t=n.code;/^(Arrow|Space|Backspace|Tab$)/.test(t)&&n.preventDefault(),n.repeat||(ua[t]=1);let e={ArrowUp:"arriba",ArrowDown:"abajo",ArrowLeft:"izq",ArrowRight:"der",KeyW:"arriba",KeyS:"abajo",KeyA:"izq",KeyD:"der"}[t]||!n.repeat&&{Enter:"enter",NumpadEnter:"enter",Space:"espacio",KeyR:"reinicia",Delete:"reinicia",Backspace:"borra",Escape:"escape",KeyP:"pausa",KeyC:"camara",KeyM:"mudo",KeyF:"pantalla"}[t];e&&Pi.push(e)}),addEventListener("keyup",n=>{ua[n.code]=0}),addEventListener("blur",()=>{for(let n in ua)ua[n]=0}));function D0(n,t,e,i){let s=null,r=l=>{let c=n.getBoundingClientRect(),u=l.clientX-c.left-c.width/2;Ds.x=Math.abs(u)<8?0:hr(Math.sign(u)*(Math.abs(u)-8)/46,-1,1),t.style.transform=`translateX(${hr(u,-c.width*.34,c.width*.34)}px)`,n.classList.add("on")},a=l=>{l.pointerId===s&&(s=null,Ds.x=0,t.style.transform="",n.classList.remove("on"))},o=["pointerup","pointercancel","lostpointercapture"];n.addEventListener("pointerdown",l=>{l.preventDefault(),s=l.pointerId,n.setPointerCapture(s),i(),r(l)}),n.addEventListener("pointermove",l=>{l.pointerId===s&&r(l)});for(let l of o)n.addEventListener(l,a);e.addEventListener("pointerdown",l=>{l.preventDefault(),e.setPointerCapture(l.pointerId),Ds.b=1,e.classList.add("on")});for(let l of o)e.addEventListener(l,()=>{Ds.b=0,e.classList.remove("on")})}var xo=(n,t)=>ua[n]||ua[t]?1:0;function L0(n){let t=xo("ArrowRight","KeyD")-xo("ArrowLeft","KeyA"),e=!0,i=xo("ArrowUp","KeyW"),s=Math.max(xo("ArrowDown","KeyS"),xo("Space"),Ds.b);Ds.x&&(t=Ds.x,e=!1),Ui&&!i&&(i=Ds.b?0:1);let r=aw(),a=null,o=null;if(ue.pad=ue.m=null,r.length){for(let x of r){let p=Id(x);Rd(p)&&(ur<0||x.index!==ur&&!r.some(f=>f.index===ur&&Rd(Id(f))))&&(ur=x.index),x.index===ur&&(a=x,o=p)}o||(a=r[0],o=Id(a)),ue.pad=a,ue.m=o,ue.nombre=a.id,Rd(o)&&(ue.visto=!0);let l=.08,c=Math.abs(o.x);c>l&&(t=Math.sign(o.x)*Math.min(1,(c-l)/(.95-l)),e=!1),(o.izq||o.der)&&(t=(o.der?1:0)-(o.izq?1:0),e=!0);let u=x=>x<.06?0:Math.min(1,(x-.06)/.7),d=u(o.gas),h=u(o.freno);Ui&&(d||h||c>l)&&(i=0),i=Math.max(i,d),s=Math.max(s,h);let m=rw[a.index]||={};for(let[x,p]of ow){let f=o[x]>.5;f&&!m[x]&&Pi.push(p),m[x]=f}let A={arriba:o.arriba||o.y<-.6,abajo:o.abajo||o.y>.6,izq:o.izq||o.x<-.6,der:o.der||o.x>.6};for(let x of lw){if(!A[x]){Ao[x]=0;continue}let p=Ao[x]||0;p?(Ao[x]=p-n)<=0&&(Pi.push(x),Ao[x]=.11):(Pi.push(x),Ao[x]=.42)}}return ue.steer=hr(t,-1,1),ue.gas=hr(i,0,1),ue.brake=hr(s,0,1),ue.digital=e,Pi.length?Pi.splice(0):cw}var cw=[];function N0(n,t){try{ue.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:hr(n,0,1),weakMagnitude:hr(n*.7,0,1)})?.catch?.(()=>{})}catch{}}var F0=()=>/054c|sony|playstation|dualshock|dualsense|wireless controller/i.test(ue.nombre),is=()=>/045e|xbox|xinput/i.test(ue.nombre);var Yd={};Eg(Yd,{_estado:()=>qd,ambiente:()=>Kd,beep:()=>Ye,burst:()=>Hi,cae:()=>Od,cambia:()=>Hd,control:()=>Vd,creditos:()=>Pd,elige:()=>kd,engine:()=>mr,fanfare:()=>k0,golpe:()=>Ud,llega:()=>Jd,musica:()=>Wd,pasa:()=>Au,reg:()=>fr,reinicia:()=>xu,remate:()=>zd,tic:()=>Qd,toggleMute:()=>Xd,turbo:()=>Gd,unlock:()=>pr,victoria:()=>wo});var Ae,mu,vo=!1,Fd,yo,gu=!1,qt=null,Hn=(n,t=mu)=>{let e=Ae.createGain();return e.gain.value=n,e.connect(t),e},H0=(n,t,e)=>{let i=Ae.createOscillator();return i.type=n,i.frequency.value=t,i.connect(e),i.start(),i},Ld;function Mo(n=1){let t=Ae.createBufferSource();return t.buffer=Ld,t.loop=!0,t.playbackRate.value=n,t.start(0,Math.random()),t}var Oi=(n,t,e,i)=>{let s=Ae.createBiquadFilter();return s.type=n,s.frequency.value=t,s.Q.value=e,s.connect(i),s},Pd=" Neum\xE1ticos y golpes: grabaciones libres (CC0) de Landeplage y Kenney; motor y m\xFAsica, hechos para el juego.",fr={l:null,t:0},ss=(n,...t)=>fr.l?(fr.l.push([fr.t,n,...t]),!0):!1;function pr(){if(fr.l)return;if(Ae){Ae.state!=="running"&&Ae.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ae=new n({latencyHint:"interactive"});let t=Ae.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,t.connect(Ae.destination),mu=Hn(vo?0:.8,t),Ld=Ae.createBuffer(1,Ae.sampleRate*2,Ae.sampleRate);let e=Ld.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;hw();let i=window.SONIDO;if(i){yo=i.i;let s=Uint8Array.from(atob(i.d),r=>r.charCodeAt(0)).buffer;new Promise((r,a)=>{Ae.decodeAudioData(s,r,a)?.then?.(r,a)}).then(r=>{Fd=r,uw()}).catch(()=>{})}}var P0=(n,t)=>{let e=Ae.createBufferSource(),[i,s]=yo[n];return e.buffer=Fd,e.loop=!0,e.loopStart=i,e.loopEnd=i+s,e.connect(t),e.start(0,i+Math.random()*s),e};function uw(){let n=Hn(0),t=Oi("lowpass",9e3,.3,n),e=Oi("peaking",180,.8,t);e.gain.value=3,qt={sal:n,tono:t,on:[],off:[],rpm:1300,gas:0};for(let i in yo)if(/^[ab]\d/.test(i)){let s=Hn(0,e);(i[0]==="a"?qt.on:qt.off).push({r:+i.slice(1),g:s,s:P0(i,s)})}qt.on.sort((i,s)=>i.r-s.r),qt.off.sort((i,s)=>i.r-s.r),qt.goma=Hn(0),qt.gomaF=Oi("bandpass",1300,.5,qt.goma),qt.gomaS=P0("goma",qt.gomaF),qt.gomaS.connect(qt.goma),qt.viento=Hn(0),Mo(.5).connect(qt.vientoF=Oi("bandpass",500,.5,qt.viento)),qt.muro=Hn(0);{let i=Oi("bandpass",1900,.7,qt.muro);Mo(.8).connect(i);let s=Oi("bandpass",620,2.5,qt.muro);Mo(.33).connect(s)}qt.rodar=Hn(0),Mo(.22).connect(Oi("lowpass",260,.4,qt.rodar)),gu=!0}var dr=(n,t,e)=>n<t?t:n>e?e:n;function mr(n){if(ss("engine",n)||!gu)return;let t=Ae.currentTime,e=(o,l,c=.04)=>o.setTargetAtTime(l,t,c);if(!n){e(qt.sal.gain,0,.09);for(let o of[qt.goma,qt.viento,qt.muro,qt.rodar])e(o.gain,0,.06);return}let s=1300+(n.parado?n.gas?.62+.05*Math.sin(t*31):.05:dr(n.rpm||0,0,1))*7600;n.v<3&&!n.parado&&(s=Math.max(s,1300+2600*n.gas)),qt.rpm+=(s-qt.rpm)*.35,qt.gas+=((n.cambio>0?.12:n.gas)-qt.gas)*.3,s=qt.rpm;for(let[o,l]of[[qt.on,Math.sqrt(qt.gas)],[qt.off,Math.sqrt(1-qt.gas)*.75]])for(let c=0;c<o.length;c++){let u=o[c],d=o[c+1],h=o[c-1],m=0;s>=u.r&&(!d||s<d.r)?m=d?Math.cos((s-u.r)/(d.r-u.r)*Math.PI/2):1:s<u.r&&(!h||s>=h.r)&&(m=h?Math.sin((s-h.r)/(u.r-h.r)*Math.PI/2):1),e(u.g.gain,m*l,.025),e(u.s.playbackRate,dr(s/u.r,.5,2),.025)}e(qt.sal.gain,.34+.22*qt.gas+.08*s/9e3),e(qt.tono.frequency,3200+7e3*qt.gas);let r=dr(n.chirria||0,0,1);e(qt.goma.gain,r>.12?.16+.36*r:0,.05),e(qt.gomaS.playbackRate,.82+.16*r+.12*dr(n.v/80,0,1),.08);let a=dr(n.v/95,0,1.2);e(qt.viento.gain,a*a*.3+(n.aire?.06:0),.1),e(qt.vientoF.frequency,350+900*a,.1),e(qt.rodar.gain,n.aire?0:a*.3,.06),e(qt.muro.gain,n.raspa>.5&&n.v>5?.28+.25*a:0,.03)}var G0=(n,t,e=1)=>{if(!gu)return;let i=Ae.createBufferSource();i.buffer=Fd,i.playbackRate.value=e,i.connect(Hn(t)),i.start(0,yo[n][0],yo[n][1])},Ud=n=>{ss("golpe",n)||(G0("golpe",.5+.7*n,1.15-.4*n),Hi(700,.18,.25*n,200))},Od=n=>{ss("cae",n)||(G0("golpe",.35+.6*n,.62),Hi(140,.22,.32*n,60))},Hd=()=>{ss("cambia")||Hi(260,.09,.16,900)},Gd=()=>{if(!ss("turbo")&&(Hi(420,1,.42,3600),Ae)){let n=Ae.currentTime,t=Hn(0),e=H0("sawtooth",90,Oi("lowpass",900,2,t));t.gain.setValueAtTime(1e-4,n),t.gain.exponentialRampToValueAtTime(.16,n+.06),t.gain.exponentialRampToValueAtTime(.001,n+.8),e.frequency.exponentialRampToValueAtTime(320,n+.5),e.stop(n+.9)}};function Ye(n=660,t=.15,e="square",i=.18,s=0){if(ss("beep",n,t,e,i,s)||!Ae)return;let r=Ae.currentTime+s,a=Hn(0),o=H0(e,n,a);a.gain.setValueAtTime(i,r),a.gain.exponentialRampToValueAtTime(.001,r+t),o.stop(r+t+.05)}function Hi(n,t,e,i=0){if(!Ae)return;let s=Ae.currentTime,r=Hn(e),a=Oi("bandpass",n,1,r),o=Mo();i&&a.frequency.exponentialRampToValueAtTime(i,s+t),o.connect(a),r.gain.exponentialRampToValueAtTime(.001,s+t),o.stop(s+t+.05)}var Au=()=>Ye(620,.05,"triangle",.1),kd=()=>{Ye(520,.06,"triangle",.14),Ye(780,.09,"triangle",.14,.05)},xu=()=>{ss("reinicia")||Hi(1800,.16,.22,420)},Qd=n=>{if(ss("tic",n))return;let t=[0,2,4,7,9][n%5]+12*Math.floor(n/5%2),e=294*Math.pow(2,t/12);Ye(e,.16,"triangle",.2),Ye(e*2,.08,"square",.035),Hi(240,.12,.3,90)},zd=()=>{[294,370,440,587].forEach((n,t)=>Ye(n,.5,"triangle",.16,t*.05)),Hi(160,.3,.35,60)},Vd=(n,t)=>{let e=587*Math.pow(2,n*2/12);Ye(e,.1,"triangle",.22),Ye(e*(t?1.5:.75),.2,"triangle",.22,.09)},Jd=()=>{Ye(523,.16,"triangle",.22),Ye(440,.26,"triangle",.2,.13)},wo=()=>k0(),k0=()=>[523,659,784,1047].forEach((n,t)=>Ye(n,.35,"triangle",.25,t*.11)),On=null,U0=!1,Q0=!0,Nd=0,ha=(n,t,e)=>(e=dr((e-n)/(t-n),0,1),e*e*(3-2*e));function hw(){if(window.MUSICA)return O0();if(U0||!window.MUSICA_URL)return;U0=!0;let n=document.createElement("script");n.src=window.MUSICA_URL,n.onload=()=>O0(),document.head.append(n)}async function O0(){if(On||!Ae)return;let n=Ae,t=window.MUSICA,e=Hn(0),i=Oi("lowpass",500,.7,e);On={bus:e,f:i,g:{},listo:!1};try{let s=await Promise.all(Object.entries(t.c).map(async([a,o])=>{let l=Uint8Array.from(atob(o.d),c=>c.charCodeAt(0)).buffer;return[a,o.l,await new Promise((c,u)=>{n.decodeAudioData(l,c,u)?.then?.(c,u)})]})),r=n.currentTime+.08;for(let[a,o,l]of s){let c=n.createBufferSource(),u=Hn(0,i);c.buffer=l,c.loop=!0,c.loopStart=t.m,c.loopEnd=t.m+o,c.connect(u),c.start(r,t.m),On.g[a]=u}On.listo=!0,window.MUSICA=null}catch{On={listo:!1}}}function Wd(n){Q0=n,Nd=0}function Kd(n){if(ss("ambiente",{...n})||!On?.listo)return;let t=Ae.currentTime;if(t-Nd<.06)return;Nd=t;let e=0,i=0,s=0,r=0,a=900,o=.2,l=n.v/91;n.state==="run"?(e=.95,i=ha(.03,.3,l),s=ha(.28,.66,l)*.85,r=ha(.6,.86,l)*(n.delante?1:.55),a=420*Math.pow(42,ha(0,.5,l)),o=.25+.05*n.turbo):n.state==="result"?(e=.95,i=1,s=.9,r=n.delante?1:0,a=n.delante?16e3:900,o=.26):n.state==="count"?(i=.5,s=.7,a=700,o=.2):n.state==="obra"?(e=ha(.05,.25,n.obra),i=ha(.3,.5,n.obra),s=.8,a=700*Math.pow(18,n.obra),o=.25):n.state==="final"?(e=.9,i=1,s=.9,r=1,a=16e3,o=.26):n.state==="menu"?(i=.55,s=.95,a=2200,o=.22):(i=.5,s=.8,a=1100,o=.2),n.paused&&(o*=.45,a=500),(!n.on||!Q0)&&(o=0);let c=(d,h,m)=>d.setTargetAtTime(h,t,m),u=n.state==="run"?.22:.5;c(On.g.bateria.gain,e,.08),c(On.g.bajo.gain,i,u),c(On.g.acordes.gain,s,u),c(On.g.melodia.gain,r,u),c(On.f.frequency,dr(a,80,18e3),n.state==="run"?.12:.35),c(On.bus.gain,o,.25)}function Xd(){return vo=!vo,mu&&(mu.gain.value=vo?0:.8),vo}var qd=()=>({ac:Ae?.state,listo:gu,rpm:qt?.rpm,musica:!!On?.listo});var Jt=n=>document.querySelector(n),Gi=(n,t,e)=>n<t?t:n>e?e:n,jd=(n,t,e)=>n+(t-n)*e,Lu=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},ga=(n,t)=>{try{return localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}},xi=n=>n==null?"--.--":n.toFixed(2),je=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),j0=n=>(n<=0?"\u2212":"+")+Math.abs(n).toFixed(2),dw=["#d4001c","#0a4dff","#ffc000","#12b83a","#7a1fe0","#ff5a00","#00b8c4","#f0308c"],Z0=["#ff3b50","#3f7dff","#f2b200","#22c24a","#9a5cff","#ff7a1f","#12c4d2","#ff5cab"],Nu=n=>dw[(n-1)%8],Ai=n=>Z0[(n-1)%8],Ft=Object.assign({names:["Jugador 1","Jugador 2"],fuel:120,maps:3,modo:"azar",tema:"todos",circ:0,quality:"auto",music:!0},Lu("ca.cfg",{}));(!Array.isArray(Ft.names)||!Ft.names.length)&&(Ft.names=["Jugador 1","Jugador 2"]);var vf=()=>ga("ca.cfg",Ft),bu=(document.querySelector('script[src*="juego."]')?.getAttribute("src").match(/juego\.([0-9a-f]{8})\.js/)||[])[1]||"",fw=n=>"ca.record."+(()=>{let t=7;for(let e of JSON.stringify([n,Zt]))t=t*31+e.charCodeAt(0)|0;return(t>>>0).toString(36)})(),ie=new lu(Jt("#c"),Td()),Pe=new hu,fa=new du,mi=B0(),pi=T0(),as=I0(ie.es);ie.es.add(mi.root,pi.root);pi.root.visible=!1;var pw={ultra:3,alta:2,media:1,baja:0},bo=(()=>{try{let n=ie.gl.getExtension("WEBGL_debug_renderer_info");return String(ie.gl.getParameter(n?n.UNMASKED_RENDERER_WEBGL:ie.gl.RENDERER))}catch{return""}})(),$0=()=>/swiftshader|llvmpipe|basic render/i.test(bo)?0:Ui?/Adreno.* [3-5]\d\d|Mali-[T4]|Mali-G[35]|PowerVR/i.test(bo)?1:2:/RTX|GTX|Radeon RX|Radeon Pro|Apple M|Intel.*Arc/i.test(bo)?3:/Intel.*(U?HD) Graphics/i.test(bo)?1:2;function Mf(){let n=Ft.quality==="auto"?Lu("ca.cal",$0()):pw[Ft.quality]??2;ie.escala=1,fa.techo=1,ie.calidad(n),tg()}function tg(){ie.tam(),Pe.aspecto(innerWidth/innerHeight)}addEventListener("resize",()=>{tg(),Ro(0,1)});var Tt="carga",ct=null,Ee=null,ne=null,ht=null,ff=null,eg=null,So=0,Su=[],yu=0,Ns=0,Eu=[],rs=null,tn=!1,pn=0,Ue=null,wn=null,ng=0,sn=null,ti=0,Zd=1,Us=0,Eo=0,Do={p:new Q,q:new Je},ma={p:new Q,q:new Je},Co=new Q,vu=new Je,mw=new Je,gi={steer:0,gas:0,brake:0,digital:!0},pf=n=>{n.p.fromArray(ht.p),n.q.fromArray(ht.q)},xa=()=>{pf(ma),pf(Do),Pe.snap=!0,as.limpia(),Ps=0},Hs=()=>ct.m.j[ct.m.cur],Lo=()=>ct.jug[ct.m.cur],gw=()=>new Promise(n=>setTimeout(n,0));async function Fu(n){let t=Ni[n%Ni.length],e={...t,fijo:n%Ni.length,layout:t.layout||ld,y0:t.y0||14};return e.casa=await yd(e.layout,e.y0),e}async function va(n){let t=ta(n.layout,n.y0);if(!await ie.pon(t,n.tema,n.semilla||1,gw))return!1;ne=t,Ee=n,eg=b0(ne);let e=vd(ne,3),i=n.casa||{};return ff=na(ne,s=>e(s)*(i.f??.5),i.k??.96),as.tema(oa[n.tema]),ht=ar(ne),xa(),n.oro=e0(n.casa.t),n.firma=fw(n.layout),sn=n.fijo!==void 0?Lu(n.firma,null):null,await ie.calienta(Pe.c),!0}function Fo(){if(ct?.m?.lider>=0&&ct.m.ghost){let n=ct.jug[ct.m.lider];return{t:ct.m.j[ct.m.lider].best,nombre:n.nombre,cp:ct.m.j[ct.m.lider].cp,ghost:ct.m.ghost,color:Ai(n.num)}}return sn?{t:sn.t,nombre:"\u{1F3C6} "+sn.name,cp:sn.cp,ghost:sn.ghost,color:"#ffd35a"}:{t:Ee.casa.t,nombre:"la casa",cp:Ee.casa.cp,ghost:Ee.casa.ghost,color:"#59d9ff"}}var yr=0,To=!1,mf=null,Pu=!1,yf=()=>[...document.querySelectorAll("#over .nav")];function Cn(n,t="",e=null){let i=Jt("#over");i.className=t,i.innerHTML=n?`<div class="card">${n}</div>`:"",i.style.display=n?"flex":"none",mf=e,Pu=!1,ig();let s=yf(),r=s.findIndex(a=>a.classList.contains("big"));yr=Math.max(0,r),wu()}var Uu=()=>Jt("#over").style.display==="flex",ig=()=>{Jt("#touch").style.display=Ui&&!Uu()&&/run|count|result/.test(Tt)?"block":"none"};function wu(){let n=yf();n.length&&(yr=(yr+n.length)%n.length,n.forEach((t,e)=>t.classList.toggle("foc",To&&e===yr)),To&&n[yr].scrollIntoView({block:"nearest"}))}var Re=(n,t,e)=>`<button class="nav${e?" big":""}" data-a="${n}"><span>${t}</span></button>`;var Gs=n=>{Jt("#hud").style.display=n?"block":"none",ig()},z0=[["auto","Auto"],["ultra","Ultra"],["alta","Altos"],["media","Medios"],["baja","Ligeros"]],$d=[60,90,120,180,300],Aw=["todos",...sa],V0=(n,t,e)=>n[(Math.max(0,n.indexOf(t))+e+n.length)%n.length],xw=n=>n<60?n+" s":(n/60).toString().replace(".",",")+" min",Bu={jug:["Jugadores",()=>Ft.names.length,n=>{let t=Gi(Ft.names.length+n,1,16);for(;Ft.names.length<t;)Ft.names.push("Jugador "+(Ft.names.length+1));Ft.names.length=t}],maps:["Mapas",()=>Ft.maps,n=>{Ft.maps=Gi(Ft.maps+n,1,12)}],modo:["Tipo de mapas",()=>Ft.modo==="azar"?"Al azar \u{1F3B2}":"Circuitos",()=>{Ft.modo=Ft.modo==="azar"?"fijos":"azar",W0()}],sitio:[()=>Ft.modo==="azar"?"Paisaje":"Empezar en",()=>Ft.modo==="azar"?Ft.tema==="todos"?"Todos":oa[Ft.tema].nombre:Ni[Ft.circ].nombre,n=>{Ft.modo==="azar"?Ft.tema=V0(Aw,Ft.tema,n):Ft.circ=(Ft.circ+n+Ni.length)%Ni.length,W0()}],fuel:["Gasolina por mapa",()=>xw(Ft.fuel),n=>{Ft.fuel=$d[Gi(Math.max(0,$d.indexOf(Ft.fuel))+n,0,$d.length-1)]}],cal:["Gr\xE1ficos",()=>z0.find(n=>n[0]===Ft.quality)?.[1]||"Auto",n=>{Ft.quality=V0(z0.map(t=>t[0]),Ft.quality,n),Mf()}]},sg=n=>typeof n[0]=="function"?n[0]():n[0],da=n=>`<div class="nav fila" data-f="${n}"><span>${sg(Bu[n])}</span><button data-d="-1" tabindex="-1">\u25C0</button><b>${je(Bu[n][1]())}</b><button data-d="1" tabindex="-1">\u25B6</button></div>`;function gf(n,t){Bu[n][2](t),vf(),Au();for(let e of document.querySelectorAll("#over [data-f]")){let i=Bu[e.dataset.f];e.firstChild.textContent=sg(i),e.querySelector("b").textContent=i[1]()}}var J0=0;function W0(){clearTimeout(J0),Ft.modo==="fijos"&&(J0=setTimeout(async()=>{let n=pn;if(Tt!=="menu"||Ee?.fijo===Ft.circ)return;let t=await Fu(Ft.circ);n===pn&&Tt==="menu"&&await va(t)&&wf()},450))}var rg=()=>{let n=Lu("ca.partida",null);return n&&n.v===1&&n.fis===Zt.ver&&Date.now()-n.cuando<12*36e5&&n.P?.m&&!n.P.m.cerrado?n:null};function Os(){pn++,Tt="menu",ct=null,Gs(!1),Aa(!1),tn=!1,wn=null,Ut.uObra.value=1e9,Ut.uSombraK.value=1;let n=rg();wf(),Cn(`<div><h1>BERGA<b>-MANIA</b></h1><p class="sub">Un solo mando y un dep\xF3sito para cada uno. Quien va ganando descansa; los dem\xE1s gastan gasolina para batirle.</p><p class="sub" id="turn">\u{1F4F1}\u21BB Gira el m\xF3vil para jugar en horizontal</p>
  ${Re("start","\u25B6 CORRER",1)}${n?Re("sigue",`\u21A9 Seguir la partida (mapa ${n.P.n} de ${n.P.mapas})`):""}</div><div>${da("jug")}${da("maps")}${da("modo")}${da("sitio")}${da("fuel")}${da("cal")}</div>
  <div><div class="dosb">${Re("nombres","\u270E Nombres")}${Re("ayuda","\u{1F3AE} Mando y reglas")}${document.fullscreenEnabled&&!document.fullscreenElement?Re("pantalla","\u26F6 Pantalla completa"):""}</div>
  <p class="mini">${bu?"versi\xF3n "+bu:""}${ue.sin?" \xB7 Aqu\xED dentro el navegador no deja usar el mando; en la p\xE1gina web s\xED.":""}</p></div>`,"ini")}function wf(){ne&&(ht=ar(ne),xa(),mi.viste(Nu(1+Math.floor(Math.random()*8)),1+Math.floor(Math.random()*16)))}function vw(){Cn(`<h2>Nombres</h2><div id="names">${Ft.names.map((n,t)=>`<input maxlength="14" value="${je(n)}" data-i="${t}" style="border-left-color:${Ai(t+1)}">`).join("")}</div>${Re("menu","Listo",1)}`,"lado","menu")}function ag(){let n=(e,i,s,r)=>`<tr><td>${e}</td><td>${i}</td><td>${s}</td><td>${r}</td></tr>`,t=is();Cn(`<h2>Mando y reglas</h2><table class="mandos"><tr><td></td><td>${t?"Mando de Xbox":"Mando de PS4"}</td><td>Teclado</td><td>M\xF3vil</td></tr>
  ${n("Acelerar",t?"RT":"R2","\u2191","Solo")}${n("Frenar",t?"LT":"L2","\u2193 o espacio","FRENO")}${n("Girar","Palanca izquierda o cruceta","\u2190 \u2192","Barra \u25C0 \u25B6")}${n("Reiniciar vuelta",t?"B":"\u25CB","R","\u21BA")}${n("Volver al \xFAltimo control",t?"X o Y":"\u25B3 o \u25A2","Intro","En la pausa")}${n("C\xE1mara",t?"RB":"R1","C","En la pausa")}${n("Pausa",t?"Men\xFA":"OPTIONS","Esc","\u275A\u275A")}</table>
  <ul class="lista"><li>Al reiniciar sigues t\xFA, con la gasolina que te queda. El mando cambia de manos al acabar una vuelta.</li><li>Si te quedas sin gasolina a media vuelta, la terminas y cuenta, pero ya no corres m\xE1s en ese mapa.</li><li>El que va primero descansa. El mapa acaba cuando nadie puede retarle.</li><li>Puntos por mapa: 10, 6, 4, 3, 2 y 1.</li><li>Frena recto, antes de la curva. A m\xE1s de 210 km/h, si giras y frenas, el coche derrapa mientras lo pisas.</li><li>Sal recto en los saltos: en el aire sigue girando. Los muros te frenan medio segundo.</li></ul>
  <div class="dosb">${Re("prueba","Probar el mando")}${Re("volver","Volver",1)}</div>
  <p class="mini">Coche: adaptado de <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">\xABCar Concept\xBB</a> de Eric Chadwick (Darmstadt Graphics Group), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, sobre un modelo libre de Unity Fan; pintura y kit de carreras propios. Letra: Barlow, de Jeremy Tribby (licencia OFL).${Pd||""}</p>`,"lado ancho","volver")}function Mw(){Cn(`<h2>Probar el mando</h2><p class="sub" id="pn"></p><div id="prueba"><div>${is()?"RT":"R2"} \xB7 Acelerar<div class="ba"><i id="pg"></i></div></div><div>${is()?"LT":"L2"} \xB7 Frenar<div class="ba"><i id="pf"></i></div></div><div>Girar<div class="ba ej"><i id="px" style="height:100%"></i></div></div><div id="pb">${[["equis","\u2715"],["o","\u25CB Reiniciar"],["cuadrado","\u25A2"],["triangulo","\u25B3 Control"],["r1","R1"],["opciones","OPTIONS"]].map(n=>`<span class="bot" data-b="${n[0]}">${n[1]}</span>`).join("")}</div></div>
  <p class="sub">Pulsa y mira si se mueve lo que toca. Para salir, mant\xE9n \u25CB un segundo.</p>${Re("ayuda","Volver",1)}`,"lado","ayuda"),Pu=!0,Bo=0}var Bo=0;function yw(n){let t=ue.m,e=(a,o)=>{let l=Jt(a);l&&(l.style.transform=o)},i=Jt("#pn"),s=t?F0()?"Mando de PlayStation detectado":is()?"Mando de Xbox detectado":"Mando detectado: "+ue.nombre.slice(0,40):ue.sin?"Aqu\xED dentro el navegador no deja usar el mando.":"No llega ning\xFAn mando. Con\xE9ctalo por Bluetooth y pulsa un bot\xF3n.";i&&i.textContent!==s&&(i.textContent=s),e("#pg",`scaleX(${ue.gas.toFixed(3)})`),e("#pf",`scaleX(${ue.brake.toFixed(3)})`);let r=Jt("#px");if(r&&(r.style.left=50+ue.steer*47+"%"),t)for(let a of document.querySelectorAll("[data-b]"))a.classList.toggle("on",t[a.dataset.b]>.5);Bo=t&&t.o>.5?Bo+n:0,Bo>1&&(Bo=0,ag())}function Tn(n,t="#fff",e=1500,i=""){let s=Jt("#pop");s.innerHTML=je(n)+(i?`<small>${je(i)}</small>`:""),s.style.color=t,s.className="show",clearTimeout(Tn.t),Tn.t=setTimeout(()=>{s.className=""},e)}function Af(n,t,e,i=1900){let s=Jt("#parcial");s.innerHTML=`<small>${je(n)}</small>${je(t)}`,s.style.color=e,s.className="show",clearTimeout(Af.t),Af.t=setTimeout(()=>{s.className=""},i)}var Tu=(n,t)=>{n.textContent=t,n.className="",n.offsetWidth,n.className="bum"},Cr=()=>{Jt("#pop").className="",Jt("#parcial").className="",Jt("#count").textContent=""},Aa=n=>{Jt("#obra").style.display=n?"block":"none"};function ww(){for(let n=0;n<70;n++){let t=document.createElement("div");t.className="conf",t.style.cssText=`left:${Math.random()*100}vw;background:${Z0[n%8]};--x:${(Math.random()-.5)*30}vw;--g:${Math.random()*1400-700}deg;animation-duration:${2.6+Math.random()*2.6}s;animation-delay:${Math.random()*.9}s`,t.addEventListener("animationend",()=>t.remove()),document.body.append(t)}}var tf=null;async function Cf(){try{(!tf||tf.released)&&(tf=await navigator.wakeLock?.request("screen"))}catch{}}async function Ou(n){try{document.fullscreenElement||await document.documentElement.requestFullscreen({navigationUI:"hide"}),Ui&&await screen.orientation?.lock?.("landscape")}catch{}!n&&Tt==="menu"&&Os()}document.addEventListener("fullscreenchange",()=>{Tt==="menu"&&Uu()&&Jt(".ini")&&Os()});function Cw(){pr(),Cf(),Ui&&Ou(1),ct=l0(Ft.names.map((n,t)=>n.trim()||"Jugador "+(t+1)),{mapas:Ft.maps,gasolina:Ft.fuel,modo:Ft.modo}),ct.circ=Ft.circ,ct.tema=Ft.tema,og(),setTimeout(()=>{let n=qd().ac;n&&n!=="running"&&Tn("\u{1F507} Pulsa una tecla del ordenador","#ffc21a",4500,"El navegador la pide una vez para dejar sonar el juego")},1500)}function og(){c0(ct),Gs(!1),Cr(),ct.modo==="azar"?_f():bw()}var _w=()=>{if(ct.tema!=="todos")return ct.tema;let n=sa.filter(t=>!(ct.vistos||[]).includes(t));return n.length||(ct.vistos=ct.vistos.slice(-1),n=sa.filter(t=>!ct.vistos.includes(t))),n[Math.floor(Math.random()*n.length)]};async function _f(n=_w(),t=Math.floor(Math.random()*2**31)){let e=++pn;Tt="obra",Cn(""),Gs(!1),Cr(),Ue={fase:"busca",t:0},Aa(!0),Jt("#obrat").textContent=`Mapa ${ct.n} de ${ct.mapas}`,Jt("#pieza").textContent="Buscando un trazado\u2026",Jt("#obrab").style.visibility="hidden",Pe.snap=!1;let i=await a0(t,n);if(e!==pn||!i||(Us=1,await Iu(260),e!==pn)||!await va(i)||e!==pn)return;ct.vistos=[...ct.vistos||[],i.tema],Ut.uObra.value=0,Ut.uSombraK.value=0;let s=i.plan.map(([r,a,o])=>[r,ne.pts[ne.bordes[a]].s,a+o<ne.bordes.length?ne.pts[ne.bordes[a+o]].s:ne.length]);await Iu(60),e===pn&&(Ue={fase:"sube",i:-1,t:0,dur:0,a:0,b:0,s:0,tramos:s},Pe.snap=!0,Us=0,Jt("#obrat").textContent=`Construyendo \xAB${i.nombre}\xBB`,Jt("#obrab").style.visibility="visible")}var Iu=n=>new Promise(t=>setTimeout(t,lg?0:n)),lg=!1;async function bw(){let n=++pn;Tt="obra",Cn(""),Gs(!1),Cr(),Ue={fase:"busca",t:0};let t=(ct.circ+ct.n-1)%Ni.length;if(Ee?.fijo!==t){Aa(!0),Jt("#obrat").textContent=`Mapa ${ct.n} de ${ct.mapas}`,Jt("#pieza").textContent=Ni[t].nombre,Jt("#obrab").style.visibility="hidden";let e=await Fu(t);if(n!==pn||(Us=1,await Iu(260),n!==pn||!await va(e)||n!==pn))return}Ut.uObra.value=1e9,Ut.uSombraK.value=1,Aa(!1),Ue={fase:"paseo",t:0,s:60},Pe.snap=!0,Us=0,cg()}function Sw(n){let t=Ue;if(t.t+=n,t.fase==="sube"){for(;t.t>=t.dur;){if(t.t-=t.dur,++t.i>=t.tramos.length){t.fase="remata",t.t=0,zd();break}let[e,i,s]=t.tramos[t.i];t.a=i,t.b=s,t.dur=.32+(s-i)/430,Tu(Jt("#pieza"),xd[e]||e),Qd(t.i)}if(t.fase==="sube"){let e=t.t/t.dur,i=1-(1-e)*(1-e);t.s=t.a+(t.b-t.a)*i,Ut.uObra.value=t.s+40,Jt("#obrab i").style.transform=`scaleX(${(t.s/ne.length).toFixed(3)})`}}else t.fase==="remata"?(Ut.uObra.value=ne.length+40+t.t*160,Ut.uSombraK.value=Gi((t.t-.15)/.8,0,1),t.t>.95&&(Ut.uObra.value=1e9,Ut.uSombraK.value=1,t.fase="lista",t.t=0,Aa(!1),cg(!0))):t.fase==="paseo"&&(t.s=60+t.t*95%Math.max(200,ne.length-160))}function Ew(){Ue?.fase==="sube"&&(Ue.i=Ue.tramos.length-1,Ue.t=Ue.dur)}function cg(n){let t=[...new Set((Ee.plan||[]).map(e=>e[0]))].filter(e=>/looping|gran|salto|bol|cresta|baches|eses|horquilla/.test(e)).slice(0,5).map(e=>xd[e]).join(" \xB7 ");Cn(`<p class="sub">Mapa ${ct.n} de ${ct.mapas} \xB7 ${oa[Ee.tema].nombre}</p><h2>${je(Ee.nombre)}</h2><p>${Math.round(ne.meta-ne.s0)} m${t?" \xB7 "+t:""}</p><div class="med">${Ee.oro.map(([e,i])=>`<span>${e} ${xi(i)}</span>`).join("")}</div>${sn?`<p class="sub">R\xE9cord: ${xi(sn.t)} de ${je(sn.name)}</p>`:""}${n?"<h3>\xBFOs gusta?</h3>":""}${Re("turno","\u25B6 A CORRER",1)}${n?Re("otro","\u{1F3B2} Otro mapa"):""}`,"lado")}function Po(){ht=ar(ne),Su=[],yu=0,Ns=0,Eu=[],rs=null,If=0,xa()}var ug=()=>mi.viste(Nu(Lo().num),Lo().num);function Uo(){let n=ct.m.cur,t=jc(ct);if(wn=null,t<0)return Bw();if(Tf(),t===n&&ct.m.j[t].salidas)return Po(),ug(),Sf(1.2);bf()}function bf(){Tt="ready",Aa(!1),Ut.uObra.value=1e9,Ut.uSombraK.value=1,Po(),ug(),Gs(!1),Cr();let n=Lo(),t=Hs(),e=Fo(),i=ct.jug.length===1;Jt("#quien").style.setProperty("--jug",Ai(n.num)),Cn(`<p class="sub">${i?"Al volante":"Pasa el mando a"}</p><h2 style="color:${Ai(n.num)}">${je(n.nombre)}</h2><p>\u26FD ${t.salidas?"Te quedan":"Tienes"} <b>${Math.ceil(t.fuel)} s</b> de gasolina</p><p>A batir: <b>${xi(e.t)}</b> de ${je(e.nombre)}</p>${ct.n===1&&!t.salidas?`<p class="mini">${ue.visto?is()?"RT acelera \xB7 LT frena \xB7 B reinicia la vuelta":"R2 acelera \xB7 L2 frena \xB7 \u25CB reinicia la vuelta":Ui?"El gas va solo \xB7 FRENO frena \xB7 \u21BA reinicia la vuelta":"\u2191 acelera \xB7 \u2193 frena \xB7 R reinicia la vuelta"}</p>`:""}${Re("go",(ue.visto?is()?"A ":"\u2715 ":"")+"SALIR",1)}`,"lado")}function Sf(n=2.4){pr(),u0(ct),Tt="count",So=n,tn=!1,Cn(""),Gs(!0),Cr(),Fw(),n>2&&(Tu(Jt("#count"),"3"),Ye(440,.16))}var ef=-9;function Ef(n){if(Tt==="result"&&wn){wn.sigue&&Uo();return}if(Tt==="run"){if(Hs().fuel<=0)return n||ti-ef<2.5?(ef=-9,Bf("seca")):(ef=ti,Tn("\u26FD Es tu \xFAltima vuelta","#ffc21a",2300,"Reinicia otra vez para dejarla sin acabar"));ng++,Po(),xu(),Sf(1)}}function hg(){if(Tt!=="run"||ht.done)return;if(!rs)return Ef();let n=ht.t,t=ht.fell;co(ne,ht,rs.s,rs.d,rs.v),ht.t=n,ht.fell=t,ht.sTot=rs.s,ht.seguro={s:rs.s,v:rs.v},xa(),xu()}function Bf(n){let t=Lo(),e=Hs();mr(null),wn={t:0,como:n};let i;if(Jt("#parcial").className="",n==="vuelta"){let s=Math.round(ht.t*100)/100,r=Fo(),a=Ee.oro.findIndex(h=>s<=h[1]),o=e.best==null?9:Ee.oro.findIndex(h=>e.best<=h[1]),l=h0(ct,s,Eu);l.lider&&(ct.m.ghost=Su);let c="",u="#fff",d=xi(s);if(ht.t=s,sn&&s<sn.t&&(c="\u{1F3C6} \xA1R\xE9cord del circuito!",u="#ffd35a"),Ee.fijo!==void 0&&(!sn||s<sn.t)&&(sn||(c="\u{1F3C6} Primer r\xE9cord del circuito"),sn={t:s,name:t.nombre,ghost:Su,cp:Eu},ga(Ee.firma,sn)),l.lider){u="#8cff2e",d=(ct.jug.length>1?"\u{1F451} ":"")+d;let h=ct.jug.length>1?"Vas primero":"Tu mejor vuelta";c=c||(l.ref!=null?`${h}: ${j0(l.dif)}`:h)}else l.dif!=null&&(u="#ff6b5e",c=`Te faltan ${l.dif===0?"0.01":l.dif.toFixed(2)} s para ganar a ${ct.jug[ct.m.lider].nombre}`,ct.jug.length===1&&(c=`A ${l.dif.toFixed(2)} s de tu mejor vuelta`));a>=0&&(o<0||a<o)&&(c+=` \xB7 ${Ee.oro[a][0]} ${["Diamante","Oro","Plata","Bronce"][a]}`),e.fuel<=0&&(c+=" \xB7 \u26FD Ya no corres m\xE1s"),Tn(d,u,2600,c),l.lider?wo():Jd(),Eo=.35,wn.x=l}else d0(ct),Tn("\u26FD Sin gasolina","#ff6b5e",2300,e.best!=null?"Tu mejor: "+xi(e.best):"La vuelta a medias no cuenta"),Ye(160,.6,"sawtooth",.25);Tt="result";{let s=structuredClone(ct.m);i=jc({jug:ct.jug,m:s})}wn.sigue=i===ct.m.cur,wn.dura=wn.sigue?2.3:2.7,gg(),Hu(1)}function Bw(){let n=f0(ct,Ee.oro[1][1]),t=n[0];Tt="podio",Gs(!1),Cr(),Tf(1),Po();let e=ct.m.j[t].best!=null,i=ct.jug.length===1;e&&(mi.viste(Nu(ct.jug[t].num),ct.jug[t].num),wo());let s=r=>r==null?"":Ee.oro.find(a=>r<=a[1])?.[0]||"";Cn(`<p class="sub">Mapa ${ct.n} de ${ct.mapas} \xB7 ${je(Ee.nombre)}</p><h2 style="color:${e?Ai(ct.jug[t].num):"#fff"}">${e?(i?"":"\u{1F3C1} ")+je(ct.jug[t].nombre):"Nadie ha acabado"}</h2><table>${n.map((r,a)=>{let o=ct.jug[r],l=ct.m.j[r];return`<tr><td>${a+1}</td><td style="color:${Ai(o.num)}">${je(o.nombre)}</td><td>${xi(l.best)} ${s(l.best)}</td>${i?"":`<td>+${o.ult}</td><td><b>${o.puntos}</b></td>`}</tr>`}).join("")}</table>${Re(Zc(ct)?"sigmapa":"final",Zc(ct)?"Siguiente mapa \u25B6":i?"Terminar \u25B6":"Ver el podio \u25B6",1)}`,"lado")}function Tw(){let n=p0(ct),t=n.map(r=>ct.jug[r]),e=t.length===1;Tt="final",Gs(!1),Cr();try{localStorage.removeItem("ca.partida")}catch{}Po();let i=t[0];i.puntos&&(mi.viste(Nu(i.num),i.num),wo(),ww());let s=(r,a)=>t[r]?`<div><b>${je(t[r].nombre)}</b><i style="--c:${Ai(t[r].num)};height:${a}%">${r+1}</i></div>`:"<div></div>";Cn(`<p class="sub">Final \xB7 ${ct.mapas} ${ct.mapas===1?"mapa":"mapas"}</p><h2 style="color:${Ai(i.num)}">${i.puntos?(e?"":"\u{1F3C6} ")+je(i.nombre):"Sin ganador"}</h2>${e?"":`<div class="podio">${s(1,58)}${s(0,78)}${s(2,42)}</div>`}<table>${t.map((r,a)=>`<tr><td>${a+1}</td><td style="color:${Ai(r.num)}">${je(r.nombre)}</td><td>${r.victorias} ${r.victorias===1?"mapa":"mapas"}</td><td><b>${r.puntos}</b> puntos</td></tr>`).join("")}</table>${Re("start","Revancha",1)}${Re("menu","Men\xFA")}`,"lado","menu")}function Tf(n){if(!ct?.m||n&&!Zc(ct))return;let{casa:t,oro:e,firma:i,...s}=Ee,r={v:1,fis:Zt.ver,cuando:Date.now(),P:ct,mapa:{...s,casa:{t:t.t,cp:t.cp,f:t.f,k:t.k}}};ga("ca.partida",r)||ga("ca.partida",{...r,P:{...ct,m:{...ct.m,ghost:null}}})}async function Iw(){let n=rg();if(!n)return Os();pr(),Cf(),Ui&&Ou(1);let t=++pn;ct=n.P,Cn(""),Tt="obra",Ue={fase:"busca",t:0},Us=1;let e=n.mapa;e.casa=await yd(e.layout,e.y0),t===pn&&(await Iu(200),!(!await va(e)||t!==pn)&&(Us=0,ct.m.cur>=0&&ct.m.j[ct.m.cur].fuel>0&&ct.m.cur!==ct.m.lider||ct.jug.length===1&&ct.m.j[0].fuel>0?bf():Uo()))}function Ru(){if(tn||Tt!=="run"&&Tt!=="count")return;tn=!0,mr(null);let n=(t,e,i)=>Re(t,e+(i&&ue.visto?` <small>${i}</small>`:""));Cn(`<h2>Pausa</h2>${Re("resume","Seguir",1)}${n("retry","Reiniciar vuelta",is()?"B":"\u25CB")}${n("control","Volver al \xFAltimo control",is()?"Y":"\u25B3")}${ct.jug.length>1?Re("pasa","Pasar el mando sin gastar m\xE1s"):""}<div class="dosb">${Re("camara","\u{1F4F7} C\xE1mara")}${Re("mute","\u{1F50A} Sonido")}${Re("musica","\u{1F3B5} M\xFAsica")}</div>${Re("ayuda","\u{1F3AE} Mando y reglas")}${Re("menu","Salir al men\xFA")}`,"lado","resume")}function Io(){tn=!1,Cn(""),pa=0}function Rw(){tn=!1;let n=ct.m.cur,t=jc(ct);if(t===n||t<0)return ct.m.cur=n,Hs().fuel<=0?(Cn(""),pa=0,Bf("seca")):(ct.m.listo=!1,Tn("No hay a qui\xE9n pas\xE1rselo"),Io());Tf(),bf()}function Mr(n){pr(),n!=="ayuda"&&n!=="camara"&&kd(),{start:Cw,sigue:Iw,nombres:vw,ayuda:ag,prueba:Mw,menu:Os,final:Tw,turno:Uo,go:()=>Sf(2.4),otro:()=>{ct.vistos?.pop(),_f()},sigmapa:og,resume:Io,retry:()=>{Io(),Tt==="run"&&Ef(!0)},control:()=>{Io(),hg()},pasa:Rw,pantalla:()=>Ou(),volver:()=>{tn?(tn=!1,Ru()):Os()},camara:()=>{Pe.modo^=1,Tn(Pe.modo?"C\xE1mara en el cap\xF3":"C\xE1mara de detr\xE1s","#fff",900)},mute:()=>Tn(Xd()?"Sonido apagado":"Sonido encendido"),musica:()=>{Ft.music=!Ft.music,vf(),Wd(Ft.music),Tn(Ft.music?"M\xFAsica encendida":"M\xFAsica apagada")}}[n]?.()}Jt("#over").addEventListener("click",n=>{let t=n.target.closest("[data-f]");if(t){gf(t.dataset.f,+(n.target.closest("[data-d]")?.dataset.d||1));return}let e=n.target.closest("[data-a]");e&&Mr(e.dataset.a)});Jt("#over").addEventListener("input",n=>{n.target.dataset.i!=null&&(Ft.names[+n.target.dataset.i]=n.target.value,vf())});function dg(n){if(n==="sinmando"){Tt==="menu"&&Os();return}if(n==="conectado"){Tn("\u{1F3AE} Mando conectado","#8cff2e"),To=!0,wu();return}if(n==="desconectado")return Tn("\u{1F3AE} Mando desconectado","#ffc21a"),Ru();if(n==="mudo")return Mr("mute");if(n==="pantalla")return Ou();if(Uu()){if(Pu){(n==="escape"||n==="enter")&&Mr("ayuda");return}let t=yf(),e=t[yr];if(/^(arriba|abajo|izq|der)$/.test(n))return To=!0,/izq|der/.test(n)&&e?.dataset.f?gf(e.dataset.f,n==="der"?1:-1):(yr+=/arriba|izq/.test(n)?-1:1,Au()),wu();if(/^(ok|enter|espacio)$/.test(n)){let i=To||n==="ok"?e:t.find(s=>s.classList.contains("big"));return i?i.dataset.f?(gf(i.dataset.f,1),wu()):Mr(i.dataset.a):void 0}if(/^(o|escape|borra)$/.test(n)){mf&&Mr(mf);return}n==="pausa"&&(tn?Io():t.find(i=>i.classList.contains("big"))?.click());return}if(Tt==="obra"){/^(ok|enter|espacio|o)$/.test(n)&&Ew();return}if(Tt==="result"){wn.t>.55&&/^(ok|enter|espacio|o|reinicia|borra)$/.test(n)&&Uo();return}/^(o|reinicia|borra)$/.test(n)?Ef():/^(control|enter)$/.test(n)?hg():/^(pausa|escape)$/.test(n)?Ru():n==="camara"&&Mr("camara")}D0(Jt("#vol"),Jt("#pomo"),Jt("#tb"),()=>pr());Jt("#tx").addEventListener("click",()=>Dd("reinicia"));Jt("#tp").addEventListener("click",()=>Dd("pausa"));document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("visibilitychange",()=>{document.hidden?Ru():ct&&Cf()});async function fg(){if(!(!bu||!/^https?:$/.test(location.protocol)||Tt!=="menu"))try{let n=(await(await fetch("version.json?"+Date.now(),{cache:"no-store"})).json()).juego;if(!/^[0-9a-f]{8}$/.test(n)||n===bu||sessionStorage.getItem("ca.ver")===n||Tt!=="menu")return;sessionStorage.setItem("ca.ver",n);let t=new URL(location.href);t.searchParams.set("v",n),location.replace(t)}catch{}}setTimeout(fg,1500);setInterval(fg,6e4);var No=!1,Ps=0,If=0,Cu=0,nf=!1,sf=1,rf=0,af=0,of=0,wr={steer:0,gas:1,brake:0};var fn={hit:0,lado:0,cae:0},lf={steer:0,gas:0,brake:.35,digital:!1};function cf(n,t){let e=ht.fell;ht.recoloca=0,Yc(ne,ht,n,t),ht.hit>fn.hit&&(fn.hit=ht.hit,fn.lado=ht.raspaLado),ht.landed>fn.cae&&(fn.cae=ht.landed),(ht.fell!==e||ht.recoloca)&&(xa(),Tt==="run"&&ht.fell!==e&&Hi(900,.3,.25,200))}function Dw(n){if(Tt==="count"){let t=Math.ceil(So/.8);So-=n;let e=Math.ceil(So/.8);So<=0?(Tt="run",Tu(Jt("#count"),""),Ye(880,.45),Tn("\xA1YA!","#8cff2e",550)):e!==t&&e>0&&(Tu(Jt("#count"),e),Ye(440,.16))}else if(Tt==="run"){let t=Hs();if(No&&(wr=ia(ne,ht,ff)),cf(No?wr:gi,n),t.fuel>0&&(t.fuel-=n)<=0&&(t.fuel=0,Tn("\u26FD Sin gasolina","#ffc21a",2300,"Acaba esta vuelta: es la \xFAltima"),Ye(160,.6,"sawtooth",.25)),yu+=n,yu>=1/30){yu-=1/30;let e=ht.p,i=ht.q,s=Math.round;Su.push([s(e[0]*100)/100,s(e[1]*100)/100,s(e[2]*100)/100,s(i[0]*1e3)/1e3,s(i[1]*1e3)/1e3,s(i[2]*1e3)/1e3,s(i[3]*1e3)/1e3])}if(Ns<ne.cps.length&&ht.sTot>=ne.cps[Ns]){let e=Fo(),i=Math.round(ht.t*100)/100,s=e.cp&&e.cp.length===ne.cps.length?e.cp[Ns]:null,r=s==null?null:i-s;r!=null&&(If=r),Eu.push(i),rs={s:ne.cps[Ns],d:Gi(ht.d,-6,6),v:Math.max(18,ht.vel)},Af("CONTROL "+(Ns+1),r==null?xi(i):j0(r),r==null?"#fff":r<=0?"#8cff2e":"#ff6b5e"),Vd(Ns,r==null||r<=0),Ns++}ht.done&&Bf("vuelta")}else if(Tt==="result"){if(ht.vel>.5){ht.done=!1;let t=ht.t,e=ht.sTot;ht.sTot=0;let i=ia(ne,ht);lf.steer=i.steer,lf.brake=ht.vel>14?.35:0,cf(lf,n),ht.t=t,ht.sTot=e}}else Tt==="menu"&&(wr=ia(ne,ht,ff),cf(wr,n),ht.done&&(ht=ar(ne),xa()))}function pg(n){if(!(tn||!ne)){if(Tt==="obra"&&Sw(n),Tt==="result"&&(wn.t+=n,wn.t>wn.dura))return Uo();if(/run|count|result|menu/.test(Tt)){for(_u+=n;_u>=bs;)Do.p.copy(ma.p),Do.q.copy(ma.q),Dw(bs),pf(ma),_u-=bs;Lw(n)}}}var gr=new Q,_o=new Q,uf=new Q,Ar=new Q,hf=[0,0,0,0],K0=0;function Mu(n,t){if(Tt==="run"&&(N0(n,t),Ui&&n>.3&&ti-K0>.12)){K0=ti;try{navigator.vibrate?.(Math.min(60,t*n*.4))}catch{}}}function Lw(n){if(rf-=n,af-=n,of-=n,gr.fromArray(ht.n),_o.fromArray(ht.v),fn.hit>2?(Pe.sacude(Math.min(1.2,fn.hit/22)),rf<=0&&(Ud(Math.min(1,fn.hit/25)),rf=.18,Mu(Math.min(1,fn.hit/18),90+fn.hit*6)),as.chispa(Ar.fromArray(gd(ht,-fn.lado*1.05,-.05,1.8)),gr,_o,Math.min(3,fn.hit/6))):ht.raspa>.8&&ht.vel>15&&of<=0&&(of=.03,as.chispa(Ar.fromArray(gd(ht,-ht.raspaLado*1.05,-.1+Math.random()*.3,Math.random()*3.6-1.8)),gr,_o,.5),Mu(.22,40)),fn.cae>4){let a=Math.min(1,fn.cae/24);if(Pe.sacude(a*.9),Od(a),Mu(a,160),a>.3)for(let o=0;o<4;o++)as.golpe(Ar.fromArray(md(ht,o)),gr,_o,a)}fn.hit=fn.cae=0,ht.boostT>0&&!nf&&(Gd(),Mu(.35,260)),nf=ht.boostT>0,Ps=nf?1:Math.max(0,Ps-n*2.2),ht.marcha!==sf&&(ht.marcha>sf&&ht.gas>.5&&(Cu=1,Hd()),sf=ht.marcha),Cu=Math.max(0,Cu-n*7);let t=Gi((ht.dr-.15)*1.2,0,1)*Gi(ht.vel/25,0,1),e=ht.gas>.6&&ht.vel<9&&Tt==="run"?1-ht.vel/9:0,i=ht.brake>.1&&ht.vel>8?.5:0,s=0;for(let a=0;a<4;a++)hf[a]=ht.toca[a]?Math.max(ht.e.desl[a]?Math.max(t*(a<2?.6:1),i,.16):0,a>1?e*.8:0):0,s=Math.max(s,hf[a]);ht.chirria=ht.air?0:s*1.15;let r=af<=0;s>.05&&uf.fromArray(ht.l);for(let a=0;a<4;a++){let o=hf[a];if(o<.05){as.marca(a,Ar,gr,uf,0,0);continue}Ar.fromArray(md(ht,a)),as.marca(a,Ar,gr,uf,o,a<2?.13:.16),r&&o>.22&&as.humo(Ar,_o,gr,Math.min(1,o*1.1))}r&&(af=1/48)}var xr={comp:null,delta:0,vel:0,brake:0,boost:0,dr:0},vr={vel:0,turbo:0,velo:0,golpe:0,t:0,coche:null};function Ro(n,t){if(!ne)return;ti+=n,Zd+=Gi(Us-Zd,-n*4.2,n*4.2),Eo=Math.max(0,Eo-n*1.6);let e=Tt==="run"||Tt==="menu",i=Tt==="obra";Co.lerpVectors(Do.p,ma.p,t),vu.slerpQuaternions(Do.q,ma.q,t),mi.root.position.copy(Co),mi.root.quaternion.copy(vu),i?(Ue.fase==="sube"||Ue.fase==="remata"?Pe.obra(n,ne,Math.min(Ue.s,ne.length-60),ti):Ue.fase==="paseo"?Pe.dron(n,ne,Ue.s,ti,{alto:24,atras:70}):Pe.general(n,eg,ti),Pe.lado(Uu()&&innerWidth>innerHeight?.55:0)):/ready|podio|final/.test(Tt)?(Pe.escaparate(n,Co,vu,ht,ti),Pe.lado(1)):(Pe.carrera(n,Co,vu,ht,ne,Ps),Pe.lado(Tt==="menu"?.75:0));let s=!i&&!(Pe.modo===1&&/run|count|result/.test(Tt));mi.root.visible=s,mi.detalle(/ready|podio|final/.test(Tt)),Ut.uNorte.value.fromArray(ht.q2.n),s&&(xr.comp=ht.comp,xr.delta=Tt==="ready"?Math.sin(ti*.8)*.35:ht.delta,xr.vel=e||Tt==="result"?ht.vel:0,xr.brake=Tt==="menu"?wr.brake:Tt==="result"?.4:Tt==="run"?No?wr.brake:gi.brake:0,xr.boost=Math.max(Ps,Cu*.45),xr.dr=ht.dr,mi.mueve(xr,n,ti));let r=Tt==="run"?Fo():null,a=r?.ghost,o=Math.floor(ht.t*30);if(pi.root.visible=!!a&&o<a.length,pi.root.visible){let c=a[o],u=a[Math.min(a.length-1,o+1)],d=ht.t*30-o;pi.root.position.set(jd(c[0],u[0],d),jd(c[1],u[1],d),jd(c[2],u[2],d)),pi.root.quaternion.set(c[3],c[4],c[5],c[6]).slerp(mw.set(u[3],u[4],u[5],u[6]),d),pi.mat.uniforms.a.value=Gi((pi.root.position.distanceTo(Co)-2)/7,.1,1),pi.col!==r.color&&pi.color(pi.col=r.color)}as.paso(tn?0:n,ie.h);let l=ht.vel/91;vr.vel=e?Math.max(0,l-.42)*.95+Ps*.45:0,vr.turbo=e?Ps:0,vr.velo=Zd,vr.golpe=Eo*Eo,vr.t=ti,vr.coche=s?mi.root:null,s||(Ut.uCocheN.value=0),ie.dibuja(Pe.c,vr)}var Du={},df=(n,t)=>{Du[n]!==t&&(Du[n]=t,Jt(n).textContent=t)},Nw=(n,t)=>{let e=n+"~";Du[e]!==t&&(Du[e]=t,Jt(n).style.transform=t)};function Fw(){let n=Lo(),t=Fo();Jt("#hud").style.setProperty("--jug",Ai(n.num)),Jt("#nom").textContent=n.nombre,Jt("#mapa div").innerHTML=`<small>Mapa ${ct.n} de ${ct.mapas}</small>${je(Ee.nombre)}`,Jt("#rivalt div").innerHTML=`<small>A batir</small> ${xi(t.t)} <small>${je(t.nombre)}</small>`;let e=Hs().best,i=e==null?4:Ee.oro.findIndex(r=>e<=r[1]),s=Ee.oro.slice(0,i<0?4:i).slice(-2);Jt("#meds div").textContent=s.length?s.map(r=>r[0]+" "+xi(r[1])).join("  "):"\u{1F48E} \xA1Todas las medallas!",gg(),Hu(1)}var mg=n=>n<=0?"":n<10?"low":n/ct.gasolina<.35?"med":"",Fs=null;function gg(){let n=ho(ct),t=ct.m.cur,e=innerHeight<520||innerHeight>innerWidth?4:8,i=n;n.length>e&&(i=n.indexOf(t)<e?n.slice(0,e):[...n.slice(0,e-1),t]),Jt("#tabla").innerHTML=i.map(s=>{let r=ct.jug[s],a=ct.m.j[s];return`<div class="tf${s===t?" yo":""}${a.fuel<=0?" no":""}"><div><span>${a.best==null?"\xB7":n.indexOf(s)+1}</span><em style="color:${Ai(r.num)}">${s===ct.m.lider?"\u{1F451} ":""}${je(r.nombre)}</em><b>${xi(a.best)}</b></div><u class="${mg(a.fuel)}"><i data-g="${s}" style="transform:scaleX(${(a.fuel/ct.gasolina).toFixed(4)})"></i></u></div>`}).join(""),Fs=Jt(`[data-g="${t}"]`)}function Hu(){if(!ct?.m||ct.m.cur<0||!/run|count|result/.test(Tt))return;let n=Hs();if(df("#time",xi(Tt==="count"?0:ht.t)),df("#kmh",String(Math.round(ht.vel*3.6))),df("#mar",Tt!=="count"&&ht.vel>2?ht.marcha+"\xAA":"N"),Nw("#rpm i",`scaleX(${Gi(Tt==="count"?gi.gas*.6:ht.rpm,.04,1).toFixed(2)})`),Fs){let t=`scaleX(${(n.fuel/ct.gasolina).toFixed(4)})`,e=mg(n.fuel);Fs.k!==t&&(Fs.style.transform=Fs.k=t),Fs.c!==e&&(Fs.parentNode.className=Fs.c=e)}}function Ag(){Tt==="run"&&!tn?mr({v:ht.vel,gas:No?wr.gas:gi.gas,marcha:ht.marcha,aire:ht.air,chirria:ht.chirria||0,raspa:ht.raspa,cambio:ht.cambio,turbo:ht.boostT,rpm:ht.rpm}):Tt==="count"&&!tn?mr({v:0,gas:gi.gas,marcha:1,aire:!1,chirria:0,raspa:0,parado:!0}):mr(null),Ls.state=Tt,Ls.paused=tn,Ls.v=Tt==="run"?ht.vel:0,Ls.turbo=Ps,Ls.on=Ft.music,Ls.obra=Ue&&Tt==="obra"?Ue.fase==="sube"?Ue.s/ne.length:Ue.fase==="busca"?0:1:0,Ls.delante=Tt==="result"?!!wn?.x?.lider:If<=0,Kd(Ls)}var Ls={},pa=0,_u=0,xg=!1,X0=0,Pw=/[?&]diag/.test(location.search),q0=0;function vg(n){requestAnimationFrame(vg),Mg++;let t=performance.now();if(xg){pa=n;return}let e=pa?(n-pa)/1e3:1/60;pa=n;let i=L0(Math.min(.1,e));gi.steer=ue.steer,gi.gas=ue.gas,gi.brake=ue.brake,gi.digital=ue.digital;for(let r=0;r<i.length;r++)dg(i[r]);if(Pu&&yw(Math.min(.1,e)),!ne)return;let s=fa.suaviza(e);if(Ft.quality==="auto"&&!document.hidden&&e<.25){let r=fa.vigila(e,ie,Tt!=="run"),a=/run|count/.test(Tt);r===2?(ie.calidad($0(),a),ga("ca.cal",ie.nivel)):r&&ie.nivel+r>=0&&ie.nivel+r<=3&&(r<0||!Y0)&&(r>0&&(Y0=!0),ie.escala=1,ie.calidad(ie.nivel+r,a),ga("ca.cal",ie.nivel)),a||ie.alDia()}if(pg(s),Tt==="run"&&!tn){let r=Hs().fuel;r>0&&r<10&&(X0-=s)<=0&&(Ye(990,.08,"square",.1),X0=Math.max(.25,r/10))}Ag(),Hu(),Ro(tn?0:s,tn?1:_u/bs),xf=performance.now()-t,Pw&&(q0+=e)>.5&&(q0=0,Jt("#diag").textContent=`${fa.fps.toFixed(0)} fps \xB7 refresco ${(1/fa.T).toFixed(0)} Hz \xB7 gr\xE1fica ${ie.gpu?ie.gpu.toFixed(1)+" ms":"sin medir"} \xB7 procesador ${xf.toFixed(1)} ms
calidad ${ie.nivel} \xB7 nitidez ${ie.escala.toFixed(2)} \xB7 ${ie.w}\xD7${ie.h}
${ie.r.info.render.calls} dibujos \xB7 ${(ie.r.info.render.triangles/1e3).toFixed(0)}k tri\xE1ngulos
${bo.slice(0,70)}`)}var Y0=!1,Mg=0,xf=0;async function Uw(){Mf();let n=await Fu(Ft.modo==="fijos"?Ft.circ:Math.floor(Math.random()*Ni.length));await va(n),Us=0,Os(),requestAnimationFrame(vg)}window.__ca={get state(){return Tt},get P(){return ct},get car(){return ht},get tr(){return ne},get mapa(){return Ee},get record(){return sn},get nivel(){return ie.nivel},get obra(){return Ue},get fin(){return wn},get reinicios(){return ng},get cuadros(){return Mg},get cpu(){return xf},get paused(){return tn},action:Mr,suceso:dg,cfg:Ft,inp:gi,ent:ue,scene:ie.es,cam:Pe,renderer:ie.r,M:ie,U:Ut,A:Yd,ritmo:fa,menu:Os,stop(n=!0){xg=n},auto(n){No=n},quality(n){Ft.quality=n,Mf()},manda(n){Object.assign(gi,n)},prisa(n=!0){lg=n},async mapaFijo(n){pn++;let t=await Fu(n);return await va(t),Tt==="menu"&&wf(),t.nombre},async azar(n,t){return await _f(n,t),Ee.nombre},dibuja:()=>Ro(1/60,1),run(n,t=!0){let e=Math.max(1,Math.round(n*60));for(let i=0;i<e;i++)if(fr.t+=1/60,pg(1/60),Ag(),e-i<150){let s=ie.dibuja;ie.dibuja=()=>{},Ro(1/60,1),ie.dibuja=s}Hu(1),t&&Ro(1/60,1)}};Uw().catch(n=>{let t=Jt("#over .sub");throw t&&(t.textContent="El juego no ha podido arrancar ("+(n?.message||"error")+"). Recarga la p\xE1gina."),n});})();
